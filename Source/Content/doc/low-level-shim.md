---
title: "Low-Level Shim"
description: "The tracked Wind/Mountain shim system: TierShim gating, SwallowMap decisions, RedirectBus routing, IPC/DOM interception, and native dispatch."
section: "Low-Level Shim"
order: 500
---

> **🟠 LOW-LEVEL SHIM** - renderer IPC/DOM interception plus the Rust-side gate
> **Tier gate**: `TierShim` = `None` (default) | `Proxy` | `Replace` | `Own` | `Preempt`
> **Tracked source**: `Element/Wind/Source/Shim/` and `Element/Mountain/Configuration/Source/Shim/`

The tracked shim sits between the VS Code workbench and Land's service tree. It
decides whether an IPC call or event is swallowed and redirected to Land, or
passed through to Mountain. It is not an engine-level prototype monkey-patch
layer in the current tree: the earlier `Output/Source/Service/CEL/Land/Shim/`
hooks (`ErrorHandlerProxy`, `EmitterFireProxy`, `CancellationProxy`,
`DisposableProxy`, `AsyncProxy`, `TimingProxy`, `LandDiagnostics`) were part of
the retired Output Element and are not present in the current checkout. This
page documents the shim that is tracked today.

---

## Architecture

```mermaid
graph TB
    subgraph WORKBENCH["VS Code workbench (Sky renderer)"]
        W["MountainIPCInvoke calls, DOM listeners, timers"]
    end
    subgraph WIND["WIND SHIM (TypeScript)"]
        IPC["IPCInterceptor"]
        SM["SwallowMap"]
        RB["RedirectBus"]
        SR["ServiceRedirects / QuickInputRedirect"]
        EV["EventInterceptor / AsyncProxy"]
        G["Gate (TierShim)"]
    end
    subgraph MOUNTAIN["MOUNTAIN SHIM (Rust)"]
        MG["Gate (compile-time TierShim)"]
        MSM["SwallowMap rules"]
        NB["NativeBus"]
    end
    W --> IPC
    IPC --> SM
    SM -->|SWALLOW / MIXED| RB
    RB --> SR
    IPC -->|PASSTHROUGH| MOUNTAIN
    W --> EV
    EV --> RB
    MOUNTAIN --> MG
    MG --> MSM
    MSM --> NB
```

The two layers build on each other:

- The **Wind** shim (`Element/Wind/Source/Shim/`) is the TypeScript
  interception layer: `SwallowMap` decides, `RedirectBus` routes,
  `IPCInterceptor` gates `MountainIPCInvoke`, `EventInterceptor` redirects
  swallowed DOM listeners, `AsyncProxy` batches zero-delay timers, and
  `ServiceRedirects` / `QuickInputRedirect` answer swallowed IPC families.
- The **Mountain** shim (`Element/Mountain/Configuration/Source/Shim/`) is the
  Rust-side gate and dispatch: `Gate` answers from the compile-time `TierShim`
  value, `SwallowMap` matches the built-in rule table, and `NativeBus` handles
  swallowed file, terminal, status bar, search and dialog calls directly
  (dialogs delegate to the native dialog implementation).

The shim is not part of Cocoon (which hosts the vanilla extension host and
exposes the stock `vscode` API), Sky (which receives events through SkyBridge),
or Worker (which has no shim-specific modules). See the per-element table below.

---

## Shim Boot Sequence

`Element/Wind/Source/Service/TauriMainProcessService/Service/TauriMainProcessService.ts`
activates the shim when `Gate.IsEnabled` is true:

1. `SwallowMap.loadDefaults()` loads the generated rules synchronously before
   any `IPCInterceptor` decision.
2. `EventInterceptor` registers the Mountain-forwarding `ServiceRedirects`
   handlers and, at `Own`/`Preempt`, replaces
   `EventTarget.prototype.addEventListener` for swallowed event types.
3. `AsyncProxy` wraps the global async primitives.
4. `QuickInputRedirect` registers the `quickInput:*` / `quickpick:*` handlers.
5. `TauriMountainDispatch` wraps its invoke through `createInterceptedInvoke`,
   so every `MountainIPCInvoke` passes through `IPCInterceptor` and
   `SwallowMap`.

```mermaid
sequenceDiagram
    participant BUNDLE as Workbench Bundle
    participant TMP as TauriMainProcessService
    participant SM as SwallowMap
    participant EV as EventInterceptor
    participant RB as RedirectBus
    participant IPC as IPCInterceptor
    participant MOUNTAIN as Mountain
    participant VSCODE as VS Code Workbench

    BUNDLE->>TMP: construct MainProcessService
    alt TierShim != None
        TMP->>SM: loadDefaults() (Generated/SwallowRules.ts)
        TMP->>EV: import EventInterceptor
        TMP->>RB: RegisterServiceRedirects / QuickInputRedirect
    end
    BUNDLE->>IPC: MountainIPCInvoke(method, params)
    IPC->>SM: decide(method, params)
    alt SWALLOW / MIXED
        IPC->>RB: route(method, params)
        RB-->>BUNDLE: Land result
    else PASSTHROUGH
        IPC->>MOUNTAIN: original invoke
        MOUNTAIN-->>BUNDLE: result
    else DISCARD
        IPC-->>BUNDLE: null
    end
```

---

## Shim Modules

| Module               | Path                                             | Role                                                                                                                                  |
| :------------------- | :----------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| `SwallowMap`         | `Element/Wind/Source/Shim/SwallowMap.ts`         | Pattern-matching decision engine over the generated rules; `decide(method, params?)` returns the first matching rule or `PASSTHROUGH` |
| `RedirectBus`        | `Element/Wind/Source/Shim/RedirectBus.ts`        | Registration and routing of handlers for swallowed IPC events                                                                         |
| `IPCInterceptor`     | `Element/Wind/Source/Shim/IPCInterceptor.ts`     | Gates `MountainIPCInvoke` through `SwallowMap` and `RedirectBus` (`Intercept`, `createInterceptedInvoke`)                             |
| `EventInterceptor`   | `Element/Wind/Source/Shim/EventInterceptor.ts`   | Registers service redirects; at `Own`/`Preempt` replaces `EventTarget.prototype.addEventListener` for swallowed event types           |
| `AsyncProxy`         | `Element/Wind/Source/Shim/AsyncProxy.ts`         | Batches zero-delay timeouts; wraps the global async primitives when enabled                                                           |
| `ServiceRedirects`   | `Element/Wind/Source/Shim/ServiceRedirects.ts`   | Forwards `configuration:*`, `keybinding:*`, `notification:*`, `product:*`, gallery, dialog, status-bar and theme families to Mountain |
| `QuickInputRedirect` | `Element/Wind/Source/Shim/QuickInputRedirect.ts` | Answers `quickInput:showQuickPick` and `quickInput:showInputBox` through the workbench QuickInput service                             |
| `NetworkProxy`       | `Element/Wind/Source/Shim/NetworkProxy.ts`       | No-op; Rest owns telemetry endpoint blocking and `vscode-file://`                                                                     |
| `Gate`               | `Element/Wind/Source/Shim/Gate.ts`               | `TierShim` predicates (`IsEnabled`, `IsProxy`, `IsReplace`, `IsOwn`, `IsPreempt`)                                                     |
| `Type`               | `Element/Wind/Source/Shim/Type.ts`               | Shared `ShimLevel`, action, rule and decision types                                                                                   |

`Element/Wind/Source/Generated/SwallowRules.ts` is generated by
`Maintain Codegen SwallowRules` and lists every built-in rule family.

### Coverage Shim (Service Interception)

The coverage shim intercepts at the IPC and DOM boundary, swallows the event and
routes it to the Land service tree. VS Code never sees the swallowed event, so
there is no waterfall, no double-processing and no internal cascade. The
`RedirectBus` can route to Wind services, Cocoon handlers or Mountain dispatch;
a `PASSTHROUGH` decision reaches Mountain unchanged, and a `DISCARD` decision
returns `null`.

### SwallowMap: Decision Engine

`SwallowMap.decide(method, params?)` returns the first matching rule from the
generated rule table or `PASSTHROUGH`. The decision is one of `SWALLOW` /
`MIXED` (route through `RedirectBus`), `PASSTHROUGH` (forward to Mountain) or
`DISCARD` (return `null`). Rule families and tier overrides are documented by
`Element/Wind/Source/Generated/SwallowRules.ts` and
`.env.Land.Shim.Sample`.

---

## Feature Gate System

All shim functionality is gated behind build-time flags:

```typescript
const Level = __LandTier_Shim__; // 'None' | 'Proxy' | 'Replace' | 'Own' | 'Preempt'
```

`Element/Wind/Source/Shim/Gate.ts` reads the build-time `__LandTier_Shim__`
define when the compiler substituted it, else the resolved route tiers
(`ShimLevelOf(WindRoute)`), else `"None"`. Mountain's
`Element/Mountain/Configuration/Source/Shim/Gate.rs` answers every gate from the
compile-time `env!("TierShim")` value.

| Variable   | Default | Description                                      |
| :--------- | :------ | :----------------------------------------------- |
| `TierShim` | `None`  | Master switch (`None` = shim modules eliminated) |

`TierShim` is a build-time environment value baked into `__LandTier_Shim__` and
Mountain's `env!("TierShim")`; there is no runtime override.

### Tier Values

| Tier      | Gate behavior                                                                                                                                                                 |
| :-------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `None`    | `Gate.IsEnabled` is false; `IPCInterceptor` passes every invoke through and shim modules are eliminated at build time                                                         |
| `Proxy`   | `Gate.IsEnabled` is true; `SwallowMap`, `IPCInterceptor`, `ServiceRedirects`, `AsyncProxy` and `QuickInputRedirect` run; `EventInterceptor` does not patch `addEventListener` |
| `Replace` | `Gate.IsReplace` is true; the same modules run as at `Proxy`                                                                                                                  |
| `Own`     | `Gate.IsOwn` is true; `EventInterceptor` replaces `EventTarget.prototype.addEventListener` for swallowed event types                                                          |
| `Preempt` | `Gate.IsPreempt` is true and `Gate.IsOwn` is also true; Land owns the `BrowserMain.open()` gate                                                                               |

Mountain's `Element/Mountain/Configuration/Source/Shim/Gate.rs` checks the baked
`Enabled` predicate for the IPC pre-check
(`Element/Mountain/Configuration/Source/IPC/WindServiceHandlers/DispatchMatch/Invoke/MountainIPCInvoke.rs`)
and for the Track shim priority
(`Element/Mountain/Configuration/Source/Track/Effect/CreateEffectForRequest/Shim/Matches.rs`).

---

## Performance and Safety

- **`TierShim=None` (default)** folds `Gate.IsEnabled` to `false` at build time:
  the shim modules are eliminated and `createInterceptedInvoke` passes the
  invoke straight through. This is a compile-time elimination, not a measured
  runtime percentage.
- **Enabled builds** pay one first-match rule evaluation in `SwallowMap.decide`
  per intercepted `MountainIPCInvoke` call, plus a `RedirectBus` dispatch for
  swallowed methods. `EventInterceptor` patches `addEventListener` only for
  swallowed event types at `Own`/`Preempt`; `AsyncProxy` queues zero-delay
  timeouts into one batch and passes other timers to the captured originals;
  `requestAnimationFrame` and `requestIdleCallback` wrappers are passthroughs.
- **No unsupported overhead percentages.** Earlier "<2% in production",
  "<1% EmitterFire" and "zero bytes/zero runtime cost" figures belonged to the
  retired Output prototype hooks; they are not measured claims for the current
  Wind/Mountain shim. The current guarantee is only the build-time elimination
  at `TierShim=None`.

---

## Per-Element Architecture

| Element  | Role                     | Key Files                                                                                                                                                                              |
| :------- | :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wind     | Coverage hub             | `Element/Wind/Source/Shim/`: `SwallowMap`, `RedirectBus`, `IPCInterceptor`, `EventInterceptor`, `NetworkProxy`, `AsyncProxy`, `QuickInputRedirect`, `ServiceRedirects`, `Gate`, `Type` |
| Cocoon   | No shim-specific modules | Hosts the vanilla extension host in-process; the `vscode` API is stock                                                                                                                 |
| Mountain | Rust-side `SwallowMap`   | `Element/Mountain/Configuration/Source/Shim/` (`Gate`, `NativeBus`, `SwallowMap`), IPC-level routing and native dispatch                                                               |
| Sky      | UI integration           | No shim-specific modules; receives events from Mountain through SkyBridge                                                                                                              |
| Worker   | Service worker           | No shim-specific modules, not affected by engine hooks                                                                                                                                 |

Elements not listed above (Air, Cache, Common, Echo, Exchange, Grove, Maintain,
Mist, Rest, SideCar, Vine, Water) support the shim system but have no
shim-specific modules. Events are routed through Wind / Mountain / Cocoon.

For the Reactor/Substrate runtime layers see [`/Doc/reactor`](/Doc/reactor) and
[`/Doc/substrate`](/Doc/substrate); the shim is an interception layer, not a
Reactor implementation.

---

## Related Documentation

- [Polyfills](/Doc/polyfills) - Preload shim, SkyBridge, Cocoon prelude and shell polyfills
- [Coverage / Telemetry](/Doc/coverage) - application-level service routing
- [Wind Deep Dive](/Doc/deep-dive-wind) - route, transport and shim integration
- [Mountain Deep Dive](/Doc/deep-dive-mountain) - Rust-side intercept infrastructure
- [Environment Variables](/Doc/configuration) - `TierShim` and tier overrides
- [Architecture](/Doc/architecture) - system architecture overview

⚠️ **Experimental** - the shim is opt-in and off by default. Changes to VS Code
internals or channel names may require regenerating `SwallowRules.ts` and
re-running the parity tests. This page does not claim a test run for the
2026-12-27 verification.

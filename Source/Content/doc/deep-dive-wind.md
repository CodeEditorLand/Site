---
title: "Wind - Deep Dive"
navTitle: "Wind"
section: "Deep Dive"
order: 13
description:
    "Wind internals: the Electron to Tauri preload surface, route manifest and
    R1-R43 catalog, transport selection, tier routing, TauriMainProcessService
    dispatch, cancellation, filesystem watch correlation, provider override,
    the opt-in shim, and build/security behavior."
---

<a id="wind---deep-dive"></a>

[Wind](https://github.com/CodeEditorLand/Wind) is the renderer-side `Electron` →
`Tauri` compatibility layer for [Land](https://github.com/CodeEditorLand/Land).
This page covers the preload surface, route and transport selection, tier
routing, `TauriMainProcessService` dispatch, filesystem integration, the opt-in
shim, and the build/security shape of the current package. For an overview, see
the [Wind element page](/Doc/wind).

> [!NOTE]
> **Verification status (2026-12-27).** Read from the checked-out
> `Element/Wind` `README.md`, `Source/` and file contracts at `388ed122`. Land
> root `HEAD` (`d8c80b5f`) still pins `Element` at `cc2ebac2` (Wind `40e3a5f4`);
> the watch registry and provider-override behavior are committed in Wind and
> present in the checkout, not yet pinned by Land root `HEAD`. The current
> package has no `effect` / `@effect/*` dependency; earlier Effect-TS layer,
> `ManagedRuntime`, `Generated/*Upstream.ts` and Output lockstep claims are not
> part of the current source.

## Core Architecture Principles

| Principle                       | Description                                                                                                                                                                                                                                                                                                                                                                                                                   |
| :------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **VS Code Names the Channels**  | Channel ids come from the generated `Source/IPC/Channel.ts` registry (the TypeScript mirror of `Element/Common/Configuration/Source/Workbench/IPC/Channel.rs`); aliases and predicate prefixes come from generated `ChannelRouteMap.ts`; route prefix → tier capability comes from `ChannelRouteTier` in the same file. No route is authored in Wind.                                                                         |
| **Route Selects the Wire**      | `SelectTransport(Route)` chooses the renderer: `TauriMainProcessService` for `TauriIPC`/`TauriChannel` with `Workbench=Sky` or `TauriEvents`, `TauriChannelClient` for vanilla workbench routes, `GrpcChannelClient` for `VineGRPC`/`VineGRPCWeb`, `ServerWebSocketClient` for `ServerWS`, and no Wind channel bridge for `WebSocketDirect`/`ElectronIPC`/`None`. Every Mountain request crosses one `MountainDispatch` seam. |
| **Tier Is Data**                | `TierIPC` and per-subsystem `Tier*` values resolve from generated `Source/Utility/Tier.ts` defaults, then `globalThis.__LandTiers`, then explicit `Tier*` environment keys. An explicit env key wins over the injected map, which wins over the generated default; an unmapped prefix falls back to `TierIPC`.                                                                                                                |
| **No Silent Drops**             | Unroutable commands reject with `IPCChannelError`; stub channels warn once; failed Cocoon fallbacks reject with the real error; cancelled calls reject with `CancelledError`.                                                                                                                                                                                                                                                 |
| **Wind Owns the Route Catalog** | `Source/Configuration/Route.ts` and `RouteCatalog.ts` are the single Route/Variant reader and `R1`-`R43` catalog. Wind tracks no generated surface tree; Sky resolves its workbench surface locally.                                                                                                                                                                                                                          |
| **Shim Is Off by Default**      | `TierShim` defaults to `None`; `IPCInterceptor` is a passthrough and shim modules are dead-code-eliminated when it is.                                                                                                                                                                                                                                                                                                        |
| **Quiet Channel Service**       | `TauriMainProcessService` traces with `performance.mark()` / `performance.measure()` and the buffered `RenderDevLog` sink, never `console.*`. The generated tier reader prints one `[LandFix:Tier]` line.                                                                                                                                                                                                                     |

## System Architecture

```mermaid
graph TB
    subgraph RENDERER["Renderer - Sky / vanilla workbench page"]
        WORKBENCH["Compiled VS Code workbench"]
        PRELOAD["Preload.ts / Install - window.vscode"]
        PLAN["Route.ts / RouteCatalog.ts - ResolveRoute / RendererPlan"]
        SERVICE["TauriMainProcessService - IMainProcessService / IChannel"]
        CHANNEL["TauriChannelClient - R5 binary framing"]
        GRPC["GrpcChannelClient - Vine.RendererService"]
        SERVERWS["ServerWebSocketClient - ServerWS"]
        ROUTE["ChannelRoute - ResolveRoute"]
        TIER["Tier - Mountain / Node / NodeDeferred / WebSocket"]
        STUB["ChannelStub - StubChannels"]
        EVENT["ChannelEventBridge - sky:// events"]
        SHIM["Shim - SwallowMap / RedirectBus / Interceptors"]
        DISPATCH["MountainDispatch - Tauri invoke or gRPC"]
    end
    subgraph HOST["Host wire"]
        INVOKE["invoke MountainIPCInvoke / MountainIPCReceiveMessage"]
        EMIT["emit sky://... / cocoon:extensionHostReply"]
        FRAME["invoke MountainChannelFrame"]
        DEVLOG["RenderDevLog sink"]
    end
    subgraph TIERS["Tiers"]
        MOUNTAIN["Mountain - Rust main process"]
        COCOON["Cocoon - extension host via cocoon:request"]
        MIST["Mist - WebSocket peer"]
        VINE["Vine - gRPC server, loopback + token + optional TLS"]
        NODESERVER["Node server - ServerWS"]
    end
    WORKBENCH --> PRELOAD
    PRELOAD --> PLAN
    PLAN --> SERVICE
    PLAN --> CHANNEL
    PLAN --> GRPC
    PLAN --> SERVERWS
    SERVICE --> SHIM
    SHIM --> ROUTE
    ROUTE --> TIER
    TIER --> STUB
    TIER --> DISPATCH
    DISPATCH --> INVOKE
    INVOKE --> MOUNTAIN
    INVOKE --> COCOON
    SERVICE --> MIST
    CHANNEL --> FRAME
    FRAME --> MOUNTAIN
    GRPC --> VINE
    SERVERWS --> NODESERVER
    MOUNTAIN --> EMIT
    EMIT --> EVENT
    EVENT --> WORKBENCH
    SERVICE --> DEVLOG
```

**Connection paths:**

| Path                     | Protocol / Mechanism                                     | Use Case                                               |
| :----------------------- | :------------------------------------------------------- | :----------------------------------------------------- |
| Workbench → `Preload`    | `window.vscode` + `land-preload-ready`                   | Expose preload globals before the workbench boots      |
| `Preload` → Mountain     | Tauri `invoke("MountainIPCInvoke")`                      | Channel calls, configuration fetch                     |
| Mountain → Workbench     | Tauri `emit("sky://...")` + `ChannelEventBridge`         | Configuration, extensions, debug and decoration events |
| Service → Cocoon         | `cocoon:request` relay (`Node` / `NodeDeferred` tiers)   | Extension-host namespaces and workspace state          |
| Service → Mist           | `MistWebSocketTransport` WebSocket                       | `WebSocket` tier calls to the Mist peer                |
| Service → Vine           | `GrpcChannelClient` (`Vine.RendererService`)             | `VineGRPC` and `VineGRPCWeb` renderer routes           |
| Workbench → Mountain     | `TauriChannelClient` (`MountainChannelFrame`)            | R5 vanilla workbench IPC binary framing                |
| Workbench → Node server  | `ServerWebSocketClient` (`ServerWS`)                     | Routes where the vanilla workbench owns the wire       |
| Service → `RenderDevLog` | Tauri `invoke("RenderDevLog")`, 20 entries per 100 ms    | Dev-log sink for channel and preload diagnostics       |
| Service → Cancel         | `invoke("MountainIPCReceiveMessage")` + `Kind: "Cancel"` | Cancel an in-flight request by `correlationId`         |

---

## Preload and Install

- `Source/Preload.ts` is the standalone Tauri preload entry. It builds
  `window.vscode` from `context`, `ipcMessagePort`, `ipcRenderer`, `process`,
  `webFrame` and `webUtils` and installs it only under `IsTauri`
  (`window.__TAURI__` defined). A non-Tauri host records a `preload-shim` skip
  diagnostic and installs nothing. It answers the extension-host
  `ipcMessagePort.acquire` handshake and dispatches `land-preload-ready`.
- `Source/Function/Install/Function/Install.ts` is the single-flight installer
  used by Sky's Electron/BrowserProxy `Wind/Preload.ts` wrappers. It resolves
  configuration through `MountainGetWorkbenchConfiguration`, assigns
  `window.preloadGlobals` and `window.vscode`, sets
  `window.__WIND_PRELOAD_READY__ = true` and resolves `Ready`.
- `ResolveConfiguration` and `CreateProcess` adopt the host facts (`platform`,
  `arch`, `userEnv`, `versions`, `cwd`) from the configuration command.
  `process.versions` falls back to `node: "20.0.0"`, `electron: "0.0.0"` and the
  user-agent `chrome` value; `process.argv` is empty; `process.nextTick()` is a
  browser microtask/timer implementation; `process.cwd()` is `VSCODE_CWD`
  falling back to `appRoot`.
- `webFrame` caches zoom, writes the `--zoom-level` CSS custom property and
  forwards `window:setZoom` / `window:getZoom`; `webUtils.getPathForFile`
  returns a recorded drag-drop host path when the basename matches, else
  `file://<name>`.
- `ipcMessagePort.acquire` creates a `MessageChannel`, drives the Ready (byte 2)
  / Initialized (byte 1) handshake, forwards init data and extension-host RPC to
  Mountain as `cocoon:extensionHostMessage`, and receives Cocoon replies on the
  `cocoon:extensionHostReply` Tauri event.
- Subscriptions are tracked in a `Set` keyed by identity (not by channel), so
  `once()` disposes before the listener runs; a disposal requested before
  `listen` resolves is honoured when it does.

## Route Manifest, Catalog and Transports

- `Source/Configuration/Route.ts` is the single reader of the Route/Variant
  manifest and the `Route` record.
- `Source/Configuration/RouteCatalog.ts` maps `R1`-`R43`; the values live under
  `Source/Configuration/RouteCatalog/Value/RouteCatalog.ts`.
- `Source/Configuration/Route/Plan/SelectTransport.ts` and `RendererPlan.ts`
  select the renderer and expose the `Headless`, `Embedded`, `Remote`,
  `Offline`, `Windows`, `Workspace` and `Hosts` flags.
- `TauriMainProcessService.ts` is a barrel over
  `Source/Service/TauriMainProcessService/Service/TauriChannel.ts`,
  `Dispatch/TauriMountainDispatch.ts` and
  `Tier/_ResolveTierForRoute.ts`: tier gate, stubs, `ChannelEventBridge`,
  `LocalFileSystemChannel` from `Source/Service/Generated/IPCStat.ts`, and
  performance marks.
- `TauriChannelClient.ts` implements the R5 `MountainChannelFrame` binary IPC
  renderer using vanilla `IPCClient`/`ChannelClient` frames.
- `GrpcChannelClient.ts` is the `Vine.RendererService` renderer (`NativeH2` /
  `ConnectWeb`), loopback endpoint, token and optional TLS.
- `ServerWebSocketClient.ts` implements `ServerWS` over the vanilla IPC net
  wire (13-byte `ProtocolMessage` header and VQL payloads).
- `MistWebSocketTransport.ts` implements the Mist WebSocket RPC transport:
  secret auth, backoff 100 ms → 5 s, dead after 30 s, 5 s/15 s deadlines,
  `MistTimeoutError`.
- `Correlation.ts` supplies `RequestWithCorrelation`, the `Cancel` envelope,
  `CancelledError` and `CancellationTokenLike`.
- `RendererRegistry.ts` tracks per-window and per-host renderer instances;
  `OfflineCache.ts` handles `__INCREMENT__` cache naming and service-worker
  registration; `DisposableLeakTracker.ts` is dev-only behind
  `__TRACK_DISPOSABLES__` and a strict no-op in production.

## Tier Routing

`TiersOf(Env)` resolves the effective tier set from the generated defaults,
then `globalThis.__LandTiers`, then explicit `Tier*` environment keys.
`TierIPC` and per-subsystem `Tier*` values decide which backend serves a
channel prefix:

- `Mountain` (default) - all calls route to Mountain through
  `MountainDispatch` / Tauri `MountainIPCInvoke`.
- `Node` - calls bypass Mountain and go to Cocoon through `cocoon:request`.
- `NodeDeferred` - Mountain first; on `undefined` or error, falls back to
  Cocoon.
- `WebSocket` - routes to the Mist peer when `TierWebSocket` is not `Disabled`
  and Mist is available.

The generated `Source/Utility/Tier.ts` and `.env.Land` are the source of truth
for the current key list; the older hand-written per-subsystem table is not
reproduced here.

## TauriMainProcessService Dispatch

`TauriMainProcessService` is a drop-in replacement for VS Code's
`ElectronIPCMainProcessService`. It caches one `TauriChannel` per requested
channel name, resolves its wire prefix with `ResolveRoute`, and handles
`channel.call()` and `channel.listen()`.

- `channel.call()` short-circuits the fire-and-forget `logger` channel, answers
  a stub-listed command from `StubChannels` (warn-once, no invoke), then
  dispatches by the resolved tier: `Node` to Cocoon through `cocoon:request`,
  `WebSocket` to Mist when available, `NodeDeferred` to Mountain first and
  Cocoon on `undefined` or error, and every other tier to Mountain through
  `MountainDispatch`.
- `channel.listen()` resolves through `ChannelEventBridge` when the route
  selects the `sky://` event bridge, through the dispatch's `Listen` (gRPC
  `Watch`) when available, through `readFileStream` for `localFilesystem`, or a
  traced no-op.
- A channel with no declared wire prefix rejects with `IPCChannelError` naming
  the channel and method. `StubRows` is empty, so every channel is served by a
  Mountain handler or an explicit error.

## Filesystem Watch Correlation and Provider Override

### Watch registry

`Source/FileSystem/Implementation/WatchRegistry.ts` keeps an in-memory
handle → watch-root registry:

- `RecordWatchHandle(handle, root, options)` stores one `WatchRegistration`
  keyed by the normalized handle (`string`, or finite `number` as string) with
  the watched root URI, normalized root path and `recursive`/`excludes`.
  Re-recording a handle replaces its entry. `ForgetWatchHandle(registration)`
  removes only the exact registration it is given; `LookupWatchHandle`,
  `HasWatchMetadata`, `ListWatchHandles` and `ResetWatchRegistry` expose the
  rest.
- `MapWatchFileChanges(payload, scheme)` maps one `sky://vfs/fileChange`
  payload to workbench `{ resource, type }` changes. `{ handle, changes }`
  batches revive each change (URI string, URI components or path string), keep
  finite numeric types for the scheme, and filter to the registered watch root
  (respecting `recursive`/`excludes`); a batch for an unknown handle is dropped
  while any registration exists. `{ handle, kind, path }` events map
  `create`/`change`/`delete` to types 1/0/2 relative to the registered root. A
  `rename`/`moved` event carrying an old path emits delete (2) for the old path
  and create (1) for the new one; a rename without an old path emits only
  create. Paths outside the root, nested paths for a non-recursive watch and
  excluded globs are dropped. When the registry is empty (legacy hosts or
  registrations predating metadata), events fall back to the previous
  `file`-scheme path mapping and scheme-filtered batches.
- `FileSystemProviderImplementation.watch` records metadata after `file:watch`
  resolves, forwards `excludes`/`recursive`, and its dispose forgets the exact
  registration and unwatches late tokens.
  `WorkbenchIntegrationImplementation`'s `onDidChangeFile` subscribes to
  `sky://vfs/fileChange` and coalesces identical `resource`/`type` changes
  within 100 ms per subscription.

**Limits:** metadata is in-memory and per Wind module instance; it is not
persisted or sent to Mountain. Events arriving before the asynchronous
`file:watch` registration resolves see an empty registry and use the legacy
fallback. While other watchers have metadata, events for unknown handles are
dropped. Glob matching supports `**`, `*` and `?`; brace alternation and
character classes are literals. Rename payloads without an old path emit a
single create. `onDidChangeFile` only receives changes on a Tauri host; without
`__TAURI__.event.listen` or `__TAURI_INTERNALS__` the subscription is a no-op.
`ResetWatchRegistry` does not clear active watcher entries.

### `unregisterDefaultProviders`

`WorkbenchIntegrationImplementation.ts` builds the single
`WorkbenchIntegration` service (`buildWorkbenchIntegrationService()`; also the
default export). `unregisterDefaultProviders()` performs a real override when
the workbench exposes `IFileService` through
`__CEL_SERVICES__.File`/`FileService`: it removes the default `file` provider
from `FileService.provider` (the browser workbench registers its
HTML/IndexedDB provider there) and remembers it for `reset()`. Without the hook
it keeps the documented globals-only fallback: the provider is exposed only
through `window.__MOUNTAIN_FS_PROVIDER__` / `window.__MOUNTAIN_FS_SCHEME__` and
`unregisterDefaultProviders` records a message and a flag only.

`registerProvider(scheme)` wraps `FileSystemProvider.provider` in a string-URI
adapter (including `watch`) and, when `IFileService.registerProvider` is
exposed, registers a workbench `IFileSystemProvider` adapter with capabilities
`FileReadWrite` and `stat`/`readFile`/`writeFile`/`delete`/`mkdir`/`readdir`/
`rename`/`copy`/`watch` for the scheme, displacing any existing provider and
remembering it for `reset()`. `reset()` disposes the workbench provider
registration, restores displaced default providers, removes the globals and
resets state without notifying listeners.

**Limits:** `unregisterDefaultProviders` only targets the default `file`
scheme. Without `__CEL_SERVICES__.File`, `serviceCollectionAccessible` is
always `false`. `isWorkbenchReady` requires `window.vscode.workspace` and
`window.monaco`, not a service collection.

## Opt-in Shim

The tracked shim lives in `Source/Shim/` and is gated by `TierShim` (default
`None`). `Gate.ts` reads the build-time `__LandTier_Shim__` define when
substituted, else `ShimLevelOf(WindRoute)`, else `"None"`. A `None` build folds
`IsEnabled` to `false` and dead-code-eliminates the shim modules.

| Module                  | Role                                                                                                                                                           |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SwallowMap.ts`         | First-match decision engine over the generated rules (`Generated/SwallowRules.ts`); `decide(method, params?)` returns the first matching rule or `PASSTHROUGH` |
| `RedirectBus.ts`        | Registration and routing of handlers for swallowed IPC events                                                                                                  |
| `IPCInterceptor.ts`     | Gates `MountainIPCInvoke` through `SwallowMap` and `RedirectBus` (`Intercept`, `createInterceptedInvoke`)                                                      |
| `EventInterceptor.ts`   | Registers service redirects; at `Own`/`Preempt` replaces `EventTarget.prototype.addEventListener` for swallowed event types                                    |
| `AsyncProxy.ts`         | Batches zero-delay timeouts; other timers delegate to captured originals                                                                                       |
| `ServiceRedirects.ts`   | Forwards `configuration:*`, `keybinding:*`, `notification:*`, `product:*`, gallery, dialog, status-bar and theme families to Mountain                          |
| `QuickInputRedirect.ts` | Answers `quickInput:showQuickPick` and `quickInput:showInputBox` through the workbench QuickInput service                                                      |
| `NetworkProxy.ts`       | No-op; Rest owns telemetry endpoint blocking and `vscode-file://`                                                                                              |
| `Gate.ts`               | `TierShim` predicates (`IsEnabled`, `IsProxy`, `IsReplace`, `IsOwn`, `IsPreempt`)                                                                              |

See [`/Doc/low-level-shim`](/Doc/low-level-shim) for the full shim system,
including the Mountain Rust-side gate. `TierShim` values are `None`, `Proxy`,
`Replace`, `Own` and `Preempt`; there is no runtime override.

## Build, Security and Telemetry

- **Build.** `Source/prepublishOnly.sh` drives `Rest Compile`; `Source/Run.sh`
  is the dev-loop wrapper. The package exports
  `./Configuration/Defines.js` and `./*`. The current `package.json` has no
  `effect` dependency and no ESBuild codegen pipeline.
- **Preload security.** `window.vscode` is installed only under `IsTauri`.
  `webFrame`/`webUtils` forwarding is limited to the documented surfaces.
- **Telemetry.** OTLP-only and dev-opt-in. The shared `.env.Land.Telemetry`
  overlay sets `Emit=false`, `Capture=false`, an empty `Trace` and `Record=0`;
  release builds ship with zero telemetry. `TauriMainProcessService` emits
  `performance.mark()` / `performance.measure()` and buffered `RenderDevLog`
  lines instead of `console.*`.
- **Performance claims.** Earlier latency figures, "sub-5 ms" service lookups
  and "near-native" overhead statements are not supported by a benchmark in
  the current sources and are not repeated here. The observable cost model is
  the shim gating above: a `None` build has the shim modules eliminated; an
  enabled build pays one first-match rule evaluation per intercepted invoke
  plus redirect dispatch for swallowed methods.

For Reactor/Substrate runtime internals see [`/Doc/reactor`](/Doc/reactor) and
[`/Doc/substrate`](/Doc/substrate). Wind is the renderer compatibility layer,
not a Reactor implementation.

## Related Documentation

- [Wind overview](/Doc/wind)
- [Sky Deep Dive](/Doc/deep-dive-sky)
- [Mountain Deep Dive](/Doc/deep-dive-mountain)
- [Rest](/Doc/rest) - compiler and compiled tree owner
- [Polyfills](/Doc/polyfills) - preload and shell polyfills
- [Low-Level Shim](/Doc/low-level-shim) - full Wind/Mountain shim system

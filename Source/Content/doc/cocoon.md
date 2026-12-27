---
title: "Cocoon"
section: "Elements"
order: 1
description:
    "The Node.js extension host for Land. Hosts the vanilla VS Code extension
    host compiled by Rest in-process, speaks the stock RPCProtocol/MainContext
    protocol, and exposes the loopback Vine.CocoonService gRPC surface so
    Mountain can send reverse cocoon:notify / cocoon:request calls."
---

<a id="cocoon-extension-host"></a>

This page follows one extension call to whichever layer answers it: the vanilla
VS Code `extHost` source compiled by [`Rest`](https://github.com/CodeEditorLand/Rest)
and hosted in `Node.js` by [`Cocoon`](https://github.com/CodeEditorLand/Cocoon), a
native handler in [`Mountain`](https://github.com/CodeEditorLand/Mountain), or a
module that the workbench itself loaded from the compiled tree.

## Overview 📋

[`Cocoon`](https://github.com/CodeEditorLand/Cocoon) is the `Node.js` extension
host for the [`Land`](https://github.com/CodeEditorLand/Land) code editor. It does
not reimplement the VS Code extension API. Instead it hosts the vanilla extension
host compiled by [`Rest`](https://github.com/CodeEditorLand/Rest)
(`out/vs/workbench/api/node/extensionHostProcess.js`) in the same process and
speaks the vanilla `RPCProtocol` / `MainContext` / `ExtHostContext` protocol with
it. The entry sets `_VSCODE_FILE_ROOT` and imports the compiled extension host
directly.

- Extensions load from their normal folders and manifests and call the standard
  `vscode` API. Cocoon owns process startup, initialization data and protocol
  plumbing, not a second API shim.
- Cocoon resolves the Rest output, builds `InitData` from `product.json` and
  installed extension manifests (or normalizes the payload Mountain supplies
  through `LAND_INIT_DATA_FILE`), opens a loopback Unix socket or Windows named
  pipe, sets `VSCODE_EXTHOST_IPC_HOOK` and `VSCODE_PARENT_PID`, and drives the
  handshake.
- Cocoon also serves the inbound `Vine.CocoonService` gRPC endpoints on loopback
  (`COCOON_GRPC_PORT`, default `50052`) so Mountain can send reverse
  `cocoon:notify` / `cocoon:request` calls into the hosted extension host, and
  forwards `MainContext` `Relay` calls to Mountain's
  `Vine.CocoonService/ProcessMountainRequest`.
- Cocoon hosts the JavaScript/TypeScript extension host; [`Grove`](https://github.com/CodeEditorLand/Grove)
  is the separate Rust/Wasmtime extension host for native extensions.

| Attribute    | Value                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | `TypeScript` / `JavaScript` (ESM; Node.js `>=24`)                                                                                     |
| Runtime      | `Node.js`, single process on the default `CocoonInProcess` route                                                                      |
| IPC          | Stock `RPCProtocol` / `MainContext` over a private loopback socket or named pipe; `Vine.CocoonService` gRPC on loopback               |
| Dependencies | `@codeeditorland/rest` (compiled VS Code tree and protocol modules), `@codeeditorland/wind` (build defines and configuration helpers) |
| Managed by   | [`Mountain`](https://github.com/CodeEditorLand/Mountain); a crash exits Cocoon and Mountain restarts it                               |
| Build        | `Rest Compile` (OXC) then `Rest Bundle` (Rolldown) via `Source/prepublishOnly.sh`                                                     |

> [!NOTE]
> **Verification status (2026-12-27).** Land root `HEAD` (`d8c80b5f`) pins
> `Element` at `cc2ebac2`, while the clean `Element` checkout is `a0dcb144`.
> The Cocoon architecture below is read from the checked-out
> `Element/Cocoon` `HEAD` `77edd905` and its `README.md`. The reverse-policy
> reconciliation described under [Reverse bridge](#reverse-bridge) is committed
> in `Element/Cocoon` (`a5d2a94`) but is not yet contained in the commit pinned
> by Land root `HEAD`.

## Architecture 🏗️

### Module Map 🗺️

| Path                                                                            | Purpose                                                                                                                                                                    |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Source/Bootstrap/Implementation/Cocoon/Main.ts`                                | Composition root: resolves the Rest output, builds `InitData`, selects hosting/transport, starts the Vine server, imports the vanilla extension host and drives activation |
| `Source/Bootstrap/Implementation/Cocoon/Port.ts`                                | `RunPort` - shared `Ready` → `InitData` → `Initialized` → `RPCProtocol` handshake over a `MessagePortLike`                                                                 |
| `Source/Bootstrap/Implementation/Cocoon/Hosting.ts`                             | `HostingPlan`: `CocoonInProcess` (default), `CocoonChild`, `WebWorker`, `ServerChild`, `None`, `WASM`/unsupported                                                          |
| `Source/Bootstrap/Implementation/Cocoon/{Child,Worker,Stdio,Lifecycle}.ts`      | Explicit child, worker and stdio hosting variants; exit codes, termination budget and parent watch                                                                         |
| `Source/Protocol/MainContext.ts`                                                | `MainContext` classification, native bootstrap replies, ledger and handler registration                                                                                    |
| `Source/Protocol/Relay.ts`                                                      | Route-aware gRPC transport to Mountain's `Vine.CocoonService/ProcessMountainRequest`                                                                                       |
| `Source/Protocol/Reverse.ts`                                                    | Reverse dispatcher: `cocoon:notify` / `cocoon:request` mapped onto `ExtHostContext` proxies, backed by generated route tables                                              |
| `Source/Protocol/Server.ts`                                                     | Cocoon-side `Vine.CocoonService` HTTP/2 gRPC server, token check, cancellation and extension-host frame relay                                                              |
| `Source/Protocol/EditorFlow.ts`                                                 | Editor/selection/active-editor/tab mirror and state machine                                                                                                                |
| `Source/Protocol/Drive.ts`                                                      | `Drive`/`DriveCalls`/`DeltaCalls`: initializes workspace/configuration, starts the extension host, activates events and applies deltas                                     |
| `Source/Protocol/InitData.ts`                                                   | `BuildInitData` / `NormalizeInitData` / `VerifyCommit` / `VerifyPackaging`: init payload, extension scan and defaults                                                      |
| `Source/Protocol/Rest.ts`                                                       | `ResolveOut`: resolves the compiled Rest output                                                                                                                            |
| `Source/Protocol/Socket.ts`                                                     | `PipePath` / `Listen` / `TransportPlan` / `SocketSource` / `Inherited`: IPC listener and transport selection                                                               |
| `Source/Protocol/Handshake.ts`                                                  | `CreateHandshake`: `Ready` → `Initialized` → `RPC` state machine                                                                                                           |
| `Source/Protocol/Tiles.ts`                                                      | `CocoonTiles` (5 `DriveCalls` + 1 `DeltaCalls` + 6 `Native`) and `InitDataDefaults`                                                                                        |
| `Source/Protocol/ReverseDefaults.ts`                                            | Buffer / `SerializableObjectWithBuffers` helpers and extension-host lifecycle / storage-flush state machine                                                                |
| `Source/Protocol/Generated/ReverseRoutes.ts`, `ReversePolicy.ts`                | Generated reverse-route table (`Maintain Codegen Reverse`) and authored reverse-route policy with derived route facts                                                      |
| `Source/Bridge/MainContext.ts`                                                  | `RegisterBridge`: generated `MainContext` handlers forwarding `Relay` calls to Mountain                                                                                    |
| `Source/Configuration/{Route,Variants,BundlePlan}.ts`                           | Route record, hosting/transport variants and `Rest Bundle` define/target plan; compiled to `Configuration/` by `Rest Compile`                                              |
| `Source/Debug/Server.ts`                                                        | Opt-in loopback HTTP inspection surface on `127.0.0.1:9934`                                                                                                                |
| `Source/Telemetry/`                                                             | Dev-only opt-in OTLP `resourceSpans` export (`CaptureSpan`, `WithSpan`, `TraceIdentifier`)                                                                                 |
| `Source/Hooks/`, `Source/Services/Dev/Log.ts`, `Source/Utility/Land/Fix/Log.ts` | Optional telemetry/debug/dev-log hooks and the `CocoonDevLog` / `LandFixLog` loggers                                                                                       |
| `Source/Export.ts`                                                              | Export dialect and payload contracts scanned by Exchange                                                                                                                   |

### Hosting and transport variants

| Hosting plan      | Behaviour                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------- |
| `CocoonInProcess` | **Default.** Imports `extensionHostProcess.js` from the Rest output in the Cocoon process |
| `CocoonChild`     | `RunChild` (`LAND_EXTHOST_CHILD=1`); delegates to a child process                         |
| `WebWorker`       | `RunWorker`; `worker_threads` + `MessagePort`                                             |
| `Stdio`           | `RunStdio`; stdio-framed child                                                            |
| `ServerChild`     | Reports External and returns; no in-process host                                          |

Transport rows are `Pipe`, `Bridge`, `InheritedSocket`, `MessagePort` and
`Stdio`. `Hosting.ts` resolves the hosting plan and `Source/Protocol/Socket.ts`
resolves the transport plan. A plain `Browser` host is not a Cocoon hosting
route.

### Startup sequence

```text
1. Node.js process starts
2. Resolve the Rest output (LAND_VSCODE_OUT, @codeeditorland/rest/Target/Microsoft/VSCode/out,
   or sibling Rest/ and Static/Application paths)
3. Build InitData from product.json and LAND_EXTENSION_DIRS, or normalize
   LAND_INIT_DATA_FILE supplied by Mountain
4. Open the private loopback transport (Unix socket or Windows named pipe) and
   start the Cocoon Vine gRPC server on 127.0.0.1:${COCOON_GRPC_PORT || 50052}
5. Set _VSCODE_FILE_ROOT, VSCODE_EXTHOST_IPC_HOOK and VSCODE_PARENT_PID, then
   import extensionHostProcess.js in the same process on CocoonInProcess
6. Run the handshake: Ready -> InitData -> Initialized -> RPCProtocol
7. Register MainContext handlers (Relay to Mountain and six authored Native
   bootstrap replies) and the reverse dispatcher
8. Run $initializeWorkspace, $initializeConfiguration, $startExtensionHost and
   $activateByEvent
```

The handshake has a 30 s default timeout (`DefaultHandshakeTimeoutMs` =
`30000`). Activation, dependency ordering and extension lifecycle are owned by
the vanilla extension host imported from Rest; Cocoon does not carry a separate
`ExtensionHost.ts`, `RequireInterceptor.ts` or `ApiFactory.ts`.

### Reverse bridge

`Source/Protocol/Reverse.ts` maps Mountain/Sky reverse calls onto the hosted
extension host's `ExtHostContext` proxies. The generated `ReverseRoutes.ts`
manifest owns which keys and kinds are dispatchable; the hand tables in
`Reverse.ts` supply payload normalization and dynamic selectors. Unmapped keys
keep the `Unimplemented` / `NotFound` errors. `ReversePolicy.ts` is the single
committed authored policy table consumed by the generator, the audit and the
parity tests.

**Recent change (2026-12-27, committed in `Element/Cocoon` as `a5d2a94`).**
`Source/Protocol/Generated/ReversePolicy.ts` was reconciled against the current
protocol facts: the stale sender-derived keys
`ExtHostChatProvider$acceptResponseDone`, `ExtHostChatProvider$acceptResponsePart`
and `$acceptTerminalProcessExit` were removed from `RouteKeyGroups`; the legacy
terminal notification aliases, `$provideFileDecoration` and
`ExtHostDebug$sendDAPRequest` were registered in a dynamic-sender group. The
generated reverse manifest was refreshed and `Maintain Codegen Reverse --DryRun`
passed per the wave-10 notes. This is a route-table/policy correction, not a
claim that every reverse route is behaviourally complete. `a5d2a94` is an
ancestor of the checked-out `77edd905`; it is not an ancestor of the Cocoon
commit `00497f3a` pinned by Land root `HEAD`.

For the Reactor/Substrate runtime architecture see [`/Doc/reactor`](/Doc/reactor)
and [`/Doc/substrate`](/Doc/substrate). Those layers are separate from the
Cocoon host; Cocoon's contract with the rest of Land is the protocol and
reverse-route surface described here.

## gRPC Communication 🌐

Cocoon runs a `Vine.CocoonService` HTTP/2 gRPC server bound to `127.0.0.1` on
`COCOON_GRPC_PORT` (default `50052`). The inbound server is cleartext HTTP/2 on
loopback with the `x-vine-auth-token` check; outbound `Relay` uses the same Vine
contract with optional TLS. The server handles
`ProcessMountainRequest`, `SendMountainNotification`, `CancelOperation` and
`OpenChannelFromMountain`, and relays raw extension-host frames to Mountain's
`/Vine.MountainService/SendCocoonNotification` (`extensionHostMessage`).

| Feature        | Implementation                                                                                  |
| -------------- | ----------------------------------------------------------------------------------------------- |
| Inbound server | `Source/Protocol/Server.ts`; token check, cancellation and extension-host frame relay           |
| Outbound relay | `Source/Protocol/Relay.ts` → `Vine.CocoonService/ProcessMountainRequest`                        |
| Reverse calls  | `Source/Protocol/Reverse.ts`; `cocoon:notify` / `cocoon:request` onto `ExtHostContext` proxies  |
| Cancellation   | `CancelOperation` and per-request cancellation tokens; `EditorFlow`/`Drive` handle flow updates |

## Debugging and Telemetry 🔬

- **Debug server.** `Source/Debug/Server.ts` starts only when
  `DebugServer=cocoon` or `both` (default port `9934`) and binds `127.0.0.1`
  only. It exposes `/health`, `/layers`, `/execute`, `/extensions`, `/commands`,
  `/command` and `/processes`; `/health` carries the `MainContext` ledger
  snapshot.
- **Telemetry.** OTLP only and development-opt-in. `ReadConfiguration` treats
  `Emit` as `Emit AND Capture AND NODE_ENV !== "production"`; span timestamps are
  Unix-epoch nanoseconds. The current `.env.Land.Telemetry` overlay sets
  `Emit=false`, `Capture=false`, `Trace=` and `Record=0`. There is no PostHog
  path in the current Cocoon package.
- **Logging.** `CocoonDevLog` writes `[DEV:<TAG>]` lines to `process.stdout`
  when the tag is enabled; `LandFixLog` writes `[LandFix:<Tag>]` lines controlled
  by `Mend`. Both survive the minified production bundle. Optional
  `Telemetry`/`Debug`/`DevLog` hooks are gated by `LAND_COCOON_HOOKS`.

## VS Code API Coverage 🔬

Because the stock extension host runs unmodified, API coverage is the coverage
of the Rest-compiled VS Code tree plus the reverse/relay routes Cocoon supplies.
The authoritative snapshot is
[`Documentation/GitHub/VSCode-API-Coverage-Matrix.md`](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/VSCode-API-Coverage-Matrix.md).
The wave-10 notes record a coverage-matrix snapshot of 105 headline operations
across 16 namespace groups: 55 Working, 6 Working (limits), 1 Working (always
undefined) and 43 Partial. That matrix is a snapshot and should be regenerated
from facts; it is not a claim of complete behavioural parity. In particular,
language features, debug, authentication, notebooks, tests and chat still carry
documented partial operations.

## Related Documentation 📖

- [Mountain](/Doc/mountain) - native host, `ProcessManagement` and gRPC server
- [Wind](/Doc/wind) - renderer-side Electron → Tauri compatibility layer
- [Sky](/Doc/sky) - Astro UI layer and workbench shells
- [Rest](/Doc/rest) - compiler that owns the compiled VS Code tree Cocoon hosts
- [Vine](/Doc/vine) - gRPC protocol definitions
- [Polyfills](/Doc/polyfills) - initialization prelude and compatibility shims
- [VSCode-API-Coverage-Matrix](/Doc/vscode-api-coverage) - API status snapshot
- [VS Code Source Validation Checklist](/Doc/cocoon-vscode-validation) - historical 2025-01-28 checklist

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - the tracked Wind/Mountain shim system
- [🔵 Coverage / Telemetry](/Doc/coverage) - application-level service routing

## Credits 💎

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Cocoon) |
[Report an Issue](https://github.com/CodeEditorLand/Cocoon/issues)

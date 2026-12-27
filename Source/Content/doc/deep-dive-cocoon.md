---
title: "Cocoon - Deep Dive"
navTitle: "Cocoon"
section: "Deep Dive"
order: 1
description: "Internals of the Cocoon extension host: the Main.ts composition root, single-process hosting, initialization data, loopback socket and RPCProtocol handshake, MainContext relay, reverse-route policy and generated tables, EditorFlow, and the loopback Vine.CocoonService gRPC server."
---

<a id="cocoon---deep-dive"></a>

Cocoon is the `Node.js` extension host for Land. This page covers its internal
mechanics: how `Main.ts` composes the host, how initialization data and the
loopback transport are built, how the stock `RPCProtocol` handshake and
`MainContext` relay work, how reverse calls from Mountain/Sky reach the hosted
extension host, and how the loopback `Vine.CocoonService` gRPC server is wired.

> [!NOTE]
> **Verification status (2026-12-27).** Land root `HEAD` (`d8c80b5f`) pins
> `Element` at `cc2ebac2`; the clean `Element` checkout is `a0dcb144` and
> `Element/Cocoon` is at `77edd905`. The mechanics below are read from the
> checked-out Cocoon `README.md` and `Source/Protocol/` contracts. The recent
> reverse-policy reconciliation (`a5d2a94`) is committed in Cocoon and present
> in the checkout, but is not in the Cocoon commit pinned by Land root `HEAD`.

---

## Core Architecture Principles

| Principle                   | Description                                                                                                                                                                       | Key Components                                                                       |
| :-------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------- |
| **Host, Don't Reimplement** | The vanilla VS Code extension host is the runtime. Cocoon owns process startup, initialization data and protocol plumbing, not a second API shim.                                 | `Source/Bootstrap/Implementation/Cocoon/Main.ts`                                     |
| **Stock Protocol**          | Speaks `RPCProtocol` / `MainContext` / `ExtHostContext` loaded from the Rest output, so the hosted host sees the same wire protocol as VS Code.                                   | `PersistentProtocol`, `RPCProtocol`, `RegisterMainHandlers`, `Drive`                 |
| **Data In, Not Code**       | Initialization data is synthesized JSON from `product.json` and manifests with environment overrides, or normalized from `LAND_INIT_DATA_FILE`; no extension API is hand-written. | `BuildInitData`, `ScanExtensions`, `LAND_*`                                          |
| **Loopback Only**           | Extension-host IPC uses a private temp socket or named pipe; the Vine gRPC server binds `127.0.0.1` and the optional `DebugServer` binds `127.0.0.1` only.                        | `Source/Protocol/Socket.ts`, `Source/Protocol/Server.ts`, `Source/Debug/Server.ts`   |
| **Production Silence**      | Telemetry is OTLP-only and dev-opt-in; only the opt-in `DebugServer` and OTLP exporter remain, gated by `NODE_ENV`, `Capture` and `Emit`; Rolldown removes dead code.             | `Source/Telemetry/*`, `Source/Debug/Server.ts`, `Source/Configuration/BundlePlan.ts` |

### A note on Effect-TS and the old shim architecture

The current Cocoon package has no `effect` / `@effect/*` dependency and no
`Source` file imports `effect`; `package.json` depends on
`@codeeditorland/rest` and `@codeeditorland/wind`. The bootstrap is plain
`async`/`await` Node.js code, and the extension API is the stock VS Code API
inside the hosted `extensionHostProcess.js`. Earlier revisions of this page
described `Effect/Bootstrap.ts`, `Layer.succeed`, a `ManagedRuntime`, an
`ApiFactory` and a `RequireInterceptor`; those modules are not present in the
current `Source/` tree. The relevant design is the "host, don't reimplement"
row above.

---

## 1. `Main.ts` (The Composition Root)

`Source/Bootstrap/Implementation/Cocoon/Main.ts` is the single entry point. It
is a composition root over `Source/Protocol/{Rest,InitData,Socket,Handshake,MainContext,Drive,Reverse,Server}.ts`
and `Source/Bootstrap/Implementation/Cocoon/Port.ts`. Its work:

1. **Resolve the Rest output.** `Source/Protocol/Rest.ts` (`ResolveOut`) looks
   for `LAND_VSCODE_OUT`, `@codeeditorland/rest/Target/Microsoft/VSCode/out`,
   or sibling `Rest/` / `Static/Application` paths. The compiled tree supplies
   `vs/workbench/api/node/extensionHostProcess.js` and the protocol modules.
2. **Build initialization data.** `Source/Protocol/InitData.ts` either honors
   `LAND_INIT_DATA_FILE` (normalizing the payload Mountain supplies) or builds
   `InitData` from `product.json` and extension manifests scanned from
   `LAND_EXTENSION_DIRS` (or the Rest `extensions/` directory).
3. **Open the private transport.** `Source/Protocol/Socket.ts` creates a Unix
   socket or Windows named pipe (or wraps an inherited socket) and the entry
   sets `VSCODE_EXTHOST_IPC_HOOK` and `VSCODE_PARENT_PID`.
4. **Start the Vine server.** `Source/Protocol/Server.ts` starts
   `Vine.CocoonService` on `127.0.0.1:${COCOON_GRPC_PORT || 50052}` beside the
   socket listener on the listener path.
5. **Import the vanilla extension host.** Sets `_VSCODE_FILE_ROOT` and imports
   `vs/workbench/api/node/extensionHostProcess.js` in the same process on the
   default `CocoonInProcess` route.
6. **Handshake and drive.** Runs `Ready` → `InitData` → `Initialized` →
   `RPCProtocol`, registers `MainContext` handlers and the reverse dispatcher,
   then calls `$initializeWorkspace`, `$initializeConfiguration`,
   `$startExtensionHost` and `$activateByEvent`.

The handshake timeout is `DefaultHandshakeTimeoutMs = 30000` (30 s).

## 2. Hosting, Transport and Lifecycle

| Module                                                    | Role                                                                                                                                               |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Bootstrap/Implementation/Cocoon/Hosting.ts`              | `HostingPlan` selection: `CocoonInProcess` (default), `CocoonChild`, `WebWorker`, `ServerChild`, `None`, `WASM`/unsupported                        |
| `Bootstrap/Implementation/Cocoon/{Child,Worker,Stdio}.ts` | `RunChild` (`LAND_EXTHOST_CHILD=1`), `RunWorker` (`worker_threads` + `MessagePort`) and `RunStdio` (stdio-framed child) for explicit selection     |
| `Bootstrap/Implementation/Cocoon/Port.ts`                 | `RunPort`: shared `Ready` → `InitData` → `Initialized` → `RPCProtocol` handshake over a `MessagePortLike`                                          |
| `Bootstrap/Implementation/Cocoon/Lifecycle.ts`            | Exit-code naming, termination budget, parent watch and child terminate helpers                                                                     |
| `Configuration/Variants.ts`                               | Content, hosting and transport variants                                                                                                            |
| `Protocol/Socket.ts`                                      | `PipePath` / `Listen` / `TransportPlan` / `SocketSource` / `Inherited`; transport rows `Pipe`, `Bridge`, `InheritedSocket`, `MessagePort`, `Stdio` |

A crash in the hosted extension host exits the Cocoon process; Mountain owns
restart. Cocoon does not spawn one process per extension on the default route.

## 3. Initialization Data and Handshake

- `BuildInitData` / `NormalizeInitData` / `VerifyCommit` / `VerifyPackaging`
  live in `Source/Protocol/InitData.ts`. The payload covers workspace data,
  extension manifests, configuration and product metadata expected by the
  stock extension host.
- `Source/Protocol/Handshake.ts` (`CreateHandshake`) is the `Ready` →
  `Initialized` → `RPC` state machine. `Source/Protocol/Port.ts` (inside
  `Bootstrap/Implementation/Cocoon`) shares the same sequence over a
  `MessagePortLike`.
- `Source/Protocol/Tiles.ts` defines `CocoonTiles`: 5 `DriveCalls`, 1
  `DeltaCalls` and 6 `Native` rows, plus `InitDataDefaults`.

## 4. `MainContext`, Relay and Drive

`Source/Protocol/MainContext.ts` classifies `MainContext` calls, supplies six
authored native bootstrap replies and registers handlers. Calls that belong to
the native host are forwarded through `Source/Protocol/Relay.ts` to Mountain's
`Vine.CocoonService/ProcessMountainRequest` using the route-aware gRPC
transport. `Source/Bridge/MainContext.ts` (`RegisterBridge`) installs the
generated `MainContext` handlers that forward `Relay` calls.

`Source/Protocol/Drive.ts` contains `Drive`, `DriveCalls` and `DeltaCalls`:
it initializes workspace and configuration, starts the extension host,
activates events and applies extension deltas. Extension activation order,
dependency handling and the `ExtensionContext` (including storage and secrets)
are provided by the stock extension host and Mountain's storage/encryption
services; Cocoon does not maintain a second extension registry or a
`PrimeStorageCaches` implementation.

## 5. Reverse Bridge and Reverse-Route Policy

`Source/Protocol/Reverse.ts` is the reverse dispatcher for calls arriving from
Mountain/Sky:

- `ReverseRegistry` / `CreateReverseRegistry` derive runtime dispatch tables
  from the generated `ReverseRoutes` manifest and the hand handler tables.
  Generated rows own which keys and kinds are dispatchable; hand tables supply
  `Run` (payload normalization and dynamic selectors).
- `DispatchNotification` / `DispatchRequest` read the derived registry and keep
  the unmapped `Unimplemented` / `NotFound` errors.
- `ReverseNotifications` / `ReverseRequests` are keyed by the Mountain method
  name Sky passes to `cocoon:notify` / `cocoon:request` and map each method to
  an `ExtHostContext` shape and `$` method on the hosted vanilla extension host.
- `Source/Protocol/Generated/ReverseRoutes.ts` is generated by
  `Maintain Codegen Reverse`; `ReversePolicy.ts` is the single committed
  authored policy table. `RouteFacts` is a generated parity output: the
  generator rewrites it from derived rows and the parity tests prove it equals
  the live tables in `Protocol/Reverse.ts`.

### Recent reconciliation (2026-12-27)

The wave-10 disk-cleanup rebuild exposed a drift between the authored
`ReversePolicy.ts` and the derived route facts. `Element/Cocoon` commit
`a5d2a94` (`refactor(protocol): Prune stale reverse routes and normalize
provenance`) corrected it:

- Removed sender-derived keys `ExtHostChatProvider$acceptResponseDone`,
  `ExtHostChatProvider$acceptResponsePart` and `$acceptTerminalProcessExit`
  from `RouteKeyGroups`.
- Registered the legacy terminal notification aliases, `$provideFileDecoration`
  and `ExtHostDebug$sendDAPRequest` in a dynamic-sender group.
- Refreshed `ReverseRoutes.ts`; `Maintain Codegen Reverse --DryRun` passed and
  the build regenerated the reverse manifest.

The policy's own limits still apply: it is a route-table contract, dynamic
selectors are `|`-joined target unions resolved through `DynamicShapeTargets` /
`DynamicProxyTargets`, and unmapped senders remain recorded in the audit-only
policy tables. This change does not assert behavioural completeness of the
underlying language features, debug or chat APIs.

## 6. `EditorFlow`

`Source/Protocol/EditorFlow.ts` keeps the full-state editor/selection/
active-editor/tab mirror and its state machine. It consumes editor and tab
snapshots from the hosted extension host and emits the corresponding flow
updates. The wave-9 notes record an empty-snapshot fix: when no group is
mirrored it probes `$acceptEditorTabModel([])` and forwards later empty updates
if accepted; an unsupported rejection is remembered. This is an internal
state-mirroring fix, not a new public API guarantee.

## 7. Loopback Vine gRPC Server

`Source/Protocol/Server.ts` runs the Cocoon-side `Vine.CocoonService` HTTP/2
server on `127.0.0.1:${COCOON_GRPC_PORT || 50052}`. It is cleartext HTTP/2 on
loopback with the `x-vine-auth-token` check. It handles:

- `ProcessMountainRequest` - Mountain-originated reverse requests into
  `ExtHostContext` proxies.
- `SendMountainNotification` - reverse notifications.
- `CancelOperation` - cancellation of in-flight reverse work.
- `OpenChannelFromMountain` - channel opens.
- Raw extension-host frame relay to Mountain's
  `/Vine.MountainService/SendCocoonNotification` (`extensionHostMessage`).

Outbound `Relay` calls use the same Vine contract with optional TLS. The
generated `ReverseRoutes` manifest is the dispatch source; hand tables in
`Reverse.ts` supply normalization. The wave-10 notes also record that Mountain
binds IPC cancellation tokens to in-flight Cocoon gRPC requests (prompt
cancellation instead of the 30 s timeout for correlated invokes); that is a
Mountain-side change, not a Cocoon release claim.

## 8. Debug Server, Telemetry and Logging

- **DebugServer.** `Source/Debug/Server.ts` starts only when
  `DebugServer=cocoon` or `both` (default port `9934`) and binds `127.0.0.1`
  only. It exposes `/health`, `/layers`, `/execute`, `/extensions`, `/commands`,
  `/command` and `/processes`; `/health` carries the `MainContext` ledger
  snapshot.
- **OTLP.** `Source/Telemetry/OTLPBridge.ts` and
  `Source/Telemetry/Configuration.ts` implement dev-only opt-in `resourceSpans`
  export with `CaptureSpan`, `WithSpan` and `TraceIdentifier`. `ReadConfiguration`
  treats `Emit` as `Emit AND Capture AND NODE_ENV !== "production"`; timestamps
  are Unix-epoch nanoseconds. The current `.env.Land.Telemetry` overlay sets
  `Emit=false`, `Capture=false`, `Trace=` and `Record=0`.
- **Logging.** `Source/Services/Dev/Log.ts` is a `Trace`-filtered `[DEV:<TAG>]`
  logger; `Source/Utility/Land/Fix/Log.ts` is the `Mend`-controlled
  `[LandFix:<Tag>]` logger. Hooks under `Source/Hooks/` are gated by
  `LAND_COCOON_HOOKS` (`none`, or a comma-separated list; unset/empty enables
  all).

## 9. Build and Package

`Source/prepublishOnly.sh` runs `Rest Compile` (OXC) over `Source/Configuration`
and `Source`, then builds the self-contained bootstrap bundle through
`Rest Bundle` (Rolldown). `Source/Smoke.mjs` builds every variant and runs route
smokes, writing `Target/receipts/Build.json`. The package is
`@codeeditorland/cocoon` (Node.js `>=24`). `pnpm test`, `pnpm run type-check`
and `pnpm run smoke` are the declared gates; this page does not claim they were
run for the 2026-12-27 verification.

## Related Documentation

- [Cocoon element overview](/Doc/cocoon)
- [Rest](/Doc/rest) - compiler and owner of the compiled VS Code tree
- [Mountain deep dive](/Doc/deep-dive-mountain)
- [Vine protocol](/Doc/vine)
- [Polyfills](/Doc/polyfills) - Cocoon initialization prelude
- [Reactor](/Doc/reactor) and [Substrate](/Doc/substrate) - separate runtime layers

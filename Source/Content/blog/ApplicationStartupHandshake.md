---
title: "Application Startup Handshake: How Mountain, Cocoon, Sky, and Wind Bootstrap"
summary:
    "The current path from launching Mountain to a painted workbench: Mountain's
    Boot/Setup pipeline, the Node.js Cocoon sidecar hosting the vanilla extension
    host, the RPCProtocol handshake, and the Tauri WebView loading Wind and Sky."
publishedAt: "2026-05-22"
tags: ["Architecture", "Bootstrap", "Mountain", "Cocoon", "IPC"]
author: "CodeEditorLand"
readTime: 6
---

> **Updated 2026-12-27.** The original 2026-05-22 post described a
> `bootstrap-fork.js` sidecar running an Effect-TS `AppLayer`/`InitDataLayer`,
> an `$initialHandshake`/`initExtensionHost` gRPC exchange, a module interceptor
> and a Wind `AppLayer` runtime. Those are superseded. The current source uses
> Mountain's `Boot` pipeline, Cocoon's vanilla extension host compiled by Rest,
> a stock `RPCProtocol` handshake over a private loopback transport, and a
> plain Wind preload plus Sky workbench in the Tauri WebView.

When the Land editor starts, several processes come up in an overlapping order.
The native Mountain process owns the window and native services; a Node.js
Cocoon sidecar hosts the extension host; and the Tauri WebView loads the
workbench. This is the current sequence from the checked-out source at the
2026-12-27 refresh.

```mermaid
sequenceDiagram
    participant M as Mountain
    participant C as Cocoon Node sidecar
    participant W as Wind and Sky in WebView
    M->>M: Boot::Fn - single-instance lock, env, panic hook, Tokio runtime
    M->>M: Tauri builder and Setup - services, DNS, lifecycle
    M->>M: Post-setup - configuration, extensions, Vine gRPC 50051
    M->>C: Spawn node with compiled Cocoon Main.js
    C->>C: Resolve Rest output, build InitData, open loopback socket
    C->>C: Vine.CocoonService gRPC on 127.0.0.1:50052
    C->>C: Import extensionHostProcess.js in-process (CocoonInProcess)
    C->>C: RPCProtocol handshake Ready -> InitData -> Initialized -> RPC
    M->>C: Connect cocoon-main over Vine gRPC, push language/terminal data
    W->>W: Wind Preload installs window.vscode, Sky workbench paints
```

## Phase 1: Mountain Starts the Native Process

The entry point is
`Element/Mountain/Configuration/Source/Binary/Main/Entry.rs`. Its `Boot::Fn`
delegates to `Parse`, `Setup`, `State`, `Window` and `Run`:

1. **Single-instance and prelude.** Mountain claims or forwards the
   single-instance lock before environment, keyring, logging or runtime setup.
   It installs the panic hook before building the Tokio runtime, parses CLI
   queries, seeds state and workspace, and starts the Echo scheduler.
2. **Tauri builder and setup.** `Window` builds the Tauri application with its
   plugins, custom URI schemes and invoke handler. `Setup` registers the
   `land://` service registry, starts the DNS and optional Mist WebSocket
   services, and runs the lifecycle setup that spawns post-setup work.
3. **Post-setup work.** Configuration initialization reads `settings.json` into
   `AppState`; extension population walks extension roots and loads manifests
   (using a pre-baked `extensions.manifest.json` when present, otherwise a live
   scan); `VineStart` starts the Vine gRPC server on `127.0.0.1:50051`, with
   Cocoon's `50052` in the same pool.
4. **Cocoon launch.** `CocoonStart`/`InitializeCocoon` calls
   `LaunchAndManageCocoonSidecar`. It resolves the compiled Cocoon entry
   `Element/Cocoon/Target/Bootstrap/Implementation/Cocoon/Main.js`, sweeps any
   stale Cocoon holding the port, resolves Node, builds the child environment
   (including `VSCODE_PARENT_PID` and initialization data written for the
   sidecar), spawns the Node process with piped IO, forwards IO, stores the PID
   and starts the health/restart monitor.

Mountain's launch path connects its Vine client (`cocoon-main`) to
`http://127.0.0.1:<COCOON_GRPC_PORT>` with a retry/backoff loop until Cocoon
binds. It does not await or send the legacy `$initialHandshake` /
`initExtensionHost` request; the sidecar self-handshakes over `RPCProtocol`.
After connecting, Mountain pushes language IDs and the resolved default
terminal profile, repeating idempotently across the short handshake window.
The old `bootstrap-fork.js` entry is not the current bootstrap; the compiled
`Main.js` above is.

## Phase 2: Cocoon Bootstraps the Vanilla Extension Host

Cocoon's composition root is
`Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts`. It runs in
the Node sidecar process and does this in order:

1. **Resolve the Rest output.** It looks for `LAND_VSCODE_OUT`,
   `@codeeditorland/rest/Target/Microsoft/VSCode/out`, or sibling Rest/Static
   paths. The compiled tree supplies
   `vs/workbench/api/node/extensionHostProcess.js` and protocol modules.
2. **Build or normalize initialization data.** It either normalizes the payload
   Mountain supplied through `LAND_INIT_DATA_FILE` or builds `InitData` from
   `product.json` and extension manifests.
3. **Open the private transport and Vine server.** It creates a Unix socket or
   Windows named pipe (or wraps an inherited socket) and starts
   `Vine.CocoonService` gRPC on `127.0.0.1:${COCOON_GRPC_PORT || 50052}` beside
   the socket listener.
4. **Host the extension host.** It sets `_VSCODE_FILE_ROOT`,
   `VSCODE_EXTHOST_IPC_HOOK` and `VSCODE_PARENT_PID`, then imports
   `extensionHostProcess.js` in the same process on the default
   `CocoonInProcess` route. There is no per-extension process and no
   `bootstrap-fork.js` child spawn on this default route. `CocoonChild`
   (`LAND_EXTHOST_CHILD=1`), `WebWorker`, `Stdio`, `ServerChild` and `None`
   remain explicit hosting variants.
5. **Handshake and drive.** It runs the stock handshake
   `Ready` → `InitData` → `Initialized` → `RPCProtocol` (30-second default
   timeout), registers `MainContext` handlers and the reverse dispatcher, and
   calls `Drive` to initialize workspace/configuration, start the extension
   host, activate events and apply extension deltas.

A crash in the hosted extension host exits the Cocoon process; Mountain owns
health monitoring and restart. There is no Effect-TS runtime, `AppLayer`,
`InitDataLayer`, module interceptor or `ApiFactory` in this current path.

## Phase 3: The Handshake and Reverse Bridge

Cocoon's handshake is with the vanilla extension host over its private
loopback socket/pipe. In parallel, Mountain and Cocoon talk over Vine gRPC:

- Mountain's Vine server listens on `127.0.0.1:50051`.
- Cocoon serves `Vine.CocoonService` on `127.0.0.1:50052`, handling
  `ProcessMountainRequest`, `SendMountainNotification`, `CancelOperation` and
  `OpenChannelFromMountain`.
- Cocoon classifies `MainContext` calls and relays native-host work to
  Mountain through `Source/Protocol/Relay.ts`.
- Mountain sends reverse `cocoon:notify` / `cocoon:request` calls, which
  Cocoon's `Source/Protocol/Reverse.ts` dispatches onto the hosted extension
  host's `ExtHostContext` proxies. Unmapped keys keep `Unimplemented` /
  `NotFound`.

The current order matters: Cocoon must have its loopback transport and Vine
gRPC server up before Mountain's `cocoon-main` client can connect and push
language/terminal data. The sidecar's own `RPCProtocol` handshake must complete
before `Drive` can activate extensions.

## Phase 4: The UI Loads

While the native and sidecar work proceeds, the Tauri window loads the
workbench shell. On a Tauri host, `Element/Wind/Source/Preload.ts` installs
`window.vscode` (`context`, `ipcMessagePort`, `ipcRenderer`, `process`,
`webFrame`, `webUtils`) and dispatches `land-preload-ready`. Wind is the
renderer-side Electron-to-Tauri compatibility layer; it selects a transport per
route (`TauriMainProcessService`, `TauriChannelClient`, gRPC, ServerWS or the
Mist WebSocket tier). Sky renders the UI and routes `sky://` events through
SkyBridge.

The workbench does not block first paint on extension activation. It paints
its chrome, and contributed UI arrives as the extension stream reports each
`activatedExtension` event. This is why a window opening is not proof the
extension host connected; the `[cocoon] hosting ...` line, the absence of
`[cocoon] failed to start gRPC server:` / `[cocoon] failed to drive extension host:`,
and the first frame are the evidence to read.

| Process      | Technology                                     | IPC path                                                                                 |
| :----------- | :--------------------------------------------- | :--------------------------------------------------------------------------------------- |
| Mountain     | Rust/Tauri                                     | Tauri commands/events; Vine gRPC server on 50051                                         |
| Cocoon       | Node.js sidecar hosting vanilla extension host | Private loopback socket/named pipe for `RPCProtocol`; `Vine.CocoonService` gRPC on 50052 |
| Wind and Sky | TypeScript in Tauri WebView                    | Tauri IPC/channel or the route's selected transport                                      |

## Why This Sequence Matters

Mountain must initialize enough state and its Vine server before Cocoon is
useful. Cocoon must resolve the Rest output and start its loopback transport and
Vine server before Mountain's `cocoon-main` connection can succeed. The
extension host must complete its stock `RPCProtocol` handshake before `Drive`
can activate extensions. The UI can paint in parallel, but useful extension
contributions wait on that handshake.

For the current reader-facing checkpoints and failure table, see
[First Launch Checkpoints](/Doc/first-launch-checkpoints). For the current
Cocoon internals, see [Cocoon](/Doc/cocoon) and
[Extension Host Deep Dive](/Blog/ExtensionHostDeepDive).

## Historical Note

The 2026-05-22 original described Mountain's `AppRuntime`/`ActionEffect`
setup and a Cocoon `Source/Service/Effect/Bootstrap.ts` running seven Effect
stages, a `Module/Interceptor` installing a `vscode` API interceptor, and
`InitDataLayer`/`FullAppInitialization` resolving `ExtensionHostProvider`.
Those files and that runtime are not the current architecture. Mountain's
current boot path is `Boot`/`Parse`/`Setup`/`State`/`Window`/`Run`; Cocoon hosts
the vanilla extension host compiled by Rest and speaks stock `RPCProtocol` /
`MainContext`. The startup narrative above is the current one.

## Source References

- `Land/Element/Mountain/Configuration/Source/Binary/Main/Entry.rs` and its `Boot`, `Parse`, `Setup`, `State`, `Window`, `Run` leaves.
- `Land/Element/Mountain/Configuration/Source/ProcessManagement/CocoonManagement/Launch/{LaunchAndManageCocoonSideCar,ResolveBootstrapScript,BuildCocoonEnvironment}.rs`.
- `Land/Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/{Main.ts,Hosting.ts,Port.ts}` and `Source/Protocol/{Rest,InitData,Socket,Handshake,MainContext,Relay,Reverse,Server,Drive}.ts`.
- `Land/Element/Wind/Source/Preload.ts`; `Land/Element/Sky/Source/Function/Sky/Bridge.ts`.
- `Site/Source/Content/Doc/first-launch-checkpoints.md`, `cocoon.md`, `deep-dive-cocoon.md`, `wind.md` and `sky.md`.

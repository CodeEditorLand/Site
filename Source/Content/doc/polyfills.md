---
title: "Polyfills and Compatibility Shims"
section: "Reference"
order: 12
description: "Every polyfill, shim and compatibility layer that enables the VS Code workbench and extension host to function inside Land's Tauri WebView and Node.js host architecture."
---

This document catalogues the polyfill, shim and compatibility layers that enable
the VS Code workbench and extension host to function inside [**Land**](https://github.com/CodeEditorLand/Land)'s
`Tauri` WebView and `Node.js` host architecture. The current layers are owned by
[Wind](https://github.com/CodeEditorLand/Wind) (preload and renderer
compatibility), [Rest](https://github.com/CodeEditorLand/Rest) (compiled-tree
rewrites and shell polyfill bundles), [Cocoon](https://github.com/CodeEditorLand/Cocoon)
(vanilla extension-host host), [Sky](https://github.com/CodeEditorLand/Sky)
(bridge and page bootstrap) and [Worker](https://github.com/CodeEditorLand/Worker)
(service worker). The retired Output Element's ESBuild pipeline is no longer
part of the tree.

> [!NOTE]
> **Verification status (2026-12-27).** Land root `HEAD` (`d8c80b5f`) pins
> `Element` at `cc2ebac2`; the clean `Element` checkout is `a0dcb144`. This page
> follows the current checked-out `README.md` / contracts of Wind, Rest, Cocoon,
> Sky and Worker plus `Documentation/GitHub/Polyfills.md`. Recent changes in
> Worker (`1114ad2`, `7585075`) and Rest build assets are committed in their
> Elements and present in the checkout, but are not yet pinned by Land root
> `HEAD`.

---

## Wind Preload Shim 🛡️

The preload shim establishes the VS Code workbench execution environment inside
the Tauri WebView. The Electron workbench layout loads it through
`Element/Sky/Source/Workbench/Electron/Wind/Preload.ts`, a wrapper that imports
`Install()` from `@codeeditorland/wind`
(`Element/Wind/Source/Function/Install/Function/Install.ts`) and awaits the
returned `Ready` promise before the workbench bundle evaluates.
`Element/Wind/Source/Preload.ts` is the standalone Tauri script entry that
installs the same `window.vscode` shape and dispatches `land-preload-ready`.

### Execution Order

```mermaid
sequenceDiagram
    participant WebView as Tauri WebView
    participant Wrapper as Electron/Wind/Preload.ts
    participant Install as Wind Install.ts
    participant Workbench as Workbench Bundle

    WebView->>Wrapper: import ./Wind/Preload.js
    Wrapper->>Install: Install()
    Install->>Install: ResolveConfiguration() via MountainGetWorkbenchConfiguration
    Install->>Install: assign window.preloadGlobals and window.vscode
    Install->>Install: set window.__WIND_PRELOAD_READY__ = true
    Wrapper-->>WebView: Ready resolves (land:preload mark/measure)
    WebView->>Workbench: Load Rest workbench bundle
    Workbench->>Workbench: Read window.vscode.* for IPC and process info
```

### Shimming Strategy

| VS Code Expectation         | Land Implementation                                                                                                       | Mechanism                                                                                                                                                                                                                  |
| :-------------------------- | :------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `window.vscode.ipcRenderer` | Tauri `invoke()` wrapper or the live renderer shim                                                                        | Getter/setter forwarding to `window.__IPC_RENDERER__` in `Element/Wind/Source/Function/Install/Function/Install.ts`; the live renderer is installed by `Element/Rest/Configuration/Source/Rewrite/Polyfill/IPCRenderer.ts` |
| `process.env`               | `Configuration.userEnv` from `MountainGetWorkbenchConfiguration`                                                          | `CreateProcess` in `Element/Wind/Source/Function/Install/Function/CreateProcess.ts`                                                                                                                                        |
| `process.platform` / `arch` | Host values from `MountainGetWorkbenchConfiguration`, `"web"` fallback                                                    | `CreateProcess`                                                                                                                                                                                                            |
| `process.versions`          | Host values from `MountainGetWorkbenchConfiguration`; `node: "20.0.0"`, `electron: "0.0.0"`, `chrome` from the user agent | `CreateProcess`                                                                                                                                                                                                            |
| `process.cwd()`             | `VSCODE_CWD`, falling back to `appRoot`                                                                                   | `ResolveConfiguration` and `CreateProcess`                                                                                                                                                                                 |
| `process.argv`              | Empty array                                                                                                               | `CreateProcess`                                                                                                                                                                                                            |
| `process.nextTick()`        | Browser microtask/timer implementation                                                                                    | `CreateProcess`                                                                                                                                                                                                            |
| `webFrame` (Electron)       | Zoom cache with `window:setZoom` / `window:getZoom`                                                                       | `Install.ts`; writes the `--zoom-level` CSS custom property and forwards to Mountain                                                                                                                                       |
| `webUtils.getPathForFile`   | Host path from `tauri://drag-drop`, else `file://<name>`                                                                  | `PathForFile` in `Element/Wind/Source/Function/Install/Function/PathForFile.ts`                                                                                                                                            |
| `ipcMessagePort.acquire`    | Extension-host `MessageChannel` handshake                                                                                 | `Install.ts`; posts the port under the nonce and answers Ready/Initialized                                                                                                                                                 |

`Element/Wind/Source/Preload.ts` installs `window.vscode` with `context`,
`ipcMessagePort`, `ipcRenderer`, `process`, `webFrame` and `webUtils` only on a
Tauri host (`window.__TAURI__` defined); a non-Tauri host records a
`preload-shim` skip diagnostic and installs nothing. Subscriptions are tracked
by identity so `once()` disposes before the listener runs and a disposal
requested before `listen` resolves is honoured.

### Diagnostic Tag

`Element/Wind/Source/Preload.ts` emits a `preload-shim` diagnostic entry through
`RenderDevLog`:

```text
[Preload] window.vscode installed keys=...
[Preload] skipped non-Tauri host
```

This diagnostic is visible in Mountain's `dev-log` when `Trace=preload-shim` is
set. It confirms the shim is active in the real WebView (not an Astro SSR pass
where `window` is a Node.js polyfill).

---

## SkyBridge 🌐

`SkyBridge` (`Element/Sky/Source/Function/Sky/Bridge.ts`) is the runtime event
routing bridge between Tauri's IPC system and the VS Code workbench's internal
message channel system. It is a thin router over the bridge leaves; each
`Install*` module in `Bridge/` owns one concern. The generated
`Source/Function/Generated/SkyChannels.ts` holds the 182 `sky://` channel names
and `SkyEvent` (from `@codeeditorland/wind/Target/IPC/SkyEvent.js`, the TS mirror
of `Common/IPC/SkyEvent.rs`) is the channel vocabulary.

- `SelectRendererBridge` selects `TauriBridge`, `GrpcBridge` or `BrowserBridge`
  from Wind's route transport; `InstallHost()` installs the seam once as
  `globalThis.__LAND_HOST__`.
- `InstallSkyBridge` installs every `sky://*` listener once, runs the domain
  installers and drains replay.
- The bridge is the single subscriber and does not introduce literal channel
  strings of its own. `SkyBridge` is excluded from CI.

Bridge modules include `InstallCommands`, `InstallComments`, `InstallDebug`,
`InstallDiagnostics`, `InstallEditorAndOutput`, `InstallEditorOperations`,
`InstallFanOut`, `InstallIconThemes`, `InstallInlineCompletions`,
`InstallLanguageFeatures`, `InstallNotebooks`, `InstallProgressTerminalWorkSpace`,
`InstallSCM`, `InstallSearch`, `InstallSimpleRelays`, `InstallStatusbar`,
`InstallTasksAndDecorations`, `InstallTaskService`, `InstallTests`,
`InstallTreeView`, `InstallUIRequests` and `InstallWebView`. See
[`/Doc/deep-dive-sky`](/Doc/deep-dive-sky) for the verified custom-editor
outline/navigation and live quick-input wiring and their limits.

### Event Translation

| Tauri Event                     | VS Code Workbench Channel  | Direction            |
| :------------------------------ | :------------------------- | :------------------- |
| `mountain:configurationChanged` | `onDidChangeConfiguration` | Mountain → Workbench |
| `mountain:extensionsChanged`    | `onDidChangeExtensions`    | Mountain → Workbench |
| `mountain:themeChanged`         | `onDidChangeColorTheme`    | Mountain → Workbench |
| `mountain:fileChanged`          | FileSystem watcher events  | Mountain → Workbench |
| `cocoon:commandExecuted`        | Extension command result   | Cocoon → Workbench   |

> [!NOTE]
> The `sky://` channel names are the generated vocabulary; the table above lists
> the legacy event translations for orientation. Submodules should consume the
> generated names rather than literal strings.

### HTML Injection and Webview Input

`SkyBridge` manages webview content injection through `first-set-html` logging.
When an extension creates a webview panel, the flow is:

```text
Extension calls vscode.window.createWebviewPanel()
    |
    v
Cocoon sends gRPC createWebviewPanel request
    |
    v
Mountain creates Wry webview
    |
    v
Sky webview sets HTML content
    |
    +---> SkyBridge logs: first-set-html applied=method
    |       (content reached real WebviewInput)
    +---> SkyBridge logs: first-set-html applied=setter
    |       (content stored, view not yet parked)
    +---> SkyBridge logs: first-set-html applied=skipped
            (no parked view available - silent drop)
```

---

## Cocoon Initialization Prelude 🚀

[Cocoon](https://github.com/CodeEditorLand/Cocoon) is the Node.js host of the
vanilla VS Code extension host; its default `CocoonInProcess` plan is
single-process. Its composition root is
`Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts`; it imports
`extensionHostProcess.js` from Rest in-process and speaks the vanilla
`RPCProtocol` / `MainContext` / `ExtHostContext` protocol. No separate `vscode`
shim and no `RequireInterceptor` are installed. The current package has no
`effect` dependency; the bootstrap is plain `async`/`await` Node.js code.

### Prelude Sequence

```text
Cocoon Node.js process starts
    |
    v
Stage 1: Resolve the Rest output
    - Resolves out/vs/workbench/api/node/extensionHostProcess.js via LAND_VSCODE_OUT,
      @codeeditorland/rest/Target/Microsoft/VSCode/out, or sibling Rest/ and
      Static/Application paths
    |
    v
Stage 2: Build InitData
    - Protocol/InitData.ts BuildInitData honors LAND_INIT_DATA_FILE; otherwise
      reads product.json, scans LAND_EXTENSION_DIRS (or Rest extensions/),
      creates storage and log directories, and seeds telemetry identifiers
    |
    v
Stage 3: Open the loopback transport
    - Listens on a Unix socket or Windows named pipe (LAND_EXTHOST_SOCKET /
      PipePath); sets VSCODE_EXTHOST_IPC_HOOK and VSCODE_PARENT_PID
    - Starts the Cocoon Vine gRPC server on 127.0.0.1:${COCOON_GRPC_PORT || 50052}
      beside the socket listener
    |
    v
Stage 4: Import the vanilla extension host
    - Sets _VSCODE_FILE_ROOT and imports extensionHostProcess.js in the same
      process
    |
    v
Stage 5: Handshake and RPC
    - Ready -> InitData -> Initialized -> RPCProtocol
    - Registers MainContext handlers (Relay to Mountain, six authored Native
      bootstrap replies) and the Protocol/Reverse dispatcher
    - Runs $initializeWorkspace, $initializeConfiguration, $startExtensionHost
      and $activateByEvent
    |
    v
Extension host ready for use
```

`MOUNTAIN_GRPC_PORT` (default `50051`) and `COCOON_GRPC_PORT` (default `50052`)
are read in `Element/Cocoon/Source/Protocol/Relay/Function/Address/RelayAddress.ts`
and `Element/Cocoon/Source/Protocol/Server/Function/Stream/PortNumber.ts`, and
documented in [EnvironmentVariables](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/EnvironmentVariables.md).

### Hosting and Transport Variants

`Element/Cocoon/Source/Configuration/Variants.ts` maps every hosting and
transport row. `CocoonInProcess` is the default hosting plan and imports the
extension host in-process. `CocoonChild` delegates to `RunChild`, `WebWorker`
runs `RunWorker`, and `Stdio` runs `RunStdio`; `ServerChild` reports External and
returns. `Pipe`, `Bridge`, `InheritedSocket`, `MessagePort` and `Stdio` are the
transport rows.

### Reverse-Policy Reconciliation (2026-12-27)

The wave-10 rebuild reconciled
`Element/Cocoon/Source/Protocol/Generated/ReversePolicy.ts` in commit `a5d2a94`:
it removed stale sender-derived keys (`ExtHostChatProvider$acceptResponseDone`,
`ExtHostChatProvider$acceptResponsePart`, `$acceptTerminalProcessExit`) from
`RouteKeyGroups` and registered the legacy terminal notification aliases,
`$provideFileDecoration` and `ExtHostDebug$sendDAPRequest` in a dynamic-sender
group. `Maintain Codegen Reverse --DryRun` passed and the reverse manifest was
regenerated. This is a route-policy correction committed in Cocoon and present
in the checkout; it is not in the Cocoon commit pinned by Land root `HEAD` and
does not by itself assert behavioural parity of those APIs.

### Loopback Debug Server

`Element/Cocoon/Source/Debug/Server.ts` starts only when `DebugServer=cocoon` or
`both` (default port `9934`). It exposes `/health`, `/layers`, `/execute`,
`/extensions`, `/commands`, `/command` and `/processes` over `127.0.0.1` only;
`/health` carries the `MainContext` ledger snapshot.

---

## Rest Transform Pipeline 🔧

[Rest](https://github.com/CodeEditorLand/Rest) compiles the pinned VS Code
source tree with OXC in one Rust process and applies its transforms during
compilation; Rest owns the compiled tree and the build entry hands work to
`Rest Server`. `Server::Fn` compiles the dependency `src` tree into `out/`, then
runs the carry, transform, generate, place, manifest and extension phases in
order before swapping the staged tree into the final target.

`Rewrite` owns the concrete polyfill contracts:

- `Element/Rest/Configuration/Source/Rewrite/Polyfill/FileProtocol.ts` routes
  `vscode-file://`, `vscode-userdata://`, `vscode-resource://` and
  `vscode-remote://` to Mountain's `file:read` / `file:write` / `extensions:get`
  handlers.
- `.../Rewrite/Polyfill/IPCRenderer.ts` installs the `window.vscode.ipcRenderer`
  and `window.__IPC_RENDERER__` shims with Tauri listeners and event mapping.
- `.../Rewrite/Polyfill/Process.ts` installs the extended renderer `process`
  object; `.../Rewrite/Polyfill/Telemetry.ts` installs the
  `__LAND_POLYFILL_TELEMETRY__` hook.
- The rewrite passes under `Rewrite/Pass/` (`Builtin`, `Search`, `Telemetry`,
  `ExtHostShim`, `Asset`) and the payload table
  (`Rewrite/Shapes/Payload/Table/Payload_Table.rs`, 15 entries) apply the
  marker- or content-guarded workbench patches.
- `Substitute` places the real provider modules (4 realised contracts across 3
  providers: telemetry, both update variants and extension gallery) and runs in
  the live watch `Pipeline`; `Server`'s rewritten output includes
  `ExtHostShim.Written`.
- `Element/Rest/Configuration/Source/Server/Polyfill.rs` bundles the four shell
  polyfill entries (`Telemetry`, `FileProtocol`, `IPCRenderer`, `Process`) into
  `<Target>/rewrite/Polyfill/<Name>.js`.

### Transform Categories

| Transform                           | Purpose                                                          | Applied By                                          |
| :---------------------------------- | :--------------------------------------------------------------- | :-------------------------------------------------- |
| `TypeScript` compile                | Transpile the pinned VS Code tree to modules                     | `OXC` (`Compiler`)                                  |
| Module resolution rewrite           | Replace `electron` imports and remap platform modules            | `Rewrite::Pass::Builtin`, `Rewrite::Pass::Asset`    |
| `define` / product substitution     | Apply product flavor, defines and product identity               | `Configure`, `Server::Product`                      |
| Provider substitution               | Replace telemetry, update and extension-gallery providers        | `Substitute::Install`                               |
| Workbench payload patches           | Apply marker-guarded workbench/UI payloads                       | `Rewrite::Shapes::Payload`                          |
| Shell polyfill bundles              | Bundle `FileProtocol`, `IPCRenderer`, `Process` and `Telemetry`  | `Server/Polyfill.rs`                                |
| Search / telemetry / ext-host shims | Apply the `Search`, `Telemetry` and `ExtHostShim` rewrite passes | `Rewrite::Pass::Search`, `Telemetry`, `ExtHostShim` |
| Source map chaining                 | Preserve original VS Code source maps through transforms         | `Server` (`SourceMaps` flag)                        |

### Disable Gates

`Disable=true` is the master transform gate: Rest skips every payload and
transform, leaving the vanilla tree in place. `DisableUIFixes=true` skips only
the UI/rendering payloads. Both are build-time flags read by Rest and by Sky
(`import.meta.env.Disable`); Sky skips its telemetry bridge, Wind bootstrap and
`SkyBridge` when `Disable=true`. Selective per-layer bypass is not implemented.

### Rest Build Changes Verified for 2026-12-27

- The build cache is enabled by default; `LAND_REACTOR_BUILD=0` / `false` /
  `off` / `no` / `disabled` opts out. Bounds include 30-day age and 4096-entry
  limits (configurable through `LAND_REACTOR_REST_CACHE_*`). See
  `Element/Rest/Configuration/Build/Cache.rs`.
- Wave-10 added workbench runtime asset mirroring into bundles (`css`, `worker`,
  `wasm`, `nls`, `product.json`; extensions excluded), JSX/TSX detection, a
  watch polling fallback and NLS pseudo-localization formatting. These are
  committed in `Element/Rest` and present in the checkout; Land root `HEAD`
  pins an older Element commit, so they are not presented as pinned/released.

### Cocoon `console.*` Replacement

Production Cocoon diagnostics go through `CocoonDevLog`
(`Element/Cocoon/Source/Services/Dev/Log/Function/CocoonDevLog.ts`), which
writes `[DEV:<TAG>]` lines to `process.stdout` when the tag is enabled, and
through `LandFixLog` (`Element/Cocoon/Source/Utility/Land/Fix/Log.ts`), which
writes `[LandFix:<Tag>]` lines controlled by `Mend`. Both survive the minified
production bundle.

### Sky Sourcemap Strategy

Sky emits sibling `.map` files in development (`On=true`) so the browser
profiler and DevTools can resolve minified symbols back to original TypeScript
source without an inline map. Production builds set `sourcemap: false` and ship
no maps.

---

## Worker Service Worker 🗂️

The [Worker](https://github.com/CodeEditorLand/Worker) element provides a
service worker (`Element/Worker/Source/Worker.ts`) that caches the workbench
shell and its assets and answers dynamic CSS requests:

| Request Type                                        | Strategy       | Cache Name           |
| :-------------------------------------------------- | :------------- | :------------------- |
| Navigation (`HTML`)                                 | Network-first  | `Core-${INCREMENT}`  |
| `/Static/Application/*.css`                         | JS-module shim | `Asset-${INCREMENT}` |
| `/Static/Application/*` and `Skip=Intercept` assets | Cache-first    | `Asset-${INCREMENT}` |
| Non-`GET` requests and the worker script itself     | passthrough    | none                 |

`CORE_PRECACHE` is empty: the workbench is reached through SPA fallback and the
runtime fetch handler caches assets on demand. Activation deletes every cache
not named `Core-${INCREMENT}` or `Asset-${INCREMENT}` and posts
`{ Version: "New" }` to clients when the increment changed. There is no
`CACHE_EXT`, no 7-day/24-hour expiry and no PostHog bridge.

### Dynamic CSS Interception

`/Static/Application/*.css` requests are answered with a cached empty JS module
that calls `window._LOAD_CSS_WORKER`:

```mermaid
flowchart TD
    A[JavaScript imports a CSS module] --> B[Service Worker fetch handler]
    B --> C{Request is /Static/Application/*.css}
    C -->|yes| D[Return cached empty JS module]
    D --> D1[Module calls window._LOAD_CSS_WORKER]
    D1 --> D2[_LOAD_CSS_WORKER adds link rel=stylesheet with Skip=Intercept]
    D2 --> E[Service Worker serves CSS cache-first from Asset-*]
    C -->|no| F[Cache-first in Asset-* or network]
```

### Service Worker Lifecycle

```mermaid
sequenceDiagram
    participant Sky as Sky / Workbench page
    participant Worker as Worker service worker
    participant Cache as Cache Storage

    Sky->>Worker: Register /Worker.js at scope /
    Worker->>Cache: install opens Core-${INCREMENT}, skipWaiting()
    Worker->>Worker: activate claims clients and deletes stale Core-*/Asset-*
    Worker->>Worker: fetch intercepts navigations and assets
    Worker-->>Sky: postMessage { Version: "New" } when INCREMENT changed
```

### Worker Trusted Types Hardening (2026-12-27)

Committed in `Element/Worker` (`1114ad2`, `7585075`), present in the checkout,
not yet pinned by Land root `HEAD`:

- `Source/Worker/Policy.ts` creates the `WorkerApplication` Trusted Types policy
  and adopts an existing policy through `trustedTypes.getPolicy` when the
  factory reports it already exists.
- `createScriptURL` accepts only root-relative `.js`/`.mjs` paths with no `.`
  or `..` segment and rejects anything else with `TypeError`, preventing DOM XSS
  through an injected worker path.
- **Limits:** only `createScriptURL` is created; query strings are not inspected
  for traversal; if the factory lacks `getPolicy`, an existing policy is only
  warned about and remains unavailable to `Register.ts`.

---

## LandFix Diagnostics 🔬

Structured diagnostic logging spans the Rust and TypeScript processes:

| Tag                      | Source                | Purpose                                        |
| :----------------------- | :-------------------- | :--------------------------------------------- |
| `preload-shim`           | Wind `Preload.ts`     | Confirms `window.vscode` installation          |
| `[LandFix:Tier]`         | Mountain and Wind     | Runtime tier banner                            |
| `[LandFix:<Tag>]`        | Cocoon `LandFixLog`   | Structured log controlled by `Mend`            |
| `[DEV:<TAG>]`            | Cocoon `CocoonDevLog` | Tag-filtered dev log controlled by `Trace`     |
| `Mountain.dev.log` lines | Mountain `dev_log!`   | Backend lifecycle, IPC and service diagnostics |

### Runtime Tier Banner

Mountain and Wind emit tier lines at startup showing the resolved tier values:

```text
[LandFix:Tier] TierIPC=Mountain
[LandFix:Tier] TierExtensionHost=Process
[LandFix:Tier] TierWebSocket=Disabled
```

Mountain logs one line per key from the generated `Environment` table
(`Element/Mountain/Configuration/Source/LandFixTier.rs`); Wind logs its resolved
tier set (`Element/Wind/Source/Utility/Tier.ts`). A mismatch between the lines
indicates env propagation drift.

### Dev-Log File Sink

Mountain writes diagnostic output to a structured `dev-log` file when `Record=1`
(or `true`, `yes`, `on`) is set, or in a debug build with any `Trace` value:

```text
<app_data_dir>/logs/<session stamp>/Mountain.dev.log
```

The `dev-log` captures process lifecycle events (spawn, crash, exit), service
initialization sequence, gRPC connection state changes, diagnostic tags from
all processes and unhandled errors with stack traces.

---

## Telemetry Bridge 📊

Land telemetry is OTLP-only and a development opt-in. Mountain, Cocoon and the
renderer emit spans; release builds compile telemetry out. The configuration
keys are read from `.env.Land.Telemetry`. The current overlay sets
`Pipe=http://127.0.0.1:4318`, `Emit=false`, `Capture=false`, `Trace=` (empty)
and `Record=0`; Cocoon's code fallbacks are `Emit=true`, `Capture=true` and
`Trace=all`; Sky's OTEL bridge enables export only when both `Capture` and
`Emit` are `true` in its build environment. There is no PostHog pipe in the
current Cocoon, Sky, Wind or Worker packages.

| Key       | Current overlay         | Cocoon fallback         | Role                                                                     |
| :-------- | :---------------------- | :---------------------- | :----------------------------------------------------------------------- |
| `Pipe`    | `http://127.0.0.1:4318` | `http://127.0.0.1:4318` | OTLP HTTP collector endpoint                                             |
| `Emit`    | `false`                 | `true`                  | OTLP exporter toggle                                                     |
| `Capture` | `false`                 | `true`                  | Master telemetry kill switch; `Capture=false` stops OTLP everywhere      |
| `Trace`   | (empty)                 | `all`                   | Span/element filter                                                      |
| `Record`  | `0`                     | `0`                     | Gates Mountain's dev-log file sink (`Record=1` opens `Mountain.dev.log`) |

Cocoon's `ReadConfiguration`
(`Element/Cocoon/Source/Telemetry/Configuration/Function/ReadConfiguration.ts`)
treats `Emit` as `Emit AND Capture AND NODE_ENV !== "production"`; span
timestamps are Unix-epoch nanoseconds (`Date.now() * 1_000_000`). The Worker
bridge is lazy-imported only under `__DEV__` and posts OTLP `/v1/traces`
directly with `fetch`; production bundles drop it.

### Mountain Telemetry

Mountain's telemetry layer sends spans from Rust directly to the OTLP collector
(via the `opentelemetry` crate). Its build-time constants live in
`Element/Mountain/Configuration/Source/Binary/Build/Support/Telemetry/Constants.rs`.

### Telemetry Kill Switch

`Capture=false` is the master telemetry kill switch shared across Mountain,
Cocoon, Sky and the build; `Emit=false` disables the exporter side independently.
Mountain bakes its telemetry constants at compile time from `.env.Land.Telemetry`;
Cocoon reads the same keys from its environment. `NODE_ENV=production` disables
Cocoon export, and release builds compile telemetry out. `Disable=true` is a
separate build-time gate for Rest transforms and Sky bootstrap (see
[Disable Gates](#disable-gates)).

---

## Polyfill Lifecycle 🔄

The startup sequence coordinates all polyfill layers:

```mermaid
sequenceDiagram
    participant WebView as Tauri WebView
    participant Worker as Service Worker
    participant Preload as Wind Install
    participant Bridge as SkyBridge
    participant Bundle as Rest Workbench Bundle
    participant Mountain as Mountain

    WebView->>Worker: Register /Worker.js at scope /
    Worker->>Worker: install opens Core-${INCREMENT}, skipWaiting()
    Worker->>Worker: activate claims clients and deletes stale caches
    Worker->>Worker: fetch intercepts navigations and assets

    WebView->>Preload: import ./Wind/Preload.js and await Ready
    Preload->>Preload: ResolveConfiguration via MountainGetWorkbenchConfiguration
    Preload->>Preload: Install window.vscode and process
    Preload-->>WebView: window.__WIND_PRELOAD_READY__ = true

    WebView->>Bridge: InstallSkyBridge()
    Bridge->>Bridge: Register sky:// listeners through the renderer bridge

    WebView->>Bundle: Load Rest workbench bundle
    Bundle->>Bundle: Run Rest shell polyfills (FileProtocol, IPCRenderer, Process, Telemetry)
    Bundle->>Mountain: Workbench IPC through the host seam
    Bridge-->>WebView: sky:// events applied to workbench services
```

### Polyfill Disable Flag

`Disable` is a build-time flag read by Rest and Sky:

- `Disable=true` - Rest skips every payload and transform; Sky skips its
  telemetry bridge, Wind bootstrap and `SkyBridge`.
- `Disable=false` (default) - normal transform and shim installation.

`DisableUIFixes=true` skips only the UI/rendering payloads. `.env.Land.Sample`
ships `Disable=false`; `.env.Land.Diagnostics.Sample` documents the switch.
Selective per-layer bypass is not implemented.

---

## Global Namespace 🧹

Each shim owns a small, explicit set of globals and claims an idempotence guard
so a second install is a no-op:

```typescript
window.preloadGlobals; // Wind Install
window.vscode; // Wind Install and Rest shell polyfills
window.__WIND_PRELOAD_READY__; // Wind Install
window.__IPC_RENDERER__; // Rest IPCRenderer polyfill
window.__FILE_PROTOCOL_SHIM_INSTALLED__; // Rest FileProtocol polyfill
window.__PROCESS_POLYFILL_INSTALLED__; // Rest Process polyfill
```

`window.vscode.ipcRenderer` forwards to `window.__IPC_RENDERER__`, and serving
the extension-host handshake sets `globalThis.__LAND_EXTHOST_SHIM__` so workbench
patches know the shim cannot answer extension-host RPC. `globalThis.__LandTiers`
carries the resolved tier set.

---

## See Also

- [🟠 Low-Level Shim](/Doc/low-level-shim) - the tracked Wind/Mountain shim system
- [🔵 Coverage / Telemetry](/Doc/coverage) - application-level service routing
- [Rest](/Doc/rest) - compiler and transform pipeline owner
- [Cocoon](/Doc/cocoon) - vanilla extension host
- [Sky](/Doc/sky) - bridge and page bootstrap
- [Worker](/Doc/worker) - service worker and Trusted Types policy

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

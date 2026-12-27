---
title: "Sky - Deep Dive"
navTitle: "Sky"
section: "Deep Dive"
order: 11
description:
    "Architecture, shells and routes, SkyBridge event routing, verified custom
    editor and quick-input wiring, build and sourcemap behavior, data flow,
    integration points, and configuration for the Sky UI component layer."
---

<a id="sky---deep-dive"></a>

[Sky](https://github.com/CodeEditorLand/Sky) renders the complete editor interface inside the Tauri webview using Astro,
consuming state and services from the [Wind](https://github.com/CodeEditorLand/Wind) compatibility layer and the compiled
workbench tree from [Rest](https://github.com/CodeEditorLand/Rest). This page covers the internal architecture, module
inventory, SkyBridge event routing, build behavior, data flow, integration points, and configuration.

> [!NOTE]
> **Verification status (2026-12-27).** Read from the checked-out `Element/Sky`
> `README.md` and `Source/` at `a36016ec`. Land root `HEAD` (`d8c80b5f`) still
> pins `Element` at `cc2ebac2` (Sky `c121e704`); the recent capabilities below
> are committed in Sky but not yet pinned by Land root `HEAD`.

## Architecture

Sky is organized into four tiers: page routes, shells mapped onto Wind's single
Route manifest, workbench components that compose the VS Code-compatible editor
layout, and utility functions that support build and runtime behavior.

<img src="/Mermaid/9e999e3dd8c312e6.svg" alt="Mermaid diagram" />

### Layer Responsibilities

- **Pages** - `Source/pages/index.astro` (app entry, selects a workbench layout),
  `Source/pages/[...Variant].astro` (one page per variant emitted from
  `RouteShell.PagesFor`) and `Source/pages/Isolation.astro` (Tauri isolation
  hook).
- **Shells** - `Source/Shell/*.astro` components plus `Source/Shell/RouteShell.ts`.
  `RouteShell` maps ten shells onto Wind's `RouteCatalog`; the route that emits
  pages and the page that renders a component cannot drift.
- **Workbenches** - `Source/Workbench/`: `Electron/` (Layout, Bootstrap,
  Workbench, OTELBridge, Traceparent, Wind/Preload), `BrowserProxy/` (Layout,
  Workbench, Services/Proxy, Wind/Preload), `Mountain.astro` (NLS,
  TelemetryBridge, phase advance), `Bundled/` (Browser, Electron, Sessions,
  Workbench) and `Manifest.astro` (prebuilt Rest bundle manifest mode).
- **Functions** - `Source/Function/`: SkyBridge and its domain installers,
  CSP router, Rest bundle reader, generated channel/identity tables, polyfill
  invoke accessors, markup components and debug helpers.

---

## Key Modules

| Path                                                          | Description                                                                                                                                 |
| :------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------ |
| `Source/pages/index.astro`                                    | App entry; selects a workbench layout from `Variant`, `LandRoute` or profile flags and emits its own CSP                                    |
| `Source/pages/[...Variant].astro`                             | The route that turns shells into pages; `getStaticPaths` emits the selected variant and bundled shells when `Boot=true`                     |
| `Source/pages/Isolation.astro`                                | Tauri isolation hook                                                                                                                        |
| `Source/Shell/Variants.ts`                                    | Facade over `RouteShell`; `Active()` resolution (`Variant`, then `LandRoute`, then `Mountain`/`Electron`/`BrowserProxy`, default `Browser`) |
| `Source/Shell/RouteShell/Value/ShellTable.ts`                 | Ten shell rows mapped onto Wind's route catalog                                                                                             |
| `Source/Shell/RouteShell.ts`                                  | Router over the shell table; `Active`, `PagesFor`, `PackForRoute`, `ValidateShellRow`                                                       |
| `Source/Shell/Node.ts`                                        | `NodeShell` declaration: `BaseSlot`, `Entry`, `Placement`, six `Slots`, `Style`, `TemplateFile` - shared with Rest's placement              |
| `Source/Function/Sky/Bridge.ts`                               | Thin router over bridge leaves; installs the host seam and exports `InstallSkyBridge`, renderer bridge selection and correlation helpers    |
| `Source/Function/Sky/Bridge/Function/InstallSkyBridge.ts`     | Installs every `sky://*` listener once, runs the domain installers and drains replay                                                        |
| `Source/Function/Sky/Bridge/Function/SelectRendererBridge.ts` | Selects `TauriBridge`, `GrpcBridge` or `BrowserBridge` from Wind's route transport                                                          |
| `Source/Function/Sky/Bridge/Function/InstallHost.ts`          | Installs the selected host as `globalThis.__LAND_HOST__` / `__LAND_HOST_INVOKE__`                                                           |
| `Source/Function/Generated/SkyChannels.ts`                    | Generated `SkyChannelName` union: 182 `sky://` entries with listener coverage                                                               |
| `Source/Function/Generated/ProductIdentity.ts`                | Generated product identity constants from `Public/product.json`                                                                             |
| `Source/Function/Polyfill/`                                   | `Host.ts` (host invoke accessor) and `Tauri.ts` (`TauriInvoke`, `Invoke`, `InvokeMountain`)                                                 |
| `Source/Function/RestBundle.ts`                               | Build-time reader/validator for `land.rest.bundle.v1`                                                                                       |
| `Source/Function/CSP.ts`                                      | Shared Content-Security-Policy router (every shell page owns its own policy)                                                                |
| `astro.config.ts`                                             | Astro + Vite config: outDir, publicDir, port 9999, Inline/Compress, Rest resolution, manifest mode, bundle copy/modulepreload               |

---

## Sky Bridge

[`Source/Function/Sky/Bridge.ts`](https://github.com/CodeEditorLand/Sky/tree/Current/Source/Function/Sky/Bridge.ts) subscribes to all `sky://` Tauri events emitted
by [Mountain](https://github.com/CodeEditorLand/Mountain) and routes them to VS Code workbench APIs or DOM manipulation. The
bridge is modular: each `Install*` module in [`Bridge/`](https://github.com/CodeEditorLand/Sky/tree/Current/Source/Function/Sky/Bridge/) registers a related group
of channels.

> [!NOTE]
> [Mountain](https://github.com/CodeEditorLand/Mountain) is used as a relay for [Cocoon](https://github.com/CodeEditorLand/Cocoon)-to-[Sky](https://github.com/CodeEditorLand/Sky) communication. Sky emits a
> `sky://` Tauri event, Mountain re-emits it as a gRPC notification to Cocoon.
> This avoids a separate transport while keeping the workbench renderer and the
> extension host decoupled.

### Bridge Modules

Current `Source/Function/Sky/Bridge/` installers include:

| Module                                | Registered channels / responsibility                                                                                                                                                                                                                                              |
| :------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `InstallBootMarks.ts`                 | Boot mark helpers                                                                                                                                                                                                                                                                 |
| `InstallCommands.ts`                  | `sky://command/execute`, `sky://command/register`, `sky://command/unregister`                                                                                                                                                                                                     |
| `InstallComments.ts`                  | Comment threads and reply channels                                                                                                                                                                                                                                                |
| `InstallDeadChannelListeners.ts`      | No-op stubs for deprecated channels                                                                                                                                                                                                                                               |
| `InstallDebug.ts`                     | Debug session start/end, console append, DAP message, breakpoints, `sky://customEditor/saved`                                                                                                                                                                                     |
| `InstallDiagnostics.ts`               | Diagnostic and smoke-test channels                                                                                                                                                                                                                                                |
| `InstallEditorAndOutput.ts`           | `sky://workspace/applyEdit`, `sky://workspace/save*`, output channel create/append/clear/show/dispose                                                                                                                                                                             |
| `InstallEditorOperations.ts`          | Idempotent `AttachCodeEditorEvents`/`AttachModelContent`/`AttachSaveEvents`/`AttachDiffEvents`/`AttachVisibleEditorsEvents`/`AttachTabEvents`/`AttachInsetCloseEvents`, re-run on `cel:services-ready` with attached flags; model content debounced to `sky:model:contentChanged` |
| `InstallFanOut.ts`                    | Multi-subscriber fan-out for high-frequency events                                                                                                                                                                                                                                |
| `InstallIconThemes.ts`                | Icon theme channels                                                                                                                                                                                                                                                               |
| `InstallInlineCompletions.ts`         | Registers `ILanguageFeaturesService.inlineCompletionsProvider`; calls `language:provideInlineCompletions` to Mountain's gRPC handler and Cocoon-registered providers                                                                                                              |
| `InstallLanguageFeatures.ts`          | Language feature channels                                                                                                                                                                                                                                                         |
| `InstallNotebooks.ts`                 | Notebook channels                                                                                                                                                                                                                                                                 |
| `InstallProgressTerminalWorkSpace.ts` | `sky://progress/*`, `sky://terminal/*`, `sky://workspace/*`                                                                                                                                                                                                                       |
| `InstallSCM.ts`                       | `sky://scm/register` with bounded retry for `__CEL_SERVICES__.SCM` population; provider change updates the input model                                                                                                                                                            |
| `InstallSearch.ts`                    | `sky://search/*` channels                                                                                                                                                                                                                                                         |
| `InstallSimpleRelays.ts`              | DOM-event re-dispatchers for `cel:*` consumer subscriptions; `sky://language/configure` calls `monaco.languages.setLanguageConfiguration()`                                                                                                                                       |
| `InstallStatusbar.ts`                 | `sky://statusbar/update`, `sky://statusbar/dispose`, `sky://statusbar/set-message`                                                                                                                                                                                                |
| `InstallTasksAndDecorations.ts`       | Task and file-decoration event relays                                                                                                                                                                                                                                             |
| `InstallTaskService.ts`               | Task execution bridge                                                                                                                                                                                                                                                             |
| `InstallTests.ts`                     | Test bridge; Cocoon requests use `RequestWithCorrelation` and abandon pending work on cancellation                                                                                                                                                                                |
| `InstallTreeView.ts`                  | Tree-view selection/collapse/expand CustomEvent forwarding; `sky://tree-view/reveal` calls `IViewsService.openView()`                                                                                                                                                             |
| `InstallUIRequests.ts`                | `sky://ui/show-message-request`, one-shot and live QuickPick/InputBox round-trips via `IQuickInputService` and `quickInput.poll`                                                                                                                                                  |
| `InstallWebView.ts`                   | `sky://webview/message`, `sky://webview/dispose`, custom-editor registration and outline/navigation surfaces                                                                                                                                                                      |

### Verified recent capabilities (2026-12-27)

- **Custom-editor outline and navigation** (`InstallWebView.ts`; commits
  `82876af`, `72ce168`). `WebviewRegisterCustomEditor` registers capabilities
  through `CustomEditor.registerCustomEditorCapabilities`, installs a
  `WebviewPanels.registerResolver` reviver and, when a selector/priority exists,
  registers glob patterns with `EditorResolver.registerEditor`. When the
  provider advertises `capabilities.supportsOutline` it installs a
  workbench-compatible `CustomEditorOutline` (`symbols`, `allSymbols`,
  `activeSymbol`, `onDidChange`, `revealSymbol`, `dispose`) on
  `WebviewInput.outline` and asks Cocoon's
  `ExtHostCustomEditors$resolveCustomEditorOutline`. When it advertises
  `capabilities.supportsNavigation` it awaits
  `ExtHostCustomEditors$resolveCustomTextEditorNavigation` and installs an
  `ICustomTextEditorNavigation` (`selection`, `onDidChangeSelection`,
  `onDidDispose`, `revealRange`, `captureViewState`, `dispose`) on
  `WebviewInput.navigation`. Mountain's outline/selection snapshots on
  `sky://editor/apply-text-edits` update the surfaces through
  `ApplyCustomEditorSurfaceSnapshot`; dispose releases/disposes the ext-host
  controller.
    - **Limits:** the navigation/outline surfaces are duck-typed on the
      workbench `CustomEditorInput` because the workbench
      `ICustomTextEditorNavigation`/`CustomEditorOutline` classes are not exposed
      in `__CEL_SERVICES__` (navigation is a proposed API). Sky calls the mapped
      Cocoon reverse routes directly through `cocoon:request`/`cocoon:notify`
      rather than Mountain's internal `ResolveCustomEditorOutline` /
      `ResolveCustomTextEditorNavigation` helpers. Mountain's
      `ResolveCustomEditorDetailed` does not itself trigger outline/navigation
      resolution and no `webview.customEditor.*` effect/accessor exists for them.
      `captureViewState`/`restoreViewState`/`revealRange` are best-effort (the
      cancellation token is not forwarded). The outline is installed only when
      the registration payload carries `supportsOutline` and the workbench has
      the `CustomEditorOutlineCreator` contribution; without it the Outline
      view/breadcrumbs stay empty. A workbench build that freezes the input
      silently drops the install.
- **Live quick-pick and input-box updates** (`InstallUIRequests.ts`; commit
  `1c789df`). Ext-host quick input is driven by long-polling the
  `quickInput.poll` reverse route: `show` opens a one-shot quick pick whose
  items may arrive later via `setItems`; `input` opens a one-shot input box
  whose value is validated through `quickInput.validate` and applied to
  `validationMessage`/`severity`; `createOrUpdate` opens or updates a live quick
  pick or input box session; `dispose` tears it down. Both live surfaces apply
  `valueSelection` only as a valid non-negative integer `[start, end]` pair and
  `busy` only as a boolean, so malformed snapshot fields are ignored while
  `busy: false` and `[0, 0]` still apply. Selection/hide/value/button/active/
  selection/item-button events return as `cocoon:notify` `quickInput.*`
  notifications; one-shot results resolve through `quickInput.resolveShow` /
  `quickInput.resolveInput`. New `Test/UIRequestsLive.test.ts` covers the live
  snapshots.
    - **Limits:** message options `useCustom` and `notificationId` are read from
      camelCase/PascalCase/nested `options`; `useCustom: true` adds `custom: true`
      only to the modal `Dialog.prompt`. `INotificationService.notify` accepts
      neither `notificationId` nor `useCustom`, and upstream's
      extension-notification telemetry helper is not on `__CEL_SERVICES__`, so a
      non-modal `useCustom` hint and every `notificationId` hint have no
      workbench toast effect in Sky. Input-box and quick-pick requests prefer
      `__CEL_SERVICES__.QuickInput.createInputBox`/`createQuickPick`; fallbacks
      are `window.prompt` and the `cel:quickpick:show` relay with a 30 s timer.

### Renderer bridge

`SelectRendererBridge` selects `TauriBridge`, `GrpcBridge` or `BrowserBridge`
from Wind's route transport; `InstallHost()` installs the seam once as
`globalThis.__LAND_HOST__`. `SkyBridge` is excluded from CI.

---

## Build and Sourcemaps

- `prepublishOnly` runs `Maintain Pages --Variant`; in manifest mode
  `astro:build:done` copies the manifest's bundle files.
- Sky emits sibling `.map` files in development (`On=true`) so the browser
  profiler and DevTools can resolve minified symbols without an inline map.
  Production builds set `sourcemap: false` and ship no maps.
- Browser/WKWebView gaps in the workbench payload are prepended to the
  workbench entry by Rest's `Rewrite::Payload` (`Payload/WebViewPolyfills.ts`);
  the page-level `__name` shim comes from `Source/Function/Markup/Base.astro`.
- The earlier claims about a fixed four-chunk `manualChunks` split
  (`effect-rt`, `wind-effect-gen`, `sky-telemetry`, `sky-debug`) and its bundle
  sizes are not supported by the current Sky package, which has no `effect`
  dependency; they are not repeated here.

---

## Data Flow

The following sequence shows how a user action travels from the [Sky](https://github.com/CodeEditorLand/Sky) UI through
[Wind](https://github.com/CodeEditorLand/Wind) to the [Mountain](https://github.com/CodeEditorLand/Mountain) backend and back.

<img src="/Mermaid/f2360069a9a6dc03.svg" alt="Mermaid diagram" />

### Startup Sequence

1. Tauri loads the webview pointing at Sky's built output.
2. The page route resolves the active variant/shell from `Variant`, `LandRoute`
   or profile flags.
3. Wind's preload wrapper (`Source/Workbench/Electron/Wind/Preload.ts` or the
   BrowserProxy equivalent) calls Wind's single-flight `Install()` and awaits
   `Ready`, installing `window.vscode` and the process surface before the
   workbench bundle evaluates.
4. Wind selects the renderer transport from the route (`TauriMainProcessService`,
   `TauriChannelClient`, `GrpcChannelClient`, `ServerWebSocketClient` or
   `MistWebSocketTransport`).
5. Sky components subscribe to Wind services and to `sky://` events routed by
   `SkyBridge` for live state updates.
6. The workbench loads the Rest-compiled tree and talks to Mountain through
   `__LAND_HOST_INVOKE__` / Wind's invoke path.

---

## Integration Points

| Connecting Element                                         | Direction     | Mechanism                                               | Description                                                                                  |
| :--------------------------------------------------------- | :------------ | :------------------------------------------------------ | :------------------------------------------------------------------------------------------- |
| **[Wind](https://github.com/CodeEditorLand/Wind)**         | Inbound       | Package dependency + direct calls                       | Sky consumes Wind's Electron → Tauri compatibility layer, route catalog and `SkyEvent` table |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Bidirectional | Tauri IPC + `sky://` events, or Vine gRPC               | Commands sent via Tauri invoke; updates received as Tauri events or `GrpcBridge` events      |
| **[Rest](https://github.com/CodeEditorLand/Rest)**         | Inbound       | Package dependency + static tree                        | Compiled VS Code workbench tree and `land.rest.bundle.v1` bundle                             |
| **[Worker](https://github.com/CodeEditorLand/Worker)**     | Inbound       | Package dependency or `/Worker/*.js`                    | Service-worker CSS loader, Trusted Types policy and registration scripts                     |
| **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**     | Bidirectional | Reverse `cocoon:request` / `cocoon:notify` via Mountain | Vanilla extension host; Sky bridge requests reach it through the relay                       |

For the Reactor/Substrate runtime architecture see [`/Doc/reactor`](/Doc/reactor)
and [`/Doc/substrate`](/Doc/substrate). They are not Sky modules; Sky consumes
the generated route and event contracts.

---

## Configuration

| Variable       | Default      | Description                                                                          |
| :------------- | :----------- | :----------------------------------------------------------------------------------- |
| `Variant`      | unset        | Shell variant name or alias; unknown values are a build error                        |
| `LandRoute`    | unset        | Wind route id; resolves the shell page and, when `Boot=true`, matching bundled pages |
| `Mountain`     | unset        | `true` selects the A2 Mountain workbench when no `Variant`/`LandRoute` is given      |
| `Electron`     | unset        | `true` selects the A3 Electron workbench                                             |
| `BrowserProxy` | unset        | `true` selects the A1 BrowserProxy workbench                                         |
| `Browser`      | unset        | `true` selects the A1 Browser workbench; this is the fallback                        |
| `Boot`         | unset        | `true` emits bundled shell routes in addition to the selected shell                  |
| `Pack`         | unset        | Bundled pack list; unknown names are refused naming the known packs                  |
| `NODE_ENV`     | `production` | Controls debug output; sourcemaps are dev-only sibling `.map` files                  |

**Astro configuration** ([`astro.config.ts`](https://github.com/CodeEditorLand/Sky/tree/Current/astro.config.ts)) resolves [Wind](https://github.com/CodeEditorLand/Wind) and other
`@codeeditorland/*` packages through Vite aliases, sets `Source/` as the content root, and directs build output to `Target/`.

---

## Related Documentation

- [Sky overview](/Doc/sky)
- [Wind Deep Dive](/Doc/deep-dive-wind)
- [Mountain Deep Dive](/Doc/deep-dive-mountain)
- [Rest](/Doc/rest) - compiled workbench tree and bundle owner
- [Polyfills](/Doc/polyfills) - preload, bridge and shell polyfill details

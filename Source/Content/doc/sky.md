---
title: "Sky: UI Component Layer"
section: "Elements"
order: 9
description:
    "Sky is the UI component layer of Land - the Astro-based interface that
    renders the editor, side bar, activity bar, status bar, and panels inside
    the Tauri WebView, loading the VS Code workbench tree from Rest."
---

<a id="sky-ui-component-layer"></a>

[`Sky`](https://github.com/CodeEditorLand/Sky) is the UI component layer of [`Land`](https://github.com/CodeEditorLand/Land).

- [`Sky`](https://github.com/CodeEditorLand/Sky) is built with the `Astro` framework.
- It renders the editor interface inside the `Tauri` WebView:
    - editor
    - side bar
    - activity bar
    - status bar
    - panels
- It loads the VS Code workbench tree from [`@codeeditorland/rest`](https://github.com/CodeEditorLand/Rest), not from the retired Output package.
- It communicates via `SkyBridge` for event routing.

---

<img src="/Mermaid/f0a6731b0c205de9.svg" alt="Mermaid diagram" />

## Overview 📋

[`Sky`](https://github.com/CodeEditorLand/Sky) is the declarative UI component layer of [`Land`](https://github.com/CodeEditorLand/Land). `Astro` pages compose the shell, [`Wind`](https://github.com/CodeEditorLand/Wind) supplies the renderer-side Electron → Tauri compatibility layer, and `SkyBridge` routes the generated `sky://` events between Mountain and the workbench.

- It uses `Astro` for page composition.
- It loads `VS Code`'s core workbench from `@codeeditorland/rest`.
- It bridges `Tauri` events to the workbench through `SkyBridge`.
- It consumes `@codeeditorland/wind`, `@codeeditorland/rest`, `@codeeditorland/common` and `@codeeditorland/worker`.

| Attribute    | Value                                                                                                                                                                                                                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | `TypeScript` (`Astro` 7.5.3, `Vite` 8.4.5 per `package.json`)                                                                                                                                                                                                                                                 |
| Framework    | `Astro` + `Vite`                                                                                                                                                                                                                                                                                              |
| IPC          | `Tauri` `sky://` events + `invoke`, or `Vine` gRPC on `VineGRPC`/`VineGRPCWeb` routes                                                                                                                                                                                                                         |
| Dependencies | [`@codeeditorland/wind`](https://github.com/CodeEditorLand/Wind), [`@codeeditorland/rest`](https://github.com/CodeEditorLand/Rest), [`@codeeditorland/common`](https://github.com/CodeEditorLand/Common), [`@codeeditorland/worker`](https://github.com/CodeEditorLand/Worker), `astro`, `vite`, `typescript` |
| Consumes     | [`Wind`](https://github.com/CodeEditorLand/Wind) (compatibility layer and route catalog), [`Rest`](https://github.com/CodeEditorLand/Rest) (compiled workbench tree and bundle), [`Worker`](https://github.com/CodeEditorLand/Worker) (service worker scripts)                                                |

> [!NOTE]
> **Verification status (2026-12-27).** Land root `HEAD` (`d8c80b5f`) pins
> `Element` at `cc2ebac2`; the clean `Element` checkout is `a0dcb144` and
> `Element/Sky` is at `a36016ec`. The recent custom-editor outline/navigation
> and live quick-input work described below is committed in Sky and present in
> the checkout, but is not in the Sky commit `c121e704` pinned by Land root
> `HEAD`. The `Output` Element no longer exists in the checkout; `Rest` owns the
> compiled VS Code tree.

---

## Architecture 🏗️

<img src="/Mermaid/5e2be849a7a31a72.svg" alt="Mermaid diagram" />

### Module Map 🗺️

| Path                                                                                                                    | Purpose                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Source/pages/index.astro`](https://github.com/CodeEditorLand/Sky/tree/Current/Source/pages/index.astro)               | App entry; selects the workbench layout from `Variant`, `LandRoute` or profile flags                                                                      |
| [`Source/pages/[...Variant].astro`](https://github.com/CodeEditorLand/Sky/tree/Current/Source/pages/[...Variant].astro) | One page per variant emitted by `getStaticPaths` from `RouteShell.PagesFor`                                                                               |
| [`Source/pages/Isolation.astro`](https://github.com/CodeEditorLand/Sky/tree/Current/Source/pages/Isolation.astro)       | Tauri isolation hook                                                                                                                                      |
| [`Source/Shell/RouteShell.ts`](https://github.com/CodeEditorLand/Sky/tree/Current/Source/Shell/RouteShell.ts)           | Shell table mapped onto Wind's single Route manifest; `Active()`, `PagesFor()`                                                                            |
| `Source/Shell/*.astro`                                                                                                  | Browser, BrowserProxy, Electron, Mountain, Node, Bundled/{Browser,Electron,Sessions,Workbench}, Mountain/WebviewHost                                      |
| `Source/Workbench/`                                                                                                     | Workbench component implementations (`Electron/`, `BrowserProxy/`, `Mountain.astro`, `Bundled/`, `Manifest.astro`)                                        |
| [`Source/Function/Sky/Bridge.ts`](https://github.com/CodeEditorLand/Sky/tree/Current/Source/Function/Sky/Bridge.ts)     | Thin router over the bridge leaves; exports `InstallSkyBridge`, renderer-bridge selection and correlation helpers                                         |
| `Source/Function/Sky/Bridge/`                                                                                           | 22 domain `Install*.ts` installers plus helpers (`ApplyHTMLToWebView`, `Correlation`, `Diagnostic`, `Progress`, `Relay`, `ReplayEvents`, `Services.d.ts`) |
| `Source/Function/Generated/SkyChannels.ts`                                                                              | Generated `SkyChannelName` union: 182 `sky://` entries with listener coverage                                                                             |
| `Source/Function/Generated/ProductIdentity.ts`                                                                          | Generated product identity constants from `Public/product.json`                                                                                           |
| `Source/Function/Polyfill/`                                                                                             | `Host.ts` and `Tauri.ts` invoke accessors used by the bridge and boot helpers                                                                             |
| `Source/Function/Markup/Base.astro`, `Source/Function/Meta.astro`                                                       | Document skeleton, manifest link, `_VSCODE_FILE_ROOT`, `__name` helper and meta tag component                                                             |
| `Source/Function/RestBundle.ts`                                                                                         | Build-time reader/validator for `land.rest.bundle.v1`                                                                                                     |
| `astro.config.ts`                                                                                                       | Astro + Vite configuration: outDir, publicDir, port 9999, Inline/Compress, Rest resolution, manifest mode                                                 |

---

## Page Structure and Shells 📄

Sky declares ten shells over Wind's route catalog. `Source/Shell/RouteShell.ts` holds the shell table; `Source/pages/[...Variant].astro` emits pages from it. `Active()` resolves `Variant` (name or alias), else `LandRoute` through Wind's `ResolveRoute`, else the profile flags `Mountain` / `Electron` / `BrowserProxy`, else `Browser`. An unknown `Variant` is a build error naming the known variants.

| Variant                  | Page                    | Wind route | Notes                                                                                                                  |
| ------------------------ | ----------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Browser**              | `/Browser`              | `R1`       | Browser workbench (A1)                                                                                                 |
| **BrowserProxy**         | `/BrowserProxy`         | `R8`       | Browser workbench with the Mountain service proxy                                                                      |
| **Electron**             | `/Electron`             | `R7`       | Electron workbench; WKWebView shell polyfills are prepended to the workbench payload by Rest's `Rewrite::Payload` (A3) |
| **Mountain**             | `/Mountain`             | `R3`       | Browser workbench with Mountain-backed providers via the full IPC chain (A2, recommended)                              |
| **Node**                 | `/Node`                 | `R33`      | Node-served product shell; renders the workbench template at `out/vs/code/browser/workbench/workbench.html`            |
| **Bundled/Browser**      | `/Bundled/Browser`      | `R40`      | Pre-compiled browser chunk under `Target/Static/Bundled/` (`PackName: browser`, `Boot: true`)                          |
| **Bundled/Electron**     | `/Bundled/Electron`     | `R7`       | Pre-compiled Electron chunk (`PackName: electron`, `Boot: true`)                                                       |
| **Bundled/Sessions**     | `/Bundled/Sessions`     | `R40`      | Bundled sessions entry (`PackName: sessions`, `Boot: true`)                                                            |
| **Bundled/Workbench**    | `/Bundled/Workbench`    | `R30`      | Bundled workbench entry (`PackName: workbench`, `Boot: true`)                                                          |
| **Mountain/WebviewHost** | `/Mountain/WebviewHost` | `R35`      | Shell page for Tauri extension webview windows                                                                         |

The earlier percentage coverage figures and the `debug-workbench-bundled` / `NLS.astro` variant table are not present in the current README and are not repeated here.

---

## SkyBridge 🌉

`SkyBridge` is the runtime event routing bridge between `Tauri`'s IPC system and the VS Code workbench's internal message channel system. It is a thin router: `InstallSkyBridge` installs every `sky://*` listener once, runs the domain installers and drains replay. Channel names come from the generated `SkyChannels.ts` and `SkyEvent`; submodules do not introduce literal channel strings of their own.

- `sky://` is the only channel vocabulary; the generated union holds 182 entries.
- `SkyBridge` is the single subscriber; `SelectRendererBridge` selects `TauriBridge`, `GrpcBridge` or `BrowserBridge` from Wind's route transport and `InstallHost()` installs the seam once as `globalThis.__LAND_HOST__`.
- `SkyBridge` is excluded from CI per the README.

### Verified recent capabilities (2026-12-27)

These are committed in `Element/Sky` (`a36016ec`), present in the checkout, and not yet pinned by Land root `HEAD`:

- **Custom-editor outline and navigation.** `InstallWebView.ts` installs a workbench-compatible `CustomEditorOutline` on `WebviewInput.outline` when the provider advertises `capabilities.supportsOutline`, and an `ICustomTextEditorNavigation` on `WebviewInput.navigation` when it advertises `capabilities.supportsNavigation`. Resolution goes through Cocoon's reverse routes (`ExtHostCustomEditors$resolveCustomEditorOutline`, `$resolveCustomTextEditorNavigation`); reveal/capture/restore operations are forwarded and the surfaces are disposed with the editor. Mountain's outline/selection snapshots on `sky://editor/apply-text-edits` update the installed surfaces through `ApplyCustomEditorSurfaceSnapshot`. Related commits: `82876af` (wire custom-editor surfaces and retry late workbench wiring) and `72ce168`.
    - **Limits:** the outline is installed only when the registration payload carries `supportsOutline` and the workbench has the `CustomEditorOutlineCreator` contribution; without it the Outline view/breadcrumbs stay empty. The navigation surface is duck-typed on the workbench input because the workbench classes are not exposed in `__CEL_SERVICES__`; reveal/capture/restore are best-effort and do not forward the cancellation token. A workbench build that freezes the input silently drops the install.
- **Live quick-pick and input-box updates.** `InstallUIRequests.ts` long-polls Cocoon's `quickInput.poll` reverse route and applies `createOrUpdate` snapshots to live quick picks and input boxes. `valueSelection` is applied only as a valid non-negative integer `[start, end]` pair and `busy` only as a boolean; malformed fields are ignored while `busy: false` and `[0, 0]` still apply. Message options `useCustom` and `notificationId` are parsed; only the modal `Dialog.prompt` forwards `custom: true`. Related commit: `1c789df`.
    - **Limits:** `INotificationService.notify` has no `useCustom` or `notificationId` input, so non-modal `useCustom` hints and all `notificationId` hints have no workbench toast effect in Sky; they are typed and parsed only. One-shot fallbacks still use `window.prompt` / the `cel:quickpick:show` relay when the workbench QuickInput service is unavailable.

For the Reactor/Substrate runtime layers see [`/Doc/reactor`](/Doc/reactor) and [`/Doc/substrate`](/Doc/substrate). Sky's bridge is a renderer consumer of the generated route/event contracts, not a Reactor implementation.

---

## Build-time Variant Selection 🔧

`Source/Shell/RouteShell.ts` is the only shell module that reads the shell/variant env flags. `astro.config.ts` consumes it too: `BundledVariants` comes from `BundledPages`, `Pack` is parsed by `PackList` (unknown pack names are refused naming the known packs), `PackForRoute` derives packs from `LandRoute` when `Pack` is unset, and an explicit `Variant` is canonicalised and validated before any page builds.

```typescript
// Source/Shell/RouteShell.ts (selection outline)
const Active = () => {
	// Variant name/alias, else LandRoute through Wind ResolveRoute,
	// else Mountain / Electron / BrowserProxy flags, else Browser
};
```

### Build Output

```text
Sky/Target/
+-- Static/
    +-- Bundled/
    |   +-- {Variant}/          # Pre-compiled workbench chunks (Browser, Electron, Sessions, Workbench)
    |       +-- workbench.js
    |       +-- workbench.css
    +-- Application/            # Static assets / dev-mode pages
        +-- assets/             # CSS, JS, fonts
```

---

## Related Documentation 📚

- [Wind](/Doc/wind) - renderer-side Electron → Tauri compatibility layer (`Sky` consumes)
- [Cocoon](/Doc/cocoon) - vanilla VS Code extension host (`SkyBridge` reverse-route target)
- [Worker](/Doc/worker) - service worker scripts (`Sky` loads)
- [Rest](/Doc/rest) - compiled workbench tree and `land.rest.bundle.v1` bundle
- [Mountain](/Doc/mountain) - native backend and IPC source
- [Polyfills](/Doc/polyfills) - preload shim, bridge and shell polyfill details
- [BuildPipeline](/Doc/build-pipeline) - build pipeline for workbench variants

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - the tracked Wind/Mountain shim system
- [🔵 Coverage / Telemetry](/Doc/coverage) - application-level service routing

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Sky) |
[Report an Issue](https://github.com/CodeEditorLand/Sky/issues)

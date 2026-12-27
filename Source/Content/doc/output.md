---
title: "Output (Retired)"
section: "Elements"
order: 8
description:
    "Historical: Output is no longer an Element in the current Land checkout.
    Rest owns the compiled VS Code tree and output-transform pipeline, and
    Cocoon hosts the vanilla extension host compiled by Rest."
---

<a id="output-build-artifact-layer"></a>

> [!WARNING]
> **Retired / historical.** As of 2026-12-27 the current `Element` checkout has
> no `Output` Element (its 17 elements are Air, Cache, Cocoon, Common, Echo,
> Exchange, Grove, Maintain, Mist, Mountain, Rest, SideCar, Sky, Vine, Water,
> Wind and Worker). The `@codeeditorland/output` package and the ESBuild/OXC
> "Output" pipeline described on earlier revisions of this page are not part of
> the current tree. This page is retained as history and a redirect.

## What replaced Output

| Former Output responsibility                                                                         | Current owner                                                                                                                                                                                                                             |
| :--------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compiling the pinned VS Code source tree into the modules Land loads                                 | [`Rest`](https://github.com/CodeEditorLand/Rest) - OXC compiler in one Rust process; owns `Target/Microsoft/VSCode` (`out/`, `extensions/`, `node_modules/`)                                                                              |
| Transform/polyfill pipeline (shell polyfills, URL rewrites, provider substitution, NLS, source maps) | [`Rest`](https://github.com/CodeEditorLand/Rest) `Rewrite`, `Substitute`, `Server`, `NLS` and related modules                                                                                                                             |
| Workbench bundle for the UI                                                                          | [`Rest`](https://github.com/CodeEditorLand/Rest) `land.rest.bundle.v1` bundle consumed by [`Sky`](https://github.com/CodeEditorLand/Sky)                                                                                                  |
| Extension-host code consumed by the extension host                                                   | [`Rest`](https://github.com/CodeEditorLand/Rest) compiles `out/vs/workbench/api/node/extensionHostProcess.js` and the protocol modules; [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) hosts that vanilla extension host in-process |
| Renderer Electron → Tauri compatibility layer                                                        | [`Wind`](https://github.com/CodeEditorLand/Wind) `Preload.ts`, `TauriMainProcessService`, route/transport selection and the opt-in shim                                                                                                   |
| Low-level engine prototype hooks formerly under `Output/Source/Service/CEL/Land/Shim/`               | Retired with Output. The tracked shim is now [`Wind/Source/Shim/`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim) plus Mountain's Rust-side shim; see [`/Doc/low-level-shim`](/Doc/low-level-shim)                      |

## Current build shape (brief)

- **Rest** compiles the pinned VS Code source with OXC (`0.163.0`) in one Rust
  process and places the compiled tree, extensions, stylesheets and generated
  artefacts beside `out/`. It also produces `land.rest.bundle.v1` for Sky.
- **Cocoon** resolves Rest's output (`LAND_VSCODE_OUT`,
  `@codeeditorland/rest/Target/Microsoft/VSCode/out`, or sibling `Rest/` /
  `Static/Application` paths) and imports the vanilla extension host. It is not
  a consumer of an `@codeeditorland/output` package in the current sources.
- **Sky** depends on `@codeeditorland/rest` and loads the compiled workbench
  tree and bundle; **Wind** imports from `@codeeditorland/rest` and consumes the
  same compiled tree.
- **Rest build behavior verified for 2026-12-27:** the build cache is enabled by
  default (`LAND_REACTOR_BUILD=0`/`false`/`off`/`no`/`disabled` opts out) with
  bounded age/entry limits; the wave-10 follow-up added workbench runtime asset
  mirroring into bundles (`css`, `worker`, `wasm`, `nls`, `product.json`;
  extensions excluded), JSX/TSX detection, a watch polling fallback and NLS
  pseudo-localization formatting. These changes are committed in `Element/Rest`
  and present in the checkout; Land root `HEAD` still pins an older Element
  commit, so they are not presented as pinned/released.

For the current architecture see:

- [Rest](/Doc/rest) - compiler, compiled tree and bundle owner
- [Cocoon](/Doc/cocoon) - vanilla extension host that consumes Rest's output
- [Sky](/Doc/sky) - UI layer and workbench shells
- [Wind](/Doc/wind) - renderer compatibility layer
- [Low-Level Shim](/Doc/low-level-shim) - current Wind/Mountain shim system
- [Polyfills](/Doc/polyfills) - current preload, shell and worker shims
- [Reactor](/Doc/reactor) and [Substrate](/Doc/substrate) - runtime layers

## Historical architecture (not current)

For the record, the earlier Output page described an ESBuild-primary build
orchestration layer with an optional Rest OXC plugin (`Compiler=Rest`), a
plugin system (`Apply`, `Copy`, `Transform`, `Polyfill`), polyfill injection for
`child_process`/`fs`/`ipcRenderer`/native modules, and an `Output/Target/`
layout containing `index.js`, `workbench/`, `extHost/`, `vs/`, `polyfills/` and
`sourcemaps/`. Those paths and packages are not present in the current Element
checkout and should not be used as build instructions. The build commands and
output layout to use are those documented by [Rest](/Doc/rest), [Cocoon](/Doc/cocoon)
and [Sky](/Doc/sky).

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - current tracked shim system
- [🔵 Coverage / Telemetry](/Doc/coverage) - application-level service routing

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

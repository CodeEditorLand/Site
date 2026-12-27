---
title: "Introduction"
section: "Start"
order: 0
description:
    "What Land is, what FIDDEE is, what is working today, what is not yet
    complete, and the architectural philosophy behind replacing the VS Code
    backend with Rust, Tauri, TypeScript/Node.js and Astro."
---

[Land](https://github.com/CodeEditorLand/Land) is an open-source code editor that replaces the Electron/Node.js backend of
VS Code with a native Rust implementation running on Tauri, while keeping the
VS Code extension API intact through a TypeScript extension host running on
Node.js. The webview layer is TypeScript and Astro.
The product name for the compiled desktop application is **FIDDEE**; [Land](https://github.com/CodeEditorLand/Land) is the
repository and project name.

The core insight is that VS Code's platform independence was achieved by
implementing every OS operation - file I/O, terminal PTY management, native
dialogs, keychain access, clipboard - in a Node.js main process bridged through
JSON IPC. That architecture works, but it imposes a serialization round-trip on
every interaction and ties the editor's performance to the V8 garbage collector.
[Land](https://github.com/CodeEditorLand/Land) replaces the Node.js main process with [Mountain](https://github.com/CodeEditorLand/Mountain) (Rust/Tauri) and runs the
extension host through [Cocoon](https://github.com/CodeEditorLand/Cocoon) (TypeScript on Node.js), keeping the API surface
identical while replacing the substrate underneath.

---

## Start Here 🧭

This page is the concept. The build path is three pages, and the second one
splits by how you read:

1. **[Installation](/Doc/installation)** - the authoritative environment and
   checkout prerequisites, the element clone, both build steps, the artifact
   tree and code signing.
2. **Build it** - choose one:
    - **[Getting Started](/Doc/getting-started)** - the guided walkthrough, with
      the expected result at each step and the recovery for each failure.
    - **[Quickstart](/Doc/quickstart)** - the same flow as one copyable command
      sequence, for a reader who already knows the repository.
3. **[Project Structure](/Doc/project-structure)** - the element layout you
   just built, and the naming rules that govern it.

The distribution's current scope and the decision between those pages are stated
once in [Choosing a Build Path](/Doc/choosing-a-build-path); this block is the
short form.

**What you should see:** by the end of the build page, `Maintain Build --Profile
<name>` has written the binary and the bundle under
`Element/Mountain/Target/<level>/` (`debug` for dev-compiler routes, `release`
for production/release routes) and the editor window opens. The build is driven
by the Maintain CLI in `Element/Maintain`, not by shell scripts. Every page after
this one assumes that build exists.

The system those elements form - the process model, the component map, the IPC
matrix and the data flow - is [Architecture](/Doc/architecture)'s subject. This
page states only enough of it to make the build path legible.

### Reading the Manual

The manual is one collection of Markdown entries. Each entry declares its
`section` and `order`; the sidebar and the [index](/Doc) read the same two
fields, so a page that gains a section or a new order moves in all three places
at once. The sections are `Start`, `Guide`, `Elements`, `Deep Dive`, `Workflows`,
`Why Land`, `Reference`, `Development`, `Telemetry`, `Low-Level Shim` and
`Coverage`.

Every page carries the same five-field strip: `STATUS`, `LAYER`, `SOURCE`,
`COMPAT` and `UPDATED`, followed by the page's reading mode and order. `STATUS`
is `PUBLISHED`; `LAYER` is the section the page sits in; `SOURCE` names where the
text comes from - a Markdown entry under `Source/Content/doc`. `COMPAT` and
`UPDATED` print `UNAVAILABLE` because the collection schema carries no
compatibility target and no revision date: the strip names an absent fact rather
than inventing one.

The description under the title is the abstract; the body is the page. Links to
`/Doc/<slug>` are other entries in the same collection, and links to a
repository path open the public source at the branch the site builds from. A
technical claim should name the file it was read from; when a page states a
figure, the figure's source is the module that owns it, not the page that prints
it.

The manual describes the current source tree, not a released installer. The
coverage figure on this page is the dated 2026-12-27 operation-count snapshot
from the coverage matrix; [Coverage](/Doc/coverage) owns the per-operation
matrix, and the count is not a compatibility guarantee for every extension. For the distribution
record - what is published, what is prepared and what is unavailable - read
[Reading the Status and Release Records](/Doc/reading-the-status-and-release-records).

The full list of entries is the [manual index](/Doc). This page does not repeat
it.

---

## What [Land](https://github.com/CodeEditorLand/Land) Is 🗺️

| Aspect          | Detail                                    |
| --------------- | ----------------------------------------- |
| Repository      | https://github.com/CodeEditorLand/Land    |
| Product name    | FIDDEE                                    |
| License         | CC0 Universal (public domain dedication)  |
| Organization    | CodeEditorLand, non-profit                |
| Lead maintainer | Nikola Hristov / PlayForm, Sofia Bulgaria |
| Funding         | NLnet NGI0 Commons Fund                   |

[Land](https://github.com/CodeEditorLand/Land) is not a fork of VS Code. It does not maintain a modified copy of the
`src/vs` codebase. The upstream VS Code repository is a Git submodule at
[`Dependency/Microsoft/Dependency/Editor`](https://github.com/DependencyCodeEditorLand/Editor/tree/Current) and is consumed as a
dependency: compiled, not edited. All custom code lives in the [Land](https://github.com/CodeEditorLand/Land) elements
themselves.

---

## Architectural Philosophy 🏛️

Three principles guide every design decision in Land.

**Replace the substrate, keep the API.** VS Code extensions represent millions
of lines of tested, working code. Throwing them away is not practical. [Land](https://github.com/CodeEditorLand/Land)
reimplements the `vscode` API in [Cocoon](https://github.com/CodeEditorLand/Cocoon) in TypeScript on Node.js and routes OS-level
operations to [Mountain](https://github.com/CodeEditorLand/Mountain) through Vine gRPC. Extensions that talk to the `vscode` API
continue to work; the host that dispatches their calls is fundamentally
different underneath.

**Move OS operations to native code.** File reads, terminal PTY writes, native
dialogs, clipboard access, and keychain operations all cross a process boundary
in VS Code. In [Land](https://github.com/CodeEditorLand/Land) they call `#[tauri::command]` Rust functions directly.
The round-trip is a Tauri IPC call over a local socket - no JSON serialization
through a Node.js event loop. The performance difference is measurable on every
interaction: reading a 1 MB file takes ~2 ms in Mountain versus ~200 ms through
the Electron/Node.js bridge.

**Composable abstractions over monolithic services.** [Cocoon](https://github.com/CodeEditorLand/Cocoon) implements the
VS Code extension-host API in TypeScript on Node.js, [Wind](https://github.com/CodeEditorLand/Wind) is the
TypeScript/Tauri compatibility layer for the webview, and [Sky](https://github.com/CodeEditorLand/Sky) composes the Astro
pages. On the Rust side, [Common](https://github.com/CodeEditorLand/Common) and the shared
`Substrate/*` crates provide the typed, reusable foundations - including the
opt-in Reactor/Proactor cores in `Substrate/Reactor`.

The shared Rust foundation is **Substrate**, a workspace layer separate from the
17 Elements (13 Rust Element crates plus Cocoon, Sky, Wind and Worker in
TypeScript). `Substrate/Reactor` owns the opt-in **Reactor** (state ownership)
and **Proactor** (completion-driven operations) cores; see
[Substrate](/Doc/substrate), [Reactor and Proactor](/Doc/reactor) and
[Reactor Build](/Doc/reactor-build).

---

## What Is Working Today ✅

The current build is source-first. Core components are functional. As of
**2026-12-27**, the coverage matrix records **105 operations across 16
namespace groups**: **55 Working**, **6 Working (limits)**, **1 Working (always
undefined)** and **43 Partial**. [Coverage](/Doc/coverage) owns the
per-operation matrix and the status vocabulary; the count is not a
compatibility guarantee for every extension. Earlier weighted-percentage
summaries are historical and are not the current coverage measure.

The build system is the Maintain CLI (`Element/Maintain`). `Maintain Build
--Profile <name>` accepts 48 base route profiles mapped onto 23 presets, plus a
generated `-reactor` variation of each (96 generated builds), alongside 10 shell
variants, 6 flavor entries (Default plus `RustOnly`, `NodeFirst`, `Full`,
`Bundled`, `Reactor`) and 7 icon variants. Generated Cargo aliases
`cargo land-<route>` / `cargo land-check-<route>` (and their `-reactor` forms)
cover Mountain-only Rust builds and checks.

The following capabilities are operational in the current build:

- Extension host bootstrap - [Cocoon](https://github.com/CodeEditorLand/Cocoon) connects to [Mountain](https://github.com/CodeEditorLand/Mountain) via gRPC on port 50052
- File system operations - read, write, watch, stat, mkdir, rename, delete, clone
- Terminal PTY - create, resize, attach, detach, revive, freePortKill
- Clipboard - read, write, readText, writeText, readImage, triggerPaste
- Native dialogs - open, save, message box
- Encryption - AES-256-GCM encrypt/decrypt with a machine-stable key
- Shell command install/uninstall
- Extension manifest pre-bake - scan completes in under 50 ms (previously 1200 ms)
- All polling loops replaced with `tokio::sync::Notify` - no sleep-based boot races
- 25+ IPC handlers wired across `nativeHost:*`, `file:*`, `localPty:*`, `encryption:*`
- `TierIPC` routing - [Mountain](https://github.com/CodeEditorLand/Mountain) (Tauri IPC), `Node` ([Cocoon](https://github.com/CodeEditorLand/Cocoon) only),
  `NodeDeferred` ([Mountain](https://github.com/CodeEditorLand/Mountain) first, [Cocoon](https://github.com/CodeEditorLand/Cocoon) fallback), and per-subsystem overrides
  (`TierTerminal`, `TierSCM`, `TierAuth`)
- Opt-in Reactor/Proactor cores in `Substrate/Reactor` and Mountain's
  `Reactor*`-gated integration: the `ReactorBackend` umbrella is off by default,
  all 48 `-reactor` generated profiles enable it, and the `Reactor` flavor is a
  composable feature overlay

---

## What Is Not Yet Complete ❌

> [!IMPORTANT] Public installers are not available. Building from source is the
> only supported path. See [Quickstart](/Doc/quickstart).

> [!WARNING] Windows and Linux support is in progress. The primary development
> and test platform is macOS (Apple Silicon and Intel). Building on other
> platforms may require additional steps not yet documented.

The following items remain in progress:

- Public signed installer packages - macOS `.dmg`, Windows installer, Linux packages
- Full Windows and Linux build validation across all profiles
- Real OAuth authentication backend - no live OAuth flow; Copilot and GitHub PR
  extensions cannot authenticate
- `registerWebviewPanelSerializer` - panel state is not restored across reloads
- Debug server/pipe adapters - only `executable` debug configuration type is
  supported beyond basic `type`
- S6 [Mist](https://github.com/CodeEditorLand/Mist) WebSocket transport - Tauri IPC is the current path; WebSocket is
  planned for reduced latency on bulk operations
- [Grove](https://github.com/CodeEditorLand/Grove) native WASM extension host - Wasmtime sandbox is work in progress for
  running WASM-compiled extensions without the Node.js sidecar
- Reactor/Proactor default runtime cutover - the cores are implemented behind
  opt-in Cargo gates and legacy paths remain the default. No Reactor release
  build or live `ReactorRuntime` Tauri smoke is recorded, and the `-reactor`
  variations are generated builds rather than published packages

---

## Process Model Overview 📐

Land runs as a multi-process application with three concurrent processes plus an
optional daemon:

| Process           | Element                                                                                           | Language             | Purpose                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------ |
| Native Backend    | [`Mountain`](https://github.com/CodeEditorLand/Mountain)                                          | Rust (Tauri)         | Application lifecycle, OS operations, gRPC server, sidecar orchestration |
| Extension Host    | [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)                                              | TypeScript (Node.js) | VS Code extension execution, `vscode` API shim in TypeScript on Node.js  |
| UI Renderer       | [`Wind`](https://github.com/CodeEditorLand/Wind) + [`Sky`](https://github.com/CodeEditorLand/Sky) | TypeScript (WebView) | TypeScript/Tauri compatibility layer and Astro page composition          |
| Background Daemon | [`Air`](https://github.com/CodeEditorLand/Air)                                                    | Rust                 | Persistent sidecar for update downloads, indexing, cryptographic signing |

[Mountain](https://github.com/CodeEditorLand/Mountain) starts first, reads environment files, starts [Cocoon](https://github.com/CodeEditorLand/Cocoon) (in-process by default, with child, worker and server hosting variants available), opens the WebView ([Wind](https://github.com/CodeEditorLand/Wind) + [Sky](https://github.com/CodeEditorLand/Sky)), and optionally spawns [Air](https://github.com/CodeEditorLand/Air).
All IPC between processes uses the [Vine](https://github.com/CodeEditorLand/Vine) protocol - gRPC with protobuf
serialization defined in `Element/Vine/Proto/Vine.proto`.

That table is the orientation; the authority is
[Architecture](/Doc/architecture), which owns the full component map, the
inter-process communication matrix, the tier-gated implementation table and the
per-operation data-flow diagrams.

---

## Related Documentation 🔗

- [Architecture](/Doc/architecture) - full process model,
  component responsibilities, data flow
- [Why Rust](/Doc/why-rust) - justification for the native
  backend language
- [Why Tauri](/Doc/why-tauri) - why Electron was replaced
  as the desktop shell
- [Why Effect-TS](/Doc/why-effect-ts) - historical design vocabulary from an
  earlier Effect-TS architecture; not a current Cocoon or Wind dependency
- [Quickstart](/Doc/quickstart) - build and run from source
- [Reactor and Proactor](/Doc/reactor) - opt-in Rust execution cores and the
  `Reactor` flavor
- [Substrate](/Doc/substrate) - shared domain-neutral Rust layer
- [Reactor Build](/Doc/reactor-build) - build-script gate, caches and timings

## Funding 💎

[Land](https://github.com/CodeEditorLand/Land)'s development is funded by the **NLnet NGI0 Commons Fund**, a European
initiative supporting open-source infrastructure. The project is maintained by
**PlayForm** (Sofia, Bulgaria) as a non-profit effort. All code is dedicated to
the public domain under CC0 - no CLA required, no copyright assignment, no
restrictions on use.

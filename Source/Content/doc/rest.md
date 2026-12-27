---
title: Rest
section: "Elements"
order: 9
description:
    Rest is Land's OXC-based TypeScript compiler and output-transform Element.
    It owns the compiled VS Code tree, the staged workbench/extensions/server
    output, and the opt-in single-parse ReactorBuild rebase lane.
---

<a id="rest-oxc-typescript-compiler️"></a>

[Rest](https://github.com/CodeEditorLand/Rest) is the `Rust` `TypeScript` compiler and output-transform Element for
[Land](https://github.com/CodeEditorLand/Land). It compiles the pinned `VS Code` source, places what the editor runs with, and owns the
compiled tree that [`Cocoon`](https://github.com/CodeEditorLand/Cocoon), [`Sky`](https://github.com/CodeEditorLand/Sky) and [`Wind`](https://github.com/CodeEditorLand/Wind) consume. `Output` is no longer an Element; `Rest`
owns `Target/Microsoft/VSCode` and the `@codeeditorland/rest` package.

---

## Overview 📋

[Rest](https://github.com/CodeEditorLand/Rest) is a `Rust` binary and library (`LibraryRest`) built on the `OXC` toolchain:

- Compiles the `TypeScript` workbench, built-in extensions and the Node server tree, including `JSX`/`TSX` and type stripping
- Owns the compiled `VS Code` tree (`Target/Microsoft/VSCode`), the `FileProtocol` rewrite (`extensions:get` / `file:read`) and the `land.rest.bundle.request.v1` → `land.rest.bundle.v1` bundle protocol
- Emits the staged server tree, extension output, stylesheets, NLS assets and the workbench bundle that the web and Node Elements serve
- Carries the separate opt-in `RestReactorBuild` Cargo feature for its single-parse AST rebase lane

| Attribute   | Value                                                                                                                                                                                                 |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language    | `Rust` (edition 2024)                                                                                                                                                                                 |
| Crate type  | Binary `Rest` + library `LibraryRest`                                                                                                                                                                 |
| Toolchain   | `OXC` parser/transformer/codegen through `Syntactic::TypeScript`; `Rolldown` for bundling                                                                                                             |
| Source root | `Configuration/Source/` (library `Configuration/Source/Library.rs`, binary `Configuration/Source/Main.rs`)                                                                                            |
| Features    | `default = []`; `Console` (internal research only); `RestReactorBuild` (single-parse AST rebase, off by default)                                                                                      |
| Consumed by | [`Cocoon`](https://github.com/CodeEditorLand/Cocoon), [`Sky`](https://github.com/CodeEditorLand/Sky), [`Wind`](https://github.com/CodeEditorLand/Wind) and the Land build pipeline through `Maintain` |

---

## Architecture 🏗️

[Rest](https://github.com/CodeEditorLand/Rest) is structured by bounded contexts under `Configuration/Source/`. The main areas are:

| Area                                       | Responsibility                                                                                                 |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `Compiler/`                                | Parse → transform → generate lifecycle, configuration resolution, watch loop, build cache integration          |
| `Bundle/`                                  | Rolldown bundling, workbench bundle, manifest verification, staged runtime assets                              |
| `Extension/`                               | Built-in extension compilation, CommonJS/Rolldown output, package placement                                    |
| `NLS/`                                     | `localize`/`localize2` extraction, replacement/inlining, `_format` placeholder and pseudo-localization helpers |
| `Server/`                                  | Server tree compilation, generated NLS/stylesheet assets, publication of what the Node server runs with        |
| `Substitute/`                              | Provider/module placement and protocol rewrites for the compiled tree                                          |
| `Strip/`, `Rewrite/`, `Replace/`, `Style/` | Stylesheet, URL and emitted-module rewrites                                                                    |
| `CLI/`                                     | PascalCase clap parser and dispatch for the `Rest` binary                                                      |
| `Boundary/`, `Test/`                       | Product-plane boundary gate and the crate's test targets                                                       |

The compile stages for one file share one allocator scope: parse through the shared `Syntactic::TypeScript` boundary, transform the program in place, then generate output. There is no `unsafe` lifetime extension of the AST beyond that scope. Default source type is chosen from the file path, with `Config.TypeScript` and `Config.JSX` applied before parsing.

### Compilation and build pipeline

- `Compiler::Stage::Parse::Compile` performs parse, transform and generate for one source text. Parse diagnostics are refused with `Parse errors: ...` and no AST; transform/codegen errors name the stage.
- `Compiler::Lifecycle::Run::One` compiles one file to its destination (extension replaced by `.js`). Without `RestReactorBuild` it rewrites the source text for relocated relative specifiers, then calls `Compile`.
- With `RestReactorBuild` it calls `CompileRebased` instead: the same parse/allocator scope rewrites relative import/export specifiers that escape the rebase root on the parsed AST, before transform and code generation. This removes the separate full parse the text rebase performs. Bare and absolute specifiers are never rewritten; source-map spans intentionally keep original positions, so a length-changing specifier edit can differ from the old reparsed-text map.
- `Compiler/Lifecycle/Watch` rebuilds changed files through a native `notify` watcher when one can be created.
- The build script uses a content-addressed compile cache (`Configuration/Build/Cache.rs`) gated by `LAND_REACTOR_BUILD`, which is on by default with a falsy opt-out. The cache bounds recorded in the wave-10 notes are 4,096 entries, 30 days and 512 MiB.

---

## CLI Usage 💻

The `Rest` binary has **14 PascalCase verbs**. An absent verb dispatches `Walk`. The root parser has no global flags; every flag belongs to its verb. Most long flags also accept lowercase or hyphenated aliases (for example `--SourceMaps` also accepts `sourcemaps` and `source-maps`).

| Verb              | Purpose                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| `Walk`            | Walk a tree and compile matching `TypeScript` sources (default verb)                                                  |
| `Compile`         | Compile one selected root                                                                                             |
| `Bundle`          | Bundle entries with Rolldown (`esm`, `cjs`, `iife`, `umd`)                                                            |
| `WorkbenchBundle` | Bundle the compiled workbench for the Rest–Sky bundle protocol (`--Request`, `--Out`)                                 |
| `Watch`           | Recompile on write; `--Live` watches the workspace, reruns affected turbo tasks and reloads                           |
| `Land`            | Compile Land's own Element `TypeScript` with this compiler                                                            |
| `Reach`           | Report how much of the tree entries reach                                                                             |
| `Explore`         | Generative exploration of the pinned source: contexts, typed holes, reach, sequences                                  |
| `Model`           | Re-emit the Element's Model projections from the store                                                                |
| `Fact`            | Derive source facts (state families, events) into the store                                                           |
| `History`         | Replay one file's revisions over the pinned Editor's git history (`Path`, `--Out`, `--Cursor`, `--GitRoot`, `--Json`) |
| `Server`          | Compile the `VS Code` server tree and place what it runs with                                                         |
| `Artifact`        | Realise a declared candidate set (tree copies) from a JSON config                                                     |
| `Provider`        | Print the provider-owned build defines as shell exports                                                               |

Common flags (actual names and defaults from `CLI/Parser/Verb.rs`):

| Verb      | Flags                                                                                                                                                                                                                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Walk`    | `--Root/-R` (default `.`), `--Pattern` (default `.ts`), `--Exclude/-E` (comma-separated, default `node_modules`), `--Parallel/-P`, `--Output/-o` (default `Target/Walk`)                                                                                                                                |
| `Compile` | `--Input/-i`, `--Output/-o`, `--Target` (default `esnext`), `--Module` (default `esmodule`), `--SourceMaps`, `--UseDefineForClassFields`, `--JSX`, `--Minify`, `--Mangle`, `--StripComments`, `--Generated`, `--Parallel/-P`, `--Exclude/-E` (default `node_modules,.d.ts`), `--Define`, `--DefineFile` |
| `Bundle`  | `--Entry/-e`, `--Out/-o`, `--Format` (default `esm`), `--Platform` (default `node`), `--Target` (default `esnext`), `--Minify`, `--SourceMaps`, `--External`, `--Define`, `--DefineFile`, `--Alias`, `--Banner`, `--KeepNames`                                                                          |
| `Watch`   | `--Input`, `--Output`, `--Target`, `--Module`, `--SourceMaps`, `--UseDefineForClassFields`, `--JSX`, `--Minify`, `--Mangle`, `--StripComments`, `--Generated`, `--Live`, `--Port`, `--Variant`                                                                                                          |

`Watch` deliberately carries no `--Parallel` and no `--Exclude`: a watched rebuild recompiles the changed file, not a selected set.

```sh
# Walk the current tree (default verb)
Rest

# Compile one root in parallel
Rest Compile --Input src --Output dist --Parallel --Target esnext

# Bundle an entry
Rest Bundle --Entry src/index.ts --Out dist/index.js --Format esm --Platform node

# Serve the compiled server tree (used by production-server-node)
Rest Server
```

---

## ReactorBuild: Single-Parse Rebase Lane

`RestReactorBuild` is a `Rest` Cargo feature, separate from `Mountain`'s `Reactor*` gates and off by default (`default = []`).

| Path                                       | Without `RestReactorBuild` (default)                                                 | With `RestReactorBuild`                                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `Compiler/Lifecycle/Run/One.rs`            | `Rebase::Fn::Fn(&Source, …)` rewrites text, then `Compiler.Compile(File, Source, …)` | Builds `Rebase::Context` and calls `Compiler.CompileRebased(File, Source, …, &Rebase)`                                              |
| `Compiler/Stage/Parse.rs`                  | `Compile` parses, transforms, generates in one scope                                 | `CompileRebased` rewrites escaping relative specifiers on the parsed AST in the same allocator scope, then transforms and generates |
| `Compiler/Lifecycle/Run/Rebase/Program.rs` | Not compiled                                                                         | Feature-gated AST rewrite for specifiers that resolve outside the rebase root                                                       |

The default text-rebase path is unchanged when the feature is off. `Rebase::Program` is only compiled under the feature.

Verification recorded in the wave-2 notes: `cargo check -p Rest --lib --features RestReactorBuild` passed and `cargo test -p Rest --lib --features RestReactorBuild Rebase::Program::Tests` reported 3 passed. Those runs were in an isolated target. The default-feature library suite was later recorded at **141 passed, 0 failed** in the wave-10 closeout (`cargo test -p Rest --offline --lib`); that count is not a feature-on run.

---

## Runtime Assets, Watch Polling, JSX/TSX and NLS (Wave 10)

These changes are committed in the `Element/Rest` checkout (`4f82c85`, `e454f42`, `6d12a88`) and are present in the current source.

### Additive runtime assets

`Bundle/Workbench/Assets` (`Kind`, `Copy`, `Tests`) mirrors runtime assets from the compiled tree into the workbench staging directory: stylesheets (`css`), worker entry modules (`worker`), `wasm`, NLS scripts/data and `product.json`. Each selected file keeps its relative path and is never copied over a file the bundler already emitted. The manifest gains an additive `assets` array (`Bundle/Manifest/Model/Asset.rs`: `path`, `source`, `kind`, `bytes`, lowercase `sha256`); the field is serde-default so older manifests still verify. `Manifest/Verify` checks asset paths/files.

Limits: built-in extensions are **not** copied — they live in the sibling `extensions/` directory (about 258 MB in the verified tree) already served from `/Static/extensions/`. Runtime URLs are unchanged: `runtime.vscodeFileRoot` still names the bundle mount while `runtime.nls`, `runtime.product` and `runtime.workerBase` still name the compiled tree under `/Static/Application/`. The copies are additive mirrors declared in `assets` and `files`, not a URL relocation.

### Watch polling fallback

`Compiler/Lifecycle/Watch/Poll.rs` is a fallback used only when the native `notify` watcher cannot be created. It snapshots modification time and byte length of `.ts`, `.tsx`, `.mts` and `.cts` files under the watched root every 250 ms and turns differences into synthetic events through the existing watch delivery loop. Two tests were added.

Limits: polling observes only mtime and length, so a same-length rewrite that restores the original timestamp is missed; removed files produce remove events that the shared loop ignores (compiled output is not deleted). It is not a Rolldown watcher: the vendored `rolldown` crate exposes no watcher API and the separate `rolldown_watcher` crate is not a dependency.

### JSX/TSX gate

`Configuration/Request/Compiler/JSX.rs` defines the compiler-wide `JSX()` gate and `JSX_For(path)`:

- `JSX_Declared(spelling)` enables JSX for `react`, `react-jsx`, `react-jsxdev`, `react-native` and `preserve` (case-insensitive, trimmed); `none`, empty or absent does not.
- The effective configuration merges `compilerOptions.jsx` and the `--JSX` flag; `--JSX` is accepted by `Compile` and `Watch` and threaded through.
- `JSX_For` is true when the compiler-wide gate is on or the file's extension names `.tsx`/`.jsx`.
- Limits: it reads the option and path extension only, never file contents; an unknown `jsx` spelling does not enable JSX.

### NLS projection and pseudo-localization

`NLS/Replace` inlines `localize`/`localize2` calls whose literal key is in the supplied bundle, formats literal trailing arguments at build time and emits an inline formatter for dynamic arguments. A missing key leaves the original call unchanged; calls with non-literal key/message are left as written; source maps are not updated.

`NLS/Replace/Format/Pseudo.rs` implements the pure `_format` pseudo-localization transform: double every ASCII lowercase vowel (`a`, `o`, `u`, `e`, `i`) and wrap the result in fullwidth brackets U+FF3B `［` and U+FF3D `］`. Uppercase vowels, other letters, digits, punctuation and placeholders are copied verbatim. Limits: this is the text transform only; the caller decides whether the runtime language is pseudo. Build-time inlining does not emit the runtime language check, so a literal inlined at build time is not pseudo-localized at run time. `Server/Generated` documents that the compiled tree holds only extracted English defaults (four NLS files) and that no locale catalogue can be derived from the tree because no language-pack data is present. Pseudo-localization is not emitted into inlined `localize` calls.

---

## Build and Verification Status

- **Rest library tests:** 141 passed, 0 failed at the wave-10 closeout (lead run, `cargo test -p Rest --offline --lib`). `RestReactorBuild` feature-on check and 3 rebase tests were recorded separately in wave 2; they are not part of the default 141 count.
- **Build cache default:** enabled by default with falsy `LAND_REACTOR_BUILD` opt-out (`f21728d`); documented bounds in wave-10 notes are 4,096 entries / 30 days / 512 MiB.
- **Only `production-server-node` was rebuilt after the December 27 disk cleanup.** The clean `cargo build -p Rest -p Maintain --offline` plus `Maintain.exe Build --Profile production-server-node` exited 0: 79 extension manifests, 18 extensions compiled from `src/`, 12 bundled, 0 failed. The published tree under `Element/Rest/Target/Microsoft/VSCode` contained `serve.js`, `out/server-main.js`, `extensions/`, `node_modules/`, `resources/` and `rewrite/`. `vsda` was omitted by design (unsigned handshake).
- **Live smoke verified serving only.** Node v26.15.1 ran `serve.js` on `127.0.0.1:39471` with a temp data directory; it bound, logged `Extension host agent started.`, and returned HTTP 200 for `/` (4,064 bytes `text/html`), `/oss-dev/static/resources/server/manifest.json`, `/oss-dev/static/out/nls.messages.js` and `/oss-dev/static/out/vs/code/browser/workbench/workbench.js`. The server was stopped and the temp directory removed. This verifies startup and static serving, **not** interactive browser workbench use or extension activation.
- **Scope of the claim.** Later variant work may reuse the target directory, so the smoke is a dated closeout result, not a promise that `serve.js` is currently present there. No other variant or release package was rebuilt or verified at that closeout, and no `2-3x` speed claim is made here; no product benchmark was reproduced for this page.

---

## Related Documentation 📚

- [Rest - Deep Dive](/Doc/deep-dive-rest) - Module-level architecture, gates and limits
- [ReactorBuild](/Doc/reactor-build) - Build profiles, caches and the Rest single-parse lane
- [Reactor](/Doc/reactor) - Opt-in Reactor/Proactor core
- [Cocoon](https://github.com/CodeEditorLand/Cocoon/tree/Current/Documentation/GitHub/Architecture.md) - Extension host consuming the compiled tree
- [BuildPipeline](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/BuildPipeline.md) - Build pipeline integration

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Rest) |
[Report an Issue](https://github.com/CodeEditorLand/Rest/issues)

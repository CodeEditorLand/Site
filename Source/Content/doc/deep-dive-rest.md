---
title: "Rest - Deep Dive"
navTitle: "Rest"
section: "Deep Dive"
order: 9
description:
    "Rest compiler architecture: OXC pipeline, source layout, ReactorBuild
    single-parse rebase lane, wave-10 runtime assets/watch/JSX/NLS work,
    integration points with Cocoon/Sky/Wind, and verification limits."
---

<a id="rest---deep-dive"></a>

[Rest](https://github.com/CodeEditorLand/Rest) is the `Rust` `TypeScript` compiler and output-transform Element for
[Land](https://github.com/CodeEditorLand/Land). It is not an `esbuild` plugin and `Output` is no longer a separate Element:
Rest owns the compiled `VS Code` tree (`Target/Microsoft/VSCode`), the
`@codeeditorland/rest` package, the `FileProtocol` rewrite and the bundle
protocol that [`Cocoon`](https://github.com/CodeEditorLand/Cocoon), [`Sky`](https://github.com/CodeEditorLand/Sky) and [`Wind`](https://github.com/CodeEditorLand/Wind) consume.

---

## Architecture

Rest is a `Rust` binary (`Rest`) and library (`LibraryRest`) rooted at
`Configuration/Source/Library.rs` and `Configuration/Source/Main.rs`. The
source is organised by bounded contexts rather than the old flat `Source/Fn/*`
tree:

| Context / area                             | Role                                                                                          |
| ------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `Compiler/`                                | Parse → transform → generate lifecycle, request/config resolution, watch loop, build cache    |
| `Bundle/`                                  | Rolldown bundling, workbench bundle, manifest verification and staged runtime assets          |
| `Extension/`                               | Built-in extension compilation and placement; CommonJS output via preserved modules           |
| `NLS/`                                     | `localize`/`localize2` extraction, replacement/inlining and `_format` helpers                 |
| `Server/`                                  | Server tree compilation and generated NLS/stylesheet artefacts                                |
| `Substitute/`                              | Provider/module placement and protocol rewrites                                               |
| `Strip/`, `Rewrite/`, `Replace/`, `Style/` | Stylesheet, URL and emitted-module rewrites                                                   |
| `CLI/`                                     | PascalCase clap parser (`CLI/Parser/Verb.rs`) and dispatch (`CLI/Run`)                        |
| `Boundary/`                                | Product-plane boundary gate refusing `Research/` artefacts, `Research/Keys` and driver crates |

---

## Key Modules

| Path (`Configuration/Source/…`)                                  | Description                                                                                                             |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `CLI/Parser/Root.rs`, `CLI/Parser/Verb.rs`                       | Parser and the 14 verbs; no global flags; absent verb dispatches `Walk`                                                 |
| `Compiler/Stage/Parse.rs`                                        | `Compile` and feature-gated `CompileRebased`: one allocator scope, parse → transform → generate                         |
| `Compiler/Lifecycle/Run/One.rs`                                  | One-file compile; branches on `RestReactorBuild` between text rebase and single-parse rebase                            |
| `Compiler/Lifecycle/Run/Rebase.rs`                               | Rebase contract and modules (`Fn`, `Context`, feature-gated `Program`, `Rebased`, `Normalised`, `Resolved`, `Relative`) |
| `Compiler/Lifecycle/Watch.rs`, `Watch/Poll.rs`                   | Native watch loop and 250 ms mtime/length polling fallback                                                              |
| `Compiler/BuildCache.rs`, `Configuration/Build/Cache.rs`         | Content-addressed build-script compile cache; `LAND_REACTOR_BUILD` default-on with falsy opt-out                        |
| `Bundle/Workbench/Assets.rs`, `Assets/Copy.rs`, `Assets/Kind.rs` | Additive runtime asset mirroring (`css`, `worker`, `wasm`, `nls`, `product`)                                            |
| `Bundle/Manifest/Model/Asset.rs`                                 | Manifest `Asset` row (`path`, `source`, `kind`, `bytes`, `sha256`); additive `assets` field                             |
| `Configuration/Request/Compiler/JSX.rs`                          | `JSX()`, `JSX_Declared()`, `JSX_For()` gate                                                                             |
| `NLS/Replace.rs`, `NLS/Replace/Format/Pseudo.rs`                 | Inline translations and pure `_format` pseudo-localization transform                                                    |
| `Server/Generated.rs`                                            | Deterministic NLS and stylesheet outputs; documents no locale catalogue is derived                                      |
| `Configuration/Source/CLI/Parser/Verb.rs`                        | Verb and flag declarations (`Walk`, `Compile`, `Bundle`, `WorkbenchBundle`, `Watch`, …)                                 |

---

## Data Flow

```
Source (.ts/.tsx/.jsx)
  -> Compiler::Stage::Parse::Compile (single allocator scope)
       SourceType from path + Config.TypeScript + Config.JSX
       OXC parse -> diagnostics check -> transform in place -> generate
  -> [RestReactorBuild off] Rebase::Fn text rewrite before Compile
     [RestReactorBuild on]  Rebase::Program AST rewrite inside CompileRebased
  -> emitted JavaScript at Destination (extension replaced with .js)

Build / bundle
  -> Extension::Compile / Compile extensions
  -> Bundle::Workbench + Assets::Copy -> staging + manifest (assets/files)
  -> Server::Generated -> nls.messages.*, nls.metadata.json, nls.keys.json, stylesheet bundle
  -> published Target/Microsoft/VSCode tree (serve.js, out/server-main.js, extensions/, resources/, rewrite/)
```

> [!NOTE]
> `Compiler::Stage::Parse::Compile` consults neither `Config.Target` nor
> `Config.Decorators`; OXC parses decorators unconditionally and the transform
> pass applies the target. Under `RestReactorBuild`, source-map spans keep
> original positions, which can differ from the old reparsed-text map after a
> length-changing specifier edit.

### Watch

`Compiler/Lifecycle/Watch` uses the native `notify` watcher when it can be
created. If it cannot, `Watch/Poll.rs` snapshots the modification time and byte
length of `.ts`, `.tsx`, `.mts` and `.cts` files every 250 ms and feeds
synthetic changes through the existing delivery loop. Polling cannot see a
same-length rewrite that restores the timestamp, and removed files are ignored
by the shared loop. It is not a Rolldown watcher: the vendored `rolldown` crate
has no watcher API and `rolldown_watcher` is not a dependency.

---

## Integration Points

| Connecting Element                                         | Direction  | Mechanism                                 | Description                                                                                                            |
| ---------------------------------------------------------- | ---------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**     | Consumer   | Compiled tree                             | Loads the vanilla `extensionHostProcess.js` and extension output from the Rest-owned `Target/Microsoft/VSCode` tree    |
| **[Sky](https://github.com/CodeEditorLand/Sky)**           | Consumer   | `@codeeditorland/rest` / workbench bundle | Loads the compiled `VS Code` workbench through the Rest–Sky bundle protocol (`WorkbenchBundle`, `land.rest.bundle.v1`) |
| **[Wind](https://github.com/CodeEditorLand/Wind)**         | Consumer   | Rest-compiled TypeScript                  | Compiled by `Rest Compile`; consumes the Rest route/manifest output                                                    |
| **[Maintain](https://github.com/CodeEditorLand/Maintain)** | Driver     | `Maintain Build --Profile …`              | Invokes Rest as the compiler/output stage; `production-server-node` publishes the server tree                          |
| **[ReactorBuild](/Doc/reactor-build)**                     | Build gate | `RestReactorBuild` Cargo feature          | Rest's own single-parse AST rebase lane, separate from `Mountain`'s `Reactor*` gates                                   |

---

## Configuration and ReactorBuild

`RestReactorBuild` is a Rest Cargo feature (`default = []`). It is **not** a
`Mountain` runtime gate and is not enabled by `ReactorBackend`.

| Path                                       | Default (feature off)                                     | Feature on                                                                                                                              |
| ------------------------------------------ | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `Compiler/Lifecycle/Run/One.rs`            | `Rebase::Fn::Fn(&Source, …)` then `Compiler.Compile(...)` | `Rebase::Context::Fn(...)` then `Compiler.CompileRebased(..., &Rebase)`                                                                 |
| `Compiler/Stage/Parse.rs`                  | `Compile` only                                            | `CompileRebased` shares `CompileWith(..., Some(Rebase))` and rewrites escaping relative specifiers on the AST before transform/generate |
| `Compiler/Lifecycle/Run/Rebase/Program.rs` | Not compiled                                              | Compiled and used                                                                                                                       |

Rebase rewrites relative import/export specifiers that resolve outside the
compiled input root so they resolve from the relocated destination; specifiers
inside the root stay unchanged because the output tree mirrors the input tree.
Bare (`pkg`, `node:fs`) and absolute specifiers are never rewritten. The
default text path reads specifiers from the OXC AST and applies textual
replacement to preserve formatting and comments.

The build cache is controlled by `LAND_REACTOR_BUILD` (on by default; falsy
values opt out). The wave-10 notes list Rest cache bounds of 4,096 entries, 30
days and 512 MiB. The feature-on check and three `Rebase::Program::Tests` passed
in wave 2; the default library suite was recorded at **141 passed, 0 failed** at
the wave-10 closeout. Feature-on and default results are separate.

---

## Wave-10 Runtime Work and Limits

| Area           | What shipped in the current checkout                                                                                                                                                                                                                                                 | Limits                                                                                                                                                                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Runtime assets | `Bundle/Workbench/Assets` mirrors `css`, `worker`, `wasm`, `nls` and `product.json` into the bundle staging directory with relative paths, never overwriting bundler-emitted files; manifest gains additive `assets` rows with byte length and SHA-256, and verification checks them | Built-in extensions are not copied (sibling `extensions/` already served from `/Static/extensions/`); runtime URLs still point at the compiled tree under `/Static/Application/` except `runtime.vscodeFileRoot`; copies are additive mirrors, not a relocation |
| Watch polling  | `Watch/Poll.rs` fallback with 250 ms mtime+length snapshots of `.ts`/`.tsx`/`.mts`/`.cts`; synthetic events through existing delivery loop; 2 tests                                                                                                                                  | Same-length restored-timestamp rewrite missed; removals ignored; fallback only when native watcher cannot be created; no Rolldown watcher                                                                                                                       |
| JSX/TSX        | `JSX_Declared` accepts `react`, `react-jsx`, `react-jsxdev`, `react-native`, `preserve`; `--JSX` on `Compile`/`Watch`; `JSX_For` gates on compiler option or `.tsx`/`.jsx` extension; effective config reads `compilerOptions.jsx`; 4 tests                                          | Reads option and extension only, not contents; unknown spelling does not enable JSX                                                                                                                                                                             |
| NLS            | `NLS/Replace` inlines literal `localize`/`localize2`; `Format/Pseudo.rs` doubles lowercase `aouei` and wraps U+FF3B/U+FF3D; missing key left as written; 2 pseudo tests                                                                                                              | Pseudo transform is text only and not emitted into inlined literals; no locale catalogue in the tree (English defaults only); source maps not updated; dynamic keys/messages left unchanged                                                                     |

---

## Verification Status

- **Rest default library tests:** 141 passed, 0 failed at wave-10 closeout (lead run). Feature-on `RestReactorBuild` check and 3 rebase tests were recorded in wave 2.
- **Build cache:** default-on with falsy opt-out (`f21728d`); not independently benchmarked for this page.
- **`production-server-node` rebuild:** after the December 27 cleanup, the clean build of Rest and Maintain plus `Maintain.exe Build --Profile production-server-node` exited 0; 79 extension manifests, 18 extensions compiled from `src/`, 12 bundled, 0 failed. The published tree included `serve.js`, `out/server-main.js`, `extensions/`, `node_modules/`, `resources/` and `rewrite/`. `vsda` is omitted by design.
- **Live smoke:** Node v26.15.1 ran `serve.js` on `127.0.0.1:39471`; `GET /` returned 200 (4,064 bytes `text/html`), and the server manifest, `nls.messages.js` and `workbench.js` returned 200. The process was stopped and temp data removed. This verifies startup/static serving only, not interactive workbench use or extension activation.
- **Not claimed:** other variants or release packages rebuilt at that closeout; the target tree is still runnable at that path (later variant work may reuse it); a `2-3x` speedup (no product benchmark was reproduced).

---

## Related Documentation

- [Rest overview](/Doc/rest)
- [ReactorBuild](/Doc/reactor-build)
- [Reactor](/Doc/reactor)
- [Architecture](/Doc/architecture)
- [BuildPipeline](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/BuildPipeline.md)

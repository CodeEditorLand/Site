---
title: "Maintain - Deep Dive"
navTitle: "Maintain"
section: "Deep Dive"
order: 5
description:
    "The Maintain source tree: bounded contexts under Configuration/Source,
    the PascalCase CLI surface, manual generation, eliminate safety and cache,
    query closure, hot-reload supervision, and the verification matrix."
---

<a id="maintain---deep-dive"></a>

[Maintain](https://github.com/CodeEditorLand/Maintain) is the Rust maintenance
toolkit for [Land](https://github.com/CodeEditorLand/Land). Its source is
atomic: one independent definition per file, with the kind named by the export.

Every file's `//!` doc states its contract; the path grammar and the module
docs are the architecture. The library root is
`Configuration/Source/Library.rs` and the binary entry is
`Configuration/Source/Main.rs`; the old `Source/[Context]/...` layout and the
"19 contexts" count are obsolete. Contexts now live under
`Configuration/Source/` (40 context directories at this checkout).

## Contexts

| Context (`Configuration/Source/…`)                                                                                                                                                    | Owns                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLI/`                                                                                                                                                                                | The one PascalCase parser (`Root`, `Verb`, `Build`, `Run`, `Eliminate`, `Version`) and dispatch.                                                                                                                     |
| `Build/`                                                                                                                                                                              | Configuration-driven build: route/profile resolution, Tauri invocation, `Transaction` stages (Frontend, Mountain, Bundle), caches, target detection, TOML/JSON/plist editing.                                        |
| `Run/`                                                                                                                                                                                | Development run: profile resolution, environment merge, process orchestration, launch/watcher lifecycle.                                                                                                             |
| `Runtime/`                                                                                                                                                                            | The error enum, process `Command` seam and streamed launch, `Root/Resolve`, and `Command/Supervise` child supervision.                                                                                               |
| `Configuration/`                                                                                                                                                                      | `LandConfig`, profile, templates, workbench model, config loading/parsing/output formatting.                                                                                                                         |
| `Policy/`                                                                                                                                                                             | The resolved policy, sections, fallback, load/describe/scope-show.                                                                                                                                                   |
| `Manifest/`                                                                                                                                                                           | Declared dependency files, entries, kinds, lock/bare/Cargo/NPM forms and write.                                                                                                                                      |
| `Update/`                                                                                                                                                                             | `Verb`, plan/apply/install/pin/verify/tools/refuse/workspace/ecosystem/show.                                                                                                                                         |
| `Repository/`                                                                                                                                                                         | `Verb`, repository structs, change/report/submodule and git operations.                                                                                                                                              |
| `Format/`                                                                                                                                                                             | Kind, target, outcome, report and the format passes.                                                                                                                                                                 |
| `Codegen/`                                                                                                                                                                            | `Engine::Verb` with 12 operations and their emitters (Product, Identity, Sync, Contract, Reconcile, Tier, SwallowRules, Reverse, Services, Transport, DTO, Profiles).                                                |
| `Icon/`                                                                                                                                                                               | Icon variant resolution and desktop icon generation from the Land-local SVG.                                                                                                                                         |
| `Manual/`                                                                                                                                                                             | Manual catalog, authored `Text/` templates, rendering, `index.json` and icon publication.                                                                                                                            |
| `Template/`                                                                                                                                                                           | Element exported Markdown index rendering and shared `.npmrc`/`.cargo/config.toml` projection.                                                                                                                       |
| `Documentation/`                                                                                                                                                                      | Rustdoc tree render/verify operations for every Element.                                                                                                                                                             |
| `Query/`                                                                                                                                                                              | Optional (`Query` feature) demand/import-closure analysis built on Salsa and `Intake`.                                                                                                                               |
| `Derive/`                                                                                                                                                                             | Editor and transport derivation; `Derive/Editor/Extract/Import` implements the import/export extraction used by the Query closure.                                                                                   |
| `Eliminate/` (CLI)                                                                                                                                                                    | Not a context directory: Maintain's clap arguments and filesystem layer are `CLI/Eliminate.rs` and `CLI/Eliminate/{Format,Process,Run,Stats}.rs`. The AST inliner is the workspace crate `Land/Substrate/Eliminate`. |
| `Script/`, `Release/`, `Integration/`, `Inventory/`, `Test/`, `Transfer/`, `Debug/`                                                                                                   | The remaining maintenance passes: scripts, release plan/bump/notes, integration plan, inventory, cargo test/check wrapper, tree transfer and debug dump.                                                             |
| `Knowledge/`, `Census/`, `Gate/`, `Oracle/`, `Plan/`, `Reconcile/`, `Verify/`, `Receipt/`, `Resolve/`, `Viewer/`, `Mine/`, `Console/`, `Container/`, `Code/`, `Fixture/`, `Boundary/` | The wider maintenance and verification contexts present in the current tree.                                                                                                                                         |

## CLI

Every command, long flag and value-enum spelling is PascalCase; most long flags
also accept lowercase or hyphenated aliases. The root parser (`CLI/Root.rs`)
takes one optional verb and defines no global flags. `CLI/Verb.rs` declares
**66** verbs:

`Policy`, `Scopes`, `Dev`, `Graph`, `Assembly`, `Manifest`, `Cell`, `Provider`,
`Material`, `Declare`, `Gate`, `Census`, `Catalogue`, `Activation`, `ReceiptFile`,
`Invocation`, `Repository`, `Update`, `Format`, `Icon`, `Codegen`,
`Documentation`, `Template`, `Manual`, `Derive`, `Implementation`, `Script`,
`Release`, `Integration`, `List`, `Test`, `Knowledge`, `Place`, `Pages`,
`Workaround`, `Claim`, `Parse`, `TypeCheck`, `Publish`, `Ask`, `Duplicates`,
`Tick`, `Dispatch`, `Resolve`, `Plan`, `Receipt`, `Verify`, `Reconcile`,
`Transfer`, `Debug`, `Explore`, `Review`, `Mine`, `Eval`, `Triage`, `Ignore`,
`Promote`, `Corpus`, `Console`, `Build`, `Infer`, `Substitute`, `Run`,
`Eliminate`, `Container`, `Legacy`.

### Build and Run

Both expose five subcommands — `Build`/`Run`, `ListProfiles`, `ShowProfile`,
`ValidateProfile`, `Resolve` — and work without a subcommand when `--Profile`
or `--Variant` is supplied to `Build`.

| Flag / behavior                                                                                       | Build | Run    |
| ----------------------------------------------------------------------------------------------------- | ----- | ------ |
| `--Profile/-p <name>`                                                                                 | yes   | yes    |
| `--Config/-c`, `--Workbench/-w`, `--NodeVersion/-n`, `--Environment/-e`, `--Dependency/-d`            | yes   | yes    |
| `--Env KEY=VALUE` (repeatable)                                                                        | yes   | yes    |
| `--DryRun`, `--Verbose/-v`, `--MergeEnv` (default `true`)                                             | yes   | yes    |
| trailing `-- <Args…>` passthrough                                                                     | yes   | yes    |
| `--Variant`, `--Flavor`                                                                               | yes   | **no** |
| `--HotReload` (default `true`), `--Watch` (default `true`), `--LiveReloadPort <u16>` (default `3001`) | no    | yes    |

`Build Resolve --Format/-f` defaults to `Table`. `Run`'s three switches are
global on the parser and are passed to the child environment as `HOT_RELOAD`,
`WATCH` and `LIVE_RELOAD_PORT`. `Build`/`Run` `--DryRun` print the resolved
configuration and change nothing. `ShowProfile`/`ValidateProfile` take a
positional profile; `ListProfiles` takes `--Verbose/-v`.

Aliases include `--Profile` → `profile`, `--DryRun` → `dryrun`/`dry-run`,
`--MergeEnv` → `mergeenv`/`merge-env`, `--NodeVersion` →
`nodeversion`/`node-version`, `--HotReload` → `hotreload`/`hot-reload`,
`--LiveReloadPort` → `livereloadport`/`live-reload-port`.

### Codegen, Manual and Icon

- `Maintain Codegen <Operation> [--DryRun] [--Check]` accepts exactly 12
  operations: `Product`, `Identity`, `Sync`, `Contract`, `Reconcile`, `Tier`,
  `SwallowRules`, `Reverse`, `Services`, `Transport`, `DTO`, `Profiles`.
  There is no `Route` operation. `Profiles` writes the generated per-route
  Cargo profile configs, `pairings.toml` and `aliases.toml`; `--Check` fails
  when the tree differs from what the generator would write.
- `Maintain Manual [--DryRun] [--Check]` builds the catalog from live route
  tables, `.vscode/land-config.json`, `.config/land/profiles.toml`,
  `.env.Land*` and icon recipes; renders `Documentation/Manual/` Markdown and
  `index.json` (`schema: land.build-manual/v1`, `generatedBy: Maintain Manual`)
  and calls `Icon::Fn::Ensure` for every icon variant, publishing copies under
  `Documentation/Manual/Assets/Icons/<key>/`. `--Check` compares; `--DryRun`
  plans.
- `Maintain Icon [--Variant] [--Flavor] [--Profile] [--Output] [--DryRun] [--Check]`
  generates the desktop icon set for the resolved identity from
  `Element/Mountain/app-icon.svg` or `app-icon-reactor.svg`. `--Check` fails
  when target files differ from what the source renders.

### Manual Generation Status

The generator source now renders **96** build profiles (48 base + 48 `-reactor`
variations) and `Manual/Text/Profiles/` holds 96 profile templates including the
48 `-reactor` pages. The committed `Documentation/Manual` snapshot was last
regenerated in root commit `522eae3a`, before Maintain commit `5ab1d140` changed
the generator; it still says 48 profiles, its `index.json` counts
`profiles: 48`, and it has no `*-reactor.md` pages. `Manual/Reactor.md` and
`Manual/Flavors/Reactor.md` were hand-patched afterwards. Do not copy the
48-profile catalog as current generator output, and do not claim the committed
manual already contains the new pages until `Maintain Manual` is run.

### Eliminate

`Maintain Eliminate [flags]` is declared in `CLI/Eliminate.rs`; Maintain owns
the argument set and filesystem layer only. Flags: `--Path/-p` (default `.`),
`--Glob/-g` (default `**/*.{rs,ts,tsx,js,jsx,mjs,cjs}`), `--DryRun/-d`,
`--MaxSize` (default `1000`), `--InlineComments`, `--Verbose/-v`,
`--Reformat/-r`. The transform is the `Eliminate` workspace crate at
`Land/Substrate/Eliminate/Source/{Contract,Fallback,Stage,Transform}`.

**Safety.** The inliner rewrites only single-use `let` bindings that are not
mutated and not closure-captured, and it refuses ambiguous cases. Hardening in
`bf79c262` and `e8a8bd99` fixed shadow detection across typed/mut/destructured
`let`, `if let`/`while let`/`match`/`for` patterns, typed closure parameters and
block items; restricted AST rewriter format captures to bare single-segment
paths; and parenthesized generated `{ let Eliminated = …; Eliminated }` blocks
only in operand positions. `c9ed3d0f` inlined single-use bindings across
Substrate crates. The second full sweep reported exit 0 on every invocation but
ran no compile/test checks; treat the sweep as refactoring evidence, not test
proof.

**Cache.** `Substrate/Eliminate/Source/Stage/Emit/Cache.rs` implements the
content-addressed skip cache. It is enabled by default under
`LAND_REACTOR_BUILD` (falsy values opt out) and caches only `Stage::Emit::Write`;
`Write_Checked` always runs. A hit skips `Form`/`Save` only when the recorded
input digest matches and the existing output's SHA-256 equals the recorded
output digest; otherwise the normal path writes and records the output. Cache
I/O failure degrades to a miss and never fails the build. The manifest
(`land-emit-cache/2`, four TSV columns) lives at `Target/build-reactor/emit-cache`
or `LAND_REACTOR_BUILD_CACHE`; emitted files stay at their real output paths.
Defaults: 4,096 entries, 30 days and 512 MiB of referenced output files (`0`
disables a cap), 2,000 ms lock wait, 300,000 ms stale lock, 300 s temp grace
and refresh. An advisory lock serializes commits/collection; counters cover
hits, misses, repairs, evictions and pruned temps; collection never deletes
emitted outputs or foreign files. The cache is best-effort: only
`Stage::Emit::Write` is cached, the source fingerprint is best effort, and the
lock is advisory.

### Query Closure and Hot-Reload Supervision

The **Query** import closure is compiled only with the optional Cargo feature
`Query = ["dep:salsa", "dep:Intake"]`. In the current checkout it resolves
named, default and namespace bindings, named/star/default re-export chains,
package specifiers under `src/`, cycle back-edge names, out-of-line default
exports, qualified type names and demanded-type deduplication
(`Derive/Editor/Extract/Import*`, `Query/Demand*`). Known limits from the
wave-10 notes: aliased imports/re-exports, default-of-imported-symbol, dynamic
namespace access and cyclic fixpoint re-projection are not handled; broader
Query families are pilot-only. The default library suite therefore does not
exercise this code; the expected 101 tests with `Query` were not recorded as a
run.

**Hot-reload supervision** lives in `Runtime/Command/Supervise.rs` with
`Supervise/Decision.rs`, `Supervise/Policy.rs` and `Supervise/Tests.rs`, and is
wired into the orchestration/CLI launch paths only when `HotReload` or `Watch`
is enabled. It spawns the child once and restarts only when the watcher
generation counter advances; a child that exits on its own is never restarted.
Bursts coalesce in a 300 ms debounce, the poll slice is 50 ms, the minimum
cooldown is 500 ms, stopping the old child waits at most 2 s before starting
its replacement, and restarts are capped at 16 (then the current child is
kept). A drop guard kills the running direct child on return or unwind. Limits:
only the direct child is killed (not grandchildren), the generation counter is
the only trigger with no native filesystem event source, a change is observed
within one poll slice, and the guard kills without waiting.

## Verification

```sh
cargo fmt -p Maintain -- --check
cargo check -p Maintain --all-targets
cargo test -p Maintain
cargo clippy -p Maintain --all-targets -- -D warnings
```

Recorded at the wave-10 closeout (2026-12-26/27): `cargo test -p Maintain
--offline --lib` → **97 passed, 0 failed**; `cargo build -p Maintain --offline`
succeeded; `Maintain.exe Codegen DTO` exited 0; `Implementation --DryRun
--Check` was current. The wave-10 Maintain work added 14 tests for query
closure and watcher supervision. `cargo test -p Eliminate --lib` → **199
passed, 0 failed**. Not recorded: a `Query`-feature test run, `Maintain Manual
--Check`, `Maintain Icon --Check`, or a fresh full-workspace CI run. The CI
workflows added in wave 10 were removed by user request, so there is no active
build/test/format CI gate from that wave.

Committed versus working tree: Maintain's CLI, Manual and Build sources are
committed in the Maintain submodule (`dde6c139` at verification). Two unrelated
uncommitted edits under `Configuration/Source/Knowledge/Workaround/` belong to
other work and do not change the CLI/build contract. The Element checkout is
ahead of the Land root pin; see the coverage note on the Site.

## Related Documentation

- [Maintain element overview](/Doc/maintain)
- [ReactorBuild](/Doc/reactor-build) - Generated profiles, aliases and caches
- [Land architecture](/Doc/architecture)

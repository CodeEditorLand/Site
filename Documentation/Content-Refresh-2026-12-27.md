# Site Content Refresh — 2026-12-27

This record accounts for the systematic refresh of the CodeEditorLand Site
against the Land and `.notes` development completed on 2026-12-25 through
2026-12-27. It is the durable summary of the working coverage reports; no
Land, `.notes`, or dependency source was modified by this refresh.

## Scope and method

- **Baseline:** Site `fa3d1ae16` on `Current`; Land root `e8a8bd99` (later
  `d8c80b5f`, a submodule pin), Element checkout `a0dcb144` (ahead of the
  root gitlink), and the `.notes/docs/reactor-backend-research/` waves 1–10.
- **History evidence:** prior session
  `session-af7c7ae6-0a06-4987-a6f7-bc64606fcc36` ("Optimizing Rust backend
  with chained reactors"), its recorded wave-10 verification and build results,
  and other recent sessions listed in the working research report. Harness
  `session_search` timed out, so the history pass used `session_trace`,
  `session_event_read`, bounded persisted-session extraction and cross-checks
  against git, notes and artifacts. The session's later Full-variant package
  attempt was still in progress and is not reported as a completed package.
- **Coverage:** all 57 page files under `Source/pages`, all 86 existing
  documentation articles plus five new ones, all eight existing blog posts plus
  two new ones, the page data modules, shared record/wall data, five locale
  bundles, generated facts, diagrams, repository README/CONTRIBUTING, and the
  generated `Target/` output.
- **Evidence discipline:** verified current source, generated configuration,
  manifests and recorded tests were separated from research proposals, older
  packages and stale upstream prose. Reactor runtime gates are opt-in; the
  cache/timing switch is independent and default-on. No public installer,
  release package, full semantic VS Code parity or product performance claim
  was added.

## What changed

### 1. New Reactor, Proactor and Substrate documentation

Three new articles and two new reading-path integrations cover the largest
missing area:

- `Source/Content/doc/reactor.md` — design constraints, state ownership vs
  completion-driven operations, implemented primitives, opt-in Mountain gates,
  dated evidence, panic/abort and parity limits.
- `Source/Content/doc/substrate.md` — the 25 shared workspace member paths,
  grouped by purpose, and the boundary between Substrate, the 17 Elements and
  build-side crates.
- `Source/Content/doc/reactor-build.md` — selecting the `Reactor` flavor,
  direct `CargoFeatures`, generated `-reactor` profiles/aliases, icon rules,
  cache defaults and verification commands.
- `Source/Content/Doc/Path.ts` now routes readers to these articles and to
  Exchange and Water. The five new Markdown files are recorded at the existing
  lowercase `Source/Content/doc/` index paths so a case-sensitive checkout
  sees them.

### 2. Seventeen Elements; Exchange and Water in, Output retired

The current Element checkout declares 17 Elements: thirteen Rust crates
(Air, Cache, Common, Echo, Exchange, Grove, Maintain, Mist, Mountain, Rest,
SideCar, Vine, Water) and four TypeScript packages (Cocoon, Sky, Wind, Worker).
Output was removed from the Element submodule on 2026-12-22; Rest owns the
compiled VS Code tree. The Cargo workspace has 63 members: 25 Substrate paths
and 38 Element paths, including subcrates.

Updated accordingly:

- New `Record/Exchange.ts` and `Record/Water.ts`; `Record/Output.ts` is a
  retired Document record and is excluded from the active wall, plates,
  status board, glossary element run, contributing index and OG routes.
- `Element/Working.ts` has 17 entries, each with six register rows and three
  trace steps. All **51 trace paths were verified to exist** in the current
  checkout, including the Maintain and other Element paths that had moved.
- `Home/Architecture.ts`, `Home/Proposition.ts`, `Artifact/Plate.ts`,
  `More/Status.ts`, `More/Glossary.ts`, `Library/Links.ts`,
  `Library/Document/Contributing/Data.ts`, `Function/OpenGraph/PageMetadata.ts`
  and the five `Home.json` bundles now describe the 17-card set.
- `Source/Generated/Facts/` was regenerated with `node Source/Script/Register.ts`
  (55 routes, 583 modules, 492 read, 33 declared, 63 heads reachable).
- `/Doc/exchange` and `/Doc/water` are new articles; `/Doc/output` is clearly
  historical. `/Element/output` is no longer generated.

### 3. Build, CLI, generated config, caches and CI

Build/start documentation and the Download page were rewritten from the
removed shell-wrapper world to the current Maintain surface:

- `Maintain Build --Profile <name>`, `Maintain Run --Profile <name>`,
  `Maintain Script Sign`, `Maintain Manual`, `Maintain Icon` and
  `Maintain Codegen Profiles`.
- **48 base route profiles** (39 table entries + 9 configured extras) expand to
  **96 generated builds** (48 base + 48 `-reactor` variations), with 96 TOMLs,
  96 pairings and **192 Cargo aliases** (96 build + 96 check). The generated
  aliases build/check Mountain only and do not package the application.
- **23 presets, 10 shells, 6 flavor entries** (`Default`, `RustOnly`,
  `NodeFirst`, `Full`, `Bundled`, `Reactor`) and **7 icon variants**.
- Incrementality is bounded: workspace dev crates only; dependencies and
  release builds do not write incremental state. `LAND_REACTOR_BUILD` is a
  default-on cache/timing switch, independent of the opt-in `Reactor*` Cargo
  gates. Turborepo retention is capped at 7 days / 4 GB.
- CI currently has only `Auto.yml`, `GitHub.yml` and `Dependabot.yml`; the
  Rust, JavaScript and Python workflows were removed. `MatrixCheck`,
  `FormatCheck`, `TypeCheck` and `Test` are local-only, and the checker verifies
  derived summary counts, not implementation status.
- Download now lists all 48 base profiles grouped by Cargo profile, derives
  96 generated builds and 48 `-reactor` variations from those rows, and uses
  current commands. Seven missing English i18n keys were added and the other
  four locale Download bundles were synced to the same fallback copy.
- Root README, CONTRIBUTING, build guides, `Session.ts` and `Home/Working.ts`
  now state the verified toolchain and honest scope: Land uses Node 24; the
  Site requires Node 26.14+ and uses Astro 7.5.3 / Tailwind 4.3.5.

### 4. Architecture, Elements, telemetry and workflows

- `architecture.md`, Mountain, Echo, Common, Rest and Maintain pages were
  updated for the 17-Element workspace, Substrate/Reactor integration, the
  current Vine contract, and verified current-checkout work. Echo is described
  accurately (unbounded injectors/deques with cooperative workers; opt-in
  Reactor lanes sit beside it). Tokio remains the I/O runtime.
- Cocoon, Sky, Wind, Worker, Output, shim and polyfills pages now describe the
  current vanilla in-process Node.js extension host compiled by Rest, Sky's
  shells/SkyBridge, Wind's TypeScript Electron-to-Tauri compatibility layer,
  and Output's retirement. Old Effect-TS/Cocoon/Wind claims are historical or
  removed.
- Air, Cache, Grove, Mist, SideCar, Vine and rationale pages reflect verified
  current-checkout improvements and limits: plugin sandboxing, bounded symbol
  search, fuel/heartbeat/APIBridge changes, opt-in DNS/Tokio resolver, SideCar
  checksum verification, and Vine's 3 services / 13 RPCs / 4 streaming methods
  / 182 messages / 3 enums. Recorded tests and known failures are stated as
  dated snapshots.
- Telemetry is documented as **OTLP-only and dev-opt-in**, compiled out of
  release builds; PostHog is retired. The four telemetry pages were synced to
  the current Land telemetry manual, and the former Effect-TS page is now the
  OTLP Bridge Pattern.
- Workflow and filesystem-footprint pages were audited or rewritten for the
  current `~/.fcd/` primary dotfile, compatibility roots, vanilla extension
  host, current script/source paths and retired Output/PostHog material.

### 5. Coverage, protocol, System/Progress and product pages

- Compatibility/Compare, `vscode-api-coverage.md`, `coverage.md`,
  `extension-development.md` and `introduction.md` no longer present the
  mid-2026 weighted `~88%` as current. They use the dated **2026-12-27**
  reading: **105 headline operations across 16 namespace groups — 55 Working,
  6 Working (limits), 1 Working (always undefined), 43 Partial**. Conformance
  is scoped separately: 61 suites, 2,645 checks passed, 2,327 certificates,
  305 exact surfaces. Historical material is labelled as such.
- System, Progress and Elements pages now show 17 Elements, 13 Rust Element
  crates and the 63-member workspace; System has the corrected four roots and
  Reactor/Substrate ledger.
- Protocol and Workflow pages were rebuilt from the current generic-envelope
  Vine contract and current Wind/Cocoon/Mountain dispatch paths; obsolete
  124-method and old command/arm counts were removed.
- Home, About, Experience, Trust, Contributing, License, Glossary, Status,
  OpenGraph metadata and Specimen element-count copy were refreshed to the
  same facts. All five Home, Common and Download locale bundles were kept
  valid; new copy uses existing English-fallback practice where translations
  do not exist.
- Element records and homepage cards no longer call Cocoon/Wind Effect-TS
  runtimes; the Stack/hero/roadmap copy reflects TypeScript/Node.js/Rest/OXC
  and opt-in Reactor.

### 6. Blog

- Updated or explicitly historicized all eight existing posts. Removed script
  commands, retired Output claims, Effect-TS runtime claims and unsourced
  current `88%` figures were corrected or labelled historical.
- Added `ReactorProactorBackend.md` and `BuildManualAndProfiles.md`, dated
  2026-12-27, with the same opt-in/evidence limits as the manual.

### 7. Diagrams

The build identified 25 Mermaid blocks in edited/new content with no
pre-rendered SVG. All 25 were rendered from the exact current diagram sources
with the installed Mermaid 13 CLI, saved under `Source/Content/Mermaid/`, and
synced to `Public/Mermaid/` (127 vendored/public SVGs total). No missing-diagram
warning remains in the final build. Because Astro's content cache retained the
earlier raw-code render, the ignored `.astro/` and `node_modules/.astro/`
caches were cleared with the dev server stopped before the final build; the
final HTML embeds `mermaid-diagram` SVGs and contains no raw
`data-language="mermaid"` blocks for the refreshed pages.

## Verification

- **Production build:** final clean-cache `pnpm run build` completed
  successfully in 3m34s, built 170 pages and emitted **166 canonical routes /
  572 variant mappings** (up from 158/556 at baseline) with no missing Mermaid
  warning. `Target/` was refreshed.
- **Unit tests:** baseline `pnpm test -- --reporter=dot` was already failing:
  12 files / 29 tests failed, 272 passed, 11 todo. Final result: **10 files /
  27 tests failed, 274 passed, 11 todo** — no new failures. `I18nReach` (7/7)
  and the updated homepage standfirst test pass; `PaletteMount` passed in the
  final run. Remaining failures are the pre-existing Auth0/Palette mocks,
  Dynamic UI expectations, NotFound and Windows route-map separator tests.
- **Type checking:** `pnpm exec tsc --noEmit` is not a clean repository gate
  at baseline or after this work: 6,804 diagnostics, overwhelmingly generated
  `Source/Library/LinkIndex/**` (6,587) plus test/global and pre-existing
  component typing errors. This refresh does not claim a clean typecheck.
- **Hygiene:** `git diff --check` and staged diff check clean; all 50 locale
  JSON files parse; 127 Mermaid files exist in both source and Public; all
  new `/Doc` targets referenced by updated content exist; five new docs are
  staged at exact lowercase `Source/Content/doc/` paths.
- **Dev server:** after the cache-clean build, the existing `pnpm run Run`
  watcher was restarted as a managed job on `http://localhost:9999/` (Astro
  7.5.3 ready, watching for changes); it was later stopped by the user. The
  homepage, five new docs, updated
  introduction, Compatibility, Protocol, Elements, Download, `/Doc/air` and
  both new blog posts returned HTTP 200; the live `/Doc/air` HTML contains the
  rendered Mermaid diagrams. The dev log still shows pre-existing warnings:
  vendored JellyUI points at the retired `../Land/Element/Output` tsconfig,
  and some SSR paths log React "Invalid hook call"; they did not prevent the
  refreshed routes from serving.
- **Working tree:** `git diff HEAD` shows 195 tracked non-Target files (190
  modified, 5 added docs). A further 55 untracked non-Target files are the two
  new records, two new blog posts, 50 Mermaid SVGs (Source and Public), and
  this record. `Target/` was refreshed. No commit or push was made.

## Known limits and upstream inconsistencies

- No Reactor release build, packaged Reactor variant or live `ReactorRuntime`
  Tauri smoke is recorded. The only post-cleanup source build was
  `production-server-node`, verified for loopback startup/static serving only;
  its target tree was later reused. Older debug packages are not current
  release artifacts.
- Recorded Reactor Round 120/120 was independently rerun during this refresh;
  Mountain's 400 Reactor-filtered passes, 1,033-pass/6-known-failure full
  ReactorBackend run and conformance report are dated wave-10 records, not
  rerun here. Product profiles set `panic = "abort"`, so unwind-dependent
  supervision guarantees do not hold in those builds.
- Land's committed Manual still shows the earlier 48-profile catalog while its
  generator emits 96 builds; Maintain README/CLI prose still says 64 verbs
  (actual 66); several upstream comments still say `Maintain Template` for
  `Maintain Codegen Profiles`, and `EnvironmentVariables.md` omits Reactor
  variables. The Site follows verified source/generator facts and states the
  discrepancy where it matters.
- The Element checkout is ahead of the gitlink recorded in Land root HEAD;
  recent Element improvements are labelled current-checkout work, not released
  packages. The Site's pre-existing Windows route-map separator issue and the
  pre-existing failing tests/typecheck diagnostics remain for a separate
  routing/test cleanup.

## Working evidence index

The ignored working area `.cache/site-refresh/` holds the detailed evidence:
`facts/{reactor,build,sessions}.md`, `coverage/*.md` (16 reports),
`baseline-tests.txt`, `mermaid-rendered.json`, and the temporary render script.
These are working papers, not published pages.

---
title: "Build System Design: One Invocation, Generated Profiles, and Bounded Builds"
summary: "How Land's build system now works: one Maintain Build invocation, Rest
    compiling the vendored VS Code source with OXC in a single process, generated
    route profiles and real Cargo features, and bounded incrementality - with the
    superseded two-stage shell-script model kept as history."
publishedAt: "2026-05-15"
tags: ["Build System", "Maintain", "Profiles", "Cargo", "Architecture"]
author: "CodeEditorLand"
readTime: 10
---

> **Updated 2026-12-27.** This article was first published on 2026-05-15 and
> described a two-stage build: manually compiling the vendored VS Code source
> with npm, then running `Maintain/Debug/Build.sh --profile ...` or
> `Maintain/Release/Build.sh --profile ...`. That model is superseded. Land's
> build is now one `Maintain Build` invocation, `Maintain/Debug` and
> `Maintain/Release` shell scripts are gone, and the current `Maintain` binary
> lives at `Element/Maintain`. This rewrite describes the current design; the
> final section keeps the old model clearly labelled as history.

A deterministic build starts with one resolved description of what is being
built. In Land that description is owned by **Maintain**, a Rust CLI at
`Element/Maintain`, and the current build is one `Maintain Build` invocation.
The design has three cooperating layers: Maintain resolves a route, variant,
profile and flavor; generated Cargo configs and aliases compile Mountain with
real Cargo features; and the host performs packaging and signing steps. The
compiler work that used to be a separate npm stage is now part of the pipeline.

## One Invocation, One Pipeline

The current build entry point is:

```sh
# Build a named route profile
Maintain Build --Profile debug-electron-bundled

# Or choose a shell variant and flavor overlays
Maintain Build --Variant Mountain --Flavor RustOnly+Reactor --Profile debug-mountain

# Start the development server against an existing build
Maintain Run --Profile debug-mountain
```

`Maintain Build` resolves the requested route, variant, profile and flavor and
drives the stages in order. The build manual's flow is:

1. Compile **Wind** with `Rest Compile` and `tsc` so its IPC tables and renderer
   code are generated.
2. Run **Rest Server**, which compiles the vendored VS Code source at
   `Dependency/Microsoft/Dependency/Editor/src` with **OXC in one process** and
   publishes the tree at `Element/Rest/Target/Microsoft/VSCode` (`out/vs/**`,
   `extensions/`, `extensions.manifest.json`, `product.json`, `package.json`,
   runtime `node_modules`, `node_modules.asar`, `serve.js`).
3. Compile **Cocoon** with `Rest Compile` + `Rest Bundle` when the selected
   route includes the extension host.
4. Build **Sky** pages with `Maintain Pages` (Astro) and materialize the
   workbench assets.
5. Build **Mountain** (Rust + Tauri) and assemble the application.
6. Run per-host signing, notarization and updater steps where the selected
   profile calls for them.

The important change from the original article is step 2. Land reads the
vendored VS Code source as **source**; there is no `npm install`, no
`npm run compile` and no pre-compiled `out/` prerequisite. Cocoon, Sky and Wind
consume the compiled tree Rest Server produces. The old Stage 1 shell commands
and the old `Maintain/Debug/Build.sh --profile ...` Stage 2 command no longer
exist and should not be followed.

## Maintain: Build Orchestrator and Generator

Maintain is a Rust binary at `Element/Maintain`. Its configuration-driven CLI
uses PascalCase flags (`--Profile`, `--Variant`, `--Flavor`, `--Env`,
`--DryRun`, `--Verbose`, `--MergeEnv`) with lowercase aliases. `Maintain Build`
and `Maintain Run` each have five subcommands (`Build`/`Run`, `ListProfiles`,
`ShowProfile`, `ValidateProfile`, `Resolve`); the top-level CLI declares 66
verbs.

Build-relevant verbs include:

- **`Build`** — resolve a route/profile/flavor and run the full pipeline.
- **`Run`** — start the development server against an existing build; defaults
  include `--HotReload` and `--Watch` true and `--LiveReloadPort 3001`.
- **`Manual`** — render the build manual, machine-readable index and icon copies
  from the live tables (`--Check`, `--DryRun`).
- **`Icon`** — render one icon identity from its SVG source (`--Check`).
- **`Codegen`** — run one of 12 generators, including `Profiles`, which emits
  the generated Cargo profile configs, pairings and aliases.
- **`Eliminate`** — invoke the shared `Substrate/Eliminate` source inliner
  through Maintain's CLI wrapper.

There is no embedded Rhai engine in the current Maintain crate and no
`Maintain/Debug/Build.sh` or `Maintain/Release/Build.sh`. The old root
`Maintain/` directory is absent. The authoritative CLI surface is the source in
`Element/Maintain/Configuration/Source/CLI/`; the README's older counts ("64
verbs", "39 profiles") trail the current code.

## Profiles, Presets, Shells, Flavors and Icons

Land separates several dimensions that are easy to conflate:

| Dimension           | Current count | What it selects                                                                                            |
| :------------------ | :------------ | :--------------------------------------------------------------------------------------------------------- |
| Base route profiles | **48**        | Named routes from the Mountain table plus configured extras; each maps to a preset and a compiler profile. |
| Generated builds    | **96**        | Every base route profile plus its separate `<route>-reactor` variation.                                    |
| Route presets       | **23**        | Fixes the shell, workbench, extension host, transport and compile dimensions.                              |
| Shell variants      | **10**        | The shell/workbench combination selected with `--Variant`.                                                 |
| Flavor entries      | **6**         | `Default` plus overlays `RustOnly`, `NodeFirst`, `Full`, `Bundled` and `Reactor`.                          |
| Icon variants       | **7**         | `default`, `rustonly`, `nodefirst`, `full`, `bundled`, `embedded`, `reactor`.                              |

`--Profile` selects a route and its resolved environment. `--Variant` selects a
shell; `--Flavor` applies overlays joined with `+`. `Reactor` is a **feature
overlay**, not a tier or packaging choice: it contributes
`CargoFeatures=ReactorBackend` and composes with the tier and packaging
overlays. Every authored base route profile has a generated `-reactor`
variation that prepends `ReactorBackend` and publishes
`IconVariant = "reactor"`. Base profiles stay non-Reactor and keep their
original icons.

The authored profile pairings live in `.config/land/profiles.toml` (48
`[pair.*]` tables). `Maintain Codegen Profiles` expands them into 96 profile
TOMLs, 96 pairings and 192 Cargo aliases (96 build + 96 check, half of them
Reactor variations). Generated files are tracked; the current header still
says "Generated by Maintain Template", but the command that produces them is
`Maintain Codegen Profiles`. The generated aliases run Cargo only — for
example `cargo land-debug-electron-reactor` builds `-p Mountain` with
`ReactorBackend,DevLog` under the generated profile config. They do not run the
full pipeline and do not package.

## Environment Resolution

The current build does not source a fixed cascade of shell files in a build
script. `Maintain Build` merges the resolved profile environment from the route
tables, `.vscode/land-config.json`, `.config/land/profiles.toml` and the
`.env.Land*` files, then publishes the resolved snapshot into the generated
profile TOML (`[build] profile` plus sorted `[env]`). Shell variables still win
over `[env]` unless a key is marked `force = true`; that is useful for an
override such as `TierStorage=Node cargo land-debug-electron`, and dangerous
when a stale shell variable silently wins.

All public environment names are PascalCase (`TierFileSystem`, `TierIPC`,
`Bundle`, `HotReload`, `ProductFlavor`, `CargoFeatures`, `IconVariant`), while
external conventions such as `TAURI_*`, `NODE_*` and `RUST_LOG` stay uppercase.
The old article's six-domain table with PostHog files is historical: PostHog
telemetry is retired, the current telemetry path is OTLP-only and development
opt-in, and the checked-in `.env.Land*` set includes current overlays such as
`.env.Land.Reactor`, `.env.Land.Full`, `.env.Land.NodeFirst` and
`.env.Land.RustOnly`.

## Compile-Time Features and Runtime Tiers

Land has two different kinds of selection, and conflating them causes bad build
advice:

- **Compile-time Cargo features.** Route gates (`RouteServer`, `RouteWindow`,
  `RouteEmbedded`, `RouteIPC`, `RouteCocoon`), `DevLog` for debug profiles, and
  the opt-in `Reactor*` gates are real Cargo features. Generated aliases pass
  them explicitly; `Maintain Build` derives the route features from the preset
  and profile. `ReactorBackend` is an umbrella over 43 other `Reactor*` leaves,
  all off by default.
- **Runtime environment tiers.** `Tier*` and `ProductFlavor` values are resolved
  into the profile environment and read by the host. Runtime tier reads remain
  an intentional no-rebuild override path; they do not all become compile-time
  feature switches.

The old 2026-05 description of a single `PropagateTierGating()` pass in every
Rust `build.rs`, and of a Cocoon ESBuild define blob, does not describe the
current pipeline. Wind and Cocoon are compiled through Rest Compile; route
gates are selected by the generated Cargo features above.

## Turborepo, Pre-Baked Extension Manifests and Artifacts

Turborepo still coordinates the JavaScript tasks, but its current
`turbo.json` tasks are `Run`, `prepublishOnly`, `test` and `type-check`, with
top-level cache bounds `cacheMaxAge = "7d"` and `cacheMaxSize = "4GB"`. There is
no npm `Build` script; builds go through `Maintain Build` or the generated Cargo
aliases.

Sky's `BakeExtensionManifest` integration still pre-bakes
`extensions.manifest.json` during the Sky build so Mountain can load the
extension list from the bundle when the manifest is present, falling back to a
live scan when it is missing or stale. That is why the extension scan is fast on
a warm bundle and slower on a first launch.

A successful current build leaves artifacts in places such as:

```text
Land/
├── Element/
│   ├── Rest/Target/Microsoft/VSCode/   # compiled VS Code tree: out/, extensions/, serve.js, manifests
│   ├── Cocoon/Target/Bootstrap/Implementation/Cocoon/Main.js  # compiled extension host entry
│   ├── Sky/Target/Static/Bundled/       # workbench assets for the selected route
│   └── Mountain/Target/<profile>/       # native binary / platform bundle
├── Target/build-reactor/                # bounded content-addressed caches when enabled
└── .config/land/generated/              # generated profiles, pairings, aliases
```

There is no `Element/Output` artifact directory any more: Output is retired,
and Rest owns the compiled VS Code tree that Cocoon, Sky and Wind consume.

## Incrementality and Caches

Incrementality is deliberately bounded rather than global:

- `[profile.dev] incremental = true` for workspace dev crates.
- `[profile.dev.package."*"] incremental = false` for dependencies.
- `[profile.release] incremental = false`.
- No global `CARGO_INCREMENTAL` in `.cargo/config.toml`.
- `LAND_REACTOR_BUILD = "1"` by default for content-addressed build caches and
  stage timings, with a falsy opt-out (`0`, `false`, `off`, `no`, `disabled`).
  It enables no Cargo feature and no Reactor runtime code.
- Cache bounds include Eliminate emit and Rest build caches at 4096 entries,
  30 days and 512 MiB each, a Maintain bundle handoff cache of 8 records, and a
  registry cache of 64 records, 30 days and 512 MiB. Cache I/O failure degrades
  to a miss or the unchanged path.

The first late-December attempt briefly set a global incremental flag and
release incremental; the 2026-12-27 tightening in commit `bf79c262` removed
that after it caused unbounded disk growth. The bounded state above is current.
The full profile/cache/CLI story, including the generated manual and CI
removal, is in the companion post
[Build Manual and Profiles](/Blog/BuildManualAndProfiles).

## Why the Structure Changed

The original two-stage model existed because the VS Code source was a separate
compilation unit with its own npm workflow. Rest's OXC pipeline now reads that
source directly and produces the tree in one process, so the npm stage is gone
and the boundary is cleaner: Maintain resolves and orchestrates, Rest compiles
the platform and Cocoon, Sky builds pages, Mountain builds the native host.

The cost is that there are more generated artifacts and more switches to keep
straight. The response is to generate profiles, pairings, aliases and the manual
from the same tables, to keep the compile-time gates real Cargo features, and to
bound caches so incremental builds do not trade disk for speed without limit.
There is no active build/test CI at HEAD; the local coverage-matrix checker and
feature-on checks are manual gates.

## Historical: The 2026-05 Two-Stage Model (Superseded)

The original 2026-05-15 article described this world, which is kept here only
as context:

- **Stage 1** ran `npm install`, `npm run compile` and
  `npm run compile-extensions-build` in
  `Dependency/Microsoft/Dependency/Editor` to produce `out-<platform>`
  directories.
- **Stage 2** ran `Maintain/Debug/Build.sh --profile debug-electron-bundled` or
  `Maintain/Release/Build.sh --profile ...`, with old profile names such as
  `debug-electron-rest`, `debug-electron-minimal`, `debug-mountain-only`,
  `debug-electron-compiled` and `release-electron-bundled` (none of those old
  names is in the current 48-profile set).
- The old build drove Output bundling (esbuild primary, Rest OXC selectable),
  Cocoon via ESBuild, Worker, Wind/Sky via Vite and Astro, and Tauri bundling,
  with a separate `Maintain/Script/SignBundle.sh` and
  `Maintain/Script/GenerateRouteManifest.sh`.
- The old tier-gating description claimed every capability implementation lived
  in the binary simultaneously and was selected at build time through env vars
  and Cargo features; the current design distinguishes real compile-time route
  features from runtime `Tier*` overrides.

None of that is current build instruction. Use `Maintain Build --Profile ...`
or the generated Cargo aliases, and read the generated manual for the exact
current profile and route. For the current build procedure, see
[Building with Reactor](/Doc/reactor-build); for the generated catalog and
verification scope, see [Build Manual and Profiles](/Blog/BuildManualAndProfiles).

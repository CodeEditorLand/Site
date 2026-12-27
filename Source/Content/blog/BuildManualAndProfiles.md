---
title: "Build Manual and Profiles: How Maintain Describes Land's Builds"
summary:
    "Maintain's CLI, generated Cargo profiles and aliases, the generated build
    manual, bounded caches and local checks - plus the one production-server-node
    build that was actually rebuilt and smoke-tested on 2026-12-26/27."
publishedAt: "2026-12-27"
tags: ["Build System", "Maintain", "Profiles", "Cargo", "Documentation"]
author: "CodeEditorLand"
readTime: 10
---

Land's build system is no longer a collection of shell scripts that each
remember a different profile list. It is a Rust CLI, **Maintain**, that resolves
route profiles, flavors and shells from authored tables, generates Cargo configs
and aliases from the same data, and can render the build manual from those live
tables. This article is about that machinery and the evidence around it: what
Maintain generates, how many profiles exist, what the caches and incremental
defaults actually are, what happened to CI, and the one build that was verified
after the December cleanup.

For the procedure of selecting a profile or a Reactor variation, see
[Building with Reactor](/Doc/reactor-build); for the base matrix, see
[Build Matrix](/Doc/build-matrix). This is the editorial "how it fits
together" view.

## Three Layers, Not One

The useful mental model is three layers:

1. **Maintain resolves and generates.** It turns route tables, flavor overlays,
   shell variants, `.vscode/land-config.json`, `.config/land/profiles.toml` and
   `.env.Land*` files into a resolved profile environment, Cargo profile
   configs, pairings and aliases. It also renders the manual, icon sets and
   other codegen outputs.
2. **Cargo compiles.** Generated aliases invoke
   `cargo --config .config/land/generated/profiles/<route>.toml build|check -p Mountain --features ...`.
   The route gates and Reactor gates are real Cargo features.
3. **The host packages and signs.** The full `Maintain Build` pipeline drives
   the non-Rust stages and per-host packaging/signing steps. Cargo aliases do
   not do that; they build or check Mountain only.

Cargo profiles do not replace `Maintain Build` and do not run the Wind, Rest,
Cocoon, Sky, sidecar or Tauri stages. Runtime `Tier*` / `ProductFlavor` reads
also remain an intentional no-rebuild override path beside the compile-time
route features.

## Maintain: A Rust CLI, Not a Root Script Directory

Maintain lives at `Element/Maintain`, not in a `Maintain/` directory at the Land
root. `Element/Maintain/Configuration/Source/CLI/Verb.rs` declares **66
top-level verbs**. `Maintain Build` and `Maintain Run` each expose five
subcommands — the verb itself, `ListProfiles`, `ShowProfile`, `ValidateProfile`
and `Resolve` — and flags are PascalCase, with lowercase aliases.

```sh
# Build one resolved route profile through the full pipeline
Maintain Build --Profile debug-electron-bundled

# Build a generated Reactor variation
Maintain Build --Profile debug-electron-bundled-reactor

# Choose a shell variant and flavor overlays instead of a named profile
Maintain Build --Variant Mountain --Flavor RustOnly+Reactor --Profile debug-mountain

# Start the development server against an existing build
Maintain Run --Profile debug-mountain
```

`Maintain Build` takes `--Profile <name>`, `--Variant <name>`,
`--Flavor <name>`, `--Env KEY=VALUE` (repeatable), `--DryRun`, `--Verbose`,
`--MergeEnv` and passthrough build arguments. `Maintain Run` starts the
development server with `--HotReload` and `--Watch` defaulting to true and
`--LiveReloadPort` defaulting to `3001`.

The verb set has grown beyond build/run. The current list includes `Manual`,
`Icon`, `Codegen`, `Template`, `Eliminate`, `Format`, `Test`, `Repository` and
many more. `Maintain Codegen` has **12 operations**: `Product`, `Identity`,
`Sync`, `Contract`, `Reconcile`, `Tier`, `SwallowRules`, `Reverse`, `Services`,
`Transport`, `DTO` and `Profiles`. There is no `Codegen Route` operation; the
profile generator is `Codegen Profiles`.

A note on reading the repository's own README: the Maintain README still says
"64 verbs" and "39 profiles" in places. The CLI source and generated data at
HEAD are the current authority: 66 verbs and 48 authored base route profiles
(expanded to 96 generated builds).

## The Manual Is Generated From the Build's Own Tables

`Maintain Manual [--DryRun] [--Check]` builds a catalog from the live route
tables, `.vscode/land-config.json`, `.config/land/profiles.toml`, `.env.Land*`
files and icon recipes. It renders Markdown under `Documentation/Manual/` — the
index README, per-profile pages, per-flavor pages, per-shell pages, `Presets.md`,
`Reactor.md`, the Profiles/Flavors/Shells indexes — writes
`Documentation/Manual/index.json` (`schema: land.build-manual/v1`,
`generatedBy: Maintain Manual`), and publishes icon copies under
`Documentation/Manual/Assets/Icons/<key>/`. `--Check` compares instead of
writing; `--DryRun` plans.

The generator's templates now cover **96 profile templates** (48 base + 48
`-reactor`), 6 flavor templates, and shell/preset/Reactor templates. The
committed manual is currently behind that generator: the last full manual
regeneration predates the 96-profile change, so the committed catalog still
says 48 profiles and contains no `*-reactor.md` profile pages. The Reactor and
Reactor flavor pages were updated separately and are current on the cache
default. Treat the generator (96 builds) as current and expect a
`Maintain Manual --Check` difference until the manual is regenerated; that
check was not run by this refresh.

## Generated Cargo Configs, Pairings and Aliases

The authored source is `.config/land/profiles.toml`: 48 `[pair.<route>]` tables
choosing `dev` or `release` Cargo profiles. Each pair expands into two generated
builds: the unchanged base profile and a separate `-reactor` variation.

`Maintain Codegen Profiles` writes, under `.config/land/generated/`:

| Output            | Count   | Contents                                                                                                                           |
| :---------------- | :------ | :--------------------------------------------------------------------------------------------------------------------------------- |
| `profiles/*.toml` | **96**  | 48 base + 48 `-reactor` resolved profile configs: `[build] profile` plus sorted `[env]` snapshots. Base profiles stay non-Reactor. |
| `pairings.toml`   | **96**  | One pairing per generated build with compiler profile, config path, alias, check alias, features, preset and variant.              |
| `aliases.toml`    | **192** | 96 build + 96 check Cargo aliases; half are Reactor variations (48 build + 48 check).                                              |

The `-reactor` variation keeps the same route and compiler profile but
publishes `CargoFeatures = "ReactorBackend,..."` and `IconVariant = "reactor"`.
For example, `debug-electron-reactor.toml` carries
`CargoFeatures = "ReactorBackend,DevLog"` and `IconVariant = "reactor"`, while
the base `debug-electron` profile carries neither. `debug-mountain-reactor.toml`
carries `CargoFeatures = "ReactorBackend,RouteWindow,RouteIPC,RouteCocoon,DevLog"`.

```sh
# Generated build and check aliases for Mountain only
cargo land-debug-electron-reactor
cargo land-check-debug-electron-reactor

# Check whether generated profiles, pairings and aliases are current
Maintain Codegen Profiles --Check
```

The aliases expand to a Cargo `--config` invocation that builds or checks
`-p Mountain` with the listed features. They never invoke Maintain, do not run
the full pipeline, do not package, and should not be given an extra
`--profile`. The generator removes stale profile files not in the expected set
and writes only when content changes.

The generated files are tracked in the repository, and the emitted header still
says "Generated by Maintain Template"; the actual generator command is
`Maintain Codegen Profiles` (`Maintain Template` is a separate verb for Element
Markdown indexes). Do not hand-edit anything under `.config/land/generated/`.

## The Catalog Dimensions

At HEAD the generated catalog describes:

- **48 base route profiles** → **96 generated builds** (48 base + 48 `-reactor`).
- **23 route presets** (from 39 Mountain table entries plus 9 configured extras
  mapped onto the presets).
- **10 shell variants**.
- **6 flavor entries**: `Default` (no overlay) plus `RustOnly`, `NodeFirst`,
  `Full`, `Bundled` and `Reactor`. The first three are exclusive tier flavors;
  `Bundled` is packaging; `Reactor` is a feature overlay.
- **7 icon variants**: `default`, `rustonly`, `nodefirst`, `full`, `bundled`,
  `embedded` and `reactor`. `Maintain Icon --Flavor Reactor` renders the Reactor
  set from `Element/Mountain/app-icon-reactor.svg`; `--Check` verifies generated
  icons against their sources.

## Incrementality and Caches Are Bounded

The defaults changed twice in late December. The final state at HEAD is
deliberately narrower than the first attempt:

- **No global `CARGO_INCREMENTAL`** in `.cargo/config.toml`.
- `[profile.dev] incremental = true` for workspace dev crates only.
- `[profile.dev.package."*"] incremental = false` (dev dependencies get no
  incremental state).
- `[profile.release] incremental = false`.
- `LAND_REACTOR_BUILD = "1"` in `[env]`: the content-addressed build caches and
  stage timings are **on by default**, with a falsy opt-out (`0`, `false`,
  `off`, `no`, `disabled`). A value in the calling shell wins because the key is
  not forced. This switch enables no Cargo feature and no Reactor runtime code.
- Turborepo cache retention is capped at `cacheMaxAge = "7d"` and
  `cacheMaxSize = "4GB"` in `turbo.json`.

The bounded caches, read from the cache sources:

| Cache                                                                                         | Default bounds                                                                                                                                                                             |
| :-------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eliminate emit cache (`Target/build-reactor/emit-cache`, override `LAND_REACTOR_BUILD_CACHE`) | 4096 entries, 30 days, 512 MiB of referenced output bytes; `0` disables a cap. Only `Stage::Emit::Write` is cached; a hit skips Form/Save only when input digest and output SHA-256 match. |
| Rest build cache                                                                              | 4096 entries, 30 days, 512 MiB; lock wait 2000 ms, stale lock 300000 ms.                                                                                                                   |
| Maintain bundle handoff cache                                                                 | 8 records by default (`LAND_REACTOR_BUNDLE_CACHE_MAX_RECORDS`).                                                                                                                            |
| Maintain registry cache (`Target/build-reactor/registry-cache`)                               | 64 stage records, 30 days, 512 MiB.                                                                                                                                                        |
| Maintain frontend cache                                                                       | Content fingerprint over frontend inputs; skip the rebuild when the fingerprint and outputs match.                                                                                         |

Cache I/O failure is designed to degrade to a miss or the unchanged path rather
than fail a build. The emit cache does not delete emitted outputs or foreign
files. `LAND_REACTOR_BUILD_PARALLEL` controls parallel template/target emission
where supported (unset or zero means sequential).

Two caution signs belong here. First, some source doc comments still say "with
`LAND_REACTOR_BUILD=1`" as if the switch were opt-in or off when unset; the
`Enabled()` code and `.cargo/config.toml` are default-on with falsy opt-out.
Second, the wave-10 log briefly recorded a global incremental and release
incremental default before the disk cleanup showed the growth; commits
`5e7dc3ce` and then `bf79c262` supersede that. The bounded state above is the
current one.

## CI Was Removed; Local Checks Remain

Three workflows were added on 2026-12-26 in commit `5c2e3bd0` — `Rust.yml`,
`JavaScript.yml` and `Python.yml` — and removed later the same day in
`51ab92e4` at the user's request. The root `.github/workflows/` directory at
HEAD contains only:

| Workflow         | What it does                                                                                                      |
| :--------------- | :---------------------------------------------------------------------------------------------------------------- |
| `Auto.yml`       | Scheduled/manual/dispatch job that updates the timestamp in `.github/Update.md` and commits it. No build or test. |
| `GitHub.yml`     | Auto-assigns opened issues and pull requests.                                                                     |
| `Dependabot.yml` | Approves and auto-merges Dependabot pull requests when the actor and PR user are `dependabot[bot]`.               |

There is **no active build, lint, format or test CI workflow**. The local
helpers remain: root `package.json` keeps `FormatCheck` and `MatrixCheck`, and
`node Script/CheckCoverageMatrix.mjs` validates the derived counts in
`Documentation/GitHub/VSCode-API-Coverage-Matrix.md`. A read-only run at HEAD
reported:

```text
Coverage matrix is consistent: 105 operations across 16 namespace groups.
```

The checker validates the matrix's internal shape and derived summary counts;
it does not prove that a status claim matches the implementation. It is also not
wired into any remaining workflow, so it is a local/manual gate. Without CI,
feature-on checks, default checks and local format/matrix checks have to be run
deliberately.

## The One Build Verified After Cleanup

After the December disk cleanup, only one profile was rebuilt and smoke-tested:
`production-server-node`. This is the verified scope, not a package matrix.

- `cargo build -p Rest -p Maintain --offline` completed cleanly in 5m48s.
- `Target/debug/Maintain.exe Build --Profile production-server-node` exited 0.
- The published tree at `Element/Rest/Target/Microsoft/VSCode` contained
  `serve.js`, `out/server-main.js`, `extensions/`, `node_modules/`,
  `node_modules.asar/`, `resources/` and `rewrite/`; 79 extension manifests,
  18 extensions compiled from `src/`, 12 bundled, 0 failed. `vsda` was omitted
  by design (unsigned handshake).
- Node v26.15.1 ran `serve.js --host 127.0.0.1 --port 39471 --without-connection-token --accept-server-license-terms --server-data-dir <temp> --user-data-dir <temp>/user --telemetry-level off`.
  It bound the loopback port, logged `Extension host agent started.`, and
  returned HTTP 200 for `/` (4064 bytes `text/html`), the server manifest
  (277 bytes), `nls.messages.js` (2,035,985 bytes) and
  `workbench.js` (216,228 bytes). The test server was stopped, the port was no
  longer listening, and the temp data directory was removed.

What this proves: the profile built from the cleaned tree and served its
startup and static assets over loopback. What it does not prove: interactive
browser workbench use, extension activation, release packaging or a signed
installer. It is also a point-in-time result. At the later session snapshot the
`Element/Rest/Target/Microsoft/VSCode` tree was being reused by subsequent
variant work and `serve.js` was absent, so describe `production-server-node` as
built and smoke-tested, then its target tree reused — not as currently runnable
at that path. Other variants, packages and installers were not rebuilt or
verified current in that turn.

## What to Take Away

Maintain's generated catalog is the current source of truth for Land's build
dimensions: 48 base route profiles, 96 generated builds including 48
`-reactor` variations, 23 presets, 10 shells, 6 flavor entries and 7 icon
variants. The generated Cargo configs and aliases are a compile-layer
convenience under that orchestration, not a replacement for it. Incrementality
and caches are bounded and default-on where stated, while Reactor compilation
remains opt-in. CI is gone, so local checks and clearly dated build evidence are
what we have — and the only freshly verified build after cleanup is one Node
server profile with a serving/startup smoke test.

## Source References

- `Land/Element/Maintain/Configuration/Source/CLI/Verb.rs`,
  `CLI/Build/Argument.rs`, `Codegen/Engine/Verb.rs`.
- `Land/Element/Maintain/Configuration/Source/Manual/{Catalog,Run,Write,JSON,Render,Paths}.rs`.
- `Land/Element/Maintain/Configuration/Source/Template/Profiles/Project.rs`.
- `Land/.config/land/profiles.toml`, `.config/land/generated/{profiles,pairings.toml,aliases.toml}`.
- `Land/.cargo/config.toml`, `Land/turbo.json`, and the cache sources under
  `Land/Substrate/Eliminate/Source/Stage/Emit/Cache.rs`,
  `Land/Element/Rest/Configuration/Build/Cache.rs` and
  `Land/Element/Maintain/Configuration/Source/Build/Transaction/{Frontend,Bundle/Cache,Mountain/Registry/SettleRegistries/Reactor}.rs`.
- `Land/.github/workflows/{Auto,GitHub,Dependabot}.yml`;
  `Land/Script/CheckCoverageMatrix.mjs`.
- `Land/.notes/docs/reactor-backend-research/migration-wave-10.md` lines 77–112
  for the wave-10 verification and cleanup record.
- `Site/.cache/site-refresh/facts/build.md` and `facts/sessions.md` for the
  independent fact-check snapshot dated 2026-12-27.

---
title: "Building with Reactor"
navTitle: "Reactor Build"
section: "Guide"
order: 7
description:
    "How to select Land's opt-in Reactor/Proactor cores through Maintain Build
    flavors, direct CargoFeatures, generated -reactor profiles and Cargo aliases;
    what the Reactor icon and LAND_REACTOR_BUILD cache switch do; and how to
    verify a feature-on build without confusing it with the default matrix."
---

This is the procedure for compiling Land's opt-in Reactor and Proactor cores.
It covers the three selection paths (the `Reactor` flavor overlay, direct
`CargoFeatures`, and the generated `-reactor` profiles and aliases), the icon
identity, the separate build-cache switch, and the checks that tell a
feature-on build apart from the default one. For what the cores are and what
they contain, read [Reactor and Proactor Cores](/Doc/reactor) and
[Substrate](/Doc/substrate) first.

## Outcome

After this page you can:

- select `ReactorBackend` (or a focused `Reactor*` leaf) for a Mountain build
  without changing the base tier or packaging;
- use the generated `-reactor` profiles and Cargo aliases with their exact
  names;
- predict which icon identity the build resolves;
- explain what `LAND_REACTOR_BUILD` does and does not turn on; and
- run the substrate, feature-on, default and conformance checks with honest
  expectations of what each proves.

## Before You Start

- Have a working default Land build or at least the toolchain and generated
  config from a normal checkout; see [Getting Started](/Doc/getting-started) and
  [Installation](/Doc/installation). The commands below run from the Land root.
- Know the difference between the two switches that are easy to conflate:
  **Reactor compilation is opt-in through Cargo features** and is off in the
  default feature set and every base profile. **`LAND_REACTOR_BUILD` is a
  build-system cache/timing switch that is on by default** and enables no Cargo
  feature and no Reactor runtime code.
- Reactor is a **feature overlay**, not a new tier flavor or packaging choice.
  It is orthogonal to `RustOnly`, `NodeFirst`, `Full` and `Bundled`; `Embedded`
  and `Minimal` compose through the same Cargo features. It leaves `Tier*`,
  `ProductFlavor`, `Pack` and `Boot` unchanged.

## What the Switches Do

| Switch                  | Kind                                 | Default                            | Effect                                                                                                                                                         |
| :---------------------- | :----------------------------------- | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--Flavor Reactor`      | Maintain build overlay               | off                                | Applies `.env.Land.Reactor`, which sets `CargoFeatures=ReactorBackend`. It is an overlay, not a tier-routing or packaging flavor.                              |
| `ReactorBackend`        | Mountain Cargo umbrella              | off                                | Enables all 43 other `Reactor*` leaves: 42 runtime-related slices and the build-only `ReactorBuild`.                                                           |
| Other `Reactor*` leaves | Mountain Cargo features              | off                                | Each compiles one independently testable slice and leaves the legacy path in place when off. For example `ReactorCommands` also implies `ReactorCapabilities`. |
| `ReactorBuild`          | Mountain build-script gate           | off                                | Selects the typed incremental build-script lane; it has no runtime dependency and is already a member of `ReactorBackend`.                                     |
| `ReactorRuntime`        | Mountain runtime-tuning gate         | off                                | Compiles a tuned Tokio runtime shared with Tauri; it does not pull `dep:Reactor`.                                                                              |
| `RestReactorBuild`      | Rest Cargo feature                   | off                                | Selects Rest's single-parse AST rebase path. It is not a Mountain gate and is not enabled by `ReactorBackend`.                                                 |
| `LAND_REACTOR_BUILD`    | Environment variable / Cargo `[env]` | on (`"1"` in `.cargo/config.toml`) | Enables content-addressed build caches and stage timings. It is not a Cargo feature and does not compile Reactor code.                                         |

At HEAD Mountain declares **44** `Reactor*` features in total: the
`ReactorBackend` umbrella plus 43 leaves. `ReactorBackend` lists every leaf.
Of the leaves, 41 depend on `dep:Reactor`; `ReactorRuntime` and `ReactorBuild`
do not. Mountain's default feature set contains none of them.

## Stage 1 — Select with the Reactor Flavor or Direct Features

Use the overlay when you want the umbrella on top of a normal tier or packaging
choice. Use a direct `CargoFeatures` value when you want an explicit opt-in
without naming the flavor.

```sh
# Rust-native tier flavor plus the Reactor feature overlay
Maintain Build --Variant Mountain --Flavor RustOnly+Reactor --Profile debug-mountain

# Bundled hybrid workbench with the Reactor core enabled
Maintain Build --Variant Bundled/Workbench --Flavor Full+Reactor+Bundled --Profile debug-bundled

# Equivalent direct Cargo feature opt-in; the icon still resolves to Reactor
Maintain Build --Profile debug-bundled --Env CargoFeatures=ReactorBackend
```

`--Flavor` overlays are joined with `+`, and `--Env KEY=VALUE` is repeatable.
The `Reactor` overlay contributes only `CargoFeatures=ReactorBackend`; the base
tier, packaging and routing behavior stay in effect. For the `Embedded` and
`Minimal` presets, which are not flavor overlays, select the core directly, for
example `Maintain Build --Profile debug-embedded --Env CargoFeatures=ReactorBackend`.
The generated manual's compatibility table lists the exact selection for each
base identity.

If you want one slice rather than the whole umbrella, enable its leaf directly
in Cargo instead of `ReactorBackend`:

```sh
# Umbrella: every declared Reactor* leaf (compiles the whole gated surface)
cargo check -p Mountain --offline --lib --features ReactorBackend

# Focused slice: one state-reactor or proactor gate; ReactorCommands implies ReactorCapabilities
cargo check -p Mountain --offline --lib --features ReactorCommands
```

Rest's gate is separate from Mountain's:

```sh
cargo check -p Rest --lib --features RestReactorBuild
```

`RestReactorBuild` is declared as `RestReactorBuild = []` in
`Element/Rest/Cargo.toml` and switches Rest's compiler stage to the
single-parse AST rebase path. It is not part of the Mountain umbrella.

## Stage 2 — Use a Generated `-reactor` Profile or Cargo Alias

Every authored base route profile `<route>` has a separate generated variation
`<route>-reactor`. At HEAD there are **48 base route profiles**, which expand
to **96 generated build profiles**: 48 unchanged base profiles and 48
`-reactor` variations. The generated catalog also contains 96 profile TOMLs,
96 pairings, and **192 Cargo aliases** (96 build + 96 check), of which 96 are
Reactor aliases (48 build + 48 check). The generated files are tracked.

The `-reactor` variation keeps the same route and compiler profile but adds
`ReactorBackend` at the front of the Cargo feature list and sets
`IconVariant = "reactor"` in its `[env]`. For example
`debug-electron-reactor.toml` carries `CargoFeatures = "ReactorBackend,DevLog"`
and `IconVariant = "reactor"`, while the base `debug-electron` profile carries
neither. `debug-mountain-reactor.toml` carries
`CargoFeatures = "ReactorBackend,RouteWindow,RouteIPC,RouteCocoon,DevLog"`.
Base profiles contain no `ReactorBackend`.

```sh
# Full Maintain build of the generated variation
Maintain Build --Profile debug-electron-reactor

# Generated Cargo aliases: build or check Mountain only
cargo land-debug-electron-reactor
cargo land-check-debug-electron-reactor
cargo land-debug-mountain-reactor
cargo land-check-debug-mountain-reactor
```

The exact alias pattern is `cargo land-<route>-reactor` for a build and
`cargo land-check-<route>-reactor` for a check. The aliases expand to a
`cargo --config .config/land/generated/profiles/<route>-reactor.toml`
invocation that builds or checks `-p Mountain` with the profile's features,
beginning with `ReactorBackend`. They never invoke `Maintain`, do not run the
full Wind/Rest/Cocoon/Sky/sidecar/Tauri pipeline, and do not package. Use
`Maintain Build` for the full pipeline. Do not add `--profile` to an alias
invocation.

The generated files are produced from `.config/land/profiles.toml` by
`Maintain Codegen Profiles`; do not edit them by hand. If a `-reactor` profile
or alias is missing or stale, run:

```sh
Maintain Codegen Profiles --Check   # report whether generated output is current
Maintain Codegen Profiles           # regenerate profiles, pairings and aliases
```

## Icon Behavior

Reactor-enabled builds share one identity: key `reactor`, label **Reactor**,
accent `#06B6D4`, source `Element/Mountain/app-icon-reactor.svg`. The icon is
selected automatically when `CargoFeatures` names `ReactorBackend`, any
`Reactor*` or `Proactor*` gate, or `RestReactorBuild`. An explicit
`IconVariant=reactor` also selects it. Reactor features take precedence over
the tier or packaging icon because they change what is compiled into the
binary.

All 48 `-reactor` profiles publish `IconVariant=reactor`; the base profiles
keep their original icons. `LAND_REACTOR_BUILD` alone does not change the icon
or relabel the build; this is covered by the Maintain icon test
`reactor_flavours_and_features_select_the_reactor_icon`.

```sh
# Render the Reactor icon set on its own
Maintain Icon --Flavor Reactor

# Verify generated icons and manual against their sources
Maintain Icon --Flavor Reactor --Check
Maintain Manual --Check
```

The generated Reactor and flavor manual pages are current on the cache default.
The wider committed Manual catalog is known to trail the 96-profile generator
until it is regenerated, so a `Maintain Manual --Check` difference should be
read against that known catalog drift before treating it as a Reactor failure.

## Build Defaults and Bounded Caches

`LAND_REACTOR_BUILD` is **on by default**, independently of whether Reactor is
compiled. `.cargo/config.toml` sets `LAND_REACTOR_BUILD = "1"` under `[env]`
without `force = true`, so a value exported in the calling shell wins. Cache
readers treat an unset value as enabled and opt out only for `0`, `false`,
`off`, `no` or `disabled` (case-insensitive, trimmed). Set it to one of those
falsy values in the calling shell to disable the content-addressed caches and
stage timings:

```sh
# POSIX shell: opt out of the build caches/timings for this invocation
LAND_REACTOR_BUILD=0 cargo check -p Mountain --offline --lib

# PowerShell: same opt-out
$env:LAND_REACTOR_BUILD = "0"; cargo check -p Mountain --offline --lib
```

The switch gates build-pipeline work, not runtime selection:

- **Rest build cache**, **Eliminate emit cache**, **Maintain frontend cache**,
  **Maintain bundle handoff cache**, **Maintain registry cache**, and the
  Mountain pipeline stage trace are the recorded readers.
- The Eliminate emit cache defaults to `<workspace>/Target/build-reactor/emit-cache`
  (override with `LAND_REACTOR_BUILD_CACHE`); the registry cache defaults to
  `<workspace>/Target/build-reactor/registry-cache`. `LAND_REACTOR_BUILD_PARALLEL`
  controls parallel template/target emission where supported; unset or zero
  means sequential.
- Cache I/O failure degrades to the unchanged path or a miss; it is not
  supposed to fail a build. The emit cache is documented not to delete emitted
  output files or foreign files.
- `LAND_REACTOR_BUILD` enables **no** Cargo feature and does not compile or
  activate Reactor, Proactor or `RestReactorBuild`. Setting it to `0` does not
  disable a feature-on Reactor build, and setting it to `1` does not turn one
  on.

Incremental compilation and cache bounds at HEAD, from `.cargo/config.toml` and
the cache sources:

| Setting                       | Current default                                                                                |
| :---------------------------- | :--------------------------------------------------------------------------------------------- |
| Global `CARGO_INCREMENTAL`    | Not set in `.cargo/config.toml`.                                                               |
| Workspace dev crates          | `[profile.dev] incremental = true`.                                                            |
| Dev dependencies              | `[profile.dev.package."*"] incremental = false`, `opt-level = 0`.                              |
| Release                       | `[profile.release] incremental = false`, `opt-level = 3`, `codegen-units = 1`.                 |
| Eliminate emit cache          | 4096 entries, 30 days, 512 MiB of referenced output bytes; `0` disables the corresponding cap. |
| Rest build cache              | 4096 entries, 30 days, 512 MiB; lock wait 2000 ms, stale lock 300000 ms.                       |
| Maintain bundle handoff cache | 8 records by default (`LAND_REACTOR_BUNDLE_CACHE_MAX_RECORDS`).                                |
| Maintain registry cache       | 64 stage records, 30 days, 512 MiB.                                                            |
| Turborepo cache (not Cargo)   | `cacheMaxAge = "7d"`, `cacheMaxSize = "4GB"` in `turbo.json`.                                  |
| Panic strategy                | `panic = "abort"` in both `[profile.dev]` and `[profile.release]`.                             |

Some older source comments still describe the cache as opt-in with
`LAND_REACTOR_BUILD=1` and off when unset. The `Enabled()` code, the generated
Reactor manual and the latest `.cargo/config.toml` are default-on with falsy
opt-out; treat the old comment wording as stale. The wave-10 follow-up that
briefly set a global `CARGO_INCREMENTAL=1` and release incremental was
superseded by the 2026-12-27 tightening: only workspace dev crates are
incremental now.

## Verify a Feature-On Build

Run these checks from the Land root. The feature-on checks are deliberately
separate from the default matrix.

```sh
# 1. Substrate contract suite. Tests live in the declared Round target; the lib target has 0 tests.
cargo test -p Reactor --offline --test Round

# 2. Feature-on Mountain compile (umbrella enables every Reactor* leaf)
cargo check -p Mountain --offline --lib --features ReactorBackend

# 3. Feature-on Mountain Reactor tests (test-name filter: Reactor)
cargo test -p Mountain --offline --lib --features ReactorBackend -- Reactor

# 4. Conformance test. The write switch refreshes the tracked Certificates.json; omit it for a read-only check.
LAND_CONFORMANCE_WRITE=1 cargo test -p Mountain --offline --lib --features ReactorBackend ReactorConformance -- IPC::ReactorConformance

# 5. Contrast: default features. This does NOT compile the gated Reactor slices.
cargo check -p Mountain --offline --lib

# 6. Separate Rest gate
cargo check -p Rest --lib --features RestReactorBuild

# 7. Gate-honesty test listed by the generated Reactor manual
cargo test -p Mountain --offline --test FeatureGates
```

On PowerShell, set the conformance write switch in the environment before
running step 4 (`$env:LAND_CONFORMANCE_WRITE = "1"`). The `FeatureGates` test in
step 7 is listed by `Documentation/Manual/Reactor.md` as the feature-gate
honesty check; its result is not separately recorded in the wave-10 lead log.

### Recorded results and what each proves

These are the lead verification results recorded in the wave-10 research log
on **2026-12-26/27** (Europe/Sofia), plus the tracked conformance artifact at
HEAD. The substrate `Round` suite was independently re-run during the
**2026-12-27** refresh: `cargo test -p Reactor --offline --test Round` finished
with **120 passed, 0 failed, 0 ignored, 0 filtered out** in 0.06s of test time
(5m23s compile behind a shared build lock). The Mountain and conformance
results below remain the recorded wave-10 lead runs and were not re-run for
this page.

| Check                                                                               | Recorded result                                                                                                                   | What it proves — and what it does not                                                                                                                                                                                                                                                                   |
| :---------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cargo test -p Reactor --offline --test Round`                                      | **120 passed, 0 failed** (independently re-run in the 2026-12-27 refresh: 120 passed, 0 failed, 0 ignored, 0 filtered out, 0.06s) | The substrate contracts covered by the `Round` tests. It is not a Mountain integration test and not a product benchmark.                                                                                                                                                                                |
| `cargo check -p Reactor --offline` under the new default caches                     | passed                                                                                                                            | The substrate crate compiles with default-on caches and bounded incremental settings.                                                                                                                                                                                                                   |
| `cargo check -p Mountain --offline --lib --features ReactorBackend` / Reactor suite | compile passed; **400 passed, 0 failed** for the `-- Reactor` filtered suite                                                      | The umbrella's gated slices compile and their Reactor-named tests pass. It is not the full Mountain suite.                                                                                                                                                                                              |
| Mountain full suite with `--features ReactorBackend`                                | **1,033 passed, 6 failed**                                                                                                        | The six failures are recorded as known pre-existing platform expectations: `Debug::ResolvesPendingDapRequestsBySequence`, `TerminalEnvironmentCollection`, `ShowMessageBox` mnemonics, and `PathExtraction` ×3 for Windows separators. A Reactor build is not a clean full-suite pass.                  |
| Default `cargo check -p Mountain --offline --lib` and `--lib --tests`               | passed                                                                                                                            | The default feature set compiles with every Reactor gate off. Passing the default matrix does **not** prove a Reactor slice compiled.                                                                                                                                                                   |
| Conformance test with `ReactorBackend`                                              | **7 passed**                                                                                                                      | Refreshed the tracked `Certificates.json`: **61 suites, 2,645 checks, 2,645 passed, 0 failed, 0 gaps, 0 unsupported, exact = true**; **2,327 certificates, 305 exact certificates/surfaces, 61 families**. Only 305 of 2,327 certificates are exact; structural checks do not prove behavioural parity. |
| `RestReactorBuild` check                                                            | wave-2 notes record the Rest check passing with three `Rebase::Program::Tests` passing                                            | The separate Rest gate works independently of the Mountain umbrella. It is not rerun in the wave-10 log.                                                                                                                                                                                                |

### Scope limits

- **No product benchmark or performance claim.** The scratch benchmark and
  informal cache timings in the research notes were not reproduced or
  independently validated. These checks establish contracts and compile
  coverage, not speedups in the editor.
- **No current Reactor package or live runtime smoke.** No Reactor-enabled
  release build, packaged variant or live `ReactorRuntime` Tauri smoke is
  recorded. Only `production-server-node` was rebuilt and smoke-tested after
  the disk cleanup, for serving/startup, without a Reactor-enabled package
  matrix.
- **Panic/abort caveat.** `Supervisor` panic-restart and `Operations` panic
  containment rely on unwinding. Both `[profile.dev]` and `[profile.release]`
  set `panic = "abort"`, so in those product builds a panicking supervised
  child or attempt aborts the process. Tests unwind and can still verify the
  contract. A panic inside a caller-provided `AttemptPolicy` is not contained.
- **Legacy paths remain.** Reactor gates are compile-time opt-ins; a default
  build does not compile them. Turning a gate on compiles that slice's
  alternative path alongside the preserved legacy path when off. `Generic`
  coverage proxying is not implemented, and conformance's exact count is not a
  claim of full VS Code parity.

## Recovery

- **Unknown `-reactor` profile or missing alias:** run
  `Maintain Codegen Profiles --Check`; if stale, run `Maintain Codegen Profiles`
  to regenerate the generated profiles, pairings and aliases. Do not hand-edit
  files under `.config/land/generated/`.
- **A feature-on check fails while the default check passes:** that is why the
  two checks are separate. The default matrix never compiled the gated slice.
  Retry the focused leaf or the umbrella, and read the feature-on error as a
  Reactor slice failure rather than a regression in the default build.
- **Caches or stage timings behave unexpectedly:** check whether the calling
  shell exports `LAND_REACTOR_BUILD`; a shell value wins over the generated
  `[env]` unless the key is forced. Unset it or set it to `1` to re-enable;
  set `0` (or another falsy spelling) to disable.
- **Rest's Reactor path is not active:** `ReactorBackend` does not enable
  `RestReactorBuild`. Select `RestReactorBuild` explicitly on the Rest Cargo
  invocation.
- **A generated Manual check reports a difference:** the wider Manual catalog is
  known to trail the 96-profile generator. Check whether the difference is that
  catalog drift before treating it as a Reactor icon or flavor failure.

## Related Reading

- [Reactor and Proactor Cores](/Doc/reactor) — design, implemented primitives,
  evidence, limits and remaining work.
- [Substrate](/Doc/substrate) — the shared Rust crate family and how Reactor,
  Eliminate and Store relate.
- [Build Matrix](/Doc/build-matrix) — base variants and environment variables.
- [Getting Started](/Doc/getting-started) and [Installation](/Doc/installation)
  — the default build these overlays build on.

Primary sources: `.cargo/config.toml`, `.config/land/profiles.toml`,
`.config/land/generated/profiles/*-reactor.toml`,
`.config/land/generated/aliases.toml`, `.env.Land.Reactor`,
`Element/Mountain/Cargo.toml`, `Element/Rest/Cargo.toml`,
`Element/Maintain/Configuration/Source/Icon/Variant.rs`,
`Element/Maintain/Configuration/Source/Template/Profiles/Project.rs`,
`Element/Maintain/Configuration/Source/Build/Driver/CLI/Resolve/Build.rs`,
and `Documentation/Manual/Reactor.md`, `Documentation/Manual/Flavors/Reactor.md`.
The wave-10 cache and test results are from the project's research log dated
2026-12-26/27.

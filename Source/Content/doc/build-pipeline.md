---
title: "Build Pipeline"
section: "Reference"
order: 10
description: "The complete build pipeline for the Land code editor, from environment variable resolution through binary artifact production - the Maintain Build stages across Rust, TypeScript, and static asset compilation."
---

One artefact, end to end: the stage that compiles it, the environment variable
or build profile that redirects it, and the layout it lands in on disk.

---

## Pipeline Overview  📋

The **Land** build has six stages, all driven by `Maintain Build`, and
coordinates `Rust`, `TypeScript`, and static assets across **17 Elements**
(13 Rust Element crates plus Cocoon, Sky, Wind and Worker in TypeScript) and the
separate shared `Substrate/*` layer. `Output` is no longer an Element: `Rest`
owns the compiled VS Code tree.

1. **VS Code platform compile** - `Rest Server` compiles the vendored
   `TypeScript` from `Dependency/Microsoft/Dependency/Editor/src` with `OXC`.
2. **TypeScript build** - `Wind` (`Rest Compile` + `tsc`), `Cocoon`
   (`Rest Compile` + `Rest Bundle`), `Worker` (`Rest Compile`) and `Sky`
   (`Maintain Pages`, which runs `Astro` + `Vite`).
3. **Extension manifest** - derived by `Rest Server` from the extensions it
   placed in the tree. `Extension::Manifest` runs inside the same `Rest Server`
   verb as the compile.
4. **Rust build** - `cargo build -p Mountain`, invoked through the Tauri build.
5. **Tauri bundle** - `pnpm tauri build` (or the profile's configured build
   command).
6. **Distribution** - `Maintain Script Sign`, `Maintain Script Notarize` and
   `Maintain Script Updater` run on the host that owns the signing material.
   `Maintain Build` does not call them automatically.

### Stage 1: VS Code Platform Compilation

The VS Code source is vendored as a `Git` submodule at
`Dependency/Microsoft/Dependency/Editor`. Stage 1 produces the compiled
JavaScript platform code that `Cocoon` and `Sky` consume:

> [!IMPORTANT]
>
> This layer is a **mandatory prerequisite** for every Land build. The vendored
> editor is read as **source**. `Rest` compiles
> `Dependency/Microsoft/Dependency/Editor/src` with `OXC` in one process, so
> there is no `npm install`, no `npm run compile`, and no dependency on a
> pre-compiled `out/`. Node 24 is needed only by the TypeScript Elements in
> stage 2, not by the platform compile.

```sh
# The submodule must be present and pinned; it is not built here.
cd Dependency/Microsoft/Dependency/Editor
git fetch --all
git reset --hard Parent/main
git clean -dfx
cd ../../..
```

`Rest Server` walks that `src` tree, compiles the TypeScript, carries the
non-TypeScript half from the same `src`, and places the result at
`Element/Rest/Target/Microsoft/VSCode`. `Cocoon` and `Sky` consume that tree.
`Rest Server` runs the extension phases as part of the same verb:
`Extension::Packages` places the runtime packages the extensions import,
`Extension::Manifest` derives `extensions.manifest.json` from the extensions now
in the tree, and `Extension::Compile` compiles each extension's `src` from the
placed tree. There is no separate `compile-extensions-build` step.

### Stages 2-6: Land Application Assembly

Stage 2 compiles the native `Rust` backend and bundles the `TypeScript` frontend
into a runnable `Tauri` application:

```sh
cd Land
Maintain Build --Profile debug-electron-bundled
```

The build driver invokes, in sequence:

1. **TypeScript build** (`pnpm prepublishOnly` / Rest Compile tasks) - `Wind`,
   `Cocoon`, `Worker`, `Sky`
    - `Wind`'s `Element/Wind/Source/prepublishOnly.sh` runs `Rest Compile` for
      the configuration and source trees, then `tsc -p tsconfig.json`
    - `Cocoon`'s `Element/Cocoon/Source/prepublishOnly.sh` runs `Rest Compile`
      and `Rest Bundle` for the extension host
    - `Worker`'s `Element/Worker/Source/prepublishOnly.sh` runs `Rest Compile`
      for the service worker
    - `Sky`'s `Element/Sky/Source/prepublishOnly.sh` runs
      `Maintain Pages --Variant <name>`, which builds the `Astro` pages
2. **Rust workspace compilation** via `cargo build -p Mountain`
3. **Sky pages and embedded frontend** - `Maintain Build` runs the Sky
   `prepublishOnly` task and materializes
   `Element/Mountain/Target/frontend` from `Element/Sky/Target` and the Rest
   tree before Tauri validates `frontendDist`
4. **Tauri bundling** for the final `.app` / `.msi` / `.deb` bundle
5. **Distribution** (separate `Maintain Script` operations):
    - `Maintain Script Sign` - strips macOS quarantine bits with `xattr -cr`,
      re-signs with `codesign --force --deep --sign -`, and applies
      `Entitlements.plist`; on Windows signs with `signtool`, on Linux
      detach-signs with `gpg`. It reads `BundleLevel`, `CopyToDesktop` and
      `MountainDir`.
    - `Maintain Script Notarize` - runs `xcrun notarytool submit --wait` and
      `xcrun stapler staple` on macOS using `binary.notarize.macos`.
    - `Maintain Script Updater` - signs artefacts with `pnpm tauri signer sign`
      and writes `bundle/updater/latest.json` using `binary.updater`.
    - `LAND_UPDATER_BASE_URL` supplies the manifest links and
      `LAND_UPDATER_PUBLISH_DIR` stages a publish directory; remote upload is
      the release pipeline's step.

After stage 5 the pipeline has written the Mountain binary and bundles under
`Element/Mountain/Target/<level>/` and the compiled VS Code tree under
`Element/Rest/Target/Microsoft/VSCode/`; the full tree is enumerated under
Artifact Layout below.

---

## Environment Variable System ⚙️

**Land** uses a multi-file `.env` system. A working tree carries **32
`.env.Land*` files**: 18 tracked files (14 `.Sample` defaults plus four flavor
overlays `.env.Land.RustOnly`, `.env.Land.NodeFirst`, `.env.Land.Full`,
`.env.Land.Reactor`) and 14 gitignored local overrides. The domains are Core,
Node, Extensions, Telemetry, Diagnostics, Bundled and Shim.

### File Discovery

The resolver
(`Substrate/Compositional/Source/Environment/Resolve/Resolve_Files.rs`) merges
files in this order; later files win:

| Priority | Path                                                         | Role                                                                    |
| :------- | :----------------------------------------------------------- | :---------------------------------------------------------------------- |
| 1        | `.env.Land` (fallback `.env.Land.Sample`)                    | Core dev defaults                                                       |
| 2        | `.env.Land.Production`                                       | Core production overlay, only on a production build                     |
| 3-4      | `.env.Land.Node` / `.env.Land.Production.Node`               | Node domain dev (sample fallback) then production sibling               |
| 5-6      | `.env.Land.Extensions` / `.env.Land.Production.Extensions`   | Extensions domain                                                       |
| 7-8      | `.env.Land.Telemetry` / `.env.Land.Production.Telemetry`     | Telemetry domain                                                        |
| 9-10     | `.env.Land.Diagnostics` / `.env.Land.Production.Diagnostics` | Diagnostics domain                                                      |
| 11-12    | `.env.Land.Bundled` / `.env.Land.Production.Bundled`         | Bundled domain                                                          |
| 13-14    | `.env.Land.Shim` / `.env.Land.Production.Shim`               | Shim domain                                                             |
| 15       | Caller variables                                             | `Tier*`, `Product*`, `Network*` and `Common::Environment::Keys::Caller` |

A production build is one where `NODE_ENV=production` or `Profile` contains
`release` (or `Release`). Development files fall back to their `.Sample`
counterpart when absent; production files have no `.Sample` fallback — copy the
matching `.env.Land.Production*.Sample` to activate the overlay. The parser is
strict: a malformed line or a `$`/backtick outside single quotes is refused with
`file:line`. Files are not shell-sourced, so there is no expansion.

### File Hierarchy by Domain

| Domain      | Suffix         | Dev File                                                                           | Sample File                    | Production File                    |
| ----------- | -------------- | ---------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------- |
| Core        | (none)         | `.env.Land`                                                                        | `.env.Land.Sample`             | `.env.Land.Production`             |
| Node        | `.Node`        | `.env.Land.Node`                                                                   | `.env.Land.Node.Sample`        | `.env.Land.Production.Node`        |
| Extensions  | `.Extensions`  | `.env.Land.Extensions`                                                             | `.env.Land.Extensions.Sample`  | `.env.Land.Production.Extensions`  |
| Telemetry   | `.Telemetry`   | `.env.Land.Telemetry`                                                              | `.env.Land.Telemetry.Sample`   | `.env.Land.Production.Telemetry`   |
| Diagnostics | `.Diagnostics` | `.env.Land.Diagnostics`                                                            | `.env.Land.Diagnostics.Sample` | `.env.Land.Production.Diagnostics` |
| Bundled     | `.Bundled`     | `.env.Land.Bundled`                                                                | `.env.Land.Bundled.Sample`     | `.env.Land.Production.Bundled`     |
| Shim        | `.Shim`        | `.env.Land.Shim`                                                                   | `.env.Land.Shim.Sample`        | `.env.Land.Production.Shim`        |
| Flavors     | flavor name    | `.env.Land.RustOnly`, `.env.Land.NodeFirst`, `.env.Land.Full`, `.env.Land.Reactor` | —                              | —                                  |

### Profile-to-File Mapping

Every build loads the Core file and all six domain overlays. A production or
release profile additionally loads the production root and each domain's
production sibling. Flavor overlays are selected by `--Variant` / `--Flavor`:

| Selection                                                                 | Files loaded                                                                                                                                                                                                  |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Any profile                                                               | `.env.Land` (or `.Sample`), `.env.Land.Node`, `.env.Land.Extensions`, `.env.Land.Telemetry`, `.env.Land.Diagnostics`, `.env.Land.Bundled`, `.env.Land.Shim` (each or its `.Sample`)                           |
| Production / release profile or `NODE_ENV=production`                     | Adds `.env.Land.Production` and the `.env.Land.Production.<Domain>` siblings                                                                                                                                  |
| `--Flavor RustOnly` / `NodeFirst` / `Full`                                | Adds `.env.Land.RustOnly`, `.env.Land.NodeFirst`, or `.env.Land.Full`                                                                                                                                         |
| `--Flavor Bundled` or a `Bundled/*` shell variant                         | Adds `.env.Land.Bundled` (packaging overlay)                                                                                                                                                                  |
| `--Flavor Reactor`                                                        | Adds `.env.Land.Reactor` (`CargoFeatures=ReactorBackend`) for explicit flavor composition; it does not change tier routing or packaging                                                                       |
| Generated `-reactor` profiles / `Maintain Build --Profile <name>-reactor` | Separate variation of every base profile; `[env]` carries `CargoFeatures=ReactorBackend,...` and `IconVariant=reactor`, and aliases prepend `ReactorBackend` in `--features`. Base profiles stay non-Reactor. |
| `--Variant <shell>`                                                       | Resolves the shell's workbench entry and tier set; `RustOnly`/`NodeFirst`/`Full`/`Bundled`/`Reactor` may be passed as a flavor expression joined by `+`                                                       |

---

## Profile System 📋

### Available Build Profiles

The current catalog has **48 base route profiles** — 39 from
`Element/Mountain/Configuration/Source/Route/Table/Profiles.rs` plus nine
configured extras — mapped onto **23 route presets**. Every base route pairing
expands into two generated builds: the base profile and a separate `-reactor`
variation, giving **96 generated builds** (48 base + 48 `-reactor`). The catalog
also has **10 shell variants**, **6 flavor entries** (Default plus `RustOnly`,
`NodeFirst`, `Full`, `Bundled`, `Reactor`) and **7 icon variants**.

| Preset               | Shell      | Workbench   | ExtensionHost | Transport         | Compile                      |
| -------------------- | ---------- | ----------- | ------------- | ----------------- | ---------------------------- |
| `Bundled`            | `Tauri`    | `Bundled`   | `CocoonNode`  | `TauriIPC`        | `Static,ExtensionHost`       |
| `BundledVineGRPCWeb` | `Tauri`    | `Bundled`   | `CocoonNode`  | `VineGRPCWeb`     | `Static,ExtensionHost`       |
| `Electron`           | `Electron` | `Desktop`   | `ServerNode`  | `ElectronIPC`     | `Desktop`                    |
| `Embedded`           | `Tauri`    | `Embedded`  | `CocoonNode`  | `TauriIPC`        | `Static,ExtensionHost`       |
| `Grove`              | `Tauri`    | `Static`    | `GroveWASM`   | `TauriIPC`        | `Static,ExtensionHost`       |
| `GroveWeb`           | `Browser`  | `Bundled`   | `GroveWASM`   | `WebSocketDirect` | `Static,ExtensionHost`       |
| `Headless`           | `Node`     | `None`      | `CocoonNode`  | `WebSocketDirect` | `ExtensionHost`              |
| `HeadlessWorker`     | `Node`     | `None`      | `WebWorker`   | `WebSocketDirect` | `Static,ExtensionHostWorker` |
| `IPC`                | `Tauri`    | `Bundled`   | `CocoonNode`  | `TauriChannel`    | `IPC`                        |
| `Minimal`            | `Tauri`    | `Embedded`  | `None`        | `TauriIPC`        | `Static`                     |
| `Remote`             | `Tauri`    | `RemoteWeb` | `ServerNode`  | `ServerWS`        | `Static`                     |
| `Server`             | `Tauri`    | `Server`    | `ServerNode`  | `ServerWS`        | `Server`                     |
| `ServerBrowser`      | `Browser`  | `Server`    | `ServerNode`  | `ServerWS`        | `Server`                     |
| `ServerNode`         | `Node`     | `Server`    | `ServerNode`  | `ServerWS`        | `Server`                     |
| `Sidecar`            | `Tauri`    | `Static`    | `CocoonNode`  | `TauriIPC`        | `Static,ExtensionHost`       |
| `Sky`                | `Tauri`    | `Sky`       | `CocoonNode`  | `TauriIPC`        | `Static,ExtensionHost`       |
| `SkyVineGRPCWeb`     | `Tauri`    | `Sky`       | `CocoonNode`  | `VineGRPCWeb`     | `Static,ExtensionHost`       |
| `Static`             | `Tauri`    | `Static`    | `None`        | `TauriIPC`        | `Static`                     |
| `VineGRPC`           | `Tauri`    | `Static`    | `CocoonNode`  | `VineGRPC`        | `Static,ExtensionHost`       |
| `VineGRPCWeb`        | `Tauri`    | `Static`    | `CocoonNode`  | `VineGRPCWeb`     | `Static,ExtensionHost`       |
| `Worker`             | `Tauri`    | `Static`    | `WebWorker`   | `TauriIPC`        | `Static,ExtensionHostWorker` |
| `WorkerBrowser`      | `Browser`  | `Bundled`   | `WebWorker`   | `WebSocketDirect` | `Static,ExtensionHostWorker` |
| `WorkerVineGRPCWeb`  | `Tauri`    | `Static`    | `WebWorker`   | `VineGRPCWeb`     | `Static,ExtensionHostWorker` |

The 48 base route profiles are `bundler-preparation`, `debug`,
`debug-browser-bundled`, `debug-bundled`, `debug-bundled-all`, `debug-electron`,
`debug-electron-bundled`, `debug-embedded`, `debug-grove`, `debug-grove-web`,
`debug-headless`, `debug-ipc`, `debug-minimal`, `debug-mountain`, `debug-remote`,
`debug-server`, `debug-server-node`, `debug-sessions-bundled`, `debug-sidecar`,
`debug-sky`, `debug-static`, `debug-vine-grpc`, `debug-vine-grpc-web`,
`debug-workbench-bundled`, `debug-worker`, `oxc-bundle`, `production`,
`production-bundled`, `production-embedded`, `production-grove`,
`production-grove-web`, `production-headless`, `production-ipc`,
`production-minimal`, `production-remote`, `production-server`,
`production-server-node`, `production-sidecar`, `production-sky`,
`production-worker`, `release`, `release-embedded`, `release-ipc`,
`release-minimal`, `release-server`, `release-sidecar`, `swc-bundle` and
`web-browser`. [Installation](/Doc/installation#step-2---build-land-application)
prints every base row with its preset, shell and icon; the generated
`Documentation/Manual` is the authoritative per-build reference from
`Maintain Manual`.

### Generated Cargo Config and Aliases

The authored source is `.config/land/profiles.toml` (48 route→compiler-profile
pairings; `dev` for debug/bundler-preparation routes, `release` for
production/release/web-browser/bundler routes). `Maintain Codegen Profiles`
writes the generated snapshot under `.config/land/generated/`:

- `profiles/<route>.toml` — base build for each of the 48 routes: `[build]
profile = "<dev|release>"` plus the resolved `[env]`, with no Reactor feature
  or icon override.
- `profiles/<route>-reactor.toml` — the separate Reactor variation: same route
  and compiler profile, `CargoFeatures` starting at `ReactorBackend`,
  `IconVariant = "reactor"` in `[env]`.
- `pairings.toml` — both resolved build sets (96 pairings) and feature lists.
- `aliases.toml` — `[alias]` table for both sets (192 aliases: 96 build + 96
  check), exported into the root `.cargo/config.toml` through its optional
  `include`.

The generated files are tracked so a clean checkout has the aliases. Regenerate
whenever `.env.Land*`, the route table or `.vscode/land-config.json` changes:

```sh
cargo run -p Maintain -- Codegen Profiles
cargo run -p Maintain -- Codegen Profiles --Check
```

The generated headers still say "Generated by Maintain Template"; the actual
generator verb is `Maintain Codegen Profiles` (`Maintain Template` is a
different verb that renders Element Markdown indexes). `Maintain Template
--Check` may also include the projection after its earlier checks; the
documented currency gate for the Cargo profiles is `Maintain Codegen Profiles
--Check`.

Each alias selects its generated config, so compiler profile and resolved
environment travel together:

```sh
cargo land-debug-electron
cargo land-production-server
cargo land-debug-electron-reactor
cargo land-check-debug-electron-reactor
```

The alias runs `cargo --config .config/land/generated/profiles/<route>.toml
build|check -p Mountain --features …`. Base aliases pass the route's real Cargo
features (`RouteWindow`, `RouteIPC`, `RouteCocoon`, `RouteEmbedded`,
`RouteServer` as selected by the preset, plus `DevLog` for debug profiles);
`-reactor` aliases prepend `ReactorBackend`. Aliases build/check **Mountain
only**: they never invoke `Maintain.exe`, and Wind, Rest, Cocoon, Sky, sidecar
staging and Tauri packaging remain in `Maintain Build`. Do not add `--profile`
to an alias invocation; shell variables win over generated `[env]` unless
forced. Direct unconfigured `cargo build`/`cargo check` uses the route-only
build-script fallback; Reactor needs a generated `-reactor` profile/alias or an
explicit `--features ReactorBackend`.

### Program Launch Options

`Maintain Build` accepts these flags (PascalCase canonical; most long flags also
have lowercase aliases):

| Flag                          | Effect                                                                                                                                       |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `--Profile <name>` / `-p`     | Select a build profile: 48 base route profiles plus 48 `-reactor` variations, mapped onto 23 route presets                                   |
| `--Variant <name>`            | Build one shell variant by name (10 shells), or a flavor expression (`RustOnly`, `NodeFirst`, `Full`, `Bundled`, `Reactor`, joined by `+`)   |
| `--Flavor <name>`             | Select flavor overlays (`RustOnly`, `NodeFirst`, `Full`, `Bundled`, `Reactor`), joined by `+`; mutually exclusive tier overlays are rejected |
| `--Workbench <name>` / `-w`   | Override the workbench type                                                                                                                  |
| `--NodeVersion <ver>` / `-n`  | Override the Node.js version (`NODE_VERSION`)                                                                                                |
| `--Environment <name>` / `-e` | Override the Node.js environment                                                                                                             |
| `--Dependency <name>` / `-d`  | Override the dependency source                                                                                                               |
| `--Env KEY=VALUE`             | Override an environment variable; repeatable                                                                                                 |
| `--Config <path>` / `-c`      | Configuration file (default `.vscode/land-config.json`)                                                                                      |
| `--DryRun`                    | Print the resolved configuration and build nothing                                                                                           |
| `--Verbose` / `-v`            | Print every resolved value                                                                                                                   |
| `--MergeEnv`                  | Merge the shell environment with the profile environment (default `true`)                                                                    |
| `--`                          | Pass remaining arguments through to the build command                                                                                        |

`Maintain Build` subcommands: `Build --Profile <name> [--DryRun]`,
`ListProfiles [--Verbose]`, `ShowProfile <profile>`, `ValidateProfile <profile>`,
and `Resolve --Profile <name> [--Format Table]`. `Maintain Build` has no run
flag. `Maintain Run --Profile <name>` starts the development server and adds
`--HotReload` (default `true`), `--Watch` (default `true`) and `--LiveReloadPort`
(default `3001`); it shares the profile flags but does **not** define `--Variant`
or `--Flavor`. `Maintain Manual [--DryRun|--Check]` regenerates the build manual
and `Maintain Icon` renders the icon set for a variant/flavor/profile.

---

## Env Propagation to Each Element 📡

Each Element reads the resolved environment through its own build-system path.
`Tier*` values are runtime environment constants: **no `Tier*` value currently
activates a Cargo feature** (`Element/Maintain/Configuration/Source/Codegen/Output/Tier/CargoFeatures.rs`
is empty). Cargo features gate routes and the opt-in Reactor slices instead.

### Rust Elements

`Substrate/Compositional/Source/Environment/Emit/Emit_Tier_Defaults.rs` bakes
the `.env.Land*` `Tier*` defaults into `cargo:rustc-env`. Mountain reads them
through the generated `Element/Mountain/Configuration/Generated/Rest/Environment.rs`
table (`ALL`, `Get`, `Resolve`, `Tiers`); `LandFixTier::Resolve` reads the
process environment first, then the generated table, and expands `${Key}` /
`$Key` references depth-guarded at 16. A shell `export TierX=Node` at launch
therefore overrides without a rebuild.

Mountain's build script (`Element/Mountain/Configuration/Build.rs`) runs the
Maintain-owned Mountain build composition and then `tauri_build::build()` unless
this is a doc build or a Tauri dev run. It compiles Mountain Configuration
`.ts`/`.cts` sources with OXC into `OUT_DIR`, emits
`cargo:rustc-env=LAND_BUILD_ROUTE=<preset>`,
`cargo:rustc-env=LAND_SERVER_ENTRY=<path>` and
`cargo:rustc-env=MOUNTAIN_TAURI_CONFIG_HASH=<hash>`, and watches the
Configuration source trees and generated Water surfaces.

### TypeScript Elements (Cocoon)

`Maintain Build` serialises `Tier*` variables into a `CocoonTierDefine` JSON blob
and supplies `__LAND_DEFINES__`. `Element/Cocoon/Source/Configuration/BundlePlan.ts`
merges those into the define file that `Rest Compile` / `Rest Bundle`
substitute into the bundle; non-baked keys fall through to `process.env` at
runtime. Cocoon consumes the build-time defines rather than emitting a separate
tier banner.

### TypeScript Elements (Sky/Wind)

`Element/Sky/astro.config.ts` uses `ResolveDefines` from
`Element/Wind/Source/Configuration/Defines.ts`; `Product*` and `Tier*` values are
mirrored to Vite `define` as `import.meta.env.*` substitutions.
`Element/Wind/Source/Utility/Tier.ts` resolves `globalThis.__LandTiers` first,
then `import.meta.env.Tier<Capability>`, then the hard-coded defaults, and logs
`console.info("[LandFix:Tier] Wind tier set resolved:", Tier)`.

### Cross-Element Agreement

| Element    | Evidence                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------ |
| `Mountain` | `LandFixTier::LogResolvedTiers()` logs one `[LandFix:Tier] <Key>=<Value>` line per generated key |
| `Wind`     | `console.info` banner from `Element/Wind/Source/Utility/Tier.ts`                                 |
| `Cocoon`   | Consumes build-time defines (`CocoonTierDefine` / `__LAND_DEFINES__`); no separate tier banner   |

A mismatch between Mountain's and Wind's values indicates one build tool read a
different environment — usually a stale generated profile or a shell variable
winning over `[env]`.

---

## Rust Build Process 🔧

### Workspace Structure

The workspace at `Land/Cargo.toml` declares **63 members**: 25 `Substrate/*`
paths and 38 `Element/*` paths (including Maintain and the Water sub-crates).
The 17 Elements are `Air`, `Cache`, `Cocoon`, `Common`, `Echo`, `Exchange`,
`Grove`, `Maintain`, `Mist`, `Mountain`, `Rest`, `SideCar`, `Sky`, `Vine`,
`Water`, `Wind` and `Worker`. The 13 Rust Element crates are `Air`, `Cache`,
`Common`, `Echo`, `Exchange`, `Grove`, `Maintain`, `Mist`, `Mountain`, `Rest`,
`SideCar`, `Vine` and `Water`; `Cocoon`, `Sky`, `Wind` and `Worker` are
TypeScript. The shared Substrate layer is separate from the Elements:

```toml
[workspace]
members = [
	"Substrate/Composite",
	"Substrate/Compositional",
	"Substrate/Connective",
	"Substrate/Console",
	"Substrate/Constructive",
	"Substrate/Eliminate",
	"Substrate/Evidential",
	"Substrate/Fact",
	"Substrate/Factory",
	"Substrate/Factory/Lexeme",
	"Substrate/Hosted",
	"Substrate/Identity",
	"Substrate/Kernel",
	"Substrate/Lexical",
	"Substrate/Operational",
	"Substrate/Projective",
	"Substrate/Pulse",
	"Substrate/Rail",
	"Substrate/Reactive",
	"Substrate/Reactor",
	"Substrate/Spatial",
	"Substrate/Store",
	"Substrate/Style",
	"Substrate/Syntactic",
	"Substrate/Tabular",
	"Element/Air",
	"Element/Cache",
	"Element/Common",
	"Element/Echo",
	"Element/Exchange",
	"Element/Grove",
	"Element/Maintain",
	"Element/Mist",
	"Element/Mountain",
	"Element/Rest",
	"Element/SideCar",
	"Element/Vine",
	"Element/Water",
	# ... Water sub-crates and other Element workspace members ...
]
```

The full member list is in `Cargo.toml`. `Substrate/Reactor` is the
domain-neutral home of the Reactor and Proactor cores; see
[Substrate](/Doc/substrate) and [Reactor and Proactor](/Doc/reactor).

### Build Script Responsibilities

- **Mountain** (`Element/Mountain/Configuration/Build.rs`) compiles Mountain
  Configuration TypeScript with OXC into `OUT_DIR`, emits `LAND_BUILD_ROUTE`,
  `LAND_SERVER_ENTRY` and `MOUNTAIN_TAURI_CONFIG_HASH`, and invokes
  `tauri_build::build()`.
- **Vine** (`Element/Vine/Configuration/Build.rs`) compiles
  `Element/Vine/Proto/Vine.proto` with `tonic_prost_build` into `OUT_DIR`; under
  `CARGO_FEATURE_WATER_GENERATED` it also compiles the generated Water proto and
  derives the `ExtHostRpc` dispatch. It does not bake port numbers into stubs.
- **Water** emits generated Water trees consumed by Mountain, Vine and Cocoon.

### Feature Gates

Non-default tier values do **not** activate Cargo features. The Cargo features
that do gate code are:

- **Route features** — `RouteWindow`, `RouteIPC`, `RouteCocoon`, `RouteEmbedded`,
  `RouteServer`, plus `DevLog` for debug profiles, selected by `Maintain Build`
  and the generated aliases from the route preset.
- **Reactor features** — `ReactorBackend` is the umbrella that enables all 43
  declared `Reactor*` leaves (42 runtime slices plus the build-script gate
  `ReactorBuild`). All Reactor gates are off by default; Mountain's default
  feature set contains no Reactor gate, none of the 48 base generated profiles
  contains `ReactorBackend`, and all 48 `-reactor` profiles do. `RestReactorBuild`
  is a separate Rest Cargo feature selecting the single-parse AST rebase path.

### Incremental Compilation and Build Caches

Current root `.cargo/config.toml` defaults:

| Setting                                 | Value                                                                                                  | Meaning                                                                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `[build] target-dir`                    | `Target`                                                                                               | one shared workspace target directory                                                                              |
| `[build] jobs`                          | `8`                                                                                                    | parallel jobs                                                                                                      |
| `[env] LAND_REACTOR_BUILD`              | `"1"`                                                                                                  | content-addressed build caches and stage timings default on                                                        |
| `CARGO_INCREMENTAL`                     | not set                                                                                                | no global override in the config file                                                                              |
| `[profile.dev] incremental`             | `true`                                                                                                 | workspace dev crates only                                                                                          |
| `[profile.dev.package."*"] incremental` | `false`                                                                                                | dev dependencies write no incremental state                                                                        |
| `[profile.release] incremental`         | `false`                                                                                                | release builds are non-incremental                                                                                 |
| `[profile.dev]`                         | `debug = 0`, `strip = "debuginfo"`, `split-debuginfo = "unpacked"`, `panic = "abort"`                  | fast dev profile                                                                                                   |
| `[profile.release]`                     | `opt-level = 3`, `codegen-units = 1`, `lto = true`, `panic = "abort"`, `strip = true`, `debug = false` | release profile                                                                                                    |
| `[profile.dev.package."*"] opt-level`   | `0`                                                                                                    | dependencies stay at the fast default; each Element's own `.cargo/config.toml` names hot crates at `opt-level = 3` |

Only the root `.cargo/config.toml` carries the shared block; Element
`.cargo/config.toml` files carry only their own hot-package tables. There is no
`rustc-wrapper` in the root config. `LAND_REACTOR_BUILD` is enabled by default
and treated as on unless set to `0`, `false`, `off`, `no` or `disabled`
(case-insensitive, trimmed); because the Cargo `[env]` entry is not forced, an
exported shell value wins. It is a build-system cache/timing switch — it enables
Rest's build cache, Maintain's frontend/bundle/registry caches and stage trace,
and Substrate/Eliminate's emit cache — and is **not** a Cargo feature, does not
compile or activate Reactor runtime code, and does not select the Reactor icon.
Reactor runtime opt-in is the `ReactorBackend` feature via a `-reactor` profile
or alias, `--Flavor Reactor`, or `--Env CargoFeatures=ReactorBackend`; see
[Reactor Build](/Doc/reactor-build). Turbo cache retention is bounded by
`turbo.json` top-level `cacheMaxAge: "7d"` and `cacheMaxSize: "4GB"`.

---

## TypeScript Build Process 📦

The root `package.json` scripts coordinate the TypeScript build:

| Script           | Command                                                                       |
| ---------------- | ----------------------------------------------------------------------------- |
| `Format`         | `cargo run -p Maintain -- Format`                                             |
| `FormatCheck`    | `prettier --check --ignore-path .prettierignore .`                            |
| `MatrixCheck`    | `node Script/CheckCoverageMatrix.mjs`                                         |
| `Run`            | `turbo run Run --framework-inference=false`                                   |
| `prepublishOnly` | `turbo run prepublishOnly --framework-inference=false`                        |
| `Test`           | `turbo run test --framework-inference=false --filter=@codeeditorland/*`       |
| `TypeCheck`      | `turbo run type-check --framework-inference=false --filter=@codeeditorland/*` |
| `Update`         | `cargo run -p Maintain -- Update`                                             |
| `Watch`          | `node Script/Watch.mjs`                                                       |

There is no `Build` npm script; builds go through `Maintain Build` or the Cargo
aliases.

### Rest Compile / Bundle (Cocoon, Wind, Worker)

`Cocoon`, `Wind` and `Worker` compile through `Rest`:

1. **Env-injected defines** via `__LAND_DEFINES__` and, for Cocoon,
   `CocoonTierDefine`.
2. **Target configuration** via `Element/Cocoon/Source/Configuration/BundlePlan.ts`
   (resolves variant, entry and output paths).
3. **Output to** `Element/<Name>/Target/`.

Cocoon's `prepublishOnly.sh` accepts `LAND_COCOON_VARIANT` (`Main` default;
`Child`, `Bridge`, `Hooks`, `All`) and `LAND_COCOON_BUILD` (`Source`, `Bundle`,
`Both`), runs `Rest Compile` for configuration/source trees, then `Rest Bundle`
for the self-contained Bootstrap entry:

- `Element/Cocoon/Target/Bootstrap/Implementation/Cocoon/Main.js` — full sidecar
  bundle
- `Element/Cocoon/Target/**` — unminified per-file dev tree
- `Element/Cocoon/Target/Bridge/MainContext.js` — generated bridge handlers
- `Element/Cocoon/Target/Hooks/Telemetry.js` — optional telemetry hooks

Wind's `prepublishOnly.sh` requires
`Element/Wind/Source/Service/Generated/IPCStat.ts` (produced by `Maintain Codegen
Contract`), runs `Rest Compile` for the Configuration and Source trees, then
`tsc -p tsconfig.json` for declarations. Worker's `prepublishOnly.sh` runs
`Rest Compile` for `Element/Worker/Source/**`.

### Astro/Vite Compilation (Sky)

`Sky` builds through `Maintain Pages --Variant <name>`:

1. **Route resolution** — `Route_Env` maps `--Variant` to `LandRoute` and the
   canonical `Variant`; unknown values are refused before build work.
2. **Rest/Tree gate** — with a Knowledge store present, `Rest/Tree` readiness is
   polled; without a store, `Element/Rest/Target/Microsoft/VSCode/out/vs` must
   exist.
3. **Astro build** — `astro build` runs into a staging directory
   `Element/Sky/Target.next.<pid>` and is swapped into `Element/Sky/Target` on
   success.
4. **Output** — `Element/Sky/Target/Static/Bundled/<Variant>/workbench-[hash].js`
   for bundled workbenches, and `Element/Sky/Target/Static/Application`
   materialized from the Rest tree at package time.

`Element/Sky/astro.config.ts` uses `ResolveDefines`; `Pack` selects bundled
workbench inputs and `LAND_REST_BUNDLE_MANIFEST` switches Sky into manifest
mode.

---

## Artifact Layout 📁

After a successful build, artifacts are placed in the shared Cargo target
directory and per-Element target directories:

| Element                  | Artifact path                                                   | Contents                                                                                                                                                     |
| ------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Mountain`               | `Element/Mountain/Target/<level>/Mountain`                      | Native binary (`.exe` on Windows)                                                                                                                            |
| `Mountain`               | `Element/Mountain/Target/<level>/bundle/macos/*.app`            | `.app` bundle                                                                                                                                                |
| `Mountain`               | `Element/Mountain/Target/<level>/extensions.manifest.json`      | Extension manifest placed from the Rest tree                                                                                                                 |
| `Mountain`               | `Element/Mountain/Target/frontend/`                             | Materialized Sky/Rest frontend for Tauri                                                                                                                     |
| `Air`                    | `Element/Air/Target/`                                           | Air build output                                                                                                                                             |
| `Cocoon`                 | `Element/Cocoon/Target/Bootstrap/Implementation/Cocoon/Main.js` | Extension host bundle                                                                                                                                        |
| `Cocoon`                 | `Element/Cocoon/Target/**`                                      | Unminified per-file dev tree                                                                                                                                 |
| `Rest`                   | `Element/Rest/Target/Microsoft/VSCode/`                         | Compiled VS Code tree (`out/vs`, `extensions/`, `extensions.manifest.json`, `product.json`, `package.json`, `node_modules`, `node_modules.asar`, `serve.js`) |
| `Sky`                    | `Element/Sky/Target/Static/Bundled/<Variant>/`                  | Bundled workbench for `Electron`, `Browser`, `Sessions`, `Workbench`                                                                                         |
| `Sky`                    | `Element/Sky/Target/Static/Application/`                        | Workbench assets                                                                                                                                             |
| `Wind`                   | `Element/Wind/Target/`                                          | Compiled Wind modules                                                                                                                                        |
| `Worker`                 | `Element/Worker/Target/`                                        | Compiled service worker                                                                                                                                      |
| Shared Cargo workspace   | `Target/debug/`, `Target/release/`                              | Cargo build outputs (including the `Maintain` binary)                                                                                                        |
| Generated Cargo profiles | `.config/land/generated/`                                       | 96 profile configs, 96 pairings, 192 aliases                                                                                                                 |

`<level>` is `debug` for dev-compiler profiles and `release` for
production/release profiles. Never edit files under any `Target/` directory or
under `.config/land/generated/`; both are build outputs.

---

## Output Transform Pipeline 🔧

`Rest` is the one compiler and output-transform engine. `Maintain Build` invokes
`Rest Server` through the Rest producer; the Element `prepublishOnly.sh` scripts
invoke `Rest Compile` and `Rest Bundle` for the smaller TypeScript Elements.
There is no separate `Output` Element and no second compiler.

### The one path (Rest/OXC)

1. **Input:** `Dependency/Microsoft/Dependency/Editor/src` — source, not a
   pre-compiled `out/`.
2. **Compile:** Rest compiles with `OXC` into the staging tree's `out/` and emits
   type declarations with `tsrs`.
3. **Dependencies:** `Server::Dependency` reads the bare packages referenced by
   the compiled tree from the Editor's `package.json` and the AST, filters by
   product sides and `Lean`, omits `vsda`, and places runtime packages into
   `node_modules`.
4. **Carry:** non-TypeScript assets are carried from `src` to `out/`.
5. **Polyfills:** shell polyfill bundles are derived from
   `Element/Rest/Configuration/Source/Rewrite/Polyfill/*.ts` and
   `Element/Wind/Target/IPC`.
6. **Transforms:** `Product` fold rules, `Substitute::Install` providers,
   `Apply::Configured`, stylesheet payloads, `Expose::Accessor`, and the
   `Rewrite::Pass::{Builtin,Search,Telemetry,ExtHostShim,Asset}` passes; source
   maps and map comments for rewritten modules are dropped.
7. **Generate and place:** `Generated`, `Artifact::Server`, `Extension::Packages`,
   `Extension::Manifest`, `Extension::Compile`.
8. **Swap:** `Staging::Swap` replaces `Element/Rest/Target/Microsoft/VSCode`
   with the staged tree.

The output at `Element/Rest/Target/Microsoft/VSCode` contains `out/`,
`extensions/`, `extensions.manifest.json`, `product.json`, `package.json`,
`resources/server`, `codicon.ttf`, `node_modules`, `node_modules.asar` and
`serve.js`. There is no `--compiler` flag. `Disable` and `DisableUIFixes` gate
the transform passes: `Disable=true` skips payloads and downstream transforms (a
vanilla tree), while `DisableUIFixes=true` skips only CSS/rendering/compositor
transforms and keeps wire payloads.

---

## Worker Build Process 🗂️

The `Worker` element compiles through `Rest Compile` with no runtime
dependencies:

1. **Input:** `Element/Worker/Source/`
2. **Rest Compile** produces:
    - Service worker script (caching strategy, offline handler)
    - CSS module interceptor (intercepts `import 'styles.css'` in JS and loads
      as `<link>`)
3. **Output:** `Element/Worker/Target/`
4. **Consumed by:** `Sky` at build time (bundled into the UI as
   `<script type="module">`)

The `Worker` has zero runtime dependencies (`"dependencies": {}` in its
`package.json`). All functionality is implemented with standard `ServiceWorker`
and `Cache` APIs.

---

## SideCar Binary Management 📦

The `SideCar` element manages vendored `Node.js` runtime binaries:

1. **Binary resolution:** `Maintain Build` reads `NODE_VERSION` (default `22`
   from the featureless defaults; `.vscode/land-config.json` profiles pin `22`);
   the platform is derived from the target triple.
2. **Download:** SideCar's `Download` tool (`SideCar Vendor`) fetches the exact
   binary from official sources.
3. **Caching:** Binaries are cached by target triple + major key in
   `Element/SideCar/Cache.json`, which records the resolved patch version.
4. **Vendoring:** Distributions are stored under
   `Element/SideCar/<target-triple>/NODE/<major>/`.
5. **Staging:** `Maintain Build`'s `Stage_Sidecar` copies the selected binary to
   `Element/Mountain/Binary/node-<target-triple>` for Tauri's
   `bundle.externalBin`.

Target triples supported:

| Target Triple               | Platform            |
| :-------------------------- | :------------------ |
| `aarch64-apple-darwin`      | Apple Silicon macOS |
| `x86_64-apple-darwin`       | Intel macOS         |
| `aarch64-unknown-linux-gnu` | ARM64 Linux         |
| `x86_64-unknown-linux-gnu`  | x86_64 Linux        |
| `x86_64-pc-windows-msvc`    | x86_64 Windows      |

---

## Related Documentation 📋

- [Architecture](/Doc/architecture) - System architecture overview
- [Installation](/Doc/installation) - prerequisites, route table, artifacts and signing
- [Configuration](/Doc/configuration) - full environment variable reference and build cache defaults
- [Build Matrix](/Doc/build-matrix) - environment-file cascade and per-Element reference
- [Reactor and Proactor](/Doc/reactor) - opt-in Rust execution cores and the `Reactor` flavor
- [Substrate](/Doc/substrate) - shared domain-neutral Rust layer
- [Reactor Build](/Doc/reactor-build) - build-script gate, caches and timings
- [EditorCore](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/EditorCore.md) - Editor workbench adaptation
- [Polyfills](/Doc/polyfills) - Compatibility shims
- [RustInfrastructure](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/RustInfrastructure.md) - `Rust` backend components
- [InterComponentProtocol](/Doc/api-reference) - `gRPC` protocol specification
- [Building](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/Building.md) - Build instructions and prerequisites
- [Workflow/TierGatedImplementationSelection](/Doc/workflow-tier-gated-implementation-selection)

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - Engine-level prototype hooks
- [🔵 Coverage / Telemetry](/Doc/coverage) - Application-level service routing

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

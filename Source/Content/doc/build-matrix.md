---
title: "Build Matrix"
section: "Reference"
order: 11
description: "Every build configuration variant, environment variable, and how they propagate across all Elements in the Land monorepo."
---

Seven environment-file domains (32 `.env.Land*` files in a working tree), **17
Elements** (13 Rust Element crates plus Cocoon, Sky, Wind and Worker in
TypeScript), the separate shared `Substrate/*` layer, and one shared resolver
cascade - this page is the lookup table for which file sets a value and which
Element reads it.

Two different things are called a profile in this repository. The cascade below
is the **env-file selection**: which `.env.Land*` files are merged for a build.
The **`--Profile` name** a build accepts (`debug-electron-bundled`,
`debug-mountain-reactor`, `production`, ...) is Maintain's route interface: 48
base route profiles mapped onto 23 presets, plus a generated `-reactor`
variation of each, for **96 generated builds** (48 base + 48 `-reactor`). The
catalog also has **10 shell variants**, **6 flavor entries** (Default plus
`RustOnly`, `NodeFirst`, `Full`, `Bundled`, `Reactor`) and **7 icon variants**.
[Build Pipeline](/Doc/build-pipeline) and [Installation](/Doc/installation) carry
the full route tables; [Configuration](/Doc/configuration) owns the variable
reference and build cache defaults.

---

## Build Variant Profiles

Land controls tiers, product identity, telemetry, diagnostics and packaging
through `.env.Land*` files. The resolver
(`Substrate/Compositional/Source/Environment/Resolve/Resolve_Files.rs`) merges
the selected files in order; later files win. The **17 tracked files** are 14
`.Sample` defaults plus the four flavor overlays `.env.Land.RustOnly`,
`.env.Land.NodeFirst`, `.env.Land.Full` and `.env.Land.Reactor`; the other 14
files in a working tree are gitignored local overrides.

| Selection                                                                | Files merged                                                                                                                                                                   |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Any profile                                                              | `.env.Land` (or `.env.Land.Sample`), then the six domains in order: `.Node`, `.Extensions`, `.Telemetry`, `.Diagnostics`, `.Bundled`, `.Shim` (each dev file or its `.Sample`) |
| Production / release profile or `NODE_ENV=production`                    | Adds `.env.Land.Production` and each domain's `.env.Land.Production.<Domain>` sibling (production files have no `.Sample` fallback)                                            |
| `--Flavor RustOnly` / `NodeFirst` / `Full`                               | Adds `.env.Land.RustOnly`, `.env.Land.NodeFirst`, or `.env.Land.Full`; tier-routing flavors are mutually exclusive                                                             |
| `--Flavor Bundled` or a `Bundled/*` shell variant                        | Adds `.env.Land.Bundled` (packaging overlay)                                                                                                                                   |
| `--Flavor Reactor`                                                       | Adds `.env.Land.Reactor` (`CargoFeatures=ReactorBackend`), an orthogonal feature overlay; it changes no tier routing or packaging                                              |
| Generated `-reactor` profile / `Maintain Build --Profile <name>-reactor` | Separate variation of every base profile: `CargoFeatures=ReactorBackend,...` and `IconVariant=reactor` in `[env]`; base profiles stay non-Reactor with their original icons    |
| `--Variant <shell>`                                                      | Resolves the shell's workbench entry and tier set; flavor overlays may be passed as a `+` expression                                                                           |
| Caller variables / `--Env KEY=VALUE`                                     | Accepted `Tier*`, `Product*`, `Network*` and `Common::Environment::Keys::Caller` variables win over the files; `--Env` overrides are repeatable                                |

A production build is one where `NODE_ENV=production` or `Profile` contains
`release` (or `Release`). The parser is strict: a malformed line or a
`$`/backtick outside single quotes is refused with `file:line`; files are not
shell-sourced. The generated Cargo profiles under `.config/land/generated/`
snapshot the resolved environment per route, and the generated aliases
`cargo land-<route>` / `cargo land-check-<route>` (plus `-reactor` forms) select
that config for Mountain-only builds/checks.

### Per-Element Build Systems

Each Element consumes the resolved environment through its own build system.
`Tier*` values are runtime environment constants with compile-time defaults
baked by Substrate/Compositional; no `Tier*` value currently activates a Cargo
feature.

| Element      | Language   | Build System                         | How It Reads Env Vars                                                                                                                     |
| :----------- | :--------- | :----------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| **Air**      | Rust       | `Cargo`                              | `std::env::var` (`ProductVersion`, `LAND_UPDATE_PUBLIC_KEY`)                                                                              |
| **Cache**    | Rust       | `Cargo`                              | Workspace library crate consumed by other Elements                                                                                        |
| **Common**   | Rust       | `Cargo` + shared build helpers       | Shared environment/build define helpers; tier defaults baked via Substrate/Compositional                                                  |
| **Echo**     | Rust       | `Cargo`                              | Workspace crate; scheduler implementation                                                                                                 |
| **Exchange** | Rust       | `Cargo`                              | Workspace crate                                                                                                                           |
| **Grove**    | Rust       | `Cargo`                              | Rust/WASM extension host; selected by `Grove`/`GroveWeb` route presets                                                                    |
| **Maintain** | Rust       | `Cargo`                              | Maintain CLI: resolves the environment and runs Build/Run/Script/Codegen; reads build-cache and signing env                               |
| **Mist**     | Rust       | `Cargo`                              | Runtime env for `MistDNS` and `TierWebSocket` transport switches                                                                          |
| **Mountain** | Rust       | `Cargo` + Maintain build composition | `LandFixTier::Resolve` over the generated `Environment.rs` table; runtime env wins; route/Reactor Cargo features                          |
| **Rest**     | Rust       | `Cargo`                              | Rest Server/Compile/Bundle; reads `Tier*`, `Product*`, telemetry, `Disable`/`DisableUIFixes`, build-cache env; `RestReactorBuild` feature |
| **SideCar**  | Rust       | `Cargo`                              | Node runtime vendoring/staging; `NODE_VERSION` and target triple                                                                          |
| **Vine**     | Rust       | `prost-build` + `Cargo`              | `Configuration/Build.rs` compiles `Vine.proto` with `tonic_prost_build`; no port numbers baked into stubs                                 |
| **Water**    | Rust       | `Cargo`                              | Emits generated Water trees for Mountain, Vine and Cocoon                                                                                 |
| **Cocoon**   | TypeScript | `Rest Compile` / `Rest Bundle`       | `BundlePlan.ts` merges `__LAND_DEFINES__` and `CocoonTierDefine` into the define file; runtime `process.env` fallback                     |
| **Wind**     | TypeScript | `Rest Compile` + `tsc` / Vite        | `Utility/Tier.ts`: `globalThis.__LandTiers`, then `import.meta.env.Tier*`, then defaults                                                  |
| **Sky**      | TypeScript | `Astro` + `Vite` (`Maintain Pages`)  | `astro.config.ts` uses `ResolveDefines`; product identity comes from generated `ProductIdentity.ts`                                       |
| **Worker**   | TypeScript | `Rest Compile`                       | `Rest Compile` defines; zero runtime dependencies                                                                                         |

---

## Environment Variables Reference

### Product Identity

Variables that define the application's name, version, and identity. Defaults
are from `.env.Land.Sample`; `.env.Land.Production` and the per-flavor overlays
can override them.

| Variable                       | Default          | Description                                                                                                                                                                                                                                                                                                       |
| :----------------------------- | :--------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ProductApplicationName`       | `fiddee`         | Application executable name                                                                                                                                                                                                                                                                                       |
| `ProductCommit`                | `dev`            | Commit identifier; the production sample sets `release`, and a release pipeline may set the git SHA                                                                                                                                                                                                               |
| `ProductDataFolderName`        | `.fiddee`        | User data folder name (for example `~/.fiddee`)                                                                                                                                                                                                                                                                   |
| `ProductEmbedderIdentifier`    | `fiddee-desktop` | Embedder identifier for Tauri                                                                                                                                                                                                                                                                                     |
| `ProductFlavor`                | `IWTNMMMMMM`     | 10-character build flavor code appended to identifiers; each flavor gets isolated data/config. `ProductFlavorLong=true` opts into short human-readable flavor names (`F8`, `FR`, `FN`, `FC`).                                                                                                                     |
| `ProductNameLong`              | `FIDDEE`         | Long/full product name                                                                                                                                                                                                                                                                                            |
| `ProductNameShort`             | `FIDDEE`         | Short product name                                                                                                                                                                                                                                                                                                |
| `ProductQuality`               | `development`    | `development` in dev; `stable` in the production overlay                                                                                                                                                                                                                                                          |
| `ProductServerApplicationName` | `fiddee-server`  | Server application name                                                                                                                                                                                                                                                                                           |
| `ProductUrlProtocol`           | `fiddee`         | Custom URL protocol scheme (`fiddee://...`)                                                                                                                                                                                                                                                                       |
| `ProductVersion`               | `1.118.0`        | Land version and tier-gating flags. Single source of truth consumed by Mountain's generated environment, Cocoon's defines, Wind's `product.json` and Sky's generated product identity. See [Tier-Gated Implementation Selection](/Doc/workflow-tier-gated-implementation-selection) for the propagation workflow. |

### Network

Port bindings for Mountain and Cocoon gRPC servers. Override to run multiple
concurrent sessions. `Cocoon` reads `MOUNTAIN_GRPC_PORT` and `COCOON_GRPC_PORT`
at runtime with the same defaults.

| Variable              | Default | Description                            |
| :-------------------- | :------ | :------------------------------------- |
| `NetworkCocoonPort`   | `50052` | gRPC port for the Cocoon RPC service   |
| `NetworkMountainPort` | `50051` | gRPC port for the Mountain RPC service |

### Transport

Tier flags that gate how Elements communicate. All are runtime `Tier*`
environment constants; the compile-time defaults are baked by
`Substrate/Compositional/Source/Environment/Emit/Emit_Tier_Defaults.rs`.

| Variable                  | Default      | Description                                                                                                                                                                                                                      |
| :------------------------ | :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TierHTTPProxy`           | `HandRolled` | HTTP proxy tier: `HandRolled` or `Hyper`                                                                                                                                                                                         |
| `TierIPC`                 | `Mountain`   | IPC routing tier for Wind and Mountain dispatch: `Mountain` = all calls to native backend; `NodeDeferred` = Mountain first, Cocoon fallback on miss; `Node` = all calls to Cocoon Node.js. Runtime switch - no rebuild required. |
| `TierLogger`              | `Standard`   | Logger backend: `Standard` or `Ring`                                                                                                                                                                                             |
| `TierRemoteProcedureCall` | `gRPC`       | RPC transport: `gRPC` or `SharedMemory`                                                                                                                                                                                          |
| `TierSchemeAssets`        | `FileSystem` | Asset scheme handler: `FileSystem` in the dev sample, `Embedded` in the production overlay; capability-table fallback is `Embedded`; `Hybrid` is also valid                                                                      |
| `TierExtensionHost`       | `Process`    | Extension-host hosting tier: `Process` or `Disabled` (route presets select in-process, child, worker or server hosting)                                                                                                          |
| `TierWebSocket`           | `Disabled`   | WebSocket transport: `Disabled`, `Mountain` or `Mist`                                                                                                                                                                            |

### File System & Search

Tier flags controlling native file operations, search, and watchers.

| Variable          | Default      | Description                                                                                                                                                                                                                                                                                                                                                                                     |
| :---------------- | :----------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TierFileSystem`  | `Layer2`     | File system implementation: `Layer2`, `Layer3` or `Layer4`                                                                                                                                                                                                                                                                                                                                      |
| `TierFileWatcher` | `Layer4`     | Layer4 forwards `createFileSystemWatcher` to Mountain's native `notify`-crate backend (FSEvents / inotify / ReadDirectoryChangesW, per-handle debounce, glob-to-regex filter). `Stub` drops every watch registration and blinds TypeScript / ESLint / Tailwind (and every other LSP-driven) extension to disk mutations. Keep Layer4 as the default; flip to Stub only for isolation debugging. |
| `TierFindFiles`   | `Layer3`     | File search: `Layer3` or `Layer4`                                                                                                                                                                                                                                                                                                                                                               |
| `TierGlob`        | `JavaScript` | Glob matching: `JavaScript` or `Native`                                                                                                                                                                                                                                                                                                                                                         |

### VS Code API Surface

Tier flags gating VS Code API compatibility layers.

| Variable             | Default  | Description                                |
| :------------------- | :------- | :----------------------------------------- |
| `TierClipboard`      | `Layer3` | Clipboard: `Layer3`, `Layer4` or `Layer5`  |
| `TierConfiguration`  | `Cache`  | Configuration service: `Cache` or `Eager`  |
| `TierDiagnostics`    | `Full`   | Diagnostics propagation: `Full` or `Delta` |
| `TierDocumentMirror` | `Full`   | Document mirror: `Full` or `Lazy`          |
| `TierOpenExternal`   | `Layer3` | Open external links: `Layer3` or `Layer4`  |

### Lifecycle & Concurrency

Tier flags controlling extension activation strategy and module caching.

| Variable                  | Default      | Description                                                                |
| :------------------------ | :----------- | :------------------------------------------------------------------------- |
| `TierExtensionActivation` | `Parallel8`  | Extension activation: `Sequential`, `Parallel4`, `Parallel8`, `Parallel16` |
| `TierExtensionScan`       | `Sequential` | Extension scan: `Sequential` or `Parallel`                                 |
| `TierModuleCache`         | `Simple`     | Module caching: `Simple`, `Off` or `Shared`                                |

### Subsystem Routing

Per-subsystem routing tiers. They are runtime-readable and baked as compile-time
defaults; a shell export overrides without a rebuild. They do not map to Cargo
features.

| Variable                    | Default    | Values                                                                 |
| :-------------------------- | :--------- | :--------------------------------------------------------------------- |
| `TierTerminal`              | `Mountain` | `Mountain`, `Node`                                                     |
| `TierSCM`                   | `Mountain` | `Mountain`, `Node`                                                     |
| `TierDebug`                 | `Mountain` | `Mountain`, `Node`                                                     |
| `TierLanguageFeatures`      | `Mountain` | `Mountain`, `Node`                                                     |
| `TierSearch`                | `Mountain` | `Mountain`, `Node`                                                     |
| `TierOutputChannel`         | `Mountain` | `Mountain`, `Node`                                                     |
| `TierNativeHost`            | `Mountain` | `Mountain`, `Node`                                                     |
| `TierTreeView`              | `Mountain` | `Mountain`, `Node`                                                     |
| `TierStorage`               | `Mountain` | `Mountain`, `Node`                                                     |
| `TierModel`                 | `Mountain` | `Mountain`, `Node`                                                     |
| `TierTasks`                 | `Node`     | `Mountain`, `Node`, `WebSocket`                                        |
| `TierAuth`                  | `Node`     | `Mountain`, `Node`, `WebSocket`                                        |
| `TierEncryption`            | `Mountain` | `Mountain`, `Node`                                                     |
| `TierCommandEventBroadcast` | `Off`      | Command event broadcast tier                                           |
| `MistDNS`                   | `Disabled` | Plain switch: `Disabled` or `Enabled` (local `editor.land` DNS server) |

### Telemetry

Telemetry is **OTLP-only and development opt-in**. Keys live in
`.env.Land.Telemetry`; the shipped sample sets `Emit=false` and `Capture=false`.
Release builds compile telemetry out (Rust paths gated on `debug_assertions`,
TypeScript paths on dev mode).

| Variable        | Default                 | Description                                                                                |
| :-------------- | :---------------------- | :----------------------------------------------------------------------------------------- |
| `TierTelemetry` | `Synchronous`           | Telemetry transport: `Synchronous`, `Batched` or `Off`                                     |
| `Pipe`          | `http://127.0.0.1:4318` | OTLP HTTP collector endpoint                                                               |
| `Emit`          | `false`                 | OTLP exporter toggle; `false`/`0`/`off` drops spans                                        |
| `Capture`       | `false`                 | Master telemetry kill switch; `false`/`0`/`off` stops OTLP everywhere regardless of `Emit` |
| `Trace`         | _(empty)_               | Span/element filter (comma-separated tags or `all`); empty lets Diagnostics pick           |
| `Record`        | `0`                     | Persist Mountain's dev log to `<app-data>/logs/<timestamp>/Mountain.dev.log`; `1` enables  |

### Diagnostics, Bundled, Shim and Build Driver

Diagnostics keys default from `.env.Land.Diagnostics.Sample` (production
overrides in parentheses): `Inspect` unset (empty), `Smoke` unset (empty),
`Trace` unset (empty), `Record` `0`, `Disable` `false`, `DisableUIFixes`
`false`, `DebugServer` unset (`none`), `DebugServerPort` `9933`, `HotReload`
`true` (`false`), `Watch` `true` (`false`), `LiveReloadPort` `8129`, `LandDevURL`
unset. `Maintain Run --LiveReloadPort` has its own CLI default of `3001`.

Bundled keys: `Pack` empty in dev (`electron browser sessions workbench` in
production) and `Boot` `false` (`true` in production). Shim keys: `TierShim`
`None` (`Proxy`, `Replace`, `Own`, `Preempt` are the activation levels),
`ProductFlavor`, and a repeat of the per-subsystem routing rows.

### Build-Shim

Variables exported by `Maintain Build` or read from `.vscode/land-config.json`
profiles; they are not stored in `.env` files.

| Variable                                 | Default                                                                            | Description                                                                                                                                                                     |
| :--------------------------------------- | :--------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `BundleLevel`                            | `debug`                                                                            | Passed to `Maintain Script Sign` to select the Tauri output directory (`Target/debug/` or `Target/release/`). Set to `debug` for debug builds, `release` for production builds. |
| `CopyToDesktop`                          | _(unset)_                                                                          | When set to any non-empty value, copies the signed `.app` to `~/Desktop` after signing. Convenience shortcut for quick Finder launch.                                           |
| `MountainDir`                            | `Element/Mountain`                                                                 | Override the Mountain element root. Used by `Maintain Script Sign` to locate `Entitlements.plist` and the Tauri bundle output directory.                                        |
| `Compiler`                               | `Rest`                                                                             | Compiler label for the current build pipeline.                                                                                                                                  |
| `Bundle` / `Clean` / `Compile` / `Debug` | `true` / `true` / production `true`, debug `false` / debug `true`, release `false` | Build-driver flags; `Clean=true` makes the tree a function of the current build.                                                                                                |
| `NODE_ENV`                               | `development` (debug) / `production` (production)                                  | Selects development or production overlays and defines.                                                                                                                         |
| `NODE_VERSION`                           | `22`                                                                               | Node.js major staged from `Element/SideCar/<target-triple>/NODE/<version>/` into `Element/Mountain/Binary/node-<target-triple>`.                                                |
| `RUST_LOG`                               | `debug` (debug) / `info` (production) / `warn` (release, web-browser)              | Rust log level.                                                                                                                                                                 |
| `LAND_REACTOR_BUILD`                     | `"1"`                                                                              | Build-system caches and stage timings default on; opt out with `0`/`false`/`off`/`no`/`disabled`. Not a Cargo feature and not the Reactor runtime opt-in.                       |

> `Maintain Build` does **not** call signing automatically. `Maintain Script
Sign` is a separate verb that re-signs the bundle with `xattr -cr` +
> `codesign` (or `signtool` / `gpg` on other hosts); `Maintain Script Notarize`
> and `Maintain Script Updater` are separate too. `LAND_REACTOR_BUILD` only
> controls caches/timings; Reactor runtime is selected by `ReactorBackend` /
> `Reactor*` features, a `-reactor` profile/alias, or `--Flavor Reactor`.

---

## File Mapping

Which `.env.Land*` file each variable group comes from. The full per-domain file
list is in [Build Pipeline](/Doc/build-pipeline) and
[Configuration](/Doc/configuration).

| Variable group                                                                                                                                                 | Files                                                                                                            |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| `Product*`, `Network*`, infrastructure `Tier*`, per-subsystem routing tiers, `TierCommandEventBroadcast`, `MistDNS`, `Disable`                                 | Core: `.env.Land` / `.Sample`; overridden by `.env.Land.Production` / `.Sample` when production                  |
| `Pick`, `Require`                                                                                                                                              | Node: `.env.Land.Node` / `.Sample`; production `.env.Land.Production.Node`                                       |
| `Ship`, `Lodge`, `Extend`, `Probe`, `Skip`, `Mute`, `Wire`, `Install`                                                                                          | Extensions: `.env.Land.Extensions` / `.Sample`; production `.env.Land.Production.Extensions`                     |
| `Pipe`, `Emit`, `Capture`, `Trace`, `Record`                                                                                                                   | Telemetry: `.env.Land.Telemetry` / `.Sample`; production `.env.Land.Production.Telemetry`                        |
| `Inspect`, `Smoke`, `Trace`, `Record`, `Disable`, `DisableUIFixes`, `DebugServer`, `DebugServerPort`, `HotReload`, `Watch`, `LiveReloadPort`, `LandDevURL`     | Diagnostics: `.env.Land.Diagnostics` / `.Sample`; production `.env.Land.Production.Diagnostics`                  |
| `Pack`, `Boot`                                                                                                                                                 | Bundled: `.env.Land.Bundled` / `.Sample`; production `.env.Land.Production.Bundled`                              |
| `TierShim`, `ProductFlavor`, repeated routing tiers                                                                                                            | Shim: `.env.Land.Shim` / `.Sample`; production `.env.Land.Production.Shim`                                       |
| `ProductFlavor`, routing tiers                                                                                                                                 | Flavor overlays: `.env.Land.RustOnly`, `.env.Land.NodeFirst`, `.env.Land.Full`                                   |
| `CargoFeatures` (`ReactorBackend`)                                                                                                                             | Reactor overlay: `.env.Land.Reactor`                                                                             |
| `BundleLevel`, `CopyToDesktop`, `MountainDir`, `Compiler`, `Bundle`, `Clean`, `Compile`, `Debug`, `NODE_ENV`, `NODE_VERSION`, `RUST_LOG`, `LAND_REACTOR_BUILD` | Build-Shim: not in `.env` files; exported by `Maintain Build`/`.vscode/land-config.json` or `.cargo/config.toml` |

---

## How Build Variants Affect Each Element

Not every Element needs to understand the full build matrix. Each Element only
needs to know where it fits:

| Element      | Relevant Tier / Feature Flags                                                                    | Build Impact                                                                                      |
| :----------- | :----------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **Air**      | None directly                                                                                    | Reads `ProductVersion` for update checks; verifies updates with `LAND_UPDATE_PUBLIC_KEY`          |
| **Cache**    | None directly                                                                                    | Workspace library crate                                                                           |
| **Cocoon**   | `TierExtensionActivation`, `TierIPC`, route `ExtensionHost`                                      | Extension-host bundle via `Rest Compile` + `Rest Bundle`; `BundlePlan.ts` defines                 |
| **Common**   | Shared build/env helpers                                                                         | Defines and tier-default helpers consumed by other crates                                         |
| **Echo**     | None directly                                                                                    | Fixed scheduler implementation                                                                    |
| **Exchange** | None directly                                                                                    | Workspace crate                                                                                   |
| **Grove**    | Route `Grove` / `GroveWeb` presets                                                               | Rust/WASM extension-host route                                                                    |
| **Maintain** | Build-driver and cache env                                                                       | Resolves env and orchestrates Build/Run/Script/Codegen; `LAND_REACTOR_BUILD` caches/timings       |
| **Mist**     | `MistDNS`, `TierWebSocket`                                                                       | DNS server and WebSocket transport switches                                                       |
| **Mountain** | All `Tier*` runtime constants; `Route*`, `DevLog`, `Reactor*` Cargo features                     | `LandFixTier` generated table; route/Reactor features gate compiled paths; icon/flavor resolution |
| **Rest**     | `TierSchemeAssets`, `TierIPC`, telemetry, `Disable`/`DisableUIFixes`; `RestReactorBuild` feature | Rest Server/Compile/Bundle and output transforms                                                  |
| **SideCar**  | `NODE_VERSION`                                                                                   | Downloads and stages the Node.js runtime binary                                                   |
| **Sky**      | `Pack`, `Boot`, `ProductQuality`, `Product*`                                                     | Selects workbench variant at build time via `ResolveDefines`                                      |
| **Vine**     | `Network*` at runtime; Water-generated proto                                                     | gRPC stubs compiled from `Vine.proto`; no ports baked into stubs                                  |
| **Water**    | None directly                                                                                    | Emits generated Water trees for Mountain, Vine and Cocoon                                         |
| **Wind**     | `Tier*`, `Product*`, `TierIPC`                                                                   | `Tier.ts` resolution and `product.json` generation                                                |
| **Worker**   | Telemetry defines                                                                                | `Rest Compile`; zero runtime dependencies                                                         |

Reactor runtime is opt-in and feature-gated: the `ReactorBackend` umbrella and
its 43 `Reactor*` leaves are off by default, and the 48 `-reactor` generated
profiles enable them. `LAND_REACTOR_BUILD=1` is only a build-cache/timing
default. See [Reactor and Proactor](/Doc/reactor), [Substrate](/Doc/substrate)
and [Reactor Build](/Doc/reactor-build).

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

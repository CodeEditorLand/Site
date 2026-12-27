---
title: "Configuration"
section: "Guide"
order: 3
description:
    "Complete reference for Land's multi-file environment variable system -
    file hierarchy, sourcing cascade, variable domains, tier resolution,
    build cache defaults, consumer mapping, and usage examples."
---

Land uses a **multi-file `.env.Land*` system**. A working tree carries **32
`.env.Land*` files**: 18 tracked files (14 `.Sample` defaults plus the four
flavor overlays `.env.Land.RustOnly`, `.env.Land.NodeFirst`, `.env.Land.Full`
and `.env.Land.Reactor`) and 14 gitignored local overrides. There are **seven
domains**: Core, Node, Extensions, Telemetry, Diagnostics, Bundled and Shim.

Environment variables control product identity, routing and implementation
tiers, telemetry, diagnostics, extension loading and workbench packaging.
`Tier*` values are **runtime environment constants** with compile-time defaults
baked by `Substrate/Compositional`; no `Tier*` value currently activates a Cargo
feature. Route features (`RouteWindow`, `RouteIPC`, `RouteCocoon`,
`RouteEmbedded`, `RouteServer`, `DevLog`) and the opt-in Reactor features
(`ReactorBackend` and its 43 `Reactor*` leaves, plus Rest's `RestReactorBuild`)
are separate Cargo features selected by profiles and generated configs. See
[Build Pipeline](/Doc/build-pipeline) and [Reactor and Proactor](/Doc/reactor).

---

## Naming Convention

- **Single-word PascalCase verbs** for `.env.Land*` keys (e.g.,
  `ProductVersion`, `TierFileSystem`, `Capture`, `TierShim`)
- **No `LAND_` prefix on `.env` keys** - those variables are named for what they
  _do_, not where they come from
- **Build-system-only switches** use the `LAND_` prefix and live in the process
  environment or `.cargo/config.toml`, not in `.env.Land*`: `LAND_REACTOR_BUILD`,
  `LAND_REACTOR_BUILD_CACHE`, `LAND_REACTOR_BUILD_PARALLEL`,
  `LAND_REACTOR_EMIT_CACHE_*`, `LAND_UPDATER_*`, `LAND_UPDATE_PUBLIC_KEY`, etc.
- **One variable per line**, `KEY=value` format. Files are parsed strictly and
  are **not shell-sourced**: a malformed line or a `$`/backtick outside single
  quotes is refused with `file:line`, and there is no shell expansion.

---

## File Hierarchy

There are 32 `.env.Land*` files in a working tree across seven domains. Each
domain has a gitignored dev file (falling back to its `.Sample`), a tracked
`.Sample` template, a gitignored production file, and a tracked production
`.Sample` template. Production files have **no `.Sample` fallback**: copy the
matching `.env.Land.Production*.Sample` to the production name to activate it.

### Core (`.env.Land`)

| File        | Path                          | Purpose                                                                  |
| :---------- | :---------------------------- | :----------------------------------------------------------------------- |
| Dev         | `.env.Land`                   | Product identity, tier defaults, network ports (falls back to `.Sample`) |
| Sample      | `.env.Land.Sample`            | Clean template with all tier defaults                                    |
| Production  | `.env.Land.Production`        | Production product identity (`ProductQuality=stable`, etc.)              |
| Prod Sample | `.env.Land.Production.Sample` | Production template                                                      |

### Node (`.env.Land.Node`)

| File        | Path                               | Purpose                                  |
| :---------- | :--------------------------------- | :--------------------------------------- |
| Dev         | `.env.Land.Node`                   | Node.js runtime config (minimum version) |
| Sample      | `.env.Land.Node.Sample`            | Template                                 |
| Production  | `.env.Land.Production.Node`        | Production overrides                     |
| Prod Sample | `.env.Land.Production.Node.Sample` | Production template                      |

### Extensions (`.env.Land.Extensions`)

| File        | Path                                     | Purpose                                     |
| :---------- | :--------------------------------------- | :------------------------------------------ |
| Dev         | `.env.Land.Extensions`                   | Extension directory roots and install flags |
| Sample      | `.env.Land.Extensions.Sample`            | Template                                    |
| Production  | `.env.Land.Production.Extensions`        | Production extension layout overrides       |
| Prod Sample | `.env.Land.Production.Extensions.Sample` | Production template                         |

### Telemetry (`.env.Land.Telemetry`)

| File        | Path                                    | Purpose                                             |
| :---------- | :-------------------------------------- | :-------------------------------------------------- |
| Dev         | `.env.Land.Telemetry`                   | OTLP endpoint, exporter toggle, kill switch, filter |
| Sample      | `.env.Land.Telemetry.Sample`            | Template with telemetry off                         |
| Production  | `.env.Land.Production.Telemetry`        | Production overlay (telemetry off)                  |
| Prod Sample | `.env.Land.Production.Telemetry.Sample` | Production template                                 |

### Diagnostics (`.env.Land.Diagnostics`)

| File        | Path                                      | Purpose                                                |
| :---------- | :---------------------------------------- | :----------------------------------------------------- |
| Dev         | `.env.Land.Diagnostics`                   | Debug knobs (DevTools, watch, hot reload, log tracing) |
| Sample      | `.env.Land.Diagnostics.Sample`            | Template with development defaults                     |
| Production  | `.env.Land.Production.Diagnostics`        | Production overrides (most knobs disabled)             |
| Prod Sample | `.env.Land.Production.Diagnostics.Sample` | Production template                                    |

### Bundled (`.env.Land.Bundled`)

| File        | Path                                  | Purpose                                  |
| :---------- | :------------------------------------ | :--------------------------------------- |
| Dev         | `.env.Land.Bundled`                   | Workbench bundle layout (`Pack`, `Boot`) |
| Sample      | `.env.Land.Bundled.Sample`            | Template                                 |
| Production  | `.env.Land.Production.Bundled`        | Production bundle layout overrides       |
| Prod Sample | `.env.Land.Production.Bundled.Sample` | Production template                      |

### Shim (`.env.Land.Shim`)

| File        | Path                               | Purpose                                        |
| :---------- | :--------------------------------- | :--------------------------------------------- |
| Dev         | `.env.Land.Shim`                   | `TierShim` activation level and tier overrides |
| Sample      | `.env.Land.Shim.Sample`            | Template for the shim overlay                  |
| Production  | `.env.Land.Production.Shim`        | Production overlay (`TierShim=None`)           |
| Prod Sample | `.env.Land.Production.Shim.Sample` | Production template                            |

### Flavor Overlays

| File                  | Purpose                                                                                                            |
| :-------------------- | :----------------------------------------------------------------------------------------------------------------- |
| `.env.Land.RustOnly`  | Route every subsystem tier to Mountain (`ProductFlavor=IWTAMMMMMM`, `TierShim=None`)                               |
| `.env.Land.NodeFirst` | Route subsystems to Node (`ProductFlavor=INTNNNNNNN`, `TierShim=None`)                                             |
| `.env.Land.Full`      | `NodeDeferred` IPC, Mist WebSocket, Node Tasks/Auth (`ProductFlavor=IFTNMMMMMM`, `TierShim=None`)                  |
| `.env.Land.Reactor`   | Feature overlay only: `CargoFeatures=ReactorBackend`; leaves `Tier*`, `ProductFlavor`, `Pack` and `Boot` unchanged |

Flavor overlays are selected by `Maintain Build --Flavor <name>` or as a
`--Variant <name>` expression, joined by `+`. `RustOnly`, `NodeFirst` and `Full`
are mutually exclusive tier flavors; `Bundled` is a packaging overlay; `Reactor`
is an orthogonal feature overlay. Generated `-reactor` profiles are separate
variations of each base route, not an overlay applied to base profiles. See
[Reactor and Proactor](/Doc/reactor) and [Reactor Build](/Doc/reactor-build).

---

## Sourcing Cascade

The resolver is
`Substrate/Compositional/Source/Environment/Resolve/Resolve_Files.rs`.
`Maintain Script Environment` and `Maintain Build` call it through
`Element/Maintain/Configuration/Source/Codegen/Product/Environment/Fn.rs`. Each
file is merged in order, so later files override earlier ones for the same key.

### Sourcing Order

| Step | File                               | Role                                                                              | Fallback                                     |
| :--- | :--------------------------------- | :-------------------------------------------------------------------------------- | :------------------------------------------- |
| 1    | `.env.Land`                        | Core dev defaults                                                                 | `.env.Land.Sample` (used if dev file absent) |
| 2    | `.env.Land.Production`             | Core prod overlay (only if `NODE_ENV=production` or `Profile` contains `release`) | —                                            |
| 3    | `.env.Land.Node`                   | Node.js runtime dev defaults                                                      | `.env.Land.Node.Sample`                      |
| 4    | `.env.Land.Production.Node`        | Node.js runtime prod overlay                                                      | —                                            |
| 5    | `.env.Land.Extensions`             | Extension dirs/install flags dev defaults                                         | `.env.Land.Extensions.Sample`                |
| 6    | `.env.Land.Production.Extensions`  | Extension dirs prod overlay                                                       | —                                            |
| 7    | `.env.Land.Telemetry`              | OTLP telemetry dev defaults                                                       | `.env.Land.Telemetry.Sample`                 |
| 8    | `.env.Land.Production.Telemetry`   | OTLP telemetry prod overlay                                                       | —                                            |
| 9    | `.env.Land.Diagnostics`            | Debug knobs dev defaults                                                          | `.env.Land.Diagnostics.Sample`               |
| 10   | `.env.Land.Production.Diagnostics` | Debug knobs prod overlay                                                          | —                                            |
| 11   | `.env.Land.Bundled`                | Bundle layout dev defaults                                                        | `.env.Land.Bundled.Sample`                   |
| 12   | `.env.Land.Production.Bundled`     | Bundle layout prod overlay                                                        | —                                            |
| 13   | `.env.Land.Shim`                   | Shim activation and tier overrides                                                | `.env.Land.Shim.Sample`                      |
| 14   | `.env.Land.Production.Shim`        | Shim prod overlay                                                                 | —                                            |
| 15   | Caller variables                   | `Tier*`, `Product*`, `Network*` and `Common::Environment::Keys::Caller`           | —                                            |

### Key Rules

1. **Overlay conditional** - Production overlays are only merged when
   `NODE_ENV=production` or the `Profile` variable contains the substring
   `release` (or `Release`). For development profiles, only the dev files
   (steps 1, 3, 5, 7, 9, 11, 13) are loaded.
2. **Fallback chain** - If a dev file (e.g., `.env.Land`) is absent, the
   corresponding `.Sample` file is merged as a fallback. Production files have no
   `.Sample` fallback; copy the matching template to the production name.
3. **Last-write-wins** - Files are merged into one map, so identical keys in
   later files silently override earlier values. For example, `Trace=all` in
   `.env.Land.Telemetry` is overridden by `Trace=` in the production telemetry
   overlay.
4. **Absent files skipped** - Files that do not exist on disk are silently
   skipped. No error is raised.
5. **Strict parser** - A malformed line or a `$`/backtick outside single quotes
   is refused with `file:line`. Files are not shell-sourced, so there is no
   shell expansion.
6. **Caller variables** - The caller's own exported `Tier*`, `Product*`,
   `Network*` and `Common::Environment::Keys::Caller` variables win over the
   files. `Maintain Build --Env KEY=VALUE` overrides are repeatable.
7. **Build-time vs runtime** - Variables set during the cascade are available
   at:
    - **Build time** - baked into Mountain's generated environment table
      (`Element/Mountain/Configuration/Generated/Rest/Environment.rs`), used in
      Rest/Astro/Vite defines, and in the Cocoon `BundlePlan.ts` define file
      (`__LAND_DEFINES__` / `CocoonTierDefine`).
    - **Runtime** - read by Mountain (`LandFixTier::Resolve` / `std::env::var`),
      Cocoon (`process.env` and compiled defines), Wind (`import.meta.env` /
      `globalThis.__LandTiers`), and Sky (`ResolveDefines` / generated product
      identity).

---

## Variables by Domain

### Core

Defaults are from `.env.Land.Sample`; production overrides from
`.env.Land.Production`. `Tier*` rows are runtime environment constants with
compile-time defaults baked by `Substrate/Compositional`; no `Tier*` value
activates a Cargo feature.

| Variable                       | Default          | Production Override                  | Description                                                                                                                                                                    |
| :----------------------------- | :--------------- | :----------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ProductVersion`               | `1.118.0`        | `1.118.0` (release pipeline may set) | Product version string; must satisfy every built-in extension's `engines.vscode` range                                                                                         |
| `ProductCommit`                | `dev`            | `release` (or git SHA at tag time)   | Commit identifier                                                                                                                                                              |
| `ProductQuality`               | `development`    | `stable`                             | Product quality; flips release-channel behavior and gates inline NLS source-map probes                                                                                         |
| `ProductNameShort`             | `FIDDEE`         | `FIDDEE`                             | Short product name                                                                                                                                                             |
| `ProductNameLong`              | `FIDDEE`         | `FIDDEE`                             | Long/full product name                                                                                                                                                         |
| `ProductApplicationName`       | `fiddee`         | `fiddee`                             | Application executable name                                                                                                                                                    |
| `ProductDataFolderName`        | `.fiddee`        | `.fiddee`                            | User data folder name (for example `~/.fiddee`)                                                                                                                                |
| `ProductUrlProtocol`           | `fiddee`         | `fiddee`                             | Custom URL protocol scheme (`fiddee://...`)                                                                                                                                    |
| `ProductServerApplicationName` | `fiddee-server`  | `fiddee-server`                      | Server application name                                                                                                                                                        |
| `ProductEmbedderIdentifier`    | `fiddee-desktop` | `fiddee-desktop`                     | Embedder identifier for Tauri                                                                                                                                                  |
| `ProductFlavor`                | `IWTNMMMMMM`     | Per-flavor overlay                   | 10-char build flavor code appended to identifiers; each flavor gets isolated data/config. Set `ProductFlavorLong=true` for short human-readable names (`F8`, `FR`, `FN`, `FC`) |
| `ProductFlavorLong`            | `false`          | (same)                               | When `true`, uses short human-readable flavor names instead of the 10-char encoding                                                                                            |
| `NetworkMountainPort`          | `50051`          | `50051`                              | gRPC port for Mountain RPC service                                                                                                                                             |
| `NetworkCocoonPort`            | `50052`          | `50052`                              | gRPC port for Cocoon RPC service                                                                                                                                               |
| `TierRemoteProcedureCall`      | `gRPC`           | (same)                               | RPC transport: `gRPC` or `SharedMemory`                                                                                                                                        |
| `TierHTTPProxy`                | `HandRolled`     | (same)                               | HTTP proxy: `HandRolled` or `Hyper`                                                                                                                                            |
| `TierLogger`                   | `Standard`       | (same)                               | Logger backend: `Standard` or `Ring`                                                                                                                                           |
| `TierIPC`                      | `Mountain`       | (same)                               | IPC routing: `Mountain`, `NodeDeferred`, `Node`. Runtime switch - no rebuild required                                                                                          |
| `TierFileSystem`               | `Layer2`         | (same)                               | File system: `Layer2`, `Layer3`, `Layer4`                                                                                                                                      |
| `TierFindFiles`                | `Layer3`         | (same)                               | File search: `Layer3`, `Layer4`                                                                                                                                                |
| `TierGlob`                     | `JavaScript`     | (same)                               | Glob matching: `JavaScript`, `Native`                                                                                                                                          |
| `TierFileWatcher`              | `Layer4`         | (same)                               | File watcher: `Layer4` (native notify) or `Stub` (drops all registrations)                                                                                                     |
| `TierSchemeAssets`             | `FileSystem`     | `Embedded`                           | Asset scheme handler: `FileSystem`, `Embedded`, `Hybrid` (capability-table fallback is `Embedded`)                                                                             |
| `TierConfiguration`            | `Cache`          | (same)                               | Configuration service: `Cache` or `Eager`                                                                                                                                      |
| `TierDiagnostics`              | `Full`           | (same)                               | Diagnostics propagation: `Full` or `Delta`                                                                                                                                     |
| `TierClipboard`                | `Layer3`         | (same)                               | Clipboard: `Layer3`, `Layer4`, `Layer5`                                                                                                                                        |
| `TierOpenExternal`             | `Layer3`         | (same)                               | Open external links: `Layer3`, `Layer4`                                                                                                                                        |
| `TierDocumentMirror`           | `Full`           | (same)                               | Document mirror: `Full`, `Lazy`                                                                                                                                                |
| `TierExtensionActivation`      | `Parallel8`      | (same)                               | Extension activation: `Sequential`, `Parallel4`, `Parallel8`, `Parallel16`                                                                                                     |
| `TierExtensionScan`            | `Sequential`     | (same)                               | Extension scan: `Sequential`, `Parallel`                                                                                                                                       |
| `TierModuleCache`              | `Simple`         | (same)                               | Module caching: `Simple`, `Off`, `Shared`                                                                                                                                      |
| `TierTelemetry`                | `Synchronous`    | (same)                               | Telemetry transport: `Synchronous`, `Batched`, `Off`                                                                                                                           |
| `TierTerminal`                 | `Mountain`       | (same)                               | Terminal routing: `Mountain`, `Node`                                                                                                                                           |
| `TierSCM`                      | `Mountain`       | (same)                               | SCM routing: `Mountain`, `Node`                                                                                                                                                |
| `TierDebug`                    | `Mountain`       | (same)                               | Debug routing: `Mountain`, `Node`                                                                                                                                              |
| `TierLanguageFeatures`         | `Mountain`       | (same)                               | Language-features routing: `Mountain`, `Node`                                                                                                                                  |
| `TierSearch`                   | `Mountain`       | (same)                               | Search routing: `Mountain`, `Node`                                                                                                                                             |
| `TierOutputChannel`            | `Mountain`       | (same)                               | Output-channel routing: `Mountain`, `Node`                                                                                                                                     |
| `TierNativeHost`               | `Mountain`       | (same)                               | Native-host routing: `Mountain`, `Node`                                                                                                                                        |
| `TierTreeView`                 | `Mountain`       | (same)                               | Tree-view routing: `Mountain`, `Node`                                                                                                                                          |
| `TierStorage`                  | `Mountain`       | (same)                               | Storage routing: `Mountain`, `Node`                                                                                                                                            |
| `TierModel`                    | `Mountain`       | (same)                               | Model routing: `Mountain`, `Node`                                                                                                                                              |
| `TierTasks`                    | `Node`           | (same)                               | Tasks routing: `Mountain`, `Node`, `WebSocket`                                                                                                                                 |
| `TierAuth`                     | `Node`           | (same)                               | Auth routing: `Mountain`, `Node`, `WebSocket`                                                                                                                                  |
| `TierEncryption`               | `Mountain`       | (same)                               | Encryption routing: `Mountain`, `Node`                                                                                                                                         |
| `TierExtensionHost`            | `Process`        | (same)                               | Extension-host hosting tier: `Process`, `Disabled`                                                                                                                             |
| `TierWebSocket`                | `Disabled`       | (same)                               | WebSocket transport: `Disabled`, `Mountain`, `Mist`                                                                                                                            |
| `TierCommandEventBroadcast`    | `Off`            | (same)                               | Command event broadcast tier                                                                                                                                                   |
| `MistDNS`                      | `Disabled`       | (same)                               | Plain switch for Mist's local `editor.land` DNS server: `Disabled`, `Enabled`                                                                                                  |
| `Disable`                      | `false`          | `false`                              | Master kill switch; skips Rest payloads/downstream transforms and SkyBridge installation                                                                                       |

### Node

| Variable  | Default   | Production Override | Description                                                                                                                                       |
| :-------- | :-------- | :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Pick`    | _(empty)_ | _(empty)_           | Absolute path to a Node.js binary override. If set and the file exists, it is used unconditionally. Example: `/opt/homebrew/opt/node@24/bin/node` |
| `Require` | `20`      | `20`                | Minimum Node.js major version required by Cocoon (needs >= 20 for `AbortSignal` and `structuredClone`)                                            |

### Extensions

| Variable  | Default   | Production Override                                                                          | Description                                                                                                 |
| :-------- | :-------- | :------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| `Ship`    | _(empty)_ | Auto-resolves to Tauri bundle's `Resources` directory                                        | Built-in extension source directory. In dev resolves to `Element/Sky/Target/Static/Application/extensions`  |
| `Lodge`   | _(empty)_ | Auto-resolves to `$HOME/.fiddee/extensions` (Unix) / `%APPDATA%\FIDDEE\extensions` (Windows) | User extension install root                                                                                 |
| `Extend`  | _(empty)_ | _(empty)_                                                                                    | Additional extension paths; colon-separated on macOS/Linux, semicolon-separated on Windows                  |
| `Probe`   | _(empty)_ | _(empty)_                                                                                    | Development extensions root; extensions here always load regardless of enablement state                     |
| `Skip`    | `false`   | `false`                                                                                      | Skip built-in extensions (`--disable-extensions`); only user and dev extensions load                        |
| `Mute`    | `false`   | `false`                                                                                      | Mute all extensions (built-in, user, dev)                                                                   |
| `Wire`    | `true`    | `false`                                                                                      | Auto-install built-in extensions' runtime dependencies; off in production because built-ins are pre-bundled |
| `Install` | `true`    | `true`                                                                                       | Auto-install runtime dependencies for user-installed extensions                                             |

### Telemetry (OTLP)

Telemetry is **OTLP-only and development opt-in**. The keys live in
`.env.Land.Telemetry`; the shipped sample sets `Emit=false` and `Capture=false`.
Release builds compile telemetry out: Rust paths are gated on
`cfg!(debug_assertions)` and TypeScript paths on dev mode. The provider fallback
when a key is absent is `Emit=true`, `Capture=true`, `Trace=all`, but the
shipped sample keeps telemetry off until a developer opts in.

| Variable  | Default                 | Production Override | Description                                                                                              |
| :-------- | :---------------------- | :------------------ | :------------------------------------------------------------------------------------------------------- |
| `Pipe`    | `http://127.0.0.1:4318` | (same)              | OTLP HTTP collector endpoint (Mountain telemetry constants, Cocoon OTLP bridge, Wind/Sky/Worker bridges) |
| `Emit`    | `false`                 | `false`             | OTLP exporter toggle; `false`/`0`/`off` drops spans                                                      |
| `Capture` | `false`                 | `false`             | Master telemetry kill switch; stops OTLP everywhere regardless of `Emit`                                 |
| `Trace`   | _(empty)_               | _(empty)_           | Span/element filter (comma-separated tags or `all`); empty lets Diagnostics pick                         |
| `Record`  | `0`                     | `0`                 | Persist Mountain's dev log to `<app-data>/logs/<timestamp>/Mountain.dev.log`; `1` enables                |

### Diagnostics

| Variable          | Default (`.Sample`) | Production Override | Description                                                                                                                                                                                                |
| :---------------- | :------------------ | :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Inspect`         | _(unset)_           | `(empty)`           | Auto-open Mountain's WKWebView DevTools at boot. macOS steals first-responder focus. Commonly set to `1` to enable                                                                                         |
| `Smoke`           | _(unset)_           | `(empty)`           | Run boot-time smoke harness against Wind's CommandCatalog. Three gates OR'd: build-time `Smoke=1`, URL `?Smoke=1`, or `localStorage.setItem("Smoke","1")`                                                  |
| `Trace`           | _(unset)_           | `(empty)`           | Dev-log tag selection. Comma-separated or `all`. Common tags: `lifecycle`, `ipc`, `extensions`, `cocoon`, `grpc`, `scheme-assets`, `filewatcher`, `terminal`, `task`, `telemetry`. Unset = tag-free output |
| `Record`          | `0`                 | `0`                 | Persist Mountain dev log to disk at `<app-data>/logs/<timestamp>/Mountain.dev.log`. Set to `1` to enable                                                                                                   |
| `Disable`         | `false`             | `false`             | Master kill switch. Skips Rest payloads/downstream transforms and SkyBridge installation. Also controllable via `localStorage.setItem("Disable","1")`                                                      |
| `DisableUIFixes`  | `false`             | `false`             | When `true`, skips only UI/rendering/CSS/animation payloads; wire payloads, IPC, extensions, rewrites and overlays remain active. Narrower than `Disable=true`                                             |
| `DebugServer`     | _(unset)_           | `none`              | Start Mountain's HTTP debug server. `1` = Mountain only on `127.0.0.1:9933`; `both` = Mountain `:9933` + Cocoon `:9934`                                                                                    |
| `DebugServerPort` | `9933`              | _(unset)_           | Port for Mountain's HTTP debug server (default `9933`)                                                                                                                                                     |
| `HotReload`       | `true`              | `false`             | Enable hot reload in dev mode; used by `Maintain Run` and the live watch                                                                                                                                   |
| `Watch`           | `true`              | `false`             | Enable file-change-triggered rebuilds; used by `Maintain Run` and `Rest Watch`                                                                                                                             |
| `LiveReloadPort`  | `8129`              | `8129`              | Port for the live-reload server started by `Maintain Run` / `Rest Watch` (env default `8129`; the `Maintain Run --LiveReloadPort` CLI default is `3001`)                                                   |
| `LandDevURL`      | _(unset)_           | _(unset)_           | Explicit override for the live dev server URL; `build.devUrl` is the normal source                                                                                                                         |

`Record` is also declared in `.env.Land.Telemetry` with `0`; because
`.env.Land.Diagnostics` is merged after `.env.Land.Telemetry`, a `Record=1` in
the Diagnostics file wins for the dev-log sink.

### Bundled

| Variable | Default   | Production Override                   | Description                                                                                                                                                                                                                                                                             |
| :------- | :-------- | :------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Pack`   | _(empty)_ | `electron browser sessions workbench` | Space-separated list of workbench variants for the bundled Vite/Astro tree. Valid: `electron`, `browser`, `sessions`, `workbench`. Empty = no bundled tree (dynamic-import path used). Route profiles set `Pack` from the preset (for example `debug-electron-bundled` sets `electron`) |
| `Boot`   | `false`   | `true`                                | When `true`, `index.astro` renders the bundled layout for the active workbench. When `false`, the dynamic-import path is used                                                                                                                                                           |

### Shim

| Variable        | Default        | Description                                                                                        |
| :-------------- | :------------- | :------------------------------------------------------------------------------------------------- |
| `TierShim`      | `None`         | Shim activation level: `None` (default), `Proxy`, `Replace`, `Own`, `Preempt`                      |
| `ProductFlavor` | `IWTNMMMMMM`   | Product flavor code for the shim overlay                                                           |
| `Tier*`         | See Core table | `.env.Land.Shim` repeats the per-subsystem routing rows; the Core defaults apply unless overridden |

### Build-Shim

These variables are **not stored in `.env` files**. They are exported by
`Maintain Build` (or read from `.vscode/land-config.json` profiles) and consumed
by the build pipeline.

| Variable                               | Default                                                    | Production Override           | Description                                                                                                                                                                       |
| :------------------------------------- | :--------------------------------------------------------- | :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Compiler`                             | `Rest`                                                     | Varies                        | Compiler label for the current build pipeline; `Maintain Build` defaults it to Rest                                                                                               |
| `Bundle`                               | `true`                                                     | Varies                        | Build-driver flag that triggers bundling                                                                                                                                          |
| `Clean`                                | `true`                                                     | Varies                        | Build-driver flag that makes the tree a function of the current build                                                                                                             |
| `Compile`                              | `true` (production) / `false` (debug)                      | Varies                        | Build-driver flag that enables the compile step                                                                                                                                   |
| `Debug`                                | `true` (debug) / `false` (release)                         | Varies                        | Debug flag from `.vscode/land-config.json` profiles                                                                                                                               |
| `Dependency`                           | `Microsoft/VSCode`                                         | `Microsoft/VSCode`            | Dependency source (org/repo format)                                                                                                                                               |
| `Level`                                | `silent` (debug profiles)                                  | Varies                        | Build output log level                                                                                                                                                            |
| `Browser`                              | `true` for browser profiles                                | `true` for browser profiles   | `"true"` when building a browser profile                                                                                                                                          |
| `Mountain`                             | `true` for Mountain profiles                               | `true` for Mountain profiles  | `"true"` when building a Mountain profile                                                                                                                                         |
| `Electron`                             | `true` for Electron profiles                               | `true` for Electron profiles  | `"true"` when building an Electron profile                                                                                                                                        |
| `NODE_ENV`                             | `development` (debug) / `production` (production)          | `production`                  | Selects development or production overlays and defines                                                                                                                            |
| `NODE_VERSION`                         | `22`                                                       | `22`                          | Node.js major staged from `Element/SideCar/<target-triple>/NODE/<version>/` into `Element/Mountain/Binary/node-<target-triple>`                                                   |
| `NODE_OPTIONS`                         | `--max-old-space-size=16384` (debug) / `8192` (production) | `--max-old-space-size=8192`   | V8 heap-size option from `.vscode/land-config.json` profiles                                                                                                                      |
| `RUST_LOG`                             | `debug` (debug) / `info` (production)                      | `warn` (release, web-browser) | Rust log level from `.vscode/land-config.json` profiles                                                                                                                           |
| `BundleLevel`                          | `debug`                                                    | `release`                     | Passed to `Maintain Script Sign` to select the Tauri build output directory (`Target/debug/` or `Target/release/`). Set `debug` for debug builds, `release` for production builds |
| `CopyToDesktop`                        | _(unset)_                                                  | _(unset)_                     | When set to any non-empty value, copies the signed `.app` bundle to `~/Desktop` after signing                                                                                     |
| `MountainDir`                          | `Element/Mountain`                                         | (same)                        | Override the Mountain element root directory; used by `Maintain Script Sign` to locate `Entitlements.plist` and the Tauri bundle output                                           |
| `Variant`                              | Resolved shell variant                                     | Varies                        | Selected shell variant or flavor expression                                                                                                                                       |
| `LandRoute` / `LandPreset` / `Product` | Resolved from route                                        | Varies                        | Route record dimensions used by Mountain's build script and generated environment                                                                                                 |
| `CargoFeatures` / `IconVariant`        | Resolved from profile/flavor                               | Varies                        | Cargo features (including `ReactorBackend` for Reactor builds) and icon variant (`reactor` for Reactor builds)                                                                    |

---

## Tier-Gating Feature Mapping

**No `Tier*` value currently activates a Cargo feature.**
`Element/Maintain/Configuration/Source/Codegen/Output/Tier/CargoFeatures.rs` is
an empty table: tier values are runtime `Tier*` environment constants, not
compile-time feature gates. The compile-time defaults are emitted by
`Substrate/Compositional/Source/Environment/Emit/Emit_Tier_Defaults.rs`;
Mountain reads them through the generated
`Element/Mountain/Configuration/Generated/Rest/Environment.rs` table
(`LandFixTier::Resolve`, where the runtime environment wins over the baked
value), Wind reads `Element/Wind/Source/Utility/Tier.ts`, and Cocoon receives
`CocoonTierDefine`/`__LAND_DEFINES__` in its build.

The Cargo features that do gate code are separate from tiers:

| Feature group    | Features                                                                                                                                                       | Selected by                                                                                               |
| :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| Route gates      | `RouteWindow`, `RouteIPC`, `RouteCocoon`, `RouteEmbedded`, `RouteServer`, `DevLog`                                                                             | `Maintain Build` and generated `land-*` aliases from the route preset                                     |
| Reactor umbrella | `ReactorBackend` (enables all 43 declared `Reactor*` leaves)                                                                                                   | Generated `<route>-reactor` profiles/aliases, `--Flavor Reactor`, or `--Env CargoFeatures=ReactorBackend` |
| Reactor leaves   | `ReactorIPC`, `ReactorTerminal`, `ReactorCommands`, `ReactorRpc`, `ReactorProviders`, `ReactorBuild`, … (42 runtime slices plus the build-only `ReactorBuild`) | Explicit `--features` or the umbrella; off by default                                                     |
| Rest Reactor     | `RestReactorBuild`                                                                                                                                             | Rest Cargo feature selecting the single-parse AST rebase path; not a Mountain runtime gate                |

Tier notes:

- `.env.Land.Sample` sets `TierSchemeAssets=FileSystem` for development and
  `.env.Land.Production` sets `Embedded`; the capability table and Wind's
  fallback default to `Embedded`.
- A shell `export TierX=Node` at launch overrides the baked value without a
  rebuild.
- `TierIPC` is the routing tier for Wind's `TauriMainProcessService` and
  Mountain's IPC dispatch; it is a runtime switch.
- `MistDNS` is a plain switch (not a `Tier*` capability): `Enabled` starts the
  local `editor.land` authoritative DNS server when the feature is compiled in.

### Incremental Compilation and Build Caches

Current defaults from root `.cargo/config.toml`, `turbo.json` and the build
sources:

| Setting                                 | Current value                              | Meaning                                                                                                                |
| :-------------------------------------- | :----------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| `[build] target-dir`                    | `Target`                                   | One shared Cargo workspace target directory                                                                            |
| `[build] jobs`                          | `8`                                        | Parallel Cargo jobs                                                                                                    |
| `[env] LAND_REACTOR_BUILD`              | `"1"`                                      | Content-addressed build caches and stage timings default **on**                                                        |
| `CARGO_INCREMENTAL`                     | not set                                    | No global incremental override in the config file                                                                      |
| `[profile.dev] incremental`             | `true`                                     | Workspace dev crates only                                                                                              |
| `[profile.dev.package."*"] incremental` | `false`                                    | Dev dependencies write no incremental state                                                                            |
| `[profile.release] incremental`         | `false`                                    | Release builds are non-incremental                                                                                     |
| `[profile.dev.package."*"] opt-level`   | `0`                                        | Dependencies stay at the fast dev default; each Element's own `.cargo/config.toml` names hot crates at `opt-level = 3` |
| Turbo cache                             | `cacheMaxAge: "7d"`, `cacheMaxSize: "4GB"` | Bounds Turborepo cache retention                                                                                       |

`LAND_REACTOR_BUILD` is enabled by default and treated as enabled unless set to
`0`, `false`, `off`, `no` or `disabled` (case-insensitive, trimmed). The Cargo
`[env]` entry is not forced, so an exported shell value wins. It gates
content-addressed build caches and stage timings: Rest's build cache, Maintain's
frontend/bundle/registry caches and pipeline trace, and Substrate/Eliminate's
emit cache. It is **not a Cargo feature**, does not compile or activate Reactor
runtime code, and does not select the Reactor icon. Reactor runtime opt-in is
`ReactorBackend` via a `-reactor` profile/alias, `--Flavor Reactor`, or
`--Env CargoFeatures=ReactorBackend`; see [Reactor Build](/Doc/reactor-build).

Related build-cache switches:

| Variable                                                                   | Default                                           | Effect                                             |
| :------------------------------------------------------------------------- | :------------------------------------------------ | :------------------------------------------------- |
| `LAND_REACTOR_BUILD_CACHE`                                                 | `<workspace>/Target/build-reactor/emit-cache`     | Eliminate emit-cache directory                     |
| `LAND_REACTOR_BUILD_PARALLEL`                                              | unset/zero = sequential                           | Worker count for parallel template/target emission |
| `LAND_REACTOR_EMIT_CACHE_MAX_ENTRIES` / `_MAX_AGE_SECS` / `_MAX_BYTES`     | 4096 / 30 days / 512 MiB                          | Emit-cache eviction bounds (`0` disables a cap)    |
| `LAND_REACTOR_FRONTEND_CACHE`                                              | `<workspace>/Target/build-reactor/frontend-cache` | Maintain frontend cache directory                  |
| `LAND_REACTOR_BUNDLE_CACHE_MAX_RECORDS`                                    | `8`                                               | Bundle handoff cache records                       |
| `LAND_REACTOR_REGISTRY_CACHE_MAX_RECORDS` / `_MAX_AGE_SECS` / `_MAX_BYTES` | 64 / 30 days / 512 MiB                            | Maintain registry cache bounds                     |
| `LAND_REACTOR_REST_CACHE_MAX_ENTRIES` / `_MAX_BYTES`                       | 4096 / 512 MiB                                    | Rest build-cache bounds                            |

---

## Consumer Mapping

| Variable group                                                                                       | Primary consumers                                             | Mechanism                                                                                                                                                                                      |
| :--------------------------------------------------------------------------------------------------- | :------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Product*`, `Network*`                                                                               | Mountain, Wind, Sky, Cocoon                                   | Maintain `Codegen Product`; Mountain generated environment table (`LandFixTier`); Wind `product.json`; Sky `ProductIdentity.ts`; Cocoon `process.env`                                          |
| `Tier*`                                                                                              | Mountain, Wind, Cocoon, Sky                                   | Compile-time defaults baked by Substrate/Compositional; Mountain `LandFixTier::Resolve` (runtime env wins); Cocoon `CocoonTierDefine`/`__LAND_DEFINES__`; Wind `Tier.ts`; Sky `ResolveDefines` |
| `Pipe`, `Emit`, `Capture`, `Trace`, `Record`                                                         | Mountain, Cocoon, Wind, Sky, Worker, Rest                     | OTLP constants/defines and runtime `std::env::var`                                                                                                                                             |
| Diagnostics (`Inspect`, `Smoke`, `DebugServer*`, `HotReload`, `Watch`, `LiveReloadPort`, `Disable*`) | Mountain runtime, Rest Server, Sky, Maintain Run / Rest Watch | `std::env::var`, `localStorage`, build-driver env                                                                                                                                              |
| Extensions (`Ship`, `Lodge`, `Extend`, `Probe`, `Skip`, `Mute`, `Wire`, `Install`)                   | Mountain runtime, Cocoon                                      | Runtime/process env and dependency install                                                                                                                                                     |
| Node (`Pick`, `Require`)                                                                             | Mountain `NodeResolver`, Cocoon spawn                         | Runtime                                                                                                                                                                                        |
| Bundled (`Pack`, `Boot`)                                                                             | Sky/Astro builder, Maintain Build                             | Build-time defines                                                                                                                                                                             |
| Build-Shim (`BundleLevel`, `CopyToDesktop`, `MountainDir`)                                           | Maintain Script Sign                                          | Process env                                                                                                                                                                                    |
| Build caches (`LAND_REACTOR_*`)                                                                      | Maintain, Rest, Substrate/Eliminate                           | Build-system env (not `.env.Land*`)                                                                                                                                                            |

### How Each Element Consumes Variables

| Element                              | Mechanism                                                     | Details                                                                                                                                                                                                                                           |
| :----------------------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Mountain build / generated table** | `cargo:rustc-env` + generated table                           | `Emit_Tier_Defaults` bakes `Tier*` defaults; `LandFixTier::Resolve` reads the generated `Environment.rs` table with the runtime environment winning; the build script emits `LAND_BUILD_ROUTE`, `LAND_SERVER_ENTRY`, `MOUNTAIN_TAURI_CONFIG_HASH` |
| **Mountain runtime**                 | `std::env::var` / `LandFixTier`                               | Remaining keys read at runtime; `LogResolvedTiers` logs one `[LandFix:Tier] <Key>=<Value>` line per generated key                                                                                                                                 |
| **Cocoon**                           | `__LAND_DEFINES__` / `CocoonTierDefine`                       | `Element/Cocoon/Source/Configuration/BundlePlan.ts` writes a define file that `Rest Compile`/`Rest Bundle` substitute; runtime `process.env` fallback                                                                                             |
| **Wind**                             | `globalThis.__LandTiers` → `import.meta.env.Tier*` → defaults | `Element/Wind/Source/Utility/Tier.ts`; emits a `console.info` banner                                                                                                                                                                              |
| **Sky**                              | `ResolveDefines` / generated product                          | `astro.config.ts` uses `ResolveDefines` from `Element/Wind/Source/Configuration/Defines.ts`; product identity from `Element/Sky/Source/Function/Generated/ProductIdentity.ts`                                                                     |
| **Rest**                             | Rest Server/Compile/Bundle                                    | Owns the compiled VS Code tree and transform gates (`Disable`, `DisableUIFixes`); reads telemetry and build-cache env                                                                                                                             |
| **Air**                              | `std::env::var`                                               | Reads `ProductVersion` for update channel selection; verifies updates with `LAND_UPDATE_PUBLIC_KEY`                                                                                                                                               |
| **Vine**                             | `build.rs`                                                    | Compiles `Element/Vine/Proto/Vine.proto` with `tonic_prost_build`; no port numbers baked into stubs                                                                                                                                               |
| **Maintain**                         | Build/Run/Script/Codegen                                      | Resolves the environment, reads build-cache env, signing/updater env                                                                                                                                                                              |
| **Substrate/Eliminate**              | `LAND_REACTOR_BUILD` emit cache                               | Content-addressed emit cache and stage timings; see build-cache switches above                                                                                                                                                                    |
| **localStorage**                     | Runtime override                                              | `localStorage.setItem("Disable", "1")` and `localStorage.setItem("Smoke", "1")` in DevTools can flip gates at runtime without restarting                                                                                                          |

### localStorage Runtime Overrides

The following variables can be toggled at runtime via the browser DevTools
console:

```javascript
// Disable Land transforms and SkyBridge installation
localStorage.setItem("Disable", "1");

// Enable boot-time smoke harness
localStorage.setItem("Smoke", "1");
```

Changes take effect on the next application cycle. A restart may be required for
some gates.

---

## Usage Examples

### Overriding for Parallel Development Sessions

Use repeatable `--Env` overrides or shell-exported caller variables instead of
editing `.env.Land` for one-off experiments:

```sh
# Session 1: default dev profile
Maintain Build --Profile debug-mountain

# Session 2: experimental tiers via repeatable --Env overrides
Maintain Build --Profile debug-mountain \
  --Env TierFileSystem=Layer4 \
  --Env TierFindFiles=Layer4 \
  --Env TierFileWatcher=Layer4

# Generated aliases also accept shell caller variables (shell wins over [env])
TierStorage=Node cargo land-debug-electron
```

The resolver accepts caller variables for `Tier*`, `Product*`, `Network*` and
`Common::Environment::Keys::Caller`. `.Sample` files are clean baselines; the
resolver falls back to `.Sample` only when the corresponding dev file is absent.
To experiment with a wholly separate core file, back up `.env.Land` and replace
it temporarily, then restore it:

```bash
cp .env.Land .env.Land.backup
cat > .env.Land << 'EOF'
TierFileSystem=Layer4
TierFindFiles=Layer4
TierFileWatcher=Layer4
EOF
Maintain Build --Profile debug-mountain
mv .env.Land.backup .env.Land
```

### Enabling Telemetry Debugging

```bash
# In .env.Land.Telemetry:
Pipe=http://127.0.0.1:4318
Emit=true
Capture=true
Trace=all
Record=1
```

Then run a local Jaeger instance:

```bash
docker run -d --name jaeger \
  -p 16686:16686 \
  -p 4318:4318 \
  jaegertracing/all-in-one:latest
```

- **`Record=1`** persists Mountain's dev log to
  `<app-data>/logs/<timestamp>/Mountain.dev.log`. Useful for offline inspection.
- **`Trace=all`** captures spans for all elements. Narrow it down with
  `Trace=mountain,cocoon` to reduce noise.
- Telemetry is development opt-in and OTLP-only; release builds compile it out.

### Using localStorage to Flip Gates at Runtime

No restart required for these gates - toggle them in the DevTools console:

```javascript
// Enable boot-time smoke test harness
localStorage.setItem("Smoke", "1");

// Disable Land transforms and SkyBridge installation
localStorage.setItem("Disable", "1");
```

To revert:

```javascript
// Clear the override (or set to "0"/"false")
localStorage.removeItem("Smoke");
localStorage.removeItem("Disable");
```

### Disabling All Land Customizations for Bisecting

When bisecting a regression, you may need to run with all Land-specific
transforms and connections disabled:

#### Method 1: `.env.Land.Diagnostics` file

```bash
# In .env.Land.Diagnostics or .env.Land.Diagnostics.Sample:
Disable=true
```

#### Method 2: localStorage (runtime only)

```javascript
localStorage.setItem("Disable", "1");
```

When `Disable=true`:

- Rest payloads and downstream transforms are skipped
- SkyBridge is not installed
- The application falls back toward vanilla VS Code behavior

This is ideal for git bisect to determine whether a regression originates in
Land's customization layer or upstream VS Code.

### Switching Extension Loading Modes

```bash
# Load only user extensions, skip all built-ins
Skip=true

# Completely mute all extensions (no extension host)
Mute=true

# Load development extensions from a custom path
Probe=/path/to/my-extension

# Add additional extension directories (colon-separated)
Extend=/opt/custom-extensions:/home/user/more-extensions
```

### Building for Production

The production overlay chain is triggered automatically when
`NODE_ENV=production` or the `Profile` name contains `release`:

```bash
Maintain Build --Profile production
# or
NODE_ENV=production Maintain Build --Profile production
```

This causes the resolver to merge `.env.Land.Production` and each
`.env.Land.Production.*` overlay after their dev counterparts. Key differences:

| Variable           | Dev               | Production                            |
| :----------------- | :---------------- | :------------------------------------ |
| `ProductQuality`   | `development`     | `stable`                              |
| `ProductCommit`    | `dev`             | `release` (or git SHA at tag time)    |
| `TierSchemeAssets` | `FileSystem`      | `Embedded`                            |
| `Wire`             | `true`            | `false`                               |
| `HotReload`        | `true`            | `false`                               |
| `Watch`            | `true`            | `false`                               |
| `Boot`             | `false`           | `true`                                |
| `Pack`             | _(empty)_         | `electron browser sessions workbench` |
| `Emit` / `Capture` | `false` (shipped) | `false`                               |

### Debugging Cocoon's Node.js Version

```bash
# Force a specific Node.js binary
Pick=/opt/homebrew/opt/node@24/bin/node

# Check your current Node.js version (must be >= Require value)
node --version

# Change the minimum required version
Require=22
```

If Cocoon detects a version below `Require`, it fails to spawn with a version
mismatch error. The host toolchain is Node 24; `Require` is the minimum Cocoon
accepts.

### Enabling Persistent Mountain Logging

```bash
# In .env.Land.Diagnostics:
Record=1
```

Mountain's dev log is written to:

```
<app-data>/logs/<timestamp>/Mountain.dev.log
```

This is separate from the standard application log and includes tagged output
(if `Trace` is also set). `Record` also exists in `.env.Land.Telemetry` with
default `0`; because Diagnostics is merged after Telemetry, a `Record=1` there
wins for the dev-log sink.

---

## Appendices

### A. Common Trace Tags

When `Trace` is set (in either Telemetry or Diagnostics domain), these are the
common tag values:

| Tag             | Covers                                          |
| --------------- | ----------------------------------------------- |
| `all`           | Every tag (verbose)                             |
| `lifecycle`     | Application startup, shutdown, window lifecycle |
| `ipc`           | Inter-process communication messages            |
| `extensions`    | Extension loading, activation, deactivation     |
| `cocoon`        | Cocoon process lifecycle and IPC                |
| `grpc`          | gRPC request/response tracing                   |
| `scheme-assets` | Custom asset scheme handler operations          |
| `filewatcher`   | Native file-watcher operations                  |
| `terminal`      | Terminal pane operations                        |
| `task`          | Task execution                                  |
| `telemetry`     | Telemetry export                                |

Combine tags: `Trace=lifecycle,ipc,extensions,grpc`

### B. File Paths Summary

| File                     | Relative Path (from repo root)                                                     |
| ------------------------ | ---------------------------------------------------------------------------------- |
| Core dev                 | `.env.Land`                                                                        |
| Core sample              | `.env.Land.Sample`                                                                 |
| Core production          | `.env.Land.Production`                                                             |
| Core production sample   | `.env.Land.Production.Sample`                                                      |
| Node dev / sample        | `.env.Land.Node` / `.env.Land.Node.Sample`                                         |
| Node production          | `.env.Land.Production.Node`                                                        |
| Extensions dev / sample  | `.env.Land.Extensions` / `.env.Land.Extensions.Sample`                             |
| Extensions production    | `.env.Land.Production.Extensions`                                                  |
| Telemetry dev / sample   | `.env.Land.Telemetry` / `.env.Land.Telemetry.Sample`                               |
| Telemetry production     | `.env.Land.Production.Telemetry`                                                   |
| Diagnostics dev / sample | `.env.Land.Diagnostics` / `.env.Land.Diagnostics.Sample`                           |
| Diagnostics production   | `.env.Land.Production.Diagnostics`                                                 |
| Bundled dev / sample     | `.env.Land.Bundled` / `.env.Land.Bundled.Sample`                                   |
| Bundled production       | `.env.Land.Production.Bundled`                                                     |
| Shim dev / sample        | `.env.Land.Shim` / `.env.Land.Shim.Sample`                                         |
| Shim production          | `.env.Land.Production.Shim`                                                        |
| Flavor overlays          | `.env.Land.RustOnly`, `.env.Land.NodeFirst`, `.env.Land.Full`, `.env.Land.Reactor` |
| Environment resolver     | `Substrate/Compositional/Source/Environment/Resolve/Resolve_Files.rs`              |
| Tier defaults emitter    | `Substrate/Compositional/Source/Environment/Emit/Emit_Tier_Defaults.rs`            |
| Generated Cargo source   | `.config/land/profiles.toml`                                                       |
| Generated Cargo output   | `.config/land/generated/`                                                          |
| Root Cargo config        | `.cargo/config.toml`                                                               |

---

## See Also

- [Build Pipeline](/Doc/build-pipeline) - stages, generated Cargo config, profile system
- [Build Matrix](/Doc/build-matrix) - environment-file cascade and per-Element reference
- [Reactor and Proactor](/Doc/reactor) - opt-in Rust execution cores
- [Substrate](/Doc/substrate) - shared domain-neutral Rust layer
- [Reactor Build](/Doc/reactor-build) - build-script gate, caches and timings
- [🟠 Low-Level Shim](/Doc/low-level-shim) - Engine-level prototype hooks
- [🔵 Coverage / Telemetry](/Doc/coverage) - Application-level service routing

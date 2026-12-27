---
title: "Getting Started"
section: "Guide"
order: 1
description:
    "Step-by-step build instructions for the Land code editor from source,
    covering prerequisites, environment setup, the Maintain Build flow,
    route profiles, generated Cargo aliases, and troubleshooting."
---

This guide walks through building the **[Land](https://github.com/CodeEditorLand/Land)** code editor from source. The
build is **one `Maintain Build` invocation** - do **not** pull submodules recursively;
each submodule is managed independently on its own branch.

1. **Compile VS Code Source** - Rest Server compiles the vendored VS Code platform
   source with OXC into the tree that Cocoon and Sky consume.
2. **Build [Land](https://github.com/CodeEditorLand/Land) Application** - Maintain compiles the TypeScript layers and
   the native Rust backend, then bundles them into a runnable Tauri application.

---

## Prerequisites

Before building, ensure you have the following installed:

- **Rust** (MSRV `1.85.0`; the workspace pins the `nightly` channel in
  [`rust-toolchain.toml`](https://github.com/CodeEditorLand/Land/tree/Current/rust-toolchain.toml)) -
  [rustup.rs](https://rustup.rs/)
- **Node.js** (v24; root `.nvmrc` pins `24.22.3`, Editor submodule pins `24.23.0`) -
  [nodejs.org](https://nodejs.org/)
- **pnpm** (`12.30.1`, pinned in root `package.json` `packageManager`) -
  `npm install -g pnpm@12.30.1`
- **Git** (with LFS support) - `git lfs install`
- **Protocol Buffer compiler** (optional, only if modifying `.proto` files)

Use `nvm` to install and select the required Node version:

```sh
nvm install 24
nvm use 24
```

> [!NOTE]
> Node 24 is required for the TypeScript Elements and the VS Code Editor
> submodule's own tooling. The Editor's pinned version is tracked in
> [`Dependency/Microsoft/Dependency/Editor/.nvmrc`](https://github.com/DependencyCodeEditorLand/Editor/tree/Current/.nvmrc),
> which currently names `24.23.0`; the Land root `.nvmrc` names `24.22.3`.

### Rust Toolchain & Targets

Install the Rust toolchain via `rustup` and add the necessary compilation
targets. The macOS build targets are required for [Mountain](https://github.com/CodeEditorLand/Mountain) (Tauri backend)
and [Air](https://github.com/CodeEditorLand/Air) (background daemon):

```sh
# Install Rust (stable) - the repository's own toolchain file overrides the
# default channel once you are inside the checkout
rustup install stable
rustup default stable

# macOS native targets (Apple Silicon)
rustup target add aarch64-apple-darwin

# macOS native targets (Intel)
rustup target add x86_64-apple-darwin

# Linux targets (cross-compilation support)
rustup target add x86_64-unknown-linux-gnu
rustup target add aarch64-unknown-linux-gnu
```

> [!IMPORTANT]
> `Land/rust-toolchain.toml` pins the `nightly` channel and the component set
> (`rustfmt`, `clippy`, `rust-src`, `rust-analyzer`, `miri`, `llvm-tools`,
> `rust-docs`), plus the project's Apple, Android and wasm targets.
> `rustup` reads that file first inside the checkout, so `rustup default stable`
> only affects commands run outside it. `Cargo.toml` declares the separate
> floor, `rust-version = "1.85"`. Neither number should be raised without
> auditing the `[patch.crates-io]` redirects in `Cargo.toml`.

> [!TIP]
> If you are on Apple Silicon (M1/M2/M3/M4), `aarch64-apple-darwin` is the
> only target needed. The `x86_64-apple-darwin` target is only required if
> you are building on Intel hardware or producing a universal binary via
> `lipo`.

### Shell Environment

The Editor submodule's own `npm install` fetches large platform-specific binaries for
its test infrastructure. These binaries (Electron ~200 MB, Playwright Chromium
~300 MB) are only needed for running integration tests - **not** for
compilation. The Land build does not run that install; the flags below matter
only if you run `npm install` inside the Editor submodule yourself.

Add to your shell profile (`~/.zshrc`, `~/.bashrc`, or equivalent) and reload:

```sh
# Skip large binary downloads - only needed for e2e tests, not compilation
export ELECTRON_SKIP_BINARY_DOWNLOAD=1
export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
```

```sh
source ~/.zshrc  # or restart your terminal
```

---

## Build Overview

The Land build is **one `Maintain Build` invocation**. Do NOT pull submodules
recursively - each submodule is managed independently on its own branch.

`Maintain Build` resolves the requested route, variant, profile and flavor,
then:

1. Compiles [`Wind`](https://github.com/CodeEditorLand/Wind) with `Rest Compile` and `tsc` so its IPC tables
   are current.
2. Runs `Rest Server`, which compiles `Dependency/Microsoft/Dependency/Editor/src`
   with `OXC` into `Element/Rest/Target/Microsoft/VSCode` (`out/vs/**`,
   `extensions/`, `extensions.manifest.json`, `product.json`, `package.json`,
   runtime `node_modules`, `node_modules.asar`, `serve.js`).
3. Compiles [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) (`Rest Compile` + `Rest Bundle`) when the route spawns the
   extension host.
4. Builds [`Sky`](https://github.com/CodeEditorLand/Sky) pages (`Maintain Pages`) and materializes the frontend.
5. Builds [`Mountain`](https://github.com/CodeEditorLand/Mountain) (Rust) and packages the `Tauri` application.

The layers depend on each other in this order:

- `Editor/src` → compiled by [`Rest`](https://github.com/CodeEditorLand/Rest) into `Element/Rest/Target/Microsoft/VSCode`
- `Rest` tree → consumed by [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) and [`Sky`](https://github.com/CodeEditorLand/Sky); Rest also owns the extension
  manifest and extension compile phases
- [`Wind`](https://github.com/CodeEditorLand/Wind) → compiled IPC tables and modules consumed by Sky and the webview
- [`Mountain`](https://github.com/CodeEditorLand/Mountain) + [`Air`](https://github.com/CodeEditorLand/Air) → native Rust binaries compiled via `cargo`
- `Tauri` → packages the app with the materialized frontend under
  `Element/Mountain/Target/frontend`

The workspace has **17 Elements** (13 Rust Element crates plus Cocoon, Sky, Wind
and Worker in TypeScript) and the separate shared `Substrate/*` layer. `Output`
is no longer an Element; Rest owns the compiled VS Code tree. Signing,
notarization and the updater manifest are separate `Maintain Script` operations,
not automatic build stages.

**What you should see:** the build finishes without errors, the binary and
bundle land under `Element/Mountain/Target/<level>/`, the compiled VS Code tree
lands under `Element/Rest/Target/Microsoft/VSCode/`, and
`./Element/Mountain/Target/debug/Mountain` (`.exe` on Windows) opens the editor.
The full artifact tree is enumerated under Build Artifacts below.

---

## Step 1: Compile VS Code Source

The VS Code source is vendored as a Git submodule at
[`Dependency/Microsoft/Dependency/Editor`](https://github.com/DependencyCodeEditorLand/Editor/tree/Current). **This layer is mandatory** - [Land](https://github.com/CodeEditorLand/Land)
cannot build without it. [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) (the extension host) and [`Sky`](https://github.com/CodeEditorLand/Sky) consume the
compiled tree.

The submodule is read as **source**: `Rest Server` compiles
`Dependency/Microsoft/Dependency/Editor/src` with `OXC` in one process and
places the result at `Element/Rest/Target/Microsoft/VSCode`. There is no
`npm install`, no `npm run compile`, and no separate `compile-extensions-build`
step. Pin the submodule before building:

```sh
cd Dependency/Microsoft/Dependency/Editor

# Reset to the expected upstream commit and clean all built files
git fetch --all
git reset --hard Parent/main
git clean -dfx

cd ../../..
```

> [!NOTE]
> The Editor submodule uses **npm**, not pnpm, when you run its own tooling. Do
> not substitute `pnpm install` there - the submodule's `package-lock.json` and
> `.npmrc` are npm-native. The Land build does not run that install.

> [!IMPORTANT]
> `Rest Server` runs the extension phases as part of the same verb:
> `Extension::Packages` places runtime packages, `Extension::Manifest` derives
> `extensions.manifest.json` from the extensions now in the tree, and
> `Extension::Compile` compiles each extension's `src`. Without that tree,
> Cocoon cannot locate `vs/workbench/api/node/extensionHostProcess.js`.

**What you should see:** after Step 2, `Element/Rest/Target/Microsoft/VSCode/`
contains `out/vs`, `extensions/`, `extensions.manifest.json`, `product.json`,
`package.json`, runtime `node_modules`, `node_modules.asar` and `serve.js`. If
`npm install` appears to hang, that is the Editor's own tooling and the skip
flags under Shell Environment were not applied.

---

## Step 2: Build Land Application

Return to the repository root and invoke `Maintain Build` with the desired
profile or shell variant.

```sh
cd Land  # back to repository root

# Recommended daily development route
Maintain Build --Profile debug-mountain

# Electron workbench with the full feature flavor
Maintain Build --Profile debug-electron-bundled

# Production route (release compiler profile)
Maintain Build --Profile production

# Shell variant selection instead of a named route profile
Maintain Build --Variant Mountain
```

`Maintain` is the Rust CLI in `Element/Maintain`; the old
`Maintain/Debug/Build.sh` and `Maintain/Release/Build.sh` scripts no longer
exist. `Maintain Build --help` prints the flags; `Maintain Build ListProfiles`,
`ShowProfile <profile>`, `ValidateProfile <profile>`, `Resolve --Profile
<profile>` and `--DryRun` inspect a configuration without building it.

> [!IMPORTANT]
> The current catalog is **48 base route profiles** (39 Mountain route-table
> entries plus nine configured extras) mapped onto **23 route presets**. Every
> base profile also has a generated **`<profile>-reactor` variation**, for
> **96 generated builds** (48 base + 48 `-reactor`). The same catalog has
> **10 shell variants**, **6 flavor entries** (Default plus `RustOnly`,
> `NodeFirst`, `Full`, `Bundled`, `Reactor`) and **7 icon variants**.
> `--Variant` selects a shell or flavor expression; `--Flavor` composes overlays
> with `+`; `--Profile` selects a route or its `-reactor` variation.

**What you should see:** `Maintain Build` prints the resolved route/profile and
runs the stages, then writes the artifacts under `Element/Mountain/Target/<level>/`
and `Element/Rest/Target/Microsoft/VSCode/`. On macOS the build does not re-sign
the bundle; a signing failure appears when you run `Maintain Script Sign`, not
during `Maintain Build`.

### Build Profiles

The profile catalog controls the route preset (shell, workbench, extension host,
transport and compile dimensions), Cargo features, environment and icon. The
full 48-row route table is in
[Installation](/Doc/installation#step-2---build-land-application); the generated
`Documentation/Manual` is the authoritative per-build reference produced by
`Maintain Manual`, and the generator's catalog covers all 96 generated builds.

| Profile                  | Preset          | Shell / workbench                  | Notes                                         |
| :----------------------- | :-------------- | :--------------------------------- | :-------------------------------------------- |
| `debug`                  | `Sidecar`       | `Mountain` / RustOnly              | Standard debug route                          |
| `debug-mountain`         | `Sidecar`       | `Mountain` / RustOnly              | Recommended for daily development             |
| `debug-electron`         | `Electron`      | `Electron` / Full                  | Electron route with the full feature flavor   |
| `debug-electron-bundled` | `Electron`      | `Electron` / Full                  | Electron route with bundled workbench assets  |
| `debug-bundled`          | `Bundled`       | `Bundled/Workbench` / Full+Bundled | Bundled Vite/Astro workbench                  |
| `debug-headless`         | `Headless`      | `Node` / NodeFirst                 | Node-first extension host with no workbench   |
| `debug-minimal`          | `Minimal`       | `Bundled/Workbench` / Full+Bundled | Embedded/minimal route with the Embedded icon |
| `debug-grove`            | `Grove`         | `Mountain` / RustOnly              | Grove Rust/WASM extension-host route          |
| `debug-worker`           | `Worker`        | `Mountain` / RustOnly              | WebWorker extension-host route                |
| `production`             | `Sidecar`       | `Mountain` / RustOnly              | Default production route                      |
| `production-bundled`     | `Bundled`       | `Bundled/Workbench` / Full+Bundled | Production bundled workbench                  |
| `production-server-node` | `ServerNode`    | `Node` / NodeFirst                 | Node server route                             |
| `release`                | `Sidecar`       | `Mountain` / RustOnly              | Release route                                 |
| `web-browser`            | `ServerBrowser` | `Browser` / Default                | Browser deployment without Tauri packaging    |

Every base profile has a generated `-reactor` variation
(`debug-mountain-reactor`, `debug-electron-reactor`, …) that prepends
`ReactorBackend`, publishes `CargoFeatures=ReactorBackend,...` and
`IconVariant=reactor`, and resolves the Reactor icon. Base profiles stay
non-Reactor. The `Reactor` flavor is an orthogonal feature overlay that composes
with `RustOnly`, `NodeFirst`, `Full` and `Bundled` (and Embedded/Minimal via
profiles/Cargo features):

```sh
Maintain Build --Variant Mountain --Flavor RustOnly+Reactor --Profile debug-mountain
Maintain Build --Variant Bundled/Workbench --Flavor Full+Reactor+Bundled --Profile debug-bundled
Maintain Build --Profile debug-electron-reactor
Maintain Build --Profile debug-bundled --Env CargoFeatures=ReactorBackend
```

Reactor/Proactor runtime is opt-in and feature-gated; legacy paths remain the
default. `LAND_REACTOR_BUILD` is enabled by default but is only a
build-system cache/timing switch: it enables no Cargo feature and does not
select the Reactor icon or compile any `Reactor*` gate. See
[Reactor and Proactor](/Doc/reactor), [Substrate](/Doc/substrate) and
[Reactor Build](/Doc/reactor-build).

### Generated Cargo Config and Aliases

The authored source is `.config/land/profiles.toml`. `Maintain Codegen Profiles`
writes the generated files under `.config/land/generated/`:

- `profiles/<route>.toml` and `profiles/<route>-reactor.toml` — 96 configs
  (48 base + 48 Reactor variations);
- `pairings.toml` — 96 pairings;
- `aliases.toml` — 192 Cargo aliases (96 `land-<route>` build + 96
  `land-check-<route>` check, including the `-reactor` forms).

The root `.cargo/config.toml` optionally includes
`../.config/land/generated/aliases.toml`:

```sh
cargo land-debug-mountain            # Mountain-only build
cargo land-check-debug-mountain      # Mountain-only check
cargo land-debug-electron-reactor    # Reactor variation
cargo land-check-debug-electron-reactor
```

Each alias runs `cargo --config .config/land/generated/profiles/<route>.toml
build|check -p Mountain --features …`. Aliases never invoke `Maintain.exe` and
do not run Wind, Rest, Cocoon, Sky, sidecar staging or Tauri packaging — the
full pipeline remains `Maintain Build`. Do not add `--profile` to an alias
invocation: it overrides only compiler settings while keeping the generated
environment. Shell variables win over generated `[env]` unless forced, so a
one-off `TierStorage=Node cargo land-debug-electron` works while a stale shell
export can silently win. Regenerate after changing `.env.Land*`, the route table
or `.vscode/land-config.json`; `Maintain Codegen Profiles --Check` is the
currency gate. (Generated headers still say "Maintain Template"; the actual
generator verb is `Maintain Codegen Profiles`.)

---

## Environment Variables

[Land](https://github.com/CodeEditorLand/Land) uses a multi-file `.env.Land*` system. The resolver merges the
checked-in `.Sample` defaults, any gitignored local overrides, production
overlays when the run is a production build, and accepted caller variables.
Files are parsed strictly and are not shell-sourced. Copy `.env.Land.Sample` to
`.env.Land` to customize your local environment.

For a complete reference, see [Configuration](/Doc/configuration) and
[Build Matrix](/Doc/build-matrix).

Common variables:

| Variable                  | Default                 | Description                                                                       |
| :------------------------ | :---------------------- | :-------------------------------------------------------------------------------- |
| `ProductVersion`          | `1.118.0`               | [Land](https://github.com/CodeEditorLand/Land) version and feature tier gate      |
| `Bundle`                  | `true`                  | Build-driver flag that triggers bundling                                          |
| `NetworkMountainPort`     | `50051`                 | gRPC port for [`Mountain`](https://github.com/CodeEditorLand/Mountain) backend    |
| `NetworkCocoonPort`       | `50052`                 | gRPC port for [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) extension host |
| `TierFileSystem`          | `Layer2`                | Filesystem implementation tier                                                    |
| `TierFileWatcher`         | `Layer4`                | File watching implementation tier                                                 |
| `TierRemoteProcedureCall` | `gRPC`                  | IPC transport mechanism                                                           |
| `TierIPC`                 | `Mountain`              | IPC routing: `Mountain` / `NodeDeferred` / `Node`                                 |
| `TierSchemeAssets`        | `FileSystem`            | Asset scheme tier (production overlay sets `Embedded`)                            |
| `Pipe`                    | `http://127.0.0.1:4318` | OTLP collector endpoint (`.env.Land.Telemetry`)                                   |
| `Emit`                    | `false`                 | OTLP exporter toggle (shipped default; telemetry is development opt-in)           |
| `Capture`                 | `false`                 | Master telemetry kill switch                                                      |
| `LAND_REACTOR_BUILD`      | `1`                     | Build-system cache/timing switch (default on); not a Reactor runtime opt-in       |

`Tier*` values are runtime environment constants with compile-time defaults
baked by Substrate/Compositional; no `Tier*` value currently activates a Cargo
feature. Route and Reactor features are separate Cargo features selected by
profiles and generated configs.

---

## Running the Application

```sh
# From the repository root (after a debug-profile build)
cd Land
./Element/Mountain/Target/debug/Mountain

# On Windows the binary is Mountain.exe

# The .app bundle (for Finder launch or codesign verification)
# The bundle is named by the resolved product identity, so list the directory
# rather than assuming "Mountain.app"
ls Element/Mountain/Target/debug/bundle/macos/
open Element/Mountain/Target/debug/bundle/macos/*.app
```

Or start the development server through Maintain:

```sh
Maintain Run --Profile debug-mountain
```

`Maintain Build` has no run flag - it only builds. `Maintain Run` accepts
`--HotReload` (default `true`), `--Watch` (default `true`) and
`--LiveReloadPort` (default `3001`), plus the shared profile flags; it does not
accept `--Variant` or `--Flavor`.

For verbose runtime logging, prefix the binary invocation with diagnostics
environment variables:

```sh
# Enable full trace logging and persist the dev log at startup
Trace=all Record=1 Disable=false ./Element/Mountain/Target/debug/Mountain
```

> [!NOTE]
> All profiles write to the level of their Cargo compiler profile: dev routes to
> `Target/debug/`, production/release routes to `Target/release/`. The route
> name affects which Cargo features, environment variables and Sky assets are
> produced - not the target directory name. Use `Inspect=1` in
> `.env.Land.Diagnostics` to open Mountain's WebKit DevTools at boot.

---

## Build Artifacts

After a successful build, artifacts are placed in the shared Cargo target
directory and per-Element target directories:

```
Land/
├── Target/                                  # shared Cargo workspace target-dir
├── Element/
│   ├── Mountain/Target/<level>/             # Native Tauri binary, bundle/, manifest, frontend/
│   ├── Rest/Target/Microsoft/VSCode/        # Compiled VS Code tree (out/vs, extensions/, manifest, ...)
│   ├── Cocoon/Target/Bootstrap/Implementation/Cocoon/Main.js  # Built extension host bundle
│   ├── Sky/Target/Static/                   # UI static assets (Application/, Bundled/<Variant>/)
│   ├── Wind/Target/                         # Compiled Wind modules
│   ├── Worker/Target/                       # Compiled service worker
│   └── Air/Target/                          # Background daemon build output
└── .config/land/generated/                  # Generated Cargo profiles, pairings and aliases
```

`<level>` is `debug` for dev-compiler profiles and `release` for
production/release profiles. The `.app` bundle is named by the product identity
resolved from the environment, so `Mountain.app` is the default and not a
guarantee. Generated Cargo config is owned by `.config/land/profiles.toml` and
written by `Maintain Codegen Profiles`; never hand-edit files under
`.config/land/generated/`.

---

## Element-Specific Build Instructions

Each Element may have additional build details. Refer to the specific README for
element-specific workflows:

| Element                                                  | Build Instructions                                                                                                                    |
| :------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| [`Air`](https://github.com/CodeEditorLand/Air)           | [`Element/Air/README.md`](https://github.com/CodeEditorLand/Air/tree/Current/README.md) - Background daemon build & daemon lifecycle  |
| [`Grove`](https://github.com/CodeEditorLand/Grove)       | [`Element/Grove/README.md`](https://github.com/CodeEditorLand/Grove/tree/Current/README.md) - Native Rust/WASM extension host build   |
| [`Maintain`](https://github.com/CodeEditorLand/Maintain) | [`Element/Maintain/README.md`](https://github.com/CodeEditorLand/Maintain/tree/Current/README.md) - CLI verbs and build orchestration |
| [`Mist`](https://github.com/CodeEditorLand/Mist)         | [`Element/Mist/README.md`](https://github.com/CodeEditorLand/Mist/tree/Current/README.md) - DNS server build & testing                |
| [`Rest`](https://github.com/CodeEditorLand/Rest)         | [`Element/Rest/README.md`](https://github.com/CodeEditorLand/Rest/tree/Current/README.md) - CLI compiler usage                        |
| [`SideCar`](https://github.com/CodeEditorLand/SideCar)   | [`Element/SideCar/README.md`](https://github.com/CodeEditorLand/SideCar/tree/Current/README.md) - Download tool for runtime binaries  |
| [`Sky`](https://github.com/CodeEditorLand/Sky)           | [`Element/Sky/README.md`](https://github.com/CodeEditorLand/Sky/tree/Current/README.md) - Astro UI development                        |
| [`Wind`](https://github.com/CodeEditorLand/Wind)         | [`Element/Wind/README.md`](https://github.com/CodeEditorLand/Wind/tree/Current/README.md) - Electron→Tauri compatibility layer        |
| [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)     | [`Element/Cocoon/README.md`](https://github.com/CodeEditorLand/Cocoon/tree/Current/README.md) - Extension host details                |

---

## Troubleshooting

### `npm install` stalls or never completes

This only applies when you run the Editor submodule's own npm install. The
submodule includes packages that download large platform-specific binaries
during installation:

- **`electron`** (~200 MB) - a devDependency of the Copilot extension, only
  needed for running Electron integration tests
- **`@playwright/browser-chromium`** (~300 MB) - only needed for running
  browser-based e2e tests

Neither binary is needed for compilation, and the Land build does not run that
install.

**Fix:** add these to your shell profile and reload:

```sh
export ELECTRON_SKIP_BINARY_DOWNLOAD=1
export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
```

### Playwright lockfile blocks install

If `npm install` fails with:

```
Error: An active lockfile is found at: ~/Library/Caches/ms-playwright/__dirlock
```

A previous install was interrupted and left a stale lockfile. Remove it:

```sh
rm -rf ~/Library/Caches/ms-playwright/__dirlock
```

Then re-run `npm install`.

### `npm warn Unknown project config` messages

`npm install` prints several harmless warnings:

```
npm warn Unknown project config "target"
npm warn Unknown project config "disturl"
npm warn Unknown project config "runtime"
npm warn Unknown project config "build_from_source"
```

These come from upstream VS Code's `.npmrc`, which uses keys that npm 11+
considers non-standard. The keys are still read correctly by the build tooling
(`node-gyp`, native module compilers) that actually uses them. No action needed.

### Compilation errors in `Dependency/Editor`

If the VS Code source layer fails, ensure the submodule is clean and pinned, then
rebuild with `Maintain Build`:

```sh
cd Dependency/Microsoft/Dependency/Editor
git fetch --all
git reset --hard Parent/main
git clean -dfx
cd ../../..
Maintain Build --Profile debug-mountain
```

### `Rest` binary not found

Element build scripts resolve Rest from `RestBinary`, then `Rest` on `PATH`, then
the workspace `Target/debug` and `Target/release` binaries. The Rest package's
own `Element/Rest/Configuration/Source/prepublishOnly.sh` also accepts
`REST_BINARY_PATH`. Point it at the compiled binary when needed:

```sh
export REST_BINARY_PATH=/path/to/Rest
```

### Missing environment variables

The build resolves `.env.Land` from the repository root, falling back to
`.env.Land.Sample`, then merges the domain files in order. The parser refuses a
malformed line or a `$`/backtick outside single quotes with `file:line`. See
[Configuration](/Doc/configuration) for syntax.

```sh
# Verify the file exists
ls -la .env.Land

# Check for common issues
grep -E '^(ProductVersion|Bundle|Network)' .env.Land
```

### Unknown profile or stale generated config

```sh
Maintain Build ListProfiles
Maintain Build ShowProfile debug-mountain
Maintain Codegen Profiles --Check
```

`-reactor` is a generated variation suffix, not a `--Flavor` overlay. Use
`--Flavor Reactor` or `--Profile <route>-reactor` to enable Reactor; setting
`LAND_REACTOR_BUILD=1` alone only enables build caches and timings.

### Port conflicts

If `NetworkMountainPort` (default `50051`) or `NetworkCocoonPort` (default
`50052`) are already in use from a previous run, kill the orphaned process or
change the port numbers in `.env.Land`:

```sh
# Find orphaned Land processes
lsof -i :50051
lsof -i :50052

# Kill by PID
kill -9 <PID>

# Alternatively, pick a different port in .env.Land
echo "NetworkMountainPort=50061" >> .env.Land
```

### App crashes immediately on macOS (code signing)

Tauri's ad-hoc signature does not embed the entitlements from
[`Element/Mountain/Entitlements.plist`](https://github.com/CodeEditorLand/Mountain/tree/Current/Entitlements.plist). Without the correct entitlements,
[`Cocoon`](https://github.com/CodeEditorLand/Cocoon)'s V8 JIT crashes, extension helpers fail to spawn, and file pickers
silently do nothing.

`Maintain Build` does not re-sign the bundle. Re-sign the `.app` after a build:

```sh
BundleLevel=debug Maintain Script Sign
```

The script runs `xattr -cr` to strip quarantine bits, then re-signs with
`codesign --force --deep --sign -` using the entitlements file. On other hosts
`Maintain Script Sign` signs with `signtool` or `gpg`; `Maintain Script
Notarize` and `Maintain Script Updater` are separate operations.

---

## Rebuilding & Clean

To perform a clean rebuild:

```sh
# Wipe generated artefacts and output caches
Maintain Script Clean

# Clean Rust artifacts
cargo clean -p Mountain

# Remove the compiled VS Code tree and Sky pages
rm -rf Element/Rest/Target/Microsoft/VSCode Element/Sky/Target

# Rebuild
Maintain Build --Variant Mountain
```

> [!WARNING]
> `git clean -dfx` is not a tidy-up: it deletes every untracked file in the
> Editor submodule, including patches, scratch scripts and any file you added
> there by hand. `rm -rf Target` and `cargo clean` discard build output, so the
> next build pays the full compile cost again. Run this only on a checkout whose
> Editor submodule you have not modified - and read what `git status` reports
> before the clean, not after.

Cargo incremental compilation is bounded: `[profile.dev] incremental = true`
applies to the workspace's own dev crates, while `[profile.dev.package."*"]
incremental = false` and `[profile.release] incremental = false` keep
dependencies and release builds from writing per-crate incremental state. There
is no global `CARGO_INCREMENTAL` in `.cargo/config.toml`. Build caches and stage
timings default on through `LAND_REACTOR_BUILD = "1"`; opt out with
`LAND_REACTOR_BUILD=0`. Turbo cache retention is capped at `7d` / `4GB` in
`turbo.json`.

---

## CI/CD & Automation

The repository's GitHub Actions definitions under `.github/workflows/` are
`Auto.yml` (a scheduled auto-commit job that refreshes `.github/Update.md`),
`GitHub.yml` (issue and pull-request assignment) and `Dependabot.yml`
(dependabot PR approval and auto-merge). The former Rust, JavaScript and Python
workflows were removed; **no build, test, lint or format CI workflow remains**,
and no workflow invokes `Maintain Build`. A green workflow run is not a statement
that the desktop application builds.

The local `FormatCheck` and `MatrixCheck` package scripts remain. `pnpm
MatrixCheck` (or `node Script/CheckCoverageMatrix.mjs`) verifies the coverage
matrix's derived counts; at verification it reported 105 operations across 16
namespace groups. It is not wired into CI and does not verify that a coverage
status matches the implementation. Read [CI/CD Pipeline](/Doc/ci-cd-pipeline)
for the pipeline narrative and [Build Pipeline](/Doc/build-pipeline) for the
stages.

---

## Further Reading

- [Quickstart](/Doc/quickstart) - Concise build reference with minimal setup
- [Configuration](/Doc/configuration) - Complete environment variable reference and build cache defaults
- [CI/CD Pipeline](/Doc/ci-cd-pipeline) - Pipeline stages and automation
- [Build Matrix](/Doc/build-matrix) - Environment-file cascade, profiles and per-element reference
- [Build Pipeline](/Doc/build-pipeline) - Stages, generated Cargo config and artifact layout
- [Reactor and Proactor](/Doc/reactor) - Opt-in Rust execution cores and the `Reactor` flavor
- [Substrate](/Doc/substrate) - Shared domain-neutral Rust layer
- [Reactor Build](/Doc/reactor-build) - Build-script gate, caches and timings
- [Deep Dives](/Doc/deep-dive-sky) - Component architecture details
- [`Documentation/GitHub/BuildMatrix.md`](/Doc/build-matrix) -
  Full build variant matrix
- [`Documentation/GitHub/Workflow/`](/Doc/workflow-overview) - Detailed
  component interaction workflows

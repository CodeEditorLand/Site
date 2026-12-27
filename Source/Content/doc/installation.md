---
title: "Installation"
section: "Start"
order: 3
description:
    "System requirements, submodule clone instructions, build profiles, artifact
    paths, macOS code signing, and environment setup for building Land from
    source."
---

[Land](https://github.com/CodeEditorLand/Land) is source-build only. There are no public signed installer packages.
Building from source is the single supported path today. The build is
**one `Maintain Build` invocation**: Maintain resolves the route and flavor,
compiles the vendored VS Code source with Rest Server's OXC path, and assembles
the native and TypeScript layers into the Tauri application.

---

## The Path 🧭

Five actions, in this order. A later step does not work if an earlier one was
skipped.

1. **Install the toolchain** - Rust through `rustup` (workspace MSRV `1.85.0`,
   nightly pinned by `rust-toolchain.toml`), Node.js 24 through `nvm`, and the
   pinned `pnpm@12.30.1`.
2. **Clone Land and its elements** - the main repository first, then each
   element individually on its `Current` branch.
3. **Pin the VS Code Editor submodule** - check out the expected `Parent/main`
   commit. Maintain's Rest Server compiles that source with OXC during the
   build; no `npm install` or `npm run compile` is required in the submodule.
4. **Build the Land application** - one `Maintain Build --Profile <name>`
   invocation (or `--Variant <name>` / `--Flavor <name>`).
5. **Launch the binary** - from `Element/Mountain/Target/<level>/`, or start
   the development server with `Maintain Run --Profile <name>`.

**What you should see:** after step 4 the build finishes and writes the binary
and bundles under `Element/Mountain/Target/<level>/`, the compiled VS Code tree
under `Element/Rest/Target/Microsoft/VSCode/`, and the element artifacts
described under Artifact Paths below. After step 5 the editor window opens; if
the workbench stays blank instead of rendering, see
[Troubleshooting](/Doc/troubleshooting).

---

## System Requirements 💻

| Requirement      | Minimum       | Notes                                                                                                                                            |
| ---------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Operating system | macOS 12+     | Primary platform. Windows and Linux in progress.                                                                                                 |
| Rust             | 1.85.0 (MSRV) | `Cargo.toml` declares `rust-version = "1.85"`. Install via [rustup.rs](https://rustup.rs/). Edition 2024.                                        |
| Node.js          | 24            | Required for the TypeScript Elements and the Editor's own tooling. Root `.nvmrc` pins `24.22.3`; the Editor submodule's `.nvmrc` pins `24.23.0`. |
| pnpm             | `12.30.1`     | Pinned by the root `package.json` `packageManager` field. Install globally, for example `npm install -g pnpm@12.30.1`.                           |
| Git              | Any recent    | Git LFS required: `git lfs install`.                                                                                                             |
| Disk space       | ~10 GB        | VS Code source (~2 GB), Rust build cache (~4 GB), Node modules (~2 GB), build artifacts (~1 GB).                                                 |
| RAM              | 8 GB minimum  | 16 GB recommended for parallel Rust compilation.                                                                                                 |

Two Rust numbers matter and they are not the same number. `Cargo.toml` declares
the minimum supported Rust version (`1.85`); [`Land/rust-toolchain.toml`](https://github.com/CodeEditorLand/Land/tree/Current/rust-toolchain.toml)
pins the channel the workspace is actually built with, which is `nightly`, with
`rustfmt`, `clippy`, `rust-src`, `rust-analyzer`, `miri`, `llvm-tools` and
`rust-docs`, plus the project's Apple, Android and wasm targets. Inside the
repository `rustup` honours that file, so installing a `stable` default does
not change what the build uses. The pin must not be raised without auditing the
`[patch.crates-io]` redirects in [`Cargo.toml`](https://github.com/CodeEditorLand/Land/tree/Current/Cargo.toml), which are version-sensitive.

---

## Prerequisites Installation 📦

```sh
# Install the Rust toolchain (rust-toolchain.toml selects nightly inside Land)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install Node.js 24 via nvm
nvm install 24 && nvm use 24

# Install the pinned pnpm
npm install -g pnpm@12.30.1

# Skip large test binaries when running the Editor submodule's own npm install
# (not needed for compilation, and Maintain Build does not run that install)
echo 'export ELECTRON_SKIP_BINARY_DOWNLOAD=1' >> ~/.zshrc
echo 'export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1' >> ~/.zshrc
source ~/.zshrc
```

> [!NOTE] Node.js 24 is required for the TypeScript Elements and the VS Code
> Editor submodule's own tooling. The skip flags only matter if you run
> `npm install` inside the Editor submodule directly.

---

## Repository Clone 📥

> [!WARNING] Never run `git clone --recurse-submodules`. Submodules are on
> independent branches. Recursive cloning pulls the wrong commits.

Each element is a separate Git repository cloned into `Element/<Name>/` inside
the [Land](https://github.com/CodeEditorLand/Land) repository root. Clone the main repo first, then each element
individually on the `Current` branch.

The table below is the clone checklist, not the element catalogue: it lists
every repository the workspace needs, including the two newest Elements,
`Exchange` and `Water`. `Output` is no longer an Element; Rest owns the
compiled VS Code tree. The shared `Substrate/*` crates live in the Land
repository itself. The reader-facing element set documented under
[Project Structure](/Doc/project-structure) is a different list with a different
job.

```sh
git clone https://github.com/CodeEditorLand/Land.git
cd Land
```

### Element Repository Table

| Element                                                | Repository                         | Path in Land repo                                                                                           |
| ------------------------------------------------------ | ---------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [Common](https://github.com/CodeEditorLand/Common)     | github.com/CodeEditorLand/Common   | [`Element/Common`](https://github.com/CodeEditorLand/Common/tree/Current)                                   |
| [Cache](https://github.com/CodeEditorLand/Cache)       | github.com/CodeEditorLand/Cache    | [`Element/Cache`](https://github.com/CodeEditorLand/Cache/tree/Current)                                     |
| [Echo](https://github.com/CodeEditorLand/Echo)         | github.com/CodeEditorLand/Echo     | [`Element/Echo`](https://github.com/CodeEditorLand/Echo/tree/Current)                                       |
| [Exchange](https://github.com/CodeEditorLand/Exchange) | github.com/CodeEditorLand/Exchange | [`Element/Exchange`](https://github.com/CodeEditorLand/Exchange/tree/Current)                               |
| [Vine](https://github.com/CodeEditorLand/Vine)         | github.com/CodeEditorLand/Vine     | [`Element/Vine`](https://github.com/CodeEditorLand/Vine/tree/Current)                                       |
| [Mountain](https://github.com/CodeEditorLand/Mountain) | github.com/CodeEditorLand/Mountain | [`Element/Mountain`](https://github.com/CodeEditorLand/Mountain/tree/Current)                               |
| [Cocoon](https://github.com/CodeEditorLand/Cocoon)     | github.com/CodeEditorLand/Cocoon   | [`Element/Cocoon`](https://github.com/CodeEditorLand/Cocoon/tree/Current)                                   |
| [Wind](https://github.com/CodeEditorLand/Wind)         | github.com/CodeEditorLand/Wind     | [`Element/Wind`](https://github.com/CodeEditorLand/Wind/tree/Current)                                       |
| [Sky](https://github.com/CodeEditorLand/Sky)           | github.com/CodeEditorLand/Sky      | [`Element/Sky`](https://github.com/CodeEditorLand/Sky/tree/Current)                                         |
| [Water](https://github.com/CodeEditorLand/Water)       | github.com/CodeEditorLand/Water    | [`Element/Water`](https://github.com/CodeEditorLand/Water/tree/Current)                                     |
| [Rest](https://github.com/CodeEditorLand/Rest)         | github.com/CodeEditorLand/Rest     | [`Element/Rest`](https://github.com/CodeEditorLand/Rest/tree/Current)                                       |
| [Worker](https://github.com/CodeEditorLand/Worker)     | github.com/CodeEditorLand/Worker   | [`Element/Worker`](https://github.com/CodeEditorLand/Worker/tree/Current)                                   |
| [Mist](https://github.com/CodeEditorLand/Mist)         | github.com/CodeEditorLand/Mist     | [`Element/Mist`](https://github.com/CodeEditorLand/Mist/tree/Current)                                       |
| [Maintain](https://github.com/CodeEditorLand/Maintain) | github.com/CodeEditorLand/Maintain | [`Element/Maintain`](https://github.com/CodeEditorLand/Maintain/tree/Current)                               |
| [Air](https://github.com/CodeEditorLand/Air)           | github.com/CodeEditorLand/Air      | [`Element/Air`](https://github.com/CodeEditorLand/Air/tree/Current)                                         |
| [SideCar](https://github.com/CodeEditorLand/SideCar)   | github.com/CodeEditorLand/SideCar  | [`Element/SideCar`](https://github.com/CodeEditorLand/SideCar/tree/Current)                                 |
| [Grove](https://github.com/CodeEditorLand/Grove)       | github.com/CodeEditorLand/Grove    | [`Element/Grove`](https://github.com/CodeEditorLand/Grove/tree/Current)                                     |
| Editor                                                 | github.com/CodeEditorLand/Editor   | [`Dependency/Microsoft/Dependency/Editor`](https://github.com/DependencyCodeEditorLand/Editor/tree/Current) |

After cloning each element, check out its `Current` branch:

```sh
git -C Element/Mountain checkout Current
```

Repeat for every element. The repository is usable only when every element is on
the `Current` branch at a compatible commit. The checked-out Element tree can be
ahead of the gitlink recorded by the Land root pin; describe the checked-out
source tree when diagnosing, not the older pinned pointer.

---

## Step 1 - Compile VS Code Source 🔨

The Editor submodule is read as **source**, not built with npm. `Maintain Build`
runs `Rest Server`, which compiles
`Dependency/Microsoft/Dependency/Editor/src` with OXC in one process and places
the result at `Element/Rest/Target/Microsoft/VSCode/`. The same verb runs the
extension phases (`Extension::Packages`, `Extension::Manifest`,
`Extension::Compile`). There is no `npm install`, no `npm run compile`, and no
separate `compile-extensions-build` step.

Pin the submodule before building:

```sh
cd Land
cd Dependency/Microsoft/Dependency/Editor
git fetch --all
git reset --hard Parent/main
git clean -dfx
cd ../../..
```

> The Editor submodule uses **npm**, not pnpm, when you run its own tooling. The
> Land build does not run that install; the workspace itself uses pnpm, pinned
> to `12.30.1` in the root `package.json`.

**What you should see:** after the build in Step 2, the compiled platform tree
exists at `Element/Rest/Target/Microsoft/VSCode/out/vs`, with `extensions/`,
`extensions.manifest.json`, `product.json`, `package.json`, runtime
`node_modules`, `node_modules.asar` and `serve.js` beside it. Without that tree
Cocoon and Sky cannot locate the platform code.

---

## Step 2 - Build Land Application 🔧

```sh
cd Land
Maintain Build --Profile debug-mountain
```

`Maintain` is the Rust CLI in `Element/Maintain`; the old `Maintain/Debug/Build.sh`
and `Maintain/Release/Build.sh` scripts no longer exist. `Maintain Build` is the
single build entry point. It resolves the requested route, variant, profile and
flavor, then compiles Wind, runs Rest Server, compiles Cocoon when the route
spawns the extension host, builds Sky pages, builds Mountain, and packages the
Tauri application. `Maintain Build --help` prints the flag list;
`Maintain Build ListProfiles`, `ShowProfile <profile>`, `ValidateProfile
<profile>`, `Resolve --Profile <profile>` and `--DryRun` inspect without
building.

The current catalog contains **48 base route profiles** (39 entries from
Mountain's route table plus nine configured extras) mapped onto **23 route
presets**. Every base profile also has a separate generated **`-reactor`
variation**, so the generator covers **96 generated builds** (48 base + 48
`-reactor`). The same catalog has **10 shell variants**, **6 flavor entries**
(Default plus five overlays) and **7 icon variants**.

- `--Profile <name>` selects a route profile: one of the 48 base names or its
  `<name>-reactor` variation.
- `--Variant <name>` selects one of the 10 shell variants (`Browser`,
  `BrowserProxy`, `Electron`, `Mountain`, `Node`, `Bundled/Browser`,
  `Bundled/Electron`, `Bundled/Sessions`, `Bundled/Workbench`,
  `Mountain/WebviewHost`), or a flavor expression joined by `+`.
- `--Flavor <name>` composes overlays (`RustOnly`, `NodeFirst`, `Full`,
  `Bundled`, `Reactor`). `RustOnly`, `NodeFirst` and `Full` are mutually
  exclusive tier flavors; `Bundled` is a packaging overlay; `Reactor` is a
  feature overlay.
- `--Env KEY=VALUE` overrides an environment variable and is repeatable;
  `--DryRun` prints the resolved configuration and builds nothing.

### Dev-Compiler Route Profiles (Cargo `dev`)

| Profile                   | Preset          | Shell variant       | Default flavor     | Icon      |
| ------------------------- | --------------- | ------------------- | ------------------ | --------- |
| `bundler-preparation`     | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled` | Bundled   |
| `debug`                   | `Sidecar`       | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-browser-bundled`   | `WorkerBrowser` | `Bundled/Browser`   | `Full` + `Bundled` | Bundled   |
| `debug-bundled`           | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled` | Bundled   |
| `debug-bundled-all`       | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled` | Bundled   |
| `debug-electron`          | `Electron`      | `Electron`          | `Full`             | Full      |
| `debug-electron-bundled`  | `Electron`      | `Electron`          | `Full`             | Full      |
| `debug-embedded`          | `Embedded`      | `Bundled/Workbench` | `Full` + `Bundled` | Embedded  |
| `debug-grove`             | `Grove`         | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-grove-web`         | `GroveWeb`      | `Bundled/Browser`   | `Full` + `Bundled` | Bundled   |
| `debug-headless`          | `Headless`      | `Node`              | `NodeFirst`        | NodeFirst |
| `debug-ipc`               | `IPC`           | `Bundled/Workbench` | `Full` + `Bundled` | Bundled   |
| `debug-minimal`           | `Minimal`       | `Bundled/Workbench` | `Full` + `Bundled` | Embedded  |
| `debug-mountain`          | `Sidecar`       | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-remote`            | `Remote`        | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-server`            | `Server`        | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-server-node`       | `ServerNode`    | `Node`              | `NodeFirst`        | NodeFirst |
| `debug-sessions-bundled`  | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled` | Bundled   |
| `debug-sidecar`           | `Sidecar`       | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-sky`               | `Sky`           | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-static`            | `Static`        | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-vine-grpc`         | `VineGRPC`      | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-vine-grpc-web`     | `VineGRPCWeb`   | `Mountain`          | `RustOnly`         | RustOnly  |
| `debug-workbench-bundled` | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled` | Bundled   |
| `debug-worker`            | `Worker`        | `Mountain`          | `RustOnly`         | RustOnly  |

### Release-Compiler Route Profiles (Cargo `release`)

| Profile                  | Preset          | Shell variant       | Default flavor       | Icon      |
| ------------------------ | --------------- | ------------------- | -------------------- | --------- |
| `oxc-bundle`             | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled`   | Bundled   |
| `production`             | `Sidecar`       | `Mountain`          | `RustOnly`           | RustOnly  |
| `production-bundled`     | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled`   | Bundled   |
| `production-embedded`    | `Embedded`      | `Bundled/Workbench` | `Full` + `Bundled`   | Embedded  |
| `production-grove`       | `Grove`         | `Mountain`          | `RustOnly`           | RustOnly  |
| `production-grove-web`   | `GroveWeb`      | `Bundled/Browser`   | `Full` + `Bundled`   | Bundled   |
| `production-headless`    | `Headless`      | `Node`              | `NodeFirst`          | NodeFirst |
| `production-ipc`         | `IPC`           | `Bundled/Workbench` | `Full` + `Bundled`   | Bundled   |
| `production-minimal`     | `Minimal`       | `Bundled/Workbench` | `Full` + `Bundled`   | Embedded  |
| `production-remote`      | `Remote`        | `Mountain`          | `RustOnly`           | RustOnly  |
| `production-server`      | `Server`        | `Mountain`          | `RustOnly`           | RustOnly  |
| `production-server-node` | `ServerNode`    | `Node`              | `NodeFirst`          | NodeFirst |
| `production-sidecar`     | `Sidecar`       | `Mountain`          | `RustOnly`           | RustOnly  |
| `production-sky`         | `Sky`           | `Mountain`          | `RustOnly`           | RustOnly  |
| `production-worker`      | `Worker`        | `Mountain`          | `RustOnly`           | RustOnly  |
| `release`                | `Sidecar`       | `Mountain`          | `RustOnly`           | RustOnly  |
| `release-embedded`       | `Embedded`      | `Bundled/Workbench` | `Full` + `Bundled`   | Embedded  |
| `release-ipc`            | `IPC`           | `Bundled/Workbench` | `Full` + `Bundled`   | Bundled   |
| `release-minimal`        | `Minimal`       | `Bundled/Workbench` | `Full` + `Bundled`   | Embedded  |
| `release-server`         | `Server`        | `Mountain`          | `RustOnly`           | RustOnly  |
| `release-sidecar`        | `Sidecar`       | `Mountain`          | `RustOnly`           | RustOnly  |
| `swc-bundle`             | `Bundled`       | `Bundled/Workbench` | `Full` + `Bundled`   | Bundled   |
| `web-browser`            | `ServerBrowser` | `Browser`           | Default (no overlay) | Default   |

Every base row above has a generated Reactor variation: append `-reactor` to
the profile name, for example `Maintain Build --Profile debug-electron-reactor`
or `cargo land-debug-electron-reactor`. The 48 base profiles expand to 96
generated builds: 25 dev base routes and 23 release base routes, each with its
`-reactor` sibling (50 dev-compiler and 46 release-compiler generated profiles).
Base profiles stay non-Reactor with their original icons; every `-reactor`
variation prepends `ReactorBackend` to its Cargo features and publishes
`CargoFeatures=ReactorBackend,...` plus `IconVariant=reactor` in its resolved
environment. The `Reactor` flavor is a separate feature overlay that can be
composed with tier and packaging flavors; see [Reactor and Proactor](/Doc/reactor),
[Substrate](/Doc/substrate) and [Reactor Build](/Doc/reactor-build).

### Generated Cargo Config and Aliases

The authored source is `.config/land/profiles.toml` (48 route→compiler-profile
pairings). `Maintain Codegen Profiles` writes the generated snapshot under
`.config/land/generated/`:

- `profiles/<route>.toml` and `profiles/<route>-reactor.toml` — 96 profile
  configs (48 base + 48 Reactor variations);
- `pairings.toml` — 96 pairings;
- `aliases.toml` — 192 Cargo aliases (96 `land-<route>` build aliases plus 96
  `land-check-<route>` check aliases, including the `-reactor` forms).

The root `.cargo/config.toml` optionally includes
`../.config/land/generated/aliases.toml`, so from the Land root:

```sh
cargo land-debug-mountain          # Mountain-only build for the route
cargo land-check-debug-mountain    # Mountain-only check
cargo land-debug-electron-reactor  # Reactor variation of debug-electron
cargo land-check-debug-electron-reactor
```

Each alias runs `cargo --config .config/land/generated/profiles/<route>.toml
build|check -p Mountain --features …`. Aliases never invoke `Maintain.exe` and
do not run Wind/Rest/Cocoon/Sky/sidecar staging or Tauri packaging; the full
application pipeline remains `Maintain Build`. Do not add `--profile` to an
alias invocation — it overrides only the compiler settings while keeping the
generated environment. Shell variables win over generated `[env]` unless
forced, so a one-off `TierStorage=Node cargo land-debug-electron` works while a
stale shell export can silently win. Regenerate after changing `.env.Land*`,
the route table or `.vscode/land-config.json`; `Maintain Codegen Profiles
--Check` is the currency gate. The generated headers still say "Maintain
Template"; the actual generator verb is `Maintain Codegen Profiles`.

**What you should see:** `Maintain Build` finishing the stages and the artifacts
appearing under `Element/Mountain/Target/<level>/` and
`Element/Rest/Target/Microsoft/VSCode/` — the exact tree is listed under
Artifact Paths below. Signing, notarization and the updater manifest are
separate `Maintain Script` operations; `Maintain Build` does not re-sign the
bundle automatically.

---

## Running After Build ▶️

```sh
# Launch the binary directly (macOS/Linux; use Mountain.exe on Windows)
./Element/Mountain/Target/debug/Mountain

# Or start the development server through Maintain Run
Maintain Run --Profile debug-mountain
```

`Maintain Build` has no run flag. `Maintain Run --Profile <name>` starts the
development server against an existing build; it accepts `--HotReload` (default
`true`), `--Watch` (default `true`) and `--LiveReloadPort` (default `3001`), and
shares the profile flags `--Profile`, `--Config`, `--Workbench`, `--NodeVersion`,
`--Environment`, `--Dependency`, `--Env`, `--DryRun`, `--Verbose` and
`--MergeEnv`. `Maintain Run` does not accept `--Variant` or `--Flavor`.

---

## Artifact Paths 📁

After a successful build, artifacts are written inside the `Element/` tree and
the shared Cargo target directory. Nothing is installed system-wide.

```
Land/
  Target/                                # shared Cargo workspace target-dir
  Element/
    Mountain/Target/<level>/
      Mountain                           # Native Tauri binary (Mountain.exe on Windows)
      bundle/macos/                      # macOS .app bundle (named by product identity)
      extensions.manifest.json           # extension manifest derived by Rest Server
      frontend/                          # materialized Sky/Rest frontend for Tauri
    Rest/Target/Microsoft/VSCode/        # compiled VS Code tree:
                                         # out/vs, extensions/, extensions.manifest.json,
                                         # product.json, package.json, node_modules,
                                         # node_modules.asar, serve.js
    Cocoon/Target/
      Bootstrap/Implementation/Cocoon/Main.js  # extension host bundle
      **/                                # unminified per-file dev tree
    Sky/Target/Static/
      Application/                       # workbench assets materialized from Rest
      Bundled/<Variant>/                 # pre-bundled workbench for bundled routes
    Wind/Target/                         # compiled Wind modules
    Worker/Target/                       # compiled service worker
    Air/Target/                          # background daemon build output
```

`<level>` is `debug` for the `dev` compiler profile and `release` for
production/release profiles. Every route profile in the same compiler profile
writes to that level; the route changes the Cargo features, environment and
Sky assets, not the level directory. The `.app` bundle takes the product
identity resolved from the environment (`ProductNameLong` and `ProductFlavor`),
so it is not always literally `Mountain.app` — read the name the build printed.

> [!IMPORTANT] Never edit files under any `Target/` directory. These are build
> outputs. Source lives in `Public/`, `Source/` or `Configuration/` within each
> element. Edits to `Target/` are overwritten on the next build.

---

## macOS Code Signing 🖊️

`Maintain Build` produces the platform bundles but does **not** call signing,
notarization or the updater automatically. Those are separate `Maintain Script`
operations on the host that owns the signing material:

```sh
BundleLevel=debug Maintain Script Sign
```

`Maintain Script Sign` strips macOS quarantine bits with `xattr -cr`, then
re-signs with `codesign --force --deep --sign -` and the entitlements from
`Element/Mountain/Entitlements.plist`. It reads `BundleLevel` (`debug` or
`release`, default `debug`), `CopyToDesktop` and `MountainDir` (default
`Element/Mountain`). `Maintain Script Notarize` and `Maintain Script Updater`
are the other distribution steps; see the [Build Pipeline](/Doc/build-pipeline)
and [Troubleshooting](/Doc/troubleshooting) for details.

Tauri's [`tauri.conf.json`](https://github.com/CodeEditorLand/Mountain/tree/Current/tauri.conf.json) and the [`Entitlements.plist`](https://github.com/CodeEditorLand/Mountain/tree/Current/Entitlements.plist) file are the single
sources of truth for what the FIDDEE binary is permitted to do on macOS --
hardened runtime, keychain access, and network client capability -- without a
separate Xcode project.

---

## Quick Troubleshooting ⚠️

| Symptom                      | Fix                                                                                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm install` stalls         | Only relevant if running the Editor submodule's own npm install: set `ELECTRON_SKIP_BINARY_DOWNLOAD=1` and `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` |
| Playwright lockfile error    | `rm -rf ~/Library/Caches/ms-playwright/__dirlock`                                                                                               |
| App crashes on macOS         | `BundleLevel=debug Maintain Script Sign`                                                                                                        |
| Compilation errors in Editor | Pin the submodule (`git fetch --all && git reset --hard Parent/main && git clean -dfx`), then rebuild with `Maintain Build --Profile <name>`    |
| Rust toolchain mismatch      | Check [`Land/rust-toolchain.toml`](https://github.com/CodeEditorLand/Land/tree/Current/rust-toolchain.toml) and `rustc --version`               |
| `Unknown profile`            | `Maintain Build ListProfiles`, then `Maintain Build ShowProfile <profile>`; use `-reactor` for the generated Reactor variation                  |
| Generated config stale       | `Maintain Codegen Profiles --Check`, then regenerate with `Maintain Codegen Profiles`                                                           |
| `git submodule` issues       | Never use `--recursive`. Clone each element individually on `Current`.                                                                          |

---

## Related Documentation 🔗

- [Quickstart](/Doc/quickstart) - concise build reference
- [Getting Started](/Doc/getting-started) - full
  step-by-step guide with detailed troubleshooting
- [Configuration](/Doc/configuration) - environment variable
  system, tier resolution, and build cache defaults
- [Build Pipeline](/Doc/build-pipeline) - stages, profiles, generated Cargo config and artifact layout
- [Build Matrix](/Doc/build-matrix) - environment-file cascade and per-Element reference
- [Reactor and Proactor](/Doc/reactor) - opt-in Rust execution cores and the `Reactor` flavor
- [Substrate](/Doc/substrate) - shared domain-neutral Rust layer
- [Reactor Build](/Doc/reactor-build) - build-script gate, caches and timings
- [Project Structure](/Doc/project-structure) - element
  layout and naming conventions

## Funding 💎

[Land](https://github.com/CodeEditorLand/Land)'s development is funded by the **NLnet NGI0 Commons Fund**, a European
initiative supporting open-source infrastructure. The project is maintained by
**[PlayForm](https://PlayForm.Cloud)** (Sofia, Bulgaria) as a non-profit effort. All code is dedicated to
the public domain under CC0 - no CLA required, no copyright assignment, no
restrictions on use.

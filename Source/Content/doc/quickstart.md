---
title: "Quickstart"
section: "Guide"
order: 2
description:
    "Concise build reference for Land from source - prerequisites, one-command
    build flow, common profiles, and development environment setup."
---

A minimal build reference for developers who already know their way around the
repository and just need the commands. It assumes the Land repository and its
element submodules are already cloned on their `Current` branches - the clone
itself is [Installation](/Doc/installation)'s job.

---

## The Path 🧭

Four actions, in this order.

1. **Install the tools** - `rustup`, Node.js 24, `pnpm@12.30.1`, and the two skip
   flags if you run the Editor's own npm install.
2. **Pin the VS Code Editor submodule** - check out `Parent/main`; no npm build
   is needed there.
3. **Build the Land application** - one `Maintain Build --Profile <name>` call.
4. **Run it** - launch the binary, or start `Maintain Run --Profile <name>`.

**What you should see:** `Maintain Build` writes the binary and bundle under
`Element/Mountain/Target/<level>/`, and the launched editor opens with the
workbench rendered. A blank workbench means the extension host did not connect

- see [Troubleshooting](/Doc/troubleshooting) and
  [First Launch Checkpoints](/Doc/first-launch-checkpoints).

---

## Prerequisites

```sh
# Install tools
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
nvm install 24 && nvm use 24
npm install -g pnpm@12.30.1

# Skip large test binaries (only needed if you run the Editor's own npm install)
echo 'export ELECTRON_SKIP_BINARY_DOWNLOAD=1' >> ~/.zshrc
echo 'export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1' >> ~/.zshrc
source ~/.zshrc
```

The workspace `rust-version` is `1.85`; `rust-toolchain.toml` pins the nightly
channel and its components. Node 24 is pinned at `24.22.3` in the root `.nvmrc`
and `24.23.0` in the Editor submodule's `.nvmrc`. pnpm is pinned to `12.30.1` in
the root `packageManager`.

---

## Step 1: Pin the VS Code Source

Run this **inside the Editor submodule**, from the repository root. The
submodule is a fork checkout with its own remotes; `Parent` is the upstream
remote the build expects.

```sh
cd Dependency/Microsoft/Dependency/Editor
git fetch --all
git reset --hard Parent/main
git clean -dfx
cd ../../..
```

`Maintain Build`'s Rest Server compiles `Dependency/Microsoft/Dependency/Editor/src`
with OXC into `Element/Rest/Target/Microsoft/VSCode/`. There is no
`npm install`, `npm run compile` or `compile-extensions-build` step in the Land
build.

> [!WARNING]
> `git reset --hard Parent/main` discards every local commit on the submodule's
> checked-out branch, and `git clean -dfx` deletes every untracked file in the
> submodule - patches, scratch scripts, local build hacks. Both are correct for a
> disposable compile checkout and destructive on one you have edited. If you have
> work in the Editor submodule, skip those two lines and read
> [Getting Started](/Doc/getting-started) for the guarded path.

> The Editor submodule uses **npm**, not pnpm, when you run its own tooling.

---

## Step 2: Build Land Application

From the repository root:

```sh
Maintain Build --Profile debug-mountain            # daily development, Sidecar preset
Maintain Build --Profile debug-electron-bundled    # Electron workbench
Maintain Build --Profile production                # production route, release compiler profile
Maintain Build --Variant Mountain                  # shell variant selection
```

`Maintain Build` is the Rust CLI in `Element/Maintain`; there are no
`Maintain/Debug/Build.sh` or `Maintain/Release/Build.sh` scripts. It resolves
the route, compiles Wind, runs Rest Server, compiles Cocoon when the route
spawns the extension host, builds Sky pages, builds Mountain and packages the
Tauri application.

**What you should see:** `Maintain Build` finishing and the artifacts landing
under `Element/Mountain/Target/<level>/` and
`Element/Rest/Target/Microsoft/VSCode/`. Signing is a separate
`Maintain Script Sign` operation and is not run automatically by the build.

The current catalog has **48 base route profiles** mapped onto **23 presets**,
plus a generated **`-reactor` variation** for each: **96 generated builds** in
total (48 base + 48 `-reactor`). There are **10 shell variants**, **6 flavor
entries** (Default plus `RustOnly`, `NodeFirst`, `Full`, `Bundled`, `Reactor`)
and **7 icon variants**. `--Variant` selects a shell or flavor expression;
`--Flavor` composes overlays with `+`; `--Profile` selects a route profile or
its `-reactor` variation. `Maintain Build --DryRun --Profile <name>` prints the
resolved configuration without building.

### Generated Cargo Aliases

The authored pairing source is `.config/land/profiles.toml`. `Maintain Codegen
Profiles` writes `.config/land/generated/profiles/*.toml` (96 configs),
`pairings.toml` (96 pairings) and `aliases.toml` (192 aliases: 96 `land-*`
build plus 96 `land-check-*` check aliases). The root `.cargo/config.toml`
optionally includes that alias table:

```sh
cargo land-debug-mountain            # Mountain-only build; no Tauri packaging
cargo land-check-debug-mountain      # Mountain-only check
cargo land-debug-mountain-reactor    # Reactor variation (features start ReactorBackend)
cargo land-check-debug-mountain-reactor
```

Aliases never invoke `Maintain.exe` and do not build Wind/Rest/Cocoon/Sky or
package the app; use `Maintain Build` for the full pipeline. Do not add
`--profile` to an alias invocation. Shell variables win over generated `[env]`,
so `TierStorage=Node cargo land-debug-electron` works but a stale shell export
can silently win. Regenerate after changing `.env.Land*`, the route table or
`.vscode/land-config.json`; `Maintain Codegen Profiles --Check` verifies
currency.

### Common Profiles

| Profile                  | Preset          | Shell / workbench                  | When to use                                         |
| :----------------------- | :-------------- | :--------------------------------- | :-------------------------------------------------- |
| `debug-mountain`         | `Sidecar`       | `Mountain` / RustOnly              | Daily development (recommended default)             |
| `debug`                  | `Sidecar`       | `Mountain` / RustOnly              | Debug build with the standard route                 |
| `debug-electron-bundled` | `Electron`      | `Electron` / Full                  | Electron workbench with the full feature flavor     |
| `debug-bundled`          | `Bundled`       | `Bundled/Workbench` / Full+Bundled | Bundled Vite/Astro workbench debug build            |
| `debug-headless`         | `Headless`      | `Node` / NodeFirst                 | Node-first extension-host route with no workbench   |
| `debug-minimal`          | `Minimal`       | `Bundled/Workbench` / Full+Bundled | Embedded/minimal route with the Embedded icon       |
| `debug-grove`            | `Grove`         | `Mountain` / RustOnly              | Grove Rust/WASM extension-host route                |
| `production`             | `Sidecar`       | `Mountain` / RustOnly              | Default production route (release compiler profile) |
| `production-bundled`     | `Bundled`       | `Bundled/Workbench` / Full+Bundled | Production bundled workbench                        |
| `production-server-node` | `ServerNode`    | `Node` / NodeFirst                 | Node server route                                   |
| `release`                | `Sidecar`       | `Mountain` / RustOnly              | Release route                                       |
| `web-browser`            | `ServerBrowser` | `Browser` / Default                | Browser deployment without Tauri packaging          |

Every row also exists as `<profile>-reactor` (for example
`debug-mountain-reactor`), which enables `ReactorBackend` and resolves the
`reactor` icon. The `Reactor` flavor is a separate feature overlay:
`Maintain Build --Variant Mountain --Flavor RustOnly+Reactor --Profile
debug-mountain` or `Maintain Build --Profile debug-bundled --Env
CargoFeatures=ReactorBackend`. Reactor runtime is opt-in and feature-gated;
`LAND_REACTOR_BUILD` (default on) is only a build-cache/timing switch and does
not enable the runtime. See [Reactor and Proactor](/Doc/reactor),
[Substrate](/Doc/substrate) and [Reactor Build](/Doc/reactor-build).

The full 48-row route table is in
[Installation](/Doc/installation#step-2---build-land-application); the
environment cascade is in [Build Matrix](/Doc/build-matrix) and the stage detail
in [Build Pipeline](/Doc/build-pipeline).

---

## Run After Build

```sh
# Launch the binary directly (Mountain.exe on Windows)
./Element/Mountain/Target/debug/Mountain

# Or start the development server (Build has no run flag)
Maintain Run --Profile debug-mountain
```

`Maintain Run` accepts `--HotReload` (default true), `--Watch` (default true),
`--LiveReloadPort` (default `3001`) and the shared profile flags. It does not
accept `--Variant` or `--Flavor`.

---

## Quick Troubleshooting

| Symptom                      | Fix                                                                                                                             |
| :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `npm install` stalls         | Only for the Editor's own npm install: set `ELECTRON_SKIP_BINARY_DOWNLOAD=1` and `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`           |
| Playwright lockfile error    | `rm -rf ~/Library/Caches/ms-playwright/__dirlock`                                                                               |
| App crashes on macOS         | `BundleLevel=debug Maintain Script Sign` (signing is not automatic)                                                             |
| Compilation errors in Editor | Pin/clean the submodule, then rebuild with `Maintain Build --Profile <name>`                                                    |
| `Unknown profile`            | `Maintain Build ListProfiles` and `Maintain Build ShowProfile <profile>`; append `-reactor` for the generated Reactor variation |
| Generated config stale       | `Maintain Codegen Profiles --Check`, then `Maintain Codegen Profiles`                                                           |

---

## Further Reading

- [Getting Started](/Doc/getting-started) - Full step-by-step guide with
  troubleshooting
- [Configuration](/Doc/configuration) - Complete environment variable reference
  and build cache defaults
- [Build Matrix](/Doc/build-matrix) - Environment-file cascade and per-Element reference
- [Build Pipeline](/Doc/build-pipeline) - Stages, profiles and generated Cargo config
- [Reactor and Proactor](/Doc/reactor) - Opt-in execution cores and flavor
- [Substrate](/Doc/substrate) - Shared domain-neutral Rust layer
- [Reactor Build](/Doc/reactor-build) - Build-script gate, caches and timings

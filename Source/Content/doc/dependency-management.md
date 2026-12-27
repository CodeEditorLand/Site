---
title: "Dependency Management"
section: "Development"
order: 2
description:
    "How to manage JavaScript and Rust dependencies in the Land monorepo,
    including pnpm workspace protocol, Cargo patch redirects, and submodule
    updates."
---

[Land](https://github.com/CodeEditorLand/Land) is a monorepo with two parallel dependency graphs: a **pnpm workspace** for
all TypeScript elements and a **Cargo workspace** for all Rust elements. Each
element is also a Git submodule with its own repository, so dependency changes
require following the correct per-submodule workflow. The rules
and procedures for both dependency graphs are as follows.

Each graph has its own manifest, shared file, and command:

| Graph           | Scope                                         | Manifest per element | Shared file                                                                          | Command                                  |
| --------------- | --------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------- |
| pnpm workspace  | All TypeScript elements                       | `package.json`       | `pnpm-lock.yaml`                                                                     | `pnpm install` from the repo root        |
| Cargo workspace | All Rust elements and shared Substrate crates | `Cargo.toml`         | workspace root `Cargo.toml`, which carries the 16 active `[patch.crates-io]` entries | `cargo build -p <element-name>`          |
| npm submodule   | `Dependency/Microsoft/Dependency/Editor` only | `package.json`       | `package-lock.json`, `.npmrc`                                                        | `npm install` inside that directory only |

## JavaScript Dependencies (pnpm) 📦

### Workspace Protocol

All cross-element dependencies within the monorepo use the pnpm workspace
protocol:

```json
{
	"dependencies": {
		"@codeeditorland/common": "workspace:*"
	}
}
```

> [!IMPORTANT]
> Never use `npm` or `yarn` to install packages in any [Land](https://github.com/CodeEditorLand/Land) workspace
> package. The repository uses a pnpm content-addressed store. Running
> `npm install` in a workspace package creates a `node_modules` tree that
> conflicts with pnpm's layout and may overwrite workspace symlinks.

### Adding a New JavaScript Dependency

1. `cd` into the element's directory (e.g., [`Element/Wind`](https://github.com/CodeEditorLand/Wind/tree/Current)).
2. Run `pnpm add <package-name>` for a runtime dependency, or
   `pnpm add -D <package-name>` for a dev dependency.
3. Verify the entry in `package.json` is correct, then run `pnpm install` from
   the repo root to update the lockfile.
4. Stage `package.json` and `pnpm-lock.yaml` by name - never `git add .`.

### VS Code Editor Submodule

The VS Code source in [`Dependency/Microsoft/Dependency/Editor`](https://github.com/DependencyCodeEditorLand/Editor/tree/Current) uses **npm**, not
pnpm. Its `package-lock.json` and `.npmrc` are npm-native. When updating
dependencies in that submodule, use `npm install` inside that directory only.
See [Building Land](/Doc/getting-started) for the full
Node 24 compile steps.

## Rust Dependencies (Cargo) 🦀

### Adding a New Rust Dependency

1. Edit the `Cargo.toml` of the specific element (e.g.,
   [`Element/Mountain/Cargo.toml`](https://github.com/CodeEditorLand/Mountain/tree/Current/Cargo.toml)), not the workspace root.
2. Add the dependency under `[dependencies]` with an explicit version.
3. If the crate requires a fork or a pinned unreleased commit, add a
   `[patch.crates-io]` entry in the workspace root [`Cargo.toml`](https://github.com/CodeEditorLand/Land/tree/Current/Cargo.toml).
4. Run `cargo build -p <element-name>` to verify it compiles. Do not run a full
   workspace build unless needed - the [Maintain](https://github.com/CodeEditorLand/Maintain) crate does not require
   rebuilding when only source files change.

### The 16 Active `[patch.crates-io]` Redirects

The workspace [`Cargo.toml`](https://github.com/CodeEditorLand/Land/tree/Current/Cargo.toml) contains 16 active `[patch.crates-io]` entries at HEAD.
Every one redirects a Tauri-ecosystem crate to a vendored tree under
`Dependency/Tauri/Dependency/`, pinned to an exact version:

| Group                     | Crates                                                                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tauri crates              | `tauri`, `tauri-build`, `tauri-codegen`, `tauri-macros`, `tauri-plugin`, `tauri-runtime`, `tauri-runtime-wry`, `tauri-utils`                           |
| Tauri plugins             | `tauri-plugin-dialog`, `tauri-plugin-fs`, `tauri-plugin-localhost`, `tauri-plugin-log` (under `Dependency/Tauri/Dependency/PluginsWorkspace/plugins/`) |
| Standalone window/webview | `wry`, `tao`, `tao-macros`, `muda` (under `Dependency/Tauri/Dependency/`)                                                                              |

The reason is the vendored tree itself: the desktop shell compiles against the
sources in `Dependency/`, not against whatever crates.io publishes, and the
`version = "=X.Y.Z"` on each line is the exact release that tree corresponds to.
A patch entry that names a different crate is a change of policy, not a routine
addition.

> [!WARNING]
> Do not remove `[patch.crates-io]` entries without verifying that the
> upstream crate now contains the required change. Removing a patch that is
> still needed causes either a compile error or a silent runtime regression.

When a new patch is needed, add it to the workspace root [`Cargo.toml`](https://github.com/CodeEditorLand/Land/tree/Current/Cargo.toml) under
`[patch.crates-io]` in the same shape every existing entry uses - a pinned
version plus the vendored path, never a branch specifier:

```toml
[patch.crates-io]
some-crate = { version = "=1.2.3", path = "Dependency/<Vendor>/Dependency/some-crate" }
```

## Submodule Update Workflow 🔄

Each element under `Land/Element/` is a separate Git submodule with its own
repository and branch. **Never** use `git submodule update --recursive`.

### Updating a Single Element Submodule

```sh
cd Element/Mountain
git fetch --all
git reset --hard origin/Current
```

`git reset --hard` discards every uncommitted change in that submodule, and a
`git clean -dfx` (used in the VS Code submodule below) also deletes untracked and
ignored files. Run both only on a submodule whose work is committed or stashed,
never on a tree that holds the only copy of something.

Then return to the repo root and stage the updated gitlink by name:

```sh
git add Element/Mountain
```

> [!WARNING]
> Never run `git add .` at the repo root. This converts submodule
> gitlinks into directory trees, corrupting the index. Always stage submodule
> updates using the explicit path.

### Updating the VS Code Dependency Submodule

The VS Code source submodule at [`Dependency/Microsoft/Dependency/Editor`](https://github.com/DependencyCodeEditorLand/Editor/tree/Current)
requires Node 24 for the compile step. Full update sequence:

```sh
cd Dependency/Microsoft/Dependency/Editor
nvm use 24
git fetch --all
git reset --hard Parent/main
git clean -dfx
export NODE_ENV=development
npm install
npm run compile
npm run compile-extensions-build
```

After the compile succeeds, return to the repo root and stage the gitlink:

```sh
git add Dependency/Microsoft/Dependency/Editor
```

The `compile-extensions-build` step produces the `out-<platform>` directories
consumed by [Rest](https://github.com/CodeEditorLand/Rest), which owns the
compiled VS Code tree and the runtime output consumed by
[Cocoon](https://github.com/CodeEditorLand/Cocoon). Output is no longer an
Element. Skip the step and Cocoon will fail to locate platform code at
runtime.

## Git LFS 📦

[SideCar](https://github.com/CodeEditorLand/SideCar) stores vendored Node.js binaries in Git LFS. Before cloning or running
the SideCar download tool for the first time, ensure Git LFS is initialized on
the machine:

```sh
git lfs install
```

Without Git LFS, the binary files in [`Element/SideCar/`](https://github.com/CodeEditorLand/SideCar/tree/Current) are checked out as LFS
pointer stubs rather than real binaries, and [Mountain](https://github.com/CodeEditorLand/Mountain)'s `build.rs` will fail to
stage the correct Node.js binary for bundling.

## pnpm Content-Addressed Store 💾

pnpm uses a content-addressed store shared across all projects on the machine
(default: `~/.pnpm-store`). This means installing a package version that is
already used by another project on the machine is near-instant and requires no
additional disk space. The store is managed automatically; do not modify its
contents directly.

When the store becomes corrupted (rare), run `pnpm store prune` to remove
orphaned packages, then `pnpm install` from the repo root to relink.

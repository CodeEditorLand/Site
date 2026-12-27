---
title: "Filesystem Footprint - User Dotfile"
navTitle: "User Dotfile"
group: "Filesystem Footprint"
section: "Reference"
order: 1
description: "The ~/.fcd/ tree - Land's primary product-owned filesystem domain, cross-OS resolution, sub-directory map, extension storage roots, and compatibility scan roots."
---

The `~/.fcd/` tree - [Land](https://github.com/CodeEditorLand/Land)'s primary product-owned filesystem domain.

See also: [Filesystem Footprint](/Doc/filesystem-footprint)

> [!NOTE]
> **Verified 2026-12-27 against current Land sources.** This page follows
> `Documentation/GitHub/FilesystemFootprint/UserDotfile.md` (refreshed
> 2026-12-27) and the current Mountain/Cocoon contracts. The earlier revision
> described `~/.fiddee/` as the active root and a Cocoon-side `FiddeeRoot.ts`
> mirror; that is no longer the architecture: the path atom resolves `.fcd`,
> Cocoon does not resolve the dotfile itself, and Mountain supplies the storage
> and log roots through extension-host init data.

---

## At a Glance 🗺️

`~/.fcd/` is centralised by **one atom**, `FiddeeRoot::Fn` in Rust:

- `FiddeeRoot::Name::Const` is the single spelling of the leaf: `.fcd`.
- Every Mountain call site resolves sub-paths through this atom.
- Cocoon does not resolve the dotfile itself; Mountain supplies the storage and
  log roots through the extension-host init data.
- `ProductDataFolderName = ".fiddee"` remains a product identity string; the
  path atom above is the filesystem authority.

| Source of truth  | File                                                                                                |
| :--------------- | :-------------------------------------------------------------------------------------------------- |
| Rust (Mountain)  | `Element/Mountain/Configuration/Source/IPC/WindServiceHandlers/Shared/Utilities/Path/FiddeeRoot.rs` |
| Constant         | `FiddeeRoot::Name::Const = ".fcd"`                                                                  |
| Product identity | `ProductDataFolderName = ".fiddee"` (identity string; not the path)                                 |

```mermaid
graph LR
    C[Land call site] --> R[Mountain FiddeeRoot::Fn]
    R --> D[~/.fcd root]
    D --> E[extensions / extensions.metadata.json]
    D --> W[workspaces / RecentlyOpened.json]
    D --> K[cache / extensions]
    D --> S[secrets.keys.json / sync/userdata.json]
```

---

## Cross-OS Resolution 🌐

The dotfile root resolves to the user's home directory with `.fcd` appended:

| OS      | Resolves to                                            |
| :------ | :----------------------------------------------------- |
| macOS   | `$HOME/.fcd/`, that is `/Users/<user>/.fcd/`           |
| Linux   | `$HOME/.fcd/`, that is `/home/<user>/.fcd/`            |
| Windows | `%USERPROFILE%\.fcd\`, that is `C:\Users\<user>\.fcd\` |

Fallback order:

1. `dirs::home_dir()` is the primary resolver.
2. If it returns `None`, the code falls back to `$HOME`.
3. The next fallback is `$USERPROFILE`; Windows uses the latter.
4. A final fallback to a relative `.fcd` keeps callers receiving a valid
   `PathBuf`.

---

## Sub-Directory Map 🗂️

| Path                                        | Producer                                                                                                                                                                                             | Purpose                                                                                                         |
| :------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| `.fcd/extensions/<publisher>.<name>-<ver>/` | `Element/Mountain/Configuration/Source/ExtensionManagement/VSIXInstaller/Install/InstallVSIX.rs`                                                                                                     | Primary user-extension root. VSIX archive extraction target. Sets executable bits through `HealExecutableBits`. |
| `.fcd/cache/extensions/`                    | `Element/Mountain/Configuration/Source/ExtensionManagement/Gallery/Api/Download/Download.rs`                                                                                                         | Downloaded VSIX cache for gallery installs.                                                                     |
| `.fcd/extensions.metadata.json`             | `Element/Mountain/Configuration/Source/ExtensionManagement/Enablement/Metadata/Store/Path.rs`                                                                                                        | Extension enablement metadata keyed by extension identifier.                                                    |
| `.fcd/workspaces/RecentlyOpened.json`       | `Element/Mountain/Configuration/Source/IPC/WindServiceHandlers/Shared/Utilities/Path/RecentlyOpened/Path.rs` and `.../ApplicationState/State/WorkspaceState/WorkSpaceDelta/PersistRecentlyOpened.rs` | Up to 50 most-recent workspace folder URIs with labels. Pretty-printed JSON.                                    |
| `.fcd/secrets.keys.json`                    | `Element/Mountain/Configuration/Source/Environment/Language/SecretProvider/Keys_Path.rs`                                                                                                             | Index of extension secret key names. Values remain in the OS keyring.                                           |
| `.fcd/sync/userdata.json`                   | `Element/Mountain/Configuration/Source/Environment/Workspace/SynchronizationProvider/SnapshotPath.rs`                                                                                                | Local Settings Sync snapshot envelope (`data`, `updatedAt`), written atomically through a sibling `.tmp` file.  |

Typical footprint after a few months of use: dominated by extensions, roughly
**1 to 5 GB** depending on which language servers are installed.

---

## Extension Scan Overrides 🎛️

`Lodge` re-roots the user-extensions tree. The other scan keys add roots without
moving the storage trees.

| Variable | Effect                                                                                       | Default                         |
| :------- | :------------------------------------------------------------------------------------------- | :------------------------------ |
| `Lodge`  | Replaces the user-extensions root (`FiddeeRoot()/extensions`).                               | `~/.fcd/extensions`             |
| `Extend` | Adds extra extension scan paths, `:`-separated on POSIX and `;`-separated on Windows.        | unset                           |
| `Probe`  | Adds one development extensions root.                                                        | unset                           |
| `Ship`   | Replaces the built-in extension source directory.                                            | executable-relative probe chain |
| `Skip`   | When `1` or `true`, skips all built-in scan paths while keeping user, `Extend`, and `Probe`. | unset                           |

- `Lodge`, `Extend`, and `Probe` apply only to extension scanning.
- They do **not** re-root the storage or log trees.
- See the current Land `Documentation/GitHub/FilesystemFootprint/EnvironmentVariables.md`
  for the full registry.

---

## Extension Storage Roots 🪞

Mountain owns the extension-host storage roots and passes them to Cocoon through
`LAND_INIT_DATA_FILE`. Cocoon reads that file when it exists; the storage lives
under the per-bundle app-data tree, **not inside the extension's own directory**.
The earlier `~/.fiddee/extensions/<id>/.storage/` in-bundle storage claim is no
longer current.

| Root              | Resolved by                                                                                                                            | Location                                            |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------- |
| Global storage    | `Element/Mountain/Configuration/Source/ProcessManagement/InitializationData/ExtensionHost/ConstructExtensionHostInitializationData.rs` | `<app_data_dir>/<bundle>/User/globalStorage/`       |
| Workspace storage | same producer                                                                                                                          | `<app_data_dir>/<bundle>/User/workspaceStorage/`    |
| Extension logs    | same producer (`logsLocation` from `app_log_dir()`)                                                                                    | `app_log_dir` for the bundle                        |
| Fallback storage  | `Element/Cocoon/Source/Protocol/InitData/Function/Product/BuildInitData.ts`                                                            | `LAND_STORAGE_HOME` or `<tmp>/land-exthost-storage` |
| Fallback logs     | same producer                                                                                                                          | `LAND_LOGS_DIR` or `<tmp>/land-exthost-logs`        |

- The `LAND_INIT_DATA_FILE` branch is the normal path: Mountain writes the
  init-data file and passes its path to Cocoon.
- The fallback branch creates `globalStorage`, `workspaceStorage`, and the logs
  directory under the temporary defaults.
- Extension bundles under `.fcd/extensions/` hold code and assets; their
  persistent state lives under the app-data storage roots above.

---

## Compatibility Scan Roots 🦴

Some user roots are scanned but never written by the runtime.

| Path                                             | Status                                  | Producer                                                                           |
| :----------------------------------------------- | :-------------------------------------- | :--------------------------------------------------------------------------------- |
| `~/.land/extensions/`                            | read-only scan, never written, additive | `Element/Mountain/Configuration/Source/Binary/Host/Extension/ScanPathConfigure.rs` |
| `~/.fiddee/extensions/`, `~/.vscode/extensions/` | build-time manifest scan only           | `Element/Rest/Configuration/Source/Extension/Manifest/Fn.rs`                       |

- `ScanPathConfigure` adds `~/.land/extensions/` when that directory exists.
- `IsUserExtensionScanPath` recognises it as a user scan path.
- **Read-only:** new VSIX installs land under `~/.fcd/extensions/`, never in the
  compatibility roots.
- Rest's build-time manifest derivation also reads `~/.land`, `~/.fiddee`, and
  `~/.vscode` user roots to collect extension manifests.
- Existing installs in `~/.land/extensions/` are still scanned and activated
  until the user, or a migration step, moves them.

The compatibility paths are documented because existing installs can live there
and cleanup recipes targeting only `~/.fcd/` would miss them. The deferred
retirement plan is a one-shot migration that moves `~/.land/extensions/*` to
`~/.fcd/extensions/`, then removes the scan path.

---

## Lifecycle 📅

- **First boot:** `FiddeeRoot::Fn()` is resolved lazily. Sub-paths are created on
  first use, for example the first gallery install creates
  `.fcd/cache/extensions/`.
- **Extension install:** `InstallVSIX` extracts archives to
  `.fcd/extensions/<id>/`. It then runs `HealExecutableBits` on `bin/`,
  `server/`, `tools/`, and other directories to promote `0o644` to `0o755` on
  ELF, Mach-O, and shebang files.
- **Extension activation:** Mountain supplies `globalStorageHome`,
  `workspaceStorageHome`, and `logsLocation` in the init data. Cocoon passes
  them to the vanilla extension host; the extension bundle directory is not used
  for storage.
- **Recently-opened update:** `PersistRecentlyOpened` updates
  `.fcd/workspaces/RecentlyOpened.json` whenever a workspace folder is added.
  Entries are deduped by URI, truncated to 50, and pretty-printed.
- **Enablement metadata:** extension enable/disable state persists in
  `.fcd/extensions.metadata.json`.
- **Secrets:** secret values go to the OS keyring; key names are recorded in
  `.fcd/secrets.keys.json`.
- **Sync snapshot:** `PushUserData` writes `.fcd/sync/userdata.json` through a
  staging file and rename.

---

## Open Questions ❓

- The path atom resolves `.fcd`, while the product identity carries
  `ProductDataFolderName = ".fiddee"`. The atom is the filesystem authority; the
  identity string is display metadata. Keeping those two spellings aligned is an
  open naming question.
- Air uses `<config_dir>/FIDDEE/` and `<data_local_dir>/FIDDEE/` for its daemon
  state and update backups, while Mountain uses `~/.fcd/`. See the current Land
  `PerElement.md` for that divergence.

---

## See Also 📚

- [Platform Paths](/Doc/filesystem-footprint-platform-paths) - per-OS Library / XDG / AppData paths that coexist with `~/.fcd/`.
- [Per-Element Write Sites](/Doc/filesystem-footprint-per-element) - which Element writes which sub-path.
- [Environment Variables](/Doc/filesystem-footprint-environment-variables) - `Lodge`, `Extend`, `Probe`, `Ship`, `Skip`, `LAND_STORAGE_HOME`, `LAND_LOGS_DIR`.
- [Cleanup Recipes](/Doc/filesystem-footprint-cleanup) - per-OS recipes that include `~/.fcd/`.

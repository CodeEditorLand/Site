---
title: "Filesystem Footprint - Platform Paths"
navTitle: "Platform Paths"
group: "Filesystem Footprint"
section: "Reference"
order: 2
description: "OS-specific resolution for every per-bundle, OS-managed, and temp-directory path Land touches on macOS, Linux, and Windows."
---

Start with the resolution rule, then take the macOS, Linux or Windows section
for the exact directory. The cross-OS sections cover the `~/.fcd/` dotfile,
foreign-tool directories and in-tree build artefacts.

> [!NOTE]
> **Verified 2026-12-27 against current Land sources.** This page follows
> `Documentation/GitHub/FilesystemFootprint/PlatformPaths.md` (refreshed
> 2026-12-27). The current product dotfile is `~/.fcd/`; old `~/.fiddee/` and
> `~/.land/` are compatibility scan roots. Producer paths below use the current
> `Element/Mountain/Configuration/Source/...` layout. The removed
> `Maintain/Script/SignBundle.sh` is replaced by `Maintain Script Sign`.

---

## Resolution Rule 📐

All per-bundle paths flow through Tauri's `PathResolver`, which delegates to the
`dirs` crate. Three helpers do almost all the work:

| Helper                        | macOS                                     | Linux                                                | Windows                     |
| :---------------------------- | :---------------------------------------- | :--------------------------------------------------- | :-------------------------- |
| `app_data_dir()`              | `$HOME/Library/Application Support/<id>/` | `$XDG_DATA_HOME/<id>/` or `$HOME/.local/share/<id>/` | `%APPDATA%\<id>\`           |
| `app_config_dir()`            | `$HOME/Library/Application Support/<id>/` | `$XDG_CONFIG_HOME/<id>/` or `$HOME/.config/<id>/`    | `%APPDATA%\<id>\`           |
| `app_cache_dir()`             | `$HOME/Library/Caches/<id>/`              | `$XDG_CACHE_HOME/<id>/` or `$HOME/.cache/<id>/`      | `%LOCALAPPDATA%\<id>\`      |
| `app_log_dir()`               | `$HOME/Library/Logs/<id>/`                | `$XDG_DATA_HOME/<id>/logs/`                          | `%LOCALAPPDATA%\<id>\logs\` |
| `temp_dir()` (via `std::env`) | `$TMPDIR` (`/var/folders/<XX>/T/`)        | `/tmp/`                                              | `%TEMP%`                    |

`<id>` is whichever per-profile Tauri bundle identifier the build emits. macOS
folds `app_data_dir` and `app_config_dir` into the same location; Linux and
Windows split them.

### Per-Platform Summary

| Platform | Data root                                        | Config root                                   | Cache root                                  | Log root                    | Temp root | Webview storage                      | Status                                          |
| :------- | :----------------------------------------------- | :-------------------------------------------- | :------------------------------------------ | :-------------------------- | :-------- | :----------------------------------- | :---------------------------------------------- |
| macOS    | `$HOME/Library/Application Support/<id>/`        | same as data                                  | `$HOME/Library/Caches/<id>/`                | `$HOME/Library/Logs/<id>/`  | `$TMPDIR` | `~/Library/WebKit/<bundle>/`         | fully supported, primary development target     |
| Linux    | `$XDG_DATA_HOME/<id>/` or `~/.local/share/<id>/` | `$XDG_CONFIG_HOME/<id>/` or `~/.config/<id>/` | `$XDG_CACHE_HOME/<id>/` or `~/.cache/<id>/` | `$XDG_DATA_HOME/<id>/logs/` | `/tmp/`   | `~/.local/share/<bundle>/`           | partial; webview storage differs from WKWebView |
| Windows  | `%APPDATA%\<id>\`                                | `%APPDATA%\<id>\`                             | `%LOCALAPPDATA%\<id>\`                      | `%LOCALAPPDATA%\<id>\logs\` | `%TEMP%`  | `%LOCALAPPDATA%\<bundle>\EBWebView\` | pending; not smoke-tested                       |

`Element/Mountain/Configuration/Source/IPC/DevLog/Sink/WriteToFile/ResolveLogDirectory.rs`:

```rust
(match AppDataPrefix::Fn() {
	Some(Prefix) => PathBuf::from(Prefix).join("logs"),
	None => std::env::temp_dir().join("land-editor-logs"),
}
.join(Stamp)
```

> [!NOTE]
> `AppDataPrefix` scans the macOS app-support root for a `land.editor.*mountain`
> directory. On Linux and Windows that macOS-style base directory is normally
> absent, so the lookup resolves `None` and the Mountain dev log uses the
> `<tmp>/land-editor-logs` fallback there.

---

## macOS Layout 🍎

Status: fully supported, primary development target.

### Per-bundle paths (Tauri-resolved)

| Path                                                                                         | Helper          | Producer                                                                                             | Purpose                                                                                                       |
| :------------------------------------------------------------------------------------------- | :-------------- | :--------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| `~/Library/Application Support/<bundle>/machine-id.txt`                                      | `app_data_dir`  | `.../ProcessManagement/InitializationData/Identity/GetOrGenerateMachineID.rs`                        | Stable per-install UUID surfaced as `vscode.env.machineId`. Created once with `Uuid::new_v4()` and persisted. |
| `~/Library/Application Support/<bundle>/User/settings.json`                                  | `app_data_dir`  | `Element/Common/Configuration/Source/Domain/Profile/Layout/Table/Files.rs`                           | User settings, seeded with `{}`.                                                                              |
| `.../User/keybindings.json`, `tasks.json`, `extensions.json`, `mcp.json`                     | `app_data_dir`  | same seeder                                                                                          | Keybindings (`[]`), tasks (`{}`), extension recommendations (`[]`), MCP server registry (`{}`).               |
| `.../User/globalStorage/`                                                                    | `app_data_dir`  | `.../ProcessManagement/InitializationData/ExtensionHost/ConstructExtensionHostInitializationData.rs` | Extension-host global storage root (`globalStorageHome`).                                                     |
| `.../User/globalStorage/global.json`                                                         | `app_data_dir`  | `Element/Common/Configuration/Source/Domain/Profile/Layout/File/GlobalStateFile.rs`                  | Global memento file.                                                                                          |
| `.../User/globalStorage.json`                                                                | `app_data_dir`  | `.../ApplicationState/Internal/PathResolution.rs`                                                    | Global-scope memento storage file.                                                                            |
| `.../User/workspaceStorage/`                                                                 | `app_data_dir`  | `ConstructExtensionHostInitializationData.rs`                                                        | Extension-host workspace storage root (`workspaceStorageHome`).                                               |
| `.../User/workspaceStorage/<id>/storage.json`                                                | `app_data_dir`  | `PathResolution.rs`                                                                                  | Per-workspace memento storage.                                                                                |
| `.../User/workspaceStorage/vscode-chat-images/`                                              | `app_data_dir`  | `Element/Common/.../Layout/Table/Dirs.rs`                                                            | Chat-image scratch storage.                                                                                   |
| `.../User/extensions/`, `profiles/__default__profile__/`, `snippets/`, `prompts/`, `caches/` | `app_data_dir`  | same directory table                                                                                 | Per-profile extension directory, default profile, snippets, saved prompts and per-profile caches.             |
| `.../CachedConfigurations/...`                                                               | `app_data_dir`  | same directory table                                                                                 | Computed defaults overlay cache.                                                                              |
| `.../Backups/<workspaceId>/`                                                                 | `app_data_dir`  | `.../ProcessManagement/InitializationData/Sandbox/ConstructSandboxConfiguration.rs`                  | Sandbox configuration backup path.                                                                            |
| `.../logs/<stamp>/Mountain.dev.log`                                                          | `app_data_dir`  | `.../IPC/DevLog/Sink/WriteToFile.rs`                                                                 | Per-session Rust-side dev log. Not pruned today.                                                              |
| `.../logs/<stamp>/window1/output_*`                                                          | `app_data_dir`  | Workbench `LogService`                                                                               | Per-window workbench-side log files.                                                                          |
| `~/Library/Caches/<bundle>/`                                                                 | `app_cache_dir` | Tauri runtime plus webview asset caches                                                              | 200+ MB after a few sessions. Not pruned by the app.                                                          |
| `~/Library/Logs/<bundle>/`                                                                   | `app_log_dir`   | `ConstructExtensionHostInitializationData.rs`                                                        | Extension-host logs (`logsLocation`).                                                                         |

Producers above resolve under `Element/Mountain/Configuration/Source/`.
The machine-id file is written once into `app_data_dir` and re-read on every
later boot, which is why deleting that one file re-identifies the install.

### OS-managed paths (macOS)

| Path                                                     | Owner                   | Purpose                                                                   |
| :------------------------------------------------------- | :---------------------- | :------------------------------------------------------------------------ |
| `~/Library/Preferences/<bundle>.plist`                   | macOS NSUserDefaults    | Window position, recent docs, Tauri-set defaults.                         |
| `~/Library/WebKit/<bundle>/`                             | WKWebView               | Webview localStorage, IndexedDB, ServiceWorker caches. 50–400 MB typical. |
| `~/Library/HTTPStorages/<bundle>/`                       | URLSession              | HTTP cookies and credentials when URLSession is used.                     |
| `~/Library/Saved Application State/<bundle>.savedState/` | AppKit                  | Window restoration data.                                                  |
| `~/Library/Logs/DiagnosticReports/<bundle>*.crash`       | macOS diagnostic engine | System-managed crash reports.                                             |

### Temp-dir writes (macOS)

`std::env::temp_dir()` resolves to `$TMPDIR`, a per-user `/var/folders/<XX>/T/` directory.

| Path                                                          | Producer                                                                    | Lifetime                                                                                                   |
| :------------------------------------------------------------ | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| `$TMPDIR/land-zsh-integration-<pid>/.zshrc`                   | `.../Environment/Runtime/Terminal/Computation/Compute.rs`                   | Per integrated-terminal zsh launch. Lingers after the shell exits. `LAND_SHELL_INTEGRATION=0` disables it. |
| `$TMPDIR/land-exthost-<stamp>-<prefix>.sock`                  | `.../ProcessManagement/CocoonManagement/Launch/BuildCocoonEnvironment.rs`   | Per Cocoon session on Unix (Windows uses a named pipe); removed on Cocoon cleanup.                         |
| `$TMPDIR/land-exthost-storage/`, `$TMPDIR/land-exthost-logs/` | `Element/Cocoon/Source/Protocol/InitData/Function/Product/BuildInitData.ts` | Fallback only when `LAND_INIT_DATA_FILE` is absent.                                                        |
| `$TMPDIR/land-editor-logs/<stamp>/`                           | `.../IPC/DevLog/Sink/WriteToFile/ResolveLogDirectory.rs`                    | Fallback only when `AppDataPrefix::Fn()` resolves no bundle identifier.                                    |

---

## Linux Layout 🐧

Status: partial. Tauri's path resolver works; webview-storage paths differ from
the WKWebView equivalents.

### Per-bundle paths (Tauri-resolved)

| Path                                                                            | Helper           | Producer                                                                                  | Purpose                                                         |
| :------------------------------------------------------------------------------ | :--------------- | :---------------------------------------------------------------------------------------- | :-------------------------------------------------------------- |
| `~/.local/share/<bundle>/machine-id.txt`                                        | `app_data_dir`   | `GetOrGenerateMachineID.rs`                                                               | Same content as macOS.                                          |
| `~/.local/share/<bundle>/User/{settings,keybindings,tasks,extensions,mcp}.json` | `app_data_dir`   | `Element/Common/.../Layout/Table/Files.rs`                                                | Workbench userdata defaults.                                    |
| `~/.local/share/<bundle>/User/globalStorage/`                                   | `app_data_dir`   | `ConstructExtensionHostInitializationData.rs`                                             | Extension-host global storage root.                             |
| `~/.local/share/<bundle>/User/workspaceStorage/<id>/storage.json`               | `app_data_dir`   | `PathResolution.rs`                                                                       | Per-workspace memento storage.                                  |
| `~/.local/share/<bundle>/User/globalStorage.json`                               | `app_data_dir`   | same producer                                                                             | Global-scope memento storage file.                              |
| `~/.local/share/<bundle>/Backups/<workspaceId>/`                                | `app_data_dir`   | `ConstructSandboxConfiguration.rs`                                                        | Sandbox configuration backup path.                              |
| `~/.local/share/<bundle>/logs/<stamp>/window1/output_*`                         | `app_data_dir`   | Workbench `LogService`                                                                    | Per-window workbench logs.                                      |
| `~/.local/share/<bundle>/logs/`                                                 | `app_log_dir`    | `ConstructExtensionHostInitializationData.rs`                                             | Extension-host logs (`logsLocation`).                           |
| `~/.config/<bundle>/`                                                           | `app_config_dir` | `.../Environment/Workspace/ConfigurationProvider/UpdateValue/UpdateConfigurationValue.rs` | Settings writes; keybindings flow through the same config root. |
| `~/.cache/<bundle>/`                                                            | `app_cache_dir`  | Tauri runtime plus webview asset caches                                                   | Webview cache equivalent.                                       |

Overriding `XDG_DATA_HOME` relocates the whole data tree, logs included.
`AppDataPrefix` scans the macOS app-support path, so in normal Linux use the
Mountain dev log lands at `/tmp/land-editor-logs/<stamp>/Mountain.dev.log`
unless `TMPDIR` overrides it.

### OS-managed paths (Linux)

| Path                                 | Owner                     | Purpose                                                                                    |
| :----------------------------------- | :------------------------ | :----------------------------------------------------------------------------------------- |
| `~/.local/share/<bundle>/`           | WebKitGTK, Tauri default  | Webview localStorage / IndexedDB.                                                          |
| `~/.config/<bundle>/dconf` (if used) | GNOME settings backend    | Some desktops persist window state via dconf.                                              |
| Crash reports                        | systemd-coredump / apport | Vary by distro (`~/.cache/abrt/`, `/var/lib/systemd/coredump/`, ...). Not Land-controlled. |

### Temp-dir writes (Linux)

`std::env::temp_dir()` resolves to `/tmp/` unless `$TMPDIR` overrides it.

| Path                                                    | Producer                                                                    | Note                                                |
| :------------------------------------------------------ | :-------------------------------------------------------------------------- | :-------------------------------------------------- |
| `/tmp/land-zsh-integration-<pid>/.zshrc`                | `.../Environment/Runtime/Terminal/Computation/Compute.rs`                   | systemd-tmpfiles sweeps `/tmp` on boot.             |
| `/tmp/land-exthost-<stamp>-<prefix>.sock`               | `BuildCocoonEnvironment.rs`                                                 | Per-session Unix socket; removed on Cocoon cleanup. |
| `/tmp/land-exthost-storage/`, `/tmp/land-exthost-logs/` | `Element/Cocoon/Source/Protocol/InitData/Function/Product/BuildInitData.ts` | Fallback only when `LAND_INIT_DATA_FILE` is absent. |
| `/tmp/land-editor-logs/<stamp>/`                        | `ResolveLogDirectory.rs`                                                    | Fallback for the Mountain dev log.                  |

---

## Windows Layout 🪟

Status: pending. The `dirs` crate paths and Tauri `PathResolver` are documented
here for completeness, but the editor has not been smoke-tested on Windows.
Treat the table as a forward-looking reference; expect minor drift.

### Per-bundle paths (Tauri-resolved)

| Path                                                                       | Helper          | Notes                                         |
| :------------------------------------------------------------------------- | :-------------- | :-------------------------------------------- |
| `%APPDATA%\<bundle>\machine-id.txt`                                        | `app_data_dir`  | `dirs` resolves to `FOLDERID_RoamingAppData`. |
| `%APPDATA%\<bundle>\User\{settings,keybindings,tasks,extensions,mcp}.json` | `app_data_dir`  | Same JSON shape as macOS / Linux.             |
| `%APPDATA%\<bundle>\User\globalStorage\`                                   | `app_data_dir`  | Extension-host global storage root.           |
| `%APPDATA%\<bundle>\User\workspaceStorage\<id>\storage.json`               | `app_data_dir`  | Per-workspace memento storage.                |
| `%APPDATA%\<bundle>\User\globalStorage.json`                               | `app_data_dir`  | Global-scope memento storage file.            |
| `%APPDATA%\<bundle>\Backups\<workspaceId>\`                                | `app_data_dir`  | Sandbox configuration backup path.            |
| `%APPDATA%\<bundle>\logs\<stamp>\window1\output_*`                         | `app_data_dir`  | Per-window workbench logs.                    |
| `%LOCALAPPDATA%\<bundle>\`                                                 | `app_cache_dir` | Tauri / webview caches.                       |
| `%LOCALAPPDATA%\<bundle>\logs\`                                            | `app_log_dir`   | Extension-host logs (`logsLocation`).         |

`AppDataPrefix` scans the macOS app-support root only. On Windows the Mountain
dev log uses `%TEMP%\land-editor-logs\<stamp>\Mountain.dev.log`.

### OS-managed paths (Windows)

| Path                                      | Owner                   | Purpose                                                                        |
| :---------------------------------------- | :---------------------- | :----------------------------------------------------------------------------- |
| `%LOCALAPPDATA%\<bundle>\EBWebView\`      | WebView2                | Edge WebView2 storage: cookies, IndexedDB, localStorage, ServiceWorker caches. |
| `HKCU\Software\<bundle>\`                 | Windows Registry        | Tauri / Cocoa-equivalent default storage.                                      |
| `%LOCALAPPDATA%\CrashDumps\<bundle>*.dmp` | Windows Error Reporting | Minidump destination on crash.                                                 |

### Temp-dir writes (Windows)

`std::env::temp_dir()` resolves to `%TEMP%` → `C:\Users\<user>\AppData\Local\Temp\`.

| Path                                                        | Producer                                                                    | Note                                                                |
| :---------------------------------------------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------------ |
| `%TEMP%\land-zsh-integration-<pid>\.zshrc`                  | `.../Environment/Runtime/Terminal/Computation/Compute.rs`                   | Effectively dormant; only triggers when the user opens a zsh shell. |
| `%TEMP%\land-exthost-storage\`, `%TEMP%\land-exthost-logs\` | `Element/Cocoon/Source/Protocol/InitData/Function/Product/BuildInitData.ts` | Fallback only when `LAND_INIT_DATA_FILE` is absent.                 |
| `%TEMP%\land-editor-logs\<stamp>\`                          | `ResolveLogDirectory.rs`                                                    | Fallback for the Mountain dev log.                                  |

---

## User-Dotfile Resolution (cross-OS) 🏞️

The `~/.fcd/` tree resolves the same way on every OS. See
[User Dotfile](/Doc/filesystem-footprint-user-dotfile) for the details.

| OS      | Resolves to             |
| :------ | :---------------------- |
| macOS   | `/Users/<user>/.fcd/`   |
| Linux   | `/home/<user>/.fcd/`    |
| Windows | `C:\Users\<user>\.fcd\` |

`~/.land/extensions/` (compatibility scan root) follows the same convention.

---

## Foreign-Tool Directories Land Creates 🌐

`Element/Mountain/Configuration/Source/Binary/Main/AppLifecycle/Dirs/Resolve.rs`
pre-creates the enabled entries from
`Element/Mountain/Configuration/Generated/Rest/AgentDirectories.rs` when the
matching toggle (`AgentClaude` / `AgentCopilot` in `Common::Agent::Directory`)
is enabled, so VS Code's startup `stat` probes do not log errors:

| Path                 | POSIX (macOS / Linux)    | Windows                            |
| :------------------- | :----------------------- | :--------------------------------- |
| `~/.claude/agents/`  | `$HOME/.claude/agents/`  | `C:\Users\<user>\.claude\agents\`  |
| `~/.copilot/agents/` | `$HOME/.copilot/agents/` | `C:\Users\<user>\.copilot\agents\` |

Land does not write to either path; it only runs `mkdir -p`.

---

## In-Tree Build Artefacts 🛠️

Cross-OS, not part of user-install footprint:

| Path                                          | Purpose                                                                                                           |
| :-------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| `Element/Mountain/Target/`                    | Rust build output. Hundreds of MB to several GB per profile.                                                      |
| `Element/Sky/Target/`                         | Astro / Vite build output, workbench and webview assets.                                                          |
| `Element/Rest/Target/`                        | Compiled VS Code tree and the `extensions.manifest.json` produced by `Rest server`.                               |
| `Element/Mountain/Target/<profile>/.../*.app` | Built bundle. `Maintain Script Sign` re-signs in place (the old `Maintain/Script/SignBundle.sh` path is removed). |
| `Element/<Other>/Target/`                     | Per-Element TypeScript or Rust compile output.                                                                    |
| `Element/Mountain/Cargo.toml`                 | Manifest rewritten during builds; a `.Backup` residue file may sit beside it after a crash.                       |
| Root `Target/`, `.turbo/`                     | Root Cargo build output and Turbo cache; both are regenerable and were cleaned in the 2026-12-27 disk cleanup.    |

The earlier `Element/Mountain/Target/debug/extensions.manifest.json` PreBake
entry is superseded: `extensions.manifest.json` is produced by `Rest server` in
its `Target/` tree. Re-signing is `Maintain Script Sign` in this repository.

```sh
du -sh Element/Mountain/Target Element/Sky/Target Element/Rest/Target
```

> [!TIP]
> Run this before reporting a disk-usage problem; the checkout is usually larger
> than the installed footprint.

---

## See Also 📚

- [User Dotfile](/Doc/filesystem-footprint-user-dotfile) - the `~/.fcd/` tree (cross-OS).
- [Per Element](/Doc/filesystem-footprint-per-element) - which Element writes which path.
- [Cleanup](/Doc/filesystem-footprint-cleanup) - per-OS cleanup recipes.
- [Environment Variables](/Doc/filesystem-footprint-environment-variables) - path-shaping env vars.

---
title: Filesystem Footprint - Cleanup Recipes
navTitle: "Cleanup Recipes"
group: "Filesystem Footprint"
section: "Reference"
order: 5
description:
    Per-OS commands to wipe Land / FIDDEE state from a system, covering the
    current ~/.fcd/ product dotfile, compatibility roots, per-bundle state and
    the archive pattern used in production cleanups.
---

Each platform section below is a complete wipe for one bundle profile, and each
one archives before it deletes. The archive pattern at the end records a real
run, with its sizes and wall-clock time.

> [!NOTE]
> **Verified 2026-12-27 against current Land sources.** This page follows
> `Documentation/GitHub/FilesystemFootprint/Cleanup.md` (refreshed 2026-12-27).
> The current product dotfile is `~/.fcd/`; `~/.fiddee/` and `~/.land/` are
> kept as compatibility roots in the recipes. The developer manifest step now
> clears `extensions.manifest.json` written by `Rest server`, not a removed
> Sky `PreBake.ts` script.

---

## Safety Preamble ⚠️

Read before running anything below:

1. **Quit the editor first.** Active file handles can defeat `rm -rf` on Linux /
   macOS and outright fail on Windows. Check with
   `ps -A | grep -iE "Mountain|Cocoon"` (POSIX) or `Get-Process Mountain,Cocoon`
   (PowerShell).
2. **Archive before deleting.** `~/.fcd/extensions/` can be several GB of
   user-installed extensions. Lose it once, lose hours of reinstall time.
3. **Cleanup targets one bundle profile by default.** Each Maintain build
   profile produces its own per-bundle tree. Adapt the glob if you need to keep
   one profile while wiping another.
4. **Foreign-tool dirs.** `~/.claude/agents/` and `~/.copilot/agents/` are
   pre-created by Land when the matching toggle is enabled but belong to
   third-party tools. Delete only if you are also uninstalling those tools, or
   you can confirm Land was the sole creator.

---

## Cleanup Lifecycle 🔄

The recipe order is identical on all three operating systems. Only the path
roots differ.

1. Quit the editor. Confirm no Mountain or Cocoon process remains.
2. Archive the product dotfile and per-bundle trees. Keep a dated copy off the
   volume being cleaned.
3. Delete the product dotfile (`~/.fcd/`), compatibility user roots (`~/.fiddee/`,
   `~/.land/`), workbench userdata, workbench caches, extension-host logs,
   webview storage, and OS-managed defaults.
4. Clear temp-dir leftovers and, where needed, OS keychain entries and crash
   dumps.
5. Verify the survivors listed in
   [What This Removes vs Preserves](#what-this-removes-vs-preserves).
6. Restore from the archive only when a reinstall needs the old state back.

---

## macOS - Complete Wipe 🍎

Archive-then-delete pattern.

```bash
ARCH=/Volumes/<external-disk>/Archive/ApplicationSupport/$(date +%Y-%m-%d)-fresh
mkdir -p "$ARCH"/Library/{Application\ Support,Caches,Preferences,Logs,WebKit,Saved\ Application\ State,HTTPStorages} \
	"$ARCH"/Home

# ---------- Archive ----------
for d in "$HOME/Library/Application Support/"{land,fiddee}.editor.binary*; do
	[ -d "$d" ] && ditto "$d" "$ARCH/Library/Application Support/$(basename "$d")"
done
for d in "$HOME/Library/Caches/"{land,fiddee}.editor.binary*; do
	[ -d "$d" ] && ditto "$d" "$ARCH/Library/Caches/$(basename "$d")"
done
for d in "$HOME/Library/Logs/"{land,fiddee}.editor.binary*; do
	[ -d "$d" ] && ditto "$d" "$ARCH/Library/Logs/$(basename "$d")"
done
for d in "$HOME/Library/WebKit/"{land,fiddee}.editor.binary*; do
	[ -d "$d" ] && ditto "$d" "$ARCH/Library/WebKit/$(basename "$d")"
done
for d in "$HOME/Library/HTTPStorages/"{land,fiddee}.editor.binary*; do
	[ -d "$d" ] && ditto "$d" "$ARCH/Library/HTTPStorages/$(basename "$d")"
done
for d in "$HOME/Library/Saved Application State/"{land,fiddee}.editor.binary*; do
	[ -d "$d" ] && ditto "$d" "$ARCH/Library/Saved Application State/$(basename "$d")"
done
for f in "$HOME/Library/Preferences/"{land,fiddee}.editor.binary*.plist; do
	[ -f "$f" ] && cp -p "$f" "$ARCH/Library/Preferences/$(basename "$f")"
done
[ -d "$HOME/.fcd" ] && ditto "$HOME/.fcd" "$ARCH/Home/.fcd"
[ -d "$HOME/.fiddee" ] && ditto "$HOME/.fiddee" "$ARCH/Home/.fiddee"
[ -d "$HOME/.land" ] && ditto "$HOME/.land" "$ARCH/Home/.land"

# ---------- Delete ----------
rm -rf "$HOME/Library/Application Support/"{land,fiddee}.editor.binary*
rm -rf "$HOME/Library/Caches/"{land,fiddee}.editor.binary*
rm -rf "$HOME/Library/Logs/"{land,fiddee}.editor.binary*
rm -rf "$HOME/Library/WebKit/"{land,fiddee}.editor.binary*
rm -rf "$HOME/Library/HTTPStorages/"{land,fiddee}.editor.binary* 2> /dev/null
rm -rf "$HOME/Library/Saved Application State/"{land,fiddee}.editor.binary* 2> /dev/null
rm -f "$HOME/Library/Preferences/"{land,fiddee}.editor.binary*.plist
rm -rf "$HOME/.fcd"
rm -rf "$HOME/.fiddee"
rm -rf "$HOME/.land"

# Temp-dir leftovers (best-effort; macOS sweeps weekly anyway)
rm -rf /var/folders/*/T/land-zsh-integration-* 2> /dev/null
rm -rf /var/folders/*/T/land-editor-logs 2> /dev/null
rm -rf /var/folders/*/T/land-exthost-* 2> /dev/null

# Foreign-tool dirs (DELETE ONLY IF LAND WAS SOLE CREATOR)
# rmdir "$HOME/.claude/agents" "$HOME/.copilot/agents" 2>/dev/null

# In-tree developer artefacts
cd /path/to/Land && find Element -maxdepth 2 -name Target -prune -exec rm -rf {} + 2> /dev/null
```

What survives this recipe, intentionally:

- Air daemon state under `~/Library/Application Support/Air/` and update backup
  roots under `~/Library/Application Support/FIDDEE/`, `~/.config/land/`, and
  `~/.local/share/land/`. Add explicit removal if you want to clear them too.
- `~/Library/Logs/DiagnosticReports/<bundle>*.crash` - system-managed crash
  reports. macOS prunes after 30 days.
- `~/Library/Application Support/com.apple.AssistiveControl.editor.plist` - an
  Apple system file matched by `*editor*` globs, not Land state.

---

## Linux - Complete Wipe 🐧

XDG-aware. Adapts `$XDG_*` overrides correctly.

```bash
ARCH="/mnt/<external-disk>/Archive/ApplicationSupport/$(date +%Y-%m-%d)-fresh"
mkdir -p "$ARCH"/{Config,Data,Cache,Home}

XDG_CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}"
XDG_DATA="${XDG_DATA_HOME:-$HOME/.local/share}"
XDG_CACHE="${XDG_CACHE_HOME:-$HOME/.cache}"

# ---------- Archive ----------
for d in "$XDG_CONFIG"/{land,fiddee}.editor.binary* "$XDG_DATA"/{land,fiddee}.editor.binary* "$XDG_CACHE"/{land,fiddee}.editor.binary*; do
	[ -d "$d" ] || continue
	target="$ARCH/$(basename "$(dirname "$d")")/$(basename "$d")"
	mkdir -p "$(dirname "$target")"
	cp -a "$d" "$target"
done
[ -d "$HOME/.fcd" ] && cp -a "$HOME/.fcd" "$ARCH/Home/.fcd"
[ -d "$HOME/.fiddee" ] && cp -a "$HOME/.fiddee" "$ARCH/Home/.fiddee"
[ -d "$HOME/.land" ] && cp -a "$HOME/.land" "$ARCH/Home/.land"

# ---------- Delete ----------
rm -rf "$XDG_CONFIG"/{land,fiddee}.editor.binary*
rm -rf "$XDG_DATA"/{land,fiddee}.editor.binary*
rm -rf "$XDG_CACHE"/{land,fiddee}.editor.binary*
rm -rf "$HOME/.fcd"
rm -rf "$HOME/.fiddee"
rm -rf "$HOME/.land"

# Temp-dir leftovers
rm -rf /tmp/land-zsh-integration-* 2> /dev/null
rm -rf /tmp/land-editor-logs 2> /dev/null
rm -rf /tmp/land-exthost-* 2> /dev/null
# Honour TMPDIR if set
[ -n "$TMPDIR" ] && rm -rf "$TMPDIR/land-zsh-integration-"* "$TMPDIR/land-editor-logs" "$TMPDIR/land-exthost-"* 2> /dev/null

# Foreign-tool dirs (DELETE ONLY IF LAND WAS SOLE CREATOR)
# rmdir "$HOME/.claude/agents" "$HOME/.copilot/agents" 2>/dev/null

# In-tree developer artefacts
cd /path/to/Land && find Element -maxdepth 2 -name Target -prune -exec rm -rf {} + 2> /dev/null
```

What survives this recipe, intentionally:

- Air daemon state under `$XDG_CONFIG_HOME/Air/` and `$XDG_CONFIG_HOME/FIDDEE/`,
  `$XDG_DATA_HOME/FIDDEE/`, `~/.config/land/`, and `~/.local/share/land/`. Add
  explicit removal if needed.
- systemd-coredump entries under `/var/lib/systemd/coredump/`.
- WebKitGTK storage on some distros may live under `$XDG_DATA_HOME/<bundle>/`
  (already covered). Rare distros split it. Verify with
  `find $XDG_DATA_HOME -maxdepth 2 -iname "*land*"` if you suspect drift.

---

## Windows - Complete Wipe (PowerShell) 🪟

Status: pending at the time of writing. The layout per `dirs` crate resolution
is documented here. Expect minor drift in path leaf names until the Windows
target ships.

```powershell
$ArchRoot = "D:\Archive\ApplicationSupport\$(Get-Date -Format 'yyyy-MM-dd')-fresh"
New-Item -ItemType Directory -Force "$ArchRoot\AppData\Roaming","$ArchRoot\AppData\Local","$ArchRoot\Home" | Out-Null

$Roaming = "$env:APPDATA"
$Local   = "$env:LOCALAPPDATA"
$Home    = "$env:USERPROFILE"
$Temp    = "$env:TEMP"

# ---------- Archive ----------
Get-ChildItem -Path "$Roaming" -Directory -ErrorAction SilentlyContinue |
	Where-Object { $_.Name -like 'land.editor.binary*' -or $_.Name -like 'fiddee.editor.binary*' } |
	ForEach-Object { Copy-Item -Recurse -Force $_.FullName "$ArchRoot\AppData\Roaming\$($_.Name)" }
Get-ChildItem -Path "$Local" -Directory -ErrorAction SilentlyContinue |
	Where-Object { $_.Name -like 'land.editor.binary*' -or $_.Name -like 'fiddee.editor.binary*' } |
	ForEach-Object { Copy-Item -Recurse -Force $_.FullName "$ArchRoot\AppData\Local\$($_.Name)" }
if (Test-Path "$Home\.fcd")    { Copy-Item -Recurse -Force "$Home\.fcd"    "$ArchRoot\Home\.fcd" }
if (Test-Path "$Home\.fiddee") { Copy-Item -Recurse -Force "$Home\.fiddee" "$ArchRoot\Home\.fiddee" }
if (Test-Path "$Home\.land")   { Copy-Item -Recurse -Force "$Home\.land"   "$ArchRoot\Home\.land" }

# ---------- Delete ----------
Get-ChildItem -Path "$Roaming" -Directory -ErrorAction SilentlyContinue |
	Where-Object { $_.Name -like 'land.editor.binary*' -or $_.Name -like 'fiddee.editor.binary*' } |
	Remove-Item -Recurse -Force
Get-ChildItem -Path "$Local" -Directory -ErrorAction SilentlyContinue |
	Where-Object { $_.Name -like 'land.editor.binary*' -or $_.Name -like 'fiddee.editor.binary*' } |
	Remove-Item -Recurse -Force
Remove-Item -Recurse -Force "$Home\.fcd"    -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "$Home\.fiddee" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "$Home\.land"   -ErrorAction SilentlyContinue

# Temp-dir leftovers
Get-ChildItem -Path "$Temp" -Filter "land-zsh-integration-*" -Directory -ErrorAction SilentlyContinue |
	Remove-Item -Recurse -Force
Remove-Item -Recurse -Force "$Temp\land-editor-logs" -ErrorAction SilentlyContinue
Get-ChildItem -Path "$Temp" -Filter "land-exthost-*" -ErrorAction SilentlyContinue |
	Remove-Item -Recurse -Force

# Registry traces (if any). HKCU\Software\<bundle> is the Tauri default.
# Get-ChildItem "HKCU:\Software" | Where-Object { $_.PSChildName -like 'land.editor.binary*' -or $_.PSChildName -like 'fiddee.editor.binary*' } |
# 	Remove-Item -Recurse -Force -ErrorAction SilentlyContinue

# Crash dumps
Get-ChildItem -Path "$Local\CrashDumps" -Filter "land.editor.binary*.dmp" -ErrorAction SilentlyContinue |
	Remove-Item -Force
Get-ChildItem -Path "$Local\CrashDumps" -Filter "fiddee.editor.binary*.dmp" -ErrorAction SilentlyContinue |
	Remove-Item -Force
```

What survives this recipe, intentionally:

- Air daemon state under `%APPDATA%\Air\` and `%APPDATA%\FIDDEE\`, plus
  `%LOCALAPPDATA%\FIDDEE\`.
- WebView2 cache may have `%LOCALAPPDATA%\<bundle>\EBWebView\` subtrees. Those
  match the `land.editor.binary*` / `fiddee.editor.binary*` globs and get removed
  correctly. Verify the registry key cleanup if the install was via the official
  MSI.

---

## What This Removes vs Preserves 📊

Cross-OS summary of what a complete cleanup touches.

| Domain                   | What `rm -rf` clears                                                          | What survives intentionally                                                                                        |
| :----------------------- | :---------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| Product dotfile          | `~/.fcd/` (extensions, cache, workspaces, metadata, sync)                     | -                                                                                                                  |
| Compatibility user roots | `~/.fiddee/`, `~/.land/`                                                      | -                                                                                                                  |
| Workbench userdata       | `<app_data_dir>/<bundle>/` (machine-id, settings, profiles, storage, Backups) | -                                                                                                                  |
| Workbench caches         | `<app_cache_dir>/<bundle>/`                                                   | -                                                                                                                  |
| Extension-host logs      | `<app_log_dir>/<bundle>/`                                                     | -                                                                                                                  |
| Webview storage          | `<webview-storage>/<bundle>/`                                                 | OS may retain encrypted credential store entries (keychain / Credential Manager / secret-service)                  |
| OS-managed defaults      | `~/Library/Preferences/<bundle>.plist` and equivalents                        | -                                                                                                                  |
| Saved app state          | `Saved Application State/<bundle>.savedState/`                                | -                                                                                                                  |
| Crash reports            | Land does not write these directly                                            | OS-managed retention applies                                                                                       |
| Air daemon               | NOT touched by the recipes above                                              | `<config_dir>/Air/`, `<config_dir>/FIDDEE/`, `<data_local_dir>/FIDDEE/`, `~/.config/land/`, `~/.local/share/land/` |
| Foreign-tool dirs        | NOT touched by default                                                        | `~/.claude/agents/`, `~/.copilot/agents/` - delete only if Land was sole creator                                   |
| In-tree build artefacts  | `Element/*/Target/` (developer machines only)                                 | Source tree itself                                                                                                 |

---

## OS Keychain / Credential Store 🔐

`Element/Mountain/Configuration/Source/Environment/Language/SecretProvider.rs`
writes through the `keyring_core` crate, which delegates to:

| OS      | Backend                                      | Survives `rm -rf`? |
| :------ | :------------------------------------------- | :----------------- |
| macOS   | Keychain (`security` framework)              | yes                |
| Linux   | Secret Service (`gnome-keyring` / `kwallet`) | yes                |
| Windows | Credential Manager                           | yes                |

Land also records secret key names in `~/.fcd/secrets.keys.json`; values stay
in the OS keyring. Land does not enumerate the keychain entries it creates.
Removal requires one of:

- `security delete-generic-password -s "<service>"` per entry (macOS).
- `secret-tool clear <attributes>` per entry (Linux).
- `cmdkey /delete:<target>` per entry (Windows).

A self-uninstall command (see the Encapsulation documentation) would enumerate
and clear these.

---

## Archive Pattern (Production-Validated) 📦

A production cleanup ran the macOS recipe above against an active developer
workstation:

- Archive total: 4.5 GB.
- Library subtrees: roughly 780 MB.
- Primary user dotfile: 1.1 GB.
- Compatibility user root: 2.6 GB.
- Wall-clock time: roughly two minutes across volumes (internal APFS to external HFS+).

```text
$ARCH/
+-- Library/
|   +-- Application Support/land.editor.binary.<profile>.mountain/
|   +-- Caches/land.editor.binary.<profile>.mountain/
|   +-- Preferences/land.editor.binary.<profile>.mountain.plist
|   +-- Logs/land.editor.binary.<profile>.mountain/
|   +-- WebKit/land.editor.binary.<profile>.mountain/
+-- Home/
    +-- .fcd/
    |   +-- extensions/
    |   +-- cache/
    |   +-- workspaces/
    |   +-- extensions.metadata.json
    |   +-- secrets.keys.json
    |   +-- sync/
    +-- .fiddee/
    +-- .land/
        +-- extensions/
```

Restoration (if needed):

```bash
ditto "$ARCH/Library/Application Support/<bundle>" \
	"$HOME/Library/Application Support/<bundle>"
ditto "$ARCH/Home/.fcd" "$HOME/.fcd"
ditto "$ARCH/Home/.fiddee" "$HOME/.fiddee"
ditto "$ARCH/Home/.land" "$HOME/.land"
```

---

## Developer: Regenerate the Extension Manifest 🗂️

`Rest server` writes `extensions.manifest.json` into its `Target/` tree. It
accelerates boot-time extension scanning. Maintain refuses to build when the
manifest is missing at its resolved path; it does not fabricate a stub. Clear it
to force a fresh manifest on the next `Rest server` or `Maintain Build`:

```sh
# Clear the generated extension manifest (forces a fresh manifest on next build)
find Element -path '*/Target/*' -name 'extensions.manifest.json' -delete 2> /dev/null
```

This is an in-tree developer artefact. It is never written inside the installed
`.app` bundle. Normal user cleanup does not require this step. The earlier
`Sky/Source/Function/Build/PreBake.ts` / `Mountain/Target/<profile>/extensions.manifest.json`
description and its `<50 ms vs ~1200 ms` scan figures are not current and are
not repeated here.

For heavy developer checkouts, the 2026-12-27 disk cleanup also cleared the root
`Target/`, `.turbo/`, `.ruff_cache`, `node_modules/.cache`, `Element/Sky/.astro`
and every Element/Substrate `Target/` while keeping generated source inputs
(`Element/Rest/Generated/Fact`, Mountain generated configuration) and vendored
`node_modules`/`Dependency`. Root `turbo.json` now caps the Turbo cache at
`7d` / `4GB`, and root Cargo incremental is bounded to workspace dev crates.

---

## See Also 📚

- [User Dotfile](/Doc/filesystem-footprint-user-dotfile) - what is inside `~/.fcd/`.
- [Platform Paths](/Doc/filesystem-footprint-platform-paths) - what is inside each per-OS path.
- [Per Element](/Doc/filesystem-footprint-per-element) - who wrote it.
- [Encapsulation](/Doc/filesystem-footprint-encapsulation) - the self-uninstall direction.

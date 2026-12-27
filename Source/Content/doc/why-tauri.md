---
title: Why Tauri
section: "Why Land"
order: 1
description:
    Tauri gives Land a native desktop shell without bundling Chromium - the
    system WebView renders the UI while a Rust backend owns every OS
    interaction.
---

Electron ships its own Chromium and Node.js inside every app bundle. That means
a Node.js main process and a copy of Chromium duplicating what the OS already
provides. Tauri uses the system WebView - WKWebView on macOS, WebView2 on
Windows, WebKitGTK on Linux - and replaces the Node.js main process with a Rust
backend. The size and memory advantage is structural; no measured MB figure is
claimed here without a build artifact to weigh.

## No bundled Chromium

| Attribute                     | Electron (VS Code)                 | [Land](https://github.com/CodeEditorLand/Land) (Tauri)        |
| ----------------------------- | ---------------------------------- | ------------------------------------------------------------- |
| Bundled runtime               | Chromium + Node.js                 | None - system WebView                                         |
| Main process language         | JavaScript (Node.js)               | Rust ([Mountain](https://github.com/CodeEditorLand/Mountain)) |
| Renderer processes per window | 3 (main, renderer, extension host) | 1 WebView                                                     |
| Binary size baseline          | Bundles Chromium and Node.js       | No bundled Chromium or Node.js main process                   |

The size advantage is structural: nothing to strip, Chromium is not included.

## Rust backend instead of Node.js main process

In Electron, every native OS operation - opening a dialog, spawning a terminal,
reading the keychain - calls through a Node.js native addon or IPC bridge. In
Tauri, [Mountain](https://github.com/CodeEditorLand/Mountain) calls OS APIs directly via the `tauri`, `portable-pty`,
`keyring`, and `notify` crates.

The practical result is a different call path: file reads go through
`tokio::fs::read` rather than a JSON IPC round-trip; terminal resize sends
SIGWINCH directly rather than through a bridge serialization layer. No fixed
millisecond comparison is claimed without a benchmark on the same workload.

## What It Costs

The gaps are specific, not general. Tauri 2.x does not expose the full macOS
NSWindowTabGroup API. The `nativeHost:newWindowTab`, `showPreviousWindowTab`,
and related handlers are correct no-ops because the underlying API is not in
Tauri's surface. Some macOS-only APIs that Electron exposes through native
addons also have no Tauri equivalent and require platform-specific Rust code.

The workspace vendors and patches the Tauri ecosystem under
`Dependency/Tauri/`; `Land/Cargo.toml` redirects the Tauri crates through
`[patch.crates-io]` (Tauri itself is pinned to `2.13.1` in that table). Those
redirects are version-sensitive.

> **WARNING**: WebView2 (Windows) and WebKitGTK (Linux) differ from WKWebView
> (macOS). macOS is the primary development path; other platforms may have
> rendering differences.

## [Cocoon](https://github.com/CodeEditorLand/Cocoon) is still Node.js

Tauri removes Node.js from the main process. It does not remove it from the
extension host. [Cocoon](https://github.com/CodeEditorLand/Cocoon) - the VS Code extension host sidecar - is still a
Node.js process managed by [Mountain](https://github.com/CodeEditorLand/Mountain). The architecture isolates Node.js to
extension execution rather than making it the main process that owns all OS
calls.

## Typed IPC via invoke

[Wind](https://github.com/CodeEditorLand/Wind) calls [Mountain](https://github.com/CodeEditorLand/Mountain) handlers through `@tauri-apps/api`'s `invoke()`. Each call
maps to a `#[tauri::command]` Rust function. Tauri deserializes JSON into typed
Rust parameters at the boundary - wrong shape means the call fails before
[Mountain](https://github.com/CodeEditorLand/Mountain)'s handler runs. No duck-typing at the IPC boundary.

## Security model: command allowlist

Every Rust function callable from the WebView must be explicitly registered.
There is no `nodeIntegration` mode. The set of callable commands is defined in
Rust code, not in a config flag that can be set to `true` and forgotten.
`Entitlements.plist` and `tauri.conf.json` together define what the FIDDEE
binary is permitted to do on macOS - hardened runtime, keychain, network
client - enforced by macOS itself.

## See Also

- [Why Rust](/Doc/why-rust)
- [Why WebAssembly](/Doc/why-wasm)
- [Deep Dive: Mountain](/Doc/deep-dive-mountain)

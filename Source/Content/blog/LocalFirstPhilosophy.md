---
title: "Local-First Philosophy"
summary:
    "How Land keeps the editor path local-first while sync and portal features
    stay explicit, updated for the current Cocoon, Rest and optional Mist/Air
    layers (2026-12-27)."
publishedAt: "2026-04-02"
tags: ["Local-First", "Architecture", "Privacy"]
author: "CodeEditorLand"
readTime: 4
---

> **Updated 2026-12-27.** This post was first published on 2026-04-02. The
> local-first direction is unchanged; the architecture notes were refreshed for
> the current vanilla Cocoon host, Rest-owned compiled tree, retired Output
> package, and optional Mist DNS/WebSocket features.

[Land](https://github.com/CodeEditorLand/Land)'s editor direction is local-first: the core editor should remain useful
without a portal account or cloud sync. That is different from saying every
planned sync feature is already shipped.

## What Local-First Means Architecturally

"Local-first" is a design constraint, not a marketing term:

- **[Mountain](https://github.com/CodeEditorLand/Mountain)** owns native file, terminal, process, clipboard, IPC, and
  extension integration paths — local OS operations with no required network
  dependency.
- **[Cocoon](https://github.com/CodeEditorLand/Cocoon)** hosts the vanilla VS Code extension host compiled by
  [Rest](https://github.com/CodeEditorLand/Rest), running installed extensions from disk when the APIs they use are
  implemented.
- **[Air](https://github.com/CodeEditorLand/Air)** is the optional background daemon for updates, downloads,
  authentication, indexing, health and security. The core editor does not
  require it for local editing.

The editor opens a native window (Tauri), loads the workbench UI
([Sky](https://github.com/CodeEditorLand/Sky) and [Wind](https://github.com/CodeEditorLand/Wind) in the OS WebView),
starts the extension host (Cocoon), and is functional without an account, a
network connection or a cloud round-trip to open a file, run a terminal or
activate extensions whose APIs are implemented.

```mermaid
flowchart TD
    Window["Native window - Tauri"] --> Sky["Sky - workbench UI in the OS WebView"]
    Sky --> Wind["Wind - Electron-to-Tauri compatibility layer"]
    Wind -->|Tauri commands and events| Mountain["Mountain - native file, terminal, process, clipboard, IPC"]
    Sky -->|extension host| Cocoon["Cocoon - vanilla extension host from Rest"]
    Cocoon -->|Vine gRPC| Mountain
    Air["Air - optional updates, downloads, auth, indexing, health"] -.->|optional layer| Mountain
    Mist["Mist - optional loopback DNS for editor.land and WebSocket transport"] -.->|optional layer| Mountain
```

## The Network Boundary

[Mist](https://github.com/CodeEditorLand/Mist) is an optional local networking
library, not a mandatory part of every build. Its DNS server and WebSocket
transport are **opt-in Cargo features**, both off by default (`default = []`).
When the DNS server is compiled and started, it binds only `127.0.0.1`, answers
the fixed `editor.land` zone records itself (all A records point at loopback),
and refuses every other name rather than forwarding it. There is no upstream
forwarder and no allowlist in the current checkout; DNSSEC signing is not
claimed. Consumers opt in: Air attaches Mist's loopback resolver only when built
with `MistDNS` and enabled at runtime, and Mountain's `MistDNS` /
`MistWebSocket` features are off by default.

Air's background services are optional and do not sit on the core editing path.
The default editor remains functional without any remote service.

## Source-Backed Today

What works locally without a network dependency:

- **[Mountain](https://github.com/CodeEditorLand/Mountain)** provides native-speed file I/O, process management (PTY for
  the integrated terminal), clipboard access, search and configuration
  persistence. Extension workspace/global state use Mountain's
  `storage:get` / `storage:set` IPC handlers; extension secrets use
  `encryption:encrypt` / `encryption:decrypt` backed by AES-256-GCM with a
  machine-stable key derived from a machine UUID hash. Secrets are not portable
  across machines.
- **[Cocoon](https://github.com/CodeEditorLand/Cocoon)** activates extensions from disk by hosting the stock VS Code
  `extensionHostProcess.js` compiled by Rest, in-process on the default
  `CocoonInProcess` route, speaking `RPCProtocol` / `MainContext` over a private
  loopback socket or named pipe. Privileged calls relay to Mountain over Vine
  gRPC. Cocoon has no `effect` dependency and no custom API-factory shim.
- **[Grove](https://github.com/CodeEditorLand/Grove)** hosts Rust/WASM extensions inside a Wasmtime sandbox with
  capability-based isolation, sharing the VS Code API surface with Cocoon.
- **[Wind](https://github.com/CodeEditorLand/Wind)** is the renderer-side Electron-to-Tauri compatibility layer. Its
  preload installs `window.vscode` on a Tauri host; route and transport
  selection chooses Tauri channels/commands, Vine gRPC, ServerWS or the optional
  Mist WebSocket tier.
- **[Sky](https://github.com/CodeEditorLand/Sky)** renders the workbench UI with Astro/Vite and routes events through
  SkyBridge; it loads the VS Code workbench tree from `@codeeditorland/rest`.
- **[Rest](https://github.com/CodeEditorLand/Rest)** compiles the vendored VS Code source with its Rust-native OXC
  pipeline in one process and owns the compiled tree at
  `Element/Rest/Target/Microsoft/VSCode` consumed by Cocoon, Sky and Wind. The
  former Output Element is retired and no longer ships that tree.
- **[Echo](https://github.com/CodeEditorLand/Echo)** provides the bounded work-stealing task scheduler for background
  work.

The Reactor/Proactor execution cores are an opt-in, feature-gated Rust layer
(`ReactorBackend` and granular `Reactor*` features). Default builds keep the
legacy paths; the caches controlled by `LAND_REACTOR_BUILD` are a separate
build-time switch and do not make the editor network-dependent. See
[Reactor and Proactor: Land's Opt-In Rust Backend](/Blog/ReactorProactorBackend).

## Coming Soon

The following features require network and are explicitly separated from the
local-first core:

- Browser-to-daemon portal control
- Peer or cloud sync flows with documented transport and encryption
- Self-hosted marketplace and registry configuration
- Public release artifacts that name exactly which services are enabled

## Why This Architecture Matters

The local-first constraint forces honest answers about what the editor
fundamentally is. If the editor cannot function without a network connection, it
is not a local editor — it is a terminal into someone else's machine. By
building network-dependent features as optional layers (Air, Mist, portal
services) on top of a local core (Mountain, Cocoon, Wind, Sky, Rest), Land
keeps the promise: the editor is yours, on your machine, regardless of network
state.

Local-first is the design constraint. Portal and cloud sync surfaces are in
development and not yet available in the editor.

## Source References

- `Land/Element/Cocoon/README.md`, `package.json`, `Source/Bootstrap/Implementation/Cocoon/Main.ts`.
- `Land/Element/Rest/README.md` and `Documentation/GitHub/Building.md` for the compiled VS Code tree.
- `Land/Element/Mist/README.md`/source and the refreshed [Mist](/Doc/mist) reference.
- `Land/Element/Air/README.md` and the refreshed [Air](/Doc/air) reference.
- `Site/Source/Content/Doc/{cocoon,wind,sky,rest,mist,air,local-first-protocol}.md`.

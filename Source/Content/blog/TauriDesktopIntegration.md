---
title: "Tauri Desktop Integration in Land"
summary: "How Mountain uses Tauri for a native editor shell without bundling
    Chromium, and how the current Maintain profiles build it."
publishedAt: "2026-04-02"
tags: ["Tauri", "Rust", "Desktop", "Architecture"]
author: "CodeEditorLand"
readTime: 5
---

Code Editor Land uses `Tauri` through the [`Mountain`](https://github.com/CodeEditorLand/Mountain) element. `Tauri` lets the
editor use the operating system WebView instead of bundling Chromium, while
[`Mountain`](https://github.com/CodeEditorLand/Mountain) keeps native services in `Rust`.

The source-backed claim is architectural: no bundled Chromium in the `Tauri`
desktop path, native `Rust` service code in [`Mountain`](https://github.com/CodeEditorLand/Mountain), and configured targets
for multiple operating systems. Size, memory and startup advantages are a
design intent, not published benchmark numbers. Any such figures require a
repeatable benchmark run against a defined project and machine configuration.

## The Electron Problem

VS Code with a medium project uses hundreds of megabytes of RAM, and each open
window carries its own Chromium renderer process with a full heap. Every OS
interaction crosses a serialized JSON IPC pipe. Exact memory and latency
figures depend on the machine and project state; they are not published
benchmark numbers here.

Tauri replaces the Electron shell with a native binary that delegates rendering
to the OS WebView: WKWebView on macOS, WebView2 on Windows, WebKitGTK on Linux.
The intended result is a smaller binary, lower memory use and direct FFI access
to native operations; treat that as the reason to measure, not a measured
claim.

## [Mountain](https://github.com/CodeEditorLand/Mountain): The Tauri Application

[`Mountain`](https://github.com/CodeEditorLand/Mountain) implements the Tauri application lifecycle. The current boot path is
organized as `Boot::Fn` over the leaves `Parse`, `Setup`, `State`, `Window` and
`Run` in
[`Element/Mountain/Configuration/Source/Binary/Main/Entry.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Configuration/Source/Binary/Main/Entry.rs):

- **Boot prelude**: claims or forwards the single-instance lock before
  environment, keyring, logging or runtime setup; installs the panic hook
  before building the Tokio runtime; parses CLI queries; seeds state and the
  workspace; starts the Echo scheduler.
- **Window**: builds the Tauri application with plugins, custom URI schemes
  (`land:`, `vscode-file:`, `vscode-webview:`) and the invoke handler.
- **Setup**: registers the `land://` service registry, starts the DNS/optional
  Mist WebSocket services, and runs the lifecycle setup that spawns post-setup
  work.
- **Post-setup services**: initializes configuration and extension manifests,
  starts the Vine gRPC server on `127.0.0.1:50051` (with Cocoon's `50052` in
  the same pool), and launches the Cocoon sidecar when the route selects it.

The current `ApplicationRunTime` and `ApplicationState` modules remain under
`Element/Mountain/Configuration/Source/`. The exact historical call chain in
the original 2026-04 post (`main.rs -> Binary::Main -> Build -> Register ->
Initialize -> Services`) is superseded by the `Boot`/`Parse`/`Setup`/`State`/
`Window`/`Run` structure.

## Cocoon Is a Vanilla Extension Host

The Cocoon that Mountain launches is no longer an Effect-TS service stack or a
custom API shim. It is a Node.js sidecar whose compiled entry is
`Element/Cocoon/Target/Bootstrap/Implementation/Cocoon/Main.js`. On the default
`CocoonInProcess` hosting route, that entry imports the vanilla VS Code
`extensionHostProcess.js` compiled by Rest in the same process and speaks the
stock `RPCProtocol` / `MainContext` protocol over a private loopback socket or
named pipe. It also serves `Vine.CocoonService` gRPC on loopback port `50052`
(`COCOON_GRPC_PORT`).

Mountain spawns the sidecar with `VSCODE_PARENT_PID` and initialization data,
connects its Vine client to Cocoon's gRPC server with retry/backoff, and owns
health monitoring and restart. The sidecar self-handshakes over `RPCProtocol`;
Mountain does not send the legacy `$initialHandshake`/`initExtensionHost`
handshake in the current launch path. For the full sequence, see
[Application Startup Handshake](/Blog/ApplicationStartupHandshake) and the
current [Cocoon](/Doc/cocoon) reference.

## ApplicationRunTime and State

[`Mountain`](https://github.com/CodeEditorLand/Mountain) implements the abstract service traits from [`Common`](https://github.com/CodeEditorLand/Common) through its
runtime and environment modules. `ApplicationRunTime` owns execution,
`ApplicationState` is the thread-safe state holder, `MountainEnvironment`
implements the provider traits, and `Track` dispatches incoming requests. The
old "declarative ActionEffect" wording described an earlier execution model;
the current source tree keeps `RunTime::{ApplicationRunTime, Execute, Shutdown}`
and the `Environment/*` providers.

Key [`Mountain`](https://github.com/CodeEditorLand/Mountain) modules:

| Module                        | Role                                                                                                    |
| :---------------------------- | :------------------------------------------------------------------------------------------------------ |
| `RunTime::ApplicationRunTime` | Execution engine and graceful shutdown                                                                  |
| `ApplicationState`            | Thread-safe state, DTOs, persistence and recovery                                                       |
| `Environment/*`               | Concrete implementations of Common provider traits (filesystem, documents, terminal, etc.)              |
| `Track`                       | Request dispatcher routing frontend and sidecar commands into native handlers                           |
| `Vine/*` / `Transport/*`      | gRPC IPC layer, generated protobuf bindings, renderer transports                                        |
| `ExtensionManagement`         | Extension discovery, manifest parsing, VSIX installation                                                |
| `ProcessManagement`           | Sidecar lifecycle, Node.js resolution (nvm, fnm, asdf, volta, homebrew, shipped), Cocoon health/restart |
| `Update`                      | Self-update via Tauri's updater and optional Air delegation                                             |

## IPC: Two Layers, Two Jobs

The editor has two independent IPC paths:

### Sky and Wind to Mountain — Tauri IPC

Sky renders the workbench UI and Wind is the renderer-side Electron-to-Tauri
compatibility layer. Wind's `Source/Preload.ts` installs `window.vscode` on a
Tauri host and dispatches `land-preload-ready`; the workbench's service calls
reach Mountain through Tauri commands and events (or the route's selected
channel transport). This path handles native work: files, terminals, clipboard,
search, configuration and workbench events. Wind selects its renderer transport
per route (`TauriMainProcessService`, `TauriChannelClient`, gRPC, ServerWS or
the Mist WebSocket tier); it does not assume every route uses one wire.

### Mountain to Cocoon — Vine gRPC

Mountain and Cocoon communicate over the Vine gRPC protocol. Mountain's server
listens on `127.0.0.1:50051`; Cocoon's `Vine.CocoonService` listens on
`127.0.0.1:${COCOON_GRPC_PORT || 50052}`. Mountain sends reverse
`cocoon:notify` / `cocoon:request` calls into the hosted extension host, and
Cocoon relays `MainContext` calls back to Mountain. The extension host's own
protocol with Cocoon is the stock `RPCProtocol` over a loopback socket or named
pipe, not gRPC.

[`Mist`](https://github.com/CodeEditorLand/Mist) provides an optional loopback DNS
zone and optional JSON-RPC WebSocket transport behind opt-in Cargo features. It
is not a universal transport for all editor traffic.

## Platform Targets

The repository contains Tauri configuration for macOS, Windows, Linux, iOS and
Android. A configured target is not the same as a published installer or a
verified release artifact. The desktop build is single-variant through
`Maintain Build --Variant <name>` or `--Profile <name>`.

| Platform | Status                                                                                                  |
| :------- | :------------------------------------------------------------------------------------------------------ |
| macOS    | Primary development target; Tauri bundle and signing/notarization steps exist                           |
| Windows  | Tauri configuration and WebView2 bootstrapper settings; Windows packaging is built by Maintain profiles |
| Linux    | Tauri configuration exists; integration still needs release validation                                  |
| iOS      | Tauri mobile configuration exists                                                                       |
| Android  | Tauri mobile configuration exists                                                                       |

## Build Commands

> **Updated 2026-12-27.** The `Maintain/Debug/Build.sh` and
> `Maintain/Release/Build.sh` commands in the original 2026-04 post are retired.
> The current build is `Maintain Build --Profile <name>`; the current
> `-reactor` variations, flavor overlay and verification commands are in
> [Building with Reactor](/Doc/reactor-build).

```sh
# Full Electron debug profile with the bundled workbench
Maintain Build --Profile debug-electron-bundled

# Lighter iteration profile
Maintain Build --Profile debug-mountain

# Production profile (or production-bundled for the bundled workbench)
Maintain Build --Profile production

# Generated Reactor variation of the Electron debug profile
Maintain Build --Profile debug-electron-bundled-reactor

# Launch an existing build without rebuilding
Maintain Run --Profile debug-mountain
```

At HEAD there are **48 base route profiles** and **48 generated `-reactor`
variations** (96 generated builds), 23 route presets, 10 shell variants, 6
flavor entries and 7 icon variants. `--Flavor Reactor` is an orthogonal feature
overlay that adds `ReactorBackend`; it is not a tier or packaging flavor.
`LAND_REACTOR_BUILD` is a default-on cache/timing switch and does not turn on
the gated runtime by itself. The generated Cargo aliases (for example
`cargo land-debug-electron-bundled-reactor`) build or check Mountain only and
do not run the full Tauri packaging pipeline.

For the current build stages and profile model, see
[Build System Design](/Blog/BuildSystemDesign); for the CLI, manual, codegen
and verified server build scope, see
[Build Manual and Profiles](/Blog/BuildManualAndProfiles).

## NLnet Funding

This work is funded through the
[NGI0 Commons Fund](https://nlnet.nl/commonsfund/), established by
[NLnet](https://nlnet.nl) with financial support from the European Commission's
Next Generation Internet program, and is developed by [PlayForm](https://PlayForm.Cloud).

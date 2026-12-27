---
title: "First Launch Checkpoints"
section: "Guide"
order: 6
description:
    "What to observe after the build, in order, and the first place to look when
    a checkpoint does not happen."
---

The build pages end at the same sentence: the editor window opens. This page is the
sequence a first launch actually runs, the evidence each checkpoint leaves, and the first
place to look when one does not happen. It is not a second troubleshooting index; it is the
order the system starts in, so a reader can stop at the first checkpoint that never arrives
instead of guessing at the last one.

The evidence below is read from the current startup implementation and the build guide:
`Element/Mountain/Configuration/Source/Binary/Main/Entry.rs`,
`Element/Mountain/Configuration/Source/LandFixTier.rs` and
`Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts` own the two process starts,
[Installation](/Doc/installation) owns the artifact paths, and
[Troubleshooting](/Doc/troubleshooting) owns the recovery procedures this page links to.
[Application Startup and Handshake](/Doc/workflow-startup) owns the three-phase narrative
this page walks.

## Before You Launch 🚦

| Check                                      | Where                                                           | Source                       |
| ------------------------------------------ | --------------------------------------------------------------- | ---------------------------- |
| The native binary exists                   | `Element/Mountain/Target/debug/Mountain` (`.exe` on Windows)    | Installation, Artifact Paths |
| The macOS bundle exists                    | `Element/Mountain/Target/debug/bundle/macos/`                   | Installation, Artifact Paths |
| The compiled VS Code tree exists           | `Element/Rest/Target/Microsoft/VSCode/out/vs`                   | Installation, Artifact Paths |
| The extension host entry point exists      | `Element/Cocoon/Target/Bootstrap/Implementation/Cocoon/Main.js` | Installation, Artifact Paths |
| A bundled profile's workbench assets exist | `Element/Sky/Target/Static/Bundled/`                            | Installation, Artifact Paths |

Launch the binary directly, or start the development server through Maintain:

```sh
./Element/Mountain/Target/debug/Mountain
```

```sh
Maintain Run --Profile debug-mountain
```

`Maintain Build` builds; it has no run flag. `Maintain Run` starts the development server
against an existing build (`--HotReload` and `--Watch` default to true,
`--LiveReloadPort` defaults to `3001`). Reactor runtime is opt-in and feature-gated:
unless the build selected a `-reactor` profile, `--Flavor Reactor`, or
`CargoFeatures=ReactorBackend`, the launch exercises the legacy paths.
`LAND_REACTOR_BUILD` only controls build caches/timings.

## The Checkpoints 🧭

Read these in order. Each one is a phase boundary in the startup sequence, not a step a
reader performs.

### 1. The process starts and a window opens

The OS launches the Mountain binary. Mountain's `Boot::Fn` claims/forwards the
single-instance lock before environment, keyring, logging or runtime setup, installs the
panic hook, builds the Tokio runtime, parses CLI queries, seeds state and workspace, then
builds the Tauri app and runs setup and the event loop. The window is the first visible
evidence that the native process is alive.

Source: `Land/Element/Mountain/Configuration/Source/Binary/Main/Entry.rs` (`Boot::Fn` and
its `Parse`, `Setup`, `State`, `Window` leaves); [Application Startup and Handshake](/Doc/workflow-startup),
Phase 1.

### 2. Mountain's tier banner appears

`LandFixTier::LogResolvedTiers()` logs one ISO-timestamped `[LandFix:Tier] <Key>=<Value>`
line per key in the generated `Environment` table, preferring the runtime environment over
the baked value. It runs from the boot path before the Tokio runtime spawns tasks, so the
lines record the configuration the running binary resolved.

Source: `Land/Element/Mountain/Configuration/Source/LandFixTier.rs` (`LogResolvedTiers`,
reading `Element/Mountain/Configuration/Generated/Rest/Environment.rs`).

### 3. Cocoon hosting is selected

Cocoon's `HostingPlan()` selects the hosting mode and `Main.ts` logs
`[cocoon] hosting <Name>: <Reason>`. The default `CocoonInProcess` path imports the vanilla
extension host `extensionHostProcess.js` in-process - there is no `bootstrap-fork.js`
child spawn in the default launch. `CocoonChild` is opt-in via `LAND_EXTHOST_CHILD=1`;
`WebWorker`, `ServerChild` (the vanilla server owns the child) and `None` remain available
for their routes. `Main.ts` throws `Cocoon:Hosting:<Name>:Unsupported` for unsupported
hosting (currently `WASM`).

Source: `Land/Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts`;
`Element/Cocoon/Source/Configuration/Variants/Value/HostingVariants.ts`;
`Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Hosting.ts`.

### 4. Cocoon's gRPC server and handshake start

In the in-process path `RunParent()` listens on its named pipe/socket, imports the
extension host in-process, runs the Ready/Initialized/RPC handshake, registers
`MainContext` handlers, and starts the Cocoon Vine gRPC server on
`127.0.0.1:${COCOON_GRPC_PORT || 50052}` beside the socket listener. If the gRPC server
fails to start, `Main.ts` logs `[cocoon] failed to start gRPC server:` with the cause.

Source: `Land/Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts` (module
contract and `StartServer`); `Element/Cocoon/Source/Protocol/Server/Function/Lifecycle/Start.ts`.

### 5. The extension host is driven

`StartHost` installs the reverse bridge, registers main handlers and calls `Drive(RPC,
ExtHostContext, InitData)` to drive the workspace, configuration and extension services.
A failure while driving logs `[cocoon] failed to drive extension host:`; a failure
installing the reverse bridge logs `[cocoon] failed to install reverse bridge:`. In the
default in-process path the extension host shares Mountain's process lifetime.

Source: `Land/Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts` (`StartHost`,
`Drive`).

### 6. The workbench paints its first frame

Tauri loads the workbench shell in the webview. `Wind/Source/Preload.ts` installs
`window.vscode` on a Tauri host and dispatches `land-preload-ready`, shimming
`ipcRenderer` and `process` for the Tauri host. The workbench renders its chrome; the
workbench does not block paint on extension activation, and contributed UI arrives as the
extension stream reports each `activatedExtension` event.

Source: `Land/Element/Wind/Source/Preload.ts`; `Land/Element/Sky/Source/Function/Sky/Bridge.ts`;
[Application Startup and Handshake](/Doc/workflow-startup), Phase 3.

### 7. The shell is ready for its first workflows

Once the gRPC services are up, the handshake has driven the extension host and the
workbench paints, the dependent workflows can proceed. Two of them are opening a file and
starting an integrated terminal; their pages state the sequence and the failure modes.

- [Opening a File from the UI](/Doc/workflow-open-file)
- [Creating and Interacting with an Integrated Terminal](/Doc/workflow-terminal)

## When a Checkpoint Does Not Happen 🔎

Stop at the first checkpoint that never arrives. This table names the first check and the
page that owns the recovery.

| Symptom                                            | Where the sequence broke                                    | First check                                                                                                       | Recovery                                                        |
| -------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| No window, process exits immediately               | Phase 1                                                     | The binary and the `.app` bundle exist; macOS code signing                                                        | [Troubleshooting](/Doc/troubleshooting), Code Signing Issues    |
| Window opens, workbench stays blank                | Phase 6 - the workbench never painted                       | Whether `[LandFix:Tier]` lines and `[cocoon] hosting ...` printed, and whether any `[cocoon] failed ...` line did | [Troubleshooting](/Doc/troubleshooting), Blank workbench        |
| `[cocoon] failed to start gRPC server:` appears    | Phase 4 - the gRPC server or the Mountain client failed     | `lsof -i :50051 -i :50052` for an orphaned process; the `[cocoon] failed to start gRPC server:` line              | [Troubleshooting](/Doc/troubleshooting), Blank workbench        |
| `[cocoon] failed to drive extension host:` appears | Phase 5 - the extension-host handshake/drive failed         | The line's cause in the terminal/dev log; `Trace=cocoon,grpc` and `Record=1` in `.env.Land.Diagnostics`           | [Troubleshooting](/Doc/troubleshooting), Blank workbench        |
| Crash during extension-host initialization         | Phase 5 - the initialization payload was incomplete         | `dataFolderName` in the initialization data                                                                       | [Troubleshooting](/Doc/troubleshooting), `dataFolderName` crash |
| Chrome paints, extension contributions missing     | Phase 5/6 - activation stream stalled                       | The `activatedExtension` events and `[cocoon] failed to drive extension host:`                                    | [Troubleshooting](/Doc/troubleshooting), Extension not loading  |
| First launch is slow, later launches are not       | Phase 2, extension scan - the pre-baked manifest was absent | Whether `Element/Rest/Target/Microsoft/VSCode/extensions.manifest.json` exists                                    | [Troubleshooting](/Doc/troubleshooting)                         |
| A `CocoonChild` survives Mountain's exit           | Phase 5 - child-mode parent watch did not terminate it      | Whether `LAND_EXTHOST_CHILD=1` selected child hosting; parent-watch lifecycle                                     | [Troubleshooting](/Doc/troubleshooting)                         |

## What Is Not Evidence ⚠️

A window that opens is not proof the extension host connected. The workbench paints its
chrome before extension activation finishes, so a shell with no extension contributions can
look like a working editor. The boot log's order is the evidence: the `[LandFix:Tier]`
lines, then `[cocoon] hosting <Name>: <Reason>`, then absence of
`[cocoon] failed to start gRPC server:` / `[cocoon] failed to drive extension host:`,
then the first frame. A blank workbench is almost always a startup problem rather than a
rendering problem.

## Related Documentation 📖

- [Installation](/Doc/installation) - artifact paths, the build steps and code signing
- [Getting Started](/Doc/getting-started) - the build walked step by step, with recovery
- [Application Startup and Handshake](/Doc/workflow-startup) - the three startup phases and the failure table
- [Troubleshooting](/Doc/troubleshooting) - build, startup, extension and signing failures
- [Choosing a Build Path](/Doc/choosing-a-build-path) - which build page to follow first
- [Reactor and Proactor](/Doc/reactor) - opt-in runtime cores and the `Reactor` flavor

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

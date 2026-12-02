---
title: "First Launch Checkpoints"
section: "Guide"
order: 6
description:
    "What to observe after the build, in order, and the first place to look when
    a checkpoint does not happen."
navTitle: "First Launch Checkpoints"
---

The build pages end at the same sentence: the editor window opens. This page is the
sequence a first launch actually runs, the evidence each checkpoint leaves, and the first
place to look when one does not happen. It is not a second troubleshooting index; it is the
order the system starts in, so a reader can stop at the first checkpoint that never arrives
instead of guessing at the last one.

The source is the startup workflow and the build guide:
[Application Startup and Handshake](/Doc/workflow-startup) owns the three phases,
[Installation](/Doc/installation) owns the artifact paths, and
[Troubleshooting](/Doc/troubleshooting) owns the recovery procedures this page links to.

## Before You Launch 🚦

| Check | Where | Source |
| --- | --- | --- |
| The native binary exists | `Element/Mountain/Target/debug/Mountain` | Installation, Artifact Paths |
| The macOS bundle exists | `Element/Mountain/Target/debug/bundle/macos/` | Installation, Artifact Paths |
| The extension host entry point exists | `Element/Cocoon/Target/Main.js` | Installation, Artifact Paths |
| A bundled profile's workbench assets exist | `Element/Sky/Target/Static/Bundled/` | Installation, Artifact Paths |

Launch the binary directly, or use the development launcher:

```sh
./Element/Mountain/Target/debug/Mountain
```

```sh
./Maintain/Debug/Run.sh --profile debug-mountain
```

`Build.sh` builds; it has no run flag. `Run.sh` starts a hot-reloading session against an
existing build.

## The Checkpoints 🧭

Read these in order. Each one is a phase boundary in the startup workflow, not a step a
reader performs.

### 1. The process starts and a window opens

The OS launches the Mountain binary; Tauri creates its builder and runs the setup hook,
where `AppState`, the `MountainEnvironment` and the `AppRuntime` are created. The window is
the first visible evidence that the native process is alive.

Source: [Application Startup and Handshake](/Doc/workflow-startup), Phase 1.

### 2. Mountain's startup lines appear

The boot log carries Mountain's `[LandFix:Tier]` lines before the Tokio runtime spins up.
If the process dies before this line, the failure is in the native start, not in the
workbench.

Source: [Application Startup and Handshake](/Doc/workflow-startup), "What you should see".

### 3. Cocoon binds its gRPC server

Cocoon's bootstrap binds its own server on port 50052 and prints
`RPCServer bound on port 50052`. This must complete before Mountain's 30-second connection
budget expires. If the line never appears, Cocoon never bootstrapped.

Source: [Application Startup and Handshake](/Doc/workflow-startup), Phase 2, stage 3.

### 4. The handshake completes

Cocoon TCP-probes Mountain on port 50051 and sends `$initialHandshake`. Mountain answers
with the `initExtensionHost` request, carrying the initialization payload. This is the hard
ordering constraint that gates extension activation.

Source: [Application Startup and Handshake](/Doc/workflow-startup), Phase 2, stages 5-6.

### 5. The workbench paints its first frame

Tauri loads the workbench shell, the preload shims `window.vscode`, the Wind `AppLayer` is
composed, and `Workbench.startup()` creates the activity bar, status bar, side bar, editor
part and the editor pane. The workbench does not block paint on extension activation: the
chrome renders first and contributed UI arrives as the extension stream reports each
`activatedExtension` event.

Source: [Application Startup and Handshake](/Doc/workflow-startup), Phase 3.

### 6. Extension contributions arrive

The extension host activates enabled extensions, up to eight in parallel, in dependency
order. The workbench subscribes to a gRPC stream from Cocoon that relays
`activatedExtension` events, so the command palette and language features populate
progressively. A quiet stream looks like a working shell.

Source: [Application Startup and Handshake](/Doc/workflow-startup), Phase 2, stage 6 and
Phase 3, step 5.

### 7. The shell is ready for its first workflows

Once the handshake completes and the workbench paints, the dependent workflows can proceed.
The two a reader usually meets first are opening a file and starting an integrated
terminal; their pages state the sequence and the failure modes.

- [Opening a File from the UI](/Doc/workflow-open-file)
- [Creating and Interacting with an Integrated Terminal](/Doc/workflow-terminal)

## When a Checkpoint Does Not Happen 🔎

Stop at the first checkpoint that never arrives. The startup workflow's failure table names
where the sequence broke; this table names the first check and the page that owns the
recovery.

| Symptom | Where the sequence broke | First check | Recovery |
| --- | --- | --- | --- |
| No window, process exits immediately | Phase 1 | The binary and the `.app` bundle exist; macOS code signing | [Troubleshooting](/Doc/troubleshooting), Code Signing Issues |
| Window opens, workbench stays blank | Phase 2, stage 5 - `$initialHandshake` never arrived | Whether `RPCServer bound on port 50052` printed at all | [Troubleshooting](/Doc/troubleshooting), Blank workbench |
| `RPCServer bound` never prints | Phase 2, stage 3 - another process holds 50052 | `lsof -i :50051 -i :50052` for an orphaned Cocoon | [Troubleshooting](/Doc/troubleshooting), Blank workbench |
| Crash during `initExtensionHost` | Phase 2, handshake response | `dataFolderName` in the initialization data | [Troubleshooting](/Doc/troubleshooting), `dataFolderName` crash |
| Chrome paints, extension contributions missing | Phase 2, stage 6 - activation stream stalled | The `activatedExtension` events | [Troubleshooting](/Doc/troubleshooting), Extension not loading |
| First launch is slow, later launches are not | Phase 1, step 2 - the pre-baked manifest was absent | Whether `extensions.manifest.json` exists | [Troubleshooting](/Doc/troubleshooting) |
| Cocoon survives Mountain's exit | Phase 1, step 4 - the child was not tied to the parent | `VSCODE_PARENT_PID` in the spawned environment | [Troubleshooting](/Doc/troubleshooting) |

## What Is Not Evidence ⚠️

A window that opens is not proof the extension host connected. The workbench paints its
chrome before extension activation finishes, so a shell with no extension contributions can
look like a working editor. The boot log's order is the evidence: Mountain's
`[LandFix:Tier]` lines, then Cocoon's `RPCServer bound on port 50052`, then the handshake,
then the first frame. A blank workbench is almost always a handshake problem rather than a
rendering problem.

## Related Documentation 📖

- [Installation](/Doc/installation) - artifact paths, the two build steps and code signing
- [Getting Started](/Doc/getting-started) - the build walked step by step, with recovery
- [Application Startup and Handshake](/Doc/workflow-startup) - the three startup phases and the failure table
- [Troubleshooting](/Doc/troubleshooting) - build, startup, extension and signing failures
- [Choosing a Build Path](/Doc/choosing-a-build-path) - which build page to follow first

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

---
title: "Workflow Overview"
section: "Reference"
order: 20
description: "High-level overview of Land's architecture and the core workflows that drive the application - from startup and file I/O to extension execution and SCM integration."
---

Our system is composed of four primary components, each in its own repository:

---

## Primary Components

- **[`Common`](https://github.com/CodeEditorLand/Common) 🧑🏻‍🏭 (Rust Crate):** The abstract core library. It defines the
  architectural "language" of the application through traits, data structures
  (DTOs), and a declarative Effect system. It has no knowledge of the final
  implementation.
- **[`Mountain`](https://github.com/CodeEditorLand/Mountain) ⛰️ (Rust Application):** The native backend. It is a Tauri
  application that implements the abstract traits from [`Common`](https://github.com/CodeEditorLand/Common), manages the
  native OS interactions, runs a gRPC server, and orchestrates the [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)
  sidecar process.
- **[`Wind`](https://github.com/CodeEditorLand/Wind) 🍃 & [`Sky`](https://github.com/CodeEditorLand/Sky) 🌌 (TypeScript UI):** The frontend. [`Wind`](https://github.com/CodeEditorLand/Wind) is the renderer-side `Electron` → `Tauri` compatibility layer
  (preload globals, route/transport selection and the renderer IPC bridge); it does not use `Effect-TS`. [`Sky`](https://github.com/CodeEditorLand/Sky) is the `Astro`-based UI
  layer that renders the editor interface from the Rest-compiled workbench and bridges `sky://` events to the
  workbench via `SkyBridge`.
- **[`Cocoon`](https://github.com/CodeEditorLand/Cocoon) 🦋 (TypeScript Application):** The Node.js extension host managed by
  [`Mountain`](https://github.com/CodeEditorLand/Mountain). It hosts the vanilla VS Code extension host compiled by [`Rest`](https://github.com/CodeEditorLand/Rest) in-process and speaks the stock `RPCProtocol`/`MainContext` protocol; extensions receive the stock `vscode` API rather than a hand-written shim.

Communication between [`Mountain`](https://github.com/CodeEditorLand/Mountain) and [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) is handled via the loopback **Vine gRPC** service (plus a private loopback socket/named pipe for the hosted extension host's stock `RPCProtocol`), while
communication between [`Mountain`](https://github.com/CodeEditorLand/Mountain) and [`Wind`](https://github.com/CodeEditorLand/Wind)/[`Sky`](https://github.com/CodeEditorLand/Sky) is handled via **Tauri Events
and Commands** (or Vine gRPC on `VineGRPC` routes).

---

## Core Workflows

Each workflow below has its own page; the summary says what that page covers.

1.  [**Application Startup & Handshake**](/Doc/workflow-startup)
    - _Describes the complete end-to-end process of launching [`Mountain`](https://github.com/CodeEditorLand/Mountain),
      spawning [`Cocoon`](https://github.com/CodeEditorLand/Cocoon), and establishing a stable, initialized state for both
      the UI and the extension host._

2.  [**Opening a File from the UI**](/Doc/workflow-open-file)
    - _Details the flow from a user clicking a file in the explorer to the
      content being read from disk by [`Mountain`](https://github.com/CodeEditorLand/Mountain) and rendered in an editor by
      [`Wind`](https://github.com/CodeEditorLand/Wind)._

3.  [**Invoking a Language Feature (Hover Provider)**](/Doc/workflow-hover-provider)
    - _A key example of bi-directional communication, showing how an extension
      in [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) registers a feature, [`Mountain`](https://github.com/CodeEditorLand/Mountain) orchestrates the request, and
      the result is displayed in the [`Wind`](https://github.com/CodeEditorLand/Wind) UI._

4.  [**Saving a File with Save Participants**](/Doc/workflow-save-participants)
    - _Explains the advanced process of intercepting a save event, allowing an
      extension in [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) to modify a file (e.g., for formatting) before
      [`Mountain`](https://github.com/CodeEditorLand/Mountain) writes it to disk._

5.  [**Executing a Command from the Command Palette**](/Doc/workflow-command-palette)
    - _Illustrates the unified command system, showing how [`Mountain`](https://github.com/CodeEditorLand/Mountain)'s command
      registry can seamlessly dispatch execution to either a native Rust handler
      or a proxied command in [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)._

6.  [**Creating and Interacting with a Webview Panel**](/Doc/workflow-webview)
    - _Details the full lifecycle of extension-contributed UI, from [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)
      requesting a panel to [`Mountain`](https://github.com/CodeEditorLand/Mountain) managing the native webview window and
      proxying messages back and forth._

7.  [**Creating and Interacting with an Integrated Terminal**](/Doc/workflow-terminal)
    - _A deep dive into native process management, showing how [`Mountain`](https://github.com/CodeEditorLand/Mountain) spawns
      a PTY process and streams its I/O to both the [`Wind`](https://github.com/CodeEditorLand/Wind) frontend and the
      [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) extension host._

8.  [**Source Control Management (SCM)**](/Doc/workflow-scm)
    - _Outlines how the built-in Git extension in [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) uses [`Mountain`](https://github.com/CodeEditorLand/Mountain) as a
      service to run native `git` commands and then populates the SCM view in
      the UI with the results._

9.  [**User Data Synchronization**](/Doc/workflow-user-data-sync)
    - _Describes the end-to-end process of syncing user settings. It covers user
      authentication, fetching data from a remote store, performing a three-way
      merge, applying changes locally, and notifying all parts of the
      application._

10. [**Running Extension Tests**](/Doc/workflow-extension-tests)
    - _Explains the "Extension Development Host" model, where a second, isolated
      instance of the application is launched to run tests, with the test
      [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) instance remote-controlling the main UI._

11. [**Tier-Gated Implementation Selection**](/Doc/workflow-tier-gated-implementation-selection)
    - _Describes how the `.env.Land` file propagates through [`Maintain`](https://github.com/CodeEditorLand/Maintain)'s build
      pipeline into [`Mountain`](https://github.com/CodeEditorLand/Mountain)'s [`build.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/build.rs), Cocoon's generated route/define configuration, and
      [`Sky`](https://github.com/CodeEditorLand/Sky)'s Vite define map - allowing each capability with more than one viable
      implementation (gRPC vs native, JS glob vs `globset`, etc.) to live in the
      codebase simultaneously and be selected at build time without duplicating
      call sites._

## Work in Progress (Documentation) 🚧

The following workflows are implemented in the codebase but are pending detailed
documentation.

- **Tree View Data Flow**
    - _Describes how the UI requests children for a tree view node, and how
      [`Mountain`](https://github.com/CodeEditorLand/Mountain) proxies this request to the correct `TreeDataProvider` in
      [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)._
- **Custom Editor Lifecycle**
    - _Details the process of opening a file in a custom editor, handling edits,
      saving custom document data, and managing backups and reverts._
- **Debugging Session Lifecycle**
    - _Outlines the flow from launching a debug configuration to [`Mountain`](https://github.com/CodeEditorLand/Mountain)
      starting a debug adapter, and how debug events (breakpoints, step, pause)
      are communicated between the UI, [`Mountain`](https://github.com/CodeEditorLand/Mountain), and [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)._
- **Task Execution**
    - _Explains how tasks defined in `tasks.json` or by extensions are
      discovered and executed, including how their output is piped to a terminal
      view._

---

## System Documentation

The following documents provide in-depth system-level documentation
complementing these workflows. A comprehensive master index is available at
[`README.md`](https://github.com/CodeEditorLand/Land#readme).

| Document                                                                                                             | Topics Covered                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Architecture](/Doc/architecture)                                                                                    | System architecture, process model, IPC architecture, service layer design                                                                                                                                                                                                                                                                                                                             |
| [BuildPipeline](/Doc/build-pipeline)                                                                                 | Build stages, env propagation, profile system, artifact layout                                                                                                                                                                                                                                                                                                                                         |
| [EditorCore](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/EditorCore.md)                 | Workbench adaptation, [Wind](https://github.com/CodeEditorLand/Wind) service layer, command dispatch, workbench variants                                                                                                                                                                                                                                                                               |
| [Polyfills](/Doc/polyfills)                                                                                          | Preload shim, SkyBridge, [Cocoon](https://github.com/CodeEditorLand/Cocoon) prelude, [Rest](https://github.com/CodeEditorLand/Rest) transforms, [Worker](https://github.com/CodeEditorLand/Worker) SW                                                                                                                                                                                                  |
| [RustInfrastructure](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/RustInfrastructure.md) | [Common](https://github.com/CodeEditorLand/Common) traits, [Echo](https://github.com/CodeEditorLand/Echo) scheduler, [Mountain](https://github.com/CodeEditorLand/Mountain), [Mist](https://github.com/CodeEditorLand/Mist) DNS, [Air](https://github.com/CodeEditorLand/Air) daemon, [Rest](https://github.com/CodeEditorLand/Rest) OXC, [Vine](https://github.com/CodeEditorLand/Vine) gRPC protocol |
| [InterComponentProtocol](/Doc/api-reference)                                                                         | Tauri IPC, [Vine](https://github.com/CodeEditorLand/Vine) gRPC, Spine protocol, connection lifecycle, health monitoring                                                                                                                                                                                                                                                                                |

### Per-Element Architecture

Each Element has an `Architecture.md` in its [`Documentation/GitHub/`](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub) directory
covering its internal module structure, data flow, and component-specific
implementation details:

| Element                                                    | Language   | Role                      | Doc                                                                                                          |
| ---------------------------------------------------------- | ---------- | ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **[Air](https://github.com/CodeEditorLand/Air)**           | Rust       | Background daemon         | [Architecture](https://github.com/CodeEditorLand/Air/tree/Current/Documentation/GitHub/Architecture.md)      |
| **[Cache](https://github.com/CodeEditorLand/Cache)**       | Rust       | Process-wide caches       | [Architecture](https://github.com/CodeEditorLand/Cache/tree/Current/Documentation/GitHub/Architecture.md)    |
| **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**     | TypeScript | Node.js extension host    | [Architecture](https://github.com/CodeEditorLand/Cocoon/tree/Current/Documentation/GitHub/Architecture.md)   |
| **[Common](https://github.com/CodeEditorLand/Common)**     | Rust       | Abstract core library     | [Architecture](https://github.com/CodeEditorLand/Common/tree/Current/Documentation/GitHub/Architecture.md)   |
| **[Echo](https://github.com/CodeEditorLand/Echo)**         | Rust       | Work-stealing scheduler   | [Architecture](https://github.com/CodeEditorLand/Echo/tree/Current/Documentation/GitHub/Architecture.md)     |
| **[Grove](https://github.com/CodeEditorLand/Grove)**       | Rust       | WASM extension host       | [Architecture](https://github.com/CodeEditorLand/Grove/tree/Current/Documentation/GitHub/Architecture.md)    |
| **[Mist](https://github.com/CodeEditorLand/Mist)**         | Rust       | DNS isolation server      | [Architecture](https://github.com/CodeEditorLand/Mist/tree/Current/Documentation/GitHub/Architecture.md)     |
| **[Maintain](https://github.com/CodeEditorLand/Maintain)** | Rust       | Build orchestration       | [Architecture](https://github.com/CodeEditorLand/Maintain/tree/Current/Documentation/GitHub/Architecture.md) |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Rust       | Native backend (Tauri)    | [Architecture](https://github.com/CodeEditorLand/Mountain/tree/Current/Documentation/GitHub/Architecture.md) |
| **[Exchange](https://github.com/CodeEditorLand/Exchange)** | Rust       | Construction/export plane | [Architecture](https://github.com/CodeEditorLand/Exchange/tree/Current/Documentation/GitHub/Architecture.md) |
| **[Water](https://github.com/CodeEditorLand/Water)**       | Rust       | Parity ledger and probe   | [README](https://github.com/CodeEditorLand/Water/tree/Current/README.md)                                     |
| **[Rest](https://github.com/CodeEditorLand/Rest)**         | Rust       | OXC TypeScript compiler   | [Architecture](https://github.com/CodeEditorLand/Rest/tree/Current/Documentation/GitHub/Architecture.md)     |
| **[SideCar](https://github.com/CodeEditorLand/SideCar)**   | Rust       | Vendored runtime manager  | [Architecture](https://github.com/CodeEditorLand/SideCar/tree/Current/Documentation/GitHub/Architecture.md)  |
| **[Sky](https://github.com/CodeEditorLand/Sky)**           | TypeScript | UI component layer        | [Architecture](https://github.com/CodeEditorLand/Sky/tree/Current/Documentation/GitHub/Architecture.md)      |
| **[Vine](https://github.com/CodeEditorLand/Vine)**         | Protocol   | gRPC protocol definitions | [Architecture](https://github.com/CodeEditorLand/Vine/tree/Current/Documentation/GitHub/Architecture.md)     |
| **[Wind](https://github.com/CodeEditorLand/Wind)**         | TypeScript | Frontend service layer    | [Architecture](https://github.com/CodeEditorLand/Wind/tree/Current/Documentation/GitHub/Architecture.md)     |
| **[Worker](https://github.com/CodeEditorLand/Worker)**     | TypeScript | Service worker            | [Architecture](https://github.com/CodeEditorLand/Worker/tree/Current/Documentation/GitHub/Architecture.md)   |

The table lists the 17 current Elements. Output was removed from the Element
submodule on 2026-12-22; Rest owns the compiled VS Code tree. The shared
Substrate crates under `Substrate/` are workspace libraries, not Elements.

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

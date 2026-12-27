---
title: Grove
section: "Elements"
order: 4
description:
    Grove is the native Rust and WebAssembly extension host for Land, using
    Wasmtime to sandbox extensions with capability-based security instead of
    relying on Node.js process isolation.
---

<a id="grove-native-wasm-extension-host"></a>

[Grove](https://github.com/CodeEditorLand/Grove) is [Land](https://github.com/CodeEditorLand/Land)'s native Rust and WASM extension host. It provides a sandboxed
environment for running WASM-compiled VS Code extensions via Wasmtime, sharing
the same VS Code API surface as [Cocoon](https://github.com/CodeEditorLand/Cocoon). Grove is implemented and available as its own
crate and binary; it is not the active extension path for existing VS Code
extensions. [Cocoon](https://github.com/CodeEditorLand/Cocoon) remains the default host for unmodified extension
compatibility.

## The problem Grove solves

VS Code extensions share a single Node.js process. A malicious or buggy
extension can access any file on disk, make arbitrary network requests, and read
another extension's in-memory state. The extension sandbox in VS Code is a
policy document enforced by trust, not a technical boundary enforced by the
runtime.

[Grove](https://github.com/CodeEditorLand/Grove) makes the sandbox a runtime-enforced boundary. A WASM module running
inside Wasmtime has no access to the host OS by default. It can only call
functions that the host explicitly exports to it, and WASI capabilities start
denied. An extension that requests file access gets only the preopened
directories the host granted -- nothing more.

## Overview

| Attribute     | Value                                                                                                                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language      | Rust (edition 2024, workspace-inherited)                                                                                                                                                                                                     |
| Crate type    | Library (`LibraryGrove`) + Binary (`Grove`)                                                                                                                                                                                                  |
| WASM runtime  | Wasmtime (optional feature)                                                                                                                                                                                                                  |
| Dependencies  | [`Common`](https://github.com/CodeEditorLand/Common), `Composite`, `Compositional`, `Console`, `Hosted`, `Lexeme`, optional [`Mist`](https://github.com/CodeEditorLand/Mist), `wasmtime`, `wasmtime-wasi`, `tonic`, `prost`, `clap`, `serde` |
| Feature-gated | `grpc` and `wasm` are on by default; `websocket` (Mist transport) is opt-in                                                                                                                                                                  |
| Build files   | `Configuration/Build.rs`, `Configuration/Source/Library.rs`, `Configuration/Source/Main.rs`                                                                                                                                                  |

## Architecture

[Grove](https://github.com/CodeEditorLand/Grove) is organized into five layers:

<img src="/Mermaid/15173764de5d4f18.svg" alt="Mermaid diagram" />

### Module Map

| Path                                                                                                                                                    | Purpose                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [`Configuration/Source/Library.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Library.rs)                               | Library root (`LibraryGrove`)                                   |
| [`Configuration/Source/Main.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Main.rs)                                     | Binary entry point                                              |
| `Configuration/Source/Binary/`                                                                                                                          | Build helpers, service registration and CLI wiring              |
| `Configuration/Source/CLI/`                                                                                                                             | `clap` root, verbs and run dispatch                             |
| `Configuration/Source/Host/Extension/ExtensionHost.rs`                                                                                                  | Main extension host controller                                  |
| `Configuration/Source/Host/Extension/ExtensionManager.rs`                                                                                               | Extension discovery and loading                                 |
| `Configuration/Source/Host/Runtime/Activation.rs`                                                                                                       | Activation engine and event dispatch                            |
| `Configuration/Source/Host/Runtime/Lifecycle.rs`                                                                                                        | Extension startup/shutdown lifecycle                            |
| [`Configuration/Source/Host/Runtime/APIBridge.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Host/Runtime/APIBridge.rs) | Bridges WASM API calls to Mountain                              |
| `Configuration/Source/WASM/Engine/Runtime.rs`                                                                                                           | Wasmtime engine, store limits and fuel                          |
| `Configuration/Source/WASM/Engine/ModuleLoader.rs`                                                                                                      | WASM module loading and compilation                             |
| `Configuration/Source/WASM/Engine/MemoryManager.rs`                                                                                                     | WASM linear memory accounting                                   |
| `Configuration/Source/WASM/Bridge/HostBridge.rs`                                                                                                        | Host function registration and codec                            |
| `Configuration/Source/WASM/Bridge/FunctionExport.rs`                                                                                                    | Exported WASM function wrappers                                 |
| `Configuration/Source/WASM/Bridge/GuestMemory.rs`                                                                                                       | Guest `memory` / allocator helpers                              |
| `Configuration/Source/WASM/Bridge/EventDispatcher.rs`                                                                                                   | Guest `on_event` / `on_request` calls                           |
| `Configuration/Source/Transport/Channel/GRPCTransport.rs`                                                                                               | gRPC communication with Mountain                                |
| `Configuration/Source/Transport/Channel/IPCTransport.rs`                                                                                                | IPC-based communication                                         |
| `Configuration/Source/Transport/Channel/WASMTransport.rs`                                                                                               | Direct WASM host function calls                                 |
| `Configuration/Source/Transport/Channel/MistTransport.rs`                                                                                               | Opt-in WebSocket transport to Mist on Mountain                  |
| `Configuration/Source/Transport/Strategy.rs`                                                                                                            | Transport selection strategy trait                              |
| `Configuration/Source/Protocol/SpineConnection.rs`                                                                                                      | Spine protocol client over the Mist WebSocket transport         |
| `Configuration/Source/API/VSCode/`                                                                                                                      | Command, extension, language, window and workspace API surfaces |
| `Configuration/Source/Services/ConfigurationService.rs`                                                                                                 | Configuration service implementation                            |

## How Grove differs from Cocoon

| Aspect                                | [Cocoon](https://github.com/CodeEditorLand/Cocoon)             | [Grove](https://github.com/CodeEditorLand/Grove)              |
| :------------------------------------ | :------------------------------------------------------------- | :------------------------------------------------------------ |
| Runtime                               | Node.js (V8)                                                   | Wasmtime (WASM)                                               |
| Language extensions can be written in | TypeScript / JavaScript                                        | Rust (compiled to WASM), or any language with a WASM target   |
| Security model                        | Process isolation -- OS boundary, but broad Node.js capability | Capability-based -- no OS access without explicit grant       |
| VS Code API coverage                  | Full `vscode.d.ts`                                             | Implemented surface, expanded per API module; not full parity |
| Extension compatibility               | Runs unmodified VS Code extensions                             | Requires compilation to a WASM target (WASI preview1)         |
| Current status                        | Active, default host (`ExtensionHostCocoon`)                   | Implemented; own crate/binary, opt-in for Land builds         |

## Transport Strategies

[Grove](https://github.com/CodeEditorLand/Grove) supports gRPC, IPC and WASM transport strategies for communicating with [Mountain](https://github.com/CodeEditorLand/Mountain), plus an opt-in Mist WebSocket transport:

| Strategy      | Availability                 | Use Case                                           |
| ------------- | ---------------------------- | -------------------------------------------------- |
| **gRPC**      | `grpc` feature (default)     | Remote extension host                              |
| **IPC**       | Always compiled              | Same-machine communication                         |
| **WASM**      | `wasm` feature (default)     | In-process WASM host functions                     |
| **WebSocket** | `websocket` feature (opt-in) | Mist JSON-RPC transport on `ws://127.0.0.1:<port>` |

The default `Transport` is gRPC at `127.0.0.1:50050` when the `grpc` feature is enabled, falling back to the platform IPC transport when it is not. `SpineConnection` uses the Mist WebSocket transport only when the `websocket` feature is compiled and dials the configured endpoint (default `ws://127.0.0.1:5051`); without the feature it returns an explicit error instead of pretending to be connected. There is no inbound reverse listener in the crate.

## WASM Runtime

[Grove](https://github.com/CodeEditorLand/Grove) uses Wasmtime as its WebAssembly runtime:

| Component      | Detail                                                                                                               |
| -------------- | -------------------------------------------------------------------------------------------------------------------- |
| Engine         | Wasmtime with Cranelift; `optimized` selects `OptLevel::Speed` or `OptLevel::None`                                   |
| WASI           | `wasmtime-wasi` preview1; preopened dirs, env vars, args, stdio inheritance and network denied by default            |
| Memory         | `MemoryLimits` default: 512 MB maximum, 64 MB initial, table size 1024, 10 memories, 10 tables, 100 instances        |
| Execution      | Fuel metering on by default; epoch ticker every 100 ms; `max_execution_time_ms` default 30000; `0` means unlimited   |
| Module loader  | File, memory and URL loading; content-hash cache; up to eight option-specific runtimes; lazy compilation is advisory |
| Host functions | Registered through `HostBridge`; exported by `FunctionExport` to the `_host` linker module                           |

`WASMConfig::default()` uses `DefaultMemoryLimitMB` (512), `DefaultMaxExecutionTimeMilliseconds` (30000), WASI on, fuel on, threads and host memory off. `Runtime::new` derives initial memory as 75% of `memory_limit_mb`; when the configured sandbox limits differ, the limits win. Fuel is installed from `FuelAllowance`: `0` ms installs `u64::MAX`, otherwise `ms * FuelUnitsPerMillisecond` (`10_000_000`), saturating. Fuel is a deterministic instruction-count allowance, not wall-clock time -- the epoch deadline is the authoritative wall-clock bound, and without a Tokio runtime for the ticker fuel is the only bound with a loose time estimate.

### Sandbox Properties

| Property    | Setting                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------- |
| File system | WASI preview1 virtual filesystem; no preopens by default; `GrantWasiDir` / `--PreopenedDir` / `--PreopenedDirRw`          |
| Network     | Denied by default; `AllowWasiNetwork` / `--AllowNetwork` opts in                                                          |
| Environment | Denied by default; `GrantWasiEnv` / `--WasiEnv`; `InheritWasiEnv`, `InheritWasiArgs` and `InheritWasiStdio` are available |
| Process     | Wasmtime sandbox; no host process creation through the WASI preview1 grants                                               |
| Memory      | Isolated linear memory per module; `StoreLimits` from `MemoryLimits`; per-instance `MemoryManager` accounting             |
| CPU         | Fuel metering plus the epoch deadline (`max_execution_time_ms`, 100 ms tick)                                              |

`MemoryManager` is bookkeeping: it tracks allocations, applies its configured accounting ceilings and records statistics, while Wasmtime's `StoreLimits` constrains the store's linear memory.

### Host Function Bridge

`HostBridge` registers synchronous and asynchronous host functions by name and marshals JSON through `Bytes` and `wasmtime::Val`. Strings, arrays and objects cross the guest boundary as an `i32` pointer to a `[u32 LE length][UTF-8 bytes]` buffer allocated through the guest's `__grove_alloc` export; without that allocator export the call traps. `FunctionExport` builds a dynamic `FuncType` from the registered signature and registers the wrapper through `Linker::func_new`. `EventDispatcher` calls guest `on_event` and `on_request` exports on blocking threads and frees buffers through `__grove_free` when the guest exports it.

## VS Code API Surface

Grove implements the VS Code API in `Configuration/Source/API/VSCode/` across five surfaces -- `CommandSurface`, `ExtensionSurface`, `LanguageSurface`, `WindowSurface` and `WorkspaceSurface` -- with shared `API/Types` and `API/Utils`. The `APIBridge` dispatches built-in and registered methods and routes provider callbacks to the registering extension's guest. This is a real implemented surface, not a claim of full `vscode.d.ts` parity; unmodified Node.js extensions still belong to Cocoon.

## Extension Lifecycle

```
1. ExtensionManager discovers a WASM extension (.wasm file + package.json)
    |
    v
2. ModuleLoader compiles the WASM module with Wasmtime
    |  - Validates module structure
    |  - Instantiates with the runtime linker and HostBridge
    |
    v
3. Activation engine calls the extension's activation entry
    |  - Guest receives the API surface through host imports
    |  - Extension registers providers and commands through APIBridge
    |
    v
4. Normal operation:
    |  - API calls dispatch through APIBridge
    |  - Built-ins such as workspace.fs.* and env.clipboard.* round-trip to Mountain
    |  - Results return to the WASM extension
    |
    v
5. Deactivation calls the guest's deactivate path and purges APIBridge state
    |  - Unregisters the extension's subscriptions, providers, commands and handles
    |  - Other extensions' registrations are preserved
    |  - Releases WASM instance accounting
```

## Feature Gates

Grove's Cargo features control build configuration:

| Feature     | Default | Description                                                                 |
| ----------- | ------- | --------------------------------------------------------------------------- |
| `grpc`      | Yes     | gRPC transport (`tonic`, `prost`, `tonic-prost`) and Grove service bindings |
| `wasm`      | Yes     | Wasmtime runtime (`wasmtime`, `wasmtime-wasi`, `wasmparser`, `reqwest`)     |
| `websocket` | No      | Mist `WebSocket` JSON-RPC transport (`Mist/WebSocket`)                      |

IPC transport is always compiled. There is no `ipc` or `all` feature. [Mountain](https://github.com/CodeEditorLand/Mountain) carries an empty tier-gating `grove = []` feature (used by its RPC service cfg and `Test/Grove.rs`) and does not declare a Cargo dependency on the Grove crate; Grove builds and runs as its own crate/binary. Cocoon remains the default extension host through `ExtensionHostCocoon`.

## Recent improvements (2026-12-27)

The current `Element/Grove` checkout is `5958342b` (2026-12-27), pinned by
`Element` `a0dcb144`. Land root HEAD `d8c80b5f` still records `Element` at the
older `cc2ebac2` (Grove `741a89e5`), so these changes are committed in the
Grove checkout and its Element pin but not yet recorded in the Land root
gitlink. The wave-10 notes record `cargo test -p Grove --offline --lib --features websocket` at 192 passed, 0 failed.

- **Fuel mapping corrected** (`63f65ca`, `872c830`): `FuelUnitsPerMillisecond = 10_000_000`; `FuelAllowance` maps a millisecond budget to saturating fuel units, with `0` meaning `u64::MAX`.
- **Heartbeat lifecycle** (`4f2a0f3`): `StartHeartbeatLoop` returns a `HeartbeatHandle`; it refuses a zero interval, `Stop().await` signals the loop and waits for the task (including an in-flight heartbeat), and `Drop` signals and aborts. The CLI/binary run path stops the heartbeat before unregistering the service. Limits: a failed heartbeat is only logged and retried on the next interval; `Stop` does not cancel a request already sent to Mountain.
- **APIBridge ownership** (`4f2a0f3`): provider, command and text-editor-command registrations are de-duplicated, registration-ordered owner lists (most recent last); `DisposeHandle` and `RemoveExtension` prune only the disposing extension, and routing prefers the most recent registrant. Limits: two registrations from the same extension under one key share a route; `Disposable` has no dispose-on-drop; provider handles are not reclaimed.
- **WASM transport arguments** (`4f2a0f3`): `send` splits a comma-separated base64 argument list into one `Bytes` argument per segment (a single blob is unchanged). Limits: only the first result of a multi-value export is unmarshalled; strings/structured values need guest `memory` and `__grove_alloc` exports.
- **Mist WebSocket Spine** (`872c830`): with the `websocket` feature, `SpineConnection` dials the configured endpoint through `MistTransport`, attaching the per-spawn secret from `MountainWebSocketSecret` when present. Without the feature, connect returns an explicit error.

## Current status

> [!NOTE] [Grove](https://github.com/CodeEditorLand/Grove) is implemented as its own library and binary.
> It is not the default extension host: [Cocoon](https://github.com/CodeEditorLand/Cocoon) (Node.js) remains the default for unmodified VS
> Code extensions, and Mountain's default features include `ExtensionHostCocoon`, not a Grove host.
> WASM-targeting extensions can use [Grove](https://github.com/CodeEditorLand/Grove)'s Wasmtime sandbox
> today. Full integration with [Mountain](https://github.com/CodeEditorLand/Mountain)'s extension activation flow and a
> complete VS Code API subset are ongoing work.

## Target use cases

[Grove](https://github.com/CodeEditorLand/Grove) is intended for two categories of extensions:

- **Performance-sensitive extensions** -- parser integrations, language servers,
  formatters that benefit from near-native execution without a JavaScript
  runtime overhead
- **Security-sensitive extensions** -- extensions that handle credentials,
  signing operations, or sensitive file access where users need verifiable
  capability boundaries before installation

[Grove](https://github.com/CodeEditorLand/Grove) is not intended to replace [Cocoon](https://github.com/CodeEditorLand/Cocoon) for the broad platform of existing VS
Code extensions, which are written in TypeScript and depend on full Node.js
compatibility.

## Related Documentation

- [Common](/Doc/common/) - Shared traits and ActionEffect system
- [Mountain](/Doc/mountain/) - Main backend (Grove integration)
- [Cocoon](/Doc/cocoon/) - Primary extension host (Node.js)
- [Grove - Deep Dive](/Doc/deep-dive-grove) - runtime limits, transport and feature detail
- [RustInfrastructure](/Doc/architecture/) - Rust backend components

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Grove)

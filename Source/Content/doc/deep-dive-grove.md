---
title: "Grove - Deep Dive"
navTitle: "Grove"
section: "Deep Dive"
order: 4
description:
    "Deep dive into Grove, the native, sandboxed Rust/WASM extension host that
    provides an environment for running VS Code extensions compiled to
    WebAssembly or native Rust, complementing the Node.js-based Cocoon host."
---

<a id="grove---deep-dive"></a>

[Grove](https://github.com/CodeEditorLand/Grove) provides the technical foundation for the Rust/WASM
extension host within the [Land](https://github.com/CodeEditorLand/Land) project. **[Grove](https://github.com/CodeEditorLand/Grove)** provides a native, sandboxed
environment for running VS Code extensions compiled to WebAssembly or native
Rust, complementing the Node.js-based [Cocoon](https://github.com/CodeEditorLand/Cocoon) host.

The current `Element/Grove` checkout is `5958342b` (2026-12-27), pinned by
`Element` `a0dcb144`; Land root HEAD `d8c80b5f` still records `Element` at
`cc2ebac2` (Grove `741a89e5`). Grove is its own crate and binary, not a
dependency of Mountain, and Cocoon remains the default extension host.

---

## Architecture

[Grove](https://github.com/CodeEditorLand/Grove) is organized into five layers: the extension host controller that manages
the lifecycle, the WASM runtime that provides sandboxed execution, the VS Code
API bridge that presents the standard extension API, the transport layer that
communicates with [Mountain](https://github.com/CodeEditorLand/Mountain), and shared utility modules.

<img src="/Mermaid/2f21cd2157b432e2.svg" alt="Mermaid diagram" />

---

## Key Modules

| Path                                                                                                                                                                      | Description                                                                                                                            |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------- |
| `Configuration/Source/Library.rs`                                                                                                                                         | Library root (`LibraryGrove`); exports the public API and conditionally declares `Server`, `Client`, `Multiplexer` and the WASM module |
| [`Configuration/Source/Main.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Main.rs)                                                       | Binary entry point; initialises telemetry, parses CLI and starts the host                                                              |
| `Configuration/Source/Binary/`                                                                                                                                            | Service registration, heartbeat loop and build helpers                                                                                 |
| `Configuration/Source/CLI/`                                                                                                                                               | `clap` root, verbs and run dispatch; standalone and connected modes                                                                    |
| `Configuration/Source/API/`                                                                                                                                               | The VS Code API surface: `Types.rs`, `Utils`, `VSCode/` surfaces and tests                                                             |
| `Configuration/Source/Common/`                                                                                                                                            | Shared `Error`, `Config`, `Traits`, `Utils` used across the host and transports                                                        |
| `Configuration/Source/Services/`                                                                                                                                          | Service implementations the API surface lifts onto (e.g. `ConfigurationService`)                                                       |
| [`Configuration/Source/Host/Extension/ExtensionHost.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Host/Extension/ExtensionHost.rs)       | Main controller: coordinates extension loading, activation and API dispatch                                                            |
| [`Configuration/Source/Host/Extension/ExtensionManager.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Host/Extension/ExtensionManager.rs) | Extension discovery, manifest parsing and loading                                                                                      |
| `Configuration/Source/Host/Runtime/Activation.rs`                                                                                                                         | Activation engine, event dispatch and live-guest callbacks                                                                             |
| [`Configuration/Source/Host/Runtime/Lifecycle.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Host/Runtime/Lifecycle.rs)                   | Extension activate/deactivate lifecycle management                                                                                     |
| [`Configuration/Source/Host/Runtime/APIBridge.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Host/Runtime/APIBridge.rs)                   | VS Code API facade for Rust/WASM extensions; dispatches built-ins and provider callbacks                                               |
| `Configuration/Source/Host/Configuration/`                                                                                                                                | Host configuration and concurrency settings                                                                                            |
| [`Configuration/Source/WASM/Engine/Runtime.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/WASM/Engine/Runtime.rs)                         | Wasmtime engine and store management with memory limits, epoch deadlines and fuel                                                      |
| [`Configuration/Source/WASM/Engine/ModuleLoader.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/WASM/Engine/ModuleLoader.rs)               | WASM module compilation, caching and instantiation                                                                                     |
| [`Configuration/Source/WASM/Engine/MemoryManager.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/WASM/Engine/MemoryManager.rs)             | WASM linear memory allocation accounting and limits                                                                                    |
| [`Configuration/Source/WASM/Bridge/HostBridge.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/WASM/Bridge/HostBridge.rs)                   | Host function registration and JSON/bytes codec                                                                                        |
| `Configuration/Source/WASM/Bridge/FunctionExport.rs`                                                                                                                      | Registered host functions exported to the `_host` linker module                                                                        |
| `Configuration/Source/WASM/Bridge/GuestMemory.rs`                                                                                                                         | Guest `memory`, `__grove_alloc` and transfer helpers                                                                                   |
| `Configuration/Source/WASM/Bridge/EventDispatcher.rs`                                                                                                                     | Calls guest `on_event` / `on_request` exports                                                                                          |
| `Configuration/Source/WASM/Limit/`                                                                                                                                        | Default memory limit, execution time and table size                                                                                    |
| [`Configuration/Source/Transport/Strategy.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Transport/Strategy.rs)                           | Transport strategy trait and union enum for gRPC, IPC, WASM and WebSocket                                                              |
| `Configuration/Source/Transport/Channel/GRPCTransport.rs`                                                                                                                 | gRPC communication with Mountain via `tonic`                                                                                           |
| `Configuration/Source/Transport/Channel/IPCTransport.rs`                                                                                                                  | Unix/Windows IPC transport for same-host communication                                                                                 |
| `Configuration/Source/Transport/Channel/WASMTransport.rs`                                                                                                                 | Direct in-process WASM function call transport                                                                                         |
| `Configuration/Source/Transport/Channel/MistTransport.rs`                                                                                                                 | Opt-in WebSocket transport to Mist on Mountain                                                                                         |
| [`Configuration/Source/Protocol/SpineConnection.rs`](https://github.com/CodeEditorLand/Grove/tree/Current/Configuration/Source/Protocol/SpineConnection.rs)               | Spine protocol client; dials through Mist WebSocket when `websocket` is compiled                                                       |

---

## Data Flow

<img src="/Mermaid/ad063a0e6fcd9139.svg" alt="Mermaid diagram" />

---

## Integration Points

| Connecting Element                                         | Direction     | Mechanism                                                                    | Description                                                                                                                                                                                                                                                                       |
| :--------------------------------------------------------- | :------------ | :--------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Bidirectional | gRPC via [Vine](https://github.com/CodeEditorLand/Vine) / transport strategy | [Mountain](https://github.com/CodeEditorLand/Mountain) activates extensions; [Grove](https://github.com/CodeEditorLand/Grove) forwards API calls back to [Mountain](https://github.com/CodeEditorLand/Mountain); the opt-in `websocket` feature can carry Spine traffic over Mist |
| **[Mist](https://github.com/CodeEditorLand/Mist)**         | Consumer      | WebSocket (`websocket` feature)                                              | `MistTransport` connects to `ws://127.0.0.1:<port>` with the per-spawn shared secret from `MountainWebSocketSecret` when present                                                                                                                                                  |
| **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**     | Sibling       | Shared API surface                                                           | [Grove](https://github.com/CodeEditorLand/Grove) implements the same VS Code API surface as [Cocoon](https://github.com/CodeEditorLand/Cocoon) for extension portability                                                                                                          |

---

## Configuration

| Option            | CLI Flag / Feature                                                            | Default           | Description                                                                               |
| :---------------- | :---------------------------------------------------------------------------- | :---------------- | :---------------------------------------------------------------------------------------- |
| Standalone mode   | `--standalone`                                                                | off               | Run without [Mountain](https://github.com/CodeEditorLand/Mountain) connection for testing |
| Extension path    | `--Extension`                                                                 | unset             | Load a specific extension directly                                                        |
| Transport         | feature flag / CLI                                                            | gRPC              | `grpc`, `ipc`, `wasm` and opt-in `websocket`; `--Transport` selects at runtime            |
| gRPC address      | `--GrpcAddress`                                                               | `127.0.0.1:50051` | Mountain endpoint for the gRPC transport                                                  |
| Memory limit      | `--MemoryLimitMb`                                                             | `512`             | Per-runtime WASM memory ceiling; `MemoryLimits` / `StoreLimits` enforce it                |
| Max execution     | `--MaxExecutionTimeMs`                                                        | `30000`           | Epoch/fuel budget; `0` means unlimited                                                    |
| WASI grants       | `--Wasi`, `--PreopenedDir`, `--PreopenedDirRw`, `--WasiEnv`, `--AllowNetwork` | denied            | Capabilities are denied unless granted                                                    |
| Module cache      | `--CacheDir`, `--EnableCache`                                                 | off               | Wasmtime engine-wide compilation cache                                                    |
| WASM build target | `wasm32-wasi`                                                                 | native            | Extensions must target WASI preview1 for WASM mode                                        |

> [!IMPORTANT]
> Extensions must target `wasm32-wasi` (WASI preview1) for WASM mode.

### Cargo features

| Feature     | Description                                                  |
| :---------- | :----------------------------------------------------------- |
| `grpc`      | gRPC transport support (included in `default`)               |
| `wasm`      | Wasmtime WASM runtime (included in `default`)                |
| `websocket` | Mist WebSocket JSON-RPC transport (`Mist/WebSocket`); opt-in |

`default = ["grpc", "wasm"]`. IPC is always compiled; there is no `ipc` or `all` feature. Mountain's `grove = []` feature is an empty tier gate, not a dependency edge.

---

## Runtime limits and guarantees (current checkout)

- **Memory**: `MemoryLimits` default is 512 MB maximum, 64 MB initial, table size 1024, 10 memories, 10 tables and 100 instances. `Runtime::new` derives initial memory as 75% of `memory_limit_mb`; configured limits win when they differ from the config. `StoreLimits` constrains the store's linear memory; `MemoryManager` is accounting, not an extra hardware boundary.
- **Execution**: fuel is on by default, the epoch ticker runs every 100 ms and `max_execution_time_ms` defaults to 30000 (`0` means unlimited). Fuel is a deterministic instruction-count allowance, not wall-clock time; the epoch deadline is the authoritative wall-clock bound. Without a Tokio runtime for the ticker, fuel is the only bound and the time estimate is loose.
- **Fuel conversion** (`63f65ca`): `FuelUnitsPerMillisecond = 10_000_000`; `FuelAllowance` maps `0` ms to `u64::MAX`, otherwise `ms * 10_000_000` with saturation.
- **WASI**: preopened directories, environment variables, arguments, stdio inheritance, host env/args inheritance and network are all off/empty by default and must be granted explicitly.
- **Heartbeat** (`4f2a0f3`): each tick sends `grove:heartbeat` to the configured Mountain address. `StartHeartbeatLoop` refuses a zero interval and returns a `HeartbeatHandle`: `Stop().await` signals the loop and awaits the task (including an in-flight heartbeat); `Drop` signals and aborts. The run path stops the heartbeat before unregistering the service. A failed heartbeat is only logged and does not stop the loop; `Stop` cannot cancel a request already sent.
- **APIBridge ownership** (`4f2a0f3`): provider, command and text-editor-command registrations are de-duplicated, registration-ordered owner lists (most recent last). `DisposeHandle` and `RemoveExtension` prune only the disposing extension's entries; routing prefers the most recent registrant. Limits: duplicate keys from the same extension share a route; `Disposable` has no dispose-on-drop; provider handles are not reclaimed.
- **WASMTransport** (`4f2a0f3`): `send` parses `module_id:function_name:<base64_arg>[,<base64_arg>...]` and passes one `Bytes` argument per comma-separated segment; a single blob stays one argument. Limits: only the first result of a multi-value export is unmarshalled; string/structured arguments require guest `memory` and `__grove_alloc`; a void export returns empty bytes.
- **Spine/WebSocket** (`872c830`): `SpineConnection::Connect` dials the configured endpoint through Mist when the `websocket` feature is compiled and moves to `Connected` only after the dial succeeds; without the feature it returns an explicit error. `SendRequest` refuses a disconnected state. There is no inbound reverse listener and no automatic reconnect/backoff in this crate.

The wave-10 notes record `cargo test -p Grove --offline --lib --features websocket` at 192 passed, 0 failed. Those are recorded lead runs, not a claim that every feature combination or platform was exercised.

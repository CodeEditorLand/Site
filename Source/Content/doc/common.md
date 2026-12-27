---
title: "Common"
section: "Elements"
order: 2
description:
    "Common defines the abstract architectural contracts for the entire Rust
    backend: the ActionEffect system, async service traits, DTOs, and the
    universal CommonError type."
---

<a id="common-abstract-core-library"></a>

[`Common`](https://github.com/CodeEditorLand/Common) is the architectural foundation of [`Land`](https://github.com/CodeEditorLand/Land)'s native `Rust` backend. [`Common`](https://github.com/CodeEditorLand/Common) is a pure abstract library that defines:

- Every application capability as async traits
- The `ActionEffect` declarative system
- Data Transfer Objects (`DTO`s)
- A universal error type

> [!IMPORTANT]
> `Common` contains no concrete implementations.

---

<img src="/Mermaid/525e1c793a35a144.svg" alt="Mermaid diagram" />

## Overview 📋

[`Common`](https://github.com/CodeEditorLand/Common) defines the architectural language of the entire native platform:

- Every service interface, data contract, and communication pattern originates here
- [`Mountain`](https://github.com/CodeEditorLand/Mountain), [`Air`](https://github.com/CodeEditorLand/Air), [`Echo`](https://github.com/CodeEditorLand/Echo), [`Mist`](https://github.com/CodeEditorLand/Mist), [`Rest`](https://github.com/CodeEditorLand/Rest), [`SideCar`](https://github.com/CodeEditorLand/SideCar), and [`Grove`](https://github.com/CodeEditorLand/Grove) all depend on [`Common`](https://github.com/CodeEditorLand/Common)'s definitions

| Attribute    | Value                                                                                                                                                                                                                                                                                                                                                                      |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | `Rust` (edition 2024)                                                                                                                                                                                                                                                                                                                                                      |
| Crate type   | Library (no binary)                                                                                                                                                                                                                                                                                                                                                        |
| Dependencies | Substrate crates (`Composite`, `Compositional`, `Connective`, `Console`, `Hosted`, `Lexeme`, `Store`), `tauri`, `async-trait`, `serde`, `serde_json`, `thiserror`, `url`, `tokio`, `futures`, `rand`, `uuid`, `anyhow`, `log` - no `posthog-rs`, no `prometheus`                                                                                                           |
| Consumers    | [`Mountain`](https://github.com/CodeEditorLand/Mountain), [`Air`](https://github.com/CodeEditorLand/Air), [`Echo`](https://github.com/CodeEditorLand/Echo), [`Mist`](https://github.com/CodeEditorLand/Mist), [`Rest`](https://github.com/CodeEditorLand/Rest), [`SideCar`](https://github.com/CodeEditorLand/SideCar), [`Grove`](https://github.com/CodeEditorLand/Grove) |

---

## Architecture Principles 📐

| Principle                    | Description                                                                               | Key Components                                                                                              |
| ---------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Pure Abstraction**         | Every application capability is an abstract `async trait` with no concrete implementation | All `*Provider.rs` and `*Manager.rs` files                                                                  |
| **Declarative Effects**      | Operations are `ActionEffect` values separating description from execution                | `Effect/` module                                                                                            |
| **Trait-Based DI**           | Compile-time dependency injection via `Environment` and `Requires` traits                 | `Environment/` module                                                                                       |
| **Universal Error Handling** | Single `CommonError` enum covering all failure scenarios                                  | [`Error/CommonError.rs`](https://github.com/CodeEditorLand/Common/tree/Current/Source/Error/CommonError.rs) |
| **Contract-First Design**    | DTOs and errors defined before implementations                                            | `DTO/`, `Error/` modules                                                                                    |
| **Minimal Dependencies**     | Independent from `Tauri`, `gRPC`, or any specific application logic                       | `Cargo.toml`                                                                                                |

---

## Trait Architecture 📋

Every application capability is defined as an async trait:

```rust
#[async_trait]
pub trait FileSystem: Send + Sync {
    async fn read_file(&self, path: &Path) -> Result<Vec<u8>, CommonError>;
    async fn write_file(&self, path: &Path, content: &[u8]) -> Result<(), CommonError>;
    async fn stat(&self, path: &Path) -> Result<FileStat, CommonError>;
    async fn read_dir(&self, path: &Path) -> Result<Vec<DirEntry>, CommonError>;
    async fn create_dir(&self, path: &Path) -> Result<(), CommonError>;
    async fn remove_file(&self, path: &Path) -> Result<(), CommonError>;
    async fn rename(&self, from: &Path, to: &Path) -> Result<(), CommonError>;
    async fn copy(&self, from: &Path, to: &Path) -> Result<(), CommonError>;
    async fn watch(&self, path: &Path) -> Result<FileWatcher, CommonError>;
}
```

### Defined Service Traits 📋

| Module                     | Trait                                   | Domain          | Methods                                                           |
| -------------------------- | --------------------------------------- | --------------- | ----------------------------------------------------------------- |
| `FileSystem/`              | `FileSystemReader` + `FileSystemWriter` | File operations | read, write, stat, readdir, mkdir, remove, rename, copy, watch    |
| `Configuration/`           | `ConfigurationProvider`                 | Settings        | get, set, has, inspect, onDidChange, keys                         |
| `Terminal/`                | `TerminalProvider`                      | PTY             | create, write, resize, onData, onExit, list                       |
| `UserInterface/`           | `UserInterfaceProvider`                 | Dialogs         | open, save, message, input, quickPick                             |
| `Document/`                | `DocumentProvider`                      | Text documents  | open, save, saveAs, applyChanges                                  |
| `ExtensionManagement/`     | `ExtensionManagementService`            | Extensions      | scan, install, uninstall, list, getManifest                       |
| `Search/`                  | `SearchProvider`                        | Search          | search, findInFile, replace                                       |
| `Secret/`                  | `SecretProvider`                        | Keychain        | get, set, delete, onDidChange                                     |
| `Storage/`                 | `StorageProvider`                       | KV storage      | get, set, delete, list, clear                                     |
| `Workspace/`               | `WorkspaceProvider`                     | Workspace       | getWorkspaceFolder, findFiles, applyEdit                          |
| `LanguageFeature/`         | `LanguageFeatureProviderRegistry`       | Language        | hover, completion, definition, references, codeAction, formatting |
| `Command/`                 | `CommandExecutor`                       | Commands        | execute, register, unregister, getAll                             |
| `Debug/`                   | `DebugService`                          | Debugging       | start, stop, step, breakpoints                                    |
| `Testing/`                 | `TestController`                        | Testing         | run, discover, results                                            |
| `SourceControlManagement/` | `SourceControlManagementProvider`       | SCM             | status, commit, push, pull, diff                                  |
| `Synchronization/`         | `SynchronizationProvider`               | Sync            | push, pull, merge, resolve                                        |
| `IPC/`                     | `IPCProvider`                           | Communication   | send, receive, proxy                                              |
| `Webview/`                 | `WebviewProvider`                       | Webviews        | create, sendMessage, dispose                                      |
| `TreeView/`                | `TreeViewProvider`                      | Tree views      | getChildren, getParent, resolveItem                               |
| `StatusBar/`               | `StatusBarProvider`                     | Status bar      | setItem, updateItem, removeItem                                   |
| `Diagnostic/`              | `DiagnosticManager`                     | Diagnostics     | set, clear, getAll                                                |
| `Keybinding/`              | `KeybindingProvider`                    | Keybindings     | resolve, onDidChange                                              |

---

## ActionEffect System ⚡

The `ActionEffect` system treats operations as data structures rather than direct function calls. This declarative approach enables:

- **Composition** -- Combine effects sequentially or in parallel
- **Testing** -- Effects are data, easy to mock and assert
- **Controlled execution** -- Effects are executed by a runtime

### Type Signature 📝

```rust
pub struct ActionEffect<TCapability, TError, TOutput> {
    pub Function: Arc<
        dyn Fn(TCapability)
            -> Pin<Box<dyn Future<Output = Result<TOutput, TError>> + Send>>
            + Send
            + Sync,
    >,
}
```

- **TCapability**: The environment/capability type required for execution
- **TError**: The error type that may result
- **TOutput**: The successful result type

### Effect Composition 🔄

```rust
// Sequential composition
let sequential = effect1.and_then(|result1| effect2(result1));

// Parallel composition
let parallel = effect1.zip(effect2);

// Error recovery
let resilient = effect.fallback(backup_effect);

// Mapping
let mapped = effect.map(|result| transform(result));
```

### Execution ▶️

```rust
// Effects are executed by ApplicationRunTime
let runtime = ApplicationRunTime::new(environment);
let result: Result<Vec<u8>, CommonError> = runtime
    .execute_effect(ActionEffect::ReadFile { path: "/tmp/test.txt" })
    .await;
```

---

## Environment and Dependency Injection 🧩

[`Common`](https://github.com/CodeEditorLand/Common) implements compile-time dependency injection through the `Environment` and `Requires` traits:

```rust
// A component declares what capabilities it requires
pub trait Requires<C> {
    type Error;
    async fn run(self, env: &C) -> Result<Self::Output, Self::Error>;
}

// An environment provides concrete implementations
pub trait Environment {
    type FileSystem: FileSystem;
    type Configuration: ConfigurationProvider;
    type Terminal: TerminalProvider;
    // ... one associated type per capability
}
```

### Capability Resolution Flow 🗺️

```mermaid
flowchart TD
    A["ActionEffect<C, E, T>"] --> B["ApplicationRunTime"]
    B --> C["Environment Provider"]
    C -->|"Resolves concrete capability C"| D["Concrete Capability (e.g., Mountain's FileSystem impl)"]
    C -.->|"Environment::FileSystem -> MountainFileSystem"| D
    C -.->|"Environment::Terminal -> MountainTerminal"| D
    D --> E["Effect executed with concrete implementation"]
```

---

## Data Transfer Objects 📦

[`Common`](https://github.com/CodeEditorLand/Common) defines all `DTO`s shared across components:

| DTO                   | Module                | Fields                                   | Used By                                                                                                            |
| --------------------- | --------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `FileStat`            | `FileSystem/DTO`      | path, type, size, mtime, permissions     | All file ops                                                                                                       |
| `InitData`            | `Workspace`           | workspace info, extensions, config       | [Mountain](https://github.com/CodeEditorLand/Mountain)->[Cocoon](https://github.com/CodeEditorLand/Cocoon) startup |
| `TerminalOptions`     | `Terminal`            | name, shellPath, cwd, env, cols, rows    | Terminal creation                                                                                                  |
| `ExtensionManifest`   | `ExtensionManagement` | id, version, publisher, activationEvents | Extension mgmt                                                                                                     |
| `ConfigurationTarget` | `Configuration`       | Global, Workspace, WorkspaceFolder       | Config ops                                                                                                         |
| `SearchOptions`       | `Search`              | pattern, include, exclude, maxResults    | Search ops                                                                                                         |
| `WorkspaceEditDTO`    | `DTO/`                | edits, fileCreates, fileDeletes          | Workspace edits                                                                                                    |
| `TransportConfig`     | `Transport`           | timeout, retry config                    | Transport configuration                                                                                            |

---

## CommonError ⚠️

A single error type covering all failure modes across every service domain:

```rust
pub enum CommonError {
    NotFound(String),
    PermissionDenied(String),
    IoError(std::io::Error),
    ParseError(String),
    ProtocolError(String),
    Timeout(String),
    Unsupported(String),
    Internal(String),
    Cancelled,
}
```

---

## Transport Layer 🔗

[`Common`](https://github.com/CodeEditorLand/Common) provides a transport-agnostic communication interface:

```rust
pub trait TransportStrategy: Send + Sync {
    type Error: std::error::Error + Send + Sync + 'static;
    async fn connect(&self) -> Result<(), Self::Error>;
    async fn send(&self, request: &[u8]) -> Result<Vec<u8>, Self::Error>;
    async fn close(&self) -> Result<(), Self::Error>;
    fn is_connected(&self) -> bool;
    fn transport_type(&self) -> TransportType;
}
```

`Common` defines the trait surface and `TransportConfig`; concrete transports (`gRPCTransport`, `IPCTransport`, `WASMTransport`, `MistTransport`) live in [`Grove`](https://github.com/CodeEditorLand/Grove).

---

## Telemetry Module 📡

[`Common`](https://github.com/CodeEditorLand/Common)'s telemetry lives under `Configuration/Source/Communication/Telemetry/` and is **OTLP-only and development opt-in**. `Telemetry::Allowed::OTLP::Fn()` returns `true` only when `cfg!(debug_assertions)` is true and both `Capture` and `Emit` are true; release builds emit nothing.

| Aspect        | Current behaviour                                                                                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Transport     | OTLP spans through `EmitOTLPSpan` -> `Console::Telemetry::Emit::Traces::Span_Gated` -> OTLP HTTP collector                                                        |
| Configuration | `Telemetry::Configuration::Load` reads `Capture`, `Emit` and `Pipe`; unset values fall back to `Capture=false`, `Emit=false`, `Pipe=http://127.0.0.1:4318`        |
| Gate          | `Allowed::OTLP` = debug build && `Capture` && `Emit`; the cached gate reads configuration once per process                                                        |
| Modules       | `Allowed`, `Capture` (`Event`, `Error`, `Session`), `Client`, `Configuration`, `EmitOTLPSpan`, `Initialize`, `Tier`, `Traceparent`                                |
| Removed       | `posthog-rs` is not a dependency and there is no PostHog pipe; earlier dual-pipe PostHog + OTLP descriptions are historical and do not match the current checkout |

The `Tier` enum covers `Mountain`, `Air`, `Echo`, `Rest`, `Grove`, `Mist`, `SideCar` and `Common`. `.env.Land.Telemetry` ships `Emit=false`, `Capture=false`, `Pipe=http://127.0.0.1:4318`, `Trace` empty and `Record=0`; `Common`'s loader reads only `Capture`, `Emit` and `Pipe`.

---

## Service Domain Map 🗺️

```
Common/
+-- Command/            - Command execution and registration
+-- Configuration/      - Settings and configuration management
+-- CustomEditor/       - Custom (webview-based) editor support
+-- Debug/              - Debugging session management
+-- Diagnostic/         - Diagnostics and problem markers
+-- Document/           - Text document management
+-- DTO/                - Shared data transfer objects
+-- Effect/             - ActionEffect system
+-- Environment/        - DI traits (Environment, Requires)
+-- Error/              - CommonError enum
+-- ExtensionManagement/ - Extension lifecycle
+-- FileSystem/         - File and directory operations
+-- IPC/                - Inter-process communication
+-- Keybinding/         - Keyboard shortcut resolution
+-- LanguageFeature/    - Language intelligence (hover, completion, etc.)
+-- Output/             - Output channel management
+-- Search/             - File and text search
+-- Secret/             - OS keychain-backed secrets
+-- SourceControlManagement/ - Git and SCM integration
+-- StatusBar/          - Status bar item management
+-- Storage/            - Key-value storage
+-- Synchronization/    - User data synchronization
+-- Communication/Telemetry/ - OTLP-only, development opt-in telemetry
+-- Terminal/           - PTY terminal management
+-- Testing/            - Test controller
+-- Transport/          - Agnostic communication layer
+-- TreeView/           - Tree data provider
+-- UserInterface/      - Dialogs, messages, quick pick
+-- Webview/            - Webview panel management
+-- Workspace/          - Workspace and folder management
```

---

## Recent Contract Additions 🆕

The following additive changes are present in the current `Element/Common` checkout and were committed in the Common submodule on 2026-12-26 (`15fbf85`, followed by `bc38b9e` for the quick-pick session shape). They extend existing contracts without changing the historic wire shape when the new optional fields are absent.

| Contract                                                                           | Addition                                                                                                                                                                                                                                                                                                                                                                                                   | Status / limits                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Contract/Diagnostic/Manager.rs` (`Diagnostic::Manager::Trait`)                    | Four additive default async methods: `QueryDiagnostics`, `GetDiagnosticHistory`, `ExportDiagnostics`, `GetDiagnosticsSuppressed`. Their defaults forward structured filter keys (`uri`, `severity`/`minSeverity`, `owner`, `source`, `code`, `tag`/`tags`, `scheme`, `authority`/`remoteAuthority`, `workspaceFolder`/`under`, `suppress`/`applySuppression`, `history`, `export`) to `GetAllDiagnostics`. | A provider that already parses those keys serves the queries, history, export and suppression without overriding the methods; one that ignores a key keeps its historic payload. Entries and results are opaque `serde_json::Value`; no storage, ordering or event delivery is prescribed. Suppression is a query-time view only: stored diagnostics and change events are not rewritten. |
| `Services/Surface/UserInterface/DTO/QuickPickItem.rs`                              | Six optional fields: `Kind` (wire name `type`, open string such as `"item"`/`"separator"`), `IconPath`, `Buttons`, `Tooltip`, `ResourceUri`, `Handle`.                                                                                                                                                                                                                                                     | Every field is `Option` and omitted when `None`, so an item built from only the historic fields serializes identically. The extended values stay opaque and are not validated by Common.                                                                                                                                                                                                  |
| `Services/Surface/UserInterface/DTO/Message.rs`                                    | Optional `UseCustom: Option<bool>` and `NotificationID: Option<String>` (serialized under the exact wire name `notificationId`).                                                                                                                                                                                                                                                                           | Omitted when `None`; camelCase for the other options.                                                                                                                                                                                                                                                                                                                                     |
| `Services/Surface/Window/DTO/Session/InputBoxSession.rs` and `QuickPickSession.rs` | Optional `ValueSelection: Option<(u32, u32)>` (JSON two-number array `valueSelection`) and `Busy: Option<bool>` (`busy`).                                                                                                                                                                                                                                                                                  | Omitted when `None`. Common does not clamp `ValueSelection` to `Value`; the window provider stores the snapshot and the Sky bridge applies it to the live widget.                                                                                                                                                                                                                         |

The Common submodule tests were recorded at **200 passed, 0 failed** in the wave-10 closeout (`cargo test -p Common --offline --lib`). Downstream consumption is separate: Mountain's quick-pick/input-box providers were wired in the same wave and the generated Sky DTO declarations were regenerated, but the wave-10 TypeScript agents ran only formatting and `node --check`, not `vitest` or `tsc`. The Common-side contract is committed and tested; end-to-end UI behaviour is not established by the Common tests alone. The current Element checkout (`a0dcb14`) is ahead of the gitlink recorded by Land root (`cc2ebac`) and has not yet been pinned upward.

---

## Related Documentation 📖

- [Mountain](/Doc/mountain) -- Trait implementations
- [Echo](/Doc/echo) -- Task scheduler integration
- [Air](/Doc/air) -- Background daemon ([`Common`](https://github.com/CodeEditorLand/Common) consumer)
- [RustInfrastructure](/Doc/architecture) -- `Rust` backend components
- [Common deep dive](/Doc/deep-dive-common) -- Contract details and current-checkout additions

## Funding 💎

[Common](https://github.com/CodeEditorLand/Common) is developed as part of the CodeEditorLand project, funded through the NGI0 Commons Fund, a grant programme of the European Commission's Next Generation Internet initiative.

---

**Project Maintainers:** Source Open ([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) | [GitHub Repository](https://github.com/CodeEditorLand/Common) | [Report an Issue](https://github.com/CodeEditorLand/Common/issues)

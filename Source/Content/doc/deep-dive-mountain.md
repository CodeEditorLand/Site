---
title: "Mountain - Deep Dive & Architecture"
navTitle: "Mountain"
section: "Deep Dive"
order: 7
description:
    "Technical foundation for implementing VS Code services as native Rust
    services within the Land project. Covers the concrete implementation layer
    that brings VS Code service compatibility through native Rust implementations,
    Tauri integration, gRPC communication, process management, encryption, and
    performance optimization - one native implementation for every abstract
    service trait the Common crate declares."
---

<a id="mountain---deep-dive"></a>

[Mountain](https://github.com/CodeEditorLand/Mountain) is the Rust binary at the foundation of [Land](https://github.com/CodeEditorLand/Land). It serves as the concrete
implementation layer that brings VSCode service compatibility through native Rust
implementations, Tauri integration, and gRPC communication.

## Core Architecture Principles

| Principle                         | Description                                                                                                                                                                                           | Key Components Involved                                                                      |
| :-------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- |
| **Native Service Implementation** | Provide concrete implementations of all abstract service `trait`s defined in the [`Common`](https://github.com/CodeEditorLand/Common) crate, delivering native-speed performance for core operations. | `Environment/*` providers                                                                    |
| **Effect System Execution**       | Execute declarative `ActionEffect`s through a sophisticated `ApplicationRunTime` that bridges abstract effect descriptions with concrete native capabilities.                                         | `RunTime/*`, `Track/EffectCreation.rs`, [`Common`](https://github.com/CodeEditorLand/Common) |
| **Centralized State Management**  | Maintain a single, thread-safe `ApplicationState` struct managed by Tauri to ensure data consistency across the entire application lifecycle.                                                         | `ApplicationState/*`                                                                         |
| **gRPC-Powered IPC**              | Utilize `tonic`-based gRPC for all communication with the [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) sidecar, ensuring a strongly-typed, high-performance API boundary.                     | `Vine/*`                                                                                     |
| **Tauri Integration Excellence**  | Leverage Tauri's capabilities for cross-platform windowing, system integration, and secure communication while maintaining native performance characteristics.                                        | `Binary.rs`, Tauri plugins                                                                   |
| **Sidecar Orchestration**         | Reliably launch, manage, and communicate with the [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) Node.js extension host sidecar via robust process management and health monitoring.            | `ProcessManagement/*`                                                                        |

---

## Deep Dive into Mountain's Concrete Components

### 1. The `ApplicationRunTime` Engine: Concrete Effect Execution

The `ApplicationRunTime` serves as the bridge between the declarative effect
system defined in [`Common`](https://github.com/CodeEditorLand/Common) and the concrete native implementations provided by
Mountain.

#### Concrete Effect Execution Flow

```
Wind UI  →  Track Dispatcher  →  ApplicationRunTime
  → ActionEffect.Resolve Required Capability
    → MountainEnvironment.Execute with Concrete Implementation
      → Native OS: Perform Native Operation
      → Native OS: Return Native Result
    → ActionEffect: Convert to Effect Result
  → ApplicationRunTime: Return Execution Result
→ Track Dispatcher: Provide Response
→ Wind UI: Tauri Event Response
```

#### Concrete Implementation

```rust
// Mountain's ApplicationRunTime implementation
pub struct MountainRunTime {
    environment: Arc<MountainEnvironment>,
    scheduler: Arc<Echo::Scheduler::Scheduler>,
}

impl ApplicationRunTime for MountainRunTime {
    async fn run<C, E, T>(&self, effect: ActionEffect<C, E, T>) -> Result<T, E>
    where
        C: Send + Sync + 'static,
        E: std::error::Error + Send + Sync + 'static,
        T: Send + Sync + 'static,
    {
        // Resolve capability from environment
        let capability = self.environment.resolve_capability::<C>().await?;

        // Execute effect using the scheduler
        self.scheduler.submit(effect.execute(capability)).await
    }
}
```

### 2. Concrete State Management Architecture

The `ApplicationState` system provides concrete state management with advanced
concurrency guarantees. A central state store holds three sub-stores:

- **Document State** - open documents and editors
- **Extension State** - loaded extensions
- **UI State** - window layout and preferences

Concurrency is implemented via `RwLock` protection, atomic operations, Tauri
events for notification, and state caching.

#### Concrete State Implementation

```rust
#[derive(Debug)]
pub struct ApplicationState {
    // Thread-safe state management
    pub documents: Arc<RwLock<HashMap<String, Document>>>,
    pub extensions: Arc<RwLock<Vec<Extension>>>,
    pub ui_state: Arc<RwLock<UIState>>,
    pub preferences: Arc<RwLock<Preferences>>,
}

impl ApplicationState {
    pub async fn add_document(&self, document: Document) -> Result<(), CommonError> {
        let mut documents = self.documents.write().await;
        documents.insert(document.id.clone(), document);

        // Notify all listeners via Tauri events
        self.emit_event("document_added").await
    }

    pub async fn get_document(&self, id: &str) -> Option<Document> {
        let documents = self.documents.read().await;
        documents.get(id).cloned()
    }
}
```

### 3. Concrete gRPC Communication System

The [`Vine`](https://github.com/CodeEditorLand/Vine) gRPC layer provides concrete communication with the [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)
extension host. It consists of a gRPC server (tonic implementation), a gRPC
client for extension host communication, Protocol Buffer strongly-typed
contracts, and a serialization layer for DTO conversion.

Communication patterns include:

- **Unary RPC** - request-response
- **Streaming RPC** - real-time data
- **Bidirectional Streams**

#### Concrete gRPC Implementation

```rust
// Vine gRPC service implementation
#[tonic::async_trait]
impl VineService for MountainVineService {
    async fn execute_command(
        &self,
        request: Request<CommandRequest>,
    ) -> Result<Response<CommandResponse>, Status> {
        let command_request = request.into_inner();

        // Convert gRPC request to Common effect
        let effect = convert_to_effect(command_request);

        // Execute via ApplicationRunTime
        let result = self.runtime.run(effect).await;

        // Convert result back to gRPC response
        let response = convert_to_response(result);
        Ok(Response::new(response))
    }
}
```

### 4. Concrete Process Management System

The process management system provides concrete sidecar orchestration for the
[Cocoon](https://github.com/CodeEditorLand/Cocoon) Node.js extension host:

1. Mountain Core → Process Manager: Launch [Cocoon](https://github.com/CodeEditorLand/Cocoon) Sidecar
2. Process Manager → OS: Spawn Node.js Process
3. OS → [Cocoon](https://github.com/CodeEditorLand/Cocoon): Start Extension Host
4. [Cocoon](https://github.com/CodeEditorLand/Cocoon) → Process Manager: Process Ready Signal
5. Process Manager → Mountain Core: Sidecar Ready

A health monitoring loop runs continuously:

- Process Manager → [Cocoon](https://github.com/CodeEditorLand/Cocoon): Health Check
- [Cocoon](https://github.com/CodeEditorLand/Cocoon) → Process Manager: Health Status
- Process Manager → Mountain Core: Health Report

On graceful shutdown:

- Mountain Core → Process Manager: Graceful Shutdown
- Process Manager → [Cocoon](https://github.com/CodeEditorLand/Cocoon): Termination Signal
- [Cocoon](https://github.com/CodeEditorLand/Cocoon) → Process Manager: Clean Exit
- Process Manager → Mountain Core: Process Terminated

#### Concrete Process Management

`CocoonManagement` is a module tree rather than one function: the spawn lives in
`LaunchAndManageCocoonSideCar.rs`, the environment map it hands the child in
`BuildCocoonEnvironment.rs`, and the bootstrap-script resolution plus the
missing-bundle pre-flight in `ResolveBootstrapScript.rs`.

```rust
// Source/ProcessManagement/CocoonManagement/LaunchAndManageCocoonSideCar.rs
let ScriptPath = super::ResolveBootstrapScript::Fn(&ApplicationHandle)?;

let ResolvedNodeBinary = NodeResolver::ResolveNodeBinary::Fn(&ApplicationHandle);

let mut NodeCommand = Command::new(&ResolvedNodeBinary.Path);

NodeCommand
    .arg(&ScriptPath) // scripts/cocoon/bootstrap-fork.js
    .env_clear()
    .envs(super::BuildCocoonEnvironment::Fn())
    .stdin(Stdio::piped())
    .stdout(Stdio::piped())
    .stderr(Stdio::piped());

let mut ChildProcess = NodeCommand.spawn()?;

let mut state = super::COCOON_STATE.lock().await;

state.ChildProcess = Some(ChildProcess);

state.IsRunning = true;
```

`env_clear()` comes first, so the child inherits nothing the map does not name.
`BuildCocoonEnvironment` builds that map from [Mountain](https://github.com/CodeEditorLand/Mountain)'s own PID and the
two gRPC ports:

```rust
// Source/ProcessManagement/CocoonManagement/BuildCocoonEnvironment.rs
Env.insert("VSCODE_PIPE_LOGGING".into(), "true".into());
Env.insert("VSCODE_VERBOSE_LOGGING".into(), "true".into());
Env.insert("VSCODE_PARENT_PID".into(), std::process::id().to_string());
Env.insert("CocoonSessionId".into(), InitializationData::SessionId().to_string());
Env.insert("MOUNTAIN_GRPC_PORT".into(), MOUNTAIN_GRPC_PORT.to_string()); // 50051
Env.insert("COCOON_GRPC_PORT".into(), COCOON_GRPC_PORT.to_string()); // 50052
```

`COCOON_WS_PORT` and `COCOON_WS_SECRET` join the map only when `TierWebSocket`
is not `Disabled`. After the map is built, `PATH` and `HOME`, the
`Product*`/`Tier*`/`Network*` prefixes, the PascalCase allow-list and
`NODE_ENV`/`TAURI_ENV_DEBUG` are copied in from [Mountain](https://github.com/CodeEditorLand/Mountain)'s own environment.

The health loop is `MonitorCocoonHealthTask`; a failed probe sends a backoff to
`SpawnRestartHandler`, which respawns the sidecar, and `HardKillCocoon`
force-terminates the stored `Child` after the graceful `$shutdown` attempt.

[Air](https://github.com/CodeEditorLand/Air) is the other process [Mountain](https://github.com/CodeEditorLand/Mountain) spawns at boot, and it takes a
different shape - `AirStart.rs` sets three variables and then detaches, draining
the child's output into [Mountain](https://github.com/CodeEditorLand/Mountain)'s dev log rather than supervising it:

```rust
// Source/Binary/Service/AirStart.rs
tokio::process::Command::new(&BinaryPath)
    .env("AIR_GRPC_ADDRESS", AIR_GRPC_ADDRESS) // "[::1]:50053"
    .env("AIR_GRPC_BIND_ADDRESS", AIR_GRPC_ADDRESS)
    .env(
        "AIR_LOG_DIR",
        std::env::var("AIR_LOG_DIR").unwrap_or_else(|_| "/tmp/air-log".to_string()),
    )
    .stdin(Stdio::null())
    .stdout(Stdio::piped())
    .stderr(Stdio::piped())
    .spawn()?;
```

The two listeners are independent: [Mountain](https://github.com/CodeEditorLand/Mountain)'s [Vine](https://github.com/CodeEditorLand/Vine) gRPC server binds `50051`
(`MOUNTAIN_GRPC_PORT`) while [Air](https://github.com/CodeEditorLand/Air) binds `50053` (`AIR_GRPC_ADDRESS`), and
[Mountain](https://github.com/CodeEditorLand/Mountain) connects to [Air](https://github.com/CodeEditorLand/Air) at `50053` without either port being derived
from the other.

---

## Concrete VSCode Service Lifting Implementation

### 1. File System Service Implementation

Mountain provides concrete implementations of VSCode file system services:

```rust
#[async_trait]
impl FileSystemService for MountainEnvironment {
    async fn ReadFile(&self, uri: &str) -> Result<Vec<u8>, CommonError> {
        let path = convert_uri_to_path(uri)?;

        // Use tokio for async file operations
        match tokio::fs::read(&path).await {
            Ok(content) => Ok(content),
            Err(e) => Err(CommonError::FileSystemError(e.to_string())),
        }
    }

    async fn WriteFile(&self, uri: &str, content: &[u8]) -> Result<(), CommonError> {
        let path = convert_uri_to_path(uri)?;

        // Create directory if it doesn't exist
        if let Some(parent) = path.parent() {
            tokio::fs::create_dir_all(parent).await?;
        }

        tokio::fs::write(&path, content).await
            .map_err(|e| CommonError::FileSystemError(e.to_string()))
    }

    async fn stat(&self, uri: &str) -> Result<FileStat, CommonError> {
        let path = convert_uri_to_path(uri)?;
        let metadata = tokio::fs::metadata(&path).await?;

        Ok(FileStat {
            is_file: metadata.is_file(),
            is_directory: metadata.is_dir(),
            size: metadata.len(),
            mtime: metadata.modified()?,
            atime: metadata.accessed()?,
        })
    }
}
```

### 2. Window Management Service Implementation

Concrete implementation of VSCode window management services:

```rust
#[async_trait]
impl WindowService for MountainEnvironment {
    async fn create_terminal(&self, options: TerminalOptions) -> Result<Terminal, CommonError> {
        // Use portable-pty for native terminal creation
        let pair = portable_pty::main::PtyPair::new(&options)?;

        let terminal = Terminal {
            id: generate_terminal_id(),
            pty_pair: Arc::new(pair),
            options,
        };

        // Add to application state
        self.app_state.add_terminal(terminal.clone()).await?;

        Ok(terminal)
    }

    async fn ShowInformationMessage(&self, message: &str) -> Result<(), CommonError> {
        // Use Tauri's notification system
        tauri::api::notification::Notification::new(&self.app_handle)
            .title("Information")
            .body(message)
            .show()?;

        Ok(())
    }
}
```

### 3. Workspace Service Implementation

Concrete workspace management for VSCode compatibility:

```rust
#[async_trait]
impl WorkspaceService for MountainEnvironment {
    async fn get_workspace_folders(&self) -> Result<Vec<WorkspaceFolder>, CommonError> {
        let state = self.app_state.read().await;
        Ok(state.workspace_folders.clone())
    }

    async fn UpdateWorkspaceFolders(&self, folders: Vec<WorkspaceFolder>) -> Result<(), CommonError> {
        let mut state = self.app_state.write().await;
        state.workspace_folders = folders;

        // Notify all listeners
        self.emit_workspace_changed_event().await?;

        Ok(())
    }

    async fn open_text_document(&self, uri: &str) -> Result<TextDocument, CommonError> {
        let content = self.ReadFile(uri).await?;
        let language_id = detect_language_id(uri);

        let document = TextDocument {
            uri: uri.to_string(),
            language_id,
            version: 1,
            content: String::from_utf8(content)?,
        };

        // Add to open documents
        self.app_state.add_document(document.clone()).await?;

        Ok(document)
    }
}
```

---

## Practical Performance Optimization

### 1. File System Caching Strategy

Mountain implements practical file system caching for performance:

```rust
pub struct FileSystemCache {
    cache: Arc<RwLock<LruCache<String, Vec<u8>>>>,
    max_size: usize,
}

impl FileSystemCache {
    pub async fn get(&self, path: &str) -> Option<Vec<u8>> {
        let cache = self.cache.read().await;
        cache.get(path).cloned()
    }

    pub async fn put(&self, path: String, content: Vec<u8>) {
        let mut cache = self.cache.write().await;

        // Evict oldest entries if cache is full
        while cache.len() >= self.max_size {
            cache.pop_lru();
        }

        cache.put(path, content);
    }
}
```

### 2. Terminal Performance Optimization

Practical terminal performance optimizations:

```rust
pub struct TerminalManager {
    terminals: Arc<RwLock<HashMap<String, Terminal>>>,
    output_buffers: Arc<RwLock<HashMap<String, VecDeque<u8>>>>,
}

impl TerminalManager {
    pub async fn write_to_terminal(&self, terminal_id: &str, data: &[u8]) -> Result<(), CommonError> {
        // Batch small writes for performance
        if data.len() < 1024 {
            self.buffer_small_write(terminal_id, data).await
        } else {
            self.immediate_write(terminal_id, data).await
        }
    }

    async fn buffer_small_write(&self, terminal_id: &str, data: &[u8]) -> Result<(), CommonError> {
        let mut buffers = self.output_buffers.write().await;
        let buffer = buffers.entry(terminal_id.to_string()).or_insert_with(VecDeque::new);

        // Aggregate small writes
        buffer.extend(data);

        // Flush if buffer reaches threshold
        if buffer.len() >= 512 {
            self.flush_buffer(terminal_id, buffer).await?;
        }

        Ok(())
    }
}
```

### 3. gRPC Connection Pooling

Practical gRPC connection management:

```rust
pub struct ConnectionPool {
    connections: Arc<RwLock<Vec<Channel>>>,
    max_connections: usize,
}

impl ConnectionPool {
    pub async fn get_connection(&self) -> Result<Channel, CommonError> {
        let mut connections = self.connections.write().await;

        // Reuse existing connection if available
        if let Some(channel) = connections.pop() {
            if channel.ready().await.is_ok() {
                return Ok(channel);
            }
        }

        // Create new connection
        if connections.len() < self.max_connections {
            let channel = Channel::from_static("http://[::1]:50051")
                .connect()
                .await?;

            Ok(channel)
        } else {
            Err(CommonError::ResourceExhausted("Connection pool exhausted".to_string()))
        }
    }

    pub async fn return_connection(&self, channel: Channel) {
        let mut connections = self.connections.write().await;
        connections.push(channel);
    }
}
```

---

## Concrete Security Implementation

### 1. File Path Sanitization

Practical security measures for file operations:

```rust
pub fn sanitize_file_path(path: &str) -> Result<PathBuf, CommonError> {
    let path = PathBuf::from(path);

    // Prevent directory traversal attacks
    if path.components().any(|c| matches!(c, Component::ParentDir)) {
        return Err(CommonError::SecurityError("Path traversal attempt detected".to_string()));
    }

    // Normalize path
    let normalized = path.canonicalize()?;

    // Ensure path is within allowed directories
    if !normalized.starts_with(allowed_base_directory()) {
        return Err(CommonError::SecurityError("Path outside allowed directory".to_string()));
    }

    Ok(normalized)
}
```

### 2. Extension Sandboxing

Practical extension security measures:

```rust
pub struct ExtensionSecurity {
    allowed_apis: HashSet<String>,
    resource_limits: ResourceLimits,
}

impl ExtensionSecurity {
    pub fn validate_api_call(&self, api_name: &str) -> Result<(), CommonError> {
        if self.allowed_apis.contains(api_name) {
            Ok(())
        } else {
            Err(CommonError::SecurityError(format!("API {} not allowed", api_name)))
        }
    }

    pub fn check_resource_limits(&self, extension_id: &str) -> Result<(), CommonError> {
        let usage = self.get_resource_usage(extension_id)?;

        if usage.memory > self.resource_limits.max_memory {
            return Err(CommonError::ResourceExhausted("Memory limit exceeded".to_string()));
        }

        if usage.cpu_time > self.resource_limits.max_cpu_time {
            return Err(CommonError::ResourceExhausted("CPU time limit exceeded".to_string()));
        }

        Ok(())
    }
}
```

---

## Practical Monitoring and Diagnostics

### 1. Performance Metrics Collection

Concrete performance monitoring implementation:

```rust
pub struct PerformanceMetrics {
    effect_executions: AtomicU64,
    average_latency: AtomicU64,
    error_count: AtomicU64,
}

impl PerformanceMetrics {
    pub fn record_effect_execution(&self, duration: Duration) {
        self.effect_executions.fetch_add(1, Ordering::Relaxed);

        // Update rolling average
        let current_avg = self.average_latency.load(Ordering::Relaxed);
        let new_avg = (current_avg + duration.as_micros() as u64) / 2;
        self.average_latency.store(new_avg, Ordering::Relaxed);
    }

    pub fn get_metrics(&self) -> MetricsSnapshot {
        MetricsSnapshot {
            executions_per_second: self.calculate_eps(),
            average_latency_micros: self.average_latency.load(Ordering::Relaxed),
            error_rate: self.error_count.load(Ordering::Relaxed) as f64 /
                       self.effect_executions.load(Ordering::Relaxed) as f64,
        }
    }
}
```

### 2. Health Check System

Practical health monitoring:

```rust
pub struct HealthMonitor {
    last_healthy: AtomicU64,
    check_interval: Duration,
}

impl HealthMonitor {
    pub async fn start_monitoring(&self) {
        loop {
            tokio::time::sleep(self.check_interval).await;

            if !self.perform_health_check().await {
                log::error!("Health check failed");
                self.trigger_recovery().await;
            } else {
                self.last_healthy.store(
                    std::time::SystemTime::now()
                        .duration_since(std::time::UNIX_EPOCH)
                        .unwrap()
                        .as_secs(),
                    Ordering::Relaxed
                );
            }
        }
    }

    async fn perform_health_check(&self) -> bool {
        // Check critical system components
        self.check_file_system().await &&
        self.check_memory().await &&
        self.check_extension_host().await
    }
}
```

---

## Concrete Development Guidelines

### 1. Adding New VSCode Services

When implementing new VSCode services in Mountain:

```rust
// 1. Define the service trait in Common
#[async_trait]
pub trait NewVSCodeService: Send + Sync {
    async fn operation1(&self, param: ParamType) -> Result<ReturnType, CommonError>;
    async fn operation2(&self) -> Result<OtherType, CommonError>;
}

// 2. Implement effect constructors in Common
pub fn operation1_effect(param: ParamType) -> ActionEffect<Arc<dyn NewVSCodeService>, CommonError, ReturnType> {
    ActionEffect::new(move |service: Arc<dyn NewVSCodeService>| {
        Box::pin(async move { service.operation1(param).await })
    })
}

// 3. Implement concrete service in Mountain
#[async_trait]
impl NewVSCodeService for MountainEnvironment {
    async fn operation1(&self, param: ParamType) -> Result<ReturnType, CommonError> {
        // Concrete implementation using native APIs
        native_operation(param).await
    }
}
```

### 2. Performance Testing Patterns

Practical performance testing strategies:

```rust
#[cfg(test)]
mod performance_tests {
    use super::*;

    #[tokio::test]
    async fn test_file_read_performance() {
        let environment = MountainEnvironment::new();
        let test_data = generate_test_data(1024 * 1024); // 1MB test data

        // Measure execution time
        let start = std::time::Instant::now();
        let result = environment.ReadFile("test://large-file").await;
        let duration = start.elapsed();

        assert!(result.is_ok());
        assert!(duration < std::time::Duration::from_millis(100));
    }
}
```

### Concrete VSCode Service Lifting Architecture

The [Mountain](https://github.com/CodeEditorLand/Mountain) service implementation connects [Common](https://github.com/CodeEditorLand/Common) Traits to the [Mountain](https://github.com/CodeEditorLand/Mountain)
Implementation, which in turn connects to both Tauri Integration and the gRPC
Server. Service communication flows from [Wind](https://github.com/CodeEditorLand/Wind) UI Services (via Tauri) and the
[Cocoon](https://github.com/CodeEditorLand/Cocoon) Extension Host (via gRPC). Native integration covers the native file
system, process management, and window management.

#### Service Implementation Table

| VSCode Service          | Common Trait           | Mountain Implementation | Communication Protocol |
| :---------------------- | :--------------------- | :---------------------- | :--------------------- |
| `IFileService`          | `FileSystemService`    | `MountainFileSystem`    | gRPC + Tauri           |
| `IWorkspaceService`     | `WorkspaceService`     | `MountainWorkspace`     | gRPC + Tauri           |
| `IConfigurationService` | `ConfigurationService` | `MountainConfiguration` | gRPC + Tauri           |
| `ICommandService`       | `CommandService`       | `MountainCommand`       | gRPC + Tauri           |
| `IDocumentService`      | `DocumentProvider`     | `MountainDocument`      | gRPC + Tauri           |

---

## IPC Handler Architecture

### Atomization Pattern

Every IPC command exposed to the [Wind](https://github.com/CodeEditorLand/Wind)/[Sky](https://github.com/CodeEditorLand/Sky) frontend lives in its own dedicated
`.rs` file. The top-level `mod.rs` ([`IPC/WindServiceHandlers/mod.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/IPC/WindServiceHandlers/mod.rs), ~2 500
lines) imports every atom and dispatches via a single `match` arm per command
string. Nothing is implemented inline in `mod.rs` except trivially short
responses that are not reused anywhere.

```mermaid
flowchart LR
    W["Wind / Sky frontend"] -->|"Tauri invoke with a command string"| M["IPC/WindServiceHandlers/mod.rs<br/>one match arm per command"]
    M --> A["NativeHost/Quit.rs"]
    M --> B["Terminal/LocalPTYCreateProcess.rs"]
    M --> C["FileSystem/*.rs"]
    M --> D["Cocoon/*.rs"]
    M --> E["... one atom per command"]
```

**File and struct naming** follow PascalCase throughout:

```
NativeHost/Quit.rs       → pub struct NativeQuit; impl Fn(...)
NativeHost/Relaunch.rs   → pub struct NativeRelaunch; impl Fn(...)
Encryption/Key.rs        → pub fn Fn() -> Result<[u8;32], String>
Terminal/LocalPTYCreateProcess.rs → pub struct LocalPTYCreateProcess; ...
```

**Domain subdirectories** currently in `WindServiceHandlers/`:

| Directory        | Responsibility                                                   |
| :--------------- | :--------------------------------------------------------------- |
| `Cocoon/`        | `cocoon:request`, `cocoon:notify`, `cocoon:extensionHostMessage` |
| `Commands/`      | `commands:*` execution and registration                          |
| `Configuration/` | `config:*` read/write/watch                                      |
| `Encryption/`    | `encryption:encrypt` / `encryption:decrypt`                      |
| `Extension/`     | Per-extension info queries                                       |
| `ExtensionHost/` | `extensionHostStarter:*`, `extensionhostdebugservice:*`          |
| `Extensions/`    | `extensions:*` scan, install, get-installed                      |
| `FileSystem/`    | `file:*` read, write, watch, stat, fd table                      |
| `Git/`           | `git:*` operations                                               |
| `Model/`         | `sky:model:*` content sync                                       |
| `NativeDialog/`  | `nativeDialog:*` file/folder pickers                             |
| `NativeHost/`    | `nativeHost:*` OS-level helpers (clipboard, paths, dialogs)      |
| `Navigation/`    | `editor:*` navigation requests                                   |
| `Output/`        | Output channel forwarding                                        |
| `Search/`        | `search:*` file-content search                                   |
| `Sky/`           | `sky:replay-events` and related Sky bridge handlers              |
| `Storage/`       | `storage:get` / `storage:set` key-value persistence              |
| `Terminal/`      | `localPty:*` - PTY create, resize, attach, revive                |
| `TreeView/`      | `tree:getChildren`, `tree:selectionChanged`, reveal              |
| `UI/`            | `window:*`, decorations, progress                                |
| `Update/`        | `update:*` lifecycle (no-op stubs; no update server)             |
| `Utilities/`     | Shared helpers used across handler files                         |

---

## ISandboxConfiguration

[`ProcessManagement/InitializationData.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ProcessManagement/InitializationData.rs) contains two builders that fire at
application startup:

- **`ConstructSandboxConfiguration`** - produces the `ISandboxConfiguration`
  JSON payload delivered to the [Sky](https://github.com/CodeEditorLand/Sky) (VS Code workbench) frontend.
- **`ConstructExtensionHostInitializationData`** - produces the
  `IExtensionHostInitData` JSON payload delivered to [Cocoon](https://github.com/CodeEditorLand/Cocoon).

### Critical ISandboxConfiguration fields

Several fields that VS Code's `NativeWorkbenchEnvironmentService` accesses
without null-guards must always be present. Omitting any of them causes a boot
crash in the bundled workbench:

| Field                  | Consumer                                                              | Notes                                                  |
| :--------------------- | :-------------------------------------------------------------------- | :----------------------------------------------------- |
| `logsPath`             | `NativeWorkbenchEnvironmentService.logsHome`                          | URI string                                             |
| `dataFolderName`       | Extension path construction - **primary crash source when undefined** | `URI.joinPath(userHome, dataFolderName, "extensions")` |
| `sharedDataFolderName` | `appSharedDataHome`                                                   |                                                        |
| `version`              | Extension compatibility checks                                        |                                                        |
| `perfMarks`            | Required non-optional array                                           | Must be `[]`                                           |
| `colorScheme`          | Window theming                                                        | Must be `{ dark: bool, highContrast: bool }`           |
| `loggers`              | Required non-optional array                                           | Must be `[]`                                           |
| `mainPid`              | Shared-process communication                                          | `std::process::id()` as number                         |
| `os`                   | OS-specific code paths                                                | `{ release, hostname, arch }`                          |
| `profiles`             | `reviveProfile()` called on every URI field                           | See below                                              |

### profiles section

`profiles` must contain `home`, `all` (array), and a default `profile` object.
The default profile itself must carry **all 13 URI fields** - including
`languageModelsResource` - as `{ scheme, authority, path, query, fragment }`
objects, because VS Code calls `.with(...)` on every one without a null check.

To avoid hitting `json!` macro recursion limits, all sub-objects
(`ProfilesSection`, `ProductConfig`, `NlsSection`, `OsSection`) are pre-built as
`serde_json::Value` bindings before the main `json!({...})` call.

---

## Encryption Provider

Three files in `IPC/WindServiceHandlers/Encryption/` back the
`encryption:encrypt` and `encryption:decrypt` IPC commands that [Cocoon](https://github.com/CodeEditorLand/Cocoon) uses for
`context.secrets`:

### `Key.rs`

Derives a machine-stable 256-bit key once per process:

```
key = SHA-256("Land-Encryption-v1" ++ machine_id)
```

The machine ID is read from the OS-native source:

- **macOS**: `ioreg -rd1 -c IOPlatformExpertDevice` → `IOPlatformUUID`
- **Linux**: `/etc/machine-id` or `/var/lib/dbus/machine-id`
- **Windows**: Registry `HKLM\SOFTWARE\Microsoft\Cryptography\MachineGuid`

If the machine ID cannot be obtained the function returns `Err` so callers
surface a meaningful error rather than falling back to a predictable constant.
The derived key is stored in a `OnceLock<Option<[u8;32]>>` - computed once,
reused for the lifetime of the process.

### `Encrypt.rs` / `Decrypt.rs`

AES-256-GCM symmetric encryption:

- `encryption:encrypt` → returns `{ ciphertext, nonce }` (base-64 encoded)
- `encryption:decrypt` → accepts `{ ciphertext, nonce }`, returns plaintext

Used by [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s `context.secrets` API (`secrets.get` / `secrets.store` /
`secrets.delete` IPC calls route through Mountain's storage backed by these two
handlers).

---

## Extension Scanning and Cache

### Boot-time cache (`LoadFromCache.rs`)

The extension pre-bake hook runs as a `beforeBundleCommand` hook in
`Maintain Build`'s packaging path. It walks every extension root and writes
`extensions.manifest.json` into the bundle resources.

At runtime [`ApplicationState/Internal/ExtensionScanner/LoadFromCache.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ApplicationState/Internal/ExtensionScanner/LoadFromCache.rs) reads
that pre-baked manifest. Cold load time: **<50 ms** vs ~1 200 ms for a live
directory scan.

### Fallback (`ScanAndPopulateExtensions.rs`)

If the cache file is absent (first run from source, dev builds without
`beforeBundleCommand`), [`ScanAndPopulateExtensions.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ApplicationState/Internal/ExtensionScanner/ScanAndPopulateExtensions.rs) falls back to a parallel
`join_all` scan over all extension roots, then writes the result for subsequent
runs.

### Per-request cache (`ExtensionsGetInstalled.rs`)

`ExtensionsGetInstalled` is called on every `extensions:getInstalled` IPC
request. Results are cached in a `OnceLock` keyed by `ExtensionTypeFilter`
variant (Builtin / User / All) so the first call per filter pays the scan cost
and subsequent calls are free.

---

## Cocoon Management

[`ProcessManagement/CocoonManagement.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ProcessManagement/CocoonManagement.rs) spawns and monitors the [Cocoon](https://github.com/CodeEditorLand/Cocoon) Node.js
sidecar:

| Detail                                                       | Value / Notes                                                                                                                                    |
| :----------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| [Cocoon](https://github.com/CodeEditorLand/Cocoon) gRPC port | 50052 ([Mountain](https://github.com/CodeEditorLand/Mountain)'s [Vine](https://github.com/CodeEditorLand/Vine) gRPC server is on **50051**)      |
| Mountain gRPC connect budget                                 | `GRPC_CONNECT_BUDGET_MS = 30_000` (30 seconds)                                                                                                   |
| IO forwarder runtime                                         | `tauri::async_runtime::spawn` - **not** `tokio::spawn`                                                                                           |
| Bootstrap script                                             | [`scripts/cocoon/bootstrap-fork.js`](https://github.com/CodeEditorLand/Mountain/tree/Current/scripts/cocoon/bootstrap-fork.js) (bundled sidecar) |
| WebSocket config                                             | Port picked at spawn time via `portpicker`, stored in `OnceLock`                                                                                 |

The 30-second budget exists to give [Cocoon](https://github.com/CodeEditorLand/Cocoon) enough time to complete its own
bootstrap stages (especially the `RPCServer` stage that must bind port 50052
before [Mountain](https://github.com/CodeEditorLand/Mountain) attempts a gRPC handshake).

### Component Block Map

```
Mountain Architecture Blocks:
  ApplicationState  -  Central State
  ApplicationRunTime  -  Effect Execution
  Environment  -  Service Implementations
  ProcessManager  -  Sidecar Orchestration
  VineServer  -  gRPC Communication

External Dependencies:
  Common  -  Common Traits
  Tauri Framework
  Tokio Runtime
  Echo Scheduler

Data flow:
  Common → Environment
  Common → ApplicationRunTime
  Tauri → ApplicationState
  Tauri → ProcessManager
  Tokio → VineServer
  Echo → ApplicationRunTime
  ApplicationState → Environment
  ApplicationRunTime → Environment
  Environment → VineServer
  ProcessManager → VineServer
```

---

## Reactor and Proactor Execution Layer

`Mountain` includes an opt-in `Rust` execution layer that is compiled only when a `Reactor*` Cargo feature is enabled. It is an addition to, not a replacement for, the existing runtime: Tokio remains the I/O runtime (async I/O, timers and the Reactor/Proactor tasks themselves), Echo remains the default scheduler for `ApplicationRunTime` and IPC fallback, and the legacy implementation stays in place for every slice that is not compiled in.

### Roles

| Role         | Owns                                                                                                                                                                                                                                                                          | Key API / location                                                                                                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Reactor**  | Single-owner aggregate state. One reactor owns a typed command enum and its state; commands drain in FIFO batches of at most 64, each batch's outbox events are emitted in order, and readers observe immutable snapshots.                                                    | `Substrate/Reactor/Source/Actor` (`Reactor`, `ReactorHandle`, `Outbox`, `spawn`); state slices beside their owning state                                                            |
| **Proactor** | In-flight work rather than domain state. Typed completions settle each operation once; the operation runtime owns retries, cancellation, deadlines, correlation, outcomes and metrics. Panics in the attempt factory/future are contained as `Cancelled` in unwinding builds. | `Reactor::Actor` (`Proactor`, `ProactorHandle`, `spawn_proactor`); `Reactor::Operation` (`Operations`, `Completion`, `Outcome`, `RetryPolicy`, `OperationHandle`, `OperationError`) |

The domain-neutral crate also supplies bounded `Ring<T>` (drop-oldest) and `ByteRing` (newest-bytes suffix), bounded `Port<T>`, the byte-budgeted/credit `BytePort<T>` (item bound plus shared byte budget; `Full`/`TooLarge`/`Closed`), coalescing `Latest<T>`, generational `RequestSlab<T>`, safe `Scratch`, and `Supervisor<T>` over a Tokio `JoinSet` (restart only on panic up to policy, normal return/abort/cancel never restarted). Reactor state is in-process and non-durable; capacities are fixed at construction; `Latest` keeps no history.

### Feature Gates

`Mountain` declares **44** `Reactor*` features: `ReactorBackend` plus **43 leaves** = 42 runtime slices + the build-script-only `ReactorBuild`. Every leaf is a member of the umbrella. The default feature set and all 48 base generated profiles exclude Reactor; all 48 generated `-reactor` profiles enable `ReactorBackend`.

The 42 runtime leaves, in Cargo order: `ReactorIPC`, `ReactorTerminal`, `ReactorConfiguration`, `ReactorCommands`, `ReactorRegistry`, `ReactorWorkspaceState`, `ReactorOutput`, `ReactorExtensionLock`, `ReactorDocuments`, `ReactorUIState`, `ReactorDiagnostics`, `ReactorKeybindings`, `ReactorDecorations`, `ReactorRuntime`, `ReactorSessions`, `ReactorLanes`, `ReactorSearch`, `ReactorTerminalFanout`, `ReactorTauriFanout`, `ReactorTasks`, `ReactorNavigation`, `ReactorDebug`, `ReactorTerminalState`, `ReactorWindSync`, `ReactorCapabilities`, `ReactorCoverage`, `ReactorBestEffort`, `ReactorParity`, `ReactorSchema`, `ReactorConformance`, `ReactorRpc`, `ReactorProviders`, `ReactorLifecycle`, `ReactorTestProvider`, `ReactorSurfaceState`, `ReactorCodecs`, `ReactorObservation`, `ReactorExtensionState`, `ReactorMainThread`, `ReactorExtensionMetadata`, `ReactorMementos`, `ReactorDomainCommands`. The 43rd leaf is `ReactorBuild = []` (build script only; no runtime dependency). `ReactorRuntime = []` tunes the Tokio runtime without `dep:Reactor`; the other 41 runtime leaves include `dep:Reactor`.

| Switch                                              | Kind                                    | Effect                                                                                                                                                |
| --------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ReactorBackend`                                    | `Mountain` Cargo umbrella               | Enables all 43 `Reactor*` leaves. Use for integration builds and experiments.                                                                         |
| `Reactor*` leaves                                   | `Mountain` Cargo features               | Each compiles one independently testable state-reactor or proactor slice. Off by default; legacy path remains when off.                               |
| `ReactorBuild`                                      | `Mountain` build-script gate            | Selects the typed incremental build-script lane; already in `ReactorBackend`.                                                                         |
| `RestReactorBuild`                                  | `Rest` Cargo feature                    | Selects Rest's single-parse AST rebase path. Not a `Mountain` runtime gate.                                                                           |
| `LAND_REACTOR_BUILD`                                | Environment / Cargo `[env]`             | Build caches and stage timings, **on by default** (`1` in `.cargo/config.toml`); falsy values opt out. Not a Cargo feature; enables no Reactor slice. |
| `LAND_RUNTIME_WORKERS`, `LAND_RUNTIME_MAX_BLOCKING` | Environment, only with `ReactorRuntime` | Tuned Tokio worker count (default available parallelism) and blocking cap (default 64), each clamped to `[1, 512]`.                                   |

Gates are compile-time: with a leaf on, its alternative path is compiled in and there is generally no second runtime switch. `LAND_REACTOR_BUILD` is independent and default-on even in non-Reactor builds.

### Enabling It

```sh
# Feature overlay combined with a base identity
Maintain Build --Variant Mountain --Flavor RustOnly+Reactor --Profile debug-mountain
Maintain Build --Variant Bundled/Workbench --Flavor Full+Reactor+Bundled --Profile debug-bundled

# Generated -reactor variation of any of the 48 base route profiles
Maintain Build --Profile debug-electron-reactor

# Direct Cargo feature opt-in
Maintain Build --Profile debug-bundled --Env CargoFeatures=ReactorBackend

# Cargo aliases generated for each route (Mountain build/check only)
cargo land-debug-electron-reactor
cargo land-check-debug-electron-reactor
```

`Maintain Codegen Profiles` emits 96 generated builds (48 base + 48 `-reactor`), 96 pairings and 192 aliases (96 build + 96 check). A `-reactor` variation adds `CargoFeatures = "ReactorBackend,…"` and `IconVariant = "reactor"`; base profiles keep their original icon. The aliases build or check `Mountain` only and do not package Tauri; full pipeline builds still go through `Maintain Build`.

### Relationship to Echo and Execution Lanes

Echo remains `Mountain`'s default scheduler. In `RunTime/Execute/Run.rs`, `ApplicationRunTime::Run` applies an effect inline when already on an Echo worker (and, with `ReactorLanes`, when already inside an admitted lane task); otherwise it either submits the boxed effect to Echo at `Priority::Normal` or, only under `ReactorLanes`, admits it on the `Normal` lane and spawns it directly on Tokio. `ReactorLanes` has three admission lanes with compiled defaults `Interactive` 64, `Normal` 128 and `Background` 32 permits (overridable with `LAND_REACTOR_LANES_INTERACTIVE_CAPACITY`, `_NORMAL_CAPACITY`, `_BACKGROUND_CAPACITY`); an unparsable, zero or negative override is ignored. Lanes carry no numeric scheduling rank: priority orders admission only, and Tokio schedules continuations. The feature replaces Echo's role on that awaiting path only when compiled in; it does not remove Echo or replace Tokio.

### Verification and Limits

Recorded in the wave-10 closeout (2026-12-26/27):

| Check                                                                         | Recorded result                                                                                                 |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `cargo test -p Reactor --offline --test Round`                                | 120 passed, 0 failed (lib target has 0 tests)                                                                   |
| `cargo check -p Mountain --offline --lib --features ReactorBackend`           | passed                                                                                                          |
| `cargo test -p Mountain --offline --lib --features ReactorBackend Reactor`    | 400 passed, 0 failed                                                                                            |
| Mountain full lib suite with `ReactorBackend`                                 | 1,033 passed, 6 failed (known pre-existing platform expectations)                                               |
| Default-feature `cargo check -p Mountain --offline --lib` and `--lib --tests` | passed                                                                                                          |
| `cargo test -p Mountain --offline --test FeatureGates`                        | feature-gate honesty check                                                                                      |
| `LAND_CONFORMANCE_WRITE=1 … ReactorConformance` refresh                       | 7 passed; 61 suites, 2,645 checks passed, 0 failed, 0 gaps; 2,327 certificates, 305 exact certificates/surfaces |

The six full-suite failures were `Debug::ResolvesPendingDapRequestsBySequence`, `TerminalEnvironmentCollection`, `ShowMessageBox` mnemonics and `PathExtraction` ×3. They are recorded as pre-existing platform expectations, not fixed by this work. The Reactor filter run and the full run are separate: the 400-pass result does not imply the whole suite is green.

Limits to keep explicit:

- **Panic policy.** `Supervisor` restart-on-panic and `Operation` panic containment rely on unwinding. Both dev and release profiles set `panic = "abort"`, so in product builds a panicking supervised child or attempt aborts the process; the contracts are verified in unwinding test builds only.
- **No full parity claim.** Conformance grants `Exact` only to behavioural suites; 305 of 2,327 certificates are exact. Wave-10 recorded 43 partial headline `VS Code` API operations, three missing `EmptyShapeMethods` RPC shapes and provider gaps `InlineEdit`/`MappedEdits` as not implemented. Routing/structural checks are not semantic proof.
- **No current Reactor package.** No Reactor release build or live `ReactorRuntime` Tauri smoke was recorded. Only `production-server-node` was rebuilt after the disk cleanup, and that smoke verified startup/static serving only. Do not claim Reactor variants are packaged or shipped as release artifacts.
- **In-process only.** State is non-durable; capacities are fixed at construction; `Port::close` does not close the receiver; `Latest` coalesces; `Scratch` allocations live until reset/drop.

See [Reactor](/Doc/reactor), [ReactorBuild](/Doc/reactor-build), [Substrate](/Doc/substrate) and the [Echo deep dive](/Doc/deep-dive-echo) for the execution-lane relationship.

---

## Naming Convention

Mountain uses PascalCase for all Rust identifiers: structs, enums, traits,
functions, methods, modules, fields, local variables, and file names. This is an
intentional departure from standard Rust conventions.

The rationale is zero-friction mapping across the stack:

- Rust DTOs in [Mountain](https://github.com/CodeEditorLand/Mountain) map 1:1 to Protocol Buffer messages in [`Vine.proto`](https://github.com/CodeEditorLand/Mountain/tree/Current/Proto/Vine.proto).
- Protocol Buffer messages map 1:1 to TypeScript interfaces in [Wind](https://github.com/CodeEditorLand/Wind) and [Cocoon](https://github.com/CodeEditorLand/Cocoon).
- No `#[serde(rename)]` attributes needed at any layer.

Modules enable this with `#![allow(non_snake_case, non_camel_case_types)]` at
the top. External crate types, standard library items, lifetime parameters, and
built-in macros retain their original casing.

---

## Boot Performance

Key optimizations applied to Mountain's startup path:

| Optimization                      | Before           | After                                 |
| --------------------------------- | ---------------- | ------------------------------------- |
| Extension scan (bundled build)    | ~1200 ms         | <50 ms (pre-baked manifest)           |
| Extension scan (live fallback)    | sequential scan  | parallel `join_all`                   |
| Boot-path polling loops (8 files) | `sleep` loops    | `tokio::sync::Notify` / channel-drain |
| Storage writes (debounced 100 ms) | 50+ per session  | 1 disk write                          |
| Nonce generation (`SystemTime`)   | syscall per call | atomic counter                        |

All eight boot-path `sleep` loops were replaced with `tokio::sync::Notify` or
channel-drain patterns: `ExtensionsGetInstalled`, `WaitForClientConnection`,
`LifecycleWhenPhase`, `DecorationTypeLifecycle`, `ProgressReport`,
`RegisterCommand`, `EnqueueTreeViewEmit`, and the menubar debounce in
`WindServiceHandlers`.

The overall boot target is first sidebar paint at or under 800 ms, down from
~3000 ms before these optimizations.

---

## Related Documentation

- [Mountain element overview](/Doc/mountain)
- [Cocoon deep dive](/Doc/deep-dive-cocoon)
- [Architecture overview](/Doc/architecture)

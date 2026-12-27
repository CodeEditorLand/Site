---
title: "Air - Deep Dive"
navTitle: "Air"
section: "Deep Dive"
order: 0
description: "Technical architecture of the Air background daemon: module layout, the AirService gRPC contract, connection lifecycle with Mountain, the Air.toml configuration schema, and current limitations."
---

<a id="air---deep-dive"></a>

[Air](https://github.com/CodeEditorLand/Air) is a standalone Rust binary structured around a central gRPC server that
receives task delegation from [Mountain](https://github.com/CodeEditorLand/Mountain). It runs as a persistent sidecar process
alongside [Mountain](https://github.com/CodeEditorLand/Mountain), offloading resource-intensive operations so the editor
remains responsive. Internal modules handle distinct responsibilities: updates,
downloads, authentication, and health monitoring.

The crate ships a binary (`Air`, `Configuration/Source/Binary.rs`) and a library
(`LibraryAir`, `Configuration/Source/Library.rs`). The binary is the daemon; the library is what
the integration tests and [Mountain](https://github.com/CodeEditorLand/Mountain)'s client link against.

<img src="/Mermaid/a7c6a35d763a4ed6.svg" alt="Mermaid diagram" />

## Key Modules

| Path                                     | Description                                                                                                                                                           |
| :--------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Configuration/Source/Binary.rs`         | Binary entry point; bootstraps the Tokio runtime, resolves the bind address and starts the daemon                                                                     |
| `Configuration/Source/Library.rs`        | Library root (`LibraryAir`): constants (`DefaultConfigFile = "Air.toml"`, `DefaultBindAddress = "[::1]:50053"`, `ProtocolVersion = 1`), error type, public API        |
| `Configuration/Source/CLI/`              | `clap` parser, verbs and output formatters for daemon commands                                                                                                        |
| `Configuration/Source/Binary/Support/`   | Startup helpers: `Address/ResolveBindAddress.rs`, daemon state file, logging setup and metrics export                                                                 |
| `Configuration/Source/Vine/`             | gRPC server implementation using `tonic`; registers `AirService` and routes incoming calls                                                                            |
| `Configuration/Source/ApplicationState/` | Shared state: connection info and type, connection-health report, heartbeat tracking (stale after 120 s) and performance metrics                                      |
| `Configuration/Source/Client/`           | `AirClient` and `AirServiceProvider` - the client side of `AirService`, used by callers                                                                               |
| `Configuration/Source/Updates/`          | Update lifecycle: check, download, verify checksums and optional Ed25519 signature, apply, backup and rollback; `Updates/Manager/UpdateManager.rs` holds the policy   |
| `Configuration/Source/Downloader/`       | Resilient download manager with pause, resume, retry, rate limiting and progress reporting                                                                            |
| `Configuration/Source/Authentication/`   | Authentication service and token handling                                                                                                                             |
| `Configuration/Source/Security/`         | Checksum verifier, rate limiter, secure bytes and secure storage utilities                                                                                            |
| `Configuration/Source/HTTP/`             | Secured `reqwest` client builders; under the optional `MistDNS` feature and `MistDNS` runtime setting, attaches `Mist::Resolver::Loopback` on the configured DNS port |
| `Configuration/Source/Indexing/`         | File content and symbol indexing for workspace search; `FileIndexer` records symbols and bounds `SearchSymbols` by `MaxResults`                                       |
| `Configuration/Source/HealthCheck/`      | Self-monitoring and watchdog for process health                                                                                                                       |
| `Configuration/Source/Metrics/`          | Request, error, resource and subsystem counters; `ExportMetrics` renders Prometheus text with latency gauges and per-error-type counters                              |
| `Configuration/Source/Tracing/`          | Distributed tracing: span events, trace generation, sampling config and propagation context                                                                           |
| `Configuration/Source/Logging/`          | Structured log output, split from tracing                                                                                                                             |
| `Configuration/Source/Configuration/`    | `AirConfiguration`, `ConfigurationManager`, `Schema`, `HotReload` - file loading, validation and live reload                                                          |
| `Configuration/Source/Daemon/`           | `DaemonManager`, `DaemonStatus`, `ExitCode`, `Platform`, `PlatformInfo` - daemon lifecycle (PID-file lock, service files, shutdown request)                           |
| `Configuration/Source/Resilience/`       | Retry logic, bulkheads, timeouts and circuit breakers for network operations                                                                                          |
| `Configuration/Source/Plugins/`          | Plugin contract, model and runtime: `PluginManager`, `PluginLoader`, `EventBus`, `APIVersion`, `PluginSandbox`, `PluginSandboxManager` and `PluginSandboxConfig`      |
| `Configuration/Source/DevLog.rs`         | Development log helper used across the modules                                                                                                                        |

## Protocol

`Proto/Air.proto` declares one service, `AirService`. The RPCs group by concern:

```protobuf
service AirService {
  // Authentication
  rpc Authenticate(AuthenticationRequest) returns (AuthenticationResponse);

  // Updates
  rpc CheckForUpdates(UpdateCheckRequest) returns (UpdateCheckResponse);
  rpc DownloadUpdate(DownloadRequest) returns (DownloadResponse);
  rpc ApplyUpdate(ApplyUpdateRequest) returns (ApplyUpdateResponse);

  // Downloads
  rpc DownloadFile(DownloadRequest) returns (DownloadResponse);
  rpc DownloadStream(DownloadStreamRequest) returns (stream DownloadStreamResponse);

  // File indexing
  rpc IndexFiles(IndexRequest) returns (IndexResponse);
  rpc SearchFiles(SearchRequest) returns (SearchResponse);
  rpc GetFileInfo(FileInfoRequest) returns (FileInfoResponse);

  // Status and monitoring
  rpc GetStatus(StatusRequest) returns (StatusResponse);
  rpc HealthCheck(HealthCheckRequest) returns (HealthCheckResponse);
  rpc GetMetrics(MetricsRequest) returns (MetricsResponse);

  // Resource management
  rpc GetResourceUsage(ResourceUsageRequest) returns (ResourceUsageResponse);
  rpc SetResourceLimits(ResourceLimitsRequest) returns (ResourceLimitsResponse);

  // Configuration
  rpc GetConfiguration(ConfigurationRequest) returns (ConfigurationResponse);
  rpc UpdateConfiguration(UpdateConfigurationRequest) returns (UpdateConfigurationResponse);

  // Daemon lifecycle
  rpc Restart(RestartRequest) returns (RestartResponse);
}
```

`DownloadStream` is the one server-streaming RPC; every other call is
request-response. `AuthenticationRequest` carries a provider identifier such as
`github`, `gitlab` or `microsoft`; `UpdateCheckRequest` carries a channel of
`stable`, `beta` or `nightly`. `Restart` restarts the daemon (an empty
`Service` field means the whole daemon; named services are not supported). The
proto declares no `Heartbeat` and no `Shutdown` RPC.

## Data Flow

The following sequence shows how [Mountain](https://github.com/CodeEditorLand/Mountain) delegates an update task to [Air](https://github.com/CodeEditorLand/Air) and
receives progress notifications.

<img src="/Mermaid/378b32a5be76d9a8.svg" alt="Mermaid diagram" />

### Port Allocation

- [Air](https://github.com/CodeEditorLand/Air) listens on `[::1]:50053` (reserved for the Air daemon).
- [Cocoon](https://github.com/CodeEditorLand/Cocoon) uses `[::1]:50052` (the VS Code extension host).
- [Vine](https://github.com/CodeEditorLand/Vine)'s `Policy/Endpoint/` declares only the three endpoints above. `SideCarServe` is a Node-server launcher on port `8145` by default, not a gRPC listener on 50054.

The binary resolves its bind address as `--Bind` when given, else the
configured `gRPC.BindAddress`, else `DefaultBindAddress` (`[::1]:50053`).
`Binary/Support/Address/ResolveBindAddress.rs` parses or resolves the address
and returns an error for an unparsable value; the daemon validates it before
boot. It does not probe for a free port.

## Integration Points

| Connecting Element                                         | Direction      | Mechanism                   | Description                                                                                                                                                                                                                                                                                                                 |
| :--------------------------------------------------------- | :------------- | :-------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Mountain → Air | gRPC over `Proto/Air.proto` | [Mountain](https://github.com/CodeEditorLand/Mountain) spawns Air via `AirStart` and connects over Vine as `air-main`, delegating tasks through `AirService`. Air's `ApplicationState` tracks per-connection heartbeats; the current checkout has no outbound `MountainClient` module and the proto has no `Heartbeat` RPC. |
| **[Mist](https://github.com/CodeEditorLand/Mist)**         | Inbound        | Local DNS resolver          | Under the opt-in `MistDNS` feature and runtime setting, [Air](https://github.com/CodeEditorLand/Air)'s HTTP client attaches `Mist::Resolver::Loopback`; otherwise it uses the default resolver                                                                                                                              |
| **[Vine](https://github.com/CodeEditorLand/Vine)**         | Inbound        | Protocol definition         | `Proto/Air.proto` defines the service contract; `tonic-prost` generates the Rust server and client stubs                                                                                                                                                                                                                    |
| **[Cache](https://github.com/CodeEditorLand/Cache)**       | Not connected  | -                           | [Cache](https://github.com/CodeEditorLand/Cache) is a [Mountain](https://github.com/CodeEditorLand/Mountain)-side crate; [Air](https://github.com/CodeEditorLand/Air) does not depend on it                                                                                                                                 |

## Configuration

Configuration is a file, not a set of loose environment variables.
`ConfigurationManager` resolves the path as `<config_dir>/Air/Air.toml` and
creates it from defaults on first run. The schema requires `SchemaVersion`
(default `1.0.0`) and `profile` (default `dev`).

| Section          | Field                        | Default                            |
| :--------------- | :--------------------------- | :--------------------------------- |
| `gRPC`           | `BindAddress`                | `[::1]:50053`                      |
| `gRPC`           | `MaxConnections`             | `100`                              |
| `gRPC`           | `RequestTimeoutSecs`         | `30`                               |
| `Authentication` | `Enabled`                    | `true`                             |
| `Authentication` | `CredentialsPath`            | `~/.Air/credentials`               |
| `Authentication` | `TokenExpirationHours`       | `24`                               |
| `Authentication` | `MaxSessions`                | `10`                               |
| `Updates`        | `Enabled`                    | `true`                             |
| `Updates`        | `CheckIntervalHours`         | `6`                                |
| `Updates`        | `UpdateServerURL`            | `https://update.editor.land`       |
| `Updates`        | `AutoDownload`               | `true`                             |
| `Updates`        | `AutoInstall`                | `false`                            |
| `Updates`        | `Channel`                    | `stable`                           |
| `Downloader`     | `Enabled`                    | `true`                             |
| `Downloader`     | `MaxConcurrentDownloads`     | `5`                                |
| `Downloader`     | `DownloadTimeoutSecs`        | `300`                              |
| `Downloader`     | `MaxRetries`                 | `3`                                |
| `Downloader`     | `CacheDirectory`             | `~/.Air/cache`                     |
| `Indexing`       | `Enabled`                    | `true`                             |
| `Indexing`       | `MaxFileSizeMb`              | `10`                               |
| `Indexing`       | `FileTypes`                  | a default `*.rs`, `*.ts`, ... list |
| `Indexing`       | `UpdateIntervalMinutes`      | `30`                               |
| `Indexing`       | `IndexDirectory`             | `~/.Air/index`                     |
| `Indexing`       | `MaxParallelIndexing`        | `10`                               |
| `Logging`        | `Level`                      | `info`                             |
| `Logging`        | `FilePath`                   | `~/.Air/logs/Air.log`              |
| `Logging`        | `ConsoleEnabled`             | `true`                             |
| `Logging`        | `MaxFileSizeMb`              | `10`                               |
| `Logging`        | `MaxFiles`                   | `5`                                |
| `Performance`    | `MemoryLimitMb`              | `512`                              |
| `Performance`    | `CPULimitPercent`            | `50`                               |
| `Performance`    | `DiskLimitMb`                | `1024`                             |
| `Performance`    | `BackgroundTaskIntervalSecs` | `60`                               |

Field names are PascalCase in the current schema. Environment overrides are
implemented for a mapped subset, not every field: `AIR_GRPC_BIND_ADDRESS`,
`AIR_GRPC_MAX_CONNECTIONS`, `AIR_GRPC_REQUEST_TIMEOUT_SECS`,
`AIR_AUTH_ENABLED`, `AIR_AUTH_CREDENTIALS_PATH`,
`AIR_AUTH_TOKEN_EXPIRATION_HOURS`, `AIR_UPDATE_ENABLED`,
`AIR_UPDATE_AUTO_DOWNLOAD`, `AIR_UPDATE_AUTO_INSTALL`,
`AIR_LOGGING_LEVEL` and `AIR_LOGGING_CONSOLE_ENABLED`. `HotReload` watches the
file, debounces (500 ms default), validates and applies changes, records the
diff and broadcasts a change event; a failed reload rolls back when
auto-rollback is enabled. A changed `gRPC.BindAddress` is stored but requires a
daemon restart to rebind, and an explicit `--Bind` still wins.

`AIR_LOG_DIR` and `AIR_LOG_FILE` override where the log lands, and
`AIR_LOG_JSON` switches the encoder.

## Lifecycle

[Mountain](https://github.com/CodeEditorLand/Mountain) spawns Air from `Binary/Service/AirStart.rs` with three
environment variables - `AIR_GRPC_ADDRESS`, `AIR_GRPC_BIND_ADDRESS` and
`AIR_LOG_DIR` - drains the child's stdout and stderr, hands the child handle to
a reaper task and connects via Vine as `air-main`. It does not hold the handle
in the caller, restart a daemon that exits, or retry a failed connect beyond the
sidecar connect loop. Air is therefore not a supervised child in the usual
sense; it manages its own shutdown through `DaemonManager::RequestShutdown` or
the OS's `SIGTERM`.

Two switches gate the spawn. The `AirIntegration` Cargo feature decides whether
the code is compiled in at all, and `Spawn=false` (or `0`) disables it at
runtime. Because [Mountain](https://github.com/CodeEditorLand/Mountain) keeps no handle, it cannot tell whether a previous
[Air](https://github.com/CodeEditorLand/Air) is still alive - the guard is on the daemon side, where
`DaemonManager::AcquireLock` checks a PID file and returns `ServiceUnavailable`
instead of starting a second instance. The PID-file check is not an OS-level
lock, so two simultaneous starts can both pass it.

## Recent improvements (2026-12-27)

The current `Element/Air` checkout is `105446be`, pinned by `Element`
`a0dcb144`; Land root HEAD `d8c80b5f` still records `Element` at `cc2ebac2`
(Air `501f1d57`), so the changes below are committed in the Air checkout but
not yet in the Land root gitlink.

- **Plugin sandbox** (`116cb71`, 2026-12-26): `Plugins/Runtime/PluginSandbox`
  enforces limits on spawned plugin processes. Windows Job Objects cap
  committed memory per process and per job, apply a hard CPU rate cap, kill
  the job on handle close or host exit and terminate it on timeout; any Job API
  failure kills and reaps the child and fails the spawn. Linux/other Unix
  applies `RLIMIT_AS` and kills the process group on timeout/stop;
  `PR_SET_PDEATHSIG` ties the child to Air on Linux/Android. macOS builds a
  `sandbox-exec` profile. Defaults: enabled, 128 MB, 10% CPU, 30 s timeout, no
  network or filesystem grant. Limits: network/filesystem/allowed-path grants
  are advisory on Windows and Linux, CPU% is advisory on Unix; the macOS branch
  was authored on Windows and not compiled or executed there; memory limits
  count committed memory or virtual address space, not RSS; the Windows job is
  assigned just after process creation; plugin permission declarations are not
  consulted by the sandbox.
- **Metrics** (`9de56b2`): Prometheus export adds request-latency average,
  minimum and maximum gauges and per-error-type counters. The structured
  `MetricsData` snapshot does not carry the per-error breakdown.
- **Indexing** (`4333b7d`): symbol search is bounded by `MaxResults`; `0`
  returns nothing, and ordering within the bound is unspecified.
- **Validation and options** (`4dff487`): configuration validation is enforced
  and previously ignored options are honoured.

## Limitations

- **Signature verification fails closed for signed packages.** `UpdateManager`
  reads `LAND_UPDATE_PUBLIC_KEY`; when a manifest carries a signature and the
  key is unset, download and apply refuse the update. A package whose manifest
  carries no signature still skips signature verification, and checksum
  verification remains the baseline. Only a failed platform install after
  backup triggers automatic rollback; checksum, signature or backup errors
  return an error without rolling back.
- **No shutdown RPC.** `Proto/Air.proto` declares no `Shutdown` method, though
  it now declares `Restart`. Shutdown is an in-process request or a signal, so
  a remote caller cannot stop the daemon over gRPC.
- **The index is a content index with a bounded symbol lookup, not a language
  server.** `Configuration/Source/Indexing/` builds a searchable content index
  and records symbols for name search; semantic symbol intelligence stays with
  the language servers in [Cocoon](https://github.com/CodeEditorLand/Cocoon).
- **Air is optional at launch.** `AirStart` logs `running without Air` and
  returns success when the binary is missing or the spawn fails, so a broken Air
  build degrades features rather than failing the editor.
- **The port is fixed unless configured.** There is no free-port probing: a
  taken `50053` fails the bind. Clients must follow `--Bind`,
  `gRPC.BindAddress` and the daemon state file rather than assume the default.

## Related Documentation

- [Air overview](/Doc/air)
- [Vine protocol](/Doc/vine)
- [Mountain deep dive](/Doc/deep-dive-mountain)
- [Architecture](/Doc/architecture) - System-wide process and IPC model

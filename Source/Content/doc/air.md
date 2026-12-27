---
title: "Air"
section: "Elements"
order: 0
description:
    "Air is the persistent background daemon that offloads update management,
    file indexing, cryptographic operations, and health monitoring from the main
    editor process."
---

<a id="air-background-daemon"></a>

<img src="/Mermaid/033d441edd08796f.svg" alt="Mermaid diagram" />

## Overview 📋

| Attribute    | Value                                                                                                                                                                                                                                                                                                                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | `Rust` (edition 2024)                                                                                                                                                                                                                                                                                                                                          |
| Crate type   | Binary (`Air`) + library (`LibraryAir`, for integration tests)                                                                                                                                                                                                                                                                                                 |
| IPC          | `gRPC` (`tonic`) on `[::1]:50053`, service `AirService`                                                                                                                                                                                                                                                                                                        |
| Dependencies | `tokio`, `tonic`, `tonic-prost`, `prost`, `reqwest`, `ring`, `sha2`, [`Common`](https://github.com/CodeEditorLand/Common), optional [`Mist`](https://github.com/CodeEditorLand/Mist) (`MistDNS` feature), [`Vine`](https://github.com/CodeEditorLand/Vine), and shared Substrate crates (`Composite`, `Compositional`, `Console`, `Hosted`, `Lexeme`, `Store`) |
| Managed by   | [`Mountain`](https://github.com/CodeEditorLand/Mountain) `Binary/Service/AirStart.rs`                                                                                                                                                                                                                                                                          |

- A persistent `Rust` sidecar process that runs alongside [`Mountain`](https://github.com/CodeEditorLand/Mountain)
- Handles resource-intensive operations to keep the main editor process responsive
- Operations include: update management, file indexing, cryptographic operations, and background downloads

---

## Architecture 🏗️

[`Air`](https://github.com/CodeEditorLand/Air) is structured around a central `gRPC` server that receives task delegation from [`Mountain`](https://github.com/CodeEditorLand/Mountain). Internal modules handle distinct responsibilities.

<img src="/Mermaid/dff92e52586447cb.svg" alt="Mermaid diagram" />

---

## Boundary and Ownership 🧱

Air owns work that is slow, background or security-sensitive. It does not own the
window, the workbench or the extension host - those belong to
[Mountain](https://github.com/CodeEditorLand/Mountain), [Wind](https://github.com/CodeEditorLand/Wind)/[Sky](https://github.com/CodeEditorLand/Sky) and [Cocoon](https://github.com/CodeEditorLand/Cocoon).

| Concern                         | Owner                                                                                                                                                                                                   | Where it lives in Air                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Update check, download, verify  | Air                                                                                                                                                                                                     | `Configuration/Source/Updates/`, `Configuration/Source/Downloader/`      |
| Binary and payload signing      | Air                                                                                                                                                                                                     | `Configuration/Source/Authentication/`, `Configuration/Source/Security/` |
| Workspace content indexing      | Air                                                                                                                                                                                                     | `Configuration/Source/Indexing/`                                         |
| Download queue and resume       | Air                                                                                                                                                                                                     | `Configuration/Source/Downloader/`                                       |
| Resource metrics and health     | Air reports; [Mountain](https://github.com/CodeEditorLand/Mountain) decides                                                                                                                             | `Configuration/Source/Metrics/`, `Configuration/Source/HealthCheck/`     |
| Process spawn, restart, timeout | [Mountain](https://github.com/CodeEditorLand/Mountain)                                                                                                                                                  | not in Air                                                               |
| Window, workbench, extensions   | [Mountain](https://github.com/CodeEditorLand/Mountain), [Wind](https://github.com/CodeEditorLand/Wind)/[Sky](https://github.com/CodeEditorLand/Sky), [Cocoon](https://github.com/CodeEditorLand/Cocoon) | not in Air                                                               |

Air serves `AirService` on `[::1]:50053` for
[Mountain](https://github.com/CodeEditorLand/Mountain) to call. In the current
checkout the daemon is server-side only: Mountain's `AirStart` spawns it
detached and connects over Vine as `air-main`. Air's `ApplicationState` tracks
per-connection heartbeats internally (a connection is stale after 120 s), but
`Proto/Air.proto` declares no `Heartbeat` RPC and there is no outbound
`MountainClient` module in this checkout. The crate still ships both a binary
and a library - `LibraryAir` is what the integration tests link against.

The module layout, the full RPC surface, the lifecycle, the configuration schema
and the current limitations are [Air - Deep Dive](/Doc/deep-dive-air)'s subject.
This page states the role and the boundary.

---

## Current state (2026-12-27) 🕒

The current `Element/Air` checkout is `105446be` (2026-12-27), pinned by
`Element` `a0dcb144`. Land root HEAD `d8c80b5f` still records `Element` at the
older `cc2ebac2` (which pins Air `501f1d57`), so these improvements are
committed in the Air checkout and its Element pin but not yet recorded in the
Land root gitlink.

- **Plugin sandbox enforcement** (`116cb71`, 2026-12-26): `PluginSandbox` now
  attaches real OS limits to spawned plugin processes. Windows uses Job Objects
  (per-process and job committed-memory cap, CPU rate cap, kill-on-job-close,
  timeout termination, fail-closed if any Job call fails); Linux/other Unix
  uses `RLIMIT_AS`, process groups and `PR_SET_PDEATHSIG`; macOS builds a
  `sandbox-exec` profile. Defaults are enabled, 128 MB, 10% CPU and a 30 s
  timeout. Limits: network/filesystem/path grants are advisory on Windows;
  CPU%, network and filesystem are advisory on Linux; the macOS branch was not
  compiled or executed on the Windows authoring host; memory limits count
  committed memory or virtual address space, not RSS; `PluginPermission` host
  lists are not consulted by the sandbox.
- **Bounded symbol search** (`4333b7d`): `FileIndexer::SearchSymbols` returns at
  most `MaxResults` matches (zero returns none); order within the bound is
  unspecified because the symbol index is a map.
- **Metrics** (`9de56b2`): `ExportMetrics` adds request-latency average/min/max
  gauges and one `air_errors_by_type_total{error_type="..."}` counter per
  redacted error type. The structured `MetricsData` snapshot still carries no
  per-error breakdown.
- **Update signature policy**: a signed update is now refused when
  `LAND_UPDATE_PUBLIC_KEY` is unset; a manifest with no signature still skips
  signature verification.

---

## Services 🔌

### Update Manager 🔄

The update manager owns the full lifecycle of application updates:

| Phase    | Operation         | Description                                                   |
| -------- | ----------------- | ------------------------------------------------------------- |
| Check    | `CheckForUpdates` | Fetch the server manifest for the live channel                |
| Download | `DownloadUpdate`  | Resume-safe download; verify checksums and optional signature |
| Apply    | `ApplyUpdate`     | Re-verify, back up, install, and roll back on install failure |
| Rollback | internal          | `RollbackToBackup` / `RollbackToVersion` (no RPC of its own)  |

### Download Manager 📥

The resilient download manager handles extension downloads, language server binaries, and dependency fetching:

| Feature    | Implementation                                                                                      |
| ---------- | --------------------------------------------------------------------------------------------------- |
| Resume     | HTTP Range headers for partial download resume                                                      |
| Retry      | Exponential backoff with configurable max attempts                                                  |
| Progress   | Streaming progress reporting to [`Mountain`](https://github.com/CodeEditorLand/Mountain) via `gRPC` |
| Bandwidth  | Configurable rate limiting per download                                                             |
| Concurrent | Parallel download queue with configurable concurrency                                               |

### Indexing Service 🔍

File indexing builds and maintains a searchable content index of the workspace:

1. File system walker discovers files (respecting `.gitignore` and exclude patterns)
2. Language-aware content extraction (plain text, code tokens, symbols)
3. Inverted index construction for fast text search
4. Incremental indexing on file system change events
5. Index persistence across daemon restarts

### Authentication Service 🔐

Manages sensitive cryptographic operations:

- Binary signing for update authenticity verification
- Secure token storage for remote service authentication
- Login flow orchestration for cloud services
- Key generation and rotation for local encryption

---

## Data Flow 📊

### Update Check Flow 🔄

<img src="/Mermaid/3ec9349196041cba.svg" alt="Mermaid diagram" />

### Download with Progress Flow 📥

<img src="/Mermaid/eaf339b70a8cb98a.svg" alt="Mermaid diagram" />

---

## Startup Sequence 🚀

```mermaid
sequenceDiagram
    participant M as Mountain
    participant A as Air
    participant V as gRPC server ([::1]:50053)
    M->>A: spawn detached via AirStart
    Note over M,A: AIR_GRPC_ADDRESS, AIR_GRPC_BIND_ADDRESS, AIR_LOG_DIR
    A->>A: parse CLI, initialise tracing, load Air.toml
    A->>V: bind AirService
    M->>V: connect via Vine as air-main
    A->>A: ApplicationState tracks per-connection heartbeat timestamps
    M->>A: dispatch background work over AirService
```

```
1. Mountain spawns Air via Binary/Service/AirStart.rs
   - Sets AIR_GRPC_ADDRESS and AIR_GRPC_BIND_ADDRESS to [::1]:50053
   - Sets AIR_LOG_DIR (default /tmp/air-log) and pipes stdout/stderr into
     Mountain's dev log
   - Spawns detached: a reaper task owns the child handle, and Air's lifecycle
     is independent of Mountain's boot path

2. Air Binary::main() executes
   - Parses CLI arguments
   - Initializes tracing/logging
   - Loads Air.toml (with hot-reload)

3. Air starts the gRPC server on [::1]:50053
   - Registers the AirService handlers
   - Begins listening for incoming connections
   - Bind resolution is --Bind, else gRPC.BindAddress, else [::1]:50053;
     there is no free-port probing

4. Mountain connects to Air over Vine as air-main
    - Air's ApplicationState records the connection and its heartbeat timestamp
    - A connection is considered stale after 120 seconds without a heartbeat
    - Proto/Air.proto has no Heartbeat RPC; the old outbound MountainClient
      module is not present in the current checkout

5. Air signals ready for task processing
    - Mountain begins dispatching background work
```

---

## Configuration ⚙️

Air reads one file, `Air.toml`, from the platform config directory -
`<config_dir>/Air/Air.toml` (`~/Library/Application Support/Air/Air.toml` on
macOS). The schema requires `SchemaVersion` and `Profile` and groups the rest
into sections: `gRPC`, `Authentication`, `Updates`, `Downloader`, `Indexing`,
`Logging` and `Performance`. Environment overrides use the
`AIR_<SECTION>_<FIELD>` form - for example `AIR_GRPC_BIND_ADDRESS` for
`gRPC.BindAddress`, which is exactly what [Mountain](https://github.com/CodeEditorLand/Mountain) sets when it
spawns the daemon. The currently mapped overrides cover gRPC, authentication,
update enablement, logging level/console and the gRPC bind address; the full
table is on the deep dive.

The full schema, the defaults and the hot-reload behaviour are on
[Air - Deep Dive](/Doc/deep-dive-air).

---

## Related Documentation 📖

- [Common](/Doc/common) -- Abstract core traits
- [Mountain](/Doc/mountain) -- Main backend application
- [Mist](/Doc/mist) -- DNS isolation server
- [Vine](/Doc/vine) -- `gRPC` protocol specification
- [BuildPipeline](/Doc/build-pipeline) -- Build pipeline

## Funding 💎

[Air](https://github.com/CodeEditorLand/Air) is developed as part of the CodeEditorLand project, funded through the NGI0 Commons Fund, a grant programme of the European Commission's Next Generation Internet initiative.

---

**Project Maintainers:** Source Open ([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) | [GitHub Repository](https://github.com/CodeEditorLand/Air) | [Report an Issue](https://github.com/CodeEditorLand/Air/issues)

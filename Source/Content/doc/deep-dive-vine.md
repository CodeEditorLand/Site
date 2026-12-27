---
title: "Vine - Deep Dive"
navTitle: "Vine"
section: "Deep Dive"
order: 12
description:
    "Vine gRPC protocol layer - technical foundation for strongly-typed inter-process
    communication between Mountain, Cocoon, the renderer and Air. Proto file structure,
    MountainService, CocoonService and RendererService RPC definitions, bidirectional
    streaming patterns, build.rs compilation, route/security policy, URI/Range message
    formats, and how new RPCs are added."
---

<a id="vine---deep-dive"></a>

[Vine](https://github.com/CodeEditorLand/Vine) provides the technical foundation for the gRPC protocol layer
within the [Land](https://github.com/CodeEditorLand/Land) project. **[Vine](https://github.com/CodeEditorLand/Vine)** defines the strongly-typed inter-process
communication contracts used between [Mountain](https://github.com/CodeEditorLand/Mountain), [Cocoon](https://github.com/CodeEditorLand/Cocoon), the renderer and [Air](https://github.com/CodeEditorLand/Air). The `.proto` file is the canonical
source of truth; Rust bindings are generated from it.

The current `Element/Vine` checkout is `7680beee` (2026-12-27), pinned by
`Element` `a0dcb144`; Land root HEAD `d8c80b5f` still records `Element` at
`cc2ebac2` (Vine `774e664d`). The canonical schema is now Vine's own
`Proto/Vine.proto`; per-method typed `CocoonService` RPCs were pruned in favour
of generic envelopes.

---

## Architecture

[Vine](https://github.com/CodeEditorLand/Vine) is a contract-first protocol layer. `Proto/Vine.proto` is the source of
truth; generated Rust code via `tonic-prost-build`/`tonic` is exposed as
`Vine::Generated` and consumed by [Mountain](https://github.com/CodeEditorLand/Mountain), [Air](https://github.com/CodeEditorLand/Air)
and the Rust client/server modules.

<img src="/Mermaid/ce500333327e1492.svg" alt="Mermaid diagram" />

---

## Key Modules

| Path                                                                                       | Description                                                                                          |
| :----------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| [`Proto/Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) | Canonical protocol schema: three services, 13 RPCs, 182 messages, 3 enums                            |
| `Configuration/Build.rs`                                                                   | `tonic_prost_build`: emits `OUT_DIR/vine.rs` and `VineDescriptor.bin`; optional Water bindings       |
| `Configuration/Source/Library.rs`                                                          | Crate root: port constants, protocol version, policy views, module declarations                      |
| `Configuration/Source/Generated.rs`                                                        | Includes `$OUT_DIR/vine.rs` under the stable `Vine::Generated` path                                  |
| `Configuration/Source/Host.rs`                                                             | `VineHost` trait plus `ApplicationStateAccess`, `IPCProvider` and `RendererEmitter` embedder seams   |
| `Configuration/Source/Policy/`                                                             | Endpoint constants (`MountainAddress`, `CocoonAddress`, `AirAddress`), transport limits and capacity |
| `Configuration/Source/Client/`                                                             | Connection helpers, request/notification dispatch, sidecar health checks                             |
| `Configuration/Source/Server/`                                                             | Bind helpers and notification handler tree                                                           |
| `Configuration/Source/Multiplexer.rs` and `Multiplexer/`                                   | Bidirectional streaming envelope multiplexer (`LAND_VINE_STREAMING=1` + `multiplexer` feature)       |
| `Configuration/Source/Route.rs` and `Route/`                                               | Route-aware transport and security policy (`LandRoute`, `LandProfile`, dimensions)                   |
| `Configuration/Source/Security.rs` and `Security/`                                         | Per-session token (`VINE_AUTH_TOKEN`), loopback assertion, optional TLS helpers                      |
| `Configuration/Source/Transfer.rs` and `Transfer/`                                         | Declared representation transfers: bytes, envelope, stat, uint64, typed errors                       |
| `Configuration/Source/Protocol.rs` and `Protocol/`                                         | Decodes the embedded `FileDescriptorSet` to report schema inventory                                  |
| `Configuration/Source/WaterService.rs` and `WaterService/`                                 | Generated `ExtHostRPC` bindings under the `Water_Generated` feature                                  |
| `Configuration/Source/Error.rs`                                                            | Canonical `VineError` variants                                                                       |
| `Configuration/Source/Bin/DescriptorMain.rs`                                               | `DescriptorMain` binary for descriptor inspection                                                    |

The protocol implementation spans [Mountain](https://github.com/CodeEditorLand/Mountain)'s RPC/Vine service layer,
[Air](https://github.com/CodeEditorLand/Air)'s Vine client modules, and [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s
TypeScript protocol relay/server. The [Vine](https://github.com/CodeEditorLand/Vine) Element owns the schema and shared Rust types;
[Wind](https://github.com/CodeEditorLand/Wind) owns the shared generic TypeScript codec and gRPC framing.

---

## Port Allocation

All gRPC listeners default to `[::1]` (loopback only); route policy can allow a
TLS-protected `Remote` transport. The defaults live in
`Configuration/Source/Policy/Endpoint/`.

| Service       | Element                                                  | Port    | Transport | Direction                                                                                                                                         |
| ------------- | -------------------------------------------------------- | ------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mountain Vine | [`Mountain`](https://github.com/CodeEditorLand/Mountain) | `50051` | TCP       | [Cocoon](https://github.com/CodeEditorLand/Cocoon) → [Mountain](https://github.com/CodeEditorLand/Mountain) (gRPC server); also `RendererService` |
| Cocoon Vine   | [`Cocoon`](https://github.com/CodeEditorLand/Cocoon)     | `50052` | TCP       | [Mountain](https://github.com/CodeEditorLand/Mountain) → [Cocoon](https://github.com/CodeEditorLand/Cocoon) (gRPC server)                         |
| Air Vine      | [`Air`](https://github.com/CodeEditorLand/Air)           | `50053` | TCP       | [Mountain](https://github.com/CodeEditorLand/Mountain) → [Air](https://github.com/CodeEditorLand/Air) (background daemon)                         |

---

## Proto File Structure

`Proto/Vine.proto` is `proto3` in package `Vine` with three services, 13 RPCs,
182 messages and 3 enums.

| File                                                                                 | Location                                                      | Defines                                                                                                                                       |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) | `Element/Vine/Proto/Vine.proto`                               | Core [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Cocoon](https://github.com/CodeEditorLand/Cocoon) services and `RendererService` |
| `Configuration/Generated/Water.proto`                                                | generated by Water Emit; compiled only with `Water_Generated` | Generated `ExtHostRPC` service/method entries                                                                                                 |
| `Spine.proto`                                                                        | not shipped; `Element/Vine/Proto/` holds only `Vine.proto`    | No separate Spine schema                                                                                                                      |
| [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto)    | `Element/Air/Proto/Air.proto`                                 | [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Air](https://github.com/CodeEditorLand/Air) background daemon services                |

Vine's `Configuration/Build.rs` compiles `Proto/Vine.proto` for Rust consumers
and emits the descriptor read by `Configuration/Source/Protocol/`. TypeScript
does not use generated stubs: `Wind` carries a shared hand-written generic
proto3 codec and gRPC framing over `node:http2` / `fetch`, consumed by Cocoon's
protocol relay and server.

---

## MountainService RPC Definitions

`MountainService` is the gRPC service implemented by [Mountain](https://github.com/CodeEditorLand/Mountain)'s tonic server.
Cocoon connects as a client and calls these RPCs when extensions need native
capabilities.

```protobuf
service MountainService {
    rpc ProcessCocoonRequest(GenericRequest) returns (GenericResponse);
    rpc SendCocoonNotification(GenericNotification) returns (Empty);
    rpc CancelOperation(CancelOperationRequest) returns (Empty);
    rpc OpenChannelFromCocoon(stream Envelope) returns (stream Envelope);
}
```

`ProcessCocoonRequest` and `SendCocoonNotification` carry a `Method` string and
a `Parameter` bytes field containing JSON-encoded arguments. This generic
envelope lets Mountain's IPC dispatcher route to the correct handler without
requiring a new RPC for every method; new IPC methods can be added by
registering a handler without touching the proto file.

`OpenChannelFromCocoon` is a bidirectional streaming RPC. It replaces the older
pattern of opening a new unary connection per request for high-frequency
callers. Both sides write `Envelope` messages to the stream; each envelope
carries a `RequestIdentifier` in its request/response payload for correlation and
a per-connection `ChannelId` so stale pre-reconnect frames can be detected.

### Rust tonic Server Implementation

Mountain's gRPC server implements the generated `mountain_service_server`
trait and dispatches each generic RPC to its service layer. The exact handler
module names follow Mountain's `Configuration/Source/RPC/` tree; Vine owns only
the generated bindings and shared client/server helpers.

---

## CocoonService RPC Definitions

`CocoonService` is implemented by [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC server. [Mountain](https://github.com/CodeEditorLand/Mountain) connects as a
client and calls these RPCs to drive the extension host.

```protobuf
service CocoonService {
    rpc ProcessMountainRequest(GenericRequest) returns (GenericResponse);
    rpc SendMountainNotification(GenericNotification) returns (Empty);
    rpc CancelOperation(CancelOperationRequest) returns (Empty);
    rpc OpenChannelFromMountain(stream Envelope) returns (stream Envelope);
}
```

Only the generic envelope RPCs remain. Per-method typed RPCs (`RegisterCommand`,
`ExecuteContributedCommand`, `RegisterHoverProvider`, `ProvideHover`, and the
rest of the former `Register*`/`Provide*` family) were pruned once the generated
MainContext table covered every `MainThread*` surface. Cocoon forwards
MainContext calls through `ProcessMountainRequest` and the
`OpenChannelFromMountain` multiplexer; provider registrations and language
features travel as generic methods rather than as dedicated RPCs.

### TypeScript Implementation

[Cocoon](https://github.com/CodeEditorLand/Cocoon) uses the shared generic codec
and gRPC framing from [Wind](https://github.com/CodeEditorLand/Wind) over
`node:http2` / `fetch`. There is no generated TypeScript proto tree and no
`protoc-gen-ts` step in the current checkout. The generic request path routes
methods to the extension host's service registry; the multiplexed channel
carries concurrent dispatch.

---

## RendererService RPC Definitions

`RendererService` is implemented by [Mountain](https://github.com/CodeEditorLand/Mountain)'s host for the renderer
([Sky](https://github.com/CodeEditorLand/Sky) / [Wind](https://github.com/CodeEditorLand/Wind)). It is generic only:

```protobuf
service RendererService {
    rpc Call(GenericRequest) returns (GenericResponse);
    rpc Notify(GenericNotification) returns (Empty);
    rpc Cancel(CancelOperationRequest) returns (Empty);
    rpc OpenStream(stream Envelope) returns (stream Envelope);
    rpc Watch(GenericNotification) returns (stream Envelope);
}
```

`Call` and `Notify` dispatch through Mountain's shared renderer dispatch path;
`Cancel` cancels an in-flight unary request; `OpenStream` multiplexes requests,
notifications, responses and cancels over one bidirectional stream; `Watch` is
the server-streaming event subscription fallback. The notification `Method` in
`Watch` is the event-channel filter (`*` or empty matches every channel), and
matching Mountain emits arrive as `Envelope` notification frames.

---

## Bidirectional Streaming Patterns

[Vine](https://github.com/CodeEditorLand/Vine) uses bidirectional streaming for two purposes: multiplexed high-frequency
dispatch and real-time event delivery.

### Multiplexed Dispatch (`OpenChannel*`)

`OpenChannelFromCocoon` and `OpenChannelFromMountain` are bidirectional
streaming RPCs that replace the one-request-per-connection model. Both sides
write `Envelope` messages. The current `Envelope` is a `oneof payload` of
`GenericNotification notification = 1`, `GenericRequest request = 2`,
`GenericResponse response = 3` and `CancelOperationRequest cancel = 4`, plus
`uint64 ChannelId = 5`:

```protobuf
message Envelope {
    oneof payload {
        GenericNotification notification = 1;
        GenericRequest request = 2;
        GenericResponse response = 3;
        CancelOperationRequest cancel = 4;
    }
    uint64 ChannelId = 5;
}
```

The sender writes a request payload with a `RequestIdentifier`; the receiver
processes it and writes back a response payload with the same identifier. The
Rust multiplexer (`Source/Multiplexer`) keeps a bounded pending map and
reverse-RPC task set, applies one absolute deadline to admission, serialization
and response wait, removes correlation entries on every exit (including a
dropped future) and does not retry. It is activated when
`LAND_VINE_STREAMING=1` and the `multiplexer` feature are on. `Notify` success
means local queue acceptance, not peer receipt; a delivered `Cancel` does not
guarantee the remote work stopped.

### Real-Time Event Delivery (`SendMountainNotification`)

Notifications (document changes, configuration updates, workspace folder
changes) travel via `SendMountainNotification`, a unary fire-and-forget RPC.
The caller does not wait for acknowledgement. `Watch` is the server-streaming
subscription path for renderer event channels.

---

## Data Flow

The following diagram shows how a VS Code command travels from [Sky](https://github.com/CodeEditorLand/Sky)/[Wind](https://github.com/CodeEditorLand/Wind) through
the [Vine](https://github.com/CodeEditorLand/Vine) protocol to [Cocoon](https://github.com/CodeEditorLand/Cocoon) and back.

<img src="/Mermaid/b69dda10ae2a79b7.svg" alt="Mermaid diagram" />

**Communication patterns supported by [Vine](https://github.com/CodeEditorLand/Vine):**

- **Unary RPC** - Request/response for commands and queries (`Call`,
  `ProcessMountainRequest`, `ProcessCocoonRequest`).
- **Server streaming** - `Watch` on `RendererService` streams matching event
  channels as `Envelope` frames.
- **Client streaming** - Not separately declared; streaming is bidirectional or
  server-streaming in the current schema.
- **Bidirectional streaming** - `OpenChannelFromMountain`,
  `OpenChannelFromCocoon`, `OpenStream` and the multiplexed `Envelope` channels.

---

## Proto Compilation in build.rs

[Vine](https://github.com/CodeEditorLand/Vine)'s `Configuration/Build.rs` compiles `Proto/Vine.proto` with
`tonic_prost_build`:

```rust
tonic_prost_build::configure()
    .build_server(true)
    .build_client(true)
    .out_dir(&OutDir)
    .file_descriptor_set_path(OutDir.join("VineDescriptor.bin"))
    .compile_well_known_types(true)
    .compile_protos(&["Proto/Vine.proto"], &["Proto"])?;
```

`tonic_prost_build` invokes `prost-build` internally. The generated Rust types
are written to `$OUT_DIR/vine.rs` and included by
`Configuration/Source/Generated.rs`; the `FileDescriptorSet` is written to
`VineDescriptor.bin` and decoded by `Configuration/Source/Protocol/`. Under the
`Water_Generated` feature the build also compiles
`Configuration/Generated/Water.proto` into the generated `ExtHostRPC` bindings;
the feature is off by default.

---

## URI and Range Message Formats

[Vine](https://github.com/CodeEditorLand/Vine) uses explicit message types for VS Code's URI and Range primitives rather
than encoding them as strings:

```protobuf
message Uri {
    string scheme    = 1;  // "file", "untitled", "git", "output"
    string authority = 2;  // empty for file:// URIs on local files
    string path      = 3;  // POSIX path, percent-encoded
    string query     = 4;
    string fragment  = 5;
}

message Position {
    uint32 line      = 1;  // 0-based line number
    uint32 character = 2;  // 0-based UTF-16 code unit offset
}

message Range {
    Position start = 1;
    Position end   = 2;
}
```

> [!IMPORTANT] All line and character positions in Vine messages are 0-based,
> matching the VS Code Language Server Protocol convention. [Mountain](https://github.com/CodeEditorLand/Mountain)'s IPC
> handlers that bridge between [Vine](https://github.com/CodeEditorLand/Vine) and the Monaco editor must translate from
> 0-based (Vine) to 1-based (Monaco model) when applying edits, and back to
> 0-based when constructing Vine responses.

---

## Route and Security

`Configuration/Source/Route/` resolves one route record from the environment
(`LandRoute`, `LandProfile`, `LandShell`, `LandWorkbench`, `LandExtensionHost`,
`LandTransport`, `LandCompile`) into a transport and security policy:

| Transport  | Meaning                                                                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `Disabled` | [Vine](https://github.com/CodeEditorLand/Vine) gRPC is not in the route path                                                       |
| `Loopback` | gRPC over loopback (Sidecar, IPC, static, embedded, headless, multi-window, workspace, host, portable, offline, hot-reload, smoke) |
| `Bridge`   | Generic `ProcessCocoonRequest` envelope hop (R24 NodeBridge)                                                                       |
| `Remote`   | Non-loopback gRPC (R12/R20/R28/R38); requires TLS                                                                                  |

`Policy` carries `Transport`, `RequireToken`, `TLS` and `LoopbackOnly`.
`Route::Guard` allows loopback addresses always, and non-loopback only for a
`Remote` policy with TLS required. `Security` reads `VINE_AUTH_TOKEN` (or
generates a 32-byte random per-session token when unset), attaches it as
`x-vine-auth-token`, compares it in constant time and never logs it. TLS
certificate/key/CA paths come from the `TLS*` environment variables when
`MOUNTAIN_ENABLE_TLS` enables TLS. Loopback routes may run without TLS; a
`Remote` route must use it.

---

## How to Add a New RPC

Adding a new RPC requires coordinated changes across the schema, Vine's
generated bindings, Mountain and the client. The steps below use a hypothetical
`ProvideInlayHints` RPC as an example.

**Step 1: Add the message and RPC to [`Proto/Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto).**

```protobuf
message ProvideInlayHintsRequest {
    Uri    document_uri = 1;
    Range  visible_range = 2;
}

message ProvideInlayHintsResponse {
    repeated InlayHint hints = 1;
}

// In CocoonService:
rpc ProvideInlayHints(ProvideInlayHintsRequest) returns (ProvideInlayHintsResponse);
```

Note that the current schema prefers generic methods on the existing
`Process*Request` RPCs for VS Code API surfaces; add a typed RPC only when the
wire shape genuinely needs its own contract.

**Step 2: Rebuild Vine.** `Configuration/Build.rs` regenerates `OUT_DIR/vine.rs`
and `VineDescriptor.bin`; consumers of `Vine::Generated` pick up the new types.
TypeScript consumers use the shared generic codec, so no generated TS tree is
committed.

**Step 3: Add the [Mountain](https://github.com/CodeEditorLand/Mountain) handler.** Create or extend the handler in
Mountain's `Configuration/Source/RPC/` service layer and register it in the
dispatch table.

**Step 4: Add the [Cocoon](https://github.com/CodeEditorLand/Cocoon) handler.** Implement the method in Cocoon's
protocol relay/server, routing it through the relevant service registry.

**Step 5: Build both sides.** `cargo build -p Mountain` catches Rust compile
errors; the TypeScript build catches errors in [Cocoon](https://github.com/CodeEditorLand/Cocoon).

> [!WARNING] Never remove or rename a proto field without a migration plan.
> Proto3 field numbers are permanent identifiers in the wire format. Removing
> field number 3 and adding a new field at position 3 with a different type
> corrupts any in-flight message. Add new fields with new numbers; mark old
> fields as `reserved` once both sides have been updated.

---

## [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto)

[Air](https://github.com/CodeEditorLand/Air) uses a separate proto file with its own `AirService` gRPC service on
port 50053. The structure mirrors Vine but is scoped to background operations:

```protobuf
service AirService {
    rpc Authenticate(AuthenticationRequest) returns (AuthenticationResponse);

    rpc CheckForUpdates(UpdateCheckRequest) returns (UpdateCheckResponse);
    rpc DownloadUpdate(DownloadRequest) returns (DownloadResponse);
    rpc ApplyUpdate(ApplyUpdateRequest) returns (ApplyUpdateResponse);

    rpc DownloadFile(DownloadRequest) returns (DownloadResponse);
    rpc DownloadStream(DownloadStreamRequest) returns (stream DownloadStreamResponse);

    rpc IndexFiles(IndexRequest) returns (IndexResponse);
    rpc SearchFiles(SearchRequest) returns (SearchResponse);
    rpc GetFileInfo(FileInfoRequest) returns (FileInfoResponse);

    rpc GetStatus(StatusRequest) returns (StatusResponse);
    rpc HealthCheck(HealthCheckRequest) returns (HealthCheckResponse);
    rpc GetMetrics(MetricsRequest) returns (MetricsResponse);

    rpc GetResourceUsage(ResourceUsageRequest) returns (ResourceUsageResponse);
    rpc SetResourceLimits(ResourceLimitsRequest) returns (ResourceLimitsResponse);

    rpc GetConfiguration(ConfigurationRequest) returns (ConfigurationResponse);
    rpc UpdateConfiguration(UpdateConfigurationRequest) returns (UpdateConfigurationResponse);

    rpc Restart(RestartRequest) returns (RestartResponse);
}
```

There is no `Connect`, `Heartbeat` or `Shutdown` RPC. `Restart` restarts the
daemon. Air's connection back to Mountain is not part of the served contract;
Air is server-side in the current checkout, and Mountain's `AirStart` connects
to it as a Vine client.

Each RPC group maps to one module inside [Air](https://github.com/CodeEditorLand/Air): updates to
`Configuration/Source/Updates/`, downloads to `Configuration/Source/Downloader/`,
indexing to `Configuration/Source/Indexing/`, authentication to
`Configuration/Source/Authentication/`, and the status and resource calls to
`Configuration/Source/Metrics/` and `Configuration/Source/HealthCheck/`.

---

## Integration Points

| Connecting Element                                         | Direction       | Mechanism                 | Description                                                                                                                                                                                            |
| :--------------------------------------------------------- | :-------------- | :------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Server          | tonic gRPC server         | Hosts [Vine](https://github.com/CodeEditorLand/Vine) `MountainService` and `RendererService` on `50051`; handles incoming RPC from [Cocoon](https://github.com/CodeEditorLand/Cocoon) and the renderer |
| **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**     | Client + Server | Wind shared generic codec | Connects to [Mountain](https://github.com/CodeEditorLand/Mountain)'s `MountainService` and serves `CocoonService` on `50052`                                                                           |
| **[Air](https://github.com/CodeEditorLand/Air)**           | Server          | tonic gRPC                | Hosts `AirService` on `50053` from its own `Proto/Air.proto`                                                                                                                                           |
| **[Grove](https://github.com/CodeEditorLand/Grove)**       | Client          | tonic gRPC / transport    | Consumes Vine bindings through its transport strategy; optional Mist WebSocket transport                                                                                                               |

**Listening addresses:**

| Service       | Address       |
| :------------ | :------------ |
| Mountain Vine | `[::1]:50051` |
| Cocoon Vine   | `[::1]:50052` |
| Air Vine      | `[::1]:50053` |

---

## Configuration

| Parameter | Value                                           | Description                                                                                       |
| :-------- | :---------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Transport | TCP loopback default                            | `[::1]` by default; route policy may select `Disabled`, `Loopback`, `Bridge` or `Remote`          |
| TLS       | Optional; required for `Remote`                 | `MOUNTAIN_ENABLE_TLS` enables TLS config from env; non-loopback `Remote` requires TLS             |
| Auth      | Per-session token                               | `VINE_AUTH_TOKEN` or generated 32-byte token; `x-vine-auth-token` metadata; constant-time compare |
| Streaming | `LAND_VINE_STREAMING=1` + `multiplexer` feature | Enables the bidirectional envelope multiplexer                                                    |

---

## Related Documentation

- [Vine overview](/Doc/vine)
- [Mountain deep dive](/Doc/deep-dive-mountain)
- [Cocoon deep dive](/Doc/deep-dive-cocoon)
- [Air deep dive](/Doc/deep-dive-air)
  Related: [Architecture](/Doc/architecture/)

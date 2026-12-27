---
title: "Vine"
section: "Elements"
order: 12
description:
    "Vine defines the gRPC protocol between Mountain and Cocoon, providing
    strongly-typed inter-process communication contracts compiled from Protocol
    Buffer definitions."
---

<a id="vine-grpc-protocol"></a>

[Vine](https://github.com/CodeEditorLand/Vine) is the gRPC protocol definition and communication specification for the
[Land](https://github.com/CodeEditorLand/Land) project. It defines the strongly-typed IPC layer used for communication
between:

- **[Mountain](https://github.com/CodeEditorLand/Mountain)** (Rust backend) - gRPC server
- **[Cocoon](https://github.com/CodeEditorLand/Cocoon)** (Node.js extension host) - gRPC client/server
- **[Air](https://github.com/CodeEditorLand/Air)** (background daemon) - separate `AirService`, schema owned by Air
- **Renderer** ([Sky](https://github.com/CodeEditorLand/Sky) / [Wind](https://github.com/CodeEditorLand/Wind)) - generic `RendererService` client of Mountain

<img src="/Mermaid/a886e98576e6fe7f.svg" alt="Mermaid diagram" />

## Current checkout status (2026-12-27)

The current `Element/Vine` checkout is `7680beee` (2026-12-27), pinned by
`Element` `a0dcb144`; Land root HEAD `d8c80b5f` still records `Element` at
`cc2ebac2` (Vine `774e664d`). Vine now owns the canonical
[`Proto/Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto)
itself: package `Vine`, **three services, 13 RPCs, 182 messages and 3 enums**.
The previous per-method typed `CocoonService` RPCs (`RegisterHoverProvider`,
`ProvideHover`, and the rest) have been pruned; the protocol is generic
envelopes end to end.

## Why a Typed Protocol

Tauri's IPC is untyped. A call to `invoke('open-file', { path })` has no
enforced contract on either side. Renaming a field, changing an argument type,
or removing a handler produces a silent runtime failure rather than a build
error.

[Vine](https://github.com/CodeEditorLand/Vine) defines every inter-process call as a `.proto` service method with typed
request and response messages. The generated Rust stubs (via `tonic` /
`tonic-prost-build`) are compiled from the schema. The generic envelopes carry
JSON-encoded parameters inside a typed `bytes` field, so the wire contract,
correlation fields and streaming shapes stay schema-checked even when method
payloads are generic.

## Architecture

[Vine](https://github.com/CodeEditorLand/Vine) is the protocol layer that enables inter-component communication:

<img src="/Mermaid/dd501536bfa01bee.svg" alt="Mermaid diagram" />

## Protocol Files

| File                                                                                       | Location                                                                                                | Defines                                                                                                                                       |
| :----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Proto/Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) | [`Element/Vine/Proto/Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) | Core [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Cocoon](https://github.com/CodeEditorLand/Cocoon) services and `RendererService` |
| `Configuration/Generated/Water.proto` (generated, `Water_Generated` feature)               | written by Water Emit from the shared `ExtHostRPC` rows                                                 | Generated `ExtHostRPC` service/method entries compiled only when the feature is on                                                            |
| `Spine.proto`                                                                              | not shipped; `Element/Vine/Proto/` holds only `Vine.proto`                                              | No separate Spine schema exists                                                                                                               |
| [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto)          | (in-source in [Air](https://github.com/CodeEditorLand/Air) Element)                                     | [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Air](https://github.com/CodeEditorLand/Air) background services                       |

## Protocol Schema Family

| Schema                                                                                                 | Server port | Direction                                                                                                                                                         | Purpose                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------ | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) `MountainService` | 50051       | [Cocoon](https://github.com/CodeEditorLand/Cocoon) → [Mountain](https://github.com/CodeEditorLand/Mountain)                                                       | Generic request/notification/cancel and bidirectional channel from the extension host to Mountain                                                           |
| [`Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) `CocoonService`   | 50052       | [Mountain](https://github.com/CodeEditorLand/Mountain) → [Cocoon](https://github.com/CodeEditorLand/Cocoon)                                                       | Generic request/notification/cancel and bidirectional channel from Mountain to the extension host                                                           |
| [`Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) `RendererService` | 50051       | Renderer ([Sky](https://github.com/CodeEditorLand/Sky) / [Wind](https://github.com/CodeEditorLand/Wind)) → [Mountain](https://github.com/CodeEditorLand/Mountain) | Generic `Call`, `Notify`, `Cancel`, bidirectional `OpenStream` and server-streaming `Watch`                                                                 |
| [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto)                      | 50053       | [Mountain](https://github.com/CodeEditorLand/Mountain) → [Air](https://github.com/CodeEditorLand/Air)                                                             | [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Air](https://github.com/CodeEditorLand/Air) background daemon services (`AirService`, owned by Air) |

> [!NOTE] `NetworkMountainPort` (default 50051) is [Mountain](https://github.com/CodeEditorLand/Mountain)'s gRPC listen
> port. `NetworkCocoonPort` (default 50052) is [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC listen port. The
> defaults are declared in Vine's `Configuration/Source/Policy/Endpoint/`; callers may bind another port, and route
> policy may refuse a non-loopback override.

## Service Definitions

### MountainService: Cocoon → Mountain

`MountainService` is implemented by [Mountain](https://github.com/CodeEditorLand/Mountain)'s gRPC server. Cocoon calls these
RPCs when extensions need native capabilities.

| RPC                      | Direction         | Purpose                                                         |
| ------------------------ | ----------------- | --------------------------------------------------------------- |
| `ProcessCocoonRequest`   | Cocoon → Mountain | Generic request-response (`GenericRequest` / `GenericResponse`) |
| `SendCocoonNotification` | Cocoon → Mountain | Fire-and-forget notification                                    |
| `CancelOperation`        | Cocoon → Mountain | Cancel an in-flight request                                     |
| `OpenChannelFromCocoon`  | Cocoon ↔ Mountain | Bidirectional streaming envelope channel                        |

### CocoonService: Mountain → Cocoon

`CocoonService` is implemented by [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC server. Mountain calls these
RPCs to drive the extension host.

| RPC                        | Direction         | Purpose                                  |
| -------------------------- | ----------------- | ---------------------------------------- |
| `ProcessMountainRequest`   | Mountain → Cocoon | Generic request-response                 |
| `SendMountainNotification` | Mountain → Cocoon | Fire-and-forget notification             |
| `CancelOperation`          | Mountain → Cocoon | Cancel an in-flight request              |
| `OpenChannelFromMountain`  | Mountain ↔ Cocoon | Bidirectional streaming envelope channel |

Only the generic envelope RPCs remain. Per-method typed RPCs were pruned once
the generated MainContext table covered every `MainThread*` surface; Cocoon
forwards MainContext calls through `ProcessMountainRequest` and the
`OpenChannelFromMountain` multiplexer.

### RendererService: Renderer → Mountain

`RendererService` is implemented by [Mountain](https://github.com/CodeEditorLand/Mountain)'s host and is generic only:

| RPC          | Direction           | Purpose                                                                                                                   |
| ------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `Call`       | Renderer → Mountain | Generic request-response                                                                                                  |
| `Notify`     | Renderer → Mountain | Fire-and-forget notification                                                                                              |
| `Cancel`     | Renderer → Mountain | Cancel an in-flight unary request                                                                                         |
| `OpenStream` | Renderer ↔ Mountain | Bidirectional stream multiplexing requests, notifications, responses and cancels                                          |
| `Watch`      | Mountain → Renderer | Server-streaming event subscription; the notification `Method` is the channel filter (`*` or empty matches every channel) |

## Message Types

### Generic envelopes

`Proto/Vine.proto` carries the generic messages every service reuses:

```protobuf
message GenericRequest {
    uint64 RequestIdentifier = 1;
    string Method = 2;
    bytes Parameter = 3;      // JSON-serialized parameters
}

message GenericResponse {
    uint64 RequestIdentifier = 1;
    bytes Result = 2;         // JSON-serialized result
    optional RPCError error = 3;
}

message GenericNotification {
    string Method = 1;
    bytes Parameter = 2;      // JSON-serialized parameters
}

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

`Envelope` is a `oneof` payload plus a per-connection `ChannelId` (0 when the
sender has no registry-assigned id), not the older flat `id/method/payload/
is_reply/error` shape. `RequestIdentifier` correlates requests and responses;
`ChannelId` lets a receiver detect frames from a stale pre-reconnect channel.

### Shared schema

The proto file also defines 182 messages and 3 enums in total, including
initialization, command, language-feature, file-system and URI/Range shapes used
by the generic method dispatchers. The compiled descriptor is embedded so
`Vine::Protocol::Query` can report the schema inventory independently of the
generator.

## Transport

Both Mountain and Cocoon run gRPC servers and both act as gRPC clients - the
protocol is bidirectional. Mountain hosts `MountainService` and
`RendererService`; Cocoon hosts `CocoonService`.

The default transport is TCP loopback (`[::1]`). Route policy in
`Configuration/Source/Route/` resolves a route record (`LandRoute`, `LandProfile`
and dimensions) into one of four transports: `Disabled`, `Loopback`, `Bridge`
(generic `ProcessCocoonRequest` envelope hop) or `Remote` (non-loopback gRPC,
which requires TLS). Security helpers add a per-session token
(`VINE_AUTH_TOKEN`, metadata key `x-vine-auth-token`, constant-time compare) and
optional TLS (`MOUNTAIN_ENABLE_TLS`). A non-loopback bind is refused unless the
route policy allows it and TLS is required. Earlier statements that TLS is
always disabled for local IPC are superseded: loopback routes may run without
TLS, but TLS is available and mandatory for `Remote`.

## Port Allocation

| Service       | Port  | Default Address | Components                                                                                                                                                 |
| ------------- | ----- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mountain Vine | 50051 | `[::1]:50051`   | [Mountain](https://github.com/CodeEditorLand/Mountain) (server), [Cocoon](https://github.com/CodeEditorLand/Cocoon) (client), Renderer (`RendererService`) |
| Cocoon Vine   | 50052 | `[::1]:50052`   | [Cocoon](https://github.com/CodeEditorLand/Cocoon) (server), [Mountain](https://github.com/CodeEditorLand/Mountain) (client)                               |
| Air Vine      | 50053 | `[::1]:50053`   | [Air](https://github.com/CodeEditorLand/Air) (server)                                                                                                      |

Ports and addresses are declared in `Configuration/Source/Policy/Endpoint/`
(`MountainPort`, `CocoonPort`, `AirPort` and their address constants). A caller
may bind another port; route policy may refuse a non-loopback override.

## Client and Server Implementation

- **Rust**: `Configuration/Source/Client/` provides connection helpers,
  request/notification dispatch and sidecar health checks; `Server/` provides
  bind helpers and the notification handler tree; `Multiplexer/` implements the
  bidirectional envelope multiplexer, activated when `LAND_VINE_STREAMING=1`
  and the `multiplexer` feature are on. `Host/` defines the embedder-facing
  `VineHost` trait and its `ApplicationStateAccess`, `RendererEmitter` and
  `IPCProvider` seams.
- **TypeScript**: there is no generated TypeScript proto tree. `Wind` owns the
  shared hand-written generic proto3 codec and gRPC framing over
  `node:http2` / `fetch`; `Cocoon`'s protocol relay/server consumes that shared
  codec.

## Code Generation

`Configuration/Build.rs` compiles `Proto/Vine.proto` with `tonic_prost_build`
and writes the generated Rust bindings (`OUT_DIR/vine.rs`, included by
`Configuration/Source/Generated.rs`) and the protocol descriptor
(`VineDescriptor.bin`, read by `Configuration/Source/Protocol/`). Under the
`Water_Generated` feature it also compiles `Configuration/Generated/Water.proto`
into the generated `ExtHostRPC` bindings; the feature is off by default so a
missing or stale generated tree never breaks the build.

Cargo features: `default = ["server", "client"]`; `multiplexer` enables `client`
plus the streaming multiplexer; `Water_Generated` opts into the generated RPC
handler rows. The crate also ships the `DescriptorMain` binary for descriptor
inspection.

## Development Status

| Feature                                                                                                                                                            | Status                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| [`Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) - canonical schema with `MountainService`, `CocoonService`, `RendererService` | Active                                                           |
| `Configuration/Generated/Water.proto` - generated `ExtHostRPC` rows under `Water_Generated`                                                                        | Generated, opt-in                                                |
| `Spine.proto` - separate action/response schema                                                                                                                    | Not shipped; generic envelopes and `OpenChannel*` serve the role |
| [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto) - background daemon services                                                     | Active, owned by Air                                             |
| Route-aware transport and security policy (`Disabled` / `Loopback` / `Bridge` / `Remote`, token, TLS)                                                              | Active                                                           |

## What Is Not Yet Covered

The schema deliberately carries no per-method typed RPCs for `vscode.lm.*`,
`vscode.chat.*`, `vscode.notebook.*` or `vscode.tests.*`; those surfaces travel
through the generic `ProcessMountainRequest` / `ProcessCocoonRequest` and
multiplexed channel paths like other generic methods. Generic routing is not a
claim of semantic parity for every VS Code API.

## Related Documentation

- [Mountain](https://github.com/CodeEditorLand/Mountain/tree/Current/Documentation/GitHub/Architecture.md) -
  gRPC server implementation
- [Cocoon](https://github.com/CodeEditorLand/Cocoon/tree/Current/Documentation/GitHub/Architecture.md) -
  gRPC client implementation
- [Air](https://github.com/CodeEditorLand/Air/tree/Current/Documentation/GitHub/Architecture.md) -
  Background daemon (gRPC consumer)
- [Grove](https://github.com/CodeEditorLand/Grove/tree/Current/Documentation/GitHub/Architecture.md) -
  WASM host (gRPC consumer)
- [Vine Deep Dive](/Doc/deep-dive-vine)
- [Source Code](https://github.com/CodeEditorLand/Vine)

---

**Project Maintainers:** Source Open
([Source/Open@editor.land](mailto:Source/Open@editor.land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Vine) |
[Report an Issue](https://github.com/CodeEditorLand/Vine/issues)

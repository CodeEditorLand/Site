---
title: Why gRPC
section: "Why Land"
order: 3
description:
    Vine.proto is the single source of truth for Mountain-Cocoon-renderer
    communication - one schema with generic envelopes and bidirectional
    streaming, Rust stubs via tonic, and a shared generic TypeScript codec in Wind.
---

[Land](https://github.com/CodeEditorLand/Land) is multi-process: [Mountain](https://github.com/CodeEditorLand/Mountain) (Rust), [Cocoon](https://github.com/CodeEditorLand/Cocoon) (Node.js), and [Air](https://github.com/CodeEditorLand/Air) (Rust daemon)
each run in separate processes and must exchange messages with strong contracts.
gRPC over localhost TCP with `Vine.proto` provides those contracts: a schema
checked at the wire level, with Rust code generated from it and a shared generic
codec for TypeScript. The current protocol deliberately uses a small set of
generic envelope RPCs rather than one typed RPC per VS Code API method.

## The proto file as contract

[`Element/Vine/Proto/Vine.proto`](https://github.com/CodeEditorLand/Vine/tree/Current/Proto/Vine.proto) is the canonical definition of the RPCs
between [Mountain](https://github.com/CodeEditorLand/Mountain), [Cocoon](https://github.com/CodeEditorLand/Cocoon) and the renderer. In the current checkout it
is package `Vine` with three services, 13 RPCs, 182 messages and 3 enums:

```protobuf
service MountainService {
  rpc ProcessCocoonRequest(GenericRequest) returns (GenericResponse);
  rpc SendCocoonNotification(GenericNotification) returns (Empty);
  rpc CancelOperation(CancelOperationRequest) returns (Empty);
  rpc OpenChannelFromCocoon(stream Envelope) returns (stream Envelope);
}

service CocoonService {
  rpc ProcessMountainRequest(GenericRequest) returns (GenericResponse);
  rpc SendMountainNotification(GenericNotification) returns (Empty);
  rpc CancelOperation(CancelOperationRequest) returns (Empty);
  rpc OpenChannelFromMountain(stream Envelope) returns (stream Envelope);
}

service RendererService {
  rpc Call(GenericRequest) returns (GenericResponse);
  rpc Notify(GenericNotification) returns (Empty);
  rpc Cancel(CancelOperationRequest) returns (Empty);
  rpc OpenStream(stream Envelope) returns (stream Envelope);
  rpc Watch(GenericNotification) returns (stream Envelope);
}
```

`GenericRequest` carries `RequestIdentifier`, `Method` and JSON-serialized
`Parameter` bytes; `GenericResponse` carries `RequestIdentifier`, `Result` bytes
and an optional `RPCError`. Per-method typed `CocoonService` RPCs were pruned
once the generated MainContext table covered every `MainThread*` surface, so
those calls now travel through `ProcessMountainRequest` and the multiplexed
`OpenChannelFromMountain`. The wire shapes, correlation ids and streaming
directions are schema-checked; individual method names are strings routed by
the dispatchers, not compile-time symbols in the TypeScript codec.

## Bidirectional streaming for real-time events

Many editor operations are ongoing streams, not request-response: terminal
output, `onDidChangeTextDocument` on every keystroke, streaming diagnostics.

| Pattern                      | gRPC form                 | Example                                                          |
| ---------------------------- | ------------------------- | ---------------------------------------------------------------- |
| Single call, single response | Unary RPC                 | `ProcessMountainRequest`, `Call`                                 |
| Fire-and-forget              | Unary with `Empty` return | `SendMountainNotification`, `Notify`                             |
| Server-initiated stream      | Server streaming          | `RendererService.Watch`                                          |
| Full duplex channel          | Bidirectional streaming   | `OpenChannelFromMountain`, `OpenChannelFromCocoon`, `OpenStream` |

The bidirectional channel multiplexes real-time event and request traffic over
a single persistent gRPC connection rather than opening one per event type. The
current `Envelope` is a `oneof` payload of notification, request, response or
cancel plus a per-connection `ChannelId`. The Rust multiplexer is enabled by
`LAND_VINE_STREAMING=1` together with the `multiplexer` Cargo feature and bounds
its pending and reverse-RPC sets.

## Port allocation

> **IMPORTANT**: All gRPC connections default to `[::1]` or `127.0.0.1`, never
> `0.0.0.0`. Route policy can allow a non-loopback `Remote` transport only with
> TLS required. No remote connections are accepted by default.

| Channel                                                                                                                                                                     | Port  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| [Mountain](https://github.com/CodeEditorLand/Mountain) → [Cocoon](https://github.com/CodeEditorLand/Cocoon) ([Mountain](https://github.com/CodeEditorLand/Mountain) server) | 50051 |
| [Cocoon](https://github.com/CodeEditorLand/Cocoon) → [Mountain](https://github.com/CodeEditorLand/Mountain) ([Cocoon](https://github.com/CodeEditorLand/Cocoon) server)     | 50052 |
| [Mountain](https://github.com/CodeEditorLand/Mountain) → [Air](https://github.com/CodeEditorLand/Air) ([Air](https://github.com/CodeEditorLand/Air) server)                 | 50053 |

The defaults are declared in Vine's `Configuration/Source/Policy/Endpoint/`.
`RendererService` is served by Mountain on port 50051 alongside
`MountainService`. A caller may bind another port; route policy may refuse a
non-loopback override.

## Route policy and security

Vine's `Route` module resolves `LandRoute` / `LandProfile` and dimensions into a
transport policy: `Disabled`, `Loopback`, `Bridge` (generic
`ProcessCocoonRequest` hop) or `Remote` (non-loopback, requires TLS). Security
helpers add a per-session token (`VINE_AUTH_TOKEN`, metadata key
`x-vine-auth-token`, constant-time compare) and optional TLS
(`MOUNTAIN_ENABLE_TLS`). Loopback routes may run without TLS; `Remote` routes
must use it. `Security` never logs the token.

## TierIPC routing

`TierIPC` controls how [Wind](https://github.com/CodeEditorLand/Wind) routes `TauriMainProcessService` calls: [`Mountain`](https://github.com/CodeEditorLand/Mountain)
(default - all IPC via Tauri commands), `NodeDeferred` ([Mountain](https://github.com/CodeEditorLand/Mountain) first, fall
back to [Cocoon](https://github.com/CodeEditorLand/Cocoon) via the `cocoon:request` bridge), or `Node` (directly to [Cocoon](https://github.com/CodeEditorLand/Cocoon),
bypassing [Mountain](https://github.com/CodeEditorLand/Mountain)). The fallback in `NodeDeferred` mode reuses the generic gRPC
request-routing handler that processes `languages:*`, `scm:*`, and `debug:*`
namespaces.

## Discoverability

`Vine.proto` is the inventory of the gRPC surface. Reading it gives the list of
services and wire shapes Mountain exposes to Cocoon and the renderer. Vine also
ships a `DescriptorMain` binary and a `Protocol` module that decode the compiled
`FileDescriptorSet` to report the schema inventory independently of the
generator.

## Alternatives Considered

Two alternatives were considered: JSON-RPC, the transport VS Code's extension
host uses, and Tauri commands, the transport Land uses between the WebView and
Mountain. Neither fits Mountain-Cocoon.

| Alternative    | Why Land does not use it                                                                                                                                                                                                                                                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| JSON-RPC       | Every message is serialized to JSON text, transmitted over a pipe, and deserialized. gRPC uses protobuf binary framing with a schema-checked envelope, correlation ids and first-class streaming. Land still uses JSON-encoded bytes inside `GenericRequest.Parameter` for method payloads, but the transport contract around them is typed and multiplexed. |
| Tauri commands | Tauri commands are designed for WebView-Rust communication. [Cocoon](https://github.com/CodeEditorLand/Cocoon) is a separate OS process, not a WebView. gRPC is the right transport for two native processes that need a typed, bidirectional, streaming protocol.                                                                                           |

## See Also

- [Why Rust](/Doc/why-rust)
- [Why Effect-TS](/Doc/why-effect-ts)
- [Vine](/Doc/vine) - current schema, services and status
- [Vine - Deep Dive](/Doc/deep-dive-vine) - route/security and message details

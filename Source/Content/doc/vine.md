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
- **[Cocoon](https://github.com/CodeEditorLand/Cocoon)** (Node.js extension host) - gRPC client
- **[Air](https://github.com/CodeEditorLand/Air)** (background daemon) - gRPC client

<img src="/Mermaid/a886e98576e6fe7f.svg" alt="Mermaid diagram" />

## Why a Typed Protocol

Tauri's IPC is untyped. A call to `invoke('open-file', { path })` has no
enforced contract on either side. Renaming a field, changing an argument type,
or removing a handler produces a silent runtime failure rather than a build
error.

[Vine](https://github.com/CodeEditorLand/Vine) defines every inter-process call as a `.proto` service method with typed
request and response messages. The generated Rust stubs (via `tonic`) and
TypeScript stubs (via `@grpc/proto-loader`) are the only way [Mountain](https://github.com/CodeEditorLand/Mountain) and [Cocoon](https://github.com/CodeEditorLand/Cocoon)
communicate. If a message field is renamed or removed, the Rust build and the
TypeScript build each fail independently at their own compile step. Neither side
can silently drift from the schema.

## Architecture

[Vine](https://github.com/CodeEditorLand/Vine) is the protocol layer that enables all inter-component communication:

<img src="/Mermaid/dd501536bfa01bee.svg" alt="Mermaid diagram" />

## Protocol Files

| File                                                                                     | Location                                                                                                          | Defines                                                                                                                      |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [`Vine.proto`](https://github.com/CodeEditorLand/Mountain/tree/Current/Proto/Vine.proto) | [`Element/Mountain/Proto/Vine.proto`](https://github.com/CodeEditorLand/Mountain/tree/Current/Proto/Vine.proto)   | Core [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Cocoon](https://github.com/CodeEditorLand/Cocoon) gRPC services |
| `Spine.proto` (specified)                                                                | not in the repository yet - the element's own docs describe it; `Element/Mountain/Proto/` holds only `Vine.proto` | Extension host coordination protocol, proposed as a separate schema                                                          |
| [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto)        | (in-source in [Air](https://github.com/CodeEditorLand/Air) Element)                                               | [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Air](https://github.com/CodeEditorLand/Air) background services      |

The working proto definitions and gRPC server code currently reside inside
[Mountain](https://github.com/CodeEditorLand/Mountain)'s own [`Source/Vine/`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/Vine/) directory. The standalone
[Vine repository](https://github.com/CodeEditorLand/Vine) is the future home for
these schemas as a published, independently versioned package once the protocol
stabilises.

## Protocol Schema Family

[Vine](https://github.com/CodeEditorLand/Vine) is the umbrella name for a family of proto files:

| Schema                                                                                   | Server port | Direction                                                                                                                       | Purpose                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`Vine.proto`](https://github.com/CodeEditorLand/Mountain/tree/Current/Proto/Vine.proto) | 50051       | [Cocoon](https://github.com/CodeEditorLand/Cocoon) → [Mountain](https://github.com/CodeEditorLand/Mountain) (`MountainService`) | Core [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Cocoon](https://github.com/CodeEditorLand/Cocoon) communication: file system, terminal, language features, extension host lifecycle |
| [`Vine.proto`](https://github.com/CodeEditorLand/Mountain/tree/Current/Proto/Vine.proto) | 50052       | [Mountain](https://github.com/CodeEditorLand/Mountain) → [Cocoon](https://github.com/CodeEditorLand/Cocoon) (`CocoonService`)   | Core [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Cocoon](https://github.com/CodeEditorLand/Cocoon) communication: language provider dispatch, notifications, inline completions      |
| `Spine.proto` (specified)                                                                | 50052       | [Mountain](https://github.com/CodeEditorLand/Mountain) → [Cocoon](https://github.com/CodeEditorLand/Cocoon)                     | Extension host coordination - action/response pattern for command execution; today the same job is served by `CocoonService.ProcessMountainRequest`                                              |
| [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto)        | 50053       | [Mountain](https://github.com/CodeEditorLand/Mountain) → [Air](https://github.com/CodeEditorLand/Air)                           | [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Air](https://github.com/CodeEditorLand/Air) background daemon services                                                                   |

> [!NOTE] `NetworkMountainPort` (default 50051) is [Mountain](https://github.com/CodeEditorLand/Mountain)'s gRPC listen
> port. `NetworkCocoonPort` (default 50052) is [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC listen port. Both
> are overridable to support parallel development sessions on the same machine.

## Service Definitions

### MountainService: Cocoon → Mountain

`MountainService` is implemented by [Mountain](https://github.com/CodeEditorLand/Mountain)'s gRPC server. Cocoon calls these
RPCs when extensions need native capabilities.

| RPC                      | Direction         | Purpose                                |
| ------------------------ | ----------------- | -------------------------------------- |
| `ProcessCocoonRequest`   | Cocoon → Mountain | Generic request-response               |
| `SendCocoonNotification` | Cocoon → Mountain | Fire-and-forget event                  |
| `CancelOperation`        | Cocoon → Mountain | Cancel an in-flight request            |
| `OpenChannelFromCocoon`  | Cocoon → Mountain | LAND-PATCH B7-S6 P2 multiplexed stream |

### CocoonService: Mountain → Cocoon

`CocoonService` is implemented by [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC server. Mountain calls these
RPCs to drive the extension host.

| RPC                                    | Direction         | Purpose                                             |
| -------------------------------------- | ----------------- | --------------------------------------------------- |
| `ProcessMountainRequest`               | Mountain → Cocoon | Generic request-response                            |
| `SendMountainNotification`             | Mountain → Cocoon | Fire-and-forget notification                        |
| `CancelOperation`                      | Mountain → Cocoon | Cancel an in-flight request                         |
| `OpenChannelFromMountain`              | Mountain → Cocoon | LAND-PATCH B7-S6 P2 multiplexed stream              |
| `InitialHandshake`                     | Mountain → Cocoon | Handshake sent after gRPC connection established    |
| `InitExtensionHost`                    | Mountain → Cocoon | Send workspace / extensions / config at startup     |
| `RegisterCommand`                      | Mountain → Cocoon | Register a VS Code command contributed by extension |
| `ExecuteContributedCommand`            | Mountain → Cocoon | Execute a command registered by an extension        |
| `UnregisterCommand`                    | Mountain → Cocoon | Unregister a previously registered command          |
| `RegisterHoverProvider`                | Mountain → Cocoon | Register a hover information provider               |
| `ProvideHover`                         | Mountain → Cocoon | Request hover from a registered provider            |
| `RegisterCompletionItemProvider`       | Mountain → Cocoon | Register a completion item provider                 |
| `ProvideCompletionItems`               | Mountain → Cocoon | Request completion items from a registered provider |
| `RegisterDefinitionProvider`           | Mountain → Cocoon | Register a definition provider                      |
| `ProvideDefinition`                    | Mountain → Cocoon | Request definition location                         |
| `RegisterReferenceProvider`            | Mountain → Cocoon | Register a reference provider                       |
| `ProvideReferences`                    | Mountain → Cocoon | Request reference locations                         |
| `RegisterCodeActionsProvider`          | Mountain → Cocoon | Register a code actions provider                    |
| `ProvideCodeActions`                   | Mountain → Cocoon | Request code actions                                |
| `RegisterDocumentHighlightProvider`    | Mountain → Cocoon | Register a document highlight provider              |
| `ProvideDocumentHighlights`            | Mountain → Cocoon | Request document highlights                         |
| `RegisterDocumentSymbolProvider`       | Mountain → Cocoon | Register a document symbol provider                 |
| `ProvideDocumentSymbols`               | Mountain → Cocoon | Request document symbols                            |
| `RegisterWorkspaceSymbolProvider`      | Mountain → Cocoon | Register a workspace symbol provider                |
| `ProvideWorkspaceSymbols`              | Mountain → Cocoon | Request workspace-wide symbols                      |
| `RegisterInlineCompletionItemProvider` | Mountain → Cocoon | Register an inline completion provider              |
| `ProvideInlineCompletionItems`         | Mountain → Cocoon | Request inline completion items                     |

### Action/response dispatch: the pattern `Spine.proto` is meant to formalise

There is no `Spine.proto` in the repository. The element's own documentation
describes it as a specified-but-unwritten schema, and today the same job is done
by the generic request RPCs on the two services:

| RPC                        | Service           | Direction         | Purpose                                   |
| -------------------------- | ----------------- | ----------------- | ----------------------------------------- |
| `ProcessCocoonRequest`     | `MountainService` | Cocoon → Mountain | Execute one request on the native side    |
| `SendCocoonNotification`   | `MountainService` | Cocoon → Mountain | Fire-and-forget notification              |
| `ProcessMountainRequest`   | `CocoonService`   | Mountain → Cocoon | Execute one request in the extension host |
| `SendMountainNotification` | `CocoonService`   | Mountain → Cocoon | Fire-and-forget notification              |
| `CancelOperation`          | both              | either            | Cancel an in-flight request               |

Streaming (`OpenChannelFromMountain` / `OpenChannelFromCocoon`) carries any
caller that needs concurrent dispatch; the unary RPCs are preserved for the
one-shot path.

## Message Types

### Initialize

```protobuf
message InitRequest {
    string workspace_path = 1;
    string app_root = 2;
    repeated ExtensionManifest extensions = 3;
    Configuration configuration = 4;
    map<string, string> environment = 5;
    string commit_hash = 6;
    ProductInfo product = 7;
}

message ProductInfo {
    string name = 1;
    string version = 2;
    string commit = 3;
    string quality = 4;
}
```

### Commands

```protobuf
message CommandRequest {
    string command_id = 1;
    repeated bytes args = 2;       // Serialized arguments
    string caller_id = 3;
}

message CommandResponse {
    bytes result = 1;             // Serialized result
    bool success = 2;
    string error = 3;
}
```

### Language Features

```protobuf
message HoverRequest {
    string document_uri = 1;
    uint32 line = 2;
    uint32 column = 3;
}

message HoverResponse {
    string markup_content = 1;    // Markdown string
    uint32 range_start_line = 2;
    uint32 range_start_column = 3;
    uint32 range_end_line = 4;
    uint32 range_end_column = 5;
}
```

### Common Message Types

Shared types used across multiple RPCs:

| Message               | Fields                                             | Used In                                          |
| --------------------- | -------------------------------------------------- | ------------------------------------------------ |
| `Uri`                 | `scheme`, `authority`, `path`, `query`, `fragment` | All file and document RPCs                       |
| `Position`            | `line` (0-based), `character` (0-based)            | Language feature RPCs                            |
| `Range`               | `start: Position`, `end: Position`                 | Language feature RPCs                            |
| `GenericRequest`      | `method`, `params` (JSON bytes)                    | `ProcessCocoonRequest`, `ProcessMountainRequest` |
| `GenericNotification` | `method`, `params` (JSON bytes)                    | Fire-and-forget notifications                    |
| `Envelope`            | `id`, `payload`                                    | Bidirectional streaming multiplexing             |

## Transport

Both Mountain and Cocoon run gRPC servers and both act as gRPC clients - the
protocol is fully bidirectional. Mountain hosts `MountainService` for Cocoon to
call; Cocoon hosts `CocoonService` for Mountain to call.

Both sockets are strictly local. The connection uses TCP loopback with no
external network traffic. `NetworkMountainPort` overrides [Mountain](https://github.com/CodeEditorLand/Mountain)'s listen port
(default 50051); `NetworkCocoonPort` overrides [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s listen port (default
50052); `NetworkAirPort` overrides the [Air](https://github.com/CodeEditorLand/Air) port (default 50053).

## Port Allocation

| Service       | Port  | Transport    | Components                                                                                                                   |
| ------------- | ----- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Mountain Vine | 50051 | TCP loopback | [Mountain](https://github.com/CodeEditorLand/Mountain) (server), [Cocoon](https://github.com/CodeEditorLand/Cocoon) (client) |
| Cocoon Vine   | 50052 | TCP loopback | [Cocoon](https://github.com/CodeEditorLand/Cocoon) (server), [Mountain](https://github.com/CodeEditorLand/Mountain) (client) |
| Air Vine      | 50053 | TCP loopback | [Air](https://github.com/CodeEditorLand/Air) (server)                                                                        |

Ports can be overridden via environment variables:

- `NetworkMountainPort` (default: 50051)
- `NetworkCocoonPort` (default: 50052)
- `NetworkAirPort` (default: 50053)

## Client Implementation

[Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC client ([`Cocoon/Source/Services/Mountain/gRPC/Client.ts`](https://github.com/CodeEditorLand/Cocoon/tree/Current/Source/Services/Mountain/gRPC/Client.ts)) uses
`@grpc/grpc-js`:

```typescript
import * as grpc from "@grpc/grpc-js";

import { ExtensionHostClient } from "./generated/vine";

const client = new ExtensionHostClient(
	`127.0.0.1:${config.networkMountainPort}`,
	grpc.credentials.createInsecure(),
);

// Execute command via gRPC
const response = await new Promise<CommandResponse>((resolve, reject) => {
	client.executeCommand(
		{ commandId, args: serializedArgs, callerId },
		(error, response) => {
			if (error) reject(error);
			else resolve(response);
		},
	);
});
```

## Server Implementation

[Mountain](https://github.com/CodeEditorLand/Mountain)'s gRPC server ([`Mountain/Source/Vine/Server/`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/Vine/Server/)) uses `tonic`:

```rust
use tonic::{Request, Response, Status};
use editor::land::vine::{
    extension_host_server::{ExtensionHost, ExtensionHostServer},
    CommandRequest, CommandResponse,
};

#[tonic::async_trait]
impl ExtensionHost for VineServiceImpl {
    async fn execute_command(
        &self,
        request: Request<CommandRequest>,
    ) -> Result<Response<CommandResponse>, Status> {
        let cmd = request.into_inner();
        let result = self.command_executor
            .execute(&cmd.command_id, cmd.args)
            .await
            .map_err(|e| Status::internal(e.to_string()))?;
        Ok(Response::new(CommandResponse {
            result: result.into(),
            success: true,
            error: String::new(),
        }))
    }
}
```

## Code Generation

### Rust (compile-time via build.rs)

[Mountain](https://github.com/CodeEditorLand/Mountain)'s [`build.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/build.rs) compiles the proto files at build time using `tonic-build`:

```rust
// Mountain/build.rs
fn main() {
    tonic_build::configure()
        .compile(&["Proto/Vine.proto"], &["Proto"])
        .expect("Failed to compile protos");
}
```

The generated types live in [Mountain](https://github.com/CodeEditorLand/Mountain)'s [`Source/Vine/Generated/`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/Vine/Generated/) directory and
are not checked in - they are produced on every build.

### TypeScript (pre-generated via protoc-gen-ts)

TypeScript stubs are generated via `protoc-gen-ts` and committed to the [Cocoon](https://github.com/CodeEditorLand/Cocoon)
source tree under `Source/Generated/`. This means Cocoon does not require
`protoc` at runtime; the generated files are part of the checked-in source.

```sh
protoc \
    --ts_out=Element/Cocoon/Source/Generated/ \
    --ts_opt=target=node \
    --proto_path=Element/Mountain/Proto/ \
    Element/Mountain/Proto/Vine.proto
```

[Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC client loads these generated types via `@grpc/grpc-js` at startup.

## Development Status

| Feature                                                                                                                                                                                                                                                               | Status      |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| [`Vine.proto`](https://github.com/CodeEditorLand/Mountain/tree/Current/Proto/Vine.proto) - [Mountain](https://github.com/CodeEditorLand/Mountain)↔[Cocoon](https://github.com/CodeEditorLand/Cocoon) gRPC (in [Mountain](https://github.com/CodeEditorLand/Mountain)) | Active      |
| `Spine.proto` - extension host coordination (described in the element docs, not present in the repository)                                                                                                                                                            | Specified   |
| [`Air.proto`](https://github.com/CodeEditorLand/Air/tree/Current/Proto/Air.proto) - background daemon services                                                                                                                                                        | Active      |
| Standalone [Vine](https://github.com/CodeEditorLand/Vine) package (published `.proto` files)                                                                                                                                                                          | In progress |
| Transport agnosticism - WASM host functions for Grove                                                                                                                                                                                                                 | Planned     |

## What Is Not Yet Covered

The schema does not yet include service definitions for `vscode.lm.*`,
`vscode.chat.*`, `vscode.notebook.*`, or `vscode.tests.*`. Those APIs are not
yet implemented in Cocoon, so no Vine service definitions exist for them. The
`vscode.tasks.*` task resolver is partially implemented; the corresponding
service methods are being completed.

## Related Documentation

- [Mountain](https://github.com/CodeEditorLand/Mountain/tree/Current/Documentation/GitHub/Architecture.md) -
  gRPC server implementation
- [Cocoon](https://github.com/CodeEditorLand/Cocoon/tree/Current/Documentation/GitHub/Architecture.md) -
  gRPC client implementation
- [Air](https://github.com/CodeEditorLand/Air/tree/Current/Documentation/GitHub/Architecture.md) -
  Background daemon (gRPC consumer)
- [Grove](https://github.com/CodeEditorLand/Grove/tree/Current/Documentation/GitHub/Architecture.md) -
  WASM host (gRPC consumer)
- [InterComponentProtocol](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/InterComponentProtocol.md) -
  Full protocol specification
- [Vine Deep Dive](/Doc/deep-dive-vine)
- [Source Code](https://github.com/CodeEditorLand/Vine)

---

**Project Maintainers:** Source Open
([Source/Open@editor.land](mailto:Source/Open@editor.land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Vine) |
[Report an Issue](https://github.com/CodeEditorLand/Vine/issues)

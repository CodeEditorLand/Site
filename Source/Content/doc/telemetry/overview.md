---
title: "Land Telemetry - Overview"
section: "Development"
order: 8
description:
    "Overview of Land's single OTLP telemetry pipe: dev-opt-in spans and logs,
    local collector configuration, and the compile-time production cut."
navTitle: "Overview"
group: "Telemetry"
---

<a id="land-telemetry---overview"></a>

Telemetry in Land flows through **one OTLP pipe**. It is OTLP-only and
dev-opt-in: Mountain, Cocoon and the renderer emit spans, and every layer
compiles the telemetry stack out of release builds. Span timestamps are
Unix-epoch nanoseconds (`startTimeUnixNano` / `endTimeUnixNano`).

There is no PostHog bridge, no third-party analytics SDK and no second
analytics pipe in the current source. The earlier two-pipe design is retired.

## Pipe design

- The OTLP pipe targets `http://127.0.0.1:4318` by default, or the configured
  `Pipe`. It is gated by `Emit` / `Capture` and returns early in production.
- Each layer posts one JSON `resourceSpans` document to `<Pipe>/v1/traces`.
  The shared `Console::Telemetry` pipe also posts `/v1/logs` records.
- The bridges are plain HTTP/fetch clients. No OpenTelemetry SDK or analytics
  SDK sits in the path.
- A Jaeger trace is **per tier**: each process, page or worker mints its own
  trace ID. No current call site threads a W3C `traceparent` header across IPC,
  so a reading should not assume one end-to-end trace spans Rust, Node and the
  renderer.

```mermaid
graph TB
    Source[Telemetry source] --> OTLP[OTLP pipe]
    OTLP --> Collector[Collector 127.0.0.1:4318]
    Collector --> Jaeger[Jaeger UI 127.0.0.1:16686]
```

## Module layout

The implementation spans the Rust, TypeScript, Astro and Worker layers:

| Layer    | File or module                                                                                     | Pipe                                       |
| -------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Mountain | `Element/Mountain/Configuration/Source/IPC/DevLog/EmitOTLPSpan.rs`                                 | OTLP                                       |
| Mountain | `Element/Mountain/Configuration/Source/Diagnostics/Macro/OTelSpan.rs`, `OTelEvent.rs`              | OTLP, behind the `Telemetry` Cargo feature |
| Mountain | `Element/Mountain/Configuration/Source/Binary/Build/Support/Telemetry/Constants/OTLP.rs`           | Compile-time `Emit` gate                   |
| Cocoon   | `Element/Cocoon/Source/Telemetry/OTLPBridge.ts` and `Source/Hooks/Telemetry.ts`                    | OTLP                                       |
| Sky      | `Element/Sky/Source/Workbench/TelemetryBridge.astro` and `Source/Workbench/Electron/OTELBridge.ts` | OTLP, dev-only                             |
| Wind     | Renderer `land:*` performance marks and measures                                                   | OTLP via Sky's bridge                      |
| Worker   | `Element/Worker/Source/Telemetry/Bridge.ts`                                                        | OTLP                                       |
| Sidecars | `Element/Common/Configuration/Source/Communication/Telemetry/`                                     | OTLP                                       |
| Console  | `Substrate/Console/Source/Telemetry.rs`                                                            | OTLP `/v1/traces` and `/v1/logs`           |

Rest owns the compiled VS Code tree. Telemetry does not depend on the retired
Output Element.

## Event names

Cross-tier event names follow `land:<element>:<action>`. Some Mountain spans
use their subsystem prefix (`lifecycle:*`, `webview.*`, `ipc.sidecar.*`,
`extensions:*`). Representative emitters:

| Emitter                           | Names                                                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared Rust (`Common::Telemetry`) | `land:<tier>:session:start`, `land:<tier>:error`                                                                                                                    |
| Mountain IPC                      | `land:mountain:ipc:<command>` and its `:error` form                                                                                                                 |
| Mountain lifecycle                | `lifecycle:config:initialize`, `lifecycle:extensions:scan`, `lifecycle:vine:start`, `lifecycle:cocoon:start`, `lifecycle:air:start`, `lifecycle:postsetup:complete` |
| Mountain extensions               | `extensions:install:ok`, `extensions:uninstall:ok` and their no-op variants                                                                                         |
| Cocoon                            | `maincontext.<Method>`; `WithSpan` emits `<Name>` / `<Name>:error`                                                                                                  |
| Mist / Echo / Worker              | `land:mist:server:start`, `land:echo:scheduler:start`, `land:worker:session:start`                                                                                  |
| Sky renderer marks                | `land:workbench:start`, `land:workbench:imported`, `land:bootstrap:start`, `land:bootstrap:done`, `land:bundled:<shell>:start`, `land:bundled:<shell>:imported`     |
| Wind renderer marks               | `land:config:<Tag>`, `land:install:<Message>`, `land:exthost:handshake:*`, `land:grpc-client:<Message>`                                                             |

The exact literals live in the source files named by the Land telemetry manual;
the table above is a map, not a frozen export list.

## Configuration

`.env.Land.Telemetry` is the single source of truth for the OTLP pipe.
Mountain's Rust constants are baked from it at build time; the TypeScript
bridges read build-baked defines and the runtime environment.

| Variable  | Overlay value           | Fallback when unset     | Effect                                                                                     |
| --------- | ----------------------- | ----------------------- | ------------------------------------------------------------------------------------------ |
| `Pipe`    | `http://127.0.0.1:4318` | `http://127.0.0.1:4318` | OTLP collector base; bridges post to `<Pipe>/v1/traces`.                                   |
| `Emit`    | `false`                 | `true`                  | OTLP exporter toggle; `Emit=false` stops the pipe.                                         |
| `Capture` | `false`                 | `true`                  | Master kill switch; `Capture=false` stops OTLP everywhere.                                 |
| `Trace`   | empty                   | `all`                   | Span/event filter (`all`, `otel`, `telemetry` or comma-separated tags).                    |
| `Record`  | `0`                     | `0`                     | Mountain dev-log session-file gate (`Mountain.dev.log`); `1`/`true`/`yes`/`on` enables it. |

`.env.Land.Telemetry` merges as a domain overlay after `.env.Land` and before
the Diagnostics, Bundled and Shim overlays. Release builds merge
`.env.Land.Production.Telemetry` after it. Process environment variables for
`Pipe`, `Emit`, `Capture`, `Trace` and `Record` win over both.

Cocoon, Sky and Worker read `Pipe`, `Emit` and `Capture`. `Trace` gates
Mountain's `otel_span!` / `otel_event!` macros and dev-log tags; `Record` gates
the session log file. `Console::Telemetry` resolves `Pipe`, then
`OTEL_EXPORTER_OTLP_ENDPOINT`, then `http://127.0.0.1:4318`.

## Production is zero telemetry bytes

Every layer compiles the telemetry stack out of release builds:

| Layer           | Mechanism                                                              | Result                                                                                     |
| --------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Rust            | `cfg!(debug_assertions)` and the Mountain `Telemetry` feature gate     | Release builds return before any POST; span macros compile to nothing without the feature. |
| TypeScript      | `NODE_ENV === "production"` early return in Cocoon's OTLP bridge       | Bundler define folds the guard and drops payload code.                                     |
| Sky             | `import.meta.env.DEV` in `TelemetryBridge.astro` / `OTELBridge.ts`     | `astro build` drops the bridge import.                                                     |
| Worker          | `__DEV__` lazy import and `!__DEV__` early return                      | Production bundle never imports the bridge.                                                |
| Release overlay | `.env.Land.Production.Telemetry` sets `Capture=false` and `Emit=false` | Runtime belt-and-braces switch on top of compile-time gates.                               |

Runtime kill switches also apply: `Capture=false` short-circuits the pipe
regardless of build mode; `Emit=false` stops the exporter only. `Disable` in
`.env.Land.Diagnostics` is unrelated; it controls polyfill and shim loading.

## Bring-up sequence

```sh
# Once: bring up the local Jaeger collector.
cargo run -p Maintain -- Container Up

# Every dev session: opt in to the local pipe and dev log.
export Trace=all Record=1 Capture=true Emit=true
cargo run -p Maintain -- Build --Profile debug-mountain

# Run the built binary and inspect:
#   Jaeger UI: http://127.0.0.1:16686
```

See [OTLP Bridge Pattern](/Doc/telemetry/effect-otel) for the bridge
pattern, [Sidecar Telemetry](/Doc/telemetry/sidecars) for the shared Rust pipe
and Worker events, and [Tree-Shaking Telemetry](/Doc/telemetry/tree-shaking)
for the production-zero contract.

## The rest of this family

| Page                                                  | Question it answers                                                                                  |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [OTLP Bridge Pattern](/Doc/telemetry/effect-otel)     | How the plain HTTP/fetch bridges in Cocoon, Sky, Wind and Worker create spans and post them to OTLP. |
| [Sidecar Telemetry](/Doc/telemetry/sidecars)          | How Rust sidecars and the Worker join the same `land:<tier>:*` namespace.                            |
| [Tree-Shaking Telemetry](/Doc/telemetry/tree-shaking) | What a release build must contain and how to check it.                                               |

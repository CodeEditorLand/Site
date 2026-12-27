---
title: "Effect-TS in the Land Editor: A Superseded Design, Revisited"
summary: "A 2026-04 design essay on typed effects in TypeScript, revisited on
    2026-12-27: current Wind and Cocoon have no Effect-TS dependency. Here is
    what the original design argued and what the code does now."
publishedAt: "2026-04-01"
tags: ["Architecture", "TypeScript", "Effect-TS", "History"]
author: "CodeEditorLand"
readTime: 6
---

> **Updated 2026-12-27 — historical design, not current architecture.** This
> article was first published on 2026-04-01, when Land's TypeScript layer was
> being designed around [`Effect-TS`](https://effect.website). The current
> source has moved away from that design. `Element/Wind` and `Element/Cocoon`
> declare no `effect` or `@effect/*` dependency in their `package.json`, and a
> scan of their `Source` trees finds no `from "effect"` or `from "@effect/..."`
> imports. The sections below first state what the current code does, then keep
> the original Effect-TS argument clearly labelled as history.

## Current State: Plain TypeScript and the Vanilla Host

The TypeScript layer of Land is now built from ordinary Node.js and TypeScript
packages rather than an Effect runtime:

- **Wind** is the renderer-side Electron-to-Tauri compatibility layer.
  `Element/Wind/package.json` depends on `@codeeditorland/rest`,
  `@tauri-apps/api` and `typescript`; it has no Effect dependency. Its
  `Source/Preload.ts` installs `window.vscode` on a Tauri host and dispatches
  `land-preload-ready`. `Source/Configuration/Route.ts` and
  `Source/Configuration/RouteCatalog.ts` select a route and transport for the
  `R1`–`R43` catalog; `TierIPC` and per-subsystem `Tier*` values decide whether
  a channel is served by Mountain, relayed through Cocoon, or carried by the
  Mist WebSocket tier. The optional shim modules (`Source/Shim/`) sit behind
  `TierShim`, which defaults to `None`.
- **Cocoon** is the Node.js host for the vanilla VS Code extension host.
  `Element/Cocoon/package.json` depends only on `@codeeditorland/rest` and
  `@codeeditorland/wind` (Node.js `>=24`), with no Effect dependency. Its
  `Source/Bootstrap/Implementation/Cocoon/Main.ts` is a plain `async`/`await`
  composition root: resolve the Rest output, build or normalize `InitData`, open
  a private loopback socket or Windows named pipe, start the loopback
  `Vine.CocoonService` gRPC server on `127.0.0.1:${COCOON_GRPC_PORT || 50052}`,
  import `extensionHostProcess.js` in-process on the default `CocoonInProcess`
  route, and drive the stock `RPCProtocol` / `MainContext` handshake. There is
  no `ApiFactory`, `RequireInterceptor`, `ExtensionHost.ts` or Effect `Layer`
  stack in the current `Source/` tree.
- **Vine gRPC contracts** are still the canonical inter-process protocol between
  Mountain and Cocoon, with generated Rust and TypeScript stubs. The current
  Cocoon modules (`Source/Protocol/Server.ts`, `Relay.ts`, `Reverse.ts`) speak
  that protocol directly through Node streams and typed TypeScript values, not
  through Effect-wrapped clients.
- **Echo** still provides a bounded work-stealing task scheduler in Rust with
  `High`, `Normal` and `Low` priority tiers; that Rust-side design was not
  affected by the TypeScript change.
- **Tauri IPC and Vine gRPC** remain the two independent typed IPC paths:
  Wind/Sky to Mountain through Tauri commands and events, and Mountain to
  Cocoon through Vine gRPC. Each has its own job and error surface.

Typed error handling in the current code comes from TypeScript interfaces,
discriminated result types, explicit protocol error handling and tests, not from
an Effect runtime. The current Cocoon and Wind docs describe the contracts and
limits in detail: [Cocoon](/Doc/cocoon), [Wind](/Doc/wind),
[Deep Dive: Cocoon](/Doc/deep-dive-cocoon) and [Deep Dive: Wind](/Doc/deep-dive-wind).

## The Original 2026-04 Argument (Historical)

The rest of this article preserves the design argument as it was written in
April 2026. It is useful context for why the project evaluated Effect-TS, but it
should not be read as a description of the current package graph or runtime.

### Why Effect-TS Was Considered

Traditional TypeScript error handling relies on `try/catch` blocks and `Promise`
chains, which lose type information at every boundary. Effect-TS encodes errors
and requirements in the function signature, making it harder to accidentally
swallow an error or forget a dependency. The original essay argued that every
service in the Wind UI layer would return an `Effect<Result, AppError, Env>`:
`Result` for the success value, `AppError` for the union of errors, and `Env`
for the services the effect depends on.

### The Proposed Effect Layer Pattern

In that design each Wind service was modelled with a `Context.Tag` for
dependency injection, a TypeScript interface, a concrete implementation built
from Effect primitives, and a `Layer` binding the interface to the
implementation. The proposed stacks were `TauriLiveLayer`, `ElectronLiveLayer`
and `TestLayer`, composed with `Layer.mergeAll`, converted once into a runtime
with `Layer.toRuntime`, and shared through a module-level `__CEL_SERVICES__`
global.

The original diagram was:

```mermaid
flowchart TD
    Tag["Context.Tag - the proposed service key"] --> Interface[TypeScript interface]
    Interface --> Implementation[Implementation from Effect primitives]
    Implementation --> Layer[Layer - binds interface to implementation]
    Layer --> Merge[Layer.mergeAll - one stack]
    Merge --> Live["Proposed TauriLiveLayer, ElectronLiveLayer, TestLayer"]
    Live --> Runtime[Layer.toRuntime - built once]
    Runtime --> Global[__CEL_SERVICES__ module global]
    Live --> Command[Tauri commands]
    Command --> Handler[Mountain Rust handlers]
```

That layer stack is historical; the current Wind uses plain TypeScript modules
and route/transport selection instead.

### The Proposed Cocoon Runtime

The original article described Cocoon as running each extension in a supervised
Effect fiber with `Scope`-based cleanup. It also noted that Cocoon's bootstrap
had already been moved to plain `async`/`await` to keep the boot path lean:
`RPCServer` would bind first, then `MountainConnection` would connect outward.
The current implementation goes further: Cocoon does not run an Effect runtime
or a separate per-extension fiber scheduler at all. It hosts the stock VS Code
extension host, whose own activation ordering, lifecycle and `ExtensionContext`
behavior are preserved.

The original essay listed module interception (`Service/Effect/Module/Interceptor.ts`),
an API factory (`Services/API/Factory/Service.ts`) and an Extension Host
service (`Services/Extension/Host/Service.ts`). Those modules are not present
in the current Cocoon source. `Main.ts` imports the vanilla
`extensionHostProcess.js` from Rest and speaks `RPCProtocol` / `MainContext`
directly.

### Original Notes on Process Hardening and Concurrency

The historical article also described process-level hardening (`PatchProcess`:
patching `process.exit`, uncaught exception handlers, log piping, parent-exit
watch) and Effect primitives such as `Effect.fork`, `Effect.race` and
`Effect.timeout`. Current Cocoon still owns process startup, exit codes,
termination budget and parent-watch helpers under
`Source/Bootstrap/Implementation/Cocoon/Lifecycle.ts`, and Mountain still owns
sidecar health and restart. It does not claim Effect-style preemptive fibers.

## What Changed, in One Table

| Topic               | Original 2026-04 design                 | Current source (2026-12-27)                                                                                                  |
| :------------------ | :-------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| Wind services       | Effect `Context.Tag` + `Layer` stacks   | Plain TypeScript modules; no `effect` dependency or imports                                                                  |
| Cocoon runtime      | Effect-TS services and fibers           | Vanilla VS Code extension host compiled by Rest, hosted in-process on the default route; stock `RPCProtocol` / `MainContext` |
| Cocoon API          | Custom API factory / module interceptor | Stock `vscode` API inside the hosted `extensionHostProcess.js`; no custom shim layer                                         |
| Vine clients        | Effect-wrapped gRPC clients             | Direct generated stubs and protocol modules over Node streams                                                                |
| Error handling      | Typed `Effect<Result, AppError, Env>`   | TypeScript interfaces, explicit result/error handling and protocol contracts                                                 |
| Rust Echo scheduler | Bounded work-stealing scheduler         | Still present and unchanged by this shift                                                                                    |

The Effect-TS essay remains useful as a record of the trade-offs the project
considered. The code that ships today is the simpler, vanilla-host design
described in [Extension Host Deep Dive](/Blog/ExtensionHostDeepDive) and
[VS Code Extension Compatibility in Land](/Blog/VSCodeCompatibility).

## Source References

- `Land/Element/Wind/package.json` and `Source/{Preload.ts,Configuration/Route.ts,Configuration/RouteCatalog.ts,Shim/}`.
- `Land/Element/Cocoon/package.json`, `README.md`,
  `Source/Bootstrap/Implementation/Cocoon/{Main.ts,Hosting.ts,Port.ts}` and
  `Source/Protocol/{MainContext,Relay,Reverse,Server,Drive,InitData,Socket,Handshake}.ts`.
- `Land/Element/Echo` scheduler documentation.
- `Site/Source/Content/Doc/{cocoon,wind,deep-dive-cocoon,deep-dive-wind}.md`.
- `Site/.cache/site-refresh/coverage/frontend-docs.md` and
  `facts/sessions.md` for the 2026-12-27 source-state verification.

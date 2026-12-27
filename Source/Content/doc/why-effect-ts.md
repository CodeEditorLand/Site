---
title: Why Effect-TS
section: "Why Land"
order: 2
description:
    Effect-TS shaped Land's approach to typed errors, structured concurrency and
    dependency composition in the TypeScript side - but it is not the bootstrap
    runtime, and the current Cocoon and Wind checkouts do not depend on it.
---

VS Code's extension host is a single Node.js event loop. One hung Promise
blocks every other extension. There is no built-in cancellation, back-pressure,
or preemption. That problem is real, and Effect-TS is one of the clearest
designs for addressing it.

## Current status (2026-12-27)

This page records the rationale that shaped the TypeScript architecture. It is
not a claim that Effect-TS is the runtime today:

- **Neither [Cocoon](https://github.com/CodeEditorLand/Cocoon) nor [Wind](https://github.com/CodeEditorLand/Wind) depends on Effect-TS in the current checkout.** Their `package.json` manifests declare no `effect` or `@effect/*` package, and their `Source/` trees contain no imports from `effect`.
- **Effect-TS was never the bootstrap runtime.** Cocoon's top-level bootstrap is plain `async`/`await`; the Effect-style services lived inside individual services after startup. The current bootstrap remains plain TypeScript.
- **The current TypeScript companions are dependency-free helpers.** [Common](https://github.com/CodeEditorLand/Common)'s `Documentation/GitHub/DeepDive.md` states explicitly that `EffectSmol` is not the Effect-TS library and that neither Wind nor Cocoon depends on Effect-TS. The helpers live under `Element/Common/Configuration/Source/`: `EffectSmol.ts`, `Container.ts`, `PubSub.ts`, `Ref.ts`, `Result.ts` and `Errors.ts`.

So "Why Effect-TS" explains the design pressure and the vocabulary Land kept;
it does not describe a current package dependency or a supervised-fiber
guarantee in the shipping TypeScript code.

## The Decision

[Effect-TS](https://effect.website) offered a coherent answer to three problems in a large extension host: untyped thrown exceptions, unstructured `async`/`await`, and manual service wiring. The table records the intended consequence of each idea.

| Baseline                     | Effect-TS concept    | Intended consequence                                                             |
| ---------------------------- | -------------------- | -------------------------------------------------------------------------------- |
| Untyped thrown exceptions    | Typed error channels | A new failure mode becomes a compile error at every unhandled call site          |
| Unstructured `async`/`await` | Interruptible fibers | If the parent is interrupted, children can be interrupted with it                |
| Manual service wiring        | Compile-time `Layer` | The compiler builds the dependency graph and verifies it before the program runs |

## Typed errors instead of `unknown`

A standard `Promise<string>` encodes the success type but says nothing about
errors - they are `unknown`. Callers must cast, guess, or ignore them. The
Effect-TS version makes the error channel explicit:

```typescript
// Effect-style: the error type is explicit and tracked
function activateExtension(
	id: string,
): Effect.Effect<void, ActivationError | TimeoutError, ExtensionRegistry> {
	// caller must handle or propagate both error types
}
```

That is the shape Effect-TS enforces. Land's current `EffectSmol.ts` keeps a
smaller version of the idea: `Async<T, E>` is a `Promise<AsyncOk<T> | AsyncErr<E>>`
where failures are values rather than thrown exceptions. It is deliberately not
a fiber runtime.

## Fiber-based structured concurrency

JavaScript `async`/`await` has no built-in cancellation, timeout, or
supervision. Effect-TS introduces fibers: lightweight, schedulable units of
work supporting interruption, racing, forking, and joining. A parent fiber can
spawn children, and if the parent is interrupted, all children can be
interrupted automatically. That would mean:

- A single hung extension cannot block unrelated fibers
- Cancelling a search propagates to every sub-task that search spawned
- Closing a document terminates all fibers watching that document's state

In a plain event loop, none of these propagate automatically; each requires
manual `AbortController` wiring at every call stack level. This is the strongest
argument for a fiber runtime, and it is also the part Land's current helpers do
**not** reproduce: `EffectSmol`'s `timeout` and `abortable` settle only the
returned value and do not cancel work in flight. There are no fibers, scopes,
schedules, retries or structured concurrency in that helper module.

## Resource management with Scope

Effect's `Scope` and `acquireRelease` guarantee cleanup even on crash. When a
fiber acquires a resource, it registers a finalizer. If the fiber is interrupted
or throws, the Scope runs all finalizers in reverse order before exiting. For an
extension host, this is the model that would clean up file watchers, language
server connections and terminal sessions without explicit `dispose()` calls.
The current dependency-free helpers have no async factories, scopes or disposal;
`freeze` does not stop resolution.

## Composable Layers

Effect-TS `Layer` composes services and lets the compiler verify that every
dependency is satisfied. Land's current `Container.ts` keeps a synchronous
version of that vocabulary: `createToken` returns a process-global
`Symbol.for("Land.Service.<name>")`; `createContainer`, `createMutableContainer`,
`createLayer`, `createMockLayer` resolve factories synchronously with memoisation,
cycle detection and `freeze`. A mock layer can substitute for the same token in
tests without a special injection framework. The limits are explicit: no async
factories, scopes or disposal, and `freeze` does not stop resolution.

## Bootstrap boundaries

Cocoon's top-level bootstrap uses `async`/`await` rather than an Effect runtime,
and that remains true today. Earlier versions of this page gave a millisecond
estimate for avoiding an Effect runtime at startup; no benchmark is published
here because that figure was not measured on a defined workload. The current
checkout goes further than "not the bootstrap": Effect-TS is not a dependency of
Cocoon or Wind at all. The TypeScript side uses plain async code plus the
dependency-free helpers in Common.

## Why this still matters for an extension host

The pressure that motivated Effect-TS has not gone away. One extension calling a
slow API can block the shared event loop, and a language server that stops
responding can hold up the work waiting on it unless the caller wires timeouts
and cancellation explicitly. Typed error values, interruptible boundaries and
explicit dependency composition remain the right questions to ask of the
TypeScript architecture. The current answers are smaller than Effect-TS: typed
`Async` results, a synchronous container and plain `AbortController`/timeout
plumbing. The [Reactor](https://github.com/CodeEditorLand/Land/tree/Current/Substrate/Reactor)
work is on the Rust side and is opt-in; it is not a TypeScript fiber runtime.

## See Also

- [Why gRPC](/Doc/why-grpc)
- [Why Rust](/Doc/why-rust)
- [Telemetry: Effect-TS and OpenTelemetry](/Doc/telemetry/effect-otel)

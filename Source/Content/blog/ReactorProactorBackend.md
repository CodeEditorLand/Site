---
title: "Reactor and Proactor: Land's Opt-In Rust Backend"
summary: "Inside the domain-neutral Substrate/Reactor crate and Mountain's 44
    Reactor* Cargo gates: state ownership, completion-driven operations, what the
    tests prove on 2026-12-27, and what is still deliberately not claimed."
publishedAt: "2026-12-27"
tags: ["Reactor", "Proactor", "Rust", "Substrate", "Architecture"]
author: "CodeEditorLand"
readTime: 9
---

Land's Rust backend gained a new shared execution layer in the last week of
December 2026: the **Reactor** state-ownership model and the **Proactor**
completion-driven model. They are real, tested code, but the first thing to say
about them is what they are not. They are **opt-in**, they sit in a shared
Substrate crate rather than replacing an Element, they run on Tokio rather than
replacing it, and the legacy implementations remain in place when a gate is off.

This is an editorial tour of the architecture and the evidence. The detailed
reference lives in [Reactor and Proactor Cores](/Doc/reactor), the crate family
in [Substrate](/Doc/substrate), and the selection procedure in
[Building with Reactor](/Doc/reactor-build).

## The Design Problem

A Rust host such as Mountain owns several kinds of concurrent work: typed state
slices reached through commands, and asynchronous operations such as file work,
terminal work, RPC and provider calls. Without a shared vocabulary, each slice
grows a private actor framework or hand-rolled completion bookkeeping.

The Reactor work introduces one narrow vocabulary instead:

- **Tokio remains the I/O runtime.** Runners execute on Tokio tasks, ports wrap
  Tokio channels, and operations are spawned on the current Tokio runtime.
- **One owner for state; one place for in-flight work.** A Reactor owns an
  aggregate and handles commands sequentially. A Proactor owns completions for
  work already in flight; it does not own domain state.
- **Bounds are explicit.** Rings, ports, mailboxes and in-flight permits have
  fixed limits; overflow and back-pressure are named outcomes.
- **Failure is an outcome.** Cancellation, deadlines, retries, stale
  completions, degraded best-effort results and unavailable routes are explicit
  results with counters.
- **The layer is in-process and domain-neutral.** State is non-durable,
  capacities are fixed at construction, and the crate has no Tauri, Store,
  Element or product dependency in its API.

## Two Roles, One Runner

| Role         | Owns                                                    | Interface                                                                                                           |
| :----------- | :------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------ |
| **Reactor**  | One aggregate state and its sequential command handling | `Reactor::handle(command, out)` writes events into an `Outbox`; `ReactorHandle` sends commands over a bounded port. |
| **Proactor** | In-flight work and its completions, not domain state    | `Proactor::completed(completion, out)` receives typed completions; `ProactorHandle` sends them over a bounded port. |

Both use the same bounded batching runner. It drains commands or completions in
FIFO order in batches of at most **64** and emits each batch's outbox events in
push order. `spawn` and `spawn_proactor` require a Tokio runtime context and
clamp a zero capacity to one. `spawn_in` and `spawn_proactor_in` run the same
runner inside a caller-provided `tokio::task::JoinSet<()>`, letting a
`Supervisor` own actor lifetimes.

`Reactor::Actor` exports `Reactor`, `ReactorHandle`, `Outbox`, `spawn`,
`spawn_in`, `Proactor`, `ProactorHandle`, `spawn_proactor` and
`spawn_proactor_in`. The crate root re-exports the Proactor trio and the state
and transport primitives; `Reactor` and `ReactorHandle` are named through
`Reactor::Actor`.

## The Operation Runtime

`Reactor::Operation` is the completion-driven runtime around a Proactor. It is
the centre of the Proactor role:

- `Operations<T, E>` admits at most `max_in_flight` operations. `submit` and
  `submit_with` wait for a permit; `try_submit` and `try_submit_with` return
  `SubmitError::Overloaded` immediately when every permit is taken.
- Each operation is registered in a generational `RequestSlab` under a fresh
  `RequestKey`. Stale keys after removal or slot reuse never alias a new value.
- Every admitted operation settles **exactly once**: `Completed`, `Failed`,
  `Degraded`, `TimedOut`, `Cancelled`, or an external outcome through
  `complete(key, outcome)`. A stale external completion returns
  `CompletionStatus::Stale` and increments `stale_completions`.
- Dropping an armed `OperationHandle` signals cancellation; `detach` disarms it
  and lets the operation finish for the proactor.
- Retries use `RetryPolicy` / `AttemptPolicy<E>` up to a bounded attempt count,
  sleeping the configured backoff and stopping early when the policy declines
  an error. Best-effort exhaustion settles as `Degraded`; otherwise `Failed`.
- The deadline is one total budget for the operation, including retries and
  backoff. A zero timeout settles `TimedOut` without polling; a cancellation
  already signalled wins and settles `Cancelled`.
- Settlement removes the pending entry, fires cancellation, releases the
  permit, replies once to the caller, updates atomic counters and sends one
  typed `Completion { key, outcome }` to the proactor's bounded mailbox.
  Completion order follows settlement order.

`Reactor::Operation` exports `AttemptPolicy`, `Completion`, `CompletionStatus`,
`Metrics`, `MetricsSnapshot`, `OperationError`, `OperationHandle`, `Operations`,
`Outcome`, `RetryPolicy`, `spawn_operations` and `SubmitError`. The crate root
re-exports that surface except `Metrics`; `Metrics` is public from
`Reactor::Operation` and `Reactor::BestEffort`, while `MetricsSnapshot` is the
root snapshot type. Counters are relaxed atomics, so a snapshot is not a
transactional view across counters.

## What Is Implemented

The crate is implemented, not a scaffold. The public modules are `Actor`,
`BestEffort`, `Capability`, `Coverage`, `Operation`, `Routing`, `Schema`,
`Conformance` and `Codec`, with state and transport types re-exported at the
root.

| Area                        | Implemented primitives and contracts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :-------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bounded state and transport | `Ring<T>` (drop-oldest `push`, drop-newest `push_front`, eviction count); `ByteRing` (newest-bytes suffix); `Port<T>` / `bounded` (bounded Tokio mpsc, `Full`/`Closed`, send-side `close`); `BytePort<T>` / `byte_bounded` (item bound plus shared byte budget, reservation/release, `TooLarge`); `Latest<T>` (coalescing newest value, publish with no receivers).                                                                                                                                                                            |
| Identity and task ownership | `RequestSlab<T>` / `RequestKey` (generational slab); `Scratch` (safe `bumpalo` arena, no `unsafe` in the crate); `Supervisor<T>` over a Tokio `JoinSet` with `ChildId`, `ChildExit`, `ChildOutcome`, `RestartPolicy`, `spawn`, `spawn_restartable`, `join_next`, `try_join_next`, `wait_all`, `abort`, `abort_all`, `shutdown(timeout)`. Restart is panic-only up to the policy bound; normal returns, aborts and cancellation are not restarted.                                                                                              |
| Capability and routing      | `Capability` with `Fallback` = `Legacy` / `Degraded` / `Unavailable` and `Plan` resolving `Route::Native` only when available; `Routing` with fidelity ordered `Incompatible < Unverified < Degraded < Equivalent < Exact`, `Contract`, `Route`, `Candidate`, `Surface`, `Policy`, `Plan`, `Router`, `Ledger`, `Observation` and health statistics. A missing surface or exhausted candidates returns a structured gap; `Incompatible` is never selected, a `Request` never selects `DiscardAck`, and a circuit opens after repeated failures. |
| Schema and coverage         | `Schema` (`Descriptor`, `Mechanism`, `Plane`, `Param`, `ReturnKind`, `Signature`, `Schema`, `SchemaSummary`); textual non-panicking `Signature::Parse`; descriptors sorted by id with the first duplicate kept. `Coverage` classifies methods as `Native`, `Alias`, `Generic`, `Delegate`, `DiscardAck` or `Unavailable` with deterministic rule precedence, falls through unavailable implementations to `Unavailable`, reports decisions and holds gaps in a bounded `GapRing`. `Generic` proxying itself is not implemented.                |
| Evidence and degradation    | `Conformance` with `Verdict` = `Passed` / `Failed` / `Unsupported` / `Gap`; only `Passed` is evidence. Structural suites prove routing, schema or coverage invariants but never certify `Exact`; a certificate is exact only with at least one check, every check passed, and at least one contributing behavioural suite. `BestEffort` has `Outcome` = `Delivered` / `Queued` / `Degraded` / `Skipped` / `Dropped` / `Failed`, `RetryPolicy` bounded to `1..=16`, non-panicking `Attempt::run`, and `Skip` guards.                            |
| Typed shape codec           | `Codec::Shape` has 23 variants at HEAD with `MAX_DEPTH = 64`. It parses TypeScript-like type text without panicking on malformed input, leaves unknown parts as `Unknown`/`UnknownNamed`, and validates JSON values without mutating or coercing them. It is a structural validator, not a TypeScript type checker: aliases, conditional/mapped/template-literal types and utility wrappers are not resolved, `Number` accepts any JSON number, and BigInt literals degrade to permissive `Unknown`.                                           |

## The Gates: Opt-In, Not a New Tier

`Substrate/Reactor` is one workspace crate: package and library name `Reactor`,
library root `Source/Library.rs`, declared test target `Round` at
`Test/Round.rs`. Its manifest depends on `bumpalo`, `serde_json`, `slotmap` and
`tokio`. It is a shared Substrate crate, not an eighteenth Element and not a
tier.

Mountain exposes the integration through Cargo features only. At HEAD,
`Element/Mountain/Cargo.toml` declares **44 `Reactor*` features**:

- `ReactorBackend` is the **umbrella** and lists **43 leaves**.
- The 43 leaves are **42 runtime-related slices** plus the build-only
  `ReactorBuild`.
- **41 leaves** depend on `dep:Reactor`. `ReactorRuntime` is a tuning-only gate
  for a shared Tokio runtime; `ReactorBuild` is a build-script gate with no
  runtime dependency.
- None of the 44 is in Mountain's default feature list.

Leaves include `ReactorIPC`, `ReactorTerminal`, `ReactorConfiguration`,
`ReactorCommands`, `ReactorRegistry`, `ReactorWorkspaceState`, `ReactorOutput`,
`ReactorExtensionLock`, `ReactorDocuments`, `ReactorUIState`,
`ReactorDiagnostics`, `ReactorKeybindings`, `ReactorDecorations`,
`ReactorRuntime`, `ReactorSessions`, `ReactorLanes`, `ReactorSearch`,
`ReactorTerminalFanout`, `ReactorTauriFanout`, `ReactorTasks`,
`ReactorNavigation`, `ReactorDebug`, `ReactorTerminalState`,
`ReactorWindSync`, `ReactorCapabilities`, `ReactorCoverage`,
`ReactorBestEffort`, `ReactorParity`, `ReactorSchema`, `ReactorConformance`,
`ReactorRpc`, `ReactorProviders`, `ReactorLifecycle`, `ReactorTestProvider`,
`ReactorSurfaceState`, `ReactorCodecs`, `ReactorObservation`,
`ReactorExtensionState`, `ReactorMainThread`, `ReactorExtensionMetadata`,
`ReactorMementos`, `ReactorDomainCommands` and `ReactorBuild`.

The `Reactor` flavor is a **feature overlay**, not a tier-routing or packaging
flavor. It contributes `CargoFeatures=ReactorBackend` and composes with
`RustOnly`, `NodeFirst`, `Full` and `Bundled`; `Embedded` and `Minimal` compose
through the same Cargo features. `RestReactorBuild` is a separate Rest Cargo
feature for Rest's single-parse AST rebase path; it is not a Mountain runtime
gate and is not enabled by `ReactorBackend`.

The generated catalog mirrors the opt-in: every authored base route profile
`<route>` has a separate `<route>-reactor` variation. At HEAD there are **48
base route profiles**, producing **96 generated build profiles**: 48 unchanged
base profiles and 48 `-reactor` variations. Each variation prepends
`ReactorBackend` to its Cargo features and publishes `IconVariant = "reactor"`.
The base profiles stay non-Reactor and keep their original icons.

`LAND_REACTOR_BUILD` is a different switch altogether. It is a build-system
cache and timing variable, **on by default** (`"1"` in `.cargo/config.toml`),
and it enables no Cargo feature and no Reactor runtime code. Setting it to `0`
does not turn off a feature-on Reactor build, and setting it to `1` does not
turn one on.

## Evidence: What Was Actually Run

The strongest fresh evidence is the substrate suite. On **2026-12-27** this
refresh ran:

```sh
cargo test -p Reactor --offline --test Round
```

Result: **120 passed, 0 failed, 0 ignored, 0 measured, 0 filtered out**, 0.06s
of test time after a 5m23s compile that waited on a shared build lock. The
library target has zero tests; the declared `Round` target carries the suite.
It covers actors and proactor ordering, operations, rings, ports, BytePort,
Supervisor, codec, routing, schema, coverage, conformance, best-effort,
capability and scratch.

The Mountain-side results are the lead verification recorded in the wave-10
research log on **2026-12-26/27**; they were not independently re-run for this
article:

| Check                                                           | Recorded result                                                                                                                                                                                                                       |
| :-------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Mountain Reactor-filtered suite with `ReactorBackend`           | **400 passed, 0 failed**                                                                                                                                                                                                              |
| Mountain full suite with `ReactorBackend`                       | **1,033 passed, 6 failed**, recorded as known pre-existing platform expectations (`Debug::ResolvesPendingDapRequestsBySequence`, `TerminalEnvironmentCollection`, `ShowMessageBox` mnemonics, `PathExtraction` ×3 Windows separators) |
| Default Mountain compile (`--lib` and `--lib --tests`)          | passed with every Reactor gate off — this does **not** compile the gated slices                                                                                                                                                       |
| Conformance test with `ReactorBackend`                          | **7 passed**; the tracked `Certificates.json` reports **61 suites, 2,645 checks, 2,645 passed, 0 failed, 0 gaps, 0 unsupported, exact = true**, with **2,327 certificates, 305 exact certificates/surfaces, 61 families**             |
| `cargo check -p Reactor --offline` under the new default caches | passed                                                                                                                                                                                                                                |

The conformance report's `exact = true` is report-level. Only **305 of 2,327**
certificates are exact; the remaining 2,022 are non-exact structural or
unverified evidence. Structural checks never prove behavioural parity.

The implementation history in the Land root is compact: `1a46eb8b`
(2026-12-25, initial domain-neutral substrate), `782cb352` (capability planning
and the content-addressed emit cache), `b3ff5812` (operation runtime, routing,
schema, coverage, conformance, best-effort), `8643c2d2` (typed shape codec),
`0ce975ef` (BytePort, Supervisor, hardening), `5e7dc3ce` (default-on build
cache), and `bf79c262` (bounded incremental tightening).

## Limits and What Remains

The implementation is real, but the boundary matters:

- **In-process, not durable.** State is in memory and non-durable; capacities
  are fixed at construction. `Port::close` does not close the receiver, `Latest`
  keeps no history, `Scratch` lives until reset or drop, and `RequestSlab` is an
  in-memory correlation table rather than a persistent store.
- **Panic containment depends on unwinding.** `Supervisor` restarts only after
  a panic and relies on unwinding; `Operations` catches a panicking attempt
  factory or future at the attempt boundary and settles it as `Cancelled`. Both
  `.cargo/config.toml` profiles (`dev` and `release`) set `panic = "abort"`, so
  in those product builds a panicking supervised child or attempt aborts the
  process. Tests unwind and can still verify the contract. A panic inside a
  caller-provided `AttemptPolicy` is not contained.
- **Cancellation is cooperative.** It is observed at await points; a future
  that never yields cannot be preempted. A panicking attempt maps to
  `Cancelled`, not `Failed`, because there is no error value to return.
- **Snapshots are not transactions.** Metrics are relaxed atomics and
  `MetricsSnapshot` reads each counter independently.
- **No product benchmark or performance claim.** The scratch benchmark and
  informal cache timings in the research notes were not reproduced or
  independently validated. This article claims contract tests, compile checks
  and conformance reports, not speedups in the editor.
- **No full parity claim.** Coverage's `Generic` proxying is not implemented;
  only 305 of 2,327 conformance certificates are exact; the wave-10 parity
  notes still list partial API operations and provider gaps such as
  `InlineEdit` and `MappedEdits`.
- **No current Reactor package or live runtime smoke.** No Reactor-enabled
  release build, packaged variant or live `ReactorRuntime` Tauri smoke is
  recorded. Only `production-server-node` was rebuilt and smoke-tested after
  the disk cleanup, for serving/startup, without a Reactor-enabled package
  matrix. The opt-in slices remain alternatives beside preserved legacy paths,
  not a claim that every legacy path has been replaced.

## Source References

- `Land/Substrate/Reactor/Cargo.toml`, `Source/Library.rs`, `Source/Actor.rs`,
  `Source/Operation.rs`, `Source/{Routing,Schema,Coverage,Conformance,BestEffort,Capability,Codec}.rs`,
  and the contract headers under `Source/*/`.
- `Land/Substrate/Reactor/Test/Round/*` and the declared `Round` target.
- `Land/Element/Mountain/Cargo.toml` (the 44 `Reactor*` declarations and the
  default feature list); `Land/Element/Rest/Cargo.toml` (`RestReactorBuild`).
- `Land/.cargo/config.toml`; `Land/.config/land/profiles.toml` and
  `Land/.config/land/generated/profiles/*-reactor.toml`.
- `Land/.notes/docs/reactor-backend-research/migration-wave-10.md` (the
  research log is a sibling of Land, not inside it).

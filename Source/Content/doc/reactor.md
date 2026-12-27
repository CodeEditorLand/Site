---
title: "Reactor and Proactor Cores"
navTitle: "Reactor"
section: "Deep Dive"
order: 15
description:
    "Land's opt-in Rust execution core: the domain-neutral Reactor state-ownership
    and Proactor completion-driven primitives, the Mountain gates that compile
    them, the tests that verify them, and the limits that remain."
---

<a id="reactor-and-proactor-cores"></a>

The **Reactor** and **Proactor** cores are Land's opt-in Rust execution layer.
They live in the shared, domain-neutral `Substrate/Reactor` crate and in
`Reactor*`-gated slices of Mountain, the Rust host. They are off by default, and
the legacy implementations stay in place when a gate is off. This page explains
the problem the cores address, what is implemented, where the boundary lies,
and what the recorded tests do and do not prove.

For the surrounding crate family, see [Substrate](/Doc/substrate). For the
build-side switches that select or cache the cores, see
[Building with Reactor](/Doc/reactor-build).

## The Problem and the Constraints

Land's Rust host owns several kinds of concurrent work: typed state slices
reached through commands, and asynchronous operations such as file work,
terminal work, RPC and provider calls. Those slices need a shared vocabulary
for bounded queues, typed hand-off, single-owner state, completion routing and
honest failure. They should not each grow a private actor framework, and they
should not pull editor concepts into the shared layer.

The design that emerged is deliberately narrow:

- **Tokio remains the I/O runtime.** Reactor and Proactor runners execute on
  Tokio tasks, ports wrap Tokio channels, and operations are spawned on the
  current Tokio runtime. The crate does not replace Tokio or provide a second
  reactor loop.
- **One owner for state, one place for in-flight work.** A Reactor owns its
  aggregate and handles commands sequentially. A Proactor owns completions for
  operations that are already in flight; it does not own domain state.
- **Everything is bounded.** Rings, ports, mailboxes and in-flight permits have
  fixed bounds; overflow and back-pressure are explicit outcomes rather than
  unbounded growth.
- **Failure is an outcome, not an exception.** Cancellation, deadlines,
  retries, stale completions, degraded best-effort results and unavailable
  routes are named results with counters.
- **The layer is in-process and domain-neutral.** State is not durable and
  capacities are fixed at construction. The crate has no Tauri dependency and
  no Element, Store or product name in its API.
- **Adoption is opt-in.** Mountain's default feature set and all 48 base route
  profiles exclude the Reactor gates; only feature-on builds compile them.

## Two Roles, One Runner

| Role                                        | What it owns                                                                            | Interface                                                                            | Main names                                                          |
| :------------------------------------------ | :-------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------- | :------------------------------------------------------------------ |
| **Reactor** — state ownership               | One aggregate and its typed state. Commands are handled sequentially on one Tokio task. | `Reactor::handle(command, out)` writes zero or more events into an `Outbox`.         | `Reactor`, `ReactorHandle`, `Outbox`, `spawn`, `spawn_in`           |
| **Proactor** — completion-driven operations | In-flight work and the completions it produces, not domain state.                       | `Proactor::completed(completion, out)` receives one typed completion per settlement. | `Proactor`, `ProactorHandle`, `spawn_proactor`, `spawn_proactor_in` |

Both roles use the same bounded batching runner. It drains commands or
completions in FIFO order in batches of at most **64** and passes each batch's
outbox events to the sink in push order. `spawn` and `spawn_proactor` require a
Tokio runtime context and clamp a zero capacity to one. `spawn_in` and
`spawn_proactor_in` run the same runner inside a caller-provided
`tokio::task::JoinSet<()>`, which lets a `Supervisor` own actor lifetimes.

The handles send typed values over a bounded port: `send` waits for capacity,
`try_send` refuses when the port is full, and `close` refuses further sends
from every clone while already-queued items drain. `Latest<T>` is the companion
state cell: it coalesces to the newest published value, accepts publishes with
no receivers, and keeps no history.

## The Operation Runtime

`Reactor::Operation` is the completion-driven runtime around a Proactor. Its
contract is the centre of the Proactor role:

- `Operations<T, E>` admits at most `max_in_flight` operations. `submit` and
  `submit_with` wait for a permit; `try_submit` and `try_submit_with` return
  `SubmitError::Overloaded` immediately when every permit is taken.
- Each admitted operation is registered in a `RequestSlab` under a fresh
  generational `RequestKey`. The slab rejects stale keys after removal or slot
  reuse, so a late result can never alias the new occupant of a slot.
- Every admitted operation settles **exactly once**: `Completed`, `Failed`,
  `Degraded`, `TimedOut`, `Cancelled`, or an external outcome delivered through
  `complete(key, outcome)`. A stale external completion returns
  `CompletionStatus::Stale` and increments `stale_completions`.
- Dropping an armed `OperationHandle` before settlement signals cancellation;
  `detach` disarms the handle and lets the operation finish for the proactor.
- `submit_with` and `try_submit_with` retry a failed attempt up to the
  policy's attempt bound, sleeping its backoff between attempts, and stop early
  when the policy declines the error. A best-effort policy settles exhausted
  retries as `Degraded`; otherwise the result is `Failed`.
- The deadline is one total budget for the operation, including retries and
  backoff. A zero timeout settles `TimedOut` without polling the future; if
  cancellation was already signalled, `Cancelled` wins.
- Settlement removes the pending entry, fires cancellation, releases the
  in-flight permit, replies once to the caller, updates the atomic counters and
  sends one typed `Completion { key, outcome }` to the proactor's bounded
  mailbox. Completion order follows settlement order.

`Reactor::Operation` exports `AttemptPolicy`, `Completion`, `CompletionStatus`,
`Metrics`, `MetricsSnapshot`, `OperationError`, `OperationHandle`, `Operations`,
`Outcome`, `RetryPolicy`, `spawn_operations` and `SubmitError`. The crate root
re-exports that surface except `Metrics`; `Metrics` is public from
`Reactor::Operation` and `Reactor::BestEffort`, while `MetricsSnapshot` is the
root-level snapshot type. Counters are relaxed atomics, so a snapshot reads each
counter independently and is not a transactional view across counters.

## Verified Primitives

The crate is implemented, not a scaffold. The following names are present at
the checked-out HEAD and are exercised by the declared `Round` test target.

### State, transport and task primitives

| Primitive                       | Implemented behaviour                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| :------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Ring<T>`                       | Bounded FIFO of typed values. `push` evicts the oldest value when full; `push_front` evicts the newest; `dropped` counts evictions; a zero-capacity ring retains nothing and counts drops.                                                                                                                                                                                                                                                                        |
| `ByteRing`                      | Bounded newest-bytes suffix ring with `push_slice`, `to_vec`, `clear`, `len`, `capacity`, `dropped_bytes`, iteration and peek helpers.                                                                                                                                                                                                                                                                                                                            |
| `Port<T>` / `bounded`           | Bounded typed port over a Tokio mpsc channel. `try_send` returns `Full(value)` or `Closed(value)`; `send` waits for capacity; `close` is a send-side gate and the receiver still drains queued values.                                                                                                                                                                                                                                                            |
| `BytePort<T>` / `byte_bounded`  | Bounded port with both an item bound and a shared semaphore-backed byte budget. A sender reserves the value's cost before waiting for an item slot; receiving releases exactly that cost. Errors are `Full`, `TooLarge` and `Closed`; dropping the receiver wakes byte waiters with `Closed`.                                                                                                                                                                     |
| `Latest<T>`                     | Coalescing latest-value cell backed by a Tokio watch. `publish` replaces the current value without error when there are no receivers; `subscribe` and `borrow` observe the newest value.                                                                                                                                                                                                                                                                          |
| `RequestSlab<T>` / `RequestKey` | Generational slotmap slab. `insert`, `remove`, `get`, `get_mut`, `contains_key`, `clear`, `len` and `is_empty`; a stale key never aliases a later value inserted into the same slot.                                                                                                                                                                                                                                                                              |
| `Scratch`                       | Safe `bumpalo` scratch arena with `alloc_str`, `alloc_slice_copy`, `reset`, `allocated_bytes` and `is_empty`. Allocations live until reset or drop; the crate uses no `unsafe`.                                                                                                                                                                                                                                                                                   |
| `Supervisor<T>`                 | Owns child tasks in a Tokio `JoinSet`. Provides `ChildId`, `ChildExit`, `ChildOutcome` and `RestartPolicy`; `spawn`, `spawn_restartable`, `join_next`, `try_join_next`, `wait_all`, `abort`, `abort_all` and `shutdown(timeout)`. Restart happens only on panics, up to the policy bound; normal returns, aborts and cancellation are never restarted. `shutdown` returns `false` when children outlive its timeout; dropping the supervisor aborts what remains. |

### Policy, routing, schema and evidence primitives

| Primitive     | Implemented behaviour                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Capability`  | `Capability`, `CapabilitySet`, `Fallback`, `Requirement`, `Route`, `Plan`, `Coverage` and `Resolution`. `Fallback` is `Legacy`, `Degraded` or `Unavailable`; `Plan` resolves to `Route::Native` only when the capability is available, otherwise to the declared fallback.                                                                                                                                                                          |
| `Routing`     | Semantic route selection with `Fidelity` ordered `Incompatible < Unverified < Degraded < Equivalent < Exact`; `Contract`, `Route`, `Candidate`, `Surface`, `Policy`, `Plan`, `Router`, `Ledger`, `Observation` and health statistics. A missing surface or exhausted candidates yields a structured gap rather than a panic. `Incompatible` is never selected, a `Request` never selects `DiscardAck`, and a circuit opens after repeated failures. |
| `Schema`      | Canonical typed surface rows: `Descriptor`, `Mechanism`, `Plane`, `Param`, `ReturnKind`, `Signature`, `Schema` and `SchemaSummary`. `Signature::Parse` is textual and non-panicking; `Schema::new` sorts descriptors by id and keeps the first of a duplicate id.                                                                                                                                                                                   |
| `Coverage`    | Classifies methods into `Native`, `Alias`, `Generic`, `Delegate`, `DiscardAck` or `Unavailable` with deterministic rule precedence (exact, then longest namespace/prefix, suffix, predicate, fallback). An unavailable implementation falls through the rule chain and finally to `Unavailable`; reports count final decisions and gaps are held in a bounded `GapRing`. `Generic` proxying itself is not implemented.                              |
| `Conformance` | Behavioural suites and parity certificates: `Verdict` is `Passed`, `Failed`, `Unsupported` or `Gap`, and only `Passed` counts as evidence. Structural suites may prove routing, schema or coverage invariants but never certify `Exact`; a certificate is exact only with at least one check, every check passed, and at least one contributing behavioural suite. `Report` is deterministic for the same suites.                                   |
| `BestEffort`  | Predictable degradation with `Outcome` = `Delivered`, `Queued`, `Degraded`, `Skipped`, `Dropped` or `Failed`; `RetryPolicy` bounds attempts to `1..=16` with fixed backoff; `Attempt::run` retries only retryable errors and does not panic; `Skip::guard` and `Skip::filter` implement explicit skipping.                                                                                                                                          |
| `Codec`       | Typed shape codec: `Shape` has 23 variants at HEAD with `MAX_DEPTH = 64`, and `CodecError` reports validation errors. It parses TypeScript-like type text into a normalized `Shape` without panicking on malformed input, leaving unknown parts as `Unknown`/`UnknownNamed`, and validates JSON values against the shape without mutating or coercing them. It is a structural validator, not a TypeScript type checker.                            |

## Placement: Shared Substrate, Opt-In Mountain Integration

`Substrate/Reactor` is one workspace crate: package and library name `Reactor`,
library root `Source/Library.rs`, declared test target `Round` at
`Test/Round.rs`. Its manifest depends on `bumpalo`, `serde_json`, `slotmap` and
`tokio`. It has no dependency on an Element, on `Store`, or on Tauri. It is a
shared Substrate crate, not an eighteenth Element and not a new tier.

Mountain exposes the integration through Cargo features only. At HEAD,
`Element/Mountain/Cargo.toml` declares **44** `Reactor*` features: the
`ReactorBackend` umbrella plus **43** leaves, comprising 42 runtime-related
slices and the build-only `ReactorBuild`. `ReactorBackend` lists all 43 leaves.
Of those leaves, 41 depend on `dep:Reactor`; `ReactorRuntime` is a tuning-only
gate for a shared Tokio runtime and `ReactorBuild` is a build-script gate with
no runtime dependency. None is in Mountain's default feature list.

- **Umbrella:** `ReactorBackend` compiles every declared `Reactor*` leaf. It is
  the convenient choice for an integration build or experiment.
- **Leaves:** `ReactorCommands`, `ReactorIPC`, `ReactorTerminal`,
  `ReactorDocuments`, `ReactorBestEffort`, `ReactorRpc`, `ReactorProviders` and
  the other leaves each compile one independently testable state-reactor or
  proactor slice. A focused experiment should enable the leaf it needs.
- **Runtime tuning:** `ReactorRuntime` compiles a tuned Tokio multi-thread
  runtime and publishes it to Tauri through `tauri::async_runtime::set`; only
  when that feature is on. `LAND_RUNTIME_WORKERS` defaults to available
  parallelism and `LAND_RUNTIME_MAX_BLOCKING` defaults to 64, both clamped to
  `1..=512`. No live Tauri smoke of this path is recorded.
- **Build-only:** `ReactorBuild` selects Mountain's typed incremental
  build-script lane. It has no runtime effect.
- **Separate Rest gate:** `RestReactorBuild` is a Rest Cargo feature
  (`default = []`) that selects Rest's single-parse AST rebase path. It is not
  a Mountain runtime gate and is not enabled by `ReactorBackend`.

`LAND_REACTOR_BUILD` is deliberately not part of this compile-time selection.
It is a build-system cache and timing switch that is on by default, and it
enables no Cargo feature and no Reactor runtime code. See
[Building with Reactor](/Doc/reactor-build) for its defaults and opt-out.

## Evidence: What Was Verified, and When

Unless marked otherwise, the counts below are from the wave-10 lead
verification recorded in the research log on **2026-12-26/27** (Europe/Sofia)
and from the tracked conformance artifact at HEAD. The substrate `Round` suite
was independently re-run during the **2026-12-27** refresh:
`cargo test -p Reactor --offline --test Round` finished with **120 passed, 0
failed, 0 ignored, 0 measured, 0 filtered out** (0.06s test time; 5m23s compile
behind a shared build lock). The Mountain results remain the recorded wave-10
lead runs and were not re-run for this page.

| Check                                                                                                                                                          | Recorded result                                                                                                                   | Scope                                                                                                                                                                                                                                                                             |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cargo test -p Reactor --offline --test Round`                                                                                                                 | **120 passed, 0 failed** (independently re-run in the 2026-12-27 refresh: 120 passed, 0 failed, 0 ignored, 0 filtered out, 0.06s) | The declared `Round` target; the library target has 0 tests. Covers actors, proactor ordering, operations, rings, ports, BytePort, Supervisor, codec, routing, schema, coverage, conformance, best-effort, capability and scratch.                                                |
| `cargo check -p Reactor --offline` under the new default caches                                                                                                | passed                                                                                                                            | The crate compiles with default-on build caches and bounded incremental settings.                                                                                                                                                                                                 |
| Mountain Reactor suite: `cargo test -p Mountain --offline --lib --features ReactorBackend -- Reactor`                                                          | **400 passed, 0 failed**                                                                                                          | Gated Reactor slices under the umbrella.                                                                                                                                                                                                                                          |
| Mountain full suite with `--features ReactorBackend`                                                                                                           | **1,033 passed, 6 failed**                                                                                                        | The six failures are recorded as known pre-existing platform expectations: `Debug::ResolvesPendingDapRequestsBySequence`, `TerminalEnvironmentCollection`, `ShowMessageBox` mnemonics, and `PathExtraction` ×3 for Windows path separators.                                       |
| Default Mountain compile: `cargo check -p Mountain --offline --lib` and `--lib --tests`                                                                        | passed                                                                                                                            | The default feature set, with every Reactor gate off. This does **not** compile the gated Reactor slices.                                                                                                                                                                         |
| Conformance refresh: `LAND_CONFORMANCE_WRITE=1 cargo test -p Mountain --offline --lib --features ReactorBackend ReactorConformance -- IPC::ReactorConformance` | **7 passed**                                                                                                                      | Refreshed the tracked `Element/Mountain/Configuration/Source/IPC/ReactorConformance/Generated/Certificates.json`: **61 suites, 2,645 checks, 2,645 passed, 0 failed, 0 gaps, 0 unsupported, exact = true**; **2,327 certificates, 305 exact certificates/surfaces, 61 families**. |

The conformance report's `exact = true` is a report-level result. Only **305 of
2,327** certificates are exact; the remaining 2,022 are non-exact structural or
unverified evidence. Structural checks never prove behavioural parity.

The main implementation commits in the Land root are:

| Date (Europe/Sofia) | Commit     | Change                                                                                 |
| :------------------ | :--------- | :------------------------------------------------------------------------------------- |
| 2026-12-25 23:41    | `1a46eb8b` | Initial domain-neutral Reactor substrate: bounded primitives and actors.               |
| 2026-12-26 01:30    | `782cb352` | Capability planning and the content-addressed emit cache.                              |
| 2026-12-26 02:34    | `b3ff5812` | Operation runtime, routing, schema, coverage, conformance and best-effort primitives.  |
| 2026-12-26 13:18    | `8643c2d2` | Typed shape codec with parsing, validation and analysis.                               |
| 2026-12-26 22:06    | `0ce975ef` | BytePort and Supervisor, plus operation and ring hardening.                            |
| 2026-12-26 23:49    | `5e7dc3ce` | Incremental compilation and Reactor build cache enabled by default.                    |
| 2026-12-27 01:45    | `bf79c262` | Config tightened: incremental only for workspace dev crates; caches remain default-on. |

## Limits and What Remains

The implementation is real, but the boundary matters:

- **In-process, not durable.** All state is in memory and non-durable;
  capacities are fixed at construction. `Port::close` does not close the
  receiver, `Latest` keeps no history, and `Scratch` allocations live until
  reset or drop. `RequestSlab` is an in-memory correlation mechanism, not a
  persistent request store.
- **Panic containment depends on unwinding.** `Supervisor` restarts a child
  only after a panic and relies on unwinding; `Operations` catches a panicking
  attempt factory or future at the attempt boundary and settles it as
  `Cancelled`. Both `.cargo/config.toml` profiles (`dev` and `release`) set
  `panic = "abort"`, so in those product builds a panicking supervised child or
  attempt aborts the process. Tests unwind and can therefore still verify the
  contract. A panic inside a caller-provided `AttemptPolicy` is not contained.
- **Cancellation is cooperative.** It is observed at await points; a future
  that never yields cannot be preempted. A panicking attempt maps to
  `Cancelled`, not `Failed`, because there is no error value to return.
- **Snapshots are not transactions.** Metrics are relaxed atomics and
  `MetricsSnapshot` reads each counter independently.
- **No product benchmark or performance claim.** The scratch benchmark and
  informal cache timings in the research notes were not reproduced or
  independently validated. The evidence here is contract tests, compile checks
  and conformance reports, not speedups in the editor.
- **No full parity claim.** Coverage's `Generic` proxying is not implemented;
  the conformance report covers 305 exact certificates out of 2,327; the
  wave-10 parity notes still list partial API operations and provider gaps such
  as `InlineEdit` and `MappedEdits`. The gated slices are opt-in alternatives,
  not a claim that every legacy path has been replaced.
- **No current Reactor package or live runtime smoke.** No Reactor-enabled
  release build, packaged variant or live `ReactorRuntime` Tauri smoke is
  recorded. Only `production-server-node` was rebuilt and smoke-tested after
  the disk cleanup, for serving/startup, without a Reactor-enabled package
  matrix.

## Related Reading

- [Substrate](/Doc/substrate) — the shared domain-neutral Rust crates and where
  Reactor sits among them.
- [Building with Reactor](/Doc/reactor-build) — flavor overlays, direct
  `CargoFeatures`, generated `-reactor` profiles and aliases, the icon, and the
  `LAND_REACTOR_BUILD` cache switch.
- [Architecture](/Doc/architecture) — the process model and component map.
- [Build Matrix](/Doc/build-matrix) — base build variants and environments.

Primary sources: `Substrate/Reactor/Cargo.toml`, `Substrate/Reactor/Source/*.rs`
and `Substrate/Reactor/Test/Round/*`, `Element/Mountain/Cargo.toml`,
`Element/Rest/Cargo.toml`, `Element/Maintain/Configuration/Source/Icon/Variant.rs`,
and `Documentation/Manual/Reactor.md`. The recorded wave-10 verification
results come from the project's research log dated 2026-12-26/27; they are
dated snapshots, not a live guarantee.

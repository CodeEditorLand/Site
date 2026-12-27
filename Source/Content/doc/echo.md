---
title: "Echo"
section: "Elements"
order: 3
description:
    "Echo is the priority-aware work-stealing task scheduler embedded in
    Mountain, providing concurrent execution for background work without
    competing with the Node.js extension host."
---

<a id="echo-work-stealing-scheduler"></a>

[Echo](https://github.com/CodeEditorLand/Echo) is a priority-aware work-stealing task scheduler written in Rust. It is not a
separate process - it is a library embedded directly inside [Mountain](https://github.com/CodeEditorLand/Mountain)'s binary.
When [Mountain](https://github.com/CodeEditorLand/Mountain) needs to dispatch work, it submits tasks to [Echo](https://github.com/CodeEditorLand/Echo)'s worker
pool rather than spawning child processes.

[Echo](https://github.com/CodeEditorLand/Echo) integrates with [Mountain](https://github.com/CodeEditorLand/Mountain)'s `ApplicationRunTime` as the default execution engine for
`ActionEffect` values defined in [`Common`](https://github.com/CodeEditorLand/Common), and provides priority-based scheduling
with lock-free work-stealing deques built on
[crossbeam-deque](https://github.com/crossbeam-rs/crossbeam).

> [!IMPORTANT]
> Echo is **not bounded**. Its three priority injectors and per-worker FIFO
> deques are unbounded; `Submit` has no queue-length limit or backpressure.
> Named-queue semaphores limit how many `SubmitTo` tasks run concurrently, not
> how many tasks are queued. What is bounded is shutdown: `Stop` waits at most
> 5 s per worker. See [Limits and the December 2026 audit](#limits-and-audit).

## Architecture

[Echo](https://github.com/CodeEditorLand/Echo) is organised into three core subsystems:

<img src="/Mermaid/4263fe64a01e3bae.svg" alt="Mermaid diagram" />

### Module Map

The crate root is `Configuration/Source/Library.rs`; source lives under `Configuration/Source/`, not `Source/`.

| Path                                                                                                                                               | Purpose                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [`Configuration/Source/Task/Priority.rs`](https://github.com/CodeEditorLand/Echo/tree/Current/Configuration/Source/Task/Priority.rs)               | Priority enum (`High`, `Normal`, `Low`)                                                    |
| [`Configuration/Source/Task.rs`](https://github.com/CodeEditorLand/Echo/tree/Current/Configuration/Source/Task.rs)                                 | `Task::Struct { Operation, Priority }`; a boxed `Pin<Box<dyn Future<Output = ()> + Send>>` |
| [`Configuration/Source/Queue/StealingQueue.rs`](https://github.com/CodeEditorLand/Echo/tree/Current/Configuration/Source/Queue/StealingQueue.rs)   | Priority-aware injectors, peer stealers and `Notify`                                       |
| [`Configuration/Source/Scheduler.rs`](https://github.com/CodeEditorLand/Echo/tree/Current/Configuration/Source/Scheduler.rs)                       | Pool state, worker handles, stop flag, named-queue semaphores                              |
| [`Configuration/Source/Scheduler/Builder.rs`](https://github.com/CodeEditorLand/Echo/tree/Current/Configuration/Source/Scheduler/Builder.rs)       | Fluent builder for worker count and named-queue limits                                     |
| [`Configuration/Source/Scheduler/Worker/Run.rs`](https://github.com/CodeEditorLand/Echo/tree/Current/Configuration/Source/Scheduler/Worker/Run.rs) | Per-worker loop; each worker is one `tokio::spawn` task                                    |
| [`Configuration/Source/Library.rs`](https://github.com/CodeEditorLand/Echo/tree/Current/Configuration/Source/Library.rs)                           | Crate root, public API                                                                     |

## What Work-Stealing Means

Each worker owns three local FIFO deques - one per priority. When a worker's
local deque for a level is empty, it first takes a batch from that level's
global injector (`steal_batch_and_pop`) and then walks every peer once from a
random start, skipping itself. This spreads load without a central dispatcher
becoming a bottleneck under uneven load.

Workers are **cooperative Tokio tasks**, not dedicated OS threads. Each worker
pops a task and runs it inline to completion; while that future awaits I/O, the
worker is occupied and cannot pick another task.

### Task Submission

1. **External submission:** `Submit` boxes the future with `Task::Struct::Create`, pushes it to the injector for its `Rank()` priority and calls `Notify::notify_one()`.
2. **Any submission:** all tasks enter an injector. A worker takes from its own local deque first, then the injector, then peers at each priority level; local deques are filled by batch stealing, not by a separate internal-submit path.
3. **Work stealing:** at each level the worker tries its local deque, then the injector, then each peer once from a random start.

### Stealing Strategy

| Aspect           | Implementation                                                                       |
| ---------------- | ------------------------------------------------------------------------------------ |
| Priority order   | Local `High`, steal `High`; local `Normal`, steal `Normal`; local `Low`, steal `Low` |
| Victim selection | Injector first; then random start over all peers, every peer once, self skipped      |
| Steal target     | `steal_batch_and_pop` moves a batch into the local deque and returns one task        |
| Lock-free        | `crossbeam-deque` atomic operations; no mutex                                        |
| Contention       | `Steal::Retry` immediately repeats the same attempt; no explicit backoff             |
| Empty state      | After all three levels, the worker waits on `Share.Wake` for at most 5 ms            |

## Why Echo Instead of Raw tokio

VS Code dispatches background work through its shared process and extension
host, both of which run on the Node.js event loop. Heavy I/O-bound batches
compete with extension event handlers on that same loop.

Because [Echo](https://github.com/CodeEditorLand/Echo) runs inside [Mountain](https://github.com/CodeEditorLand/Mountain)'s Rust binary, background work dispatched
through [Echo](https://github.com/CodeEditorLand/Echo) stays in the native process, outside the Node.js event loop.
[Cocoon](https://github.com/CodeEditorLand/Cocoon)'s extension host and [Echo](https://github.com/CodeEditorLand/Echo)'s worker pool are independent - a
saturated [Echo](https://github.com/CodeEditorLand/Echo) pool does not delay [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s extension activations, and a slow
extension does not delay [Echo](https://github.com/CodeEditorLand/Echo)'s background tasks.

Echo's workers still run on Tokio. Echo is an additional scheduling policy over
Tokio tasks, not a separate thread pool.

## Priority System

Tasks are classified into three priority tiers. Each worker maintains a
triple of local deques - one per priority - and checks them in `High`, `Normal`,
`Low` order, trying the injector and peers at each level before moving lower.

| Priority   | Use Case                                              | Placement                                |
| ---------- | ----------------------------------------------------- | ---------------------------------------- |
| **High**   | User interactions, UI updates, command execution      | Dedicated per-worker high-priority deque |
| **Normal** | File operations, configuration, extension API calls   | Default priority                         |
| **Low**    | Background indexing, search, telemetry, cache warming | Dedicated per-worker low-priority deque  |

> [!IMPORTANT]
> Priority is applied when a task is first dequeued. Once a task is awaiting,
> Tokio wakes its continuation directly; it is not re-queued through Echo's
> priority lanes. If every worker is parked on slow I/O, a High-priority task
> waits in the injector behind them.

```rust
pub enum Priority {
    High,
    Normal,
    Low,
}
```

## Scheduler Configuration

The actual builder is `Echo::Scheduler::Builder::Struct`:

```rust
use Echo::Scheduler::{Builder::Struct as SchedulerBuilder, Concurrency::Enum as Concurrency};
use Echo::Task::Priority::Enum as Priority;

let mut scheduler = SchedulerBuilder::Create()
    .WithWorkerCount(8)
    .WithQueue("index", Concurrency::Limit(2))
    .Build();

scheduler.Submit(async { handle_user_input().await }, Priority::High);
scheduler.SubmitTo("index", async { reindex().await }, Priority::Low);
scheduler.Stop().await;
```

| Builder Method              | Default                         | Description                                                                           |
| --------------------------- | ------------------------------- | ------------------------------------------------------------------------------------- |
| `Create()` / `Default()`    | `num_cpus::get().max(2)`        | Builder with no named-queue limits                                                    |
| `WithWorkerCount(n)`        | Logical CPU count, at least two | Sets the worker count; `0` falls back to the CPU count, at least two                  |
| `WithQueue(name, Limit(n))` | No named queues                 | Records a named-queue concurrency limit; `Limit(0)` is refused and not recorded       |
| `Build()`                   | -                               | Emits `land:echo:scheduler:start` and starts the pool; panics outside a Tokio runtime |

`Concurrency::Enum` is `Limit(usize)` or `Unlimited`. Only `SubmitTo` is gated:
it queues a task that waits for the named queue's semaphore **inside the task**,
so a waiting task occupies its worker. An unknown name or `Unlimited` submits
ungated. Untagged `Submit` tasks are not subject to named-queue limits.
`Mountain` currently configures no named-queue limits.

## Integration with Mountain's ApplicationRunTime

[Echo](https://github.com/CodeEditorLand/Echo) serves as the default execution engine for [Mountain](https://github.com/CodeEditorLand/Mountain)'s `ApplicationRunTime`. When
[Mountain](https://github.com/CodeEditorLand/Mountain) runs an effect off an Echo worker, the runtime wraps the future in an
Echo task and submits it at `Priority::Normal`, then awaits a oneshot reply. If
it is already on an Echo worker, it applies the effect inline instead of
submitting to the same pool, because every worker may be a parent awaiting a
child.

```rust
use Echo::Scheduler::Builder::Struct as SchedulerBuilder;
use Echo::Task::Priority::Enum as Priority;
use std::sync::Arc;

let scheduler = Arc::new(SchedulerBuilder::Create().Build());

scheduler.Submit(async { handle_user_input().await }, Priority::High);
scheduler.Submit(async { read_file(path).await }, Priority::Normal);
scheduler.Submit(async { index_workspace(ws).await }, Priority::Low);

scheduler.Stop().await;
```

With the opt-in `ReactorLanes` Cargo feature (part of `ReactorBackend`),
awaiting effect work is instead admitted on a bounded `Normal` lane and spawned
directly on Tokio. That is off by default; without it, the Echo path above is
the default. See [Execution lanes](#execution-lanes).

## Supervision and Shutdown

Echo has no supervised task scopes and no metrics or backpressure API. Each
task's future is polled inside `catch_unwind`; a panic is logged and the worker
continues **only in unwinding builds**. `Mountain`'s dev and release profiles
set `panic = "abort"`, so a panicking task aborts the process in those builds.

`Stop` is idempotent and bounded per worker:

1. The first call swaps the running flag to `false`; a second call returns immediately.
2. `Queue::Wake` notifies idle workers so they observe the stop flag without waiting for the 5 ms poll.
3. Workers finish queued tasks before exiting.
4. For each worker handle `Stop` waits at most `StopTimeout::Const` (5 s). A straggler is warned about by index, its handle is dropped, and shutdown continues with the remaining workers.
5. Join failures and panics are counted and warned about; `Stop` never propagates them.

Dropping the pool without `Stop` only flips the flag, warns and wakes workers;
it does not await them. A task that never yields blocks its worker; shutdown
cannot pre-empt it. Shutdown does not wait indefinitely for in-flight work.

## Performance Characteristics

[Echo](https://github.com/CodeEditorLand/Echo) ships no benchmark harness, so
there are no verified throughput or latency numbers to publish. The design
properties below are the checkable ones:

| Property           | Implementation                                                                                |
| ------------------ | --------------------------------------------------------------------------------------------- |
| Task allocation    | One `Box::pin` per `Task::Struct::Create`; the operation is a boxed future                    |
| Queue contention   | Lock-free `crossbeam-deque` injectors and local deques; no mutex                              |
| Idle wake          | `Notify` with a 5 ms timeout; a submission wakes one idle worker                              |
| Priority order     | `High`, then `Normal`, then `Low`; local deque before injector and peers at each level        |
| Work stealing      | Idle workers steal a batch from the injector, then from a random start over peers             |
| Shutdown bound     | 5 s per worker handle (`StopTimeout::Const`); stragglers are abandoned with a warning         |
| Worker model       | One Tokio task per worker, spawned with `tokio::spawn`; workers are not OS threads            |
| Named-queue limits | One `Semaphore` per named queue; only `SubmitTo` is gated; a waiting task occupies its worker |
| Queue bounds       | None: injectors and worker deques are unbounded                                               |

An out-of-tree synthetic replica benchmark from the December 2026 architecture
research measured Echo's worker-loop shape as faster for trivial queued batch
throughput (about 23–28% in that run) but slower on sequential p50 by roughly
0.2–0.3 µs and with about one extra allocation per job. It is directional
evidence about the shape, not a benchmark of Echo or Mountain, and no speedup
is claimed here.

## Limits and the December 2026 Audit

The December 25 architecture research documented Echo's structural limits; the
wave-9 static audit reported no actionable code gaps in Echo itself. The limits
are design and deployment facts, not code defects:

- **Unbounded memory.** `Injector::new()` and `Worker::new_fifo()` have no capacity. A producer that outruns workers grows the queues without bound.
- **Worker occupancy.** Workers execute tasks inline. `Mountain`'s IPC dispatcher submits non-fast-path commands, including the Cocoon-deferred path that may await a connection for up to 3 s and a response for up to 15 s, to the same pool. If all workers await slow work, High-priority work waits.
- **Priority is dequeue-only.** Continuations wake on Tokio, not through Echo's lanes.
- **Named queues are unused in Mountain.** No `WithQueue` limits are configured there, and untagged `Submit` tasks would bypass them anyway.
- **Panic isolation is unwind-only.** Product profiles use `panic = "abort"`.
- **Bounded shutdown is not graceful completion.** `Stop` waits 5 s per worker and then abandons stragglers; a non-yielding task cannot be pre-empted.
- **No product load benchmark exists.** The synthetic replica is not a product benchmark.

### Execution lanes

`Mountain`'s `ReactorLanes` slice (Cargo feature `ReactorLanes`, enabled by
`ReactorBackend`, off by default) is the opt-in response to worker occupancy.
It provides three admission lanes - `Interactive` 64, `Normal` 128 and
`Background` 32 permits by default - with no boxed task and no Echo scheduler
hop: after admission, work is spawned directly on Tokio. `High`/`Normal`/`Low`
map one-to-one to `Interactive`/`Normal`/`Background`. Lane priority orders
admission only; Tokio schedules continuations. `ApplicationRunTime::Run` uses
the `Normal` lane under the feature and applies nested effects inline when
already in a lane, while the default build continues to use Echo.

This makes the relationship explicit: **Tokio is the I/O runtime; Echo is the
default task scheduler; ReactorLanes is an opt-in admission layer; and
Reactor/Proactor adds state ownership and completion-driven operations.** None
replaces Tokio, and Reactor does not silently replace Echo. See
[Reactor](/Doc/reactor), [ReactorBuild](/Doc/reactor-build) and the
[Echo deep dive](/Doc/deep-dive-echo).

## Current Status

[Echo](https://github.com/CodeEditorLand/Echo) is active inside [Mountain](https://github.com/CodeEditorLand/Mountain)'s binary on macOS and
Windows. It remains the default scheduler in the current checkout: the worker
pool initialises during [Mountain](https://github.com/CodeEditorLand/Mountain)'s startup and handles async work dispatched
through `ApplicationRunTime` unless the opt-in `ReactorLanes` slice is compiled
in. The Reactor/Proactor work is additive and feature-gated, not a removal of
Echo.

## Related Documentation

- [Echo Deep Dive](/Doc/deep-dive-echo) - Components, audit findings and execution-lane relationship
- [Reactor](/Doc/reactor) - Opt-in Reactor/Proactor core
- [ReactorBuild](/Doc/reactor-build) - Build profiles, caches and Rest's single-parse lane
- [Mountain](/Doc/mountain)
- [Common](/Doc/common)
- [Architecture](/Doc/architecture) - System-wide process and IPC model

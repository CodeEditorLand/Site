---
title: "Echo - Deep Dive & Architecture"
navTitle: "Echo"
section: "Deep Dive"
order: 3
description:
    "Verified architecture of Echo, the priority-aware work-stealing scheduler in
    Mountain, its audit limits, and its relationship to Tokio and the opt-in
    ReactorLanes execution lanes."
---

<a id="echo--deep-dive--architecture"></a>

**[Echo](https://github.com/CodeEditorLand/Echo)** is the priority-aware work-stealing task scheduler embedded in
[Mountain](https://github.com/CodeEditorLand/Mountain)'s `Rust` binary. It serves as the default scheduler for
[Mountain](https://github.com/CodeEditorLand/Mountain)'s `ApplicationRunTime` and IPC fallback. This page records what the
current `Element/Echo` source actually does, the limits the December 2026
audit identified, and how the opt-in `ReactorLanes` slice relates to it.

---

## Core Architecture Principles

| Principle                                | What the code does                                                                                                                                  | Key Components                              |
| :--------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------ |
| **Work-stealing scheduling**             | Three priority injectors plus per-worker FIFO deques built on `crossbeam-deque`; idle workers steal a batch from the injector or a peer.            | `Queue::StealingQueue`, `Scheduler::Worker` |
| **Priority at dequeue**                  | `High`, `Normal`, `Low` are checked in order. Priority is applied only when a task is first taken; an awaited continuation wakes directly on Tokio. | `Task::Priority`, `Worker::NextTask`        |
| **Cooperative Tokio workers**            | Each worker is one `tokio::spawn` task that pops a task and executes it inline. Workers are not dedicated OS threads.                               | `Scheduler::Methods::Create`, `Worker::Run` |
| **Bounded shutdown, not bounded queues** | The injector and local deques are unbounded. `Stop` waits at most 5 s per worker and abandons stragglers.                                           | `StopTimeout`, `Scheduler::Methods::Stop`   |
| **Named-queue concurrency limits**       | `SubmitTo` wraps a task so it waits for a per-name `Semaphore` permit inside the task. Only tasks submitted through `SubmitTo` are gated.           | `Scheduler::Methods::SubmitTo`              |
| **Unwind-only panic isolation**          | Task polling runs inside `catch_unwind`. This keeps a worker alive only in unwinding builds; Land's dev and release profiles use `panic = "abort"`. | `Worker::Guarded`, `Worker::Execute`        |

---

## Components

The crate root is `Configuration/Source/Library.rs`; all paths below are under `Element/Echo/Configuration/Source/`.

### 1. `Task`

- `Task::Struct { Operation, Priority }`.
- `Operation` is `Pin<Box<dyn Future<Output = ()> + Send>>`, created by `Task::Struct::Create`; the scheduler accepts any `Future<Output = ()> + Send + 'static`.
- `Task::Priority::Enum` is ordered `High`, `Normal`, `Low`; `ImplPrioritized` maps it to `Queue::Priority::Enum`.
- A task carries no execution context, creation time, metadata, cancellation token or error channel. Its output is `()`; callers that need a result use their own reply channel (as `ApplicationRunTime` does with a oneshot).

### 2. `Queue`

- `StealingQueue::Struct<TTask>` is a handle over `Arc<Share::Struct<TTask>>`.
- `Share` holds one `crossbeam_deque::Injector` per priority level, one `Vec<Stealer>` per level (one stealer per worker), and a `tokio::sync::Notify`.
- `Create` allocates one `Worker::new_fifo()` per worker per level. These FIFO deques and the injectors are unbounded.
- `Submit` pushes to the injector named by `Rank()` and calls `Notify::notify_one()`. There is no separate local-submission path.
- `Context::Steal` first loops on `Injector.steal_batch_and_pop(Local)` (retrying `Steal::Retry` immediately), then walks every peer once from a random start, skipping its own index. With one worker there is no peer to steal from.
- `Worker::NextTask` checks local `High`, steals `High`, local `Normal`, steals `Normal`, local `Low`, steals `Low`. A worker holding lower-priority local work therefore checks higher-priority injector/peer work first.

### 3. `Scheduler`

- `Builder::Struct::Create()` (and `Default`) sets the worker count to `num_cpus::get().max(2)`.
- `WithWorkerCount(n)` sets the count; `0` falls back to the CPU count, at least two.
- `WithQueue(name, Limit(n))` records a named-queue concurrency limit; `Limit(0)` is refused and not recorded. `Unlimited` and unknown names submit ungated.
- `Build()` emits `land:echo:scheduler:start` and starts the pool. It panics outside a Tokio runtime because workers use `tokio::spawn`.
- `Create` spawns one Tokio task per worker and creates one `Arc<Semaphore>` per finite named queue.
- `Submit(future, priority)` wraps the future in a task and submits it to the priority injector.
- `SubmitTo(name, future, priority)` queues a task that awaits the named queue's permit inside its own future. A waiting task therefore occupies its worker until a permit is released.
- `InWorker::Fn()` is true while executing inside an Echo worker; `ApplicationRunTime` uses it to apply nested effects inline and avoid self-stalling on the pool.
- `Stop().await` is idempotent and bounded per worker; `Drop` flips the flag, warns and wakes workers without awaiting them.

### 4. Worker loop

`Worker::Run` repeatedly calls `NextTask`. A returned task is executed inline through `RunInside` and `Guarded`, which sets the in-worker marker and catches panics at the poll boundary. When no task exists anywhere: if the stop flag is false the worker exits; otherwise it waits on `Share.Wake.notified()` for at most 5 ms and checks again. A task that never yields blocks its worker; a task awaiting I/O leaves the worker parked on that future.

---

## Data Flow

```
Submit(future, priority)
  -> Task::Struct::Create: Box::pin(future)
  -> Injector[priority].push(task)
  -> Notify::notify_one()

Worker::Run (one Tokio task per worker)
  -> NextTask:
       local High -> injector High -> peers High
       local Normal -> injector Normal -> peers Normal
       local Low -> injector Low -> peers Low
  -> Execute inline inside catch_unwind, with InWorker marker set
  -> on await: Tokio owns the continuation; Echo lane priority no longer applies
  -> idle: Notify wait up to 5 ms
```

`ApplicationRunTime::Run` off an Echo worker submits at `Priority::Normal` and awaits a oneshot. When the feature `ReactorLanes` is compiled in, the default path changes: see [Execution lanes](#execution-lanes).

---

## Audit Findings and Limits

The December 25, 2026 architecture research (`reactor-backend-research/README.md`)
audited Echo's deployment; the wave-9 static audit later reported no actionable
code gaps in Echo. The following are the verified limits to design around:

| Finding                            | Evidence and consequence                                                                                                                                                                                                                                                                                                                                    |
| :--------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Unbounded queues**               | `Queue/StealingQueue/Create.rs` uses `Injector::new()` and `Worker::new_fifo()`; `Submit.rs` pushes with no capacity check. Memory grows without bound if producers outrun workers.                                                                                                                                                                         |
| **Workers await external I/O**     | `Worker/Run.rs` executes a task inline to completion. `Mountain`'s IPC dispatcher submits every non-fast-path command to the pool, including the Cocoon-deferred path that may await a client connection for up to 3 s and a response for up to 15 s. If all workers are parked, a High-priority task waits in the injector.                                |
| **Priority is not pre-emptive**    | `NextTask` chooses priority only when dequeuing. Once a task is pending on a Tokio resource, Tokio wakes its enclosing worker task directly; the continuation is not re-queued through Echo's lanes.                                                                                                                                                        |
| **Named queues are not deployed**  | `Mountain` configures no `WithQueue` limits. Even if it did, untagged `Submit` tasks bypass them, and `SubmitTo` waiting tasks occupy workers. Named queues limit concurrency, not queue depth.                                                                                                                                                             |
| **Panic isolation is unwind-only** | `Worker/Guarded/ImplFuture.rs` catches panics per poll. `.cargo/config.toml` sets `panic = "abort"` for dev and release, so in product builds a panicking task aborts the process; only unwinding test builds demonstrate worker survival.                                                                                                                  |
| **Shutdown can abandon work**      | `StopTimeout::Const` is 5 s per worker handle. `Stop` drains queued tasks while workers cooperate, but a straggler is warned about, its handle dropped and shutdown continues. A stuck non-yielding task cannot be pre-empted.                                                                                                                              |
| **Two Tokio runtimes in process**  | `Mountain` builds its own multi-thread Tokio runtime and enters it in `Boot`; Tauri's `async_runtime` lazily creates a separate multi-thread runtime. Echo workers are spawned on Mountain's runtime. A typical async IPC call can hop from Tauri's runtime to Echo and back through a oneshot.                                                             |
| **No product benchmark**           | Echo ships no benchmark harness. The out-of-tree replica measured about 23–28% better trivial batch throughput, about 0.2–0.3 µs worse sequential p50 and about one extra allocation per job. This is directional evidence about the worker-loop shape, not a benchmark of Echo or Mountain. Do not publish throughput or latency figures as product facts. |

The research recommended removing awaiting async work from Echo's pool, keeping
the worker-loop shape for short CPU work in a typed lane, and revisiting Echo's
role after measurement. The shipped response so far is opt-in: `ReactorLanes`
and the Reactor/Proactor slices. Echo has **not** been deleted or removed from
the default path, and the research's recommendations are not a claim that the
whole backend was converted.

---

## Execution Lanes

`Mountain`'s `RunTime/Execute/ReactorLanes/` slice is compiled only with the
`ReactorLanes` Cargo feature (a leaf of `ReactorBackend`, off by default).

| Aspect           | Behavior                                                                                                                                                                                                                                       |
| :--------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lanes            | `Interactive`, `Normal`, `Background`; default permits 64, 128, 32. `LAND_REACTOR_LANES_INTERACTIVE_CAPACITY`, `_NORMAL_CAPACITY` and `_BACKGROUND_CAPACITY` override them when they parse as a positive `usize`; invalid values are ignored.  |
| Priority mapping | Echo `High`/`Normal`/`Low` and channel `High`/`Normal`/`Low` map one-to-one to `Interactive`/`Normal`/`Background`. Lane priority orders admission only; lanes carry no numeric scheduling rank.                                               |
| Submission       | `ReactorLanes::Submit::Fn` awaits a permit on the lane and returns the `JoinHandle` of a task spawned directly on Tokio. It does not clone or touch Echo's scheduler and does not box the operation.                                           |
| Nested work      | `ApplicationRunTime::Run` applies effects inline when `Echo::Scheduler::InWorker::Fn()` holds, and under `ReactorLanes` also when `ReactorLanes::InLane::Fn()` holds, so a nested effect cannot deadlock on a permit its caller already holds. |
| Default path     | Without `ReactorLanes`, `ApplicationRunTime::Run` submits the boxed effect to Echo at `Priority::Normal`. With it, the same work is admitted on the `Normal` lane and spawned directly on Tokio.                                               |
| Scope            | The feature changes the awaiting effect/IPC admission path only. Tokio remains the I/O runtime; Echo remains present for its other call sites and for default builds. It is not a separate executor.                                           |

`ReactorLanes` is not the same thing as Reactor/Proactor. The latter adds
single-owner state reactors and completion-driven operations on top of Tokio;
the lanes are a bounded admission mechanism. All of them are opt-in Cargo
features. See [Reactor](/Doc/reactor) and [ReactorBuild](/Doc/reactor-build).

---

## Usage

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

There is no `GetPerformanceMetrics`, `spawn_high`, `shutdown`, `with_queue_capacity`
or supervised-scope API in the current crate. Metrics belong to the opt-in
Reactor `Operation`/`BestEffort` modules, not Echo.

---

## Test Coverage

The crate's unit tests live under `Configuration/Source/Test/` (`NamedQueues`,
`Queue`, `Scheduler`, `Stop`, `Support`); Cargo integration targets are
`Test/Assembly.rs` and `Test/Boundary.rs`. They cover:

- priority order, low-priority non-starvation after a High burst, and a local Low batch not delaying a High injector task;
- named-queue limits: independent limits, a zero limit refused while the task still runs, priority across named queues;
- stealing from a peer but never self; one context per worker; many workers stealing every priority without losing tasks;
- a panicking task not killing its worker (unwinding test build), zero-worker fallback, `InWorker` truth inside/outside a task;
- shutdown draining queued tasks, abandoning a stuck worker after the timeout, and idempotence.

No Echo-specific test count was recorded in the wave-10 closeout; the
`cargo test -p Echo` suite was not part of the recorded verification set. The
behaviour above is read from the current source and its declared tests.

---

## Related Documentation

- [Echo overview](/Doc/echo)
- [Reactor](/Doc/reactor) - Opt-in state reactors and proactor operations
- [ReactorBuild](/Doc/reactor-build) - Gates, generated profiles and Rest's single-parse lane
- [Mountain deep dive](/Doc/deep-dive-mountain) - ApplicationRunTime and Reactor integration
- [Mountain](/Doc/mountain)
- [Architecture](/Doc/architecture)

---
title: "Development History"
section: "Development"
order: 4
description:
    "Key architectural decisions in Land's development and the reasoning behind
    each one."
---

Architectural decisions that shaped [Land](https://github.com/CodeEditorLand/Land)'s current design.
Each entry follows the same structure: the problem that prompted the decision,
the solution chosen, and why that solution was selected over alternatives. These
decisions are stable - they reflect deliberate trade-offs, not accidents.

Older entries name the scripts and component ownership of the time they record.
For current commands and ownership, read [Maintain](/Doc/maintain),
[Build Pipeline](/Doc/build-pipeline) and the entries below from 2026-12-25 to
2026-12-27.

## Bootstrap Stage Order: `RPCServer` Before `MountainConnection` ⏳

**Problem:** [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s bootstrap previously ran `MountainConnection` (Stage 3,
could take up to 45 seconds) before `RPCServer` (Stage 5, which binds port
50052). [Mountain](https://github.com/CodeEditorLand/Mountain) attempts to connect to [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC server during startup and
gives up after a 20-second budget. Because [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC server was not yet
listening when [Mountain](https://github.com/CodeEditorLand/Mountain) tried to connect, every boot ended with a connection
timeout, leaving the extension host in a broken state.

**Solution:** The bootstrap stage order was reversed - `RPCServer` now starts
and binds port 50052 before `MountainConnection` attempts to reach [Mountain](https://github.com/CodeEditorLand/Mountain). The
[Mountain](https://github.com/CodeEditorLand/Mountain)-side connection budget was also extended from 20 seconds to 30 seconds,
and the probe retry counts were reduced (10 → 3 max attempts, 15 → 5 max
attempts) to fail faster when something is genuinely wrong rather than spinning
for a long time.

**Why this solution:** The root cause was a strict ordering dependency: [Mountain](https://github.com/CodeEditorLand/Mountain)
needs [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s gRPC port to be open before it can complete its own startup
sequence. The only correct fix is to ensure the server is listening before the
client attempts to connect. Extending timeouts alone would have masked the
symptom without fixing the sequencing bug.

## Polling Replaced with Notify Primitives 🔔

**Problem:** Several boot-path components used `sleep`-based polling loops to
wait for state transitions. Examples included a 50 ms × 100-iteration loop
waiting for extensions to finish scanning, a 50 ms loop waiting for a client
connection, and a 100 ms loop waiting for a lifecycle phase. These loops added
measurable startup latency - polling at 50 ms intervals over a 5-second window
burns approximately 100 wake-ups per component, and there were more than ten
such components.

**Solution:** Every polling loop in the boot path was replaced with
`tokio::sync::Notify` or channel-drain patterns. The component that produces the
state change calls `notify_one()` or sends on a channel; the component waiting
for it calls `notified().await` or receives from the channel. No sleep is
needed.

**Why this solution:** `Notify` is zero-cost when nothing is waiting and has
microsecond latency when signaled, compared to up to one full polling interval
of latency with sleep-based polling. The change also eliminates CPU wake-ups
during idle wait periods. The first sidebar paint improved from approximately
3000 ms toward the 800 ms target as a direct result of removing these delays
from the critical boot path.

## Extension Manifest Pre-Baking 📋

**Problem:** At startup, Land scans all extension directories to build the
manifest of installed extensions. On a machine with a typical set of built-in
extensions, this live filesystem scan took approximately 1200 ms - a significant
fraction of the total boot time and one that scaled with the number of installed
extensions.

**Solution:** `Maintain/Build/Manifest/PreBake.ts` runs as a
`beforeBundleCommand` hook in [`tauri.conf.json`](https://github.com/CodeEditorLand/Mountain/tree/Current/tauri.conf.json). It walks all extension roots at
build time and writes `extensions.manifest.json` into the bundle resources
directory. At runtime, [`LoadFromCache.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ApplicationState/Internal/ExtensionScanner/LoadFromCache.rs) reads this pre-baked manifest in under
50 ms. [`ScanAndPopulateExtensions.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ApplicationState/Internal/ExtensionScanner/ScanAndPopulateExtensions.rs) tries the cache first and falls back to
the live scan only if the manifest is absent or invalid.

**Why `beforeBundleCommand` and not `Build.sh`:** The hook must fire in every
build path - direct `pnpm tauri build`, the `Build.sh` wrapper, and CI.
`Build.sh` is a convenience wrapper; placing pipeline-critical steps there means
they are silently skipped when the build is invoked directly. [`tauri.conf.json`](https://github.com/CodeEditorLand/Mountain/tree/Current/tauri.conf.json)
is the authoritative build entry point for all paths.

## TierIPC Introduced for Isolation Debugging 🔀

**Problem:** When an IPC call fails, there are two possible failure sites:
[Mountain](https://github.com/CodeEditorLand/Mountain)'s Rust handler and the [Cocoon](https://github.com/CodeEditorLand/Cocoon) Node.js shim. Without a way to route
around [Mountain](https://github.com/CodeEditorLand/Mountain), diagnosing whether a problem was in the Rust layer or the
TypeScript layer required reading both codebases simultaneously, which was slow
and error-prone.

**Solution:** The `TierIPC` environment variable was introduced with three
values:

| Value                                                              | Routing                                                                                                                                        |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Mountain`](https://github.com/CodeEditorLand/Mountain) (default) | All calls go to [Mountain](https://github.com/CodeEditorLand/Mountain)'s Tauri IPC                                                             |
| `Node`                                                             | All calls route directly to [Cocoon](https://github.com/CodeEditorLand/Cocoon) via `cocoon:request`                                            |
| `NodeDeferred`                                                     | [Mountain](https://github.com/CodeEditorLand/Mountain) first, [Cocoon](https://github.com/CodeEditorLand/Cocoon) fallback on miss or undefined |

The variable is read at
runtime by both [`Wind/Source/Service/TauriMainProcessService.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Service/TauriMainProcessService.ts) and
[`Output/Source/Service/Tauri/Main/Process/Service.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/Tauri/Main/Process/Service.ts).

**Why this solution:** A runtime-switchable routing tier lets developers isolate
the [Mountain](https://github.com/CodeEditorLand/Mountain) layer from the [Cocoon](https://github.com/CodeEditorLand/Cocoon) layer without a rebuild. Setting
`TierIPC=Node` removes [Mountain](https://github.com/CodeEditorLand/Mountain) from the IPC path entirely, making it
straightforward to determine which layer owns a failure. `NodeDeferred` supports
the incremental migration path where [Mountain](https://github.com/CodeEditorLand/Mountain) handles some commands and [Cocoon](https://github.com/CodeEditorLand/Cocoon)
handles the rest.

## `console.*` Replaced in [Cocoon](https://github.com/CodeEditorLand/Cocoon) Production Code 🖥️

**Problem:** [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s production bundle is compiled by esbuild with
`drop: ["console"]` set in the build configuration. This option removes all
`console.*` calls from the output bundle - which is correct behavior for
production, since console output in a bundled Node.js process has no subscriber.
However, when developer-facing diagnostic calls used `console.log`, they were
silently dropped in production builds, making runtime failures invisible.

**Solution:** All `console.log`, `console.warn`, and `console.error` calls in
[Cocoon](https://github.com/CodeEditorLand/Cocoon)'s production source were replaced with either `CocoonDevLog` (which
routes through [Mountain](https://github.com/CodeEditorLand/Mountain)'s tagged dev log and respects the `Trace` filter) or
`process.stdout.write` / `process.stderr.write` (which survive esbuild's
`drop:["console"]` and are always emitted). Over 300 call sites across the
extension host, gRPC server, module interceptor, and Mountain client were
updated.

**Why this solution:** `process.stdout.write` is not affected by esbuild's
`console` drop because it is not a member of the `console` object.
`CocoonDevLog` is the preferred path for tagged diagnostic output because it
integrates with the `Trace` filter system, allowing operators to enable or
disable specific log categories without a rebuild. Using `console.*` in
production [Cocoon](https://github.com/CodeEditorLand/Cocoon) code is now a linting error.

## [`Effect-TS`](https://effect.website) Runtime Decoupled from Bootstrap ⚡

**Problem:** [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s bootstrap and several [Wind](https://github.com/CodeEditorLand/Wind) service layers were tightly
coupled to the [`Effect-TS`](https://effect.website) runtime. `Bootstrap.ts` called `NodeRuntime.runMain`,
which required a fully constructed Effect layer graph before any service could
start. [Wind](https://github.com/CodeEditorLand/Wind) service files used `Layer.effect` to wire dependencies, which
deferred initialization until the runtime was ready. The coupling caused
unnecessary startup overhead and made incremental migration of individual
services difficult.

**Solution:** [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s bootstrap was rewritten to use plain `async`/`await`
instead of `NodeRuntime.runMain`. Each bootstrap stage is now a standalone
`async` function called in sequence. [Wind](https://github.com/CodeEditorLand/Wind) service files were migrated from
`Layer.effect` to `Layer.succeed` where appropriate, and the filesystem service
provider was updated to call `TauriInvoke` directly rather than going through a
managed runtime. An eager [`ManagedRuntime`](https://effect.website) is used for the remaining Effect
services.

**Why this solution:** Decoupling the bootstrap from the [`Effect-TS`](https://effect.website) runtime
reduces the startup critical path and makes the sequence of initialization steps
explicit and auditable in plain TypeScript. It also eliminates the constraint
that every service must be expressed as an Effect layer before the system can
start, which is important for incremental migration of services that are
straightforward `async` functions with no algebraic effect requirements.

## VS Code API Coverage 📊

**Summary:** Weighted VS Code API coverage reached approximately 88% by
mid-2026. Per-surface coverage at that milestone:

| API Surface             | Coverage |
| ----------------------- | -------- |
| TextEditor object       | 95%      |
| Workspace API           | 96%      |
| SCM (source control)    | 95%      |
| Window API              | 95%      |
| LSP / Language features | 95%      |
| Overall weighted        | ~88%     |

The largest remaining gaps at this point were the OAuth authentication backend
(no live OAuth flow), `registerWebviewPanelSerializer` (panel state not restored
across reloads), and debug server/pipe adapters for configuration types beyond
`executable`. The ~88% figure is the mid-2026 milestone this entry records, not
the current measured state; the later coverage reading and its scope are in
[Coverage](/Doc/coverage).

## Opt-In Reactor/Proactor Core and Shared Substrate (2026-12-25 to 2026-12-27)

**Problem:** Mountain's state was spread across many independently locked maps
and shared values, and the Rust backend needed a way to test state ownership,
typed command routing, bounded backpressure and completion-driven work without
turning the whole application into one global reactor or replacing Tokio.

**Solution:** A domain-neutral `Substrate/Reactor` crate landed with bounded
rings, byte-budgeted ports, a coalescing latest-value cell, generational request
slabs, state-reactor and proactor actors, an operation runtime, a typed shape
codec, capability/coverage/routing/best-effort layers, schema and conformance
primitives, and a JoinSet-based supervisor. Mountain integrated these behind
opt-in Cargo features: `ReactorBackend` enables 43 `Reactor*` leaves (42 runtime
slices plus the build-only `ReactorBuild`), and none is in the default feature
set. The 48 base generated profiles remain non-Reactor; each has a separate
`-reactor` variation. `LAND_REACTOR_BUILD` is a different axis: a build-cache
and timing switch that is enabled by default and compiles no Reactor gate.

**Why this solution:** Tokio remains the shared I/O runtime. Per-aggregate
reactors own one state boundary; proactors own in-flight operations; unrelated
aggregates do not queue behind one mailbox. Keeping the legacy paths intact
while a slice is off lets each feature be checked independently. The trade-off
is that the implementation is broad but still opt-in: the Reactor gates are not
the default runtime, there is no Reactor release build or live Tauri smoke, and
panic-restart supervision relies on unwinding even though product dev/release
profiles set `panic = "abort"`. Recorded wave-10 runs reported 120 passing
Reactor Round tests, 400 Mountain Reactor-filtered tests, and a conformance
artifact of 61 suites / 2,645 passing checks / 305 exact surfaces out of 2,327
certificates. The full Mountain suite with `ReactorBackend` reported 1,033
passed and six known platform failures. Those are dated test snapshots, not a
claim of complete VS Code behavioural parity.

## Generated Route Profiles, Maintain CLI and Bounded Caches (2026-12-25 to 2026-12-27)

**Problem:** Route selection, environment overlays, Cargo compiler settings and
build aliases were spread across shell wrappers and hand-maintained tables.
Enabling incremental compilation and build caches globally then grew
regenerable build state to tens of gigabytes.

**Solution:** Maintain became the single PascalCase CLI for build, run, manual,
icon, codegen and eliminate operations. `Maintain Codegen Profiles` emits the
per-route Cargo configs, pairings and aliases from `.config/land/profiles.toml`
and the live route tables: 48 base route profiles expand to 96 generated builds
(48 base plus 48 `-reactor` variations), with 96 profile TOMLs, 96 pairings and
192 Cargo aliases. The catalog has 23 presets, 10 shell variants, six flavor
entries (`Default`, `RustOnly`, `NodeFirst`, `Full`, `Bundled`, `Reactor`) and
seven icon variants. `Maintain Manual` generates the build manual from those
live tables. Incrementality was bounded to workspace dev crates; dependencies
and release builds do not write incremental state, Turborepo retention is capped
at 7 days / 4 GB, and the content-addressed Reactor caches have explicit entry,
age and byte limits.

**Why this solution:** Maintain still owns resolution and non-Rust pipeline
stages, Cargo owns compiler profiles and real Cargo features, and generated
aliases make a Rust-only check reproducible without pretending to package the
application. The route/tier runtime override path remains for one-off routing
experiments. CI workflows for Rust, JavaScript and Python were added during this
work and then removed at the maintainer's request; only `Auto.yml`, `GitHub.yml`
and `Dependabot.yml` remain. Local `FormatCheck`, `MatrixCheck`, `TypeCheck` and
`Test` scripts are therefore the available checks, not a GitHub gate. A
`production-server-node` build was completed and smoke-tested for loopback
startup and static serving on 2026-12-26; that is not an interactive end-to-end
test, and no public installer or current release package followed from it.

## Seventeen Elements: Exchange and Water In, Output Retired (2026-12-22 to 2026-12-27)

**Problem:** The Element set changed while the Site still published the earlier
sixteen-card wall. Output was removed from the Element submodule on
2026-12-22, Exchange and Water were added, and Rest took ownership of the
compiled VS Code tree. The Land Cargo workspace also grew beyond its Element
crates into a shared Substrate layer.

**Solution:** The current Element checkout declares 17 Elements: thirteen Rust
crates (Air, Cache, Common, Echo, Exchange, Grove, Maintain, Mist, Mountain,
Rest, SideCar, Vine and Water) and four TypeScript packages (Cocoon, Sky, Wind
and Worker). The Cargo workspace lists 63 member paths: 25 under `Substrate/`
and 38 under `Element/`, including subcrates. Exchange is the Element-agnostic
construction/export plane; Water owns the parity ledgers, generator and live
probe. The Site's wall, records, progress counts and docs now carry those 17
and keep Output only as a retired record.

**Why this solution:** The published architecture should describe the tree a
reader can check out. Exchange and Water are real Elements with their own
source, manifests and verification; hiding them would leave the catalogs and
coverage ledgers without an owner. The 2026-12-27 checkout has the Element
submodule ahead of the gitlink recorded in Land root HEAD, so the Site states
the current checkout and does not claim those newer submodule pins are already
published from root HEAD.

---
title: "Substrate: Shared Rust Foundations"
navTitle: "Substrate"
section: "Deep Dive"
order: 16
description:
    "The domain-neutral Rust crates under Land/Substrate that every Element builds
    on: all 25 workspace members grouped by purpose, how Reactor, Eliminate and
    Store relate, and why these shared foundations sit apart from the 17 Elements."
---

<a id="substrate-shared-foundations"></a>

Beneath Land's Element crates is a shared layer called **Substrate**: a family of
domain-neutral Rust libraries that any Element may depend on. This page lists
the current workspace members, groups them by the job their own manifests and
library contracts state, and explains the boundary between Substrate, the 17
Elements, and build-side crates such as Reactor and Eliminate.

The root `Land/Cargo.toml` lists **25 Substrate workspace members** at the
2026-12-27 refresh: **24 top-level crates** plus the nested `Factory/Lexeme`
proc-macro crate. The count is read from the workspace `members` list.
`Substrate/README.md` still carries an older 23-crate list that predates
Reactor; the manifest and the crate sources are authoritative here.

## Why a Shared Substrate Exists

The shared layer exists so that Elements do not reimplement the same
mechanisms or depend on one another. The rules stated in `Substrate/README.md`
are deliberately strict:

- **Domain-neutral APIs.** Substrate libraries carry no Tauri dependency, and
  Element, Store, product and author names stay out of their APIs. A crate is
  filed by what it does for the tree, not by which Element first needed it.
- **Dependencies stay where they belong.** `redb` stays in `Store` and
  `Tabular`; OXC parsing stays in `Eliminate`, `Style` and `Syntactic`;
  `Hosted` owns the shared filesystem, JSON, digest and Rust-source helpers.
- **Elements depend on Substrate and store facts, never on another Element.**
  The dependency edge points downward to shared libraries or sideways to the
  store's facts, not from one product crate into a sibling product crate.
- **Extraction is earned on a second consumer.** A substrate is extracted when
  a second consumer needs the mechanism, with a behavioural or byte-identical
  gate that proves the extraction preserved what it replaced.

The result is a small set of libraries with narrow contracts: some own
vocabulary, some own a parser or a build gate, and only a few own runtime
state. Reactor is the newest member of that family; it is described below and
in [Reactor and Proactor Cores](/Doc/reactor).

## The 25 Workspace Members

Paths are relative to the Land root. Purposes are compressed from each crate's
`Cargo.toml` description and the contract header of its library root
(`Source/Library.rs`); no purpose is inferred where the crate does not state
one.

### Foundations and shared vocabulary

| Crate        | Workspace path         | Stated purpose                                                                                                   |
| :----------- | :--------------------- | :--------------------------------------------------------------------------------------------------------------- |
| `Kernel`     | `Substrate/Kernel`     | The common library below every substrate: digests, fixpoint, lenses and refusals.                                |
| `Composite`  | `Substrate/Composite`  | The pure material layer: digests, canonical text and coordinates, with no I/O, product names or Element imports. |
| `Evidential` | `Substrate/Evidential` | The one record vocabulary and tab-joined line format shared below every Element.                                 |
| `Hosted`     | `Substrate/Hosted`     | Filesystem, JSON, digest and Rust-source helpers shared by every crate.                                          |
| `Identity`   | `Substrate/Identity`   | The build identity a compilation can prove and emit as directives.                                               |

### Language, source and schema tooling

| Crate        | Workspace path             | Stated purpose                                                                                                        |
| :----------- | :------------------------- | :-------------------------------------------------------------------------------------------------------------------- |
| `Lexical`    | `Substrate/Lexical`        | The definition compiler for the shape language.                                                                       |
| `Factory`    | `Substrate/Factory`        | The domain-neutral lexeme language, expander and source-tree builder.                                                 |
| `Lexeme`     | `Substrate/Factory/Lexeme` | The in-memory proc-macro face of Factory; expands the shared lexicon through Factory/Lexical.                         |
| `Syntactic`  | `Substrate/Syntactic`      | One source file, one summary: OXC for TypeScript and `syn` for Rust, returning declarations and imports in one shape. |
| `Style`      | `Substrate/Style`          | Canonical TypeScript formatting rules shared by `dum Format` and emitters.                                            |
| `Eliminate`  | `Substrate/Eliminate`      | Inline single-use Rust and TypeScript bindings in source text.                                                        |
| `Tabular`    | `Substrate/Tabular`        | The record-table substrate: row draining, parsing, filtering and sorting.                                             |
| `Projective` | `Substrate/Projective`     | Committed projection files and their digest gate.                                                                     |
| `Fact`       | `Substrate/Fact`           | Derived facts as Rust realisations, expanded from the store's `Service` table.                                        |

### Composition, build contracts and scheduling

| Crate           | Workspace path            | Stated purpose                                                                                                                                    |
| :-------------- | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Compositional` | `Substrate/Compositional` | The typed regime, cfg, build, environment and composition-graph vocabulary.                                                                       |
| `Connective`    | `Substrate/Connective`    | A retired facade over the composition graph: it re-exports nothing, and callers name `Compositional` and `Operational` directly.                  |
| `Constructive`  | `Substrate/Constructive`  | The build invariants the build system itself must satisfy, declared as gated records.                                                             |
| `Rail`          | `Substrate/Rail`          | Capability-gated items over the `Connective` cfg flags: `Rail::when` and `Rail::unless` expand to `cfg` gates.                                    |
| `Reactive`      | `Substrate/Reactive`      | Pure reactive scheduling primitives: schedule parsing and UTC arithmetic, with no store, I/O or external time crate.                              |
| `Operational`   | `Substrate/Operational`   | The invocation context and pure operation substrate: activation vocabulary, pure reducers, sealing helpers and the safe-schema-change allow-list. |

### State, storage, telemetry and execution

| Crate     | Workspace path      | Stated purpose                                                                                                                                                                                                                                                                     |
| :-------- | :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Store`   | `Substrate/Store`   | The store's schema and the readiness records every Element polls with; polls are read-only, and `Claim`/`Need`/`Publish`/`Ask` are the agreed records.                                                                                                                             |
| `Spatial` | `Substrate/Spatial` | Pure spatial address algebra over S2 `u64` keys: cell, reflow and query helpers, with no store or external S2 crate.                                                                                                                                                               |
| `Pulse`   | `Substrate/Pulse`   | The development telemetry ring and its pure capture face.                                                                                                                                                                                                                          |
| `Console` | `Substrate/Console` | The shared Console telemetry capability every Element reaches through one path.                                                                                                                                                                                                    |
| `Reactor` | `Substrate/Reactor` | The domain-neutral Reactor substrate: bounded rings and ports, latest-value cells, actor and proactor runners, a generational request slab, a scratch arena, an operation runtime, and routing, schema, coverage, conformance, capability, best-effort and typed-shape primitives. |

## Substrate Is Not the Element Layer

The Element checkout holds **17 Elements**: Air, Cache, Cocoon, Common, Echo,
Exchange, Grove, Maintain, Mist, Mountain, Rest, SideCar, Sky, Vine, Water,
Wind and Worker. They are the product-facing repositories. Substrate is the
shared library layer beneath them, so the two lists overlap in the workspace but
are not the same set:

- The Cargo workspace lists **38 Element members**: 13 top-level Rust Element
  crates — `Air`, `Cache`, `Common`, `Echo`, `Exchange`, `Grove`, `Maintain`,
  `Mist`, `Mountain`, `Rest`, `SideCar`, `Vine` and `Water` — plus **25
  subcrates**. The subcrates are `Maintain/Grammar`, `Maintain/Intake`,
  `Mountain/Lower`, and 22 crates under `Element/Water/*` (including the two
  examples under `Element/Water/Example/`).
- **Exchange and Water are Elements**, not Substrate crates. Both are Rust
  workspace members, and Water is the parent of its many workspace subcrates.
  See [Exchange](/Doc/exchange) and [Water](/Doc/water).
- **Reactor is a Substrate crate**, not an Element. It is one library at
  `Substrate/Reactor`; Mountain is an Element that may depend on it through
  opt-in Cargo features. Enabling those features does not turn Reactor into a
  product layer.
- Other Elements such as Cocoon, Sky, Wind and Worker are Element repositories
  outside the Cargo workspace; they are not Substrate crates either.

The workspace therefore has 63 members in total at HEAD: 25 Substrate members
and 38 Element members. The shared Substrate layer is what those Element crates
are allowed to build on; the [Element dependency map](/Doc/element-dependency-map)
records the edges between Elements, and [Architecture](/Doc/architecture)
describes the processes those crates compose.

## How Reactor, Eliminate and Store Relate

These three names are easy to confuse because they sit at different layers and
"Reactor" is used for both a runtime crate and a set of build caches.

**Reactor is an in-process runtime substrate.** `Substrate/Reactor` depends on
`bumpalo`, `serde_json`, `slotmap` and `tokio`. It does not depend on `Store`,
`Eliminate` or any Element. Its actors, ports, rings, request slab and operation
runtime live in process memory, are non-durable, and have capacities fixed at
construction. Mountain declares `Reactor` as an optional dependency and exposes
44 `Reactor*` features — the `ReactorBackend` umbrella plus 43 leaves — all off
by default. `RestReactorBuild` is a separate Rest Cargo feature for Rest's
single-parse AST rebase path, not part of Mountain's umbrella. See
[Reactor and Proactor Cores](/Doc/reactor).

**Store owns persistence and readiness.** `Substrate/Store` defines the store's
schema and the readiness records every Element polls with; the `redb` storage
engine stays in `Store` and `Tabular`. `Fact` expands the store's `Service`
table into derived Rust facts. Reactor does not replace Store: its
`RequestSlab` is an in-memory generational correlation table, not a durable
request store, and its operation outcomes are delivered to callers and a
proactor rather than persisted by the runtime.

**Eliminate is a build-time source transformer.** `Substrate/Eliminate` inlines
single-use Rust and TypeScript bindings in source text. It is not an Element
and not part of the Reactor runtime dependency graph. It does own a
content-addressed emit cache gated by the build-system environment variable
`LAND_REACTOR_BUILD`, alongside Rest and Maintain build caches. That cache and
the stage timings share the "Reactor build" name because they belong to the
build pipeline, but they are independent of the `Reactor` runtime crate:
`LAND_REACTOR_BUILD` is on by default for caches and timings and enables no
`Reactor*` Cargo gate. [Building with Reactor](/Doc/reactor-build) documents the
defaults and how to opt out.

In short: **Store** is the shared persistence and readiness vocabulary,
**Eliminate** is shared source-rewriting tooling used at build time, and
**Reactor** is the opt-in shared execution substrate used by Mountain's gated
slices. `Kernel` is the common bottom library, `Hosted` supplies the shared
filesystem and Rust-source helpers they build on, and the remaining crates own
composition, parsing, formatting, scheduling and record vocabulary.

## Sources and Verification

This page was verified during the 2026-12-27 refresh against:

- `Land/Cargo.toml` — the workspace `members` list (25 Substrate, 38 Element, 63
  total), workspace dependencies and crate paths.
- Each `Land/Substrate/<crate>/Cargo.toml` — package names and descriptions.
- Each crate's library root (`Source/Library.rs`) — the contract and limits
  headers quoted in the purpose tables.
- `Land/Substrate/README.md` — the shared-layer rules; its 23-crate count is
  older than the Reactor addition and is superseded by the root manifest.
- `Land/Substrate/Reactor/Cargo.toml` and `Land/Element/Mountain/Cargo.toml` —
  the runtime dependency set and the opt-in feature gates.

## Related Reading

- [Reactor and Proactor Cores](/Doc/reactor) — the Reactor/Proactor design,
  implemented primitives, evidence and limits.
- [Building with Reactor](/Doc/reactor-build) — selecting the cores through
  flavors, features, profiles and aliases, and the cache defaults.
- [Architecture](/Doc/architecture) — the process model and component map.
- [Element Dependency Map](/Doc/element-dependency-map) — how the Elements
  depend on shared crates and on each other's facts.
- [Exchange](/Doc/exchange) and [Water](/Doc/water) — two of the current
  Element repositories that are also Rust workspace members.

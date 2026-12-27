---
title: "Water"
section: "Elements"
order: 16
description:
    "Water is Land's VS Code parity ledger and probe: it maps declared API
    surfaces to generated tiles, observes a live run, and reconciles the gap
    into durable, deterministic ledgers."
---

<a id="water-parity-ledger"></a>

[Water](https://github.com/CodeEditorLand/Water) is the Splash repository and
probe for Land. It turns VS Code compatibility from a guessed percentage into a
ledger: what the workbench declares, what generation emitted, what a live run
actually observed, and what is still missing.

Water is one of the **17 Elements** in the current Element checkout. It is a
Rust library (`LibraryWater`) and binary (`Water`) with a set of focused
subcrates. Output is no longer an Element; Rest owns the compiled VS Code tree.

## The problem Water answers

The VS Code workbench declares thousands of API surfaces across `vscode.d.ts`,
`extHost.protocol.ts` and provider registries. Mountain implements a
hand-written subset, while generated tables and runtime observations describe
further surfaces. Without one ledger those views drift and parity is guessed.

Water models the editor's communication fabric as a technology-agnostic graph,
keeps units of work as durable file-backed rows, and drives a two-way loop
between the declaration and a running editor.

| Direction | What Water does                                                                                                                                                        |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forward   | Parses the VS Code schema, derives the FeatureSurface map, maps schema surfaces to tiles, and emits Mountain's `Configuration/Generated/Water/` tree.                  |
| Reverse   | Attaches a probe addon to a live VS Code server, records surface calls in Rust memory, drains events, normalizes them against the schema and classifies replay parity. |
| Reconcile | Computes the declared / emitted / observed / gap ledger and runs the pipeline toward a digest-stable fixpoint.                                                         |

This is a measurement system. An emitted tile or an observed call is evidence
about one path; it is not a promise that every extension using that API behaves
identically. The [Coverage](/Doc/coverage) and [Compatibility](/Compatibility)
pages keep that distinction explicit.

## What Water owns

Water owns these ledgers and artifacts:

- `Target/Coverage.json` - declared, emitted, observed and gap coverage.
- `Target/Policy.json` - deterministic AST call-fact classification.
- `Target/Unobservable.json` - optional witnesses for surfaces that cannot be
  observed.
- `Target/RouteState.json` - promotions, demotions and promoted ProductTile
  rows.
- `Target/Replay.json` and `Target/Parity.json` - recorded replay and parity
  classification, with receipts under `Target/receipts/`.
- `Research/Keys/Keys.json` and the `Research/Keys` crate.

Water may read parsed ledgers and observations. It never writes Mountain's
`Source/**` or keeps a local classification there. Generated Rust and JSON
tables go to Mountain's generated tree; the shared `Store` families hold the
durable rows.

## The pipeline

The forward pass starts with the schema facade. Water re-exports Rest's
`Rest::Schema` parser for `languageFeatures.ts`, `extHost.api.impl.ts`,
`vscode.d.ts` and `extHost.protocol.ts`. It maps surfaces, classifies them and
emits the generated Mountain tree, including `Contract`, `Surfaces` plus
`NATIVE`, `Module`, `Matrix`, per-surface tables, `RPC` and `Route`.

The reverse pass is a live probe. The `Shock` stage resolves, connects and
attaches to the editor's inspector, installs the probe, drains recorded calls
and switches between observations. `Harness` orchestrates a live VS Code server
with isolated environments, server cache, inspector ports, activation, drain,
store merge/export and process-group cleanup. `Reverse` normalizes observed
calls against the schema and produces stubs; `Parity` classifies the replay.

The reconciliation pass writes deterministic, sorted and deduplicated ledgers.
`Water Emit` writes stable artifacts and `Water Emit --Check` verifies them. The
route partition is recorded in `Target/Coverage.json`; parity receipts record
the comparison metadata so a reading can be traced to the run that produced it.

## Subcrates and boundaries

Water's workspace is split by responsibility rather than one monolithic crate.
The current Cargo workspace lists these Water members:

`Addon`, `Compile`, `Core`, `Coverage`, `Emit`, `Environment`, `Events`,
`Example/Passthrough`, `Example/Record`, `Extension`, `Flow`, `Harness`, `Map`,
`Node`, `Parity`, `Policy`, `Reverse`, `Schema`, `Script`, `Shock`, `Surface`
and `Typecheck`.

Some of the boundaries are worth stating plainly:

- `SurfaceTree::Elements::Fn()` returns an empty list. Mountain's generated tree
  is the output; Water does not emit a shared `SurfaceTable.ts` or `Module.ts`.
- The policy ledger is deterministic AST call-fact classification. It is not a
  runtime trace; the replay and parity receipts are separate evidence.
- The forward map uses exact rows, not fuzzy matching. A surface the map cannot
  name exactly stays a gap rather than being guessed into a tile.
- The live harness is bounded to the orchestration it can perform: environment
  setup, attach, activation, drain and cleanup. It does not claim every editor
  flow or extension is observable.
- The ledger reports gaps explicitly. A gap is a useful result; hiding it would
  defeat the purpose of the probe.

## Commands and verification

From `Land/` in the current checkout:

```bash
cargo test -p Water
cargo test -p Core
cargo test -p Coverage
cargo test -p Flow
cargo test -p Policy
```

`Water Emit` writes the stable artifacts and `Water Emit --Check` checks that
the checked-in output still matches its sources. The README carries the full
verb and flag reference; the commands here are the verification entry points it
names.

## Reading Water correctly

Water's ledgers are stronger evidence than an unsourced compatibility
percentage, and they still have a scope. A declared surface is not an
implemented one; an emitted table is not a live observation; a live observation
covers the path the probe exercised. When this site prints a compatibility
figure or a gap, the dated matrix and the ledger that produced it are the
sources to read together.

## Related

- [Architecture](/Doc/architecture) - where Water sits among the 17 Elements.
- [Exchange](/Doc/exchange) - the export and generation catalog Water's dialects
  participate in.
- [Rest](/Doc/rest) - schema parser and compiled VS Code tree owner.
- [Coverage](/Doc/coverage) - the site's coverage reference.
- [Compatibility](/Compatibility) - the dated compatibility reading.

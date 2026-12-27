---
title: "Exchange"
section: "Elements"
order: 15
description:
    "Exchange is Land's Element-agnostic construction and export plane: it
    reads declared capabilities, projects their records, resolves requirements
    and publishes the catalog without importing another Element."
---

<a id="exchange-construction-export-plane"></a>

[Exchange](https://github.com/CodeEditorLand/Exchange) is the
Element-agnostic construction and export plane for Land. It turns the
declarations an Element already carries into a shared, queryable catalog. It
does not import another Element's crate, link the runtime protocol, or touch
the compiled VS Code tree.

In the current source tree Land has **17 Elements**. Exchange is one of them;
Output is no longer an Element. Rest owns the compiled VS Code output.

## What Exchange reads and writes

Exchange scans each Element's `Element_Assembly!` declaration as source with
`syn`. It projects the declaration into
`Composite::Vocabulary::Export::Export::Struct` records under the Element's
`<element>.assembly` dialect, matches each `Requires` against the keys declared
by `Provides`, and publishes the result into the shared
`Store::Interface::Export` and `Store::Interface::Dialect` families.

The projection is deliberately declaration-level. Exchange reports what an
Element says it provides and requires; it does not treat a declared edge as a
measured call, and it does not decide ownership or lifecycle.

## The current catalog

The counts below are the ones pinned by Exchange's generated catalog and tests
in the current Element checkout. They are a snapshot, not permanent constants:
change an assembly or dialect and regenerate the catalog.

| Measure                                    | Current reading                                                                                 |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Elements in Land                           | 17                                                                                              |
| Elements declaring an assembly             | 12: Air, Cache, Common, Echo, Exchange, Grove, Maintain, Mist, Mountain, Rest, SideCar and Vine |
| Elements projected through custom dialects | 5: Cocoon, Sky, Water, Wind and Worker                                                          |
| Dialects                                   | 19: 12 assembly dialects plus 7 custom dialects                                                 |
| Capability records                         | 13                                                                                              |
| Material records                           | 79, carrying 92 assembly exports                                                                |
| Dialect operation records                  | 18, carrying 110 exports in total                                                               |
| Unresolved requirements                    | 35 across the host keys `clock`, `filesystem` and `socket`                                      |

Common's assembly lives at
`Element/Common/Configuration/Source/Runtime/Assembly.rs`. The custom dialects
are `rest.schema`, `common.contract`, `water.parity`, `cocoon.ext-host`,
`sky.workbench`, `wind.ui` and `worker.task`.

Unresolved requirements are printed rather than hidden. A missing provider is a
gap in the current declaration graph, not a reason to drop the row.

## Generated catalogs

Exchange owns two deterministic JSON artifacts:

- `Configuration/Generated/Catalog.json` records the capability, material and
  dialect rows above. `Exchange Catalog --Root <Land>` rewrites it only when the
  rendered bytes differ.
- `Configuration/Generated/Generation.json` is projected from
  `Element/Maintain/Model/Generation.json`. Maintain owns the generation
  registry; Exchange validates it against its scan and emits the owner,
  generator and output rows.

The generation projection currently covers four owners (Common, Exchange,
Maintain and Water), 31 generators, 87 outputs and five owner dialects. Output
rows are classified as 4 `Registered`, 1 `Migrated`, 26 `Legacy` and 0
`Retired`. Validation refuses duplicate owners or generators, unknown owners or
statuses, sources outside an owner root, malformed output paths and unallowlisted
overlaps.

## CLI

Exchange exposes ten PascalCase verbs; lowercase spellings are refused. A bare
`Exchange` invocation runs `Summary`.

| Verb         | What it does                                                                     |
| ------------ | -------------------------------------------------------------------------------- |
| `Scan`       | List every Element assembly found under the root.                                |
| `Project`    | Project assemblies and custom dialects into export records and print the counts. |
| `Dialects`   | List every assembly and custom dialect and its operations.                       |
| `Atlas`      | Ingest the tree into the nested atlas and print node count, depth and digest.    |
| `Recurse`    | Reverse-project one proposal or every proposal under the root.                   |
| `Resolve`    | Match `Requires` against `Provides` and print links and misses.                  |
| `Publish`    | Scan, project, check and publish to a Knowledge store.                           |
| `Catalog`    | Write `Configuration/Generated/Catalog.json` when it changes.                    |
| `Generation` | Validate and write `Configuration/Generated/Generation.json`.                    |
| `Summary`    | Print the combined counts and unresolved keys.                                   |

```bash
Exchange Summary --Root <Land>
Exchange Dialects --Root <Land>
Exchange Resolve --Root <Land>
Exchange Catalog --Root <Land>
Exchange Generation --Root <Land>
```

`--Root` defaults to the current directory. `Publish` defaults its store to
`<Root>/Target/Knowledge.redb`. `Catalog` and `Generation` are the only verbs
that write JSON artifacts; the rest print human-readable lines.

## Proposals and the atlas

The atlas walks `Element`, `Substrate`, `Container`, `Documentation`, `Model`,
`Require`, `Script` and `Generated`, skipping hidden directories and generated
or vendored trees such as `Target`, `node_modules`, `Dependency` and `.git`. A
Rust or TypeScript parse failure keeps the file node and skips its declarations,
so an unparseable file remains visible in the atlas rather than disappearing.

`Exchange Recurse` reverse-projects a proposal against the current dialect
catalog, exports, Store families and Element atlas nodes. It reports placement
(`keep-local`, `substrate`, `element`, `store-family`, `mlir-guard`,
`state-machine` or `mlir-component`), reuse, overlap, conflict, additions,
unresolved items, impact and generated checks. Decisions and lifecycle routing
stay outside Exchange.

## Limits

- Assembly declarations are read from
  `Element/<Name>/Configuration/Source/Assembly.rs` or the `Runtime/Assembly.rs`
  variant. The TypeScript payload parser accepts only double-quoted
  `EXPORTS` constants or a default re-export whose leaf holds one; template
  literals and escapes are not accepted.
- An operation without an `EXPORTS` record projects with empty inputs, outputs,
  requires and provides. There is no per-operation schema or version.
- The resolver treats each provided key as a global capability. Versioned
  compatibility and host-level providers are outside this layer.
- `Recurse` reads catalogs, exports, Store families and atlas nodes rather than
  the complete file and declaration atlas.
- Exchange carries no telemetry code, does not link Vine and has no compiled
  output ownership. Rest owns the compiled tree.

## Verification

From `Land/` in the current checkout:

```bash
cargo test -p Exchange --offline
```

The README records 61 test files across seven targets: `Assembly`, `CLI`,
`Exchange`, `GeneratedChecks`, `Atlas`, `Recurse` and `Proposals`. The generated
catalog and generation summaries have dedicated drift tests; after changing an
assembly, dialect or requirement edge, regenerate the affected artifact and
update the pinned counts with it.

## Related

- [Architecture](/Doc/architecture) - where Exchange sits among the 17 Elements.
- [Water](/Doc/water) - the parity ledger and generation/probing pipeline.
- [Maintain](/Doc/maintain) - owner of the generation registry and build CLI.
- [Rest](/Doc/rest) - owner of the compiled VS Code tree.

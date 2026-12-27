---
title: "Cache"
section: "Elements"
order: 11
description:
    "Cache is a process-wide Rust library that gives the editor two independent,
    optional caches - memory-mapped static assets and canonical file paths - so
    work already done is not done a second time."
---

<a id="cache-process-wide-caching-primitives"></a>

[`Cache`](https://github.com/CodeEditorLand/Cache) is one of the seventeen Elements, and it is a
process-wide library rather than a process. It remembers work the editor has already done;
it never changes what an operation returns, only how long the operation takes.

- Two independent caches: static assets through `memmap2`, canonical file paths through
  `moka`
- Both purely additive - with either or both disabled every call still returns the right
  answer, only slower
- Bounded staleness: a path entry lives 60 seconds after its last use, so an external
  rename converges within a minute
- The asset cache is bounded by mapped bytes: least-recently-used entries are evicted when
  the total exceeds `LAND_ASSET_CACHE_MAX_BYTES` (default 256 MiB)

---

## Overview 📋

The first cache holds **static assets** - the `JavaScript`, `CSS` and font files that make
up the interface. When the webview asks for one of them, `Cache` does not read the file
from disk, allocate a buffer and copy the bytes in; it hands back a borrowed slice of a
`memmap2` region the operating system already keeps in memory. It also finds a
pre-compressed `.br` sibling beside the file, so a client that accepts Brotli is served the
smaller bytes without anything being compressed on the fly.

The second cache holds **file paths**. Resolving a relative or symlinked path to its
canonical absolute form is a filesystem call, and startup makes the same one dozens of
times - extension manifests, `JavaScript` imports, git scope checks. `Cache` keeps each
answer in a `moka` hash table for 60 seconds after its last use, so the second ask is a
lookup rather than a syscall.

| Attribute    | Value                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Language     | `Rust` (edition 2024)                                                                                                        |
| Crate type   | Library, `publish = false`                                                                                                   |
| Crate root   | `Configuration/Source/Library.rs`                                                                                            |
| Dependencies | `Common`, `Composite`, `Compositional`, `Lexeme`, `Store`, `bbtree`, `dunce`, `log`, `memmap2`, `moka`, `once_cell`, `tokio` |
| Consumed by  | [`Mountain`](/Doc/mountain) - the only Element manifest that declares `Cache`                                                |

---

## Key Features ⚙️

**Memory-Mapped Asset Cache** - `AssetMemoryMap` is a process-wide
`RwLock<BBTreeMap<PathBuf, Arc<Entry::Struct>>>` behind a `OnceLock`. Each entry holds the
bytes as a memory-mapped region, the MIME type guessed from the extension, the file size, an
optional pre-compressed Brotli sibling and a weak `ETag` derived from mtime and size. A hit
bumps a monotonic use tick; insertion runs under one write lock and evicts least-recently-used
entries when the mapped bytes (main mapping plus Brotli sibling) exceed the budget. The
`vscode-file` scheme handler in Mountain looks assets up here.

**Automatic Brotli Handling** - when a file is first loaded, `Cache` checks whether a `.br`
sibling exists next to it (those are pre-baked by [`Maintain`](/Doc/maintain)). If one is
found it is loaded alongside the original, and a request carrying `Accept-Encoding: br` is
answered with the compressed bytes directly.

**Canonical Path Cache** - the path cache is a `moka` map from lexical input path to
`Result<PathBuf, Failure::Struct>`: it remembers both resolved paths and failures, with a
capacity of 8 192 entries and a 60-second `time_to_idle` reset on access. `Canonicalize`
checks the cache first and resolves with `dunce::canonicalize` on a miss, and
`CanonicalizeUncached` always goes to the filesystem for callers that need a fresh answer.
Invalidation is explicit; moka eviction is not a synchronous memory reclaim.

**Concurrent Reads** - the asset map is guarded by a `std::sync::RwLock`, so concurrent
readers share the map and a write (load, invalidate or evict) takes it exclusively; `moka`
provides its own concurrent path cache. Both caches are safe to use from any number of
threads.

**Inspection and Reset** - both caches report statistics (hit count, miss count, capacity,
time before expiry) and accept a full clear or a per-entry invalidate, which is what a
development session needs when a file changes and the cache has to pick up the new bytes
immediately.

---

## Core Architecture Principles 🏗️

Each principle below is implemented by the components named in its row, so the table is
also a map from intent to code.

| Principle                | Description                                                                                                                                                          | Key Components                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Zero-Copy Serving**    | Static assets are served as borrowed `&[u8]` slices of `memmap2::Mmap` regions - no per-request allocation, no second copy of the kernel page cache, no GC pressure. | `AssetMemoryMap::Entry::Struct`, `memmap2::Mmap`, `AssetMemoryMap::Map::Fn`                  |
| **Additive Performance** | Both caches are transparent acceleration layers: with either or both disabled, consumers produce identical results, only slower.                                     | `AssetMemoryMap::LoadOrInsert`, `PathCanon::Canonicalize`, `PathCanon::CanonicalizeUncached` |
| **Bounded Staleness**    | `time_to_idle` bounds freshness - hot paths reset the timer, cold paths evict, and an external mutation converges within 60 s.                                       | `moka::sync::Cache<PathBuf, PathBuf>`, `time_to_idle = Duration::from_secs(60)`              |
| **Thread Safety**        | `RwLock<BBTreeMap>` for the asset map, `moka::sync::Cache` for paths, `OnceLock` / `Lazy` for one-time global initialisation.                                        | `RwLock<BBTreeMap<PathBuf, Arc<Entry::Struct>>>`, `Lazy<moka::sync::Cache>`, `OnceLock`      |
| **Bounded Memory**       | The asset map owns a mapped-byte budget (`LAND_ASSET_CACHE_MAX_BYTES`, default 256 MiB) and evicts least-recently-used entries under its write lock.                 | `AssetMemoryMap::Map::Budget`, `DefaultBudget`, `Insert`, `EvictOverBudget`                  |

---

## Module Map 🗺️

| Path                                                                                                                                      | Purpose                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [`Configuration/Source/Library.rs`](https://github.com/CodeEditorLand/Cache/tree/Current/Configuration/Source/Library.rs)                 | Crate root; declares `AssetMemoryMap`, `Assembly` and `PathCanon`                                   |
| `Configuration/Source/AssetMemoryMap/Map.rs`                                                                                              | Process-global `RwLock<BBTreeMap<PathBuf, Arc<Entry::Struct>>>` behind a `OnceLock`                 |
| `Configuration/Source/AssetMemoryMap.rs`, `Configuration/Source/PathCanon.rs`                                                             | Module roots; declare each cache's public surface                                                   |
| `Configuration/Source/AssetMemoryMap/Entry.rs`                                                                                            | `Mmap`, MIME, length, optional Brotli `Mmap`, weak `ETag`, `LastUsed` tick                          |
| `Configuration/Source/AssetMemoryMap/LoadOrInsert.rs`                                                                                     | Cached `Arc` on hit (touches tick); lazy `Mmap` with Brotli sibling detection on miss               |
| `Configuration/Source/AssetMemoryMap/Map/Insert.rs`, `Budget.rs`, `EvictOverBudget.rs`, `DefaultBudget.rs`                                | Insertion and least-recently-used byte-budget eviction                                              |
| `Configuration/Source/AssetMemoryMap/CacheStat.rs`, `Stat.rs`                                                                             | Hit and miss counters, aggregated statistics                                                        |
| `Configuration/Source/AssetMemoryMap/Invalidate.rs`, `Clear.rs`                                                                           | Per-entry eviction and full reset                                                                   |
| `Configuration/Source/AssetMemoryMap/MIMEFromExtension.rs`                                                                                | Extension-to-MIME lookup                                                                            |
| [`Configuration/Source/PathCanon/Cache.rs`](https://github.com/CodeEditorLand/Cache/tree/Current/Configuration/Source/PathCanon/Cache.rs) | `Lazy<moka::sync::Cache<PathBuf, Result<PathBuf, Failure::Struct>>>` - 8 192 cap, 60 s time-to-idle |
| `Configuration/Source/PathCanon/Canonicalize.rs`                                                                                          | Cached `dunce::canonicalize`; caches successes and failures                                         |
| `Configuration/Source/PathCanon/CanonicalizeUncached.rs`                                                                                  | Bypass-cache `dunce::canonicalize` for a forced fresh answer                                        |
| `Configuration/Source/PathCanon/Invalidate.rs`, `Clear.rs`                                                                                | Per-path eviction and full reset                                                                    |
| `Configuration/Source/PathCanon/SpawnDiagnosticLogger.rs`                                                                                 | Periodic telemetry emission for the cache statistics                                                |

---

## In the Land Project 🔌

`Cache` speeds the editor up by remembering results that would otherwise be recomputed. It
never changes what happens, only how fast.

| Consumer                    | Cache used       | Hot-path pattern                                                            |
| --------------------------- | ---------------- | --------------------------------------------------------------------------- |
| [`Mountain`](/Doc/mountain) | `AssetMemoryMap` | `vscode-file` scheme-handler asset serving (`VSCodeFileSchemeHandlerInner`) |
| [`Mountain`](/Doc/mountain) | `PathCanon`      | Path-security canonicalisation (`PathSecurity::Fn`, `IsTrustedSystemPath`)  |

At the current checkout only Mountain's `Cargo.toml` declares a dependency on `Cache`; the
Wind and Maintain manifests do not. The asset cache is a mapped-byte-bounded accelerator,
not a pre-bake pipeline owned by this crate.

---

## Related Documentation 📚

- [Element record](/Element/cache) - the six-fact working register and the three-file trace
  this page is the manual for
- [Mountain](/Doc/mountain) - the scheme handlers and the FS-scope gates that call in
- [Wind](/Doc/wind) - the per-body zero-copy response path
- [Element Dependency Map](/Doc/element-dependency-map) - every build and runtime edge, in
  one table
- [Project Structure](/Doc/project-structure) - where `Element/Cache` sits in the tree

---

**Project Maintainers:** Source Open ([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Cache) |
[Report an Issue](https://github.com/CodeEditorLand/Cache/issues)

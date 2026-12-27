---
title: Why Rust
section: "Why Land"
order: 0
description:
    Mountain, Land's native backend, is written in Rust because the operations
    an editor performs most frequently - file I/O, terminal management, OS
    dialogs, and keychain access - are exactly where a GC-pausing runtime pays
    the highest penalty.
---

Each Electron window carries its own Chromium renderer process and heap, and
native operations cross a serialized JSON IPC pipe to a Node.js main process.
[Mountain](https://github.com/CodeEditorLand/Mountain) removes that Node.js main
process from the hot path by doing native work in Rust directly. The argument
here is structural; this page does not publish memory or latency figures that
have not been benchmarked on a defined workload.

## What It Costs

The cost of the choice is scope. Rust does not make the extension host faster. [Cocoon](https://github.com/CodeEditorLand/Cocoon) (Node.js) is still a
single event loop. Structured concurrency for the native side is an opt-in
Reactor/Proactor design in `Substrate/Reactor`, not the default backend; the
TypeScript side currently uses plain `async`/`await` with dependency-free
helpers, not an [Effect-TS](https://effect.website) runtime. [Mountain](https://github.com/CodeEditorLand/Mountain)'s role is the native layer - OS calls, IPC dispatch, PTY
management - the operations where a GC runtime pays the highest per-call cost.

## Memory without a garbage collector

Rust's ownership model eliminates the GC entirely. A GC pause at the moment a
user opens a large file or triggers a search produces a visible stall. Rust has
no GC - heap allocation follows explicit lifetime rules enforced at compile
time, not discovered at runtime. More invariants must be stated upfront, but
the type system enforces them before the binary is built.

## Zero-cost abstractions for async I/O

[Mountain](https://github.com/CodeEditorLand/Mountain) uses Tokio for async I/O. File reads, PTY writes, and directory
watches are `async fn` calls that yield to the Tokio executor while waiting on
the OS. No threads are blocked, no polling loops burn CPU. The [Echo](https://github.com/CodeEditorLand/Echo) crate
layers priority tiers on top: user-facing operations (High) dispatch before
file indexing (Low) without special-casing the thread pool.

Zero-cost here means the abstraction compiles to the same machine instructions
as handwritten state machines. No interpreter, JIT warmup, or VM indirection.

## Operation paths, not timings

| Operation        | Electron/Node.js                           | [Mountain](https://github.com/CodeEditorLand/Mountain) (Rust) |
| ---------------- | ------------------------------------------ | ------------------------------------------------------------- |
| Open file dialog | JSON IPC → main process → native bridge    | `tauri::dialog` direct                                        |
| Read a file      | JSON IPC round-trip, re-encode in JS heap  | `tokio::fs::read`                                             |
| Terminal resize  | Bridge serialization → PTY shim → SIGWINCH | `portable-pty` direct SIGWINCH                                |
| Keychain read    | `keytar` native addon in Node.js           | `keyring` crate, OS API direct                                |
| File watcher     | `chokidar` polling + inotify wrapper       | `notify` crate, OS-level push                                 |

These are different call paths. No fixed millisecond comparison is claimed
without a benchmark on the same machine and workload.

## Native OS integration without adapters

[Mountain](https://github.com/CodeEditorLand/Mountain) implements operations that JavaScript exposes only through native
addons or IPC bridges:

- **PTY management** via `portable-pty` - resize sends SIGWINCH directly
- **Keychain access** via `keyring` - Security framework (macOS), libsecret
  (Linux), Credential Manager (Windows). AES-256-GCM with machine-stable key.
- **File watchers** via `notify` - FSEvents, inotify, ReadDirectoryChangesW.
  Push-based, not polling.
- **Codesign** via Tauri's `tauri.conf.json` + `Entitlements.plist` - hardened
  runtime, keychain, network client entitlements without an Xcode project.

## Tauri command dispatch

Rust functions registered with `#[tauri::command]` are callable from the
WebView via `invoke()`. If the TypeScript caller sends the wrong shape, JSON
deserialization fails before [Mountain](https://github.com/CodeEditorLand/Mountain)'s handler runs. No runtime duck-typing at
the IPC boundary.

## Shared Substrate and the opt-in Reactor

The Rust side is not one monolith. `Land/Cargo.toml` declares 63 workspace
members: 25 shared Substrate crates under `Substrate/` plus 38 Element members.
Elements depend on those domain-neutral Substrate crates (for example `Common`,
`Composite`, `Compositional`, `Hosted`, `Lexeme`, `Store`) instead of
re-implementing shared mechanisms in each Element. The [Element Dependency Map](/Doc/element-dependency-map)
lists the exact build edges.

`Substrate/Reactor` is the newest shared crate: a domain-neutral Reactor/Proactor
substrate with bounded rings, ports, request slabs, operation runtime, routing,
schema, codec, coverage and conformance primitives. Mountain integrates it
behind opt-in Cargo features (`ReactorBackend` plus granular `Reactor*` leaves);
none is in Mountain's default feature set, and none of the 48 base generated
route profiles enables `ReactorBackend` (the paired `-reactor` profiles do).
`LAND_REACTOR_BUILD` is a separate default-on cache/timing switch and does not
enable Reactor runtime code. Reactor is in-tree architecture, not the default
backend, and not a claim that the whole backend has been converted.

## Edition 2024 and toolchain

The workspace uses Rust edition 2024. `Land/Cargo.toml` declares
`rust-version = "1.85"` as the workspace MSRV; `rust-toolchain.toml` selects the
`nightly` channel with `rustfmt`, `clippy`, `rust-src`, `rust-analyzer`, `miri`,
`llvm-tools` and `rust-docs`, plus cross-compilation targets including
`wasm32-unknown-unknown`. The workspace carries 16 `[patch.crates-io]` redirects
(mostly the vendored Tauri ecosystem) that are version-sensitive - do not
upgrade the toolchain without auditing those patches.

## See Also

- [Why Tauri](/Doc/why-tauri)
- [Why Effect-TS](/Doc/why-effect-ts)
- [Why gRPC](/Doc/why-grpc)

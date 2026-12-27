---
title: Why WebAssembly
section: "Why Land"
order: 4
description:
    Grove uses Wasmtime to run extensions inside a capability-bounded WASM
    sandbox - the same binary runs on macOS, Linux, and Windows with no Node.js
    dependency and with OS access granted explicitly rather than by default.
---

Extensions are the most sensitive third-party code a code editor runs. They can
touch files, spawn processes, open network connections, and observe workspace
state. [Cocoon](https://github.com/CodeEditorLand/Cocoon) runs Node.js extensions with full OS access - the correct
tradeoff for VS Code compatibility. [Grove](https://github.com/CodeEditorLand/Grove) takes the opposite position:
extensions compiled to WASM run inside a Wasmtime sandbox where every OS
capability must be granted explicitly. Nothing is accessible by default.

> **NOTE**: [Grove](https://github.com/CodeEditorLand/Grove) is its own crate and binary and does not affect [Cocoon](https://github.com/CodeEditorLand/Cocoon).
> WASM extensions targeting the WASI preview1 ABI can use the sandbox today.

## The sandbox boundary

WASM modules execute in linear memory allocated by the host runtime. A module
cannot read the host heap, call arbitrary syscalls, or reach another module's
memory. Wasmtime enforces this at the instruction level - runtime-enforced
memory isolation, not a policy check a clever extension can bypass.

In Node.js, `require('fs')` grants full filesystem access. In [Grove](https://github.com/CodeEditorLand/Grove), a WASM
extension must receive a WASI `preopened_dir` handle from the host. If [Grove](https://github.com/CodeEditorLand/Grove)
does not grant it, the extension cannot open files - there is no `require('fs')`
to fall back to.

## Capability-based access control

| Resource         | [Cocoon](https://github.com/CodeEditorLand/Cocoon) (Node.js) | [Grove](https://github.com/CodeEditorLand/Grove) (WASM/WASI) |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| Filesystem       | Full `fs` module access                                      | Only explicitly preopened dirs                               |
| Environment vars | `process.env.*` - all visible                                | Only vars explicitly passed                                  |
| Network          | Full `net`/`http` access                                     | Only sockets explicitly granted                              |
| Subprocess spawn | `child_process.spawn` - unrestricted                         | Not available without host function                          |
| Stdout/stderr    | Direct                                                       | Redirected through WASI fd handles                           |

The security model is additive: start with nothing, grant what is needed.
[Cocoon](https://github.com/CodeEditorLand/Cocoon) is subtractive: start with full Node.js access, restrict what is
possible. [Grove](https://github.com/CodeEditorLand/Grove)'s model is more correct for untrusted extensions.

## Ahead-of-time compilation, without a published speed claim

Wasmtime compiles WASM to native machine code ahead of time through Cranelift.
There is no interpreter loop on the extension path. Whether a given extension
runs close to native speed depends on its workload, the host-call boundary and
the configured limits; this page does not publish a percentage gap that has not
been benchmarked.

## Cross-platform ABI

A `.wasm` binary compiled on macOS runs identically on Linux and Windows inside
Wasmtime. No per-platform native addon compilation, no `node-gyp` rebuild, no
platform-specific binary. VS Code native addon extensions must ship per-platform
binaries per Node.js version. WASM extensions ship one file.

## [Grove](https://github.com/CodeEditorLand/Grove) is not a replacement for [Cocoon](https://github.com/CodeEditorLand/Cocoon)

| Host                                               | Extensions                 | Node.js? | Isolation                   |
| -------------------------------------------------- | -------------------------- | -------- | --------------------------- |
| [Cocoon](https://github.com/CodeEditorLand/Cocoon) | Existing VS Code (Node.js) | Yes      | Process isolation only      |
| [Grove](https://github.com/CodeEditorLand/Grove)   | New WASM-native extensions | No       | Wasmtime sandbox per module |

VS Code extensions run in [Cocoon](https://github.com/CodeEditorLand/Cocoon). New [Land](https://github.com/CodeEditorLand/Land)-specific extensions targeting the
[Grove](https://github.com/CodeEditorLand/Grove) API run in [Grove](https://github.com/CodeEditorLand/Grove). The two hosts are complementary and run concurrently.
[Grove](https://github.com/CodeEditorLand/Grove) is not a migration path - WASM extensions must be compiled from source
to target the WASI ABI.

## Current status

[Grove](https://github.com/CodeEditorLand/Grove) is implemented as its own library and binary: Wasmtime runtime, gRPC/IPC/WASM transports (plus opt-in Mist WebSocket), WASI host functions, the VS Code API surface and the API bridge are in place. [Cocoon](https://github.com/CodeEditorLand/Cocoon) remains the default extension host for all VS Code extensions; Grove is not a Mountain dependency and Mountain's `grove = []` feature is an empty tier gate.

Budget controls are implemented. `WASMConfig::default()` uses a 512 MB memory limit and a 30000 ms maximum execution time; preopened directories, environment, arguments, stdio inheritance and network are denied unless granted. Fuel metering is on by default with an epoch ticker every 100 ms and `FuelUnitsPerMillisecond = 10_000_000`; `FuelAllowance` maps a millisecond budget to saturating fuel units (`0` installs `u64::MAX`). Fuel is a deterministic instruction-count allowance, not wall-clock time: the epoch deadline is the authoritative wall-clock bound, and without a Tokio runtime for the ticker fuel is the only bound with a loose time estimate. Limits: Grove's WASI capability grants are its enforcement boundary; memory and execution budgets apply per runtime/store as configured.

## See Also

- [Why Tauri](/Doc/why-tauri)
- [Deep Dive: Grove](/Doc/deep-dive-grove)
- [Why Rust](/Doc/why-rust)

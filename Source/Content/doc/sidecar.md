---
title: SideCar
section: "Elements"
order: 10
description:
    SideCar manages the vendored Node.js runtime binaries that Land ships per
    platform, selecting the correct binary at compile time for each of five
    target triples and verifying downloads against SHASUMS256.txt.
---

<a id="sidecar-vendored-runtime-binaries"></a>

[SideCar](https://github.com/CodeEditorLand/SideCar) is a Rust library and three binaries that manage pre-compiled native
dependency binaries for [Land](https://github.com/CodeEditorLand/Land). It handles download, verification, caching and placement of
Node.js runtime binaries across multiple target platforms, and its `SideCarServe` binary launches a node-served workbench tree.

The element's own module documentation is explicit about integrity: **every download is now verified against the sibling `SHASUMS256.txt` when the host publishes one.** A host that returns `404 Not Found` for that checksum list is treated as publishing no checksums and skips verification with a warning; any other checksum-list fetch or status failure refuses the download. Everything below describes what the current code does, not what a vendoring pipeline usually does.

## Current checkout status (2026-12-27)

The current `Element/SideCar` checkout is `f05b0e44` (2026-12-26), pinned by
`Element` `a0dcb144`; Land root HEAD `d8c80b5f` still records `Element` at the
older `cc2ebac2` (SideCar `c6f42a83`). The latest functional change,
`f05b0e4` "Refuse unverified downloads on checksum fetch failures", tightens
the integrity path described below. The crate no longer depends on
[Mist](https://github.com/CodeEditorLand/Mist) and ships no `Resource/dns-override.js`; DNS-override preload is not part of the current checkout.

## Architecture

<img src="/Mermaid/8f062e52e5dd079b.svg" alt="Mermaid diagram" />

| Attribute    | Value                                                                                                                                                                                                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | `Rust` (edition 2024, workspace-inherited)                                                                                                                                                                                                                                                                  |
| Crate type   | Library (`LibrarySideCar`) + three binaries (`SideCar`, `Download`, `SideCarServe`)                                                                                                                                                                                                                         |
| Dependencies | `Common`, `Composite`, `Compositional`, `Hosted`, `Lexeme`, `tokio`, `reqwest`, `serde`, `serde_json`, `sha2`, `zip`, `tar`, `flate2`, `clap`, `bbtree`                                                                                                                                                     |
| Consumed by  | [`Mountain`](https://github.com/CodeEditorLand/Mountain) / [`Maintain`](https://github.com/CodeEditorLand/Maintain) build pipeline (`node-runtime` provider), [`Rest`](https://github.com/CodeEditorLand/Rest) server tree via `SideCarServe`, [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) runtime |
| Storage      | [`Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json) + per-platform cached binaries in `<triple>/NODE/<major>/` + `Temporary/`                                                                                                                                                 |

### Module Map

| Path                                                                                                                                  | Purpose                                                                                    |
| :------------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------- |
| [`Configuration/Source/Download.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Configuration/Source/Download.rs)         | Vendoring pipeline entry: telemetry, logger, layout, cache, index, tasks, cache save       |
| `Configuration/Source/Download/Support/Layout/`                                                                                       | Base directory, platform matrix, sidecar list, `.gitattributes` LFS upkeep                 |
| `Configuration/Source/Download/Support/Network/`                                                                                      | Node.js index fetch, version resolution, download, `SHASUMS256.txt` parse, SHA-256, verify |
| `Configuration/Source/Download/Support/Tasks/`                                                                                        | Download task, archive extraction, install, cache load/save                                |
| `Configuration/Source/Download/RequestTimeout.rs`, `ConnectTimeout.rs`                                                                | `600 s` total request timeout and `30 s` connect timeout for the vendoring client          |
| [`Configuration/Source/Library.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Configuration/Source/Library.rs)           | Library root (`LibrarySideCar`) - re-exports the modules                                   |
| [`Configuration/Source/Main.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Configuration/Source/Main.rs)                 | `SideCar` entry point: initialises telemetry, then runs `Download::Fn()`                   |
| [`Configuration/Source/Bin/Download.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Configuration/Source/Bin/Download.rs) | `Download` binary entry point; parses the `Download` CLI and runs `Download::Fn()`         |
| `Configuration/Source/Serve.rs`, `Configuration/Source/CLI/Serve/`                                                                    | `SideCarServe` binary: resolves Node and a tree holding `serve.js`, then launches it       |
| `Configuration/Build.rs`                                                                                                              | Cargo build script: emits package version and build identity                               |
| `Test/Assembly.rs`, `Test/Boundary.rs`, `Test/Runtime.rs`                                                                             | Assembly, boundary and CLI/serve runtime gates                                             |

`Download` and `SideCar` both drive the vendoring module; `SideCarServe` is the
launcher for a node-served workbench tree. The library is deliberately thin:
the pipeline lives in `Download`, the launchers live in `CLI`.

## Binary Resolution

The vendoring process maps a **major** Node version to the latest published
patch for a target triple:

```mermaid
flowchart TD
    A["Download::Fn() reads the platform matrix and NODE majors"] --> B{"Cache.json has triple/NODE/major?"}
    B -->|"CACHED"| D["Reuse the recorded full version"]
    B -->|"NOT CACHED"| E["FetchNodeVersions() - https://nodejs.org/dist/index.json"]
    E --> F["ResolveLatestPatchVersion(major, versions)"]
    F --> G["Construct download URL<br/>https://nodejs.org/dist/v{version}/node-v{version}-{identifier}.{ext}"]
    G --> H["Download, check Content-Length, verify against SHASUMS256.txt"]
    H --> I["Extract archive under {triple}/NODE/{major}/"]
    I --> J["Record triple/NODE/major -> v{full version} in Cache.json"]
    J --> K["Return resolved binary path to the consumer"]
```

### Version Resolution Priority

1. The `major` component of the requested Node version - the build asks for `24`, not a specific patch.
2. `FetchNodeVersions()` reads `https://nodejs.org/dist/index.json`; a non-success status or malformed JSON is an error.
3. `ResolveLatestPatchVersion()` picks the first index entry starting `v{major}.`; the index is newest-first, so this is the latest patch for that major. A major with no published version is skipped with a warning rather than failing the run.
4. `Cache.json` records the resolved full version, keyed by triple and major.

Because the cache key is the _major_ version and the value is the _full_ version,
a cached entry is a record of what was last resolved - it does not pin the
version for future runs unless the cache is consulted first.

## Download System

The `Download` module handles archive retrieval, verification and extraction:

| Operation          | Description                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| URL construction   | Builds `https://nodejs.org/dist/v{version}/node-v{version}-{identifier}.{ext}`                  |
| HTTP download      | Streaming download with a 600 s total timeout, 30 s connect timeout and `Content-Length` check  |
| Checksum verify    | Fetches the sibling `SHASUMS256.txt`, finds the archive's SHA-256 and compares it with the file |
| Archive extraction | Full `.tar.gz` (flate2 + tar) or `.zip` extraction under `{triple}/NODE/{major}/`               |
| Cache update       | Writes the resolved full version into `Cache.json`                                              |
| LFS upkeep         | Appends missing LFS rules to `.gitattributes` for new binary paths                              |

`VerifyChecksum::Fn` computes SHA-256 in 64 KiB chunks via `sha2`. A missing
entry or a digest mismatch is an error and the mismatched file is removed. Only
a `404 Not Found` for `SHASUMS256.txt` is treated as "this host publishes no
checksums" and skips verification with a warning; a network failure or any
other non-success status refuses the download instead of accepting an
unverified file. Downloads run concurrently across all tasks; a failed,
cancelled or panicked task is reported in one aggregate error naming the
failing count.

Limits: the checksum list is fetched from the same host over the same TLS
connection as the archive; there is no independent signature over
`SHASUMS256.txt`, no pinned hash, and no verification when a host genuinely
returns 404. Only the `NODE` sidecar and the five triples below are vendored.

### Download Flow

```
1. FetchNodeVersions() -> GET https://nodejs.org/dist/index.json
2. ResolveLatestPatchVersion(major, versions) -> the full version to fetch
3. HTTP GET https://nodejs.org/dist/v{version}/node-v{version}-{identifier}.{ext}
4. Stream to a temporary file under Temporary/ and check Content-Length
5. GET the sibling SHASUMS256.txt; compare SHA-256 with the downloaded archive
6. Extract the full archive under {triple}/NODE/{major}/
7. Update Cache.json
8. Append missing LFS rules to .gitattributes
```

## Supported Platforms

| Download Identifier | Target Triple               | Archive Extension |
| ------------------- | --------------------------- | ----------------- |
| `win-x64`           | `x86_64-pc-windows-msvc`    | `.zip`            |
| `linux-x64`         | `x86_64-unknown-linux-gnu`  | `.tar.gz`         |
| `linux-arm64`       | `aarch64-unknown-linux-gnu` | `.tar.gz`         |
| `darwin-x64`        | `x86_64-apple-darwin`       | `.tar.gz`         |
| `darwin-arm64`      | `aarch64-apple-darwin`      | `.tar.gz`         |

The matrix is compiled into `Download/Support/Layout/GetPlatformMatrix.rs`;
adding a platform is a source edit. `GetSidecarsToFetch()` declares one sidecar,
`NODE`, with nine majors `24` down to `16`, so a full run is 45 download tasks.

## Caching Strategy

[SideCar](https://github.com/CodeEditorLand/SideCar) maintains a JSON manifest at [`SideCar/Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json).
The schema is a flat map, not a record per download:

```json
{
	"Entries": {
		"aarch64-apple-darwin/NODE/24": "v24.24.0",
		"aarch64-unknown-linux-gnu/NODE/24": "v24.24.0",
		"x86_64-pc-windows-msvc/NODE/22": "v22.24.0"
	}
}
```

| Cache field | Type   | Description                                                           |
| ----------- | ------ | --------------------------------------------------------------------- |
| Key         | String | `{target-triple}/NODE/{major-version}`                                |
| Value       | String | The full version string last downloaded successfully, e.g. `v24.24.0` |

There is no `sha256`, `path`, `downloaded_at` or `size` field. `Load()` treats a
missing, unreadable or malformed file as an empty cache and logs it, so a
corrupt `Cache.json` costs a re-download rather than a failure. An entry is
invalidated when the major version asked for changes or when the file is
cleared by hand; old majors are not deleted automatically.

## Server Launcher: SideCarServe

`SideCarServe` is the Node-server launcher added alongside the vendoring
binaries. It resolves the runtime and the tree, then runs `serve.js`:

| Input           | Resolution                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Node binary     | `--Node`, the `Node` environment variable, the vendored highest `NODE/<version>/bin/node` (or `node.exe` on Windows) for the current triple, then `node` on `PATH` |
| Tree            | `--Tree`, `LandTree`, then the current directory when it holds `serve.js`                                                                                          |
| Port            | `--Port`, `Port`, then `8145`                                                                                                                                      |
| `serve.js` args | `--port <Port> --without-connection-token`                                                                                                                         |
| Exit            | A running child's exit status is propagated; a resolution or start failure prints `Error: ...` and exits `1`                                                       |

It refuses a tree without `serve.js`, an explicit `--Node` that is not a file,
a `node` missing from `PATH`, and a child that cannot start.

## Related Documentation

- [SideCar - Deep Dive](/Doc/deep-dive-sidecar) - module internals, the cache
  schema in full, the integrity path and the platform matrix
- [Mountain](https://github.com/CodeEditorLand/Mountain/tree/Current/Documentation/GitHub/Architecture.md) -
  Main backend (binary consumer)
- [BuildPipeline](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/BuildPipeline.md) -
  Build pipeline integration
- [RustInfrastructure](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/RustInfrastructure.md) -
  Rust backend components

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/SideCar) |
[Report an Issue](https://github.com/CodeEditorLand/SideCar/issues)

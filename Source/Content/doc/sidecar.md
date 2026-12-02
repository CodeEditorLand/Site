---
title: SideCar
section: "Elements"
order: 10
description:
    SideCar manages the vendored Node.js runtime binaries that Land ships per
    platform, selecting the correct binary at compile time for each of four
    target triples so Cocoon always starts with the right runtime.
---

<a id="sidecar-vendored-runtime-binaries"></a>

[SideCar](https://github.com/CodeEditorLand/SideCar) is a Rust library and two binaries that manage pre-compiled native
dependency binaries for [Land](https://github.com/CodeEditorLand/Land). It handles download, caching and placement of
Node.js runtime binaries across multiple target platforms, integrating with
[Mountain](https://github.com/CodeEditorLand/Mountain) at build time and with the spawned runtime at launch.

The element's own module documentation is explicit about one limit: **checksum
verification of downloads is not performed today.** Everything below describes
what the code does, not what a vendoring pipeline usually does.

## Architecture

<img src="/Mermaid/8f062e52e5dd079b.svg" alt="Mermaid diagram" />

| Attribute    | Value                                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Language     | `Rust` (edition 2024)                                                                                                    |
| Crate type   | Library + two binaries (`SideCar`, `Download`)                                                                           |
| Dependencies | `tokio`, `reqwest`, `serde`, `zip`, `tar`, `flate2`, `Mist`, [`Common`](https://github.com/CodeEditorLand/Common)        |
| Consumed by  | [`Mountain`](https://github.com/CodeEditorLand/Mountain) (build-time binary selection)                                   |
| Storage      | [`SideCar/Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json) + per-platform cached binaries |

### Module Map

| Path                                                                                              | Purpose                                                                        |
| :------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------- |
| [`Source/Download.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Source/Download.rs) | Version resolution, parallel download, archive extraction, `Cache.json` upkeep |
| [`Source/Library.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Source/Library.rs)   | Library root - re-exports the `Download` module                                |
| [`Source/main.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Source/main.rs)         | `SideCar` entry point: initialises telemetry, then runs `Download::Fn()`       |

`Source/Download.rs` also declares a second binary, `Download`, for standalone
vendoring runs. The library is deliberately thin: there is one module, and both
binaries drive it.

## Binary Resolution

The resolution process maps a **major** Node version to the latest published
patch for a target triple:

```mermaid
flowchart TD
    A["Build.sh reads NodeVersion and NodePlatform from .env.Land"] --> B["Download::Fn()"]
    B --> C{"Cache.json has triple/NODE/major?"}
    C -->|"CACHED"| D["Reuse the recorded full version"]
    C -->|"NOT CACHED"| E["FetchNodeVersions() - nodejs.org version index"]
    E --> F["ResolveLatestPatchVersion(major, versions)"]
    F --> G["Construct download URL<br/>https://nodejs.org/dist/v{version}/node-v{version}-{platform}.tar.gz"]
    G --> H["Download and extract (no checksum verification)"]
    H --> I["Place binary under the element's per-platform tree"]
    I --> J["Record triple/NODE/major -> v{full version} in Cache.json"]
    J --> K["Return resolved binary path to Mountain"]
```

### Version Resolution Priority

1. The `major` component of `NodeVersion` - the build asks for `24`, not `24.18.0`
2. `FetchNodeVersions()` reads the published index from nodejs.org once per run
3. `ResolveLatestPatchVersion()` picks the highest `v{major}.*` it finds
4. `Cache.json` records the resolved full version, keyed by triple and major

Because the cache key is the _major_ version and the value is the _full_ version,
a cached entry is a record of what was last resolved - it does not pin the
version for future runs unless the cache is consulted first.

## Download System

The `Download` module handles archive retrieval and extraction:

| Operation          | Description                                                       |
| ------------------ | ----------------------------------------------------------------- |
| URL construction   | Builds the platform-specific URL from version and platform string |
| HTTP download      | Streaming download with timeout and retry                         |
| Archive extraction | `.tar.gz` decompression with platform prefix stripping            |
| Binary placement   | Single binary extracted into the element's per-platform tree      |
| Cache update       | Writes the resolved full version into `Cache.json`                |

There is no integrity step. `SideCar/Cargo.toml` has no hashing crate, and
`Source/Download.rs` says so twice: the pipeline cleans up temporary files on
completion "(no checksum verification ...)" and notes that "checksum
verification is not performed today, so checksum mismatches cannot arise".

### Download Flow

```
1. FetchNodeVersions() -> GET the nodejs.org version index
2. ResolveLatestPatchVersion(major, versions) -> the full version to fetch
3. HTTP GET https://nodejs.org/dist/v{version}/node-v{version}-{platform}.tar.gz
4. Stream to a temporary download file with progress tracking
5. Extract the node binary from the archive
6. Place it in the element's per-platform tree
7. Update Cache.json
```

## Supported Platforms

| Target Triple               | Platform String | Archive Pattern                       |
| --------------------------- | --------------- | ------------------------------------- |
| `aarch64-apple-darwin`      | `darwin-arm64`  | `node-v{version}-darwin-arm64.tar.gz` |
| `x86_64-apple-darwin`       | `darwin-x64`    | `node-v{version}-darwin-x64.tar.gz`   |
| `aarch64-unknown-linux-gnu` | `linux-arm64`   | `node-v{version}-linux-arm64.tar.gz`  |
| `x86_64-unknown-linux-gnu`  | `linux-x64`     | `node-v{version}-linux-x64.tar.gz`    |

## Caching Strategy

[SideCar](https://github.com/CodeEditorLand/SideCar) maintains a JSON manifest at [`SideCar/Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json).
The schema is a flat map, not a record per download:

```json
{
	"Entries": {
		"aarch64-apple-darwin/NODE/24": "v24.18.0",
		"aarch64-unknown-linux-gnu/NODE/24": "v24.18.0",
		"x86_64-apple-darwin/NODE/22": "v22.23.1"
	}
}
```

| Cache field | Type   | Description                                                           |
| ----------- | ------ | --------------------------------------------------------------------- |
| Key         | String | `{target-triple}/{sidecar-name}/{major-version}`                      |
| Value       | String | The full version string last downloaded successfully, e.g. `v24.18.0` |

There is no `sha256`, `path`, `downloaded_at` or `size` field, because nothing
computes or needs them today. An entry is invalidated when the major version
asked for changes, when the recorded full version is superseded on nodejs.org,
or when the file is cleared by hand.

## Related Documentation

- [SideCar - Deep Dive](/Doc/deep-dive-sidecar) - module internals, the cache
  schema in full, and the platform matrix
- [Mountain](https://github.com/CodeEditorLand/Mountain/tree/Current/Documentation/GitHub/Architecture.md) -
  Main backend (binary consumer)
- [Mist](https://github.com/CodeEditorLand/Mist) /
  [Mist architecture](https://github.com/CodeEditorLand/Mist/tree/Current/Documentation/GitHub/Architecture.md) -
  DNS isolation for spawned processes
- [BuildPipeline](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/BuildPipeline.md) -
  Build pipeline integration
- [RustInfrastructure](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/RustInfrastructure.md) -
  Rust backend components

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/SideCar) |
[Report an Issue](https://github.com/CodeEditorLand/SideCar/issues)

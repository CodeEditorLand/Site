---
title: "SideCar - Deep Dive"
navTitle: "SideCar"
section: "Deep Dive"
order: 10
description: "Platform triple matrix, the vendoring pipeline, the real Cache.json schema, the per-triple Node distribution layout, DNS override resource, and version resolution without checksum verification."
---

<a id="sidecar---deep-dive"></a>

[SideCar](https://github.com/CodeEditorLand/SideCar) provides the technical foundation for the binary
distribution layer within the [Land](https://github.com/CodeEditorLand/Land) project. **[SideCar](https://github.com/CodeEditorLand/SideCar)** manages pre-compiled,
platform-specific runtime binaries (primarily Node.js) so that the [Land](https://github.com/CodeEditorLand/Land) editor
can bundle vendored runtimes without requiring users to install them separately.

---

## Architecture

[SideCar](https://github.com/CodeEditorLand/SideCar) is one crate with two binaries and one module. `SideCar`
(`Source/main.rs`) initialises telemetry and runs the vendoring pipeline; `Download`
(`Source/Download.rs`) is the same pipeline exposed as a standalone binary; `Source/Library.rs`
re-exports the module. There is no spawn helper in this crate - [Mountain](https://github.com/CodeEditorLand/Mountain)
resolves the vendored binary itself.

<img src="/Mermaid/2d1ca0004138ea30.svg" alt="Mermaid diagram" />

---

## Key Modules

| Path                                                                                                          | Description                                                                                                                           |
| :------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------ |
| [`Source/Download.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Source/Download.rs)             | The whole pipeline: platform matrix, sidecar list, version index fetch, parallel download, extraction, `Cache.json`, `.gitattributes` |
| [`Source/Library.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Source/Library.rs)               | Library root - `pub mod Download;` and nothing else                                                                                   |
| [`Source/main.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Source/main.rs)                     | `SideCar` entry point: telemetry init, then `Download::Fn()`                                                                          |
| [`build.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/build.rs)                                 | Cargo build script: `rerun-if-changed` for `Cargo.toml` and `Resource/dns-override.js`, and a version env var                         |
| [`Resource/dns-override.js`](https://github.com/CodeEditorLand/SideCar/tree/Current/Resource/dns-override.js) | The preload script that points a spawned Node runtime at [Mist](https://github.com/CodeEditorLand/Mist)                               |
| [`Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json)                             | Records which full version was last resolved for each `{triple}/{name}/{major}`                                                       |
| [`.gitattributes`](https://github.com/CodeEditorLand/SideCar/tree/Current/.gitattributes)                     | Maintained by the pipeline so large binaries are tracked with Git LFS                                                                 |

---

## Data Flow

<img src="/Mermaid/437ef5e8ea10ac60.svg" alt="Mermaid diagram" />

### The vendoring pipeline

`Download::Fn()` runs in three phases.

**1. Task generation.** `GetPlatformMatrix()` returns the platform list, and
`GetSidecarsToFetch()` returns the sidecar list. Both are compiled into
`Source/Download.rs` - there is no environment variable that changes them:

| Download identifier | Tauri target triple         | Archive   |
| ------------------- | --------------------------- | --------- |
| `win-x64`           | `x86_64-pc-windows-msvc`    | `.zip`    |
| `linux-x64`         | `x86_64-unknown-linux-gnu`  | `.tar.gz` |
| `linux-arm64`       | `aarch64-unknown-linux-gnu` | `.tar.gz` |
| `darwin-x64`        | `x86_64-apple-darwin`       | `.tar.gz` |
| `darwin-arm64`      | `aarch64-apple-darwin`      | `.tar.gz` |

The sidecar table declares one entry, `NODE`, with nine major versions:
`24, 23, 22, 21, 20, 19, 18, 17, 16`. Five platforms times nine majors is
forty-five download tasks, not six.

**2. Version resolution.** `FetchNodeVersions()` reads the published version
index once, and `ResolveLatestPatchVersion(major, versions)` picks the highest
`v{major}.*` entry. A task whose major has no published version logs
`Could not resolve a specific version for Node.js v{major}. Skipping.` and is
dropped rather than failing the run.

**3. Download and place.** Each task streams the archive to a temporary file,
extracts it under
`{triple}/{SidecarName}/{major}/`, and records the resolved full version in
`Cache.json`. The HTTP client sets an explicit request timeout and connect
timeout, because `reqwest` defaults both to `None` and a peer that stops
answering would otherwise hang the pipeline.

### Build-Time Selection

The vendored tree is consumed at build time, not copied by this crate's
`build.rs`. The per-triple directory holds a complete Node distribution, so the
consumer picks `{triple}/NODE/{major}/bin/node` (or `node.exe`) from the tree it
needs.

### Runtime spawn

At runtime [Mountain](https://github.com/CodeEditorLand/Mountain)'s
[`ProcessManagement/CocoonManagement.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ProcessManagement/CocoonManagement.rs)
spawns [Cocoon](https://github.com/CodeEditorLand/Cocoon) with the vendored Node.js binary and passes:

- the path to [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s
  [`bootstrap-fork.js`](https://github.com/CodeEditorLand/Cocoon/tree/Current/Scripts/cocoon/bootstrap-fork.js) entry point
- `VSCODE_PARENT_PID`, so the child terminates when [Mountain](https://github.com/CodeEditorLand/Mountain) exits
- the `TierIPC` routing configuration
- the DNS port, which `Resource/dns-override.js` turns into a resolver override

Because the binary was selected at build time, no runtime detection or version
negotiation is needed. The crate itself has no spawn helper - the resolver lives
in [Mountain](https://github.com/CodeEditorLand/Mountain), and [Maintain](https://github.com/CodeEditorLand/Maintain) supplies the target-triple
helper that both sides read.

---

## Integration Points

| Connecting Element                                         | Direction          | Mechanism                  | Description                                                                                                                                                               |
| :--------------------------------------------------------- | :----------------- | :------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Consumer           | Vendored tree              | [Mountain](https://github.com/CodeEditorLand/Mountain) selects the Node.js binary for its target triple from the vendored tree                                            |
| **Tauri**                                                  | Consumer           | Sidecar resource bundling  | Tauri bundles the selected binary into the platform installer                                                                                                             |
| **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**     | Runtime dependency | Spawned process            | [Mountain](https://github.com/CodeEditorLand/Mountain) spawns [Cocoon](https://github.com/CodeEditorLand/Cocoon) using the vendored Node.js binary from the SideCar store |
| **[Mist](https://github.com/CodeEditorLand/Mist)**         | Runtime dependency | `Resource/dns-override.js` | The preload script points the spawned runtime's resolver at the local DNS server                                                                                          |
| **[Air](https://github.com/CodeEditorLand/Air)**           | Potential consumer | Same convention            | Additional daemon binaries may be vendored using the same target-triple structure                                                                                         |

---

## Configuration

| Parameter           | Convention / Value                                                                                                               | Description                                                       |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------- |
| Directory structure | `{target-triple}/{NAME}/{major}/`                                                                                                | Full runtime distribution, not a single binary                    |
| Target triples      | `x86_64-pc-windows-msvc`, `aarch64-apple-darwin`, `x86_64-unknown-linux-gnu`, `aarch64-unknown-linux-gnu`, `x86_64-apple-darwin` | The five `GetPlatformMatrix()` entries                            |
| Node.js majors      | `16` through `24`                                                                                                                | The nine entries in `GetSidecarsToFetch()`                        |
| Cache file          | [`Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json)                                                | JSON map of `{ "[triple]/[name]/[major]": "[resolved-version]" }` |
| Git LFS             | [`.gitattributes`](https://github.com/CodeEditorLand/SideCar/tree/Current/.gitattributes) auto-updated                           | Binary paths tracked via LFS                                      |
| Log level           | `RUST_LOG`                                                                                                                       | `error`, `warn`, `info`, `debug` or `trace`; defaults to `info`   |

The SideCar directory is not committed to version control in its populated form.
Developers run the Download tool once during initial project setup, and CI
environments run it as part of the release pipeline.

---

## Platform triple detection

There is no runtime triple detection in the pipeline: `GetPlatformMatrix()` is a
fixed table, and it downloads every platform on every run. The mapping from Rust
target triple to Node.js download identifier is the one in the table above.

At build time the consumer's own tooling reads `CARGO_BUILD_TARGET` to decide
which subdirectory to use; `Maintain` exposes that as
[`GetTauriTargetTriple.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/GetTauriTargetTriple.rs).

## Binary resolution cascade

```text
1. GetPlatformMatrix()  -> five triples
2. GetSidecarsToFetch() -> NODE x {16..24}
3. FetchNodeVersions()  -> the published index, once per run
4. ResolveLatestPatchVersion(major, versions)
       RESOLVED: continue
       NOT FOUND: log and skip this task

5. HTTP GET https://nodejs.org/dist/v{full}/node-v{full}-{identifier}.{ext}
       Stream to a temporary file

6. Extract the archive under {triple}/NODE/{major}/
       .tar.gz: flate2 + tar
       .zip:    the zip crate

7. Write Cache.json: "{triple}/NODE/{major}" -> "v{full}"
8. Append any new binary path to .gitattributes for Git LFS
```

Downloads for all platforms run concurrently using Tokio's async I/O.

## Download integrity verification

There is none today. `Source/Download.rs` states it twice - the pipeline cleans up
temporary files on completion "(no checksum verification ...)" and notes that
"checksum verification is not performed today, so checksum mismatches cannot
arise". `SideCar/Cargo.toml` declares no hashing crate, and no code path fetches
`SHASUMS256.txt`.

That is a real limitation, not a documentation gap: an archive is trusted on the
strength of TLS to `nodejs.org` alone. Any statement elsewhere that this pipeline
verifies SHA-256 describes a capability the crate does not have.

## Cache schema

`DownloadCache` is a single flat map:

```json
{
	"Entries": {
		"aarch64-apple-darwin/NODE/24": "v24.18.0",
		"x86_64-unknown-linux-gnu/NODE/16": "v16.20.2"
	}
}
```

| Field | Type   | Description                                                    |
| ----- | ------ | -------------------------------------------------------------- |
| Key   | String | `{target-triple}/{sidecar-name}/{major-version}`               |
| Value | String | The full version last downloaded successfully, e.g. `v24.18.0` |

`Load()` treats a missing or unparsable file as an empty cache and logs it, so a
corrupt `Cache.json` costs a re-download rather than a failure. There is no
`sha256`, `path`, `downloaded_at` or `size` field.

## Cache directory structure

```text
SideCar/
    aarch64-apple-darwin/
        NODE/
            20/
                bin/node
                include/
                lib/
                share/
                LICENSE
            24/
                ...
    x86_64-pc-windows-msvc/
        NODE/
            24/
                node.exe
                ...
    Cache.json
    .gitattributes     <- maintained by the download tool for Git LFS
```

Each major directory holds a full Node distribution, because the archive is
extracted whole rather than cherry-picked for the binary.

## Handling version mismatches

A "mismatch" is just a cache miss: the key includes the major version, so asking
for `24` when the cache holds `22` produces a new key and a fresh download. Old
majors are not deleted; they accumulate until the tree is cleared by hand.

> [!NOTE]
> Because the sidecar table lists nine majors, a full run vendors nine Node
> distributions per platform. That is deliberate - the editor can be pointed at
> an older major without re-running the pipeline - but it makes the populated
> tree large, which is why it is not committed.

## Git LFS management

The pipeline reads the existing [`.gitattributes`](https://github.com/CodeEditorLand/SideCar/tree/Current/.gitattributes) at the root of the [SideCar](https://github.com/CodeEditorLand/SideCar)
directory and appends LFS tracking rules for any new binary paths it creates:

```text
SideCar/aarch64-apple-darwin/**/* filter=lfs diff=lfs merge=lfs -text
```

One rule is added per target triple directory. Existing rules are not duplicated,
so running the tool repeatedly is idempotent with respect to `.gitattributes`.

## Module reference

| File                                                                                                          | Purpose                                                                                                     |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `Source/Download.rs`                                                                                          | Platform matrix, sidecar list, version index, parallel download, extraction, `Cache.json`, `.gitattributes` |
| `Source/Library.rs`                                                                                           | `pub mod Download;`                                                                                         |
| `Source/main.rs`                                                                                              | Entry point for the `SideCar` binary                                                                        |
| [`build.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/build.rs)                                 | Cargo build script: `rerun-if-changed` entries and a version env var; copies nothing                        |
| [`Resource/dns-override.js`](https://github.com/CodeEditorLand/SideCar/tree/Current/Resource/dns-override.js) | Preload script pointing a spawned Node runtime at the local DNS server                                      |
| [`Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json)                             | JSON manifest mapping `{triple}/{name}/{major}` to the resolved full version                                |

## Related Documentation

- [SideCar element overview](/Doc/sidecar)
- [Mountain deep dive](/Doc/deep-dive-mountain)
- [Process management internals](/Doc/mountain)
- [Architecture overview](/Doc/architecture)

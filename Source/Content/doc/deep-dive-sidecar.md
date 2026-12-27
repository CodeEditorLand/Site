---
title: "SideCar - Deep Dive"
navTitle: "SideCar"
section: "Deep Dive"
order: 10
description: "Platform triple matrix, the vendoring pipeline, SHASUMS256.txt checksum verification, the Cache.json schema, the per-triple Node distribution layout, the SideCarServe launcher, and remaining integrity limits."
---

<a id="sidecar---deep-dive"></a>

[SideCar](https://github.com/CodeEditorLand/SideCar) provides the technical foundation for the binary
distribution layer within the [Land](https://github.com/CodeEditorLand/Land) project. **[SideCar](https://github.com/CodeEditorLand/SideCar)** manages pre-compiled,
platform-specific runtime binaries (primarily Node.js) so that the [Land](https://github.com/CodeEditorLand/Land) editor
can bundle vendored runtimes without requiring users to install them separately.

The current `Element/SideCar` checkout is `f05b0e44` (2026-12-26), pinned by
`Element` `a0dcb144`; Land root HEAD `d8c80b5f` still records `Element` at
`cc2ebac2` (SideCar `c6f42a83`). Commit `f05b0e4` is the latest functional
change: it refuses unverified downloads when fetching the checksum list fails.
The crate no longer depends on [Mist](https://github.com/CodeEditorLand/Mist) and
no longer ships `Resource/dns-override.js`.

---

## Architecture

[SideCar](https://github.com/CodeEditorLand/SideCar) is one crate with three binaries and a vendoring module. `SideCar`
(`Configuration/Source/Main.rs`) initialises telemetry and runs the pipeline;
`Download` (`Configuration/Source/Bin/Download.rs`) exposes the same pipeline
through the `Download` CLI (default verb `Vendor`); `SideCarServe`
(`Configuration/Source/Serve.rs`) resolves a Node binary and a tree holding
`serve.js`, then launches the node-served workbench. `Configuration/Source/Library.rs`
is the library root (`LibrarySideCar`). There is no spawn helper for Cocoon in
this crate - [Mountain](https://github.com/CodeEditorLand/Mountain) resolves the
vendored binary itself.

<img src="/Mermaid/2d1ca0004138ea30.svg" alt="Mermaid diagram" />

---

## Key Modules

| Path                                                                                                                          | Description                                                                                                                         |
| :---------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------- |
| [`Configuration/Source/Download.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Configuration/Source/Download.rs) | The pipeline entry: telemetry init, logger, layout, cache load, version index fetch, task generation, parallel download, cache save |
| `Configuration/Source/Download/Support/Layout/`                                                                               | `GetPlatformMatrix`, `GetSidecarsToFetch`, `GetBaseSidecarDirectory`, `FindBaseSidecarDirectory`, `UpdateGitattributes`             |
| `Configuration/Source/Download/Support/Network/`                                                                              | `FetchNodeVersions`, `ResolveLatestPatchVersion`, `DownloadFile`, `ParseChecksum`, `SHA256File`, `VerifyChecksum`                   |
| `Configuration/Source/Download/Support/Tasks/`                                                                                | `DownloadTask`, `ProcessDownloadTask`, `ExtractArchive`, `DownloadCache`, `ArchiveType`                                             |
| `Configuration/Source/Download/RequestTimeout.rs`, `ConnectTimeout.rs`                                                        | `600 s` total per-request timeout and `30 s` connect timeout                                                                        |
| [`Configuration/Source/Library.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Configuration/Source/Library.rs)   | Library root (`LibrarySideCar`); re-exports the CLI, Download and support modules                                                   |
| [`Configuration/Source/Main.rs`](https://github.com/CodeEditorLand/SideCar/tree/Current/Configuration/Source/Main.rs)         | `SideCar` entry point: telemetry init, then `Download::Fn()`                                                                        |
| `Configuration/Source/Bin/Download.rs`                                                                                        | `Download` entry point: parses the `Download` CLI and dispatches through `CLI::Download::Run::Fn`                                   |
| `Configuration/Source/Serve.rs`, `Configuration/Source/CLI/Serve/`                                                            | `SideCarServe` entry point and CLI: `--Tree`, `--Node`, `--Port` resolution, spawns `serve.js` and propagates its exit status       |
| `Configuration/Build.rs`                                                                                                      | Cargo build script: emits package version and build identity                                                                        |
| [`Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json)                                             | Records which full version was last resolved for each `{triple}/NODE/{major}`                                                       |
| [`.gitattributes`](https://github.com/CodeEditorLand/SideCar/tree/Current/.gitattributes)                                     | Maintained by the pipeline so large binaries are tracked with Git LFS                                                               |

---

## Data Flow

<img src="/Mermaid/437ef5e8ea10ac60.svg" alt="Mermaid diagram" />

### The vendoring pipeline

`Download::Fn()` runs in three phases.

**1. Task generation.** `GetPlatformMatrix()` returns the platform list, and
`GetSidecarsToFetch()` returns the sidecar list. Both are compiled into the
crate - there is no environment variable that changes them:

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

**2. Version resolution.** `FetchNodeVersions()` reads
`https://nodejs.org/dist/index.json` once; a non-success status or malformed
JSON is an error. `ResolveLatestPatchVersion(major, versions)` picks the first
index entry starting `v{major}.` (the index is newest-first). A task whose
major has no published version is skipped with a warning and dropped rather
than failing the run.

**3. Download, verify and place.** Each task streams the archive to a temporary
directory under `Temporary/`, checks `Content-Length`, fetches the sibling
`SHASUMS256.txt`, compares the archive's SHA-256, extracts the full archive
under `{triple}/NODE/{major}/`, and records the resolved full version in
`Cache.json`. The HTTP client sets an explicit `600 s` total request timeout and
`30 s` connect timeout. Downloads run concurrently; a failed, cancelled or
panicked task is reported in one aggregate error naming the failing count.

### Build-Time Selection

The vendored tree is consumed at build time, not copied by this crate's
`build.rs`. The per-triple directory holds a complete Node distribution, so the
consumer picks `{triple}/NODE/{major}/bin/node` (or `node.exe` on Windows) from
the tree it needs.

### Runtime spawn

At runtime [Mountain](https://github.com/CodeEditorLand/Mountain) selects the
vendored Node.js binary for its target triple and spawns
[Cocoon](https://github.com/CodeEditorLand/Cocoon); the resolver lives in
Mountain, not in SideCar. The crate itself has no Cocoon spawn helper and no
DNS-override preload: DNS policy is not wired through SideCar in the current
checkout. `SideCarServe` is a separate launcher for node-served workbench
trees, not the Cocoon path.

---

## Integration Points

| Connecting Element                                         | Direction          | Mechanism                 | Description                                                                                                                                                               |
| :--------------------------------------------------------- | :----------------- | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Consumer           | Vendored tree             | [Mountain](https://github.com/CodeEditorLand/Mountain) selects the Node.js binary for its target triple from the vendored tree                                            |
| **[Maintain](https://github.com/CodeEditorLand/Maintain)** | Consumer           | `node-runtime` provider   | Build orchestration consumes the vendored runtime through the assembly's `node-runtime` provider                                                                          |
| **[Rest](https://github.com/CodeEditorLand/Rest)**         | Consumer           | `SideCarServe`            | `SideCarServe` resolves Node and the served tree and runs `serve.js --port <Port> --without-connection-token`                                                             |
| **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**     | Runtime dependency | Spawned process           | [Mountain](https://github.com/CodeEditorLand/Mountain) spawns [Cocoon](https://github.com/CodeEditorLand/Cocoon) using the vendored Node.js binary from the SideCar store |
| **Tauri**                                                  | Consumer           | Sidecar resource bundling | Tauri bundles the selected binary into the platform installer                                                                                                             |

---

## Configuration

| Parameter           | Convention / Value                                                                                                               | Description                                                       |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------- |
| Directory structure | `{target-triple}/NODE/{major}/`                                                                                                  | Full runtime distribution, not a single binary                    |
| Target triples      | `x86_64-pc-windows-msvc`, `aarch64-apple-darwin`, `x86_64-unknown-linux-gnu`, `aarch64-unknown-linux-gnu`, `x86_64-apple-darwin` | The five `GetPlatformMatrix()` entries                            |
| Node.js majors      | `16` through `24`                                                                                                                | The nine entries in `GetSidecarsToFetch()`                        |
| Cache file          | [`Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json)                                                | JSON map of `{ "[triple]/NODE/[major]": "[resolved-version]" }`   |
| Git LFS             | [`.gitattributes`](https://github.com/CodeEditorLand/SideCar/tree/Current/.gitattributes) auto-updated                           | Binary paths tracked via LFS                                      |
| Log level           | `RUST_LOG`                                                                                                                       | `error`, `warn`, `info`, `debug` or `trace`; defaults to `info`   |
| Request timeouts    | `600 s` total, `30 s` connect                                                                                                    | Fixed constants for the shared vendoring HTTP client              |
| Serve launcher      | `--Tree`/`LandTree`, `--Node`/`Node`, `--Port`/`Port` (default `8145`)                                                           | `SideCarServe` inputs; `serve.js` runs without a connection token |

The SideCar directory is not committed to version control in its populated form.
Developers run the Download tool once during initial project setup, and CI
environments run it as part of the release pipeline.

---

## Platform triple detection

There is no runtime triple detection in the pipeline: `GetPlatformMatrix()` is a
fixed table, and it downloads every platform on every run. The mapping from Rust
target triple to Node.js download identifier is the one in the table above.

At build time the consumer's own tooling reads `CARGO_BUILD_TARGET` to decide
which subdirectory to use; Maintain's build transaction resolves the target
triple for the build. `SideCarServe` instead maps the current host to
`{ARCH}-{OS}` and selects the highest vendored `NODE/<version>` directory that
has a binary.

## Binary resolution cascade

```text
1. GetPlatformMatrix()  -> five triples
2. GetSidecarsToFetch() -> NODE x {24..16}
3. FetchNodeVersions()  -> https://nodejs.org/dist/index.json, once per run
4. ResolveLatestPatchVersion(major, versions)
       RESOLVED: continue
       NOT FOUND: log and skip this task

5. HTTP GET https://nodejs.org/dist/v{full}/node-v{full}-{identifier}.{ext}
       Stream to a temporary file under Temporary/, check Content-Length

6. GET the sibling SHASUMS256.txt
       Compare its entry for the archive with SHA-256 of the downloaded file
       404 for the list: skip with warning
       Other fetch/status failure, missing entry or mismatch: refuse (and remove file)

7. Extract the full archive under {triple}/NODE/{major}/
       .tar.gz: flate2 + tar
       .zip:    the zip crate

8. Write Cache.json: "{triple}/NODE/{major}" -> "v{full}"
9. Append any new binary path to .gitattributes for Git LFS
```

---

## Download integrity verification

Integrity verification is implemented in the current checkout.

- `DownloadFile::Fn` streams the archive and checks `Content-Length`, then calls
  `VerifyChecksum::Fn`.
- `VerifyChecksum::Fn` derives the sibling URL `{base}/SHASUMS256.txt`, fetches
  it, parses the entry whose file name matches the archive, hashes the
  downloaded file with SHA-256 (64 KiB chunks via `sha2`) and compares.
- A missing entry or digest mismatch is an error; a mismatched file is removed.
- Only `404 Not Found` for the checksum list is treated as "this host publishes
  no checksums" and skips verification with a warning. A network failure or any
  other non-success status refuses the download (`f05b0e4`, 2026-12-26).
- `ParseChecksum` takes the first matching entry and lower-cases the digest.

Limits: `SHASUMS256.txt` is fetched from the same host over the same TLS
connection as the archive. There is no independent signature over the checksum
list, no pinned expected digest, and no verification when a host genuinely
returns 404. An archive is otherwise trusted on the strength of TLS to
`nodejs.org`.

## Cache schema

`DownloadCache` is a single flat map:

```json
{
	"Entries": {
		"aarch64-apple-darwin/NODE/24": "v24.24.0",
		"x86_64-unknown-linux-gnu/NODE/16": "v16.20.2"
	}
}
```

| Field | Type   | Description                                                    |
| ----- | ------ | -------------------------------------------------------------- |
| Key   | String | `{target-triple}/NODE/{major-version}`                         |
| Value | String | The full version last downloaded successfully, e.g. `v24.24.0` |

`Load()` treats a missing, unreadable or malformed file as an empty cache and
logs it, so a corrupt `Cache.json` costs a re-download rather than a failure.
There is no `sha256`, `path`, `downloaded_at` or `size` field.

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
    Temporary/         <- per-task temporary directories during vendoring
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

| File                                                                              | Purpose                                                                                           |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `Configuration/Source/Download.rs`                                                | Pipeline entry: layout, cache, index, task generation, cache save                                 |
| `Configuration/Source/Download/Support/Layout/`                                   | Platform matrix, sidecar list, base directory, `.gitattributes`                                   |
| `Configuration/Source/Download/Support/Network/`                                  | Index fetch, version resolution, download, `SHASUMS256.txt` parse, SHA-256, checksum verification |
| `Configuration/Source/Download/Support/Tasks/`                                    | Task model, download/extract/install, cache load/save                                             |
| `Configuration/Source/Library.rs`                                                 | Library root (`LibrarySideCar`)                                                                   |
| `Configuration/Source/Main.rs`                                                    | Entry point for the `SideCar` binary                                                              |
| `Configuration/Source/Bin/Download.rs`                                            | Entry point for the `Download` binary                                                             |
| `Configuration/Source/Serve.rs`, `Configuration/Source/CLI/Serve/`                | `SideCarServe` launcher: Node/tree/port resolution, `serve.js` spawn, exit propagation            |
| `Configuration/Build.rs`                                                          | Cargo build script: emits version and build identity                                              |
| [`Cache.json`](https://github.com/CodeEditorLand/SideCar/tree/Current/Cache.json) | JSON manifest mapping `{triple}/NODE/{major}` to the resolved full version                        |

## Related Documentation

- [SideCar element overview](/Doc/sidecar)
- [Mountain deep dive](/Doc/deep-dive-mountain)
- [Process management internals](/Doc/mountain)
- [Architecture overview](/Doc/architecture)

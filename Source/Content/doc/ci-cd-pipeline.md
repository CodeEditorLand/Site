---
title: "CI/CD Pipeline"
section: "Guide"
order: 4
description: "The three workflow files in Land/.github/workflows - what each one actually runs, what was removed, and the local checks that currently have no CI gate."
---

The desktop build is a local Maintain operation, not a CI job. The repository
does **not** currently run a build, test, lint or format workflow on pull
requests. This page states what GitHub actually runs, what it does not, and
which checks are local-only so a green check list is not mistaken for a tested
build.

The build itself - route profiles, generated Cargo configs, stages and artifacts

- is covered by [Build Pipeline](/Doc/build-pipeline), [Build Matrix](/Doc/build-matrix)
  and [Reactor Build](/Doc/reactor-build).

## What runs, and when

Only three workflow files exist at HEAD under `Land/.github/workflows/`:

| Workflow         | Trigger                                                             | Job                                       | What it actually does                                                                                                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Auto.yml`       | Daily schedule at `00:00` UTC, `workflow_dispatch`, `workflow_call` | `Commit` on `ubuntu-latest`               | Checks out the repository, refreshes only the timestamp line in `.github/Update.md`, commits that file as `Auto` when it changed (`chore(auto): refresh update timestamp`), and pushes to `Current`.                                   |
| `GitHub.yml`     | `issues` opened, `pull_request` opened                              | `Assign` on `ubuntu-latest`               | Runs `pozil/auto-assign-issue@v4.1.0` with `numOfAssignee: 1` to assign the new issue or pull request to the configured maintainer.                                                                                                    |
| `Dependabot.yml` | `pull_request`                                                      | `Approve` then `Merge` on `ubuntu-latest` | For pull requests authored by `dependabot[bot]`, fetches metadata, approves with `gh pr review --approve`, then enables auto-merge with `gh pr merge --auto --merge`. Both jobs are gated on the actor and PR author being Dependabot. |

Each workflow has a concurrency group and cancels an in-progress run of the
same workflow and ref. The jobs are maintenance and repository automation;
none checks out the code to compile it or run its tests.

## What was removed

The `Rust.yml`, `JavaScript.yml` and `Python.yml` workflows were added on
2026-12-26 in commit `5c2e3bd0` and removed later the same day in `51ab92e4`.
They are not present at HEAD and are not pending jobs. Any page or badge that
still claims a stable/nightly Rust matrix, a Node 18/19/20 matrix, or a Python
ruff check on every pull request is describing a retired workflow.

There is also no `Node.yml` or `NPM.yml` in the current repository, and no
release workflow that publishes an installer or npm package. The build and
release commands remain local.

## What CI does not do

- **No build or packaging.** No workflow runs `Maintain Build`, Cargo, Tauri,
  an Element `prepublishOnly` script or a platform bundler. A green pull request
  does not mean an `.app`, executable, server tree or installer was produced.
- **No test, lint or format gate.** No workflow runs `cargo test`, `cargo fmt
--check`, Vitest, TypeScript checking, Prettier or `MatrixCheck`.
- **No release publication.** No installer, signature or checksum is published
  by these workflows.
- **No feature-on proof.** Even when a local check is run, a default Cargo
  build does not compile the opt-in Reactor slices. Feature-gated work needs a
  feature-on check such as `--features ReactorBackend`.
- **No compatibility certification.** The local coverage checker verifies that
  derived summary counts match the rows in the matrix. It does not verify that
  a row's status claim matches the implementation.

## Local checks you can run

These are ordinary local commands, not steps a workflow currently executes.
Run the ones relevant to the change and include their actual results in the
pull request.

### Rust

```sh
cargo fmt --all -- --check

# Default build and a focused Reactor check
cargo check -p Mountain --offline --lib
cargo check -p Mountain --offline --lib --features ReactorBackend
cargo test -p Reactor --offline --test Round

# Feature-gate honesty
cargo test -p Mountain --offline --test FeatureGates
```

The active toolchain is pinned by `Land/rust-toolchain.toml`; the workspace
`rust-version` in `Cargo.toml` is the MSRV declaration. See
[Installation](/Doc/installation) for prerequisites.

### JavaScript, TypeScript and generated artifacts

From the Land root, the root `package.json` exposes these local scripts:

```sh
pnpm run FormatCheck     # prettier --check --ignore-path .prettierignore .
pnpm run MatrixCheck     # node Script/CheckCoverageMatrix.mjs
pnpm run TypeCheck       # turbo run type-check
pnpm run Test            # turbo run test --filter=@codeeditorland/*
pnpm run prepublishOnly  # turbo run prepublishOnly
```

`Format` is `cargo run -p Maintain -- Format`, not a JavaScript formatter.
`prepublishOnly` is the package build fan-out; it is not a release workflow and
it does not run from CI. The exact package coverage and current failures depend
on the Element and platform, so report the commands you ran rather than
assuming a root script proves the whole workspace.

### Coverage matrix

```sh
node Script/CheckCoverageMatrix.mjs
pnpm MatrixCheck
```

The checker recomputes the summary tables and prose operation count from the
per-operation rows in `Documentation/GitHub/VSCode-API-Coverage-Matrix.md`.
`--Fix` rewrites only those derived numbers; `--Matrix <path>` selects another
matrix file. A clean run currently reports:

```text
Coverage matrix is consistent: 105 operations across 16 namespace groups.
```

That is consistency of the snapshot, not a live parity test. The recorded
matrix and its scope are discussed on [Coverage](/Doc/coverage).

## Automation that still writes to the repository

`Auto.yml` is the one workflow whose job is to commit to the repository. It
does not stage the whole tree. It edits the `Update:` line in
`.github/Update.md` to the current UTC timestamp, stages that single file, and
commits only when it differs:

```sh
git add .github/Update.md
git diff --cached --quiet || git commit -m "chore(auto): refresh update timestamp"
```

A commit authored by `Auto` with that message and a timestamp-only change in
`.github/Update.md` came from this schedule. `GitHub.yml` assigns new issues
and pull requests; `Dependabot.yml` approves and auto-merges Dependabot pull
requests. None of the three is a quality gate.

## Related Documentation

- [Build Pipeline](/Doc/build-pipeline) - stages, profiles and generated configs.
- [Build Matrix](/Doc/build-matrix) - the build dimensions and environment.
- [Reactor Build](/Doc/reactor-build) - feature-on commands and cache switches.
- [Getting Started](/Doc/getting-started) - the build walked step by step.
- [Quickstart](/Doc/quickstart) - the commands alone.
- [Contributing](/Doc/contributing) - pull requests and local checks.
- [Coverage](/Doc/coverage) - what the coverage matrix does and does not prove.

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

---
title: "Contributing"
section: "Development"
order: 0
description:
    "How to contribute bug reports, pull requests, documentation, and extension
    compatibility reports to the Land code editor project, including code
    style, commit conventions, and security reporting."
---

[Land](https://github.com/CodeEditorLand/Land) is a CC0-licensed open-source project maintained by [PlayForm](https://PlayForm.Cloud) in Sofia,
Bulgaria, with funding from the NLnet NGI0 Commons Fund. All contributions -
code, documentation, bug reports, and extension compatibility reports - are
welcome. No CLA or copyright assignment is required. All code is dedicated to
the public domain.

---

## Code of Conduct 📜

All contributors must follow the
[Contributor Covenant 2.1](https://www.contributor-covenant.org/version/2/1/code_of_conduct.html),
which the project has adopted without modification. Violations may be reported
to [Community@Editor.Land](mailto:Community@Editor.Land). The enforcement ladder
runs from private correction through temporary and permanent ban.

---

## What Contributions Are Accepted ✅

| Contribution                    | Where to send it                 | What to include                                                                                                                                                                                         | Note                                                                                                                        |
| ------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Bug reports                     | A GitHub issue                   | Reproduction steps, the [Land](https://github.com/CodeEditorLand/Land) version, and the platform (macOS/Linux/Windows). Include the FIDDEE log content if the bug involves startup or extension loading | The more specific the reproduction, the faster it gets triaged                                                              |
| Pull requests                   | A pull request against `Current` | Code fixes, new IPC handlers, TypeScript API coverage improvements, documentation updates, and test additions are all accepted                                                                          | Complex changes benefit from a brief issue or discussion before work begins                                                 |
| Documentation                   | A pull request against `Current` | Corrections or additions to files under [`Land/Documentation/GitHub/`](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub) and the Site source at `Site/Source/Content/`          | Documentation PRs have a lower review bar than code PRs                                                                     |
| Extension compatibility reports | A GitHub issue                   | If a VS Code extension fails in [Land](https://github.com/CodeEditorLand/Land), report the extension name, the failing API call, the error message, and the extension version                           | This helps prioritize [Cocoon](https://github.com/CodeEditorLand/Cocoon) API coverage work. Even partial reports are useful |

---

## Pull Request Process 🔀

1. Fork the repository and create a branch from `Current`. The `Current` branch
   is the main integration target - never branch from `main`.

2. Make changes in the branch. Keep each PR focused on a single concern.
   Separate refactoring from feature work into different PRs.

3. Open a pull request targeting the `Current` branch of the upstream
   repository. Ensure the PR description explains what the change does, why it
   is needed, and how it was tested. Reference any related issues.

4. Run the checks relevant to the tree you changed before requesting review.
   The repository does not currently have an automated build, test, lint or
   format workflow that gates a pull request: the remaining workflows handle
   automatic maintenance, issue/PR assignment and Dependabot. Run the local
   commands documented below and in [CI/CD Pipeline](/Doc/ci-cd-pipeline),
   and include the exact commands and results in the PR description. A green
   workflow list is not evidence that a build or test passed.

5. A maintainer reviews the PR. Review feedback should be addressed with
   additional commits (not rebased force-pushes) to make incremental review
   easier. Squash merge is used at merge time.

> [!IMPORTANT] [Land](https://github.com/CodeEditorLand/Land) uses `Current` as the integration target, not `main`.
> Pull requests opened against `main` will be redirected.

---

## Commit Message Style 💬

| Rule                         | Detail                                                                                                                                                            |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Subject line mood            | Write imperative-mood subject lines: "Add handler for `nativeHost:quit`", not "Added handler" or "Adds handler"                                                   |
| Subject line length          | Keep the subject line under 72 characters                                                                                                                         |
| Body                         | Use the body (blank line after subject) for motivation and context when the change is non-obvious: why the approach was chosen, what alternatives were considered |
| Attribution                  | Do not add `Co-Authored-By` or attribution trailers of any kind                                                                                                   |
| Agent and session references | Do not reference agent names, session identifiers, or tool names in commit messages or code comments                                                              |
| Decoration                   | Do not use emoji or ASCII art in commit subjects                                                                                                                  |

---

## What Not to Do 🚫

> [!WARNING] The following actions will break the repository or build and must
> never be done.

- **Never `git add .`** anywhere in the repository. Each Element is a Git
  submodule; `git add .` converts submodule gitlinks into trees, corrupting the
  index. Always stage files by name: `git add Source/Path/To/File.rs`.

- **Never edit `Target/` directories** inside Land, any Element or any shared
  Substrate crate. These are build outputs generated from `Public/` or
  `Source/`. Edit the source; rebuild.

- **Never edit `Dependency/Microsoft/Dependency/Editor/src/vs/**`.**
  This is the vendored VS Code source; changes here are overwritten on every
  upstream sync.

- **Do not recurse submodules** (`git submodule update --recursive`). Each
  Element is managed on its own branch independently.

- **Do not upgrade the Rust toolchain** without auditing the
  `[patch.crates-io]` redirects and pinned dependencies in
  [`Cargo.toml`](https://github.com/CodeEditorLand/Land/tree/Current/Cargo.toml)
  that are version-sensitive.

---

## Code Style 📐

### TypeScript Style Guide

- Filenames are PascalCase (`MyModule.ts`). Single `export default` per file,
  anonymous, no named re-exports.
- Use `import type` for type-only imports; `await import()` for runtime values.
- Formatter: Prettier, configured by the repository. For Site changes, run
  `pnpm run Format`; the script reports which language passes ran. There is
  no Biome configuration in Site.
- Tab indentation, line width 80.
- Arrow-async functions (`const Fn = async () => { ... }`). Prefer arrow
  functions over `function` declarations.
- `satisfies` pattern for typed literals over explicit type annotations.
- The em quad character U+2001 is the only permitted separator character in
  display strings.

### Rust Style Guide

- Edition 2024. The workspace `rust-version` in `Cargo.toml` is the MSRV
  declaration; the active compiler channel and components are pinned in
  [`rust-toolchain.toml`](https://github.com/CodeEditorLand/Land/tree/Current/rust-toolchain.toml).
- Run `cargo fmt` before committing. The workspace [`rustfmt.toml`](https://github.com/CodeEditorLand/Land/tree/Current/rustfmt.toml) sets rules.
- Follow the module's existing ownership and export conventions. Shared
  Substrate crates such as `Reactor` re-export their public surface from the
  crate root; do not add a second re-export path that makes one item reachable
  under two names.
- Filenames follow the same PascalCase convention as TypeScript.
- Follow clippy warnings. New code should introduce zero new clippy warnings.

### Icons and Images

Icons must come from [`editor.land/Image/`](https://github.com/CodeEditorLand/Land) only. Never reference external CDN
URLs in source or documentation. This rule applies to all project documentation,
the WebSite, and the application UI.

---

## Testing 🧪

[Land](https://github.com/CodeEditorLand/Land) uses a tiered testing strategy:

**Rust tests.** Unit tests live alongside the code with `#[cfg(test)]` modules,
and integration targets live under the owning crate's `Test/` tree. Examples:

```sh
cargo test -p Reactor --offline --test Round
cargo test -p Maintain --offline --lib
cargo check -p Mountain --offline --lib --features ReactorBackend
```

The Reactor gates are opt-in. A passing default build does not prove a
feature-gated slice compiled; run the feature-on check for the slice you
changed. The recorded Reactor and Element test results, their scope and known
platform failures are stated in the [Reactor](/Doc/reactor) and element pages.

**TypeScript tests.** [Cocoon](https://github.com/CodeEditorLand/Cocoon) and [Wind](https://github.com/CodeEditorLand/Wind) use Vitest as the test runner. Their
`package.json` files each define `test` as `vitest --run` and depend on
`vitest` 5.1.2; run `pnpm test` inside
[`Element/Cocoon`](https://github.com/CodeEditorLand/Cocoon/tree/Current) or [`Element/Wind`](https://github.com/CodeEditorLand/Wind/tree/Current).
Neither package lists an Effect-TS dependency. The earlier description of
Effect-TS `TestClock`/`TestEnvironment` service tests is historical design
vocabulary, not the current test tooling.

**Build and launch checks.** A smoke test needs the built artifact for the
profile you are testing. Builds go through `Maintain Build --Profile <name>`
(or a generated Cargo alias for a Rust-only check); use
[Getting Started](/Doc/getting-started) for the full flow. Do not treat a
compiler check as a launch test, and do not describe an older debug package as
a build of the current source.

---

## Security Issues 🔒

Do not file GitHub issues for security vulnerabilities. Send a private report
through
[GitHub Security Advisories](https://github.com/CodeEditorLand/Land/security/advisories/new)
or email [Source/Open@Editor.Land](mailto:Source/Open@Editor.Land). Security
reports are acknowledged within 72 hours. The project uses GitHub's private
vulnerability reporting workflow for coordinated disclosure.

---

## Related Documentation 🔗

- [Getting Started](/Doc/getting-started) - build the
  project from source
- [Project Structure](/Doc/project-structure) - element
  layout and naming conventions
- [CI/CD Pipeline](/Doc/ci-cd-pipeline) - what runs on
  every pull request
- [Code of Conduct](https://github.com/CodeEditorLand/Land/blob/Current/CODE_OF_CONDUCT.md)
- [Security Policy](https://github.com/CodeEditorLand/Land/blob/Current/SECURITY.md)

## Funding 💎

[Land](https://github.com/CodeEditorLand/Land)'s development is funded by the **NLnet NGI0 Commons Fund**, a European
initiative supporting open-source infrastructure. The project is maintained by
**[PlayForm](https://PlayForm.Cloud)** (Sofia, Bulgaria) as a non-profit effort. All code is dedicated to
the public domain under CC0 - no CLA required, no copyright assignment, no
restrictions on use.

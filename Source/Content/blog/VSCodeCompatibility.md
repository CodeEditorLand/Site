---
title: "VS Code Extension Compatibility in Land"
summary: "How Cocoon hosts unmodified VS Code extensions today, what the dated
    105-operation matrix says (55 Working, 6 limits, 1 always undefined, 43
    Partial), and why routing metadata is not semantic parity."
publishedAt: "2026-05-23"
tags: ["Extensions", "VS Code", "Compatibility"]
author: "CodeEditorLand"
readTime: 7
---

> **Updated 2026-12-27.** The original 2026-05-23 post quoted "approximately
> 88%" weighted coverage and described an Effect-TS Cocoon runtime. Both are
> retired. This rewrite uses the current vanilla extension-host architecture
> and the dated 105-operation matrix at Land HEAD. No unsourced percentage is
> published here.

[Land](https://github.com/CodeEditorLand/Land)'s active compatibility path is
[`Cocoon`](https://github.com/CodeEditorLand/Cocoon). Cocoon hosts the vanilla
VS Code extension host compiled by
[Rest](https://github.com/CodeEditorLand/Rest)
(`out/vs/workbench/api/node/extensionHostProcess.js`) and speaks the stock
`RPCProtocol` / `MainContext` protocol with it. Extensions load from their
normal folders and call the standard `vscode` API. There is no custom
`ApiFactory`, module interceptor or Effect-TS runtime in the current source.

That means Land can make a useful, scoped claim: installed VS Code extensions
run unmodified through Cocoon **when the APIs they use are implemented**. The
matrix below is the current measure of which operations are Working, limited or
Partial.

## Current Coverage: 105 Operations, Dated 2026-12-27

The source of truth is
`Land/Documentation/GitHub/VSCode-API-Coverage-Matrix.md`. The derived summary
was verified consistent by `node Script/CheckCoverageMatrix.mjs` at the
2026-12-27 refresh:

```text
Coverage matrix is consistent: 105 operations across 16 namespace groups.
```

| Status                     | Operations |
| :------------------------- | ---------: |
| Working                    |     **55** |
| Working (limits)           |      **6** |
| Working (always undefined) |      **1** |
| Partial                    |     **43** |

The always-undefined row is `vscode.env`'s `remoteName`/`remoteAuthority`,
counted under limits in the namespace table. The per-operation tables and gap
register in the matrix are authoritative. The checker validates the summary
shape and arithmetic; it does not prove that a status claim matches the
implementation.

The 43 Partial operations are unevenly distributed. `vscode.commands`,
`vscode.window` editors, `vscode.extensions` and `vscode.l10n` are fully Working
in the matrix. `vscode.languages` has 14 of 18 operations Partial, `vscode.debug`
5 of 7, `vscode.tasks` 3 of 4, and `vscode.authentication`, `vscode.notebooks`,
`vscode.tests` and `vscode.chat`/`vscode.lm` are all Partial. In several
Partial families registrations and notifications are acknowledged while backend
behavior or queries remain incomplete. An extension using those APIs may
activate without getting full behavior.

## Metadata and Routing Are Not Semantic Parity

Two other numbers are useful for routing but are not a compatibility
percentage:

- **Effective `VSCodeAPI` routing table: 223 rows** — 74 Native, 41 Relay,
  108 Discard, 0 Passthrough. This classifies how each surface is handled
  (native Mountain, relayed through the host, explicitly discarded, or passed
  through), not whether every behavior is complete.
- **Conformance report: 61 suites, 2,645 checks, 2,645 passed, 0 failed,
  0 gaps, 0 unsupported; 2,327 certificates, 305 exact certificates/surfaces,
  61 families.** Only behavioural suites can grant `Exact`; structural
  routing/schema/coverage checks never do. So only **305 of 2,327** certificates
  are exact.

Routing and metadata coverage can therefore look high while semantic parity is
uneven, concentrated in language features, debug, authentication, notebooks,
tests and chat. The 105-operation matrix is the readable summary; the
conformance artifact is evidence about the covered families, not a claim of
full VS Code parity.

## How Cocoon Hosts Extensions

The current compatibility architecture is:

1. **Vanilla extension host compiled by Rest.** Rest compiles the vendored VS
   Code source with OXC and publishes the tree at
   `Element/Rest/Target/Microsoft/VSCode`, including
   `out/vs/workbench/api/node/extensionHostProcess.js`. Cocoon resolves that
   output (or `LAND_VSCODE_OUT`), sets `_VSCODE_FILE_ROOT`, and imports the
   extension host in the Cocoon process on the default `CocoonInProcess` route.
2. **Stock protocol over a private loopback transport.** Cocoon opens a Unix
   socket or Windows named pipe, sets `VSCODE_EXTHOST_IPC_HOOK` and
   `VSCODE_PARENT_PID`, and runs the `Ready` → `InitData` → `Initialized` →
   `RPCProtocol` handshake (30-second default timeout). It speaks the stock
   `RPCProtocol` / `MainContext` / `ExtHostContext` protocol rather than
   reimplementing the extension API.
3. **Relay and reverse bridge.** `MainContext` calls are classified by Cocoon;
   calls that need the native host are relayed over `Vine.CocoonService` gRPC
   to Mountain's `ProcessMountainRequest`. Mountain sends reverse
   `cocoon:notify` / `cocoon:request` calls back through Cocoon's
   `Source/Protocol/Reverse.ts` onto the hosted extension host's
   `ExtHostContext` proxies. Cocoon also serves `Vine.CocoonService` gRPC on
   loopback `127.0.0.1:${COCOON_GRPC_PORT || 50052}`.

Hosting alternatives remain available: `CocoonChild` (`LAND_EXTHOST_CHILD=1`),
`WebWorker`, `Stdio`, `ServerChild` (the vanilla server owns the child) and
`None`. A crash in the hosted extension host exits the Cocoon process; Mountain
owns health monitoring and restart. See [Cocoon](/Doc/cocoon) and
[Extension Host Deep Dive](/Blog/ExtensionHostDeepDive) for the module-level
walkthrough.

## What Is Source-Backed Today

- Cocoon hosts existing extension code rather than asking authors to fork or
  rewrite it; activation, dependency ordering and `ExtensionContext` come from
  the vanilla extension host.
- Mountain contains extension scanning, manifest parsing, local VSIX install
  and uninstall routes, and extension-state updates.
- Rest owns the compiled VS Code tree consumed by Cocoon, Sky and Wind; the
  Output Element is retired and does not ship the platform bundle.
- Core command, editor/window surface, workspace, extension and l10n paths have
  Working rows in the matrix, subject to the limits above.
- Local and sideloaded extension paths work without connecting to the Microsoft
  Marketplace. Open registry and enterprise registry flows are not complete.

## In Progress and Limits

- `vscode.languages` is the largest Partial group (14 of 18 operations), with
  provider registrations and queries at varying levels of completeness.
- `vscode.debug` is 5 of 7 Partial: live getters and some adapter/task plumbing
  exist while end-to-end debug behavior has limits.
- `vscode.authentication` (3), `vscode.notebooks` (3), `vscode.tests` (2) and
  `vscode.chat`/`vscode.lm` (3) are Partial; registrations may be acknowledged
  and queries may return empty typed results without a complete backend.
- `vscode.tasks` is 3 of 4 Partial; task execution has local support and limits.
- Marketplace browsing and install flows beyond local or sideloaded sources are
  not complete.
- A public extension validation matrix naming specific extensions, versions,
  platforms and exercised APIs is still pending. The operation matrix is not a
  substitute for running real extensions.

## Reporting Compatibility Issues

If an extension that works in VS Code fails in Land, open an issue with the
extension name, version, platform, activation event and the API that failed.
That keeps compatibility work tied to real behavior instead of broad promises.
For the architecture behind the routing and conformance evidence, see
[Reactor and Proactor Cores](/Doc/reactor).

## Source References

- `Land/Documentation/GitHub/VSCode-API-Coverage-Matrix.md` (105-operation
  summary, per-operation statuses, gap register).
- `Land/Script/CheckCoverageMatrix.mjs` (read-only run at HEAD:
  `Coverage matrix is consistent: 105 operations across 16 namespace groups.`).
- `Land/Element/Cocoon/README.md`, `Source/Bootstrap/Implementation/Cocoon/Main.ts`,
  `Source/Protocol/{MainContext,Relay,Reverse,Server,Drive}.ts`.
- `Land/Element/Mountain/Configuration/Source/ProcessManagement/CocoonManagement/`.
- `Land/.notes/docs/reactor-backend-research/migration-wave-10.md` for the
  2026-12-26/27 conformance artifact counts and parity limits.
- `Site/Source/Content/Doc/cocoon.md`, `deep-dive-cocoon.md` and
  `Site/.cache/site-refresh/coverage/frontend-docs.md`.

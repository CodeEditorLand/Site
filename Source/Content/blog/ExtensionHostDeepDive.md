---
title: "Extension Host Architecture: Cocoon's Vanilla Node.js Host, Protocol Plumbing, and Parity Limits"
summary:
    "How Cocoon hosts the stock VS Code extension host compiled by Rest, speaks
    RPCProtocol/MainContext over a loopback transport, relays to Mountain over
    Vine gRPC, and what the dated 105-operation parity matrix actually says."
publishedAt: "2026-05-23"
tags: ["Extensions", "Cocoon", "Architecture", "Node.js", "VS Code"]
author: "CodeEditorLand"
readTime: 9
---

> **Updated 2026-12-27.** The original 2026-05-23 version of this post described
> Cocoon as a custom Effect-TS service stack with supervised fibers, module
> interception and an `ApiFactory` shim. The current source no longer has that
> architecture: Cocoon hosts the vanilla VS Code extension host compiled by
> Rest, in-process on the default route, with no `effect` dependency. This is a
> rewrite against the current `Element/Cocoon` source and README; the earlier
> design is noted only as history at the end.

VS Code's extension host is not a simple API surface. It expects VS Code's own
IPC bootstrap, initialization data and main-thread RPC handlers. Cocoon's
current answer is not to reimplement that machinery: **host the real extension
host in-process, speak its stock `RPCProtocol` handshake, and let the workbench
and Mountain do the rest.**

## What Cocoon Is Now

[Cocoon](https://github.com/CodeEditorLand/Cocoon) is the Node.js extension host
for [Land](https://github.com/CodeEditorLand/Land). It does not rewrite the VS
Code extension API. Instead it hosts the vanilla extension host compiled by
[Rest](https://github.com/CodeEditorLand/Rest)
(`out/vs/workbench/api/node/extensionHostProcess.js`) and speaks the stock
`RPCProtocol` / `MainContext` / `ExtHostContext` protocol with it. The entry
sets `_VSCODE_FILE_ROOT` and imports the compiled extension host directly.

| Attribute    | Current value                                                                                                                                             |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | TypeScript / JavaScript (ESM; Node.js `>=24`)                                                                                                             |
| Runtime      | Node.js; default `CocoonInProcess` route hosts the extension host in the Cocoon process                                                                   |
| Dependencies | `@codeeditorland/rest` (compiled VS Code tree and protocol modules), `@codeeditorland/wind` (build defines/configuration helpers); no `effect` dependency |
| IPC          | Stock `RPCProtocol` / `MainContext` over a private loopback socket or Windows named pipe; `Vine.CocoonService` gRPC on loopback `127.0.0.1:50052`         |
| Build        | `Rest Compile` (OXC) then `Rest Bundle` (Rolldown) via `Source/prepublishOnly.sh`                                                                         |
| Managed by   | Mountain; a crash exits Cocoon and Mountain owns restart and health monitoring                                                                            |

Extensions load from their normal folders and manifests and call the standard
`vscode` API. Cocoon owns process startup, initialization data and protocol
plumbing — not a second API shim.

## The Composition Root: `Main.ts`

`Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts` is the single
entry point and composition root over `Source/Protocol/*` and
`Bootstrap/Implementation/Cocoon/*`. Its sequence:

1. **Resolve the Rest output.** `Source/Protocol/Rest.ts` (`ResolveOut`) looks
   for `LAND_VSCODE_OUT`, `@codeeditorland/rest/Target/Microsoft/VSCode/out`,
   or sibling Rest/Static paths. That tree supplies
   `vs/workbench/api/node/extensionHostProcess.js` and the protocol modules.
2. **Build or normalize initialization data.** `Source/Protocol/InitData.ts`
   honors `LAND_INIT_DATA_FILE` when Mountain supplies a payload (normalizing
   it), or builds `InitData` from `product.json` and extension manifests scanned
   from `LAND_EXTENSION_DIRS`/the Rest `extensions/` directory.
3. **Open the private transport.** `Source/Protocol/Socket.ts` creates a Unix
   socket or Windows named pipe (or wraps an inherited socket), and the entry
   sets `VSCODE_EXTHOST_IPC_HOOK` and `VSCODE_PARENT_PID`.
4. **Start the Vine server.** `Source/Protocol/Server.ts` starts
   `Vine.CocoonService` on `127.0.0.1:${COCOON_GRPC_PORT || 50052}` beside the
   socket listener.
5. **Import the vanilla extension host.** Sets `_VSCODE_FILE_ROOT` and imports
   `extensionHostProcess.js` in the same process on the default
   `CocoonInProcess` route. There is no `--child` respawn in this path.
6. **Handshake and drive.** Runs `Ready` → `InitData` → `Initialized` →
   `RPCProtocol` (30-second default timeout), registers `MainContext` handlers
   and the reverse dispatcher, then drives `$initializeWorkspace`,
   `$initializeConfiguration`, `$startExtensionHost` and `$activateByEvent`
   through `Source/Protocol/Drive.ts`.

### Hosting and lifecycle variants

| Hosting plan                  | Behaviour                                                                                  |
| :---------------------------- | :----------------------------------------------------------------------------------------- |
| `CocoonInProcess`             | **Default.** Imports `extensionHostProcess.js` from the Rest output in the Cocoon process. |
| `CocoonChild`                 | `RunChild` (`LAND_EXTHOST_CHILD=1`); delegates to a child process.                         |
| `WebWorker`                   | `RunWorker`; `worker_threads` + `MessagePort`.                                             |
| `Stdio`                       | `RunStdio`; stdio-framed child.                                                            |
| `ServerChild`                 | Reports External and returns; the vanilla server owns the child.                           |
| `None` / unsupported (`WASM`) | No hosted extension host; unsupported hosting throws `Cocoon:Hosting:<Name>:Unsupported`.  |

Transport rows are `Pipe`, `Bridge`, `InheritedSocket`, `MessagePort` and
`Stdio`; `Hosting.ts` chooses the hosting plan and `Socket.ts` the transport.
A crash in the hosted extension host exits the Cocoon process and Mountain owns
restart. Cocoon does not spawn one process per extension on the default route,
and it does not claim per-extension preemptive fibers.

## MainContext, Relay and the Reverse Bridge

The stock extension host's `MainContext` calls are classified in
`Source/Protocol/MainContext.ts`. That module supplies six authored native
bootstrap replies and registers handlers. Calls that belong to the native host
are forwarded through `Source/Protocol/Relay.ts` to Mountain's
`Vine.CocoonService/ProcessMountainRequest` using the route-aware gRPC
transport. `Source/Bridge/MainContext.ts` installs the generated handlers that
forward `Relay` calls.

Reverse calls from Mountain/Sky arrive as `cocoon:notify` / `cocoon:request`
and are mapped by `Source/Protocol/Reverse.ts` onto the hosted extension host's
`ExtHostContext` proxies: `webview.message`, `progress.cancel`,
`configuration.changed`/`change`, `$acceptConfigurationChanged`,
`$initializeConfiguration`, `$acceptWorkspaceData`, `$deltaWorkSpaceFolders`,
`$deltaExtensions`, `$activateByEvent`, tree drag/drop, SCM history/providers,
debug focus/adapter routes, custom-editor routes, language-feature `$provide*` /
`$prepare*` calls, and more. Unmapped keys keep `Unimplemented` / `NotFound`
errors.

The generated `Source/Protocol/Generated/ReverseRoutes.ts` owns which keys and
kinds are dispatchable; hand tables in `Reverse.ts` supply payload normalization
and dynamic selectors. `ReversePolicy.ts` is the single committed authored
policy table consumed by the generator, the audit and parity tests. A recent
reconciliation in Cocoon commit `a5d2a94` removed three stale sender-derived
keys (`ExtHostChatProvider$acceptResponseDone`,
`ExtHostChatProvider$acceptResponsePart`, `$acceptTerminalProcessExit`) and
registered legacy terminal aliases, `$provideFileDecoration` and
`ExtHostDebug$sendDAPRequest` in dynamic-sender groups. That was a route-table
correction, not proof that every reverse route is behaviourally complete.

`Source/Protocol/EditorFlow.ts` keeps the editor/selection/active-editor/tab
mirror and state machine, consuming snapshots from the hosted extension host.
`Source/Protocol/Server.ts` runs the loopback gRPC server with token checks,
cancellation and extension-host frame relay.

## What Happens When an Extension Calls `vscode.window.showInformationMessage`

The current flow is stock-host-first, not a custom provider stack:

1. The extension calls the `vscode` API object provided by the hosted vanilla
   extension host. There is no `ApiFactory` or module interceptor in Cocoon.
2. The stock extension host serializes the call into a `MainContext` message
   and sends it over the private `RPCProtocol` socket/named pipe.
3. Cocoon's `MainContext` classification recognizes the call as native-host
   work and `Relay.ts` forwards it over `Vine.CocoonService` gRPC to Mountain.
4. Mountain's request dispatcher routes it to the native dialog handler; the
   user's choice flows back through Vine to Cocoon, then over `RPCProtocol` to
   the extension's promise.

Latency here depends on the loopback socket, gRPC round-trip and Mountain's
native dialog handling. No latency numbers are claimed in this article.

## Debugging and Telemetry

- **Debug server.** `Source/Debug/Server.ts` starts only when
  `DebugServer=cocoon` or `both` (default port `9934`) and binds `127.0.0.1`
  only. It exposes `/health`, `/layers`, `/execute`, `/extensions`, `/commands`,
  `/command` and `/processes`; `/health` carries the `MainContext` ledger
  snapshot.
- **Telemetry.** OTLP only and development-opt-in. `ReadConfiguration` treats
  `Emit` as `Emit AND Capture AND NODE_ENV !== "production"`. The current
  `.env.Land.Telemetry` overlay sets `Emit=false`, `Capture=false`, `Trace=`
  and `Record=0`. There is no PostHog path in the current Cocoon package.

## Compatibility: The Dated 105-Operation Matrix

The old "approximately 88%" and per-namespace percentage table from this post
are retired. There is no unsourced weighted percentage here. The current source
of truth is `Land/Documentation/GitHub/VSCode-API-Coverage-Matrix.md`, and its
derived summary was verified consistent by `Script/CheckCoverageMatrix.mjs` at
the 2026-12-27 refresh:

```text
Coverage matrix is consistent: 105 operations across 16 namespace groups.
```

The matrix's summary for **105 headline operations** is:

| Status                     | Operations |
| :------------------------- | ---------: |
| Working                    |     **55** |
| Working (limits)           |      **6** |
| Working (always undefined) |      **1** |
| Partial                    |     **43** |

The always-undefined row is `vscode.env`'s `remoteName`/`remoteAuthority`,
counted under limits in the namespace table. The per-operation rows and gap
register in the matrix are authoritative; the checker validates the summary
arithmetic and shape, not whether each status matches the implementation.

The 43 Partial operations are not evenly spread. `vscode.commands` (4),
`vscode.window` editors (4), `vscode.extensions` (3) and `vscode.l10n` (2) are
fully Working in the matrix; `vscode.languages` has 14 of 18 operations Partial,
`vscode.debug` 5 of 7, `vscode.tasks` 3 of 4, and `vscode.authentication`,
`vscode.notebooks`, `vscode.tests` and `vscode.chat`/`vscode.lm` are all
Partial. Registrations and notifications in several Partial families are
acknowledged while backend behavior or queries remain incomplete; an extension
using those APIs may activate yet not get full behavior. A public extension
validation matrix naming extensions, versions, platforms and exercised APIs is
still pending.

### Metadata and routing are not semantic parity

Two other numbers are often confused with the operation matrix:

- The effective `VSCodeAPI` table is **223 rows**: **74 Native**, **41 Relay**,
  **108 Discard**, **0 Passthrough**. That classifies how surfaces are routed or
  implemented — native Mountain handling, relayed through the host, explicitly
  discarded, or passed through — not whether every behavior is complete.
- The conformance artifact at HEAD reports **61 suites, 2,645 checks, 2,645
  passed, 0 failed, 0 gaps, 0 unsupported**, with **2,327 certificates, 305
  exact certificates/surfaces and 61 families**. Only behavioural suites can
  grant `Exact`; structural routing/schema/coverage checks never do. So only
  **305 of 2,327** certificates are exact, and the report is not proof of all
  VS Code APIs.

Routing and metadata coverage can therefore look high while semantic parity is
uneven, concentrated in language features, debug, authentication, notebooks,
tests and chat. See [VS Code Extension Compatibility in Land](/Blog/VSCodeCompatibility)
for the user-facing account and [Reactor and Proactor Cores](/Doc/reactor) for
the Rust-side routing and conformance primitives.

## What Is Source-Backed Today

- Cocoon hosts existing extension code unmodified instead of asking authors to
  fork or rewrite it; the stock extension host owns activation, dependency
  ordering, lifecycle and `ExtensionContext`.
- Mountain contains extension scanning, manifest parsing, local VSIX install and
  uninstall routes, and extension-state updates.
- Rest owns the compiled VS Code tree consumed by Cocoon, Sky and Wind; Output
  is retired.
- Core command, editor/window surface, workspace, extension and l10n paths have
  Working rows in the matrix, with the limits above.
- Local/sideloaded extension paths work without the Microsoft Marketplace;
  open registry and enterprise registry flows remain incomplete.

## Historical Note

The original 2026-05-23 post described `Bootstrap/Implementation/Cocoon/Main.ts`
composing an Effect-TS `AppLayer`, `Service/Mapping.ts`, an
`Effect/Module/Interceptor.ts` patching `require()`/`import`, an `ApiFactory`
building a per-extension `vscode` object, and per-extension supervised fibers
with `Scope` cleanup. Those modules and that runtime are not present in the
current Cocoon `Source/` tree. The current architecture is the vanilla-host
design described above; for the broader Effect-TS history see
[Effect-TS in the Land Editor: A Superseded Design, Revisited](/Blog/EffectTypeScriptArchitecture).

## Source References

- `Land/Element/Cocoon/README.md`, `package.json`.
- `Land/Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/{Main.ts,Hosting.ts,Port.ts,Child.ts,Worker.ts,Stdio.ts,Lifecycle.ts}`.
- `Land/Element/Cocoon/Source/Protocol/{Rest,InitData,Socket,Handshake,MainContext,Relay,Reverse,Server,Drive,EditorFlow,Tiles}.ts` and `Source/Bridge/MainContext.ts`.
- `Land/Documentation/GitHub/VSCode-API-Coverage-Matrix.md` (105-operation summary and gap register); `Land/Script/CheckCoverageMatrix.mjs`.
- `Land/.notes/docs/reactor-backend-research/migration-wave-10.md` for the 2026-12-26/27 conformance and coverage snapshot.
- `Site/Source/Content/Doc/cocoon.md`, `deep-dive-cocoon.md` and
  `Site/.cache/site-refresh/coverage/frontend-docs.md`.

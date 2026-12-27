---
title: "VS Code API Coverage Matrix"
section: "Development"
order: 7
description: "Authoritative map of every top-level vscode.* API surface and its
    implementation split across Sky (workbench renderer), Cocoon (extension-host
    Node sidecar), and Mountain (Rust backend). Drives the dual-track strategy."
---

The current authoritative matrix covers headline `vscode.*` API operations and
their implementation split across **[Sky](https://github.com/CodeEditorLand/Sky)** (workbench renderer), **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**
(extension-host Node sidecar), and **[Mountain](https://github.com/CodeEditorLand/Mountain)** (Rust backend). The split
drives the dual-track strategy:

- **Track A - Stock-Node**: [Cocoon](https://github.com/CodeEditorLand/Cocoon) loads stock VS Code `extHost*.ts` sources
  unchanged; the workbench's `mainThread*.ts` runs inside [Sky](https://github.com/CodeEditorLand/Sky) (already the
  case - [Sky](https://github.com/CodeEditorLand/Sky) ships the patched `vs/workbench` bundle). The
  ExtHostContext/MainContext RPC glue is provided by [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s shim alongside
  stock extHost code. This yields **maximum compatibility** from day one for any
  API the stock implementation handles in-process.
- **Track B - Rust-native**: [Mountain](https://github.com/CodeEditorLand/Mountain) owns the backend. [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s `vscode` shim
  sends gRPC to [Mountain](https://github.com/CodeEditorLand/Mountain) which does the work natively (filesystem, process,
  terminal, search, git). Faster and safer than bouncing through Node for
  I/O-heavy APIs.

The two tracks are **not mutually exclusive**. Most APIs live on Track A by
default (stock compat guaranteed), and we promote individual operations to Track
B when a measured benefit exists. The [Cocoon](https://github.com/CodeEditorLand/Cocoon) `<Namespace>Route.ts` tier router
documented in [`Cocoon/Source/Services/Handler/VscodeAPI/ROUTING.md`](https://github.com/CodeEditorLand/Cocoon/tree/Current/Source/Services/Handler/VscodeAPI/ROUTING.md) decides
per-call.

> **Snapshot note (2026-12-27).** The current coverage reading is the
> 105-operation summary below, checked against Land's
> `Documentation/GitHub/VSCode-API-Coverage-Matrix.md`. The detailed
> per-operation tables in sections 1–4 are the earlier 2026-06 audit, retained
> as historical reference; they are not the current matrix and should not be
> quoted as current status.

## Legend

| Track | Meaning                                                                                                                                         |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **A** | Stock-Node - lift unchanged `extHost*.ts` into [Cocoon](https://github.com/CodeEditorLand/Cocoon)                                               |
| **B** | Rust-native - [Mountain](https://github.com/CodeEditorLand/Mountain) owns backend, gRPC from [Cocoon](https://github.com/CodeEditorLand/Cocoon) |
| **C** | [Cocoon](https://github.com/CodeEditorLand/Cocoon)-bespoke - hand-rolled TS in [Land](https://github.com/CodeEditorLand/Land) (last resort)     |
| **S** | [Sky](https://github.com/CodeEditorLand/Sky)-direct - call via `__CEL_SERVICES__.*` workbench accessor                                          |

Status symbols:

| Symbol | Meaning                                                                                       |
| ------ | --------------------------------------------------------------------------------------------- |
| ✅     | Working end-to-end (activation + feature render path confirmed)                               |
| 🟡     | Partial - RPC wired but UI render gap, or missing sub-method                                  |
| 🔴     | Stubbed / dropped-on-floor - registration accepted, no effect                                 |
| ⚪     | Not yet attempted                                                                             |
| 🟢     | Pure-function lift (stateless, no RPC) already landed via `Cocoon/.../VscodeAPI/StockLift.ts` |

The emoji legend above belongs to the historical 2026-06 detail retained below.
The current matrix uses plain statuses: `Working`, `Working (limits)`,
`Working (always undefined)`, `Partial`, `Stubbed`, and `Not attempted`.

---

## Coverage summary (2026-12-27 snapshot)

Land's current matrix tracks **105 headline operations across 16 namespace
groups**. Counts are recomputed from the matrix's per-operation rows; they are
not a weighted percentage.

| Status                     | Operations |
| -------------------------- | ---------- |
| Working                    | 55         |
| Working (limits)           | 6          |
| Working (always undefined) | 1          |
| Partial                    | 43         |

| Namespace group                                                     | Operations | Working | Working (limits) | Partial |
| ------------------------------------------------------------------- | ---------- | ------- | ---------------- | ------- |
| `vscode.commands`                                                   | 4          | 4       | 0                | 0       |
| `vscode.window` - Editors                                           | 4          | 4       | 0                | 0       |
| `vscode.window` - Surfaces (TreeView, StatusBar, Webview, Terminal) | 23         | 19      | 2                | 2       |
| `vscode.workspace`                                                  | 18         | 12      | 0                | 6       |
| `vscode.languages`                                                  | 18         | 4       | 0                | 14      |
| `vscode.debug`                                                      | 7          | 1       | 1                | 5       |
| `vscode.tasks`                                                      | 4          | 1       | 0                | 3       |
| `vscode.scm`                                                        | 3          | 2       | 0                | 1       |
| `vscode.env`                                                        | 7          | 3       | 4                | 0       |
| `vscode.extensions`                                                 | 3          | 3       | 0                | 0       |
| `vscode.authentication`                                             | 3          | 0       | 0                | 3       |
| `vscode.notebooks`                                                  | 3          | 0       | 0                | 3       |
| `vscode.tests`                                                      | 2          | 0       | 0                | 2       |
| `vscode.chat` / `vscode.lm`                                         | 3          | 0       | 0                | 3       |
| `vscode.l10n`                                                       | 2          | 2       | 0                | 0       |
| `vscode.comments`                                                   | 1          | 0       | 0                | 1       |

> `vscode.env` includes one `Working (always undefined)` row
> (`remoteName`/`remoteAuthority`), counted under `Working (limits)` in the
> namespace table. The per-operation status in the matrix's section 1 and its
> gap register in section 6 are authoritative for individual operations.

**What the reading means.** `Working` is the matrix's end-to-end status;
`Working (limits)` and `Working (always undefined)` are scoped passes, not
unqualified ones; `Partial` means the RPC is wired but a UI render gap or
missing sub-method remains. The 43 Partial operations concentrate in
`vscode.languages` (14 of 18), `vscode.debug` (5 of 7), `vscode.tasks` (3 of 4),
authentication, notebooks, tests, chat/lm and comments, plus `vscode.workspace`
(6 of 18). This is not a claim of full VS Code semantic parity.

**What the checker proves - and does not.** From the Land root, run:

```sh
node Script/CheckCoverageMatrix.mjs
# equivalent root package script:
pnpm MatrixCheck
```

At this snapshot the checker prints
`Coverage matrix is consistent: 105 operations across 16 namespace groups.`
It checks the status vocabulary, per-row shape, duplicate operations, the
top-level and namespace summary tables, and the prose operation count, and
recomputes the summary from the matrix's section 1 rows. It does **not** verify
that a status claim matches the implementation, exercise VS Code APIs or run
extensions, or prove behaviour. It is local-only and not wired into CI: at this
snapshot the only workflows are `Auto.yml`, `Dependabot.yml` and `GitHub.yml`.
The matrix is a dated snapshot; rerun the checker after row edits and update
the date with the counts.

**Behavioural evidence is separate and narrower.** The tracked Mountain
conformance artifact
`Element/Mountain/Configuration/Source/IPC/ReactorConformance/Generated/Certificates.json`
records **61 suites, 2,645 checks, 2,645 passed, 0 failed, 61 families and
2,327 certificates**. Only **305 certificates/surfaces are `Exact`**; the other
2,022 are `Unverified` non-exact structural evidence. Only behavioural suites
can grant `Exact`, so this is strong evidence for covered state/helper families,
not a certificate for every API. The generated implementation ledger
(`Element/Maintain/Model/ImplementationState.json`, 3,913 rows: Authored 411,
Derived 1,109, Discard 108, Implemented 1,236, Missing 3, Native 77, Passthrough
176, Relay 793) is broader metadata/routing evidence, not behavioural coverage.
Its three Missing rows are `ExtHostRPC/MainThreadInteractiveShape`,
`ExtHostRPC/MainThreadMeteredConnectionShape` and
`ExtHostRPC/MainThreadThemingShape` (`EmptyShapeMethods` shapes).

### Historical 2026-06 weighted estimates (superseded)

The earlier summary is retained for history only. It is not supported by the
current matrix/checker and should not be presented as current coverage.

| Namespace group (historical) | 2026-06 estimate |
| ---------------------------- | ---------------- |
| Overall weighted             | ~88%             |
| TextEditor                   | ~95%             |
| Workspace                    | ~96%             |
| Window + SCM                 | ~95%             |
| LSP / Language               | ~95%             |
| Debug + Tasks                | ~25%             |

---

## 1. Top-level namespaces

> **Historical detail (2026-06 audit).** The rows below use the old emoji
> vocabulary and track labels and have not been re-derived from the current
> 105-operation matrix. Use the current summary above and Land's matrix for
> current per-operation status.

### `vscode.commands`

| Operation                   | Primary | Status | Stock file           | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky                                                |
| --------------------------- | ------- | ------ | -------------------- | ------------------------------------------------------ | -------------------------------------------------- |
| `registerCommand`           | A+S     | ✅     | `extHostCommands.ts` | `commands` channel                                     | `__CEL_SERVICES__.CommandRegistry.registerCommand` |
| `registerTextEditorCommand` | A       | ✅     | `extHostCommands.ts` | -                                                      | -                                                  |
| `executeCommand`            | A+S     | ✅     | `extHostCommands.ts` | `commands:execute`                                     | `__CEL_SERVICES__.Commands.executeCommand`         |
| `getCommands`               | A       | ✅     | `extHostCommands.ts` | -                                                      | -                                                  |

### `vscode.window` - Editors

| Operation                     | Primary | Status | Stock file                                              | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky                                      |
| ----------------------------- | ------- | ------ | ------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------- |
| `activeTextEditor`            | A       | ✅     | `extHostTextEditor.ts`                                  | -                                                      | `IEditorService.activeTextEditorControl` |
| `visibleTextEditors`          | A       | ✅     | `extHostTextEditors.ts`                                 | -                                                      | -                                        |
| `showTextDocument`            | A       | ✅     | `extHostDocuments.ts` → `sky://window/showTextDocument` | `sky://window/showTextDocument` emit                   | `vscode.open` command dispatch           |
| `onDidChangeActiveTextEditor` | A       | ✅     | event from mainThread                                   | -                                                      | -                                        |

### `vscode.window` - Surfaces (TreeView, StatusBar, Webview, Terminal)

| Operation                                                            | Primary    | Status | Stock file                    | [Mountain](https://github.com/CodeEditorLand/Mountain)                                                                | Sky                                                                                     |
| -------------------------------------------------------------------- | ---------- | ------ | ----------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `createStatusBarItem`                                                | S (native) | ✅     | `extHostStatusBar.ts`         | `sky://statusbar/{update,dispose,set-entry}`                                                                          | `__CEL_SERVICES__.Statusbar.addEntry`                                                   |
| `setStatusBarMessage`                                                | S          | ✅     | `extHostStatusBar.ts`         | `sky://statusbar/set-message`                                                                                         | CustomEvent fan-out                                                                     |
| `createTreeView`                                                     | A+S        | ✅     | `extHostTreeViews.ts`         | `tree.register` + `tree:getChildren` + `sky://tree-view/{create,dispose,refresh}`                                     | `__CEL_SERVICES__.TreeViewByViewId(id).dataProvider` attach from `cel:tree-view:create` |
| `registerTreeDataProvider`                                           | A+S        | ✅     | `extHostTreeViews.ts`         | `$provideTreeChildren` gRPC → [Cocoon](https://github.com/CodeEditorLand/Cocoon)                                      | dataProvider attached to native `ITreeView`                                             |
| `createWebviewPanel`                                                 | A          | 🔴     | `extHostWebviewPanels.ts`     | -                                                                                                                     | stub channel `webview`                                                                  |
| `registerWebviewViewProvider`                                        | A          | 🔴     | `extHostWebviewView.ts`       | -                                                                                                                     | -                                                                                       |
| `registerCustomEditorProvider`                                       | A          | 🔴     | `extHostCustomEditors.ts`     | -                                                                                                                     | -                                                                                       |
| `createTerminal`                                                     | B          | ✅     | -                             | `terminal:create` / PTY via `portable-pty`; `$acceptTerminalOpened` gRPC                                              | workbench terminal panel                                                                |
| `onDidOpen/CloseTerminal`                                            | B          | ✅     | -                             | `$acceptTerminalOpened` / `$acceptTerminalClosed` gRPC → `window.didOpenTerminal` / `window.didCloseTerminal` Emitter | -                                                                                       |
| `onDidStartTerminalShellExecution`                                   | B          | ✅     | -                             | `localPty:shellExecutionStart` (OSC 633 C) → `$acceptTerminalShellExecutionStart` gRPC                                | workbench terminal                                                                      |
| `onDidEndTerminalShellExecution`                                     | B          | ✅     | -                             | `localPty:shellExecutionEnd` (OSC 633 D) → `$acceptTerminalShellExecutionEnd` gRPC                                    | -                                                                                       |
| `onDidExecuteTerminalCommand`                                        | B          | ✅     | -                             | `localPty:shellExecutionEnd` also fans to `$acceptExecutedTerminalCommand` gRPC                                       | -                                                                                       |
| `createOutputChannel`                                                | S          | ✅     | `extHostOutput.ts`            | `sky://output/{create,append,clear,dispose}`                                                                          | local mirror + workbench output panel                                                   |
| `showInformationMessage` / `showWarningMessage` / `showErrorMessage` | A          | ✅     | `extHostMessageService.ts`    | `sky://ui/show-message-request` + `ResolveUIRequest`                                                                  | DOM toast fallback                                                                      |
| `showQuickPick` / `createQuickPick`                                  | A          | 🟡     | `extHostQuickOpen.ts`         | `sky://ui/show-quickpick-request` + `ResolveUIRequest`                                                                | workbench quick-input                                                                   |
| `showInputBox`                                                       | A          | 🟡     | `extHostQuickOpen.ts`         | -                                                                                                                     | -                                                                                       |
| `showOpenDialog` / `showSaveDialog`                                  | B          | ✅     | `extHostDialogs.ts`           | `nativeHost:showOpenDialog` / `showSaveDialog` (Tauri)                                                                | -                                                                                       |
| `showWorkspaceFolderPick`                                            | A          | ⚪     | `extHostDialogs.ts`           | -                                                                                                                     | -                                                                                       |
| `withProgress`                                                       | A+S        | 🟡     | `extHostProgress.ts`          | `sky://progress/{start,update,complete}`                                                                              | DOM toast + workbench progress                                                          |
| `registerFileDecorationProvider`                                     | A          | 🟡     | `extHostDecorations.ts`       | -                                                                                                                     | -                                                                                       |
| `registerUriHandler`                                                 | A          | 🟡     | `extHostUrls.ts`              | `register_uri_handler` notif-drop covered                                                                             | -                                                                                       |
| `onDidChangeWindowState`                                             | A          | ✅     | `extHostWindow.ts`            | -                                                                                                                     | -                                                                                       |
| `showNotebookDocument`                                               | A          | 🔴     | `extHostNotebookDocuments.ts` | -                                                                                                                     | -                                                                                       |

### `vscode.workspace`

| Operation                                                                                                 | Primary | Status                | Stock file                           | [Mountain](https://github.com/CodeEditorLand/Mountain)       | Sky                                          |
| --------------------------------------------------------------------------------------------------------- | ------- | --------------------- | ------------------------------------ | ------------------------------------------------------------ | -------------------------------------------- |
| `workspaceFolders`                                                                                        | A       | ✅                    | `extHostWorkspace.ts`                | seeded via `InitializationData.FoldersWire`                  | -                                            |
| `onDidChangeWorkspaceFolders`                                                                             | A       | ✅                    | `extHostWorkspace.ts`                | `sky://workspace/foldersChanged`                             | -                                            |
| `getWorkspaceFolder`                                                                                      | A+B     | ✅                    | `extHostWorkspace.ts`                | -                                                            | -                                            |
| `textDocuments`                                                                                           | A       | ✅                    | `extHostDocuments.ts`                | `sky://lifecycle/synchronizeDocuments`                       | -                                            |
| `openTextDocument`                                                                                        | A+B     | ✅                    | `extHostDocuments.ts`                | `file:read` gRPC                                             | -                                            |
| `onDidOpen/Close/SaveTextDocument`                                                                        | A       | ✅                    | `extHostDocuments.ts`                | -                                                            | -                                            |
| `onWillSaveTextDocument`                                                                                  | A       | 🟡                    | `extHostDocumentSaveParticipant.ts`  | `$participateInSave` gRPC                                    | -                                            |
| `applyEdit`                                                                                               | A+S     | 🟡                    | `extHostBulkEdits.ts`                | `sky://workspace/applyEdit` + `ResolveUIRequest`             | `workbench.action.applyThemeFromFile` (stub) |
| `save` / `saveAs`                                                                                         | A       | ⚪                    | `extHostDocuments.ts`                | -                                                            | -                                            |
| `fs.readFile` / `writeFile` / `stat` / `readDirectory` / `createDirectory` / `delete` / `rename` / `copy` | **B**   | ✅                    | `extHostFileSystemConsumer.ts`       | `file:*` gRPC                                                | -                                            |
| `fs.isWritableFileSystem`                                                                                 | A       | ✅                    | -                                    | -                                                            | -                                            |
| `registerFileSystemProvider`                                                                              | A       | 🟡                    | `extHostFileSystem.ts`               | `register_file_system_provider` notif-drop covered           | -                                            |
| `createFileSystemWatcher`                                                                                 | B       | 🟡 `FileWatcher=Stub` | `extHostFileSystemEventService.ts`   | stub (needs `notify` crate)                                  | -                                            |
| `findFiles`                                                                                               | **B**   | ✅                    | `extHostSearch.ts`                   | `search:findFiles` (globset)                                 | new `ISearchResultProvider`                  |
| `findTextInFiles`                                                                                         | **B**   | ✅                    | `extHostSearch.ts`                   | `search:findInFiles`                                         | new provider                                 |
| `registerTextDocumentContentProvider`                                                                     | A       | 🟡                    | `extHostDocumentContentProviders.ts` | `register_text_document_content_provider` notif-drop covered | -                                            |
| `getConfiguration` / `onDidChangeConfiguration`                                                           | A+B     | ✅                    | `extHostConfiguration.ts`            | `Configuration` cache                                        | `IConfigurationService`                      |
| `registerTaskProvider`                                                                                    | A       | 🟡                    | `extHostTask.ts`                     | `register_task_provider` notif-drop covered                  | -                                            |

### `vscode.languages`

| Operation                                | Primary | Status | Stock file                   | [Mountain](https://github.com/CodeEditorLand/Mountain)                                                                     | Sky                                                              |
| ---------------------------------------- | ------- | ------ | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `registerCompletionItemProvider`         | A       | 🟡     | `extHostLanguageFeatures.ts` | `register_completion_item_provider` + `GetCompletions` gRPC                                                                | -                                                                |
| `registerHoverProvider`                  | A       | 🟡     | same                         | `register_hover_provider` + `GetHoverAtPosition` gRPC                                                                      | -                                                                |
| `registerDefinitionProvider`             | A       | 🟡     | same                         | `register_definition_provider` + `GetDefinition` gRPC                                                                      | -                                                                |
| `registerReferenceProvider`              | A       | 🟡     | same                         | `register_reference_provider` + `GetReferences` gRPC                                                                       | -                                                                |
| `registerDocumentSymbolProvider`         | A       | 🟡     | same                         | `GetDocumentSymbols` gRPC                                                                                                  | -                                                                |
| `registerCodeActionsProvider`            | A       | 🟡     | same                         | `register_code_actions_provider`                                                                                           | -                                                                |
| `registerCodeLensProvider`               | A       | 🟡     | same                         | `register_code_lens_provider`                                                                                              | -                                                                |
| `registerDocumentFormattingEditProvider` | A       | 🟡     | same                         | `register_document_formatting_provider`                                                                                    | -                                                                |
| `registerRenameProvider`                 | A       | 🟡     | same                         | `register_rename_provider`                                                                                                 | -                                                                |
| `registerInlayHintsProvider`             | A       | 🟡     | same                         | `register_inlay_hints_provider`                                                                                            | -                                                                |
| `registerFoldingRangeProvider`           | A       | 🟡     | same                         | `register_folding_range_provider`                                                                                          | -                                                                |
| `registerSemanticTokensProvider`         | A       | 🟡     | same                         | `register_semantic_tokens_provider`                                                                                        | -                                                                |
| `registerSignatureHelpProvider`          | A       | 🟡     | same                         | `register_signature_help_provider`                                                                                         | -                                                                |
| `registerInlineCompletionItemProvider`   | A+B     | 🟡     | same                         | `register_inline_completion_item_provider` + `language:provideInlineCompletions` IPC → `ProvideInlineCompletionItems` gRPC | `ILanguageFeaturesService.inlineCompletionsProvider.register(*)` |
| `setTextDocumentLanguage`                | A+S     | ✅     | `extHostLanguages.ts`        | `sky://languages/setDocumentLanguage`                                                                                      | Monaco language setter                                           |
| `setLanguageConfiguration`               | A+S     | ✅     | `extHostLanguages.ts`        | `sky://language/configure`                                                                                                 | -                                                                |
| `createDiagnosticCollection`             | A+S     | ✅     | `extHostDiagnostics.ts`      | `sky://diagnostics/changed`                                                                                                | workbench diagnostics                                            |
| `match`                                  | 🟢 pure | ✅     | StockLift                    | -                                                                                                                          | -                                                                |

### `vscode.debug`

| Operation                                         | Primary | Status | Stock file               | [Mountain](https://github.com/CodeEditorLand/Mountain)                                                                                                                                                 | Sky |
| ------------------------------------------------- | ------- | ------ | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --- |
| `registerDebugConfigurationProvider`              | A       | 🟡     | `extHostDebugService.ts` | `register_debug_configuration_provider`                                                                                                                                                                | -   |
| `registerDebugAdapterDescriptorFactory`           | A       | 🟡     | same                     | `register_debug_adapter` notif-drop covered                                                                                                                                                            | -   |
| `registerDebugAdapterTrackerFactory`              | A       | 🟡     | same                     | -                                                                                                                                                                                                      | -   |
| `startDebugging`                                  | A+B     | 🟡     | same                     | `Debug.Start` → [Mountain](https://github.com/CodeEditorLand/Mountain) `DebugService::StartDebugging`                                                                                                  | -   |
| `activeDebugSession` / `onDidStart/ChangeSession` | A       | 🟡     | same                     | live getter `__activeDebugSession`; `debug.didStartSession` / `debug.didChangeActiveSession` Emitter events                                                                                            | -   |
| `addBreakpoints` / `removeBreakpoints`            | A+S     | 🟡     | same                     | `debug.addBreakpoints` gRPC to [Mountain](https://github.com/CodeEditorLand/Mountain); `sky://debug/addBreakpoints` → `IDebugService.addBreakpoints()` in [Sky](https://github.com/CodeEditorLand/Sky) | -   |
| `activeStackItem`                                 | A       | ⚪     | same                     | -                                                                                                                                                                                                      | -   |

### `vscode.tasks`

| Operation                                            | Primary | Status | Stock file       | [Mountain](https://github.com/CodeEditorLand/Mountain)                                                                                                                    | Sky |
| ---------------------------------------------------- | ------- | ------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- |
| `registerTaskProvider`                               | A       | 🟡     | `extHostTask.ts` | `register_task_provider` notif-drop covered                                                                                                                               | -   |
| `fetchTasks`                                         | A       | 🟡     | same             | `Task.Fetch` → [Mountain](https://github.com/CodeEditorLand/Mountain) round-trip                                                                                          | -   |
| `executeTask`                                        | A+B     | 🟡     | same             | `Task.Execute` → [Mountain](https://github.com/CodeEditorLand/Mountain); returns real `TaskExecution` with `.terminate()`; fires `task.didStart` / `task.didEnd` via gRPC | -   |
| `taskExecutions` / `onDidStartTask` / `onDidEndTask` | A       | 🟡     | same             | live `Executions` Map; `task.didStart` / `task.didEnd` / `task.didStartProcess` / `task.didEndProcess` Emitter events                                                     | -   |

### `vscode.scm`

| Operation                     | Primary | Status | Stock file                              | [Mountain](https://github.com/CodeEditorLand/Mountain)                                                                           | Sky                                                                   |
| ----------------------------- | ------- | ------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `createSourceControl`         | A+S     | 🟡     | `extHostSCM.ts`                         | `register_scm_provider` + `sky://scm/register` emit                                                                              | SkyBridge diagnostic subscriber; needs `ISCMService` route (deferred) |
| `inputBox.value` read/write   | A       | 🟡     | `extHostSCM.ts`                         | round-trip via `ResolveUIRequest`                                                                                                | -                                                                     |
| `$gitExec` (built-in git ext) | **B**   | ✅     | `git/out/model.js` → `localGit` channel | `localGit:exec` via `HandleExec.rs`; `git:clone/pull/checkout/revParse/fetch/revListCount/cancel/isAvailable` in `Git/` handlers | -                                                                     |

### `vscode.env`

| Operation                                                                                                  | Primary | Status                | Stock file            | [Mountain](https://github.com/CodeEditorLand/Mountain)  | Sky |
| ---------------------------------------------------------------------------------------------------------- | ------- | --------------------- | --------------------- | ------------------------------------------------------- | --- |
| `appName` / `appRoot` / `uriScheme` / `language` / `shell` / `machineId` / `sessionId` / `isNewAppInstall` | A       | ✅                    | `extHost.api.impl.ts` | seeded in InitData                                      | -   |
| `isAppPortable`                                                                                            | A       | ⚪                    | same                  | -                                                       | -   |
| `clipboard.readText` / `writeText`                                                                         | B       | ✅                    | `extHostClipboard.ts` | `nativeHost:readClipboard` / `writeClipboard` via Tauri | -   |
| `openExternal`                                                                                             | B       | ✅                    | `extHostWindow.ts`    | `native:openExternal` via Tauri `shell.open`            | -   |
| `asExternalUri`                                                                                            | A       | ⚪                    | same                  | -                                                       | -   |
| `remoteName` / `remoteAuthority`                                                                           | A       | ✅ (always undefined) | `extHostWorkspace.ts` | -                                                       | -   |

> **Extension secrets**: `context.secrets.get/store/delete` are backed by
> `encryption:encrypt` / `encryption:decrypt` IPC (AES-256-GCM, machine-stable
> key derived as SHA-256 of the machine UUID). Handlers live in
> `Element/Mountain/Source/IPC/WindServiceHandlers/Encryption/`.

### `vscode.extensions`

| Operation          | Primary | Status | Stock file            | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky |
| ------------------ | ------- | ------ | --------------------- | ------------------------------------------------------ | --- |
| `getExtension(id)` | A       | ✅     | `extHost.api.impl.ts` | `extensions:get`                                       | -   |
| `all`              | A       | ✅     | same                  | `extensions:getInstalled`                              | -   |
| `onDidChange`      | A       | ✅     | same                  | `$deltaExtensions` gRPC                                | -   |

### `vscode.authentication`

| Operation                        | Primary | Status | Stock file                 | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky |
| -------------------------------- | ------- | ------ | -------------------------- | ------------------------------------------------------ | --- |
| `registerAuthenticationProvider` | A       | 🟡     | `extHostAuthentication.ts` | `register_authentication_provider`                     | -   |
| `getSession`                     | A       | 🟡     | same                       | `$getSession` gRPC                                     | -   |
| `getAccounts`                    | A       | 🟡     | same                       | -                                                      | -   |

### `vscode.notebooks`

| Operation                                   | Primary | Status | Stock file                  | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky |
| ------------------------------------------- | ------- | ------ | --------------------------- | ------------------------------------------------------ | --- |
| `createNotebookController`                  | A       | 🔴     | `extHostNotebookKernels.ts` | -                                                      | -   |
| `registerNotebookCellStatusBarItemProvider` | A       | 🔴     | -                           | -                                                      | -   |
| `registerNotebookSerializer`                | A       | 🟡     | `extHostNotebook.ts`        | `register_notebook_serializer` notif-drop              | -   |

### `vscode.tests`

| Operation                 | Primary | Status | Stock file          | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky |
| ------------------------- | ------- | ------ | ------------------- | ------------------------------------------------------ | --- |
| `createTestController`    | A       | 🟡     | `extHostTesting.ts` | `sky://tests/registered` emit                          | -   |
| Run profile / run request | A       | 🔴     | same                | -                                                      | -   |

### `vscode.chat` / `vscode.lm`

| Operation                           | Primary | Status | Stock file                 | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky |
| ----------------------------------- | ------- | ------ | -------------------------- | ------------------------------------------------------ | --- |
| `createChatParticipant`             | A       | 🔴     | `extHostChatAgents2.ts`    | -                                                      | -   |
| `registerLanguageModelChatProvider` | A       | ⚪     | `extHostLanguageModels.ts` | -                                                      | -   |
| `selectChatModels`                  | A       | 🔴     | same                       | -                                                      | -   |

### `vscode.l10n`

| Operation         | Primary | Status | Stock file                              | [Mountain](https://github.com/CodeEditorLand/Mountain) | Sky |
| ----------------- | ------- | ------ | --------------------------------------- | ------------------------------------------------------ | --- |
| `t(message, ...)` | 🟢 pure | ✅     | StockLift-able `vs/base/common/l10n.ts` | -                                                      | -   |
| `bundle` / `uri`  | A       | ✅     | `extHostLocalizationService.ts`         | NLS bundle loaded at scan time                         | -   |

### `vscode.comments`

| Operation                 | Primary | Status | Stock file           | [Mountain](https://github.com/CodeEditorLand/Mountain)                  | Sky |
| ------------------------- | ------- | ------ | -------------------- | ----------------------------------------------------------------------- | --- |
| `createCommentController` | A       | 🟡     | `extHostComments.ts` | in-process thread store in `Comments/Namespace.ts`; no UI rendering yet | -   |

---

## 2. Domain-grouped preferred-primary matrix

> **Historical planning material (2026-06).** Sections 2–4 preserve the
> earlier dual-track grouping and bring-up plans for context. Some items have
> since landed or changed (for example file watching, task process execution
> and debug adapter transports); do not read these sections as a current gap
> list or roadmap.

Grouped to highlight where Rust wins vs where Node-stock wins.

### Rust-native primary (Track B wins)

High I/O, process, or syscall-bound operations where Node adds latency and the
stock code ultimately bridges to the same native syscall anyway:

- **File system** - `workspace.fs.*`, scanner reads. [Mountain](https://github.com/CodeEditorLand/Mountain) owns `File::*` via
  tokio, gives us zero-copy, sandbox gating, and transparent scheme resolution.
  Stock `extHostFileSystemConsumer.ts` would just marshal JSON over IPC to do
  the same syscall.
- **Find files / text search** - `workspace.findFiles` / `findTextInFiles`.
  [Mountain](https://github.com/CodeEditorLand/Mountain)'s `globset` + walk is measured faster than Node's glob package;
  migrating to `ripgrep` crate is the next perf tier.
- **Terminal PTY** - already [Mountain](https://github.com/CodeEditorLand/Mountain)-owned via `portable-pty`. Stock
  `extHostTerminalService.ts` is a shim that forwards to a native PTY
  regardless; [Land](https://github.com/CodeEditorLand/Land) cuts out the middle hop.
- **Git subprocess** - the built-in `git` extension's `$gitExec` call pattern.
  [Mountain](https://github.com/CodeEditorLand/Mountain) spawns `git` as a child process and returns raw stdout.
- **File watch** - `createFileSystemWatcher`. Today a `Stub`; next tier is
  [Mountain](https://github.com/CodeEditorLand/Mountain) `notify` crate which avoids Node's well-known `fs.watch`
  platform-quirk swamp.
- **Native dialogs / clipboard / openExternal** - Tauri already covers these. No
  Node alternative in an Electron-less build anyway.
- **Process spawn for debug adapters / task exec** - upcoming; [Mountain](https://github.com/CodeEditorLand/Mountain)
  `child_process` via `tokio::process`.

### Node-stock primary (Track A wins)

State-heavy or coordination-heavy APIs where stock VS Code already handles
nuance (revision history, undo merge, decoration overlay, language feature
merge, cancellation token propagation) we'd have to re-implement. Lifting the
stock file unchanged is cheaper than maintaining an original Rust backend:

- **Command registry** - `extHostCommands.ts` already does arg validation,
  contributed-command routing, cancellation. [Sky](https://github.com/CodeEditorLand/Sky) calls the real
  `ICommandService`; [Cocoon](https://github.com/CodeEditorLand/Cocoon) mirrors through stock.
- **Language features** - `extHostLanguageFeatures.ts` manages provider
  registries, merges results from multiple providers, caches. Rust rewrite would
  be months; the gRPC path only proxies, which is cheap.
- **Editor / document / selection** - `extHostDocuments.ts`,
  `extHostTextEditor.ts` - source-of-truth for dirty state, encoding, EOL,
  versions. Must live in the extension host where edits originate.
- **Configuration** - `extHostConfiguration.ts` with scope resolution, override
  patterns, deprecation chains. Reuse stock.
- **Messages / dialogs / quick-input** - `extHostMessageService.ts`,
  `extHostQuickOpen.ts`. The UI is [Sky](https://github.com/CodeEditorLand/Sky)'s, but the request/response serialisation
  is stock.
- **Progress** - `extHostProgress.ts` with cancellation, chained progress
  reporters. Stock.
- **Secrets / storage / memento** - `extHostSecrets.ts`, `extHostStorage.ts`
    - state shapes are VS Code-specific; stock lift.
- **Authentication** - complex session lifecycle, provider precedence. Stock.
- **Debug** / **Tasks** - protocol-heavy (DAP, task schema). Stock core +
  [Mountain](https://github.com/CodeEditorLand/Mountain)-owned process spawn for the transport.
- **Webviews** - `extHostWebview.ts` plus iframe-in-workbench UI. Stock
  end-to-end; [Sky](https://github.com/CodeEditorLand/Sky) hosts the iframe.
- **Notebooks** - large surface, tightly coupled to workbench layout manager.
  Stock.
- **Tree views** - `extHostTreeViews.ts` handles visibility, selection, reveal,
  description updates. Stock + [Sky](https://github.com/CodeEditorLand/Sky) render.

### Hybrid (per-operation split)

- **SCM** - `extHostSCM.ts` stock for provider registration and resource-state
  updates, but `git.createSourceControl` needs a round trip to the workbench's
  `ISCMService` ([Sky](https://github.com/CodeEditorLand/Sky) direct) for the viewlet to render; the git extension's
  `$gitExec` stays [Mountain](https://github.com/CodeEditorLand/Mountain)-native.
- **Terminal shell integration** - shell events via extHost, PTY via [Mountain](https://github.com/CodeEditorLand/Mountain).
- **FileSystemProvider** - if an extension registers one, [Cocoon](https://github.com/CodeEditorLand/Cocoon) forwards reads
  via gRPC to [Mountain](https://github.com/CodeEditorLand/Mountain) for disk ops; the provider interface itself lives in
  stock.
- **Status bar** - stock `extHostStatusBar.ts` manages entry lifecycle; [Sky](https://github.com/CodeEditorLand/Sky)'s
  native `IStatusbarService` renders via `__CEL_SERVICES__.Statusbar` (just
  landed).

---

## 3. Track-A bring-up plan (full Stock-Node compat)

To get a stock extHost\*.ts file running unchanged inside [Cocoon](https://github.com/CodeEditorLand/Cocoon), the following
glue must exist (most already does):

1. **`ExtHostContext` / `MainContext` RPC channels** - bidirectional JSON-RPC
   between [Cocoon](https://github.com/CodeEditorLand/Cocoon) and [Sky](https://github.com/CodeEditorLand/Sky). Today [Cocoon](https://github.com/CodeEditorLand/Cocoon)↔[Mountain](https://github.com/CodeEditorLand/Mountain) is gRPC (`Vine.proto`),
   [Sky](https://github.com/CodeEditorLand/Sky)↔[Mountain](https://github.com/CodeEditorLand/Mountain) is Tauri IPC. A third lane - **[Cocoon](https://github.com/CodeEditorLand/Cocoon)↔[Sky](https://github.com/CodeEditorLand/Sky) direct** - would let
   stock `extHost*.ts` talk to `mainThread*.ts` without [Mountain](https://github.com/CodeEditorLand/Mountain) as a middle
   hop. Candidates:
    - **[Mountain](https://github.com/CodeEditorLand/Mountain) as relay** (works today): [Cocoon](https://github.com/CodeEditorLand/Cocoon) emits gRPC notification →
      [Mountain](https://github.com/CodeEditorLand/Mountain) re-emits as `sky://` Tauri event → [Sky](https://github.com/CodeEditorLand/Sky)'s mainThread shim
      receives. Extra hop, but no new transport. Good for low-rate
      registrations; skip for hot paths.
    - **SharedWorker message port** (future): [Sky](https://github.com/CodeEditorLand/Sky) creates a MessageChannel,
      handshake via [Mountain](https://github.com/CodeEditorLand/Mountain), then [Cocoon](https://github.com/CodeEditorLand/Cocoon)↔[Sky](https://github.com/CodeEditorLand/Sky) talk directly over the port.
      Requires Tauri's worker support to allow SharedWorker in WKWebView, which
      today is blocked by CSP; tracked as a deferred item.
2. **`RPCProtocol` instance in [Cocoon](https://github.com/CodeEditorLand/Cocoon)** - stock `extHost.api.impl.ts` calls
   `rpc.getProxy(MainContext.MainThreadX)` to get a proxy. [Cocoon](https://github.com/CodeEditorLand/Cocoon) needs to
   supply a `RPCProtocol` that routes proxy method calls down the Cocoon↔Sky
   lane. Bespoke `MountainClientService.ts` in [Cocoon](https://github.com/CodeEditorLand/Cocoon) is the current stand-in;
   lifting stock `rpcProtocol.ts` from
   `src/vs/workbench/services/extensions/common/` is the next step.
3. **Service identifier registration** - stock `MainContext` / `ExtHostContext`
   registries (`src/vs/workbench/api/common/extHost.protocol.ts`) define one
   proxy identifier per mainThread and extHost class. [Cocoon](https://github.com/CodeEditorLand/Cocoon) can `import` this
   file verbatim once RPCProtocol is in place.
4. **`IExtHostRpcService`** - the DI token stock `extHost*.ts` asks for.
   [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s mini-DI already exists (`Services/Handler/*Service.ts`) - add an
   `extHostRpcService` binding that returns our RPCProtocol.
5. **mainThread\*.ts loading in [Sky](https://github.com/CodeEditorLand/Sky)** - [Sky](https://github.com/CodeEditorLand/Sky) already ships the
   `vs/workbench/api/browser/mainThreadX.ts` bundle. What's missing is the
   _instantiation_ at workbench startup; stock VS Code's `ExtensionService`
   calls `createExtensionHostManager` which registers every mainThread. [Sky](https://github.com/CodeEditorLand/Sky)
   needs to kick off that registration against [Cocoon](https://github.com/CodeEditorLand/Cocoon) as the extension host.

Roadmap (concrete, in dependency order):

1. Lift `rpcProtocol.ts` into [Cocoon](https://github.com/CodeEditorLand/Cocoon) → export from
   `Cocoon/Source/Services/Handler/VscodeAPI/StockLift.ts`.
2. Lift `extHost.protocol.ts` unchanged; expose `ExtHostContext` and
   `MainContext` as importable constants.
3. Add [Cocoon](https://github.com/CodeEditorLand/Cocoon)↔[Sky](https://github.com/CodeEditorLand/Sky) [Mountain](https://github.com/CodeEditorLand/Mountain)-relay lane: pair of gRPC notifications
   `cocoonToSky(payload)` + `skyToCocoon(payload)` that [Mountain](https://github.com/CodeEditorLand/Mountain) just forwards.
   Both sides marshal the stock `MessageType` enum.
4. Instantiate stock mainThread classes in [Sky](https://github.com/CodeEditorLand/Sky) on `cel:workbench-ready`.
5. Start with low-risk namespaces: `mainThreadCommands.ts` first (command
   registry is the simplest), then `mainThreadStatusBar.ts`, then
   `mainThreadMessageService.ts`. [Sky](https://github.com/CodeEditorLand/Sky) renders via the native workbench services
   as before.
6. Once the relay + stock-mainThread loop is green for commands, migrate the
   remaining namespaces namespace-by-namespace. Each migration is a net removal
   of [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s bespoke `<Namespace>.ts` shim in favour of
   the **historical** import example
   `import { ExtHostX } from '@codeeditorland/output/vs/workbench/api/common/extHostX.js'`.
   That `@codeeditorland/output` specifier is retired: the Output Element was
   removed on **2026-12-22**, and **Rest now owns the compiled VS Code tree**.
   No current Rest-owned package specifier was verified as a replacement for
   this example, so treat the old import as historical only and do not copy it
   as a current path.

> **Current status (2026-06):** The [Mountain](https://github.com/CodeEditorLand/Mountain)-relay lane (pattern 1) is
> implemented and in production. SharedWorker message port remains deferred
> pending Tauri WKWebView CSP support.

## 4. Track-B bring-up plan (Mountain-native acceleration)

For each domain where Rust is the preferred primary, the pattern is:

1. Add the gRPC method to [`Mountain/Proto/Vine.proto`](https://github.com/CodeEditorLand/Mountain/tree/Current/Proto/Vine.proto) (the [Vine](https://github.com/CodeEditorLand/Vine) submodule).
2. Implement the Rust handler under
   `Mountain/Source/IPC/WindServiceHandlers/<Domain>/<Method>.rs` - one file per
   method (per PascalCase naming convention).
3. In [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s `<Namespace>Route.ts`, add a `Layer<N>` tier that picks [Mountain](https://github.com/CodeEditorLand/Mountain)
   for that operation.
4. In [Cocoon](https://github.com/CodeEditorLand/Cocoon)'s `<Namespace>.ts` shim, call
   `MountainClient.sendRequest(method, args)` behind the tier guard.
5. Update `Architecture-Tiers.md` manifest at build time so the `dual-track`
   dev-log tag reports which ops moved to [Mountain](https://github.com/CodeEditorLand/Mountain).

Priority list (ranked by expected impact):

1. **File watcher** (`notify` crate) - today `FileWatcher=Stub`, so every
   extension that relies on watch events to rebuild / reload / re-analyze
   silently waits forever. Highest user-visible gap among the stubs.
2. **Debug adapter spawn** - [Mountain](https://github.com/CodeEditorLand/Mountain) spawns the adapter child process over DAP;
   [Cocoon](https://github.com/CodeEditorLand/Cocoon) proxies DAP messages. Unblocks every debug extension.
3. **Task execution** - [Mountain](https://github.com/CodeEditorLand/Mountain) spawns the shell command, streams stdout/stderr
   through the terminal panel, tracks exit code.
4. **Git subprocess** - **landed**. Every `$gitExec` round-trip now routes to
   [Mountain](https://github.com/CodeEditorLand/Mountain)'s `localGit:exec` handler (`HandleExec.rs`) or the curated handler
   for clone/pull/checkout/revParse/fetch. Implemented in Batch 4 of the HANDOFF
   sequence.
5. **Ripgrep-backed text search** - swap `globset` walk for `ripgrep` crate's
   `grep_searcher`. 10-30× speed-up on large repos.

## 5. Verification

**Documentation consistency (current snapshot).** From the Land root run
`node Script/CheckCoverageMatrix.mjs` or `pnpm MatrixCheck`. At the 2026-12-27
snapshot it prints `Coverage matrix is consistent: 105 operations across 16
namespace groups.` This proves the matrix's summary tables and prose count
agree with its section 1 rows. It does not prove any status claim matches
implementation. The checker is local-only and not wired into CI.

**Behavioural evidence.** The tracked Reactor conformance artifact records 61
suites, 2,645 checks, 2,645 passed, 0 failed, 61 families and 2,327
certificates, of which 305 are `Exact`; the remaining 2,022 are non-exact
structural/unverified evidence. Only behavioural suites can grant `Exact`, and
this evidence does not cover every API.

**Runtime checks for a claimed operation.** After a namespace changes, these
dual-track diagnostics remain useful, but they are not substitutes for the
snapshot above:

- `Trace=dual-track` / `LAND_DEV_LOG=dual-track` confirms the route decision per op.
- `OTLP` spans record traffic by tier when telemetry is enabled (`Capture=true`, `Emit=true`, non-production).
- Integration test: launch with `Trace=short,provider-register` / `LAND_DEV_LOG=short,provider-register`, exercise the feature from the UI, grep for `Activation failed` (must be 0) and `$<method> (no handler)` (must be 0).

## 6. Gap register (highest-priority next items)

**Current scoped reading (2026-12-27 snapshot).** 43 of 105 headline operations
are `Partial`, with the largest concentrations in `vscode.languages` (14 of 18),
`vscode.debug` (5 of 7), `vscode.tasks` (3 of 4), `vscode.workspace` (6 of 18),
and all three operations each in authentication, notebooks and chat/lm.
`vscode.tests` has 2 of 2 Partial and `vscode.comments` 1 of 1;
`vscode.window` surfaces has 2 Partial and 2 Working with limits, and
`vscode.scm` has 1 Partial. The authoritative per-operation gap details live in
Land's matrix section 6 and its generated facts; they are not reproduced here
because this page's old detail has not been regenerated.

### Historical 2026-06 gap list (superseded)

- 🟡 `vscode.debug.*` end-to-end - `startDebugging`, `activeDebugSession`,
  `addBreakpoints`/`removeBreakpoints` are all now partial ([Cocoon](https://github.com/CodeEditorLand/Cocoon) shim + [Sky](https://github.com/CodeEditorLand/Sky)
  Bridge wired); remaining gap is `debug:start` transport to a real DAP adapter
  process and DAP pipe/socket adapters in `DebugProvider.rs`.
- 🟡 `vscode.tasks.executeTask` - `executeTask` is now wired through
  `Task.Execute` [Mountain](https://github.com/CodeEditorLand/Mountain) round-trip with a live `TaskExecution` return and
  `task.didStart` / `task.didEnd` events; remaining gap is [Mountain](https://github.com/CodeEditorLand/Mountain)-side process
  spawn for shell tasks (`PTY` or `tokio::process`).
- 🔴 `vscode.window.createWebviewPanel` - blocks GitLens graph panel, Copilot
  chat, markdown-preview internals.
- 🟡 `vscode.scm` viewlet route into `ISCMService` - extensions register but UI
  stays empty (prior Investigation step 4 deferred).
- ✅ Tree-view renderer wiring (F1.1) - **landed**: extension-registered tree
  views now render via `__CEL_SERVICES__.TreeViewByViewId(id).dataProvider`
  attached on `cel:tree-view:create`. Supports `refresh` + `dispose` via the
  matching `sky://tree-view/*` channels, and full `ITreeItem` field fidelity
  (description / tooltip / resourceUri / contextValue / command).
- ✅ `localGit` channel - landed.
- ✅ Terminal shell integration (OSC 633) - `onDidStartTerminalShellExecution`,
  `onDidEndTerminalShellExecution`, and `onDidExecuteTerminalCommand` are fully
  wired end-to-end: [Sky](https://github.com/CodeEditorLand/Sky) OSC 633 parser → `localPty:shellExecution{Start,End}` →
  [Mountain](https://github.com/CodeEditorLand/Mountain) fan-out → [Cocoon](https://github.com/CodeEditorLand/Cocoon) `$acceptTerminalShellExecution{Start,End}` +
  `$acceptExecutedTerminalCommand` gRPC → Emitter events in Window namespace.

---

## See Also

- [🟠 Low-Level Shim](/Doc/low-level-shim) - Engine-level prototype hooks
- [🔵 Coverage / Telemetry](/Doc/coverage) - Application-level service routing

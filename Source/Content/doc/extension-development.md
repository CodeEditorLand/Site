---
title: "Extension Development"
section: "Development"
order: 1
description: "How to develop, test, and report compatibility issues for VS Code
    extensions running in Land."
---

[Land](https://github.com/CodeEditorLand/Land) hosts VS Code extensions through **[Cocoon](https://github.com/CodeEditorLand/Cocoon)**, its Node.js
extension-host layer, alongside the vendored VS Code workbench and extension
host. The current [VS Code API Coverage](/Doc/vscode-api-coverage) snapshot
(2026-12-27) tracks **105 headline operations across 16 namespace groups**:
**55 Working**, **6 Working with limits**, **1 Working (always undefined)** and
**43 Partial**. There is no single current weighted percentage; the earlier
**~88%** figure came from the 2026-06 audit and is historical only. These counts
measure headline API operations, not a share of published extensions: no public
validation matrix across extensions and versions exists yet, so whether an
extension runs depends on the APIs it uses. What works, what does not, and how
to test and report gaps are covered below.

## API Coverage 📊

The [Cocoon](https://github.com/CodeEditorLand/Cocoon) extension host sits beside the vendored VS Code workbench and extension host. The table below is the current matrix snapshot (2026-12-27), grouped by the API areas extension authors ask about. Counts are headline operations, not percentages or a guarantee that every method in a namespace works.

| API area                | Operations | Working | Working (limits)* | Partial | Notes                                                                         |
| ----------------------- | ---------: | ------: | ----------------: | ------: | ----------------------------------------------------------------------------- |
| `vscode.commands`       |          4 |       4 |                 0 |       0 | Command registration and execution are listed as Working.                     |
| `vscode.window`         |         27 |      23 |                 2 |       2 | Editors 4/4 Working; Surfaces 23 operations: 19 Working, 2 limits, 2 Partial. |
| `vscode.workspace`      |         18 |      12 |                 0 |       6 | File-system and workspace operations are mostly Working; 6 Partial remain.    |
| `vscode.languages`      |         18 |       4 |                 0 |      14 | Largest Partial concentration: 14 of 18 headline operations.                  |
| `vscode.debug`          |          7 |       1 |                 1 |       5 | One Working, one Working with limits, five Partial.                           |
| `vscode.tasks`          |          4 |       1 |                 0 |       3 | One Working, three Partial.                                                   |
| `vscode.scm`            |          3 |       2 |                 0 |       1 | Two Working, one Partial.                                                     |
| `vscode.env`            |          7 |       3 |                 4 |       0 | Four Working with limits, including one `Working (always undefined)` row.     |
| `vscode.extensions`     |          3 |       3 |                 0 |       0 | All three headline operations Working.                                        |
| `vscode.authentication` |          3 |       0 |                 0 |       3 | All three Partial.                                                            |
| `vscode.notebooks`      |          3 |       0 |                 0 |       3 | All three Partial.                                                            |
| `vscode.tests`          |          2 |       0 |                 0 |       2 | Both Partial.                                                                 |
| `vscode.chat` / `lm`    |          3 |       0 |                 0 |       3 | All three Partial.                                                            |
| `vscode.l10n`           |          2 |       2 |                 0 |       0 | Both Working.                                                                 |
| `vscode.comments`       |          1 |       0 |                 0 |       1 | Partial.                                                                      |

\* `Working (limits)` here follows the matrix's namespace table and folds in the one `Working (always undefined)` row in `vscode.env` (`remoteName`/`remoteAuthority`). The top-level status counts keep that row separate: 6 limits plus 1 always undefined.

For the current per-operation breakdown and gap register, read Land's [VSCode-API-Coverage-Matrix.md](https://github.com/CodeEditorLand/Land/blob/Current/Documentation/GitHub/VSCode-API-Coverage-Matrix.md). From the Land root you can check its derived counts with `node Script/CheckCoverageMatrix.mjs` or `pnpm MatrixCheck`. The checker is local-only and not wired into CI; it proves the summary tables and prose count agree with the matrix rows, not that a status claim matches runtime behaviour. The matrix is a dated snapshot. The [VS Code API Coverage](/Doc/vscode-api-coverage) page keeps its older detailed tables under a historical note, and the [source-validation checklist](/Doc/cocoon-vscode-validation) compares Cocoon's implementation against the VS Code source.

For a detailed method-level breakdown, see the
[VS Code API Coverage](/Doc/vscode-api-coverage) matrix; the
[source-validation checklist](/Doc/cocoon-vscode-validation) compares Cocoon's
implementation against the VS Code source.

The reader-facing view - the two tracks, the figure with its source and date,
and the documented gaps in one place - is [Compatibility](/Compatibility).

## What Does Not Work ❌

The current matrix still records **43 Partial headline operations**; `Partial`
means the RPC is wired but a UI render gap or missing sub-method remains. The
largest concentrations are `vscode.languages` (14 of 18), `vscode.debug` (5 of
7), `vscode.tasks` (3 of 4), `vscode.workspace` (6 of 18), and every operation
in authentication, notebooks, tests, chat/lm and comments. That is the
authoritative scope for "not fully working"; see Land's matrix gap register for
per-operation detail.

The table below preserves specific examples from the earlier **2026-06
compatibility audit** for context. It is not an exhaustive current list: some
areas have since improved (for example debug server/pipe adapter transport and
shell-task execution are now recorded as Working with limits), and other
entries have not been revalidated against the 2026-12-27 snapshot. Check the
current matrix before relying on an entry.

### Historical 2026-06 gap examples (not exhaustive)

| API                                                 | What does not work                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `vscode.authentication` full OAuth flows            | The `getSession()` call returns stubs. Extensions that require GitHub OAuth, Microsoft account sign-in, or any OAuth 2.0 provider (Copilot, GitHub Pull Requests, Live Share) will fail to authenticate. The API structure is present but there is no real OAuth backend wired                                                                                                                                                                               |
| `registerInlineCompletionItemProvider` (🟡 partial) | The [Vine](https://github.com/CodeEditorLand/Vine) proto definition, [Mountain](https://github.com/CodeEditorLand/Mountain) dispatcher, and [Sky](https://github.com/CodeEditorLand/Sky) `ILanguageFeaturesService` registration all exist. Single-item and list providers work for basic inline suggestions. Providers that return `InlineCompletionList` with `suppressSuggestions` or custom range objects may not render correctly in all configurations |
| Debug adapter types                                 | `DebugProvider` handles `executable`-type debug configurations (launching a child process). Server-mode and pipe-mode debug adapters (`attach` type with `debugServer` or `pipeTransport`) are not delegated correctly                                                                                                                                                                                                                                       |
| `registerWebviewPanelSerializer`                    | Panel state is not persisted across reloads. Extensions that restore webview panels after a window reload will not recover their state                                                                                                                                                                                                                                                                                                                       |
| `vscode.env.openExternal` with non-file schemes     | Works for `http`/`https` URLs via the native open handler; custom scheme URIs may not route correctly on all platforms                                                                                                                                                                                                                                                                                                                                       |

## Extension Context Capabilities 🧩

The following `ExtensionContext` members are fully implemented in Land:

| Member                      | Backing implementation                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `context.workspaceState`    | [Mountain](https://github.com/CodeEditorLand/Mountain) `storage:get` / `storage:set` IPC                      |
| `context.globalState`       | [Mountain](https://github.com/CodeEditorLand/Mountain) `storage:get` / `storage:set` IPC                      |
| `context.secrets.get`       | [Mountain](https://github.com/CodeEditorLand/Mountain) `encryption:decrypt` (AES-256-GCM, machine-stable key) |
| `context.secrets.store`     | [Mountain](https://github.com/CodeEditorLand/Mountain) `encryption:encrypt` (AES-256-GCM, machine-stable key) |
| `context.secrets.delete`    | [Mountain](https://github.com/CodeEditorLand/Mountain) `storage:set` with empty string value                  |
| `context.extension.exports` | Set after the activation function resolves                                                                    |

Secret storage uses AES-256-GCM encryption keyed from the machine UUID (SHA-256
hash). Secrets stored by one extension cannot be read by another and do not
survive a machine change. This matches VS Code's `SecretStorage` semantics for
local-only secrets.

## Testing Your Extension in Land 🧪

### Drop-in Installation

Place your unpacked extension directory in the user extension root. On macOS:

```sh
~/.land/extensions/your-extension-name/
```

The directory must contain a valid `package.json` with `"main"` pointing to the
compiled entry point. [Land](https://github.com/CodeEditorLand/Land) scans this directory at startup and activates
extensions matching their `activationEvents`.

### VSIX Install

[Land](https://github.com/CodeEditorLand/Land) accepts `.vsix` packages. From the Extensions sidebar, use the "Install
from VSIX" option, or set the `Lodge` environment variable to point to a custom
extension root and drop the unpacked VSIX there.

### Development Mode

For active extension development, set the `Probe` variable to your extension's
source directory. Extensions under `Probe` always load regardless of enablement
state, matching the `--extensionDevelopmentPath` behavior in VS Code:

```sh
# In .env.Land.Extensions
Probe=/path/to/your-extension
```

Then rebuild and run. Probe extensions reload on each application restart.

### `TierIPC=Node` for [Cocoon](https://github.com/CodeEditorLand/Cocoon)-Only Testing

To test your extension against the pure Node.js [Cocoon](https://github.com/CodeEditorLand/Cocoon) IPC path (bypassing
[Mountain](https://github.com/CodeEditorLand/Mountain)'s Rust handlers entirely), set:

```sh
TierIPC=Node
```

This routes all IPC calls through `cocoon:request` instead of Tauri's native IPC
bridge. It is useful for isolating whether a failure is in [Mountain](https://github.com/CodeEditorLand/Mountain)'s handler or
in the [Cocoon](https://github.com/CodeEditorLand/Cocoon) shim layer.

## Accessing Extension Host Logs 📝

[Cocoon](https://github.com/CodeEditorLand/Cocoon) writes structured log output to standard output, which [Mountain](https://github.com/CodeEditorLand/Mountain) captures
and forwards to the dev log. To see Cocoon's output:

1. Set `Trace=cocoon` (or `Trace=all`) in `.env.Land.Diagnostics`.
2. Set `Record=1` to persist the log to disk at
   `<app-data>/logs/<timestamp>/Mountain.dev.log`.
3. Open DevTools (`Inspect=1`) and check the Console for [Sky](https://github.com/CodeEditorLand/Sky)-side errors.

For gRPC-level tracing between [Mountain](https://github.com/CodeEditorLand/Mountain) and [Cocoon](https://github.com/CodeEditorLand/Cocoon), add `grpc` to the `Trace`
tag list.

## Reporting API Compatibility Gaps 🐛

If your extension fails in [Land](https://github.com/CodeEditorLand/Land) due to a missing or broken API, open a GitHub
issue at
[github.com/CodeEditorLand/Land/issues](https://github.com/CodeEditorLand/Land/issues)
with:

- The extension name and version.
- The `vscode.*` API call that fails (exact method name).
- The error message or observable symptom (for example, "returns undefined",
  "throws", "never resolves").
- A minimal reproduction if possible.

Label the issue `api-coverage`. This directly feeds the prioritization of [Cocoon](https://github.com/CodeEditorLand/Cocoon)
shim work.

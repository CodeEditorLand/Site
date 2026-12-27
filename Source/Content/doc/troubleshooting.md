---
title: "Troubleshooting"
section: "Development"
order: 6
description:
    "Common build, startup, and runtime issues with Land and how to resolve
    them."
---

The most frequently encountered problems when building, running,
or developing against Land are covered below. Each entry describes the symptom, the root cause,
and the specific fix. For issues not listed here, check the FIDDEE.log in
`<app-data>/logs/` and open a GitHub issue with the log contents attached.

## Build Issues 🔨

| Symptom                                                                                                                           | Cause                                                                                                                                                                                                                                                                                               | Fix                                                                                                                                                                                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Running `npm install` inside `Dependency/Microsoft/Dependency/Editor` hangs indefinitely, typically after resolving most packages | The VS Code source tree includes `electron` (~200 MB) and `@playwright/browser-chromium` (~300 MB) as devDependencies. Without skip flags, `npm install` downloads these binaries on every fresh install. The Land build does not run that install; Rest Server compiles the Editor source with OXC | Add `export ELECTRON_SKIP_BINARY_DOWNLOAD=1` and `export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` to your shell profile (`~/.zshrc` or `~/.bashrc`) and reload before running that separate npm install                                     |
| `npm install` fails with `Error: An active lockfile is found at: ~/Library/Caches/ms-playwright/__dirlock`                        | A previous `npm install` run was interrupted, leaving a stale lockfile that blocks subsequent installs                                                                                                                                                                                              | Remove the stale lockfile with `rm -rf ~/Library/Caches/ms-playwright/__dirlock`, then retry `npm install`                                                                                                                             |
| `Unknown profile` from `Maintain Build --Profile <name>`                                                                          | The name is not one of the 48 base route profiles or a generated `<route>-reactor` variation; the old `Maintain/Debug/Build.sh` and `Maintain/Release/Build.sh` scripts no longer exist                                                                                                             | Run `Maintain Build ListProfiles` and `Maintain Build ShowProfile <profile>`; append `-reactor` for the Reactor variation. Use `--Flavor Reactor` (not `--Profile ... --Flavor` mixing) for the overlay                                |
| Reactor code not compiled even though `LAND_REACTOR_BUILD=1`                                                                      | `LAND_REACTOR_BUILD` is only a build-cache/timing switch; it enables no Cargo feature and does not opt into Reactor runtime                                                                                                                                                                         | Select a `-reactor` profile/alias (`Maintain Build --Profile debug-electron-reactor`, `cargo land-debug-electron-reactor`), pass `--Flavor Reactor`, or `--Env CargoFeatures=ReactorBackend`. See [Reactor and Proactor](/Doc/reactor) |
| Generated Cargo aliases or profiles stale / `Maintain Codegen Profiles --Check` fails                                             | `.env.Land*`, the route table or `.vscode/land-config.json` changed without regenerating `.config/land/generated/`                                                                                                                                                                                  | Run `Maintain Codegen Profiles`, then `Maintain Codegen Profiles --Check`. Do not hand-edit generated files or add `--profile` to an alias invocation                                                                                  |
| `Rest` binary not found                                                                                                           | Element build scripts resolve Rest from `RestBinary`, then `Rest` on `PATH`, then workspace `Target/debug` / `Target/release`; Rest's own `prepublishOnly.sh` also accepts `REST_BINARY_PATH`                                                                                                       | Build Rest in the workspace or point the scripts at the compiled binary: `export REST_BINARY_PATH=/path/to/Rest`                                                                                                                       |

Neither Electron nor Playwright is needed to compile Land. They are only required
for running VS Code's own integration tests.

### `debug-electron-bundled` path error

**Symptom:** The bundled workbench crashes at startup with:

```
The "path" argument must be of type string. Received type undefined
```

The stack trace points into `open (workbench.desktop.main.*.js)`.

**Cause:** `ISandboxConfiguration.profiles` or one of its required URI fields
was missing or `undefined` in [Mountain](https://github.com/CodeEditorLand/Mountain)'s `ConstructSandboxConfiguration`. VS
Code's `NativeWorkbenchEnvironmentService` accesses URI fields like
`languageModelsResource` without null-guards.

**Fix:** Rebuild with the full `Maintain Build` pipeline after any change to
`InitializationData.rs`:

```sh
Maintain Build --Profile debug-electron-bundled
```

If the error persists after rebuilding, wipe the Vite/Sky output and rebuild:

```sh
rm -rf Element/Sky/Target/
Maintain Build --Profile debug-electron-bundled
```

If still failing, open DevTools (`Inspect=1` in `.env.Land.Diagnostics`) and set
a breakpoint at `get extensionsPath` in the bundled workbench to inspect what
`this.productService.dataFolderName` resolves to at runtime.

## Startup Issues 🚀

### Blank workbench - Cocoon not connecting

**Symptom:** The editor window opens but the workbench is blank or shows a
loading spinner indefinitely. The extension host never activates.

**Cause:** [Cocoon](https://github.com/CodeEditorLand/Cocoon) failed to start, failed to bind its Vine gRPC server, or
failed to drive the extension host. Cocoon's default hosting path is
`CocoonInProcess` (imports `extensionHostProcess.js` in-process, no child
spawn); the `CocoonChild`, `WebWorker`, `ServerChild` and `None` routes remain
available. Common sub-causes are port `50051` or `50052` already in use from a
previous run, a gRPC bind failure, or a failure while driving the extension
host.

**Fix:**

1. Check whether ports `50051` or `50052` are in use by orphaned processes from a
   previous run:

    ```sh
    lsof -i :50051 -i :50052
    ```

    Kill any orphaned process found, or change `NetworkMountainPort` /
    `NetworkCocoonPort` in `.env.Land`.

2. Look for the current startup evidence in the terminal/dev log:
   `[LandFix:Tier] <Key>=<Value>` lines from Mountain, then
   `[cocoon] hosting <Name>: <Reason>`, and absence of
   `[cocoon] failed to start gRPC server:` or
   `[cocoon] failed to drive extension host:`. Cocoon must bind its gRPC server
   on `127.0.0.1:${COCOON_GRPC_PORT:-50052}` beside the socket listener before
   the handshake can proceed.

3. Set `Trace=cocoon,grpc` and `Record=1` in `.env.Land.Diagnostics`, relaunch,
   and inspect `<app-data>/logs/<timestamp>/Mountain.dev.log` for the Cocoon
   lines. `Inspect=1` opens Mountain's WebKit DevTools at boot.

### `dataFolderName` crash

See the
[debug-electron-bundled path error](#debug-electron-bundled-path-error)
section above. The same `InitializationData.rs` fix applies to both the bundled
and non-bundled profiles.

## Extension Issues 🧩

### Extension not loading

**Symptom:** An extension does not appear in the Extensions sidebar, or appears
but never activates.

**Fix:**

1. Verify the extension directory path is correct. On macOS the user extension
   root is `~/.fiddee/extensions/`; on Windows it is
   `%APPDATA%\FIDDEE\extensions`. The directory must contain a `package.json`
   with a valid `"main"` field.
2. Check that `package.json` has an `"engines"` field with a `"vscode"` version
   range that the current [Land](https://github.com/CodeEditorLand/Land) version satisfies (`ProductVersion` in
   `.env.Land`, default `1.118.0`).
3. Set `Trace=extensions` and `Record=1`, relaunch, and check the dev log for
   activation errors. Common causes are a missing compiled entry point, a
   Node.js require error in the extension's code, or an `activationEvent` that
   is never fired.
4. Check the [Cocoon](https://github.com/CodeEditorLand/Cocoon) log in DevTools Console for uncaught exceptions during
   `activate()`.

### Terminal not opening

**Symptom:** Opening a terminal pane shows a blank panel or an error about a
missing binary.

**Cause:** The `portable-pty` native binary is either missing for the current
platform or the `localPty:createProcess` IPC handler could not locate the
Node.js binary to spawn the shell.

**Fix:**

1. Verify the [`SideCar`](https://github.com/CodeEditorLand/SideCar) binary for your platform is present in the app bundle's
   resources directory.
2. Check `NetworkCocoonPort` is reachable - terminal creation goes through the
   [Cocoon](https://github.com/CodeEditorLand/Cocoon) gRPC service.
3. Set `Trace=terminal` and relaunch. The dev log shows the exact command
   [Mountain](https://github.com/CodeEditorLand/Mountain) attempted to pass to `localPty:createProcess` and any error
   returned.

## Code Signing Issues 🖊️

| Symptom                                                                                                                                                                              | Cause                                                                                                                                                                                                                                                                                                                                                | Fix                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The application bundle fails to launch with a "damaged or incomplete" error, or Gatekeeper blocks it. Alternatively, `codesign --verify` reports `not signed` or `invalid signature` | Tauri's build process does not automatically re-sign the bundle after it copies the [Cocoon](https://github.com/CodeEditorLand/Cocoon) Node.js binary and other resources into the `.app`. The ad-hoc signature applied at Tauri bundle time becomes invalid once additional files are written. `Maintain Build` does not call signing automatically | Run `Maintain Script Sign` after the build: `BundleLevel=debug Maintain Script Sign` (the old `Maintain/Script/SignBundle.sh` script is gone)                                                                                                                                                       |
| `codesign --verify` passes but macOS still shows "cannot be opened" at launch                                                                                                        | The quarantine extended attribute was not cleared before signing                                                                                                                                                                                                                                                                                     | Clear the quarantine attribute explicitly before signing, then re-sign: `xattr -cr Element/Mountain/Target/debug/Mountain.app` and `BundleLevel=debug Maintain Script Sign`. `Maintain Script Sign` already calls `xattr -cr` internally, so re-running the full verb is sufficient                 |
| `Maintain Script Sign` reports missing entitlements / permission failure                                                                                                             | `Entitlements.plist` is missing or malformed, or the bundle was built for a different `BundleLevel`                                                                                                                                                                                                                                                  | Check `Element/Mountain/Entitlements.plist` exists and is well-formed; set `BundleLevel=release` for production bundles (`debug` is the default); `MountainDir` can point at another Mountain root. Notarization and the updater manifest are separate `Maintain Script Notarize` / `Updater` verbs |

`Maintain Script Sign` runs `xattr -cr` to strip quarantine attributes, then
applies a fresh `codesign` with the entitlements from
[`Element/Mountain/Entitlements.plist`](https://github.com/CodeEditorLand/Mountain/tree/Current/Entitlements.plist).
On Windows it signs with `signtool` and on Linux it detach-signs with `gpg`; see
[Installation](/Doc/installation) and [Build Pipeline](/Doc/build-pipeline).

> [!WARNING]
> XML comments inside the `<dict>` block of `Entitlements.plist`
> cause `codesign` to reject the file with a parse error. Comments must appear
> **outside** the `<dict>` element. If you edit `Entitlements.plist`, verify the
> XML is well-formed before signing.

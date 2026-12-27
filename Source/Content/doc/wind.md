---
title: "Wind: Frontend Service Layer"
section: "Elements"
order: 13
description:
    "Wind is the renderer-side Electron to Tauri compatibility layer for the
    VS Code workbench: preload globals, route and transport selection, tier
    routing, and the renderer IPC bridge between Sky and Mountain."
---

<a id="wind-frontend-service-layer"></a>

This page is the catalogue: the compatibility surface `Wind` supplies, the
route/tier each channel lands on, and how the renderer pieces are composed.

---

<img src="/Mermaid/f65329819d9f0d8d.svg" alt="Mermaid diagram" />

## Overview 📋

[`Wind`](https://github.com/CodeEditorLand/Wind) is the renderer-side `Electron` → `Tauri` compatibility layer of [`Land`](https://github.com/CodeEditorLand/Land). It supplies the surface the compiled VS Code workbench assumes it is running against, and translates that surface onto `Tauri`.

- **Preload** - `Source/Preload.ts` installs `window.vscode` (`context`, `ipcMessagePort`, `ipcRenderer`, `process`, `webFrame`, `webUtils`) only when the host is `Tauri` (`window.__TAURI__` defined); a non-`Tauri` host records a `preload-shim` skip diagnostic and installs nothing. `Source/Function/Install/Function/Install.ts` is the single-flight installer used by Sky's wrapper.
- **Route and transport selection** - `Source/Configuration/Route.ts` is the single Route/Variant manifest reader and `Source/Configuration/RouteCatalog.ts` maps `R1`-`R43`; `SelectTransport(Route)` and `RendererPlan(Route)` choose `TauriMainProcessService`, `TauriChannelClient`, `GrpcChannelClient`, `ServerWebSocketClient`, `MistWebSocketTransport` or a non-Wind renderer.
- **Routing** - `ResolveRoute` maps a channel id to the wire prefix declared by the generated `Channel` registry; `TierIPC` and the per-subsystem `Tier*` settings decide whether a prefix is served by Mountain, by Cocoon through Mountain's `cocoon:request` relay (`Node` / `NodeDeferred`), or by the Mist WebSocket peer (`WebSocket` tier).
- **Shim** - optional interception (`SwallowMap`, `RedirectBus`, `IPCInterceptor`, `EventInterceptor`, `ServiceRedirects`, `QuickInputRedirect`, `AsyncProxy`, `Gate`, `Type`; `NetworkProxy` is inert) gated behind `TierShim`, which defaults to `None`.

| Attribute    | Value                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | `TypeScript`                                                                                                                          |
| Framework    | `Vite` build via `Rest Compile`; no `effect` / `@effect/*` dependency in the current package                                          |
| IPC          | `Tauri` `invoke()` + events; `Vine` gRPC and `ServerWS` on routes that select them; Mist WebSocket on the `WebSocket` tier            |
| Dependencies | [`@codeeditorland/rest`](https://github.com/CodeEditorLand/Rest) (compiled VS Code tree and shared build pipeline), `@tauri-apps/api` |
| Consumed by  | [`Sky`](https://github.com/CodeEditorLand/Sky) and the workbench shells                                                               |

> [!NOTE]
> **Verification status (2026-12-27).** Land root `HEAD` (`d8c80b5f`) pins
> `Element` at `cc2ebac2`; the clean `Element` checkout is `a0dcb144` and
> `Element/Wind` is at `388ed122`. The watch registry and real
> `unregisterDefaultProviders` behavior below are committed in Wind and present
> in the checkout, but are not in the Wind commit `40e3a5f4` pinned by Land root
> `HEAD`.

---

## Architecture 🏗️

<img src="/Mermaid/fe202d09f7232db0.svg" alt="Mermaid diagram" />

### Module Map 🗺️

| Path                                                                                     | Purpose                                                                                                                                                                                                |
| :--------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Source/Preload.ts`                                                                      | Standalone Tauri preload: `window.vscode` (`context`, `ipcMessagePort`, `ipcRenderer`, `process`, `webFrame`, `webUtils`), subscription registry, `land-preload-ready`, `preload-shim` skip diagnostic |
| `Source/Function/Install/Function/`                                                      | Single-flight `Install`, `ResolveConfiguration`, `CreateProcess`, `Fallback`, `PathForFile`                                                                                                            |
| `Source/Configuration/Route.ts`                                                          | Single Route/Variant manifest reader and `Route` record                                                                                                                                                |
| `Source/Configuration/RouteCatalog.ts`                                                   | `R1`-`R43` catalog; values under `Source/Configuration/RouteCatalog/Value/RouteCatalog.ts`                                                                                                             |
| `Source/Configuration/Route/Plan/{SelectTransport,RendererPlan}.ts`                      | Renderer transport selection and `Headless`, `Embedded`, `Remote`, `Offline`, `Windows`, `Workspace`, `Hosts` flags                                                                                    |
| `Source/Configuration/Defines.ts`                                                        | Generated define table consumed by Rest compile                                                                                                                                                        |
| `Source/Service/TauriMainProcessService.ts`                                              | Drop-in `IMainProcessService` / `IChannel` bridge barrel; tier gate, stubs, `ChannelEventBridge`, `LocalFileSystemChannel`, performance marks                                                          |
| `Source/Service/TauriChannelClient.ts`                                                   | R5 `MountainChannelFrame` binary IPC renderer; vanilla `IPCClient`/`ChannelClient` frames                                                                                                              |
| `Source/Service/GrpcChannelClient.ts`                                                    | `Vine.RendererService` gRPC renderer (`NativeH2` / `ConnectWeb`); loopback endpoint, token, optional TLS                                                                                               |
| `Source/Service/ServerWebSocketClient.ts`                                                | `ServerWS` renderer over the vanilla IPC net wire; 13-byte `ProtocolMessage` header and VQL payloads                                                                                                   |
| `Source/Service/MistWebSocketTransport.ts`                                               | Mist WebSocket RPC transport: secret auth, backoff 100 ms → 5 s, dead after 30 s, 5 s/15 s deadlines, `MistTimeoutError`                                                                               |
| `Source/Service/Correlation.ts`                                                          | Sender half of cancellation: `RequestWithCorrelation`, `Cancel` envelope, `CancelledError`, `CancellationTokenLike`                                                                                    |
| `Source/Service/RendererRegistry.ts`, `OfflineCache.ts`, `DisposableLeakTracker.ts`      | Per-window/per-host renderer instances; `__INCREMENT__` cache naming and service-worker registration; dev-only disposable tracking                                                                     |
| `Source/Transport/{Codec,MountainDispatch,Generated/Manifest}.ts`                        | Proto3 wire codec and gRPC framing; single `MountainDispatch` request seam; generated transport manifest                                                                                               |
| `Source/IPC/{Channel,ChannelRoute,ChannelRouteMap,ChannelEvent,SkyEvent,ChannelStub}.ts` | Generated channel ids, route resolution, event bridges, tier tables and the warn-once stub table (`StubRows` empty)                                                                                    |
| `Source/FileSystem/{Error,Implementation,Interface,Type}/`                               | `FileSystemProvider`, `MountainCommands`, `URI`, `FileStat`, `FileSystemProviderError`; `Implementation/WatchRegistry.ts`                                                                              |
| `Source/Workbench/{Interface,Implementation,Type}/`                                      | `WorkbenchIntegrationService`: provider registration, `unregisterDefaultProviders`, `onDidChangeFile`, reset                                                                                           |
| `Source/Shim/`, `Source/Generated/SwallowRules.ts`                                       | `AsyncProxy`, `EventInterceptor`, `Gate`, `IPCInterceptor`, `NetworkProxy`, `QuickInputRedirect`, `RedirectBus`, `ServiceRedirects`, `SwallowMap`, `Type`                                              |
| `Source/Registry/Tiles.ts`                                                               | Bridge tile rows (`Native`, `Relay`, `Discard`, `Upstream`) and registry evidence helpers                                                                                                              |
| `Source/Utility/Tier.ts`                                                                 | Generated tier defaults and reader                                                                                                                                                                     |

---

## Route, Transport and Tier Selection 🧭

### Transport selection

`SelectTransport(Route)` chooses the renderer from the route:

| Route transport                                                    | Renderer                                     |
| :----------------------------------------------------------------- | :------------------------------------------- |
| `TauriIPC` / `TauriChannel` with `Workbench=Sky`, or `TauriEvents` | `TauriMainProcessService`                    |
| vanilla workbench routes                                           | `TauriChannelClient` (R5 binary framing)     |
| `VineGRPC` / `VineGRPCWeb`                                         | `GrpcChannelClient` (`Vine.RendererService`) |
| `ServerWS`                                                         | `ServerWebSocketClient`                      |
| `WebSocketDirect` / `ElectronIPC` / `None`                         | no Wind channel bridge                       |

Every Mountain request crosses one `MountainDispatch` seam: Tauri `MountainIPCInvoke` by default or `Vine.RendererService` for the gRPC routes.

### TierIPC values

| `TierIPC` value      | Behavior                                                                                                  |
| :------------------- | :-------------------------------------------------------------------------------------------------------- |
| `Mountain` (default) | All `channel.call()` invocations route to Mountain through `MountainDispatch` / Tauri `MountainIPCInvoke` |
| `Node`               | Calls bypass Mountain and route to Cocoon through `cocoon:request`                                        |
| `NodeDeferred`       | Mountain first; on `undefined` or error, falls back to Cocoon through `cocoon:request`                    |
| `WebSocket`          | Routes to the Mist peer when `TierWebSocket` is not `Disabled` and Mist is available                      |

Tier resolution is data: `TiersOf(Env)` starts from the generated `Source/Utility/Tier.ts` defaults, overlays `globalThis.__LandTiers`, then overlays explicit `Tier*` keys from the resolved environment. An explicit environment key wins over the injected map, which wins over the generated default. A prefix with no mapping falls back to `TierIPC`.

### No silent drops

A channel with no declared wire prefix is a miss (`ResolveRoute` returns `null`) and the call rejects with `IPCChannelError` naming the channel and method. An unavailable Tauri invoke, a failed Cocoon fallback and an unrouted command reject the same way. `StubChannels` answers only stub-listed commands locally and warns once per channel name; `StubRows` is empty. A cancelled call rejects with `CancelledError` instead of resolving with whatever the backend later returns.

The earlier per-subsystem tier table and Effect-TS `Layer`/`ManagedRuntime` composition claims were not supported by the current package and are not repeated here. For the current tier keys, see the generated `Source/Utility/Tier.ts` and `.env.Land` / `EnvironmentVariables` documentation.

---

## Preload and Workbench Integration 🔌

- **Preload.** `Source/Preload.ts` builds `window.vscode` from `context`, `ipcMessagePort`, `ipcRenderer`, `process`, `webFrame` and `webUtils`, and installs it only under `IsTauri` (`window.__TAURI__` defined). Subscriptions are tracked in a `Set` keyed by identity, so `once()` disposes before the listener runs and a disposal requested before `listen` resolves is honoured. `ipcMessagePort.acquire` creates a `MessageChannel`, drives the Ready (byte 2) / Initialized (byte 1) handshake, forwards init data and extension-host RPC to Mountain as `cocoon:extensionHostMessage`, and receives Cocoon replies on `cocoon:extensionHostReply`. `MountainGetWorkbenchConfiguration` supplies `platform`, `arch`, `userEnv`, `versions` and `cwd`; `webFrame` caches zoom and forwards `window:setZoom` / `window:getZoom`.
- **Drop-in `IMainProcessService`.** `Source/Service/TauriMainProcessService.ts` caches one `TauriChannel` per requested channel name, resolves its wire prefix and handles `channel.call()` / `channel.listen()`. `channel.listen()` resolves through `ChannelEventBridge` when the route selects the `sky://` event bridge, through the dispatch's `Listen` (gRPC `Watch`) when available, through `readFileStream` for `localFilesystem`, or a traced no-op.
- **Generated route data.** Channel ids, wire prefixes, aliases, predicate prefixes, tier rows and event bridges are generated from `Element/Common`'s `Channel` and `SkyEvent` registries and projected into `Source/` mirrors; no routing data is authored in `TauriMainProcessService`. `Source/IPC/ChannelStubMap.ts` keeps `StubRows` empty.
- **Shim off by default.** `TierShim` defaults to `None`; a `None` build folds `Gate.IsEnabled` to `false` and dead-code-eliminates the shim modules. See [`/Doc/low-level-shim`](/Doc/low-level-shim).
- **Telemetry.** OTLP-only and dev-opt-in; release builds ship with zero telemetry. `TauriMainProcessService` uses `performance.mark()` / `performance.measure()` and a buffered `RenderDevLog` sink instead of `console.*`.

### Verified recent capabilities (2026-12-27)

Committed in `Element/Wind` (`388ed122`), present in the checkout, not yet pinned
by Land root `HEAD`:

- **Watch registry** (`Source/FileSystem/Implementation/WatchRegistry.ts`; commits `f7cd517`, `6785de0`, `388ed12`). `RecordWatchHandle(handle, root, options)` stores one `WatchRegistration` keyed by the normalized handle with the watched root URI, normalized root path and `recursive`/`excludes` options. `ForgetWatchHandle(registration)` removes only the exact registration; `LookupWatchHandle`, `HasWatchMetadata`, `ListWatchHandles` and `ResetWatchRegistry` expose the rest. `MapWatchFileChanges(payload, scheme)` maps `sky://vfs/fileChange` payloads into workbench `{ resource, type }` changes: `{ handle, changes }` batches are filtered to the matching watch root and scheme; `{ handle, kind, path }` events map `create`/`change`/`delete` to types 1/0/2 relative to the registered root; `rename`/`moved` with an old path emits delete (2) plus create (1); unknown handles, out-of-root paths, excluded globs and nested paths for non-recursive watches are dropped. `FileSystemProviderImplementation.watch` records metadata after `file:watch` resolves and `dispose` forgets the exact registration. `WorkbenchIntegrationImplementation`'s `onDidChangeFile` subscribes to `sky://vfs/fileChange` and coalesces identical `resource`/`type` changes within 100 ms per subscription. `Test/FileSystem` and `Test/Workbench` cover the mapping.
    - **Limits:** metadata is in-memory and per Wind module instance, not persisted or sent to Mountain. Events arriving before the asynchronous `file:watch` registration resolves see an empty registry and use the legacy fallback. While any registration exists, events for unknown handles are dropped. Glob matching supports `**`, `*` and `?`; brace alternation and character classes are literals. Rename payloads without an old path emit only create. `onDidChangeFile` only receives changes on a Tauri host (no `__TAURI__.event.listen`/`__TAURI_INTERNALS__` makes the subscription a no-op). `ResetWatchRegistry` does not clear active watcher entries.
- **Real `unregisterDefaultProviders`** (`Source/Workbench/Implementation/WorkbenchIntegrationImplementation.ts`; commits `c676e7c`, `388ed12`). When the workbench exposes `IFileService` through `__CEL_SERVICES__.File`/`FileService`, `unregisterDefaultProviders()` removes the default `file` provider from `FileService.provider` (the browser workbench's HTML/IndexedDB provider) and remembers it; `registerProvider(scheme)` then registers the Mountain `IFileSystemProvider` adapter on the same service and stores it on `window.__MOUNTAIN_FS_PROVIDER__` with `window.__MOUNTAIN_FS_SCHEME__`. `reset()` disposes the workbench registration and restores displaced default providers.
    - **Limits:** only the default `file` scheme is targeted. Without `__CEL_SERVICES__.File`, the workbench exposes no provider registration hook: the provider is exposed only through the `window` globals and `unregisterDefaultProviders` records a message and a flag only. `serviceCollectionAccessible` is always `false` in that fallback. `isWorkbenchReady` requires `window.vscode.workspace` and `window.monaco`, not a service collection.

For Reactor/Substrate runtime internals see [`/Doc/reactor`](/Doc/reactor) and
[`/Doc/substrate`](/Doc/substrate); Wind is the renderer compatibility layer,
not a Reactor implementation.

---

## Related Documentation 📚

- [Sky](/Doc/sky) - UI component layer (`Wind` consumer)
- [Cocoon](/Doc/cocoon) - vanilla VS Code extension host reached through `cocoon:request`
- [Mountain](/Doc/mountain) - native backend and IPC target
- [Rest](/Doc/rest) - compiled VS Code tree and shared build pipeline
- [Polyfills](/Doc/polyfills) - `Preload.ts` and shell polyfill details
- [EditorCore](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/EditorCore.md) - workbench adaptation

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - the tracked Wind/Mountain shim system
- [🔵 Coverage / Telemetry](/Doc/coverage) - application-level service routing

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Wind) |
[Report an Issue](https://github.com/CodeEditorLand/Wind/issues)

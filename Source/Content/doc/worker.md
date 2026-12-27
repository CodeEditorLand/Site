---
title: "Worker"
section: "Elements"
order: 14
description:
    "The Service Worker element for the Land editor. Caches the application
    shell and /Static/Application assets under increment-tagged cache names and
    implements the two-pass CSS import interception protocol for the workbench."
---

<a id="worker-service-worker"></a>

Worker is the service worker for `Land`. It caches the shell and static assets,
implements a dynamic CSS loading strategy for the workbench bundle, and
intercepts fetches so JavaScript imports of CSS files resolve through native
`<link>` loading. Sky registers Worker from the workbench page, and it operates
at the fetch layer with no runtime dependencies.

## Overview 📋

`Worker` is a standalone service worker script with no runtime dependencies.

- Navigation requests are network-first into `Core-<INCREMENT>`; the network
  response is returned immediately and the cache write is deferred through
  `Event.waitUntil`.
- `/Static/Application/*` is cache-first into `Asset-<INCREMENT>`; cache names
  are tagged by the build increment so a new deployment cuts over cleanly.
- A request for `/Static/Application/*.css` is answered with a JavaScript module
  calling `window._LOAD_CSS_WORKER`; the real stylesheet is fetched on a second
  pass carrying `?Skip=Intercept`.
- Registration is scope `/`, one-reload guarded, with `updatefound`-based update
  detection and a Trusted Types `WorkerApplication` policy for the script URL.
- Everything that is not one of those paths - non-`GET` requests, the worker
  script itself, and unknown URLs - passes through untouched.

| Attribute    | Value                                                                    |
| ------------ | ------------------------------------------------------------------------ |
| Language     | `TypeScript` (compiled by `Rest Compile --Input Source --Output Target`) |
| Runtime      | `ServiceWorker` API (browser built-in)                                   |
| Dependencies | None (zero runtime dependencies)                                         |
| Consumed by  | `Sky` (registers it from the workbench page)                             |

> [!NOTE]
> **Verification status (2026-12-27).** Land root `HEAD` (`d8c80b5f`) pins
> `Element` at `cc2ebac2`; the clean `Element` checkout is `a0dcb144` and
> `Element/Worker` is at `7585075c`. The Trusted Types path-traversal hardening
> below is committed in Worker (`1114ad2`, `7585075`) and present in the
> checkout, but is not in the Worker commit `23ea7030` pinned by Land root
> `HEAD`.

## Architecture 🏗️

### Module Map 🗺️

| Path                                        | Purpose                                                                                                                                                                                                                |
| :------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Source/Worker.ts`                          | Service worker entry: `install`, `activate`, `fetch`, `message`; `CACHE_CORE`/`CACHE_ASSET` (`Core-<INCREMENT>`/`Asset-<INCREMENT>`); empty `CORE_PRECACHE`; `BASE_REMOTE`; `__DEV__`-gated logging and lazy telemetry |
| `Source/Worker/Register.ts`                 | Registers at `scope: "/"` with `type: "module"`; `WorkerRegistered`; `WorkerReload` guard; `updatefound`-based update check; policy lookup; HTTP(S)-origin guard                                                       |
| `Source/Worker/Policy.ts`                   | Creates the `WorkerApplication` Trusted Types policy at `window._POLICY_WORKER.WorkerApplication`; `createScriptURL` accepts only root-relative `.js`/`.mjs` paths                                                     |
| `Source/Worker/Policy/WorkerApplication.ts` | Type-only policy shape (`name`, `createScriptURL`)                                                                                                                                                                     |
| `Source/Worker/CSS/Load.ts`                 | `window._LOAD_CSS_WORKER`: appends `?Skip=Intercept`/`&Skip=Intercept`, dedupes by `link[href]`, creates the `<link>` and removes it on error                                                                          |
| `Source/Telemetry/Bridge.ts` + `Bridge/`    | OTLP `/v1/traces` bridge, lazy-imported under `__DEV__` only                                                                                                                                                           |
| `Source/Export.ts`                          | Export dialect and payload contracts                                                                                                                                                                                   |
| `Source/prepublishOnly.sh`, `Source/Run.sh` | `Rest Compile --Input Source --Output Target`; `Run.sh` delegates to `prepublishOnly.sh`                                                                                                                               |

---

## Caching Strategy 💾

| Strategy            | Cache Name          | URL Pattern                                | Behavior                                                                                                                 |
| :------------------ | :------------------ | :----------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **Network-First**   | `Core-<INCREMENT>`  | Navigation (`Request.mode === "navigate"`) | Fetch from network, return immediately, write to cache in `Event.waitUntil`; fall back to cache, then a plain-text `503` |
| **Cache-First**     | `Asset-<INCREMENT>` | `/Static/Application/*` (CSS, JS, images)  | Serve from cache if available, fetch and cache if missing                                                                |
| **CSS Shim**        | `Asset-<INCREMENT>` | `/Static/Application/*.css`                | Answer with a JS module calling `_LOAD_CSS_WORKER`; cache the shim under the CSS URL                                     |
| **CSS Second Pass** | `Asset-<INCREMENT>` | any URL with `?Skip=Intercept`             | Cache-first for the real stylesheet; write back on a successful network fetch                                            |
| **Pass-Through**    | -                   | Non-`GET`, worker script, everything else  | No `respondWith`; the browser handles the request normally                                                               |

`CORE_PRECACHE` is intentionally empty: the workbench is reached through the
navigation handler (SPA fallback at the scope root) and assets are cached on
demand by the fetch handler. Activation deletes every cache not named in
`CACHE` (`Core-*`, `Asset-*`), claims clients, and posts `{ Version: "New" }`
to each window client only when `CurrentClientVersion !== INCREMENT`. There is
no size- or age-based eviction, no `CACHE_EXT` tier, and no 7-day/24-hour cache
lifetime in the current implementation; the earlier cache-duration table is not
current.

### Network-First Strategy (CORE)

```mermaid
flowchart TD
    A["Request navigation (HTML)"] --> B["1. Try network fetch"]
    B -->|"Network succeeds"| C["Return response to page<br/>Cache response in Core-<INCREMENT> via Event.waitUntil"]
    B -->|"Network fails"| D["Check Core-<INCREMENT> for cached response<br/>Return cached response if available<br/>Return plain-text 503 if not cached"]
```

### Cache-First Strategy (ASSET)

```mermaid
flowchart TD
    A["Request static asset (JS, CSS)"] --> B["1. Check Asset-<INCREMENT> for cached response"]
    B -->|"Cache hit"| C["Return cached response"]
    B -->|"Cache miss"| D["Fetch from network<br/>Cache response in Asset-<INCREMENT><br/>Return response"]
```

Cache failures warn and fall back to the network response or a `5xx`
response; a fetch handler never throws.

---

## Dynamic CSS Loading 🎨

JavaScript modules that `import 'styles.css'` are intercepted and served a JS
shim that injects a `<link>` element.

### Two-Phase Loading

```text
Phase 1: JS module import of /Static/Application/*.css
    -> Worker intercepts (no ?Skip=Intercept)
    -> Returns a JavaScript module calling window._LOAD_CSS_WORKER(cssUrl)
       and `export default {}`
    -> Shim is cached in Asset-<INCREMENT> under the original CSS URL

Phase 2: window._LOAD_CSS_WORKER appends ?Skip=Intercept (or &Skip=Intercept)
    -> Creates <link rel="stylesheet" type="text/css"> in <head>
    -> Worker sees ?Skip=Intercept and serves the real CSS cache-first
    -> Returns actual CSS content with Content-Type: text/css
```

`_LOAD_CSS_WORKER` skips the request when a matching `link[href]` already
exists and removes the link if loading fails. The two-pass fetch is
distinguished by `?Skip=Intercept`; `Skip=Intercept` requests are handled
cache-first from `Asset-<INCREMENT>`.

---

## Service Worker Lifecycle 🔄

```mermaid
stateDiagram-v2
    [*] --> Installing: Sky registers Worker at scope /
    Installing --> Waiting: install opens Core-<INCREMENT>, adds empty CORE_PRECACHE, calls skipWaiting()
    Waiting --> Activating: skipWaiting / activation
    Activating --> Active: claims clients, deletes caches not in CACHE, posts Version New when increment changed
    Active --> Installing: new build increment detected through updatefound / registration.update()
```

- **Registration.** `Register.ts` registers `window._WORKER` (default
  `/Worker.js`) with `scope: "/"` and `type: "module"`, immediately when the DOM
  is ready or on `DOMContentLoaded`. It uses
  `window._POLICY_WORKER.WorkerApplication.createScriptURL(Path)` when
  `window.trustedTypes` exists; a missing policy throws, which the outer catch
  logs and swallows. It refuses non-HTTP(S) origins (`tauri://`, `file://`).
- **Update detection.** `CheckForUpdate` runs once per page load and refuses to
  run concurrently. It attaches its `updatefound` listener before calling
  `Registration.update()`; the listener logs and removes itself. The README's
  earlier "post SKIP_WAITING to the installing worker" description is not the
  current behavior: `install` calls `skipWaiting()` directly and activation
  posts `{ Version: "New" }` to clients when the increment changed.
- **Reload guard.** `WorkerReload` in `sessionStorage` prevents more than one
  reload; `WorkerRegistered` is set only after `navigator.serviceWorker.ready`
  resolves.

### Recent hardening (2026-12-27)

Committed in `Element/Worker` (`1114ad2`, `7585075`), present in the checkout,
not yet pinned by Land root `HEAD`:

- `Source/Worker/Policy.ts` now creates the `WorkerApplication` Trusted Types
  policy and adopts an existing policy when the factory reports `"already
exists"` through `trustedTypes.getPolicy("WorkerApplication")`.
- `createScriptURL` accepts only root-relative paths matching
  `^\/[^\\:/][^\\:]*\.(js|mjs)(\?.*)?$` with no `.` or `..` path segment, and
  rejects anything else with `TypeError`. This prevents DOM XSS via an injected
  worker path.
- **Limits:** only a `createScriptURL` policy is created (no `createHTML` or
  `createScript`); a query string is not inspected for traversal; adoption
  relies on `trustedTypes.getPolicy`, and when the factory lacks it the existing
  policy is only warned about and remains unavailable to `Register.ts`.

---

## Telemetry and Diagnostics 📊

`Source/Telemetry/Bridge.ts` is lazy-imported under `__DEV__` and dropped from
the production bundle by tree-shaking; `CaptureEvent` and `CaptureSpan` become
no-ops in production. It posts OTLP `/v1/traces` directly with `fetch` (no
Node.js HTTP and no CDN-loaded SDKs). `Capture`, `Emit` and `Pipe` are read once
from `import.meta.env`; `Capture` and `Emit` default to enabled unless literally
`"false"`, and Land's `.env.Land.Telemetry` overlay sets both false. There is no
PostHog bridge in the current Worker. The `message` handler accepts only
messages whose origin is `self.location.origin` or `BASE_REMOTE`; any other
origin is ignored.

## Related Documentation 📖

- [Sky](/Doc/sky) - UI layer (`Worker` consumer)
- [Wind](/Doc/wind) - renderer compatibility layer (`Worker` integration)
- [Rest](/Doc/rest) - compiler that produces `Target/` and `/Static/Application/*`
- [Polyfills](/Doc/polyfills) - polyfill and service-worker layers

## Credits 💎

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Worker) |
[Report an Issue](https://github.com/CodeEditorLand/Worker/issues)

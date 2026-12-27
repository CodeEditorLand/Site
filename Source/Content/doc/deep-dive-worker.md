---
title: "Worker - Deep Dive"
navTitle: "Worker"
section: "Deep Dive"
order: 14
description: "Worker registration at scope /, the fetch interception state machine, increment-tagged cache lifecycle, Trusted Types script-URL policy, Rest Compile build, and the CSS loader client function."
---

<a id="worker---deep-dive"></a>

Worker is the Service Worker element for Land. This page covers the registration
pattern, the fetch interception state machine, the increment-tagged cache
lifecycle, the Trusted Types policy, the Rest Compile build, and the CSS loader
client function. For an overview, see the [Worker element page](/Doc/worker).

> [!NOTE]
> **Verification status (2026-12-27).** Read from the checked-out
> `Element/Worker` `README.md` and `Source/` at `7585075c`. Land root `HEAD`
> (`d8c80b5f`) still pins `Element` at `cc2ebac2` (Worker `23ea7030`); the
> policy hardening below is committed in Worker (`1114ad2`, `7585075`) and
> present in the checkout, not yet pinned by Land root `HEAD`.

## Worker Registration Pattern

`Source/Worker/Register.ts` handles registration, update detection and the
one-time reload guard:

1. It registers `window._WORKER` (default `/Worker.js`) with `scope: "/"` and
   `type: "module"`, immediately when the DOM is ready or on `DOMContentLoaded`
   while it is loading. The entry document is served at `/`, so scope `/` covers
   the page that registers the worker; a scope below `/` cannot control the
   workbench's requests.
2. When `window.trustedTypes` exists it passes the path through
   `window._POLICY_WORKER.WorkerApplication.createScriptURL(Path)`. A missing
   policy throws; the outer catch logs and swallows the failure.
3. `WorkerRegistered` is set in `sessionStorage` only after
   `navigator.serviceWorker.ready` resolves.
4. `CheckForUpdate` runs once per page load from `Control`, refuses to run
   concurrently (`UpdateCheckInFlight`), attaches its `updatefound` listener
   before calling `Registration.update()`, and the listener only logs and
   removes itself.
5. `WorkerReload` in `sessionStorage` guards the reload. When the page is
   neither initially nor newly controlled it sets `WorkerReload`, then navigates
   to `/` or reloads; a second pass logs and continues without the worker.
6. Registration is refused on non-HTTP(S) origins (`tauri://`, `file://`),
   where `serviceWorker.register()` rejects the script URL protocol. It does
   register inside Tauri HTTP(S) webviews (`LandDevURL`, `http://localhost`,
   `http://tauri.localhost`).

**Limits:** registration is not retried after a failure; `WorkerRegistered`
stays set even when the worker never takes control; `WorkerReload` stays set
when the worker never takes control so a later page load does not reload again;
`Register.ts` assumes `Policy.ts` already created the policy and never creates
one itself.

## Message Protocol Between Main Thread and Worker

The current Worker does **not** use a `SKIP_WAITING` / `SW_ACTIVATED` handshake.
`install` calls `self.skipWaiting()` directly; `activate` calls
`self.clients.claim()` and posts `{ Version: "New" }` to each window client only
when `CurrentClientVersion !== INCREMENT`. `CurrentClientVersion` lives in the
worker instance, so the first activation after a worker start always notifies
clients. The `message` handler accepts only messages whose origin is
`self.location.origin` or `BASE_REMOTE` (the `BASE_REMOTE` query parameter of
the worker URL, else the worker origin); other origins are ignored. Accepted
messages are logged in development only.

## Fetch Interception State Machine

`Source/Worker.ts` ignores the worker script itself and non-`GET` requests.
Every other intercepted request passes through this decision tree:

```mermaid
flowchart TD
    A["fetch(request)"] --> B{"GET and not the worker script?"}
    B -->|No| P["Pass-through: no respondWith"]
    B -->|Yes| C{"Request.mode === navigate?"}
    C -->|Yes| D["Core-<INCREMENT> network-first<br/>return network response, cache via Event.waitUntil<br/>fallback to cache, then plain-text 503"]
    C -->|No| E{"URL has ?Skip=Intercept?"}
    E -->|Yes| F["Asset-<INCREMENT> cache-first<br/>real stylesheet"]
    E -->|No| G{"Path is /Static/Application/*.css?"}
    G -->|Yes| H["Answer with cached empty JS module<br/>calling window._LOAD_CSS_WORKER"]
    G -->|No| I{"/Static/Application/*?"}
    I -->|Yes| J["Asset-<INCREMENT> cache-first"]
    I -->|No| P
```

- `BASE_REMOTE` is the origin navigations are fetched from; it defaults to the
  worker origin.
- `CORE_PRECACHE` is empty by design. The pre-bundle `/Worker/*.js` paths no
  longer exist on disk under Vite/Astro; the runtime fetch handler caches assets
  on demand.
- The handler never throws: cache failures warn and fall back to the network
  response or a `5xx` response. Navigation cache writes run inside
  `Event.waitUntil` and are not awaited before the response is returned.

## Cache Lifecycle

| Stage      | Trigger                                    | What happens                                                                                                                                                                    |
| :--------- | :----------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `install`  | First registration or new version detected | Opens `Core-<INCREMENT>`, adds the empty `CORE_PRECACHE`, calls `self.skipWaiting()`                                                                                            |
| `activate` | `skipWaiting()` or all old clients closed  | Deletes every cache not named in `CACHE` (`Core-*`, `Asset-*`), calls `self.clients.claim()`, posts `{ Version: "New" }` when the increment differs from `CurrentClientVersion` |
| `fetch`    | Any `GET` within the `/` scope             | Applies the caching/interception strategy above                                                                                                                                 |
| `message`  | Client message from an accepted origin     | Logged in development only                                                                                                                                                      |

Cache versioning uses the build-time `__INCREMENT__` define embedded in the
worker (`INCREMENT = __INCREMENT__ ?? "Initial"`). `Core-<INCREMENT>` and
`Asset-<INCREMENT>` cut over cleanly on a new deployment. There is no
size/age-based eviction and no `CACHE_EXT` tier. `CurrentClientVersion` is
in-memory per worker instance. Worker stores nothing outside Cache Storage (no
IndexedDB or other persistence).

## Trusted Types Policy

`Source/Worker/Policy.ts` runs before `Register.ts` reads the policy:

- When `window.trustedTypes.createPolicy` exists, it creates policy
  `"WorkerApplication"` and stores it at
  `window._POLICY_WORKER.WorkerApplication`.
- `createScriptURL(input)` accepts only root-relative paths matching
  `^\/[^\\:/][^\\:]*\.(js|mjs)(\?.*)?$` with no `.` or `..` path segment, and
  returns them unchanged; anything else throws `TypeError`.
- A policy that already exists is detected from the `"already exists"`
  `TypeError` message and adopted through `trustedTypes.getPolicy("WorkerApplication")`
  when the factory exposes it; otherwise it is warned about, never rethrown.
- When Trusted Types is unavailable, creation is skipped with a warning.

**Limits:** only a `createScriptURL` policy is created (no `createHTML` or
`createScript`); a query string is not inspected for traversal; adoption relies
on `trustedTypes.getPolicy`, and when the factory lacks it the existing policy
is only warned about and remains unavailable to `Register.ts`.

## Build

Worker is compiled with `Rest Compile --Input Source --Output Target` via
`Source/prepublishOnly.sh`; `Source/Run.sh` is the dev-loop wrapper that
delegates to it. The previous ESBuild configuration description (separate
Worker/client ESBuild configs, `format: 'iife'`, `target: ['chrome90',
'safari14']`) is not part of the current build: the package's build scripts call
Rest, and the telemetry bridge is lazy-imported under `__DEV__` and dropped from
production by tree-shaking. Build output lands in `Element/Worker/Target/`.

## CSS Loader Client Function

`Source/Worker/CSS/Load.ts` exports and installs `window._LOAD_CSS_WORKER`. The
function appends `?Skip=Intercept` to the CSS URL (or `&Skip=Intercept` when a
query is already present), skips the request when a matching `link[href]`
already exists, creates a `<link rel="stylesheet" type="text/css">` in `<head>`,
and removes the link if loading fails.

```typescript
// Source/Worker/CSS/Load.ts (behaviour outline)
window._LOAD_CSS_WORKER = (cssUrl: string): void => {
	// append ?Skip=Intercept or &Skip=Intercept, dedupe by link[href],
	// create <link rel="stylesheet" type="text/css">, remove on error
};
```

The function must be available synchronously before any workbench module
executes; Sky's layout loads it before the workbench bundle. Workbench CSS
imports that fire during module evaluation find `_LOAD_CSS_WORKER` already
defined and call it immediately. The `?Skip=Intercept` suffix is appended by the
client function, not by the caller, so workbench source never needs to know
about the interception protocol.

## Telemetry

`Source/Telemetry/Bridge.ts` is lazy-imported only when `__DEV__` is true;
production bundles drop the bridge and `CaptureEvent`/`CaptureSpan` are no-ops.
It posts OTLP `/v1/traces` directly with `fetch` (no Node.js HTTP, no CDN SDKs -
service workers cannot load scripts post-install). `Capture`, `Emit` and `Pipe`
are read once from `import.meta.env`; `Capture` and `Emit` default to enabled
unless literally `"false"`, and Land's `.env.Land.Telemetry` overlay sets both
false. There is no PostHog bridge in the current Worker.

## Related Documentation

- [Worker overview](/Doc/worker)
- [Sky UI layer](/Doc/sky)
- [Rest](/Doc/rest) - compiler that produces the tree and assets
- [Polyfills](/Doc/polyfills) - polyfill and service-worker layers

---
title: "Coverage / Telemetry"
description: "🔵 High-level application shim for intercepting and routing VS Code services through Land's service tree"
section: "Coverage"
order: 510
---

> **🔵 COVERAGE & TELEMETRY REFERENCE**
> **Current measurement**: [VS Code API Coverage Matrix](/Doc/vscode-api-coverage)
> **Snapshot**: 2026-12-27

## 🔵 Current coverage snapshot (2026-12-27)

Land's current VS Code API coverage matrix tracks **105 headline operations across 16 namespace groups**:

| Status                     | Operations |
| -------------------------- | ---------: |
| Working                    |         55 |
| Working (limits)           |          6 |
| Working (always undefined) |          1 |
| Partial                    |         43 |

Those are operation counts, not a weighted percentage. The earlier **~88%**
figure and the older 474-service / 67-covered / 14% shim counts on this page are
historical; neither is the current measurement. `Partial` still covers 43
headline operations, concentrated in `vscode.languages` (14 of 18),
`vscode.debug` (5 of 7), `vscode.tasks` (3 of 4), `vscode.workspace` (6 of 18),
and all operations in authentication, notebooks, tests, chat/lm and comments.
Scoped statuses (`Working (limits)` and `Working (always undefined)`) are not
unqualified passes, and these counts are not a claim of full semantic parity.

**Reproduce the reading from the Land root:**

```sh
node Script/CheckCoverageMatrix.mjs
# equivalent root package script:
pnpm MatrixCheck
```

At this snapshot the checker prints
`Coverage matrix is consistent: 105 operations across 16 namespace groups.`
It recomputes the matrix's summary tables and prose operation count from its
per-operation rows and checks status vocabulary, row shape, duplicates and
table agreement. It does **not** verify that a status claim matches the
implementation or exercise an extension. It is local-only and not wired into
CI (only `Auto.yml`, `Dependabot.yml` and `GitHub.yml` remain at snapshot). The
matrix is a dated snapshot; rerun the checker after row edits and update the
date with the counts.

**Behavioural evidence is narrower.** The tracked Mountain conformance artifact
records **61 suites, 2,645 checks, 2,645 passed, 0 failed and 61 families**,
with **2,327 certificates**. Only **305 certificates/surfaces are `Exact`**; the
other 2,022 are non-exact structural/unverified evidence. Only behavioural
suites can grant `Exact`, so this is not an all-API certificate.

**What this page preserves.** Everything below is the earlier **2026-06
Coverage/Telemetry shim reference** (SwallowMap, RedirectBus, AuditLog,
TierShim and Output null services), retained for historical context. The
Output Element was removed on **2026-12-22** and **Rest now owns the compiled
VS Code tree**; every Output shim map, CEL null-service, integration path and
Output-owned code sample below is retired historical material, not current
ownership or wiring. Its
474-service / 67-covered / 14% table, 15-of-22 domain count and growth
trajectory are not current coverage measurements and have not been revalidated
against current source; several referenced modules/paths have moved or no
longer exist. Current Reactor/Proactor routing, coverage and conformance work
is documented in Land; this historical shim is not that layer.

---

## 🔵 Full Architecture Diagram

<img src="/Mermaid/bfa821f01d73085b.svg" alt="Mermaid diagram" />

**Three interlocking planes**:

1. **Decision Plane** (SwallowMap + Gate) - Pattern-matching engine that decides: swallow, passthrough, mixed, or discard
2. **Routing Plane** (RedirectBus + IPCInterceptor) - Dispatches swallowed events to Land's service tree
3. **Audit Plane** (AuditLog + LandDiagnostics) - Records every service resolution for coverage analysis

---

## 🔵 IPC Interception Flow

<img src="/Mermaid/ed9f510a7159d54f.svg" alt="Mermaid diagram" />

---

## 🔵 Full Domain Coverage Table (historical 2026-06 shim snapshot)

| #   | Domain                   | Status         | Tier                               | TierShim | Redirect                                               | Notes                                                                                                                      |
| --- | ------------------------ | -------------- | ---------------------------------- | -------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Status Bar**           | 🔵 SWALLOW     | `TierSwallowStatusBar=Swallow`     | Replace  | [Wind](https://github.com/CodeEditorLand/Wind)         | [Land](https://github.com/CodeEditorLand/Land) renders its own status bar via [Sky](https://github.com/CodeEditorLand/Sky) |
| 2   | **SCM / Git**            | 🔵 SWALLOW     | `TierSwallowSCM=Swallow`           | Replace  | [Cocoon](https://github.com/CodeEditorLand/Cocoon)     | Native git operations via [Cocoon](https://github.com/CodeEditorLand/Cocoon) bridge                                        |
| 3   | **Search**               | 🔵 SWALLOW     | `TierSwallowSearch=Swallow`        | Replace  | [Mountain](https://github.com/CodeEditorLand/Mountain) | Native ripgrep via [Mountain](https://github.com/CodeEditorLand/Mountain) NativeBus                                        |
| 4   | **Terminal**             | 🔵 SWALLOW     | `TierSwallowTerminal=Swallow`      | Replace  | [Mountain](https://github.com/CodeEditorLand/Mountain) | Native PTY via [Mountain](https://github.com/CodeEditorLand/Mountain)                                                      |
| 5   | **Output**               | 🔵 SWALLOW     | `TierSwallowOutput=Swallow`        | Replace  | [Output](https://github.com/CodeEditorLand/Output)     | Output panel rendered by [Land](https://github.com/CodeEditorLand/Land)                                                    |
| 6   | **File System**          | 🔵 SWALLOW     | `TierSwallowFile=Swallow`          | Replace  | [Mountain](https://github.com/CodeEditorLand/Mountain) | tokio::fs via [Mountain](https://github.com/CodeEditorLand/Mountain) NativeBus                                             |
| 7   | **Notifications**        | 🔵 SWALLOW     | `TierSwallowNotification=Swallow`  | Replace  | [Wind](https://github.com/CodeEditorLand/Wind)         | [Land](https://github.com/CodeEditorLand/Land) notification system                                                         |
| 8   | **Dialogs**              | 🔵 SWALLOW     | `TierSwallowDialog=Swallow`        | Replace  | [Mountain](https://github.com/CodeEditorLand/Mountain) | Native OS dialogs via [Mountain](https://github.com/CodeEditorLand/Mountain)                                               |
| 9   | **Quick Input**          | 🔵 SWALLOW     | `TierSwallowQuickInput=Swallow`    | Replace  | [Wind](https://github.com/CodeEditorLand/Wind)         | [Land](https://github.com/CodeEditorLand/Land) quick-pick UI                                                               |
| 10  | **Keybindings**          | 🔵 SWALLOW     | `TierSwallowKeybinding=Swallow`    | Replace  | [Wind](https://github.com/CodeEditorLand/Wind)         | [Land](https://github.com/CodeEditorLand/Land) keybinding system                                                           |
| 11  | **Themes**               | 🔵 SWALLOW     | `TierSwallowTheme=Swallow`         | Replace  | [Wind](https://github.com/CodeEditorLand/Wind)         | [Land](https://github.com/CodeEditorLand/Land) theme engine                                                                |
| 12  | **Configuration**        | 🔵 SWALLOW     | `TierSwallowConfiguration=Swallow` | Replace  | [Wind](https://github.com/CodeEditorLand/Wind)         | [Land](https://github.com/CodeEditorLand/Land) settings system                                                             |
| 13  | **Telemetry**            | 🔵 DISCARD     | `TierSwallowTelemetry=Discard`     | Replace  | None                                                   | Silently dropped (MS endpoints)                                                                                            |
| 14  | **Extension Gallery**    | 🔵 SWALLOW     | `TierSwallowGallery=Swallow`       | Replace  | [Wind](https://github.com/CodeEditorLand/Wind)         | Offline gallery (CEL null service)                                                                                         |
| 15  | **Product Identity**     | 🔵 SWALLOW     | `TierSwallowProduct=Swallow`       | Replace  | [Mountain](https://github.com/CodeEditorLand/Mountain) | [Land](https://github.com/CodeEditorLand/Land) replaces VS Code product.json                                               |
| 16  | **Debug**                | ⚪ PASSTHROUGH | -                                  | -        | None                                                   | Debug adapter protocol passes through                                                                                      |
| 17  | **Tasks**                | ⚪ PASSTHROUGH | -                                  | -        | None                                                   | Task execution passes through                                                                                              |
| 18  | **Extensions (runtime)** | ⚪ PASSTHROUGH | -                                  | -        | None                                                   | Extension host runs unmodified                                                                                             |
| 19  | **Editor (core)**        | ⚪ PASSTHROUGH | -                                  | -        | None                                                   | Monaco editor untouched                                                                                                    |
| 20  | **Language Features**    | ⚪ PASSTHROUGH | -                                  | -        | None                                                   | LSP providers pass through                                                                                                 |
| 21  | **Remote**               | ⚪ PASSTHROUGH | -                                  | -        | None                                                   | Remote development passthrough                                                                                             |
| 22  | **Testing**              | ⚪ PASSTHROUGH | -                                  | -        | None                                                   | Test runner passthrough                                                                                                    |

**Historical coverage**: 15 of 22 core domains are actively swallowed. 7 remain passthrough because they involve
extension-host interactions (Debug, Language Features), the Monaco editor core, or infrastructure that
[Land](https://github.com/CodeEditorLand/Land) does not replace (Tasks, Remote, Testing). This is the
2026-06 shim snapshot, not the current API coverage matrix.

---

## 🔵 Service Coverage Matrix by Category (historical 2026-06 shim snapshot)

| Category              | Total Services | Covered | Coverage % | Swallow Strategy                                                     |
| --------------------- | -------------- | ------- | ---------- | -------------------------------------------------------------------- |
| **Workbench UI**      | 25             | 15      | 60%        | SwallowMap + [Wind](https://github.com/CodeEditorLand/Wind) handlers |
| **Platform Services** | 100            | 35      | 35%        | ServiceCollection proxy + CEL null services                          |
| **Editor Core**       | 40             | 8       | 20%        | Passthrough (Monaco editor)                                          |
| **Extensions**        | 30             | 5       | 17%        | Gallery replaced, runtime passthrough                                |
| **Terminal**          | 12             | 4       | 33%        | PTY passthrough, UI swallowed                                        |
| **Chat/Copilot**      | 25             | 0       | 0%         | Passthrough (future)                                                 |
| **Testing**           | 8              | 0       | 0%         | Passthrough                                                          |
| **Remote**            | 15             | 0       | 0%         | Passthrough                                                          |
| **Misc/Specialized**  | 219            | 0       | 0%         | Passthrough                                                          |
| **Total**             | **474**        | **67**  | **14%**    | Mixed                                                                |

**Historical coverage growth trajectory (2026-06; not a current roadmap or commitment)**:

| Milestone                  | Services Covered | %    | Approach                                                                              |
| -------------------------- | ---------------- | ---- | ------------------------------------------------------------------------------------- |
| **Then-current (2026-06)** | 67               | 14%  | SwallowMap rules + CEL null services                                                  |
| **Phase 2**                | ~120             | 25%  | [Wind](https://github.com/CodeEditorLand/Wind) handler registration for UI domains    |
| **Phase 3**                | ~200             | 42%  | [Cocoon](https://github.com/CodeEditorLand/Cocoon) bridge for extension-host services |
| **Full replacement**       | 474              | 100% | TierShim=Preempt - [Land](https://github.com/CodeEditorLand/Land) IS the engine       |

Current coverage focuses on **user-facing UI surfaces** (status bar, SCM, search, terminal, notifications,
dialogs, quick input) and **data-safety domains** (telemetry discarded, file system native, extension
gallery offline). The Monaco editor core and extension host are deliberately left as passthrough to
maintain compatibility.

---

## 🔵 SwallowMap Rule Format Specification

```typescript
// From: Wind/Source/Shim/Type.ts

/** What to do with an intercepted event */
type SwallowAction = "SWALLOW" | "PASSTHROUGH" | "MIXED" | "DISCARD";

/** Where to route a swallowed event */
type RedirectTarget =
	"Wind" | "Cocoon" | "Mountain" | "Output" | "Sky" | "None";

/** A single rule in the SwallowMap */
interface SwallowRule {
	/** Regex or prefix pattern to match against method names */
	pattern: string;

	/** What to do when this pattern matches */
	action: SwallowAction;

	/** Where to redirect swallowed events */
	redirectTo: RedirectTarget;

	/** Optional runtime condition - if present, must return true to swallow */
	condition?: (method: string, params: unknown[]) => boolean;
}

/** The decision produced by the SwallowMap for a given method */
interface SwallowDecision {
	action: SwallowAction;
	redirectTo: RedirectTarget;
}
```

### Pattern Matching Algorithm

```typescript
// From: Wind/Source/Shim/SwallowMap.ts

static decide(method: string): SwallowDecision {
    for (const rule of this.rules) {
        let matches = false;
        try {
            if (rule.pattern.startsWith("^") || rule.pattern.includes(".*")) {
                matches = new RegExp(rule.pattern).test(method);  // Regex match
            } else {
                matches = method.startsWith(rule.pattern);         // Prefix match
            }
        } catch {
            continue;  // Invalid regex - skip rule
        }

        if (matches) {
            if (rule.condition && !rule.condition(method, [])) {
                continue;  // Runtime condition failed - try next rule
            }
            return { action: rule.action, redirectTo: rule.redirectTo };
        }
    }
    // Default: PASSTHROUGH to None
    return { action: "PASSTHROUGH", redirectTo: "None" };
}
```

**Two match modes**:

| Mode       | Trigger                        | Example        | Matches                                                          |
| ---------- | ------------------------------ | -------------- | ---------------------------------------------------------------- |
| **Prefix** | Pattern starts with plain text | `"statusbar:"` | `"statusbar:set"`, `"statusbar:hide"`, `"statusbar:updateEntry"` |
| **Regex**  | Pattern contains `^` or `.*`   | `"^(scm        | git):"`                                                          | `"scm:createSourceControl"`, `"git:commit"` |

**Rule ordering**: Rules are checked in **insertion order**. First match wins. Rules loaded from
`loadDefaults()` are ordered most-specific to least-specific. The default (no match) is always
`PASSTHROUGH` → `None`.

### Rust Counterpart

```rust
// From: Mountain/Source/Shim/SwallowMap.rs
// Identical rule table maintained in Rust for the NativeBus fast path

static RULES: &[Rule] = &[
    Rule { pattern: "statusbar:", action: SwallowAction::Swallow, target: RedirectTarget::Wind },
    Rule { pattern: "scm:",       action: SwallowAction::Swallow, target: RedirectTarget::Cocoon },
    Rule { pattern: "search:",    action: SwallowAction::Swallow, target: RedirectTarget::Mountain },
    // ... 16 more rules ...
    Rule { pattern: "telemetry:", action: SwallowAction::Discard, target: RedirectTarget::None },
];

pub fn decide(method: &str) -> (SwallowAction, RedirectTarget) {
    for rule in RULES {
        if method.starts_with(rule.pattern) {
            return (rule.action, rule.target);
        }
    }
    (SwallowAction::Passthrough, RedirectTarget::None)
}
```

The TypeScript and Rust SwallowMaps are kept in **lockstep** - any rule added to one side
requires a matching rule on the other. The Rust side handles direct-native IPC calls that
bypass [Wind](https://github.com/CodeEditorLand/Wind) entirely; the TypeScript side handles calls originating from the renderer.

---

## 🔵 SwallowMap Rule Reference

### Built-in Default Rules

| #   | Pattern                    | Action  | Redirect | Domain                  |
| --- | -------------------------- | ------- | -------- | ----------------------- |
| 1   | `statusbar:`               | SWALLOW | Wind     | Status Bar              |
| 2   | `$setStatusBarMessage`     | SWALLOW | Wind     | Status Bar (legacy)     |
| 3   | `$disposeStatusBarMessage` | SWALLOW | Wind     | Status Bar (legacy)     |
| 4   | `scm:`                     | SWALLOW | Cocoon   | Source Control          |
| 5   | `$scm:`                    | SWALLOW | Cocoon   | Source Control (legacy) |
| 6   | `search:`                  | SWALLOW | Mountain | Search                  |
| 7   | `workspace:find`           | SWALLOW | Mountain | Workspace Find          |
| 8   | `terminal:`                | SWALLOW | Mountain | Terminal                |
| 9   | `output:`                  | SWALLOW | Output   | Output Panel            |
| 10  | `sky:output`               | SWALLOW | Output   | Sky Output Bridge       |
| 11  | `file:read`                | SWALLOW | Mountain | File Read               |
| 12  | `file:write`               | SWALLOW | Mountain | File Write              |
| 13  | `file:stat`                | SWALLOW | Mountain | File Stat               |
| 14  | `file:delete`              | SWALLOW | Mountain | File Delete             |
| 15  | `file:mkdir`               | SWALLOW | Mountain | File Mkdir              |
| 16  | `file:readdir`             | SWALLOW | Mountain | File Readdir            |
| 17  | `notification:`            | SWALLOW | Wind     | Notifications           |
| 18  | `dialog:`                  | SWALLOW | Mountain | Dialogs                 |
| 19  | `showOpenDialog`           | SWALLOW | Mountain | Native Open Dialog      |
| 20  | `showSaveDialog`           | SWALLOW | Mountain | Native Save Dialog      |
| 21  | `quickInput:`              | SWALLOW | Wind     | Quick Input             |
| 22  | `quickpick:`               | SWALLOW | Wind     | Quick Pick              |
| 23  | `keybinding:`              | SWALLOW | Wind     | Keybindings             |
| 24  | `theme:`                   | SWALLOW | Wind     | Themes                  |
| 25  | `workbenchTheme:`          | SWALLOW | Wind     | Workbench Themes        |
| 26  | `configuration:`           | SWALLOW | Wind     | Configuration           |
| 27  | `telemetry:`               | DISCARD | None     | Microsoft Telemetry     |
| 28  | `extensionsGallery:`       | SWALLOW | Wind     | Extension Gallery       |
| 29  | `extensionGallery:`        | SWALLOW | Wind     | Extension Gallery (alt) |
| 30  | `product:`                 | SWALLOW | Mountain | Product Identity        |

---

## 🔵 AuditLog Buffer Format and Flush Cadence

```typescript
// From: Wind/Source/Shim/AuditLog.ts

interface AuditEntry {
	/** Performance.now() timestamp */
	timestamp: number;

	/** Service identifier string (e.g., "IStatusbarService") */
	serviceId: string;

	/** What kind of access */
	action: "get" | "set" | "create" | "resolve" | "invoke";

	/** Was the service successfully resolved? */
	resolved: boolean;

	/** Was it served from cache (previously created)? */
	fromCache: boolean;

	/** Duration in ms (for create/resolve actions) */
	duration?: number;
}

class AuditLog {
	/** Ring buffer - maximum 2000 entries, oldest dropped */
	private static entries: AuditEntry[] = [];
	private static readonly maxEntries = 2000;

	/** Flush: drain entries, return copy, increment flush count */
	static flush(): AuditEntry[] {
		/* ... */
	}

	/** Summary: total entries, per-service counts, per-action counts */
	static summary(): {
		total: number;
		byService: Record<string, number>;
		byAction: Record<string, number>;
	};

	/** Top N most-accessed services (for discovery) */
	static topServices(n = 20): Array<{ id: string; count: number }>;

	/** Send to Mountain dev log via Tauri IPC */
	static async sendToMountain(): Promise<void> {
		/* ... */
	}
}
```

**Flush cadence**:

| Trigger      | Interval              | Data Sent                       | Target                                                                  |
| ------------ | --------------------- | ------------------------------- | ----------------------------------------------------------------------- |
| **Timer**    | Every 30 seconds      | Full buffer drain + summary     | [Mountain](https://github.com/CodeEditorLand/Mountain) `diagnostic:log` |
| **Capacity** | Buffer > 2000 entries | Oldest entries dropped silently | Ring buffer compaction                                                  |
| **Shutdown** | On `forceFlush()`     | Final drain                     | [Mountain](https://github.com/CodeEditorLand/Mountain) `diagnostic:log` |

**Flush payload sent to [Mountain](https://github.com/CodeEditorLand/Mountain)**:

```json
{
	"flush": 42,
	"total": 187,
	"byService": {
		"IStatusbarService": 34,
		"ITelemetryService": 28,
		"IConfigurationService": 15,
		"IFileService": 12,
		"IQuickInputService": 9
	},
	"byAction": {
		"get": 144,
		"set": 23,
		"resolve": 20
	},
	"sample": [
		{
			"timestamp": 18473.2,
			"serviceId": "IStatusbarService",
			"action": "get",
			"resolved": true,
			"fromCache": true
		}
	]
}
```

**Coverage analysis use case**: The `topServices()` method reveals which services are
accessed most frequently, guiding decisions about which services to swallow next.
Services with high `get` counts and low `create` counts are ideal swallow candidates
because they're heavily read but rarely re-instantiated.

---

## 🔵 [Wind](https://github.com/CodeEditorLand/Wind) Shim Module Map (13 Modules)

| #   | Module                       | TypeScript File                                                                                                               | Purpose                                                                                                                            |
| --- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Gate**                     | [`Wind/Source/Shim/Gate.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/Gate.ts)                         | Reads `__LandTier_Shim__` (build-time constant), exports boolean flags (`IsEnabled`, `IsProxy`, `IsReplace`, `IsOwn`, `IsPreempt`) |
| 2   | **SwallowMap**               | [`Wind/Source/Shim/SwallowMap.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/SwallowMap.ts)             | Pattern-matching decision engine; `decide()`, `shouldSwallow()`, `shouldPassthrough()`                                             |
| 3   | **RedirectBus**              | [`Wind/Source/Shim/RedirectBus.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/RedirectBus.ts)           | Handler registration and routing; `register()`, `route()`, `unregister()`                                                          |
| 4   | **IPCInterceptor**           | [`Wind/Source/Shim/IPCInterceptor.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/IPCInterceptor.ts)     | Wraps `invoke("MountainIPCInvoke")` with SwallowMap check; `createInterceptedInvoke()`                                             |
| 5   | **AuditLog**                 | [`Wind/Source/Shim/AuditLog.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/AuditLog.ts)                 | Service resolution auditor; ring buffer, flush, summary, `topServices()`                                                           |
| 6   | **Type**                     | [`Wind/Source/Shim/Type.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/Type.ts)                         | Core types: `ShimLevel`, `SwallowAction`, `SwallowRule`, `SwallowDecision`, `RedirectHandler`, `ShimEvent`                         |
| 7   | **Index**                    | [`Wind/Source/Shim/Index.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/Index.ts)                       | Barrel export for core shim modules (1-6)                                                                                          |
| 8   | **EventInterceptor**         | [`Wind/Source/Shim/EventInterceptor.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/EventInterceptor.ts) | Patches `EventTarget.prototype.addEventListener` to route DOM events through RedirectBus                                           |
| 9   | **NetworkProxy**             | [`Wind/Source/Shim/NetworkProxy.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/NetworkProxy.ts)         | Patches `fetch()` and `XMLHttpRequest`; discards MS telemetry endpoints; routes `vscode-file://` through Mountain                  |
| 10  | **AsyncProxy**               | [`Wind/Source/Shim/AsyncProxy.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/AsyncProxy.ts)             | Patches `setTimeout`, `setInterval`, `requestAnimationFrame`, `requestIdleCallback`; batch coalescing                              |
| 11  | **FullIndex**                | [`Wind/Source/Shim/FullIndex.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Shim/FullIndex.ts)               | Full barrel: Index + EventInterceptor + NetworkProxy + AsyncProxy                                                                  |
| 12  | **Mountain Shim/Gate**       | [`Mountain/Source/Shim/Gate.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/Shim/Gate.rs)                 | Rust compile-time gate: `env!("TierShim")`, exports `is_enabled()`, `is_proxy()`, etc.                                             |
| 13  | **Mountain Shim/SwallowMap** | [`Mountain/Source/Shim/SwallowMap.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/Shim/SwallowMap.rs)     | Rust pattern-matching engine; identical rule table to TypeScript version                                                           |

---

## 🔵 [Output](https://github.com/CodeEditorLand/Output) Shim Module Map (9 Modules) — retired historical material

> **RETIRED HISTORICAL MATERIAL — Output-owned shim.** The Output Element was
> removed on **2026-12-22**, and **Rest now owns the compiled VS Code tree**.
> The module map below, including its CEL null services and build-step
> references, describes the retired Output layout. It is retained only as
> history; the Output repository links, source paths and ownership statements
> are not current and should not be used as build instructions or import paths.

| #   | Module                | TypeScript File                                                                                                                                                                           | Purpose                                                                        |
| --- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1   | **Init**              | [`Output/Source/Service/CEL/Land/Shim/Init.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Init.ts)                                               | Entry point injected by Output Transform; `LandShimInit(instantiationService)` |
| 2   | **Index**             | [`Output/Source/Service/CEL/Land/Shim/Index.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Index.ts)                                             | Barrel: Init + Diagnostics + 6 Intercept proxies                               |
| 3   | **Diagnostics**       | [`Output/Source/Service/CEL/Land/Shim/Diagnostics/LandDiagnostics.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Diagnostics/LandDiagnostics.ts) | Unified ring-buffer tracer; 7 buffer categories, flush timer, `forceFlush()`   |
| 4   | **ErrorHandlerProxy** | [`Output/Source/Service/CEL/Land/Shim/Intercept/ErrorHandlerProxy.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Intercept/ErrorHandlerProxy.ts) | L1: `errorHandler.onUnexpectedError()`                                         |
| 5   | **EmitterFireProxy**  | [`Output/Source/Service/CEL/Land/Shim/Intercept/EmitterFireProxy.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Intercept/EmitterFireProxy.ts)   | L2: `Emitter.prototype.fire()`                                                 |
| 6   | **CancellationProxy** | [`Output/Source/Service/CEL/Land/Shim/Intercept/CancellationProxy.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Intercept/CancellationProxy.ts) | L3: `CancellationTokenSource.prototype.cancel()`                               |
| 7   | **DisposableProxy**   | [`Output/Source/Service/CEL/Land/Shim/Intercept/DisposableProxy.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Intercept/DisposableProxy.ts)     | L4: `DisposableStore.prototype.add/dispose`                                    |
| 8   | **AsyncProxy**        | [`Output/Source/Service/CEL/Land/Shim/Intercept/AsyncProxy.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Intercept/AsyncProxy.ts)               | L5: `platform.setTimeout0()` batching                                          |
| 9   | **TimingProxy**       | [`Output/Source/Service/CEL/Land/Shim/Intercept/TimingProxy.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Intercept/TimingProxy.ts)             | L8: `StopWatch` constructor/stop/elapsed                                       |

### CEL Null Service Modules (Output-owned — retired historical material)

| #   | Module                          | TypeScript File                                                                                                                                                             | VS Code Module Replaced                     |
| --- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 10  | **NullTelemetryService**        | [`Output/Source/Service/CEL/Null/Telemetry/Service.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Null/Telemetry/Service.ts)                 | `vs/platform/telemetry/common/telemetry.ts` |
| 11  | **NullExtensionGalleryService** | [`Output/Source/Service/CEL/Null/Extension/Gallery/Service.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Null/Extension/Gallery/Service.ts) | `vs/platform/extensionManagement/common/`   |
| 12  | **NullUpdateService**           | `Output/Source/Service/CEL/Null/Update/Service.ts`                                                                                                                          | `vs/platform/update/common/update.ts`       |

Historically, these were compiled by the retired Output Element's esbuild step
and dropped into the VS Code tree via `ApplyPipeline.ts`, with original module
bodies reduced to one-line re-exports pointing to the CEL null service. Output
was removed on 2026-12-22; Rest owns the compiled VS Code tree. This describes
the retired Output pipeline only.

---

## 🔵 Integration Diagram (historical 2026-06; includes retired Output path): [Wind](https://github.com/CodeEditorLand/Wind) / [Output](https://github.com/CodeEditorLand/Output) / [Cocoon](https://github.com/CodeEditorLand/Cocoon) / [Mountain](https://github.com/CodeEditorLand/Mountain)

> Historical 2026-06 diagram. Output was removed on **2026-12-22**; Rest now
> owns the compiled VS Code tree. The Output participant and Output-to-Mountain
> diagnostic path below are retired historical material, not current
> ownership or a current data-flow claim.

<img src="/Mermaid/dda8891a3a241b02.svg" alt="Mermaid diagram" />

**Data flow summary**:

| Path                                                                                                                                                       | Direction      | Data                                                                        | Frequency            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | --------------------------------------------------------------------------- | -------------------- |
| [Wind](https://github.com/CodeEditorLand/Wind) → [Mountain](https://github.com/CodeEditorLand/Mountain)                                                    | IPC invoke     | Swallowed events routed via RedirectBus                                     | Per user interaction |
| [Wind](https://github.com/CodeEditorLand/Wind) → [Mountain](https://github.com/CodeEditorLand/Mountain)                                                    | diagnostic:log | AuditLog flush (30s)                                                        | Every 30 seconds     |
| [Output](https://github.com/CodeEditorLand/Output) (retired 2026-12-22) → [Mountain](https://github.com/CodeEditorLand/Mountain)                           | diagnostic:log | LandDiagnostics flush (30s) — retired Output path                           | Every 30 seconds     |
| [Wind](https://github.com/CodeEditorLand/Wind) → [Cocoon](https://github.com/CodeEditorLand/Cocoon)                                                        | gRPC           | SCM operations (git via [Cocoon](https://github.com/CodeEditorLand/Cocoon)) | Per git operation    |
| [Cocoon](https://github.com/CodeEditorLand/Cocoon) → [Wind](https://github.com/CodeEditorLand/Wind)/[Mountain](https://github.com/CodeEditorLand/Mountain) | esbuild define | `__LandTier_Shim__` constant                                                | Build time only      |

---

## 🔵 TierShim Propagation Chain (historical 2026-06; includes retired Output-owned material): .env.Land → esbuild → Runtime

> Historical 2026-06 propagation reference. Output-owned material below — the
> old step 4 label, the retired Output `Init.ts` comment and the Output shim
> bundle column — is retired historical material: Output was removed on
> **2026-12-22**, and Rest now owns the compiled VS Code tree. Wind, Cocoon and
> Mountain references here are retained as history and were not revalidated by
> this note.

<img src="/Mermaid/9373fefd713a8973.svg" alt="Mermaid diagram" />

### Step-by-Step Propagation

#### 1. Source: `.env.Land`

```bash
# .env.Land (developer configuration)
TierShim=None          # Options: None | Proxy | Replace | Own | Preempt
TierSwallowStatusBar=Swallow
TierSwallowSCM=Swallow
# ... per-domain toggles ...
```

#### 2. Shell: `TierEnvironment.sh`

```bash
#!/bin/bash
# Sources .env.Land, exports all Tier* vars
source .env.Land
export TierShim
export TierSwallowStatusBar
# ...
```

#### 3. JSON: `CocoonEsbuildDefine`

```typescript
// Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts
// Reads process.env.TierShim and generates esbuild define map
const CocoonEsbuildDefine = JSON.stringify({
	__LandTier_Shim__: JSON.stringify(process.env.TierShim || "None"),
	__LandDevMode__: JSON.stringify(process.env.NODE_ENV !== "production"),
	// ... 15+ TierSwallow* vars ...
});
// Written to disk: CocoonEsbuildDefine = '{"__LandTier_Shim__":"\\\"Proxy\\\""}'
```

#### 4. esbuild: Wind/Cocoon `ESBuild.ts` (historical reference; Output part retired)

```typescript
// Wind ESBuild.ts
const define = JSON.parse(CocoonEsbuildDefine);
await esbuild.build({
	define, // esbuild substitutes __LandTier_Shim__ → "Proxy"
	treeShaking: true, // Dead-code-eliminate TierShim=None branches
});
```

#### 5. Runtime: TypeScript `declare const`

```typescript
// Wind/Source/Shim/Gate.ts
declare const __LandTier_Shim__: string;
// At runtime after esbuild: __LandTier_Shim__ is literally the string "Proxy"
const Level: ShimLevel = (__LandTier_Shim__ || "None") as ShimLevel;
const IsEnabled = Level !== "None";

// RETIRED historical Output path: Output/Source/Service/CEL/Land/Shim/Init.ts
const TierShim =
	typeof __LandTier_Shim__ !== "undefined" ? __LandTier_Shim__ : "None";
if (TierShim === "None") {
	/* dead code when TierShim !== None */
}
```

#### 6. Rust: `build.rs` → `env!`

```rust
// Mountain/build.rs
fn main() {
    let tier_shim = std::env::var("TierShim").unwrap_or_else(|_| "None".to_string());
    println!("cargo:rustc-env=TierShim={tier_shim}");
}

// Mountain/Source/Shim/Gate.rs
const TIER_SHIM: &str = env!("TierShim");
pub fn is_enabled() -> bool { TIER_SHIM != "None" }
```

### Historical Dead Code Elimination Guarantee (includes retired Output shim bundle)

| TierShim  | esbuild define | [Wind](https://github.com/CodeEditorLand/Wind) Shim bundle | Retired Output shim bundle (historical) |
| --------- | -------------- | ---------------------------------------------------------- | --------------------------------------- |
| `None`    | `"None"`       | **0 bytes** (tree-shaken)                                  | **0 bytes** (tree-shaken)               |
| `Proxy`   | `"Proxy"`      | AuditLog + Gate only                                       | Audit-only                              |
| `Replace` | `"Replace"`    | Audit + Replace logic                                      | Null services + Replace                 |
| `Own`     | `"Own"`        | Full shim (no BrowserMain)                                 | Full 6 hooks                            |
| `Preempt` | `"Preempt"`    | Full shim + BrowserMain                                    | Full 6 hooks + Preempt                  |

---

## 🔵 RedirectBus: Central Nervous System

```typescript
// From: Wind/Source/Shim/RedirectBus.ts
// Every swallowed event flows through here

interface RedirectHandler {
	/** The pattern this handler accepts (prefix or regex) */
	pattern: string;

	/** Handle the swallowed event and return a result */
	handle: (method: string, params: unknown[]) => Promise<unknown>;
}

class RedirectBus {
	private static handlers: RedirectHandler[] = [];

	/** Register a handler. First match wins. More-specific patterns first. */
	static register(handler: RedirectHandler): void {
		const existing = this.handlers.findIndex(
			(h) => h.pattern === handler.pattern,
		);
		if (existing >= 0) {
			this.handlers[existing] = handler; // Replace duplicate
			return;
		}
		this.handlers.push(handler);
	}

	/** Route a swallowed event to the matching handler */
	static async route(method: string, params: unknown[]): Promise<unknown> {
		for (const handler of this.handlers) {
			if (methodMatches(handler.pattern, method)) {
				return await handler.handle(method, params);
			}
		}
		console.warn(
			`[Shim:RedirectBus] No handler for swallowed method: ${method}`,
		);
		return undefined;
	}
}
```

**Handler registration lifecycle**:

1. **App startup** → [Land](https://github.com/CodeEditorLand/Land) services register their handlers on the RedirectBus
2. **User interaction** → SwallowMap decides to SWALLOW an IPC method
3. **IPCInterceptor** → Routes to `RedirectBus.route(method, params)`
4. **RedirectBus** → Finds first matching handler by pattern
5. **Handler** → Processes event, returns result
6. **Result** → Returned to the caller as if VS Code handled it

**Example: Status bar handler registration**:

```typescript
// During Wind's StatusBarService bootstrap:
RedirectBus.register({
	pattern: "statusbar:",
	handle: async (method: string, params: unknown[]) => {
		switch (method) {
			case "statusbar:set":
				return LandStatusBar.setText(params[0] as string);
			case "statusbar:setEntry":
				return LandStatusBar.setEntry(params[0] as string, params[1]);
			default:
				throw new Error(`Unknown statusbar method: ${method}`);
		}
	},
});
```

---

## 🔵 NetworkProxy: Telemetry Blackhole

```typescript
// From: Wind/Source/Shim/NetworkProxy.ts

const TelemetryPatterns = [
	"dc.services.visualstudio.com",
	"vortex.data.microsoft.com",
];

// fetch() interception:
globalThis.fetch = function (input, init) {
	const url = extractUrl(input);

	// 🔴 Discard Microsoft telemetry silently (returns 204)
	if (isTelemetryEndpoint(url)) {
		return Promise.resolve(new Response(null, { status: 204 }));
	}

	// 🟠 Route vscode-file:// through Mountain scheme handler
	if (url.startsWith("vscode-file://")) {
		return handleVscodeFileRequest(url, init);
	}

	// 🔵 Route extension gallery queries to Land's gallery service
	if (isGalleryEndpoint(url)) {
		return handleGalleryRequest(url, init);
	}

	return originalFetch(input, init);
};

// XMLHttpRequest interception:
XMLHttpRequest.prototype.send = function (body) {
	const url = this.__land_url;
	if (isTelemetryEndpoint(url)) {
		this.abort(); // Silent abort
		return;
	}
	return OriginalSend.call(this, body);
};
```

**Three network interception targets**:

| Target              | Detection                                                   | Action                                                                         | Status               |
| ------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------- |
| Microsoft Telemetry | `dc.services.visualstudio.com`, `vortex.data.microsoft.com` | Return 204 or abort XHR                                                        | ✅ Active            |
| Extension Gallery   | `marketplace.visualstudio.com`, `open-vsx.org`              | Route to Land GalleryService                                                   | 🔶 Placeholder (501) |
| vscode-file:// URIs | URL scheme check                                            | Route to [Mountain](https://github.com/CodeEditorLand/Mountain) scheme handler | 🔶 Placeholder (501) |

---

## 🔵 Service Replacement Strategy (TierShim=Replace) — Output-owned retired historical material

> **RETIRED HISTORICAL MATERIAL — Output-owned replacement strategy.** This
> `LandShimInit()` example and the CEL null-service layer below belonged to the
> Output Element, which was removed on **2026-12-22**. Rest now owns the
> compiled VS Code tree. The code and paths are preserved for history only;
> they are not current ownership, wiring or build guidance.

When `TierShim=Replace`, the `LandShimInit()` function in [`Init.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Service/CEL/Land/Shim/Init.ts) performs service-level
replacement by wrapping `ServiceCollection.get()`:

```typescript
// From: Output/Source/Service/CEL/Land/Shim/Init.ts

function replaceTelemetryService(sc) {
	const originalGet = sc.get.bind(sc);

	sc.get = function (id) {
		const idStr = String(id);
		if (
			idStr.toLowerCase().includes("telemetry") ||
			idStr.toLowerCase().includes("itelemetry")
		) {
			return createNoopTelemetryService();
		}
		return originalGet(id);
	};
}

function createNoopTelemetryService() {
	return {
		setEnabled: function () {},
		telemetryLevel: {
			value: 0,
			onDidChange: { Event: () => ({ dispose() {} }) },
		},
		publicLog: function () {},
		publicLog2: function () {},
		publicLogError: function () {},
		publicLogError2: function () {},
		setExperimentProperty: function () {},
		setCustomEndpoint: function () {},
	};
}
```

**Replace strategy**: Instead of replacing the module file (which requires tracking VS Code's
module graph), [Land](https://github.com/CodeEditorLand/Land) intercepts the `ServiceCollection.get()` call and returns a no-op shim when
VS Code requests a telemetry service. This is less invasive than module replacement and works
regardless of how VS Code imports the service.

Historically, the CEL Null Service modules provided a **second layer** of
replacement: the now-retired Output Transform reduced the original VS Code
module body to a one-line re-export pointing at the CEL null service. This was
the retired Output double-coverage design; Output was removed on 2026-12-22 and
Rest owns the compiled VS Code tree.

---

## 🔵 Related Documentation

- [Low-Level Shim](/Doc/low-level-shim) - The engine-level prototype hooks (🟠 orange)
- [VSCode API Coverage Matrix](/Doc/vscode-api-coverage) - API surface coverage
- [Environment Variables](/Doc/configuration) - TierShim and TierSwallow* vars
- [Build Pipeline](/Doc/build-pipeline) - build stages; the historical Output Transform injection mentioned on this page is retired (Rest owns the compiled VS Code tree)
- [Deep Dive: Mountain](/Doc/deep-dive-mountain) - Rust-side intercept infrastructure
- [Architecture](/Doc/architecture) - System architecture overview

🔵 **HISTORICAL SHIM REFERENCE** - Retained for context only; this is not the current coverage
measurement. For current API coverage, see the [VS Code API Coverage Matrix](/Doc/vscode-api-coverage);
for current behavioural evidence, see Land's matrix and tracked conformance artifact.

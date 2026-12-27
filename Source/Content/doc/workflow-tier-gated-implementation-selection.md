---
title: "Tier-Gated Implementation Selection"
section: "Workflows"
order: 11
description: "How .env.Land* tier values propagate through Maintain Build into Mountain, Cocoon, Wind and Sky, and how route and Reactor Cargo features stay separate."
---

**Goal:** Every capability that has more than one viable implementation
("file-system access via gRPC vs native tokio", "glob compilation in JavaScript
vs `globset` in Rust", "extension-host IPC routed to Mountain Rust vs Cocoon
Node.js") lives in the codebase simultaneously. The active path is selected
through the `.env.Land*` tier values and the route/flavor selection - so we
never duplicate call sites and never regress the default tier. This workflow
documents how that environment propagates through `Maintain Build` into
`Mountain`, `Cocoon`, `Wind`, and `Sky`, and how each Element reads the resolved
tier at run time.

As of the 2026-12-27 source tree, **`Tier*` values are runtime environment
constants with compile-time defaults baked by `Substrate/Compositional`; no
`Tier*` value activates a Cargo feature.** Route features (`RouteWindow`,
`RouteIPC`, `RouteCocoon`, `RouteEmbedded`, `RouteServer`, `DevLog`) and the
opt-in Reactor features (`ReactorBackend` plus its 43 `Reactor*` leaves, and
Rest's `RestReactorBuild`) are separate Cargo features selected by profiles and
generated configs. The old `Maintain/Debug/Build.sh`, `Maintain/Release/Build.sh`
and `Maintain/Script/TierEnvironment.sh` scripts no longer exist; Maintain is
the CLI in `Element/Maintain`.

The system is the foundation we use to test upgrades, keep fallback paths warm,
and bisect regressions to a specific implementation tier.

---

## Phase 1: Authoring the Tier Set (`.env.Land*`)

1. **Canonical source of truth
   ([`Land/.env.Land.Sample`](https://github.com/CodeEditorLand/Land/tree/Current/.env.Land.Sample))**
    - Every capability participating in tier gating has exactly one row in
      `.env.Land.Sample` in the form `Tier<Capability>=<Value>`.
    - The sample file is tracked and represents the compiled-in defaults. A
      per-machine `.env.Land` (gitignored local override) may override any line.
      The resolver falls back to `.Sample` when the dev file is absent.
    - The current capability set spans **two layers**:

        The first layer is the infrastructure tiers, runtime-readable with
        compile-time defaults baked by `Substrate/Compositional`:

        | Domain      | Variable                  | Default                                      | Other values                            |
        | ----------- | ------------------------- | -------------------------------------------- | --------------------------------------- |
        | Transport   | `TierRemoteProcedureCall` | `gRPC`                                       | `SharedMemory`                          |
        | Transport   | `TierHTTPProxy`           | `HandRolled`                                 | `Hyper`                                 |
        | Transport   | `TierLogger`              | `Standard`                                   | `Ring`                                  |
        | File system | `TierFileSystem`          | `Layer2`                                     | `Layer3`, `Layer4`                      |
        | File system | `TierFindFiles`           | `Layer3`                                     | `Layer4`                                |
        | File system | `TierGlob`                | `JavaScript`                                 | `Native`                                |
        | File system | `TierFileWatcher`         | `Layer4`                                     | `Stub`                                  |
        | Assets      | `TierSchemeAssets`        | `FileSystem` (sample; production `Embedded`) | `Embedded`, `Hybrid`                    |
        | VS Code API | `TierConfiguration`       | `Cache`                                      | `Eager`                                 |
        | VS Code API | `TierDiagnostics`         | `Full`                                       | `Delta`                                 |
        | VS Code API | `TierClipboard`           | `Layer3`                                     | `Layer4`, `Layer5`                      |
        | VS Code API | `TierOpenExternal`        | `Layer3`                                     | `Layer4`                                |
        | VS Code API | `TierDocumentMirror`      | `Full`                                       | `Lazy`                                  |
        | Lifecycle   | `TierExtensionActivation` | `Parallel8`                                  | `Sequential`, `Parallel4`, `Parallel16` |
        | Lifecycle   | `TierExtensionScan`       | `Sequential`                                 | `Parallel`                              |
        | Lifecycle   | `TierModuleCache`         | `Simple`                                     | `Off`, `Shared`                         |
        | Telemetry   | `TierTelemetry`           | `Synchronous`                                | `Batched`, `Off`                        |

        The second layer is the per-subsystem routing tiers, runtime-readable and
        baked at compile time for every binary so dispatch arms can resolve them
        without requiring a rebuild:

        | Variable               | Default    | Routes                               |
        | ---------------------- | ---------- | ------------------------------------ |
        | `TierIPC`              | `Mountain` | `Mountain` / `NodeDeferred` / `Node` |
        | `TierTerminal`         | `Mountain` | `Mountain` / `Node`                  |
        | `TierSCM`              | `Mountain` | `Mountain` / `Node`                  |
        | `TierDebug`            | `Mountain` | `Mountain` / `Node`                  |
        | `TierLanguageFeatures` | `Mountain` | `Mountain` / `Node`                  |
        | `TierSearch`           | `Mountain` | `Mountain` / `Node`                  |
        | `TierOutputChannel`    | `Mountain` | `Mountain` / `Node`                  |
        | `TierNativeHost`       | `Mountain` | `Mountain` / `Node`                  |
        | `TierTreeView`         | `Mountain` | `Mountain` / `Node`                  |
        | `TierStorage`          | `Mountain` | `Mountain` / `Node`                  |
        | `TierModel`            | `Mountain` | `Mountain` / `Node`                  |
        | `TierTasks`            | `Node`     | `Mountain` / `Node` / `WebSocket`    |
        | `TierAuth`             | `Node`     | `Mountain` / `Node` / `WebSocket`    |
        | `TierEncryption`       | `Mountain` | `Mountain` / `Node`                  |
        | `TierExtensionHost`    | `Process`  | `Process` / `Disabled`               |
        | `TierWebSocket`        | `Disabled` | `Disabled` / `Mountain` / `Mist`     |

        Three entries deserve a note:
        - **`TierIPC`** is the global IPC routing switch. `Wind`'s
          `TauriMainProcessService.ts` reads this variable at module
          initialisation time (before any IPC call is made) and selects one of
          three dispatch paths:
            - `Mountain` (default) - all calls go directly to Mountain via
              `@tauri-apps/api` `invoke`.
            - `NodeDeferred` - Mountain is tried first; on a miss or `undefined`
              result the call falls through to Cocoon via the `cocoon:request`
              bridge.
            - `Node` - all calls go directly to Cocoon; Mountain is used only
              for window management and PTY.
        - **`TierTasks`** defaults to `Node` because task execution relies on
          Cocoon's `ExtHostTaskService` for provider enumeration and execution.
        - **`TierAuth`** defaults to `Node` because authentication flows go
          through Cocoon's `ExtHostAuthentication` shim.

2. **Naming convention**
    - Variables use `PascalCase` with the `Tier` prefix.
    - Infrastructure values use `Layer2..Layer5` where L2 is a round-trip RPC,
      L3 a native in-language fallback, L4 a pure-Rust implementation, and L5 an
      OS-level integration. For non-layered infrastructure they use descriptive
      labels (`gRPC` / `SharedMemory` / `HandRolled` / `Hyper`).
    - Per-subsystem routing values are always one of `Mountain`, `Node`,
      `Process`, `WebSocket`, `Disabled`, or `Mist`. See the table above for
      which set applies to each variable.
    - `MistDNS` is a plain switch (`Disabled`/`Enabled`), not a `Tier*`
      capability. `TierCommandEventBroadcast` defaults to `Off`.

3. **Flavor overlays**
    - There are now **five overlays plus Default** (`Default` is the absence of
      an overlay):
        - `.env.Land.RustOnly` - every subsystem routes to Mountain Rust where a
          native implementation exists (`ProductFlavor=IWTAMMMMMM`, `TierShim=None`).
          Cocoon is still spawned to run extension code that needs Node.js APIs.
        - `.env.Land.NodeFirst` - every API surface routes to Cocoon Node.js
          (`ProductFlavor=INTNNNNNNN`, `TierShim=None`). Mountain becomes a thin
          IPC pass-through. Useful for upstream-VS-Code behaviour validation.
        - `.env.Land.Full` - hybrid routing: native Rust where it exists,
          `NodeDeferred` IPC, Tasks/Auth on Node, Mist WebSocket on for
          high-frequency calls (`ProductFlavor=IFTNMMMMMM`, `TierShim=None`).
        - `.env.Land.Bundled` - packaging overlay selecting bundled workbench
          assets and boot; usually combined with a tier flavor.
        - `.env.Land.Reactor` - feature overlay only: `CargoFeatures=ReactorBackend`,
          enabling Mountain's opt-in Reactor/Proactor umbrella. Orthogonal to tier
          routing and packaging; leaves `Tier*`, `ProductFlavor`, `Pack` and `Boot`
          unchanged and contributes the Reactor icon. It can be combined with
          `RustOnly`, `NodeFirst`, `Full`, `Bundled`, and Embedded/Minimal compose
          via profiles/Cargo features. See [Reactor and Proactor](/Doc/reactor),
          [Substrate](/Doc/substrate) and [Reactor Build](/Doc/reactor-build).
    - Select overlays with `Maintain Build --Flavor <name>` or as a `--Variant`
      expression joined by `+` (for example `--Flavor Full+Reactor+Bundled`).
      `RustOnly`, `NodeFirst` and `Full` are mutually exclusive tier flavors;
      `Bundled` is packaging; `Reactor` is a feature overlay. Generated
      `<route>-reactor` profiles are separate variations of every base route, not
      an overlay applied to base profiles; base profiles stay non-Reactor.
    - **ProductFlavor encoding**: Each tier flavor overlay sets `ProductFlavor` to
      a 10-character code that encodes routing decisions in five two-char groups.

        | Flavor         | Code         | Identity            |
        | -------------- | ------------ | ------------------- |
        | Default (full) | `IWTNMMMMMM` | `fiddee-IWTNMMMMMM` |
        | RustOnly       | `IWTAMMMMMM` | `fiddee-IWTAMMMMMM` |
        | NodeFirst      | `INTNNNNNNN` | `fiddee-INTNNNNNNN` |
        | Full + Mist WS | `IFTNMMMMMM` | `fiddee-IFTNMMMMMM` |

        `Bundled` and `Reactor` do not change `ProductFlavor` (the Reactor overlay
        contributes the icon and `CargoFeatures` only). Set
        `ProductFlavorLong=true` to use short human-readable names (`F8`, `FR`,
        `FN`, `FC`) instead of the 10-char encoding. The flavor code is appended to
        every filesystem identity (data folder, URL protocol, binary identifier)
        so each flavor runs in isolated state.

---

## Phase 2: Build-Time Propagation (`Maintain Build` → resolver → codegen)

1. **Env file discovery and overlay**
   ([`Substrate/Compositional/Source/Environment/Resolve/Resolve_Files.rs`](https://github.com/CodeEditorLand/Land/tree/Current/Substrate/Compositional/Source/Environment/Resolve/Resolve_Files.rs),
   [`Element/Maintain/Configuration/Source/Codegen/Product/Environment/Fn.rs`](https://github.com/CodeEditorLand/Land/tree/Current/Element/Maintain/Configuration/Source/Codegen/Product/Environment/Fn.rs))
    - `Maintain Build` selects the `--Flavor`/`--Variant` overlays and hands the
      selection to the resolver, which merges `.env.Land` (or `.Sample`), then
      the six domain files in order (`Node`, `Extensions`, `Telemetry`,
      `Diagnostics`, `Bundled`, `Shim`), adding `.Production*` siblings when
      `NODE_ENV=production` or `Profile` contains `release`.
    - Caller variables for `Tier*`, `Product*`, `Network*` and
      `Common::Environment::Keys::Caller` win over the files. `--Env KEY=VALUE`
      is repeatable and overrides the resolved environment.
    - Generated route profiles snapshot the resolved environment into
      `.config/land/generated/profiles/<route>.toml` (and its `-reactor`
      sibling), so the compiler profile and environment travel together. The
      generated aliases `cargo land-<route>` / `cargo land-check-<route>` select
      that config; shell variables still win over generated `[env]` unless
      forced. `Maintain Codegen Profiles --Check` verifies currency.
    - The parser is strict and does not shell-source: a malformed line or a
      `$`/backtick outside single quotes is refused with `file:line`.

2. **Tier defaults and the (empty) Cargo-feature mapping**
    - `Substrate/Compositional/Source/Environment/Emit/Emit_Tier_Defaults.rs`
      scans the `.env.Land*` files for `Tier*` keys and emits compile-time
      defaults (`cargo:rustc-env`), so `env!()`/generated tables resolve even
      when a file is absent.
    - `Element/Maintain/Configuration/Source/Codegen/Output/Tier/CargoFeatures.rs`
      is empty: no `Tier*` value activates a Cargo feature. Route features
      (`RouteWindow`, `RouteIPC`, `RouteCocoon`, `RouteEmbedded`, `RouteServer`,
      `DevLog`) and Reactor features (`ReactorBackend`, `Reactor*`,
      `RestReactorBuild`) are selected separately by profiles/configs.
    - `Maintain Codegen Tier` renders the Wind tier mirror
      `Element/Wind/Source/Utility/Tier.ts` from the single capability table in
      `Element/Maintain/Configuration/Source/Codegen/Output/Tier/Table/Capabilities.rs`.

3. **Cocoon define blob**
    - Maintain serialises the resolved `Tier*` variables into a
      `CocoonTierDefine` JSON blob and supplies `__LAND_DEFINES__`.
    - `Element/Cocoon/Source/Configuration/BundlePlan.ts` parses the blob and
      writes the define file that `Rest Compile` / `Rest Bundle` substitute into
      the bundle; non-baked keys fall through to `process.env` at runtime.

4. **Vite / Astro define**
    - Sky's
      [`astro.config.ts`](https://github.com/CodeEditorLand/Sky/tree/Current/astro.config.ts)
      uses `ResolveDefines` from `Element/Wind/Source/Configuration/Defines.ts`
      and mirrors every `Tier*` env var into the Vite `define` map as
      `import.meta.env.Tier*`. The Wind reader resolves injected
      `globalThis.__LandTiers` first, then `import.meta.env.Tier*`, then the
      hard-coded defaults.

---

## Phase 3: `Mountain` - Generated Table + Runtime Resolution

1. **Generated environment table**
   ([`Element/Mountain/Configuration/Generated/Rest/Environment.rs`](https://github.com/CodeEditorLand/Land/tree/Current/Element/Mountain/Configuration/Generated/Rest/Environment.rs))
    - Generated by Mountain Build from the resolved `.env.Land*` environment; do
      not edit by hand. It exposes `ALL`, `Get(<Key>)`, `Resolve(<Key>)` and
      `Tiers()`.
    - `Resolve` reads the process environment first, then the generated table,
      and expands `${Key}` / `$Key` references depth-guarded at 16. An unknown
      reference stays unexpanded instead of looping.
    - It emits discovered keys plus the named `Tier*`, `Product*` and `Network*`
      rows. Only as current as the last Build run.

2. **Runtime resolution and boot banner**
   ([`Element/Mountain/Configuration/Source/LandFixTier.rs`](https://github.com/CodeEditorLand/Land/tree/Current/Element/Mountain/Configuration/Source/LandFixTier.rs))
    - `LogResolvedTiers()` is called from
      [`Binary::Main::Entry`](https://github.com/CodeEditorLand/Land/tree/Current/Element/Mountain/Configuration/Source/Binary/Main/Entry.rs)
      before the Tokio runtime spawns tasks.
    - It iterates the generated `Tiers()` table and logs one ISO-timestamped
      `[LandFix:Tier] <Key>=<Value>` line per key, preferring the runtime
      environment over the baked value. A new overlay key is logged without code
      changes; the function logs only and does not validate values.

3. **Mountain build script**
   ([`Element/Mountain/Configuration/Build.rs`](https://github.com/CodeEditorLand/Land/tree/Current/Element/Mountain/Configuration/Build.rs))
    - Runs the Maintain-owned Mountain build composition and then
      `tauri_build::build()` unless this is a doc build or Tauri dev run.
    - Compiles Mountain Configuration `.ts`/`.cts` sources with OXC into
      `OUT_DIR`, emits `cargo:rustc-env=LAND_BUILD_ROUTE=<preset>`,
      `LAND_SERVER_ENTRY=<path>` and `MOUNTAIN_TAURI_CONFIG_HASH=<hash>`, and
      watches the Configuration source trees and generated Water surfaces.

4. **Per-subsystem dispatch**
    - Routing tiers are read at runtime (runtime environment first, generated
      table fallback), so a shell `export TierStorage=Node` overrides without a
      rebuild. `TierIPC` is also read by Wind's `TauriMainProcessService`.
    - `TierExtensionHost`/route presets choose hosting; `WebWorker`/child/server
      hosting is selected by the route, not by a `Tier*` Cargo feature.

---

## Phase 4: `Cocoon` - Build-Time Defines and Runtime Reads

1. **`BundlePlan.ts` define file**
   ([`Element/Cocoon/Source/Configuration/BundlePlan.ts`](https://github.com/CodeEditorLand/Cocoon/tree/Current/Source/Configuration/BundlePlan.ts))
    - Parses `CocoonTierDefine` (JSON object of `__LandTier_<Capability>__`,
      `__LandProduct_<Key>__`, `__LandNetwork_<Key>__` replacements) and
      `__LAND_DEFINES__`, and writes them into the define file consumed by Rest
      Compile/Bundle.
    - Invalid JSON throws `BundlePlan:CocoonTierDefine:InvalidJson`; a non-object
      throws `BundlePlan:CocoonTierDefine:NotObject`.
    - The bundle also receives variant/hosting defines such as
      `__LAND_COCOON_VARIANT__`, `__LAND_COCOON_HOSTING__` and
      `__LAND_COCOON_TRANSPORT__`.

2. **Runtime behavior**
    - Non-baked keys fall through to `process.env`; compiled defines win where
      present. Cocoon consumes the build-time defines rather than emitting a
      separate tier banner.
    - The default hosting path is single-process `CocoonInProcess`; `Child`
      (`LAND_EXTHOST_CHILD=1`), `WebWorker`, `Stdio`/`ServerChild` and `None`
      variants remain available for their routes.

---

## Phase 5: `Wind` / `Sky` - Webview Dispatch

1. **`Wind/Source/Utility/Tier.ts`**
   ([`Element/Wind/Source/Utility/Tier.ts`](https://github.com/CodeEditorLand/Wind/tree/Current/Source/Utility/Tier.ts))
    - Reads injected `globalThis.__LandTiers` first, then
      `import.meta.env.Tier<Capability>`, then hard-coded defaults. It emits a
      `console.info("[LandFix:Tier] Wind tier set resolved:", Tier)` banner.
    - The typed `Tier` object covers the infrastructure and per-subsystem
      routing tiers; `Tier.ts` is the one generated tier mirror rendered from
      the capability table.

2. **Sky**
    - `Element/Sky/astro.config.ts` uses `ResolveDefines` and forwards every
      `Tier*` env var into the Vite define map; product identity comes from the
      generated `Element/Sky/Source/Function/Generated/ProductIdentity.ts`.

3. **Cross-Element agreement**
    - Mountain logs one `[LandFix:Tier] <Key>=<Value>` line per generated key;
      Wind logs its resolved `Tier` object with `console.info`. Cocoon has no
      separate banner. A mismatch between Mountain and Wind indicates one build
      tool read a different environment - usually a stale generated profile or a
      shell variable winning over `[env]`.

---

## Phase 6: Adding a New Tier

1. **Declare the capability**
    - Add a row to `.env.Land.Sample` (and `.env.Land.Shim` if it is a routing
      tier, plus the flavor overlays where the value differs). The
      `Emit_Tier_Defaults` emitter discovers every `Tier*` key from `.env.Land*`.

2. **Add it to the capability table**
    - Add the capability, default and legal values to
      `Element/Maintain/Configuration/Source/Codegen/Output/Tier/Table/Capabilities.rs`.
    - Update the authored Wind tier skeleton if a new TypeScript shape is
      needed, then regenerate the mirror with `Maintain Codegen Tier`.

3. **Update consumers**
    - Read the new key through the generated table/runtime resolution in
      Mountain (`LandFixTier::Resolve` / `std::env::var`), through the define
      blob/`process.env` in Cocoon, or through `Utility/Tier.ts` in Wind. Sky's
      wildcard `Tier*` define sweep and Mountain's generated `Tiers()` table pick
      up the key without per-key code changes.
    - Do **not** add a `Tier*` Cargo feature mapping: `Codegen::Output::Tier::CargoFeatures`
      is intentionally empty. If a compile-time gate is genuinely needed, add a
      dedicated Cargo feature (as route/Reactor features do) and wire it
      explicitly.

4. **Regenerate and verify**
    - Run `Maintain Codegen Tier`, `Maintain Codegen Profiles` (the generated
      route `[env]` snapshots change) and `Maintain Codegen Profiles --Check`.
    - Inspect a resolved profile with `Maintain Build --Profile <route> --DryRun`
      or `Maintain Build Resolve --Profile <route> --Format Table`; verify the
      boot banner lines in Mountain and Wind agree.

---

## Failure Modes

- **`.env.Land` missing:** the resolver falls back to `.env.Land.Sample`; the
  generated tier table, Wind defaults and Cocoon fallback defaults converge on
  the same baseline.
- **Malformed `.env.Land*` line:** the strict parser refuses the file with
  `file:line`; there is no shell expansion. Fix the line rather than exporting
  a shell workaround.
- **Typo in a tier key/value:** there is no Cargo feature whitelist warning.
  Mountain's generated `Tiers()` table logs every discovered `Tier*` key, so a
  misspelled key appears as an unexpected banner entry; Wind's typed `Tier`
  object ignores unknown keys and falls back to defaults. Compare the
  `[LandFix:Tier]` lines.
- **Banner disagreement:** compare Mountain's `[LandFix:Tier] <Key>=<Value>`
  lines with Wind's `console.info` banner. Cocoon has no separate banner.
  Re-run `Maintain Build` after `Maintain Codegen Profiles --Check`; stale
  generated profiles or a stale shell export are the usual causes.
- **Flavor override surprises:** `--Flavor` overlays are applied before the
  resolver merges files; caller variables and `--Env` win. Inspect the resolved
  configuration with `Maintain Build --Profile <route> --DryRun` or
  `Maintain Build Resolve --Profile <route> --Format Table`. Generated
  `-reactor` profiles are separate variations; `--Flavor Reactor` is the
  composable feature overlay.
- **Reactor code not compiled:** `LAND_REACTOR_BUILD=1` only enables build
  caches/timings and turns on no Cargo gate. Select `--Profile <route>-reactor`
  (or `cargo land-<route>-reactor`), `--Flavor Reactor`, or
  `--Env CargoFeatures=ReactorBackend`. See [Reactor Build](/Doc/reactor-build).
- **`TierWebSocket=Mist` requires Mist WebSocket infrastructure:** setting this
  without a Mist build boots the listener but no handlers are registered. Check
  the Mountain boot log and the `TierWebSocket` resolved value.

---

## Related Source Files

| Element   | Path                                                                                                                | Role                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Repo root | `Land/.env.Land`                                                                                                    | Active tier set (overrides Sample)                     |
| Repo root | [`Land/.env.Land.Sample`](https://github.com/CodeEditorLand/Land/tree/Current/.env.Land.Sample)                     | Canonical default tier set                             |
| Repo root | [`Land/.env.Land.RustOnly`](https://github.com/CodeEditorLand/Land/tree/Current/.env.Land.RustOnly)                 | Flavor overlay: native Rust everywhere                 |
| Repo root | [`Land/.env.Land.NodeFirst`](https://github.com/CodeEditorLand/Land/tree/Current/.env.Land.NodeFirst)               | Flavor overlay: Cocoon Node.js everywhere              |
| Repo root | [`Land/.env.Land.Full`](https://github.com/CodeEditorLand/Land/tree/Current/.env.Land.Full)                         | Flavor overlay: hybrid + Mist WebSocket                |
| Repo root | [`Land/.env.Land.Reactor`](https://github.com/CodeEditorLand/Land/tree/Current/.env.Land.Reactor)                   | Feature overlay: `CargoFeatures=ReactorBackend`        |
| Repo root | [`Land/.config/land/profiles.toml`](https://github.com/CodeEditorLand/Land/tree/Current/.config/land/profiles.toml) | Authored route→compiler-profile pairings               |
| Repo root | `Land/.config/land/generated/`                                                                                      | Generated profiles, pairings and aliases               |
| Repo root | `Land/.cargo/config.toml`                                                                                           | Shared Cargo config + optional alias include           |
| Maintain  | `Land/Element/Maintain/Configuration/Source/Build/`                                                                 | `Maintain Build` driver and profile resolution         |
| Substrate | `Land/Substrate/Compositional/Source/Environment/Resolve/Resolve_Files.rs`                                          | Environment resolver                                   |
| Substrate | `Land/Substrate/Compositional/Source/Environment/Emit/Emit_Tier_Defaults.rs`                                        | Compile-time tier defaults emitter                     |
| Maintain  | `Land/Element/Maintain/Configuration/Source/Codegen/Output/Tier/`                                                   | Capability table, Wind mirror, empty Cargo-feature map |
| Maintain  | `Land/Element/Maintain/Configuration/Source/Codegen/Output/Tier/Table/Capabilities.rs`                              | The single capability table                            |
| Mountain  | `Land/Element/Mountain/Configuration/Generated/Rest/Environment.rs`                                                 | Generated `ALL`/`Get`/`Resolve`/`Tiers` table          |
| Mountain  | `Land/Element/Mountain/Configuration/Source/LandFixTier.rs`                                                         | Runtime resolver and boot banner                       |
| Mountain  | `Land/Element/Mountain/Configuration/Source/Binary/Main/Entry.rs`                                                   | Boot sequence and banner call site                     |
| Mountain  | `Land/Element/Mountain/Configuration/Build.rs`                                                                      | Mountain build composition and emitted env             |
| Cocoon    | `Land/Element/Cocoon/Source/Configuration/BundlePlan.ts`                                                            | Define file writer (`CocoonTierDefine`)                |
| Cocoon    | `Land/Element/Cocoon/Source/Bootstrap/Implementation/Cocoon/Main.ts`                                                | Hosting selection and startup                          |
| Wind      | `Land/Element/Wind/Source/Utility/Tier.ts`                                                                          | Webview-side tier reader and banner                    |
| Sky       | `Land/Element/Sky/astro.config.ts`                                                                                  | Vite `define` forwarding (`ResolveDefines`)            |

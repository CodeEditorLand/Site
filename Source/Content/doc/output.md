---
title: "Output"
section: "Elements"
order: 8
description:
    "The build artifact management layer for Land that compiles VS Code platform
    source through a dual-compiler pipeline (ESBuild primary, Rest OXC optional),
    produces the @codeeditorland/output npm package, and is consumed by Cocoon,
    Sky and Wind."
---

<a id="output-build-artifact-layer"></a>

[Output](https://github.com/CodeEditorLand/Output) is the build orchestration layer for [Land](https://github.com/CodeEditorLand/Land)'s TypeScript assets. It wraps
ESBuild with [Land](https://github.com/CodeEditorLand/Land)-specific transforms, plugin hooks, and polyfill injection,
and supports an optional [Rest](https://github.com/CodeEditorLand/Rest) (OXC-based) compiler pipeline for faster
TypeScript compilation. The result is published as the [`@codeeditorland/output`](https://github.com/CodeEditorLand/Output)
npm package consumed by [Cocoon](https://github.com/CodeEditorLand/Cocoon) (extension host), [Sky](https://github.com/CodeEditorLand/Sky) (UI layer), and [Wind](https://github.com/CodeEditorLand/Wind)
(service layer).

## Architecture

<img src="/Mermaid/7e71cba488932f79.svg" alt="Mermaid diagram" />

### Module Map

| Path                                                                                                         | Purpose                                    |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [`Source/ESBuild/Output.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/ESBuild/Output.ts) | Primary ESBuild compilation pipeline       |
| `Source/ESBuild/Rest/`                                                                                       | Rest OXC compiler plugin integration       |
| `Source/ESBuild/Microsoft/`                                                                                  | VS Code source-specific compilation config |
| `Source/ESBuild/CodeEditorLand/`                                                                             | Land-specific compilation config           |
| `Source/ESBuild/Exclude/`                                                                                    | Exclude patterns for compilation           |
| [`Source/Plugin/Apply.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Plugin/Apply.ts)     | ESBuild plugin for applying transforms     |
| `Source/Plugin/Copy/`                                                                                        | Asset copying plugin                       |
| `Source/Plugin/Transform/`                                                                                   | Code transform plugins                     |
| `Source/Plugin/Polyfill/`                                                                                    | Polyfill injection plugins                 |
| [`Source/Plugin/Index.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Plugin/Index.ts)     | Plugin registry                            |
| `Source/Polyfill/Child/`                                                                                     | Child process polyfills                    |
| `Source/Polyfill/File/`                                                                                      | File system polyfills                      |
| `Source/Polyfill/IPC/`                                                                                       | IPC polyfills                              |
| `Source/Polyfill/Native/`                                                                                    | Native module polyfills                    |
| `Source/Polyfill/Process/`                                                                                   | Process polyfills                          |
| `Source/Polyfill/Shared/`                                                                                    | Shared polyfill utilities                  |
| `Source/Service/CEL/`                                                                                        | Code Editor Land specific services         |
| `Source/Service/Dev/`                                                                                        | Development-time services                  |
| `Source/Service/Tauri/`                                                                                      | Tauri-specific services                    |
| `Source/Asset/Style/`                                                                                        | CSS asset management                       |
| [`Source/Apply/Pipeline.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Apply/Pipeline.ts) | Apply pipeline orchestration               |

## Compiler Modes

Output supports two compiler backends.

### Default: ESBuild

<img src="/Mermaid/5878b3a8ceb83f24.svg" alt="Mermaid diagram" />

### Optional: Rest OXC

Activated via `Compiler=Rest` environment variable:

<img src="/Mermaid/5b93deb7f70a9527.svg" alt="Mermaid diagram" />

### Integration

```typescript
// Output/ESBuild/Output.ts
const compiler =
	process.env.Compiler === "Rest" ? await import("./Rest/RestPlugin") : null;

const plugins = [];
if (compiler) {
	plugins.push(compiler.createPlugin());
}
// Standard ESBuild build with optional Rest plugin
```

## Build Pipeline

The Output build pipeline processes VS Code platform code:

```mermaid
flowchart TD
    A["1. Input discovery"] --> B["2. Module resolution"]
    B --> C["3. Transform application"]
    C --> D["4. Bundle compilation"]
    D --> E["5. Output packaging"]
```

```
1. Input discovery
   - Reads from Dependency/Editor/out/ (Stage 1 compiled VS Code)
   - Identifies entry points (workbench, extHost files)

2. Module resolution
   - Remaps electron imports to Tauri stubs
   - Remaps Node.js built-in modules to polyfills
   - Resolves Land-specific module paths

3. Transform application
   - Polyfill injection (see below)
   - Source map chaining
   - Platform code markers (CEL:platform)

4. Bundle compilation
   - ESBuild compiles to single or multiple output files
   - Source maps generated for debugging

5. Output packaging
   - Produces @codeeditorland/output package
   - Versioned and cached in Output/Target/
```

## Plugin System

Output defines a plugin interface for extending the build pipeline:

```typescript
export interface OutputPlugin {
	name: string;
	setup(build: ESBuild.PluginBuild): void;
}
```

### Built-in Plugins

| Plugin                                                                                     | Purpose                                                                            |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| [`Apply.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Plugin/Apply.ts) | Applies [Land](https://github.com/CodeEditorLand/Land)-specific code transforms    |
| [`Copy.ts`](https://github.com/CodeEditorLand/Output/tree/Current/Source/Plugin/Copy.ts)   | Copies static assets to output directory                                           |
| `Transform.ts`                                                                             | TypeScript-to-JavaScript transformation config                                     |
| `Polyfill/Index.ts`                                                                        | Polyfill injection orchestration                                                   |
| `RestPlugin.ts`                                                                            | [Rest](https://github.com/CodeEditorLand/Rest) OXC compiler integration (optional) |

## Polyfill Injection

Output injects polyfills during compilation for APIs that don't exist in the
Tauri WebView:

| Polyfill   | Target                    | Replaces                      |
| ---------- | ------------------------- | ----------------------------- |
| `Child/`   | `child_process` module    | No-op stubs                   |
| `File/`    | `fs` module               | Tauri invoke wrappers         |
| `IPC/`     | `ipcRenderer`             | Tauri event system            |
| `Native/`  | Native Node modules       | No-op stubs                   |
| `Process/` | `process` global          | Wind Preload shim integration |
| `Shared/`  | Shared polyfill utilities | Shared initialization         |

- Polyfills are injected via ESBuild's `inject` configuration
- Prepends the polyfill modules to output bundles

## Output Layout

After compilation, Output produces the following structure:

```
Output/Target/
+-- @codeeditorland/output/
    +-- index.js                    # Main entry point
    +-- workbench/                  # VS Code workbench bundle
    |   +-- workbench.js
    |   +-- workbench.css
    +-- extHost/                    # Extension host bootstrap
    |   +-- extHost.js
    +-- vs/                         # VS Code platform code
    |   +-- base/
    |   +-- platform/
    |   +-- workbench/
    +-- polyfills/                  # Injected polyfill modules
    +-- sourcemaps/                 # Source maps
    +-- package.json                # npm package manifest
```

## Related Documentation

- [Cocoon](https://github.com/CodeEditorLand/Cocoon/tree/Current/Documentation/GitHub/Architecture.md) -
  Extension host (Output consumer)
- [Sky](https://github.com/CodeEditorLand/Sky/tree/Current/Documentation/GitHub/Architecture.md) -
  UI layer (Output consumer)
- [Wind](https://github.com/CodeEditorLand/Wind/tree/Current/Documentation/GitHub/Architecture.md) -
  Service layer (Output consumer)
- [Rest](https://github.com/CodeEditorLand/Rest/tree/Current/Documentation/GitHub/Architecture.md) -
  OXC compiler (optional Output backend)
- [BuildPipeline](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/BuildPipeline.md) -
  Build pipeline
- [Polyfills](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/Polyfills.md) -
  Full polyfill documentation

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - Engine-level prototype hooks
- [🔵 Coverage / Telemetry](/Doc/coverage) - Application-level service routing

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Output) |
[Report an Issue](https://github.com/CodeEditorLand/Output/issues)

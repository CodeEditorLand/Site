// Source/Library/I18n/Locale/En/Home.json
var features = {
	"badge": "Feature",
	"heading": "What the editor actually is.",
	"item": {
		"designTokens": {
			"title": "Native services where they count.",
			"description": "Heavy editor work runs natively, not trapped in a web view. Window management, file I/O, and terminals are native Rust services - no serialized JSON IPC bridge."
		},
		"componentLibrary": {
			"title": "Unmodified extensions, no fork path.",
			"description": "Your VS Code extensions run unmodified - no forks, no rewrites. A compatibility host implements the VS Code extension API surface."
		},
		"documentation": {
			"title": "Fibers, not Promises.",
			"description": "Failures are typed, traceable, and cancellable - one supervised fiber never takes down the rest of the editor."
		},
		"versionControl": {
			"title": "One source tree, configured targets.",
			"description": "Tauri uses the OS WebView on each platform - no bundled Chromium. One codebase compiles to native macOS, Windows, and Linux packages."
		},
		"cicdIntegration": {
			"title": "Background daemon, always running.",
			"description": "Updates, indexing, signing, and health checks run in a persistent daemon that keeps working after the main window closes."
		},
		"collaboration": {
			"title": "CC0. No restrictions.",
			"description": "Fork it, ship it, build commercial products on top of it. Land's own code is CC0 1.0 public domain - no attribution required; the upstream source it builds on keeps its own licence and notices."
		}
	},
	"subtitle": "The workbench is the one you already know; the floor is not. Tauri renders it in the operating system's WebView - WebView2 on Windows, WKWebView on macOS, WebKitGTK on Linux - and the Mountain-native path runs a Rust host instead of an Electron main process and bundles no Chromium; Sky also builds Browser and Electron layouts, and Documentation/GitHub/Building.md's profile table lists all three.",
	"title": "VS CODE. NATIVE HOST. SYSTEM WEBVIEW."
};
var pricing = { "labels": { "popular": "Most Popular" } };
var hero = {
	"badge": "Native Host System WebView CC0",
	"subtitle": "A native code editor with the soul of VS Code, built on Rust and Tauri: the workbench in the system WebView, no Electron main process in the Mountain-native path.",
	"title": "",
	"titleHighlight": "Land",
	"scene": { "cards": {
		"1": {
			"title": "Rust Core",
			"tooltip": [
				"Mountain implements Common traits in Rust via Tauri.",
				"Handles windows, files, terminals, process control, and gRPC IPC through the Vine protocol.",
				"The ActionEffect system treats every operation as declarative data dispatched across layers."
			]
		},
		"2": {
			"title": "Tauri UI",
			"tooltip": ["Sky renders the editor interface in the OS WebView via Astro and routes Tauri events through SkyBridge to VS Code workbench APIs.", "Multiple workbench layouts adapt the UI layer to different runtimes: browser proxy, Mountain-native, or Electron."]
		},
		"3": {
			"title": "Effect-TS Services",
			"tooltip": ["Cocoon and Wind use Effect-TS for typed errors, scoped resources, cancellation, and supervised concurrency.", "Wind composes workbench services into Layer stacks that make dependency paths traceable at compile time - one stack per runtime target."]
		},
		"4": {
			"title": "gRPC IPC",
			"tooltip": [
				"Vine defines the gRPC protocol layer between Mountain, Cocoon, Air, and Grove.",
				"Vine.proto is the canonical contract; Air, Grove, and Mountain carry their own proto files.",
				"Every gRPC call is a typed contract - the wire format is the interface."
			]
		},
		"5": {
			"title": "Extension Host",
			"tooltip": [
				"Cocoon runs VS Code extensions via dual-track architecture:",
				"Track A loads unmodified extHost sources for maximum compatibility,",
				"Track B routes I/O-heavy operations to Mountain through gRPC."
			]
		},
		"6": {
			"title": "Cross-Platform",
			"tooltip": ["Tauri bundles to native macOS, Windows, and Linux packages using the OS WebView - no embedded Chromium.", "Per-platform build configuration and binary management keep cross-compilation paths explicit rather than hidden in installer scripts."]
		},
		"7": {
			"title": "VS Code API",
			"tooltip": ["Cocoon implements the VS Code API surface through Effect-TS services: commands, workspace, terminals, webviews, language providers, and diagnostics.", "The dual-track architecture preserves compatibility with published extension APIs while routing through native services."]
		},
		"8": {
			"title": "Open Source CC0",
			"tooltip": [
				"The sixteen Element repositories and the umbrella are CC0 1.0; the vendored upstream keeps its own licence.",
				"No attribution required, no compliance restrictions.",
				"Funded by NLnet NGI0 Commons Fund."
			]
		}
	} },
	"claim": {
		"kicker": "# LAND_01",
		"runtime": "RUST + TAURI",
		"engine": "NO ELECTRON MAIN PROCESS",
		"route": "/COMPAT: VS CODE",
		"compat": "EXTENSIONS / UNMODIFIED",
		"project": "LAND:",
		"relation": "NO BUNDLED CHROMIUM",
		"standfirst": "A native code editor with the soul of VS Code: Rust and Tauri, the workbench in the operating system's WebView, no Electron main process and no bundled Chromium in the Mountain-native path."
	},
	"status": {
		"copy": "STATUS: SOURCE ACTIVE",
		"chip": {
			"release": "PRE-RELEASE",
			"installers": "INSTALLERS PENDING",
			"extensions": "EXTENSION COVERAGE IN PROGRESS"
		}
	},
	"step": {
		"mountain": {
			"label": "Mountain",
			"line": "Native Rust backend: files, terminals, processes and gRPC IPC - no Electron main process in the Mountain-native path."
		},
		"cocoon": {
			"label": "Cocoon",
			"line": "Extension host: unmodified VS Code extensions on the VS Code API surface."
		},
		"sky": {
			"label": "Sky",
			"line": "Astro UI in the operating system WebView; Tauri events bridged to the workbench APIs."
		},
		"wind": {
			"label": "Wind",
			"line": "Effect-TS workbench services, one typed layer stack per runtime target."
		}
	},
	"fact": {
		"target": {
			"label": "TARGET",
			"value": "MACOS / WINDOWS / LINUX"
		},
		"license": {
			"label": "LICENSE",
			"value": "CC0"
		},
		"signal": {
			"label": "SIGNAL",
			"value": "LOCAL-FIRST"
		},
		"species": {
			"label": "SPECIES",
			"value": "NOCTUA PRONUBA"
		},
		"temp": {
			"label": "TEMP",
			"value": "16.2 C"
		},
		"wind": {
			"label": "WIND",
			"value": "01.8 KM/H"
		}
	},
	"plate": {
		"alt": "Rain-speckled glass reflecting a green light at night",
		"caption": "Night glass: rain on the pane, one green light behind it."
	},
	"entry": {
		"documentation": "/READ THE DOCUMENTATION",
		"source": "/BUILD FROM SOURCE"
	},
	"program": {
		"verbs": "WALK LISTEN SIGNAL",
		"values": "NATIVE OPEN CROSS-PLATFORM",
		"actions": "OPEN EDIT SHIP"
	}
};
var nav = {
	"docs": "Documentation",
	"downloads": "Download",
	"features": "Features",
	"github": "GitHub"
};
var roadmap = {
	"title": "The Architecture Is Built. What Comes Next.",
	"subtitle": "Funded by NLnet NGI0 Commons Fund.\n\nEach milestone is labelled by what it represents: active source, integration in progress, release preparation.",
	"tiers": {
		"current": {
			"name": "Active Now",
			"description": "A native editor built on Rust and Tauri - no Chromium, no Electron. The active desktop path spans Mountain (backend), Cocoon (extensions), Sky (UI), and Wind (workbench), supported by Vine, Common, Echo, Air, Mist, Rest, Output, SideCar, Maintain, and Cache. Grove hosts Rust and WASM extensions in a Wasmtime sandbox, and Worker serves the web shell.",
			"features": {
				"1": "Installed extensions run unmodified through Cocoon",
				"2": "Tauri desktop path uses the operating system WebView",
				"3": "Effect fibers for cancellable service work",
				"4": "Telemetry features are compile-gated in Rust",
				"5": "CC0 public domain no restrictions",
				"6": "macOS, Windows, and Linux build targets in source"
			},
			"button": "View on GitHub",
			"elements": {
				"mountain": "Mountain\nNative Backend\nReplaces Electron main process, no bundled Chromium",
				"cocoon": "Cocoon\nExtension Host\nUnmodified VS Code extensions through Effect-TS routes",
				"wind": "Wind\nWorkbench Shell\nEffect-TS layers for native workbench services",
				"sky": "Sky\nAstro UI Layer\nWorkbench routes and WebView bridge",
				"air": "Air\nBackground Services\nUpdates, downloads, auth, indexing, and health",
				"echo": "Echo\nScheduler Primitives\nPriority-aware work stealing for Rust services"
			}
		},
		"future": {
			"name": "v1.0",
			"description": "Signed installers, verified downloads, and broad extension compatibility are the v1.0 target. Vine and Grove are already active: the canonical proto contract is in place, and the WASM sandbox runs on Wasmtime. Cocoon rounds out the compatibility pass with long-tail VS Code API coverage, Echo tunes the work-stealing scheduler, Rest tightens the build pipeline, and Air carries the signing and distribution path.",
			"features": {
				"1": "Marketplace installation path under review",
				"2": "Long-tail VS Code API coverage through Cocoon",
				"3": "Vine typed IPC coverage expanding",
				"4": "Cross-platform public installers via Tauri",
				"5": "Echo work-stealing scheduler tuning",
				"6": "Download distribution and verification publishing"
			},
			"elements": {
				"vine": "Vine\nProtocol Backbone\nCanonical contract; streaming multiplexer expanding",
				"cocoon": "Cocoon\nExtension Compatibility Pass\nLong-tail VS Code API coverage",
				"grove": "Grove\nWASM Sandbox\nWasmtime capability-based isolation, active",
				"rest": "Rest\nCompilation Pipeline\nOXC compile, bundling coverage expanding",
				"echo": "Echo\nScheduler Optimization\nPriority-aware work stealing, tuning in progress",
				"air": "Air\nRelease Delivery\nSigning and distribution path"
			},
			"button": "Track Progress"
		}
	}
};
var proposition = {
	"name": "The Premise",
	"statement": "An editor should be something you can read, rebuild and make your own.",
	"prose": "Land is not one program but a set of Elements, each a repository of its own: a native host, two extension hosts, the contracts they share, the services that run under the window, and the chain that builds and ships the result. The wall below files all sixteen, and every record names the repository it lives in.",
	"source": {
		"label": "SOURCE",
		"value": "LAND/ELEMENT/.GITMODULES",
		"note": "Sixteen submodules declare the set, and every one of them has a record in the wall below."
	}
};
var architecture = {
	"title": "Under the Hood",
	"subtitle": "Each element replaces one piece of the Electron stack. All inspectable in source.",
	"group": {
		"workbench": "The editor the reader opens",
		"extension": "Where an extension runs",
		"contract": "What every element agrees on",
		"background": "What runs under the window",
		"delivery": "What builds it and ships it"
	},
	"air": {
		"subtitle": "Background Services Downloader Workspace Indexer",
		"description": "Persistent Rust daemon. Updates, downloads, signing, and health checks outside the main window.\nStaged updates with automatic rollback. Warm file index across sessions.\nReplaces restart-to-update and cold-start indexing. Active."
	},
	"cache": {
		"subtitle": "Caching Primitives Memory-Mapped Assets Canonical Paths",
		"description": "Process-wide caching primitives. Memory-mapped assets and canonical path resolution.\nBoth caches are additive: switch either off and every operation still returns the right answer, only slower.\nReplaces the read-copy-allocate cycle on every static request. Active."
	},
	"cocoon": {
		"subtitle": "Extension Host Unmodified VS Code Extensions Effect-TS Services",
		"description": "Node.js extension host. Runs existing VS Code extensions unmodified on the full VS Code API surface.\nEvery extension runs in its own supervised Effect fiber. Crashes are trapped at the supervision boundary.\nReplaces the single-threaded extension host. Platform-native sandboxing planned."
	},
	"common": {
		"subtitle": "Shared Foundation Traits Cross-Element Types",
		"description": "Pure abstract Rust crate. No working code, only abstract definitions.\nAsync service traits for every capability. ActionEffect treats every operation as declarative data.\nTransport-agnostic. Same handler code over gRPC, IPC, WASM, or Mist. Active."
	},
	"echo": {
		"subtitle": "Work-Stealing Scheduler crossbeam-deque Supervised Worker Pool",
		"description": "Priority-aware work-stealing scheduler on crossbeam-deque. Lock-free queues: no mutex, no contention.\nHigh, Normal, and Low priority tiers. Workers steal from peers, then fall back to the global queue.\nKeeps UI work responsive under I/O load. Active."
	},
	"grove": {
		"subtitle": "WASM Sandbox Wasmtime Runtime Capability-Based Isolation",
		"description": "Rust and WASM extension host. Wasmtime sandbox: an extension can only touch what is explicitly granted.\nSame VS Code API surface as Cocoon. gRPC, IPC, direct WASM calls, or Mist transports.\nComplements Cocoon's Node.js path. Active."
	},
	"maintain": {
		"subtitle": "Build Orchestrator Configuration Release Profiles",
		"description": "Deterministic build orchestrator for the Land ecosystem. One config file loaded through an embedded Rhai engine.\nType-safe editing of Cargo.toml, JSON5, and Info.plist. Dead-code elimination. Debug and release profiles.\nSame commit, same output. Active."
	},
	"mist": {
		"subtitle": "Local DNS Sandbox *.editor.land Resolution Network Boundary",
		"description": "Local authoritative DNS server for the editor.land zone. Every subdomain resolves to loopback; nothing escapes the machine.\nAllowlist-based forwarding: only trusted external domains resolve. Binds to loopback only.\nNetwork isolation for Cocoon and Air. DNSSEC signing planned."
	},
	"mountain": {
		"subtitle": "Native Rust Backend Tauri Replaces Electron Main Process",
		"description": "Native Rust and Tauri backend. Implements the Common service traits: files, terminals, dialogs, processes, keychain.\nHosts the gRPC server for the extension host and sidecars. Manages application state and sidecar lifecycle.\nReplaces the Electron main process. Active."
	},
	"output": {
		"subtitle": "Compilation Pipeline Plugin-Routed Deterministic Build",
		"description": "Build orchestration for VS Code platform source. esbuild primary, Rust-native Rest selectable via environment.\nPlugin-routed pipeline. Node.js API polyfills for the Tauri WebView.\nDeterministic builds. Shared output for Cocoon, Sky, and Wind. Active."
	},
	"rest": {
		"subtitle": "TypeScript Transform Pipeline OXC Rust-Native",
		"description": "Rust-native TypeScript compilation on the OXC toolchain. Parser, transformer, and codegen in one process.\nNo Node.js in the hot path. Decorators, class fields, and JSX. Parallel compilation across cores.\nBundles the VS Code platform code for the extension host. Active."
	},
	"sidecar": {
		"subtitle": "Binary Distributor Compile-Time Target Triple Selection Per-Platform Node.js",
		"description": "Prebuilt Node.js binaries per target platform. Mountain selects the exact binary at compile time. No runtime detection.\nOfficial nodejs.org downloads with checksum verification. Incremental cache across builds.\nReplaces runtime detection and fallback chains. Active."
	},
	"sky": {
		"subtitle": "Visual UI Layer Astro Components Three Workbench Layouts",
		"description": "Declarative UI layer built on Astro. Renders the editor interface in the OS WebView.\nSkyBridge routes Tauri events to VS Code workbench APIs. Conditional dynamic imports keep the bundle target-specific.\nWorkbench layouts for Browser, Mountain-native, and Electron. Active."
	},
	"vine": {
		"subtitle": "gRPC Backbone Contract-First .proto Definitions",
		"description": "The gRPC backbone of Land. Proto/Vine.proto is the canonical contract between elements.\nGenerates type-safe Rust clients and servers, plus a TypeScript mirror for the extension host.\nConnects Mountain, Cocoon, Air, and Grove. Active."
	},
	"wind": {
		"subtitle": "Workbench Services Effect-TS Layers Native Bridges",
		"description": "Effect-TS service layer. Recreates the VS Code workbench environment inside the Tauri WebView.\nTyped Tauri commands replace Electron's untyped JSON IPC bridge.\nLayer stacks for Tauri, Electron compatibility, and isolated tests. Active."
	},
	"worker": {
		"subtitle": "Service Worker Offline Cache CSS Import Support",
		"description": "Service worker for the web shell. Offline caching: network-first for navigation, cache-first for static assets.\nIntercepts CSS imports and injects link tags for VS Code's stylesheet-as-module pattern.\nNew-version detection with client reload. Active."
	}
};
var Home_default = {
	features,
	pricing,
	hero,
	nav,
	roadmap,
	proposition,
	architecture
};
export { nav as a, roadmap as c, hero as i, architecture as n, pricing as o, features as r, proposition as s, Home_default as t };

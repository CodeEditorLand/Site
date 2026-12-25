import { a as HrefOf, u as Requests } from "./Purpose_BErR6CQZ.mjs";
import { t as Home_default } from "./Home_BL0af4pw.mjs";
import { r as ElementRepos } from "./Links_DJnTNgaT.mjs";
// Source/Content/Record/Air.ts
var Air = {
	Id: "air",
	Category: "Element",
	Title: "AIR",
	Href: ElementRepos.Air.Base,
	Index: "# AIR_01",
	Stamp: ["BACKGROUND SERVICES", "DAEMON"],
	Route: ["/CHANNEL:AIR", "UPDATE SERVICE"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "CHANNEL",
			Value: "OPEN"
		},
		{
			Label: "PORT",
			Value: "SECURE"
		},
		{
			Label: "PRESSURE",
			Value: "STABLE"
		},
		{
			Label: "STATUS",
			Value: "NOMINAL"
		}
	],
	Evidence: {
		Src: "/Evidence/Air/Vapor-01.webp",
		Alt: "Vapor in low light macro",
		Position: "center"
	},
	Seal: "Air"
};
// Source/Content/Record/Cache.ts
/**
* Cache - the sixteenth Element, and the one the site published no record for.
*
* Every fact below is read from `Land/Element/Cache/`, which is a real directory
* with a real `Cargo.toml`, a real `Source/` tree and a real README:
*
*   Id, Title, Href, Seal   `Land/Element/Cache/Cargo.toml` (`name = "Cache"`),
*                           `Land/Element/.gitmodules` (the `Cache` gitlink),
*                           and the README's own `📦` glyph.
*   Stamp                   the README's subtitle - "Process-Wide Caching
*                           Primitives for Land" - split into its two halves.
*   Route                   the two independent caches the README's Overview
*                           names: memory-mapped static assets, and canonical
*                           path resolution.
*   Metadata                four measured facts, not four adjectives: the crate
*                           is a process-wide library, the path cache holds
*                           `8 192` resolutions, and an entry lives `60 s` after
*                           its last use (`time_to_idle = Duration::from_secs(60)`).
*   Evidence                no plate is in the build, exactly as for the other
*                           fifteen: `Public/Evidence/Cache/manifest.yaml` does
*                           not exist, so the working register's EVIDENCE row
*                           says `UNAVAILABLE` and this record names the capture
*                           that would be taken rather than one that was.
*
* `Seal` is `Cache`, and the seal set draws it as the neutral roundel - the
* element has no engraved figure in `Brand/FieldRecordSeal`, and the atlas note
* is explicit that a seal is not to be invented for it. Its glyph is the
* repository's own.
*/
var Cache = {
	Id: "cache",
	Category: "Element",
	Title: "CACHE",
	Href: ElementRepos.Cache.Base,
	Index: "# CACHE_01",
	Stamp: ["PROCESS-WIDE PRIMITIVES", "MEMORY-MAPPED"],
	Route: ["/CACHE:ASSETS PATHS", "TWO INDEPENDENT CACHES"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "ROLE",
			Value: "INFRASTRUCTURE"
		},
		{
			Label: "SCOPE",
			Value: "PROCESS-WIDE"
		},
		{
			Label: "PATHS",
			Value: "8 192"
		},
		{
			Label: "STALENESS",
			Value: "60 S"
		}
	],
	Evidence: {
		Src: "/Evidence/Cache/Package-01.webp",
		Alt: "A wrapped parcel on a plain ground",
		Position: "center"
	},
	Seal: "Cache"
};
// Source/Content/Record/Cocoon.ts
var Cocoon = {
	Id: "cocoon",
	Category: "Element",
	Title: "COCOON",
	Href: ElementRepos.Cocoon.Base,
	Index: "# COCOON_01",
	Stamp: ["EXTENSION HOST", "DUAL-TRACK"],
	Route: ["/HOST:COCOON", "EFFECT-TS"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "ROLE",
			Value: "SHELL"
		},
		{
			Label: "STATE",
			Value: "RUNNING"
		},
		{
			Label: "COMPAT",
			Value: "VS CODE"
		},
		{
			Label: "TRACKS",
			Value: "A + B"
		}
	],
	Evidence: {
		Src: "/Evidence/Cocoon/FiberShell-01.webp",
		Alt: "Woven fiber in macro detail",
		Position: "center"
	},
	Seal: "Cocoon"
};
// Source/Content/Record/Common.ts
var Common = {
	Id: "common",
	Category: "Element",
	Title: "COMMON",
	Href: ElementRepos.Common.Base,
	Index: "# COMMON_01",
	Stamp: ["PURE ABSTRACT", "CONTRACT CRATE"],
	Route: ["/TRANSPORT:ANY", "GRPC / IPC / WASM / MIST"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "CONTRACT",
			Value: "PURE"
		},
		{
			Label: "TRAIT",
			Value: "ASYNC"
		},
		{
			Label: "EFFECT",
			Value: "DECLARATIVE"
		},
		{
			Label: "TRANSPORT",
			Value: "AGNOSTIC"
		}
	],
	Evidence: {
		Src: "/Evidence/Common/Lexicon-01.webp",
		Alt: "Shared vocabulary across service boundaries",
		Position: "center"
	},
	Seal: "Common"
};
// Source/Content/Record/Echo.ts
var Echo = {
	Id: "echo",
	Category: "Element",
	Title: "ECHO",
	Href: ElementRepos.Echo.Base,
	Index: "# ECHO_01",
	Stamp: ["WORK-STEALING", "SCHEDULER"],
	Route: ["/FREQUENCY:ECHO", "TASK POOL"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "FREQUENCY",
			Value: "HIGH"
		},
		{
			Label: "RESPONSE",
			Value: "FAST"
		},
		{
			Label: "NOISE",
			Value: "LOW"
		},
		{
			Label: "RETURN",
			Value: "QUICK"
		}
	],
	Evidence: {
		Src: "/Evidence/Echo/RippleGrain-01.webp",
		Alt: "Ripple in grainy water",
		Position: "center"
	},
	Seal: "Echo"
};
// Source/Content/Record/Grove.ts
var Grove = {
	Id: "grove",
	Category: "Element",
	Title: "GROVE",
	Href: ElementRepos.Grove.Base,
	Index: "# GROVE_01",
	Stamp: ["WASM SANDBOX", "CAPABILITY HOST"],
	Route: ["/NODE:GROVE", "WASM RUNTIME"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "ink"
	},
	Metadata: [
		{
			Label: "NODE",
			Value: "ACTIVE"
		},
		{
			Label: "BRANCH",
			Value: "WASM"
		},
		{
			Label: "SYNC",
			Value: "ASYNC"
		},
		{
			Label: "DENSITY",
			Value: "LOW"
		},
		{
			Label: "PHASE",
			Value: "STABILIZING"
		}
	],
	Evidence: {
		Src: "/Evidence/Grove/RootNetwork-01.webp",
		Alt: "Root network in macro detail",
		Position: "center"
	},
	Seal: "Grove"
};
// Source/Content/Record/Maintain.ts
var Maintain = {
	Id: "maintain",
	Category: "Element",
	Title: "MAINTAIN",
	Href: ElementRepos.Maintain.Base,
	Index: "# MAINTAIN_01",
	Stamp: ["DETERMINISTIC", "BUILD ORCHESTRATOR"],
	Route: ["/PROFILE:DUAL", "CARGO / JSON5 / PLIST"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "CONFIG",
			Value: "RHAI"
		},
		{
			Label: "CARGO",
			Value: "TYPE-SAFE"
		},
		{
			Label: "PROFILE",
			Value: "DUAL"
		},
		{
			Label: "OUTPUT",
			Value: "REPRODUCIBLE"
		}
	],
	Evidence: {
		Src: "/Evidence/Maintain/Blueprint-01.webp",
		Alt: "Blueprint in high contrast line work",
		Position: "center"
	},
	Seal: "Maintain"
};
// Source/Content/Record/Mist.ts
var Mist = {
	Id: "mist",
	Category: "Element",
	Title: "MIST",
	Href: ElementRepos.Mist.Base,
	Index: "# MIST_01",
	Stamp: ["LOCAL AUTHORITY", "DNS SANDBOX"],
	Route: ["/ZONE:EDITOR.LAND", "ALLOWLIST FORWARD"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "ZONE",
			Value: "LOOPBACK"
		},
		{
			Label: "SOCKET",
			Value: "SHARED-SECRET"
		},
		{
			Label: "FORWARD",
			Value: "ALLOWLIST"
		},
		{
			Label: "DNSSEC",
			Value: "PLANNED"
		}
	],
	Evidence: {
		Src: "/Evidence/Mist/Veil-01.webp",
		Alt: "Low fog bank in soft light",
		Position: "center"
	},
	Seal: "Mist"
};
// Source/Content/Record/Mountain.ts
var Mountain = {
	Id: "mountain",
	Category: "Element",
	Title: "MOUNTAIN",
	Href: ElementRepos.Mountain.Base,
	Index: "# MOUNTAIN_01",
	Stamp: ["NATIVE BACKEND", "RUST + TAURI"],
	Route: ["/HOST:MOUNTAIN", "RUST SERVICES"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "ROLE",
			Value: "FOUNDATION"
		},
		{
			Label: "BOUNDARY",
			Value: "SYSTEM"
		},
		{
			Label: "LOAD",
			Value: "HEAVY"
		},
		{
			Label: "PHASE",
			Value: "CORE"
		}
	],
	Evidence: {
		Src: "/Evidence/Mountain/StoneTrace-01.webp",
		Alt: "Stone strata in low light",
		Position: "center"
	},
	Seal: "Mountain"
};
// Source/Content/Record/Output.ts
var Output = {
	Id: "output",
	Category: "Element",
	Title: "OUTPUT",
	Href: ElementRepos.Output.Base,
	Index: "# OUTPUT_01",
	Stamp: ["ESBUILD PRIMARY", "REST SELECTABLE"],
	Route: ["/PIPELINE:PLUGIN", "NODE POLYFILLS"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "ENGINE",
			Value: "DUAL"
		},
		{
			Label: "PLUGIN",
			Value: "ROUTED"
		},
		{
			Label: "ARTIFACT",
			Value: "SHARED"
		},
		{
			Label: "BUILD",
			Value: "DETERMINISTIC"
		}
	],
	Evidence: {
		Src: "/Evidence/Output/Forge-01.webp",
		Alt: "Forged metal surface in macro",
		Position: "center"
	},
	Seal: "Output"
};
// Source/Content/Record/Rest.ts
var Rest = {
	Id: "rest",
	Category: "Element",
	Title: "REST",
	Href: ElementRepos.Rest.Base,
	Index: "# REST_01",
	Stamp: ["OXC PIPELINE", "RUST-NATIVE"],
	Route: ["/COMPILE:OXC", "PARALLEL CORES"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "ENGINE",
			Value: "OXC"
		},
		{
			Label: "HOT-PATH",
			Value: "NO-NODE"
		},
		{
			Label: "SYNTAX",
			Value: "DECORATORS+JSX"
		},
		{
			Label: "CORES",
			Value: "PARALLEL"
		}
	],
	Evidence: {
		Src: "/Evidence/Rest/Parallel-01.webp",
		Alt: "Parallel tool paths in macro",
		Position: "center"
	},
	Seal: "Rest"
};
// Source/Content/Record/SideCar.ts
var SideCar = {
	Id: "sidecar",
	Category: "Element",
	Title: "SIDECAR",
	Href: ElementRepos.SideCar.Base,
	Index: "# SIDECAR_01",
	Stamp: ["PREBUILT BINARY", "PER TARGET TRIPLE"],
	Route: ["/SOURCE:NODEJS.ORG", "CHECKSUM VERIFIED"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "SELECT",
			Value: "COMPILE-TIME"
		},
		{
			Label: "CHECKSUM",
			Value: "SHA-256"
		},
		{
			Label: "HOST",
			Value: "COCOON"
		},
		{
			Label: "CACHE",
			Value: "INCREMENTAL"
		}
	],
	Evidence: {
		Src: "/Evidence/SideCar/Track-01.webp",
		Alt: "Rail track in low light",
		Position: "center"
	},
	Seal: "SideCar"
};
// Source/Content/Record/Sky.ts
var Sky = {
	Id: "sky",
	Category: "Element",
	Title: "SKY",
	Href: ElementRepos.Sky.Base,
	Index: "# SKY_01",
	Stamp: ["ASTRO UI", "WEBVIEW BRIDGE"],
	Route: ["/SCOPE:SKY", "UI LAYER"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "SCOPE",
			Value: "GLOBAL"
		},
		{
			Label: "VISIBILITY",
			Value: "HIGH"
		},
		{
			Label: "SIGNAL",
			Value: "CLEAR"
		},
		{
			Label: "ALT",
			Value: "SURFACE"
		}
	],
	Evidence: {
		Src: "/Evidence/Sky/NightSky-01.webp",
		Alt: "Night sky with distant light",
		Position: "top"
	},
	Seal: "Sky"
};
// Source/Content/Record/Vine.ts
var Vine = {
	Id: "vine",
	Category: "Element",
	Title: "VINE",
	Href: ElementRepos.Vine.Base,
	Index: "# VINE_01",
	Stamp: ["GRPC BACKBONE", "CONTRACT-FIRST"],
	Route: ["/PROTO:VINE.PROTO", "TONIC / PROST"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "PROTO",
			Value: "CANONICAL"
		},
		{
			Label: "BIND",
			Value: "TYPE-SAFE"
		},
		{
			Label: "MIRROR",
			Value: "TYPESCRIPT"
		},
		{
			Label: "MULTIPLEX",
			Value: "EXPANDING"
		}
	],
	Evidence: {
		Src: "/Evidence/Vine/Trellis-01.webp",
		Alt: "Trellis lattice in soft focus",
		Position: "center"
	},
	Seal: "Vine"
};
// Source/Content/Record/Wind.ts
var Wind = {
	Id: "wind",
	Category: "Element",
	Title: "WIND",
	Href: ElementRepos.Wind.Base,
	Index: "# WIND_01",
	Stamp: ["WORKBENCH", "EFFECT-TS LAYERS"],
	Route: ["/FLOW:WIND", "SERVICE LAYER"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "FLOW",
			Value: "CONTROLLED"
		},
		{
			Label: "DIRECTION",
			Value: "SOUTH"
		},
		{
			Label: "LATENCY",
			Value: "LOW"
		},
		{
			Label: "RANGE",
			Value: "FULL"
		}
	],
	Evidence: {
		Src: "/Evidence/Wind/WetCable-01.webp",
		Alt: "Wet cable in long exposure",
		Position: "left"
	},
	Seal: "Wind"
};
// Source/Content/Record/Worker.ts
var Worker = {
	Id: "worker",
	Category: "Element",
	Title: "WORKER",
	Href: ElementRepos.Worker.Base,
	Index: "# WORKER_01",
	Stamp: ["SERVICE WORKER", "OFFLINE SHELL"],
	Route: ["/NAVIGATION:FIRST", "CACHE-FIRST ASSETS"],
	Status: {
		Label: "STATUS",
		Value: "ACTIVE",
		Tone: "specimen"
	},
	Metadata: [
		{
			Label: "NAVIGATION",
			Value: "NETWORK-FIRST"
		},
		{
			Label: "ASSETS",
			Value: "CACHE-FIRST"
		},
		{
			Label: "CSS",
			Value: "LINK-TAG"
		},
		{
			Label: "VERSION",
			Value: "AUTO-RELOAD"
		}
	],
	Evidence: {
		Src: "/Evidence/Worker/Loom-01.webp",
		Alt: "Threads on a loom in macro",
		Position: "center"
	},
	Seal: "Worker"
};
// Source/Function/OpenGraph/PageMetadata.ts
/**
* Static page metadata for OpenGraph image generation.
*
* Maps slug paths to their title, description, and section for the
* OG image SVG template. Status / License / Target are the field-record
* info lines rendered on the artifact card (STATUS: / LICENSE: / TARGET:).
* Blog and Doc entries are resolved dynamically from content collections
* in the endpoint; this covers static pages.
*/
var PageMetadata = {
	"": {
		Title: "Land | The Next-Generation Code Editor",
		Description: "A high-performance, resource-efficient code editor built with Rust and Tauri. Experience VS Code compatibility without the Electron bloat.",
		Section: "Home"
	},
	Download: {
		Title: "Download Land",
		Description: "Download Land for Windows, macOS, and Linux. Free and open-source.",
		Section: "Download",
		Status: "READY",
		License: "CC0",
		Target: "MACOS / WINDOWS / LINUX"
	},
	Blog: {
		Title: "Blog | Code Editor Land",
		Description: "Updates, tutorials, and insights from the Code Editor Land team.",
		Section: "Blog",
		Status: "READY",
		License: "CC0",
		Target: "PUBLIC"
	},
	Specimen: {
		Title: "Specimen | Code Editor Land",
		Description: "The document's own parts, printed: twelve components at 1:1 with their contracts, three stated absences, the nine adverse states, and the six things the site is printed with.",
		Section: "Specimen",
		Status: "VERIFIED",
		License: "CC0",
		Target: "PUBLIC"
	},
	Doc: {
		Title: "Documentation | Code Editor Land",
		Description: "Guides, API references, and tutorials for Code Editor Land.",
		Section: "Doc",
		Status: "READY",
		License: "CC0",
		Target: "GUIDES / API / REFERENCE"
	},
	Portal: {
		Title: "Portal | Code Editor Land",
		Description: "Sign in to your Code Editor Land account. Manage settings, sync, and cloud features.",
		Section: "Portal",
		Status: "READY",
		License: "CC0",
		Target: "CLOUD / SYNC"
	},
	Contributing: {
		Title: "Contributing | Code Editor Land",
		Description: "Learn how to contribute to Code Editor Land. Guidelines, setup, and community resources.",
		Section: "Contributing",
		Status: "READY",
		License: "CC0",
		Target: "GITHUB"
	},
	License: {
		Title: "License | Code Editor Land",
		Description: "Code Editor Land licensing information. CC0 1.0 Universal public domain dedication.",
		Section: "License",
		Status: "PUBLIC DOMAIN",
		License: "CC0",
		Target: "CC0 1.0"
	},
	Dashboard: {
		Title: "Dashboard | Code Editor Land",
		Description: "Your Code Editor Land dashboard. Manage your account and settings.",
		Section: "Dashboard",
		Status: "READY",
		License: "CC0",
		Target: "ACCOUNT"
	},
	"Contact/Sale": {
		Title: "Contact Sales | Code Editor Land",
		Description: "Get in touch with our sales team for enterprise licensing and support.",
		Section: "Contact",
		Status: "READY",
		License: "CC0",
		Target: "SALES"
	},
	"Account/SignIn": {
		Title: "Sign In | Code Editor Land",
		Description: "Sign in to your Code Editor Land account.",
		Section: "Account",
		Status: "READY",
		License: "CC0",
		Target: "ACCOUNT"
	},
	"Account/SignUp": {
		Title: "Sign Up | Code Editor Land",
		Description: "Create a new Code Editor Land account.",
		Section: "Account",
		Status: "READY",
		License: "CC0",
		Target: "ACCOUNT"
	},
	"Account/ForgotPassword": {
		Title: "Forgot Password | Code Editor Land",
		Description: "Reset your Code Editor Land account password.",
		Section: "Account",
		Status: "READY",
		License: "CC0",
		Target: "ACCOUNT"
	},
	"Account/ResetPassword": {
		Title: "Reset Password | Code Editor Land",
		Description: "Set a new password for your Code Editor Land account.",
		Section: "Account",
		Status: "READY",
		License: "CC0",
		Target: "ACCOUNT"
	},
	"Legal/Term": {
		Title: "Terms of Service | Code Editor Land",
		Description: "Code Editor Land terms of service and usage agreement.",
		Section: "Legal",
		Status: "READY",
		License: "CC0",
		Target: "LEGAL"
	},
	"Legal/Privacy": {
		Title: "Privacy Policy | Code Editor Land",
		Description: "Code Editor Land privacy policy. How we handle your data.",
		Section: "Legal",
		Status: "READY",
		License: "CC0",
		Target: "LEGAL"
	},
	Trust: {
		Title: "Trust | Code Editor Land",
		Description: "Seven boundaries read from the project's own local-first protocol: what stays on the device, what crosses it, and where the obligations are written.",
		Section: "Legal",
		Status: "READY",
		License: "CC0",
		Target: "BOUNDARIES"
	},
	/**
	* The compatibility reading. The card names the two things the page has:
	* the two tracks an extension can take, and the one measured figure.
	*/
	Compatibility: {
		Title: "Compatibility | Code Editor Land",
		Description: "Land runs VS Code extensions through two tracks - the stock extension host and a native backend - with weighted API coverage of about 88% as of June 2026, the gaps the project documents, and the line between open-source code and marketplace licensing.",
		Section: "Compatibility",
		Status: "ACTIVE",
		License: "CC0",
		Target: "2 TRACKS / 1 FIGURE"
	},
	/**
	* The engineering record. The card names the two things the page has that
	* no other page prints together: the four kinds of progress as figures, and
	* the sixteen elements' own evidence rows.
	*/
	Progress: {
		Title: "Progress | Code Editor Land",
		Description: "What the project has built, what it has observed, what it has published, and what evidence exists for each: sixteen repositories, eleven crates, no published artifact, and seven placeholder manifests with no plate beside them.",
		Section: "Progress",
		Status: "ACTIVE",
		License: "CC0",
		Target: "16 REPOS / 0 ARTIFACTS"
	},
	/**
	* The project. The card names the two things About has that no other page
	* prints together: the six sourced principles, and the five claims the
	* project refuses to make.
	*/
	About: {
		Title: "About | Code Editor Land",
		Description: "Who makes Land, on what principles, with whose money, and where the project stops claiming: an identity ledger, six sourced principles, the people and the programme, and five claims the project refuses.",
		Section: "About",
		Status: "ACTIVE",
		License: "CC0",
		Target: "6 PRINCIPLES / 5 REFUSALS"
	},
	/**
	* The workbench. The card names the pair the page turns on - the surface a
	* reader keeps and the runtime that changes - and the one piece of
	* evidence the build does not carry.
	*/
	Experience: {
		Title: "Experience | Code Editor Land",
		Description: "What a reader recognises in Land, what the runtime underneath changes, the three things they do every day, and why this build carries no screenshot of the workbench.",
		Section: "Experience",
		Status: "ACTIVE",
		License: "CC0",
		Target: "8 LAYERS / 0 CAPTURES"
	},
	/**
	* The contract. The card names the two figures a reader checking an
	* interface arrives with - how many services and how many methods - and
	* the one property that makes the file checkable: one package, two hosts.
	*/
	Protocol: {
		Title: "Protocol | Code Editor Land",
		Description: "The Vine contract: one protobuf file, two services on two loopback ports, 124 methods, 182 messages and six envelope messages that carry every call between the native host and the extension host.",
		Section: "Protocol",
		Status: "ACTIVE",
		License: "CC0",
		Target: "2 SERVICES / 124 METHODS"
	},
	/**
	* The boundaries. The card names the count a reader does not predict - five
	* crossings rather than two - because that is the page's finding.
	*/
	System: {
		Title: "System | Code Editor Land",
		Description: "Land's boundaries: three processes and an optional daemon, five ways a call crosses between them, one capability declared once in Common and implemented once in Mountain, and three gRPC servers that all bind loopback.",
		Section: "System",
		Status: "ACTIVE",
		License: "CC0",
		Target: "5 CROSSINGS / 3 PORTS"
	},
	/**
	* The call. The card names the two paths and the one number a reader can
	* hold: the dispatch table's arm count, which is what makes the renderer
	* path a lookup rather than a guess.
	*/
	Workflow: {
		Title: "Workflow | Code Editor Land",
		Description: "How a call crosses Land's process boundary: a Tauri command from the renderer matched against 154 command names, a gRPC request from the extension host, the Node fallback when the host reports a method unknown, and the five failures a caller can act on.",
		Section: "Workflow",
		Status: "ACTIVE",
		License: "CC0",
		Target: "2 PATHS / 154 COMMANDS"
	},
	Verify: {
		Title: "Verify Email | Code Editor Land",
		Description: "Verify your Code Editor Land email address.",
		Section: "Account",
		Status: "READY",
		License: "CC0",
		Target: "EMAIL"
	},
	Visit: {
		Title: "Visit | Code Editor Land",
		Description: "Explore Code Editor Land features and capabilities.",
		Section: "Visit",
		Status: "READY",
		License: "CC0",
		Target: "FEATURES"
	},
	/**
	* The index. It is a reference page, so its card names the three things the
	* page is: the forms, the routes and the extent - not a product claim.
	*/
	Contents: {
		Title: "Contents | Code Editor Land",
		Description: "The index of this document: every information type and the form it takes, every address the build answers on, and the extent of the tree.",
		Section: "Contents",
		Status: "VERIFIED",
		License: "CC0",
		Target: "FORMS / ROUTES / REGISTER"
	},
	Elements: {
		Title: "Elements | Code Editor Land",
		Description: "Sixteen Elements, filed by what each one does: the workbench, the two extension hosts, the contracts they share, the services that run under the window, and the chain that builds and ships the result.",
		Section: "Elements",
		Status: "ACTIVE",
		License: "CC0",
		Target: "TERRITORIES / RECORDS / REPOSITORIES"
	},
	/**
	* The motion register. Its card names the three figures the page is built
	* from - classes, intervals, curves - because the page's whole claim is that
	* the paper moves in thirteen named ways and no more.
	*/
	Motion: {
		Title: "Motion | Code Editor Land",
		Description: "The paper's motion register: thirteen interaction classes, three intervals, three curves, the artifact each one is for, and the nine adverse states this document prints without moving at all.",
		Section: "Motion",
		Status: "VERIFIED",
		License: "CC0",
		Target: "CLASSES / INTERVALS / CURVES"
	},
	/**
	* The status board. Its card names the four columns, because the board's
	* whole answer is its shape: sixteen in force, four on the way, none
	* retired, one claimed and not measured.
	*/
	Status: {
		Title: "Status | Code Editor Land",
		Description: "Every record this site files with a state, under the four columns of the state vocabulary: what is in force, what is on the way, what is retired, and what is claimed but not measured.",
		Section: "Status",
		Status: "ACTIVE",
		License: "CC0",
		Target: "IN FORCE / ON THE WAY / RETIRED / NOT MEASURED"
	},
	/**
	* The lexicon. A reference page's card says what it defines, not what it
	* claims - the page makes no claim.
	*/
	Glossary: {
		Title: "Glossary | Code Editor Land",
		Description: "The document's own words: the sixteen elements, the grammar's nouns, and the five words this site used and retired.",
		Section: "Glossary",
		Status: "READY",
		License: "CC0",
		Target: "ELEMENTS / GRAMMAR / RETIRED"
	},
	/**
	* The comparison. The card names the two things the page has: eight
	* substitutions and one measurement.
	*/
	Compare: {
		Title: "Compare | Code Editor Land",
		Description: "Land against the editor it replaces, aspect by aspect: eight substitutions quoted from the project's own document, what carries over, and the five figures nobody has measured.",
		Section: "Compare",
		Status: "ACTIVE",
		License: "CC0",
		Target: "8 SUBSTITUTIONS / 1 MEASURE"
	},
	/** The account hub - the one account route the table did not carry. */
	Account: {
		Title: "Account | Code Editor Land",
		Description: "Your Code Editor Land account: sign in, register, recover a password.",
		Section: "Account",
		Status: "READY",
		License: "CC0",
		Target: "ACCOUNT"
	},
	/** The Rust API reference, which is its own route rather than a doc entry. */
	"Doc/Rust": {
		Title: "Rust API Documentation | Code Editor Land",
		Description: "The generated Rust API documentation for the Land crates.",
		Section: "Doc",
		Status: "READY",
		License: "CC0",
		Target: "RUSTDOC"
	},
	"OAuth/Success": {
		Title: "Sign-In Result | Code Editor Land",
		Description: "What the identity provider returned for this sign-in attempt, and what this page did with it.",
		Section: "Account",
		Status: "READY",
		License: "CC0",
		Target: "OAUTH"
	},
	/**
	* The contact hub itself. Its fourteen request routes are added below from
	* `Library/Contact/Request.ts` - the registry the hub, the shell and the
	* dashboard already read - so a request route's share card cannot disagree
	* with the page it shares.
	*/
	Contact: {
		Title: "Contact | Code Editor Land",
		Description: "Fourteen request routes, each a code: correct your data, claim a record, erase it, pause processing.",
		Section: "Contact",
		Status: "READY",
		License: "CC0",
		Target: "REQUESTS"
	}
};
/**
* The thirteen request routes, derived from the registry.
*
* Each one is a page whose whole content is `<ContactShell code="AMEND" />`, so
* its title and its sentence live in `Request.ts` and nowhere else. Writing them
* again here would be the second copy that drifts - and this table had already
* drifted: thirteen routes had no share card at all, which is a page that looks
* unloved the moment someone pastes its link.
*/
for (const Request of Object.values(Requests)) PageMetadata[HrefOf(Request.Code).slice(1)] = {
	Title: `${Request.Title} | Code Editor Land`,
	Description: Request.Subtitle,
	Section: "Contact",
	Status: "READY",
	License: "CC0",
	Target: Request.Article ?? "REQUEST"
};
var EnglishArchitecture = Home_default.architecture;
/** The sixteen records, in the wall's reading order. */
var ElementRecords = [
	Air,
	Cache,
	Cocoon,
	Common,
	Echo,
	Grove,
	Maintain,
	Mist,
	Mountain,
	Output,
	Rest,
	SideCar,
	Sky,
	Vine,
	Wind,
	Worker
];
for (const Record of ElementRecords) PageMetadata[`Element/${Record.Id}`] = {
	Title: `${Record.Title} | Code Editor Land`,
	Description: EnglishArchitecture[Record.Id]?.description.split("\n")[0] ?? `The ${Record.Title} element of Land.`,
	Section: "Elements",
	Status: "ACTIVE",
	License: "CC0",
	Target: Record.Stamp?.join(" / ") ?? "ELEMENT"
};
export { Air as _, Sky as a, Output as c, Maintain as d, Grove as f, Cache as g, Cocoon as h, Vine as i, Mountain as l, Common as m, Worker as n, SideCar as o, Echo as p, Wind as r, Rest as s, PageMetadata as t, Mist as u };

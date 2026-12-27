/**
 * System - the boundaries between the seventeen elements, and who owns which
 * capability on the far side of each one.
 *
 * ─── WHY THIS PAGE EXISTS ─────────────────────────────────────────────────
 * Three pages already describe the system from three sides, and none of them
 * answers the question a reader arrives with when they want to *change*
 * something: which element owns this capability, and where is the seam I have to
 * cross to reach it? `/Elements` classifies the seventeen as records, `/Element/<id>`
 * gives one of them its own working register, and `/Doc/architecture` narrates
 * the process model and walks one operation through it. This page is the fourth
 * reading: the responsibility table - a capability, the trait `Common` declares
 * for it, the host that implements it, and the callers that reach it through
 * IPC - beside the four kinds of crossing the tree actually has.
 *
 * ─── THE RESPONSIBILITY TABLE IS THE MANUAL'S, NOT THIS PAGE'S ────────────
 * Every row is read out of `Source/Content/doc/architecture.md`, which prints
 * `Common`'s trait tree under "Common Trait Architecture (Rust side)" and states
 * the rule this page is built on: `Mountain` implements them, and `Cocoon` and
 * `Wind` never implement them directly - they call `Mountain`'s implementations
 * through IPC. That sentence is the whole design of the boundary, and it is a
 * claim the manual already makes; the page's contribution is the table, one row
 * per capability domain, with the declaring module and the caller named.
 *
 * ─── THE FIVE CROSSINGS, AND WHY THEY ARE FIVE ────────────────────────────
 * A call leaves a process in exactly five ways, and the tree's own IPC matrix
 * (`architecture.md` § IPC Architecture) lists all five: a Tauri command into
 * `Mountain`, a Tauri event out of it, gRPC to the host on 50051, gRPC to the
 * extension host on 50052, and gRPC to the daemon on 50053. Two are in-process
 * IPC with no port and three are protobuf over loopback. The panel counts them
 * rather than describing them, because "five" is the fact a reader needs before
 * the table makes sense - a "frontend and backend" model predicts two.
 *
 * ─── THE DEPENDENCY EDGES ARE DECLARED, NOT INFERRED ──────────────────────
 * The `DEPENDS ON` column of `Source/Content/Element/Working.ts` is the tree's
 * own statement of what each element needs, and it is the only dependency claim
 * this page prints. It is not a build graph and not a runtime call graph: it is
 * the answer each element's manual gives to "what do you need to be here". The
 * counts below are derived from it, and the roots are the four elements whose
 * answer is `NONE`.
 *
 * ─── THE SHARED SUBSTRATE IS NOT AN ELEMENT EDGE ──────────────────────────
 * `Land/Cargo.toml` lists 63 workspace members: 38 `Element/*` paths and 25
 * `Substrate/*` paths. `Substrate/Reactor` is one of those 25 domain-neutral
 * crates, not an eighteenth Element and not an edge in the declared graph. The
 * Reactor/Proactor work in Mountain is opt-in through `ReactorBackend` and its
 * `Reactor*` leaves; `LAND_REACTOR_BUILD` is a separate build-cache switch that
 * is on by default and enables no Cargo feature. The dependency register prints
 * the workspace and the opt-in gate beside the Element graph rather than
 * folding them into it.
 *
 * ─── WHAT THE PAGE REFUSES TO DO ──────────────────────────────────────────
 * It prints no arrow diagram. A drawing of seventeen nodes is a picture of an
 * adjacency list, and an adjacency list read as a picture is a claim about
 * runtime traffic that this tree does not make. It also prints no measured
 * latency, no throughput and no memory figure: there is no benchmark in the tree
 * behind any of them, and a boundary's cost stated as a number nobody measured
 * is the defect `/Compare` already exists to name.
 */
import type {
	Band,
	Hero,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Measure,
	Trace,
} from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The manual that owns the process model and the trait tree. */
const Manual = "SOURCE/CONTENT/DOC/ARCHITECTURE.MD";

/** The working register that owns each element's declared dependency. */
const Working = "SOURCE/CONTENT/ELEMENT/WORKING.TS";

/**
 * The system's own extent.
 *
 * Five, and the fifth is the one a reader does not expect: the crossings are
 * four, not two, because a call into `Mountain` and an event out of it are
 * different mechanisms with different guarantees. `RUST MEMBERS` is the Rust
 * Element crates the workspace `Land/Cargo.toml` declares, and `ELEMENTS` is
 * the seventeen gitlinks `Land/Element/.gitmodules` names - two different sets,
 * which is why the difference between them is itself a figure a reader can
 * check. The workspace has 63 members in total: 38 Element paths and 25
 * Substrate paths.
 */
export const Measures: readonly Measure[] = [
	{
		label: "PROCESSES",

		value: "3",

		provenance: Manual,

		lead: true,
	},

	{
		label: "DAEMON",

		value: "1",

		unit: "OPTIONAL",

		provenance: Manual,
	},

	{
		label: "CROSSINGS",

		value: "5",

		provenance: Manual,
	},

	{
		label: "ELEMENTS",

		value: "17",

		provenance: "LAND/ELEMENT/.GITMODULES",
	},

	{
		label: "RUST MEMBERS",

		value: "13",

		unit: "OF 17",

		provenance: "LAND/CARGO.TOML",
	},

	{
		label: "DEPENDENCY ROOTS",

		value: "3",

		provenance: Working,
	},
];

/**
 * The five crossings.
 *
 * Four columns and no more: which direction, by what mechanism, on which port,
 * and what owns the far end. `PORT` prints `NONE` for the two Tauri mechanisms
 * because they are in-process IPC and a port there would be a false fact - the
 * column is present on every row so a reader can see that the absence is a
 * property of the mechanism rather than a gap in the table.
 */
export const CrossingColumns: readonly MatrixColumn[] = [
	{ label: "MECHANISM", ink: "Accent" },

	{ label: "PORT", ink: "SpinegRPCFore", align: "center" },

	{ label: "FAR END", ink: "MuteForeground" },
];

export const CrossingRows: readonly MatrixRow[] = [
	{
		label: "IN",

		cells: ["Tauri command", "NONE", "`Mountain`'s dispatch match"],
	},

	{
		label: "OUT",

		cells: ["Tauri event", "NONE", "`Sky`'s bridge, on a `sky://` channel"],
	},

	{
		label: "ACROSS",

		cells: ["gRPC (`Vine`)", "50052", "the extension host's server"],
	},

	{
		label: "ACROSS",

		cells: ["gRPC (`Vine`)", "50051", "the host's own server"],
	},

	{
		label: "ACROSS",

		cells: ["gRPC", "50053", "the daemon's server"],
	},

	{
		label: "TOTAL",

		cells: ["5 mechanisms", "3 ports", "5 far ends"],

		total: true,
	},
];

/**
 * What the boundary buys, and what it costs.
 *
 * Two registers in one band because they are one argument: a process boundary is
 * a decision with a price, and a page that printed only the benefit would be
 * selling rather than describing. `CONTAINS` and `ISOLATES` are the manual's own
 * claims; `COSTS` is what the crossing itself imposes, each item a constant in
 * the tree rather than an estimate.
 */
export const BenefitRows: readonly LedgerRow[] = [
	{
		key: "CONTAINS:",

		value: "A CRASH",

		note: "an extension host that dies takes its own process down, not the window the reader is typing in",
	},

	{
		key: "ISOLATES:",

		value: "PERMISSIONS",

		note: "`Mountain` owns the file system, the terminal and the dialogs, so the capability surface is one process's",
	},

	{
		key: "SEPARATES:",

		value: "RUNTIMES",

		note: "`Rust` in the host, `Node.js` in the extension host, `Astro` and `TypeScript` (Rest-compiled) in the renderer - three toolchains that do not have to agree",
	},

	{
		key: "COSTS:",

		value: "A SERIALISED HOP",

		note: "every cross-process argument is a JSON byte array inside a protobuf field, so nothing crosses by reference",
	},

	{
		key: "COSTS:",

		value: "4194304",

		code: true,

		note: "`MAX_MESSAGE_SIZE`, in bytes (4 MB) - a payload over it fails at the envelope boundary rather than being chunked",
	},

	{
		key: "COSTS:",

		value: "30",

		code: true,

		note: "`CONNECTION_TIMEOUT`, in seconds - and the reason `Cocoon` binds its server before it connects",
	},
];

/**
 * The responsibility table: one row per capability domain.
 *
 * This is the page's reason to exist. A capability is declared once, in
 * `Common`, as an async trait; it is implemented once, in `Mountain`; and it is
 * reached by two callers that never implement it. That is a three-column fact
 * with a fourth column saying how the caller reaches it, and it is exactly the
 * shape a reader needs when they are deciding which element to open.
 *
 * The four rows whose `IMPLEMENTED BY` is not `Mountain` are the honest
 * exceptions the manual itself states: clipboard, dialog, window and process
 * operations are dispatched by `Mountain`'s native-host handlers without a
 * `Common` trait at all.
 */
export const ResponsibilityColumns: readonly MatrixColumn[] = [
	{ label: "DECLARED IN", ink: "Accent" },

	{ label: "IMPLEMENTED BY" },

	{ label: "REACHED THROUGH", ink: "MuteForeground" },
];

export const ResponsibilityRows: readonly MatrixRow[] = [
	{ label: "FileSystem", section: true },

	{
		label: "FileSystemReader",

		cells: ["`Common/Source/FileSystem`", "Mountain", "IPC"],
	},

	{
		label: "FileSystemWriter",

		cells: ["`Common/Source/FileSystem`", "Mountain", "IPC"],
	},

	{
		label: "FileWatcherProvider",

		cells: ["`Common/Source/FileSystem`", "Mountain", "IPC"],
	},

	{ label: "Configuration", section: true },

	{
		label: "ConfigurationProvider",

		cells: ["`Common/Source/Configuration`", "Mountain", "IPC"],
	},

	{
		label: "ConfigurationInspector",

		cells: ["`Common/Source/Configuration`", "Mountain", "IPC"],
	},

	{ label: "Terminal", section: true },

	{
		label: "TerminalProvider",

		cells: ["`Common/Source/Terminal`", "Mountain", "IPC"],
	},

	{ label: "Command", section: true },

	{
		label: "CommandRegistry",

		cells: ["`Common/Source/Command`", "Mountain", "IPC"],
	},

	{ label: "Document", section: true },

	{
		label: "DocumentProvider",

		cells: ["`Common/Source/Document`", "Mountain", "IPC"],
	},

	{ label: "LanguageFeature", section: true },

	{
		label: "Hover, completion, definition",

		cells: ["`Common/Source/LanguageFeature`", "Mountain", "gRPC 50051"],
	},

	{
		label: "Symbols, references, rename",

		cells: ["`Common/Source/LanguageFeature`", "Mountain", "gRPC 50051"],
	},

	{ label: "The rest of the tree", section: true },

	{
		label: "ExtensionManagement",

		cells: ["`Common/Source/ExtensionManagement`", "Mountain", "IPC"],
	},

	{
		label: "Search, Secret, Storage, SCM",

		cells: ["`Common/Source/`", "Mountain", "IPC"],
	},

	{
		label: "StatusBar, TreeView, UserInterface, Webview, CustomEditor",

		cells: ["`Common/Source/`", "Mountain", "IPC"],
	},

	{
		label: "Debug, Diagnostic, Output, Telemetry",

		cells: ["`Common/Source/`", "Mountain", "IPC"],
	},

	{ label: "No trait at all", section: true },

	{
		label: "Clipboard, dialog, window, process",

		cells: ["-", "`NativeHost/`", "IPC"],
	},
];

/**
 * The dependency roots, and the longest declared chain.
 *
 * Four elements answer `NONE` to "what do you need": the caching primitives,
 * the contract crate, the Element-agnostic export plane and the compiler
 * pipeline. The chain below them is the longest path the declared edges make -
 * six edges from the service worker to the contract crate - and it is a fact
 * about declarations, not about call order.
 */
export const RootRows: readonly LedgerRow[] = [
	{
		key: "ROOTS:",

		value: "CACHE, COMMON, EXCHANGE, REST",

		code: true,

		note: "the four elements whose `DEPENDS ON` row is `NONE`",
	},

	{
		key: "COMMON:",

		value: "5 DEPENDENTS",

		note: "Echo, Grove, Mountain, Vine and Water - the contract crate is the tree's most depended-on element",
	},

	{
		key: "MOUNTAIN:",

		value: "3 DEPENDENTS",

		note: "Air, Cocoon and Mist - every element that needs the host to be running",
	},

	{
		key: "VINE:",

		value: "2 DEPENDENTS",

		note: "Cocoon and Mountain - the two hosts that speak the contract",
	},

	{
		key: "LONGEST CHAIN:",

		value: "6 EDGES",

		code: true,

		note: "Worker → Sky → Wind → Cocoon → Mountain → Vine → Common",
	},

	{
		key: "BUILD-ONLY:",

		value: "MAINTAIN",

		code: true,

		note: "depends on `cargo` and `tauri` rather than on an element - a workspace member that never runs inside the editor",
	},

	{
		key: "UNANSWERED:",

		value: "0",

		note: "all seventeen elements carry a `DEPENDS ON` row, so no edge here is a guess",
	},
];

/**
 * The shared Substrate layer, beside the Element graph rather than inside it.
 *
 * `Land/Cargo.toml` declares 63 workspace members: 38 `Element/*` paths and 25
 * `Substrate/*` paths. Thirteen of the seventeen Elements are Rust Element
 * crates; Cocoon, Sky, Wind and Worker are TypeScript/Astro. Reactor is one of
 * the 25 Substrate crates, so it has no `DEPENDS ON` row and adds no edge to
 * the graph above. Its Mountain integration is opt-in; the build cache switch
 * is separate and on by default.
 */
export const SubstrateRows: readonly LedgerRow[] = [
	{
		key: "WORKSPACE:",

		value: "63 MEMBERS",

		code: true,

		note: "38 `Element/*` paths and 25 `Substrate/*` paths in `Land/Cargo.toml`",
	},

	{
		key: "SUBSTRATE:",

		value: "25 CRATES",

		code: true,

		note: "the domain-neutral layer beneath the Elements, including `Substrate/Reactor`",
	},

	{
		key: "REACTOR:",

		value: "OPT-IN",

		code: true,

		note: "`Substrate/Reactor` is a shared crate, not an Element; Mountain's `ReactorBackend` umbrella and its 43 leaves are off by default",
	},

	{
		key: "BUILD CACHE:",

		value: "ON BY DEFAULT",

		code: true,

		note: "`LAND_REACTOR_BUILD` is a cache/timing switch separate from the opt-in gates; it enables no Cargo feature, and `0` opts out",
	},
];

/**
 * The three ports, as the tree declares them.
 *
 * A register rather than a table because each port is one fact with one owner.
 * `DEFAULT_*_PORT` in `Server/Constants.rs` and `Default*Address` in `Library.rs`
 * are two spellings of the same three numbers, and printing both shows a reader
 * that the address is derived from the port rather than kept beside it.
 */
export const PortRows: readonly LedgerRow[] = [
	{
		key: "50051:",

		value: "MOUNTAIN SERVICE",

		code: true,

		note: "`DEFAULT_MOUNTAIN_PORT`, bound by the host; `Cocoon` and `Air` connect as clients",
	},

	{
		key: "50052:",

		value: "COCOON SERVICE",

		code: true,

		note: "`DEFAULT_COCOON_PORT`, bound by the extension host; `Mountain` connects as a client",
	},

	{
		key: "50053:",

		value: "AIR SERVICE",

		code: true,

		note: "`DEFAULT_AIR_PORT`, bound by the daemon; `Mountain` and external clients connect",
	},

	{
		key: "BINDS:",

		value: "[::1]",

		code: true,

		note: "all three default addresses are loopback - no port here is reachable off the machine",
	},

	{
		key: "BUDGET:",

		value: "100",

		code: true,

		note: "`MAX_CONNECTIONS`, exposed for the embedder to apply - `tonic` does not enforce it on its own",
	},

	{
		key: "RESOLVES:",

		value: "MIST",

		code: true,

		note: "`*.editor.land` resolves to `127.0.0.1` through the local DNS sandbox, which is why a name never leaves the machine either",
	},
];

/**
 * Where the claim can be checked.
 *
 * Four files: the manual that owns the process model and the trait tree, the
 * register that owns each element's declared dependency, the constants that own
 * the ports, and the workspace manifest that owns the member list.
 */
export const SourceTrace: Trace = {
	label: "/THE BOUNDARY",

	steps: [
		{
			index: "01",

			path: "Source/Content/doc/architecture.md",

			note: "THE PROCESS MODEL, THE TRAIT TREE AND THE IPC MATRIX",
		},

		{
			index: "02",

			path: "Source/Content/Element/Working.ts",

			note: "EACH ELEMENT'S DECLARED FORM, BOUNDARY AND DEPENDENCY",
		},

		{
			index: "03",

			path: "Land/Element/Vine/Configuration/Source/Server/Constants.rs",

			note: "THE THREE PORTS AND THE TWO LIMITS",
		},

		{
			index: "04",

			path: "Land/Cargo.toml",

			note: "THE 63 WORKSPACE MEMBERS: 38 ELEMENT PATHS, 25 SUBSTRATE PATHS",
		},
	],

	source: `${Manual}${Quad}${Working}${Quad}A DEPENDENCY HERE IS A DECLARATION, NOT A CALL GRAPH`,
};

/** The page's artifact record. */
export const Record: Hero = {
	index: "SYSTEM_01",

	claim: "BOUNDARIES, AND WHO OWNS WHAT",

	route: "/SYSTEM:BOUNDED",

	status: { state: "active", tone: "specimen" },

	seal: "Land",

	metadata: [
		{
			key: "PROCESSES:",

			value: "3",

			note: "a native host, an extension host and a renderer",
		},

		{
			key: "CROSSINGS:",

			value: "5",

			note: "two Tauri mechanisms, three gRPC ports",
		},

		{
			key: "ELEMENTS:",

			value: "17",

			note: "thirteen Rust Element crates; 63 workspace members include 25 Substrate paths",
		},

		{
			key: "ROOTS:",

			value: "4",

			note: "Cache, Common, Exchange and Rest depend on no other element",
		},

		{
			key: "DECLARED BY:",

			value: "COMMON",

			note: "every capability is a trait in one crate, implemented by one host",
		},

		{
			key: "LICENCE:",

			value: "CC0",

			links: [{ text: "CC0", href: "/License" }],
		},
	],

	relation: "LAND:",

	proposition: "READ THE BOUNDARIES",
};

/** One row of the page's rail. */
export interface RailRow {
	readonly mark?: string;

	readonly label: string;

	readonly meta?: string;

	readonly href?: string;

	readonly note?: string;
}

/** The rail: the page's four chapters as positions, each with its own count. */
export const Rail: readonly RailRow[] = [
	{
		mark: "/",

		label: "THE CROSSINGS",

		meta: String(
			CrossingRows.filter((Row) => Row.total !== true).length,
		).padStart(2, "0"),

		href: "#crossingsHeading",

		note: "The five ways a call leaves a process, and what each one costs",
	},

	{
		mark: "/",

		label: "THE RESPONSIBILITY",

		meta: String(
			ResponsibilityRows.filter((Row) => Row.section !== true).length,
		).padStart(2, "0"),

		href: "#responsibilityHeading",

		note: "Every capability, the trait that declares it and the host that implements it",
	},

	{
		mark: "/",

		label: "THE DEPENDENCY",

		meta: String(RootRows.length).padStart(2, "0"),

		href: "#dependencyHeading",

		note: "The four roots, each element's dependents, the longest chain, the one build-only element and the shared Substrate layer",
	},

	{
		mark: "/",

		label: "THE PORTS",

		meta: String(PortRows.length).padStart(2, "0"),

		href: "#portsHeading",

		note: "Three servers on loopback, and the DNS sandbox beside them",
	},
];

/**
 * The page's four movements.
 *
 * `turn`, `break`, `rest`, `beat` - four distinct rungs. The first band is
 * `flush`: the header already ends the page.
 */
export const Bands = {
	Crossings: {
		id: "crossings",

		kicker: "/THE CROSSINGS",

		interval: "turn",

		heading: "Five ways out of a process",

		standfirst:
			"Land is three processes and an optional daemon, and the boundary between them is the architecture. A call leaves one of them in exactly five ways: a Tauri command in, a Tauri event out, and protobuf over loopback to one of three servers. Two of the five have no port at all, which is the difference the table keeps rather than hides.",

		footnote: `SOURCE: ${Manual}${Quad}TWO MECHANISMS ARE IN-PROCESS AND THREE PORTS ARE LOOPBACK ONLY${Quad}A PORT COLUMN PRINTING \`NONE\` IS A PROPERTY OF THE MECHANISM`,

		tone: "flush",
	} satisfies Band,

	Responsibility: {
		id: "responsibility",

		kicker: "/THE RESPONSIBILITY",

		interval: "break",

		heading: "Declared once, implemented once, called twice",

		standfirst:
			"A capability is an async trait in `Common`, an implementation in `Mountain`, and two callers that never implement it - `Cocoon` and `Wind` reach it through IPC. That is the boundary's whole design in one sentence, and this table is the sentence one row at a time, because a reader deciding which element to open needs the row and not the paragraph.",

		footnote: `SOURCE: ${Manual}${Quad}\`COMMON\` DECLARES; \`MOUNTAIN\` IMPLEMENTS; \`COCOON\` AND \`WIND\` CALL${Quad}FOUR SURFACES REACH THE MACHINE WITH NO TRAIT AT ALL`,

		tone: "paper",
	} satisfies Band,

	Dependency: {
		id: "dependency",

		kicker: "/THE DEPENDENCY",

		interval: "rest",

		heading: "What each element says it needs",

		standfirst:
			"Every element's manual answers one question about the tree - what do you need to be here - and the answers make a graph with four roots and one very depended-on crate. It is a declaration rather than a call graph: an edge says an element needs another to exist, not that it calls it at runtime. The 25 shared Substrate crates, including the opt-in Reactor core, sit beneath the Elements and are not edges in that graph.",

		footnote: `SOURCE: ${Working}${Quad}A DECLARED EDGE IS NOT A MEASURED CALL${Quad}THE CHAIN IS SIX EDGES FROM THE SERVICE WORKER TO THE CONTRACT CRATE${Quad}SUBSTRATE IS A SHARED LAYER, NOT AN ELEMENT EDGE`,

		tone: "canvas",
	} satisfies Band,

	Ports: {
		id: "ports",

		kicker: "/THE PORTS",

		interval: "beat",

		heading: "Three servers, none of them reachable",

		standfirst:
			"Each process that answers gRPC binds one port, and all three bind loopback. A name resolves to `127.0.0.1` through the local DNS sandbox beside them, so neither a port nor a hostname on this page crosses the machine - the transport is a boundary between processes, not a network surface.",

		footnote: `SOURCE: LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS${Quad}LAND/ELEMENT/VINE/SOURCE/LIBRARY.RS${Quad}ALL THREE DEFAULT ADDRESSES ARE \`[::1]\``,

		tone: "paper",
	} satisfies Band,
} as const;

/** The page's onward register. */
export const SystemOnward = {
	rows: [
		{
			mark: "/",

			want: "THE CONTRACT AT THE SEAM",

			where: "PROTOCOL",

			href: "/Protocol",

			note: "The three services, the 13 generic RPC declarations and the envelopes that cross it.",
		},

		{
			mark: "/",

			want: "A CALL, WALKED",

			where: "WORKFLOW",

			href: "/Workflow",

			note: "Both paths across the boundary, the branches between them, and what fails.",
		},

		{
			mark: "/",

			want: "THE PROCESS MODEL IN PROSE",

			where: "ARCHITECTURE",

			href: "/Doc/architecture",

			note: "The manual that owns the trait tree this page reads.",
		},

		{
			mark: "/",

			want: "THE SEVENTEEN AS RECORDS",

			where: "ELEMENTS",

			href: "/Elements",

			note: "The wall of seventeen, filed under the five territories.",
		},

		{
			mark: "/",

			want: "THE OPT-IN EXECUTION CORE",

			where: "REACTOR",

			href: "/Doc/reactor",

			note: "The shared Substrate crate, the opt-in Mountain gates, and the limits of what was verified.",
		},
	],

	copy: {
		index: "ONWARD / 04",

		label: "/THE SEAM AND THE CALL",

		statement:
			"A boundary described is a map; a boundary crossed is a sequence. This page names the seam and the owner, and the two pages it hands over to are the contract on the seam and the call that crosses it.",

		note: `SOURCE: SOURCE/CONTENT/SYSTEM/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,

		empty: "Nothing to hand over: every destination this register would list is the page you are on.",
	},
} as const;

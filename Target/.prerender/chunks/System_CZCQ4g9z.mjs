import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
// Source/Content/System/Page.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/** The manual that owns the process model and the trait tree. */
var Manual = "SOURCE/CONTENT/DOC/ARCHITECTURE.MD";
/** The working register that owns each element's declared dependency. */
var Working = "SOURCE/CONTENT/ELEMENT/WORKING.TS";
/**
* The system's own extent.
*
* Five, and the fifth is the one a reader does not expect: the crossings are
* four, not two, because a call into `Mountain` and an event out of it are
* different mechanisms with different guarantees. `MEMBERS` is the workspace
* membership `Land/Cargo.toml` declares, and `ELEMENTS` is the sixteen gitlinks
* `Land/Element/.gitmodules` names - two different sets, which is why the
* difference between them is itself a figure a reader can check.
*/
var Measures = [
	{
		label: "PROCESSES",
		value: "3",
		provenance: Manual,
		lead: true
	},
	{
		label: "DAEMON",
		value: "1",
		unit: "OPTIONAL",
		provenance: Manual
	},
	{
		label: "CROSSINGS",
		value: "5",
		provenance: Manual
	},
	{
		label: "ELEMENTS",
		value: "16",
		provenance: "LAND/ELEMENT/.GITMODULES"
	},
	{
		label: "RUST MEMBERS",
		value: "11",
		provenance: "LAND/CARGO.TOML"
	},
	{
		label: "DEPENDENCY ROOTS",
		value: "3",
		provenance: Working
	}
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
var CrossingColumns = [
	{
		label: "MECHANISM",
		ink: "Accent"
	},
	{
		label: "PORT",
		ink: "SpinegRPCFore",
		align: "center"
	},
	{
		label: "FAR END",
		ink: "MuteForeground"
	}
];
var CrossingRows = [
	{
		label: "IN",
		cells: [
			"Tauri command",
			"NONE",
			"`Mountain`'s dispatch match"
		]
	},
	{
		label: "OUT",
		cells: [
			"Tauri event",
			"NONE",
			"`Sky`'s bridge, on a `sky://` channel"
		]
	},
	{
		label: "ACROSS",
		cells: [
			"gRPC (`Vine`)",
			"50052",
			"the extension host's server"
		]
	},
	{
		label: "ACROSS",
		cells: [
			"gRPC (`Vine`)",
			"50051",
			"the host's own server"
		]
	},
	{
		label: "ACROSS",
		cells: [
			"gRPC",
			"50053",
			"the daemon's server"
		]
	},
	{
		label: "TOTAL",
		cells: [
			"5 mechanisms",
			"3 ports",
			"5 far ends"
		],
		total: true
	}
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
var BenefitRows = [
	{
		key: "CONTAINS:",
		value: "A CRASH",
		note: "an extension host that dies takes its own process down, not the window the reader is typing in"
	},
	{
		key: "ISOLATES:",
		value: "PERMISSIONS",
		note: "`Mountain` owns the file system, the terminal and the dialogs, so the capability surface is one process's"
	},
	{
		key: "SEPARATES:",
		value: "RUNTIMES",
		note: "`Rust` in the host, `Node.js` in the extension host, `Astro` and `Effect-TS` in the renderer - three toolchains that do not have to agree"
	},
	{
		key: "COSTS:",
		value: "A SERIALISED HOP",
		note: "every cross-process argument is a JSON byte array inside a protobuf field, so nothing crosses by reference"
	},
	{
		key: "COSTS:",
		value: "4194304",
		code: true,
		note: "`MAX_MESSAGE_SIZE`, in bytes (4 MB) - a payload over it fails at the envelope boundary rather than being chunked"
	},
	{
		key: "COSTS:",
		value: "30",
		code: true,
		note: "`CONNECTION_TIMEOUT`, in seconds - and the reason `Cocoon` binds its server before it connects"
	}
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
var ResponsibilityColumns = [
	{
		label: "DECLARED IN",
		ink: "Accent"
	},
	{ label: "IMPLEMENTED BY" },
	{
		label: "REACHED THROUGH",
		ink: "MuteForeground"
	}
];
var ResponsibilityRows = [
	{
		label: "FileSystem",
		section: true
	},
	{
		label: "FileSystemReader",
		cells: [
			"`Common/Source/FileSystem`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "FileSystemWriter",
		cells: [
			"`Common/Source/FileSystem`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "FileWatcherProvider",
		cells: [
			"`Common/Source/FileSystem`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "Configuration",
		section: true
	},
	{
		label: "ConfigurationProvider",
		cells: [
			"`Common/Source/Configuration`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "ConfigurationInspector",
		cells: [
			"`Common/Source/Configuration`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "Terminal",
		section: true
	},
	{
		label: "TerminalProvider",
		cells: [
			"`Common/Source/Terminal`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "Command",
		section: true
	},
	{
		label: "CommandRegistry",
		cells: [
			"`Common/Source/Command`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "Document",
		section: true
	},
	{
		label: "DocumentProvider",
		cells: [
			"`Common/Source/Document`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "LanguageFeature",
		section: true
	},
	{
		label: "Hover, completion, definition",
		cells: [
			"`Common/Source/LanguageFeature`",
			"Mountain",
			"gRPC 50051"
		]
	},
	{
		label: "Symbols, references, rename",
		cells: [
			"`Common/Source/LanguageFeature`",
			"Mountain",
			"gRPC 50051"
		]
	},
	{
		label: "The rest of the tree",
		section: true
	},
	{
		label: "ExtensionManagement",
		cells: [
			"`Common/Source/ExtensionManagement`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "Search, Secret, Storage, SCM",
		cells: [
			"`Common/Source/`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "StatusBar, TreeView, UserInterface, Webview, CustomEditor",
		cells: [
			"`Common/Source/`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "Debug, Diagnostic, Output, Telemetry",
		cells: [
			"`Common/Source/`",
			"Mountain",
			"IPC"
		]
	},
	{
		label: "No trait at all",
		section: true
	},
	{
		label: "Clipboard, dialog, window, process",
		cells: [
			"-",
			"`NativeHost/`",
			"IPC"
		]
	}
];
/**
* The dependency roots, and the longest declared chain.
*
* Three elements answer `NONE` to "what do you need", and they are the three the
* rest of the tree is built on: the caching primitives, the contract crate and
* the compiler pipeline. The chain below them is the longest path the declared
* edges make - six edges from the service worker to the contract crate - and it
* is a fact about declarations, not about call order.
*/
var RootRows = [
	{
		key: "ROOTS:",
		value: "CACHE, COMMON, REST",
		code: true,
		note: "the three elements whose `DEPENDS ON` row is `NONE`"
	},
	{
		key: "COMMON:",
		value: "4 DEPENDENTS",
		note: "Echo, Grove, Mountain and Vine - the contract crate is the tree's most depended-on element"
	},
	{
		key: "MOUNTAIN:",
		value: "3 DEPENDENTS",
		note: "Air, Cocoon and Mist - every element that needs the host to be running"
	},
	{
		key: "VINE:",
		value: "2 DEPENDENTS",
		note: "Cocoon and Mountain - the two hosts that speak the contract"
	},
	{
		key: "LONGEST CHAIN:",
		value: "6 EDGES",
		code: true,
		note: "Worker → Sky → Wind → Cocoon → Mountain → Vine → Common"
	},
	{
		key: "BUILD-ONLY:",
		value: "MAINTAIN",
		code: true,
		note: "depends on `cargo` and `tauri` rather than on an element - a workspace member that never runs inside the editor"
	},
	{
		key: "UNANSWERED:",
		value: "0",
		note: "all sixteen elements carry a `DEPENDS ON` row, so no edge here is a guess"
	}
];
/**
* The three ports, as the tree declares them.
*
* A register rather than a table because each port is one fact with one owner.
* `DEFAULT_*_PORT` in `Server/Constants.rs` and `Default*Address` in `Library.rs`
* are two spellings of the same three numbers, and printing both shows a reader
* that the address is derived from the port rather than kept beside it.
*/
var PortRows = [
	{
		key: "50051:",
		value: "MOUNTAIN SERVICE",
		code: true,
		note: "`DEFAULT_MOUNTAIN_PORT`, bound by the host; `Cocoon` and `Air` connect as clients"
	},
	{
		key: "50052:",
		value: "COCOON SERVICE",
		code: true,
		note: "`DEFAULT_COCOON_PORT`, bound by the extension host; `Mountain` connects as a client"
	},
	{
		key: "50053:",
		value: "AIR SERVICE",
		code: true,
		note: "`DEFAULT_AIR_PORT`, bound by the daemon; `Mountain` and external clients connect"
	},
	{
		key: "BINDS:",
		value: "[::1]",
		code: true,
		note: "all three default addresses are loopback - no port here is reachable off the machine"
	},
	{
		key: "BUDGET:",
		value: "100",
		code: true,
		note: "`MAX_CONNECTIONS`, exposed for the embedder to apply - `tonic` does not enforce it on its own"
	},
	{
		key: "RESOLVES:",
		value: "MIST",
		code: true,
		note: "`*.editor.land` resolves to `127.0.0.1` through the local DNS sandbox, which is why a name never leaves the machine either"
	}
];
/**
* Where the claim can be checked.
*
* Four files: the manual that owns the process model and the trait tree, the
* register that owns each element's declared dependency, the constants that own
* the ports, and the workspace manifest that owns the member list.
*/
var SourceTrace = {
	label: "/THE BOUNDARY",
	steps: [
		{
			index: "01",
			path: "Source/Content/doc/architecture.md",
			note: "THE PROCESS MODEL, THE TRAIT TREE AND THE IPC MATRIX"
		},
		{
			index: "02",
			path: "Source/Content/Element/Working.ts",
			note: "EACH ELEMENT'S DECLARED FORM, BOUNDARY AND DEPENDENCY"
		},
		{
			index: "03",
			path: "Land/Element/Vine/Source/Server/Constants.rs",
			note: "THE THREE PORTS AND THE TWO LIMITS"
		},
		{
			index: "04",
			path: "Land/Cargo.toml",
			note: "THE ELEVEN WORKSPACE MEMBERS"
		}
	],
	source: `${Manual}${Quad}${Working}${Quad}A DEPENDENCY HERE IS A DECLARATION, NOT A CALL GRAPH`
};
/** The page's artifact record. */
var Record = {
	index: "SYSTEM_01",
	claim: "BOUNDARIES, AND WHO OWNS WHAT",
	route: "/SYSTEM:BOUNDED",
	status: {
		state: "active",
		tone: "specimen"
	},
	seal: "Land",
	metadata: [
		{
			key: "PROCESSES:",
			value: "3",
			note: "a native host, an extension host and a renderer"
		},
		{
			key: "CROSSINGS:",
			value: "5",
			note: "two Tauri mechanisms, three gRPC ports"
		},
		{
			key: "ELEMENTS:",
			value: "16",
			note: "eleven of them Rust workspace members"
		},
		{
			key: "ROOTS:",
			value: "3",
			note: "Cache, Common and Rest depend on no other element"
		},
		{
			key: "DECLARED BY:",
			value: "COMMON",
			note: "every capability is a trait in one crate, implemented by one host"
		},
		{
			key: "LICENCE:",
			value: "CC0",
			links: [{
				text: "CC0",
				href: "/License"
			}]
		}
	],
	relation: "LAND:",
	proposition: "READ THE BOUNDARIES"
};
/** The rail: the page's four chapters as positions, each with its own count. */
var Rail = [
	{
		mark: "/",
		label: "THE CROSSINGS",
		meta: String(CrossingRows.filter((Row) => Row.total !== true).length).padStart(2, "0"),
		href: "#crossingsHeading",
		note: "The five ways a call leaves a process, and what each one costs"
	},
	{
		mark: "/",
		label: "THE RESPONSIBILITY",
		meta: String(ResponsibilityRows.filter((Row) => Row.section !== true).length).padStart(2, "0"),
		href: "#responsibilityHeading",
		note: "Every capability, the trait that declares it and the host that implements it"
	},
	{
		mark: "/",
		label: "THE DEPENDENCY",
		meta: String(RootRows.length).padStart(2, "0"),
		href: "#dependencyHeading",
		note: "The three roots, each element's dependents, the longest chain and the one build-only element"
	},
	{
		mark: "/",
		label: "THE PORTS",
		meta: String(PortRows.length).padStart(2, "0"),
		href: "#portsHeading",
		note: "Three servers on loopback, and the DNS sandbox beside them"
	}
];
/**
* The page's four movements.
*
* `turn`, `break`, `rest`, `beat` - four distinct rungs. The first band is
* `flush`: the header already ends the page.
*/
var Bands = {
	Crossings: {
		id: "crossings",
		kicker: "/THE CROSSINGS",
		interval: "turn",
		heading: "Five ways out of a process",
		standfirst: "Land is three processes and an optional daemon, and the boundary between them is the architecture. A call leaves one of them in exactly five ways: a Tauri command in, a Tauri event out, and protobuf over loopback to one of three servers. Two of the five have no port at all, which is the difference the table keeps rather than hides.",
		footnote: `SOURCE: ${Manual}${Quad}TWO MECHANISMS ARE IN-PROCESS AND THREE PORTS ARE LOOPBACK ONLY${Quad}A PORT COLUMN PRINTING \`NONE\` IS A PROPERTY OF THE MECHANISM`,
		tone: "flush"
	},
	Responsibility: {
		id: "responsibility",
		kicker: "/THE RESPONSIBILITY",
		interval: "break",
		heading: "Declared once, implemented once, called twice",
		standfirst: "A capability is an async trait in `Common`, an implementation in `Mountain`, and two callers that never implement it - `Cocoon` and `Wind` reach it through IPC. That is the boundary's whole design in one sentence, and this table is the sentence one row at a time, because a reader deciding which element to open needs the row and not the paragraph.",
		footnote: `SOURCE: ${Manual}${Quad}\`COMMON\` DECLARES; \`MOUNTAIN\` IMPLEMENTS; \`COCOON\` AND \`WIND\` CALL${Quad}FOUR SURFACES REACH THE MACHINE WITH NO TRAIT AT ALL`,
		tone: "paper"
	},
	Dependency: {
		id: "dependency",
		kicker: "/THE DEPENDENCY",
		interval: "rest",
		heading: "What each element says it needs",
		standfirst: "Every element's manual answers one question about the tree - what do you need to be here - and the answers make a graph with three roots and one very depended-on crate. It is a declaration rather than a call graph: an edge says an element needs another to exist, not that it calls it at runtime.",
		footnote: `SOURCE: ${Working}${Quad}A DECLARED EDGE IS NOT A MEASURED CALL${Quad}THE CHAIN IS SIX EDGES FROM THE SERVICE WORKER TO THE CONTRACT CRATE`,
		tone: "canvas"
	},
	Ports: {
		id: "ports",
		kicker: "/THE PORTS",
		interval: "beat",
		heading: "Three servers, none of them reachable",
		standfirst: "Each process that answers gRPC binds one port, and all three bind loopback. A name resolves to `127.0.0.1` through the local DNS sandbox beside them, so neither a port nor a hostname on this page crosses the machine - the transport is a boundary between processes, not a network surface.",
		footnote: `SOURCE: LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS${Quad}LAND/ELEMENT/VINE/SOURCE/LIBRARY.RS${Quad}ALL THREE DEFAULT ADDRESSES ARE \`[::1]\``,
		tone: "paper"
	}
};
/** The page's onward register. */
var SystemOnward = {
	rows: [
		{
			mark: "/",
			want: "THE CONTRACT AT THE SEAM",
			where: "PROTOCOL",
			href: "/Protocol",
			note: "The two services, the 124 methods and the six messages that cross it."
		},
		{
			mark: "/",
			want: "A CALL, WALKED",
			where: "WORKFLOW",
			href: "/Workflow",
			note: "Both paths across the boundary, the branches between them, and what fails."
		},
		{
			mark: "/",
			want: "THE PROCESS MODEL IN PROSE",
			where: "ARCHITECTURE",
			href: "/Doc/architecture",
			note: "The manual that owns the trait tree this page reads."
		},
		{
			mark: "/",
			want: "THE SIXTEEN AS RECORDS",
			where: "ELEMENTS",
			href: "/Elements",
			note: "The wall of sixteen, filed under the five territories."
		}
	],
	copy: {
		index: "ONWARD / 04",
		label: "/THE SEAM AND THE CALL",
		statement: "A boundary described is a map; a boundary crossed is a sequence. This page names the seam and the owner, and the two pages it hands over to are the contract on the seam and the call that crosses it.",
		note: `SOURCE: SOURCE/CONTENT/SYSTEM/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	}
};
// Source/pages/System.astro
var System_exports = /* @__PURE__ */ __exportAll({
	default: () => $$System,
	file: () => $$file,
	url: () => $$url
});
var $$System = createComponent(($$result, $$props, $$slots) => {
	const MetaTitle = "System | Code Editor Land";
	const MetaDescription = "Land's boundaries: three processes and an optional daemon, five ways a call crosses between them, one capability declared once in Common and implemented once in Mountain, and three gRPC servers that all bind loopback.";
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/SYSTEM" }];
	const SystemCaption = `The ${Measures.length} extents of the system this page can count. The crossings are five, not two: a call into the host and an event out of it are different mechanisms with different guarantees, and the table under this panel keeps them apart.`;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_17",
			"label": "THE BOUNDARIES",
			"measure": "full",
			"railLabel": "The page's four chapters"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Crossings }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
				"measures": Measures,
				"label": "/THE SYSTEM",
				"caption": SystemCaption,
				"empty": "No extent is filed: every figure here is read from the manual, the workspace manifest or the working register, and none of them answered. That is a state this page cannot reach while the tree exists, and it is stated rather than drawn as an empty panel."
			})}

			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": CrossingColumns,
				"corner": "DIRECTION",
				"rows": CrossingRows,
				"caption": "SOURCE: SOURCE/CONTENT/DOC/ARCHITECTURE.MD TWO MECHANISMS ARE IN-PROCESS IPC AND CARRY NO PORT ALL THREE PORTS ARE LOOPBACK"
			})}

			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": BenefitRows,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Responsibility }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": ResponsibilityColumns,
				"corner": "CAPABILITY",
				"rows": ResponsibilityRows,
				"caption": "SOURCE: SOURCE/CONTENT/DOC/ARCHITECTURE.MD COMMON DECLARES MOUNTAIN IMPLEMENTS COCOON AND WIND CALL THROUGH IPC AND NEVER IMPLEMENT"
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Dependency }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": RootRows,
				"columns": 1
			})}

			${renderComponent($$result, "RecordTrace", $$RecordTrace, { "trace": SourceTrace })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Ports }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": PortRows,
				"columns": 1
			})}
		` })}

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "RecordHero", $$RecordHero, {
				"slot": "head",
				...Record,
				"treatment": "technical",
				"lede": "Every capability is declared once, implemented once, and reached across a seam; this page is the table that says which element owns it.",
				"action": {
					label: "OPEN THE ELEMENT DIRECTORY",
					href: "/Elements"
				},
				"reference": {
					label: "DOC/ARCHITECTURE",
					href: "/Doc/architecture"
				}
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": "THE PAGE'S CHAPTERS",
				"count": Rail.length,
				"items": Rail,
				"current": "location",
				"sticky": false
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
				"slot": "foot",
				"rows": SystemOnward.rows,
				"copy": SystemOnward.copy
			})}`
		})}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/System.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/System.astro";
var $$url = "/System";
// \0virtual:astro:page:Source/pages/System@_@astro
var page = () => System_exports;
export { page };

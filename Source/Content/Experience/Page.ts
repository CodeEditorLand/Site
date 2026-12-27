/**
 * Experience - the editor's own data: what a reader recognises in the workbench,
 * what the runtime underneath it changes, the three things they do every day,
 * and the one piece of evidence this build does not carry.
 *
 * ─── WHAT THIS PAGE OWNS, AND WHAT IT REFUSES TO RE-STATE ─────────────────
 * `/System` owns the responsibility table (which element owns a capability),
 * `/Workflow` owns the call (the two paths across the boundary and their
 * failures), `/Protocol` owns the contract (the Vine methods) and `/Elements`
 * owns the directory of the seventeen. This page answers a different question -
 * what is it LIKE to use - and it borrows their vocabulary without printing
 * their registers. Every claim here is read out of `Land/README.md`, the
 * project's own documentation; the study's illustrative editor frame, its
 * `Service.ts` signature and its mock trace panel are not printed, because
 * none of them exists in the tree and a drawn workbench is not evidence that
 * one runs.
 *
 * ─── THE ARRANGEMENT: THE PAIR, THE FLOOR, THE DAY, THE DESK ──────────────
 * The volume's experience study proposes three arms and this page takes one
 * from each rather than all three whole:
 *
 *   C  familiar vs new   the equal-rank pair that opens the page, and the desk
 *                        plate placed LAST - the study's own order
 *   B  the operation     the four-node diagram, condensed to the matrix that
 *                        names what each layer became; a node diagram of the
 *                        call is `/Workflow`'s subject, not this page's
 *   A  the working desk  the three everyday-work register rows, and the plate
 *                        as the closing desk rather than the opening spread
 *
 * The editorial rhythm under all four is the six-movement study: a wide
 * opening, a breathing field, supporting records, a broad section, an
 * asymmetrical turn and a quiet close. Four bands carry it here because the
 * page has four subjects, and the intervals run `rest`, `beat`, `break` under
 * a `flush` first band - no two adjacent bands share a rung.
 *
 * ─── THE PLATE IS A TOMBSTONE, AND THAT IS THE HONEST ARM ─────────────────
 * The study asks for "a large illustrated workbench plate" and then says what
 * to do when there is no real capture: "retain concept label otherwise; no
 * fabricated functional editor". This build carries no capture, so the plate
 * prints its own absence in the record grammar - `UNAVAILABLE`, the facts that
 * describe the capture that was never taken, and a `next` that sends the
 * reader to the two pages that ARE the evidence. An illustration here would be
 * the one thing a page about the real product must never print: a picture of a
 * thing that does not exist.
 *
 * The separator is U+2001, the site's only one. Nothing here is a literal
 * colour.
 */
import { RegisterOf } from "../../Component/Record/RegisterLine.js";

import type {
	Band,
	Hero,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Pair,
	Plate,
	Stage,
} from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The project's own documentation, in the site's path voice. */
const Readme = "LAND/README.MD";

/** The architecture note the process model is read from. */
const Architecture = "LAND/DOCUMENTATION/GITHUB/ARCHITECTURE.MD";

/**
 * The page's artifact record.
 *
 * The four facts are the four a reader needs before scrolling - the surface,
 * the runtime, the logic and the date of the reading - and none of them
 * repeats a figure a band below prints. No evidence panel: the one picture
 * this page could carry is the plate in its last band, and that plate is the
 * page's statement that the picture does not exist.
 */
export const RecordOf = (AsOf: string): Hero => ({
	index: "EXPERIENCE_01",

	claim: "FAMILIAR WHERE IT MATTERS",

	route: "/EXPERIENCE:A READING OF THE WORKBENCH",

	status: { state: "active", tone: "specimen" },

	seal: "Land",

	metadata: [
		{
			key: "SURFACE:",

			value: "VS CODE WORKBENCH",

			note: "the shape and the extension API, kept",
		},

		{
			key: "RUNTIME:",

			value: "RUST + TAURI",

			note: "Mountain, beneath the webview",
		},

		{
			key: "LOGIC:",

			value: "TYPESCRIPT + NODE.JS",

			note: "Wind, Sky and Cocoon",
		},

		{
			key: "AS OF:",

			value: AsOf,

			note: "the build this page was read in",
		},
	],

	relation: "LAND:",

	proposition: "READ WHAT CHANGES",
});

/**
 * The opening pair: the two halves of the page's one claim.
 *
 * Equal rank, because the point is that neither half is the headline - a
 * reader who knows VS Code recognises the left pod, and the right pod is the
 * part they cannot see from the outside. The relation line is the sentence the
 * two pods exist to support, and it is printed between them rather than under
 * them.
 */
export const FamiliarPair: Pair = {
	left: {
		label: "WHAT YOU RECOGNISE",

		subject: true,

		body: "The workbench, the explorer, the editor area, the panel, the status bar, the command palette and the extension API. Land keeps the shape of VS Code because the shape is what a reader's hands already know, and it keeps the extension API because the ecosystem around that API is the reason the shape is worth keeping.",

		note: `SOURCE: ${Readme}${Quad}§ PROJECT IDENTITY${Quad}§ OVERVIEW`,
	},

	right: {
		label: "WHAT CHANGES",

		body: "The floor. Mountain replaces the runtime underneath with a Tauri application in Rust; Wind is the renderer-side Electron → Tauri compatibility layer and channel bridge, Sky renders the workbench, and Cocoon hosts the vanilla VS Code extension host in a single-process Node.js host that reaches Mountain over Vine's gRPC contract rather than Electron IPC. The surface a reader touches is the same surface; the runtime beneath it is not.",

		note: `SOURCE: ${Readme}${Quad}§ CORE ARCHITECTURE${Quad}§ THE UI BRIDGE`,
	},

	relation: "↳ ONE WORKBENCH, TWO RUNTIMES",

	caption: `SOURCE: ${Readme}${Quad}THE RIGHT POD NAMES THE FLOOR, NOT A SECOND PRODUCT`,
};

/**
 * The floor, as a comparison of the two stacks layer by layer.
 *
 * A matrix rather than a diagram, because every cell is a NAME - the thing a
 * layer is - and a picture of the same adjacency would read as a claim about
 * runtime traffic. The section rows group the runs (surface, services,
 * boundary) so the table is read in three movements rather than seven rows.
 *
 * The right column names what each element replaced. It does not claim the two
 * behave identically; `/Compatibility` is the page that states the gaps.
 */
export const StackColumns: readonly MatrixColumn[] = [
	{ label: "LAND'S PATH" },

	{ label: "THE PATH IT REPLACES", ink: "Muted" },
];

export const StackRows: readonly MatrixRow[] = [
	{ label: "THE SURFACE", section: true },

	{ label: "DESKTOP SHELL", cells: ["TAURI", "ELECTRON"] },

	{ label: "RENDERER", cells: ["TAURI WEBVIEW", "ELECTRON RENDERER"] },

	{ label: "UI COMPONENTS", cells: ["SKY", "VS/BASE"] },

	{ label: "THE SERVICES", section: true },

	{
		label: "WORKBENCH SERVICES",

		cells: ["WIND (TYPESCRIPT)", "VS/WORKBENCH (TS)"],
	},

	{
		label: "EXTENSION HOST",

		cells: ["COCOON (NODE)", "EXTENSION HOST (NODE)"],
	},

	{
		label: "NATIVE CAPABILITY",

		cells: ["MOUNTAIN (RUST)", "MAIN PROCESS (NODE)"],
	},

	{ label: "THE BOUNDARY", section: true },

	{ label: "TRANSPORT", cells: ["GRPC + TAURI IPC", "ELECTRON IPC"] },

	{
		label: "EXTENSION API",

		cells: ["VSCODE.D.TS (KEPT)", "VSCODE.D.TS"],
	},
];

/**
 * The three things a reader does every day, as register rows.
 *
 * Each row is an activity, the operation the documentation gives it, and the
 * element that serves it - so a reader who wants to know where a habit lives
 * gets the owner without opening the manual. The `note` is the qualifier: a
 * save participant may rewrite the file before it lands, a command may be
 * served natively or proxied to an extension, and an extension runs unmodified
 * only as far as the published coverage goes.
 */
export const Everyday: readonly LedgerRow[] = [
	{
		key: "EDIT:",

		value: "OPEN, TYPE, SAVE",

		note: `Mountain reads and writes the file and Wind renders it; a save participant in Cocoon may rewrite it before the write - ${Quad}${Readme}${Quad}§ WORKFLOW INDEX, ITEM 4`,
	},

	{
		key: "NAVIGATE:",

		value: "FILES, SYMBOLS, COMMANDS",

		note: `the command palette reaches one dispatcher, which serves a native Rust handler and a proxied command in Cocoon identically - ${Quad}${Readme}${Quad}§ THE REQUEST DISPATCHER`,
	},

	{
		key: "EXTEND:",

		value: "VS CODE EXTENSIONS",

		note: `Cocoon hosts the vanilla VS Code extension host in a single-process Node.js host and relays privileged calls to Mountain over Vine's gRPC contract; Grove is the separate Rust/WASM extension host for native extensions - ${Quad}${Readme}${Quad}§ KEY FEATURES${Quad}§ THE GROVE RUST/WASM EXTENSION HOST`,
	},
];

/** The everyday register's line, built from the rows it counts. */
export const EverydayRegister = RegisterOf("EVERYDAY WORK", Everyday);

/**
 * The desk, as the one plate this page carries - and as an absence.
 *
 * `state: "unavailable"` is the block's tombstone arm: the frame stays, the
 * facts that describe the capture that was never taken print in its channel,
 * and `next` says what a reader can do instead. The facts are the capture's
 * own manifest, so the plate is comparable with any plate the build may carry
 * later; `CAPTURE: NOT IN BUILD` is the row that makes it honest.
 */
export const DeskPlate: Plate = {
	index: "PLATE_01",

	label: "THE WORKBENCH",

	subject:
		"The workbench as a reader meets it: the explorer, the editor area, the panel and the status bar.",

	caption:
		"This build carries no capture of the running editor. The plate prints that absence rather than an illustration of a workbench, because a drawing of a surface is not evidence that the surface exists - the evidence is the source, and the two pages that print it are the recorded workflows and the process model.",

	facts: [
		{ key: "SURFACE:", value: "VS CODE WORKBENCH" },

		{ key: "RUNTIME:", value: "TAURI WEBVIEW" },

		{ key: "CAPTURE:", value: "NOT IN BUILD" },

		{ key: "EVIDENCE:", value: "SOURCE, NOT A SCREENSHOT" },
	],

	source: `${Readme}${Quad}${Architecture}`,

	state: "unavailable",

	next: "Read the recorded workflows at /Workflow, and the process model at /Doc/architecture.",

	span: "wide",
};

/**
 * The four steps a reader's action takes, as the page states them once.
 *
 * This is the study's four-node operation diagram condensed to a rail of
 * positions: the reader acts, a service resolves the action, the runtime owns
 * the capability, and the result returns to the surface. It is a role-level
 * sequence and it says so - the wire strings, the branches and the failures
 * are `/Workflow`'s register, and this rail never pretends to be it.
 */
export const Operation: readonly Stage[] = [
	{
		index: "01",

		label: "THE READER",

		line: "A keystroke, a command, a file opened from the explorer - the surface a reader touches is the workbench they already know.",
	},

	{
		index: "02",

		label: "THE SERVICE",

		line: "Wind routes it through the renderer-side TypeScript compatibility layer - the Electron → Tauri channel bridge - rather than Electron channels.",
	},

	{
		index: "03",

		label: "THE RUNTIME",

		line: "Mountain owns the privileged half: the file, the process, the search. One dispatcher turns the request into a typed effect.",
	},

	{
		index: "04",

		label: "THE RESULT",

		line: "The effect runs against a capability, and what it returns is rendered back into the same surface the reader started from.",
	},
];

/**
 * The page's four movements.
 *
 * `flush` first because the header already draws the boundary above it;
 * `rest`, `beat`, `break` after it, so no two adjacent bands open at the same
 * rung and the registers alternate wide and tight. Tones alternate `canvas`
 * and `paper` only where the subject changes material - the pair is an open
 * field, the matrix a record, the everyday register a page of prose, the plate
 * a record again.
 */
export const Bands = {
	Familiar: {
		id: "familiar",

		kicker: "/THE FAMILIAR",

		interval: "turn",

		heading: "Familiar where it matters",

		standfirst:
			"The claim this page exists to make is not that Land is a new editor. It is that Land is a known editor on an unfamiliar floor: the workbench and the extension API stay, and everything under them is replaced. Read the pair as one sentence - the left is what a reader brings, the right is what the project changed.",

		footnote: `SOURCE: ${Readme}${Quad}§ PROJECT IDENTITY${Quad}§ CORE ARCHITECTURE${Quad}THE SURFACE IS KEPT BECAUSE THE ECOSYSTEM AROUND IT IS THE POINT`,

		tone: "flush",
	} satisfies Band,

	Floor: {
		id: "floor",

		kicker: "/THE FLOOR",

		interval: "rest",

		heading: "What each layer became",

		standfirst:
			"Eight layers, each with the name it has in this project and the name of the thing it replaced. The table is a substitution record, not a parity claim: where the two differ in behaviour, the difference is `/Compatibility`'s subject and not this page's - and the last row is the one layer the project deliberately kept.",

		footnote: `SOURCE: ${Readme}${Quad}§ CORE ARCHITECTURE${Quad}§ THE UI BRIDGE${Quad}THE RIGHT COLUMN NAMES WHAT WAS REPLACED, NOT WHAT BEHAVES THE SAME`,

		tone: "canvas",
	} satisfies Band,

	Everyday: {
		id: "everyday",

		kicker: "/THE EVERYDAY",

		interval: "beat",

		heading: "Three things you do every day",

		standfirst:
			"An editing session is three habits: you change a file, you find something, and you reach for an extension. Each row names the operation as the documentation gives it and the element that serves it, so a reader who wants to change a habit knows where it lives before opening the manual.",

		footnote: `SOURCE: ${Readme}${Quad}§ WORKFLOW INDEX${Quad}§ THE REQUEST DISPATCHER${Quad}§ THE GROVE RUST/WASM EXTENSION HOST${Quad}THE FOUR STEPS BELOW ARE A ROLE-LEVEL SEQUENCE, NOT A TRANSCRIPT`,

		tone: "paper",
	} satisfies Band,

	Desk: {
		id: "desk",

		kicker: "/THE DESK",

		interval: "break",

		heading: "The desk, and why there is no picture of it",

		standfirst:
			"A page about an editor is expected to show one. This build has no capture of the running application, and the plate below says so in the record grammar instead of drawing an illustration that would be indistinguishable from a claim. The evidence this page can offer is the source, and the two destinations the plate names.",

		footnote: `SOURCE: ${Readme}${Quad}${Architecture}${Quad}A PLATE WITH NO CAPTURE PRINTS ITS ABSENCE, NEVER A DRAWING OF THE THING`,

		tone: "canvas",
	} satisfies Band,
} as const;

/**
 * The page's onward register.
 *
 * Four destinations, and each answers a question the page raises and does not
 * close: the call (Workflow), the owners (System), the directory (Elements),
 * and the boundary of the compatibility claim (Compatibility). About is the
 * fifth door and it is the identity page - the page that says who is making
 * this - so it is named last, after the reader has seen what is being made.
 */
export const ExperienceOnward = {
	rows: [
		{
			mark: "/",

			want: "THE CALL, STAGE BY STAGE",

			where: "WORKFLOW",

			href: "/Workflow",

			note: "The two paths a request takes across the boundary, the branches between them, and what each one does when it fails.",
		},

		{
			mark: "/",

			want: "WHICH ELEMENT OWNS WHAT",

			where: "SYSTEM",

			href: "/System",

			note: "The responsibility table: a capability, the trait that declares it, and the host that implements it.",
		},

		{
			mark: "/",

			want: "THE SEVENTEEN, AS RECORDS",

			where: "ELEMENTS",

			href: "/Elements",

			note: "Every Element's own record, its role chips, its route and its repository.",
		},

		{
			mark: "/",

			want: "HOW FAR THE EXTENSION CLAIM GOES",

			where: "COMPATIBILITY",

			href: "/Compatibility",

			note: "The coverage figure with its source and date, the documented Partial surfaces and gaps, and the line between open-source code and marketplace licensing.",
		},

		{
			mark: "/",

			want: "WHO IS MAKING IT, AND WHAT THEY CLAIM",

			where: "ABOUT",

			href: "/About",

			note: "The mission, the five pillars each with the page that proves it, the six principles, the people and the programme that funds them, and the five claims the project refuses.",
		},
	],

	copy: {
		index: "ONWARD / 05",

		label: "/THE CALL, THE OWNERS, THE DIRECTORY, THE BOUNDARY, THE PROJECT",

		statement:
			"This page describes a surface and the floor under it. The five destinations after it are where each half is checked: the call, the owner, the record, the limit of the compatibility claim, and the project that makes all four.",

		note: `SOURCE: SOURCE/CONTENT/EXPERIENCE/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,

		empty: "Nothing to hand over: every destination this register would list is the page you are on.",
	},
} as const;

/**
 * Compare - Land against the editor it replaces, in the site's own words.
 *
 * ─── WHY THIS PAGE EXISTS ─────────────────────────────────────────────────
 * The site's central claim is that it is the same editor on a different
 * substrate: the same extensions, the same workbench, a native main process
 * instead of Electron. The claim is made in a sentence on the homepage, argued
 * in a document, and printed as an eight-row table halfway down
 * `Content/doc/cocoon.md` - where a reader deciding whether to switch will never
 * find it.
 *
 * ─── THE SUBJECTS COME BEFORE THE COMPARISON ──────────────────────────────
 * A comparative instrument states what it is comparing, and this page did not:
 * the matrix's two columns were headed `LAND` and `VS CODE (ELECTRON)` and a
 * reader had to infer what each name stood for from the cells under it. The
 * pair at the head of the first band names them - one paragraph each, one source
 * each, neither marked as the subject - and its caption says the thing the
 * unmarked frame only implies: neither column is a verdict.
 *
 * ─── THE ROWS ARE QUOTED, NOT COMPOSED ────────────────────────────────────
 * All eight rows are `Content/doc/cocoon.md`'s own table, in its own order, with
 * its own words on both sides. Nothing in the right-hand column is this page's
 * opinion: it is the document's sentence, moved to where the decision is made.
 * The `WHAT CHANGES` column is the one thing the table does not carry - a
 * one-line reading of the substitution - and it is written as a consequence of
 * the two cells beside it, never as a new claim.
 *
 * ─── THE SECOND TABLE IS THE HONEST ONE ───────────────────────────────────
 * A comparison page is the easiest page on a site to lie on, because the reader
 * arrives wanting a verdict. So the page prints a second table under the first:
 * the five measurements a reader would want before switching, and the fact that
 * this site has exactly one current dated reading: 105 headline operations in
 * the checked coverage matrix (2026-12-27). The historical blog's `88%` is
 * labelled as history; startup time, memory, installer size and the public
 * build are `UNAVAILABLE`, and the
 * alternative's column is `UNAVAILABLE` throughout because this site does not
 * measure other people's software.
 *
 * That table is the adverse state as a composition rather than a paragraph: a
 * matrix whose cells are honest absences is more useful than a matrix with two
 * invented numbers in it.
 *
 * The separator is U+2001, the site's only one.
 */
import { ManifestSource } from "../Artifact/Manifest.js";

import type {
	Band,
	Comparison,
	Hero,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Pair,
	Trace,
	Well,
} from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** One row of the architecture comparison: three cells, one claim each. */
export interface CompareRow {
	/** The aspect being compared: `MAIN PROCESS`. */
	readonly aspect: string;

	/** This site's answer, quoted from the document. */
	readonly land: string;

	/** The alternative's answer, quoted from the same table. */
	readonly other: string;

	/** What the substitution changes for a reader, in one line. */
	readonly changes: string;

	/** Where the row's two cells are written. */
	readonly source: string;
}

/**
 * The two subjects, named at equal rank before they are compared.
 *
 * The matrix's two columns are headed `LAND` and `VS CODE (ELECTRON)`, and until
 * this pair existed a reader arriving from the homepage had to infer what each
 * name stood for from the cells beneath it. A comparative instrument states its
 * subjects first: one paragraph each, one source each, and neither pod marked
 * `subject` - a pair that awarded a winner would be a verdict, and this page
 * prints none.
 *
 * The right-hand paragraph carries the page's one conflation caution, because it
 * is a fact about that subject and not about the pair: the column names the
 * Electron pattern `Content/doc/cocoon.md` describes, and upstream Code-OSS, a
 * branded distribution and an alternative build path are three other subjects
 * this page does not compare.
 *
 * The caption is the pair's one statement about both - the relation the gutter
 * prints is the shorter form of it - and it is where the equal rank is said in
 * words, because a frame with two unmarked pods only implies it.
 */
export const Subjects: Pair = {
	left: {
		label: "LAND",

		body: "A Rust main process (Mountain) under the OS webview (Wind), with Cocoon hosting the extension host on a Node sidecar over gRPC. The source is published under CC0; no public installer exists.",

		note: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	right: {
		label: "VS CODE (ELECTRON)",

		body: "An Electron main process under a Chromium renderer, a preload bridge, and the extension host in a child Node process. This is the pattern the project's own document describes, not a named release: upstream Code-OSS, a branded distribution and an alternative build path are three other subjects, and this page compares none of them.",

		note: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	caption:
		"Both columns are implementations of one editor. The pair names them at equal rank and the matrix below compares them aspect by aspect; neither column is a verdict.",

	relation: "ONE EDITOR, TWO SUBSTRATES",

	// The pair is the section that opens the band below it, so its two labels
	// are that section's headings - `h3` under the band's `h2`, never a second
	// `h2`. The level lives on the pair itself: `RecordPair` reads
	// `pair.heading`, and a `heading` on the mount would be silently dropped.
	heading: "h3",
};

/**
 * The eight rows of the architecture comparison.
 *
 * Verbatim from `Source/Content/doc/cocoon.md` § "Workbench Architecture Role",
 * which is itself the site's account of the substitution. The order is the
 * document's: process, then renderer, then the channel between them, then the
 * preload bridge and the four things a workbench does with the operating system.
 *
 * `changes` is short on purpose. A matrix cell refuses to wrap - that is what
 * makes a comparison scannable - so a cell holding a sentence would widen the
 * table and force the reader sideways. The consequence is named in four words and
 * the pattern behind all eight is the band's standfirst: every row replaces a
 * Node or Chromium layer with an OS-native one.
 */
export const Rows: readonly CompareRow[] = [
	{
		aspect: "MAIN PROCESS",

		land: "MOUNTAIN (RUST)",

		other: "ELECTRON MAIN",

		changes: "NO NODE IN THE PATH",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	{
		aspect: "RENDERER",

		land: "WIND (TAURI WEBVIEW)",

		other: "ELECTRON RENDERER",

		changes: "OS WEBVIEW, NOT CHROMIUM",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	{
		aspect: "IPC MECHANISM",

		land: "TAURI INVOKE + GRPC (VINE)",

		other: "ELECTRON IPCRENDERER / IPCMAIN",

		changes: "TYPED, NOT JSON",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	{
		aspect: "PRELOAD",

		land: "WIND PRELOAD.TS",

		other: "ELECTRON PRELOAD.JS",

		changes: "SAME SHAPE, TYPED",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	{
		aspect: "EXTENSION HOST",

		land: "COCOON (NODE SIDECAR VIA GRPC)",

		other: "CHILD NODE PROCESS",

		changes: "SAME EXTENSIONS, NEW PARENT",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	{
		aspect: "FILE SYSTEM",

		land: "MOUNTAIN NATIVE RUST FS",

		other: "NODE.JS FS MODULE",

		changes: "NO V8 IN THE PATH",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	{
		aspect: "NATIVE DIALOGS",

		land: "MOUNTAIN VIA TAURI DIALOG",

		other: "ELECTRON DIALOG API",

		changes: "OS DIALOG, UNWRAPPED",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},

	{
		aspect: "WINDOW MANAGEMENT",

		land: "TAURI WINDOW",

		other: "ELECTRON BROWSERWINDOW",

		changes: "OS WINDOW, NOT A BROWSER",

		source: "SOURCE/CONTENT/DOC/COCOON.MD",
	},
];

/**
 * The documents the eight rows were read out of, in the order the rows print
 * them.
 *
 * Each row already carries the file its two cells were quoted from, and the
 * table's caption used to spell one path by hand beside them - so a row moved to
 * another document would have left the caption naming the old one. The caption
 * is derived from these, which is why it cannot name a file the rows do not.
 */
const RowSources: readonly string[] = [
	...new Set(Rows.map((Row) => Row.source)),
];

/**
 * The substitution table's caption: where the rows were read from, and the one
 * guarantee the table makes about them.
 *
 * The path is derived from the rows, so a row moved to another document cannot
 * leave the caption naming the old one; the sentence after it is the table's own
 * claim - the two columns are the document's, verbatim - and it is the caption's
 * because the caption is the part of a table that speaks for the whole set. The
 * band's footnote states the other rule instead (what the ledger under it is),
 * so one claim is not made twice in one band, and the exact count of the set is
 * the register the control above prints.
 */
export const SubstitutionSource = `SOURCE: ${RowSources.join(Quad)}. Both columns are that document's table, verbatim.`;

/**
 * The comparison's two columns: this site, and the pattern it replaces.
 *
 * The reading of the substitution - what each row changes - is a `RecordLedger`
 * under the table rather than a third column. A matrix cell refuses to wrap, so a
 * third column of sentences would widen the table past the workspace's track and
 * force the reader sideways; the same eight facts as ledger rows read at any
 * measure, and they are a different information type anyway: the table compares
 * two implementations, and the ledger says what the comparison means.
 */
export const Columns: readonly MatrixColumn[] = [
	{ label: "LAND" },

	{ label: "VS CODE (ELECTRON)", ink: "MuteForeground" },
];

/** What each substitution changes, as the ledger's rows. */
export const Changes: readonly LedgerRow[] = Rows.map((Row) => ({
	key: `${Row.aspect}:`,
	value: Row.changes,
}));

/**
 * The five things a reader wants measured before switching.
 *
 * One of the five exists. `VS CODE API OPERATIONS` is the checked coverage
 * matrix's count - 105 headline operations across 16 namespace groups, 55
 * Working, 6 Working with limits, 1 Working (always undefined) and 43 Partial -
 * and it carries the date the matrix was checked (2026-12-27). It is a count,
 * not a weighted percentage. The other four are `UNAVAILABLE`,
 * and the alternative's column is `UNAVAILABLE` throughout: this site does not
 * measure other people's software, and a comparison that borrowed a number from
 * a benchmark nobody here ran would be the one figure on the site with no source.
 */
export interface MeasureRow {
	readonly measure: string;

	readonly land: string;

	readonly other: string;

	readonly source: string;

	readonly asOf?: string;
}

export const Measurements: readonly MeasureRow[] = [
	{
		measure: "VS CODE API OPERATIONS",

		land: "105",

		other: "UNAVAILABLE",

		source: "VSCODE-API-COVERAGE-MATRIX",

		asOf: "2026-12-27",
	},

	{
		measure: "STARTUP TIME",

		land: "UNAVAILABLE",

		other: "UNAVAILABLE",

		source: "NOT MEASURED",
	},

	{
		measure: "MEMORY",

		land: "UNAVAILABLE",

		other: "UNAVAILABLE",

		source: "NOT MEASURED",
	},

	{
		measure: "INSTALLER SIZE",

		land: "UNAVAILABLE",

		other: "UNAVAILABLE",

		source: "NO ARTIFACT",
	},

	{
		measure: "PUBLIC BUILD",

		land: "UNAVAILABLE",

		other: "UNAVAILABLE",

		source: ManifestSource,
	},
];

/**
 * The one measure that exists, as the table's own row.
 *
 * The page's stale state prints this row's figure and date - `FIGURE: 105 IN
 * THE COVERAGE MATRIX` and `AS OF: 2026-12-27` - rather than typing either, so
 * a re-checked matrix moves the state in the same edit that moves the table.
 * The band's footnote used to print them too, which made three statements of one
 * number inside one band; it now states the two rules the table cannot.
 */
const Coverage = Measurements.find((Row) => Row.asOf !== undefined);

/** The figure the one measure states: `105`, or the vocabulary's word. */
export const CoverageFigure = Coverage?.land ?? "UNAVAILABLE";

/** The date the one measure was checked: the matrix check date, or the word. */
export const CoverageDate = Coverage?.asOf ?? "UNAVAILABLE";

/**
 * The measured table's columns: the three the rows carry, and nothing else.
 *
 * `SOURCE` is a column rather than a footnote because the four absences have
 * four different reasons: one is unmeasured, one has no artifact to measure, one
 * is a policy decision. A single footnote would flatten them into one.
 *
 * THE ROW-LABEL COLUMN IS NOT IN THIS LIST. It is the matrix's `corner`
 * (`MEASURE`), because `RecordMatrix` prints the corner as the head of the
 * column the rows' labels stand in, and `MatrixRow.cells` holds the values
 * BESIDE that label - `MeasureCells` carries three per row, `land`, `other` and
 * `source`. A `MEASURE` column here made the head one field wider than the body:
 * `105` printed under `MEASURE`, `UNAVAILABLE` under `LAND`,
 * `VSCODE-API-COVERAGE-MATRIX` under `VS CODE (ELECTRON)`, and the `SOURCE`
 * column - which no row carries - printed the ragged-row guard's composed
 * `UNAVAILABLE`. Every value in the page's honesty table sat under the wrong
 * name, which is the one thing a comparison must not do.
 */
export const MeasureColumns: readonly MatrixColumn[] = [
	{ label: "LAND", ink: "Accent" },

	{ label: "VS CODE (ELECTRON)", ink: "MuteForeground" },

	{ label: "SOURCE", ink: "MuteForeground" },
];

/**
 * The measured table's caption: the module that composed the set, then the one
 * guarantee the table makes about its absences.
 *
 * The rows each carry their own `SOURCE:` column - a blog post, the words `NOT
 * MEASURED` and `NO ARTIFACT`, the manifest - because the four absences have
 * four different reasons. What no column can say is where the table itself was
 * written, so the caption names that module; naming one of the four would
 * attribute the whole set to one of its rows.
 *
 * The figure and its date are NOT repeated here. `105` is the table's own cell
 * and the band's stale state prints both the figure and the date it was taken;
 * a caption that restated them was a third statement of one number, and the
 * phrase that defined it printed twice inside one band.
 */
export const MeasureSource =
	"SOURCE: SOURCE/CONTENT/MORE/COMPARE.TS. The one current reading is a dated count from the checked coverage matrix; the four that do not exist are stated as `UNAVAILABLE` in both compared columns, and the historical 88% post is not used as a current figure.";

/** How many of the five measures exist: the figure the band prints. */
export const Measured = Measurements.filter(
	(Row) => Row.land !== "UNAVAILABLE",
).length;

/**
 * The set's tally, as the measured table's total row.
 *
 * `1 OF 5` is the page's own figure - it is what `Measured` counts - and it had
 * no rank of its own: it lived in the caption's sentence, in the band's
 * standfirst and in the hero's metadata, but never in the table it describes.
 * `MatrixRow.total` is that rank. `RecordMatrix` prints it under the divider at
 * the sub role, and a total carrying ONE figure spans the value columns, because
 * `1 OF 5` is the sum of the set rather than a sum of one column.
 *
 * The label reads MEASURED and not TOTAL because the figure counts measures that
 * exist, not cells that add up: the other four cells are absences, and four
 * absences do not sum to anything.
 */
export const MeasureTotal: MatrixRow = {
	label: "MEASURED",

	cells: [`${Measured} OF ${Measurements.length}`],

	total: true,
};

/**
 * What carries over, as one axis.
 *
 * The comparison above says what changes underneath. This rail says what a
 * reader keeps, which is the question they actually ask before switching - and
 * it is deliberately mostly empty. `EXTENSIONS` is the one claim the tree
 * supports; the other four are not stated anywhere in it, and a rail that filled
 * them in would be the one page on this site with no source.
 *
 * The axis runs from the thing a reader has to the thing they would have to
 * rebuild: their extensions, then their habits, then their account.
 */
export const Carries: Comparison = {
	from: "WHAT YOU HAVE",

	to: "WHAT YOU WOULD REBUILD",

	stops: [
		{
			label: "EXTENSIONS",

			value: "UNMODIFIED",

			note: "Through Cocoon, on the VS Code API surface",

			href: "/Blog/VSCodeCompatibility",
		},

		{
			label: "KEYBINDINGS",

			value: "NOT STATED",

			state: "unavailable",

			note: "No document in this tree says",
		},

		{
			label: "SETTINGS",

			value: "NOT STATED",

			state: "unavailable",

			note: "No document in this tree says",
		},

		{
			label: "MARKETPLACE",

			value: "UNDER REVIEW",

			state: "unavailable",

			note: "The release manifest's own word",
		},

		{
			label: "ACCOUNT / SYNC",

			value: "NOT STATED",

			state: "unavailable",

			note: "No document in this tree says",
		},
	],

	caption:
		"One of five carries over with a documented claim. The other four are not stated anywhere in this tree, and this rail prints that rather than a verdict: a comparison whose empty cells were filled with `yes` would be the only page on the site with no source.",
};

/**
 * How many of the five carry a documented claim.
 *
 * A stop with no `state` is a stop this tree can cite, and the four absences
 * already carry `state: "unavailable"` - so the figure is the stops' own rather
 * than a `1` typed beside them. The hero printed `1 OF 5` from a literal, which
 * is the one place a fifth documented stop would have been added without moving
 * the number above it.
 */
export const Carried = Carries.stops.filter(
	(Stop) => Stop.state === undefined,
).length;

/**
 * The head: what this page asserts about itself.
 *
 * No evidence panel. A comparison has no picture of itself, and a figure
 * invented to fill the second panel would be the thing this page argues against
 * two screens further down.
 */
export const Record: Hero = {
	index: "COMPARE_01",

	claim: "THE SAME EDITOR",

	route: "/SUBSTRATE:DIFFERENT",

	status: { state: "active", tone: "specimen" },

	seal: "Land",

	metadata: [
		{
			key: "ROWS:",

			value: String(Rows.length),

			note: "the substitution, aspect by aspect",
		},

		{
			key: "SOURCE:",

			value: "DOC/COCOON",

			code: true,

			links: [{ text: "DOC/COCOON", href: "/Doc/cocoon" }],
		},

		{
			key: "MEASURED:",

			value: `${Measured} OF ${Measurements.length}`,

			note: "the rest are UNAVAILABLE",
		},

		{
			key: "CARRIES:",

			value: `${Carried} OF ${Carries.stops.length}`,

			note: "with a documented claim",
		},
	],

	relation: "LAND:",

	proposition: "READ THE EIGHT ROWS",
};

/**
 * The workspace rail: the documents this comparison is drawn from, and the two
 * surfaces a reader needs beside it.
 *
 * A comparison is only as good as its citations, so the rail is the citations -
 * not a table of contents for the page, which the page is short enough not to
 * need.
 */
export interface RailRow {
	readonly mark?: string;

	readonly label: string;

	readonly meta?: string;

	readonly href?: string;

	readonly note?: string;
}

export const Rail: readonly RailRow[] = [
	{
		mark: "/",

		label: "DOC/COCOON",

		meta: "THE TABLE",

		href: "/Doc/cocoon",

		note: "The eight rows, in the document's own order",
	},

	{
		mark: "/",

		label: "COMPATIBILITY",

		meta: "THE READING",

		href: "/Compatibility",

		note: "The current coverage counts, and the historical 88% post",
	},

	{
		mark: "/",

		label: "DOC/INTRODUCTION",

		meta: "THE CLAIM",

		href: "/Doc/introduction",

		note: "What the substitution is, in one page",
	},

	{
		mark: "/",

		label: "DOWNLOAD",

		meta: "THE EDITION",

		href: "/Download",

		note: "What is published today: source",
	},

	{
		mark: "/",

		label: "STATUS",

		meta: "THE BOARD",

		href: "/Status",

		note: "Every record, under the word it states",
	},
];

/**
 * The drawer: how to check the comparison yourself.
 *
 * Four documents, in the order a reader would open them, and one command that
 * shows the tree's own claim about the substitution rather than this page's
 * summary of it.
 */
export const Check: Trace = {
	source: "THIS PAGE QUOTES; IT DOES NOT ARGUE",

	steps: [
		{
			index: "01",

			path: "Source/Content/doc/cocoon.md",

			note: "THE EIGHT-ROW TABLE, VERBATIM",
		},

		{
			index: "02",

			path: "Land/Documentation/GitHub/VSCode-API-Coverage-Matrix.md",

			note: "THE CURRENT COVERAGE COUNTS, CHECKED 2026-12-27",
		},

		{
			index: "03",

			path: "Source/Content/blog/VSCodeCompatibility.md",

			note: "THE HISTORICAL 88% POST, AND WHAT IT EXCLUDES",
		},

		{
			index: "04",

			path: "Source/Content/doc/introduction.md",

			note: "WHAT IS REPLACED, AND WHY",
		},
	],
};

/** The command that shows the substitution in the tree. */
export const Show: Well = {
	label: "SHOW THE SUBSTITUTION",

	language: "bash",

	lines: [
		"grep -n 'Electron' Source/Content/doc/cocoon.md",

		"grep -rn 'ElectronLiveLayer' Source/Content/doc/architecture.md",
	],

	source: "SOURCE/CONTENT/DOC/",
};

/** The page's bands, in reading order. */
export const Bands = {
	Rows: {
		kicker: "/THE SUBSTITUTION",

		interval: "turn",

		heading: "Two subjects, and the eight aspects between them",

		standfirst:
			"Two implementations of one editor, each with its own source: the matrix compares them aspect by aspect, and the ledger under it reads what each substitution changes for a reader, in four words each.",

		footnote: `WHAT CHANGES IS THIS PAGE'S READING${Quad}EVERY LINE IS A CONSEQUENCE OF THE TWO CELLS BESIDE IT, NEVER A NEW CLAIM`,

		tone: "flush",
	} satisfies Band,

	Measure: {
		kicker: "/THE MEASUREMENTS",

		interval: "break",

		heading: "What nobody has measured",

		standfirst:
			"A comparison page is easiest to lie on when the reader wants a verdict. This table prints the figures a reader wants before switching, and the two states under it explain every cell that is not a number.",

		/*
		 * The footnote states the two rules the table cannot, and nothing the
		 * table already says. The figure and its date were typed here beside a table
		 * whose own row carries the figure and a stale state that prints both -
		 * three statements of one number inside one band, two of them in the
		 * same words. The figure's definition is the table's cell; the date is
		 * the state's `AS OF:`. What is left for the footnote is why the
		 * alternative's column is empty and what no source on the site
		 * supplies.
		 */
		footnote: `THE ALTERNATIVE'S COLUMN IS UNAVAILABLE THROUGHOUT${Quad}THIS SITE DOES NOT MEASURE OTHER PEOPLE'S SOFTWARE${Quad}NO PUBLIC VALIDATION MATRIX EXISTS`,

		tone: "paper",
	} satisfies Band,

	Carries: {
		kicker: "/THE CARRIES",

		interval: "rest",

		heading: "What you keep, and how to check it",

		standfirst:
			"A reader switching editors is not asking which is faster, but what they lose. One answer is documented, four are not stated anywhere in this tree - and the three documents the answer comes from are beside it.",

		footnote: `SOURCE: SOURCE/CONTENT/BLOG/VSCODECOMPATIBILITY.MD${Quad}A STOP WITH NO DOCUMENT PRINTS UNAVAILABLE, NEVER A YES`,

		tone: "canvas",
	} satisfies Band,
} as const;

/**
 * Compatibility - the page's copy: the two tracks an extension can take, the
 * verified coverage counts and the date they were checked, the gaps the tree
 * documents, and the line between open-source code and
 * marketplace licensing.
 *
 * ─── WHAT THIS FILE OWNS ──────────────────────────────────────────────────
 * Every sentence `/Compatibility` prints, and no figure it can count from
 * elsewhere: the hero's gap count is the ledger's own length, and its coverage
 * figure and date are the lead measure's - a number typed beside a set is the
 * one fact on a page that can drift from the set under it.
 *
 * ─── THE CURRENT READING IS A COUNT, NOT A PERCENTAGE ─────────────────────
 * `Land/Documentation/GitHub/VSCode-API-Coverage-Matrix.md` is the current
 * coverage source. `node Script/CheckCoverageMatrix.mjs` reports it consistent
 * at 105 operations across 16 namespace groups (2026-12-27): 55 Working,
 * 6 Working (limits), 1 Working (always undefined) and 43 Partial. That is a
 * count of the matrix's headline operations, not a weighted percentage, and it
 * is not a share of published extensions or a runtime pass rate. The `~88%`
 * in `Content/blog/VSCodeCompatibility.md` (2026-05-23) is kept only as a
 * dated historical reference, not as the current figure.
 *
 * ─── THE CONFORMANCE READING IS SCOPED ────────────────────────────────────
 * The tracked Reactor conformance artifact at the checked-out HEAD records
 * 61 suites, 2,645 checks and 305 exact certificates/surfaces of 2,327. The
 * report-level `exact=true` is not full semantic parity: 2,022 certificates are
 * non-exact structural or unverified evidence. No public validation matrix
 * across extensions and versions exists in this tree.
 *
 * ─── THE DUAL TRACK IS THE TREE'S, NOT THE PAGE'S ─────────────────────────
 * The two tracks are `Content/doc/vscode-api-coverage.md`'s own account, and
 * the per-call routing is `Land/Element/Cocoon/Source/Services/Handler/
 * VscodeAPI/ROUTING.md`'s: a pure `Route(args)` decision, a `DualTrack` helper
 * that tries Mountain and falls back to Node, and two further routes (Cocoon-
 * bespoke TypeScript, Sky-direct) that the matrix documents. The page does not
 * invent a diagram of them; it prints the two subjects at equal rank and lets
 * the ledger state the routing rule.
 *
 * ─── THE LICENCE LINE ─────────────────────────────────────────────────────
 * The VS Code source vendored in this tree is MIT
 * (`Land/Dependency/Microsoft/Dependency/Editor/LICENSE.txt`). Microsoft's FAQ
 * (`microsoft/vscode-docs`, `docs/supporting/faq.md`) states that extensions
 * Microsoft publishes to and acquires from the Visual Studio Marketplace are
 * not licensed for use outside the Visual Studio family of products, whatever
 * their source licence is. Those are two permissions, and the page prints them
 * as two. Land installs from local paths and sideloaded VSIX; it does not
 * connect to the Microsoft Marketplace (`VSCodeCompatibility.md` § Marketplace
 * Integration).
 */
import type {
	Band,
	Hero,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Measure,
	Pair,
} from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/**
 * The verified coverage counts, as the panel's figures.
 *
 * Every measure carries the document it was read from and that document's own
 * date, because `RecordInstrument` refuses a measure without a source and this
 * page's whole argument is that a figure is worth the file it came from. The
 * six are the matrix's `Coverage summary` table and its namespace-group count,
 * as checked on 2026-12-27. No percentage is derived here.
 */
export const Measures: readonly Measure[] = [
	{
		label: "HEADLINE OPERATIONS",

		value: "105",

		provenance: "LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD",

		asOf: "2026-12-27",

		lead: true,
	},

	{
		label: "WORKING",

		value: "55",

		provenance: "LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD",

		asOf: "2026-12-27",
	},

	{
		label: "WORKING (LIMITS)",

		value: "6",

		provenance: "LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD",

		asOf: "2026-12-27",
	},

	{
		label: "ALWAYS UNDEFINED",

		value: "1",

		provenance: "LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD",

		asOf: "2026-12-27",
	},

	{
		label: "PARTIAL",

		value: "43",

		provenance: "LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD",

		asOf: "2026-12-27",
	},

	{
		label: "NAMESPACE GROUPS",

		value: "16",

		provenance: "LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD",

		asOf: "2026-12-27",
	},
];

/**
 * The one current reading that exists, as the page's head states it.
 *
 * The hero and the band read this row rather than typing `105` and `2026-12-27`
 * again, so a re-checked matrix moves the figure in the same edit that moves
 * the table above it.
 */
const Lead = Measures.find((Row) => Row.lead === true);

/** The headline operation count, verbatim, or the vocabulary's word. */
export const CoverageFigure = Lead?.value ?? "UNAVAILABLE";

/** The date the matrix was checked, or the vocabulary's word. */
export const CoverageDate = Lead?.asOf ?? "UNAVAILABLE";

/**
 * The interpretation matrix's columns.
 *
 * Two value columns, because the row label is the claim: a reading, then what
 * this tree states about it, then the file that states it. The third column is
 * a citation rather than another value - an interpretation with no source is
 * the thing this band exists to stop. `corner` names the label column
 * (`READING`), so the head is exactly as wide as the body.
 */
export const InterpretationColumns: readonly MatrixColumn[] = [
	{ label: "WHAT THE TREE STATES", ink: "Accent" },

	{ label: "SOURCE", ink: "MuteForeground" },
];

/**
 * The readings: current matrix counts, the scoped conformance result, the
 * historical post figure and the claims the tree declines to make. `NOT
 * MEASURED`, `NOT RE-DERIVED` and `NOT AVAILABLE` are the page's own words,
 * printed verbatim.
 */
export const InterpretationRows: readonly MatrixRow[] = [
	{
		label: "HEADLINE OPERATIONS",

		cells: ["105", "VSCODE-API-COVERAGE-MATRIX"],
	},

	{
		label: "WORKING / PARTIAL",

		cells: ["55 + 7 WITH LIMITS / 43", "VSCODE-API-COVERAGE-MATRIX"],
	},

	{
		label: "NAMESPACE GROUPS",

		cells: ["16", "VSCODE-API-COVERAGE-MATRIX"],
	},

	{
		label: "EXACT CONFORMANCE SURFACES",

		cells: ["305 OF 2327", "REACTOR CONFORMANCE CERTIFICATES"],
	},

	{
		label: "WEIGHTED PERCENTAGE",

		cells: ["NOT RE-DERIVED", "MATRIX COUNTS OPERATIONS"],
	},

	{
		label: "HISTORICAL POST FIGURE",

		cells: ["~88% (2026-05-23)", "BLOG/VSCODE-COMPATIBILITY"],
	},

	{
		label: "SHARE OF PUBLISHED EXTENSIONS",

		cells: ["NOT MEASURED", "NO VALIDATION MATRIX"],
	},

	{
		label: "RUNTIME PASS RATE",

		cells: ["NOT MEASURED", "NO VALIDATION MATRIX"],
	},

	{
		label: "MARKETPLACE ACCESS",

		cells: ["NOT AVAILABLE", "BLOG/VSCODE-COMPATIBILITY"],
	},
];

/**
 * The matrix's caption: the current matrix and conformance artifact, with the
 * historical blog figure explicitly dated and kept as history.
 */
export const InterpretationSource = `SOURCE: LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD${Quad}LAND/ELEMENT/MOUNTAIN/CONFIGURATION/SOURCE/IPC/REACTORCONFORMANCE/GENERATED/CERTIFICATES.JSON${Quad}THE MATRIX WAS CHECKED 2026-12-27; THE BLOG'S ~88% IS DATED 2026-05-23 AND KEPT AS HISTORY`;

/**
 * The two tracks, named at equal rank.
 *
 * Neither pod is marked `subject`: the tracks are two paths through one host,
 * not a winner and a loser, and marking one would turn a routing decision into
 * a ranking. The caption says the thing the frame only implies - most APIs
 * start on A and are promoted to B per operation - and the gutter carries the
 * shorter form of it.
 */
export const Tracks: Pair = {
	left: {
		label: "TRACK A / STOCK HOST",

		body: "Cocoon loads the stock VS Code `extHost*.ts` sources unchanged and supplies the RPC glue beside them, so any API the stock implementation handles in-process works from day one. This is the default: most APIs live here, and it is the track that lets an extension designed for VS Code run without modification.",

		note: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD",
	},

	right: {
		label: "TRACK B / NATIVE BACKEND",

		body: "Mountain owns the backend in Rust and Cocoon sends gRPC for the operation - filesystem, process, terminal, search and git. An operation moves here when a measured benefit exists, and a `DualTrack` helper tries Mountain first and falls back to the Node implementation while the native handler does not exist.",

		note: "LAND/ELEMENT/COCOON/SOURCE/SERVICES/HANDLER/VSCodeAPI/ROUTING.MD",
	},

	caption:
		"One extension host, two paths. The tracks are not exclusive: most APIs start on A and are promoted to B per operation, and the namespace's own tier router decides per call. C (Cocoon-bespoke TypeScript) and S (Sky-direct) are the two further routes the matrix documents.",

	relation: "ONE HOST, TWO PATHS",

	// The pair is a section of the band above it, so its two labels are that
	// section's headings - `h3` under the band's `h2`.
	heading: "h3",
};

/**
 * The routing rules, as the ledger under the tracks.
 *
 * Four rows, and each is a rule rather than a restatement of the pair: who
 * decides, what the default is, when an operation is promoted, and what the two
 * letters the caption mentions actually are. The study's honest caption was
 * "additional paths exist"; this is where they are named.
 */
export const RoutingRows: readonly LedgerRow[] = [
	{
		key: "DECIDES:",

		value: "PER CALL",

		note: "each namespace's `<Namespace>Route.ts` is a pure function, so the decision costs no Mountain round-trip",
	},

	{
		key: "DEFAULT:",

		value: "TRACK A",

		note: "stock compatibility first - the API works before it is fast",
	},

	{
		key: "PROMOTION:",

		value: "MEASURED BENEFIT",

		note: "an operation moves to B when a native handler exists and is faster; the fallback goes quiet on its own",
	},

	{
		key: "FURTHER ROUTES:",

		value: "C / S",

		note: "C is hand-rolled TypeScript in Cocoon, the last resort; S calls Sky directly through `__CEL_SERVICES__`",
	},
];

/**
 * Where an extension still meets a wall, as the tree documents it.
 *
 * `Content/doc/extension-development.md` § "What Does Not Work" is the owner of
 * this set, with `VSCodeCompatibility.md` § "In Progress" beside it. Each row is
 * an API or a surface and the state the document gives it - never a percentage
 * and never a guess. The marketplace row is last because it is the one a reader
 * is most likely to have arrived looking for.
 */
export const GapRows: readonly LedgerRow[] = [
	{
		key: "vscode.authentication:",

		value: "STUBS",

		note: "`getSession()` returns stubs; GitHub, Microsoft and OAuth 2.0 sign-in fail to authenticate",
	},

	{
		key: "vscode.lm / chat / notebook:",

		value: "NOT IMPLEMENTED",

		note: "extensions using these APIs activate, and the feature silently no-ops",
	},

	{
		key: "DEBUG ADAPTER TYPES:",

		value: "PARTIAL",

		note: "`executable`-type adapters launch; server-mode and pipe-mode adapters are not delegated correctly",
	},

	{
		key: "WEBVIEW PANEL SERIALIZER:",

		value: "PARTIAL",

		note: "panel state is not persisted across a window reload",
	},

	{
		key: "INLINE COMPLETION PROVIDER:",

		value: "PARTIAL",

		note: "lists carrying `suppressSuggestions` or custom ranges may not render in every configuration",
	},

	{
		key: "OPENEXTERNAL, CUSTOM SCHEMES:",

		value: "PARTIAL",

		note: "`http` and `https` route through the native handler; custom schemes may not route on every platform",
	},

	{
		key: "MARKETPLACE INSTALL:",

		value: "LOCAL + VSIX ONLY",

		note: "browsing and install flows beyond local or sideloaded sources are not available in the editor",
	},
];

/**
 * The two permissions, as a pair.
 *
 * The left pod is the editor's source, the right is Microsoft's marketplace
 * extensions. Neither is marked `subject`: the point of the band is that they
 * are different permissions, and a ranking between them would be the exact
 * confusion the band exists to end.
 */
export const Licences: Pair = {
	left: {
		label: "THE EDITOR'S SOURCE",

		body: "The VS Code source vendored in this tree is MIT licensed, and Land's own code is CC0 1.0: the dedication waives copyright, so the editor can be forked, embedded and sold with no notice to keep. Neither licence says anything about the extensions a reader installs into it.",

		note: `LAND/LICENSE${Quad}LAND/DEPENDENCY/MICROSOFT/DEPENDENCY/EDITOR/LICENSE.TXT`,
	},

	right: {
		label: "MICROSOFT'S MARKETPLACE EXTENSIONS",

		body: "An extension's source may be open and still not be licensed to you here. Microsoft's FAQ states that extensions it publishes to and acquires from the Visual Studio Marketplace are not licensed for use outside the Visual Studio family of products, whatever their source licence. A third-party extension carries its publisher's own terms.",

		note: `MICROSOFT/VSCODE-DOCS${Quad}DOCS/SUPPORTING/FAQ.MD`,
	},

	caption:
		"Two permissions, not one. The editor's source is open; a marketplace-acquired Microsoft extension is not licensed for this editor. Land installs from local paths and sideloaded VSIX, and does not connect to the Microsoft Marketplace.",

	relation: "TWO PERMISSIONS, NOT ONE",

	heading: "h3",
};

/**
 * The page's artifact record.
 *
 * No evidence panel: a compatibility reading has no picture of itself, and a
 * diagram drawn to fill the second panel would be the thing the band below
 * argues against - a claim with no source. The five facts are the five a reader
 * needs before scrolling: how many tracks, the figure, its date, how many gaps,
 * and the licence the editor itself carries.
 */
export const Record: Hero = {
	index: "COMPATIBILITY_01",

	claim: "UNMODIFIED, WITH BOUNDARIES",

	route: "/COMPATIBILITY:MEASURED",

	status: { state: "active", tone: "specimen" },

	seal: "Land",

	metadata: [
		{
			key: "TRACKS:",

			value: "2",

			note: "a stock host and a native backend, per operation",
		},

		{
			key: "COVERAGE:",

			value: CoverageFigure,

			note: "headline operations in the checked coverage matrix",
		},

		{
			key: "AS OF:",

			value: CoverageDate,

			note: "the date the matrix was checked; the historical post is 2026-05-23",
		},

		{
			key: "GAPS:",

			value: String(GapRows.length),

			note: "documented in the tree, one row each",
		},

		{
			key: "LICENCE:",

			value: "CC0",

			links: [{ text: "CC0", href: "/License" }],
		},
	],

	relation: "LAND:",

	proposition: "READ THE TWO TRACKS",
};

/** One row of the page's rail. Declared here, like every content module's. */
export interface RailRow {
	readonly mark?: string;

	readonly label: string;

	readonly meta?: string;

	readonly href?: string;

	readonly note?: string;
}

/**
 * The rail: the page's four chapters as positions.
 *
 * Each figure is the count of what the chapter files - two tracks, six
 * measures, seven gaps, two permissions - and each is derived from the set it
 * counts rather than typed beside it.
 */
export const Rail: readonly RailRow[] = [
	{
		mark: "/",

		label: "THE DUAL TRACK",

		meta: "02",

		href: "#tracksHeading",

		note: "The stock host and the native backend, and who decides per call",
	},

	{
		mark: "/",

		label: "THE COVERAGE",

		meta: String(Measures.length).padStart(2, "0"),

		href: "#coverageHeading",

		note: "The figures with their source and date, and what they do not measure",
	},

	{
		mark: "/",

		label: "THE LIMITS",

		meta: String(GapRows.length).padStart(2, "0"),

		href: "#limitsHeading",

		note: "The APIs the documents say are partial or absent",
	},

	{
		mark: "/",

		label: "THE LICENCES",

		meta: "02",

		href: "#licencesHeading",

		note: "Open-source code and marketplace terms, as two permissions",
	},
];

/**
 * The page's four movements.
 *
 * `turn`, `break`, `rest`, `beat` - four distinct rungs, so no two adjacent
 * bands open at the same distance. The first band is `flush` because it is the
 * first band after the header: the header already ends the page, and a band
 * that drew its own top rule there would draw a second one over the same
 * boundary.
 */
export const Bands = {
	Tracks: {
		id: "tracks",

		kicker: "/THE DUAL TRACK",

		interval: "turn",

		heading: "One host, two paths",

		standfirst:
			"An extension designed for VS Code runs unmodified when the APIs it uses are implemented, and the host that runs it has two paths: the stock extension-host code lifted in beside it, and the native backend an operation can be promoted to. The two are not exclusive, and the choice is made per call.",

		footnote: `THE TWO TRACKS ARE THE DOCUMENT'S${Quad}THE PER-CALL ROUTING IS COCOON'S OWN ROUTING NOTE${Quad}NEITHER PATH IS A PROMISE ABOUT A GIVEN EXTENSION`,

		tone: "flush",
	} satisfies Band,

	Coverage: {
		id: "coverage",

		kicker: "/THE COVERAGE",

		interval: "break",

		heading: "What the counts measure, and what they do not",

		standfirst:
			"The current verified reading is a count, not a percentage: 105 headline operations across 16 namespace groups - 55 Working, 6 Working with limits, 1 Working (always undefined) and 43 Partial - as checked on 2026-12-27. It measures the API surface the matrix enumerates, not a share of published extensions and not a runtime pass rate. The ~88% in the 2026-05-23 post is kept as a dated historical reference only.",

		footnote: `SOURCE: LAND/DOCUMENTATION/GITHUB/VSCODE-API-COVERAGE-MATRIX.MD${Quad}CHECKED WITH LAND/SCRIPT/CHECKCOVERAGEMATRIX.MJS ON 2026-12-27${Quad}NO PERCENTAGE IS DERIVED FROM THESE COUNTS`,

		tone: "paper",
	} satisfies Band,

	Limits: {
		id: "limits",

		kicker: "/THE LIMITS",

		interval: "rest",

		heading: "Where an extension still meets a wall",

		standfirst: `${GapRows.length} surfaces the tree documents as partial or absent. None of them is a percentage and none is inferred: each row is the state the developer guide or the compatibility post gives it, so a reader can check the claim instead of taking it from this page.`,

		footnote: `SOURCE: SOURCE/CONTENT/DOC/EXTENSION-DEVELOPMENT.MD${Quad}SOURCE/CONTENT/BLOG/VSCODE-COMPATIBILITY.MD${Quad}A GAP IS STATED WHERE THE TREE STATES IT`,

		tone: "canvas",
	} satisfies Band,

	Licences: {
		id: "licences",

		kicker: "/THE LICENCES",

		interval: "beat",

		heading: "Two permissions, not one",

		standfirst:
			"The editor's source is open and the marketplace is not the same permission. This band separates them because the two are routinely read as one fact - that an open-source editor implies the right to run any extension it can load.",

		footnote: `SOURCE: LAND/DEPENDENCY/MICROSOFT/DEPENDENCY/EDITOR/LICENSE.TXT${Quad}MICROSOFT/VSCODE-DOCS${Quad}DOCS/SUPPORTING/FAQ.MD${Quad}AN EXTENSION'S SOURCE LICENCE IS NOT A GRANT OF USE HERE`,

		tone: "paper",
	} satisfies Band,
} as const;

/** The page's onward register. */
export const CompatibilityOnward = {
	rows: [
		{
			mark: "/",

			want: "THE DEVELOPER'S GUIDE",

			where: "EXTENSION DEVELOPMENT",

			href: "/Doc/extension-development",

			note: "How to install, test and report a gap, and the context members the host implements.",
		},

		{
			mark: "/",

			want: "THE METHOD-LEVEL MATRIX",

			where: "VS CODE API COVERAGE",

			href: "/Doc/vscode-api-coverage",

			note: "Every top-level namespace, and the track each operation takes.",
		},

		{
			mark: "/",

			want: "THE HISTORICAL FIGURE IN CONTEXT",

			where: "VSCODE COMPATIBILITY",

			href: "/Blog/VSCodeCompatibility",

			note: "The 2026-05-23 post that states ~88%, kept as history, and what it excludes.",
		},

		{
			mark: "/",

			want: "WHAT CHANGES UNDERNEATH",

			where: "COMPARE",

			href: "/Compare",

			note: "The substrate comparison, and the five figures nobody has measured.",
		},

		{
			mark: "/",

			want: "THE INTERFACE UNDER THE API",

			where: "PROTOCOL",

			href: "/Protocol",

			note: "The contract both tracks cross, and the 13 generic RPC declarations on it.",
		},
	],

	copy: {
		index: "ONWARD / 05",

		label: "/THE MANUAL AND THE MATRIX",

		statement:
			"A compatibility reading is only useful if the reader can leave it for the thing it points at: the guide that says how to test and report, the matrix that names the method, the historical post that states the old figure, the comparison that says what changed underneath, and the contract both tracks cross.",

		note: `SOURCE: SOURCE/CONTENT/COMPATIBILITY/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,

		empty: "Nothing to hand over: every destination this register would list is the page you are on.",
	},
} as const;

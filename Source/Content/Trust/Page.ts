/**
 * Trust - the page's copy: the boundary register, the two arms of the account
 * question, the telemetry flags, and the documents the boundaries point at.
 *
 * ─── WHAT THIS FILE OWNS ──────────────────────────────────────────────────
 * Every sentence `/Trust` prints, and no figure it can count from elsewhere:
 * the matrix's row count is the array's own length, the rail's figures are the
 * sets it names, and the four telemetry flags are the values the production
 * telemetry overlay sets. A number typed beside a list would be the one fact on
 * this page that can drift from the list under it.
 *
 * ─── EVERY CLAIM HAS A FILE ───────────────────────────────────────────────
 * The editor's boundaries are `Source/Content/doc/local-first-protocol.md`'s -
 * the project's own account of what stays on the device, and the only page in
 * this tree that states it in full. The telemetry flags are
 * `Land/.env.Land.Production.Telemetry`'s, read as they are set (`Emit` and
 * `Capture` read `false`, `Trace` is empty and `Record` is `0`); the protocol
 * page names the `Production` file, and the flags live in its `Telemetry`
 * overlay, so this page cites the file the values are in. The website's
 * providers are the Privacy Policy's §13. The portal's state is
 * `Content/Surface/Portal.ts`'s: four tiers, all planned, no tier live.
 *
 * ─── WHAT THIS PAGE REFUSES TO SAY ────────────────────────────────────────
 * No security promise ("nothing can leak"), no absolute network claim ("the
 * editor never opens a socket" - an extension may), and no inferred default
 * for a tier that has not shipped. A boundary is stated as what a file says
 * crosses it, and every row carries the file, because a reading without its
 * source is an assertion - the same rule the rest of the document keeps.
 */
import type {
	Band,
	Hero,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Pair,
	Well,
} from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/**
 * The boundary register's columns.
 *
 * Three, because a boundary is a pair of facts and the file that states them:
 * what stays, what crosses and on whose decision, and where the reader can
 * check the row. The last column is the source rather than a fourth value -
 * a boundary with no citation is the exact thing this page exists to stop
 * being taken on trust.
 */
export const BoundaryColumns: readonly MatrixColumn[] = [
	{ label: "STAYS ON THE DEVICE" },

	{ label: "CROSSES ONLY IF" },

	{ label: "SOURCE", ink: "MuteForeground" },
];

/**
 * The seven boundaries, read from the protocol page and the files it names.
 *
 * Each cell is a fragment, not a sentence: a matrix cell is read across its
 * row, and the sentence a cell would need belongs in the band's standfirst
 * where the reader meets it once. `EXTENSION SECRETS` is the row with a
 * consequence a reader does not expect - the key is derived from the machine
 * UUID, so the ciphertext is not portable - and that consequence is the cell,
 * because a secret that will not move with you is a boundary as well.
 */
export const BoundaryRows: readonly MatrixRow[] = [
	{
		label: "EDITOR STATE",

		cells: [
			"SQLITE, PER EXTENSION",
			"AN EXTENSION ASKS",
			"LOCAL-FIRST-PROTOCOL",
		],
	},

	{
		label: "EXTENSION SECRETS",

		cells: [
			"AES-256-GCM CIPHERTEXT",
			"NEVER, AND NOT PORTABLE",
			"LOCAL-FIRST-PROTOCOL",
		],
	},

	{
		label: "FILE OPERATIONS",

		cells: [
			"EVERY READ AND WRITE",
			"AN EXTENSION ADDS A REMOTE ONE",
			"LOCAL-FIRST-PROTOCOL",
		],
	},

	{
		label: "THE AIR DAEMON",

		cells: [
			"THE EDITOR NEEDS NONE",
			"UPDATES, OAUTH BROKERS",
			"LOCAL-FIRST-PROTOCOL",
		],
	},

	{
		label: "TELEMETRY",

		cells: ["NOTHING, BY DEFAULT", "A DEV BUILD OPTS IN", "OTLP ENV"],
	},

	{
		label: "THE WEBSITE",

		cells: [
			"THE EDITOR'S WORK",
			"A BROWSER VISITS THE SITE",
			"LEGAL/PRIVACY",
		],
	},

	{
		label: "THE PORTAL",

		cells: ["NOTHING YET", "A TIER SHIPS", "SURFACE/PORTAL.TS"],
	},
];

/**
 * The register's provenance, printed under it as its caption.
 *
 * The cells name their owners in short form because a matrix cell is
 * `nowrap` - a full path in a cell would scroll the table at every width. The
 * caption is where the full paths live, so a reader can still check every row
 * against the file it was read from.
 */
export const BoundarySource = `SOURCE: SOURCE/CONTENT/DOC/LOCAL-FIRST-PROTOCOL.MD${Quad}LAND/.ENV.LAND.PRODUCTION.TELEMETRY${Quad}LAND/DOCUMENTATION/MODULE/TELEMETRY/OVERVIEW.MD${Quad}SOURCE/CONTENT/SURFACE/PORTAL.TS${Quad}SOURCE/PAGES/LEGAL/PRIVACY.ASTRO`;

/**
 * The page's artifact record.
 *
 * Declared after the register because its first fact is the register's own
 * length: a figure typed beside a list is the one fact on a page that can drift
 * from the list under it, and this page's whole argument is that a fact is
 * worth only the file it was read from.
 *
 * No evidence panel: a boundary has no picture of itself, and a figure drawn to
 * fill the second panel would be the one thing this page argues against - a
 * diagram of a guarantee. The four facts are the four a reader needs before
 * scrolling: how many boundaries the register files, the document they are read
 * from, the answer to the question they arrived with, and the licence that
 * makes the local path possible at all.
 */
export const Record: Hero = {
	index: "TRUST_01",

	claim: "YOUR TOOLS, YOUR BOUNDARIES",

	route: "/BOUNDARY:LOCAL-FIRST",

	status: { state: "active", tone: "specimen" },

	seal: "Land",

	metadata: [
		{
			key: "BOUNDARIES:",

			value: String(BoundaryRows.length),

			note: "one row per boundary in the register",
		},

		{
			key: "SOURCE:",

			value: "DOC/LOCAL-FIRST-PROTOCOL",

			code: true,

			note: "the project's own account of what stays on the device",
		},

		{
			key: "ACCOUNT:",

			value: "NOT REQUIRED",

			note: "the editor starts, edits and saves with none",
		},

		{
			key: "LICENSE:",

			value: "CC0",

			links: [{ text: "CC0", href: "/License" }],
		},
	],

	relation: "LAND:",

	proposition: "READ THE REGISTER",
};

/**
 * The account question, as the two arms it actually has.
 *
 * The left pod is the subject - the editor as installed - and the right pod is
 * the connection a reader may make to it. Neither is marked `subject`: the pair
 * is a boundary, and marking one side would turn a boundary into a ranking. The
 * caption states the rule the card bodies only imply, and the relation is the
 * shorter form of it.
 */
export const Account: Pair = {
	left: {
		label: "THE EDITOR, AS INSTALLED",

		body: "It starts, edits files, runs extensions and saves state with no network connection and no account. The state is local, the secrets are local, and no startup path has a hard dependency on the Air daemon or on this website.",

		note: "SOURCE/CONTENT/DOC/LOCAL-FIRST-PROTOCOL.MD",
	},

	right: {
		label: "THE WEBSITE ACCOUNT",

		body: "A hosted identity, brokered by Auth0 for this site's own surfaces. The four portal tiers are planned and no tier is live; an account is a connection a reader may make, never a condition of running the editor.",

		note: "SOURCE/CONTENT/SURFACE/PORTAL.TS",
	},

	caption:
		"Neither column is a requirement. The editor is the subject; the account is an optional connection, and the portal is the surface that will hold it once a tier ships.",

	relation: "ONE EDITOR, ONE OPTIONAL ACCOUNT",

	// The pair is a section of the band above it, so its two labels are that
	// section's headings - `h3` under the band's `h2`, never a second `h2`.
	heading: "h3",
};

/**
 * The telemetry rows: the editor's switches and exporter, and the one
 * integration that is not the editor's.
 *
 * The website's analytics row is here rather than in the matrix alone because
 * the two are routinely read as one fact - "the project has telemetry" - and
 * they have two owners: the editor's flags are a build's, the website's
 * analytics are a policy's. The row links to the policy so the reader can
 * check the sentence instead of taking it from this page.
 */
export const TelemetryRows: readonly LedgerRow[] = [
	{
		key: "EDITOR:",

		value: "OFF BY DEFAULT",

		note: "a production build compiles the telemetry stack out and ships with the capture path disabled",
	},

	{
		key: "CAPTURE:",

		value: "OFF",

		note: "`Capture=false` in the production telemetry overlay",
	},

	{
		key: "EXPORTER:",

		value: "OFF",

		note: "`Emit=false`: the OTLP pipe is disabled in the production overlay",
	},

	{
		key: "SESSION LOG:",

		value: "OFF",

		note: "`Record=0`: no session log file sink",
	},

	{
		key: "EXPORTERS:",

		value: "OTLP ONLY",

		note: "telemetry flows through one OTLP pipe to a loopback collector; no third-party analytics SDK sits in the path",
	},

	{
		key: "WEBSITE:",

		value: "ANONYMISED ANALYTICS",

		links: [{ text: "LEGAL/PRIVACY", href: "/Legal/Privacy" }],

		note: "the site's own integration receives no name or email address",
	},
];

/**
 * The four flags, as the production env file sets them.
 *
 * A well rather than a ledger because these are literal lines a reader can
 * check against the file - and the file is named under them. The values are the
 * ones in `Land/.env.Land.Production.Telemetry`; the protocol page points at
 * `.env.Land.Production`, which is the overlay this file belongs to.
 */
export const TelemetryWell: Well = {
	label: "PRODUCTION FLAGS",

	language: "ini",

	lines: ["Emit=false", "Capture=false", "Trace=", "Record=0"],

	source: "LAND/.ENV.LAND.PRODUCTION.TELEMETRY",
};

/**
 * The documents the boundaries point at.
 *
 * This page states what crosses a boundary; it does not state what an operator
 * owes a reader, because that is a policy's job and a second summary of a
 * policy is a second answer to a legal question. So the rows are destinations
 * with one line each, and the licence is the fourth because it is the reason
 * the local path is possible at all: CC0 leaves no mechanism for a vendor to
 * lock a user into a service.
 */
export const DocumentRows: readonly LedgerRow[] = [
	{
		key: "PRIVACY POLICY:",

		value: "/Legal/Privacy",

		links: [{ text: "/LEGAL/PRIVACY", href: "/Legal/Privacy" }],

		note: "what this site collects, and the providers that process it",
	},

	{
		key: "TERMS:",

		value: "/Legal/Term",

		links: [{ text: "/LEGAL/TERM", href: "/Legal/Term" }],

		note: "the terms this site is offered under",
	},

	{
		key: "LICENSE:",

		value: "CC0 1.0 UNIVERSAL",

		links: [{ text: "CC0 1.0 UNIVERSAL", href: "/License" }],

		note: "the core editor codebase",
	},

	{
		key: "DATA REQUESTS:",

		value: "/Contact/Reach",

		links: [{ text: "/CONTACT/REACH", href: "/Contact/Reach" }],

		note: "access and portability, GDPR Art. 15 + 20",
	},
];

/**
 * The statement chapter's three subjects.
 *
 * The chapter above them says a boundary is a file; these rows say what the
 * file is about, so a reader meets the vocabulary before the seven rows that use
 * it. Each row is one clause and the file that states it, in the register's own
 * grammar - the same grammar as the boundary register's last column, at the
 * marginal channel's density.
 *
 * Three, not four: the editor, the daemon that brokers for it, and the hosted
 * surfaces that are not it. A fourth subject would be a fourth kind of thing,
 * and the register already files those as rows of their own.
 */
export const StatementRows: readonly LedgerRow[] = [
	{
		key: "THE DEVICE:",

		value: "STATE, SECRETS, FILES",

		note: "The editor starts, edits, runs extensions and saves with no network connection and no account. The protocol page is the account of what stays.",
	},

	{
		key: "THE AIR DAEMON:",

		value: "OPTIONAL",

		note: "It brokers updates and OAuth. No startup path has a hard dependency on it, so an editor with no daemon is a working editor.",
	},

	{
		key: "THE WEBSITE:",

		value: "NOT THE EDITOR'S SURFACE",

		note: "This site and the account it brokers are hosted surfaces with their own policy. The editor's work is not among the things they hold.",
	},
];

/**
 * The statement chapter's source action.
 *
 * The study's arrangement ends the marginal channel with the source rather than
 * with a button: a reader who has just read three definitions should be able to
 * leave for the document that defines them, and the reason says why the
 * destination is worth the trip.
 */
export const StatementSee = [
	{
		route: "/DOC/LOCAL-FIRST-PROTOCOL",

		href: "/Doc/local-first-protocol",

		reason: "The project's own account of what stays on the device, and the document the register's rows are read from.",
	},
];

/**
 * The statement chapter's opening: the page's claim, on the open field.
 *
 * The heading is the claim itself, in the band's own `h2` tier - a chapter that
 * opens on a table tells a reader what is true before it tells them what the
 * page argues. No standfirst: the explanation is the leading cell of the split
 * below, beside the three definitions, because a sentence under the heading and
 * the same sentence beside the register would be the same claim printed twice.
 *
 * `flush` because this is the first band in the shell's paper: the shell has
 * already drawn the rule above it, and a `canvas` band there would draw a second
 * one over the same boundary. The boundaries band below it moves to `canvas`,
 * which is the position it now holds.
 */
export const Statement = {
	id: "statement",

	kicker: "/THE BOUNDARY",

	interval: "turn",

	heading: "A boundary is a file, not a promise.",

	tone: "flush",
} satisfies Band;

/**
 * The statement's explanation - the leading cell of the chapter's split.
 *
 * It states the page's argument in three sentences and hands the vocabulary to
 * the channel beside it. It prints on the field, not in a card: prose in a white
 * box is an artifact, and this sentence is the page speaking.
 */
export const StatementBody =
	"The editor keeps its work, its secrets and its files on the device; the Air daemon is optional, telemetry is OTLP-only and off by default - release builds compile it out, and a development build opts in through one overlay - and the website and the portal are separate surfaces with their own owner. Nothing here asks a reader to take that on trust: the three subjects the register rests on are defined in the channel beside this sentence, each with the file that states it, and the seven rows below name theirs. Where a boundary is written down, it is a file in this repository, and the file is the thing a reader can check.";

/** One row of the page's rail. Declared here, like every content module's. */
export interface RailRow {
	readonly mark?: string;

	readonly label: string;

	readonly meta?: string;

	readonly href?: string;

	readonly note?: string;
}

/**
 * The rail: the page's five chapters as positions, not the matrix's seven rows.
 *
 * A rail of seven rows above a register of seven would be the same set printed
 * twice. The rail is the page's own contents - five destinations - and each
 * figure is the count of what the chapter files: three subjects, seven
 * boundaries, two arms, five telemetry rows, four documents.
 */
export const Rail: readonly RailRow[] = [
	{
		mark: "/",

		label: "THE BOUNDARY",

		meta: String(StatementRows.length).padStart(2, "0"),

		href: "#statementHeading",

		note: "The claim, and the three subjects it rests on",
	},

	{
		mark: "/",

		label: "THE BOUNDARIES",

		meta: String(BoundaryRows.length).padStart(2, "0"),

		href: "#boundariesHeading",

		note: "One row per boundary, and the file that states it",
	},

	{
		mark: "/",

		label: "THE ACCOUNT",

		meta: "02",

		href: "#accountHeading",

		note: "What runs without one, and what an account adds",
	},

	{
		mark: "/",

		label: "THE TELEMETRY",

		meta: String(TelemetryRows.length).padStart(2, "0"),

		href: "#telemetryHeading",

		note: "The four flags, and the website's analytics",
	},

	{
		mark: "/",

		label: "THE DOCUMENTS",

		meta: String(DocumentRows.length).padStart(2, "0"),

		href: "#documentsHeading",

		note: "The policy, the terms, the licence and the request route",
	},
];

/**
 * The page's five movements.
 *
 * The rungs are `turn`, `break`, `rest` and `beat` - four distinct steps, so no
 * two adjacent bands open at the same distance, and the last band returns to
 * `turn` because the band above it is `beat`. The statement band is `flush`
 * because it is the first band in the shell's paper: the shell has already drawn
 * the rule above it, and a `canvas` band there would draw a second one over the
 * same boundary. The boundaries band below it takes `canvas`, which is the
 * position it now holds.
 */
export const Bands = {
	Boundaries: {
		id: "boundaries",

		kicker: "/THE BOUNDARIES",

		interval: "turn",

		heading: "Seven boundaries, and what crosses each one",

		standfirst:
			"The editor keeps its work, its secrets and its files on the device. The Air daemon is optional, telemetry is OTLP-only, off by default and compiled out of release builds, and the website and the portal are not the editor's surfaces at all - every row below names the file that states it, so a reader can check the boundary instead of trusting this page.",

		footnote: `THE LAST COLUMN IS THE CITATION${Quad}A ROW WITHOUT ONE WOULD BE AN ASSERTION, NOT A BOUNDARY${Quad}THE PROTOCOL PAGE NAMES THE PRODUCTION FILE; THE FLAGS LIVE IN ITS TELEMETRY OVERLAY`,

		tone: "canvas",
	} satisfies Band,

	Account: {
		id: "account",

		kicker: "/THE ACCOUNT",

		interval: "break",

		heading: "The editor runs without an account",

		standfirst:
			"This is the sentence the rest of the site must not contradict, and the one a reader arrives here to check: an account is a connection to hosted surfaces, never a condition of using the editor.",

		tone: "paper",
	} satisfies Band,

	Telemetry: {
		id: "telemetry",

		kicker: "/THE TELEMETRY",

		interval: "rest",

		heading: "Telemetry is off unless a development build opts in",

		standfirst:
			"A production build compiles the telemetry stack out and ships with capture and export disabled; a development build opts in through four switches in one overlay. The telemetry is OTLP-only to a loopback collector, and the website's own analytics are a different owner, stated by the policy rather than by this page.",

		footnote: `SOURCE: LAND/.ENV.LAND.PRODUCTION.TELEMETRY${Quad}LAND/DOCUMENTATION/MODULE/TELEMETRY/OVERVIEW.MD${Quad}THE EDITOR'S FLAGS AND THE WEBSITE'S ANALYTICS HAVE TWO OWNERS`,

		tone: "canvas",
	} satisfies Band,

	Documents: {
		id: "documents",

		kicker: "/THE DOCUMENTS",

		interval: "beat",

		heading: "Where the obligations are written",

		standfirst:
			"This page states what crosses a boundary. It does not state what an operator owes a reader - the policy and the terms do, and a second summary of a policy is a second answer to a legal question.",

		footnote: `SOURCE: SOURCE/CONTENT/TRUST/PAGE.TS${Quad}THE ROWS ARE DESTINATIONS, NOT PARAPHRASES`,

		tone: "paper",
	} satisfies Band,
} as const;

/** The page's onward register. */
export const TrustOnward = {
	rows: [
		{
			mark: "/",

			want: "THE BOUNDARY IN THE PROJECT'S OWN WORDS",

			where: "LOCAL-FIRST PROTOCOL",

			href: "/Doc/local-first-protocol",

			note: "The document every row of the register is read from.",
		},

		{
			mark: "/",

			want: "THE OBLIGATIONS THEMSELVES",

			where: "PRIVACY",

			href: "/Legal/Privacy",

			note: "What this site collects, and the providers that process it.",
		},

		{
			mark: "/",

			want: "WHAT AN ACCOUNT WILL HOLD",

			where: "PORTAL",

			href: "/Portal",

			note: "Four tiers, all planned; no tier is live.",
		},

		{
			mark: "/",

			want: "ASK FOR YOUR DATA",

			where: "CONTACT/REACH",

			href: "/Contact/Reach",

			note: "The request route the policy's GDPR section points at.",
		},
	],

	copy: {
		index: "ONWARD / 04",

		label: "/THE DOCUMENTS AND THE DOORS",

		statement:
			"A boundary reading is only useful if the reader can leave it for the thing it points at: the protocol in full, the policy that binds, the surface an account will open, and the form that asks for a copy.",

		note: `SOURCE: SOURCE/CONTENT/TRUST/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,

		empty: "Nothing to hand over: every destination this register would list is the page you are on.",
	},
} as const;

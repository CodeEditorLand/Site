/**
 * Status - the status board's data: every record the site files with a state,
 * grouped by the state it states, and the facts the board is read against.
 *
 * ─── WHY THIS PAGE EXISTS ─────────────────────────────────────────────────
 * The site states a status on seventeen element records, two releases, three
 * platform records and one absent artifact - and a reader looking for them
 * otherwise opens four surfaces and holds the answers in their head. A manual has
 * one page that answers *what is live, what is coming, what is retired* in one
 * reading, and this is that page.
 *
 * ─── THE ROWS ARE DERIVED, NOT WRITTEN ────────────────────────────────────
 * Nothing below retypes a status. The seventeen rows come from
 * `Content/Record/*.ts`, the three platform rows from `Content/Home/Platform.ts`,
 * and the two release rows from `Content/Home/Roadmap.ts` - the same modules the
 * homepage and the Download page print. A row that disagreed with its record
 * would be a second place for the same fact, which is the one thing a status
 * board may not have: the page's whole claim is that the board *is* the records.
 *
 * ─── THE FOUR COLUMNS ARE THE FOUR ANSWERS ────────────────────────────────
 * The vocabulary is eight words, and a board of eight columns would be a
 * dictionary with four empty shelves. The four columns are the four questions a
 * reader arrives with, and each one holds the words that answer it:
 *
 *   IN FORCE       ACTIVE, VERIFIED      the thing exists and is being worked on
 *   ON THE WAY     PREPARING, LOADING    the thing is announced and not yet here
 *   RETIRED        ARCHIVED              the thing existed and does not now
 *   NOT MEASURED   UNAVAILABLE           the thing is claimed and not yet counted
 *
 * Every word is from §1.5's eight. The column is a grouping of the vocabulary,
 * never a ninth word: a board that invented `PLANNED` would be the drift the
 * vocabulary exists to prevent. `READY` and `INTERRUPTED` answer no column's
 * question - no record the board files states either today - and a column for a
 * word nothing states would be a shelf kept empty on purpose.
 *
 * ─── FOUR KINDS OF PROGRESS SIT ABOVE THE FOUR COLUMNS ────────────────────
 * The columns group the vocabulary; they do not say what a word is worth. So the
 * page opens with a table of four kinds of progress - repository activity,
 * implementation state, publication state, verified evidence - and the rule that
 * none substitutes for the next. That is the frame the board is read through: a
 * reader who has seen the four rows cannot take `ACTIVE` on an element record for
 * a published build, and a commit is not a feature anywhere on the page. The
 * first row is the site's own absence and prints `UNAVAILABLE`, because no module
 * in this tree reads a commit.
 *
 * ─── THE EMPTY COLUMN IS PART OF THE DESIGN ───────────────────────────────
 * `RETIRED` has no rows from the active set, and it prints a composed empty
 * rather than disappearing: what would be here, why it is not, and what to do.
 * The one retired Element record is `Output`, deliberately kept off this board
 * of current Elements; the empty text names it and points to `/Doc/output`, so
 * the column does not claim nothing was withdrawn. A board that hides its empty
 * column is a board that cannot be trusted about the columns it does show - the
 * reader has no way to tell "nothing is retired" from "retirement is not
 * recorded".
 *
 * The separator is U+2001, the site's only one. Nothing here is a literal colour:
 * a row's ink comes from the state word, through `Component/Surface/State.ts`.
 */
import { ManifestSource, Published } from "../Artifact/Manifest.js";

import { PlatformCards } from "../Home/Platform.js";

import { ReleaseCards } from "../Home/Roadmap.js";

import { Air } from "../Record/Air.js";

import { Cache } from "../Record/Cache.js";

import { Cocoon } from "../Record/Cocoon.js";

import { Common } from "../Record/Common.js";

import { Echo } from "../Record/Echo.js";

import { Exchange } from "../Record/Exchange.js";

import { Grove } from "../Record/Grove.js";

import { Maintain } from "../Record/Maintain.js";

import { Mist } from "../Record/Mist.js";

import { Mountain } from "../Record/Mountain.js";

import { Rest } from "../Record/Rest.js";

import { SideCar } from "../Record/SideCar.js";

import { Sky } from "../Record/Sky.js";

import { Vine } from "../Record/Vine.js";

import { Water } from "../Record/Water.js";

import { Wind } from "../Record/Wind.js";

import { Worker } from "../Record/Worker.js";

import { SurfaceLives, SurfaceNames } from "../Surface/Life.js";

import type { FieldRecord } from "../Record/FieldRecord.js";

import type {
	Band,
	Comparison,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Measure,
	Stage,
	Trace,
} from "../../Component/Record/Type.js";

import type { ReleaseCard, StampMarkKind } from "../Home/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/**
 * Where each family of rows was read from, in the site's path voice.
 *
 * A shelf cites the module its own rows were read out of, so the citation moves
 * with the row rather than being typed under a board that reads three modules at
 * once. The three element, release and platform paths are the modules this file
 * already imports; the artifact path is `Manifest.ts`'s own constant, because a
 * second spelling of it here is a second place for the page to cite a file that
 * moved.
 */
const ElementSource = "SOURCE/CONTENT/RECORD/*.TS";

const ReleaseSource = "SOURCE/CONTENT/HOME/ROADMAP.TS";

const PlatformSource = "SOURCE/CONTENT/HOME/PLATFORM.TS";

const ArtifactSource = `SOURCE/${ManifestSource}`;

/** One row of the board: a record, the one line it is known by, and its state. */
export interface BoardRow {
	/** The record's marker, without the `#` the block prints itself. */
	readonly mark: string;

	/** The record's name, as its own module writes it. */
	readonly label: string;

	/**
	 * The row's own key, when one marker is printed by more than one row.
	 *
	 * A marker names a record, and a record usually prints once. The three
	 * platform rows are one edition's `RELEASE_01` printed three times, so the
	 * marker alone cannot address them: the platform is the row's identity, and
	 * it is authored here rather than read off the row's position or its name.
	 */
	readonly key?: string;

	/** The one line under the name: what the record is, in its own words. */
	readonly meta: string;

	/** Where the record can be opened. */
	readonly href?: string;

	/**
	 * The module the row was read out of, in the site's path voice.
	 *
	 * A shelf prints the set of its rows' sources at its foot, so the citation
	 * sits under the claims it covers instead of once for a board that reads three
	 * modules at once - and it is derived from the rows, so a shelf that gains a
	 * row from a fourth module gains the fourth path without anyone editing a
	 * footnote. Optional: a row whose source the caller cannot name prints none,
	 * and the shelf then cites the ones it does know.
	 */
	readonly source?: string;

	/** The vocabulary word this row states - the reason it is in this column. */
	readonly state: string;

	/** A qualification, when the row needs one. */
	readonly note?: string;
}

/** One column of the board: the words it holds, and the records under them. */
export interface BoardColumn {
	/** The column's key, used for its id and its jump link. */
	readonly key: string;

	/** The column's name, at the register head: `IN FORCE`. */
	readonly label: string;

	/** The vocabulary words the column groups. Printed beside the count. */
	readonly words: readonly string[];

	/** One line under the head: what the column answers. */
	readonly note: string;

	/** What the column says when it holds nothing. Required, never absent. */
	readonly empty: string;

	/** The rows, in the order they print. */
	readonly rows: readonly BoardRow[];
}

/**
 * The seventeen active element records, in the architecture band's own order.
 *
 * `Output` is retired and deliberately not filed on this board: it is not a
 * current Element, Rest owns the compiled VS Code tree, and its history lives
 * at `/Doc/output`. The RETIRED column therefore has no rows from this set, and
 * its empty state says so rather than implying nothing was ever withdrawn.
 */
const Elements: readonly FieldRecord[] = [
	Air,

	Cache,

	Cocoon,

	Common,

	Echo,

	Exchange,

	Grove,

	Maintain,

	Mist,

	Mountain,

	Rest,

	SideCar,

	Sky,

	Vine,

	Water,

	Wind,

	Worker,
];

/** The marker without the glyph the block draws. */
const Bare = (Index: string): string => Index.replace(/^#\s*/, "");

/**
 * A stamp mark's glyph, as the line prints it.
 *
 * A mark span carries no `Text` - the mark layer draws the glyph - so reading a
 * stamp line by its text spans alone silently drops the colon, and `STATUS` ran
 * into `ACTIVE` as `STATUSACTIVE`, which matches no key at all. Every release
 * row on this board was therefore filed `UNAVAILABLE`, and its target read
 * `UNAVAILABLE` beside it, by a reader that could not see the punctuation.
 *
 * The glyphs are the mark layer's (`Mark/_Punctuation.scss`), and the square
 * prints nothing here: it is a state's mark, not a character.
 */
const MarkText: Readonly<Record<StampMarkKind, string>> = {
	colon: ":",

	slash: "/",

	separator: "/",

	relation: "↳",

	square: "",
};

/**
 * One stamp line's value, as `Content/Home/Roadmap.ts` writes it.
 *
 * A release's status is not a field on the card - it is a span line in the
 * card's stamp, because a stamp prints its brackets, keyword and value in three
 * different inks and a string cannot carry that. Reading it back
 * out of the spans is the only way to state the release's own word rather than
 * a second copy of it, so the board and the homepage cannot disagree.
 */
const StampValue = (Card: ReleaseCard, Key: string): string => {
	for (const Line of Card.Stamp) {
		const Text = Line.map((Span) =>
			"Text" in Span ? Span.Text : MarkText[Span.Mark],
		).join("");

		if (Text.startsWith(Key)) return Text.slice(Key.length).trim();
	}

	return "UNAVAILABLE";
};

/** The element rows: one per record, from the record's own fields. */
const ElementRows: readonly BoardRow[] = Elements.map((Record) => ({
	mark: Bare(Record.Index),
	label: Record.Title,
	meta: Record.Stamp?.[0] ?? "ELEMENT",
	href: `/Doc/${Record.Id}`,
	source: ElementSource,
	state: Record.Status.Value,
}));

/** The release rows: the two editions the roadmap files. */
const ReleaseRows: readonly BoardRow[] = ReleaseCards.map((Card) => ({
	mark: Bare(Card.Index),
	label: Card.Title,
	meta: StampValue(Card, "TARGET:"),
	href: Card.Action.Href,
	source: ReleaseSource,
	state: StampValue(Card, "STATUS:"),
	note: "SOURCE CHANNEL",
}));

/** The platform rows: three targets, one edition. */
const PlatformRows: readonly BoardRow[] = PlatformCards.map((Card) => ({
	mark: Bare(Card.Index),
	label: Card.Name,
	key: Card.Name,
	meta: `WEBVIEW:${Quad}${Card.Webview}`,
	href: "/Download",
	source: PlatformSource,
	state: Card.Status.Value,
	note: Card.Minimum,
}));

/**
 * The one row with no record behind it.
 *
 * There is no `Content/` module for the public artifact because there is no
 * public artifact: the Download page prints `VERSION: UNAVAILABLE` and the
 * platform matrix prints `SIZE: UNAVAILABLE` for the same reason. The row is
 * declared here, with the source that states its absence, so the board's
 * `NOT MEASURED` column is not empty - an empty column would say the question is
 * not asked, and it is asked on every download page on the site.
 */
const ArtifactRow: BoardRow = {
	mark: "ARTIFACT_01",

	label: "PUBLIC BUILD",

	meta: `CHANNEL:${Quad}NONE PUBLISHED`,

	href: "/Download",

	source: ArtifactSource,

	state: "UNAVAILABLE",
};

/** Every row the board files, in the order the columns print them. */
const AllRows: readonly BoardRow[] = [
	...ElementRows,
	...ReleaseRows,
	...PlatformRows,

	ArtifactRow,
];

/** The rows that state one of a column's words, in their own order. */
const RowsOf = (Words: readonly string[]): readonly BoardRow[] =>
	AllRows.filter((Row) => Words.includes(Row.state));

/** The distinct modules a set of rows was read out of, in the order they print. */
const SourcesOf = (Rows: readonly BoardRow[]): readonly string[] => [
	...new Set(
		Rows.flatMap((Row) => (Row.source === undefined ? [] : [Row.source])),
	),
];

/**
 * Where a column's figure was counted: the modules its own rows were read from.
 *
 * Joined with the site's separator, the same way a shelf's foot prints the set
 * under the rows it covers - so the instrument and the shelf cite one column
 * with one answer. A column with no rows cites the tree the board read rather
 * than the word `UNAVAILABLE`: a zero is a measurement - the one thing the
 * vocabulary's `UNAVAILABLE` is not - and the source of a measurement of nothing
 * is the place it looked.
 */
const ProvenanceOf = (Words: readonly string[]): string => {
	const Paths = SourcesOf(RowsOf(Words));

	return Paths.length > 0 ? Paths.join(Quad) : "SOURCE/CONTENT/";
};

/**
 * How many modules the board's rows were read out of.
 *
 * The scope ledger's provenance fact: the audit reads four modules - the element
 * records, the roadmap, the platform table and the artifact manifest - and this
 * is the figure derived from the rows rather than typed beside them.
 */
export const Sources = SourcesOf(AllRows).length;

/**
 * The four kinds of progress, and what each one is worth.
 *
 * A board of state words answers *what is this thing doing*, and it answers in
 * one vocabulary - so `ACTIVE` on an element record, `PREPARING` on a target and
 * `UNAVAILABLE` on an artifact read as neighbouring answers. They are not. They
 * are four different kinds of evidence, and a reader who takes one for another
 * has been told that a commit is a feature:
 *
 *   REPOSITORY ACTIVITY   the source moved
 *   IMPLEMENTATION STATE  the code exists
 *   PUBLICATION STATE     the artifact exists
 *   VERIFIED EVIDENCE     the claim was checked
 *
 * Each establishes its own fact and none substitutes for the next, which is why
 * this table sits above the board rather than in a footnote under it: the board's
 * four columns are a grouping of the eight state words, and this is the frame
 * that says what a word is worth before a reader meets twenty-three of them.
 *
 * ─── THE FIRST ROW IS THIS SITE'S OWN ABSENCE ─────────────────────────────
 * No module in this tree reads a commit, a branch or a merge. This site
 * publishes no repository activity at all, so the row states that in the
 * vocabulary's own word - `UNAVAILABLE`, never a zero, because a zero would be a
 * measurement of nothing and this is the absence of a measurement. It is the
 * row that keeps the other three honest: a board that listed a commit beside a
 * shipped artifact in one column of states would be the drift this table exists
 * to prevent.
 *
 * The cells are SHORT on purpose. A matrix cell refuses to wrap - that is what
 * makes a comparison scannable - so the sentence each row is really making is
 * the band's standfirst and its caption, and the cells carry its short form.
 */
export const Kinds: readonly MatrixRow[] = [
	{
		label: "REPOSITORY ACTIVITY",

		cells: ["THE SOURCE MOVED", "A WORKING FEATURE", "UNAVAILABLE"],
	},

	{
		label: "IMPLEMENTATION STATE",

		cells: ["THE CODE EXISTS", "A PUBLISHED BUILD", "THE RECORD"],
	},

	{
		label: "PUBLICATION STATE",

		cells: ["THE ARTIFACT EXISTS", "A VERIFIED CAPABILITY", "THE MANIFEST"],
	},

	{
		label: "VERIFIED EVIDENCE",

		cells: [
			"THE CLAIM WAS CHECKED",
			"A PROMISE ABOUT THE NEXT BUILD",
			"THE PLATE",
		],
	},
];

/**
 * The kinds table's three columns: what each kind establishes, what it does not,
 * and where this site records it.
 *
 * `ESTABLISHES` takes the accent because it is the affirmative half of the
 * comparison and the other two are qualifiers - the same division `Compare`'s
 * measured table makes between `LAND` and the two columns beside it.
 *
 * The third column names an OWNER, not a route: `THE RECORD`, `THE MANIFEST`,
 * `THE PLATE`. A matrix cell is a value, not a destination, so an unlinked
 * `/STATUS` would read as a broken link to a reader who tried it - and the
 * paths behind these three names are the `Reading` trace's own subject two
 * bands down, which is where a reader who wants the file goes.
 */
export const KindColumns: readonly MatrixColumn[] = [
	{ label: "ESTABLISHES", ink: "Accent" },

	{ label: "DOES NOT ESTABLISH", ink: "MuteForeground" },

	{ label: "RECORDED IN", ink: "MuteForeground" },
];

/**
 * The kinds table's caption: where it was written, and the one guarantee it
 * makes about the row it cannot fill.
 *
 * The three recorded-in owners are named in the cells, and the board below
 * cites the module each of its shelves was read out of, so the caption does not
 * repeat either. What no cell can say is why the first row is empty, and that is
 * the caption's job.
 */
export const KindSource =
	"SOURCE: SOURCE/CONTENT/MORE/STATUS.TS. No row here was read from a commit: this site publishes no repository activity, and the first row states that in the vocabulary's own word rather than leaving a blank.";

/** The four columns, with their rows resolved from the vocabulary. */
export const Board: readonly BoardColumn[] = [
	{
		key: "in-force",

		label: "IN FORCE",

		words: ["ACTIVE", "VERIFIED"],

		note: "The record exists, and someone is working on it today.",

		empty: "No record is in force. Every record below is either announced or retired, which is a different site than this one.",

		rows: RowsOf(["ACTIVE", "VERIFIED"]),
	},

	{
		key: "on-the-way",

		label: "ON THE WAY",

		words: ["PREPARING", "LOADING"],

		note: "The record is announced, and the thing it names is not here yet.",

		empty: "Nothing is announced and unfinished. Every claim on this site is either in force or retired.",

		rows: RowsOf(["PREPARING", "LOADING"]),
	},

	{
		key: "retired",

		label: "RETIRED",

		words: ["ARCHIVED"],

		note: "The record existed and does not now. A retired record keeps its history.",

		empty: "No record on this board has been retired. Output left the Element set and is kept as history at /Doc/output, outside the seventeen current Elements this board files. The column stays to say so: an empty column is a fact about the site, and hiding it would make the other three unreadable.",

		rows: RowsOf(["ARCHIVED"]),
	},

	{
		key: "not-measured",

		label: "NOT MEASURED",

		words: ["UNAVAILABLE"],

		note: "The record is claimed, and the fact it would print has not been produced.",

		empty: "Every claimed record carries its fact. Nothing on this site is waiting on a measurement.",

		rows: RowsOf(["UNAVAILABLE"]),
	},
];

/** Every row, for the instrument's total. */
export const TotalRows = AllRows.length;

/**
 * The three targets the release is prepared for, and the artifacts it has
 * published - both read from the tables the Download page prints.
 *
 * The limit at the foot of the page states `TARGETS: 3` and `ARTIFACTS: 0`, and
 * both were typed into the page. A target count that is not the platform table's
 * length, or an artifact count that does not move when the release manifest gains
 * its first row, is the exact failure a status page cannot afford: the page would
 * go on reporting an empty release after the release shipped.
 */
export const Targets = PlatformCards.length;

export const Artifacts = Published.length;

/**
 * The app surfaces, in the order the board reads them.
 *
 * This is not a second table: it is `Content/Surface/Life.ts` read in the
 * board's order, the same way the rows above are `Content/Record/*.ts` read in
 * the board's order. The five routes state their own lifecycle from that table,
 * and this page prints the set - which is what makes the word on a surface
 * auditable rather than a claim the reader has to take on trust.
 */
export const Surfaces = SurfaceNames.map((Name) => SurfaceLives[Name]);

/**
 * The publication axis.
 *
 * A status board says *what is live*; this rail says *how far the release has
 * travelled*, which is the question the word `PREPARING` raises and cannot
 * answer. The two ends are the site's own: source, and a signed artifact.
 *
 * Three of the five stops are `UNAVAILABLE` and that is the point of the rail: a
 * progression whose middle is missing is more honest than one drawn as complete.
 */
export const Publication: Comparison = {
	from: "SOURCE",

	to: "SIGNED ARTIFACT",

	stops: [
		{
			label: "SOURCE",

			value: "PUBLISHED",

			note: "CC0, in the open",

			href: "/Download",
		},

		{
			label: "SOURCE BUILD",

			value: "DOCUMENTED",

			note: "One config, two steps",

			href: "/Doc/installation",
		},

		{
			label: "UNSIGNED INSTALLER",

			value: "NOT BUILT",

			state: "unavailable",

			note: "No artifact to sign",
		},

		{
			label: "SIGNED INSTALLER",

			value: "NOT BUILT",

			state: "unavailable",

			note: "Signing planned",
		},

		{
			label: "STORE CHANNEL",

			value: "NOT OPEN",

			state: "unavailable",

			note: "Marketplace under review",
		},
	],

	caption:
		"The release has travelled two of five stops. Every stop after the source build prints `UNAVAILABLE` rather than a date, because a date this site has not committed to is a promise, and the rail is a record.",
};

/**
 * The vocabulary, as the board reads it.
 *
 * Eight rows, one per word, and each row states the word, the tone it carries
 * and the sentence that tells a reader which of two near-synonyms to use. This
 * is the legend the board is read against: a reader who does not know why
 * `PREPARING` is not `LOADING` cannot read the column heads.
 *
 * ─── THE WORD IS THE ROW'S STATE, NOT ITS SUBJECT ─────────────────────────
 * Each row hands its own word in as `keyState`, so the ledger prints the
 * vocabulary's square before the word and the word in the word's ink - filled at
 * the attested step for `ACTIVE` and `VERIFIED`, hollow for the three the
 * surface does not have, the loading bar for `LOADING`. The tone column stays,
 * because naming the tone is a second way of saying it; but the legend no longer
 * *only* names it. A reader can now compare a word in the legend with the same
 * word on a shelf and see one mark, which is what makes the board auditable
 * rather than illustrated.
 */
export const Vocabulary: readonly LedgerRow[] = [
	{
		key: "READY",

		keyState: "READY",

		value: "The action can be taken now. Used of a surface, never of an element.",

		note: "INK",
	},

	{
		key: "ACTIVE",

		keyState: "ACTIVE",

		value: "The record exists and is being worked on. The site's ordinary live state.",

		note: "SPECIMEN",
	},

	{
		key: "LOADING",

		keyState: "LOADING",

		value: "The thing is arriving and has not arrived. Used of a release in flight.",

		note: "INK",
	},

	{
		key: "PREPARING",

		keyState: "PREPARING",

		value: "The thing is announced and not yet started. Used of a target with no artifact.",

		note: "QUIET",
	},

	{
		key: "VERIFIED",

		keyState: "VERIFIED",

		value: "The claim was checked against something outside this site. Rare on purpose.",

		note: "SPECIMEN",
	},

	{
		key: "UNAVAILABLE",

		keyState: "UNAVAILABLE",

		value: "The fact exists and is empty. Never a zero: a zero is a measurement.",

		note: "INK",
	},

	{
		key: "INTERRUPTED",

		keyState: "INTERRUPTED",

		value: "An action failed. Always printed with its cause and its next step.",

		note: "INK",
	},

	{
		key: "ARCHIVED",

		keyState: "ARCHIVED",

		value: "The record existed and does not now. It keeps its address and its facts.",

		note: "QUIET",
	},
];

/**
 * The figures the board is read against.
 *
 * One measure per column, plus the vocabulary's coverage: the four counts the
 * board's own shelves print as registers, stated here with the modules each was
 * counted in. Every figure is computed from the rows above, and every figure's
 * provenance is derived from the same rows - so a column that gains a record
 * gains its figure and its citation in one edit.
 *
 * `RECORDS`, `COLUMNS` and `AS OF` are deliberately absent. The board's extent
 * and its grouping are the scope ledger's four facts at the head of the page,
 * and the date of the reading is the head's own declaration; a panel that
 * printed them again would be the third statement of a number the page had
 * already made twice. What the panel adds is the one thing neither can say: how
 * much of the closed vocabulary the board actually states.
 */
export const Measures: readonly Measure[] = [
	{
		label: "IN FORCE",

		value: String(RowsOf(["ACTIVE", "VERIFIED"]).length),

		unit: "ACTIVE OR VERIFIED",

		provenance: ProvenanceOf(["ACTIVE", "VERIFIED"]),

		lead: true,
	},

	{
		label: "ON THE WAY",

		value: String(RowsOf(["PREPARING", "LOADING"]).length),

		unit: "PREPARING OR LOADING",

		provenance: ProvenanceOf(["PREPARING", "LOADING"]),
	},

	{
		label: "RETIRED",

		value: String(RowsOf(["ARCHIVED"]).length),

		unit: "ARCHIVED",

		provenance: ProvenanceOf(["ARCHIVED"]),
	},

	{
		label: "NOT MEASURED",

		value: String(RowsOf(["UNAVAILABLE"]).length),

		unit: "CLAIMED, NOT COUNTED",

		provenance: ProvenanceOf(["UNAVAILABLE"]),
	},

	{
		label: "WORDS USED",

		value: String(new Set(AllRows.map((Row) => Row.state)).size),

		unit: "OF EIGHT",

		provenance: "SOURCE/COMPONENT/SURFACE/STATE.TS",
	},
];

/**
 * Where every state on the board can be checked, in the order a reader would
 * check it: the record, then the edition, then the platform, then the absence.
 */
export const Reading: Trace = {
	source: "THIS PAGE DECIDES NO STATE; IT READS THE MODULES THAT DO",

	steps: [
		{
			index: "01",

			path: "Source/Content/Record/",

			note: "SEVENTEEN ELEMENT RECORDS, ONE STATUS EACH",
		},

		{
			index: "02",

			path: "Source/Content/Home/Roadmap.ts",

			note: "TWO RELEASES, STATED IN THEIR STAMPS",
		},

		{
			index: "03",

			path: "Source/Content/Home/Platform.ts",

			note: "THREE TARGETS, ALL PREPARING",
		},

		{
			index: "04",

			path: "Source/Content/Artifact/Manifest.ts",

			note: "THE ABSENT ARTIFACT, AND WHY IT IS ABSENT",
		},
	],
};

/** The one command that re-reads the board, and the check that it stayed true. */
export const Check = {
	label: "RE-READ",

	language: "bash",

	lines: [
		"node Source/Script/Register.ts",

		"grep -rn 'Value:' Source/Content/Record/*.ts",
	],

	source: "SOURCE/SCRIPT/REGISTER.TS",
};

/**
 * How the board is made, in three steps.
 *
 * The third step is the one that matters: the page groups, and the modules
 * decide. A board that decided a state would be a second place to change one.
 */
export const Stages: readonly Stage[] = [
	{
		index: "01",

		label: "READ",

		line: "Every record module is imported, not copied: the board reads the same seventeen, two and three the rest of the site prints.",
	},

	{
		index: "02",

		label: "GROUP",

		line: "Each row is filed under the column that holds its word. The four columns are a grouping of the eight, never a ninth word.",
	},

	{
		index: "03",

		label: "PRINT",

		line: "The board prints the rows and the counts together, so a column cannot claim a figure its rows do not have.",
	},
];

/** The page's bands, in reading order. */
export const Bands = {
	Scope: {
		kicker: "/THE SCOPE",

		interval: "rest",

		heading: "Progress has a scope",

		standfirst:
			"Four kinds of progress, and none of them substitutes for another: the source moving is not a working feature, a feature is not a published build, and a published build is not a verified capability. The board below files records under the state words; this table says what those words are worth before a reader meets twenty-three of them.",

		footnote: `SOURCE: SOURCE/CONTENT/MORE/STATUS.TS${Quad}THE FIRST ROW IS THIS SITE'S OWN ABSENCE${Quad}NO MODULE IN THIS TREE READS A COMMIT`,

		tone: "flush",
	} satisfies Band,

	Board: {
		kicker: "/THE BOARD",

		interval: "turn",

		heading: "Every record, under the word it states",

		standfirst:
			"Every record under the column that holds its word, and one vocabulary across all four. A record appears in exactly one column, and that column is the word its own module states: this page has no opinion about any of them.",

		// No footnote: the three modules this band reads are cited under the shelf
		// each one's rows sit in (`StatusBoard`'s `SOURCE:` foot), so a citation
		// sits with the claims it covers instead of once for the whole board. A
		// shelf that gains a row from a fourth module gains its path in the same
		// edit that adds the row.
		//
		// The tone is `canvas` and not `flush`: the scope band above is the first
		// band after the head now, so it is the one that drops its top rule. A
		// board that kept `flush` would drop a rule it needs - the boundary
		// between the frame and the twenty-three rows it frames.
		tone: "canvas",
	} satisfies Band,

	Axis: {
		kicker: "/THE AXIS",

		interval: "rest",

		heading: "How far the release has travelled",

		standfirst:
			"`PREPARING` says a thing is not here. It does not say how far away it is. The axis does: five stops from source to a signed artifact, and two of them are reached.",

		footnote: `SOURCE: ${ArtifactSource}${Quad}A STOP THIS SITE CANNOT REACH PRINTS UNAVAILABLE, NEVER A DATE`,

		tone: "canvas",
	} satisfies Band,

	Vocabulary: {
		kicker: "/THE VOCABULARY",

		interval: "break",

		heading: "Eight words, and no others",

		standfirst:
			"The state vocabulary is closed at eight. A ninth word would be a state with no ink and no tone, which is how a status becomes a decoration.",

		footnote:
			"The tone column is the word's ink, not a second classification: `SPECIMEN` is the attested state - the record's own ink and the state square at half again the size - `QUIET` is the muted ink, `INK` is the foreground. A word outside the eight prints in ink and is not a state.",

		tone: "paper",
	} satisfies Band,

	Surfaces: {
		kicker: "/THE SURFACES",

		interval: "beat",

		heading: "How far along each app surface is",

		standfirst:
			"Five routes, one word each from a second, smaller vocabulary: `LIVE`, `BETA`, `PLANNED`, `RETIRED`, `UNAVAILABLE`. `STATUS:` still says what a surface is doing; `LIFECYCLE:` says how far along it is - and the surface's own head prints the sentence that decided the word.",

		footnote: `SOURCE: SOURCE/CONTENT/SURFACE/LIFE.TS${Quad}THE SAME TABLE EVERY SURFACE READS, SO A SURFACE AND THIS BAND CANNOT DISAGREE`,

		tone: "canvas",
	} satisfies Band,

	Figures: {
		kicker: "/THE FIGURES",

		interval: "rest",

		heading: "What the board counts",

		standfirst:
			"Every figure is computed from the rows above it, and every figure names the file it was counted in. A number this page could not compute would print `UNAVAILABLE`, never a zero.",

		tone: "canvas",
	} satisfies Band,

	Reading: {
		kicker: "/THE READING",

		interval: "beat",

		heading: "Where each state comes from",

		standfirst:
			"Four modules in the order a reader would check them, and the three steps that turn them into the columns above: the board is a reading of these files, and the files are the record.",

		tone: "paper",
	} satisfies Band,

	Limits: {
		kicker: "/THE LIMITS",

		interval: "turn",

		heading: "What this board cannot tell you",

		standfirst:
			"A status board that printed only its successes would be a poster. These are the three things this page knows it does not know, each stated in the same band as the board.",

		tone: "canvas",
	} satisfies Band,
} as const;

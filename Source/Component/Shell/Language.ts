/**
 * Language - the four composition languages, and the register that files a route
 * under one of them.
 *
 * ─── WHY A LANGUAGE AND NOT A GRID ────────────────────────────────────────
 * One grid used everywhere reads as a template. The dossier has four kinds of
 * page and they are not four skins of one column:
 *
 *   READING    a document read top to bottom: one measure, a rail beside it,
 *              a margin for apparatus. The prose is the page.
 *   WORKSPACE  a place the reader operates: a rail of destinations, panes that
 *              hold the instrument, and a drawer for the third instrument that
 *              fits neither pane.
 *   AUDIT      a claim being checked: a ledger column of the facts, the matrix
 *              they are read across, and wells for the things you can act on.
 *   PLATE      one artifact at full bleed with a caption channel beside it. The
 *              figure is the argument and the caption is its provenance.
 *
 * A language is a *contract*, not a class: it names the tracks a page gets, and
 * the things the page must hand the shell to get them. A page that hands in a
 * matrix and no ledger has not composed an audit - it has a table on a page.
 *
 * ─── HOW A PAGE DECLARES ONE ──────────────────────────────────────────────
 * A page declares its language by being filed here, and nowhere else. There is
 * no `layout:` frontmatter, no prop threaded through two files, and no page
 * that can disagree with the frame:
 *
 * - `Base.astro` reads this register and writes `data-layout` on `<html>`, so
 *   the running head can print the language beside the part (`# LAND /
 *   03␁DOCUMENTATION␁/␁READING`), at first paint, with JavaScript off.
 * - `PageShell.astro` reads the same register for its own `data-layout` and its
 *   grid, so the shell and the frame cannot drift.
 * - A page that composes a *second* language inside itself (a plate band in a
 *   reading page) passes `language` to the inner shell; the outer declaration is
 *   still the register's.
 *
 * The register is the one place to change a page's language, which is what makes
 * the answer to "what does a page have to declare" a single sentence: *its
 * route, filed under a language in this file*.
 *
 * ─── THE FIFTH ANSWER: ◎ RECORD ───────────────────────────────────────────
 * Not every page has a language, and pretending otherwise is the drift this file
 * exists to prevent. A credential card, the manual's index, the register wall,
 * the dispatch trampoline - these are one artifact, and a one-artifact page has
 * no tracks to distribute. They are filed as `record`, the declaration prints
 * `◎ RECORD` (U+25CE is the grammar's mark for a thing with no glyph), and the
 * page composes itself. An unfiled route also prints `◎ RECORD` rather than
 * guessing: a page that has not been filed is a page whose composition has not
 * been decided, and the frame says so.
 */

/**
 * The lab switch. The register below files `/Specimen`, and a production build
 * does not contain that page (`Function/Configuration/Lab.mjs`), so the register
 * is filtered by the same predicate the build uses.
 */
import { Served } from "../../Function/Configuration/Lab.mjs";

/** The four composition languages. `record` is the fifth answer - no language. */
export type LayoutLanguage = "reading" | "workspace" | "audit" | "plate";

/** What `LanguageOf` answers: a language, or `record` for a one-artifact page. */
export type LayoutAnswer = LayoutLanguage | "record";

/** One language, as the declaration strip and the shell both read it. */
export interface LayoutSpec {
	/** The key: `reading`, `workspace`, `audit`, `plate`. */
	readonly key: LayoutAnswer;

	/** The word the declaration strip prints, uppercase. */
	readonly name: string;

	/**
	 * The tracks the language gives a page, in reading order, separated by
	 * U+2001. This is what the declaration strip prints after `GIVES:` - the
	 * language's whole promise in three or four words.
	 */
	readonly gives: string;

	/**
	 * Which of those words a shell slot carries.
	 *
	 * `gives` is what the language promises; this is how the shell's own slots
	 * answer for it. The shell knows which of its slots a page filled - it
	 * cannot know what the language calls them, and hardcoding `PAPER` for
	 * every language printed a reading track on a workspace, an audit and a
	 * plate alike. So the correspondence lives here, in the language's own
	 * vocabulary, and the declaration strip's `TRACKS:` can count a page's
	 * composition in the language it was composed in.
	 *
	 * A track the language keeps inside another object is not a shell slot and
	 * is absent: a workspace's drawer lives in its panes, a plate's channel
	 * lives in `ShellPlate`. Naming one here would be the shell claiming to
	 * have given a track it never placed.
	 */
	readonly slots: Readonly<
		Partial<Record<"head" | "rail" | "main" | "margin" | "foot", string>>
	>;

	/** One sentence: what the language is for. Printed by `/Contents`. */
	readonly about: string;

	/**
	 * What the page must hand the shell. A page that hands in less than this is
	 * not composing the language - it is using the shell as a container.
	 */
	readonly declares: readonly string[];

	/**
	 * The measure the language reads at. `72-88ch` for reading (the plate is
	 * fluid on the window: 72ch where a rail shares the desk, 88ch where the
	 * page has room for the A4 proportion), `none` for a workspace (a pane is as
	 * wide as the instrument in it), `matrix` for an audit, `plate + channel`
	 * for a plate.
	 */
	readonly measure: string;
}

/** The four languages and the fifth answer, keyed by their own word. */
export const Languages: Readonly<Record<LayoutAnswer, LayoutSpec>> = {
	reading: {
		key: "reading",

		name: "READING",

		gives: "RAIL\u2001MEASURE\u2001MARGIN",

		slots: { rail: "RAIL", main: "MEASURE", margin: "MARGIN" },

		about: "A document read top to bottom: one measure, a rail beside it, and a margin for the apparatus that would otherwise interrupt the prose.",

		declares: [
			"a rail (the document's own contents, or the set it belongs to)",

			"a measure (72-88ch of prose, or `full` for a page that also carries grids)",

			"a margin (the notes, the facts, the aside) - or nothing, and then the measure takes the rail's side",
		],

		measure: "72-88CH",
	},

	workspace: {
		key: "workspace",

		name: "WORKSPACE",

		gives: "RAIL\u2001PANES\u2001DRAWER",

		slots: { rail: "RAIL", main: "PANES" },

		about: "A place the reader operates: a rail of destinations, panes that hold the instrument, and a drawer when a pane is too wide for the container.",

		declares: [
			"a rail (the destinations this workspace holds)",

			"at least two panes, one of them the instrument the reader came to use",

			"a drawer for anything that does not fit the pane's own measure",
		],

		measure: "NONE",
	},

	audit: {
		key: "audit",

		name: "AUDIT",

		gives: "LEDGER\u2001MATRIX\u2001WELLS",

		slots: { rail: "LEDGER", main: "MATRIX", foot: "WELLS" },

		about: "A claim being checked: a ledger column of the facts that scope it, the matrix those facts are read across, and wells for the commands that verify it.",

		declares: [
			"a ledger (what the audit is of, and where each fact comes from)",

			"a matrix (the comparison itself, one row per claim)",

			"a well (the command or token that makes the audit repeatable) - or the audit is a table, not a check",
		],

		measure: "MATRIX",
	},

	plate: {
		key: "plate",

		name: "PLATE",

		gives: "PLATE\u2001CHANNEL\u2001HEAD",

		slots: { head: "HEAD", main: "PLATE" },

		about: "One artifact at full bleed with a caption channel beside it: the figure is the argument, the channel is its provenance, and the head is a record, not a poster.",

		declares: [
			"a plate (the one artifact the page is about)",

			"a caption channel (`FIGURE:`, `SOURCE:`, `STATE:`) - a plate without provenance is decoration",

			"a record head, so the page states what it is before it shows it",
		],

		measure: "PLATE + CHANNEL",
	},

	record: {
		key: "record",

		name: "RECORD",

		gives: "\u25ce",

		slots: {},

		about: "One artifact and nothing else: a credential card, an index, a register wall, a dispatch trampoline. These pages have no tracks to distribute, and a language imposed on them would be a skin.",

		declares: ["nothing - the page composes itself"],

		measure: "NONE",
	},
};

/**
 * The register: which route is composed in which language.
 *
 * A prefix (ending in `*`) files every route under it. An exact entry files one
 * route, and `LanguageOf` reads every exact entry before it consults a prefix -
 * so `/Contact/Sale` and `/Doc/Rust` keep their own languages without being
 * ordered around the prefixes that also cover them, and `/Doc`, `/Blog` and
 * `/Contact` are answered by their own entries rather than by the set they open.
 *
 * Every entry is a claim about how the page is built, so the list is kept short
 * and true: a route is filed here when its composition has the language's
 * tracks, not when the language would suit it.
 */
const Filed: readonly (readonly [string, LayoutAnswer])[] = [
	// ─── PLATE ───────────────────────────────────────────────────────────
	// The opening spread is a plate: the keeper pair at full bleed, the trace
	// foot under both panels, and the legend as its channel. The 404 and the
	// OAuth callback are one artifact each, and each prints its channel as the
	// caption.
	["/", "plate"],

	["/404", "plate"],

	["/OAuth/Success", "plate"],

	// ─── READING ─────────────────────────────────────────────────────────
	// The back matter, the manual, the sale letter and the article's margin
	// channel are reading pages: prose with its apparatus in the margin.
	["/License", "reading"],

	["/Contributing", "reading"],

	["/Legal/Term", "reading"],

	["/Legal/Privacy", "reading"],

	// ─── THE BOUNDARY READING ──────────────────────────────────────────────
	// `/Trust` is the reading that sits before the policy: a register of seven
	// boundaries, a pair for the account question, and the flags a production
	// build ships with. It declares `measure="full"` because the register reads
	// across its columns and the page marks that band `PageShell__wide`. It is
	// not an audit - nothing on it is checked against a matrix it does not own;
	// the matrix IS the reading, and the three bands under it are prose.
	["/Trust", "reading"],

	// ─── THE COMPATIBILITY READING ─────────────────────────────────────────
	// `/Compatibility` is the reading a reader needs before they trust
	// "extensions run unmodified": the two tracks, the coverage figure with its
	// source and date, the documented gaps, and the line between open-source
	// code and marketplace licensing. It declares `measure="full"` because the
	// coverage band carries a panel of six figures and a matrix that reads
	// across its own columns, and the page marks that one band
	// `PageShell__wide`. It is not an audit - the matrix is the reading, and
	// the bands above and below it are prose.
	["/Compatibility", "reading"],

	// ─── THE PROJECT AND THE WORKBENCH ────────────────────────────────────
	// Two readings that answer the questions the technical pages do not:
	// who is making this (`/About`) and what it is like to use
	// (`/Experience`). Both declare `measure="full"` because each carries a
	// register that reads as a counted set - the identity and boundary
	// ledgers on About, the stack table and the wide plate on Experience.
	// Neither is an audit: nothing on either is checked against a matrix it
	// does not own.
	["/About", "reading"],

	["/Experience", "reading"],

	// ─── THE ENGINEERING RECORD ───────────────────────────────────────────
	// `/Progress` is the record of the work: four kinds of progress as figures,
	// the sixteen elements' own evidence rows, the five territories as the way
	// into their repositories, and the four claims the page refuses. It is a
	// reading - a rail of four chapters and a measure - and it declares
	// `measure="full"` because the evidence register is sixteen rows and the
	// territory ledger holds five sets of links. It is not an audit: nothing on
	// it is checked against a matrix it does not own, and `/Status` is the page
	// that files every record under a state word.
	["/Progress", "reading"],

	["/Contact/Sale", "reading"],

	["/Doc/Rust", "workspace"],

	["/Doc/*", "reading"],

	["/Blog/*", "reading"],

	// ─── THE THREE REFERENCE SURFACES ────────────────────────────────────
	// The glossary joins the reading pages: a lexicon is a document read top to
	// bottom, with the runs in its rail and the apparatus in its margin - the
	// only page on the site whose measure is a definition column rather than
	// prose. Filed here rather than under `record` because it does hand the
	// shell three tracks, and a page that gives up its rail would give up the
	// only navigation a forty-term reference has.
	["/Glossary", "reading"],

	// The motion register is the second reference page in this language, and it
	// is filed here for the same reason: a rail of the page's own registers, a
	// measure of specimens, and an apparatus column that carries the intervals
	// and the curves. It is not an audit - nothing on it is being checked - and
	// not a plate: there is no single artifact, there are thirteen.
	["/Motion", "reading"],

	// ─── THE THREE TECHNICAL REFERENCE SURFACES ──────────────────────────
	// All three are reading pages and all three declare `measure="full"`, for
	// the same reason: each carries a table that reads across its own columns -
	// the method families, the responsibility register, the branch matrix.
	//
	//   /Protocol   the Vine contract: two services, 124 methods, six envelope
	//               messages and the constants every bind site reads. Lookup
	//               first - a reader arrives with a method name.
	//   /System     the boundaries: five crossings, one declaring crate and the
	//               host that implements it. A reader arrives with a capability
	//               and leaves with an element.
	//   /Workflow   the call: two five-stage paths, eight branches and five
	//               failures. A reader arrives with a symptom.
	//
	// None of the three is an audit: nothing on them is checked against a matrix
	// it does not own, and the matrix IS the reading. None is filed under
	// `/Doc/*` either - the manual is prose read top to bottom, and these are
	// registers read by row, which is why they are filed exactly.
	["/Protocol", "reading"],

	["/System", "reading"],

	["/Workflow", "reading"],

	// ─── THE ELEMENT DIRECTORY AND THE ELEMENT RECORD ────────────────────
	// Both are reading pages, and both declare `measure="full"` for the same
	// reason: each carries a grid the page has to read across its columns - the
	// directory its wall of sixteen, the record its related-element strip.
	//
	//   /Elements   a rail of the five territories, a measure of the record that
	//               opens the page and the wall under it. Not an audit: nothing
	//               on it is being checked, and the wall is a classification, not
	//               a matrix.
	//   /Element/*  a rail of the record's own parts, a measure of the record
	//               itself, and two chapters under it. The element page is the
	//               one place the site prints a full record, and a record is a
	//               document, not a dashboard.
	//
	// `/Elements` is filed exactly and `/Element/*` as a prefix: the two share
	// five letters and nothing else, and `LanguageOf` matches an exact entry
	// before a prefix, so `/Elements` can never be answered by `/Element/*`.
	["/Elements", "reading"],

	["/Element/*", "reading"],

	// ─── WORKSPACE ───────────────────────────────────────────────────────
	// The dashboard, the account surface and the request routes are workspaces:
	// places the reader operates, each with its destinations in a rail.
	["/Dashboard", "workspace"],

	["/Account", "workspace"],

	["/Contact/*", "workspace"],

	// The comparison is a workspace: a reader operates it. The rail is the
	// citations, the two panes are the substitution beside what carries over,
	// and the drawer is the check. It is not an audit - an audit is a claim
	// checked against a matrix, and this page's whole point is that the matrix
	// cannot check itself.
	["/Compare", "workspace"],

	// ─── AUDIT ───────────────────────────────────────────────────────────
	// The download record, the index, the verification route and the portal are
	// audits: one checks a token against four claims, another checks four tiers
	// against the same feature set.
	["/Download", "audit"],

	["/Contents", "audit"],

	["/Verify", "audit"],

	["/Portal", "audit"],

	// The status board is the audit the whole document needs: a ledger of the
	// facts that scope it, a matrix of every record's state, and the well that
	// re-reads it. It is the only route on the site whose matrix is partitioned
	// by column rather than read across one row set.
	["/Status", "audit"],

	// ─── ◎ RECORD ────────────────────────────────────────────────────────
	// One artifact, no tracks: the manual's index (a card grid), the blog index
	// (a card grid), the contact register wall, the dispatch trampoline, and the
	// four credential cards.
	["/Doc", "record"],

	["/Blog", "record"],

	["/Contact", "record"],

	["/Visit", "record"],

	// The specimen sheet is one artifact in the sense that matters: it has no
	// rail, no measure and no margin - the sheet at its head *is* its index, and
	// its bands are plates. Filing it under a language would impose the tracks
	// the page deliberately does not have. It is a lab route: served by `dum Run`,
	// removed from the production build, and this entry is filtered out with it.
	["/Specimen", "record"],

	// The states gallery is the same artifact at the other magnification: no
	// rail, no measure, one index of components and the conditions they are
	// asked. Filed beside the sheet it indexes, and filtered out with it.
	["/Specimen/States", "record"],

	["/Account/SignIn", "record"],

	["/Account/SignUp", "record"],

	["/Account/ForgotPassword", "record"],

	["/Account/ResetPassword", "record"],
];

/**
 * The register this build reads.
 *
 * A filed route is kept only if the build serves it. `/Specimen` is a lab surface -
 * served by `dum Run`, absent from production (`Function/Configuration/Lab.mjs`) -
 * and `/Contents` counts the register's entries per language, so an entry for a
 * page the host does not hold would print a figure the build cannot answer for.
 * `LanguageOf` already answers `record` for an unfiled path, so removing the entry
 * changes nothing else.
 */
export const RouteRegister: readonly (readonly [string, LayoutAnswer])[] =
	Filed.filter(([Pattern]) => Served(Pattern));

/** The route as the register stores it: no trailing slash, `/` stays `/`. */
const Normalise = (Path: string): string =>
	Path === "/" ? "/" : Path.replace(/\/+$/, "");

/**
 * The language a route is composed in.
 *
 * An exact filing is a claim about that route; a prefix is a claim about the
 * set it belongs to. So every exact entry is read first, and a prefix is only
 * consulted for a route that has none - which is what makes `/Doc`, `/Blog` and
 * `/Contact` reachable at all. Each of the three is filed as a record (an index
 * of cards) and each is covered by a prefix that files the set it opens
 * (`/Doc/*` reading, `/Blog/*` reading, `/Contact/*` workspace). Matched in one
 * pass, first match wins, the prefix answered first and the page's own entry was
 * dead: the manual's index printed the manual's language.
 *
 * An unfiled route answers `record` - not a guess and not an error. The
 * declaration strip then prints `◎ RECORD`, which is the grammar saying what is
 * true: this page has no tracks, or nobody has decided its composition yet.
 */
export const LanguageOf = (Path: string): LayoutSpec => {
	const Normal = Normalise(Path);

	for (const [Pattern, Key] of RouteRegister) {
		if (!Pattern.endsWith("*") && Normal === Pattern) return Languages[Key];
	}

	for (const [Pattern, Key] of RouteRegister) {
		if (!Pattern.endsWith("*")) continue;

		const Prefix = Pattern.slice(0, -1);

		if (Normal === Prefix.replace(/\/$/, "") || Normal.startsWith(Prefix)) {
			return Languages[Key];
		}
	}

	return Languages.record;
};

/**
 * Whether a route is filed under a language rather than falling back.
 *
 * The answer is the language's, not a second matcher's: a route filed as a
 * record is a route with a decided composition and no language, which is what
 * this predicate is asked about. Matching the register a second time here is how
 * `/Doc` came to be reported as filed while `LanguageOf` answered `record`.
 */
export const IsFiled = (Path: string): boolean =>
	LanguageOf(Path).key !== "record";

/** How many routes the register files under one language. */
export const CountOf = (Key: LayoutAnswer): number =>
	RouteRegister.filter(([, Entry]) => Entry === Key).length;

/**
 * The declaration strip's one string: `# LAYOUT / READING`.
 *
 * The `#` is the grammar's series marker and it is printed by the shell, so a
 * page that reads the strip can copy it into a note and it means the same thing
 * everywhere.
 */
export const Declaration = (Spec: LayoutSpec): string =>
	`# LAYOUT / ${Spec.name}`;

/**
 * What a page gets by declaring a language, as one printable line per track.
 * `/Contents` prints these under the language's row; a page prints the first
 * line in its declaration strip.
 */
export const Tracks = (Spec: LayoutSpec): readonly string[] =>
	Spec.gives.split("\u2001");

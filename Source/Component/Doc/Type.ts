/**
 * Type - the shapes the documentation surfaces render.
 *
 * One exported type per concept, and no React: the doc pages compose from
 * these shapes, and a component declares its own props on top of them.
 *
 * Three decisions worth reading twice:
 *
 * - `DocLink` is the one card shape. A page in a section grid, a way in above
 *   it, a worker in the backend panel and a rustdoc tile are all "a label, a
 *   note and somewhere to go", so a second shape would have forced a second
 *   card that renders the same three fields.
 * - `DocSection` is flat. The index the baseline rendered filed every page as
 *   its own card - the seven `Filesystem Footprint` pages are seven cards, not
 *   one card with seven rows - so a section carries a list of cards and no
 *   nested runs. The tree lives in the sidebar, where it is collapsible; the
 *   index is a wall of cards because a reader scans it.
 * - No shape carries a surface. The card's fill belongs to the card component
 *   (`System/Component/Doc/_Index.scss`), so the data can never alternate one
 *   section against the next.
 *
 * The index's closing archive borrows the Record layer's own `Archive` shape
 * rather than declaring a second one: `RecordArchive` is the block that renders
 * it, and a page hands a block the shape the block publishes (`DESIGN.md` §4.2).
 */
import type { Archive } from "../Record/Type.js";

/** One page, crate or destination in a documentation list. */
export interface DocLink {
	/** The collection id for a page; a stable slug for anything else. */
	Id: string;

	/** `navTitle` when the page has one, otherwise its `title`. */
	Label: string;

	/** The page's `description`, printed under the label. */
	Note?: string;

	/** Where the card leads. */
	Href: string;

	/**
	 * The card opens in a new tab. The `↗` arrow and the `target`/`rel` pair
	 * follow from this one flag; an internal destination renders `→` instead.
	 */
	Blank?: boolean;
}

/** One section of the index: a heading, then the cards filed under it. */
export interface DocSection {
	/** Anchor id, slugified from the heading, so `/Doc#elements` keeps working. */
	Id: string;

	/** The section's single `h2`. */
	Heading: string;

	/** The cards, in the collection's `order`. */
	Rows: readonly DocLink[];
}

/**
 * One of the index's reading paths, as the page renders it: a task, its
 * sentence, and the pages it walks in order.
 *
 * The authored table is `Content/Doc/Path.ts`; `BuildDocIndex` resolves each
 * step's collection id into the page's own title and route, so a renamed page
 * moves the path and never leaves a stale label behind.
 */
export interface DocPathStep {
	/** The step's position on the path, two digits: `01`. */
	readonly Mark: string;

	/** The page's own `title`. */
	readonly Label: string;

	/** The page's route. */
	readonly Href: string;

	/** One clause: why this page is on this path. */
	readonly Line: string;
}

/** One reading path: `# PATH_01`, its name, its sentence, its steps. */
export interface DocPath {
	/** The anchor id, e.g. `path-start`. */
	readonly Id: string;

	/** The record marker, printed verbatim: `# PATH_01`. */
	readonly Mark: string;

	/** The task's name. The path's `h3`. */
	readonly Name: string;

	/** One sentence: what the path is for. */
	readonly Note: string;

	/** The pages, in reading order. */
	readonly Steps: readonly DocPathStep[];
}

/**
 * One of the three ways in, above the sections. Its `Label` is the card's
 * `h2`: the baseline gave these three cards a level-two heading of their own
 * because they are not filed under a section.
 *
 * The shape stays because `DocCard`'s rank-2 arm is a live treatment - the
 * specimen sheet mounts it (`SpecimenReading`) - while no page's masthead does
 * any more: the index opens on the four reading paths, and its external
 * destinations print in the appendix.
 */
export type DocFeature = DocLink;

/**
 * How an appendix renders its body. The four appendices are four different
 * artifacts - a badge strip, a list of links with a sentence each, and a
 * two-column tile grid - and the component switches on this rather than on the
 * heading, so a heading is free to change without changing the body.
 *
 * `outside` shares `backend`'s body: both are a destination, its arrow and one
 * sentence, printed as a ruled list. Two kinds share one shape because the
 * shape is the fact (a link and its note), not the subject.
 */
export type DocAppendixKind =
	"architecture" | "backend" | "deployments" | "outside";

/** One closing artifact of the index, after the sections. */
export interface DocAppendix {
	/** Anchor id, slugified from the heading. */
	Id: string;

	/**
	 * The chapter's counted opening, printed verbatim by the band:
	 * `/OUTSIDE␁03␁DESTINATIONS`.
	 *
	 * It is composed by `BuildDocIndex` because the count is the artifact's own
	 * - the rows for three of the four kinds, the badge strip for the
	 * architecture panel - and a figure the component derived would have to know
	 * which of the two sets each kind counts. The label is the appendix's `Id`
	 * upper-cased, so the kicker and the anchor are the same word: a reader who
	 * follows `#outside` from the rail lands under `/OUTSIDE`.
	 */
	Kicker: string;

	/** The artifact's `h2`. */
	Heading: string;

	/** The sentence that opens the panel. */
	Lede: string;

	/** Which body this appendix renders. */
	Kind: DocAppendixKind;

	/** The artifact's rows, in the order they print. */
	Rows: readonly DocLink[];

	/**
	 * A strip of short links inside the panel: the sixteen elements, and
	 * nothing else. Lower-case `label`/`href` on purpose - this array is handed
	 * straight to the badge list, so no mapping layer sits between the data and
	 * the markup.
	 */
	Index?: readonly { readonly label: string; readonly href: string }[];
}

/**
 * One of the manual's five readings, as the index's opening register prints it.
 *
 * The word and the clause are `Content/Doc/Reading.ts`'s (`ReadingModes`); the
 * count is this page's - the number of pages the collection files under that
 * reading, derived in `BuildDocIndex` from the same `ReadingOf` the article's
 * strip calls. The register therefore states the manual's own distribution and
 * cannot disagree with the strip on any page.
 */
export interface DocReading {
	/** The word the metadata strip prints - `PROCEDURE`, `REFERENCE`. */
	readonly Name: string;

	/** One clause: what the reader leaves with after this reading. */
	readonly Note: string;

	/** How many pages of the collection are filed under this reading. */
	readonly Count: number;
}

/** The whole index, as the page receives it: the entrance, readings, paths, sections, appendices. */
export interface DocIndexData {
	/**
	 * The manual's entrance - the page a reader with no task in mind opens first.
	 *
	 * Absent when the collection files no such page; the index's opening chapter
	 * then prints the readings register alone, because a card to a page that does
	 * not exist is the one destination the landing page may not carry.
	 */
	Entrance?: DocLink;

	/**
	 * The five readings, in the atlas's order - the words every article's strip
	 * prints as `READING:`, with the pages filed under each.
	 */
	Readings: readonly DocReading[];

	/**
	 * The four reading paths, in print order - the page's opening chapter.
	 *
	 * They are the reader's route into the manual: a task, one sentence, and the
	 * pages to walk. The full directory follows them, filed by section, so a
	 * reader who has no task in mind can still scan all eighty-one cards.
	 */
	Paths: readonly DocPath[];

	/** The ten sections, in `SectionOrder`, empty sections dropped. */
	Sections: readonly DocSection[];

	/** The closing artifacts, in print order. */
	Appendices: readonly DocAppendix[];

	/**
	 * The index's closing archive: one row per section, its size in the marker
	 * column, its anchor as the destination. It is the page's table of contents
	 * in the record grammar - a reader who has scrolled the wall can see the
	 * whole map and how it is distributed in one screen, and each row jumps to
	 * the section it names.
	 */
	Archive: Archive;
}

/**
 * One field of a documentation page's metadata strip: `STATUS:` `PUBLISHED`,
 * `LAYER:` `ELEMENTS`, `COMPAT:` `UNAVAILABLE`.
 *
 * The label and the value are separate strings, and the shell renders them as
 * separate elements with U+2001 between the fields - the grammar `BlogIndex`
 * already renders, so a reader's assistive tech announces distinct fields
 * instead of one run-on line (`DesignSystem-Pages.md` §5).
 */
export interface DocStripItem {
	/** The field label with its colon, e.g. `STATUS:`, `COMPAT:`. */
	readonly Label: string;

	/** The field's value, e.g. `PUBLISHED`, `ELEMENTS`, `UNAVAILABLE`. */
	readonly Value: string;

	/**
	 * The value's ink. Absent means the surface's ink; `quiet` is a state that
	 * must not read as a positive claim (`UNAVAILABLE` - no false-positive
	 * green, DESIGN.md §1.5), `specimen` the one authenticated state. One tone
	 * per field, and at most one specimen in a strip.
	 */
	readonly Tone?: "quiet" | "specimen";
}

/** One heading, as the markdown pipeline that wrote its id reports it. */
export interface DocHeading {
	/** `1`-`6`: only `2` becomes a table-of-contents entry. */
	depth: number;

	/** The id the heading was given - the same string an anchor must use. */
	slug: string;

	/** The heading's text, markup stripped. */
	text: string;
}

/** One entry of the in-page table of contents. */
export interface DocTocItem {
	/** The heading's own text, as the markdown wrote it. */
	Label: string;

	/** `#slug` - the id the markdown pipeline gave that heading. */
	Href: string;
}

/** The in-page table of contents. Absent when the page needs none. */
export interface DocToc {
	/** The nav's own label, e.g. `On this page`. */
	Label: string;

	readonly Items: readonly DocTocItem[];
}

/**
 * The narrow slice of i18next's `TFunction` the doc builders take. A builder
 * receives `T` as an argument and never imports the i18n client, so the copy
 * stays at the call site and the module stays testable without a server.
 */
export type DocTranslate = (
	Key: string,

	Options: { readonly ns?: string; readonly defaultValue: string },
) => string;

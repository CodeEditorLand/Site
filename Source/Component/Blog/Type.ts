/**
 * Blog - the shapes the blog surface renders.
 *
 * Four shapes over two surfaces, and none of them is a content model. The
 * articles themselves stay markdown: their words, headings, tables and code lines
 * are the pipeline's to render, and moving them into data would make every future
 * edit a string edit inside a module. What lives here is only the apparatus
 * around them - the index rows, the in-page contents list and the trail's crumbs.
 *
 * Every array is `readonly`, and so are its elements, because a surface renders
 * the data a page hands it and never sorts, splices or pushes it.
 */
import type { OnwardCopy, OnwardRow } from "../../Content/More/Page.js";

/**
 * One article as the index lists it: what a reader needs to choose without
 * opening anything - what it is called, what it claims, what it is about, who
 * wrote it, when it was published, and how long it takes.
 *
 * `date` is the schema's `publishedAt` verbatim (`YYYY-MM-DD`), not a formatted
 * date: it is printed inside a `<time datetime>` and it sorts lexicographically,
 * so the order the index shows and the order the data carries are the same
 * order. `readTime` is the finished label (`"5 min read"`), derived once in
 * `Data.ts` so no template has to know the unit.
 */
export interface BlogRow {
	/** The article's route, e.g. `/Blog/BuildSystemDesign`. */
	readonly href: string;

	/** `publishedAt` verbatim, `YYYY-MM-DD`. */
	readonly date: string;

	/** The article's `title`, verbatim. */
	readonly title: string;

	/** The article's `summary`, verbatim. */
	readonly summary: string;

	/** The article's `author`, verbatim. */
	readonly author: string;

	/** The finished reading-time label, e.g. `5 min read`. */
	readonly readTime: string;

	/** The article's `tags`, in the order the frontmatter gives them. */
	readonly tags: readonly string[];
}

/**
 * One card's place in the archive's scatter: the two small integers the card
 * multiplies into its own offset and rotation.
 *
 * The values are derived from the row's POSITION, so the same collection order
 * always places the cards identically and two builds of one commit print the
 * same page. That is a property of the order, not of the article: inserting a
 * new entry shifts the seeds of every card after it, which is honest - the
 * archive is a sequence and its cards are placed along it. A per-article seed
 * would have to be derived from something stable like the slug, and that is a
 * different look (`--StaccatoSeed` is a position, not an identity), so it is a
 * separate decision if a collection ever wants it.
 */
export interface BlogSeed {
	/** The offset step: `.StaccatoCard` multiplies it into a few pixels. */
	readonly step: number;

	/** The phase step: the second axis of the same offset. */
	readonly phase: number;
}

/**
 * One row of the in-page contents list: a `##` heading's own words, linked by
 * the id the markdown pipeline actually wrote.
 *
 * `href` is `#` + the slug `render()` reported, never a slug re-derived here. A
 * hand-rolled slug function would disagree with the pipeline on the first
 * heading that carries punctuation or a link, and every such anchor would
 * silently land nowhere.
 */
export interface BlogTocItem {
	/** The heading's own words, verbatim - a contents list never paraphrases. */
	readonly label: string;

	/** The in-page target, including the leading `#`. */
	readonly href: string;
}

/** The contents list, or nothing: `BuildToc` returns `null` below the floor. */
export interface BlogToc {
	/** The nav's visible label and its accessible name. */
	readonly label: string;

	/** The article's `##` headings, in document order. */
	readonly items: readonly BlogTocItem[];
}

/**
 * One crumb of the trail above a blog page. The last crumb is the current page:
 * the trail prints it as a statement whatever `href` it carries.
 */
export interface BlogTrailItem {
	/** Printed verbatim; the `/LABEL` voice is the caller's to supply. */
	readonly label: string;

	/** Where the crumb leads. Absent on the current page. */
	readonly href?: string;
}

/**
 * The related reading at the close of an article, as the site's `Onward`
 * register: the rows and the copy that names them.
 *
 * `Data.ts`'s `RelatedOf` derives it from shared tags and returns `null` when the
 * piece stands alone, so the close prints nothing rather than an empty register.
 * The rows are the register's own shape, which is why this type is a container
 * and not a second row model.
 */
export interface BlogRelated {
	/** The rows, in the order they print. */
	readonly rows: readonly OnwardRow[];

	/** The register's copy: its head, its sentence, its provenance, its empty arm. */
	readonly copy: OnwardCopy;
}

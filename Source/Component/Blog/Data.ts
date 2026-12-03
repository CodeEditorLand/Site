/**
 * Blog - the derivations the blog surface needs, in one module.
 *
 * Nothing here is copy: the labels arrive from the page's i18n call, and this
 * module never imports the i18n client. What it owns is the ordering, the
 * reading-time label, the contents list, the ledger rows, the margin's notes and
 * the trail's crumbs, because those are the page's decisions and a template is
 * the wrong place to make them.
 *
 * Every derivation is total: an empty collection yields an empty row list, an
 * article with fewer headings than the floor yields no contents list, and an
 * article whose tags list is empty joins to an empty `TAGS:` value. None of them
 * throws on missing data, because a missing field is the schema's job to reject,
 * not this module's.
 */
import type { Aside, LedgerRow, MarginNote } from "../Record/Type.js";

import type { OnwardRow } from "../../Content/More/Page.js";

import type { BlogRelated, BlogRow, BlogToc, BlogTocItem } from "./Type.js";

/**
 * One collection entry, structurally.
 *
 * The shapes are declared here rather than imported from `astro:content` so
 * this module stays a plain `.ts`: the page passes its entries, which satisfy
 * this interface without a cast, and nothing in the file depends on the content
 * layer being available.
 */
export interface BlogEntry {
	/** The entry id, which the collection's loader preserves as the file name. */
	readonly id: string;

	/** The frontmatter, as `content.config.ts` validates it. */
	readonly data: {
		readonly title: string;

		readonly summary: string;

		readonly publishedAt: string;

		readonly tags: readonly string[];

		readonly author: string;

		readonly readTime: number;
	};

	/** The markdown source, used only to answer "does this carry a diagram?". */
	readonly body?: string;
}

/** One heading as `render()` reports it: the pipeline's own slug, not a guess. */
export interface BlogHeading {
	readonly depth: number;

	readonly slug: string;

	readonly text: string;
}

/**
 * How many `##` headings an article needs before it is worth a contents list.
 *
 * The card sets the floor at five. Two or three headings read as a document
 * that happens to have sections; five read as a document you navigate.
 */
export const TocFloor = 5;

/**
 * The reading-time label: the schema's number plus the site's unit.
 *
 * The number is printed as given - never rounded, never recomputed from a word
 * count - so a frontmatter `readTime: 5` and the label `5 min read` are the
 * same fact.
 */
export const ReadTimeLabel = (Minutes: number, Unit: string): string =>
	`${Minutes} ${Unit}`;

/**
 * The index rows: every entry, newest first.
 *
 * `publishedAt` is `YYYY-MM-DD`, so a plain string comparison is a date
 * comparison and no `Date` object is constructed - a date is never re-parsed
 * into a timezone. Two articles published on the same day are ordered by title
 * so the list is stable between builds rather than dependent on readdir order.
 */
export const BuildRows = (
	Entries: readonly BlogEntry[],

	MinRead: string,
): readonly BlogRow[] =>
	[...Entries]
		.sort(
			(A, B) =>
				B.data.publishedAt.localeCompare(A.data.publishedAt) ||
				A.data.title.localeCompare(B.data.title),
		)
		.map((Entry) => ({
			href: `/Blog/${Entry.id}`,
			date: Entry.data.publishedAt,
			title: Entry.data.title,
			summary: Entry.data.summary,
			author: Entry.data.author,
			readTime: ReadTimeLabel(Entry.data.readTime, MinRead),
			tags: Entry.data.tags,
		}));

/**
 * The in-page contents list from the article's own `##` headings, or `null`
 * when the article has fewer than `Minimum` of them.
 *
 * Only depth 2: an article's `###` headings are its sections' own divisions,
 * and a contents list that mirrors every level is a second table of contents
 * rather than an index into the piece.
 */
export const BuildToc = (
	Headings: readonly BlogHeading[],

	Label: string,

	Minimum: number = TocFloor,
): BlogToc | null => {
	const Second: readonly BlogTocItem[] = Headings.filter(
		(Heading) => Heading.depth === 2,
	).map((Heading) => ({
		label: Heading.text,
		href: `#${Heading.slug}`,
	}));

	return Second.length >= Minimum ? { label: Label, items: Second } : null;
};

/**
 * Does this article carry a Mermaid fence?
 *
 * The page asks so it can mount the client-side renderer only where a diagram
 * exists: five of the eight articles carry a fence and three carry none, and
 * loading a diagram engine for the three would be a page weight nothing on the
 * page needs.
 */
export const HasDiagram = (Body: string | undefined): boolean =>
	Body?.includes("```mermaid") ?? false;

// ─── THE MARGIN ───────────────────────────────────────────────────────────
//
// The article's apparatus, derived from the article itself. Nothing here is a
// second copy of a fact the opening already prints: the summary is built from
// the same frontmatter the opening renders, and the notes are built from the
// article's own id, date and section count. That is why the margin can repeat
// the opening's facts without the two ever disagreeing.

/**
 * The manual page that keeps each article's subject current.
 *
 * A blog piece is dated; the manual is not. Every article on this site describes
 * something the documentation also describes, and the margin's third note points
 * at that page - so a reader who needs the current version knows where it is.
 *
 * The map is by article id rather than by tag because two articles can share a
 * tag and need different pages. An article with no entry prints no manual note
 * at all: a note that guessed a destination would be a claim the site cannot
 * back.
 */
const ManualFor: Readonly<Record<string, string>> = {
	ApplicationStartupHandshake: "architecture",

	BuildSystemDesign: "build-pipeline",

	CC0OpenSource: "why-cc0",

	EffectTypeScriptArchitecture: "why-effect-ts",

	ExtensionHostDeepDive: "cocoon",

	LocalFirstPhilosophy: "local-first-protocol",

	TauriDesktopIntegration: "why-tauri",

	VSCodeCompatibility: "vscode-api-coverage",
};

/** The note's destination: its printed label, its route and whether it resolves. */
export interface ManualTarget {
	readonly label: string;

	readonly href: string;

	readonly state: "ok" | "gone";
}

/**
 * The manual note's destination, resolved against the doc collection the page
 * already loaded.
 *
 * `state` is the point: a note that names a page the build does not contain
 * prints the tombstone (`◎ TARGET GONE` with the route struck through) rather
 * than an anchor that leads to the 404. The page resolves it at build time, so
 * the note can never claim a destination the manual has dropped.
 */
export const ManualTargetFor = (
	ArticleId: string,

	DocIds: readonly string[],
): ManualTarget | undefined => {
	const Doc = ManualFor[ArticleId];

	if (Doc === undefined) return undefined;

	return {
		label: `/DOC/${Doc.toUpperCase()}`,

		href: `/Doc/${Doc}`,

		state: DocIds.includes(Doc) ? "ok" : "gone",
	};
};

/**
 * The margin's summary: the facts the opening above does not already carry.
 *
 * The opening prints the author, the date, the reading time and the tags - the
 * four facts a reader decides with - so the margin does not restate them. It
 * prints the two facts that belong to the reading itself: how many sections
 * the piece has (a nine-section piece and a two-section piece are different
 * commitments) and the file the piece was read from. The date, the author and
 * the tags keep their owning position in the opening; the margin is apparatus,
 * not a second header.
 */
export const BuildSummary = (
	Entry: BlogEntry,

	Sections: number,
): readonly LedgerRow[] => [
	{ key: "SECTIONS:", value: String(Sections) },

	{ key: "SOURCE:", value: `Source/Content/blog/${Entry.id}.md`, code: true },
];

/**
 * The margin's notes: three annotations, in the order they hang.
 *
 * A note is a claim with a source, and all three are true of every article by
 * construction - which is the only kind of copy a shared surface may carry. The
 * shape note changes with the article (a piece with no sections has no
 * register, and says so); the date note carries the article's own date; the
 * manual note is omitted when the article names no manual page.
 */
export const BuildNotes = (
	Entry: BlogEntry,

	Sections: number,

	Manual: ManualTarget | undefined,

	HasRegister: boolean,
): readonly MarginNote[] => {
	const Notes: MarginNote[] = [
		{
			index: "NOTE_01",

			label: "THE DATE",

			body: `Every figure quoted in this piece is as of ${Entry.data.publishedAt}. The piece is not revised after publication; the manual is.`,

			source: `Source/Content/blog/${Entry.id}.md`,
		},

		{
			index: "NOTE_02",

			label: "THE SHAPE",

			body: HasRegister
				? `The piece opens at \`##\`: its title is the page's only \`h1\`, and the ${Sections} sections under it are what the register in this margin lists.`
				: Sections > 0
					? `The piece has ${Sections} sections, below the five-section floor, so this margin prints no register: it is short enough to read in one run.`
					: "The piece opens at `##` and runs without sections, which is why this margin prints no register: there is nothing to list, and an empty list would be a lie about the piece's shape.",

			source: "Source/Component/Blog/BlogArticle.astro",
		},
	];

	if (Manual !== undefined) {
		Notes.push({
			index: "NOTE_03",
			label: "THE MANUAL",
			body:
				Manual.state === "ok"
					? "The subject has a page in the manual, which is the version kept current. Read that page before relying on this one."
					: "The manual page this piece names is not in this build. The note keeps the route so the gap stays visible instead of becoming a link that lands on the 404.",
			link: Manual,
			source: "/DOC",
		});
	}

	return Notes;
};

/**
 * The margin's folded aside: what the piece does not cover.
 *
 * Three rows, and the third is an honest `UNAVAILABLE`: the site publishes one
 * language, so there are no translations to point at, and a blank cell would
 * read as "translations exist and are being prepared".
 */
export const BuildAside = (Entry: BlogEntry): Aside => ({
	index: "ASIDE_01",
	label: "WHAT THIS PIECE DOES NOT COVER",
	line: "This is an article, not a specification.",
	rows: [
		{
			key: "ERRATA:",
			value: "Filed through the amendment route. The piece is not edited in place.",
		},
		{
			key: "VERSIONS:",
			value: `The piece describes the tree as it stood on ${Entry.data.publishedAt}.`,
		},
		{
			key: "TRANSLATIONS:",
			value: "UNAVAILABLE - the site publishes one language.",
		},
	],
	source: `Source/Content/blog/${Entry.id}.md`,
});

/**
 * The register's empty sentence: what the margin says when the article has too
 * few sections to list.
 */
export const RegisterEmpty =
	"No register: this piece has fewer than five sections, so it is read in one run rather than navigated. The heading floor is five because two or three headings read as a document that happens to have sections.";

/**
 * The trail's crumbs, written into the site's one grammar.
 *
 * The rule moved to `Component/Route/Trail.ts`, beside the component it feeds:
 * a rule every surface obeys cannot be owned by the first surface that needed
 * it, and the manual's labels come from i18n and from the collection just as the
 * blog's do. This module re-exports it so the two blog surfaces that import
 * `TrailOf` from here keep working unchanged.
 */
export { TrailOf } from "../Route/Trail.js";

// ─── THE CLOSE ───────────────────────────────────────────────────────────────

/**
 * The related reading at the close of an article, as the site's `Onward` register.
 *
 * The relation is a SHARED TAG, and nothing else. A blog has no series, no
 * chapter and no pager, so the only genuine "read this next" this collection can
 * back is "these two pieces are filed under the same subject" - and the register
 * prints the shared tags in the row's `want` column so the reader can see the
 * relation rather than take it on trust.
 *
 * Three rules keep it a register and not a second archive:
 *
 * - **Only a real relation.** A piece that shares no tag is not related, and the
 *   close prints nothing rather than filling the slot. `null` is the honest
 *   answer for the piece that stands alone.
 * - **Never a link the prose already carries.** A piece the article's own
 *   markdown links is dropped: a register that repeats the body's links is the
 *   second copy of a navigation, not a way on.
 * - **Three at most**, ordered by how many tags the pair shares and then by the
 *   newer publication. Eight entries would make the close a third of the index.
 *
 * The order is derived, so two builds of one collection close identically.
 */

/** How many related pieces the close will list. */
const RelatedLimit = 3;

/** The site's em-quad separator, which no other space may stand in for. */
const Quad = "\u2001";

export const RelatedOf = (
	Entry: BlogEntry,

	Entries: readonly BlogEntry[],
): BlogRelated | null => {
	const Own = new Set(Entry.data.tags);

	if (Own.size === 0) return null;

	const Body = Entry.body ?? "";

	const Rows: OnwardRow[] = Entries.filter((Other) => Other.id !== Entry.id)
		.map((Other) => ({
			Other,

			Shared: Other.data.tags.filter((Tag) => Own.has(Tag)),
		}))
		.filter(
			({ Other, Shared }) =>
				Shared.length > 0 && !Body.includes(`/Blog/${Other.id}`),
		)
		.sort(
			(A, B) =>
				B.Shared.length - A.Shared.length ||
				B.Other.data.publishedAt.localeCompare(
					A.Other.data.publishedAt,
				),
		)
		.slice(0, RelatedLimit)
		.map(({ Other, Shared }) => ({
			mark: "/",

			want: `THE SAME SUBJECT: ${Shared.map((Tag) => Tag.toUpperCase()).join(Quad)}`,

			where: Other.data.title.toUpperCase(),

			href: `/Blog/${Other.id}`,

			note: Other.data.summary,
		}));

	if (Rows.length === 0) return null;

	return {
		rows: Rows,

		copy: {
			index: `ONWARD / 0${Rows.length}`,

			label: "/FURTHER READING",

			statement:
				"Every article here is filed under the tags its own frontmatter declares. The register lists the pieces that share a subject with this one, and the tags they share; a piece that shares none is not listed, and a piece the text above already links is not listed twice.",

			note: `SOURCE: SOURCE/CONTENT/BLOG${Quad}THE FRONTMATTER'S OWN TAGS`,

			empty: "This piece shares no tag with any other article filed here, so there is no further reading to hand over.",
		},
	};
};

/**
 * Reading - which of the five reading tasks a manual page is for, and the
 * genuine related close a page can state at its foot.
 *
 * ─── THE FIVE MODES ───────────────────────────────────────────────────────
 * `DOCUMENT-ATLAS.md` files the manual's articles by the job a reader arrives
 * with, not by the shape of the page, and gives each job an anatomy:
 *
 *   EXPLANATION   title / abstract / measured explanation / cited inset / related
 *   PROCEDURE     outcome / prerequisites / ordered stages / actual commands
 *                 / expected result / recovery
 *   ARCHITECTURE  identity / diagram or plate / component map / trace / source
 *   REFERENCE     scope / local index / tables / definitions / examples / source
 *   DECISION      question / constraints / real alternatives / rationale / tradeoffs
 *
 * Measured against the current tree (2026-12-02), the shell already prints that
 * anatomy on every page: `DocArticle` owns the title, the standfirst and the
 * metadata strip; `DocLayout` pins the local index over the tree; `DocArticle`'s
 * plate arm carries the evidence; the fenced blocks become wells with their own
 * provenance (`Well.ts`); `RecordMargin` carries the correction route and
 * `RecordInset` the page's extent. What no page said was WHICH of the five jobs
 * it was for, so a reader met the same frame on a decision page and on an
 * installation page, and the only pages whose bodies differed were the two the
 * route special-cased by name.
 *
 * So this module states the mode as a typed fact about the page. It is the one
 * owner of the assignment, it is derived from the manual's own filing (the
 * section a page is filed under, with an override where the section mixes
 * tasks), and the route prints its `Name` in the metadata strip.
 *
 * The test behind the table is the reader's, and it is the same test the atlas
 * uses: does the reader leave with something to DO (procedure), something to
 * UNDERSTAND (explanation), a system to MAP (architecture), a fact to LOOK UP
 * (reference), or a choice to MAKE (decision)? A section whose pages all answer
 * the same question takes one row; a section that mixes them lists its pages.
 *
 * ─── THE RELATED CLOSE ────────────────────────────────────────────────────
 * `DOCUMENT-ATLAS.md` asks a page to close with previous/next AND a genuine
 * related destination, and `CODE-STUDIES.md` 28 forbids the second being a
 * directory: if the full list is already in the tree, do not print it again.
 *
 * Two relations in this manual are genuine, are NOT a directory, and are not
 * stated anywhere the reader can see:
 *
 * - **The other reading of the same element record.** Sixteen elements are
 *   documented twice - an overview in `Elements` and a deep dive in `Deep Dive`
 *   - and the two spellings (`air`, `deep-dive-air`) resolve to one record
 *   (`ElementForSlug`). The two pages sit in different layers, so neither the
 *   tree nor `DocLayer` puts them together; measured 2026-12-02, ten overview
 *   pages never link their deep dive and four deep dives never link their
 *   overview.
 * - **The same build at another depth.** `installation`, `getting-started` and
 *   `quickstart` walk one task for three readers (system requirements and
 *   signing; every step spelled out; the commands alone), and they are filed in
 *   two different sections, so the tree separates them too.
 *
 * Both arms are filtered by what the page's own prose already carries: a
 * destination the markdown already links is dropped from the register, so the
 * register is strictly additive and never reprints a bullet the reader has just
 * scrolled past. A page whose prose already hands over every related reading
 * gets no register at all - which is the honest answer, and is why the arm
 * returns `null` rather than an empty block.
 *
 * Nothing here invents a relation. A page that is neither an element record nor
 * one of the three build pages returns `null`, and its close stays the layer
 * statement and the pager.
 */
import type { OnwardCopy, OnwardRow } from "../More/Page.js";

import type { FieldRecord } from "../Record/FieldRecord.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/**
 * The five reading tasks a manual page can be for.
 *
 * The names are the atlas's own; the route upper-cases them for the strip
 * (`Names` below), so the type stays readable in code and the page prints the
 * record grammar's capital.
 */
export type ReadingMode =
	"explanation" | "procedure" | "architecture" | "reference" | "decision";

/** One page's reading task: the mode, and the word the strip prints for it. */
export interface Reading {
	/** The task, as the atlas names it. */
	readonly Mode: ReadingMode;

	/** The word the metadata strip prints - `PROCEDURE`, `REFERENCE`. */
	readonly Name: string;
}

/**
 * The mode each section files its pages under, as the manual's own filing.
 *
 * A section is a shelf, and most shelves hold one kind of reading: every page
 * of `Why Land` argues a choice, every page of `Deep Dive` maps a system, and
 * every page of `Workflows` traces one mechanism's phases - the reader leaves
 * knowing what the software does, not what to do, which is `architecture` and
 * not `procedure`.
 *
 * `Telemetry` is declared in `SectionOrder` and holds no page today; it is in
 * the table because a page filed there later must not fall to the fallback
 * silently. A section that is not in `SectionOrder` at all is the one case the
 * fallback exists for.
 */
const Sections: Readonly<Record<string, ReadingMode>> = {
	Start: "explanation",

	Guide: "procedure",

	Elements: "architecture",

	"Deep Dive": "architecture",

	Workflows: "architecture",

	"Why Land": "decision",

	Reference: "reference",

	Development: "reference",

	Telemetry: "reference",

	"Low-Level Shim": "architecture",

	Coverage: "reference",
};

/**
 * The pages whose reading task is not their section's.
 *
 * `Start` opens with an explanation and then files a procedure and an
 * architecture document under it; `Guide` is mostly procedures but its two
 * look-up pages are references; `Development` is mostly references but four of
 * its pages are things to carry out - `contributing`, `extension-development`,
 * `troubleshooting` and `dependency-management`, whose three step lists are the
 * page - and one is a history to understand;
 * `Reference` files the build pipeline and the workflow overview, and both map a
 * system rather than stating a fact to look up. `cocoon-vscode-validation` is
 * filed under `Elements` but reports what a validation run found, which is a
 * reference and not an element's anatomy.
 */
const Overrides: Readonly<Record<string, ReadingMode>> = {
	installation: "procedure",

	"project-structure": "architecture",

	configuration: "reference",

	"api-reference": "reference",

	contributing: "procedure",

	"extension-development": "procedure",

	troubleshooting: "procedure",

	"dependency-management": "procedure",

	"development-history": "explanation",

	"local-first-protocol": "architecture",

	"build-pipeline": "architecture",

	"workflow-overview": "architecture",

	"cocoon-vscode-validation": "reference",
};

/** The strip's word for each mode. */
const Names: Readonly<Record<ReadingMode, string>> = {
	explanation: "EXPLANATION",

	procedure: "PROCEDURE",

	architecture: "ARCHITECTURE",

	reference: "REFERENCE",

	decision: "DECISION",
};

/**
 * One reading, as the index's register prints it: the word the article strip
 * prints, and the anatomy a reader leaves with.
 *
 * The `Note` is the atlas's own anatomy for that job, compressed to one clause.
 * It states what the reading gives a reader, never what the software does - a
 * reading is a fact about the manual's filing, and the index is the one page
 * that can state it without claiming anything about Land.
 */
export interface ReadingModeRow {
	/** The task, as the atlas names it. */
	readonly Mode: ReadingMode;

	/** The word the metadata strip prints - `PROCEDURE`, `REFERENCE`. */
	readonly Name: string;

	/** One clause: what the reader leaves with after this reading. */
	readonly Note: string;
}

/**
 * The five readings, in the atlas's order.
 *
 * This is the register the documentation index opens on. It exists because the
 * article's strip prints `READING: PROCEDURE` on every page and nothing anywhere
 * said what the five words mean; the index is the manual's landing, so the
 * vocabulary is explained there, once, with the number of pages filed under each
 * word (`Function/Doc/BuildDocIndex.ts` counts the collection).
 *
 * The order is the atlas's - explanation, procedure, architecture, reference,
 * decision - and it is not sorted by anything: it is the order the anatomies are
 * documented in, and a register that re-sorted itself by count would move every
 * row whenever a page was filed.
 */
export const ReadingModes: readonly ReadingModeRow[] = [
	{
		Mode: "explanation",

		Name: Names.explanation,

		Note: "The reader leaves with something to understand: a title, an abstract, one measured explanation, and the evidence it cites.",
	},

	{
		Mode: "procedure",

		Name: Names.procedure,

		Note: "The reader leaves with something to do: an outcome, its prerequisites, the ordered stages, and the commands that run.",
	},

	{
		Mode: "architecture",

		Name: Names.architecture,

		Note: "The reader leaves with a system to map: its identity, its components, the trace through them, and the source that proves it.",
	},

	{
		Mode: "reference",

		Name: Names.reference,

		Note: "The reader leaves with a fact to look up: the scope, the local index, the tables, and the definitions.",
	},

	{
		Mode: "decision",

		Name: Names.decision,

		Note: "The reader leaves with a choice to make: the question, the constraints, the real alternatives, and the trade.",
	},
];

/**
 * The reading task a page is for.
 *
 * `Slug` is the collection id (`deep-dive-air`), `Section` the frontmatter's
 * `section` as the page writes it (`Deep Dive`). The override wins, then the
 * section, then `reference` - the honest default for a page whose filing the
 * table does not know, because a page that states facts is the one kind that
 * never misleads a reader about what to do with it.
 */
export const ReadingOf = (Slug: string, Section: string): Reading => {
	const Mode = Overrides[Slug] ?? Sections[Section] ?? "reference";

	return { Mode, Name: Names[Mode] };
};

/** A manual page, as the related arms need it: its id and the words it prints. */
export interface PageRef {
	/** The collection id, e.g. `getting-started`. */
	readonly Id: string;

	/** The page's `title`, so a register can name it the way the page names itself. */
	readonly Title: string;
}

/** The related close a page can print: the site's `Onward` register and its rows. */
export interface RelatedClose {
	/** The destinations, in print order. Never empty - a page with none gets `null`. */
	readonly rows: readonly OnwardRow[];

	/** The register's own copy. */
	readonly copy: OnwardCopy;
}

/** A slug with its regex metacharacters neutralised, for `Carried`'s pattern. */
const Escape = (Value: string): string =>
	Value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Whether the page's markdown already links a destination.
 *
 * The guard matters: `/Doc/air` is a prefix of `/Doc/airflow`, so the slug has
 * to be followed by something that cannot continue it. A markdown link is
 * `](/Doc/<slug>)`, and the pipeline also accepts a trailing `#anchor`, so the
 * character after the slug is the one that proves the link ends there.
 */
const Carried = (Body: string, Slug: string): boolean =>
	new RegExp(`/Doc/${Escape(Slug)}(?![a-z0-9-])`, "i").test(Body);

/** The two spellings one element record is documented under. */
const Spellings = (Record: FieldRecord): readonly string[] => [
	Record.Id,

	`deep-dive-${Record.Id}`,
];

/**
 * The other reading of the same element record, when the page does not already
 * carry it.
 *
 * The register's row is written from what each spelling IS: the overview states
 * the element's role, boundary, working register and the plate the build carries
 * for it; the deep dive states the modules, the configuration, the sequence and
 * the limits. `output` has no deep dive in the tree, so it gets no register -
 * the arm asks the collection, never the record list, whether the sibling exists.
 */
const ElementRelated = (
	Slug: string,

	Record: FieldRecord,

	Pages: readonly PageRef[],

	Body: string,
): RelatedClose | null => {
	const Sibling = Spellings(Record)
		.filter((Candidate) => Candidate !== Slug)
		.find((Candidate) => Pages.some((Page) => Page.Id === Candidate));

	if (Sibling === undefined || Carried(Body, Sibling)) return null;

	const IsDeepDive = Slug === `deep-dive-${Record.Id}`;

	return {
		rows: [
			{
				mark: "/",

				want: IsDeepDive
					? "THE SAME ELEMENT, STATED AS ITS ROLE AND BOUNDARY"
					: "THE SAME ELEMENT, AT IMPLEMENTATION DEPTH",

				/* The record's own name and the reading's kind, never the
				   sibling's title: `Air - Deep Dive` printed beside the word
				   `DEEP DIVE` names the same thing twice. */
				where: `${Record.Title.toUpperCase()}${Quad}${
					IsDeepDive ? "OVERVIEW" : "DEEP DIVE"
				}`,

				href: `/Doc/${Sibling}`,

				note: IsDeepDive
					? "The element's role, its working register and the plate the build carries for it - the short reading of this record."
					: "The modules, the configuration, the sequence and the limits this overview does not state.",
			},
		],

		copy: {
			index: "ONWARD / 01",

			label: "/THE OTHER READING OF THIS RECORD",

			statement:
				"This element is documented twice, and the page above is one of the two. The other is filed under its own name in another layer of the manual, which is why the tree does not put them side by side.",

			note: `SOURCE: SOURCE/CONTENT/DOC${Quad}BOTH SPELLINGS RESOLVE TO ONE RECORD`,

			empty: "Both readings of this record are already linked above, so there is no second one to hand over.",
		},
	};
};

/**
 * The three depths of the same build, and what each is for.
 *
 * The words are the pages' own descriptions: `quickstart` is the minimal
 * reference for a reader who already knows the repository, `getting-started` is
 * the step-by-step walkthrough, and `installation` starts at the system
 * requirements and ends at code signing and the artifact paths.
 */
const BuildTask: readonly {
	readonly Slug: string;

	readonly Want: string;

	readonly Note: string;
}[] = [
	{
		Slug: "quickstart",

		Want: "THE SAME BUILD, IN THE COMMANDS ALONE",

		Note: "The two-step flow and the profiles, for a reader who already knows their way around the repository.",
	},

	{
		Slug: "getting-started",

		Want: "THE SAME BUILD, WITH EVERY STEP SPELLED OUT",

		Note: "A step-by-step walkthrough: the environment it expects, the compilation, and the failures it names.",
	},

	{
		Slug: "installation",

		Want: "THE SAME BUILD, FROM THE FIRST PREREQUISITE",

		Note: "System requirements, the submodule clone, the build profiles, the artifact paths and macOS code signing.",
	},
];

/**
 * The same build at another depth, for the three pages that walk it.
 *
 * Rows are dropped for a page the collection does not carry and for a page the
 * prose already links, so a page that hands over both of the others gets no
 * register.
 */
const BuildRelated = (
	Slug: string,

	Pages: readonly PageRef[],

	Body: string,
): RelatedClose | null => {
	if (!BuildTask.some((Depth) => Depth.Slug === Slug)) return null;

	const Rows: OnwardRow[] = BuildTask.filter((Depth) => Depth.Slug !== Slug)
		.filter(
			(Depth) =>
				Pages.some((Page) => Page.Id === Depth.Slug) &&
				!Carried(Body, Depth.Slug),
		)
		.map((Depth) => ({
			mark: "/",

			want: Depth.Want,

			where:
				Pages.find(
					(Page) => Page.Id === Depth.Slug,
				)?.Title.toUpperCase() ?? Depth.Slug.toUpperCase(),

			href: `/Doc/${Depth.Slug}`,

			note: Depth.Note,
		}));

	if (Rows.length === 0) return null;

	return {
		rows: Rows,

		copy: {
			index: `ONWARD / 0${Rows.length}`,

			label: "/THE SAME BUILD AT ANOTHER DEPTH",

			statement:
				"Three pages walk one build from source, written for three different readers. The page above is one of them; the register lists the depths it does not already link to.",

			note: `SOURCE: SOURCE/CONTENT/DOC${Quad}THREE DEPTHS, ONE TASK`,

			empty: "Every depth of this build is already linked above, so there is no second one to hand over.",
		},
	};
};

/**
 * The genuine related close for a page, or `null` when it has none.
 *
 * The element arm is tried first because a page about an element is about one
 * record before it is about a task; the build arm covers the three pages that
 * walk the build; every other page returns `null` and keeps the close it has -
 * the layer statement, the pager, and the prose's own related list.
 */
export const RelatedOf = (
	Slug: string,

	Record: FieldRecord | undefined,

	Pages: readonly PageRef[],

	Body: string,
): RelatedClose | null =>
	Record !== undefined
		? ElementRelated(Slug, Record, Pages, Body)
		: BuildRelated(Slug, Pages, Body);

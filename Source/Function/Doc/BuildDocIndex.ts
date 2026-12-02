/**
 * BuildDocIndex - the documentation index's complete data.
 *
 * The index is the wall of cards the baseline rendered, not a map of rows: one
 * card per page, one section per heading - and, above them, the four reading
 * paths that are the reader's route into the manual.
 *
 * Six things this module decides so the page does not have to:
 *
 * - **The paths are resolved, not authored twice.** `Content/Doc/Path.ts` owns
 *   the task names, the sentences and the step ids; this module resolves each id
 *   into the page's own title and route, and throws on an id the collection does
 *   not file. A path cannot print a page that no longer exists.
 * - **Order.** Entries arrive already sorted by `order` (the page sorts the
 *   collection once) and are grouped by `section` in `SectionOrder` order. No
 *   card is ever re-sorted here, so a page's position is the position the
 *   collection gave it, and `order` ties stay in collection order.
 * - **No runs.** A page's `group` (`Filesystem Footprint` is the only one today)
 *   does NOT collapse seven cards into one: the baseline filed all seven as
 *   their own cards with their own titles, and a card is what a reader scans.
 *   The group survives in the sidebar, where it is a collapsible level.
 * - **No kicker and no count.** The baseline's section headings were the
 *   section name alone; the page count was never printed on the index. Adding
 *   one would be inventing a fact the reference does not carry.
 * - **Four appendix bodies, one component.** The closing artifacts differ in
 *   shape - a badge strip, a ruled list of destinations with a sentence each, a
 *   tile grid - so each band carries a `Kind` and `DocAppendix.astro` switches on
 *   it. The rows are the same `DocLink` every card uses. The three external ways
 *   in are one of those panels now: they were the page's masthead, and they are
 *   destinations outside the manual, which is what the appendix is for.
 * - **The closing archive is derived, never written.** `BuildArchive` maps the
 *   sections it was just given, so the ten rows, their order and their sizes are
 *   the grid's own - a section that gains a page gains it in the archive in the
 *   same build, and the header's count is the length of that list. No count is
 *   printed beside a section heading (the baseline printed none there); the one
 *   number on the page is the archive's, and it is the sum of its rows.
 *
 * Copy stays at the call site: every label and sentence below comes from an
 * existing i18n key, read through the `T` the page passes in. This module never
 * imports the i18n client.
 */
import type { CollectionEntry } from "astro:content";

import type {
	DocAppendix,
	DocAppendixKind,
	DocIndexData,
	DocLink,
	DocPath,
	DocReading,
	DocSection,
	DocTranslate,
} from "../../Component/Doc/Type.js";

import { DocPaths } from "../../Content/Doc/Path.js";

import { ReadingModes, ReadingOf } from "../../Content/Doc/Reading.js";

import { Padded } from "../../Component/Record/RegisterLine.js";
import type { Archive } from "../../Component/Record/Type.js";

import { SectionOrder, Slugify } from "./BuildDocSidebar.js";

/** The one card constructor: every list below is built through it. */
const Row = (
	Id: string,

	Label: string,

	Href: string,

	Note?: string,

	Blank?: boolean,
): DocLink => ({
	Id,
	Label,
	Href,
	...(Note ? { Note } : {}),
	...(Blank ? { Blank } : {}),
});

/**
 * One card per page, in the order the collection already put them.
 *
 * The card's label is the page's `title`, NOT its `navTitle`. The baseline made
 * that distinction: the rail printed the short `navTitle` ("Sky", "Overview")
 * because a rail is a list of destinations, and the index printed the full
 * `title` ("Sky: UI Component Layer", "Filesystem Footprint") because a card is
 * a thing a reader chooses between. Using `navTitle` here would silently rename
 * every card whose two names differ.
 */
const ToCards = (Entries: CollectionEntry<"doc">[]): DocLink[] =>
	Entries.map((Entry) =>
		Row(
			Entry.id,

			Entry.data.title,

			`/Doc/${Entry.id}`,

			Entry.data.description,
		),
	);

/** The sixteen elements, as the architecture panel's badge strip. */
const Element = [
	"Mountain",

	"Cocoon",

	"Wind",

	"Sky",

	"Air",

	"Cache",

	"Echo",

	"Common",

	"Vine",

	"Mist",

	"Rest",

	"Output",

	"Grove",

	"Worker",

	"SideCar",

	"Maintain",
];

/**
 * The four reading paths, resolved against the collection.
 *
 * A step is authored as a collection id and one clause (`Content/Doc/Path.ts`);
 * its label and route are the entry's. The label is the page's full `title`, the
 * same rule the cards below use - a path is a reading list, and the reader is
 * choosing a page, not a rail entry.
 *
 * An id the collection does not file is an ERROR, not a silent drop: the path
 * would otherwise print a route nobody authored, and its step count would
 * disagree with the pages under it. `Content/Record/Process.ts` refuses the same
 * way for the same reason.
 */
const BuildPaths = (
	Entries: CollectionEntry<"doc">[],

	T: DocTranslate,
): readonly DocPath[] => {
	const ById = new Map(Entries.map((Entry) => [Entry.id, Entry]));

	return DocPaths(T).map((Path) => ({
		...Path,

		Steps: Path.Steps.map((Step, Position) => {
			const Entry = ById.get(Step.Id);

			if (Entry === undefined) {
				throw new Error(
					`Function/Doc/BuildDocIndex.ts: ${Path.Mark} names ${Step.Id}, and the collection files no such page.`,
				);
			}

			return {
				Mark: String(Position + 1).padStart(2, "0"),

				Label: Entry.data.title,

				Href: `/Doc/${Entry.id}`,

				Line: Step.Line,
			};
		}),
	}));
};

/**
 * The five readings, with the number of pages the collection files under each.
 *
 * `ReadingModes` owns the words and the clauses; this module counts. The count is
 * the same `ReadingOf` the article's metadata strip calls, run over every entry,
 * so the register's figure and the strip's word are one assignment: a page
 * re-filed into another reading moves both in the same build.
 *
 * A reading with no page prints `00` rather than vanishing: the register is the
 * manual's vocabulary, and a word that is currently unused is still one of the
 * five - dropping the row would leave four words explaining a five-word strip.
 */
const BuildReadings = (Entries: CollectionEntry<"doc">[]): DocReading[] => {
	const Counts = new Map<string, number>();

	for (const Entry of Entries) {
		const Mode = ReadingOf(Entry.id, Entry.data.section).Mode;

		Counts.set(Mode, (Counts.get(Mode) ?? 0) + 1);
	}

	return ReadingModes.map((Reading) => ({
		Name: Reading.Name,

		Note: Reading.Note,

		Count: Counts.get(Reading.Mode) ?? 0,
	}));
};

/**
 * The manual's entrance: the page a reader with no task in mind opens first.
 *
 * It is the collection's `introduction` - the `Start` section's order-zero page -
 * and it is looked up by id rather than taken as the first entry, because the
 * collection is sorted by `order` alone and two pages may share one: "whichever
 * page sorted first" is not the manual's entrance. Absent, the index's opening
 * chapter prints its readings register alone.
 */
const BuildEntrance = (
	Entries: CollectionEntry<"doc">[],
): DocLink | undefined => {
	const Entry = Entries.find((Candidate) => Candidate.id === "introduction");

	if (Entry === undefined) return undefined;

	return Row(
		Entry.id,

		Entry.data.title,

		`/Doc/${Entry.id}`,

		Entry.data.description,
	);
};

/**
 * An appendix BEFORE its kicker is composed: the four authored panels.
 *
 * The builders author the id, the heading, the sentence, the kind and the rows;
 * the count in the kicker is the one field they cannot state, because it is a
 * property of the set they hand over. `Chapter` adds it, and the two types say
 * so - a panel is not an appendix until its chapter line exists.
 */
type AppendixSource = Omit<DocAppendix, "Kicker">;

/**
 * The three ways in, as the appendix's first panel.
 *
 * These were the page's masthead - three large cards above the sections - and
 * they are not about the manual: the README and the issue tracker are on GitHub,
 * and the rustdoc workspace is its own surface. The index now opens on the four
 * reading paths, so the ways in print where every other external destination
 * prints: the appendix, as a compact list of a destination, its arrow and its
 * sentence. Nothing is dropped - the three ids, labels, notes and destinations
 * are the ones the cards printed - and the panel comes first in the appendix
 * because a reader who has finished the paths is the reader leaving the manual.
 */
const BuildOutside = (T: DocTranslate): AppendixSource => ({
	Id: "outside",

	Heading: T("common.docs.outside.heading", {
		defaultValue: "Outside the manual",
	}),

	Lede: T("common.docs.outside.intro", {
		defaultValue:
			"Three destinations the manual links but does not contain: the workspace README, the issue tracker, and the generated rustdoc workspace.",
	}),

	Kind: "outside",

	Rows: [
		Row(
			"start-readme",

			T("common.docs.gettingStarted.title", {
				defaultValue: "Get Started in Minutes",
			}),

			"https://github.com/CodeEditorLand/Land#readme",

			T("common.docs.gettingStarted.description", {
				defaultValue:
					"The README walks you through installation, first build, and the sixteen-element architecture. No prior Rust or Tauri knowledge required.",
			}),

			true,
		),

		Row(
			"start-issues",

			T("common.docs.issueTracker.title", {
				defaultValue: "Report a Bug or Request a Feature",
			}),

			"https://github.com/CodeEditorLand/Land/issues",

			T("common.docs.issueTracker.description", {
				defaultValue:
					"Open an issue on GitHub. The team monitors daily and labels good-first-issue tasks for new contributors.",
			}),

			true,
		),

		Row(
			"start-rust",

			T("common.docs.rustApi.title", {
				defaultValue: "Rust API Reference",
			}),

			"/Doc/Rust",

			T("common.docs.rustApi.description", {
				defaultValue:
					"Browse generated rustdoc output for Mountain, Echo, Air, and 7 more Rust crates.",
			}),
		),
	],
});

/**
 * The one word each closing chapter counts its own set in, and the key that
 * word is read from. Copy goes through `T` here as it does everywhere else in
 * this module.
 *
 * `outside` and `deployments` share `DESTINATIONS` because they print the same
 * kind of thing - somewhere to go - while `architecture` counts its badge strip
 * (the sixteen elements) and `backend` counts its four services.
 */
const AppendixNoun: Record<
	DocAppendixKind,
	{ readonly Key: string; readonly Default: string }
> = {
	outside: { Key: "appendix.count.destinations", Default: "DESTINATIONS" },

	architecture: { Key: "appendix.count.elements", Default: "ELEMENTS" },

	backend: { Key: "appendix.count.services", Default: "SERVICES" },

	deployments: {
		Key: "appendix.count.destinations",
		Default: "DESTINATIONS",
	},
};

/**
 * An appendix as a CHAPTER - the kicker the band prints over its heading.
 *
 * The index has fourteen chapters: four reading paths' opening chapter, ten
 * section grids, and the four artifacts that close it. Thirteen of them opened
 * on a counted line; the four closing ones opened on a bare `h2` at the body
 * tier, so the page's last four chapters read as an afterthought to the ten
 * above them. The band is the same grammar everywhere, and this is the figure
 * that lets the closing four join it.
 *
 * The count is the artifact's OWN set: the rows for three kinds, and the badge
 * strip for the architecture panel - which prints sixteen elements beside a
 * single link out, so counting its rows would state `01` over sixteen.
 */
const Chapter = (Appendix: AppendixSource, T: DocTranslate): DocAppendix => {
	const Noun = AppendixNoun[Appendix.Kind];

	const Count =
		Appendix.Kind === "architecture"
			? (Appendix.Index?.length ?? 0)
			: Appendix.Rows.length;

	const Label = Appendix.Id.toUpperCase();

	const Word = T(Noun.Key, { defaultValue: Noun.Default });

	return {
		...Appendix,

		Kicker: `/${Label}\u2001${Padded(Count)}\u2001${Word}`,
	};
};

/**
 * The closing artifacts: the architecture summary, the backend workers and the
 * live deployments. Every row below existed on the page before this module did
 * - the hrefs, labels and descriptions are the page's own, moved into data.
 */
const BuildAppendices = (
	T: DocTranslate,

	Entries: CollectionEntry<"doc">[],
): DocAppendix[] => {
	const Workers = [
		{
			Id: "worker-auth",

			Label: "Auth",

			Href: "https://codeeditorland-auth.playform.workers.dev",

			Note: T("common.docs.workers.auth", {
				defaultValue:
					"OAuth 2.0, JWT session tokens, and Auth0 integration",
			}),
		},

		{
			Id: "worker-download",

			Label: "Download",

			Href: "https://codeeditorland-download.playform.workers.dev",

			Note: T("common.docs.workers.download", {
				defaultValue:
					"Binary distribution, release metadata, and update checks",
			}),
		},

		{
			Id: "worker-status",

			Label: "Status",

			Href: "https://codeeditorland-status.playform.workers.dev",

			Note: T("common.docs.workers.status", {
				defaultValue: "Health checks and uptime monitoring",
			}),
		},

		{
			Id: "worker-analytics",

			Label: "Analytics",

			Href: "https://codeeditorland-analytics.playform.workers.dev",

			Note: T("common.docs.workers.analytics", {
				defaultValue:
					"Privacy-first usage telemetry routed through Cloudflare Analytics Engine",
			}),
		},
	].map((Worker) =>
		Row(Worker.Id, Worker.Label, Worker.Href, Worker.Note, true),
	);

	const Deployment = [
		{
			Id: "deployment-website",

			Label: T("common.docs.deployments.website", {
				defaultValue: "editor.land",
			}),

			Href: "/",

			Note: T("common.docs.deployments.website.description", {
				defaultValue: "Marketing website (Cloudflare Pages)",
			}),

			Blank: true,
		},

		{
			Id: "deployment-status",

			Label: T("common.docs.deployments.status", {
				defaultValue: "Status",
			}),

			Href: "https://Status.editor.land",

			Note: T("common.docs.deployments.status.description", {
				defaultValue: "Uptime dashboard (Cloudflare Pages)",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-mountain",

			Label: T("common.docs.deployments.rustMountain", {
				defaultValue: "Rust API: Mountain",
			}),

			Href: "https://Rust.Documentation.Mountain.editor.land",

			Note: T("common.docs.deployments.rustMountain.description", {
				defaultValue:
					"rustdoc for Mountain, Echo, Common, Air, SideCar",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-rest",

			Label: T("common.docs.deployments.rustRest", {
				defaultValue: "Rust API: Rest",
			}),

			Href: "https://Rust.Documentation.Rest.editor.land",

			Note: T("common.docs.deployments.rustRest.description", {
				defaultValue: "rustdoc for OXC-powered TypeScript compiler",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-maintain",

			Label: T("common.docs.deployments.rustMaintain", {
				defaultValue: "Rust API: Maintain",
			}),

			Href: "https://Rust.Documentation.Maintain.editor.land",

			Note: T("common.docs.deployments.rustMaintain.description", {
				defaultValue: "rustdoc for build orchestrator",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-common",

			Label: T("common.docs.deployments.rustCommon", {
				defaultValue: "Rust API: Common",
			}),

			Href: "https://Rust.Documentation.Common.editor.land",

			Note: T("common.docs.deployments.rustCommon.description", {
				defaultValue: "rustdoc for abstract traits and DTOs",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-echo",

			Label: T("common.docs.deployments.rustEcho", {
				defaultValue: "Rust API: Echo",
			}),

			Href: "https://Rust.Documentation.Echo.editor.land",

			Note: T("common.docs.deployments.rustEcho.description", {
				defaultValue: "rustdoc for work-stealing scheduler",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-air",

			Label: T("common.docs.deployments.rustAir", {
				defaultValue: "Rust API: Air",
			}),

			Href: "https://Rust.Documentation.Air.editor.land",

			Note: T("common.docs.deployments.rustAir.description", {
				defaultValue: "rustdoc for background daemon",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-sidecar",

			Label: T("common.docs.deployments.rustSideCar", {
				defaultValue: "Rust API: SideCar",
			}),

			Href: "https://Rust.Documentation.SideCar.editor.land",

			Note: T("common.docs.deployments.rustSideCar.description", {
				defaultValue: "rustdoc for Node.js binary distribution",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-land",

			Label: T("common.docs.deployments.rustLand", {
				defaultValue: "Rust API: Land (Workspace)",
			}),

			Href: "https://Rust.Documentation.Land.editor.land",

			Note: T("common.docs.deployments.rustLand.description", {
				defaultValue: "rustdoc for the top-level workspace",
			}),

			Blank: true,
		},

		{
			Id: "deployment-knowledge",

			Label: T("common.docs.deployments.knowledge", {
				defaultValue: "Knowledge Base",
			}),

			Href: "https://Knowledge.editor.land",

			Note: T("common.docs.deployments.knowledge.description", {
				defaultValue: "Architecture knowledge graph (Cloudflare Pages)",
			}),

			Blank: true,
		},

		{
			Id: "deployment-rust-interactive",

			Label: T("common.docs.deployments.rustInteractive", {
				defaultValue: "Rust API (Interactive)",
			}),

			Href: "/Doc/Rust",

			Note: T("common.docs.deployments.rustInteractive.description", {
				defaultValue: "Browse all rustdoc sites with embedded iframes",
			}),
		},
	].map((Entry) =>
		Row(
			Entry.Id,

			Entry.Label,

			Entry.Href,

			Entry.Note,

			Entry.Blank ?? false,
		),
	);

	const Panels: AppendixSource[] = [
		BuildOutside(T),

		{
			Id: "architecture",

			Heading: T("common.docs.architecture.heading", {
				defaultValue: "How Land Replaces VS Code's Electron Stack",
			}),

			Lede: T("common.docs.architecture.intro", {
				defaultValue:
					"VS Code runs on Electron: a Chromium browser, a Node.js runtime, and an extension-host model. Land replaces those pieces with independent elements while preserving the VS Code extension API as the compatibility target. Browse individual elements in the Element section above, or explore the workspace on GitHub.",
			}),

			Kind: "architecture",

			Index: Element.map((Name) => ({
				label: Name,

				/*
				 * The badge names an element record, so its destination is the
				 * page that record has. Fifteen of the sixteen are documented in
				 * this manual and resolve to `/Doc/<slug>`; `Cache` has no manual
				 * page - its own row in `element-dependency-map` says so - and
				 * its record is the element dossier, which is where the manual's
				 * dependency map sends a reader who wants it. The badge used to
				 * build `/Doc/<lowercase name>` for all sixteen, so one of the
				 * strip's links answered 404.
				 */
				href: Entries.some((Entry) => Entry.id === Name.toLowerCase())
					? `/Doc/${Name.toLowerCase()}`
					: `/Element/${Name.toLowerCase()}`,
			})),

			Rows: [
				Row(
					"architecture-repositories",

					T("common.docs.repositories.viewAll", {
						defaultValue: "View all repositories",
					}),

					"https://github.com/CodeEditorLand",

					undefined,

					true,
				),
			],
		},

		{
			Id: "backend",

			Heading: T("common.docs.workers.heading", {
				defaultValue: "Backend Services",
			}),

			Lede: T("common.docs.workers.intro", {
				defaultValue:
					"Four Cloudflare Workers power the Land backend infrastructure:",
			}),

			Kind: "backend",

			Rows: Workers,
		},

		{
			Id: "deployments",

			Heading: T("common.docs.deployments.heading", {
				defaultValue: "Live Deployments",
			}),

			Lede: T("common.docs.deployments.intro", {
				defaultValue:
					"Public website and documentation surfaces are deployed separately from the local editor runtime:",
			}),

			Kind: "deployments",

			Rows: Deployment,
		},
	];

	return Panels.map((Appendix) => Chapter(Appendix, T));
};

/**
 * The closing archive: one row per section, in the order the grid prints them.
 *
 * The marker column carries the section's size and the title is the section's
 * name, so the row reads `12␁PAGES   Elements` and jumps to the grid it counts.
 * The figure is padded to two digits (`Padded`), the register's own step: the
 * column then aligns down the list, and the archive prints the number in the
 * same form as the chapter kicker above it (`/ELEMENTS␁16␁PAGES`).
 * The header's count is composed from the same array - `10 SECTIONS` - so the
 * number at the far end can never disagree with the ten rows under it; the
 * block would derive the length on its own, and the word is what makes a bare
 * `10` mean something.
 *
 * U+2001 is the only separator in a compact label string, so the count and the
 * marker use it and never a centre dot.
 */
const BuildArchive = (
	Sections: readonly DocSection[],

	T: DocTranslate,
): Archive => {
	const Pages = T("archive.pages", { defaultValue: "PAGES" });

	const SectionsWord = T("archive.sections", { defaultValue: "SECTIONS" });

	return {
		index: "ARCHIVE_01",

		heading: T("archive.heading", {
			defaultValue: "Documentation archive",
		}),

		count: `${Sections.length}\u2001${SectionsWord}`,

		entries: Sections.map((Section) => ({
			title: Section.Heading,
			href: `#${Section.Id}`,
			marker: `${Padded(Section.Rows.length)}\u2001${Pages}`,
		})),
	};
};

/**
 * The whole index: the three ways in, the ten sections in `SectionOrder`, then
 * the three closing artifacts and the archive that maps them.
 *
 * A section that no entry declares is dropped rather than rendered empty -
 * `Telemetry` is in `SectionOrder` but the four telemetry pages carry
 * `section: Development`, so its section must not appear as a heading with no
 * cards under it.
 */
const BuildDocIndex = (
	Entries: CollectionEntry<"doc">[],

	T: DocTranslate,
): DocIndexData => {
	const BySection = new Map<string, CollectionEntry<"doc">[]>();

	for (const Entry of Entries) {
		const Section = Entry.data.section ?? "Other";

		if (!BySection.has(Section)) BySection.set(Section, []);

		BySection.get(Section)!.push(Entry);
	}

	const Sections = SectionOrder.filter((Section) =>
		BySection.has(Section),
	).map((Section): DocSection => ({
		Id: Slugify(Section),
		Heading: Section,
		Rows: ToCards(BySection.get(Section)!),
	}));

	return {
		Entrance: BuildEntrance(Entries),

		Readings: BuildReadings(Entries),

		Paths: BuildPaths(Entries, T),

		Sections,

		Appendices: BuildAppendices(T, Entries),

		Archive: BuildArchive(Sections, T),
	};
};

export default BuildDocIndex;

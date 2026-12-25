/**
* The reading-time label: the schema's number plus the site's unit.
*
* The number is printed as given - never rounded, never recomputed from a word
* count - so a frontmatter `readTime: 5` and the label `5 min read` are the
* same fact.
*/
var ReadTimeLabel = (Minutes, Unit) => `${Minutes} ${Unit}`;
/**
* The index rows: every entry, newest first.
*
* `publishedAt` is `YYYY-MM-DD`, so a plain string comparison is a date
* comparison and no `Date` object is constructed - a date is never re-parsed
* into a timezone. Two articles published on the same day are ordered by title
* so the list is stable between builds rather than dependent on readdir order.
*/
var BuildRows = (Entries, MinRead) => [...Entries].sort((A, B) => B.data.publishedAt.localeCompare(A.data.publishedAt) || A.data.title.localeCompare(B.data.title)).map((Entry) => ({
	href: `/Blog/${Entry.id}`,
	date: Entry.data.publishedAt,
	title: Entry.data.title,
	summary: Entry.data.summary,
	author: Entry.data.author,
	readTime: ReadTimeLabel(Entry.data.readTime, MinRead),
	tags: Entry.data.tags
}));
/**
* The in-page contents list from the article's own `##` headings, or `null`
* when the article has fewer than `Minimum` of them.
*
* Only depth 2: an article's `###` headings are its sections' own divisions,
* and a contents list that mirrors every level is a second table of contents
* rather than an index into the piece.
*/
var BuildToc = (Headings, Label, Minimum = 5) => {
	const Second = Headings.filter((Heading) => Heading.depth === 2).map((Heading) => ({
		label: Heading.text,
		href: `#${Heading.slug}`
	}));
	return Second.length >= Minimum ? {
		label: Label,
		items: Second
	} : null;
};
/**
* Does this article carry a Mermaid fence?
*
* The page asks so it can mount the client-side renderer only where a diagram
* exists: five of the eight articles carry a fence and three carry none, and
* loading a diagram engine for the three would be a page weight nothing on the
* page needs.
*/
var HasDiagram = (Body) => Body?.includes("```mermaid") ?? false;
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
var ManualFor = {
	ApplicationStartupHandshake: "architecture",
	BuildSystemDesign: "build-pipeline",
	CC0OpenSource: "why-cc0",
	EffectTypeScriptArchitecture: "why-effect-ts",
	ExtensionHostDeepDive: "cocoon",
	LocalFirstPhilosophy: "local-first-protocol",
	TauriDesktopIntegration: "why-tauri",
	VSCodeCompatibility: "vscode-api-coverage"
};
/**
* The manual note's destination, resolved against the doc collection the page
* already loaded.
*
* `state` is the point: a note that names a page the build does not contain
* prints the tombstone (`◎ TARGET GONE` with the route struck through) rather
* than an anchor that leads to the 404. The page resolves it at build time, so
* the note can never claim a destination the manual has dropped.
*/
var ManualTargetFor = (ArticleId, DocIds) => {
	const Doc = ManualFor[ArticleId];
	if (Doc === void 0) return void 0;
	return {
		label: `/DOC/${Doc.toUpperCase()}`,
		href: `/Doc/${Doc}`,
		state: DocIds.includes(Doc) ? "ok" : "gone"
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
var BuildSummary = (Entry, Sections) => [{
	key: "SECTIONS:",
	value: String(Sections)
}, {
	key: "SOURCE:",
	value: `Source/Content/blog/${Entry.id}.md`,
	code: true
}];
/**
* The margin's notes: three annotations, in the order they hang.
*
* A note is a claim with a source, and all three are true of every article by
* construction - which is the only kind of copy a shared surface may carry. The
* shape note changes with the article (a piece with no sections has no
* register, and says so); the date note carries the article's own date; the
* manual note is omitted when the article names no manual page.
*/
var BuildNotes = (Entry, Sections, Manual, HasRegister) => {
	const Notes = [{
		index: "NOTE_01",
		label: "THE DATE",
		body: `Every figure quoted in this piece is as of ${Entry.data.publishedAt}. The piece is not revised after publication; the manual is.`,
		source: `Source/Content/blog/${Entry.id}.md`
	}, {
		index: "NOTE_02",
		label: "THE SHAPE",
		body: HasRegister ? `The piece opens at \`##\`: its title is the page's only \`h1\`, and the ${Sections} sections under it are what the register in this margin lists.` : Sections > 0 ? `The piece has ${Sections} sections, below the five-section floor, so this margin prints no register: it is short enough to read in one run.` : "The piece opens at `##` and runs without sections, which is why this margin prints no register: there is nothing to list, and an empty list would be a lie about the piece's shape.",
		source: "Source/Component/Blog/BlogArticle.astro"
	}];
	if (Manual !== void 0) Notes.push({
		index: "NOTE_03",
		label: "THE MANUAL",
		body: Manual.state === "ok" ? "The subject has a page in the manual, which is the version kept current. Read that page before relying on this one." : "The manual page this piece names is not in this build. The note keeps the route so the gap stays visible instead of becoming a link that lands on the 404.",
		link: Manual,
		source: "/DOC"
	});
	return Notes;
};
/**
* The margin's folded aside: what the piece does not cover.
*
* Three rows, and the third is an honest `UNAVAILABLE`: the site publishes one
* language, so there are no translations to point at, and a blank cell would
* read as "translations exist and are being prepared".
*/
var BuildAside = (Entry) => ({
	index: "ASIDE_01",
	label: "WHAT THIS PIECE DOES NOT COVER",
	line: "This is an article, not a specification.",
	rows: [
		{
			key: "ERRATA:",
			value: "Filed through the amendment route. The piece is not edited in place."
		},
		{
			key: "VERSIONS:",
			value: `The piece describes the tree as it stood on ${Entry.data.publishedAt}.`
		},
		{
			key: "TRANSLATIONS:",
			value: "UNAVAILABLE - the site publishes one language."
		}
	],
	source: `Source/Content/blog/${Entry.id}.md`
});
/**
* The register's empty sentence: what the margin says when the article has too
* few sections to list.
*/
var RegisterEmpty = "No register: this piece has fewer than five sections, so it is read in one run rather than navigated. The heading floor is five because two or three headings read as a document that happens to have sections.";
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
var RelatedLimit = 3;
/** The site's em-quad separator, which no other space may stand in for. */
var Quad = " ";
var RelatedOf = (Entry, Entries) => {
	const Own = new Set(Entry.data.tags);
	if (Own.size === 0) return null;
	const Body = Entry.body ?? "";
	const Rows = Entries.filter((Other) => Other.id !== Entry.id).map((Other) => ({
		Other,
		Shared: Other.data.tags.filter((Tag) => Own.has(Tag))
	})).filter(({ Other, Shared }) => Shared.length > 0 && !Body.includes(`/Blog/${Other.id}`)).sort((A, B) => B.Shared.length - A.Shared.length || B.Other.data.publishedAt.localeCompare(A.Other.data.publishedAt)).slice(0, RelatedLimit).map(({ Other, Shared }) => ({
		mark: "/",
		want: `THE SAME SUBJECT: ${Shared.map((Tag) => Tag.toUpperCase()).join(Quad)}`,
		where: Other.data.title.toUpperCase(),
		href: `/Blog/${Other.id}`,
		note: Other.data.summary
	}));
	if (Rows.length === 0) return null;
	return {
		rows: Rows,
		copy: {
			index: `ONWARD / 0${Rows.length}`,
			label: "/FURTHER READING",
			statement: "Every article here is filed under the tags its own frontmatter declares. The register lists the pieces that share a subject with this one, and the tags they share; a piece that shares none is not listed, and a piece the text above already links is not listed twice.",
			note: `SOURCE: SOURCE/CONTENT/BLOG${Quad}THE FRONTMATTER'S OWN TAGS`,
			empty: "This piece shares no tag with any other article filed here, so there is no further reading to hand over."
		}
	};
};
export { BuildToc as a, ReadTimeLabel as c, BuildSummary as i, RegisterEmpty as l, BuildNotes as n, HasDiagram as o, BuildRows as r, ManualTargetFor as s, BuildAside as t, RelatedOf as u };

/**
 * Well - turn the document's fenced blocks into the site's own wells.
 *
 * A documentation page is where a reader meets commands, configs and source, and
 * a fenced block on it printed as a scroll box with no name, no language and no
 * frame. The site already floats a copy control over every Shiki block
 * (`Function/Utility/CopyCommand`), but a control with no label over an unnamed
 * block is a button, not an object: nothing on the page says whether the reader is
 * looking at something to run, something to edit or something to read.
 *
 * So the block is not re-implemented here. `RecordWell` already owns this artifact
 * - `figure.record-well`, a title bar with a label, a language tag and the design
 * system's `jelly-icon-button`, a recessed mono body, and `WireWells` for the
 * behaviour - and `System/Record/_Well.scss` already owns its surface. This module
 * *composes*: it wraps each `pre.astro-code` in that anatomy, so a command in an
 * article is the same object as a command in the Download masthead.
 *
 * Six rules, each of which is a way this could go wrong:
 *
 * - **Every well cites its block.** A fenced block is a claim - a command that
 *   runs, a config that loads - and a claim with no source is the one thing this
 *   site forbids. The shell declares the file it was set from on the body
 *   (`data-doc-source`), and each well prints `SOURCE: <file> BLOCK NN OF NN`
 *   under its body, in the same row `RecordWell` prints its own `source` in. The
 *   ordinal counts wells, so the sequence a reader counts is the sequence the
 *   page prints; a page that declares no file prints `◎ UNAVAILABLE` in that row
 *   rather than an empty one.
 *
 * - **The block names the section it sits under.** A manual page is read in
 *   parts - `DocLayout` pins the local index over the tree, and the index numbers
 *   the `##` headings `01`..`NN` - and a command eight hundred lines into an
 *   installation page was the one object on the page that did not say which part
 *   it belonged to. So the provenance row carries a second field,
 *   `SECTION: 05␁STEP 1 - COMPILE VS CODE SOURCE`, with the same marker and the
 *   same words the index row prints, so a reader can match the well to the index
 *   by sight. It is derived from the DOM - the last `##` before the block - and
 *   absent when the block precedes every heading, in which case the row prints
 *   `SOURCE:` alone rather than inventing a section.
 *
 * - **The wrapper is added, never swapped.** The `<pre>` element itself is moved,
 *   not rebuilt: its `<code>`, its token spans, its `tabindex` and its text are
 *   the ones shiki wrote. With JavaScript off nothing runs and the block stays the
 *   framed mono it is today.
 * - **One control, never two.** `CopyCommand` may have run before this module and
 *   floated its own control over the block; if it has, that control is adopted
 *   into the well's bar rather than a second one being built beside it. The block
 *   is then flagged `data-copy-wired`, which is the handshake `CopyCommand` checks,
 *   so a block this module already served is skipped however the two scripts are
 *   ordered.
 * - **The label is derived from the fence, not guessed from the text.** A block
 *   whose language is not in the table below gets no kind label at all and prints
 *   its language tag alone - `plaintext` is an honest caption, and `TRANSCRIPT`
 *   over an ASCII diagram would be an invented claim.
 * - **Mermaid blocks are left alone.** `MermaidFallback` owns any diagram it can
 *   render, and a well around a block it replaces would leave an empty frame.
 * - **The recess is the stylesheet's.** shiki writes its theme's background inline
 *   on the `<pre>`; that one declaration is cleared so the well's body (`--Mute`,
 *   the same recess every other well on the site uses) can show through. The token
 *   inks are untouched.
 */
import { NavLabel } from "../../Function/Doc/Nav.js";

/** The kinds a fenced block can be, by the language its fence declares. */
const Kind = new Map<string, string>([
	// A shell: something a reader runs.
	...[
		"bash",

		"sh",

		"shell",

		"zsh",

		"fish",

		"console",

		"terminal",

		"powershell",

		"ps",

		"ps1",

		"cmd",

		"bat",

		"make",

		"makefile",
	].map((Language) => [Language, "COMMAND"] as const),

	// A data format: something a reader edits.
	...[
		"json",

		"jsonc",

		"json5",

		"toml",

		"yaml",

		"yml",

		"ini",

		"dotenv",

		"env",

		"conf",

		"properties",
	].map((Language) => [Language, "CONFIG"] as const),

	// A language: something a reader reads.
	...[
		"rust",

		"rs",

		"typescript",

		"ts",

		"tsx",

		"javascript",

		"js",

		"jsx",

		"mjs",

		"cjs",

		"python",

		"py",

		"go",

		"c",

		"h",

		"cpp",

		"hpp",

		"java",

		"kotlin",

		"swift",

		"sql",

		"html",

		"css",

		"scss",

		"sass",

		"less",

		"vue",

		"svelte",

		"astro",

		"proto",

		"protobuf",

		"graphql",

		"gql",

		"nix",

		"dockerfile",

		"diff",

		"patch",
	].map((Language) => [Language, "SOURCE"] as const),
]);

/** The copy control's glyph - the clipboard `RecordWell` prints, unchanged. */
const Glyph = `<svg
	xmlns="http://www.w3.org/2000/svg"
	width="24"
	height="24"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	style="color: var(--jelly-label)"
	aria-hidden="true"
><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>`;

/** The four `--jelly-*` properties every well's control carries. */
const Skin =
	"--jelly-fill: var(--Mute); --jelly-label: var(--Foreground); --jelly-icon-button-radius: 0px; --jelly-ring: var(--Accent);";

/**
 * The bar's copy control, built the way `RecordWell` builds it: the design
 * system's element, wired by `WireWells`, carrying the payload on
 * `data-copy-payload` (see `Library/Document/WireWells` for why that attribute
 * and not `data-copy`).
 *
 * It is built visible and never carries `hidden`. Visibility is the sheet's
 * business: `System/Record/_Well.scss` keeps `.record-well__copy` at
 * `display: none` until `html[data-clipboard="ready"]` is set, which
 * `Base.astro` does from an `is:inline` script while the page is still parsing -
 * so this control is visible (or not) from the moment it is inserted, and the
 * Jelly build always finds the box it keeps. A control created `hidden` and
 * revealed later upgrades with no box: 0x0 canvas, no physics body, and a hover
 * that never answers.
 */
const Control = (Payload: string, Label: string): HTMLElement => {
	const Button = document.createElement("jelly-icon-button");

	Button.className = "record-well__copy";

	Button.setAttribute("data-record-well-copy", "");

	Button.setAttribute("data-copy-payload", Payload);

	Button.setAttribute("size", "small");

	Button.setAttribute("shape", "square");

	Button.setAttribute("label", Label);

	Button.setAttribute("aria-label", Label);

	Button.setAttribute("title", Label);

	Button.setAttribute("style", Skin);

	Button.innerHTML = Glyph;

	return Button;
};

/**
 * A control `CopyCommand` already floated over this block, if it is there: the
 * sitewide wiring wraps the `<pre>` in a `position: relative` div and appends its
 * button as the div's second child. Adopting it keeps one affordance per command
 * and keeps the handler it already has.
 */
const Floated = (Block: HTMLPreElement): HTMLElement | null => {
	const Shell = Block.parentElement;

	if (!Shell || Shell.classList.contains("doc-article__body")) return null;

	const Button = Shell.querySelector<HTMLElement>(
		":scope > jelly-icon-button[data-copy]",
	);

	return Button && Shell.firstElementChild === Block ? Button : null;
};

/**
 * The file the article was set from, as the shell declared it on the body
 * (`DocArticle`'s `source` prop, written as `data-doc-source`).
 *
 * The browser cannot know which markdown file a `<pre>` came from, so the shell
 * has to say. Empty means the page declared nothing - and a well that cannot
 * cite its block says `◎ UNAVAILABLE` rather than printing an empty row.
 */
const SourceOf = (Block: HTMLPreElement): string =>
	Block.closest<HTMLElement>("[data-doc-source]")?.dataset[
		"docSource"
	]?.trim() ?? "";

/** The section a block sits under, as the index prints it: its marker and its words. */
interface Section {
	readonly Marker: string;

	readonly Name: string;
}

/**
 * The `##` section a block sits under, read off the body it was rendered into.
 *
 * The marker is the heading's position among the body's `##`s - the same
 * two-digit number `DocContentsList` prints in the rail - and the name is the
 * heading's own words with a trailing pictograph dropped, through the same
 * `NavLabel` the rail's index uses (`Function/Doc/Nav.ts`). So the well's
 * `SECTION:` field and the index row above it are one fact in two places, and a
 * reader can match them by sight.
 *
 * A block above the first `##` returns `null` and the row prints `SOURCE:`
 * alone: a page whose prose opens with a command has no section to name, and a
 * marker of `00` would be an invented one. `compareDocumentPosition` answers
 * "is this heading before that block" without walking a list of siblings, and
 * the `##`s inside a mounted block (`ElementReference`'s ledger, which prints
 * after the prose) can never be before a prose block, so they cannot shift the
 * marker.
 *
 * One case would shift it: a document that opens with its own `# ` line has
 * that line demoted to the first `h2` by `Function/Markdown/Heading.ts`, and the
 * route slices that heading out of the index before `BuildDocToc` counts. No
 * document under `Source/Content/doc` opens that way today (the route says so
 * and keeps the slice as the net), so the marker and the index row agree on
 * every page; the day one does, this count is one high.
 */
const SectionOf = (Block: HTMLPreElement): Section | null => {
	const Body = Block.closest<HTMLElement>(".doc-article__body");

	if (!Body) return null;

	const Before = Array.from(
		Body.querySelectorAll<HTMLHeadingElement>("h2"),
	).filter(
		(Heading) =>
			(Heading.compareDocumentPosition(Block) &
				Node.DOCUMENT_POSITION_FOLLOWING) !==
			0,
	);

	const Last = Before.at(-1);

	if (!Last) return null;

	const Name = NavLabel(Last.textContent ?? "");

	if (!Name) return null;

	return { Marker: String(Before.length).padStart(2, "0"), Name };
};

/**
 * The block's own citation line: `SOURCE: <file> BLOCK 03 OF 12`.
 *
 * Two figures and one file, because a block is only checkable if the reader can
 * find it again: the file locates the document, the ordinal locates the block
 * inside it, and the count says how many there are - which is also the page's
 * `too much` state, printed rather than felt. The ordinal counts wells, not
 * `<pre>` elements: a Mermaid diagram keeps its own artifact and is never
 * numbered, so a reader counting wells counts the same sequence the page
 * prints.
 *
 * `◎ UNAVAILABLE` is the partial arm. It is written in the record grammar's
 * fallback mark, not as an empty string, because a well with no provenance and a
 * well whose provenance was lost look identical in the markup and must not look
 * identical to the reader.
 *
 * A third field names the section the block sits under, when it has one - the
 * index's own marker and the heading's own words, so the well and the rail row
 * are one fact. It is appended after the citation and never instead of it: a
 * block is checkable by its file and its ordinal first.
 */
const Provenance = (
	Source: string,

	Ordinal: number,

	Total: number,

	Section: Section | null,
): HTMLParagraphElement => {
	const Line = document.createElement("p");

	Line.className = "record-well__source";

	const Key = document.createElement("span");

	Key.className = "record-well__source-key";

	Key.textContent = "SOURCE:";

	const Where = Source || "◎ UNAVAILABLE";

	Line.append(
		Key,

		document.createTextNode(
			`${Where}\u2001BLOCK ${String(Ordinal).padStart(2, "0")} OF ${String(Total).padStart(2, "0")}`,
		),
	);

	if (Section) {
		const SectionKey = document.createElement("span");

		SectionKey.className = "record-well__source-key";

		SectionKey.textContent = "SECTION:";

		Line.append(
			document.createTextNode("\u2001"),

			SectionKey,

			document.createTextNode(`${Section.Marker}\u2001${Section.Name}`),
		);
	}

	return Line;
};

/** One fenced block, as the well the rest of the site uses. */
const Wrap = (Block: HTMLPreElement, Ordinal: number, Total: number): void => {
	if (Block.closest(".record-well, .mermaid-diagram")) return;

	const Language = (Block.dataset["language"] ?? "").toLowerCase();

	if (Language === "mermaid") return;

	const KindLabel = Kind.get(Language);

	const FloatedButton = Floated(Block);

	/* The element the figure replaces: the sitewide script's relative wrapper when
	   it exists, so that wrapper does not survive as an empty shell. */
	const Host: Element = FloatedButton
		? (Block.parentElement as Element)
		: Block;

	const Payload = (Block.textContent ?? "").replace(/\s+$/, "");

	/* Read the section BEFORE the block moves: the well's host may be the
	   sitewide script's wrapper, and replacing it detaches the block - and a
	   detached block has no `.doc-article__body` to find its `##` in. */
	const Section = SectionOf(Block);

	const Figure = document.createElement("figure");

	Figure.className = "record-well doc-well";

	const Bar = document.createElement("figcaption");

	Bar.className = "record-well__bar";

	const Label = document.createElement("span");

	Label.className = "record-well__label";

	/*
	 * With a kind, the bar reads `COMMAND   bash`; without one, the language
	 * alone takes the label slot, so the bar is never empty and never claims a
	 * kind the fence did not declare.
	 */
	if (KindLabel) {
		Label.textContent = KindLabel;

		const Tag = document.createElement("span");

		Tag.className = "record-well__lang";

		Tag.textContent = Language;

		Bar.append(Label, Tag);
	} else {
		Label.textContent = Language || "BLOCK";

		Bar.append(Label);
	}

	if (FloatedButton) {
		/* The adopted control keeps its handler and its label; only its placement
		   changes - it was floating over the block, it now sits in the bar. */
		FloatedButton.style.removeProperty("position");

		FloatedButton.style.removeProperty("top");

		FloatedButton.style.removeProperty("right");

		FloatedButton.classList.add("record-well__copy");

		Bar.append(FloatedButton);
	} else {
		Bar.append(
			Control(
				Payload,

				`Copy ${KindLabel ?? (Language || "block")} to the clipboard`,
			),
		);
	}

	/*
	 * The recess belongs to `.record-well__body`; shiki's theme background is
	 * written inline on this element and would win over the class. Only that
	 * declaration is dropped - the colour and the token spans stay.
	 */
	Block.style.removeProperty("background-color");

	Block.style.removeProperty("background");

	Block.classList.add("record-well__body");

	/* The figure takes the host's place first, then the block moves into it: with
	   the sitewide wrapper as host, replacing it detaches the block along with it,
	   and appending afterwards is what puts the block inside the figure. */
	Host.replaceWith(Figure);

	Figure.append(
		Bar,
		Block,
		Provenance(SourceOf(Block), Ordinal, Total, Section),
	);

	/* The handshake with `Function/Utility/CopyCommand`: a block this module has
	   served carries its control already, and must not be given a second one. */
	Block.dataset["copyWired"] = "true";
};

/**
 * Wrap every fenced block in the reading column, then wire the controls this
 * module built itself.
 *
 * `WireWells` is called after the wrapping and is idempotent per control
 * (`data-copy-wired`), so an adopted control is left to the handler it already
 * has, and a page that also renders a `RecordWell` binds nothing twice.
 */
export const WireDocument = async (): Promise<void> => {
	const Blocks = Array.from(
		document.querySelectorAll<HTMLPreElement>(
			".doc-article__body pre.astro-code",
		),
	).filter(
		/* A diagram is not a well: `MermaidFallback` owns it, and counting it here
		   would put a number on a block that never prints one. */
		(Block) =>
			(Block.dataset["language"] ?? "").toLowerCase() !== "mermaid" &&
			!Block.closest(".record-well, .mermaid-diagram"),
	);

	if (!Blocks.length) return;

	/* The total is known before the first block is wrapped, so every well can
	   print `BLOCK 03 OF 12` rather than discovering its place afterwards. */
	for (const [Position, Block] of Blocks.entries())
		Wrap(Block, Position + 1, Blocks.length);

	const { WireWells } = await import("../../Library/Document/WireWells");

	WireWells();
};

export default WireDocument;

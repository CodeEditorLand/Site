/**
 * Contributing - the Contributing page's own rows.
 *
 * Two lists, and the second is the reason this file exists: the page describes a
 * process, and a process is data. A step is a number, a title, one line and -
 * where the step needs one - the command it runs. The page maps the rows through
 * `T` at render time; this module holds the keys and the English defaults, never
 * the i18n client, so a locale change is a JSON change and nothing here moves.
 *
 * The four steps are the process, in order, with its own two command blocks:
 * fork and clone, set up the environment, make the changes, open the pull
 * request. There is no Test step: that sentence already renders in `Ways to
 * Contribute` under Testing, and a fifth step would print it twice.
 */
import type { ReadingIndexItem } from "../../../Component/Reading/Type.js";

import type { LedgerRow } from "../../../Component/Record/Type.js";

export const Ledger: readonly LedgerRow[] = [
	{
		key: "VERSION:",

		value: "Current branch",

		note: "a pull request targets it",
	},

	{
		key: "APPLIES TO:",

		value: "The Land repository on GitHub",

		note: "open source and built in public",
	},
];

export const Index: readonly ReadingIndexItem[] = [
	{ number: "01", label: "Quick Links", href: "#quick-links" },

	{ number: "02", label: "How to Contribute", href: "#how-to-contribute" },

	{
		number: "03",

		label: "Seventeen Elements, One Editor",

		/*
		 * The anchor matches the id the page prints today:
		 * `#seventeen-elements-one-editor`, beside the legacy
		 * `#fifteen-elements-one-editor` and `#sixteen-elements-one-editor`
		 * anchors the page keeps for old links.
		 */
		href: "#seventeen-elements-one-editor",
	},

	{ number: "04", label: "Ways to Contribute", href: "#ways-to-contribute" },

	{ number: "05", label: "Funding", href: "#funding" },

	{ number: "06", label: "Code of Conduct", href: "#code-of-conduct" },
];

/** One step row plus the i18n key pair the page resolves it from. */
export interface ProcessRow {
	/** The step's number: `1`-`4`. */
	readonly index: string;

	/** The i18n key for the step's title. */
	readonly titleKey: string;

	/** The English default for the step's title. */
	readonly title: string;

	/** The i18n key for the step's one line. */
	readonly lineKey: string;

	/** The English default for the step's one line, already carrying its links. */
	readonly line: string;

	/** The command the step runs, where the step runs one. */
	readonly command?: string;
}

export const Process: readonly ProcessRow[] = [
	{
		index: "1",

		titleKey: "contributing.step1.title",

		title: "Fork and Clone",

		lineKey: "contributing.step1.description",

		line: "Fork the Land repository on GitHub and clone it locally without pulling submodules recursively; each submodule is managed independently on its own branch:",

		command: "git clone https://github.com/YOUR_USERNAME/Land.git",
	},

	{
		index: "2",

		titleKey: "contributing.step2.title",

		title: "Set Up the Environment",

		lineKey: "contributing.step2.description",

		line: "Install Rust nightly, Node.js 24, and pnpm. Then, from the Land repository root, run:",

		command: "Maintain Build --Profile debug-mountain",
	},

	{
		index: "3",

		titleKey: "contributing.step3.title",

		title: "Make Your Changes",

		lineKey: "contributing.step3.description",

		line: "Create a branch, make your changes, and follow the PascalCase naming convention used throughout the project.",
	},

	{
		index: "4",

		titleKey: "contributing.step4.title",

		title: "Submit a Pull Request",

		lineKey: "contributing.step4.description",

		line: "Push your branch and open a pull request against the Current branch.\n\nDescribe what changed and why. One sentence is enough.",
	},
];

/** One step as the page renders it: the row's own fields, already translated. */
export interface Step {
	/** The step's number, printed verbatim. */
	readonly index: string;

	/** The step's title, printed as its `h3`. */
	readonly title: string;

	/** The step's one line, carrying the site's inline term links. */
	readonly line: string;

	/** The command the step runs, where the step runs one. */
	readonly command?: string;
}

/**
 * Resolve the process rows into the page's own shape. The page passes its `T`;
 * this module never imports the i18n client, and the step order is the array's
 * order, so nothing here sorts.
 */
export const ResolveSteps = (
	Rows: readonly ProcessRow[],

	Translate: (Key: string, Default: string) => string,
): readonly Step[] =>
	Rows.map((Row) => ({
		index: Row.index,
		title: Translate(Row.titleKey, Row.title),
		line: Translate(Row.lineKey, Row.line),
		command: Row.command,
	}));

// ─── THE ELEMENT ROUTES ──────────────────────────────────────────────────────

/**
 * One Element as the guide's index lists it: what it is called, the glyph the
 * architecture band gives it, what it does in one phrase, and its repository.
 *
 * `glyph` is printed after a U+2001 EM QUAD, the site's one separator, so the
 * name and its mark are one line and the mark is not welded to the word.
 *
 * The set is the site's own seventeen - every Element under `Land/Element/`, and
 * the same seventeen the architecture band, the directory and the manual
 * present. `Cache` joined when the site published fifteen records while the tree
 * carried sixteen gitlinks, and the omission was the site's. The tree has since
 * moved to seventeen: `Exchange` and `Water` joined, `Output` was retired (Rest
 * owns the compiled VS Code tree) and is no longer listed here. Each glyph is
 * the one the element's own README prints.
 *
 * The order is this guide's own, kept from before the band filed its records
 * into territories; the band's order is `Content/Home/Architecture.ts`'s and the
 * two need not agree, because one is a list of names and the other is a wall.
 */
export interface ElementRoute {
	/** The Element's name, as its repository is named. */
	readonly name: string;

	/** Its glyph, printed after the em quad. */
	readonly glyph: string;

	/** What it does, in one phrase - the band's own role line. */
	readonly role: string;

	/** Its repository, which is what the cell links to. */
	readonly repo: string;
}

/** The Element's repository URL, from its name. */
const RepoOf = (Name: string): string =>
	`https://github.com/CodeEditorLand/${Name}`;

/** The seventeen, in the order this guide lists them. */
export const Elements: readonly ElementRoute[] = [
	{ name: "Mountain", glyph: "\u26F0\uFE0F", role: "Native backend" },
	{ name: "Cocoon", glyph: "\uD83E\uDD8B", role: "Extension host" },
	{ name: "Wind", glyph: "\uD83C\uDF43", role: "Workbench shell" },
	{ name: "Sky", glyph: "\uD83C\uDF0C", role: "UI components" },
	{ name: "Air", glyph: "\uD83E\uDE81", role: "Background daemon" },
	{
		name: "Cache",

		glyph: "\uD83D\uDCE6",

		role: "Asset and path cache",
	},
	{ name: "Echo", glyph: "\uD83D\uDCE3", role: "Work-stealing scheduler" },
	{
		name: "Common",

		glyph: "\uD83D\uDC68\uD83C\uDFFB\u200D\uD83C\uDFED",

		role: "Traits & DTOs",
	},
	{ name: "Vine", glyph: "\uD83C\uDF3F", role: "gRPC protocol" },
	{ name: "Rest", glyph: "\u26F1\uFE0F", role: "TypeScript compiler" },
	{
		name: "Exchange",

		glyph: "\uD83D\uDD01",

		role: "Export registry",
	},
	{
		name: "Water",

		glyph: "\uD83D\uDCA7",

		role: "Parity ledger",
	},
	{ name: "Mist", glyph: "\uD83C\uDF2B\uFE0F", role: "DNS resolver" },
	{ name: "Grove", glyph: "\uD83C\uDF33", role: "WASM sandbox" },
	{
		name: "SideCar",

		glyph: "\uD83D\uDE83",

		role: "Node.js binary distributor",
	},
	{ name: "Worker", glyph: "\uD83C\uDF69", role: "Web Worker pool" },
	{
		name: "Maintain",

		glyph: "\uD83D\uDCAA\uD83C\uDFFB",

		role: "Build orchestrator",
	},
].map((Element) => ({ ...Element, repo: RepoOf(Element.name) }));

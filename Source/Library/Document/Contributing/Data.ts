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

		label: "Fifteen Elements, One Editor",

		href: "#fifteen-elements-one-editor",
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

		titleKey: "common.contributing.step1.title",

		title: "Fork and Clone",

		lineKey: "common.contributing.step1.description",

		line: "Fork the Land repository on GitHub and clone it locally with submodules:",

		command:
			"git clone --recurse-submodules https://github.com/YOUR_USERNAME/Land.git",
	},

	{
		index: "2",

		titleKey: "common.contributing.step2.title",

		title: "Set Up the Environment",

		lineKey: "common.contributing.step2.description",

		line: "Install Rust nightly and Node.js 24. Then compile the VS Code Editor submodule first (see Installation guide), then run:",

		command:
			"cd Land && pnpm install && ./Maintain/Debug/Build.sh --profile debug-electron-bundled",
	},

	{
		index: "3",

		titleKey: "common.contributing.step3.title",

		title: "Make Your Changes",

		lineKey: "common.contributing.step3.description",

		line: "Create a branch, make your changes, and follow the PascalCase naming convention used throughout the project.",
	},

	{
		index: "4",

		titleKey: "common.contributing.step4.title",

		title: "Submit a Pull Request",

		lineKey: "common.contributing.step4.description",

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
 * The set is the site's own fifteen - the Elements the architecture band, the
 * manual and the plate-set all present - and the order is that band's order.
 * `Land/Element/` carries a sixteenth directory (`Cache`, process-wide caching
 * primitives) that the site has no record for yet: it is not printed here
 * because this index is the guide to the records the site publishes, and adding
 * a cell the rest of the site cannot answer for would be a destination without a
 * page. When the sixteenth joins the architecture band, it joins this array.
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

/** The fifteen, in the architecture band's order. */
export const Elements: readonly ElementRoute[] = [
	{ name: "Mountain", glyph: "\u26F0\uFE0F", role: "Native backend" },
	{ name: "Cocoon", glyph: "\uD83E\uDD8B", role: "Extension host" },
	{ name: "Wind", glyph: "\uD83C\uDF43", role: "Workbench shell" },
	{ name: "Sky", glyph: "\uD83C\uDF0C", role: "UI components" },
	{ name: "Air", glyph: "\uD83E\uDE81", role: "Background daemon" },
	{ name: "Echo", glyph: "\uD83D\uDCE3", role: "Work-stealing scheduler" },
	{
		name: "Common",
		glyph: "\uD83D\uDC68\uD83C\uDFFB\u200D\uD83C\uDFED",
		role: "Traits & DTOs",
	},
	{ name: "Vine", glyph: "\uD83C\uDF3F", role: "gRPC protocol" },
	{ name: "Rest", glyph: "\u26F1\uFE0F", role: "TypeScript compiler" },
	{ name: "Output", glyph: "\u26AB", role: "Build output" },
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

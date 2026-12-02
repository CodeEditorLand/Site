/**
 * remarkHeading - the page owns the level-one heading, and the markdown never
 * renders a second one.
 *
 * **The opening `# ` line.** A doc page is written from its first real section:
 * the shell prints the `title` as the page's only `h1`, and a document that
 * opened with its own `# ` line printed that identity a second time under it.
 * The demotion below is the net for a file that still opens that way - it keeps
 * the page's one `h1` a single heading - while the pages themselves now start at
 * their first `##` and keep the old heading's id as an `<a id>` alias at the top
 * of the body. Measured 2026-12-02: none of the 81 documents under
 * `Source/Content/doc` opens with `# ` (the four `telemetry/` pages were the
 * last four that did; each now opens at its first section and keeps its old
 * heading id as an alias).
 *
 * The demotion is the net rather than the fix: the markdown is the source of the
 * document, and a heading level is a rendering decision, so a stray `# ` must
 * never reach the page as a second `h1`. Demoting it to `##` gives the page one
 * `h1` and makes the document's title the first `h2` of the prose, with its own
 * `##` sections as its siblings - the shape the blog's articles already render,
 * because their markdown opens at `##`. A page that renders that demoted title
 * also slices it out of its contents list (`pages/Doc/[...Slug].astro`), so the
 * net does not turn the title into section `01`.
 *
 * Two notes on the scope:
 *
 * - **Only `heading` nodes are touched.** A `# ` inside a fenced code block is a
 *   shell comment, not a heading, and it never reaches this plugin as a
 *   `heading` node - so a page full of `# install` snippets is unaffected.
 * - **No file is special-cased.** A markdown file that carries no `# ` line -
 *   every blog article, today - passes through unchanged; the rule is the
 *   site's, and the day a blog post opens with `# ` it gets the same treatment
 *   as a doc page.
 */
interface Node {
	readonly type: string;

	depth?: number;

	children?: Node[];
}

export default function remarkHeading() {
	return (Tree: Node) => {
		Demote(Tree);
	};
}

/**
 * Walk the tree and demote every level-one heading to level two.
 *
 * The walk is depth-first over `children`, which is the only property that
 * matters here: a heading is a leaf in markdown's AST, so a node that carries
 * no `children` ends a branch and nothing is skipped.
 */
function Demote(Node: Node) {
	if (!Node.children) return;

	for (const Child of Node.children) {
		if (Child.type === "heading" && Child.depth === 1) Child.depth = 2;

		Demote(Child);
	}
}

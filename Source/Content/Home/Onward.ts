/**
 * The homepage's onward register: the five places a reader leaves this page for.
 *
 * ─── WHY THE PAGE NEEDS ONE ───────────────────────────────────────────────
 * The hero names two destinations (`/Doc`, `/Download`) and the closing marks
 * name none: the page a reader finishes stated what the editor is, what it is
 * made of and how the claim is checked, and then stopped. A product introduction
 * that hands nobody onward is a gallery wall. The register is `More/Onward`'s -
 * one owner for every routing register on the site - and this module is only
 * this page's rows and copy, because a register's words belong to the page that
 * prints them.
 *
 * ─── THE ROWS ARE INTENTS, AND EVERY DESTINATION ANSWERS ONE ──────────────
 * Read the row, not the page: "I want to read the manual" is the question, and
 * `DOC` is the answer. Every `href` is a route the build emits, and every note
 * is a sentence about what the destination holds - no row promises a figure the
 * destination does not print. The order is the order a reader who has just
 * finished the page is likely to want them: the manual first, then the build,
 * then the release state, the comparison and the way in.
 *
 * `import type` only: the row and copy shapes are `Content/More/Page.ts`'s, and
 * a value import from that module would pull the comparison's and the status
 * page's data into this page's graph for the sake of two interfaces.
 */
import type { OnwardCopy, OnwardRow } from "../More/Page.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The five intents, in the order the page hands them over. */
const Rows: readonly OnwardRow[] = [
	{
		mark: "/",

		want: "I WANT TO READ THE MANUAL",

		where: "DOC",

		href: "/Doc",

		note: "The manual: start, guide, elements, reference and workflow, filed as one document.",
	},

	{
		mark: "/",

		want: "I WANT TO BUILD IT FROM SOURCE",

		where: "DOWNLOAD",

		href: "/Download",

		note: "The edition, the three targets, and what a build from source takes.",
	},

	{
		mark: "/",

		want: "I WANT TO KNOW WHAT SHIPS TODAY",

		where: "STATUS",

		href: "/Status",

		note: "The state of every record, and the manifests the build carries for them.",
	},

	{
		mark: "/",

		want: "I WANT TO KNOW HOW IT DIFFERS",

		where: "COMPARE",

		href: "/Compare",

		note: "The substitution, aspect by aspect, and the figures nobody has measured.",
	},

	{
		mark: "/",

		want: "I WANT TO HELP BUILD IT",

		where: "CONTRIBUTING",

		href: "/Contributing",

		note: "The process: the branch, the change, the pull request, and the repositories they land in.",
	},
];

/** The register, as `More/Onward` takes it. */
export const HomeOnward: {
	readonly rows: readonly OnwardRow[];

	readonly copy: OnwardCopy;
} = {
	rows: Rows,

	copy: {
		index: "ONWARD / 05",

		label: "/WHERE TO GO NEXT",

		statement:
			"This page states what the editor is, what it is made of and how its claim is checked. These five addresses take a reader from it: the manual, the build, the release state, the comparison and the way to contribute.",

		note: `SOURCE: SOURCE/CONTENT/HOME/ONWARD.TS${Quad}EVERY ROW POINTS AT A ROUTE THE BUILD EMITS`,

		empty: "Nowhere to send the reader: this register exists because the page is one record among many, and a site with one page has no onward.",
	},
};

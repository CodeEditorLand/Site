/**
 * BuildDocToc - the in-page table of contents, from the page's own `##`
 * headings.
 *
 * The entries are NOT re-slugified here. `render()` reports every heading with
 * the id the markdown pipeline actually wrote, so `Href` is `#` + that id and an
 * anchor can never drift from its heading. A hand-rolled slug function would
 * disagree with the pipeline on the first heading that carries punctuation or a
 * variation selector, and every such link would silently 404 on itself.
 *
 * **The builder lists the rendered headings; it does not hunt for an authored
 * list.** It used to return `null` when the first `##` announced itself as a
 * contents heading (`Table of Contents`, `Contents`, `On this page`), because
 * eleven pages then carried a hand-written TOC under that heading. Measured on
 * the current tree (2026-12-02): none of the 77 documents under
 * `Source/Content/doc` carries such a heading - the two the note named as still
 * open on one, `architecture` and `air`, open on a substantive section - so the
 * guard could only ever hide a real section that happens to be called
 * "Contents". The one list is generated from the ids `render()` reported. A
 * curated learning path is prose and stays where it is; a hand-authored list of
 * the same headings is the duplicate this builder replaces, not a second shape
 * it prints.
 *
 * A page with fewer than two `##` headings gets no TOC either: one entry is not
 * a contents list, it is a heading that happens to be alone.
 */
import type { DocHeading, DocToc } from "../../Component/Doc/Type.js";

import { NavLabel } from "./Nav.js";

/**
 * The `##` headings as TOC entries, or `null` when this page needs none.
 *
 * `Label` is the nav's own label (`On this page`), passed in by the page so
 * this module stays free of the i18n client.
 */
const BuildDocToc = (
	Headings: readonly DocHeading[],

	Label: string,
): DocToc | null => {
	const Second = Headings.filter((Heading) => Heading.depth === 2);

	const First = Second.at(0);

	if (!First || Second.length < 2) return null;

	return {
		Label,

		Items: Second.map((Heading) => ({
			Label: NavLabel(Heading.text),
			Href: `#${Heading.slug}`,
		})),
	};
};

export default BuildDocToc;

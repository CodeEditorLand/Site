import type { FieldRecord } from "./FieldRecord";

import { ElementRepos } from "../../Library/Links";

/**
 * Output - retired Element record, kept as history.
 *
 * Output is no longer an Element. The current `Land/Element/.gitmodules` and
 * Element checkout declare seventeen Elements and none of them is Output;
 * Output was removed from the Element submodule on Dec 22, and Rest owns the
 * compiled VS Code tree. This module stays so the manual's `/Doc/output` page
 * keeps its history and the legacy link index (`Library/LinkIndex/Output/**`,
 * `ElementRepos.Output`) keeps resolving, but it is deliberately NOT filed on
 * the active architecture wall, the element plate set, the status board, the
 * glossary's element run or the contributing guide's element index.
 *
 * The record's own state says so: `ARCHIVED` in the quiet tone, and its
 * `Category` is `"Document"` rather than `"Element"` so `Script/Register.ts`
 * counts the seventeen current Elements, not this retired one. `/Element/output`
 * is no longer generated - `ElementIds` is the active wall's set - while
 * `/Doc/output` remains a documentation page without an active element plate or
 * working register. `ElementRepos.Output` and the `Output` seal stay for these
 * historical references; the seal is drawn as the neutral roundel.
 *
 * `Index` is deliberately not a `# NAME_NN` record head: the register script
 * indexes every quoted head literal into `Generated/Facts/Records.json` for the
 * command palette, and a withdrawn record must not be indexed there. The
 * retired marker below says what it is without claiming a live record slot.
 */
export const Output: FieldRecord = {
	Id: "output",

	Category: "Document",

	Title: "OUTPUT",

	Href: ElementRepos.Output.Base,

	Index: "# OUTPUT_RETIRED",

	Stamp: ["ESBUILD PRIMARY", "REST SELECTABLE"],

	Route: ["/PIPELINE:PLUGIN", "NODE POLYFILLS"],

	Status: {
		Label: "STATUS",

		Value: "ARCHIVED",

		Tone: "quiet",
	},

	Metadata: [
		{ Label: "ENGINE", Value: "DUAL" },

		{ Label: "PLUGIN", Value: "ROUTED" },

		{ Label: "ARTIFACT", Value: "SHARED" },

		{ Label: "BUILD", Value: "DETERMINISTIC" },
	],

	Evidence: {
		Src: "/Evidence/Output/Forge-01.webp",

		Alt: "Forged metal surface in macro",

		Position: "center",
	},

	Seal: "Output",
};

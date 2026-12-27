import type { FieldRecord } from "./FieldRecord";

import { ElementRepos } from "../../Library/Links";

/**
 * Exchange - the Element-agnostic construction and export plane.
 *
 * Every fact below is read from `Land/Element/Exchange/` (its README and its
 * `Cargo.toml`) and from the Site's own manual page `Content/Doc/exchange.md`:
 *
 *   Id, Title, Href, Seal   `Land/Element/Exchange/Cargo.toml` (`name = "Exchange"`),
 *                           the `Exchange` gitlink in `Land/Element/.gitmodules`,
 *                           and the README's own `🔁` glyph.
 *   Stamp                   the README's role line - the Element-agnostic
 *                           construction/export plane - split into its two halves.
 *   Route                   what the plane does: project declarations into the
 *                           export catalog, then resolve Requires against Provides.
 *   Metadata                four counts the README pins for the current Element
 *                           checkout: 12 assembly declarations, 19 dialects, 110
 *                           exports in total and 35 unresolved requirements.
 *   Evidence                no manifest and no plate are in the build:
 *                           `Public/Evidence/Exchange/manifest.yaml` does not exist,
 *                           so the working register's EVIDENCE row is `NoManifest`
 *                           (`UNAVAILABLE` / `NO MANIFEST IN THE BUILD`). The Src
 *                           below is the capture the record would carry, not one
 *                           that was taken.
 *
 * The seal is `Exchange`, drawn as the neutral roundel: the element has no
 * engraved figure in `Brand/FieldRecordSeal`, and a seal is not invented here.
 */
export const Exchange: FieldRecord = {
	Id: "exchange",

	Category: "Element",

	Title: "EXCHANGE",

	Href: ElementRepos.Exchange.Base,

	Index: "# EXCHANGE_01",

	Stamp: ["EXPORT PLANE", "ELEMENT-AGNOSTIC"],

	Route: ["/EXPORT:CATALOG", "REQUIRES / PROVIDES"],

	Status: {
		Label: "STATUS",

		Value: "ACTIVE",

		Tone: "specimen",
	},

	Metadata: [
		{ Label: "ASSEMBLIES", Value: "12" },

		{ Label: "DIALECTS", Value: "19" },

		{ Label: "EXPORTS", Value: "110" },

		{ Label: "UNRESOLVED", Value: "35" },
	],

	Evidence: {
		Src: "/Evidence/Exchange/Relay-01.webp",

		Alt: "Two arrows turning over in engraved line",

		Position: "center",
	},

	Seal: "Exchange",
};

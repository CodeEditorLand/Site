import type { FieldRecord } from "./FieldRecord";

import { ElementRepos } from "../../Library/Links";

/**
 * Water - the VS Code parity ledger, generator and probe.
 *
 * Every fact below is read from `Land/Element/Water/` (its README and its
 * `Cargo.toml`) and from the Site's own manual page `Content/Doc/water.md`:
 *
 *   Id, Title, Href, Seal   `Land/Element/Water/Cargo.toml` (`name = "Water"`,
 *                           library `LibraryWater`, binary `Water`), the `Water`
 *                           gitlink in `Land/Element/.gitmodules`, and the README's
 *                           own `💧` glyph.
 *   Stamp                   the README's role line - a VS Code parity ledger and
 *                           generator, with a live probe - split into two halves.
 *   Route                   the parity reading: declared, observed and gap
 *                           reconciled into the ledgers Water owns under Target/.
 *   Metadata                four measured facts from the README's Current Shape:
 *                           the ledgers live under Target/, the map holds 403 exact
 *                           rows, the emit summary counts 1 175 route rows and the
 *                           CLI exposes 28 verbs.
 *   Evidence                no manifest and no plate are in the build:
 *                           `Public/Evidence/Water/manifest.yaml` does not exist,
 *                           so the working register's EVIDENCE row is `NoManifest`
 *                           (`UNAVAILABLE` / `NO MANIFEST IN THE BUILD`). The Src
 *                           below is the capture the record would carry, not one
 *                           that was taken.
 *
 * The seal is `Water`, drawn as the neutral roundel: the element has no engraved
 * figure in `Brand/FieldRecordSeal`, and a seal is not invented here.
 */
export const Water: FieldRecord = {
	Id: "water",

	Category: "Element",

	Title: "WATER",

	Href: ElementRepos.Water.Base,

	Index: "# WATER_01",

	Stamp: ["PARITY LEDGER", "GENERATOR + PROBE"],

	Route: ["/PARITY:LEDGER", "DECLARED / OBSERVED / GAP"],

	Status: {
		Label: "STATUS",

		Value: "ACTIVE",

		Tone: "specimen",
	},

	Metadata: [
		{ Label: "LEDGER", Value: "TARGET" },

		{ Label: "MAP", Value: "403 EXACT" },

		{ Label: "ROUTES", Value: "1 175" },

		{ Label: "CLI", Value: "28 VERBS" },
	],

	Evidence: {
		Src: "/Evidence/Water/Drop-01.webp",

		Alt: "A single droplet striking still water",

		Position: "center",
	},

	Seal: "Water",
};

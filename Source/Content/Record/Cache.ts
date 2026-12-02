import type { FieldRecord } from "./FieldRecord";

import { ElementRepos } from "../../Library/Links";

/**
 * Cache - the sixteenth Element, and the one the site published no record for.
 *
 * Every fact below is read from `Land/Element/Cache/`, which is a real directory
 * with a real `Cargo.toml`, a real `Source/` tree and a real README:
 *
 *   Id, Title, Href, Seal   `Land/Element/Cache/Cargo.toml` (`name = "Cache"`),
 *                           `Land/Element/.gitmodules` (the `Cache` gitlink),
 *                           and the README's own `📦` glyph.
 *   Stamp                   the README's subtitle - "Process-Wide Caching
 *                           Primitives for Land" - split into its two halves.
 *   Route                   the two independent caches the README's Overview
 *                           names: memory-mapped static assets, and canonical
 *                           path resolution.
 *   Metadata                four measured facts, not four adjectives: the crate
 *                           is a process-wide library, the path cache holds
 *                           `8 192` resolutions, and an entry lives `60 s` after
 *                           its last use (`time_to_idle = Duration::from_secs(60)`).
 *   Evidence                no plate is in the build, exactly as for the other
 *                           fifteen: `Public/Evidence/Cache/manifest.yaml` does
 *                           not exist, so the working register's EVIDENCE row
 *                           says `UNAVAILABLE` and this record names the capture
 *                           that would be taken rather than one that was.
 *
 * `Seal` is `Cache`, and the seal set draws it as the neutral roundel - the
 * element has no engraved figure in `Brand/FieldRecordSeal`, and the atlas note
 * is explicit that a seal is not to be invented for it. Its glyph is the
 * repository's own.
 */
export const Cache: FieldRecord = {
	Id: "cache",

	Category: "Element",

	Title: "CACHE",

	Href: ElementRepos.Cache.Base,

	Index: "# CACHE_01",

	Stamp: ["PROCESS-WIDE PRIMITIVES", "MEMORY-MAPPED"],

	Route: ["/CACHE:ASSETS\u2001PATHS", "TWO INDEPENDENT CACHES"],

	Status: {
		Label: "STATUS",

		Value: "ACTIVE",

		Tone: "specimen",
	},

	Metadata: [
		{ Label: "ROLE", Value: "INFRASTRUCTURE" },

		{ Label: "SCOPE", Value: "PROCESS-WIDE" },

		{ Label: "PATHS", Value: "8 192" },

		{ Label: "STALENESS", Value: "60 S" },
	],

	Evidence: {
		Src: "/Evidence/Cache/Package-01.webp",

		Alt: "A wrapped parcel on a plain ground",

		Position: "center",
	},

	Seal: "Cache",
};

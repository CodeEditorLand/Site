import type { FieldRecord } from "./FieldRecord";

import { ElementRepos } from "../../Library/Links";

export const Wind: FieldRecord = {
	Id: "wind",

	Category: "Element",

	Title: "WIND",

	Href: ElementRepos.Wind.Base,

	Index: "# WIND_01",

	Stamp: ["COMPATIBILITY LAYER", "TYPESCRIPT"],

	Route: ["/FLOW:WIND", "ELECTRON-TO-TAURI"],

	Status: {
		Label: "STATUS",

		Value: "ACTIVE",

		Tone: "specimen",
	},

	Metadata: [
		{ Label: "FLOW", Value: "CONTROLLED" },

		{ Label: "DIRECTION", Value: "SOUTH" },

		{ Label: "LATENCY", Value: "LOW" },

		{ Label: "RANGE", Value: "FULL" },
	],

	Evidence: {
		Src: "/Evidence/Wind/WetCable-01.webp",

		Alt: "Wet cable in long exposure",

		Position: "left",
	},

	Seal: "Wind",
};

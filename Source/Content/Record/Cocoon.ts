import type { FieldRecord } from "./FieldRecord";

import { ElementRepos } from "../../Library/Links";

export const Cocoon: FieldRecord = {
	Id: "cocoon",

	Category: "Element",

	Title: "COCOON",

	Href: ElementRepos.Cocoon.Base,

	Index: "# COCOON_01",

	Stamp: ["EXTENSION HOST", "NODE.JS IN-PROCESS"],

	Route: ["/HOST:COCOON", "NODE.JS"],

	Status: {
		Label: "STATUS",

		Value: "ACTIVE",

		Tone: "specimen",
	},

	Metadata: [
		{ Label: "ROLE", Value: "EXTENSION HOST" },

		{ Label: "STATE", Value: "RUNNING" },

		{ Label: "COMPAT", Value: "VS CODE" },

		{ Label: "HOSTING", Value: "IN-PROCESS" },
	],

	Evidence: {
		Src: "/Evidence/Cocoon/FiberShell-01.webp",

		Alt: "Woven fiber in macro detail",

		Position: "center",
	},

	Seal: "Cocoon",
};

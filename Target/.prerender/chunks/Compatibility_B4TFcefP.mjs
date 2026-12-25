import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordPair } from "./RecordPair_BybnIbCH.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
// Source/Content/Compatibility/Page.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/**
* The measured coverage, as the panel's figures.
*
* Every measure carries the document it was read from and that document's own
* date, because `RecordInstrument` refuses a measure without a source and this
* page's whole argument is that a figure is worth the file it came from. The
* six are the matrix's `Coverage summary (2026-06)` table, in its order, with
* its own approximate signs: the page never rounds a figure it did not measure.
*/
var Measures = [
	{
		label: "OVERALL WEIGHTED",
		value: "~88%",
		provenance: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD",
		asOf: "2026-06",
		lead: true
	},
	{
		label: "TEXT EDITOR",
		value: "~95%",
		provenance: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD",
		asOf: "2026-06"
	},
	{
		label: "WORKSPACE",
		value: "~96%",
		provenance: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD",
		asOf: "2026-06"
	},
	{
		label: "WINDOW + SCM",
		value: "~95%",
		provenance: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD",
		asOf: "2026-06"
	},
	{
		label: "LSP / LANGUAGE",
		value: "~95%",
		provenance: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD",
		asOf: "2026-06"
	},
	{
		label: "DEBUG + TASKS",
		value: "~25%",
		provenance: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD",
		asOf: "2026-06"
	}
];
/**
* The one figure that exists, as the page's head states it.
*
* The hero and the band's stale state read this row rather than typing `~88%`
* and `2026-06` again, so a re-measured document moves the figure in the same
* edit that moves the table above it.
*/
var Lead = Measures.find((Row) => Row.lead === true);
/** The weighted figure, verbatim, or the vocabulary's word. */
var CoverageFigure = Lead?.value ?? "UNAVAILABLE";
/** The date the matrix states, or the vocabulary's word. */
var CoverageDate = Lead?.asOf ?? "UNAVAILABLE";
/**
* The interpretation matrix's columns.
*
* Two value columns, because the row label is the claim: a reading, then what
* this tree states about it, then the file that states it. The third column is
* a citation rather than another value - an interpretation with no source is
* the thing this band exists to stop. `corner` names the label column
* (`READING`), so the head is exactly as wide as the body.
*/
var InterpretationColumns = [{
	label: "WHAT THE TREE STATES",
	ink: "Accent"
}, {
	label: "SOURCE",
	ink: "MuteForeground"
}];
/**
* The seven readings, from the matrix's summary and the blog's own limits.
*
* The first two are the figures; the next two are the dates they were taken,
* because the two documents disagree and this page prints both. The last three
* are the claims a reader arrives with - a share of extensions, a pass rate,
* marketplace access - and the tree's answer to each is that it does not state
* one. `NOT MEASURED` and `NOT AVAILABLE` are the page's own words, printed
* verbatim: the vocabulary's `UNAVAILABLE` is for a fact the block was not
* given, and these are facts the tree positively declines to claim.
*/
var InterpretationRows = [
	{
		label: "WEIGHTED API COVERAGE",
		cells: ["~88%", "VSCODE-API-COVERAGE"]
	},
	{
		label: "DEBUG + TASKS",
		cells: ["~25%", "VSCODE-API-COVERAGE"]
	},
	{
		label: "THE MATRIX'S DATE",
		cells: ["2026-06", "VSCODE-API-COVERAGE"]
	},
	{
		label: "THE POST'S DATE",
		cells: ["2026-05-23", "BLOG/VSCODE-COMPATIBILITY"]
	},
	{
		label: "SHARE OF PUBLISHED EXTENSIONS",
		cells: ["NOT MEASURED", "NO VALIDATION MATRIX"]
	},
	{
		label: "RUNTIME PASS RATE",
		cells: ["NOT MEASURED", "BLOG/VSCODE-COMPATIBILITY"]
	},
	{
		label: "MARKETPLACE ACCESS",
		cells: ["NOT AVAILABLE", "BLOG/VSCODE-COMPATIBILITY"]
	}
];
/**
* The matrix's caption: the two files, and the one rule the table keeps.
*
* The dates are the documents' own and are deliberately not reconciled - the
* clause says so, because a reader comparing the two rows would otherwise
* assume one of them is wrong.
*/
var InterpretationSource = `SOURCE: SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD${Quad}SOURCE/CONTENT/BLOG/VSCODE-COMPATIBILITY.MD${Quad}THE TWO DATES ARE THE DOCUMENTS' OWN AND ARE NOT RECONCILED`;
/**
* The two tracks, named at equal rank.
*
* Neither pod is marked `subject`: the tracks are two paths through one host,
* not a winner and a loser, and marking one would turn a routing decision into
* a ranking. The caption says the thing the frame only implies - most APIs
* start on A and are promoted to B per operation - and the gutter carries the
* shorter form of it.
*/
var Tracks = {
	left: {
		label: "TRACK A / STOCK HOST",
		body: "Cocoon loads the stock VS Code `extHost*.ts` sources unchanged and supplies the RPC glue beside them, so any API the stock implementation handles in-process works from day one. This is the default: most APIs live here, and it is the track that lets an extension designed for VS Code run without modification.",
		note: "SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD"
	},
	right: {
		label: "TRACK B / NATIVE BACKEND",
		body: "Mountain owns the backend in Rust and Cocoon sends gRPC for the operation - filesystem, process, terminal, search and git. An operation moves here when a measured benefit exists, and a `DualTrack` helper tries Mountain first and falls back to the Node implementation while the native handler does not exist.",
		note: "LAND/ELEMENT/COCOON/SOURCE/SERVICES/HANDLER/VSCodeAPI/ROUTING.MD"
	},
	caption: "One extension host, two paths. The tracks are not exclusive: most APIs start on A and are promoted to B per operation, and the namespace's own tier router decides per call. C (Cocoon-bespoke TypeScript) and S (Sky-direct) are the two further routes the matrix documents.",
	relation: "ONE HOST, TWO PATHS",
	heading: "h3"
};
/**
* The routing rules, as the ledger under the tracks.
*
* Four rows, and each is a rule rather than a restatement of the pair: who
* decides, what the default is, when an operation is promoted, and what the two
* letters the caption mentions actually are. The study's honest caption was
* "additional paths exist"; this is where they are named.
*/
var RoutingRows = [
	{
		key: "DECIDES:",
		value: "PER CALL",
		note: "each namespace's `<Namespace>Route.ts` is a pure function, so the decision costs no Mountain round-trip"
	},
	{
		key: "DEFAULT:",
		value: "TRACK A",
		note: "stock compatibility first - the API works before it is fast"
	},
	{
		key: "PROMOTION:",
		value: "MEASURED BENEFIT",
		note: "an operation moves to B when a native handler exists and is faster; the fallback goes quiet on its own"
	},
	{
		key: "FURTHER ROUTES:",
		value: "C / S",
		note: "C is hand-rolled TypeScript in Cocoon, the last resort; S calls Sky directly through `__CEL_SERVICES__`"
	}
];
/**
* Where an extension still meets a wall, as the tree documents it.
*
* `Content/doc/extension-development.md` § "What Does Not Work" is the owner of
* this set, with `VSCodeCompatibility.md` § "In Progress" beside it. Each row is
* an API or a surface and the state the document gives it - never a percentage
* and never a guess. The marketplace row is last because it is the one a reader
* is most likely to have arrived looking for.
*/
var GapRows = [
	{
		key: "vscode.authentication:",
		value: "STUBS",
		note: "`getSession()` returns stubs; GitHub, Microsoft and OAuth 2.0 sign-in fail to authenticate"
	},
	{
		key: "vscode.lm / chat / notebook:",
		value: "NOT IMPLEMENTED",
		note: "extensions using these APIs activate, and the feature silently no-ops"
	},
	{
		key: "DEBUG ADAPTER TYPES:",
		value: "PARTIAL",
		note: "`executable`-type adapters launch; server-mode and pipe-mode adapters are not delegated correctly"
	},
	{
		key: "WEBVIEW PANEL SERIALIZER:",
		value: "PARTIAL",
		note: "panel state is not persisted across a window reload"
	},
	{
		key: "INLINE COMPLETION PROVIDER:",
		value: "PARTIAL",
		note: "lists carrying `suppressSuggestions` or custom ranges may not render in every configuration"
	},
	{
		key: "OPENEXTERNAL, CUSTOM SCHEMES:",
		value: "PARTIAL",
		note: "`http` and `https` route through the native handler; custom schemes may not route on every platform"
	},
	{
		key: "MARKETPLACE INSTALL:",
		value: "LOCAL + VSIX ONLY",
		note: "browsing and install flows beyond local or sideloaded sources are not available in the editor"
	}
];
/**
* The two permissions, as a pair.
*
* The left pod is the editor's source, the right is Microsoft's marketplace
* extensions. Neither is marked `subject`: the point of the band is that they
* are different permissions, and a ranking between them would be the exact
* confusion the band exists to end.
*/
var Licences = {
	left: {
		label: "THE EDITOR'S SOURCE",
		body: "The VS Code source vendored in this tree is MIT licensed, and Land's own code is CC0 1.0: the dedication waives copyright, so the editor can be forked, embedded and sold with no notice to keep. Neither licence says anything about the extensions a reader installs into it.",
		note: `LAND/LICENSE${Quad}LAND/DEPENDENCY/MICROSOFT/DEPENDENCY/EDITOR/LICENSE.TXT`
	},
	right: {
		label: "MICROSOFT'S MARKETPLACE EXTENSIONS",
		body: "An extension's source may be open and still not be licensed to you here. Microsoft's FAQ states that extensions it publishes to and acquires from the Visual Studio Marketplace are not licensed for use outside the Visual Studio family of products, whatever their source licence. A third-party extension carries its publisher's own terms.",
		note: `MICROSOFT/VSCODE-DOCS${Quad}DOCS/SUPPORTING/FAQ.MD`
	},
	caption: "Two permissions, not one. The editor's source is open; a marketplace-acquired Microsoft extension is not licensed for this editor. Land installs from local paths and sideloaded VSIX, and does not connect to the Microsoft Marketplace.",
	relation: "TWO PERMISSIONS, NOT ONE",
	heading: "h3"
};
/**
* The page's artifact record.
*
* No evidence panel: a compatibility reading has no picture of itself, and a
* diagram drawn to fill the second panel would be the thing the band below
* argues against - a claim with no source. The five facts are the five a reader
* needs before scrolling: how many tracks, the figure, its date, how many gaps,
* and the licence the editor itself carries.
*/
var Record = {
	index: "COMPATIBILITY_01",
	claim: "UNMODIFIED, WITH BOUNDARIES",
	route: "/COMPATIBILITY:MEASURED",
	status: {
		state: "active",
		tone: "specimen"
	},
	seal: "Land",
	metadata: [
		{
			key: "TRACKS:",
			value: "2",
			note: "a stock host and a native backend, per operation"
		},
		{
			key: "COVERAGE:",
			value: CoverageFigure,
			note: "weighted across the measured namespaces"
		},
		{
			key: "AS OF:",
			value: CoverageDate,
			note: "the matrix's date; the post's is 2026-05-23"
		},
		{
			key: "GAPS:",
			value: String(GapRows.length),
			note: "documented in the tree, one row each"
		},
		{
			key: "LICENCE:",
			value: "CC0",
			links: [{
				text: "CC0",
				href: "/License"
			}]
		}
	],
	relation: "LAND:",
	proposition: "READ THE TWO TRACKS"
};
/**
* The rail: the page's four chapters as positions.
*
* Each figure is the count of what the chapter files - two tracks, six
* measures, seven gaps, two permissions - and each is derived from the set it
* counts rather than typed beside it.
*/
var Rail = [
	{
		mark: "/",
		label: "THE DUAL TRACK",
		meta: "02",
		href: "#tracksHeading",
		note: "The stock host and the native backend, and who decides per call"
	},
	{
		mark: "/",
		label: "THE COVERAGE",
		meta: String(Measures.length).padStart(2, "0"),
		href: "#coverageHeading",
		note: "The figures with their source and date, and what they do not measure"
	},
	{
		mark: "/",
		label: "THE LIMITS",
		meta: String(GapRows.length).padStart(2, "0"),
		href: "#limitsHeading",
		note: "The APIs the documents say are partial or absent"
	},
	{
		mark: "/",
		label: "THE LICENCES",
		meta: "02",
		href: "#licencesHeading",
		note: "Open-source code and marketplace terms, as two permissions"
	}
];
/**
* The page's four movements.
*
* `turn`, `break`, `rest`, `beat` - four distinct rungs, so no two adjacent
* bands open at the same distance. The first band is `flush` because it is the
* first band after the header: the header already ends the page, and a band
* that drew its own top rule there would draw a second one over the same
* boundary.
*/
var Bands = {
	Tracks: {
		id: "tracks",
		kicker: "/THE DUAL TRACK",
		interval: "turn",
		heading: "One host, two paths",
		standfirst: "An extension designed for VS Code runs unmodified when the APIs it uses are implemented, and the host that runs it has two paths: the stock extension-host code lifted in beside it, and the native backend an operation can be promoted to. The two are not exclusive, and the choice is made per call.",
		footnote: `THE TWO TRACKS ARE THE DOCUMENT'S${Quad}THE PER-CALL ROUTING IS COCOON'S OWN ROUTING NOTE${Quad}NEITHER PATH IS A PROMISE ABOUT A GIVEN EXTENSION`,
		tone: "flush"
	},
	Coverage: {
		id: "coverage",
		kicker: "/THE COVERAGE",
		interval: "break",
		heading: "What the figure measures, and what it does not",
		standfirst: "Weighted coverage across the measured `vscode.*` namespaces is the figure this site has. It is a measure of the API surface, dated by the document that states it - not a share of published extensions, and not a runtime pass rate. The matrix under the panel prints each reading beside the file that answers it.",
		footnote: `SOURCE: SOURCE/CONTENT/DOC/VSCODE-API-COVERAGE.MD${Quad}THE TWO DATES ARE THE DOCUMENTS' OWN${Quad}A FIGURE THIS SITE DID NOT MEASURE IS NOT PRINTED`,
		tone: "paper"
	},
	Limits: {
		id: "limits",
		kicker: "/THE LIMITS",
		interval: "rest",
		heading: "Where an extension still meets a wall",
		standfirst: `${GapRows.length} surfaces the tree documents as partial or absent. None of them is a percentage and none is inferred: each row is the state the developer guide or the compatibility post gives it, so a reader can check the claim instead of taking it from this page.`,
		footnote: `SOURCE: SOURCE/CONTENT/DOC/EXTENSION-DEVELOPMENT.MD${Quad}SOURCE/CONTENT/BLOG/VSCODE-COMPATIBILITY.MD${Quad}A GAP IS STATED WHERE THE TREE STATES IT`,
		tone: "canvas"
	},
	Licences: {
		id: "licences",
		kicker: "/THE LICENCES",
		interval: "beat",
		heading: "Two permissions, not one",
		standfirst: "The editor's source is open and the marketplace is not the same permission. This band separates them because the two are routinely read as one fact - that an open-source editor implies the right to run any extension it can load.",
		footnote: `SOURCE: LAND/DEPENDENCY/MICROSOFT/DEPENDENCY/EDITOR/LICENSE.TXT${Quad}MICROSOFT/VSCODE-DOCS${Quad}DOCS/SUPPORTING/FAQ.MD${Quad}AN EXTENSION'S SOURCE LICENCE IS NOT A GRANT OF USE HERE`,
		tone: "paper"
	}
};
/** The page's onward register. */
var CompatibilityOnward = {
	rows: [
		{
			mark: "/",
			want: "THE DEVELOPER'S GUIDE",
			where: "EXTENSION DEVELOPMENT",
			href: "/Doc/extension-development",
			note: "How to install, test and report a gap, and the context members the host implements."
		},
		{
			mark: "/",
			want: "THE METHOD-LEVEL MATRIX",
			where: "VS CODE API COVERAGE",
			href: "/Doc/vscode-api-coverage",
			note: "Every top-level namespace, and the track each operation takes."
		},
		{
			mark: "/",
			want: "THE FIGURE IN CONTEXT",
			where: "VSCODE COMPATIBILITY",
			href: "/Blog/VSCodeCompatibility",
			note: "The post that states the 88%, and what it excludes."
		},
		{
			mark: "/",
			want: "WHAT CHANGES UNDERNEATH",
			where: "COMPARE",
			href: "/Compare",
			note: "The substrate comparison, and the five figures nobody has measured."
		},
		{
			mark: "/",
			want: "THE INTERFACE UNDER THE API",
			where: "PROTOCOL",
			href: "/Protocol",
			note: "The contract both tracks cross, and the 124 methods on it."
		}
	],
	copy: {
		index: "ONWARD / 05",
		label: "/THE MANUAL AND THE MATRIX",
		statement: "A compatibility reading is only useful if the reader can leave it for the thing it points at: the guide that says how to test and report, the matrix that names the method, the post that states the figure, the comparison that says what changed underneath, and the contract both tracks cross.",
		note: `SOURCE: SOURCE/CONTENT/COMPATIBILITY/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	}
};
// Source/pages/Compatibility.astro
var Compatibility_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Compatibility,
	file: () => $$file,
	url: () => $$url
});
var $$Compatibility = createComponent(($$result, $$props, $$slots) => {
	const MetaTitle = "Compatibility | Code Editor Land";
	const MetaDescription = "Land runs VS Code extensions through two tracks - the stock extension host and a native backend - with weighted API coverage of about 88% as of June 2026, the gaps the project documents, and the line between open-source code and marketplace licensing.";
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/COMPATIBILITY" }];
	const CoverageCaption = `The ${Measures.length} groups of the matrix's coverage summary, in its own order. ${CoverageFigure} is weighted across them, not summed from them.`;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_14",
			"label": "THE COMPATIBILITY",
			"measure": "full",
			"railLabel": "The page's four chapters"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Tracks }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordPair", $$RecordPair, { "pair": Tracks })}

			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": RoutingRows,
				"columns": 1
			})}
		` })}

		${maybeRenderHead($$result)}<div class="PageShell__wide">
			${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Coverage }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
				"measures": Measures,
				"label": "/COVERAGE",
				"caption": CoverageCaption
			})}

				${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": InterpretationColumns,
				"corner": "READING",
				"rows": InterpretationRows,
				"caption": InterpretationSource
			})}
			` })}
		</div>

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Limits }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": GapRows,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Licences }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordPair", $$RecordPair, { "pair": Licences })}
		` })}

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "RecordHero", $$RecordHero, {
				"slot": "head",
				...Record,
				"treatment": "technical",
				"lede": "What the host does with an extension on each of its two tracks, what the coverage record measures, and where the documented gaps are.",
				"action": {
					label: "OPEN THE EXTENSION GUIDE",
					href: "/Doc/extension-development"
				},
				"reference": {
					label: "DOC/VSCODE-API-COVERAGE",
					href: "/Doc/vscode-api-coverage"
				}
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": "THE PAGE'S CHAPTERS",
				"count": Rail.length,
				"items": Rail,
				"current": "location",
				"sticky": false
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
				"slot": "foot",
				"rows": CompatibilityOnward.rows,
				"copy": CompatibilityOnward.copy
			})}`
		})}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Compatibility.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Compatibility.astro";
var $$url = "/Compatibility";
// \0virtual:astro:page:Source/pages/Compatibility@_@astro
var page = () => Compatibility_exports;
export { page };

import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Et as Padded, K as GetI18n, Ot as RegisterOf, Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordArchive } from "./RecordArchive_ekMSXs64.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordStage } from "./RecordStage_zBtwxQbR.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { i as Published, r as ManifestSource } from "./Manifest_fLOeze-U.mjs";
import { a as ElementGroups } from "./Architecture_CdQx1xP4.mjs";
// Source/Content/Progress/Page.ts
/**
* Progress - the engineering record's own data: what the project has built, what
* it has observed, what it has published, and what evidence exists for each.
*
* ─── WHAT THIS FILE OWNS ──────────────────────────────────────────────────
* Every sentence `/Progress` prints, and no figure it can read from a module
* that already states it. The four measures are computed from the sixteen
* records and the release manifest; the evidence register is the elements'
* own working registers; the territory ledger is the wall's five groups. A
* number typed beside a set is the one fact on a record page that can drift
* from the set under it, so nothing here is typed that could be counted.
*
* ─── THE RECORD IS FOUR KINDS, AND THREE OF THEM ARE THIN ─────────────────
* `Source/Content/More/Status.ts` files every record under a state word and
* prints the four kinds of progress as a frame for reading that board. This
* page does the other half of the same argument: it prints what each kind
* actually holds, as a figure with the module it was read from. Sixteen
* repositories exist, eleven of them are Rust crates in one Cargo workspace,
* nothing has been published, and seven of the sixteen carry a manifest whose
* plate has never been made. That is the record, and the page states it in
* that order rather than the flattering one.
*
* ─── THE EVIDENCE ROW IS THE HONEST COLUMN ────────────────────────────────
* `Content/Element/Working.ts` gives every element a six-key working register,
* and its `EVIDENCE` row is the one that says `MANIFEST␁PLACEHOLDER` with
* `PLATE NOT IN BUILD`, or `UNAVAILABLE` with `NO MANIFEST IN THE BUILD`. This
* page files those sixteen rows as one archive, each row opening the element's
* own record, so a reader can go from "the site says seven manifests" to the
* seven in one click - and can see the nine that carry none at all.
*
* ─── THE TERRITORIES ARE THE WALL'S, NOT A SECOND CLASSIFICATION ──────────
* The five groups are `Content/Home/Architecture.ts`'s own - workbench,
* extension hosts, contracts, background, delivery - and each row's
* destinations are the elements' own repository URLs (`Record.Href`). The
* grouping is what makes the ledger a way in rather than a list of links: a
* reader looking for the part of the system they would change picks a
* discipline, not a name they have to already know.
*
* ─── WHAT THE PAGE REFUSES TO PRINT ───────────────────────────────────────
* No repository activity: no module in this tree reads a commit, so a commit
* beside a feature would be the one drift this page exists to prevent. No
* uptime: the site runs no status service and publishes no availability
* figure. No performance number: the element READMEs quote response times
* against Electron without naming a build, a profile or a platform, and a
* figure with no method is not a measurement. The `Refusals` ledger states all
* four of those, because a record that printed only what it has would be a
* poster.
*
* The separator is U+2001, the site's only one. Nothing here is a literal
* colour: the ink of a state comes from the vocabulary, through
* `Component/Surface/State.ts`.
*/
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/** Where the working register was read from, in the site's path voice. */
var WorkingSource = "SOURCE/CONTENT/ELEMENT/WORKING.TS";
/** The wall's own table, read here rather than restated. */
var Groups = (T) => ElementGroups(T);
/** The sixteen records, in the wall's reading order. */
var Records = (T) => Groups(T).flatMap((Group) => Group.Cards);
/** One fact of an element's working register, or the vocabulary's word. */
var FactOf = (Card, Label) => Card.Register.find((Row) => Row.Label === Label)?.Value ?? "UNAVAILABLE";
/** One qualifier of the same register row, when the register carries one. */
var NoteOf = (Card, Label) => Card.Register.find((Row) => Row.Label === Label)?.Note ?? "";
/** Whether the build carries a manifest for this element at all. */
var HasManifest = (Card) => FactOf(Card, "EVIDENCE").startsWith("MANIFEST");
/** How many of the sixteen the build carries a manifest for. */
var Manifested = (T) => Records(T).filter(HasManifest).length;
/**
* The four kinds of progress, as figures.
*
* One measure per kind, and each names the module it was read out of: the
* gitlinks that name the sixteen repositories, the Cargo workspace that lists
* eleven of them as crates, the release manifest that has no row in it, and
* the working register whose evidence column is seven placeholders wide.
*
* `SOURCE` leads because it is the only one of the four that is complete: the
* page then reads left to right as a thinning record, which is the argument.
*
* The two figures this file cannot derive - the eleven crates and the zero
* plates - are the two the tree states in a file outside the site: the Cargo
* workspace is `Land/Cargo.toml`'s own member list, and the absence of a plate
* is `Working.ts`'s own header, which says no manifest in the build has one
* beside it. Both name that file, so neither is a figure no source carries.
*/
var Measures = (T) => {
	const Cards = Records(T);
	const Manifests = Manifested(T);
	return [
		{
			label: "SOURCE",
			value: String(Cards.length),
			unit: "REPOSITORIES",
			provenance: "LAND/ELEMENT/.GITMODULES",
			lead: true
		},
		{
			label: "IMPLEMENTATION",
			value: "11",
			unit: "RUST CRATES",
			provenance: "LAND/CARGO.TOML"
		},
		{
			label: "PUBLICATION",
			value: String(Published.length),
			unit: "PUBLISHED ARTIFACTS",
			provenance: `SOURCE/${ManifestSource}`
		},
		{
			label: "EVIDENCE",
			value: String(Manifests),
			unit: "MANIFESTS, 0 PLATES",
			provenance: WorkingSource
		}
	];
};
/**
* The evidence register: one filed observation per element.
*
* An archive rather than a matrix, because the subject is sixteen records read
* one at a time - each row is a destination as well as a fact, and a matrix
* cell cannot be a link. The note carries the three facts a reader compares:
* what the element is made as, what evidence the build holds for it, and what
* the build says about that evidence.
*
* The count in the header is derived from the entries, so the figure and the
* rows under it cannot disagree; `index` is this block's marker, and the
* chapter's own heading is the band's, so the archive prints no second one.
*/
var Evidence = (T) => {
	return {
		index: "EVIDENCE_01",
		entries: Records(T).map((Card) => ({
			title: Card.Title,
			href: Card.Href ?? `/Element/${Card.Id}`,
			note: [
				FactOf(Card, "FORM"),
				FactOf(Card, "EVIDENCE"),
				NoteOf(Card, "EVIDENCE")
			].filter((Part) => Part.length > 0).join(Quad)
		})),
		note: `SOURCE: ${WorkingSource}${Quad}EVERY ROW OPENS THE ELEMENT'S OWN RECORD${Quad}A MANIFEST WITH NO PLATE IS A CAPTURE THAT WAS PLANNED, NOT ONE THAT WAS TAKEN`,
		empty: "No element record is filed, so there is no evidence to read. That is a state this page cannot reach while the wall exists, and it is stated rather than left as an empty list."
	};
};
/**
* The five territories, as the way into the repositories.
*
* Each row's destinations are its members' own repository URLs, so the ledger
* is the shortest path from this page to the code: pick the part of the system
* you would change, and every Element in it is one anchor away. The note
* carries the group's own sentence (`Architecture.ts`'s, resolved through the
* locale) and its count, so a territory that gains an element moves both the
* figure and the row that prints it.
*
* `value` is the same set as plain text, because `links` replaces the value in
* the printed row and a row's plain reading has to survive for a copied line.
*/
var Sources = (T) => Groups(T).map((Group) => ({
	key: `${Group.Name}:`,
	value: Group.Cards.map((Card) => Card.Title).join(" / "),
	links: Group.Cards.flatMap((Card) => Card.Source === void 0 ? [] : [{
		text: Card.Title,
		href: Card.Source,
		target: "blank"
	}]),
	note: `${Padded(Group.Cards.length)} ELEMENTS${Quad}${Group.Note}`
}));
/** The territory ledger's register line, built from the rows it counts. */
var SourcesRegister = (T) => RegisterOf("TERRITORIES", Sources(T));
/**
* What a claim needs before this page will print it as a measurement.
*
* Four steps, and each one is a condition rather than a procedure: a figure
* without a build, a profile, a platform and a source is not a figure; a
* manifest without a plate records a plan; a published row is the only thing
* that makes a file downloadable; and an observation is as old as the build
* that read it, because the records carry no dates of their own.
*
* This is the operational rhythm's process arm - context, then task, then the
* process that turns one into the other - and it is the half of the page that
* says what the record would have to contain to be stronger than it is.
*/
var Method = [
	{
		index: "01",
		label: "MEASURE",
		line: "A figure is a build, a profile, a platform and a source. Three of the four is a claim about nothing in particular."
	},
	{
		index: "02",
		label: "CAPTURE",
		line: "A manifest states that a capture was planned. Only a plate beside it states that one was taken."
	},
	{
		index: "03",
		label: "PUBLISH",
		line: "A row in the release manifest is the only thing that makes a file downloadable, and it carries the digest, the signature and the size."
	},
	{
		index: "04",
		label: "DATE",
		line: "An observation is as old as the build that read it. The records carry no dates of their own, so this page prints the reading, not a history."
	}
];
/**
* The four claims this page will not make, and why.
*
* Each row is a thing a reader might expect a progress page to show, and the
* reason it is absent is a fact about this tree rather than a policy: no module
* reads a commit, no status service runs, the README figures name no method,
* and a placeholder manifest is not a verified plate. Stated as rows so a
* reader can check each absence against the file that would have carried it.
*/
var Refusals = [
	{
		key: "A COMMIT:",
		value: "NOT A FEATURE",
		note: "no module in this tree reads a commit, a branch or a merge, so repository activity is not recorded here at all"
	},
	{
		key: "UPTIME:",
		value: "NOT RECORDED",
		note: "this site runs no status service and publishes no availability figure; the editor is a desktop application, not a hosted one"
	},
	{
		key: "A README FIGURE:",
		value: "NOT A BENCHMARK",
		note: `an element README quotes a dialog time against Electron without naming a build, a profile or a platform - ${Quad}LAND/ELEMENT/MOUNTAIN/README.MD${Quad} - so it is printed here as neither`
	},
	{
		key: "AN EMPTY MANIFEST:",
		value: "NOT A VERIFIED PLATE",
		note: "a manifest is filed as a placeholder until a plate exists beside it; every manifest in this build is one of those"
	}
];
/**
* The page's artifact record.
*
* No evidence panel: a record about evidence would be its own subject twice,
* and the one picture this page could print - a plate - is the thing the page
* says does not exist. The four facts are the four a reader needs before
* scrolling, and the date is the reading's own: it is the build this page was
* rendered in, which is the only date the record carries.
*/
var RecordOf = (T, AsOf) => ({
	index: "PROGRESS_01",
	claim: "THE RECORD, WITH ITS SOURCES",
	route: "/PROGRESS:ENGINEERING RECORD",
	status: {
		state: "active",
		tone: "specimen"
	},
	seal: "Land",
	metadata: [
		{
			key: "ELEMENTS:",
			value: String(Records(T).length),
			note: "one record and one repository each"
		},
		{
			key: "EVIDENCE:",
			value: `${Padded(Manifested(T))} MANIFESTS`,
			note: "none of them carries a plate yet"
		},
		{
			key: "PUBLISHED:",
			value: `${Padded(Published.length)} ARTIFACTS`,
			note: "nothing a reader can install"
		},
		{
			key: "AS OF:",
			value: AsOf,
			note: "the build this page was read in"
		}
	],
	relation: "LAND:",
	proposition: "READ THE EVIDENCE"
});
/**
* The rail: the page's four chapters as positions.
*
* Each figure is the count of what the chapter files - four measures, sixteen
* evidence rows, five territories, eight method rows - and each is derived from
* the set it counts rather than typed beside it.
*/
var RailOf = (T) => [
	{
		mark: "/",
		label: "THE SCOPE",
		meta: String(Measures(T).length).padStart(2, "0"),
		href: "#scopeHeading",
		note: "The four kinds of progress, and what each one holds today"
	},
	{
		mark: "/",
		label: "THE EVIDENCE",
		meta: String(Records(T).length).padStart(2, "0"),
		href: "#evidenceHeading",
		note: "Every Element's own evidence row, and the plate it does not have"
	},
	{
		mark: "/",
		label: "THE SOURCE",
		meta: String(Groups(T).length).padStart(2, "0"),
		href: "#sourceHeading",
		note: "The territories, and the repository each Element lives in"
	},
	{
		mark: "/",
		label: "THE METHOD",
		meta: String(Method.length + Refusals.length).padStart(2, "0"),
		href: "#methodHeading",
		note: "What a figure needs before it is printed, and what this page refuses"
	}
];
/**
* The page's four movements.
*
* `turn`, `rest`, `beat`, `break` - no two adjacent bands open at the same
* rung, and the registers alternate wide/tight. The first band is `flush`
* because it is the first band after the header: the header already ends the
* page, and a band that drew its own top rule there would draw a second one
* over the same boundary.
*/
var Bands = {
	Scope: {
		id: "scope",
		kicker: "/THE SCOPE",
		interval: "turn",
		heading: "What the record holds, by kind",
		standfirst: "Four kinds of progress, and three of them are thin. The source is complete and public; the implementation is a workspace of crates; nothing has been published; and the evidence is a set of manifests whose plates have never been made. Each figure is read from the module named under it, and no kind is allowed to stand in for the next.",
		footnote: `SOURCE: LAND/ELEMENT/.GITMODULES${Quad}LAND/CARGO.TOML${Quad}SOURCE/CONTENT/ARTIFACT/MANIFEST.TS${Quad}${WorkingSource}${Quad}A COMMIT IS NOT A FEATURE AND AN EMPTY MANIFEST IS NOT A CAPTURE`,
		tone: "flush"
	},
	Evidence: {
		id: "evidence",
		kicker: "/THE EVIDENCE",
		interval: "rest",
		heading: "What each Element can show for itself",
		standfirst: "One filed observation per Element: what it is made as, what evidence the build holds for it, and what that evidence says about itself. A manifest is a placeholder until a plate exists beside it, and an Element the build carries none for says so rather than pointing at a path that would 404.",
		footnote: `SOURCE: ${WorkingSource}${Quad}EVERY ROW OPENS THE ELEMENT'S RECORD, WHERE ITS SIX-FACT WORKING AND ITS THREE-FILE TRACE ARE PRINTED`,
		tone: "canvas"
	},
	Source: {
		id: "source",
		kicker: "/THE SOURCE",
		interval: "beat",
		heading: "The territories, and the code in each",
		standfirst: "The record is read from a set of repositories that group by what they do rather than by what they are called. Each row below names a discipline and hands over every Element in it, because the shortest path from this page to the work is the repository itself.",
		footnote: `SOURCE: SOURCE/CONTENT/HOME/ARCHITECTURE.TS${Quad}LAND/ELEMENT/.GITMODULES${Quad}THE GROUPING IS THE WALL'S, NOT A SECOND CLASSIFICATION`,
		tone: "paper"
	},
	Method: {
		id: "method",
		kicker: "/THE METHOD",
		interval: "break",
		heading: "What a figure needs, and what this page refuses",
		standfirst: "A record is only as strong as what it declines to print. The steps below are the conditions a claim meets before it appears on this site as a measurement, and the rows under them are the claims a progress page is expected to make and this one does not.",
		footnote: `SOURCE: SOURCE/CONTENT/PROGRESS/PAGE.TS${Quad}EVERY REFUSAL NAMES THE FILE THAT WOULD HAVE CARRIED IT`,
		tone: "canvas"
	}
};
/** The page's onward register. */
var ProgressOnward = {
	rows: [
		{
			mark: "/",
			want: "WHAT STATE EVERY RECORD IS IN",
			where: "STATUS",
			href: "/Status",
			note: "The same records under the four columns of the state vocabulary, and the board that reads them."
		},
		{
			mark: "/",
			want: "WHAT CAN BE INSTALLED TODAY",
			where: "DOWNLOAD",
			href: "/Download",
			note: "The release manifest, the three targets, and the build from source that is the only way to run it."
		},
		{
			mark: "/",
			want: "THE SIXTEEN, FILED BY TERRITORY",
			where: "ELEMENTS",
			href: "/Elements",
			note: "Every Element's record, its role chips, its route and its repository."
		},
		{
			mark: "/",
			want: "HOW A CHANGE REACHES THE TREE",
			where: "CONTRIBUTING",
			href: "/Contributing",
			note: "The guide: the branch convention, the toolchain, and the four ways in."
		}
	],
	copy: {
		index: "ONWARD / 04",
		label: "/THE BOARD, THE RELEASE, THE DIRECTORY, THE GUIDE",
		statement: "A record is only useful if the reader can leave it for the thing it points at: the board that files every state, the release that has published nothing, the directory of the sixteen, and the guide that says how to change one of them.",
		note: `SOURCE: SOURCE/CONTENT/PROGRESS/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	}
};
// Source/pages/Progress.astro
var Progress_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Progress,
	file: () => $$file,
	url: () => $$url
});
var $$Progress = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const Record = RecordOf(T, (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const MeasureRows = Measures(T);
	const EvidenceArchive = Evidence(T);
	const SourceRows = Sources(T);
	const SourceRegister = SourcesRegister(T);
	const Rail = RailOf(T);
	const MetaTitle = "Progress | Code Editor Land";
	const MetaDescription = "What the project has built, what it has observed, what it has published, and what evidence exists for each: sixteen repositories, eleven crates, no published artifact, and seven placeholder manifests with no plate beside them.";
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/PROGRESS" }];
	const ScopeCaption = `The ${MeasureRows.length} kinds of progress this site files, each read from the module named under it. A kind the record cannot count prints UNAVAILABLE rather than a zero, so the one zero in this panel is a measurement: nothing has been published.`;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_15",
			"label": "THE ENGINEERING RECORD",
			"measure": "full",
			"railLabel": "The page's four chapters"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Scope }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
				"measures": MeasureRows,
				"label": "/THE RECORD",
				"caption": ScopeCaption,
				"empty": "No measure is filed: the four kinds are read from four modules, and none of them answered. That is a state this page cannot reach while the element records exist, and it is stated rather than drawn as an empty panel."
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Evidence }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordArchive", $$RecordArchive, { ...EvidenceArchive })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Source }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": SourceRows,
				"register": SourceRegister,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Method }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordStage", $$RecordStage, {
				"stages": Method,
				"orientation": "row"
			})}

			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": Refusals,
				"columns": 1
			})}
		` })}

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "RecordHero", $$RecordHero, {
				"slot": "head",
				...Record,
				"treatment": "instrument",
				"lede": "What the project has built, what it has observed, what it has published, and what evidence exists for each.",
				"schema": Measures(T).map((Measure) => Measure.label),
				"action": {
					label: "THE ELEMENT RECORDS",
					href: "/Elements"
				},
				"reference": {
					label: "THE STATUS BOARD",
					href: "/Status"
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
				"rows": ProgressOnward.rows,
				"copy": ProgressOnward.copy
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
}, "/Source/pages/Progress.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Progress.astro";
var $$url = "/Progress";
// \0virtual:astro:page:Source/pages/Progress@_@astro
var page = () => Progress_exports;
export { page };

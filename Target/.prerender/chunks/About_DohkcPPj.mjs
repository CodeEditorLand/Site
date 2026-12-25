import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Ot as RegisterOf, Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordPair } from "./RecordPair_BybnIbCH.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
// Source/Content/About/Page.ts
/**
* About - the project's own data: what it is, the five commitments it makes,
* the six principles it is built on, the people and the programme behind it,
* and the five claims it refuses to make.
*
* ─── WHAT THIS PAGE OWNS ──────────────────────────────────────────────────
* `/` opens the dossier with the artifact and its evidence; `/Progress` files
* the engineering record; `/License` prints the legal text; `/Trust` prints the
* boundary a reader's data meets. None of them says who is making this, what it
* promises, on what principles, with whose money, and where the project stops
* claiming. That is this page, and every sentence in it is read out of
* `Land/README.md` or `Land/Documentation/` - the project's own files, not a
* marketing brief.
*
* ─── THE ARRANGEMENT: STATEMENT, PILLARS, PRINCIPLES, PEOPLE, BOUNDARY ────
* The volume's three About studies disagree about the order and agree about
* the parts: an identity ledger, a set of principles, and a set of pathways.
* The product study adds the mission's five pillars, and it adds the two the
* others leave implicit - the funding acknowledgement and the boundary of the
* claim - and those are the two this page puts last, because a reader who has
* just read what the project believes is exactly the reader who needs to know
* what it does not promise.
*
*   identity    what the project is, in its own words, including the product
*               name its filesystem footprint uses
*   pillars     five commitments, each naming the page that states it in full
*   principles  six claims, each with the file that carries it
*   people      who writes it and who pays for it, as one pair
*   boundary    five things the project will not claim, each naming the page
*               or the file that would have carried it
*
* The editorial rhythm's seven movements are the hero, these five bands and the
* onward register; the intervals run `turn`, `rest`, `beat`, `break`, `turn`
* with a `flush` first band, so no two adjacent bands open at the same rung.
*
* The pillar register is the page's answer to "what does a reader get", and the
* principle register is its answer to "how is that kept". They are not two
* copies of one list: a pillar names the destination a claim is proved on, and a
* principle names the file the claim was read from.
*
* ─── THE IDENTITY NOTE IS A FACT, NOT A BRAND DECISION ────────────────────
* The study says the `Land` / `FIDDEE` naming needs the owner's confirmation,
* and this page does not confirm it. It prints what the tree prints: the
* filesystem footprint calls the product `FIDDEE`, `Mountain` owns `~/.fiddee/`
* and `Air` writes `<config_dir>/FIDDEE/`, and the two roots are filed as a
* reconciliation candidate. A reader who has seen the dotfile now knows why it
* is not called `land`, and the page has made no naming claim the repository
* has not already made.
*
* ─── WHAT THE PAGE REFUSES ────────────────────────────────────────────────
* No team roster (the repository names none), no photograph, no quote from a
* maintainer, no date on the mission, no grant-completion claim and no
* roadmap promise. The `Boundary` ledger states the five refusals as rows, so
* a reader can check each absence against the page or file that would have
* carried it.
*
* The separator is U+2001, the site's only one. Nothing here is a literal
* colour.
*/
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/** The project's own overview. */
var Readme = "LAND/README.MD";
/** The footprint note the product name is read from. */
var Footprint = "LAND/DOCUMENTATION/GITHUB/FILESYSTEMFOOTPRINT.MD";
/**
* The page's artifact record.
*
* Four facts a reader needs before scrolling: how many repositories the editor
* is compiled from, the licence, the programme that funds it, and the date of
* the reading. The state word is `active` because the project is - a
* pre-release is a live tree, not an archived one - and the one fact that says
* pre-release is the identity ledger's `DEVELOPMENT STATE` row, where it can
* carry its source.
*/
var RecordOf = (AsOf) => ({
	index: "ABOUT_01",
	claim: "AN EDITOR FOR THE OPEN COMMONS",
	route: "/ABOUT:THE PROJECT",
	status: {
		state: "active",
		tone: "specimen"
	},
	seal: "Land",
	metadata: [
		{
			key: "ELEMENTS:",
			value: "16 REPOSITORIES",
			note: "compiled into one application"
		},
		{
			key: "LICENSE:",
			value: "CC0",
			note: "Land's own code; the upstream keeps its own licence"
		},
		{
			key: "FUNDING:",
			value: "NGI0 COMMONS FUND",
			note: "through NLnet, with the European Commission"
		},
		{
			key: "AS OF:",
			value: AsOf,
			note: "the build this page was read in"
		}
	],
	relation: "LAND:",
	proposition: "READ THE BOUNDARY"
});
/**
* The identity ledger: what the project says it is, in its own sentences.
*
* Six rows, and the source of each is the file that states it. The `UMBRELLA`
* row is the one that explains the sixteen: this repository carries no editor
* logic, only the workspaces, the scripts, the documentation and the pins - so
* a reader who expected the editor's source here learns where it actually is.
*
* `PRODUCT NAME` is printed because the tree prints it. The footprint calls
* the product `FIDDEE` and splits its root between `Mountain` and `Air`; the
* row says so and names the reconciliation candidate rather than resolving it
* in a page's copy.
*/
var Identity = [
	{
		key: "EDITOR:",
		value: "A HIGH-PERFORMANCE, RESOURCE-EFFICIENT, CROSS-PLATFORM CODE EDITOR",
		note: `the project's own first sentence - ${Quad}${Readme}${Quad}§ PROJECT IDENTITY`
	},
	{
		key: "RELATIONSHIP TO VS CODE:",
		value: "THE WORKBENCH SHAPE AND THE EXTENSION API ARE KEPT",
		note: "the same section, in the same words"
	},
	{
		key: "RUNTIME:",
		value: "RUST, TAURI AND EFFECT-TS REPLACE THE RUNTIME UNDERNEATH",
		note: "the same section; /Experience prints the layer-by-layer substitution"
	},
	{
		key: "UMBRELLA:",
		value: "THIS REPOSITORY CARRIES NO EDITOR LOGIC OF ITS OWN",
		note: "it carries the Cargo and pnpm workspaces, the build scripts, the documentation and the submodule pins - the same section"
	},
	{
		key: "PRODUCT NAME:",
		value: "FIDDEE",
		note: `the footprint names the product FIDDEE: Mountain owns ~/.fiddee/ and Air writes <config_dir>/FIDDEE/; the two roots are filed as a reconciliation candidate - ${Quad}${Footprint}`
	},
	{
		key: "DEVELOPMENT STATE:",
		value: "PRE-RELEASE",
		note: "no artifact is published: the release manifest has no row, and /Download prints the build from source as the only way to run it"
	}
];
/**
* The six principles, each as a claim and the file that carries it.
*
* They are not a manifesto written for the page; every one of them is a
* sentence the project already makes about its own architecture, and the
* `note` is the section or the source file it was read from. A principle with
* no source would be a value the project had not stated, and the page prints
* none of those.
*/
var Principles = [
	{
		key: "P1:",
		value: "FAMILIAR SURFACE - the workbench a reader already knows, and the extension API that already has an ecosystem.",
		note: `SOURCE: ${Readme}${Quad}§ PROJECT IDENTITY${Quad}§ KEY FEATURES`
	},
	{
		key: "P2:",
		value: "NATIVE UNDERNEATH - file I/O, search and process management are native Rust, not a Node main process.",
		note: `SOURCE: ${Readme}${Quad}§ KEY FEATURES - THE MOUNTAIN BACKEND`
	},
	{
		key: "P3:",
		value: "TYPED EFFECTS - every privileged operation is an ActionEffect in Rust and an Effect in TypeScript: a value the runtime chooses to run.",
		note: `SOURCE: ${Readme}${Quad}§ THE EFFECT SYSTEM IN ONE TYPE${Quad}ELEMENT/COMMON/SOURCE/EFFECT/ACTIONEFFECT.RS`
	},
	{
		key: "P4:",
		value: "ONE CONTRACT - Vine's .proto is the single source of truth, and both the Rust server and the TypeScript client are produced from it.",
		note: `SOURCE: ${Readme}${Quad}§ THE GRPC CONTRACT${Quad}ELEMENT/VINE/PROTO/VINE.PROTO`
	},
	{
		key: "P5:",
		value: "ONE DISPATCHER - a command behaves identically whether the UI or an extension issued it, because one dispatcher serves both callers.",
		note: `SOURCE: ${Readme}${Quad}§ THE REQUEST DISPATCHER${Quad}ELEMENT/MOUNTAIN/SOURCE/TRACK/MOD.RS`
	},
	{
		key: "P6:",
		value: "OPEN COMMONS - the project code is released under CC0, and the work is funded through a public programme.",
		note: `SOURCE: ${Readme}${Quad}§ LICENSE${Quad}§ FUNDING AND ACKNOWLEDGEMENTS`
	}
];
/** The principles' register line, built from the rows it counts. */
var PrinciplesRegister = RegisterOf("PRINCIPLES", Principles);
/**
* The five pillars: the mission stated as commitments, each with the page that
* proves it.
*
* ─── WHY THE PAGE HAS BOTH A PILLAR REGISTER AND A PRINCIPLE REGISTER ─────
* They answer two different questions and neither replaces the other. A pillar
* is what the project promises a reader - the five claims the mission note
* groups the work under, and the reason a reader would choose it. A principle
* is how the architecture keeps that promise - the six technical premises the
* repository itself states, each with the file it was read from.
*
* So the pillars come first and the principles follow: a reader who has just
* been told what the project promises is exactly the reader who wants to know
* how the promise is kept. Every pillar row names the page that states it in
* full, so the register is also the page's own set of reader journeys - the
* native path, the extension route, the contract, the boundary and the build.
*
* ─── NOTHING HERE IS A NEW CLAIM ──────────────────────────────────────────
* Each row is a sentence the project already makes about itself, and the note
* names the file or section it was read from. The runtime row is the scoped
* form the studies ask for: no Electron main process and no bundled Chromium
* belong to the Mountain-native path, and `Building.md`'s profile table is
* where the three workbench layouts are listed.
*/
var Pillars = [
	{
		key: "NATIVE EXECUTION:",
		value: "The machine is owned by a Rust process. Mountain implements the Common traits over Tauri, so file I/O, terminals, processes and gRPC IPC are native calls; the Mountain-native path carries no Electron main process and bundles no Chromium, and the UI renders in the operating system's WebView.",
		note: `SOURCE: ${Readme}${Quad}§ KEY FEATURES AND ARCHITECTURAL HIGHLIGHTS${Quad}LAND/DOCUMENTATION/GITHUB/BUILDING.MD${Quad}/SYSTEM STATES IT IN FULL`
	},
	{
		key: "COMPATIBILITY WITHOUT LOCK-IN:",
		value: "The workbench and the extension API are kept because they are what a reader's hands and an ecosystem already know; the architecture underneath is replaced. Cocoon runs unmodified VS Code extensions over a gRPC contract, and the coverage is measured on a dated matrix rather than promised as a pass rate.",
		note: `SOURCE: ${Readme}${Quad}§ KEY FEATURES - HIGH-FIDELITY EXTENSION HOST${Quad}ELEMENT/COCOON/README.MD${Quad}/COMPATIBILITY PRINTS THE MATRIX AND ITS DATE`
	},
	{
		key: "COMPOSABLE ARCHITECTURE:",
		value: "Sixteen Element repositories, each its own Git repository and each replaceable: one .proto is the contract both sides of the wire are generated from, every privileged operation is a typed effect, and one dispatcher serves the UI and an extension alike.",
		note: `SOURCE: ${Readme}${Quad}§ THE GRPC CONTRACT${Quad}§ THE EFFECT SYSTEM IN ONE TYPE${Quad}§ THE REQUEST DISPATCHER${Quad}/PROTOCOL AND /ELEMENTS STATE IT IN FULL`
	},
	{
		key: "USER CONTROL:",
		value: "The work happens on the device. Telemetry sits behind named Rust feature gates and is emitted by no default, the background daemon is optional, and the website and the portal are not the editor's surfaces - each boundary is a row on /Trust with the file that states it.",
		note: `SOURCE: LAND/DOCUMENTATION/MODULE/TELEMETRY/OVERVIEW.MD${Quad}/TRUST PRINTS THE FOUR FLAGS AND THE SEVEN BOUNDARIES`
	},
	{
		key: "REBUILDABILITY AND OPENNESS:",
		value: "Source, profile and artifact are all inspectable: the build runs from the repository with the profiles Profile.sh declares, Land's own code is CC0 1.0 while the upstream keeps its own licence and notices, and the work is funded through a public programme.",
		note: `SOURCE: LAND/LICENSE${Quad}LAND/DEPENDENCY/MICROSOFT/DEPENDENCY/EDITOR/PACKAGE.JSON${Quad}/DOWNLOAD, /LICENSE AND /PROGRESS STATE IT IN FULL`
	}
];
/** The pillars' register line, built from the rows it counts. */
var PillarsRegister = RegisterOf("PILLARS", Pillars);
/**
* The people, as one pair: who writes it and who pays for it.
*
* Equal rank because both are debts - one of labour and one of money - and the
* page prints no individual name because the repository prints none. The only
* contact the project publishes is the maintainer line, and it is quoted
* rather than paraphrased.
*/
var PeoplePair = {
	left: {
		label: "WHO WRITES IT",
		subject: true,
		body: "Land is built in the open by Source Open and the CodeEditorLand organisation, across sixteen Element repositories that are each their own Git repository and each pinned at a known revision; the site's own footer names PlayForm as the maintainer. The repository publishes one contact for the work - the maintainer line, Source/Open@Editor.Land - and no roster, so this page names the organisation and the address and stops there.",
		note: `SOURCE: ${Readme}${Quad}§ PROJECT IDENTITY${Quad}§ RELATED DOCUMENTATION${Quad}LAND/DOCUMENTATION/INDEX.MD`
	},
	right: {
		label: "WHO PAYS FOR IT",
		body: "The work is funded through the NGI0 Commons Fund, established by NLnet with financial support from the European Commission's Next Generation Internet programme. The repository also acknowledges PlayForm and the upstream projects the editor is built on: Tauri, the VS Code source, Effect-TS, Rust, Tokio, Tonic, Astro and pnpm.",
		note: `SOURCE: ${Readme}${Quad}§ FUNDING AND ACKNOWLEDGEMENTS${Quad}§ TECHNOLOGY ACKNOWLEDGEMENTS`
	},
	heading: "h3",
	relation: "↳ ONE PROJECT, TWO DEBTS: THE PEOPLE WHO WRITE IT AND THE PROGRAMME THAT PAYS FOR IT",
	caption: `SOURCE: ${Readme}${Quad}THE PAGE NAMES NO INDIVIDUAL BECAUSE THE REPOSITORY NAMES NONE`
};
/**
* The boundary: five claims the project does not make.
*
* Each row is a thing a reader might expect an About page to promise, the
* project's own answer, and the page or file that carries the evidence. This
* is the half of the page that keeps the other half honest: a mission
* statement with no boundary is a poster, and a reader has no way to tell a
* claim the project has not made from one it has quietly withdrawn.
*/
var Boundary = [
	{
		key: "UNIVERSAL COMPATIBILITY:",
		value: "NOT CLAIMED",
		note: "Cocoon runs VS Code extensions, and the coverage matrix on /Compatibility carries its own source, its date and its documented gaps"
	},
	{
		key: "A PERFORMANCE FIGURE:",
		value: "NOT CLAIMED",
		note: "the element READMEs quote response times against Electron without naming a build, a profile or a platform; /Progress prints that refusal as a row"
	},
	{
		key: "A RELEASE:",
		value: "NOT CLAIMED",
		note: "the release manifest has no row in it, so nothing is downloadable today; /Download prints the build from source as the only way to run the editor"
	},
	{
		key: "A FINISHED GRANT:",
		value: "NOT CLAIMED",
		note: "the funding is an acknowledgement: the README names the fund and the programme and states no outcome, and this page will not supply one"
	},
	{
		key: "A ROADMAP DATE:",
		value: "NOT CLAIMED",
		note: `Grove is documented as a long-term vision with work started - not as a delivery date - and the README names none: ${Quad}${Readme}${Quad}§ FUTURE VISION`
	}
];
/** The boundary's register line, built from the rows it counts. */
var BoundaryRegister = RegisterOf("BOUNDARY", Boundary);
/**
* The page's five movements.
*
* `flush` first because the header already draws the boundary above it;
* `rest`, `beat`, `break` and `turn` after it. Tones alternate between the open
* field and the record surface: identity and boundary are open, the pillars and
* the people are records, and the principles are a wall on the open field.
*
* ─── WHY THE PILLARS SIT BETWEEN IDENTITY AND PRINCIPLES ──────────────────
* The page answers three questions in order: what the project is, what it
* promises a reader, and how the architecture keeps that promise. The pillar
* register is the middle one - five commitments, each naming the page that
* states it in full - and it is the movement the page was missing: the
* identity ledger said what the project is, the principles said what it is
* built on, and nothing said what a reader gets.
*/
var Bands = {
	Identity: {
		id: "identity",
		kicker: "/THE IDENTITY",
		interval: "turn",
		heading: "What the project says it is",
		standfirst: "Six facts, each in the project's own words and each naming the file that states it. The one a reader does not expect is the product name: the repository calls the editor Land, and the filesystem footprint calls the product FIDDEE - the page prints both rather than choosing.",
		footnote: `SOURCE: ${Readme}${Quad}§ PROJECT IDENTITY${Quad}${Footprint}${Quad}NO FACT HERE IS PARAPHRASED FROM A BRIEF`,
		tone: "flush"
	},
	Pillars: {
		id: "pillars",
		kicker: "/THE PILLARS",
		interval: "rest",
		heading: "Five commitments, each with the page that proves it",
		standfirst: "A mission is five promises, not a paragraph. Native execution, compatibility without lock-in, a composable architecture, user control and rebuildability: each row states what the project commits to and names the page where the claim is printed with its source - the native path on /System, the coverage matrix on /Compatibility, the contract on /Protocol, the boundary on /Trust and the build on /Download.",
		footnote: `SOURCE: ${Readme}${Quad}LAND/DOCUMENTATION/GITHUB/BUILDING.MD${Quad}EVERY ROW NAMES THE PAGE THAT STATES IT IN FULL`,
		tone: "paper"
	},
	Principles: {
		id: "principles",
		kicker: "/THE PRINCIPLES",
		interval: "beat",
		heading: "Six principles, each with its source",
		standfirst: "The project's architecture is an argument, and these are its six premises: keep the surface, move the work to native code, make effects values, derive both sides of the wire from one contract, serve both callers from one dispatcher, and release the result into the commons. Each row names the section or file that makes the claim, so none of the six is this page's opinion.",
		footnote: `SOURCE: ${Readme}${Quad}A PRINCIPLE WITH NO SOURCE IS A VALUE THE PROJECT NEVER STATED`,
		tone: "canvas"
	},
	People: {
		id: "people",
		kicker: "/THE PEOPLE",
		interval: "break",
		heading: "Who writes it, and who pays for it",
		standfirst: "An open-source project is two debts: the labour that writes it and the programme that funds it. Both are acknowledged in the repository, neither is a marketing story, and the page prints the two side by side because a reader deciding whether to trust the project is asking about both at once.",
		footnote: `SOURCE: ${Readme}${Quad}§ FUNDING AND ACKNOWLEDGEMENTS${Quad}THE ONLY CONTACT THE PROJECT PUBLISHES IS THE MAINTAINER LINE`,
		tone: "paper"
	},
	Boundary: {
		id: "boundary",
		kicker: "/THE BOUNDARY",
		interval: "turn",
		heading: "What this project will not claim",
		standfirst: "A mission is only credible if it says where it stops. These five rows are the claims an About page is expected to make and this one refuses - no universal compatibility, no performance figure, no release, no finished grant and no roadmap date - and each names the page or file that would have carried the fact if it existed.",
		footnote: `SOURCE: SOURCE/CONTENT/ABOUT/PAGE.TS${Quad}EVERY REFUSAL NAMES THE PAGE THAT STATES THE SAME ABSENCE IN FULL`,
		tone: "canvas"
	}
};
/**
* The page's onward register.
*
* Five destinations: the engineering record, the way in, the licence, the
* boundary a reader's data meets, and the reading of the workbench. The last
* is the page that answers the question About raises and does not answer -
* what the thing is like to use - so it is named with the reason.
*/
var AboutOnward = {
	rows: [
		{
			mark: "/",
			want: "WHAT THE PROJECT HAS BUILT",
			where: "PROGRESS",
			href: "/Progress",
			note: "The engineering record: four kinds of progress as figures, the sixteen evidence rows, and the four claims that page refuses."
		},
		{
			mark: "/",
			want: "HOW A CHANGE REACHES THE TREE",
			where: "CONTRIBUTING",
			href: "/Contributing",
			note: "The guide: the branch convention, the toolchain, and the four ways in."
		},
		{
			mark: "/",
			want: "THE TERMS THE CODE IS RELEASED UNDER",
			where: "LICENSE",
			href: "/License",
			note: "The CC0 text, and the scope of what the licence covers."
		},
		{
			mark: "/",
			want: "WHAT THE PROJECT DOES WITH YOUR DATA",
			where: "TRUST",
			href: "/Trust",
			note: "The seven boundaries a reader meets, the account question, and the telemetry flags a production build ships with."
		},
		{
			mark: "/",
			want: "WHAT THE EDITOR IS LIKE TO USE",
			where: "EXPERIENCE",
			href: "/Experience",
			note: "What a reader recognises, what the runtime changes, the three everyday habits, and the capture this build does not carry."
		}
	],
	copy: {
		index: "ONWARD / 05",
		label: "/THE RECORD, THE GUIDE, THE LICENCE, THE BOUNDARY, THE WORKBENCH",
		statement: "A project page is only useful if the reader can leave it for the work: the record of what has been built, the guide that says how to change it, the licence it is released under, the boundary a reader's data meets, and the reading of what the editor is like to use.",
		note: `SOURCE: SOURCE/CONTENT/ABOUT/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	}
};
// Source/pages/About.astro
var About_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(($$result, $$props, $$slots) => {
	const Record = RecordOf((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const MetaTitle = "About | Code Editor Land";
	const MetaDescription = "Who makes Land, what it commits to, on what principles, with whose money, and where the project stops claiming: an identity ledger, five sourced pillars, six principles, the people and the programme, and five claims the project refuses.";
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/ABOUT" }];
	const Rail = [
		{
			mark: "/",
			label: "THE IDENTITY",
			meta: String(Identity.length).padStart(2, "0"),
			href: "#identityHeading",
			note: "What the project says it is, in its own words"
		},
		{
			mark: "/",
			label: "THE PILLARS",
			meta: String(Pillars.length).padStart(2, "0"),
			href: "#pillarsHeading",
			note: "Five commitments, each with the page that proves it"
		},
		{
			mark: "/",
			label: "THE PRINCIPLES",
			meta: String(Principles.length).padStart(2, "0"),
			href: "#principlesHeading",
			note: "Six claims, each with the file that carries it"
		},
		{
			mark: "/",
			label: "THE PEOPLE",
			meta: "02",
			href: "#peopleHeading",
			note: "Who writes it and who pays for it, as one pair"
		},
		{
			mark: "/",
			label: "THE BOUNDARY",
			meta: String(Boundary.length).padStart(2, "0"),
			href: "#boundaryHeading",
			note: "Five claims the project does not make, and the page that says so"
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_20",
			"label": "THE PROJECT",
			"measure": "full",
			"railLabel": "The page's five chapters"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Identity }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": Identity,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Pillars }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": Pillars,
				"register": PillarsRegister,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Principles }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": Principles,
				"register": PrinciplesRegister,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.People }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordPair", $$RecordPair, { "pair": PeoplePair })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Boundary }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": Boundary,
				"register": BoundaryRegister,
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
				"treatment": "editorial",
				"lede": "The project as an editorial composition: what it says it is, the principles it is built on, the people behind it, and the claims it refuses to make.",
				"action": {
					label: "CONTRIBUTE",
					href: "/Contributing"
				},
				"reference": {
					label: "THE LICENSE",
					href: "/License"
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
				"rows": AboutOnward.rows,
				"copy": AboutOnward.copy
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
}, "/Source/pages/About.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/About.astro";
var $$url = "/About";
// \0virtual:astro:page:Source/pages/About@_@astro
var page = () => About_exports;
export { page };

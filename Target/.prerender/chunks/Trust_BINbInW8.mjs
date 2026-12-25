import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$See } from "./See_rZDc1zYi.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordPair } from "./RecordPair_BybnIbCH.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { t as $$Split } from "./Split_d7YIqZqf.mjs";
// Source/Content/Trust/Page.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/**
* The boundary register's columns.
*
* Three, because a boundary is a pair of facts and the file that states them:
* what stays, what crosses and on whose decision, and where the reader can
* check the row. The last column is the source rather than a fourth value -
* a boundary with no citation is the exact thing this page exists to stop
* being taken on trust.
*/
var BoundaryColumns = [
	{ label: "STAYS ON THE DEVICE" },
	{ label: "CROSSES ONLY IF" },
	{
		label: "SOURCE",
		ink: "MuteForeground"
	}
];
/**
* The seven boundaries, read from the protocol page and the files it names.
*
* Each cell is a fragment, not a sentence: a matrix cell is read across its
* row, and the sentence a cell would need belongs in the band's standfirst
* where the reader meets it once. `EXTENSION SECRETS` is the row with a
* consequence a reader does not expect - the key is derived from the machine
* UUID, so the ciphertext is not portable - and that consequence is the cell,
* because a secret that will not move with you is a boundary as well.
*/
var BoundaryRows = [
	{
		label: "EDITOR STATE",
		cells: [
			"SQLITE, PER EXTENSION",
			"AN EXTENSION ASKS",
			"LOCAL-FIRST-PROTOCOL"
		]
	},
	{
		label: "EXTENSION SECRETS",
		cells: [
			"AES-256-GCM CIPHERTEXT",
			"NEVER, AND NOT PORTABLE",
			"LOCAL-FIRST-PROTOCOL"
		]
	},
	{
		label: "FILE OPERATIONS",
		cells: [
			"EVERY READ AND WRITE",
			"AN EXTENSION ADDS A REMOTE ONE",
			"LOCAL-FIRST-PROTOCOL"
		]
	},
	{
		label: "THE AIR DAEMON",
		cells: [
			"THE EDITOR NEEDS NONE",
			"UPDATES, OAUTH BROKERS",
			"LOCAL-FIRST-PROTOCOL"
		]
	},
	{
		label: "TELEMETRY",
		cells: [
			"NOTHING, BY DEFAULT",
			"TWO FLAGS ARE FLIPPED",
			"POSTHOG ENV"
		]
	},
	{
		label: "THE WEBSITE",
		cells: [
			"THE EDITOR'S WORK",
			"A BROWSER VISITS THE SITE",
			"LEGAL/PRIVACY"
		]
	},
	{
		label: "THE PORTAL",
		cells: [
			"NOTHING YET",
			"A TIER SHIPS",
			"SURFACE/PORTAL.TS"
		]
	}
];
/**
* The register's provenance, printed under it as its caption.
*
* The cells name their owners in short form because a matrix cell is
* `nowrap` - a full path in a cell would scroll the table at every width. The
* caption is where the full paths live, so a reader can still check every row
* against the file it was read from.
*/
var BoundarySource = `SOURCE: SOURCE/CONTENT/DOC/LOCAL-FIRST-PROTOCOL.MD${Quad}LAND/.ENV.LAND.PRODUCTION.POSTHOG${Quad}SOURCE/CONTENT/SURFACE/PORTAL.TS${Quad}SOURCE/PAGES/LEGAL/PRIVACY.ASTRO`;
/**
* The page's artifact record.
*
* Declared after the register because its first fact is the register's own
* length: a figure typed beside a list is the one fact on a page that can drift
* from the list under it, and this page's whole argument is that a fact is
* worth only the file it was read from.
*
* No evidence panel: a boundary has no picture of itself, and a figure drawn to
* fill the second panel would be the one thing this page argues against - a
* diagram of a guarantee. The four facts are the four a reader needs before
* scrolling: how many boundaries the register files, the document they are read
* from, the answer to the question they arrived with, and the licence that
* makes the local path possible at all.
*/
var Record = {
	index: "TRUST_01",
	claim: "YOUR TOOLS, YOUR BOUNDARIES",
	route: "/BOUNDARY:LOCAL-FIRST",
	status: {
		state: "active",
		tone: "specimen"
	},
	seal: "Land",
	metadata: [
		{
			key: "BOUNDARIES:",
			value: String(BoundaryRows.length),
			note: "one row per boundary in the register"
		},
		{
			key: "SOURCE:",
			value: "DOC/LOCAL-FIRST-PROTOCOL",
			code: true,
			note: "the project's own account of what stays on the device"
		},
		{
			key: "ACCOUNT:",
			value: "NOT REQUIRED",
			note: "the editor starts, edits and saves with none"
		},
		{
			key: "LICENSE:",
			value: "CC0",
			links: [{
				text: "CC0",
				href: "/License"
			}]
		}
	],
	relation: "LAND:",
	proposition: "READ THE REGISTER"
};
/**
* The account question, as the two arms it actually has.
*
* The left pod is the subject - the editor as installed - and the right pod is
* the connection a reader may make to it. Neither is marked `subject`: the pair
* is a boundary, and marking one side would turn a boundary into a ranking. The
* caption states the rule the card bodies only imply, and the relation is the
* shorter form of it.
*/
var Account = {
	left: {
		label: "THE EDITOR, AS INSTALLED",
		body: "It starts, edits files, runs extensions and saves state with no network connection and no account. The state is local, the secrets are local, and no startup path has a hard dependency on the Air daemon or on this website.",
		note: "SOURCE/CONTENT/DOC/LOCAL-FIRST-PROTOCOL.MD"
	},
	right: {
		label: "THE WEBSITE ACCOUNT",
		body: "A hosted identity, brokered by Auth0 for this site's own surfaces. The four portal tiers are planned and no tier is live; an account is a connection a reader may make, never a condition of running the editor.",
		note: "SOURCE/CONTENT/SURFACE/PORTAL.TS"
	},
	caption: "Neither column is a requirement. The editor is the subject; the account is an optional connection, and the portal is the surface that will hold it once a tier ships.",
	relation: "ONE EDITOR, ONE OPTIONAL ACCOUNT",
	heading: "h3"
};
/**
* The telemetry rows: four switches, and the one integration that is not the
* editor's.
*
* The website's analytics row is here rather than in the matrix alone because
* the two are routinely read as one fact - "the project has telemetry" - and
* they have two owners: the editor's flags are a build's, the website's
* analytics are a policy's. The row links to the policy so the reader can
* check the sentence instead of taking it from this page.
*/
var TelemetryRows = [
	{
		key: "EDITOR:",
		value: "OFF BY DEFAULT",
		note: "a production build ships with the capture path disabled"
	},
	{
		key: "SESSION RECORDING:",
		value: "OFF",
		note: "`Replay=false`"
	},
	{
		key: "SURVEYS:",
		value: "OFF",
		note: "`Ask=false`"
	},
	{
		key: "EXPORTERS:",
		value: "PRESENT, INACTIVE",
		note: "the PostHog integration and the OTLP exporter are in the codebase and enabled by no default"
	},
	{
		key: "WEBSITE:",
		value: "ANONYMISED ANALYTICS",
		links: [{
			text: "LEGAL/PRIVACY",
			href: "/Legal/Privacy"
		}],
		note: "the site's own integration receives no name or email address"
	}
];
/**
* The four flags, as the production env file sets them.
*
* A well rather than a ledger because these are literal lines a reader can
* check against the file - and the file is named under them. The values are the
* ones in `Land/.env.Land.Production.PostHog`; the protocol page points at
* `.env.Land.Production`, which is the overlay this file belongs to.
*/
var TelemetryWell = {
	label: "PRODUCTION FLAGS",
	language: "ini",
	lines: [
		"Capture=false",
		"Report=false",
		"Replay=false",
		"Ask=false"
	],
	source: "LAND/.ENV.LAND.PRODUCTION.POSTHOG"
};
/**
* The documents the boundaries point at.
*
* This page states what crosses a boundary; it does not state what an operator
* owes a reader, because that is a policy's job and a second summary of a
* policy is a second answer to a legal question. So the rows are destinations
* with one line each, and the licence is the fourth because it is the reason
* the local path is possible at all: CC0 leaves no mechanism for a vendor to
* lock a user into a service.
*/
var DocumentRows = [
	{
		key: "PRIVACY POLICY:",
		value: "/Legal/Privacy",
		links: [{
			text: "/LEGAL/PRIVACY",
			href: "/Legal/Privacy"
		}],
		note: "what this site collects, and the providers that process it"
	},
	{
		key: "TERMS:",
		value: "/Legal/Term",
		links: [{
			text: "/LEGAL/TERM",
			href: "/Legal/Term"
		}],
		note: "the terms this site is offered under"
	},
	{
		key: "LICENSE:",
		value: "CC0 1.0 UNIVERSAL",
		links: [{
			text: "CC0 1.0 UNIVERSAL",
			href: "/License"
		}],
		note: "the core editor codebase"
	},
	{
		key: "DATA REQUESTS:",
		value: "/Contact/Reach",
		links: [{
			text: "/CONTACT/REACH",
			href: "/Contact/Reach"
		}],
		note: "access and portability, GDPR Art. 15 + 20"
	}
];
/**
* The statement chapter's three subjects.
*
* The chapter above them says a boundary is a file; these rows say what the
* file is about, so a reader meets the vocabulary before the seven rows that use
* it. Each row is one clause and the file that states it, in the register's own
* grammar - the same grammar as the boundary register's last column, at the
* marginal channel's density.
*
* Three, not four: the editor, the daemon that brokers for it, and the hosted
* surfaces that are not it. A fourth subject would be a fourth kind of thing,
* and the register already files those as rows of their own.
*/
var StatementRows = [
	{
		key: "THE DEVICE:",
		value: "STATE, SECRETS, FILES",
		note: "The editor starts, edits, runs extensions and saves with no network connection and no account. The protocol page is the account of what stays."
	},
	{
		key: "THE AIR DAEMON:",
		value: "OPTIONAL",
		note: "It brokers updates and OAuth. No startup path has a hard dependency on it, so an editor with no daemon is a working editor."
	},
	{
		key: "THE WEBSITE:",
		value: "NOT THE EDITOR'S SURFACE",
		note: "This site and the account it brokers are hosted surfaces with their own policy. The editor's work is not among the things they hold."
	}
];
/**
* The statement chapter's source action.
*
* The study's arrangement ends the marginal channel with the source rather than
* with a button: a reader who has just read three definitions should be able to
* leave for the document that defines them, and the reason says why the
* destination is worth the trip.
*/
var StatementSee = [{
	route: "/DOC/LOCAL-FIRST-PROTOCOL",
	href: "/Doc/local-first-protocol",
	reason: "The project's own account of what stays on the device, and the document the register's rows are read from."
}];
/**
* The statement chapter's opening: the page's claim, on the open field.
*
* The heading is the claim itself, in the band's own `h2` tier - a chapter that
* opens on a table tells a reader what is true before it tells them what the
* page argues. No standfirst: the explanation is the leading cell of the split
* below, beside the three definitions, because a sentence under the heading and
* the same sentence beside the register would be the same claim printed twice.
*
* `flush` because this is the first band in the shell's paper: the shell has
* already drawn the rule above it, and a `canvas` band there would draw a second
* one over the same boundary. The boundaries band below it moves to `canvas`,
* which is the position it now holds.
*/
var Statement = {
	id: "statement",
	kicker: "/THE BOUNDARY",
	interval: "turn",
	heading: "A boundary is a file, not a promise.",
	tone: "flush"
};
/**
* The statement's explanation - the leading cell of the chapter's split.
*
* It states the page's argument in three sentences and hands the vocabulary to
* the channel beside it. It prints on the field, not in a card: prose in a white
* box is an artifact, and this sentence is the page speaking.
*/
var StatementBody = "The editor keeps its work, its secrets and its files on the device; the Air daemon is optional, telemetry is off unless someone turns it on, and the website and the portal are separate surfaces with their own owner. Nothing here asks a reader to take that on trust: the three subjects the register rests on are defined in the channel beside this sentence, each with the file that states it, and the seven rows below name theirs. Where a boundary is written down, it is a file in this repository, and the file is the thing a reader can check.";
/**
* The rail: the page's five chapters as positions, not the matrix's seven rows.
*
* A rail of seven rows above a register of seven would be the same set printed
* twice. The rail is the page's own contents - five destinations - and each
* figure is the count of what the chapter files: three subjects, seven
* boundaries, two arms, five telemetry rows, four documents.
*/
var Rail = [
	{
		mark: "/",
		label: "THE BOUNDARY",
		meta: String(StatementRows.length).padStart(2, "0"),
		href: "#statementHeading",
		note: "The claim, and the three subjects it rests on"
	},
	{
		mark: "/",
		label: "THE BOUNDARIES",
		meta: String(BoundaryRows.length).padStart(2, "0"),
		href: "#boundariesHeading",
		note: "One row per boundary, and the file that states it"
	},
	{
		mark: "/",
		label: "THE ACCOUNT",
		meta: "02",
		href: "#accountHeading",
		note: "What runs without one, and what an account adds"
	},
	{
		mark: "/",
		label: "THE TELEMETRY",
		meta: String(TelemetryRows.length).padStart(2, "0"),
		href: "#telemetryHeading",
		note: "The four flags, and the website's analytics"
	},
	{
		mark: "/",
		label: "THE DOCUMENTS",
		meta: String(DocumentRows.length).padStart(2, "0"),
		href: "#documentsHeading",
		note: "The policy, the terms, the licence and the request route"
	}
];
/**
* The page's five movements.
*
* The rungs are `turn`, `break`, `rest` and `beat` - four distinct steps, so no
* two adjacent bands open at the same distance, and the last band returns to
* `turn` because the band above it is `beat`. The statement band is `flush`
* because it is the first band in the shell's paper: the shell has already drawn
* the rule above it, and a `canvas` band there would draw a second one over the
* same boundary. The boundaries band below it takes `canvas`, which is the
* position it now holds.
*/
var Bands = {
	Boundaries: {
		id: "boundaries",
		kicker: "/THE BOUNDARIES",
		interval: "turn",
		heading: "Seven boundaries, and what crosses each one",
		standfirst: "The editor keeps its work, its secrets and its files on the device. The Air daemon is optional, telemetry is off unless someone switches it on, and the website and the portal are not the editor's surfaces at all - every row below names the file that states it, so a reader can check the boundary instead of trusting this page.",
		footnote: `THE LAST COLUMN IS THE CITATION${Quad}A ROW WITHOUT ONE WOULD BE AN ASSERTION, NOT A BOUNDARY${Quad}THE PROTOCOL PAGE NAMES THE PRODUCTION FILE; THE FLAGS LIVE IN ITS POSTHOG OVERLAY`,
		tone: "canvas"
	},
	Account: {
		id: "account",
		kicker: "/THE ACCOUNT",
		interval: "break",
		heading: "The editor runs without an account",
		standfirst: "This is the sentence the rest of the site must not contradict, and the one a reader arrives here to check: an account is a connection to hosted surfaces, never a condition of using the editor.",
		tone: "paper"
	},
	Telemetry: {
		id: "telemetry",
		kicker: "/THE TELEMETRY",
		interval: "rest",
		heading: "Telemetry is off unless someone turns it on",
		standfirst: "A production build ships with the capture path disabled, and the four switches that would enable it are set in one file. The website's own analytics are a different owner, and they are stated by the policy rather than by this page.",
		footnote: `SOURCE: LAND/.ENV.LAND.PRODUCTION.POSTHOG${Quad}THE EDITOR'S FLAGS AND THE WEBSITE'S ANALYTICS HAVE TWO OWNERS`,
		tone: "canvas"
	},
	Documents: {
		id: "documents",
		kicker: "/THE DOCUMENTS",
		interval: "beat",
		heading: "Where the obligations are written",
		standfirst: "This page states what crosses a boundary. It does not state what an operator owes a reader - the policy and the terms do, and a second summary of a policy is a second answer to a legal question.",
		footnote: `SOURCE: SOURCE/CONTENT/TRUST/PAGE.TS${Quad}THE ROWS ARE DESTINATIONS, NOT PARAPHRASES`,
		tone: "paper"
	}
};
/** The page's onward register. */
var TrustOnward = {
	rows: [
		{
			mark: "/",
			want: "THE BOUNDARY IN THE PROJECT'S OWN WORDS",
			where: "LOCAL-FIRST PROTOCOL",
			href: "/Doc/local-first-protocol",
			note: "The document every row of the register is read from."
		},
		{
			mark: "/",
			want: "THE OBLIGATIONS THEMSELVES",
			where: "PRIVACY",
			href: "/Legal/Privacy",
			note: "What this site collects, and the providers that process it."
		},
		{
			mark: "/",
			want: "WHAT AN ACCOUNT WILL HOLD",
			where: "PORTAL",
			href: "/Portal",
			note: "Four tiers, all planned; no tier is live."
		},
		{
			mark: "/",
			want: "ASK FOR YOUR DATA",
			where: "CONTACT/REACH",
			href: "/Contact/Reach",
			note: "The request route the policy's GDPR section points at."
		}
	],
	copy: {
		index: "ONWARD / 04",
		label: "/THE DOCUMENTS AND THE DOORS",
		statement: "A boundary reading is only useful if the reader can leave it for the thing it points at: the protocol in full, the policy that binds, the surface an account will open, and the form that asks for a copy.",
		note: `SOURCE: SOURCE/CONTENT/TRUST/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	}
};
// Source/pages/Trust.astro
var Trust_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Trust,
	file: () => $$file,
	url: () => $$url
});
var $$Trust = createComponent(($$result, $$props, $$slots) => {
	const MetaTitle = "Trust | Code Editor Land";
	const MetaDescription = "Where Land keeps its data: seven boundaries read from the project's own local-first protocol, the telemetry flags a production build ships with, and the documents that carry the obligations.";
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/TRUST" }];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_13",
			"label": "THE BOUNDARIES",
			"measure": "full",
			"railLabel": "The page's five chapters"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Statement }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "Split", $$Split, {
				"ratio": "8/4",
				"threshold": "page",
				"class": "trust-statement"
			}, {
				"leading": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="trust-statement__body">
					${StatementBody}
				</p>`,
				"trailing": ($$result) => renderTemplate`<div class="trust-statement__channel">
					${renderComponent($$result, "RecordLedger", $$RecordLedger, {
					"rows": StatementRows,
					"columns": 1
				})}

					${renderComponent($$result, "See", $$See, {
					"items": StatementSee,
					"label": "THE SOURCE"
				})}
				</div>`
			})}
		` })}

		<div class="PageShell__wide">
			${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Boundaries }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": BoundaryColumns,
				"corner": "BOUNDARY",
				"rows": BoundaryRows,
				"caption": BoundarySource
			})}
			` })}
		</div>

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Account }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordPair", $$RecordPair, { "pair": Account })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Telemetry }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": TelemetryRows,
				"columns": 1
			})}

			${renderComponent($$result, "RecordWell", $$RecordWell, {
				"label": TelemetryWell.label,
				"language": TelemetryWell.language,
				"lines": TelemetryWell.lines,
				"source": TelemetryWell.source
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Documents }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": DocumentRows,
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
				"treatment": "reading",
				"lede": "What stays on the device, what crosses, and where the obligations are written.",
				"action": {
					label: "OPEN THE PRIVACY TERM",
					href: "/Legal/Privacy"
				},
				"reference": {
					label: "DOC/LOCAL-FIRST-PROTOCOL",
					href: "/Doc/local-first-protocol"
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
				"rows": TrustOnward.rows,
				"copy": TrustOnward.copy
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
}, "/Source/pages/Trust.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Trust.astro";
var $$url = "/Trust";
// \0virtual:astro:page:Source/pages/Trust@_@astro
var page = () => Trust_exports;
export { page };

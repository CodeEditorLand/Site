/**
 * Static page metadata for OpenGraph image generation.
 *
 * Maps slug paths to their title, description, and section for the
 * OG image SVG template. Status / License / Target are the field-record
 * info lines rendered on the artifact card (STATUS: / LICENSE: / TARGET:).
 * Blog and Doc entries are resolved dynamically from content collections
 * in the endpoint; this covers static pages.
 */

import { Requests } from "../../Library/Contact/Request.js";

import { HrefOf } from "../../Library/Contact/Purpose.js";

import EnglishHome from "../../Library/I18n/Locale/En/Home.json";

/*
 * The seventeen element records, for the per-element share cards below.
 *
 * One import per record rather than a barrel: the records have no index module,
 * and adding one so this file could import a list would be a second name for a
 * directory that already reads as a set. The list is written in the architecture
 * table's order, which is the order the wall prints.
 */
import { Air } from "../../Content/Record/Air.js";

import { Cache } from "../../Content/Record/Cache.js";

import { Cocoon } from "../../Content/Record/Cocoon.js";

import { Common } from "../../Content/Record/Common.js";

import { Echo } from "../../Content/Record/Echo.js";

import { Exchange } from "../../Content/Record/Exchange.js";

import { Grove } from "../../Content/Record/Grove.js";

import { Maintain } from "../../Content/Record/Maintain.js";

import { Mist } from "../../Content/Record/Mist.js";

import { Mountain } from "../../Content/Record/Mountain.js";

import { Rest } from "../../Content/Record/Rest.js";

import { SideCar } from "../../Content/Record/SideCar.js";

import { Sky } from "../../Content/Record/Sky.js";

import { Vine } from "../../Content/Record/Vine.js";

import { Water } from "../../Content/Record/Water.js";

import { Wind } from "../../Content/Record/Wind.js";

import { Worker } from "../../Content/Record/Worker.js";

interface PageMeta {
	Title: string;

	Description: string;

	Section?: string;

	Status?: string;

	License?: string;

	Target?: string;
}

const PageMetadata: Record<string, PageMeta> = {
	"": {
		Title: "Land | The Next-Generation Code Editor",

		Description:
			"A high-performance, resource-efficient code editor built with Rust and Tauri. Experience VS Code compatibility without the Electron bloat.",

		Section: "Home",
	},

	Download: {
		Title: "Download Land",

		Description:
			"Download Land for Windows, macOS, and Linux. Free and open-source.",

		Section: "Download",

		Status: "READY",

		License: "CC0",

		Target: "MACOS / WINDOWS / LINUX",
	},

	Blog: {
		Title: "Blog | Code Editor Land",

		Description:
			"Updates, tutorials, and insights from the Code Editor Land team.",

		Section: "Blog",

		Status: "READY",

		License: "CC0",

		Target: "PUBLIC",
	},

	Specimen: {
		Title: "Specimen | Code Editor Land",

		Description:
			"The document's own parts, printed: twelve components at 1:1 with their contracts, three stated absences, the nine adverse states, and the six things the site is printed with.",

		Section: "Specimen",

		Status: "VERIFIED",

		License: "CC0",

		Target: "PUBLIC",
	},

	Doc: {
		Title: "Documentation | Code Editor Land",

		Description:
			"Guides, API references, and tutorials for Code Editor Land.",

		Section: "Doc",

		Status: "READY",

		License: "CC0",

		Target: "GUIDES / API / REFERENCE",
	},

	Portal: {
		Title: "Portal | Code Editor Land",

		Description:
			"Sign in to your Code Editor Land account. Manage settings, sync, and cloud features.",

		Section: "Portal",

		Status: "READY",

		License: "CC0",

		Target: "CLOUD / SYNC",
	},

	Contributing: {
		Title: "Contributing | Code Editor Land",

		Description:
			"Learn how to contribute to Code Editor Land. Guidelines, setup, and community resources.",

		Section: "Contributing",

		Status: "READY",

		License: "CC0",

		Target: "GITHUB",
	},

	License: {
		Title: "License | Code Editor Land",

		Description:
			"Code Editor Land licensing information. CC0 1.0 Universal public domain dedication.",

		Section: "License",

		Status: "PUBLIC DOMAIN",

		License: "CC0",

		Target: "CC0 1.0",
	},

	Dashboard: {
		Title: "Dashboard | Code Editor Land",

		Description:
			"Your Code Editor Land dashboard. Manage your account and settings.",

		Section: "Dashboard",

		Status: "READY",

		License: "CC0",

		Target: "ACCOUNT",
	},

	"Contact/Sale": {
		Title: "Contact Sales | Code Editor Land",

		Description:
			"Get in touch with our sales team for enterprise licensing and support.",

		Section: "Contact",

		Status: "READY",

		License: "CC0",

		Target: "SALES",
	},

	"Account/SignIn": {
		Title: "Sign In | Code Editor Land",

		Description: "Sign in to your Code Editor Land account.",

		Section: "Account",

		Status: "READY",

		License: "CC0",

		Target: "ACCOUNT",
	},

	"Account/SignUp": {
		Title: "Sign Up | Code Editor Land",

		Description: "Create a new Code Editor Land account.",

		Section: "Account",

		Status: "READY",

		License: "CC0",

		Target: "ACCOUNT",
	},

	"Account/ForgotPassword": {
		Title: "Forgot Password | Code Editor Land",

		Description: "Reset your Code Editor Land account password.",

		Section: "Account",

		Status: "READY",

		License: "CC0",

		Target: "ACCOUNT",
	},

	"Account/ResetPassword": {
		Title: "Reset Password | Code Editor Land",

		Description: "Set a new password for your Code Editor Land account.",

		Section: "Account",

		Status: "READY",

		License: "CC0",

		Target: "ACCOUNT",
	},

	"Legal/Term": {
		Title: "Terms of Service | Code Editor Land",

		Description: "Code Editor Land terms of service and usage agreement.",

		Section: "Legal",

		Status: "READY",

		License: "CC0",

		Target: "LEGAL",
	},

	"Legal/Privacy": {
		Title: "Privacy Policy | Code Editor Land",

		Description:
			"Code Editor Land privacy policy. How we handle your data.",

		Section: "Legal",

		Status: "READY",

		License: "CC0",

		Target: "LEGAL",
	},

	Trust: {
		Title: "Trust | Code Editor Land",

		Description:
			"Seven boundaries read from the project's own local-first protocol: what stays on the device, what crosses it, and where the obligations are written.",

		Section: "Legal",

		Status: "READY",

		License: "CC0",

		Target: "BOUNDARIES",
	},

	/**
	 * The compatibility reading. The card names the two things the page has:
	 * the two tracks an extension can take, and the checked 2026-12-27 count.
	 */
	Compatibility: {
		Title: "Compatibility | Code Editor Land",

		Description:
			"Land runs VS Code extensions through two tracks - the stock extension host and a native backend - with a checked coverage matrix of 105 headline operations across 16 namespace groups (55 Working, 6 with limits, 1 always undefined, 43 Partial) as of 2026-12-27, the gaps the project documents, and the line between open-source code and marketplace licensing.",

		Section: "Compatibility",

		Status: "ACTIVE",

		License: "CC0",

		Target: "2 TRACKS / 105 OPERATIONS",
	},

	/**
	 * The engineering record. The card names the two things the page has that
	 * no other page prints together: the four kinds of progress as figures, and
	 * the seventeen elements' own evidence rows.
	 */
	Progress: {
		Title: "Progress | Code Editor Land",

		Description:
			"What the project has built, what it has observed, what it has published, and what evidence exists for each: seventeen repositories, thirteen Rust Element crates in a 63-member Cargo workspace, no published artifact, seven placeholder manifests with no plate beside them, and ten elements with no manifest at all.",

		Section: "Progress",

		Status: "ACTIVE",

		License: "CC0",

		Target: "17 REPOS / 0 ARTIFACTS",
	},

	/**
	 * The project. The card names the two things About has that no other page
	 * prints together: the six sourced principles, and the five claims the
	 * project refuses to make.
	 */
	About: {
		Title: "About | Code Editor Land",

		Description:
			"Who makes Land, on what principles, with whose money, and where the project stops claiming: an identity ledger, six sourced principles, the people and the programme, and five claims the project refuses.",

		Section: "About",

		Status: "ACTIVE",

		License: "CC0",

		Target: "6 PRINCIPLES / 5 REFUSALS",
	},

	/**
	 * The workbench. The card names the pair the page turns on - the surface a
	 * reader keeps and the runtime that changes - and the one piece of
	 * evidence the build does not carry.
	 */
	Experience: {
		Title: "Experience | Code Editor Land",

		Description:
			"What a reader recognises in Land, what the runtime underneath changes, the three things they do every day, and why this build carries no screenshot of the workbench.",

		Section: "Experience",

		Status: "ACTIVE",

		License: "CC0",

		Target: "8 LAYERS / 0 CAPTURES",
	},

	/**
	 * The contract. The card names the two figures a reader checking an
	 * interface arrives with - how many services and how many methods - and
	 * the one property that makes the file checkable: one package, two hosts.
	 */
	Protocol: {
		Title: "Protocol | Code Editor Land",

		Description:
			"The Vine contract: one protobuf file, two services on two loopback ports, 124 methods, 182 messages and six envelope messages that carry every call between the native host and the extension host.",

		Section: "Protocol",

		Status: "ACTIVE",

		License: "CC0",

		Target: "2 SERVICES / 124 METHODS",
	},

	/**
	 * The boundaries. The card names the count a reader does not predict - five
	 * crossings rather than two - because that is the page's finding.
	 */
	System: {
		Title: "System | Code Editor Land",

		Description:
			"Land's boundaries: three processes and an optional daemon, five ways a call crosses between them, one capability declared once in Common and implemented once in Mountain, and three gRPC servers that all bind loopback.",

		Section: "System",

		Status: "ACTIVE",

		License: "CC0",

		Target: "5 CROSSINGS / 3 PORTS",
	},

	/**
	 * The call. The card names the two paths and the one number a reader can
	 * hold: the dispatch table's arm count, which is what makes the renderer
	 * path a lookup rather than a guess.
	 */
	Workflow: {
		Title: "Workflow | Code Editor Land",

		Description:
			"How a call crosses Land's process boundary: a Tauri command from the renderer matched against 154 command names, a gRPC request from the extension host, the Node fallback when the host reports a method unknown, and the five failures a caller can act on.",

		Section: "Workflow",

		Status: "ACTIVE",

		License: "CC0",

		Target: "2 PATHS / 154 COMMANDS",
	},

	Verify: {
		Title: "Verify Email | Code Editor Land",

		Description: "Verify your Code Editor Land email address.",

		Section: "Account",

		Status: "READY",

		License: "CC0",

		Target: "EMAIL",
	},

	Visit: {
		Title: "Visit | Code Editor Land",

		Description: "Explore Code Editor Land features and capabilities.",

		Section: "Visit",

		Status: "READY",

		License: "CC0",

		Target: "FEATURES",
	},

	/**
	 * The index. It is a reference page, so its card names the three things the
	 * page is: the forms, the routes and the extent - not a product claim.
	 */
	Contents: {
		Title: "Contents | Code Editor Land",

		Description:
			"The index of this document: every information type and the form it takes, every address the build answers on, and the extent of the tree.",

		Section: "Contents",

		Status: "VERIFIED",

		License: "CC0",

		Target: "FORMS / ROUTES / REGISTER",
	},

	/*
	 * The element directory. Its description names the grouping rather than a
	 * figure, because the figure is `Content/Home/Architecture.ts`'s and a share
	 * card is the one place a hand-typed count would never be re-read.
	 */
	Elements: {
		Title: "Elements | Code Editor Land",

		Description:
			"Seventeen Elements, filed by what each one does: the workbench, the two extension hosts, the contracts they share, the services that run under the window, and the chain that builds and ships the result.",

		Section: "Elements",

		Status: "ACTIVE",

		License: "CC0",

		Target: "TERRITORIES / RECORDS / REPOSITORIES",
	},

	/**
	 * The motion register. Its card names the three figures the page is built
	 * from - classes, intervals, curves - because the page's whole claim is that
	 * the paper moves in thirteen named ways and no more.
	 */
	Motion: {
		Title: "Motion | Code Editor Land",

		Description:
			"The paper's motion register: thirteen interaction classes, three intervals, three curves, the artifact each one is for, and the nine adverse states this document prints without moving at all.",

		Section: "Motion",

		Status: "VERIFIED",

		License: "CC0",

		Target: "CLASSES / INTERVALS / CURVES",
	},

	/**
	 * The status board. Its card names the four columns, because the board's
	 * whole answer is its shape: seventeen current Elements in force, the
	 * releases and targets on the way, no active Element retired, one artifact
	 * claimed and not measured. The retired Output record is kept off the board.
	 */
	Status: {
		Title: "Status | Code Editor Land",

		Description:
			"Every record this site files with a state, under the four columns of the state vocabulary: what is in force, what is on the way, what is retired, and what is claimed but not measured.",

		Section: "Status",

		Status: "ACTIVE",

		License: "CC0",

		Target: "IN FORCE / ON THE WAY / RETIRED / NOT MEASURED",
	},

	/**
	 * The lexicon. A reference page's card says what it defines, not what it
	 * claims - the page makes no claim.
	 */
	Glossary: {
		Title: "Glossary | Code Editor Land",

		Description:
			"The document's own words: the seventeen elements, the grammar's nouns, and the five words this site used and retired.",

		Section: "Glossary",

		Status: "READY",

		License: "CC0",

		Target: "ELEMENTS / GRAMMAR / RETIRED",
	},

	/**
	 * The comparison. The card names the two things the page has: eight
	 * substitutions and one measurement.
	 */
	Compare: {
		Title: "Compare | Code Editor Land",

		Description:
			"Land against the editor it replaces, aspect by aspect: eight substitutions quoted from the project's own document, what carries over, and the five figures nobody has measured.",

		Section: "Compare",

		Status: "ACTIVE",

		License: "CC0",

		Target: "8 SUBSTITUTIONS / 1 MEASURE",
	},

	/** The account hub - the one account route the table did not carry. */
	Account: {
		Title: "Account | Code Editor Land",

		Description:
			"Your Code Editor Land account: sign in, register, recover a password.",

		Section: "Account",

		Status: "READY",

		License: "CC0",

		Target: "ACCOUNT",
	},

	/** The Rust API reference, which is its own route rather than a doc entry. */
	"Doc/Rust": {
		Title: "Rust API Documentation | Code Editor Land",

		Description:
			"The generated Rust API documentation for the Land crates.",

		Section: "Doc",

		Status: "READY",

		License: "CC0",

		Target: "RUSTDOC",
	},

	"OAuth/Success": {
		Title: "Sign-In Result | Code Editor Land",

		Description:
			"What the identity provider returned for this sign-in attempt, and what this page did with it.",

		Section: "Account",

		Status: "READY",

		License: "CC0",

		Target: "OAUTH",
	},

	/**
	 * The contact hub itself. Its fourteen request routes are added below from
	 * `Library/Contact/Request.ts` - the registry the hub, the shell and the
	 * dashboard already read - so a request route's share card cannot disagree
	 * with the page it shares.
	 */
	Contact: {
		Title: "Contact | Code Editor Land",

		Description:
			"Fourteen request routes, each a code: correct your data, claim a record, erase it, pause processing.",

		Section: "Contact",

		Status: "READY",

		License: "CC0",

		Target: "REQUESTS",
	},
};

/**
 * The thirteen request routes, derived from the registry.
 *
 * Each one is a page whose whole content is `<ContactShell code="AMEND" />`, so
 * its title and its sentence live in `Request.ts` and nowhere else. Writing them
 * again here would be the second copy that drifts - and this table had already
 * drifted: thirteen routes had no share card at all, which is a page that looks
 * unloved the moment someone pastes its link.
 */
for (const Request of Object.values(Requests)) {
	/* The key is the route without its leading slash: `HrefOf` is the one place
	   the spelling of a contact path lives. */
	PageMetadata[HrefOf(Request.Code).slice(1)] = {
		Title: `${Request.Title} | Code Editor Land`,

		Description: Request.Subtitle,

		Section: "Contact",

		Status: "READY",

		License: "CC0",

		Target: Request.Article ?? "REQUEST",
	};
}

/*
 * The seventeen element pages, derived from the records themselves.
 *
 * Each element's share card is its own title, its own containment stamps and the
 * first sentence of its own description - not a sentence written here. The
 * description lives in `Locale/En/Home.json` under `architecture.<id>` and is
 * read directly, because this module has no translator and the alternative is a
 * seventeenth copy of seventeen paragraphs.
 */
const EnglishArchitecture = EnglishHome.architecture as unknown as Readonly<
	Record<string, { readonly subtitle: string; readonly description: string }>
>;

/**
 * The seventeen active records, in the wall's reading order.
 *
 * `Output` is retired and is deliberately not registered here: there is no
 * `/Element/output` share card, and `/Doc/output` stays a manual page. Rest owns
 * the compiled VS Code tree; Exchange and Water take the two new share cards.
 */
const ElementRecords = [
	Air,
	Cache,
	Cocoon,
	Common,
	Echo,
	Exchange,
	Grove,
	Maintain,
	Mist,
	Mountain,
	Rest,
	SideCar,
	Sky,
	Vine,
	Water,
	Wind,
	Worker,
] as const;

for (const Record of ElementRecords) {
	PageMetadata[`Element/${Record.Id}`] = {
		Title: `${Record.Title} | Code Editor Land`,

		Description:
			EnglishArchitecture[Record.Id]?.description.split("\n")[0] ??
			`The ${Record.Title} element of Land.`,

		Section: "Elements",

		Status: "ACTIVE",

		License: "CC0",

		Target: Record.Stamp?.join(" / ") ?? "ELEMENT",
	};
}

export default PageMetadata;

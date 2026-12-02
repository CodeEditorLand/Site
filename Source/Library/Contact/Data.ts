/**
 * Data - the Contact hub's index: the request directory, derived from the
 * purpose table.
 *
 * The hub is a directory of fourteen records - thirteen income codes and the
 * SALE page - filed under four sections. Nothing here retypes a fact: a code's
 * slug, title, sentence and route all come from `Purpose.ts`, which reads the
 * words out of `Request.ts` and carries the spelling of the route, so a card
 * cannot print one purpose and link to a form that answers another.
 *
 * `SALE` is the one record that is a page rather than an income code, so it is
 * the one record whose words are carried here: the purpose table has no route
 * sentence for it beyond the page's own standfirst, so its title and subtitle
 * are the two strings below. Its route still comes from the table.
 *
 * ─── THE SECTIONS ARE NAVIGATION, NOT A CLASSIFICATION ────────────────────
 * A reader arrives with a reason, and fourteen cards in one alphabetical wall
 * made them read all fourteen to find it. The four sections group the routes by
 * the reason the purpose table already records (`ContactIntent`) - the rights a
 * reader exercises over their data, the two channels for something broken or
 * exposed, the matters that are legal or commercial, and the one general
 * route - so the grouping cannot drift from what a route is for.
 *
 * The section is not a legal statement and does not replace one: every card
 * still prints the article its request is filed under and the window it answers
 * in, and a route moved between sections changes nothing about its request. The
 * order inside a section is alphabetical by slug, as the whole list was.
 */
import type { IncomeCode } from "./Request.js";

import {
	ContactPurposeAt,
	ContactPurposeFor,
	ContactPurposeOf,
	type ContactIntent,
} from "./Purpose.js";

/**
 * One crumb: a label and where it leads. The last crumb is the current page.
 *
 * The shape is the Route surface's (`Component/Route/Type.ts`) - a trail is a
 * Route Strip artifact, not a Contact detail - and it is re-exported as
 * `ContactTrailItem` so every Contact caller keeps its import.
 */
export type { TrailItem as ContactTrailItem } from "../../Component/Route/Type.js";

import type { TrailItem } from "../../Component/Route/Type.js";

/** One record on the hub: its slug, its name, its sentence, and its route. */
export interface ContactEntry {
	/** The address the record answers on, slash-prefixed: `/AMEND`. */
	readonly slug: string;

	/** The record's `h2`. */
	readonly title: string;

	/** The one sentence under the title. */
	readonly subtitle: string;

	/** Where the card leads. */
	readonly href: string;
}

/**
 * The hub's trail. Two crumbs in the site's one breadcrumb grammar
 * (`DESIGN.md` §9 Q3): the mono `/LABEL` form, the leading slash the only
 * separator, so the strip reads `/HOME  /CONTACT` and no second `/` is drawn
 * between the two.
 */
export const ContactHubTrail: readonly TrailItem[] = [
	{ label: "/HOME", href: "/" },

	{ label: "/CONTACT" },
];

/**
 * The hub prints one sentence per card. A code whose route page carries a
 * longer standfirst keeps that longer copy on its own page; the shorter
 * sentence the grid prints for it is carried here rather than inherited - the
 * grid stays even and nothing the route prints is lost.
 */
const HubSubtitle: Partial<Record<IncomeCode, string>> = {
	LODGE: "Lodge a formal complaint about how we have handled your personal data under GDPR Article 77.",
};

/**
 * One request as a card: the route's own record, read once.
 *
 * The slug, the title, the sentence and the href all come from the purpose table
 * now - the same record a link elsewhere reads - so a card cannot print one
 * purpose and link to a route that answers another.
 */
const EntryOf = (code: IncomeCode): ContactEntry => {
	const Record = ContactPurposeFor(code);

	return {
		slug: `/${Record.Code}`,

		title: Record.Title,

		subtitle: HubSubtitle[code] ?? Record.Purpose,

		href: Record.Href,
	};
};

/**
 * The SALE page as a card.
 *
 * It is not in the request registry - it is a page, not an income code - so
 * there is nothing to derive its title and subtitle from. They are carried here
 * verbatim: the grid prints both, and dropping them would lose copy, not
 * remove duplication.
 */
const SaleEntry: ContactEntry = {
	slug: "/SALE",

	title: "Enterprise Inquiries",

	subtitle:
		"Contact the Code Editor Land team for enterprise licensing, support, and deployment options.",

	href: ContactPurposeAt("/Contact/Sale").Href,
};

/** The thirteen income codes, alphabetical by slug. */
const Codes: readonly IncomeCode[] = [
	"AMEND",

	"CLAIM",

	"DEALS",

	"ERASE",

	"GUARD",

	"HAILS",

	"LEAVE",

	"LEGAL",

	"LODGE",

	"PAUSE",

	"QUERY",

	"REACH",

	"SCOUT",
];

/** The hub, in reading order: one flat grid of fourteen records. */
export const ContactEntries: readonly ContactEntry[] = [
	...Codes.map(EntryOf),

	SaleEntry,
];

/**
 * One section of the directory: the routes filed under one reason.
 *
 * `id` is the heading's own address, so the section can name itself
 * (`aria-labelledby`) and a reader can link to a group rather than to the page.
 */
export interface ContactSection {
	/** The section's key, and the word the purpose table's intents map to. */
	readonly key: ContactSectionKey;

	/** The heading's id: `ContactSectionRights`. */
	readonly id: string;

	/**
	 * The section's name: printed as the `h2` and, upper-cased, as the register
	 * line's label. One authored string, two cases - never a second spelling.
	 */
	readonly label: string;

	/** One sentence of orientation under the name - what the group answers. */
	readonly note: string;

	/** The records in it, alphabetical by slug. */
	readonly entries: readonly ContactEntry[];
}

/** The four reasons a reader arrives with. */
export type ContactSectionKey =
	"rights" | "support" | "commercial" | "correspondence";

/**
 * Which section a purpose belongs to.
 *
 * The table is total over the entry intents (`choose` is the hub's own, and the
 * hub is not one of the fourteen records), so a new route with a new intent
 * cannot be filed by guesswork: `SectionOf` throws for an intent this table
 * does not know, which fails the build with the route's own address.
 */
const SectionOfIntent: Record<
	Exclude<ContactIntent, "choose">,
	ContactSectionKey
> = {
	access: "rights",

	correct: "rights",

	erase: "rights",

	restrict: "rights",

	object: "rights",

	consent: "rights",

	complaint: "rights",

	support: "support",

	security: "support",

	copyright: "commercial",

	legal: "commercial",

	sales: "commercial",

	talk: "correspondence",
};

/**
 * The section a record is filed under: its purpose's intent, read from the
 * table that owns what a route is for.
 */
const SectionOf = (Entry: ContactEntry): ContactSectionKey => {
	const Purpose = ContactPurposeOf(Entry.href);

	if (Purpose === undefined || Purpose.Intent === "choose") {
		throw new Error(
			`Contact/Data: ${Entry.href} has no purpose to file it under.`,
		);
	}

	return SectionOfIntent[Purpose.Intent];
};

/** The four sections, in the order a reader meets them, without their rows. */
const Sections: readonly Omit<ContactSection, "entries">[] = [
	{
		key: "rights",

		id: "ContactSectionRights",

		label: "Data rights",

		note: "The rights you can exercise over the personal data we hold, each filed under the article it answers on.",
	},

	{
		key: "support",

		id: "ContactSectionSupport",

		label: "Support & security",

		note: "Something broken, or something exposed: the two channels that reach the desk handling it.",
	},

	{
		key: "commercial",

		id: "ContactSectionCommercial",

		label: "Legal & commercial",

		note: "A copyright notice, a legal or compliance matter, and the enterprise offer with the form that reaches it.",
	},

	{
		key: "correspondence",

		id: "ContactSectionCorrespondence",

		label: "General correspondence",

		note: "Everything that is not one of the other three, in one route and one conversation.",
	},
];

/**
 * The directory: the same fourteen records, filed.
 *
 * Each section's rows are `ContactEntries` filtered by the record's own
 * purpose, so the sections and the flat list are one set read two ways - a
 * record cannot appear twice or go missing without the purpose table changing.
 */
export const ContactSections: readonly ContactSection[] = Sections.map(
	(Section) => ({
		...Section,

		entries: ContactEntries.filter(
			(Entry) => SectionOf(Entry) === Section.key,
		),
	}),
);

/**
 * The address that closes the page: the one contact that does not go through a
 * form. `Community@PlayForm.Cloud` is a working mailbox, not a placeholder.
 *
 * It is a link, not an action - an address is not something the page performs -
 * so the hub prints it as one quiet line and spends its emphasis nowhere.
 */
export const ContactDirect = {
	label: "Prefer email",

	address: "Community@PlayForm.Cloud",
} as const;

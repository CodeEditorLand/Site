/**
 * The architecture band: all seventeen elements, one record card each, filed
 * under the five territories they belong to.
 *
 * The band prints every element the product is made of - not a selection - and
 * each card is the element's own `Content/Record/*.ts` entry plus the three
 * things a record cannot carry: its glyph, its role chips and its description.
 * The chips are the element's subtitle split at the em quad the locale files use
 * as their only separator; the description is the element's own paragraph,
 * printed whole.
 *
 * ─── THE TERRITORIES ARE THE WALL'S STRUCTURE ─────────────────────────────
 * A flat wall of seventeen records is a classification a reader has to perform:
 * seventeen cards, each with a role chip, and no statement of how they group. The
 * five territories below are the grouping the tree itself makes - the workbench
 * a reader opens, the two hosts an extension runs in, the contracts every
 * element shares, the services that run under the window, and the chain that
 * builds and ships the result - and each is printed with its name, its count and
 * one line saying what the group is for. Every record keeps its own card, its
 * own role chips and its own repository; grouping adds the shape above the
 * cards and removes nothing.
 *
 * ─── THE SEVENTEENTH: EXCHANGE AND WATER ──────────────────────────────────
 * `Land/Element/.gitmodules` and the current Element checkout declare seventeen
 * gitlinks. The site published sixteen for a while: `Cache` closed the first
 * gap (the history is below), and the Element set then moved on. `Output` left
 * the checkout - Rest owns the compiled VS Code tree - and `Exchange` and
 * `Water` joined it. The wall now files the seventeen current Elements:
 * `Content/Record/Exchange.ts` and `Content/Record/Water.ts` are the two new
 * records, `Content/Element/Working.ts` carries their registers and traces, and
 * their glyphs are the repositories' own `🔁` and `💧`. `Output` is retired and
 * deliberately absent from this wall; its record is kept only as history for
 * `/Doc/output`, and `/Element/output` is no longer generated.
 *
 * ─── THE SIXTEENTH: CACHE ─────────────────────────────────────────────────
 * `Land/Element/` carried sixteen gitlinks, and this table filed all sixteen
 * once `Cache` joined. `Cache` was the one directory the site published no
 * record for: the band printed fifteen, `Content/Element/Working.ts` carried
 * fifteen working registers, and `Library/Document/Contributing/Data.ts` said
 * so beside the guide's element index. It is a real element -
 * `Land/Cargo.toml` lists it as a workspace member, `Land/Element/Cache/`
 * carries a crate with an asset memory-map and a canonical-path cache - so the
 * omission was the site's, not the product's, and it was closed:
 * `Content/Record/Cache.ts` is the record, `Working.ts` the register and the
 * trace, and the glyph is the repository README's own `📦`.
 *
 * ─── THE CARD'S DESTINATION IS THE ELEMENT'S PAGE ─────────────────────────
 * Each card's `Href` is `/Element/<id>` and its `Source` is the repository. The
 * two are different facts and were one before: the name row linked straight out
 * to GitHub, so the site had no page about an element and no link into one. The
 * name row now opens the record the site publishes, and the repository prints
 * under it as the record's provenance.
 *
 * `Span` is the card's width in columns of the twelve-column masonry. The five
 * widths (4, 5, 6, 7, 8) are the baseline's own set; the assignment follows the
 * territory's editorial rank - the record a reader meets first in a group takes
 * the wide span - and each territory's spans fill its rows exactly, so a group
 * is a small ragged wall rather than an even grid of equal tiles.
 */
import EnglishHome from "../../Library/I18n/Locale/En/Home.json";

import { Air } from "../Record/Air.js";

import { Cache } from "../Record/Cache.js";

import { Cocoon } from "../Record/Cocoon.js";

import { Common } from "../Record/Common.js";

import { Echo } from "../Record/Echo.js";

import { Exchange } from "../Record/Exchange.js";

import { Grove } from "../Record/Grove.js";

import { Maintain } from "../Record/Maintain.js";

import { Mist } from "../Record/Mist.js";

import { Mountain } from "../Record/Mountain.js";

import { Rest } from "../Record/Rest.js";

import { SideCar } from "../Record/SideCar.js";

import { Sky } from "../Record/Sky.js";

import { Vine } from "../Record/Vine.js";

import { Water } from "../Record/Water.js";

import { Wind } from "../Record/Wind.js";

import { Worker } from "../Record/Worker.js";

import type { FieldRecord } from "../Record/FieldRecord.js";

import { WorkingOf } from "../Element/Working.js";

import type {
	ElementCard,
	HomeTranslate,
	RegisterRow,
	RouteRow,
} from "./Type.js";

/**
 * The element's glyph, from the element README header table. `◎` is the
 * record set's neutral symbol and is used for the one element drawn as a symbol
 * instead of an engraved figure - which is why `Seal` is a decision per element
 * and not a fallback.
 */
const Glyphs: Readonly<Record<string, string>> = {
	air: "🪁",

	cache: "📦",

	cocoon: "🦋",

	common: "🧑🏼‍🏭",

	echo: "📣",

	exchange: "🔁",

	grove: "🌳",

	maintain: "💪🏼",

	mist: "🌫️",

	mountain: "⛰️",

	rest: "⛱️",

	sidecar: "🚃",

	sky: "🌌",

	vine: "🌿",

	water: "💧",

	wind: "🍃",

	worker: "🍩",
};

/** The neutral symbol, for the element the record set draws as a symbol. */
const Symbol = "◎";

/** The elements drawn as a symbol rather than as an engraved seal. */
const Symbolic: ReadonlySet<string> = new Set(["Common"]);

/**
 * The four records the wall prints at full depth.
 *
 * They are the four a reader meets in the order they meet them: the native host,
 * the extension host, the service layer and the build. Each gets its three-step
 * trace under its register; the other thirteen print the register alone. That
 * is the band's density rhythm - four annotated entries inside one tight wall
 * of seventeen - and it is a decision per element, not a fallback.
 */
const Plates: ReadonlySet<string> = new Set([
	"cocoon",

	"maintain",

	"mountain",

	"wind",
]);

/**
 * The register an element with no working prints.
 *
 * It is one row and it is the honest one: a record whose facts the tree does not
 * carry says so, in the same grammar as every other register, rather than
 * rendering an empty ledger. The empty state is composed, never a blank.
 */
const NoWorking: readonly RegisterRow[] = [
	{
		Label: "EVIDENCE",

		Value: "UNAVAILABLE",

		Note: "NO WORKING RECORDED FOR THIS ELEMENT",
	},
];

/**
 * The element's English copy, as the `defaultValue` the band resolves against.
 *
 * Every string this band adds is `T(key, { defaultValue })`, and the rule is that
 * the English copy lives in the `defaultValue` **and** in `Locale/En/Home.json`
 * (`DESIGN.md` §4.4). An empty default would make the copy depend entirely on the
 * resolver being live at the moment the band renders, and when it is not, the band
 * would print seventeen records with no chips and an empty body instead of failing
 * loudly. The locale module is the single source of truth and is imported here
 * rather than re-typed, so the two can never drift.
 */
const English = (
	Key: string,
): { readonly subtitle: string; readonly description: string } => {
	const Rows = EnglishHome.architecture as unknown as Readonly<
		Record<
			string,
			{ readonly subtitle: string; readonly description: string }
		>
	>;

	return Rows[Key] ?? { subtitle: "", description: "" };
};

/**
 * One territory of the wall: its name, the line that says what the group is
 * for, and the records it files with their widths.
 *
 * `Key` is the data attribute the stylesheet and a lab mount read; `Name` is
 * printed in the group's head beside its count; `Note` is the one sentence that
 * says what the five records below it have in common. The name is not a locale
 * key because it is the set's own filing word - the same class of string as a
 * band's series marker - while the note is copy and travels through the
 * resolver like every other sentence on this page.
 */
interface Territory {
	readonly Key: string;

	readonly Name: string;

	readonly Note: string;

	readonly Members: readonly {
		readonly Record: FieldRecord;

		readonly Span: number;
	}[];
}

/**
 * The five territories, in the order a reader meets the system.
 *
 * The order is the runtime's own, not the alphabet's: the workbench a reader
 * opens first, the two hosts that run their extensions, the contracts the two
 * sides agree on, the services that run under the window, and the chain that
 * builds the result. Within a territory the lead record takes the wide span and
 * its supports fill the row, so a group's first row is a full twelve tracks.
 *
 * `Mountain` opens the workbench because it is the native host the rest of the
 * editor calls into; `Wind` closes it at eight of twelve, which is the seam the
 * next territory's head opens on rather than a row this file failed to fill.
 */
const Territories: readonly Territory[] = [
	{
		Key: "workbench",

		Name: "WORKBENCH",

		Note: "The editor the reader opens",

		Members: [
			{ Record: Mountain, Span: 7 },

			{ Record: Sky, Span: 5 },

			{ Record: Wind, Span: 8 },
		],
	},

	{
		Key: "extension",

		Name: "EXTENSION HOSTS",

		Note: "Where an extension runs",

		Members: [
			{ Record: Cocoon, Span: 7 },

			{ Record: Grove, Span: 5 },
		],
	},

	{
		Key: "contract",

		Name: "CONTRACTS",

		Note: "What every element agrees on",

		Members: [
			{ Record: Common, Span: 7 },

			{ Record: Vine, Span: 5 },
		],
	},

	{
		Key: "background",

		Name: "BACKGROUND",

		Note: "What runs under the window",

		/**
		 * Five, and the two rows fill exactly: the two services the editor always
		 * has running (the asset and path caches, the update daemon) lead at six,
		 * and the three that are conditional - the scheduler, the DNS sandbox and
		 * the service worker - take four each.
		 *
		 * `Cache` leads the territory because every other element here is reached
		 * through it or beside it: the scheme handlers that serve the webview's
		 * assets read its memory map, and the path checks a file operation runs
		 * before it is allowed read its canonical-path cache.
		 */
		Members: [
			{ Record: Cache, Span: 6 },

			{ Record: Air, Span: 6 },

			{ Record: Echo, Span: 4 },

			{ Record: Mist, Span: 4 },

			{ Record: Worker, Span: 4 },
		],
	},

	{
		Key: "delivery",

		Name: "DELIVERY",

		Note: "What builds it and ships it",

		/**
		 * Five, and the two rows fill exactly: the two build and compiler
		 * planes lead at six, and the three that export, measure and ship the
		 * result take four each.
		 *
		 * `Exchange` and `Water` are the two Elements the current tree added;
		 * `Output` is retired and is not filed here. Rest owns the compiled
		 * VS Code tree, Exchange turns declared assemblies into the export
		 * catalog, and Water reconciles the parity ledger. The row is
		 * 6 + 6 = 12 and then 4 + 4 + 4 = 12.
		 */
		Members: [
			{ Record: Maintain, Span: 6 },

			{ Record: Rest, Span: 6 },

			{ Record: Exchange, Span: 4 },

			{ Record: Water, Span: 4 },

			{ Record: SideCar, Span: 4 },
		],
	},
];

/** `"/CHANNEL:AIR"` as its key and its value. */
const RouteOf = (Record: FieldRecord): RouteRow => {
	const Line = Record.Route?.[0] ?? "";

	const Body = Line.startsWith("/") ? Line.slice(1) : Line;

	const Split = Body.indexOf(":");

	if (Split < 0) {
		return { Key: Body, Value: "" };
	}

	return { Key: Body.slice(0, Split), Value: Body.slice(Split + 1) };
};

/** The role chips: the subtitle split at the em quad the locale files use. */
const ChipsOf = (Subtitle: string): readonly string[] =>
	Subtitle.split("\u2001")
		.map((Chip) => Chip.trim())
		.filter((Chip) => Chip.length > 0);

/** One table row as the card's data. */
const CardOf =
	(T: HomeTranslate) =>
	({
		Record,
		Span,
	}: {
		readonly Record: FieldRecord;

		readonly Span: number;
	}): ElementCard => {
		const Key = Record.Id;

		const Working = WorkingOf(Key);

		return {
			Id: Key,

			Index: Record.Index,

			Title: Record.Title,

			Href: `/Element/${Key}`,

			SealName: Record.Seal,

			Stamp: Record.Stamp ?? [],

			Route: RouteOf(Record),

			Service: Record.Route?.[1] ?? "",

			Status: { Label: Record.Status.Label, Value: Record.Status.Value },

			Metadata: Record.Metadata,

			Glyph: Glyphs[Key] ?? Symbol,

			Seal: Symbolic.has(Record.Seal) ? "symbol" : "figure",

			Symbol,

			Chips: ChipsOf(
				T(`home:architecture.${Key}.subtitle`, {
					defaultValue: English(Key).subtitle,
				}),
			),

			Body: T(`home:architecture.${Key}.description`, {
				defaultValue: English(Key).description,
			}),

			Source: Record.Href,

			Span,

			Depth: Plates.has(Key) ? "working" : "dossier",

			Register: Working?.Register ?? NoWorking,

			Trace: Working?.Trace ?? [],
		};
	};

/** One territory as the band prints it: its head, and its cards already resolved. */
export interface ElementGroup {
	readonly Key: string;

	readonly Name: string;

	readonly Note: string;

	readonly Cards: readonly ElementCard[];
}

/**
 * The five territories, each with its cards resolved.
 *
 * The band prints one grid per territory, so a territory - not a card list with
 * a heading pushed between the rows - is the unit the wall composes. The count a
 * group head prints is `Cards.length` rather than a number written beside the
 * table, so a record added to a territory moves the figure with it.
 */
export const ElementGroups = (T: HomeTranslate): readonly ElementGroup[] =>
	Territories.map((Group) => ({
		Key: Group.Key,

		Name: Group.Name,

		Note: T(`home:architecture.group.${Group.Key}`, {
			defaultValue: Group.Note,
		}),

		Cards: Group.Members.map(CardOf(T)),
	}));

/**
 * The seventeen cards, flattened in the wall's reading order.
 *
 * The flat list is what a caller that wants the set without its heads takes -
 * `FeatureBand`'s universe, a lab mount that prints one wall, the specimen's
 * matrix - and it is derived from the territories rather than kept beside them,
 * so the two orders cannot disagree.
 */
export const ElementCards = (T: HomeTranslate): readonly ElementCard[] =>
	ElementGroups(T).flatMap((Group) => Group.Cards);

/**
 * The record for one element, by the id its page is filed under.
 *
 * `/Element/[Slug]` is a collection over the same table the wall prints, so the
 * page reads its record here rather than keeping a second list of seventeen cards
 * that could disagree with the wall about what an element is. `undefined` is the
 * honest answer for a slug the table does not hold, and the page states it
 * rather than rendering an empty record.
 */
export const ElementCardOf = (
	T: HomeTranslate,

	Id: string,
): ElementCard | undefined => ElementCards(T).find((Card) => Card.Id === Id);

/**
 * The territory an element is filed under, with its cards resolved.
 *
 * A related-element strip is not a similarity search and not an alphabetical
 * neighbourhood: it is the group the element was filed in, because that group is
 * the only relationship the tree itself states. The caller filters the element
 * out of its own strip.
 */
export const ElementGroupOf = (
	T: HomeTranslate,

	Id: string,
): ElementGroup | undefined =>
	ElementGroups(T).find((Group) =>
		Group.Cards.some((Card) => Card.Id === Id),
	);

/**
 * The seventeen ids, in the wall's reading order, without a translator.
 *
 * `/Element/[Slug]` expands one path per element, and `getStaticPaths` runs
 * before a page has a translator to resolve copy against. The ids are the
 * records' own `Id`s - the same keys the working register and the locale files
 * are read by - so the route set is derived from the table rather than from a
 * second list of seventeen slugs that could disagree with it.
 */
export const ElementIds: readonly string[] = Territories.flatMap((Group) =>
	Group.Members.map((Member) => Member.Record.Id),
);

/**
 * The arm the wall prints when it is handed no record.
 *
 * It lives with the records because it is a sentence about this wall, not about
 * collections: `ArchitectureBand` takes the words from its caller, and a wall of
 * none printed with a generic absence would be the block writing the page's
 * copy. The band defaults to this, because the seventeen are this module's own
 * set; a wall assembled on another page states its own absence in that page's
 * voice.
 *
 * The homepage never prints it - its seventeen are the territories' own, not a
 * caller's - but the wall accepts an alternate set, and an alternate set of none
 * is a state the band has to be able to state rather than draw as an empty grid.
 */
export const ElementEmpty = {
	key: "RECORDS:",

	value: "UNAVAILABLE",

	note: "The wall files no record: the band was handed an empty set, and a wall of none is stated rather than drawn as an empty grid.",
} as const;

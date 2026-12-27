/**
 * The features band: six element records, one card each.
 *
 * The band prints records, not claims. Each card is the element's own
 * `Content/Record/*.ts` entry - its marker, its two containment stamps, its
 * route over the service line, its repository, its status and its four-row
 * ledger - so the six cards are uniform by construction and no sentence is
 * authored here.
 *
 * The six are the six the composition printed, in its own order. The other
 * eleven elements are not lost: they print in the architecture band two bands
 * below this one, where all seventeen do - and `FeatureBand` hands that
 * seventeen to the plate as its universe, so the plate states the relation
 * rather than leaving it to this docstring: `# RECORDS / 06` and
 * `SELECTION: 06 OF 17` under the seam.
 *
 * THE SET IS THE CURRENT SEVENTEEN ELEMENTS: Air, Cache, Cocoon, Common, Echo,
 * Exchange, Grove, Maintain, Mist, Mountain, Rest, SideCar, Sky, Vine, Water,
 * Wind and Worker. Exchange and Water were added to `Element/`; Output is no
 * longer an Element, because Rest owns the compiled VS Code output.
 */
import { Air } from "../Record/Air.js";

import { Cocoon } from "../Record/Cocoon.js";

import { Echo } from "../Record/Echo.js";

import { Mountain } from "../Record/Mountain.js";

import { Sky } from "../Record/Sky.js";

import { Wind } from "../Record/Wind.js";

import type { FieldRecord } from "../Record/FieldRecord.js";

import type { CardRecord, RouteRow } from "./Type.js";

/**
 * `"/HOST:MOUNTAIN"` as its key and its value.
 *
 * A record's route is written as one compact string because that is how the
 * grammar prints it; the card needs the two halves in two inks, so the split
 * happens here rather than in the template.
 */
const RouteOf = (Record: FieldRecord): RouteRow => {
	const Line = Record.Route?.[0] ?? "";

	const Body = Line.startsWith("/") ? Line.slice(1) : Line;

	const Split = Body.indexOf(":");

	if (Split < 0) {
		return { Key: Body, Value: "" };
	}

	return {
		Key: Body.slice(0, Split),

		Value: Body.slice(Split + 1),
	};
};

/** One record entry as the card's data. */
const CardOf = (Record: FieldRecord): CardRecord => ({
	Index: Record.Index,
	Title: Record.Title,
	Href: Record.Href,
	SealName: Record.Seal,
	Stamp: Record.Stamp ?? [],
	Route: RouteOf(Record),
	Service: Record.Route?.[1] ?? "",
	Status: { Label: Record.Status.Label, Value: Record.Status.Value },
	Metadata: Record.Metadata,
});

/** The six cards, in the baseline's order. */
export const FeatureCards: readonly CardRecord[] = [
	Mountain,

	Cocoon,

	Wind,

	Sky,

	Air,

	Echo,
].map(CardOf);

/**
 * The arm the plate prints when it is handed no record.
 *
 * It lives with the records because it is a sentence about this set, not about
 * collections: `FeatureSet` takes the words from its caller, and a set of none
 * printed with a generic absence would be the block writing the page's copy.
 * The band passes this; a set assembled on another page states its own absence
 * in that page's voice.
 */
export const FeatureEmpty = {
	key: "RECORDS:",

	value: "UNAVAILABLE",

	note: "The plate files no record: the band was handed an empty set, and an empty plate is stated rather than drawn as an empty grid.",
} as const;

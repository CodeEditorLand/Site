/**
 * Process - the five element records the architecture document's Process Model
 * names, drawn from the fifteen the site files.
 *
 * ─── WHY THIS SET EXISTS ──────────────────────────────────────────────────
 * The architecture page's opening table is the one place the manual says which
 * elements are PROCESSES: the native host, the extension host, the two halves of
 * the renderer and the optional daemon. Those are records - `Content/Record/*.ts`
 * through `Content/Home/Architecture.ts` - so the page prints them instead of
 * describing them a second time in prose.
 *
 * ─── THE ORDER IS THE DOCUMENT'S ──────────────────────────────────────────
 * The host first, then what it runs, because the table's own first row is the
 * process that owns the lifecycle and orchestrates the others. That is the
 * composition's lead (`FeatureSet layout="leading"`): the rank is the document's
 * fact, not a promotion the layout made.
 *
 * ─── A NAME THAT IS NOT FILED IS AN ERROR ─────────────────────────────────
 * `ProcessRecords` throws on a name the element table does not carry. A set that
 * quietly dropped a process would print a selection nobody authored - and the
 * subset figure would state a count the page's own table contradicts.
 */
import { ElementCards } from "../Home/Architecture.js";

import type { ElementCard, HomeTranslate } from "../Home/Type.js";

/** The five the process model names, in the order it names them. */
const Process: readonly string[] = ["Mountain", "Cocoon", "Wind", "Sky", "Air"];

/** The records the page prints, drawn from the fifteen the site files. */
export const ProcessRecords = (T: HomeTranslate): readonly ElementCard[] => {
	const All = ElementCards(T);

	return Process.map((Name) => {
		const Card = All.find((Entry) => Entry.SealName === Name);

		if (Card === undefined) {
			throw new Error(
				`Content/Record/Process.ts: the process model names ${Name}, and the element table files no such record.`,
			);
		}

		return Card;
	});
};

/** The set's name on its extent figure: `# ELEMENTS / 05`. */
export const ProcessRegister = "ELEMENTS";

/**
 * The sentence above the set.
 *
 * It states the selection's scope - five of the fifteen - and the reason the
 * first record leads, in the document's own terms. The subset's figure under the
 * grid states the count; this sentence states why these five.
 */
export const ProcessNote =
	"Five of the fifteen element records the site files, in the order the process model names them: the native host that owns the application lifecycle, then the extension host, the two halves of the renderer and the background daemon that run under it.";

/**
 * The arm a set of none prints.
 *
 * The words are this page's, not the collection's: `FeatureSet` takes its
 * absence from the caller, because "no records" is a sentence about a subject
 * rather than about a collection.
 */
export const ProcessEmpty = {
	key: "RECORDS:",

	value: "UNAVAILABLE",

	note: "The set files no record: it was handed no element, and a set of none is stated rather than drawn as an empty grid.",
} as const;

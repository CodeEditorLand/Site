/**
 * Stamp - the two marks the document issues, as data.
 *
 * A stamp is the block that answers "is this what it says it is", and a stamp is
 * only worth printing if its authority is a real place a reader can check. Both
 * marks below name one:
 *
 * - **`ReleaseStamp`** (`/Download`) - the edition mark. Its authority is the
 *   release's own field table (`Content/Artifact/Manifest.ts`), the table the
 *   record's targets and verification rows are read from, and its action points
 *   at the `/VERIFY` region of the same record - the place that prints the
 *   checksum and signature fields a published artifact will be held to. It is
 *   NOT `/Verify`: that route verifies an email address, and a mark that named it
 *   would be pointing a reader at a different audit. The release ships no
 *   artifact today, so the mark is `PREPARING` and says in its note that it
 *   authenticates the record rather than an artifact.
 * - **`DocumentStamp`** (`/Contents`) - the document's own mark. Its authority is
 *   `Source/Script/Register.ts`, the generator every figure on the index is read
 *   from, so the stamp authenticates the *reading* rather than the prose. Its
 *   rows are the register's own totals, passed in rather than restated, so a
 *   stamp cannot drift from the table it marks.
 *
 * ─── THE CONTAINMENT MARK ─────────────────────────────────────────────────
 * Both marks are written U+3008 ... U+3009 - the angle brackets, not the
 * parentheses and not the single guillemets (`U+2039/U+203A`, which are the
 * FOLD mark, `--mark-fold`). IBM Plex Mono carries neither bracket, so the
 * pair used to be drawn by the visitor's substitute, at a face, weight and
 * advance the system did not control: in a `ch`-measured line a substitute
 * bracket can be wider than one character and move the row it sits in.
 *
 * It is drawn by the site's own symbol face now (`Type/_Face.scss`, the
 * "Land Symbol" blocks), declared for exactly these codepoints and listed in
 * `--FontMono` after the face, so a stamp is set in the face's own advance
 * (600/1000) and weight (500) rather than the browser's substitute. If that
 * file cannot be fetched the brackets fall back to the substitute and the
 * stamp still reads - the mark is never dropped to make a gap go away.
 *
 * U+2329/U+232A are the deprecated canonical equivalents of these two; the
 * face maps them to the same outlines, and the tree prints U+3008/U+3009 in
 * 89 files. These escapes are the pair the grammar names - do not "fix" them.
 *
 * ─── WHAT A STAMP MAY NOT DO ──────────────────────────────────────────────
 * It may not claim more than the site can verify. Neither mark says "signed",
 * "certified" or "official": the release's says `PREPARING` and prints
 * `HOLDING: NONE PUBLISHED`, and the document's prints the date it was built and
 * the route it can be re-read at. A mark that overstates its authority is worse
 * than no mark, because it looks like a guarantee.
 */

import type { Stamp } from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/**
 * The release's edition mark.
 *
 * `VERSION` and `ISSUED` are `UNAVAILABLE` rather than a plausible number: no
 * public release exists, so there is no version to stamp and no date on which one
 * was issued. The three facts the record *does* hold - what is being held, the
 * targets it reaches and the channel - are printed in full, because a stamp with
 * nothing in it is a decoration.
 */
export const ReleaseStamp: Stamp = {
	index: "STAMP_01",

	label: "EDITION",

	mark: "\u3008EDITION 01\u3009",

	route: "/CHANNEL:PUBLIC",

	rows: [
		{ key: "VERSION", value: "UNAVAILABLE" },

		{ key: "ISSUED", value: "UNAVAILABLE" },

		{ key: "HOLDING", value: "NONE PUBLISHED" },

		{ key: "REACHES", value: `MACOS${Quad}WINDOWS${Quad}LINUX` },

		{ key: "CHANNEL", value: "PUBLIC" },
	],

	authority:
		"CONTENT/ARTIFACT/MANIFEST.TS - THE RECORD'S MANIFEST, ITS TARGETS AND ITS VERIFICATION FIELDS ARE READ FROM THE RELEASE'S OWN FIELD TABLE, AND THE /VERIFY REGION OF THIS RECORD NAMES THE CHECK A PUBLISHED ARTIFACT WILL BE HELD TO.",

	verify: {
		label: "THE VERIFICATION RECORD",

		href: "#release-verify",
	},

	state: "preparing",

	note: "The mark authenticates the record, not an artifact: no public artifact exists for it to be stamped on. VERSION and ISSUED stay UNAVAILABLE until one does.",
};

/**
 * The document's own mark, printed on the index.
 *
 * Four of the six rows are the register's totals - routes, documents, blocks and
 * the declared modules outside bulk - passed in rather than restated, so the
 * stamp cannot drift from the table it marks; the other two are the edition and
 * the build's date. It prints what it was handed, exactly as the register band
 * does.
 */
export const DocumentStamp = (
	Totals: {
		readonly Routes: number;

		readonly Documents: number;

		readonly Elements: number;

		readonly Blocks: number;

		readonly Modules: number;
	},

	AsOf: string,
): Stamp => ({
	index: "STAMP_01",
	label: "DOCUMENT",
	mark: "\u3008FIELD MANUAL\u3009",
	route: "/CONTENTS",
	rows: [
		{ key: "EDITION", value: "01" },
		{ key: "BUILT", value: AsOf },
		{ key: "HOLDING", value: `${Totals.Routes}${Quad}ROUTES` },
		{ key: "READS", value: `${Totals.Documents}${Quad}DOCUMENTS` },
		{ key: "FORMS", value: `${Totals.Blocks}${Quad}BLOCKS` },
		{
			key: "DECLARED",
			value: `${Totals.Modules}${Quad}MODULES OUTSIDE BULK`,
		},
	],
	authority:
		"SOURCE/SCRIPT/REGISTER.TS - EVERY FIGURE ON THIS PAGE IS COUNTED FROM THE TREE AND READ BACK THROUGH LIBRARY/INDEX/REGISTER.TS, SO THE STAMP AUTHENTICATES THE READING AND NOT THE PROSE.",
	state: "verified",
	note: `The mark is issued by the generator, not by an editor: ${Totals.Elements} element records, ${Totals.Blocks} blocks and ${Totals.Routes} routes were counted on the run that wrote this build.`,
});

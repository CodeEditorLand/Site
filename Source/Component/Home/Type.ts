/**
 * Type - the contracts the homepage's record blocks publish.
 *
 * The homepage prints two card families - the six feature records and the
 * sixteen element records - and both are one record: a head (the marker and the
 * element's seal), the anatomy every record prints (its containment stamps, its
 * route over the service line, its status and its ledger), and the family's own
 * body under it. Those parts live in three blocks, and this file is what the
 * three agree on.
 *
 * Two shapes, both narrow on purpose:
 *
 * - `ElementSeal` says how a record's mark is drawn. The head owns the box, the
 *   step and the `aria-hidden`, so a caller states WHICH seal and nothing about
 *   its size - the box is the size, and a caller that passed a step would be
 *   passing a number the box cannot hold. The step follows the head's
 *   orientation, not the caller: 32px on the indexed head, 48px on a record's
 *   portrait plate and 64px on a page's.
 * - `RecordAnatomyCard` is a `Pick` of the content layer's own `CardRecord`, not
 *   a second interface. The anatomy prints five of the record's fields and never
 *   reads its marker, its title, its seal or its destination, so the block asks
 *   for those five; a caller still hands it the whole card, because a whole card
 *   is assignable to a Pick of itself.
 *
 * Field names are lower camel case, as in `Component/Record/Type.ts`: these are
 * component contracts, not content. The shapes they are picked from keep the
 * content layer's own spelling.
 *
 * Nothing here is copy and nothing here is data: these are the shapes the blocks
 * accept.
 */
import type { FieldRecordElement } from "../Brand/FieldRecordSeal";

import type { CardRecord } from "../../Content/Home/Type";

/**
 * How an element record's mark is drawn.
 *
 * `figure` is the element's own engraved seal. `symbol` is the record set's
 * neutral roundel - the seal's own FORM, with the grammar's `◎` in its empty
 * field - which the one element drawn without a device prints, so a wall of
 * records carries one seal form rather than a roundel beside a glyph in a box.
 */
export type ElementSeal =
	| { readonly kind: "figure"; readonly element: FieldRecordElement }
	| { readonly kind: "symbol" };

/** The five facts `RecordAnatomy` prints, taken from the card that carries them. */
export type RecordAnatomyCard = Pick<
	CardRecord,
	"Stamp" | "Route" | "Service" | "Status" | "Metadata"
>;

/**
 * Which record family a card belongs to.
 *
 * It is the class that carries the family's skin: `home-feature` is the tinted
 * cell of the proof matrix, `home-element` the muted record of the architecture
 * wall. The two are a union rather than a free string because the class is the
 * skin - a typo here is a card with no surface, and the type is what prevents it.
 */
export type RecordCardKind = "feature" | "element";

/**
 * The two shapes a record's identity takes, at any depth.
 *
 * `index` is the head as a line: the marker on the left and the mark on the
 * right, with the record's name row under it. It is the compact reading - a
 * directory of sixteen records, a related strip, a feature cell.
 *
 * `portrait` is the same two rows on the record's own identity plate: the
 * element's semantic tint behind the marker, the name, the glyph and the seal,
 * with the seal at the plate's step. It is the reading a record gets when the
 * reader has come for it - the wall's dossier records, and the page that is
 * about an element. The plate is the one place an element record spends its
 * hue, because it is the record's face rather than the record's surface.
 */
export type ElementHeadOrientation = "index" | "portrait";

/**
 * The record's place in the document, which is not its size.
 *
 * `record` is a card in a set: its name is a link to the record's page, or a
 * statement when the record names no destination. `page` is the artifact the
 * page is about: its name is the page's one `h1` and there is no link to
 * itself, and its plate takes the page's step.
 */
export type RecordRank = "record" | "page";

/**
 * The arm a collection prints when it is handed no record.
 *
 * A set of none is stated, not drawn: an empty grid is a layout that has failed
 * quietly, and a surface that says nothing where its records would be has said
 * something untrue about them. The three parts are the register's own grammar -
 * the vocabulary's key, the state's word, the sentence that says what would be
 * here and why it is not - so an absence reads like a record with three facts
 * rather than a placeholder with none.
 *
 * The WORDS are the caller's, never the collection's: "no records" is a
 * sentence about a page's subject, and a block that supplied its own would be
 * writing the page's copy. This type is only the shape both collections agree
 * on; `FeatureSet` and `ArchitectureBand` each take the sentence from the
 * content module that owns the set.
 */
export interface SetEmpty {
	/** The vocabulary's key - `RECORDS:`. Absent, the value stands alone. */
	readonly key?: string;

	/** The state's word - `UNAVAILABLE`, `NONE`. */
	readonly value: string;

	/** The sentence saying what would be here, and why it is not. */
	readonly note?: string;
}

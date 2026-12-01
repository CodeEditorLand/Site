import React from "react";

import { cn } from "../UI/Utility";

import { MarkOf, Word } from "../Surface/State.js";

import type { StatusTone } from "../../Content/Record/FieldRecord.js";

export type FieldRecordStatusState =
	| "ready"
	| "active"
	| "loading"
	| "preparing"
	| "verified"
	| "unavailable"
	| "interrupted"
	| "archived";

/** The ink register a caller may name for a word the eight do not describe. */
export type FieldRecordStatusTone = StatusTone;

export interface FieldRecordStatusProps {
	status: FieldRecordStatusState;

	/**
	 * The content layer's register, for a word cast past the eight.
	 *
	 * `FieldRecord.astro` casts the content's own status value to this
	 * component's union, so a value outside the eight arrives here as a string
	 * the union cannot describe. The ink is the one thing the caller then still
	 * knows, so it is passed - and it is used ONLY then: for the eight,
	 * `StateOf(status)` decides the ink, the square's fill and its claim, and a
	 * caller's tone cannot disagree with the word.
	 */
	tone?: FieldRecordStatusTone;

	/** Optional full status copy, e.g. "STATUS: SOURCE ACTIVE" (hero). */
	copy?: string;

	className?: string;
}

/**
 * FieldRecordStatus - the STATUS ledger row (C17 split).
 *
 * "STATUS:" stays dark ink; the VALUE is the fact and is set in the record's own
 * ink, muted for a quiet (pending or retired) state.
 *
 * ─── THE MARK IS THE MARK LAYER'S, INCLUDING ITS AIR ──────────────────────
 * The row is a key, a colon and a value, and the two marks between them are the
 * grammar's:
 *
 *   `STATUS`  +  `<span class="MarkColon"/>`  +  `▮`  +  `SOURCE ACTIVE`
 *
 * The colon is `Mark/_Punctuation.scss`'s and prints `--mark-gap` after itself;
 * the square is `Mark/_Square.scss`'s and prints the same `--mark-gap` after
 * itself (`data-mark-inline`). So the square sits between the key and the value
 * with the same 0.5ch of air on each side, and this file writes no space, no
 * margin and no `gap` - it cannot, because there is nothing here to tune. The
 * hero used to print `STATUS: ▮SOURCE ACTIVE` because the space was typed here
 * and the square's margin was an inline style; that is the defect the mark layer
 * now makes impossible.
 *
 * ─── THE TONE AND THE FILL ARE THE VOCABULARY'S ───────────────────────────
 * `DESIGN-COMPLETE.md` §1.5 asks ACTIVE and VERIFIED to carry a marker beside
 * the word, because a status that renders exactly like an ordinary fact has lost
 * its state. The marker used to be a hue - `specimen` printed the value in
 * `--Accent` - which spent the site's authentication colour on a value on every
 * page that carried a record head, and vanished for a reader who cannot see
 * green. It is the mark layer's square (`Mark/_Square.scss`) at the attested
 * step - half again the 4px a reporting state prints - in the value's own ink:
 * one shape for a state everywhere on the site, and one that survives greyscale.
 * The box and its gap are the ladder's and the token's (`MarkSquare`,
 * `--mark-gap`), never an inline style here, because a mark set that lives in
 * seven inline styles is seven marks.
 *
 * The component used to keep its own attestation test (`status === "active" ||
 * status === "verified" || tone === "specimen"`) and its own tone default, which
 * meant `UNAVAILABLE` printed no square at all while the register printed a
 * filled one. `MarkOf()` is now the resolver - it answers the ink, the square's
 * fill, the square's step and whether a square prints at all, for the eight
 * words from `State.ts` and for a word outside them from the caller's register -
 * so a reporting state prints the reporting square, a checked state prints it at
 * the attested step, and an unknown state prints it hollow: the same three
 * shapes a matrix cell and a badge print for the same words. `StatusText`
 * (`SemanticLedger.tsx`) reads the same resolver, so the record card's row and
 * the specimen label's row cannot disagree about what a state looks like.
 */
const FieldRecordStatus: React.FC<FieldRecordStatusProps> = ({
	status,
	tone,
	copy,
	className,
}) => {
	const Mark = MarkOf(status, tone);

	const ValueColor =
		Mark.tone === "quiet"
			? "var(--MuteForeground)"
			: "var(--CardForeground)";

	/**
	 * The value the row prints: the caller's copy with its key stripped, or the
	 * state word when the caller wrote no copy.
	 *
	 * `Word()` is the same split the vocabulary uses on `STATUS: LOADING` and it
	 * takes the FIRST colon, keeping everything after it - so a copy that carries
	 * a second colon (`STATUS: SOURCE: ACTIVE`) keeps its whole value. The old
	 * `split(":")[1]` dropped everything past the second colon and printed
	 * `SOURCE`, which is a label the caller never wrote.
	 *
	 * A copy with no key at all is still the caller's copy and prints verbatim:
	 * the row does not discard a status sentence for lacking a `STATUS:` prefix.
	 */
	const CopyValue = copy ? Word(copy) : status.toUpperCase();

	return (
		<span
			className={cn(
				"text-field-s font-mono uppercase tracking-wider",
				className,
			)}
		>
			<span style={{ color: "var(--CardForeground)" }}>
				STATUS
				<span className="MarkColon" aria-hidden="true" />
			</span>
			<span style={{ color: ValueColor }}>
				{Mark.marked ? (
					<span
						className="MarkSquare"
						data-mark-size={Mark.attested ? "attested" : "rest"}
						data-mark-fill={Mark.fill}
						data-mark-tone={Mark.tone}
						data-mark-inline="true"
						style={{ color: ValueColor }}
						aria-hidden="true"
					/>
				) : null}
				{CopyValue}
			</span>
		</span>
	);
};

export { FieldRecordStatus };

export default FieldRecordStatus;

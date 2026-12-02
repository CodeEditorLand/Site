"use client";

/**
 * ReceiptRow - the one line a way to send prints after it is used.
 *
 * ─── WHY THIS IS A ROW AND NOT TWO COPIES OF A ROW ─────────────────────────
 * The request route offers three ways to send, and two of them report back: the
 * clipboard says whether the write resolved, and the mail client says what it
 * holds. Both reports are the same artifact - `[mark] [word] [subject] [note]`
 * on the lane's mute fill under the actions - so the shape lives here once and
 * each contract prints its own words into it. A second copy of the row would be
 * a second answer to how a receipt is drawn, and the two would drift the first
 * time the ink changed.
 *
 * ─── THE STATE IS A STRING, NOT THIS FILE'S VOCABULARY ─────────────────────
 * `data-state` is the lane's hook for ink - `Contact/_Form.scss` paints a
 * failed write's mark and word in the refusal's ink and leaves every other
 * state quiet. The words themselves belong to the contract that owns them
 * (`UI/Copy` for the clipboard, `Contact/Form/Handoff` for the mail client),
 * because a receipt is a report about a specific instrument and only that
 * instrument knows what it can promise. This file never re-cases a word and
 * never chooses one.
 */

export interface ReceiptRowProps {
	/** The state the row is in, printed as `data-state` for the lane's ink. */
	State: string;

	/** The state's mark, from the vocabulary of the contract that owns it. */
	Mark: string;

	/** The state's word, verbatim - never re-cased here. */
	Word: string;

	/** The thing the receipt is about: a reference, or the reason it failed. */
	Subject?: string | undefined;

	/** What to do with it, or what to do instead. */
	Note?: string | undefined;
}

export const ReceiptRow = ({
	State,
	Mark,
	Word,
	Subject,
	Note,
}: ReceiptRowProps) => (
	<p className="contact-form__receipt" data-state={State} role="status">
		<span className="contact-form__receipt-mark" aria-hidden="true">
			{Mark}
		</span>

		<span className="contact-form__receipt-word">{Word}</span>

		{Subject ? (
			<span className="contact-form__receipt-ref">{Subject}</span>
		) : null}

		{Note ? (
			<span className="contact-form__receipt-note">{Note}</span>
		) : null}
	</p>
);

ReceiptRow.displayName = "ReceiptRow";

export default ReceiptRow;

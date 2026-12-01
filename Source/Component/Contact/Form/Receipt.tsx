"use client";

import { CopyCopy, type CopyState } from "../../UI/Copy/Data";

/**
 * Receipt - what the clipboard did, and the reference it was filed under.
 *
 * ─── ONE CLIPBOARD CONTRACT ───────────────────────────────────────────────
 * The states are `UI/Copy`'s: `idle`, `copied`, `denied`, `error`, `empty`,
 * with the mark, the word and the reason each one prints. The form does not
 * decide them - `useCopyReceipt` does, and it is the one place the asynchronous
 * write is classified: a browser with no async clipboard or a refused
 * permission is `denied` (the permission is not coming back this session, so
 * no retry is offered), any other failure is `error` (the retry is real), and a
 * receipt only ever says `COPIED` after the write has actually resolved.
 *
 * ─── THE RECEIPT IS NOT A TOAST ───────────────────────────────────────────
 * It stands where the control is and names what was copied, because the reader
 * was told to quote that reference in any reply. The form holds it until the
 * form changes (`Reset` on an edit) rather than letting it retire on a timer -
 * the reason `useCopyReceipt` takes a hold of `null` for this lane.
 *
 * ─── THREE CELLS, ONE SUBJECT ─────────────────────────────────────────────
 * `[mark] [word] [subject] [note]`: the subject cell holds the pair reference
 * when the clipboard took the payload, and the reason when it did not. The note
 * is the next step in both cases, so a failure states a real alternative rather
 * than going quiet: the email action above does not use the clipboard.
 */

export interface ReceiptProps {
	/** The receipt's state, from `useCopyReceipt`. */
	State: CopyState;

	/** The pair reference the request was filed under. */
	Reference: string;
}

/**
 * The next step for each state.
 *
 * The failure arms say what to do instead, not merely that something failed -
 * the reason alone leaves the reader with a dead end, which is the one thing a
 * refusal must never do.
 */
const Notes: Record<CopyState, string> = {
	idle: "",

	copied: "Paste it into any mail or ticket.",

	denied: "The browser refused the clipboard - select the request text above and copy it by hand. The email action does not use it.",

	error: "The write failed; press the copy action again.",

	empty: "Nothing to copy yet - fill the required fields first.",
};

export const Receipt = ({ State, Reference }: ReceiptProps) => {
	const Words = CopyCopy[State];

	/*
	 * At rest there is no receipt: a standing `→ COPY` line under a control that
	 * already says what it does would be a second label for one action. The
	 * absence is the empty state, expressed as the one value it is rather than as
	 * an early return - the block below is the receipt's only shape.
	 */
	return State === "idle" ? null : (
		<p className="contact-form__receipt" data-state={State} role="status">
			<span className="contact-form__receipt-mark" aria-hidden="true">
				{Words.Mark}
			</span>

			<span className="contact-form__receipt-word">{Words.Label}</span>

			{State === "copied" ? (
				<span className="contact-form__receipt-ref">{Reference}</span>
			) : Words.Meta ? (
				<span className="contact-form__receipt-ref">{Words.Meta}</span>
			) : null}

			<span className="contact-form__receipt-note">{Notes[State]}</span>
		</p>
	);
};

Receipt.displayName = "Receipt";

export default Receipt;

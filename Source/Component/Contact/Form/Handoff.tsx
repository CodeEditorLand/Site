"use client";

import ReceiptRow from "./ReceiptRow";

/**
 * Handoff - what the mail client holds, and what the desk does not.
 *
 * ─── THE DISTINCTION THIS BLOCK EXISTS FOR ─────────────────────────────────
 * The primary action is a `mailto:`: the browser hands the request to whatever
 * application claims that scheme, and the page loses sight of it. A mail client
 * that opened is not a request that was sent - the reader may close the draft,
 * the client may open an empty window, and the desk receives nothing until
 * somebody presses Send in a program this site cannot see. So the receipt says
 * exactly that, in the record grammar: `NOT SENT`, the pair reference the
 * reader was told to quote, and the one next step that exists if the hand-off
 * did not land - copy the request and send it from any client.
 *
 * ─── ONE ARM, AND IT IS NOT A SUCCESS ──────────────────────────────────────
 * The clipboard has five states because the browser reports five outcomes. The
 * hand-off has two: nothing has happened, or the press happened. There is no
 * `sent` arm because the page cannot observe a send, and inventing one would be
 * the one claim this route must never make. The word is quiet ink rather than
 * the refusal's: nothing failed - a fact is simply narrower than a reader
 * expects, and the note widens it.
 */

/** The hand-off's two conditions. There is no third: the page cannot see one. */
export type HandoffState = "idle" | "handed";

export interface HandoffProps {
	/** `handed` after the armed primary action followed its `mailto:`. */
	State: HandoffState;

	/** The pair reference the request was filed under. */
	Reference: string;
}

/** The next step, and the recovery when the hand-off did not land. */
const Note =
	"The mail app opened with this request in it. The desk receives it only when you press Send there - this page cannot see whether you did. If no mail app opened, copy the request below and send it from any client.";

export const Handoff = ({ State, Reference }: HandoffProps) =>
	State === "idle" ? null : (
		<ReceiptRow
			State={State}
			Mark="→"
			Word="NOT SENT"
			Subject={Reference}
			Note={Note}
		/>
	);

Handoff.displayName = "Handoff";

export default Handoff;

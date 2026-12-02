/**
 * The copy affordance's words, and its five states.
 *
 * ─── WHY A RECEIPT AND NOT A TOAST ─────────────────────────────────────────
 *
 * The site already has three wired copy patterns (`WireCodeBlockCopyButtons`,
 * `WireCopyButtons`, `RichTextCopyButton`) and they share one contract: the
 * label changes to "Copied" for 1800 ms. That is a toast's timing, and a toast
 * is a thing that tells the reader something happened and then takes the
 * evidence away. The control built here states the outcome *where the control
 * is*, in the record grammar, and it stands for 8000 ms - four and a half times
 * the toast's hold - so a reader who looks back has a real chance of still
 * knowing whether the clipboard holds what they think it does. A payload that
 * changes under a standing receipt clears it at once, through `Reset`.
 *
 * ─── FIVE STATES, AND THE TWO THAT MATTER ──────────────────────────────────
 *
 *   idle       `→ COPY ROWS`                  nothing has been asked yet
 *   copied     `✓ COPIED ␁ 13 ROWS`           the clipboard holds this payload
 *   denied     `◎ DENIED ␁ CLIPBOARD UNAVAILABLE`  the browser refused, and it
 *                                                will refuse again: the meta
 *                                                cell says so, and the label
 *                                                does not offer a retry that
 *                                                cannot work
 *   error      `◎ INTERRUPTED ␁ TRY AGAIN`    the write failed for a reason
 *                                                that may clear
 *   empty      `◎ NOTHING TO COPY`            there is no payload, and the
 *                                                control says that rather than
 *                                                copying an empty string
 *
 * `denied` and `error` are different facts and they get different next steps.
 * Collapsing them into "copy failed" would be the one thing the brief forbids:
 * a state that does not tell the reader what to do.
 *
 * ─── ONE TABLE, THREE RENDERERS ────────────────────────────────────────────
 *
 * This table is read by the React receipt (`Copy/Copy.tsx`), by the static
 * binder (`Copy/Control.ts`) that wires every Jelly icon control, and by
 * `Function/Utility/CopyCommand` (the sitewide `data-copy` buttons and every
 * Shiki code block). The renderers present it differently - a row, a Jelly
 * label, a 1.1em chip - but they classify a failure here, so the same refusal
 * cannot be worded three ways or, worse, be reported as a success by one of
 * them.
 *
 * The BEHAVIOUR has two owners, not five: the hook (`useCopyReceipt`) for the
 * React controls, the binder (`BindCopyControl`) for the static ones. Both read
 * the states and the two holds below.
 */

export type CopyState = "idle" | "copied" | "denied" | "error" | "empty";

export const CopyCopy = {
	idle: { Mark: "→", Label: "COPY", Meta: "" },

	copied: { Mark: "✓", Label: "COPIED", Meta: "" },

	denied: { Mark: "◎", Label: "DENIED", Meta: "CLIPBOARD UNAVAILABLE" },

	error: { Mark: "◎", Label: "INTERRUPTED", Meta: "TRY AGAIN" },

	empty: { Mark: "◎", Label: "NOTHING TO COPY", Meta: "" },
} as const;

/**
 * How long a *copied* receipt stands before it returns to rest.
 *
 * The site's wired controls use 1800 ms; this one holds 8000, because the
 * receipt is a row inside a control the reader is still using and 1800 ms is
 * gone before the eye comes back to it. `Reset` is the other half of the rule: a
 * payload that changes under a standing receipt clears it immediately. A failure
 * receipt is never timed out - a reader who missed it would be left believing
 * the copy worked.
 */
export const CopiedInterval = 8000;

/**
 * How long a *copied* receipt stands on an icon control.
 *
 * The two holds are two controls, not two opinions: a row (`CopyReceipt`) is
 * the evidence of what the clipboard holds and keeps its word for
 * `CopiedInterval`; an icon - a well's bar, a code block's corner, a doc's chip
 * - is pressed in passing and returns to its own label after 1800 ms. Both are
 * named here, in the table that owns the words, so neither is a literal in a
 * wirer. A REFUSAL is never timed out on either control, at any hold.
 */
export const ControlInterval = 1800;

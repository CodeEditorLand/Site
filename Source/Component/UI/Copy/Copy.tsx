"use client";

import * as React from "react";

import { cn } from "../Utility";

import { CopiedInterval, CopyCopy, type CopyState } from "./Data";

/**
 * CopyReceipt - the copy affordance, in the row grammar.
 *
 * ─── IT IS A ROW, NOT AN ICON ──────────────────────────────────────────────
 *
 * `[mark] [label] [meta]` is the item grammar every control surface on the site
 * draws, and a copy control is a row that happens to be an action: `→ COPY
 * ROWS`, then `✓ COPIED` with the row count in the meta cell. It is not a
 * clipboard glyph in a 24px square, because an icon has no room to say *why* it
 * failed - and the reason is the half of the affordance that matters when the
 * world is unkind.
 *
 * ─── THE HOOK OWNS THE CLIPBOARD CONTRACT ──────────────────────────────────
 *
 * `useCopyReceipt` is the one place a copy receipt's states are decided: it asks
 * for the payload, writes it, and classifies the failure. `NotAllowedError` (and
 * a browser with no async clipboard at all) is `denied` - the permission is not
 * coming back this session, so the label stops offering a retry. Anything else
 * is `error` and keeps the retry, because it might clear.
 *
 * A `null` payload is `empty`, never an empty string written to the clipboard:
 * telling a reader their clipboard holds nothing is worse than telling them
 * there was nothing to copy.
 */

export interface CopyReceiptResult {
	State: CopyState;

	/** The figure the receipt prints in its meta cell, when the state has one. */
	Meta: string;

	Copy: () => void;

	/** Back to rest - called when the payload changes under a standing receipt. */
	Reset: () => void;
}

export const useCopyReceipt = (
	Payload: () => { Text: string; Meta: string } | null,

	Options: { Hold?: number | null } = {},
): CopyReceiptResult => {
	/*
	 * How long a settled receipt stands.
	 *
	 * `CopiedInterval` is the control's own hold: a copy affordance inside a
	 * table or a bar returns to rest, because the reader is still using it and
	 * a row that keeps saying `✓ COPIED` is a row that has stopped being an
	 * affordance. `null` is the other contract, and it is a real one: a receipt
	 * that names a REFERENCE the reader was told to quote stands until it stops
	 * being true, which is when the payload changes (`Reset`). The contact form
	 * is that second case - its receipt is the evidence of what was filed, not
	 * the state of a control.
	 */
	const Hold = Options.Hold === undefined ? CopiedInterval : Options.Hold;

	const [State, SetState] = React.useState<CopyState>("idle");

	const [Meta, SetMeta] = React.useState("");

	const Timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

	/*
	 * The generation of the payload this receipt currently describes.
	 *
	 * A clipboard write is a promise, and the payload can change while it is in
	 * flight: the reader moves the filter, the page window advances, the control
	 * unmounts. Without a token the old promise still settles and stamps
	 * `✓ COPIED  24 ROWS` onto a table that now shows six - a receipt that
	 * outlives its subject is a receipt that lies. Every start bumps the
	 * generation; every settlement checks it still owns the current one.
	 */
	const Generation = React.useRef(0);

	const Clear = React.useCallback(() => {
		if (Timer.current) clearTimeout(Timer.current);

		Timer.current = null;
	}, []);

	const Reset = React.useCallback(() => {
		// Invalidate anything in flight before clearing what is on screen.
		Generation.current += 1;

		Clear();

		SetState("idle");

		SetMeta("");
	}, [Clear]);

	React.useEffect(
		() => () => {
			Generation.current += 1;

			Clear();
		},

		[Clear],
	);

	const Copy = React.useCallback(() => {
		Generation.current += 1;

		const Mine = Generation.current;

		/** Settle the receipt, but only if this press still owns the payload. */
		const Settle = (Next: CopyState, NextMeta: string): boolean => {
			if (Generation.current !== Mine) return false;

			SetState(Next);

			SetMeta(NextMeta);

			return true;
		};

		// A second press supersedes the first: the earlier receipt's timer must
		// not retire the state this press is about to set.
		Clear();

		const Next = Payload();

		if (Next === null) {
			Settle("empty", "");

			return;
		}

		const Clipboard = navigator.clipboard;

		if (!Clipboard || typeof Clipboard.writeText !== "function") {
			Settle("denied", CopyCopy.denied.Meta);

			return;
		}

		Clipboard.writeText(Next.Text).then(
			() => {
				if (!Settle("copied", Next.Meta)) return;

				if (Hold === null) return;

				Timer.current = setTimeout(() => {
					if (Generation.current !== Mine) return;

					SetState("idle");

					SetMeta("");
				}, Hold);
			},

			(Reason: unknown) => {
				const Denied =
					Reason instanceof DOMException &&
					Reason.name === "NotAllowedError";

				Settle(
					Denied ? "denied" : "error",

					Denied ? CopyCopy.denied.Meta : CopyCopy.error.Meta,
				);
			},
		);
	}, [Clear, Payload, Hold]);

	return { State, Meta, Copy, Reset };
};

/**
 * The receipt itself. Presentational: it renders the state it is handed, so the
 * same object can be driven by the hook above or by a test's fixed state.
 */
export const CopyReceipt = ({
	State,
	Meta,
	Label,
	OnCopy,
	className,
	Disabled,
}: {
	State: CopyState;

	/** The figure or the reason, printed in the meta cell. */
	Meta?: string;

	/** The row's words at rest; the state replaces them. */
	Label?: string;

	OnCopy: () => void;

	className?: string;

	/**
	 * Whether the control can act at all - the server-rendered form of an island
	 * that has not hydrated, or a payload that does not exist yet.
	 *
	 * It is the native `disabled` and not a state: the receipt's five states
	 * describe what the clipboard DID, and "the script has not run" is not one
	 * of them. The label stays readable, so the bar still says what it will do.
	 */
	Disabled?: boolean;
}) => {
	const Words = CopyCopy[State];

	const Text = State === "idle" && Label ? Label : Words.Label;

	const Refused =
		Disabled || State === "empty" || State === "denied" ? true : undefined;

	return (
		<button
			type="button"
			className={cn("Copy", className)}
			data-state={State}
			disabled={Disabled}
			// Two states are refused, not merely reported. `empty` has nothing to
			// write; `denied` had the write refused by the browser and the permission
			// is not coming back this session - so both are `aria-disabled`, both stop
			// offering the action, and both keep the label readable. `error` is NOT:
			// the retry is real there, and a control that says it is disabled would
			// take away the one thing the reader can still do.
			aria-disabled={Refused}
			onClick={Refused ? undefined : OnCopy}
		>
			<span className="Copy__Mark" aria-hidden="true">
				{Words.Mark}
			</span>
			<span className="Copy__Label">{Text}</span>
			{Meta || Words.Meta ? (
				<span className="Copy__Meta">{Meta || Words.Meta}</span>
			) : null}
		</button>
	);
};

/**
 * BindCopyControl - the one binder for a Jelly icon copy control.
 *
 * ─── WHY THIS FILE EXISTS ─────────────────────────────────────────────────
 * The site has four copy affordances and three of them are the same control: a
 * `jelly-icon-button` whose glyph swaps and whose `label` / `aria-label` /
 * `title` say what the clipboard did. Two wirers built that control by hand -
 * `Library/Document/WireWells` for every `RecordWell`, transcript and doc well,
 * and `Function/Utility/CopyCommand` for the sitewide `data-copy` buttons and
 * every Shiki block - and the two copies had already drifted from the receipt
 * they were supposed to be:
 *
 * - both timed a REFUSAL out after 1800 ms, while `Copy/Data.ts` states the
 *   rule they were reading the words from: "A failure receipt is never timed
 *   out - a reader who missed it would be left believing the copy worked."
 * - neither cleared `aria-invalid` when a later press succeeded, so a control
 *   that said `COPIED` was still marked refused - and the motion layer, which
 *   binds the interrupt to that attribute, was still holding it.
 * - both wrote an empty string to the clipboard instead of saying `NOTHING TO
 *   COPY`, which is the one thing `CopyReceipt` refuses to do.
 *
 * The words and the five states are `Data.ts`'s; the React receipt is
 * `Copy.tsx`'s; this module is the state machine both wirers now share, so a
 * refusal cannot be worded - or timed - two ways, and a success cannot be
 * reported by one renderer and contradicted by another.
 *
 * ─── THE TWO LIVES OF A RECEIPT ───────────────────────────────────────────
 * A `copied` receipt is a MOMENT: the clipboard holds the payload and the
 * control says so for `ControlInterval`, then returns to its own label, because
 * an icon pressed in passing is not the evidence of what the clipboard holds -
 * the receipt row (`CopyReceipt`) is, and it holds `CopiedInterval`.
 *
 * A refusal is a FACT: the permission is gone, the write failed, there was
 * nothing to copy. It stands until the reader presses again, which is the only
 * thing that can make it untrue. `aria-invalid` carries it to the motion layer
 * for as long as it stands.
 *
 * The control is never hidden, resized or removed by this module: the box the
 * reader pressed is the box that answers, because a Jelly host that loses its
 * box also loses its place in the shared animation loop.
 */

import { ControlInterval, CopyCopy, type CopyState } from "./Data.js";

/** The glyph the control shows while the clipboard holds the payload. */
const CheckMark = `<svg
	xmlns="http://www.w3.org/2000/svg"
	width="24"
	height="24"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	style="color: var(--jelly-label)"
	aria-hidden="true"
><path d="M20 6 9 17l-5-5" /></svg>`;

/** The control's accessible name, written to the three attributes it reads. */
function Say(Button: HTMLElement, Word: string): void {
	Button.setAttribute("label", Word);

	Button.setAttribute("aria-label", Word);

	Button.setAttribute("title", Word);
}

/**
 * A state's word for an icon control.
 *
 * The row prints the state in a label cell and its reason in a meta cell; an
 * icon has one string, so the reason rides the name - `DENIED: CLIPBOARD
 * UNAVAILABLE` - because a control that says only "denied" leaves the reader
 * without the fact that explains it.
 */
function Word(State: CopyState): string {
	const Words = CopyCopy[State];

	return Words.Meta ? `${Words.Label}: ${Words.Meta}` : Words.Label;
}

/**
 * Bind the receipt to one control.
 *
 * `Payload` is asked at press time, not at bind time: a well's payload is an
 * attribute and a transcript's is its rendered text, and both can be re-rendered
 * under a control that was wired once. `null` - or an empty string - is the
 * `empty` state and writes nothing.
 *
 * `Hold` is how long a `copied` receipt stands. It defaults to
 * `ControlInterval`; a caller that wants the row's longer hold passes
 * `CopiedInterval` instead.
 */
export function BindCopyControl(
	Button: HTMLElement,

	Payload: () => string | null,

	Hold: number = ControlInterval,
): void {
	const Label = Button.getAttribute("label") ?? "Copy to clipboard";

	const Icon = Button.innerHTML;

	let Timer: ReturnType<typeof setTimeout> | null = null;

	const Clear = (): void => {
		if (Timer !== null) clearTimeout(Timer);

		Timer = null;
	};

	/** Back to the control's own words and glyph, with no state carried over. */
	const Rest = (): void => {
		Clear();

		Button.innerHTML = Icon;

		Button.removeAttribute("aria-invalid");

		Say(Button, Label);
	};

	/** A refusal stands: it is cleared by the next press, never by a timer. */
	const Stand = (State: CopyState): void => {
		Clear();

		Say(Button, Word(State));

		Button.setAttribute("aria-invalid", "true");
	};

	Button.addEventListener("click", async () => {
		// A press supersedes whatever the last one said. Clearing here is what
		// keeps a standing `aria-invalid` from outliving the attempt that
		// replaced it - the defect that let a control say `COPIED` while still
		// marked refused.
		Rest();

		const Next = Payload();

		if (Next === null || Next === "") {
			Stand("empty");

			return;
		}

		const Clipboard = navigator.clipboard;

		if (!Clipboard || typeof Clipboard.writeText !== "function") {
			Stand("denied");

			return;
		}

		try {
			await Clipboard.writeText(Next);
		} catch (Failure) {
			/* `NotAllowedError` is the permission, and it is not coming back
			   this session; anything else may clear. The two are different
			   facts and the words say which one happened. */
			const Denied =
				Failure instanceof Error && Failure.name === "NotAllowedError";

			Stand(Denied ? "denied" : "error");

			return;
		}

		Button.innerHTML = CheckMark;

		Say(Button, CopyCopy.copied.Label);

		Timer = setTimeout(Rest, Hold);
	});
}

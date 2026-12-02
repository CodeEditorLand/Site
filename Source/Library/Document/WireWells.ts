/**
 * Wire the copy control inside RecordWell blocks.
 *
 * The block renders a `jelly-icon-button` - the design system's element, not a
 * hand-rolled `<button>` - with the raw command on `data-copy-payload`, and
 * this module binds the clipboard behaviour to it. Four consequences:
 *
 * - **This module never reveals the control.** It attaches a listener; it does
 *   not touch `hidden`, `display` or the host's size. Visibility is decided by
 *   CSS from `html[data-clipboard="ready"]`, which `Base.astro` sets from an
 *   `is:inline` script while the page is still parsing. That order is the whole
 *   contract: a Jelly host that upgrades inside `display: none` has no box, so
 *   it builds a 0x0 canvas and no physics body, parks itself out of the shared
 *   loop, and is inert under the pointer for the rest of the session. Revealed
 *   before it upgrades, the build sees the box the control keeps.
 * - With JavaScript off the control never appears: the gate is never set, the
 *   sheet keeps it `display: none`, and the well prints its command and nothing
 *   else. No inert button, no empty focus stop, and every line of the `<pre>` is
 *   still selectable.
 * - With no clipboard API (an insecure context) the same holds: the gate is not
 *   set, and a copy button that cannot copy is absent, not dead.
 * - `WireCopyButtons()` in `Function/Utility/CopyCommand` cannot bind it: that
 *   resolves its source as the button's previous element sibling, which inside a
 *   well is the title bar's label span, not the `<pre>`. The payload therefore
 *   rides `data-copy-payload`, which the sitewide `jelly-icon-button[data-copy]`
 *   selector does not claim.
 *
 * The behaviour is the one contract every copy control on the site shares
 * (`DesignSystem-Components.md` §4.1): `navigator.clipboard.writeText`, the copy
 * icon swapped for a check, `label` / `aria-label` / `title` reading "Copied"
 * for 1800ms, then the original icon and label back.
 *
 * A REFUSED write is the other half of that contract, and it is not silence:
 * the control states which refusal it met ("Copy denied" for a permission that
 * will not come back this session, "Copy failed" for a write that might clear),
 * carries `aria-invalid` while it says so - the same attribute the site's
 * refused fields carry, and the one the motion layer binds the interrupt to -
 * and returns to its own label on the same hold.
 */

/** How long the confirmation stays before the control returns to its own label. */
const Hold = 1800;

/** The word the control reads while the clipboard holds the payload. */
const Feedback = "Copied";

/** The permission is not coming back this session - the reader cannot retry. */
const Denied = "Copy denied";

/** The write failed for some other reason - it might clear. */
const Failed = "Copy failed";

/** One word, written to the three attributes the host reads its name from. */
function Say(Button: HTMLElement, Word: string): void {
	Button.setAttribute("label", Word);

	Button.setAttribute("aria-label", Word);

	Button.setAttribute("title", Word);
}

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

/** The clipboard write, or nothing when the context cannot copy at all. */
const Clipboard =
	typeof navigator === "undefined"
		? undefined
		: navigator.clipboard?.writeText?.bind(navigator.clipboard);

function Bind(
	Button: HTMLElement,

	Write: (Text: string) => Promise<void>,
): void {
	const Label = Button.getAttribute("label") ?? "Copy to clipboard";

	const Icon = Button.innerHTML;

	/*
	 * The confirmation swaps the glyph and the labels *inside* the control's
	 * box - it never touches `hidden`, `display` or the host's size. That is a
	 * hard rule, not a style preference: the pointer is standing on this
	 * control when it fires, and a control that disappears under the pointer
	 * takes its hover state (and, on a Jelly element, its place in the shared
	 * animation loop) with it. The box the reader pressed is the box that says
	 * "Copied".
	 */
	Button.addEventListener("click", async () => {
		try {
			await Write(Button.dataset.copyPayload ?? "");
		} catch (Failure) {
			/* ─── THE RECEIPT FOR A REFUSED COPY ─────────────────────────────
			   This arm used to be empty: the click did nothing, the control
			   said nothing, and a reader whose browser refused the write
			   pressed again and again. The refusal is a fact the control
			   can state, and the two causes are different facts:

			   `NotAllowedError` is the permission, and it is not coming back
			   this session, so the word says DENIED; anything else may
			   clear, so it says FAILED. `aria-invalid` carries the state to
			   the motion layer, which plays the interrupt relationship once
			   (`System/_Motion.scss`, the well's own arm) - the same
			   attribute the site's refused fields carry. */
			const Refusal = Failure instanceof Error ? Failure.name : "";

			Say(Button, Refusal === "NotAllowedError" ? Denied : Failed);

			Button.setAttribute("aria-invalid", "true");

			setTimeout(() => {
				Button.removeAttribute("aria-invalid");

				Say(Button, Label);
			}, Hold);

			return;
		}

		Button.innerHTML = CheckMark;

		Say(Button, Feedback);

		setTimeout(() => {
			Button.innerHTML = Icon;

			Say(Button, Label);
		}, Hold);
	});

	/*
	 * No reveal here. The control's visibility is the sheet's, gated on
	 * `html[data-clipboard="ready"]`, which is set before the element is parsed -
	 * a reveal from this module would be a reveal *after* the Jelly upgrade, and
	 * that is the order that leaves a control with no physics body. See the
	 * module note above.
	 */
}

export function WireWells(Selector: string = "[data-record-well-copy]"): void {
	if (!Clipboard) return;

	const Buttons = Array.from(
		document.querySelectorAll<HTMLElement>(Selector),
	);

	for (const Button of Buttons) {
		if (Button.dataset.copyWired === "true") continue;

		Button.dataset.copyWired = "true";

		Bind(Button, Clipboard);
	}
}

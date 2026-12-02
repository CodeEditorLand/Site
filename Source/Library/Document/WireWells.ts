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
 * ─── THE RECEIPT IS NOT THIS MODULE'S ─────────────────────────────────────
 * The control's states, words and holds belong to the copy family: `Data.ts`
 * owns the five states and the two holds, and `Copy/Control.ts` owns the
 * behaviour - the glyph swap, the standing refusal, `aria-invalid` and the
 * return to rest. This module's one job is to find the controls a well prints
 * and hand each one a payload. It used to carry a second copy of that state
 * machine, and the copy had drifted: a refusal was timed out, `aria-invalid`
 * survived a later success, and an empty payload was written to the clipboard.
 * See `Copy/Control.ts` for the contract both wirers now share.
 *
 * Every consumer of a well gets this wiring - including a static record that
 * ships no script of its own, because the block imports this module from its
 * own module script. `WireWells` is idempotent per control (`data-copy-wired`),
 * so a page that mounts three wells binds each one once.
 */

import { BindCopyControl } from "../../Component/UI/Copy/Control.js";

/** The clipboard write, or nothing when the context cannot copy at all. */
const Clipboard =
	typeof navigator === "undefined"
		? undefined
		: navigator.clipboard?.writeText?.bind(navigator.clipboard);

export function WireWells(Selector: string = "[data-record-well-copy]"): void {
	if (!Clipboard) return;

	const Buttons = Array.from(
		document.querySelectorAll<HTMLElement>(Selector),
	);

	for (const Button of Buttons) {
		if (Button.dataset.copyWired === "true") continue;

		Button.dataset.copyWired = "true";

		/* The payload is read at press time, not here: a well's lines are an
		   attribute the DOM can be handed a second time, and the control that
		   was wired once must copy what the page says now. */
		BindCopyControl(Button, () => Button.dataset.copyPayload ?? null);
	}
}

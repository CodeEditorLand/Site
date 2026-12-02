// ─── Copy command blocks ─────────────────────────────────────────────────────
// Wires <jelly-icon-button data-copy> buttons (each sitting next to a <pre> in
// a flex row) to copy the pre's text, and auto-attaches one to every Shiki
// block on the site.
//
// WireCodeBlockCopyButtons() is the sitewide Shiki variant: it wraps each
// <pre class="astro-code"> in a relative container so the button floats
// top-right without touching the pre's own overflow-x: auto. The module
// self-initializes on DOMContentLoaded, so ONE side-effect import anywhere
// (Base.astro) covers every page.
//
// ─── THE RECEIPT IS THE COPY FAMILY'S ───────────────────────────────────────
// The words are `UI/Copy/Data`'s five states and the behaviour is
// `UI/Copy/Control`'s binder - the same pair `WireWells` uses for every well,
// transcript and doc well, and the same table the React receipt and the inline
// chip read. This module's job is to find a `<pre>` and hand the control its
// payload.
//
// It used to carry a second copy of the state machine, and the copy had
// drifted from the receipt it mirrored: a refused write was timed out after
// 1800 ms although the table it took its words from says a failure receipt is
// never timed out, and `aria-invalid` was never cleared when a later press
// succeeded. Both are fixed by the one binder, not here.
//
// The HOLD is the icon's own: `ControlInterval` (1800 ms), because a code
// block's button is pressed in passing. The receipt row's longer
// `CopiedInterval` belongs to a row that is the evidence of what the clipboard
// holds. Both constants live in `UI/Copy/Data`, so neither wirer spells a
// duration.
import { BindCopyControl } from "../../Component/UI/Copy/Control.js";

const CopyIcon = `<svg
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
><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>`;

/** The `<pre>`'s text, or nothing when the block renders empty. */
function PayloadOf(Pre: HTMLElement): () => string | null {
	return () => Pre.textContent?.trim() || null;
}

export function WireCopyButtons(
	Selector: string = "jelly-icon-button[data-copy]",
): void {
	const Buttons = Array.from(
		document.querySelectorAll<HTMLElement>(Selector),
	);

	for (const Button of Buttons) {
		const Pre = Button.previousElementSibling as HTMLElement | null;

		if (!Pre) continue;

		if (Button.dataset.copyWired === "true") continue;

		Button.dataset.copyWired = "true";

		BindCopyControl(Button, PayloadOf(Pre));
	}
}

export function WireCodeBlockCopyButtons(): void {
	const Pres = Array.from(
		document.querySelectorAll<HTMLPreElement>("pre.astro-code"),
	);

	for (const Pre of Pres) {
		if (Pre.dataset.copyWired === "true") continue;

		// Leave manually-authored flex-row buttons alone (Contributing/License).
		if (Pre.nextElementSibling?.matches("jelly-icon-button[data-copy]")) {
			continue;
		}

		// Wrap so the button can float top-right without becoming part of the
		// pre's horizontally scrollable content.
		const Wrapper = document.createElement("div");

		Wrapper.style.position = "relative";

		Pre.parentNode?.insertBefore(Wrapper, Pre);

		Wrapper.appendChild(Pre);

		const Button = document.createElement("jelly-icon-button");

		Button.setAttribute("data-copy", "");

		Button.setAttribute("size", "small");

		Button.setAttribute("shape", "square");

		Button.setAttribute("label", "Copy to clipboard");

		Button.setAttribute("aria-label", "Copy to clipboard");

		Button.setAttribute("title", "Copy to clipboard");

		Button.setAttribute(
			"style",

			"--jelly-fill: var(--Mute); --jelly-label: var(--Foreground); --jelly-icon-button-radius: 0px; --jelly-ring: var(--Accent);",
		);

		Button.style.position = "absolute";

		Button.style.top = "0.5rem";

		Button.style.right = "0.5rem";

		/* Seeded before the bind, because the binder captures the control's
		   own glyph as the state it returns to. */
		Button.innerHTML = CopyIcon;

		Wrapper.appendChild(Button);

		Pre.dataset.copyWired = "true";

		BindCopyControl(Button, PayloadOf(Pre));
	}
}

// Self-initialize: ONE import anywhere (Base.astro) wires every Shiki block.
if (typeof document !== "undefined") {
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", WireCodeBlockCopyButtons);
	} else {
		WireCodeBlockCopyButtons();
	}
}

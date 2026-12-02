/**
 * Control - the command well's copy control, stated once.
 *
 * ─── WHY THIS FILE EXISTS ─────────────────────────────────────────────────
 *
 * A well is printed by two hosts. `RecordWell.astro` prints it on a static
 * page; `Doc/Well.ts` wraps every fenced block in an article into the same
 * anatomy at runtime. Both have to put the SAME object in the title bar: the
 * design system's `jelly-icon-button`, `size="small"`, `shape="square"`, the
 * well's four `--jelly-*` properties, the clipboard glyph, the payload on
 * `data-copy-payload`, and the accessible name `Copy <label> to the clipboard`.
 *
 * Written twice, the two hosts had drifted in nothing visible and everything
 * fragile: the skin was a string literal in an `.astro` file and a second
 * constant in a `.ts`, so a change to the well's material would have reached
 * one host and not the other, and the accessible name was assembled by each
 * host from its own idea of what the label was. This module is the one
 * statement, read by both.
 *
 * ─── THE BEHAVIOUR IS NOT HERE ────────────────────────────────────────────
 *
 * The five states, their words and the two holds are `UI/Copy/Data.ts`'s. The
 * binder that wires a control is `UI/Copy/Control.ts`'s (`BindCopyControl`,
 * called by `Library/Document/WireWells`). This file only builds the element
 * those two act on - it never decides what a press reports, so a refusal
 * cannot be worded two ways by two wells.
 *
 * ─── THE CONTROL IS BUILT VISIBLE ─────────────────────────────────────────
 *
 * It never carries `hidden`. Visibility is the sheet's business:
 * `System/Record/_Well.scss` keeps `.record-well__copy` at `display: none`
 * until `html[data-clipboard="ready"]` is set, which `Base.astro` does from an
 * `is:inline` script while the page is still parsing. A control created hidden
 * and revealed later upgrades inside `display: none`, so the Jelly build finds
 * no box: a 0x0 canvas, no physics body, and a control that is inert under the
 * pointer forever.
 */

/**
 * The four `--jelly-*` properties every well's control carries.
 *
 * The fill is the well's own recess (`--Mute`), the label the record ink, the
 * radius square because the well is square, and the ring the accent - the same
 * four values `Record/_Well.scss` draws the frame with, so the control cannot
 * wear a different material from the bar it sits in.
 */
export const WellSkin =
	"--jelly-fill: var(--Mute); --jelly-label: var(--Foreground); --jelly-icon-button-radius: 0px; --jelly-ring: var(--Accent);";

/**
 * The clipboard glyph the well's bar prints.
 *
 * A string, not a component, because one host prints it as markup and the
 * other assigns it to `innerHTML`; the two must be the same bytes or the same
 * well would show two glyphs depending on which host built it.
 */
export const WellGlyph = `<svg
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

/**
 * The control's accessible name.
 *
 * The bar's label is the thing being copied (`RUN`, `COMMAND`, `STEP 01 /
 * COMPILE VS CODE SOURCE`), so the name reads `Copy <label> to the clipboard`
 * in both hosts rather than one saying `Copy COMMAND` and the other saying
 * `Copy bash`.
 */
export const WellCopyLabel = (Label: string): string =>
	`Copy ${Label} to the clipboard`;

/**
 * The control itself, for a host that builds its DOM rather than printing it.
 *
 * `Doc/Well.ts` is that host: it moves a shiki `<pre>` into the well's frame at
 * runtime, so it needs an element, not markup. `RecordWell.astro` prints the
 * same four values directly - the skin through `WellSkin`, the glyph through
 * `WellGlyph`, the name through `WellCopyLabel` - so the two hosts agree on
 * every attribute without one importing the other's renderer.
 */
export const WellControl = (Payload: string, Label: string): HTMLElement => {
	const Button = document.createElement("jelly-icon-button");

	Button.className = "record-well__copy";

	Button.setAttribute("data-record-well-copy", "");

	/* `data-copy-payload`, not `data-copy`: `WireCopyButtons()` claims every
	   `jelly-icon-button[data-copy]` sitewide and would resolve its source as
	   this button's previous sibling - the bar's label, not the command. */
	Button.setAttribute("data-copy-payload", Payload);

	Button.setAttribute("size", "small");

	Button.setAttribute("shape", "square");

	Button.setAttribute("label", WellCopyLabel(Label));

	Button.setAttribute("aria-label", WellCopyLabel(Label));

	Button.setAttribute("title", WellCopyLabel(Label));

	Button.setAttribute("style", WellSkin);

	Button.innerHTML = WellGlyph;

	return Button;
};

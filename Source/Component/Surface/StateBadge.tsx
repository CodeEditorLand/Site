/**
 * StateBadge - one state word, as a Jelly badge, inside a React island.
 *
 * The Astro twin is `SurfaceBadge.astro`; this is the same block for the places
 * that render in the browser (`DynamicStateReport`, `AuthReport`). An Astro
 * component cannot run inside a hydrated island, so the family has two
 * renderers - but only one grammar, and only one table behind it.
 *
 * **The tone is not a prop.** It is read from `State.ts` by the word the label
 * carries, so a route cannot hand in a tone of its own. That is the rule this
 * component exists to enforce: `STATUS: INTERRUPTED` is `ink` because §1.5 says
 * INTERRUPTED is ink, not because the branch that renders it is an error
 * branch. A tone is one of the three the vocabulary owns, and nothing can pass a
 * fourth.
 *
 * **Neither is the fill.** `UNAVAILABLE` in a badge used to print the same
 * filled square as `ACTIVE`, because the badge passed a tone and no fill and the
 * mark layer's default is "known". The badge now passes `StateOf(Label).fill`,
 * so a badge, the register, a matrix cell and the record's `STATUS:` row print
 * one shape for one word: filled when the surface has the fact, hollow when it
 * does not, and the loading bar for `LOADING`.
 *
 * A word outside the eight prints in `ink` and stays a state of its record: a
 * label the page chose to print is not re-worded here, only tinted.
 *
 * The badge is the house surface (`<jelly-badge>`), square, at the design
 * system's 13px, painted from tokens through its own `--jelly-*` properties -
 * set, never repainted by a lane class. **The properties are `Tone.ts`'s, not
 * this file's**: the ink, the neutral creme fill, the neutral body and the two
 * shape values live in one table the Astro twin reads too (`SurfaceChips`), so
 * the two renderers cannot paint one tone two ways. The `specimen` tone is the
 * record's ink on the same neutral fill, never a protocol hue - `the-ink-budget`
 * keeper: the attested state is told apart by its square's step, not by a
 * colour. The state square before the word is the mark layer's (`MarkSquare`,
 * `data-mark-size="badge"`), so a badge and a register row show the same shape
 * and the state survives greyscale.
 *
 * The whole label - key, colon and word - carries the tone's ink: on a badge
 * the label is one field of the record, and the key it is stated under is part
 * of what the reader is being told. Where the register splits the two columns
 * (`SurfaceState.astro`) it is because the register is a table; a badge is not.
 *
 * No script and no hydration of its own: it renders inside the island that
 * owns it.
 */
import type { CSSProperties } from "react";

import { StateOf } from "./State.js";

import { BadgeProperties, BadgeVariant, ToneInk } from "./Tone.js";

interface Props {
	/** The label, verbatim: `STATUS: LOADING`, `RECORD: EMPTY`. */
	Label: string;
}

const StateBadge = ({ Label }: Props) => {
	const State = StateOf(Label);

	const Resolved = State?.tone ?? "ink";

	return (
		<jelly-badge
			shape="square"
			variant={BadgeVariant}
			style={BadgeProperties(Resolved) as CSSProperties}
		>
			{/* The site's one state mark, at the badge's step (`Mark/_Square.scss`):
			    the square, never a bar - one shape for one meaning. */}
			<span
				className="MarkSquare"
				data-mark-size="badge"
				data-mark-fill={State?.fill ?? "known"}
				data-mark-tone={Resolved}
				style={{ color: ToneInk[Resolved] }}
				aria-hidden="true"
			/>
			{Label}
		</jelly-badge>
	);
};

export { StateBadge };

export default StateBadge;

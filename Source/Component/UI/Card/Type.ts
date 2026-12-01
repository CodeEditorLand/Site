/**
 * Type - the published shape of a card.
 *
 * A card is a `jelly-card` that owns its surface and takes its body as a slot,
 * so its props are the contract's state plus whatever the host wants the
 * element to carry: a `class`, a `style`, a `data-*` hook, an `id`, an
 * `aria-*`. Those pass through to the element untouched.
 *
 * `className` is the React counterpart's name for the class prop, kept so a
 * host written against `UI/Card.tsx` reads the same; `class` is accepted
 * alongside it because that is how every `.astro` host in this tree writes a
 * class. Both land on the element, in that order, after the block's own.
 *
 * `state` is `State.ts`'s union - the same five words the React card and the
 * white frame answer, because all three are one material.
 */
import type { CardStateKind } from "./State.js";

export type Props = astroHTML.JSX.HTMLAttributes & {
	/** Extra classes from the host, appended after the block's own. */
	className?: string;

	/** The body's state. Omitted means a card at rest: no state ink, no state edge. */
	state?: CardStateKind;
};

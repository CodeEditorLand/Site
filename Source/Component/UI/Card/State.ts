/**
 * State - the one list of states a card's body can be in.
 *
 * A card has two counterparts, `UI/Card.tsx` for the React islands and
 * `UI/Card.astro` for the static tree, and the stylesheet answers the states on
 * `data-state` (`UI/_Display.scss`, THE MATERIAL). The union therefore lives
 * here rather than in either counterpart: two copies of a five-word vocabulary
 * is two vocabularies the first time one of them grows a word.
 *
 * The words are the status vocabulary's (`Surface/State.ts`), not a card's own:
 *
 *   loading    the body has not arrived
 *   empty      the body arrived and holds nothing
 *   error      the body failed
 *   stale      the body's values are older than their as-of
 *   archived   the record the card names is no longer current
 *
 * `rest` is not in the list. A card at rest carries no `data-state` at all, so
 * the attribute's absence is the resting state and nothing has to spell it.
 */

export type CardStateKind =
	| "loading"
	| "empty"
	| "error"
	| "stale"
	| "archived";

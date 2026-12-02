/**
 * External - the chrome's destination contract.
 *
 * A destination that leaves this site opens in a second tab and carries
 * `noopener noreferrer`; a destination inside it opens in the tab the reader
 * already has and carries no attribute at all. The bar and the footer are the
 * two surfaces that print destinations on every route, and the rule was written
 * four times between them: twice as an `Attributes` helper (`Layout/Header/Data`
 * and `Layout/Footer/Data`), once as a predicate deciding which rows are
 * off-site (`Header/Data`'s `TargetOf`), and once more inside the bar's
 * `Navigate` as `window.open`'s features string. Four statements of one rule can
 * disagree - and the disagreement is silent, because each one renders.
 *
 * The site's two chrome variants - the minimal bar and the functional one, the
 * header's caller-supplied navigation on the homepage and the auth banner's
 * `AuthSlot` on `/Account` and `/Dashboard` - all print the same destinations
 * through the same bar. What they do NOT share is authentication state: the
 * banner hands the bar an `AuthSlot` and the bar renders it, so the provider's
 * lifecycle stays in `Auth/Banner` and this module stays a route fact.
 *
 * Self-contained (no imports), the shape `Function/Route/Normalize.ts` keeps so
 * the service worker can read the same module.
 */

/** Where a destination sends the reader: the same tab, or a second one. */
export type Target = "self" | "blank";

/**
 * Does this destination leave the site?
 *
 * An absolute or protocol-relative URL does; a path, a fragment, a `mailto:`
 * and a `tel:` do not, because none of them hands the reader to another origin
 * in another tab. Case is folded: `HTTPS://` is the same scheme as `https://`.
 */
export const IsOffsite = (Href: string): boolean =>
	/^(?:https?:)?\/\//i.test(Href);

/** The tab a destination opens in, from the destination alone. */
export const TargetOf = (Href: string): Target =>
	IsOffsite(Href) ? "blank" : "self";

/**
 * The attributes a second-tab destination carries - and nothing for one that
 * stays. Spread this onto the anchor rather than typing the pair beside it:
 * `rel` is the reason `target` is safe, so the two are one value.
 */
export const Attributes = (
	Target: Target | undefined,
): Record<string, string> =>
	Target === "blank" ? { target: "_blank", rel: "noopener noreferrer" } : {};

/**
 * `window.open`'s features for the same destination.
 *
 * A Jelly button has no anchor to carry `href`, so the bar honours a destination
 * in script; the two names here are the ones `Attributes` writes, spelled for
 * the API that takes them as one string.
 */
export const SecondTab = "noopener,noreferrer";

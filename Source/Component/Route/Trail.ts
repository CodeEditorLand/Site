/**
 * Trail - the grammar's string form, beside the component that prints it.
 *
 * `Trail.astro` prints the crumbs it is handed, and its contract says in one
 * line what it will NOT do: it never re-cases a label, never adds a slash and
 * never derives one from the `href`. That is right - a route statement must not
 * be re-cased by whichever surface happens to render it - but it leaves the one
 * question every caller would otherwise answer for itself: how a caller's own
 * words (`Home`, `Blog`, a page title out of a collection) become a route label.
 *
 * `TrailOf` is that answer, and it lives here rather than in a page family's
 * data module. It was written in `Blog/Data.ts`, because the blog was the first
 * surface whose labels came from i18n and the rule had to be written somewhere
 * between the page and the trail - but a rule every surface obeys cannot be
 * owned by the first surface that needed it. `Blog/Data.ts` re-exports it, so
 * the two blog surfaces that reach through that module are untouched.
 *
 * One leading slash, upper case, nothing else - the trail's one grammar, so the
 * rendered trail is the same string on every page that hands in a label. The
 * rule is IDEMPOTENT: a caller that already writes `/HOME` (fourteen surfaces
 * do) gets `/HOME` back, so a page can move onto this without its rendered
 * trail moving at all - and the manual, whose labels come from i18n and from the
 * `doc` collection, joins the one grammar instead of keeping a second one.
 *
 * The casing is `toUpperCase` and not a locale transform: the strip is `lang="en"`
 * chrome on every route of a site that publishes one language. A second locale
 * would state its own casing here rather than inherit this one silently.
 */
import type { TrailItem } from "./Type.js";

export const TrailOf = (Crumbs: readonly TrailItem[]): readonly TrailItem[] =>
	Crumbs.map((Crumb) => ({
		...Crumb,
		label: `/${Crumb.label.replace(/^\/+/, "").toUpperCase()}`,
	}));

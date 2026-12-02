/**
 * Visit - the tombstone the dispatch trampoline prints when it cannot send the
 * reader on.
 *
 * `/Visit` is not a page and not a catch-all. It is a redirect trampoline that a
 * reader reaches by asking for its own address, and its job is to resolve the
 * path in `window.location` and replace it in one frame. An unresolved path does
 * not land here: `_redirects` carries no `/*` rule - it could not express "a
 * path with no static file" and swallowed every trailing-slash URL instead - so
 * Pages serves its own `404.html`, which is a designed page. That is why the
 * route carries no stylesheet, no Base layout and no React island: every byte is
 * latency.
 *
 * So the route prints one thing when its script does not run. A reader whose
 * browser blocks it would otherwise meet a blank creme field and a three-second
 * meta refresh to the homepage - a dead end dressed as a redirect. This module is
 * the record that arm prints: the missing-state composition, in the grammar,
 * inside `<noscript>` so it costs nothing when the script runs and states the
 * truth when it does not.
 *
 * ─── WHY PLAIN DATA, NOT A TRANSLATOR ─────────────────────────────────────
 * The route is deliberately outside `Library/I18n`: importing the server
 * translator there would pull i18next and five locale sets into the one page on
 * the site that exists to be as small as possible. The strings are therefore
 * resolved at build time and exported as data, which is also why they are
 * English - the same as every other string this route emits (`<title>`,
 * the meta description, the redirect targets).
 *
 * ─── THE RULES THE COPY KEEPS ─────────────────────────────────────────────
 * - It states the state (`UNAVAILABLE`), never an apology.
 * - It prints the facts the route actually holds: the path asked for (as the
 *   channel it is read from, because a script that did not run cannot know the
 *   value), that the dispatch did not run, the map the dispatch resolves
 *   against, and the redirect that follows the record. A 404 that says "oops"
 *   has told the reader how to feel instead of what is true.
 * - It offers one way forward - the index, which is the only page that can name
 *   every address the build does emit - and one way back.
 */

/** The tombstone's copy and its two destinations. */
export interface VisitTombstone {
	/** `# VISIT / 00` - the register head. */
	readonly index: string;

	/** The route the record is filed under, printed after the `/`. */
	readonly route: string;

	/** The state word, from the fixed eight-word vocabulary. */
	readonly state: string;

	/** `WOULD BE HERE:` - what this address would have printed. */
	readonly statement: string;

	/** `WHY NOT:` - why it is not here. */
	readonly cause: string;

	/** `NEXT:` - the index, which names every address the build emits. */
	readonly next: { readonly label: string; readonly href: string };

	/** `BACK:` - the field itself. */
	readonly back: { readonly label: string; readonly href: string };

	/** The provenance line under the rows. */
	readonly note: string;

	/** The rows the route can answer, in the order it reads them. */
	readonly rows: readonly { readonly key: string; readonly value: string }[];
}

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The grammar's two-digit figure. A count past two digits prints as it is. */
const Pad = (Count: number): string => String(Count).padStart(2, "0");

/**
 * What the route's own map holds, counted at build time.
 *
 * `/Visit` embeds the whole routing table (`Function/Route/Map.ts`): every
 * canonical path, every generated case variant, and every hand-listed alias.
 * Those are facts the record can state and no other page prints, so the
 * tombstone prints them - a routing record that names its own map rather than
 * a generic "page not found".
 */
export interface VisitExtent {
	/** Canonical routes in the map. */
	readonly routes: number;

	/** Case, hyphen and plural variants the map resolves, aliases included. */
	readonly variants: number;

	/** The hand-listed semantic aliases. */
	readonly aliases: number;
}

/** The tombstone, as data, with the map's own figures. */
export const VisitRecord = (Extent: VisitExtent): VisitTombstone => ({
	index: "# VISIT / 00",

	route: "/UNRESOLVED",

	state: "UNAVAILABLE",

	statement:
		"The page you asked for. This address is the dispatch page: it reads the path in your address bar and replaces it in one frame, so a link that reaches it lands where it named.",

	cause: "Your browser did not run the script that does the resolving, so the dispatch did not happen and nothing was sent on. The path you asked for is still in the address bar; this record is what the route can print without reading it.",

	next: { label: "OPEN THE INDEX", href: "/Contents" },

	back: { label: "BACK TO LAND", href: "/" },

	note: `SOURCE: FUNCTION/ROUTE/INTEGRATION.TS${Quad}NO CATCH-ALL: PAGES SERVES INDEX.HTML AND 404.HTML`,

	rows: [
		{ key: "WAS:", value: "THE PATH IN THE ADDRESS BAR" },

		{ key: "TARGET:", value: "UNRESOLVED" },

		{ key: "SCRIPT:", value: "DID NOT RUN" },

		/* The map this page carries, in three figures. It is what makes the
		   record a ROUTING record: the dispatch resolves a path against these
		   and nothing else. `of them` matters - the aliases are a named
		   subset of the addresses, not a third set. */
		{
			key: "MAP:",
			value: `${Pad(Extent.routes)} CANONICAL ROUTES${Quad}${Pad(Extent.variants)} ADDRESSES RESOLVED${Quad}${Pad(Extent.aliases)} OF THEM NAMED ALIASES`,
		},

		/* The page's own next action, not the reader's: the `<noscript>` head
		   refreshes to the homepage after three seconds, and a record that did
		   not say so would hide the one thing that happens without a script. */
		{ key: "FALLBACK:", value: "THE HOMEPAGE, IN 3 SECONDS" },
	],
});

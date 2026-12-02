/**
 * Destination - where a signed-in reader is sent next, and the one rule that
 * decides it.
 *
 * ─── WHY THIS FILE EXISTS ───────────────────────────────────────────────────
 * The rule "a return destination is a same-origin path" was typed twice and
 * missing once:
 *
 *   `Component/Auth/Callback.tsx`  validated the stored return path.
 *   `Function/Route/ServiceWorker.ts`  validated `?next=` before redirecting.
 *   `Component/Auth/Gate.tsx`      did NOT: `window.location.replace(Next ||
 *                                  "/Dashboard")` sent the reader wherever the
 *                                  query string pointed, so
 *                                  `/Account/SignIn?next=//elsewhere` left the
 *                                  site from its own sign-in route.
 *
 * A destination is a security decision, so it is stated once, here, and every
 * browser-side surface reads it.
 *
 * ─── WHY A PREFIX TEST IS NOT THE RULE ──────────────────────────────────────
 * `startsWith("/") && !startsWith("//")` is a statement about the STRING. A
 * browser navigates by PARSING it, and the parser does three things a prefix
 * test cannot see:
 *
 *   `/\elsewhere.example`     a backslash is a separator in a special-scheme
 *                             URL, so this is `//elsewhere.example` - another
 *                             origin, and it passes the prefix test.
 *   `/.//elsewhere.example`   a single-dot segment folds away and leaves a
 *   `/..//elsewhere.example`  pathname that STARTS WITH TWO SLASHES: the string
 *                             this module would hand back, and the next
 *                             assignment to `location` would read as a host.
 *   `%2e%2e`                  an encoded dot is a dot segment to the parser.
 *
 * So the candidate is resolved by the same parser the browser will use, against
 * the site's own origin, and accepted only when the RESULT is still that origin.
 * Scheme, host and port are all in `URL.origin`, so one comparison covers the
 * three. What comes back is the parsed `pathname + search + hash`, re-parsed
 * once more - because that string is what a caller hands to `location`, and it
 * has to be this origin when it is USED, not only when it was read.
 *
 * `?next=/Dashboard` passes. `?next=//evil`, `?next=/\evil`, `?next=/.//evil`,
 * `?next=https://evil` and `?next=Dashboard` all fall back. An empty or absent
 * candidate falls back too - the reader who arrived without a destination gets
 * the site's own landing, not the empty string.
 *
 * ─── THE FALLBACK IS A DESTINATION TOO ──────────────────────────────────────
 * The fallback arrives from the caller, so it is resolved by the same rule
 * before it is used: `/Dashboard` passes, and a fallback that is not a path on
 * this origin becomes the site root rather than being trusted because a program
 * wrote it. The answer is always a path this origin serves.
 *
 * ─── THE SERVICE WORKER'S COPY ──────────────────────────────────────────────
 * `Function/Route/ServiceWorker.ts` carries the same contract and cannot import
 * it: `Integration.ts` transforms that source with esbuild and writes one
 * classic-script `Worker.js`, so the worker has no module graph to import from.
 * Its copy is the same algorithm against `self.location.origin`, and its header
 * names this file. A change here is a change there.
 *
 * ─── THE REMEMBERED RETURN ──────────────────────────────────────────────────
 * `/Account` sends a reader to the provider and the provider sends them back to
 * `/OAuth/Success`, so the page they were reading has to be remembered
 * somewhere between the two navigations. It is `sessionStorage` under one key:
 * per-tab, gone when the tab closes, and never sent to a server. `RememberReturn`
 * writes it, `TakeReturn` reads it once and removes it, and both go through
 * `SafeDestination` - a stored value is still a string from outside the program.
 */

/** The one key the return path is remembered under. */
const ReturnKey = "auth0_return_to";

/** The path this origin serves as its root - the last trusted fallback. */
const Root = "/";

/**
 * The origin every destination is resolved against: this site's own, as the
 * document knows it.
 *
 * `undefined` outside a document - a prerender, a build, a worker - because
 * there is no origin there to certify a destination against, and a guess is
 * exactly what this module refuses to make. `SafeDestination` answers the root
 * in that case.
 */
const TrustedOrigin = (): string | undefined => {
	try {
		const Origin = typeof location === "undefined" ? "" : location.origin;

		// `file:` and `about:` documents report the string "null", not an
		// origin a path can be resolved against.
		return Origin === "" || Origin === "null" ? undefined : Origin;
	} catch {
		return undefined;
	}
};

/**
 * The normalized local path `Candidate` names, or `null` when it is not one.
 *
 * The whole rule, and the only place it is written in this bundle.
 */
const LocalPath = (
	Candidate: string | null | undefined,

	Origin: string,
): string | null => {
	if (typeof Candidate !== "string" || Candidate.length === 0) return null;

	// A destination starts at this origin's root. Checked before the parser so
	// a relative reference and an absolute URL are refused by one sentence, and
	// so the parser is never handed a candidate it would resolve against a
	// scheme this site does not serve.
	if (!Candidate.startsWith("/")) return null;

	let Parsed: URL;

	try {
		Parsed = new URL(Candidate, Origin);
	} catch {
		// Malformed: the parser refused it, and so does this.
		return null;
	}

	// The comparison the prefix test cannot make. `//host` and `/\host` both
	// arrive here, and both answer another origin.
	if (Parsed.origin !== Origin) return null;

	// A pathname starting with two slashes is the string form of another host:
	// `/.//x` folds to `//x`. Whatever the parsed input said, that is not a
	// path this origin serves.
	if (!Parsed.pathname.startsWith("/") || Parsed.pathname.startsWith("//")) {
		return null;
	}

	const Path = `${Parsed.pathname}${Parsed.search}${Parsed.hash}`;

	// The emitted string is proved, not assumed.
	try {
		const Again = new URL(Path, Origin);

		return Again.origin === Origin && Again.pathname === Parsed.pathname
			? Path
			: null;
	} catch {
		return null;
	}
};

/**
 * `Candidate` when it is a path on this origin, `Fallback` when that is one, and
 * the site root when neither is.
 *
 * Exported because the routes decide their own fallback: the sign-in gate lands
 * on `/Dashboard`, the account page returns to the page the reader was on.
 */
export const SafeDestination = (
	Candidate: string | null | undefined,

	Fallback: string,
): string => {
	const Origin = TrustedOrigin();

	if (Origin === undefined) return Root;

	return LocalPath(Candidate, Origin) ?? LocalPath(Fallback, Origin) ?? Root;
};

/** Remember the page the reader was on before leaving for the provider. */
export const RememberReturn = (Path: string): void => {
	try {
		// Certified before it is stored: a stored value is read back by
		// `TakeReturn`, and a write that cannot be certified should leave the
		// key absent rather than hold a path this origin does not serve.
		sessionStorage.setItem(ReturnKey, SafeDestination(Path, Root));
	} catch {
		// Storage refused - the reader lands on the fallback instead.
	}
};

/** Read the remembered path once, and forget it. */
export const TakeReturn = (Fallback: string): string => {
	try {
		const Stored = sessionStorage.getItem(ReturnKey);

		sessionStorage.removeItem(ReturnKey);

		return SafeDestination(Stored, Fallback);
	} catch {
		return Fallback;
	}
};

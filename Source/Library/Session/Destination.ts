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
 * That is the shape a duplicated rule always takes - the copy that was written
 * last is the copy that forgot. A destination is a security decision, so it is
 * stated once, here, and every browser-side surface reads it. The service
 * worker keeps its own copy because it runs in another bundle with no imports
 * from `Library/`, and it is the same predicate; a change here is a change
 * there.
 *
 * ─── WHAT A SAFE DESTINATION IS ─────────────────────────────────────────────
 * A path on this origin, and nothing else. Two shapes are refused and both are
 * how an open redirect is spelled:
 *
 *   `//host/path`   a protocol-relative URL - the browser reads it as another
 *                   origin, and it starts with `/`, which is why the prefix
 *                   test alone is not the rule.
 *   `http://...`      an absolute URL, refused by the same prefix test.
 *
 * `?next=/Dashboard` passes; `?next=//evil` and `?next=https://evil` fall back.
 * An empty or absent candidate falls back too - the reader who arrived without
 * a destination gets the site's own landing, not the empty string.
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

/**
 * `Candidate` when it is a path on this origin, `Fallback` otherwise.
 *
 * Exported because the routes decide their own fallback: the sign-in gate lands
 * on `/Dashboard`, the account page returns to the page the reader was on.
 */
export const SafeDestination = (
	Candidate: string | null | undefined,

	Fallback: string,
): string =>
	Candidate && Candidate.startsWith("/") && !Candidate.startsWith("//")
		? Candidate
		: Fallback;

/** Remember the page the reader was on before leaving for the provider. */
export const RememberReturn = (Path: string): void => {
	try {
		sessionStorage.setItem(ReturnKey, Path);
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

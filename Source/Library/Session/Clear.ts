/**
 * Clear - the one place this site ends a session.
 *
 * ─── WHY THIS FILE EXISTS ────────────────────────────────────────────────────
 * Ending a session was typed in three files, and each one cleared a different
 * subset of it:
 *
 *   `Component/Auth/Profile.tsx`     worker row + `session_token` +
 *                                    `current_user` + the `session` cookie
 *   `Component/Dashboard/User.tsx`   the same three parts, verbatim
 *   `Library/WorkerClient.ts`        worker row + `session_token` + the cookie,
 *                                    and left `current_user` behind
 *
 * A session is one fact - the worker's row, the storage row, the cookie - so it
 * has one clear, and a surface calls it. The third copy is why this module also
 * carries the legacy row: `WorkerClient.Logout` signed a reader out of the
 * worker and left `current_user` in storage, so `/Verify` could prefill an
 * address the reader had already ended. Clearing all three parts everywhere is
 * the point, not a side effect.
 *
 * ─── WHAT IS DELIBERATELY NOT HERE ───────────────────────────────────────────
 * The identity provider's own logout. `Auth0Logout` is the SDK's, it navigates
 * away, and it belongs to the surface that called it - this module clears what
 * the SITE wrote, then the caller ends the provider's session.
 *
 * `Library/WorkerClient`'s hand-off is `Session/Write`'s now, and it drops the
 * receipt on purpose - the API client has no surface to report on. Clearing
 * does not wait for the worker's `Auth:Cleared` either: the worker orders a
 * clear against every write it has received, so the row is gone before the
 * next navigation asks for it.
 *
 * Nothing here throws. A browser with no worker, no storage or no cookie is a
 * browser that still has to render the page it just landed on.
 */

import { ForgetLegacyUser } from "./Legacy";

/** Post the worker's `Auth:Clear`, so its gate stops letting the next navigation through. */
export const ClearWorker = (): void => {
	try {
		if (
			typeof navigator === "undefined" ||
			!navigator.serviceWorker?.controller
		)
			return;

		navigator.serviceWorker.controller.postMessage({ Type: "Auth:Clear" });
	} catch {
		// No worker: the site's own rows below are still cleared.
	}
};

/** Remove what the browser holds: the storage row and the `session` cookie. */
export const ClearBrowser = (): void => {
	try {
		localStorage.removeItem("session_token");

		ForgetLegacyUser();

		document.cookie =
			"session=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
	} catch {
		// Storage is not available: there is nothing to remove.
	}
};

/** End the session: the worker's row first, then the browser's. */
export const ClearSession = (): void => {
	ClearWorker();

	ClearBrowser();
};

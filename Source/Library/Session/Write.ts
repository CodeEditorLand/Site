/**
 * Write - the one place this site hands a session to the browser.
 *
 * ─── WHY THIS FILE EXISTS ───────────────────────────────────────────────────
 * Four surfaces wrote the same hand-off by hand, and each one wrote a different
 * part of it:
 *
 *   `Component/Auth/Form.tsx`            cookie + `localStorage`
 *   `Component/Auth/Gate.tsx`            the worker's `Auth:Write`, awaited
 *   `Component/Auth/Callback.tsx`        the worker's `Auth:Write`, awaited
 *   `pages/OAuth/Success.astro`          cookie + `localStorage` + the worker
 *
 * The two awaited copies were the same twenty lines verbatim; the cookie string
 * was the same string twice. A hand-off is one fact - this token is the
 * session, for this long, and the worker that guards `/Dashboard` has to know
 * before the next navigation - so it gets one owner and the surfaces call it.
 *
 * ─── TWO WRITES, NOT ONE WITH A SWITCH ──────────────────────────────────────
 * The site writes two different sessions and they are not the same fact:
 *
 *   `WriteSession`        the site's own session: the `session` cookie, the
 *                         `session_token` storage row and the worker's cache.
 *                         Seven days - the window `Account.json` states.
 *   `WriteWorkerSession`  the identity provider's access token: the worker's
 *                         cache only, and one hour - the token's own life. No
 *                         cookie, because Auth0's SPA SDK keeps the session in
 *                         its own store and a second copy would be a second
 *                         answer to "is this reader signed in".
 *
 * Both share `PostWorker`, because the protocol is the worker's and there is
 * only one of it. `Function/Route/ServiceWorker.ts` reads the message
 * (`Auth:Write` → `Auth:Written`), and `Library/WorkerClient.ts` posts a third,
 * fire-and-forget variant for its own API calls; that one stays where it is -
 * it is the client's, and it does not wait.
 *
 * ─── WHY THE RECEIPT MATTERS ────────────────────────────────────────────────
 * The worker guards `/Dashboard`: it lets a navigation through only after its
 * cache carries the token. So a surface that says "the session is written" the
 * instant it posts the message is guessing - the acknowledgement is the only
 * evidence the next navigation will be allowed. `PostWorker` therefore waits
 * for `Auth:Written` and answers with what actually happened:
 *
 *   written       the worker acknowledged the row.
 *   unconfirmed   the message was posted and no acknowledgement arrived inside
 *                 the window. The row may still land; the page must not claim
 *                 it did.
 *   unavailable   there is no worker to write to (no controller, or a browser
 *                 without service workers). The page degrades, it does not
 *                 fail: the browser write was still attempted, and the worker's
 *                 gate simply never runs.
 *
 * Nothing here throws. A browser that refuses a cookie, a storage write or the
 * message is a browser that still has to render the page, so every step is
 * guarded and the result is reported rather than raised.
 *
 * ─── WHAT A RECEIPT PROVES, AND WHAT IT DOES NOT ────────────────────────────
 * `written` is the worker's acknowledgement that ITS OWN row was stored - a
 * Cache Storage entry (`CACHE_AUTH`), written by `ServiceWorker.ts`. That is a
 * local storage fact. It is not authentication:
 *
 *   - nothing here verifies a signature, and nothing here asks a server;
 *   - the worker's navigation gate is a browser rule, not backend
 *     authorization;
 *   - the API's verdict on the token is asked later, at an endpoint that is
 *     not in this checkout.
 *
 * So a surface may print `written` as "the hand-off landed", never as "you are
 * signed in". The only session this site can call authenticated is the identity
 * provider's, and that one belongs to the SPA SDK's own store on the Auth0
 * routes (`Component/Auth/Callback.tsx`), not to this module.
 *
 * ─── THE COOKIE'S OWN BOUNDARY ──────────────────────────────────────────────
 * `session` is written by script, so it cannot be `HttpOnly` and nothing here
 * claims it is; it is `SameSite=Strict` and `Secure` wherever the document is
 * https (never on the dev server, which would fail closed). Its lifetime is the
 * shorter of the site's window and the credential's own claimed expiry
 * (`Read.LifetimeOf`) - an unverified claim may shorten this copy, never extend
 * it. A reader who wants a token no script can read is asking for the
 * provider's cookie or for a server that sets one, and neither is this module.
 */

import { LifetimeOf } from "./Read";

/** The site's own session: seven days, the window `Account.json` states. */
export const SessionLifetime = 7 * 24 * 60 * 60 * 1000;

/** The identity provider's access token: one hour, its own life. */
export const ProviderLifetime = 60 * 60 * 1000;

/** What a hand-off actually produced. */
export type SessionReceipt = "written" | "unconfirmed" | "unavailable";

/** How long the page waits for the worker's acknowledgement before answering. */
const ReceiptTimeout = 5000;

/**
 * Post the worker's `Auth:Write` and wait for its receipt.
 *
 * The one implementation of the protocol. `ExpiresAt` is absolute because the
 * worker stores a row, not a duration.
 */
const PostWorker = (
	Token: string,

	UserIdentifier: string,

	Lifetime: number,
): Promise<SessionReceipt> =>
	new Promise<SessionReceipt>((Resolve) => {
		if (
			typeof navigator === "undefined" ||
			!navigator.serviceWorker?.controller
		) {
			Resolve("unavailable");

			return;
		}

		let Timeout = 0;

		const OnMessage = (Event: MessageEvent) => {
			if (Event.data?.Type !== "Auth:Written") return;

			clearTimeout(Timeout);

			navigator.serviceWorker.removeEventListener("message", OnMessage);

			Resolve("written");
		};

		Timeout = window.setTimeout(() => {
			navigator.serviceWorker.removeEventListener("message", OnMessage);

			Resolve("unconfirmed");
		}, ReceiptTimeout);

		navigator.serviceWorker.addEventListener("message", OnMessage);

		try {
			navigator.serviceWorker.controller?.postMessage({
				Type: "Auth:Write",
				Token,
				ExpiresAt: Date.now() + Lifetime,
				UserId: UserIdentifier,
			});
		} catch {
			clearTimeout(Timeout);

			navigator.serviceWorker.removeEventListener("message", OnMessage);

			Resolve("unavailable");
		}
	});

/** Write the `session` cookie and the `session_token` storage row. */
const WriteBrowser = (Token: string, Lifetime: number): void => {
	// `Secure` on https, and not on the dev server: a `Secure` cookie is
	// refused over `http://localhost`, so setting it unconditionally would make
	// every local sign-in fail closed. `HttpOnly` is not available to script -
	// this file IS the script - so nothing here claims it.
	const Secure =
		typeof location !== "undefined" && location.protocol === "https:"
			? "; Secure"
			: "";

	try {
		document.cookie = `session=${Token}; path=/; max-age=${Math.round(
			Lifetime / 1000,
		)}; SameSite=Strict${Secure}`;
	} catch {
		// Cookie API not available - the storage row and the worker still carry it.
	}

	try {
		localStorage.setItem("session_token", Token);
	} catch {
		// Storage refused (private mode, quota) - the cookie still carries it.
	}
};

/**
 * Write the site's own session: cookie, storage row and the worker's cache.
 *
 * `UserIdentifier` is the token's subject when the caller knows it and `""`
 * when it does not; the worker records what it is given.
 */
export const WriteSession = async (
	Token: string,

	UserIdentifier = "",

	Lifetime = SessionLifetime,
): Promise<SessionReceipt> => {
	// The browser's copy may be shorter than the site's window, never longer:
	// `LifetimeOf` clamps it to the credential's own claimed expiry, and an
	// opaque token - whose life this page cannot read - keeps `Lifetime`.
	const Life = LifetimeOf(Token, Lifetime);

	WriteBrowser(Token, Life);

	return await PostWorker(Token, UserIdentifier, Life);
};

/**
 * Write the identity provider's access token to the worker's cache alone.
 *
 * The SPA SDK owns the browser session on the Auth0 routes, so this does not
 * write the site's cookie: a second session store would let the two disagree
 * about who is signed in.
 */
export const WriteWorkerSession = async (
	Token: string,

	UserIdentifier = "",

	Lifetime = ProviderLifetime,
): Promise<SessionReceipt> =>
	await PostWorker(Token, UserIdentifier, LifetimeOf(Token, Lifetime));

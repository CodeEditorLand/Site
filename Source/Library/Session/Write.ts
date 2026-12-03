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
 *   `WriteWorkerSession`  the worker's row alone, with the lifetime its caller
 *                         states. The Auth0 routes pass one hour - the access
 *                         token's own life - and no cookie, because Auth0's SPA
 *                         SDK keeps the session in its own store and a second
 *                         copy would be a second answer to "is this reader
 *                         signed in". The API client passes the site's window,
 *                         because the session it just received is the site's.
 *
 * Both share `PostWorker`, because the protocol is the worker's and there is
 * only one of it. `Function/Route/ServiceWorker.ts` reads the message
 * (`Auth:Write` → `Auth:Written` / `Auth:Failed`), and `Library/WorkerClient`
 * hands its own sign-in result to the same `WriteWorkerSession` and drops the
 * receipt on purpose - the API client has no surface to report on, but it no
 * longer types a second copy of the message.
 *
 * ─── WHY THE RECEIPT MATTERS ────────────────────────────────────────────────
 * The worker guards `/Dashboard`: it lets a navigation through only after its
 * cache carries the token. So a surface that says "the session is written" the
 * instant it posts the message is guessing - the acknowledgement is the only
 * evidence the next navigation will be allowed. `PostWorker` therefore waits
 * for the worker's answer and reports what actually happened, in four arms:
 *
 *   written       the worker acknowledged the row.
 *   pending       the message was posted and no acknowledgement arrived inside
 *                 the window - or the controlling worker was replaced before
 *                 it answered. The row may still land; the page must not claim
 *                 it did.
 *   refused       a controlling worker answered and did not store the row: it
 *                 named a field it would not accept, or the cache write threw,
 *                 or the write was superseded by a clear that arrived after it.
 *                 This is the one arm a page may not navigate through: the
 *                 gate reads the same row and would refuse the destination.
 *   unavailable   there is no worker to write to (no controller, or a browser
 *                 without service workers). The page degrades, it does not
 *                 fail: the browser write was still attempted, and the worker's
 *                 gate simply never runs.
 *
 * ─── ONE OPERATION, ONE ANSWER ──────────────────────────────────────────────
 * Two writes from one page overlap - a sign-in and a refresh, a sign-in and a
 * worker update - and the acknowledgement used to be matched by its type
 * alone, so the first `Auth:Written` settled every promise waiting on it. Each
 * hand-off now carries an `OperationId` that the worker echoes, and an answer
 * naming a different operation is ignored rather than read as this one's. A
 * worker that predates the field answers without it, and an answer carrying no
 * identifier is still this operation's - that is what keeps a page talking to
 * an older worker working across a deploy, in either direction.
 *
 * The worker orders the writes and clears it receives, so a clear cannot land
 * between the two records a session is stored in, and a write that was
 * superseded before it ran cannot revive the session it was replacing.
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
export type SessionReceipt = "written" | "pending" | "refused" | "unavailable";

/**
 * Whether a surface may continue to the route the session guards.
 *
 * Three arms continue and they are not the same fact; the fourth is the only
 * one navigation cannot answer:
 *
 *   written      the worker holds the row; the gate will let the reader in.
 *   unavailable  no worker controls this page, so the gate never runs and the
 *                browser's own copy is what the destination reads. A reader
 *                with no worker is not a reader to trap.
 *   pending      the message was posted and the acknowledgement missed the
 *                window. The row may still land; refusing to move would strand
 *                a reader whose cookie and storage row are already written,
 *                and the page states the receipt either way.
 *   refused      a worker that guards the destination has said it does not
 *                hold the row. Navigating would be a navigation the gate
 *                refuses, so the surface states the receipt and its next
 *                action instead.
 *
 * This says what a navigation is PERMITTED to do, not what a surface must do:
 * the OAuth landing exists to report the receipt, so it may hold a reader on
 * `pending` and print the arm rather than moving them.
 */
export const Continues = (Receipt: SessionReceipt): boolean =>
	Receipt !== "refused";

/** How long the page waits for the worker's acknowledgement before answering. */
const ReceiptTimeout = 5000;

/**
 * One identifier per hand-off.
 *
 * The worker echoes it, so two operations in flight cannot settle each other's
 * promise. `randomUUID` is not available in every context this site runs in
 * (it needs a secure context), so the clock and a counter carry the identity
 * when it is not.
 */
let _Operation = 0;

const OperationOf = (): string => {
	_Operation += 1;

	const Serial =
		typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
			? crypto.randomUUID()
			: `${Date.now().toString(36)}-${_Operation.toString(36)}`;

	return Serial;
};

/**
 * Post the worker's `Auth:Write` and wait for its receipt.
 *
 * The one implementation of the protocol. `ExpiresAt` is absolute because the
 * worker stores a row, not a duration. The answer is correlated by
 * `OperationId`, the timeout and the listener are released on every arm, and a
 * controller that is replaced mid-window settles as `pending` rather than
 * hanging until the timer.
 */
const PostWorker = (
	Token: string,

	UserIdentifier: string,

	Lifetime: number,
): Promise<SessionReceipt> =>
	new Promise<SessionReceipt>((Resolve) => {
		if (typeof navigator === "undefined" || !navigator.serviceWorker) {
			Resolve("unavailable");

			return;
		}

		const Registration = navigator.serviceWorker;

		const Worker = Registration.controller;

		if (!Worker) {
			Resolve("unavailable");

			return;
		}

		const OperationId = OperationOf();

		// A container that cannot carry a message back (a test double, or an
		// environment that is not a browser) still has a controller to post
		// to; it just has no channel to hear the answer on. That is a fact
		// about this page, not a failure, and it is handled below rather than
		// thrown at a page that only wanted to sign someone in.
		const Listens = typeof Registration.addEventListener === "function";

		let Settled = false;

		let Timeout = 0;

		const Settle = (Receipt: SessionReceipt): void => {
			if (Settled) return;

			Settled = true;

			clearTimeout(Timeout);

			if (Listens) {
				Registration.removeEventListener("message", OnMessage);

				Registration.removeEventListener(
					"controllerchange",

					OnControllerChange,
				);
			}

			Resolve(Receipt);
		};

		/**
		 * Read one answer from the worker.
		 *
		 * The type and the operation are the whole of the discrimination: an
		 * answer naming another operation belongs to that operation's promise,
		 * and an answer carrying no identifier comes from a worker that
		 * predates correlation and is this operation's by elimination.
		 */
		const OnMessage = (Event: MessageEvent): void => {
			const Data = Event.data as {
				Type?: unknown;

				OperationId?: unknown;
			} | null;

			if (!Data || typeof Data.Type !== "string") return;

			if (
				typeof Data.OperationId === "string" &&
				Data.OperationId !== OperationId
			)
				return;

			if (Data.Type === "Auth:Written") {
				Settle("written");

				return;
			}

			if (Data.Type === "Auth:Failed" || Data.Type === "Auth:Error") {
				Settle("refused");
			}
		};

		// A worker that is replaced mid-window takes the message with it. The
		// row may have been stored before it went - Cache Storage is the
		// origin's, not the worker's - so the honest answer is `pending`, not
		// a refusal and not a wait for a timer that has nothing left to hear.
		const OnControllerChange = (): void => Settle("pending");

		if (Listens) {
			Registration.addEventListener("message", OnMessage);

			Registration.addEventListener(
				"controllerchange",

				OnControllerChange,
			);

			Timeout = window.setTimeout(
				() => Settle("pending"),

				ReceiptTimeout,
			);
		}

		try {
			Worker.postMessage({
				Type: "Auth:Write",
				OperationId,
				Token,
				ExpiresAt: Date.now() + Lifetime,
				UserId: UserIdentifier,
			});
		} catch {
			Settle("unavailable");

			return;
		}

		// No channel back: the message is posted and nothing can acknowledge
		// it, which is `pending` - posted, not confirmed - not a claim that it
		// landed.
		if (!Listens) {
			Settle("pending");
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

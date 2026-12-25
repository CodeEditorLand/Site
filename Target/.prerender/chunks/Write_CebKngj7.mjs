// Source/Library/Session/Read.ts
/**
* Read - what a credential says about itself, without trusting it.
*
* ─── WHY THIS FILE EXISTS ───────────────────────────────────────────────────
* The callback page receives a bearer token in its query string and used to
* write it as a session on sight. That is the one claim a result plate must not
* make blind: an expired token, or one that names no account, produces a
* "session written" screen followed by a dashboard that refuses the reader.
*
* The page has no key and is not the verifier - the worker is - so this is not
* authentication. It is the two failures that are visible in the credential's
* own claims, checked before anything is written:
*
*   expired       a JWT whose `exp` has passed.
*   unattributable  a JWT that names no subject (`sub` or `user_id`), so no
*                 account can be signed in to.
*
* ─── WHAT IS NOT REFUSED ────────────────────────────────────────────────────
* An opaque token - anything that is not a three-part JWT - passes. The worker
* issues and validates those, its `/callback` route exists for exactly that
* flow, and refusing them here would break a working mechanism on the grounds
* that this page cannot read it. "Cannot check" is not "failed".
*
* A JWT-shaped string whose payload is not readable *is* refused: a credential
* the browser cannot parse is not one it can hand over as a session.
*
* Nothing here verifies a signature, and nothing here decides a session: it
* answers whether the page may try to write one.
*/
/** The decoded claims of a JWT, or `undefined` when it is not a readable JWT. */
var ClaimsOf = (Token) => {
	const Segments = Token.split(".");
	if (Segments.length !== 3) return void 0;
	try {
		const Padded = (Segments[1] ?? "").replace(/-/g, "+").replace(/_/g, "/");
		return JSON.parse(atob(Padded.padEnd(Math.ceil(Padded.length / 4) * 4, "=")));
	} catch {
		return;
	}
};
/**
* The subject the token names, for the worker's row.
*
* `""` when the token is opaque or carries no readable subject - the worker
* records what it is given, and an empty identifier is the honest value for a
* credential this page cannot attribute.
*/
var SubjectOf = (Token) => {
	const Claims = ClaimsOf(Token);
	if (!Claims) return "";
	const Subject = Claims["sub"] ?? Claims["user_id"];
	return typeof Subject === "string" ? Subject : "";
};
/**
* The expiry the token claims, in epoch milliseconds, or `undefined`.
*
* A claim, not a fact: the signature is not checked here and cannot be. It is
* read for the one use an unverified claim is safe for - see `LifetimeOf`.
*/
var ExpiryOf = (Token) => {
	const Expiry = ClaimsOf(Token)?.["exp"];
	return typeof Expiry === "number" && Number.isFinite(Expiry) ? Expiry * 1e3 : void 0;
};
/**
* How long this browser may hold `Token`: its own claimed life, never more than
* `Default`.
*
* The claim is unverified, so it is used only in the direction that cannot
* hurt: it may SHORTEN the browser's copy, never extend it. A token that says
* it expires in an hour does not get a seven-day cookie; one that claims a year
* does not outlive the site's own window; an opaque token - whose life this page
* cannot read, and which the worker issues and validates - gets `Default`, and
* the worker's own answer decides.
*
* Nothing here upgrades the token: a shorter window is a smaller claim about
* the credential, never a larger one.
*/
var LifetimeOf = (Token, Default) => {
	const Expiry = ExpiryOf(Token);
	if (Expiry === void 0) return Default;
	return Math.max(0, Math.min(Expiry - Date.now(), Default));
};
// Source/Library/Session/Write.ts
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
/** The site's own session: seven days, the window `Account.json` states. */
var SessionLifetime = 6048e5;
/** The identity provider's access token: one hour, its own life. */
var ProviderLifetime = 36e5;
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
var Continues = (Receipt) => Receipt !== "refused";
/** How long the page waits for the worker's acknowledgement before answering. */
var ReceiptTimeout = 5e3;
/**
* One identifier per hand-off.
*
* The worker echoes it, so two operations in flight cannot settle each other's
* promise. `randomUUID` is not available in every context this site runs in
* (it needs a secure context), so the clock and a counter carry the identity
* when it is not.
*/
var _Operation = 0;
var OperationOf = () => {
	_Operation += 1;
	return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now().toString(36)}-${_Operation.toString(36)}`;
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
var PostWorker = (Token, UserIdentifier, Lifetime) => new Promise((Resolve) => {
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
	const Listens = typeof Registration.addEventListener === "function";
	let Settled = false;
	let Timeout = 0;
	const Settle = (Receipt) => {
		if (Settled) return;
		Settled = true;
		clearTimeout(Timeout);
		if (Listens) {
			Registration.removeEventListener("message", OnMessage);
			Registration.removeEventListener("controllerchange", OnControllerChange);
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
	const OnMessage = (Event) => {
		const Data = Event.data;
		if (!Data || typeof Data.Type !== "string") return;
		if (typeof Data.OperationId === "string" && Data.OperationId !== OperationId) return;
		if (Data.Type === "Auth:Written") {
			Settle("written");
			return;
		}
		if (Data.Type === "Auth:Failed" || Data.Type === "Auth:Error") Settle("refused");
	};
	const OnControllerChange = () => Settle("pending");
	if (Listens) {
		Registration.addEventListener("message", OnMessage);
		Registration.addEventListener("controllerchange", OnControllerChange);
		Timeout = window.setTimeout(() => Settle("pending"), ReceiptTimeout);
	}
	try {
		Worker.postMessage({
			Type: "Auth:Write",
			OperationId,
			Token,
			ExpiresAt: Date.now() + Lifetime,
			UserId: UserIdentifier
		});
	} catch {
		Settle("unavailable");
		return;
	}
	if (!Listens) Settle("pending");
});
/** Write the `session` cookie and the `session_token` storage row. */
var WriteBrowser = (Token, Lifetime) => {
	const Secure = typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
	try {
		document.cookie = `session=${Token}; path=/; max-age=${Math.round(Lifetime / 1e3)}; SameSite=Strict${Secure}`;
	} catch {}
	try {
		localStorage.setItem("session_token", Token);
	} catch {}
};
/**
* Write the site's own session: cookie, storage row and the worker's cache.
*
* `UserIdentifier` is the token's subject when the caller knows it and `""`
* when it does not; the worker records what it is given.
*/
var WriteSession = async (Token, UserIdentifier = "", Lifetime = SessionLifetime) => {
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
var WriteWorkerSession = async (Token, UserIdentifier = "", Lifetime = ProviderLifetime) => await PostWorker(Token, UserIdentifier, LifetimeOf(Token, Lifetime));
export { SubjectOf as i, WriteSession as n, WriteWorkerSession as r, Continues as t };

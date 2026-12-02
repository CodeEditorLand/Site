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
const ClaimsOf = (Token: string): Record<string, unknown> | undefined => {
	const Segments = Token.split(".");

	if (Segments.length !== 3) return undefined;

	try {
		const Base = Segments[1] ?? "";

		const Padded = Base.replace(/-/g, "+").replace(/_/g, "/");

		return JSON.parse(
			atob(Padded.padEnd(Math.ceil(Padded.length / 4) * 4, "=")),
		) as Record<string, unknown>;
	} catch {
		return undefined;
	}
};

/**
 * Whether the token can be a session at all.
 *
 * `false` for a JWT whose expiry has passed and for one that names no subject;
 * `true` for an opaque token, which only the worker can judge.
 */
export const TokenUsable = (Token: string): boolean => {
	if (Token.split(".").length !== 3) return true;

	const Claims = ClaimsOf(Token);

	// JWT-shaped and unreadable: not a credential this page can hand over.
	if (!Claims) return false;

	const Expiry = Claims["exp"];

	if (typeof Expiry === "number" && Expiry * 1000 <= Date.now()) return false;

	return SubjectOf(Token).length > 0;
};

/**
 * The subject the token names, for the worker's row.
 *
 * `""` when the token is opaque or carries no readable subject - the worker
 * records what it is given, and an empty identifier is the honest value for a
 * credential this page cannot attribute.
 */
export const SubjectOf = (Token: string): string => {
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
export const ExpiryOf = (Token: string): number | undefined => {
	const Claims = ClaimsOf(Token);

	const Expiry = Claims?.["exp"];

	return typeof Expiry === "number" && Number.isFinite(Expiry)
		? Expiry * 1000
		: undefined;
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
export const LifetimeOf = (Token: string, Default: number): number => {
	const Expiry = ExpiryOf(Token);

	if (Expiry === undefined) return Default;

	return Math.max(0, Math.min(Expiry - Date.now(), Default));
};

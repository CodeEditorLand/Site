/**
 * Outcome - what an account operation actually proved, in three arms.
 *
 * ─── WHY THIS EXISTS ──────────────────────────────────────────────────────
 * The transport (`WorkerClient`) answers `{ success, data?, error? }`, and the
 * adapter above it collapsed that answer to a boolean. A boolean puts two
 * different facts behind one `false`: the worker ANSWERED and refused the
 * token, or the request never completed at all. A surface that reads only the
 * boolean has to guess which one happened, and the guess prints the provider's
 * name against a failure the provider never saw.
 *
 * The distinction is already in the response: `WithRetry` marks the arm it
 * reaches only when the `fetch` itself rejected - the request never reached
 * the worker - as `unreachable`. Every other `success: false` is a response
 * the worker sent. So the arms are:
 *
 *   confirmed    the worker answered success. For a resend that is the whole
 *                of what the answer proves: a new link was requested, not
 *                delivered, and not to an address the caller named.
 *   refused      the worker answered and said no. `Detail` is its own words,
 *                evidence a caller may print and must not embellish.
 *   unavailable  nothing proved anything: no answer came back (a transport
 *                failure the client's retries could not clear), or the surface
 *                has no handler wired to ask at all.
 *
 * ─── ABSENCE IS NOT AN ANSWER ─────────────────────────────────────────────
 * A missing callback is never read through `OutcomeOf`. A surface that has no
 * handler calls `Unavailable` itself, because "nobody was asked" and "the
 * answer was yes" are the two facts that must never be confused.
 */
import type APIResponse from "../Interface/APIResponse.js";

/** The three arms, as a value a caller can match on. */
export type Outcome =
	| { readonly Kind: "confirmed" }
	| { readonly Kind: "refused"; readonly Detail?: string | undefined }
	| { readonly Kind: "unavailable"; readonly Detail?: string | undefined };

/** The arm that proves the operation ran and succeeded. */
export const Confirmed: Outcome = { Kind: "confirmed" };

/** The worker answered and refused. `Detail` is what it said, if anything. */
export const Refused = (Detail?: string): Outcome => ({
	Kind: "refused",
	Detail,
});

/** Nothing proved anything: no answer came back, or nothing was asked. */
export const Unavailable = (Detail?: string): Outcome => ({
	Kind: "unavailable",
	Detail,
});

/**
 * The answer a host callback may give.
 *
 * The boolean contract is the older one and stays accepted so a host that
 * already supplies `() => Promise<boolean>` keeps working: `true` is a
 * confirmation, `false` is a refusal. A callback that CAN tell the two adverse
 * arms apart should return an `Outcome` instead - that is what makes the
 * difference visible above it.
 */
export type Answer = boolean | Outcome;

/** Read a callback's answer in the outcome vocabulary. */
export const OutcomeOf = (Value: Answer): Outcome =>
	typeof Value === "boolean" ? (Value ? Confirmed : Refused()) : Value;

/**
 * Read the client's response in the outcome vocabulary.
 *
 * This is the one place `unreachable` is interpreted: it is set only by the
 * transport's retry-exhausted arm, so its presence means no response was ever
 * read and the `error` is the client's own words rather than the worker's.
 */
export const OutcomeFrom = (Response: APIResponse<unknown>): Outcome =>
	Response.success
		? Confirmed
		: Response.unreachable
			? Unavailable(Response.error)
			: Refused(Response.error);

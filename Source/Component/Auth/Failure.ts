/**
 * Failure - the two adverse arms a verification link can arrive in, and the
 * word each one prints.
 *
 * ─── WHY ONE MODULE ───────────────────────────────────────────────────────
 * Two surfaces need this answer. The page resolves `?reason=` for a host that
 * renders the route on the server; the card resolves the same parameter in the
 * browser, because `/Verify` is PRERENDERED - the query string never reaches
 * the build, so the page's own answer is `undefined` on every page it ships
 * and the reader's failure branch only exists at runtime. Written twice, the
 * two would drift the first time a reason is added; written here, the page and
 * the card cannot disagree about what `expired` means.
 *
 * ─── THE TWO WORDS ────────────────────────────────────────────────────────
 * `expired` is the link's 24-hour window closing: nothing failed, the fact
 * simply cannot be established from this link any more, and the vocabulary
 * calls that `UNAVAILABLE` (hollow - the register does not know). Every other
 * reason the provider sends is an incident it DOES know about - a token it
 * rejected, a link already used - and that is `INTERRUPTED` (filled). One
 * distinction, two words, and the card prints the sentence that goes with the
 * arm rather than one sentence for both.
 */
import type { Translate } from "./Type.js";

/** The two arms, in the card's own state vocabulary. */
export type Failure = "refused" | "unavailable";

/** Which arm a link's `reason` names. Absent, the link carried none. */
export const FailureOf = (
	Reason: string | null | undefined,
): Failure | undefined => {
	if (Reason === undefined || Reason === null || Reason === "") {
		return undefined;
	}

	return Reason === "expired" ? "unavailable" : "refused";
};

/** The `STATUS:` word an arm prints, through the route's translator. */
export const FailureStateOf = (T: Translate, Arm: Failure): string =>
	Arm === "unavailable"
		? T("verify:auth.expiredStatus", {
				defaultValue: "STATUS: UNAVAILABLE",
			})
		: T("verify:auth.failedStatus", {
				defaultValue: "STATUS: INTERRUPTED",
			});

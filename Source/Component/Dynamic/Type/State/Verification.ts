/**
 * The verification card's state machine.
 *
 * Five states, and the last two are NOT one:
 *
 *   pending      a link was sent and has not been opened
 *   verifying    a token is in the URL and the exchange is running
 *   success      the provider confirmed the address
 *   refused      the provider answered and refused the token - the check ran
 *   unavailable  the check did not complete: no answer came back
 *
 * `refused` and `unavailable` were one `error` arm, which made the card say the
 * provider rejected a token it never heard back about. The two are different
 * facts about different failures, and the site's vocabulary already names both:
 * `INTERRUPTED` is an incident that is known, `UNAVAILABLE` is a fact the
 * reader's request could not establish. One state word, one arm.
 */
export type Type =
	"pending" | "verifying" | "success" | "refused" | "unavailable";

export type { Type as default };

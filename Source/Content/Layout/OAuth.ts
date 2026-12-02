/**
 * OAuth - the callback's four outcomes, as copy.
 *
 * One apologetic sentence for every failure - "Something went wrong during
 * sign-in. Please try again." - under a heading that named no state is the
 * average of four different facts. A reader deciding whether the fault is
 * theirs, the provider's or the tenant's needs the one that happened.
 *
 * ─── THE FIVE ARMS ────────────────────────────────────────────────────────
 * Each arm is a `ShellState` `error` composition, so it prints the same way the
 * 404's `missing` arm and the verify route's three adverse arms print: a state
 * word from the fixed vocabulary, `WHAT FAILED:` / `CAUSE:` / `NEXT:`, and a
 * provenance note. The arms are keyed by the provider's own `error` parameter,
 * which is the only thing the callback actually knows:
 *
 *   expired   `invalid_state`  the state parameter no longer matches the session
 *   provider  `oauth_failed`   the provider refused before Land saw a code
 *   absent    no query        the page was reached without a code at all
 *   unknown   anything else    the callback produced neither session nor reason
 *   unusable  a token          the query carried a token that is not a session:
 *                             its own `exp` has passed, or it names no subject.
 *                             Nothing was written - a page that wrote it anyway
 *                             and said "session written" would be reporting a
 *                             failure as a success.
 *
 * `unusable` is the fifth because a token in the query is the one credential
 * this page can check before trusting it, and checking it is the difference
 * between a result plate and a receipt printer. An opaque token - one that is
 * not a JWT - cannot be read here, so it is not refused on that ground alone:
 * the worker decides, and the page reports what the worker answered.
 *
 * ─── WHAT THE COPY MAY NOT DO ─────────────────────────────────────────────
 * It may not blame the reader, and it may not promise a fix it cannot make. The
 * session is written by the provider; Land reads the answer. So every arm names
 * what the callback actually held (`STATE: NO MATCH`, `CODE: ABSENT`,
 * `QUERY: EMPTY`, `REASON: UNRECORDED`) and offers the one action that can change
 * the outcome - starting the exchange again - rather than a retry button that
 * would re-send the same spent callback. The row `SESSION: NOT WRITTEN` is the
 * arm's fact, printed once by the page rather than repeated in every note.
 *
 * `STATE:` is printed because the exchange is PKCE: the state parameter is the
 * one part of the callback a reader can see and a developer can check. A page
 * that said "expired" without naming what expired would be asking to be
 * believed.
 */
import type { TFunction } from "i18next";

/** The five ways the callback can end. */
export type OAuthFailureCode =
	"expired" | "provider" | "absent" | "unknown" | "unusable";

/** One failure arm: the state, the sentence, the cause and the way out. */
export interface OAuthFailureArm {
	/** The state word, from the fixed eight-word vocabulary. */
	readonly state: string;

	/** `WHAT FAILED:` - the one sentence the arm is about. */
	readonly statement: string;

	/** `CAUSE:` - why, in the provider's terms. */
	readonly cause: string;

	/** The provenance line under the rows. */
	readonly note: string;
}

/** The route's copy, resolved. */
export interface OAuthSurface {
	/** The card's heading when the exchange failed. */
	readonly heading: string;

	/** The one action a failed exchange offers. */
	readonly next: { readonly label: string; readonly href: string };

	/** The four arms, by the provider's own code. */
	readonly arms: Readonly<Record<OAuthFailureCode, OAuthFailureArm>>;

	/** Which arm a code that is not one of the three known ones resolves to. */
	readonly fallback: OAuthFailureCode;
}

/**
 * The arm a provider's `error` parameter names.
 *
 * Exported because the page's inline script needs the same mapping the
 * prerendered copy was built with: two mappings would let the card print one
 * arm's sentence beside another arm's code.
 */
export const FailureCodeOf = (Parameter: string | null): OAuthFailureCode => {
	if (Parameter === "invalid_state") return "expired";

	if (Parameter === "oauth_failed") return "provider";

	return "unknown";
};

/**
 * The arm the callback's whole query names, or `undefined` when it names none.
 *
 * The page's script used to retype this mapping inline - three nested ternaries
 * deciding `expired` / `provider` / `unknown` / `absent` - while this module's
 * own head said the mapping was exported so the script could read it rather
 * than keep a second one. A second mapping is how the card prints one arm's
 * sentence beside another arm's code.
 *
 * `undefined` is not "no failure": it means the query carries a credential and
 * names no reason, so the caller has to establish the outcome itself. A `code`
 * is the exchange component's (`Auth/Callback` reads it through the SPA SDK), so
 * the page defers that query before asking here; a `token` is the page's, and
 * it is checked with `TokenUsable` (`Library/Session/Read.ts`) before anything
 * is written.
 */
export const ArmOf = (Parameters: {
	readonly get: (Name: string) => string | null;
}): OAuthFailureCode | undefined => {
	const Failure = Parameters.get("error");

	if (Failure) return FailureCodeOf(Failure);

	if (!Parameters.get("code") && !Parameters.get("token")) return "absent";

	return undefined;
};

/** Resolve the route's failure copy through the page's translator. */
export const OAuthResult = (T: TFunction): OAuthSurface => ({
	heading: T("common.oauth.failed", { defaultValue: "Sign-In Interrupted" }),

	next: {
		label: T("common.oauth.backToSignIn", {
			defaultValue: "SIGN IN AGAIN",
		}),
		href: "/Account/SignIn",
	},

	arms: {
		expired: {
			state: "INTERRUPTED",
			statement: T("common.oauth.errorExpired", {
				defaultValue:
					"The sign-in session expired before the provider returned.",
			}),
			cause: T("common.oauth.failure.expired.cause", {
				defaultValue:
					"The state parameter in the callback no longer matches the session that started the sign-in: the window closed, or the attempt was started in a second tab.",
			}),
			note: "STATE: NO MATCH",
		},

		provider: {
			state: "INTERRUPTED",
			statement: T("common.oauth.errorProvider", {
				defaultValue:
					"The provider returned an error instead of a code.",
			}),
			cause: T("common.oauth.failure.provider.cause", {
				defaultValue:
					"The identity provider refused the request before it reached Land: a cancelled consent screen, a disabled connection, a tenant rule.",
			}),
			note: "CODE: ABSENT",
		},

		absent: {
			state: "INTERRUPTED",
			statement: T("common.oauth.errorNoToken", {
				defaultValue: "The callback carried no token and no code.",
			}),
			cause: T("common.oauth.failure.absent.cause", {
				defaultValue:
					"The address reached this page without the query string the exchange reads, so there was nothing to exchange.",
			}),
			note: "QUERY: EMPTY",
		},

		unknown: {
			state: "INTERRUPTED",
			statement: T("common.oauth.errorGeneric", {
				defaultValue:
					"The exchange did not complete, and the provider named no reason.",
			}),
			cause: T("common.oauth.failure.unknown.cause", {
				defaultValue:
					"The callback was read and produced neither a session nor an error parameter. The account is not at fault; the attempt can be repeated.",
			}),
			note: "REASON: UNRECORDED",
		},

		unusable: {
			state: "INTERRUPTED",
			statement: T("common.oauth.errorUnusable", {
				defaultValue:
					"The callback carried a token, and that token is not a session.",
			}),
			cause: T("common.oauth.failure.unusable.cause", {
				defaultValue:
					"Nothing was written. The token this callback carried has already expired, or it names no account to sign in to - so the page stopped before it stored a session that could not work, and took the credential out of the address.",
			}),
			note: "TOKEN: UNUSABLE",
		},
	},

	fallback: "unknown",
});

/** The arm a provider's parameter resolves to, from a resolved surface. */
export const FailureArm = (
	Surface: OAuthSurface,

	Parameter: string | null,
): OAuthFailureArm => Surface.arms[FailureCodeOf(Parameter)];

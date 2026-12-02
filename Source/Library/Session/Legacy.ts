/**
 * Legacy - the `current_user` row the older surfaces still read.
 *
 * ─── WHY THIS FILE EXISTS ────────────────────────────────────────────────────
 * The `current_user` storage row was written in two places and read in a
 * third, each typing the key and the JSON by hand:
 *
 *   `Component/Auth/Form.tsx`      wrote whatever the sign-in API answered
 *   `Component/Dashboard/User.tsx` wrote an Auth0-derived shape, from inside
 *                                  the render body
 *   `Component/Auth/Verify.tsx`    parsed it for the address to prefill
 *
 * One storage key with two shapes and no owner is how a row goes stale: the
 * dashboard's write ran on every render (a side effect in a render body), and
 * nothing ever removed the row when a session ended, so `/Verify` could
 * prefill the address of a reader who had already signed out.
 *
 * ─── WHAT IT IS FOR, NOW THAT AUTH0 HOLDS THE SESSION ────────────────────────
 * The identity provider's SPA SDK keeps the real session. This row is the
 * compatibility surface for the code that has not moved yet, so it stays -
 * small, guarded, and named for what it is. `LegacyUserOf` builds the shape
 * the dashboard has always written; `RememberLegacyUser` stores any JSON a
 * caller holds, because the sign-in API answers a different object and the
 * one reader only asks for `email`.
 *
 * Nothing here throws: a browser that refuses storage is a browser that still
 * has to render the page.
 */

/** The row's key. One spelling, in one place. */
const Key = "current_user";

/** What `LegacyUserOf` builds - the shape the dashboard has always written. */
export type LegacyUser = {
	id: string;

	email: string;

	username: string;

	displayName: string;

	avatarUrl: string;

	provider: string;

	emailVerified: boolean;

	createdAt: string;

	updatedAt: string;
};

/** The identity-provider claims the bridge reads. Structural, so no SDK type. */
export type Claims = {
	sub?: string;

	email?: string;

	nickname?: string;

	name?: string;

	picture?: string;

	email_verified?: boolean;

	updated_at?: string;
};

/**
 * Build the legacy row from the provider's claims.
 *
 * `Provider` is passed in rather than imported, so the two owners stay one
 * fact each: this module does not decide which provider a `sub` came from.
 */
export const LegacyUserOf = (User: Claims, Provider: string): LegacyUser => ({
	id: User.sub ?? "",
	email: User.email ?? "",
	username: User.nickname ?? User.email?.split("@")[0] ?? "",
	displayName: User.name ?? "",
	avatarUrl: User.picture ?? "",
	provider: Provider,
	emailVerified: User.email_verified ?? false,
	createdAt: User.updated_at ?? new Date().toISOString(),
	updatedAt: User.updated_at ?? new Date().toISOString(),
});

/** Store the row. Any JSON a caller holds - the sign-in API's object too. */
export const RememberLegacyUser = (Value: unknown): void => {
	try {
		localStorage.setItem(Key, JSON.stringify(Value));
	} catch {
		// Storage is not available: the page still renders, the prefill is empty.
	}
};

/** The stored row, when there is one and it parses. */
export const ReadLegacyUser = (): Record<string, unknown> | undefined => {
	try {
		const Stored = localStorage.getItem(Key);

		if (!Stored) return undefined;

		const Parsed: unknown = JSON.parse(Stored);

		return Parsed && typeof Parsed === "object"
			? (Parsed as Record<string, unknown>)
			: undefined;
	} catch {
		return undefined;
	}
};

/** The address the row carries, when it carries one. */
export const ReadLegacyEmail = (): string => {
	const Email = ReadLegacyUser()?.email;

	return typeof Email === "string" ? Email : "";
};

/** Remove the row. Called by the session's own clear, so no reader is left behind. */
export const ForgetLegacyUser = (): void => {
	try {
		localStorage.removeItem(Key);
	} catch {
		// Storage is not available: there is nothing to remove.
	}
};

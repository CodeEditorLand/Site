/**
 * Provider - what a session's `sub` says about where it came from.
 *
 * ─── WHY THIS FILE EXISTS ────────────────────────────────────────────────────
 * Six functions across three files answered "which identity provider is this
 * session from?", and no two of them answered the same question:
 *
 *   `Component/Auth/Profile.tsx`                 Label, Icon, ProfileURL, Tier,
 *                                                Enterprise
 *   `Component/Dashboard/User.tsx`               Key, Label, Icon, Tier,
 *                                                Enterprise
 *   `Component/Dynamic/DynamicContactForm.tsx`   Label
 *
 * Each was a separate `startsWith` chain over the same six prefixes. They had
 * already drifted: `Profile`'s label knew `samlp|` and `waad|` while
 * `Dashboard`'s key filed both as `email`, and `Dashboard` computed a tier it
 * never read. The prefix is a fact of the provider, not of the panel that
 * happens to be printing it, so the provider gets one table and every surface
 * reads a row from it.
 *
 * ─── WHAT THE ROW CARRIES, AND WHAT IT DOES NOT ──────────────────────────────
 * A row carries what the provider IS - its prefix, the key the legacy bridge
 * stores, its proper name, its mark, the address of its own profile page and
 * the tier a session with it sits in. It does not carry a sentence: what a
 * surface says about a provider is that surface's own copy, and the three
 * surfaces say three different things (`Provider: GitHub` in a ledger,
 * `Signed in with GitHub` in a greeting).
 *
 * ─── NO SESSION IS NOT A PROVIDER ────────────────────────────────────────────
 * `ProviderOf(undefined)` is `undefined`, not an "email" row. A reader with no
 * `sub` has no provider to name, and each caller already owns the words for
 * that absence - `Profile` prints `Email`, the legacy bridge stores `email`,
 * the request form names the method `Email / Password`. Making the table
 * invent one of those would give the other two the wrong sentence.
 *
 * The `Fallback` row is the database connection: an `auth0|<id>` subject (and
 * any prefix this table does not know) is a session the tenant itself
 * authenticated, so it is named `Auth0`, carries no third-party mark and sits
 * in the `Cloud` tier - which is exactly what all six old chains returned for
 * it.
 */

/** The four tiers a session can sit in, as `/Portal` files them. */
export type Tier = "Cloud" | "Provider" | "LocalFirst" | "Enterprise";

/** What the legacy `current_user` row records as `provider`. */
export type ProviderKey =
	"email" | "github" | "google" | "gitlab" | "okta" | "saml" | "azure";

export type Provider = {
	/** The `sub` prefix Auth0 puts in front of the identifier. */
	Prefix: string | null;
	/** The value the legacy bridge stores as `provider`. */
	Key: ProviderKey;
	/** The provider's proper name, as it is printed. */
	Label: string;
	/** The provider's mark under `/Image`, or `null` when it has none. */
	Icon: string | null;
	/** The provider's own profile page, when it has one a reader can open. */
	ProfileURL: string | null;
	/** Where `/Portal` files a session from this provider. */
	Tier: Tier;
};

/**
 * The table, in the order the old chains checked it: the three social
 * connections, then the three enterprise ones, then the tenant itself.
 */
const Providers: readonly Provider[] = [
	{
		Prefix: "github|",

		Key: "github",

		Label: "GitHub",

		Icon: "/Image/GitHub.svg",

		ProfileURL: "https://github.com/settings/profile",

		Tier: "Provider",
	},
	{
		Prefix: "google-oauth2|",

		Key: "google",

		Label: "Google",

		Icon: "/Image/Google.svg",

		ProfileURL: "https://myaccount.google.com/personal-info",

		Tier: "Provider",
	},
	{
		Prefix: "gitlab|",

		Key: "gitlab",

		Label: "GitLab",

		Icon: "/Image/GitLab.svg",

		ProfileURL: "https://gitlab.com/-/profile",

		Tier: "Provider",
	},
	{
		Prefix: "okta|",

		Key: "okta",

		Label: "Okta SSO",

		Icon: "/Image/Okta.svg",

		ProfileURL: null,

		Tier: "Enterprise",
	},
	{
		Prefix: "samlp|",

		Key: "saml",

		Label: "SAML SSO",

		Icon: null,

		ProfileURL: null,

		Tier: "Enterprise",
	},
	{
		Prefix: "waad|",

		Key: "azure",

		Label: "Azure AD",

		Icon: "/Image/Microsoft.svg",

		ProfileURL: null,

		Tier: "Enterprise",
	},
	{
		Prefix: null,

		Key: "email",

		Label: "Auth0",

		Icon: null,

		ProfileURL: null,

		Tier: "Cloud",
	},
];

/** The database connection: the row a `sub` this table does not know falls to. */
const Fallback: Provider = Providers[Providers.length - 1]!;

/**
 * The provider a `sub` came from, or `undefined` when there is no session.
 *
 * A subject with no recognised prefix is the tenant's own database connection,
 * which is what every old chain answered for it.
 */
export const ProviderOf = (Sub?: string): Provider | undefined => {
	if (!Sub) return undefined;

	return (
		Providers.find((Row) => Row.Prefix && Sub.startsWith(Row.Prefix)) ??
		Fallback
	);
};

/** Whether a session sits in the enterprise tier. */
export const EnterpriseOf = (Sub?: string): boolean =>
	ProviderOf(Sub)?.Tier === "Enterprise";

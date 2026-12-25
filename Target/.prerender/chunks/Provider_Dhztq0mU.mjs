// Source/Library/Identity/Provider.ts
/**
* The table, in the order the old chains checked it: the three social
* connections, then the three enterprise ones, then the tenant itself.
*/
var Providers = [
	{
		Prefix: "github|",
		Key: "github",
		Label: "GitHub",
		Icon: "/Image/GitHub.svg",
		ProfileURL: "https://github.com/settings/profile",
		Tier: "Provider"
	},
	{
		Prefix: "google-oauth2|",
		Key: "google",
		Label: "Google",
		Icon: "/Image/Google.svg",
		ProfileURL: "https://myaccount.google.com/personal-info",
		Tier: "Provider"
	},
	{
		Prefix: "gitlab|",
		Key: "gitlab",
		Label: "GitLab",
		Icon: "/Image/GitLab.svg",
		ProfileURL: "https://gitlab.com/-/profile",
		Tier: "Provider"
	},
	{
		Prefix: "okta|",
		Key: "okta",
		Label: "Okta SSO",
		Icon: "/Image/Okta.svg",
		ProfileURL: null,
		Tier: "Enterprise"
	},
	{
		Prefix: "samlp|",
		Key: "saml",
		Label: "SAML SSO",
		Icon: null,
		ProfileURL: null,
		Tier: "Enterprise"
	},
	{
		Prefix: "waad|",
		Key: "azure",
		Label: "Azure AD",
		Icon: "/Image/Microsoft.svg",
		ProfileURL: null,
		Tier: "Enterprise"
	},
	{
		Prefix: null,
		Key: "email",
		Label: "Auth0",
		Icon: null,
		ProfileURL: null,
		Tier: "Cloud"
	}
];
/** The database connection: the row a `sub` this table does not know falls to. */
var Fallback = Providers[Providers.length - 1];
/**
* The provider a `sub` came from, or `undefined` when there is no session.
*
* A subject with no recognised prefix is the tenant's own database connection,
* which is what every old chain answered for it.
*/
var ProviderOf = (Sub) => {
	if (!Sub) return void 0;
	return Providers.find((Row) => Row.Prefix && Sub.startsWith(Row.Prefix)) ?? Fallback;
};
/** Whether a session sits in the enterprise tier. */
var EnterpriseOf = (Sub) => ProviderOf(Sub)?.Tier === "Enterprise";
export { ProviderOf as n, EnterpriseOf as t };

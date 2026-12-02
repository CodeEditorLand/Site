"use client";

import { Auth0Provider } from "@auth0/auth0-react";

import type { ReactNode } from "react";

/**
 * Auth0 context wrapper for client-side React islands.
 * Uses Auth0 Universal Login (redirect-based) - no custom login forms needed.
 *
 * The Auth0 SPA SDK deduplicates auth state internally, so multiple
 * Auth0Provider instances (across Astro islands) share the same session.
 *
 * Enterprise SSO support:
 * - Organization: Auth0 org ID for multi-tenant Okta/SAML/Azure AD
 * - The SDK automatically handles OIDC token flows for any connection type
 * - Okta claims are normalized by Auth0 to standard OIDC format
 *
 * ─── THE UNCONFIGURED ARM ─────────────────────────────────────────────────
 * The SDK's provider cannot mount without a domain and a client identifier: it
 * throws, and because this is a context wrapper that takes the whole island down
 * with it - so the one surface a reader reaches when they cannot get in would be
 * the surface that failed hardest when the environment was incomplete.
 *
 * A missing value is a state the block expresses: the children render unwrapped,
 * the credential surface still prints its frame and its report, and the page can
 * state that the provider is unconfigured.
 *
 * ─── WHO DECIDES ─────────────────────────────────────────────────────────────
 * `TenantConfigured` is exported, because the arm above is only half of the
 * contract: a child that reads `useAuth0()` renders unwrapped and throws, so
 * every surface that wraps its inner panel in this provider has to choose that
 * panel with the same test this file uses. `DynamicContactForm` proved the
 * shape; the five surfaces that wrapped unconditionally took the whole island
 * down with them when a fork, a preview or a CI run built without a tenant.
 * One predicate, one answer to "is there a provider here at all".
 */

/** A provider with no tenant is not a provider: it is a page that needs one. */
export const TenantConfigured = (
	Domain?: string,

	ClientIdentifier?: string,
): boolean => Boolean(Domain?.trim()) && Boolean(ClientIdentifier?.trim());

export default ({
	Children,
	Domain = "",
	ClientIdentifier = "",
	Organization,
}: {
	Children: ReactNode;

	Domain?: string;

	ClientIdentifier?: string;

	/** Auth0 organization ID for enterprise multi-tenant SSO */
	Organization?: string;
}) => {
	if (!TenantConfigured(Domain, ClientIdentifier)) return <>{Children}</>;

	return (
		<Auth0Provider
			domain={Domain}
			clientId={ClientIdentifier}
			cacheLocation="localstorage"
			{...(Organization ? { organization: Organization } : {})}
			authorizationParams={{
				redirect_uri:
					typeof window !== "undefined"
						? `${window.location.origin}/OAuth/Success`
						: "https://editor.land/OAuth/Success",
				...(Organization ? { organization: Organization } : {}),
			}}
		>
			{Children}
		</Auth0Provider>
	);
};

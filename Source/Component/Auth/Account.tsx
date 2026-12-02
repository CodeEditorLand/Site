"use client";

import Auth0Provider, { TenantConfigured } from "../Provider/Auth0Provider";

import Gate from "./Gate";

import Unconfigured from "./Unconfigured";

/**
 * Self-contained Auth0 account island for Astro pages.
 * Wraps `Auth/Gate` with Auth0Provider so it works as
 * an independent React island (no shared context needed).
 *
 * Enterprise SSO (Okta, SAML, Azure AD):
 * - Pass Connection="okta-acme" to route directly to an Okta tenant
 * - Pass Organization="org_abc123" for multi-tenant org login
 * - Or use URL params: /Account/SignIn?connection=okta-acme
 */
export default ({
	Route,
	Domain,
	ClientIdentifier,
	Connection,
	Organization,
}: {
	Route: "signin" | "signup";

	Domain?: string;

	ClientIdentifier?: string;

	/** Auth0 enterprise connection name (e.g. "okta-acme") */
	Connection?: string;

	/** Auth0 organization ID for multi-tenant enterprise SSO */
	Organization?: string;
}) => (
	<Auth0Provider
		Children={
			TenantConfigured(Domain, ClientIdentifier) ? (
				<Gate
					Route={Route}

					{...(Connection ? { Connection } : {})}

					{...(Organization ? { Organization } : {})}
				/>
			) : (
				<Unconfigured />
			)
		}

		{...(Domain ? { Domain } : {})}

		{...(ClientIdentifier ? { ClientIdentifier } : {})}
	/>
);

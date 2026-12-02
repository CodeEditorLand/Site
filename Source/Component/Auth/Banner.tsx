"use client";

import { Header, type HeaderContent } from "../Layout/Header";

import Auth0Provider, { TenantConfigured } from "../Provider/Auth0Provider";

import Status from "./Status";

/**
 * Auth0-aware header island for Astro pages.
 *
 * Wraps the standard Header with Auth0Provider so auth state
 * is available. Replaces the static "Sign In" action with
 * `Status` that shows username/avatar when logged in.
 *
 * Usage in .astro:
 * <Banner client:load Domain={Auth0Domain} ClientIdentifier={Auth0ClientIdentifier} />
 */
export default ({
	Domain,
	ClientIdentifier,
	Content,
}: {
	Domain?: string;

	ClientIdentifier?: string;

	Content?: HeaderContent;
}) => (
	<Auth0Provider
		Children={
			/* With no tenant there is no session for `Status` to read, so the bar
			   prints its own action row - which still points at `/Account`, where
			   the unconfigured arm states why nothing can be signed in. */
			TenantConfigured(Domain, ClientIdentifier) ? (
				<HeaderWithAuth {...(Content ? { Content } : {})} />
			) : (
				<Header Mode="functional" {...(Content ? { Content } : {})} />
			)
		}
		{...(Domain ? { Domain } : {})}
		{...(ClientIdentifier ? { ClientIdentifier } : {})}
	/>
);

const HeaderWithAuth = ({ Content }: { Content?: HeaderContent }) => (
	<Header
		{...(Content ? { Content } : {})}
		AuthSlot={<Status />}
		Mode="functional"
	/>
);

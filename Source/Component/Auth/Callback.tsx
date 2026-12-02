"use client";

import { useAuth0 } from "@auth0/auth0-react";

import { useEffect } from "react";

import Auth0ProviderWrapper, {
	TenantConfigured,
} from "../Provider/Auth0Provider";

import { TakeReturn } from "../../Library/Session/Destination";

import Unconfigured from "./Unconfigured";

import { WriteWorkerSession } from "../../Library/Session/Write";

/**
 * The callback's React half: wait for the SPA SDK to settle the exchange, hand
 * the access token to the worker that guards `/Dashboard`, then go back to the
 * page the reader came from.
 *
 * The token never becomes the site's own cookie here. Auth0's SDK keeps the
 * browser session on this route, and a second copy of "who is signed in" is a
 * second answer to the question the gate asks - so the worker gets the row and
 * the SDK keeps the session. Both mechanisms are `Library/Session/Write`'s:
 * `WriteWorkerSession` is the one implementation of the `Auth:Write` /
 * `Auth:Written` hand-off, which this file and `Auth/Gate` each used to type in
 * full.
 *
 * The return destination is `Library/Session/Destination`'s too. The check it
 * performs - the candidate parsed against this origin, `//host` and `/\host`
 * refused, the answer a normalized local path - is the same contract the worker
 * applies to `?next=`, and it was typed here and missing in `Auth/Gate`.
 */
const Handler = () => {
	const { isLoading, isAuthenticated, error, getAccessTokenSilently, user } =
		useAuth0();

	useEffect(() => {
		if (isLoading) return;

		const LoadingState = document.getElementById("LoadingState");

		const ErrorState = document.getElementById("ErrorState");

		const ErrorMessage = document.getElementById("ErrorMessage");

		if (error) {
			LoadingState?.classList.add("hidden");

			ErrorState?.classList.remove("hidden");

			if (ErrorMessage) ErrorMessage.textContent = error.message;

			return;
		}

		if (isAuthenticated) {
			(async () => {
				try {
					const Token = await getAccessTokenSilently();

					if (Token) await WriteWorkerSession(Token, user?.sub ?? "");
				} catch {
					// proceed even if SW sync fails
				}

				window.location.replace(TakeReturn("/Dashboard"));
			})();
		}
	}, [isLoading, isAuthenticated, error]);

	return null;
};

export default ({
	Domain,
	ClientIdentifier,
}: {
	Domain?: string;

	ClientIdentifier?: string;
} = {}) => (
	<Auth0ProviderWrapper
		Domain={Domain}
		ClientIdentifier={ClientIdentifier}
		Children={
			TenantConfigured(Domain, ClientIdentifier) ? (
				<Handler />
			) : (
				<Unconfigured
					Sentence="This build carries no identity provider, so the hand-off this page completes has nothing to complete. Signing in is unavailable until one is configured."
					Action={<a href="/Account/SignIn">Back to sign in</a>}
				/>
			)
		}
	/>
);

"use client";

import { useAuth0 } from "@auth0/auth0-react";

import { useEffect } from "react";

import Auth0ProviderWrapper, {
	TenantConfigured,
} from "../Provider/Auth0Provider";

import { TakeReturn } from "../../Library/Session/Destination";

import Unconfigured from "./Unconfigured";

import { WriteWorkerSession } from "../../Library/Session/Write";

import type { SessionReceipt } from "../../Library/Session/Write";

/** The states the page prints. `RefusedState` is the receipt's refusal arm. */
const States = [
	"LoadingState",
	"SuccessState",
	"PendingState",
	"RefusedState",
	"UnavailableState",
	"ErrorState",
] as const;

/**
 * Reveal one of the page's states.
 *
 * The page owns the markup and its inline script owns the `?token=` arm; this
 * island owns the PKCE arm and reveals the same states through the same ids.
 * `flex` travels with `hidden` because `SuccessState` is the one state laid out
 * as a column.
 */
const Reveal = (Identifier: string): void => {
	for (const Name of States) {
		const Element = document.getElementById(Name);

		if (!Element) continue;

		const Shown = Name === Identifier;

		Element.classList.toggle("hidden", !Shown);

		Element.classList.toggle("flex", Shown && Name === "SuccessState");
	}
};

/** Reveal the failure state on the arm the callback can actually name. */
const RevealFailure = (Arm: string): void => {
	Reveal("ErrorState");

	document
		.querySelectorAll<HTMLElement>("[data-failure]")
		.forEach((Element) => {
			Element.hidden = Element.dataset.failure !== Arm;
		});
};

/**
 * The callback's React half: wait for the SPA SDK to settle the exchange, hand
 * the access token to the worker that guards `/Dashboard`, then go back to the
 * page the reader came from - or state the receipt the worker gave.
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
 *
 * ─── THE RECEIPT, NOT THE TIMER ─────────────────────────────────────────────
 * The page used to replace the address the moment the write was posted, so a
 * hand-off the worker never acknowledged still sent the reader to a gate that
 * would refuse them. Now:
 *
 *   written / unavailable   continue: the worker holds the row, or there is no
 *                           worker and therefore no gate to satisfy.
 *   pending                 the row may still land; the page prints the arm it
 *                           has and the reader takes the dashboard action.
 *   refused                 the worker that guards the dashboard said it does
 *                           not hold the row, so the page prints that instead
 *                           of bouncing the reader off the gate.
 *   no token                the provider is authenticated but handed this page
 *                           nothing to write; that is not a receipt, and the
 *                           page says so rather than opening a gate with no
 *                           row.
 */
const Handler = () => {
	const { isLoading, isAuthenticated, error, getAccessTokenSilently, user } =
		useAuth0();

	useEffect(() => {
		if (isLoading) return;

		if (error) {
			Reveal("ErrorState");

			const ErrorMessage = document.getElementById("ErrorMessage");

			if (ErrorMessage) ErrorMessage.textContent = error.message;

			return;
		}

		if (!isAuthenticated) return;

		let Current = true;

		void (async () => {
			let Receipt: SessionReceipt | "no-token";

			try {
				const Token = await getAccessTokenSilently();

				Receipt = Token
					? await WriteWorkerSession(Token, user?.sub ?? "")
					: "no-token";
			} catch {
				Receipt = "no-token";
			}

			if (!Current) return;

			if (Receipt === "written" || Receipt === "unavailable") {
				window.location.replace(TakeReturn("/Dashboard"));

				return;
			}

			if (Receipt === "pending") {
				Reveal("PendingState");

				return;
			}

			if (Receipt === "refused") {
				Reveal("RefusedState");

				return;
			}

			// No token: the exchange produced neither a session for this page
			// nor a reason of its own, which is the arm the page prints for it.
			RevealFailure("unknown");
		})();

		return () => {
			Current = false;
		};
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

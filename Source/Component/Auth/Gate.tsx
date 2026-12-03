"use client";

import { useAuth0 } from "@auth0/auth0-react";

import { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";

import { DynamicButton } from "../Dynamic/DynamicButton";

import { DynamicStateReport, StateLabel } from "../Dynamic/DynamicStateReport";

import { AuthReport } from "./Report";

import { SafeDestination } from "../../Library/Session/Destination";

import { Continues, WriteWorkerSession } from "../../Library/Session/Write";

import type { SessionReceipt } from "../../Library/Session/Write";

/** The `?next=` candidate, as the query carries it. */
const NextCandidate = (): string | null =>
	typeof window !== "undefined"
		? new URLSearchParams(window.location.search).get("next")
		: null;

/**
 * Auth0 redirect-based account gate.
 *
 * - "signin" route: triggers loginWithRedirect()
 * - "signup" route: shows the registration-closed report while registration
 *   is disabled
 * - If already authenticated: hands the provider's access token to the worker
 *   that guards `/Dashboard` and follows the receipt - the signed-in report
 *   with the two destinations that exist (Dashboard, Sign Out) when the row is
 *   written or no worker controls the page, and the hand-off's own report when
 *   the row is pending, refused, or the provider gave this page no token.
 *
 * This replaces custom email/password forms - Auth0 Universal Login
 * handles enabled Auth0 UI such as login, password reset, MFA, social, and SSO.
 *
 * Every branch below is a report, not a bare outcome: a status line saying
 * what this state is, one sentence saying what happened, and the one action
 * that is actually available from it. The page frame (header, /KICKER, h1,
 * supporting sentence, alternate action) belongs to the route's AuthShell -
 * this component renders inside that frame and owns no page chrome.
 */
export default ({
	Route,
	Connection,
	Organization,
}: {
	Route: "signin" | "signup";

	/** Auth0 enterprise connection name (e.g. "okta-acme" for Okta SSO) */
	Connection?: string;

	/** Auth0 organization ID (e.g. "org_abc123" for multi-tenant Okta) */
	Organization?: string;
}) => {
	const {
		isLoading: IsLoading,

		isAuthenticated: IsAuthenticated,

		error: Error,

		loginWithRedirect: Login,

		logout: Auth0Logout,

		user: User,

		getAccessTokenSilently: GetToken,
	} = useAuth0();

	const { t: T } = useTranslation("account");

	const RegistrationEnabled = false;

	// Build enterprise SSO params (Okta, SAML, Azure AD, etc.)
	const EnterpriseParams: Record<string, string> = {};

	if (Connection) EnterpriseParams["connection"] = Connection;

	if (Organization) EnterpriseParams["organization"] = Organization;

	// Check URL for enterprise hints: ?connection=okta-acme&organization=org_abc123
	const URLConnection =
		typeof window !== "undefined"
			? new URLSearchParams(window.location.search).get("connection")
			: null;

	const URLOrganization =
		typeof window !== "undefined"
			? new URLSearchParams(window.location.search).get("organization")
			: null;

	if (URLConnection) EnterpriseParams["connection"] = URLConnection;

	if (URLOrganization) EnterpriseParams["organization"] = URLOrganization;

	const LoginWithParams = (Extra?: Record<string, string>) =>
		Login({
			authorizationParams: {
				...EnterpriseParams,
				...Extra,
			},
		});

	const Signup = () => LoginWithParams({ screen_hint: "signup" });

	const Logout = () =>
		Auth0Logout({ logoutParams: { returnTo: window.location.origin } });

	/**
	 * What the hand-off answered, and the one state that is not a receipt.
	 *
	 * `null` is the write still running. A `SessionReceipt` is what the worker
	 * said. `"no-token"` is the identity provider not giving this page a token
	 * at all - a failure before the worker was asked, which is why it is not
	 * one of the receipt's four arms.
	 */
	const [Handoff, SetHandoff] = useState<SessionReceipt | "no-token" | null>(
		null,
	);

	/** Re-runs the hand-off when the reader asks for it. */
	const [Attempt, SetAttempt] = useState(0);

	// Sync the identity provider's session into the SW's CACHE_AUTH, then go
	// where the reader was going. The write and the destination are both the
	// site's, not this component's: `Library/Session/Write` posts the worker's
	// `Auth:Write` and settles the receipt, and `Library/Session/Destination`
	// decides whether `?next=` is a path on this origin.
	//
	// The navigation follows the receipt instead of a timer. `written` and
	// `unavailable` continue - the worker holds the row, or there is no worker
	// and therefore no gate to satisfy. `pending` and `refused` stay on this
	// report, because a navigation into a gate that is about to refuse the
	// reader is the bounce this page exists to avoid. The effect also stops at
	// `Error`: a provider that has already failed must not be re-entered by the
	// redirect effect below.
	useEffect(() => {
		if (IsLoading || Error || !IsAuthenticated) return;

		let Current = true;

		void (async () => {
			SetHandoff(null);

			let Answer: SessionReceipt | "no-token";

			try {
				const Token = await GetToken();

				Answer = Token
					? await WriteWorkerSession(Token, User?.sub ?? "")
					: "no-token";
			} catch {
				// The provider says the reader is signed in but handed this
				// page no token. Nothing was asked of the worker, so the page
				// says that rather than opening a gate with no row.
				Answer = "no-token";
			}

			if (!Current) return;

			SetHandoff(Answer);

			if (Answer !== "no-token" && Continues(Answer)) {
				window.location.replace(
					SafeDestination(NextCandidate(), "/Dashboard"),
				);
			}
		})();

		return () => {
			Current = false;
		};
	}, [IsLoading, IsAuthenticated, Error, Attempt]);

	// Auto-redirect to Auth0 Universal Login if not authenticated. The `Error`
	// guard is the loop-breaker: without it a provider error re-entered
	// `loginWithRedirect()` on the next render, which is a redirect loop the
	// reader cannot see the end of.
	useEffect(() => {
		if (IsLoading || IsAuthenticated || Error) return;

		if (Route === "signup" && !RegistrationEnabled) return;

		if (Route === "signup") {
			Signup();
		} else {
			LoginWithParams();
		}
	}, [IsLoading, IsAuthenticated, Error, Route]);

	if (Route === "signup" && !RegistrationEnabled) {
		return (
			<DynamicStateReport
				Label={T("auth.signUp.closedStatus", {
					defaultValue: StateLabel.Unavailable,
				})}
				Sentence={T("registrationComingSoon.description", {
					defaultValue:
						"Account creation is disabled while the portal flow is being finished. Existing sign-in remains available for configured accounts.",
				})}
				Action={
					<DynamicButton
						Content={{
							Text: T("registrationComingSoon.signIn", {
								defaultValue: "Sign In",
							}),
							Variant: "default",
							ClassName: "auth-shell__primary",
							Href: "/Account/SignIn",
						}}
					/>
				}
			/>
		);
	}

	if (IsLoading) {
		return (
			<DynamicStateReport
				Label={T("auth.signIn.checkingStatus", {
					defaultValue: StateLabel.Loading,
				})}
				Loading
				Sentence={T("loading", {
					defaultValue:
						"Reading the session from the identity provider. The account rows appear as soon as it answers.",
				})}
				Action={
					<a href="/" className="auth-shell__alternate">
						{T("auth.signIn.leave", {
							defaultValue: "Back to the editor",
						})}
					</a>
				}
			/>
		);
	}

	if (Error) {
		return (
			<DynamicStateReport
				Role="alert"
				Label={T("auth.signIn.failedStatus", {
					defaultValue: StateLabel.Interrupted,
				})}
				Sentence={
					<>
						{T("error", {
							defaultValue:
								"The identity provider did not return a session",
						})}
						{":"} {Error.message}
					</>
				}
				Action={
					<DynamicButton
						Content={{
							Text: T("tryAgain", {
								defaultValue: "RETRY",
							}),
							Variant: "default",
							ClassName: "auth-shell__primary",
						}}

						OnAction={() => Login()}
					/>
				}
			/>
		);
	}

	// ─── The hand-off's own states ──────────────────────────────────────────
	// These render inside the same auth card as the rest of the route, and
	// they carry the receipt as a fact rather than as prose: the arm the
	// worker answered, the destination the reader was going to, and the one
	// action that is actually available. `pending` and `refused` exist here
	// because they are the two answers a timer used to hide - the page
	// navigated as if the row had landed, and the gate disagreed afterwards.

	if (IsAuthenticated && Handoff === null) {
		return (
			<AuthReport
				State={StateLabel.Preparing}
				Title={T("auth.signIn.preparingTitle", {
					defaultValue: "Handing the session to the worker",
				})}
				Sentence={T("auth.signIn.preparingSentence", {
					defaultValue:
						"The identity provider has a session. This page is writing the row the dashboard's gate reads, and the worker's answer decides what happens next.",
				})}
				Glyph="loading"
			/>
		);
	}

	if (IsAuthenticated && Handoff === "pending") {
		return (
			<AuthReport
				State={StateLabel.Preparing}
				Title={T("auth.signIn.pendingTitle", {
					defaultValue: "The worker has not acknowledged the session",
				})}
				Sentence={T("auth.signIn.pendingSentence", {
					defaultValue:
						"You are signed in with the identity provider. The row the dashboard's gate reads was posted and has not been acknowledged, so the next page may ask you to sign in again.",
				})}
				Facts={[
					{ key: "RECEIPT:", value: "PENDING" },
					{
						key: "DESTINATION:",
						value: SafeDestination(NextCandidate(), "/Dashboard"),
						code: true,
					},
				]}
				Action={{
					label: T("auth.signIn.pendingAction", {
						defaultValue: "Open the dashboard",
					}),
					href: SafeDestination(NextCandidate(), "/Dashboard"),
				}}
			/>
		);
	}

	if (IsAuthenticated && (Handoff === "refused" || Handoff === "no-token")) {
		// `no-token` is not a receipt: the provider was never asked through a
		// token, so there is nothing the worker could have answered. Both arms
		// land here because both leave the reader signed in with no row.
		const Missing = Handoff === "no-token";

		return (
			<AuthReport
				Role="alert"
				State={StateLabel.Interrupted}
				Glyph="alert"
				Title={T("auth.signIn.handoffFailedTitle", {
					defaultValue: "The dashboard's session row was not written",
				})}
				Sentence={
					Missing
						? T("auth.signIn.handoffMissingSentence", {
								defaultValue:
									"The identity provider says this reader is signed in, but it did not hand this page an access token, so the worker was never asked.",
							})
						: T("auth.signIn.handoffRefusedSentence", {
								defaultValue:
									"You are signed in with the identity provider, but the worker that guards the dashboard refused the session row. Opening the dashboard would send you straight back here.",
							})
				}
				Facts={[
					{ key: "RECEIPT:", value: Missing ? "NONE" : "REFUSED" },
					{
						key: "CAUSE:",
						value: Missing ? "NO ACCESS TOKEN" : "WORKER CACHE",
					},
				]}
			>
				<DynamicButton
					Content={{
						Text: T("auth.signIn.retryHandoff", {
							defaultValue: "RETRY THE HAND-OFF",
						}),
						Variant: "default",
						ClassName: "auth-shell__primary",
					}}
					OnAction={() => SetAttempt((Count) => Count + 1)}
				/>

				<a href="/" className="auth-shell__alternate">
					{T("auth.signIn.leave", {
						defaultValue: "Back to the editor",
					})}
				</a>
			</AuthReport>
		);
	}

	if (IsAuthenticated && User) {
		const DisplayName =
			User.name && User.name !== User.email
				? User.name
				: User.nickname || User.email?.split("@")[0] || "User";

		return (
			<DynamicStateReport
				Label={T("auth.signIn.signedInStatus", {
					defaultValue: StateLabel.Active,
				})}
				Sentence={T("auth.signIn.signedInSentence", {
					defaultValue:
						"You are signed in. This page continues to your dashboard.",
				})}
				Action={
					<>
						<div className="auth-shell__identity">
							{User.picture && (
								<img
									src={User.picture}

									alt={User.name || "User avatar"}

									title={User.name || "User avatar"}

									width="64"
									height="64"
									className="auth-shell__avatar"
								/>
							)}

							<p className="auth-shell__note">{DisplayName}</p>

							<p className="auth-shell__note">{User.email}</p>

							{User.email_verified === false && (
								<p className="auth-shell__note">
									{T("emailNotVerified", {
										defaultValue:
											"Email not verified. Check your inbox.",
									})}
								</p>
							)}
						</div>

						<DynamicButton
							Content={{
								Text: T("dashboard", {
									defaultValue: "Go to Dashboard",
								}),
								Variant: "default",
								ClassName: "auth-shell__primary",
								Href: "/Dashboard",
							}}
						/>

						<button
							type="button"
							className="auth-shell__alternate"
							onClick={Logout}
						>
							{T("logout", {
								defaultValue: "Sign Out",
							})}
						</button>
					</>
				}
			/>
		);
	}

	// Not authenticated, not loading - redirect is in progress
	return (
		<DynamicStateReport
			Label={T("auth.signIn.redirectingStatus", {
				defaultValue: StateLabel.Loading,
			})}
			Loading
			Sentence={T("redirecting", {
				defaultValue:
					"The sign-in page opens next. This route has no session to show, and the identity provider is the only place one is written.",
			})}
			Action={
				<a href="/" className="auth-shell__alternate">
					{T("auth.signIn.leave", {
						defaultValue: "Back to the editor",
					})}
				</a>
			}
		/>
	);
};

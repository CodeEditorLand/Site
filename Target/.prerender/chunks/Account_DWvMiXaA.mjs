import { n as TenantConfigured, t as Auth0Provider_default } from "./Auth0Provider_NMyMfdPx.mjs";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { t as DynamicButton } from "./DynamicButton_Ai56IFKW.mjs";
import { n as StateLabel, t as DynamicStateReport } from "./DynamicStateReport_BZxA1TtL.mjs";
import { t as AuthReport } from "./Report_R1ixKcTH.mjs";
import { n as SafeDestination } from "./Destination_BHjAjez6.mjs";
import { r as WriteWorkerSession, t as Continues } from "./Write_CebKngj7.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { t as Unconfigured_default } from "./Unconfigured_CGnKKe-J.mjs";
// Source/Component/Auth/Gate.tsx
/** The `?next=` candidate, as the query carries it. */
var NextCandidate = () => typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("next") : null;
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
var Gate_default = ({ Route, Connection, Organization }) => {
	const { isLoading: IsLoading, isAuthenticated: IsAuthenticated, error: Error, loginWithRedirect: Login, logout: Auth0Logout, user: User, getAccessTokenSilently: GetToken } = useAuth0();
	const { t: T } = useTranslation("account");
	const EnterpriseParams = {};
	if (Connection) EnterpriseParams["connection"] = Connection;
	if (Organization) EnterpriseParams["organization"] = Organization;
	const URLConnection = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("connection") : null;
	const URLOrganization = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("organization") : null;
	if (URLConnection) EnterpriseParams["connection"] = URLConnection;
	if (URLOrganization) EnterpriseParams["organization"] = URLOrganization;
	const LoginWithParams = (Extra) => Login({ authorizationParams: {
		...EnterpriseParams,
		...Extra
	} });
	const Signup = () => LoginWithParams({ screen_hint: "signup" });
	const Logout = () => Auth0Logout({ logoutParams: { returnTo: window.location.origin } });
	/**
	* What the hand-off answered, and the one state that is not a receipt.
	*
	* `null` is the write still running. A `SessionReceipt` is what the worker
	* said. `"no-token"` is the identity provider not giving this page a token
	* at all - a failure before the worker was asked, which is why it is not
	* one of the receipt's four arms.
	*/
	const [Handoff, SetHandoff] = useState(null);
	/** Re-runs the hand-off when the reader asks for it. */
	const [Attempt, SetAttempt] = useState(0);
	useEffect(() => {
		if (IsLoading || Error || !IsAuthenticated) return;
		let Current = true;
		(async () => {
			SetHandoff(null);
			let Answer;
			try {
				const Token = await GetToken();
				Answer = Token ? await WriteWorkerSession(Token, User?.sub ?? "") : "no-token";
			} catch {
				Answer = "no-token";
			}
			if (!Current) return;
			SetHandoff(Answer);
			if (Answer !== "no-token" && Continues(Answer)) window.location.replace(SafeDestination(NextCandidate(), "/Dashboard"));
		})();
		return () => {
			Current = false;
		};
	}, [
		IsLoading,
		IsAuthenticated,
		Error,
		Attempt
	]);
	useEffect(() => {
		if (IsLoading || IsAuthenticated || Error) return;
		if (Route === "signup") return;
		if (Route === "signup") Signup();
		else LoginWithParams();
	}, [
		IsLoading,
		IsAuthenticated,
		Error,
		Route
	]);
	if (Route === "signup") return /* @__PURE__ */ jsx(DynamicStateReport, {
		Label: T("auth.signUp.closedStatus", { defaultValue: StateLabel.Unavailable }),
		Sentence: T("registrationComingSoon.description", { defaultValue: "Account creation is disabled while the portal flow is being finished. Existing sign-in remains available for configured accounts." }),
		Action: /* @__PURE__ */ jsx(DynamicButton, { Content: {
			Text: T("registrationComingSoon.signIn", { defaultValue: "Sign In" }),
			Variant: "default",
			ClassName: "auth-shell__primary",
			Href: "/Account/SignIn"
		} })
	});
	if (IsLoading) return /* @__PURE__ */ jsx(DynamicStateReport, {
		Label: T("auth.signIn.checkingStatus", { defaultValue: StateLabel.Loading }),
		Loading: true,
		Sentence: T("loading", { defaultValue: "Reading the session from the identity provider. The account rows appear as soon as it answers." }),
		Action: /* @__PURE__ */ jsx("a", {
			href: "/",
			className: "auth-shell__alternate",
			children: T("auth.signIn.leave", { defaultValue: "Back to the editor" })
		})
	});
	if (Error) return /* @__PURE__ */ jsx(DynamicStateReport, {
		Role: "alert",
		Label: T("auth.signIn.failedStatus", { defaultValue: StateLabel.Interrupted }),
		Sentence: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			T("error", { defaultValue: "The identity provider did not return a session" }),
			":",
			" ",
			Error.message
		] }),
		Action: /* @__PURE__ */ jsx(DynamicButton, {
			Content: {
				Text: T("tryAgain", { defaultValue: "RETRY" }),
				Variant: "default",
				ClassName: "auth-shell__primary"
			},
			OnAction: () => Login()
		})
	});
	if (IsAuthenticated && Handoff === null) return /* @__PURE__ */ jsx(AuthReport, {
		State: StateLabel.Preparing,
		Title: T("auth.signIn.preparingTitle", { defaultValue: "Handing the session to the worker" }),
		Sentence: T("auth.signIn.preparingSentence", { defaultValue: "The identity provider has a session. This page is writing the row the dashboard's gate reads, and the worker's answer decides what happens next." }),
		Glyph: "loading"
	});
	if (IsAuthenticated && Handoff === "pending") return /* @__PURE__ */ jsx(AuthReport, {
		State: StateLabel.Preparing,
		Title: T("auth.signIn.pendingTitle", { defaultValue: "The worker has not acknowledged the session" }),
		Sentence: T("auth.signIn.pendingSentence", { defaultValue: "You are signed in with the identity provider. The row the dashboard's gate reads was posted and has not been acknowledged, so the next page may ask you to sign in again." }),
		Facts: [{
			key: "RECEIPT:",
			value: "PENDING"
		}, {
			key: "DESTINATION:",
			value: SafeDestination(NextCandidate(), "/Dashboard"),
			code: true
		}],
		Action: {
			label: T("auth.signIn.pendingAction", { defaultValue: "Open the dashboard" }),
			href: SafeDestination(NextCandidate(), "/Dashboard")
		}
	});
	if (IsAuthenticated && (Handoff === "refused" || Handoff === "no-token")) {
		const Missing = Handoff === "no-token";
		return /* @__PURE__ */ jsxs(AuthReport, {
			Role: "alert",
			State: StateLabel.Interrupted,
			Glyph: "alert",
			Title: T("auth.signIn.handoffFailedTitle", { defaultValue: "The dashboard's session row was not written" }),
			Sentence: Missing ? T("auth.signIn.handoffMissingSentence", { defaultValue: "The identity provider says this reader is signed in, but it did not hand this page an access token, so the worker was never asked." }) : T("auth.signIn.handoffRefusedSentence", { defaultValue: "You are signed in with the identity provider, but the worker that guards the dashboard refused the session row. Opening the dashboard would send you straight back here." }),
			Facts: [{
				key: "RECEIPT:",
				value: Missing ? "NONE" : "REFUSED"
			}, {
				key: "CAUSE:",
				value: Missing ? "NO ACCESS TOKEN" : "WORKER CACHE"
			}],
			children: [/* @__PURE__ */ jsx(DynamicButton, {
				Content: {
					Text: T("auth.signIn.retryHandoff", { defaultValue: "RETRY THE HAND-OFF" }),
					Variant: "default",
					ClassName: "auth-shell__primary"
				},
				OnAction: () => SetAttempt((Count) => Count + 1)
			}), /* @__PURE__ */ jsx("a", {
				href: "/",
				className: "auth-shell__alternate",
				children: T("auth.signIn.leave", { defaultValue: "Back to the editor" })
			})]
		});
	}
	if (IsAuthenticated && User) {
		const DisplayName = User.name && User.name !== User.email ? User.name : User.nickname || User.email?.split("@")[0] || "User";
		return /* @__PURE__ */ jsx(DynamicStateReport, {
			Label: T("auth.signIn.signedInStatus", { defaultValue: StateLabel.Active }),
			Sentence: T("auth.signIn.signedInSentence", { defaultValue: "You are signed in. This page continues to your dashboard." }),
			Action: /* @__PURE__ */ jsxs(Fragment$1, { children: [
				/* @__PURE__ */ jsxs("div", {
					className: "auth-shell__identity",
					children: [
						User.picture && /* @__PURE__ */ jsx("img", {
							src: User.picture,
							alt: User.name || "User avatar",
							title: User.name || "User avatar",
							width: "64",
							height: "64",
							className: "auth-shell__avatar"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "auth-shell__note",
							children: DisplayName
						}),
						/* @__PURE__ */ jsx("p", {
							className: "auth-shell__note",
							children: User.email
						}),
						User.email_verified === false && /* @__PURE__ */ jsx("p", {
							className: "auth-shell__note",
							children: T("emailNotVerified", { defaultValue: "Email not verified. Check your inbox." })
						})
					]
				}),
				/* @__PURE__ */ jsx(DynamicButton, { Content: {
					Text: T("dashboard", { defaultValue: "Go to Dashboard" }),
					Variant: "default",
					ClassName: "auth-shell__primary",
					Href: "/Dashboard"
				} }),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					className: "auth-shell__alternate",
					onClick: Logout,
					children: T("logout", { defaultValue: "Sign Out" })
				})
			] })
		});
	}
	return /* @__PURE__ */ jsx(DynamicStateReport, {
		Label: T("auth.signIn.redirectingStatus", { defaultValue: StateLabel.Loading }),
		Loading: true,
		Sentence: T("redirecting", { defaultValue: "The sign-in page opens next. This route has no session to show, and the identity provider is the only place one is written." }),
		Action: /* @__PURE__ */ jsx("a", {
			href: "/",
			className: "auth-shell__alternate",
			children: T("auth.signIn.leave", { defaultValue: "Back to the editor" })
		})
	});
};
// Source/Component/Auth/Account.tsx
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
var Account_default = ({ Route, Domain, ClientIdentifier, Connection, Organization }) => /* @__PURE__ */ jsx(Auth0Provider_default, {
	Children: TenantConfigured(Domain, ClientIdentifier) ? /* @__PURE__ */ jsx(Gate_default, {
		Route,
		...Connection ? { Connection } : {},
		...Organization ? { Organization } : {}
	}) : /* @__PURE__ */ jsx(Unconfigured_default, {}),
	...Domain ? { Domain } : {},
	...ClientIdentifier ? { ClientIdentifier } : {}
});
export { Account_default as t };

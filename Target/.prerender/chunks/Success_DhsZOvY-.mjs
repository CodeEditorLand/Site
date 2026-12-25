import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$AuthShell } from "./AuthShell_D48sh7v1.mjs";
import { r as AuthFrameFor } from "./Data_SQ1L1WC8.mjs";
import { Gt as renderScript, K as GetI18n, it as Row, lt as Header, q as LoadServerNamespace, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellPlate } from "./ShellPlate_2iwaiCTQ.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { n as $$SurfaceState } from "./SurfaceStatusLine_DGbvjqLY.mjs";
import { n as Auth0ClientIdentifier_default, t as Auth0Domain_default } from "./Auth0Domain_D9nOle6d.mjs";
// Source/Content/Layout/OAuth.ts
/** Resolve the route's failure copy through the page's translator. */
var OAuthResult = (T) => ({
	heading: T("oauth.failed", { defaultValue: "Sign-In Interrupted" }),
	next: {
		label: T("oauth.backToSignIn", { defaultValue: "SIGN IN AGAIN" }),
		href: "/Account/SignIn"
	},
	arms: {
		expired: {
			state: "INTERRUPTED",
			statement: T("oauth.errorExpired", { defaultValue: "The sign-in session expired before the provider returned." }),
			cause: T("oauth.failure.expired.cause", { defaultValue: "The state parameter in the callback no longer matches the session that started the sign-in: the window closed, or the attempt was started in a second tab." }),
			note: "STATE: NO MATCH"
		},
		provider: {
			state: "INTERRUPTED",
			statement: T("oauth.errorProvider", { defaultValue: "The provider returned an error instead of a code." }),
			cause: T("common.oauth.failure.provider.cause", { defaultValue: "The identity provider refused the request before it reached Land: a cancelled consent screen, a disabled connection, a tenant rule." }),
			note: "CODE: ABSENT"
		},
		absent: {
			state: "INTERRUPTED",
			statement: T("oauth.errorNoToken", { defaultValue: "The callback carried no token and no code." }),
			cause: T("common.oauth.failure.absent.cause", { defaultValue: "The address reached this page without the query string the exchange reads, so there was nothing to exchange." }),
			note: "QUERY: EMPTY"
		},
		unknown: {
			state: "INTERRUPTED",
			statement: T("oauth.errorGeneric", { defaultValue: "The exchange did not complete, and the provider named no reason." }),
			cause: T("common.oauth.failure.unknown.cause", { defaultValue: "The callback was read and produced neither a session nor an error parameter. The account is not at fault; the attempt can be repeated." }),
			note: "REASON: UNRECORDED"
		},
		unusable: {
			state: "INTERRUPTED",
			statement: T("oauth.errorUnusable", { defaultValue: "The callback carried a token, and that token is not a session." }),
			cause: T("oauth.failure.unusable.cause", { defaultValue: "Nothing was written. The token this callback carried has already expired, or it names no account to sign in to - so the page stopped before it stored a session that could not work, and took the credential out of the address." }),
			note: "TOKEN: UNUSABLE"
		}
	},
	fallback: "unknown"
});
// Source/pages/OAuth/Success.astro
var Success_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Success,
	file: () => $$file,
	url: () => $$url
});
var $$Success = createComponent(($$result, $$props, $$slots) => {
	LoadServerNamespace("account");
	const T = GetI18n();
	const Frame = AuthFrameFor("oauthSuccess", T);
	const MetaTitle = T("meta.oauth.success", { defaultValue: "Sign-In Result - Code Editor Land" });
	const MetaDescription = T("meta.oauth.successDescription", { defaultValue: "What the identity provider returned for this sign-in attempt, and what this page did with it." });
	const CompletingText = T("oauth.completing", { defaultValue: "The provider has returned you here. This page is reading what it sent - a code for the exchange, or a credential to hand over." });
	const SuccessTitle = T("oauth.success.title", { defaultValue: "Credential Received" });
	const SuccessHeld = T("oauth.success.redirect", { defaultValue: "The credential is in this browser's session cookie and storage row, and the worker that guards the dashboard acknowledged its own copy." });
	const SuccessValidity = T("oauth.success.validity", { defaultValue: "VALIDITY: THE API'S ANSWER" });
	const ExpiryKey = T("oauth.success.expiryKey", { defaultValue: "HELD FOR:" });
	const ExpiryWindow = T("oauth.success.expiryWindow", { defaultValue: "7 DAYS" });
	const GoToDashboardText = T("oauth.goToDashboard", { defaultValue: "OPEN THE DASHBOARD" });
	const Failure = OAuthResult(T);
	const FailureCodes = [
		"expired",
		"provider",
		"absent",
		"unknown",
		"unusable"
	];
	const LoadingWords = [Row("STATUS", "LOADING")];
	const SignedInWords = [Row("STATUS", T("account:auth.oauthSuccess.signedInStatus", { defaultValue: "STATUS: READY" }))];
	const PendingWords = [Row("STATUS", "PREPARING")];
	const RefusedWords = [Row("STATUS", "INTERRUPTED")];
	const UnavailableWords = [Row("STATUS", "UNAVAILABLE")];
	const ErrorWords = [Row("STATUS", "INTERRUPTED")];
	const PendingKnown = T("oauth.pending.known", { defaultValue: "The credential was handed to this browser and to the worker that guards the dashboard." });
	const PendingCause = T("oauth.pending.cause", { defaultValue: "The worker has not acknowledged the write. It may still land, and the action below opens the dashboard either way." });
	const UnavailableKnown = T("oauth.unavailable.known", { defaultValue: "The credential was written to this browser's cookie and storage row. No worker controls this page, so nothing acknowledged it." });
	const UnavailableCause = T("oauth.unavailable.cause", { defaultValue: "The worker's cache is written only by a controlling worker, and this page has none. The browser's own copy is what the dashboard will read." });
	const RefusedKnown = T("oauth.refused.known", { defaultValue: "The credential was written to this browser's cookie and storage row. The worker that guards the dashboard refused its own row." });
	const RefusedCause = T("oauth.refused.cause", { defaultValue: "The dashboard's gate reads that row, so opening the dashboard would send you back here. Nothing about the provider's exchange changed, and signing in again is the action that rewrites the row." });
	const SignInAgainText = T("oauth.backToSignIn", { defaultValue: "SIGN IN AGAIN" });
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"noIndex": true
	}, {
		"default": ($$result) => renderTemplate`
	
	
	${renderComponent($$result, "Callback", null, {
			"client:only": "react",
			"Domain": Auth0Domain_default,
			"ClientIdentifier": Auth0ClientIdentifier_default,
			"client:component-hydration": "only",
			"client:component-path": "/Source/Component/Auth/Callback.tsx",
			"client:component-export": "default"
		})}

	
	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# PLATE_03",
			"label": "THE EXCHANGE"
		}, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "AuthShell", $$AuthShell, {
			"Label": "Sign-in result",
			"Frame": Frame
		}, { "default": ($$result) => renderTemplate`
			${maybeRenderHead($$result)}<div id="LoadingState" class="flex flex-col items-center gap-4 p-8 text-center">
				${renderComponent($$result, "SurfaceState", $$SurfaceState, { "states": LoadingWords })}

				
				${renderComponent($$result, "ShellState", $$ShellState, {
			"surface": "bare",
			"kind": "loading",
			"index": "EXCHANGE / 00",
			"statement": CompletingText,
			"cause": T("layout.oauth.loading.cause", { defaultValue: "The callback's query string, read in the browser." }),
			"keys": [
				"CODE:",
				"STATE:",
				"SESSION:"
			]
		})}
			</div>

			<div id="SuccessState" class="hidden flex-col items-center gap-4 p-8 text-center">
				${renderComponent($$result, "SurfaceState", $$SurfaceState, { "states": SignedInWords })}

				<div class="flex h-12 w-12 items-center justify-center rounded-none border-2 border-[color:var(--Accent)] text-[color:var(--Accent)]">
					<svg aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="24">
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
				</div>

				<h3 class="type-heading">${SuccessTitle}</h3>

				<p class="text-card-foreground">${SuccessHeld}</p>

				
				<p class="type-meta">
					${ExpiryKey}${" "}
					<span id="SessionExpiry">${ExpiryWindow}</span>
				</p>

				<p class="type-meta">${SuccessValidity}</p>

				<a href="/Dashboard" id="DashboardFallback" class="StaccatoButton mt-2 inline-flex h-10 items-center justify-center bg-primary px-4 py-2 font-medium text-primary-fg transition-all hover:opacity-90 focus:outline-2 focus:outline-[var(--Primary)] focus:outline-offset-2">
					${GoToDashboardText}
					${" "}
					<span aria-hidden="true">&rarr;</span>
				</a>
			</div>

			<div id="PendingState" class="hidden p-8">
				${renderComponent($$result, "SurfaceState", $$SurfaceState, { "states": PendingWords })}

				${renderComponent($$result, "ShellState", $$ShellState, {
			"surface": "bare",
			"kind": "partial",
			"index": "RECEIPT / 01",
			"statement": PendingKnown,
			"cause": PendingCause,
			"rows": [{
				key: "ATTEMPTED:",
				value: "COOKIE, STORAGE, WORKER"
			}, {
				key: "RECEIPT:",
				value: "NONE"
			}],
			"next": {
				label: GoToDashboardText,
				href: "/Dashboard"
			}
		})}
			</div>

			<div id="RefusedState" class="hidden p-8">
				${renderComponent($$result, "SurfaceState", $$SurfaceState, { "states": RefusedWords })}

				${renderComponent($$result, "ShellState", $$ShellState, {
			"surface": "bare",
			"kind": "error",
			"index": "RECEIPT / 02",
			"statement": RefusedKnown,
			"cause": RefusedCause,
			"rows": [{
				key: "ATTEMPTED:",
				value: "COOKIE, STORAGE, WORKER"
			}, {
				key: "RECEIPT:",
				value: "REFUSED"
			}],
			"next": {
				label: SignInAgainText,
				href: "/Account/SignIn"
			}
		})}
			</div>

			<div id="UnavailableState" class="hidden p-8">
				${renderComponent($$result, "SurfaceState", $$SurfaceState, { "states": UnavailableWords })}

				${renderComponent($$result, "ShellState", $$ShellState, {
			"surface": "bare",
			"kind": "partial",
			"index": "RECEIPT / 03",
			"statement": UnavailableKnown,
			"cause": UnavailableCause,
			"rows": [{
				key: "ATTEMPTED:",
				value: "COOKIE, STORAGE"
			}, {
				key: "RECEIPT:",
				value: "UNAVAILABLE"
			}],
			"next": {
				label: GoToDashboardText,
				href: "/Dashboard"
			}
		})}
			</div>

			<div id="ErrorState" class="hidden p-8">
				${renderComponent($$result, "SurfaceState", $$SurfaceState, { "states": ErrorWords })}

				<h3 class="type-heading mt-4 mb-6">${Failure.heading}</h3>

				
				${FailureCodes.map((Code, Position) => renderTemplate`<div class="oauth-failure"${addAttribute(Code, "data-failure")} hidden>
						${renderComponent($$result, "ShellState", $$ShellState, {
			"surface": "bare",
			"kind": "error",
			"index": `FAILURE / ${String(Position + 1).padStart(2, "0")}`,
			"statement": Failure.arms[Code].statement,
			"cause": Failure.arms[Code].cause,
			"note": Failure.arms[Code].note,
			"rows": [
				{
					key: "ARM:",
					value: Code.toUpperCase()
				},
				{
					key: "EXCHANGE:",
					value: "/OAUTH/SUCCESS",
					code: true
				},
				{
					key: "SESSION:",
					value: "NOT WRITTEN"
				}
			],
			"next": Failure.next
		})}
					</div>`)}
			</div>
		` })}

		${renderComponent($$result, "ShellPlate", $$ShellPlate, {
			"index": "01",
			"figure": T("layout.oauth.plate.figure", { defaultValue: "THE CALLBACK ROUTE" }),
			"source": "AUTH0",
			"state": "READY",
			"proposition": T("layout.oauth.plate.proposition", { defaultValue: "The provider returns here with a code; the exchange runs in the browser and the card above is its receipt." }),
			"trace": {
				mark: "→",
				value: "/OAuth/Success",
				note: T("layout.oauth.plate.note", { defaultValue: "THE PROVIDER RETURNS HERE" })
			},
			"height": "clamp(11rem, 24vh, 17rem)"
		})}
	` })}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}

${renderScript($$result, "/Source/pages/OAuth/Success.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Source/pages/OAuth/Success.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/OAuth/Success.astro";
var $$url = "/OAuth/Success";
// \0virtual:astro:page:Source/pages/OAuth/Success@_@astro
var page = () => Success_exports;
export { page };

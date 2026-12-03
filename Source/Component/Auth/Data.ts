/**
 * The seven frames, as data.
 *
 * A page composes `AuthFrameFor(Surface, T)` and hands the result to
 * `AuthShell.astro`; no page retypes a kicker, a heading or an alternate
 * action inline. English copy lives both here (the `defaultValue`) and in
 * `Source/Library/I18n/Locale/En/Account.json` under `auth.*` - change both
 * or the JSON silently overrides the call site (BRIDGE 8.6).
 *
 * The kicker grammar is the site's own `/SECTION LABEL` form; the heading is
 * the surface name as a sentence, because a reader under stress reads a
 * sentence faster than a noun.
 *
 * The module is the single home of the frames: `Auth/Type.ts` carries their
 * contract (`AuthFrame`, `AuthSurface`, `AuthAction`) and every `auth.*` key in
 * the locale file is their copy, so a frame cannot be added in one place and
 * forgotten in the other.
 */
import type { TrailItem } from "../Route/Type.js";

import type { AuthFrame, AuthSurface, Translate } from "./Type.js";

const Frames: Record<AuthSurface, (T: Translate) => AuthFrame> = {
	account: (T) => ({
		kicker: T("auth.account.kicker", { defaultValue: "/ACCOUNT" }),
		heading: T("auth.account.heading", { defaultValue: "Your account" }),
		sentence: T("auth.account.sentence", {
			defaultValue:
				"Profile fields, session controls and the editor connection for this workspace.",
		}),
		action: {
			label: T("auth.account.action", {
				defaultValue: "Back to the editor",
			}),
			href: "/",
		},
	}),

	signIn: (T) => ({
		kicker: T("auth.signIn.kicker", { defaultValue: "/SIGN IN" }),
		heading: T("auth.signIn.heading", { defaultValue: "Sign in" }),
		sentence: T("auth.signIn.sentence", {
			defaultValue: "Sign in to your Land workspace.",
		}),
		/* No alternate action: registration is closed (`Auth/Gate`'s
		   `RegistrationEnabled` is false, and `/Account/SignUp` says so in its own
		   report), so a "Create an account" door here would advertise a route that
		   refuses. The trail names `/ACCOUNT`, whose rail lists the closed
		   registration with its `PREPARING` word: reachable, not advertised as
		   open. */
	}),

	signUp: (T) => ({
		kicker: T("auth.signUp.kicker", { defaultValue: "/CREATE ACCOUNT" }),
		heading: T("auth.signUp.heading", {
			defaultValue: "Create an account",
		}),
		sentence: T("auth.signUp.sentence", {
			defaultValue:
				"Account creation is not open yet while the portal flow is being finished.",
		}),
		/* No alternate action either: the page drops it, because the closed
		   report prints its own `Sign In` as the one way on, and a second door at
		   the secondary rank would be the same destination twice. A frame that
		   declared one would be a claim no route prints. */
	}),

	forgotPassword: (T) => ({
		kicker: T("auth.forgotPassword.kicker", {
			defaultValue: "/FORGOT PASSWORD",
		}),
		heading: T("auth.forgotPassword.heading", {
			defaultValue: "Reset your password",
		}),
		sentence: T("auth.forgotPassword.sentence", {
			defaultValue:
				"Enter your email and we'll send a secure reset link to your inbox.",
		}),
		action: {
			label: T("auth.forgotPassword.action", {
				defaultValue: "Back to sign in",
			}),
			href: "/Account/SignIn",
		},
	}),

	resetPassword: (T) => ({
		kicker: T("auth.resetPassword.kicker", {
			defaultValue: "/RESET PASSWORD",
		}),
		heading: T("auth.resetPassword.heading", {
			defaultValue: "Set a new password",
		}),
		sentence: T("auth.resetPassword.sentence", {
			defaultValue: "Enter your new password below.",
		}),
		action: {
			label: T("auth.resetPassword.action", {
				defaultValue: "Back to sign in",
			}),
			href: "/Account/SignIn",
		},
	}),

	oauthSuccess: (T) => ({
		kicker: T("auth.oauthSuccess.kicker", {
			defaultValue: "/OAUTH CALLBACK",
		}),
		heading: T("auth.oauthSuccess.heading", {
			defaultValue: "Sign-in result",
		}),
		sentence: T("auth.oauthSuccess.sentence", {
			defaultValue:
				"This page reports what the identity provider returned for your sign-in attempt.",
		}),
	}),

	verify: (T) => ({
		kicker: T("auth.verify.kicker", { defaultValue: "/VERIFY" }),
		heading: T("auth.verify.heading", {
			defaultValue: "Verify your email",
		}),
		sentence: T("auth.verify.sentence", {
			defaultValue:
				"Email verification protects the account and the workspace it can reach.",
		}),
		action: {
			label: T("auth.verify.action", { defaultValue: "Back to sign in" }),
			href: "/Account/SignIn",
		},
	}),
};

/** The frame for one surface. Total over `AuthSurface`, so no page branches. */
export const AuthFrameFor = (Surface: AuthSurface, T: Translate): AuthFrame =>
	Frames[Surface](T);

/**
 * The account index's breadcrumb: Home / Account.
 *
 * It named `/DASHBOARD` as the parent until this pass, and that is a hierarchy
 * the address does not have - `/Account` is a top-level route, not a child of
 * the workspace the reader may reach it from. The same correction the request
 * routes took (`/HOME /CONTACT /<TITLE>`, not `/HOME /DASHBOARD /<TITLE>`): a
 * trail is position, and the position `/Account` stands in is the site root.
 * The dashboard is still a destination - the rail lists it - but it is not the
 * account's parent.
 *
 * The shape is the Route surface's (`TrailItem`), because the row is the site's
 * one trail and not a second grammar: `Component/Route/Trail.astro` renders it
 * and prints each crumb as `/LABEL` (`DESIGN.md` §9 Q3). The labels stay
 * translated; the slash is added around the locale's word, never instead of it.
 */
export type AuthCrumb = TrailItem;

const HomeCrumb = (T: Translate): TrailItem => ({
	label: `/${T("breadcrumb.home", { defaultValue: "Home" }).toUpperCase()}`,

	href: "/",
});

const AccountCrumb = (T: Translate): TrailItem => ({
	label: `/${T("breadcrumb.account", {
		defaultValue: "Account",
	}).toUpperCase()}`,

	href: "/Account",
});

export const AccountCrumbs = (T: Translate): readonly TrailItem[] => [
	HomeCrumb(T),

	AccountCrumb(T),
];

/**
 * A credential route's trail: Home / Account / the surface's own name.
 *
 * The four operations under `/Account` printed no breadcrumb at all, so the
 * only way back to the account index from `/Account/SignIn` was the site's
 * header - the route named no parent. The last crumb is the frame's own kicker
 * (`/SIGN IN`), because that string is already the surface's name in the
 * site's grammar; typing a second label here would be a second spelling of the
 * one name.
 */
export const AuthCrumbs = (
	T: Translate,

	Kicker: string,
): readonly TrailItem[] => [HomeCrumb(T), AccountCrumb(T), { label: Kicker }];

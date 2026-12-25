// Source/Component/Auth/Data.ts
var Frames = {
	account: (T) => ({
		kicker: T("auth.account.kicker", { defaultValue: "/ACCOUNT" }),
		heading: T("auth.account.heading", { defaultValue: "Your account" }),
		sentence: T("auth.account.sentence", { defaultValue: "Profile fields, session controls and the editor connection for this workspace." }),
		action: {
			label: T("auth.account.action", { defaultValue: "Back to the editor" }),
			href: "/"
		}
	}),
	signIn: (T) => ({
		kicker: T("auth.signIn.kicker", { defaultValue: "/SIGN IN" }),
		heading: T("auth.signIn.heading", { defaultValue: "Sign in" }),
		sentence: T("auth.signIn.sentence", { defaultValue: "Sign in to your Land workspace." })
	}),
	signUp: (T) => ({
		kicker: T("auth.signUp.kicker", { defaultValue: "/CREATE ACCOUNT" }),
		heading: T("auth.signUp.heading", { defaultValue: "Create an account" }),
		sentence: T("auth.signUp.sentence", { defaultValue: "Account creation is not open yet while the portal flow is being finished." })
	}),
	forgotPassword: (T) => ({
		kicker: T("auth.forgotPassword.kicker", { defaultValue: "/FORGOT PASSWORD" }),
		heading: T("auth.forgotPassword.heading", { defaultValue: "Reset your password" }),
		sentence: T("auth.forgotPassword.sentence", { defaultValue: "Enter your email and we'll send a secure reset link to your inbox." }),
		action: {
			label: T("auth.forgotPassword.action", { defaultValue: "Back to sign in" }),
			href: "/Account/SignIn"
		}
	}),
	resetPassword: (T) => ({
		kicker: T("auth.resetPassword.kicker", { defaultValue: "/RESET PASSWORD" }),
		heading: T("auth.resetPassword.heading", { defaultValue: "Set a new password" }),
		sentence: T("auth.resetPassword.sentence", { defaultValue: "Enter your new password below." }),
		action: {
			label: T("auth.resetPassword.action", { defaultValue: "Back to sign in" }),
			href: "/Account/SignIn"
		}
	}),
	oauthSuccess: (T) => ({
		kicker: T("auth.oauthSuccess.kicker", { defaultValue: "/OAUTH CALLBACK" }),
		heading: T("auth.oauthSuccess.heading", { defaultValue: "Sign-in result" }),
		sentence: T("auth.oauthSuccess.sentence", { defaultValue: "This page reports what the identity provider returned for your sign-in attempt." })
	}),
	verify: (T) => ({
		kicker: T("auth.verify.kicker", { defaultValue: "/VERIFY" }),
		heading: T("auth.verify.heading", { defaultValue: "Verify your email" }),
		sentence: T("auth.verify.sentence", { defaultValue: "Email verification protects the account and the workspace it can reach." }),
		action: {
			label: T("auth.verify.action", { defaultValue: "Back to sign in" }),
			href: "/Account/SignIn"
		}
	})
};
/** The frame for one surface. Total over `AuthSurface`, so no page branches. */
var AuthFrameFor = (Surface, T) => Frames[Surface](T);
var HomeCrumb = (T) => ({
	label: `/${T("breadcrumb.home", { defaultValue: "Home" }).toUpperCase()}`,
	href: "/"
});
var AccountCrumb = (T) => ({
	label: `/${T("breadcrumb.account", { defaultValue: "Account" }).toUpperCase()}`,
	href: "/Account"
});
var AccountCrumbs = (T) => [HomeCrumb(T), AccountCrumb(T)];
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
var AuthCrumbs = (T, Kicker) => [
	HomeCrumb(T),
	AccountCrumb(T),
	{ label: Kicker }
];
export { AuthCrumbs as n, AuthFrameFor as r, AccountCrumbs as t };

import { _t as DropdownMenuTrigger, dt as DropdownMenuContent, ft as DropdownMenuItem, lt as Header, pt as DropdownMenuSeparator, ut as DropdownMenu } from "./Base_CTcmA8IC.mjs";
import { t as ForgetLegacyUser } from "./Legacy_C2DBfyC4.mjs";
import { n as TenantConfigured, t as Auth0Provider_default } from "./Auth0Provider_NMyMfdPx.mjs";
import { a as Skeleton, i as AvatarImage, n as AvatarFallback, t as Avatar } from "./Avatar_DFBjvRFk.mjs";
import { useTranslation } from "react-i18next";
import { jsx, jsxs } from "react/jsx-runtime";
import { useAuth0 } from "@auth0/auth0-react";
// Source/Library/Session/Clear.ts
/**
* Clear - the one place this site ends a session.
*
* ─── WHY THIS FILE EXISTS ────────────────────────────────────────────────────
* Ending a session was typed in three files, and each one cleared a different
* subset of it:
*
*   `Component/Auth/Profile.tsx`     worker row + `session_token` +
*                                    `current_user` + the `session` cookie
*   `Component/Dashboard/User.tsx`   the same three parts, verbatim
*   `Library/WorkerClient.ts`        worker row + `session_token` + the cookie,
*                                    and left `current_user` behind
*
* A session is one fact - the worker's row, the storage row, the cookie - so it
* has one clear, and a surface calls it. The third copy is why this module also
* carries the legacy row: `WorkerClient.Logout` signed a reader out of the
* worker and left `current_user` in storage, so `/Verify` could prefill an
* address the reader had already ended. Clearing all three parts everywhere is
* the point, not a side effect.
*
* ─── WHAT IS DELIBERATELY NOT HERE ───────────────────────────────────────────
* The identity provider's own logout. `Auth0Logout` is the SDK's, it navigates
* away, and it belongs to the surface that called it - this module clears what
* the SITE wrote, then the caller ends the provider's session.
*
* `Library/WorkerClient`'s hand-off is `Session/Write`'s now, and it drops the
* receipt on purpose - the API client has no surface to report on. Clearing
* does not wait for the worker's `Auth:Cleared` either: the worker orders a
* clear against every write it has received, so the row is gone before the
* next navigation asks for it.
*
* Nothing here throws. A browser with no worker, no storage or no cookie is a
* browser that still has to render the page it just landed on.
*/
/** Post the worker's `Auth:Clear`, so its gate stops letting the next navigation through. */
var ClearWorker = () => {
	try {
		if (typeof navigator === "undefined" || !navigator.serviceWorker?.controller) return;
		navigator.serviceWorker.controller.postMessage({ Type: "Auth:Clear" });
	} catch {}
};
/** Remove what the browser holds: the storage row and the `session` cookie. */
var ClearBrowser = () => {
	try {
		localStorage.removeItem("session_token");
		ForgetLegacyUser();
		document.cookie = "session=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
	} catch {}
};
/** End the session: the worker's row first, then the browser's. */
var ClearSession = () => {
	ClearWorker();
	ClearBrowser();
};
// Source/Library/Theme/ThemeImage.tsx
/**
* ThemeImage - Daylight Field Record (single theme).
*
* A plain <img>: no <picture>, no media query, no OS-based switching. Every
* surface is light (creme canvas, white cards), so the src is always the
* LIGHT variant - the dark glyph.
*
* Convention:
*   Light: /Image/Foo.svg or /Asset/Foo.svg
*   (/Dark/Image/ and /Asset/Dark/ must never be referenced)
*/
function ThemeImage({ src, alt = "", width, height, className, ...props }) {
	return /* @__PURE__ */ jsx("img", {
		src,
		alt,
		width,
		height,
		className,
		...props
	});
}
// Source/Component/Auth/Status.tsx
/**
* Auth0-aware status display for header/nav.
* Shows user avatar + dropdown when authenticated, Sign In button when not.
*
* Loading state: skeleton matching avatar size (no layout shift).
* Authenticated state: Radix Avatar (picture + initials fallback)
* with Radix DropdownMenu - Dashboard, Account, Sign Out items.
* Unauthenticated state: Sign In link button.
*/
var Status_default = ({ SignInHref = "/Account/SignIn", DashboardHref = "/Dashboard", AccountHref = "/Account" }) => {
	const { isLoading: IsLoading, isAuthenticated: IsAuthenticated, user: User, logout: Auth0Logout } = useAuth0();
	const { t: T } = useTranslation("header");
	if (IsLoading) return /* @__PURE__ */ jsx(Skeleton, {
		className: "h-7 w-7",
		"aria-label": T("actions.loading", { defaultValue: "Reading the session" })
	});
	if (!IsAuthenticated || !User) return /* @__PURE__ */ jsx("a", {
		href: SignInHref,
		className: "text-foreground inline-flex items-center font-medium hover:underline",
		"aria-label": T("actions.signIn", { defaultValue: "Sign In" }),
		children: T("actions.signIn", { defaultValue: "Sign In" })
	});
	const DisplayName = User.name && User.name !== User.email ? User.name : User.nickname || User.email?.split("@")[0] || "User";
	const Initials = DisplayName.slice(0, 2).toUpperCase();
	const Logout = () => Auth0Logout({ logoutParams: { returnTo: window.location.origin } });
	return /* @__PURE__ */ jsxs(DropdownMenu, {
		modal: false,
		children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "flat focus-visible:ring-ring flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden",
				"aria-label": T("user.avatarAlt", { defaultValue: "User menu" }),
				children: /* @__PURE__ */ jsxs(Avatar, {
					className: "h-7 w-7",
					children: [/* @__PURE__ */ jsx(AvatarImage, {
						src: User.picture,
						alt: T("user.avatarAlt", {
							defaultValue: "{{name}} avatar",
							name: DisplayName
						})
					}), /* @__PURE__ */ jsx(AvatarFallback, {
						className: "",
						children: Initials
					})]
				})
			})
		}), /* @__PURE__ */ jsxs(DropdownMenuContent, {
			align: "end",
			head: {
				Name: "ACCOUNT",
				Count: 3
			},
			children: [
				/* @__PURE__ */ jsx(DropdownMenuItem, {
					asChild: true,
					mark: "/",
					children: /* @__PURE__ */ jsx("a", {
						href: DashboardHref,
						"aria-label": T("user.menu.dashboard", { defaultValue: "Dashboard" }),
						children: T("user.menu.dashboard", { defaultValue: "Dashboard" })
					})
				}),
				/* @__PURE__ */ jsx(DropdownMenuItem, {
					asChild: true,
					mark: "/",
					children: /* @__PURE__ */ jsx("a", {
						href: AccountHref,
						"aria-label": T("user.menu.account", { defaultValue: "Account" }),
						children: T("user.menu.account", { defaultValue: "Account" })
					})
				}),
				/* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
				/* @__PURE__ */ jsx(DropdownMenuItem, {
					variant: "destructive",
					onClick: Logout,
					"aria-label": T("user.menu.signOut", { defaultValue: "Sign Out" }),
					children: T("user.menu.signOut", { defaultValue: "Sign Out" })
				})
			]
		})]
	});
};
// Source/Component/Auth/Banner.tsx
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
var Banner_default = ({ Domain, ClientIdentifier, Content }) => /* @__PURE__ */ jsx(Auth0Provider_default, {
	Children: TenantConfigured(Domain, ClientIdentifier) ? /* @__PURE__ */ jsx(HeaderWithAuth, { ...Content ? { Content } : {} }) : /* @__PURE__ */ jsx(Header, {
		Mode: "functional",
		...Content ? { Content } : {}
	}),
	...Domain ? { Domain } : {},
	...ClientIdentifier ? { ClientIdentifier } : {}
});
var HeaderWithAuth = ({ Content }) => /* @__PURE__ */ jsx(Header, {
	...Content ? { Content } : {},
	AuthSlot: /* @__PURE__ */ jsx(Status_default, {}),
	Mode: "functional"
});
export { ThemeImage as n, ClearSession as r, Banner_default as t };

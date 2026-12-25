"use client";

import { useAuth0 } from "@auth0/auth0-react";

import { useTranslation } from "react-i18next";

import { Avatar, AvatarFallback, AvatarImage } from "../UI/Avatar";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "../UI/DropdownMenu";

import { Skeleton } from "../UI/Skeleton";

/**
 * Auth0-aware status display for header/nav.
 * Shows user avatar + dropdown when authenticated, Sign In button when not.
 *
 * Loading state: skeleton matching avatar size (no layout shift).
 * Authenticated state: Radix Avatar (picture + initials fallback)
 * with Radix DropdownMenu - Dashboard, Account, Sign Out items.
 * Unauthenticated state: Sign In link button.
 */
export default ({
	SignInHref = "/Account/SignIn",
	DashboardHref = "/Dashboard",
	AccountHref = "/Account",
}: {
	SignInHref?: string;

	DashboardHref?: string;

	AccountHref?: string;
}) => {
	const {
		isLoading: IsLoading,

		isAuthenticated: IsAuthenticated,

		user: User,

		logout: Auth0Logout,
	} = useAuth0();

	const { t: T } = useTranslation("header");

	if (IsLoading) {
		return (
			<Skeleton
				className="h-7 w-7"
				aria-label={T("actions.loading", {
					defaultValue: "Reading the session",
				})}
			/>
		);
	}

	if (!IsAuthenticated || !User) {
		return (
			<a
				href={SignInHref}
				className="text-foreground inline-flex items-center font-medium hover:underline"
				aria-label={T("actions.signIn", { defaultValue: "Sign In" })}
			>
				{/*
				 * Label only - no icon.
				 *
				 * The same header renders "Sign In" two ways: this slot on the
				 * auth pages (Dashboard, Account), and the static action on
				 * every other page (`Header.tsx`, `AuthSlot === undefined`).
				 * The static arm prints `HeaderActionLabel` and nothing else,
				 * so the inline LogIn glyph that used to sit here was the one
				 * page where the same words, pointing at the same href, wore a
				 * different shape - and a hand-written SVG at that, bypassing
				 * the icon registry in `DynamicButton.tsx`.
				 */}
				{T("actions.signIn", { defaultValue: "Sign In" })}
			</a>
		);
	}

	const DisplayName =
		User.name && User.name !== User.email
			? User.name
			: User.nickname || User.email?.split("@")[0] || "User";

	const Initials = DisplayName.slice(0, 2).toUpperCase();

	const Logout = () =>
		Auth0Logout({ logoutParams: { returnTo: window.location.origin } });

	return (
		<DropdownMenu modal={false}>
			<DropdownMenuTrigger asChild>
				<button
					type="button"
					className="flat focus-visible:ring-ring flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden"
					aria-label={T("user.avatarAlt", {
						defaultValue: "User menu",
					})}
				>
					<Avatar className="h-7 w-7">
						<AvatarImage
							src={User.picture}
							alt={T("user.avatarAlt", {
								defaultValue: "{{name}} avatar",
								name: DisplayName,
							})}
						/>
						<AvatarFallback className="">{Initials}</AvatarFallback>
					</Avatar>
				</button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align="end"
				head={{ Name: "ACCOUNT", Count: 3 }}
			>
				<DropdownMenuItem asChild mark="/">
					<a
						href={DashboardHref}
						aria-label={T("user.menu.dashboard", {
							defaultValue: "Dashboard",
						})}
					>
						{T("user.menu.dashboard", {
							defaultValue: "Dashboard",
						})}
					</a>
				</DropdownMenuItem>
				<DropdownMenuItem asChild mark="/">
					<a
						href={AccountHref}
						aria-label={T("user.menu.account", {
							defaultValue: "Account",
						})}
					>
						{T("user.menu.account", { defaultValue: "Account" })}
					</a>
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					variant="destructive"
					onClick={Logout}
					aria-label={T("user.menu.signOut", {
						defaultValue: "Sign Out",
					})}
				>
					{T("user.menu.signOut", { defaultValue: "Sign Out" })}
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};

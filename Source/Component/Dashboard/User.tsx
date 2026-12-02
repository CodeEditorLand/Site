"use client";

import { useAuth0 } from "@auth0/auth0-react";

import { ThemeImage } from "@Library/Theme";

import {
	Building2,
	CircleCheck,
	Eye,
	EyeOff,
	TriangleAlert,
} from "lucide-react";

import { useEffect, useState, type ReactNode } from "react";

import { useTranslation } from "react-i18next";

import Auth0Provider, { TenantConfigured } from "../Provider/Auth0Provider";

import { Button } from "../UI/Button";

import { DynamicStateReport, StateLabel } from "../Dynamic/DynamicStateReport";

import Unconfigured from "../Auth/Unconfigured";

import { EnterpriseOf, ProviderOf } from "../../Library/Identity/Provider";

import { ClearSession } from "../../Library/Session/Clear";

import { LegacyUserOf, RememberLegacyUser } from "../../Library/Session/Legacy";

const Pii = ({
	children,
	visible,
}: {
	children: ReactNode;

	visible: boolean;
}) => (
	<span
		className="dashboard-user__value"
		data-concealed={visible ? undefined : ""}
	>
		<span className="dashboard-user__value-text">{children}</span>
		<span className="dashboard-user__value-word" aria-hidden="true">
			CONCEALED
		</span>
	</span>
);

/**
 * Auth0-aware dashboard user panel.
 * Reads Auth0 session state and populates the Account card
 * with email, username, member since, avatar, verified badge,
 * provider label, and sign out button.
 *
 * ─── WHY IT LIVES IN `Component/Dashboard/` ───────────────────────────────
 * The dashboard is its only reader, and the dashboard's domain already owns
 * its data (`Data.ts`), its types (`Type.ts`) and its privacy directory
 * (`PrivacyRequests.astro`). It was `Dynamic/DynamicDashboardUser` while the
 * domain had no home; `Dynamic/` is the schema bridge now, and a component
 * whose domain is taken belongs in the domain. Behaviour, props, class names
 * and hydration are unchanged by the move.
 *
 * ─── THE CONCEALED VALUE IS A STATE ──────────────────────────────────────
 * Personal data is hidden until the reader asks for it, and the concealment
 * used to be a pair of utility classes with no name - so no stylesheet could
 * state it, and paper printed whatever a blur does on paper. `Pii` prints the
 * state as `data-concealed` and carries the word `CONCEALED` beside the value;
 * `Dashboard/_User.scss` states both faces: blurred value on screen, word on
 * paper.
 *
 * Also bridges Auth0 claims into the legacy localStorage format
 * so any remaining legacy code can read `current_user`.
 *
 * Sign-out clears Auth0 session, posts Auth:Clear to ServiceWorker,
 * and removes legacy localStorage/cookie tokens.
 *
 * For Okta enterprise users, Auth0 normalizes claims:
 * - sub = "okta|<okta-user-id>"
 * - org_id (if orgs enabled)
 * - custom claims via Auth0 Actions/Rules
 */
export default ({
	Domain,
	ClientIdentifier,
}: {
	Domain?: string;

	ClientIdentifier?: string;
}) => (
	<Auth0Provider
		Children={
			TenantConfigured(Domain, ClientIdentifier) ? (
				<DashboardUserInner />
			) : (
				<Unconfigured />
			)
		}
		{...(Domain ? { Domain } : {})}
		{...(ClientIdentifier ? { ClientIdentifier } : {})}
	/>
);

/*
 * Ending a session is `Library/Session/Clear`'s - the worker's row, the
 * `session_token` storage row, the legacy `current_user` row and the `session`
 * cookie. This file and `Auth/Profile` used to type the same two helpers by
 * hand, verbatim.
 */

const DashboardUserInner = () => {
	const {
		isLoading: IsLoading,

		isAuthenticated: IsAuthenticated,

		user: User,

		error: AuthError,

		loginWithRedirect: Login,

		logout: Auth0Logout,
	} = useAuth0();

	const { t: T } = useTranslation("common");

	const [PIIVisible, SetPIIVisible] = useState(false);

	/* Bridge the provider's claims into the legacy `current_user` row for the
	   surfaces that have not moved yet. This ran in the render body, so it wrote
	   on every render - a side effect where there is no effect - and the shape it
	   built lived here rather than beside the row's other reader. */
	useEffect(() => {
		if (!IsAuthenticated || !User) return;

		RememberLegacyUser(
			LegacyUserOf(User, ProviderOf(User.sub)?.Key ?? "email"),
		);
	}, [IsAuthenticated, User]);

	const HandleSignOut = () => {
		ClearSession();

		Auth0Logout({ logoutParams: { returnTo: window.location.origin } });
	};

	if (IsLoading) {
		/* The baseline's panel-sized loading state: a centred avatar block over
		   four bars of descending width, inside the panel the account lands in.
		   The state's sentence and its Reload action stay under the skeleton so
		   the branch still says what it is waiting for. */
		return (
			<>
				<div className="space-y-3" aria-label="Loading account...">
					<div
						className="flat bg-mute mx-auto h-12 w-12"
						data-slot="skeleton"
					/>

					<div
						className="flat bg-mute h-4 w-full"
						data-slot="skeleton"
					/>

					<div
						className="flat bg-mute h-4 w-4/5"
						data-slot="skeleton"
					/>

					<div
						className="flat bg-mute h-4 w-3/5"
						data-slot="skeleton"
					/>

					<div
						className="flat bg-mute h-4 w-2/5"
						data-slot="skeleton"
					/>
				</div>

				<DynamicStateReport
					Label={StateLabel.Loading}
					Loading
					Sentence={T("account:dashboardPage.surface.state.loading", {
						defaultValue:
							"Reading your session from the identity provider. The account rows appear as soon as it answers.",
					})}
					Action={
						<button
							type="button"
							className="auth-shell__alternate"
							onClick={() => window.location.reload()}
						>
							{T("dashboard.reload", { defaultValue: "Reload" })}
						</button>
					}
				/>
			</>
		);
	}

	if (AuthError) {
		return (
			<DynamicStateReport
				Role="alert"
				Label={StateLabel.Interrupted}
				Sentence={
					<>
						{T("account:dashboardPage.surface.state.error", {
							defaultValue:
								"The identity provider did not answer, so no account rows can be shown. Reloading asks it again.",
						})}{" "}
						{T("dashboard.error", {
							defaultValue:
								"Could not load your account. Please refresh.",
						})}{" "}
						{AuthError.message}
					</>
				}
				Action={
					<Button
						variant="outline"
						size="sm"
						onClick={() => window.location.reload()}
					>
						{T("tryAgain", { defaultValue: "Try again" })}
					</Button>
				}
			/>
		);
	}

	if (!IsAuthenticated || !User) {
		return (
			<DynamicStateReport
				Label={StateLabel.SignInRequired}
				Sentence={T("account:dashboardPage.surface.state.signedOut", {
					defaultValue:
						"You are not signed in. Sign in to see your account.",
				})}
				Action={
					<button
						type="button"
						onClick={() => Login()}

						className="auth-shell__primary emphasis-expressive"
					>
						{T("dashboard.account.signInButton", {
							defaultValue: "Sign In",
						})}
					</button>
				}
			/>
		);
	}

	const DisplayName =
		User.name && User.name !== User.email
			? User.name
			: User.nickname || User.email?.split("@")[0] || "User";

	const MemberSince = User.updated_at
		? new Date(User.updated_at).toLocaleDateString("en-US", {
				year: "numeric",
				month: "long",
			})
		: "--";

	const Provider = ProviderOf(User.sub);

	const ProviderLabel = Provider?.Label ?? "Email";

	const ProviderIcon = Provider?.Icon ?? null;

	const IsEnterprise = EnterpriseOf(User.sub);

	const OrganizationName = (User as Record<string, unknown>)["org_name"] as
		string | undefined;

	const OrganizationIdentifier = (User as Record<string, unknown>)[
		"org_id"
	] as string | undefined;

	// A session with no identifying field is an empty record, not an account
	// row full of dashes: the ledger cannot say who this is, so the band says so
	// and offers the one action that re-requests the profile.
	const HasNoProfile = !User.email && !User.name && !User.nickname;

	return (
		<div className="space-y-3">
			{HasNoProfile ? (
				<DynamicStateReport
					Label={StateLabel.Empty}

					Sentence={T("account:dashboardPage.surface.state.noEmail", {
						defaultValue:
							"No email on this account. The provider did not return one.",
					})}

					Action={
						<button
							type="button"
							className="auth-shell__alternate"
							onClick={HandleSignOut}
						>
							{T("logout", { defaultValue: "Sign Out" })}
						</button>
					}
				/>
			) : null}

			{/* Privacy toggle */}
			<div className="flex justify-end">
				<button
					type="button"
					onClick={() => SetPIIVisible((v) => !v)}
					aria-label={
						PIIVisible ? "Hide personal data" : "Show personal data"
					}
					className="text-card-foreground transition-colors hover:text-card-foreground focus:outline-2 focus:outline-offset-2 focus:outline-[var(--Primary)]"
				>
					{PIIVisible ? (
						<EyeOff className="h-4 w-4" aria-hidden="true" />
					) : (
						<Eye className="h-4 w-4" aria-hidden="true" />
					)}
				</button>
			</div>

			{/* Avatar */}
			<div
				className={`flex justify-center pb-2 transition-all duration-200 ${PIIVisible ? "" : "blur-sm"}`}
			>
				{User.picture ? (
					<img
						src={User.picture}

						alt={`${DisplayName} avatar`}

						title={DisplayName}

						width="48"
						height="48"
						loading="lazy"
						className="flat h-12 w-12"
						onError={(Event) => {
							(Event.target as HTMLImageElement).style.display =
								"none";

							const Fallback = (Event.target as HTMLImageElement)
								.nextElementSibling as HTMLElement | null;

							if (Fallback) Fallback.style.display = "flex";
						}}
					/>
				) : null}
				<div
					className={`${User.picture ? "hidden" : "flex"} flat bg-mute h-12 w-12 items-center justify-center text-lg font-medium text-foreground`}
					aria-hidden="true"
				>
					<Pii visible={PIIVisible}>
						{DisplayName.slice(0, 1).toUpperCase()}
					</Pii>
				</div>
			</div>

			{/* The account's own facts: a ledger, not a second list of rows.
			    `record-ledger` is the published key/value surface, so the
			    island reuses it instead of retyping a definition list. */}
			<dl className="record-ledger record-ledger--1">
				<div className="record-ledger__row">
					<dt className="record-ledger__key">
						{T("dashboard.account.nameLabel", {
							defaultValue: "Name",
						})}
					</dt>
					<dd className="record-ledger__value">
						<Pii visible={PIIVisible}>{DisplayName}</Pii>
					</dd>
				</div>

				<div className="record-ledger__row">
					<dt className="record-ledger__key">
						{T("dashboard.account.emailLabel", {
							defaultValue: "Email",
						})}
					</dt>
					<dd className="record-ledger__value">
						<span className="flex flex-wrap items-center gap-1.5">
							{User.email ? (
								<Pii visible={PIIVisible}>{User.email}</Pii>
							) : (
								<span className="surface__state">
									{T(
										"account:dashboardPage.surface.state.noEmail",
										{
											defaultValue:
												"No email on this account. The provider did not return one.",
										},
									)}
								</span>
							)}
							{User.email_verified === true && (
								<span
									className="inline-flex items-center border border-green-200 bg-green-50 px-1.5 py-0 text-sm font-medium text-green-700"
									title={T(
										"dashboard.account.emailVerifiedTitle",
										{
											defaultValue: "Email verified",
										},
									)}
								>
									{T("dashboard.account.emailVerifiedBadge", {
										defaultValue: "Verified",
									})}{" "}
									<CircleCheck
										aria-hidden="true"
										className="text-grpc inline h-4 w-4 align-[-3px]"
									/>
								</span>
							)}
						</span>
					</dd>
				</div>

				<div className="record-ledger__row">
					<dt className="record-ledger__key">
						{/* The tier the provider files this session in - the row
						    `/Account`'s profile prints as `Portal Tier` and the
						    four `/Portal` files every session into. It read
						    `Plan` with `Free` or `Enterprise` until this pass:
						    a billing fact the project has never made (`/Account`'s
						    aside states `BILLING: NOT RECORDED` - "No tier is
						    priced yet") inferred from the provider's prefix. The
						    tier is what the prefix actually carries, and it is
						    `UNAVAILABLE` when there is no row to read, never a
						    guessed plan. */}
						{T("dashboard.account.tierLabel", {
							defaultValue: "Tier",
						})}
					</dt>
					<dd className="record-ledger__value">
						{Provider?.Tier ?? "UNAVAILABLE"}
					</dd>
				</div>

				<div className="record-ledger__row">
					<dt className="record-ledger__key">
						{T("dashboard.account.providerLabel", {
							defaultValue: "Provider",
						})}
					</dt>
					<dd className="record-ledger__value">
						<span className="flex items-center gap-1.5">
							{ProviderIcon && (
								<ThemeImage
									src={ProviderIcon}

									alt={ProviderLabel}

									width={14}

									height={14}

									className="h-3.5 w-3.5"
								/>
							)}
							<Pii visible={PIIVisible}>{ProviderLabel}</Pii>
						</span>
					</dd>
				</div>

				{IsEnterprise &&
					(OrganizationName || OrganizationIdentifier) && (
						<div className="record-ledger__row">
							<dt className="record-ledger__key">
								{T("dashboard.account.organizationLabel", {
									defaultValue: "Organization",
								})}
							</dt>
							<dd className="record-ledger__value">
								<Pii visible={PIIVisible}>
									{OrganizationName || OrganizationIdentifier}
								</Pii>
							</dd>
						</div>
					)}

				<div className="record-ledger__row">
					<dt className="record-ledger__key">
						{/* The value below is `User.updated_at`, and it was
						    labelled `Member Since` - a claim about the day the
						    account was created that the provider's update date
						    cannot support. `/Account`'s profile row prints the
						    same field as `Last Updated`; the two surfaces now
						    name one field one way. */}
						{T("dashboard.account.updatedLabel", {
							defaultValue: "Last Updated",
						})}
					</dt>
					<dd className="record-ledger__value">
						{User.updated_at ? (
							<Pii visible={PIIVisible}>{MemberSince}</Pii>
						) : (
							<span className="surface__state">
								{T(
									"account:dashboardPage.surface.state.noDate",
									{
										defaultValue:
											"Not recorded. The provider returned no update date for this account.",
									},
								)}
							</span>
						)}
					</dd>
				</div>
			</dl>

			{/* Enterprise SSO Banner */}
			{IsEnterprise && (
				<div className="mt-2 border border-green-200 bg-green-50 px-3 py-2 text-green-700">
					{T("dashboard.account.enterpriseSSO", {
						defaultValue: "Enterprise SSO active",
					})}{" "}
					<Building2
						aria-hidden="true"
						className="inline h-4 w-4 align-[-3px]"
					/>
				</div>
			)}

			{/* Email Not Verified Warning */}
			{User.email_verified === false && (
				<div className="mt-2 border border-yellow-200 bg-yellow-50 px-3 py-2 text-yellow-700">
					{T("dashboard.account.emailNotVerified", {
						defaultValue: "Email not verified. Check your inbox.",
					})}{" "}
					<TriangleAlert
						aria-hidden="true"
						className="inline h-4 w-4 align-[-3px]"
					/>
				</div>
			)}

			{/* Sign Out Button */}
			<p className="surface__state mt-3">
				{T("account:dashboardPage.surface.state.actions", {
					defaultValue:
						"Manage opens your account page. Sign Out ends the Auth0 session and clears the local token.",
				})}
			</p>
			<div className="mt-3 flex gap-2">
				<a
					href="/Account"
					className="StaccatoButton inline-flex flex-1 items-center justify-center bg-card px-3 py-1.5 font-medium transition-all hover:bg-secondary"
				>
					{T("dashboard.account.manageButton", {
						defaultValue: "Manage",
					})}
				</a>
				<button
					type="button"
					onClick={HandleSignOut}
					className="StaccatoButton inline-flex flex-1 items-center justify-center bg-card px-3 py-1.5 font-medium text-red-600 transition-all hover:bg-red-50"
				>
					{T("dashboard.account.signOutButton", {
						defaultValue: "Sign Out",
					})}
				</button>
			</div>
		</div>
	);
};

/**
 * Which provider a session came from, what it is called, its mark and the tier
 * `/Portal` files it in are `Library/Identity/Provider`'s one table. This file
 * answered that question five times over, and `Auth/Profile` answered it five
 * times again - with values that had already drifted from these.
 */

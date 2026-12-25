import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { n as ThemeImage, r as ClearSession, t as Banner_default } from "./Banner_CyXYd0Q7.mjs";
import { useAuth0 } from "@auth0/auth0-react";
import { Building2, CircleCheck, Eye, EyeOff, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { n as TenantConfigured, t as Auth0Provider_default } from "./Auth0Provider_NMyMfdPx.mjs";
import { Et as Padded, Gt as renderScript, Ht as Button, K as GetI18n, Kt as createAstro, Z as $$RecordLedger, it as Row, q as LoadServerNamespace, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { n as StateLabel, t as DynamicStateReport } from "./DynamicStateReport_BZxA1TtL.mjs";
import { t as Unconfigured_default } from "./Unconfigured_CGnKKe-J.mjs";
import { n as ProviderOf, t as EnterpriseOf } from "./Provider_Dhztq0mU.mjs";
import { i as RememberLegacyUser, n as LegacyUserOf } from "./Legacy_C2DBfyC4.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { a as Support, i as Rights, n as $$PrivacyRequests, o as $$SurfaceAbsent, r as Erase, t as $$SurfaceRegion } from "./SurfaceRegion_BpqrI5jf.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$SurfaceBadge } from "./SurfaceBadge_BBbgCnzM.mjs";
import { t as $$SurfaceHead } from "./SurfaceHead_ChPpSois.mjs";
import { t as $$ActionRail } from "./ActionRail_KiqMpmqY.mjs";
import { E as RichText, r as BuildProfileRows } from "./Data_D234zk6d.mjs";
import { a as Targets } from "./Manifest_fLOeze-U.mjs";
import { t as SurfaceLives } from "./Life_BQ93jaTL.mjs";
// Source/Component/Dashboard/User.tsx
var Pii = ({ children, visible }) => /* @__PURE__ */ jsxs("span", {
	className: "dashboard-user__value",
	"data-concealed": visible ? void 0 : "",
	children: [/* @__PURE__ */ jsx("span", {
		className: "dashboard-user__value-text",
		children
	}), /* @__PURE__ */ jsx("span", {
		className: "dashboard-user__value-word",
		"aria-hidden": "true",
		children: "CONCEALED"
	})]
});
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
var User_default = ({ Domain, ClientIdentifier }) => /* @__PURE__ */ jsx(Auth0Provider_default, {
	Children: TenantConfigured(Domain, ClientIdentifier) ? /* @__PURE__ */ jsx(DashboardUserInner, {}) : /* @__PURE__ */ jsx(Unconfigured_default, {}),
	...Domain ? { Domain } : {},
	...ClientIdentifier ? { ClientIdentifier } : {}
});
var DashboardUserInner = () => {
	const { isLoading: IsLoading, isAuthenticated: IsAuthenticated, user: User, error: AuthError, loginWithRedirect: Login, logout: Auth0Logout } = useAuth0();
	const { t: T } = useTranslation("common");
	const [PIIVisible, SetPIIVisible] = useState(false);
	useEffect(() => {
		if (!IsAuthenticated || !User) return;
		RememberLegacyUser(LegacyUserOf(User, ProviderOf(User.sub)?.Key ?? "email"));
	}, [IsAuthenticated, User]);
	const HandleSignOut = () => {
		ClearSession();
		Auth0Logout({ logoutParams: { returnTo: window.location.origin } });
	};
	if (IsLoading) return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("div", {
		className: "space-y-3",
		"aria-label": "Loading account...",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "flat bg-mute mx-auto h-12 w-12",
				"data-slot": "skeleton"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flat bg-mute h-4 w-full",
				"data-slot": "skeleton"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flat bg-mute h-4 w-4/5",
				"data-slot": "skeleton"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flat bg-mute h-4 w-3/5",
				"data-slot": "skeleton"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flat bg-mute h-4 w-2/5",
				"data-slot": "skeleton"
			})
		]
	}), /* @__PURE__ */ jsx(DynamicStateReport, {
		Label: StateLabel.Loading,
		Loading: true,
		Sentence: T("account:dashboardPage.surface.state.loading", { defaultValue: "Reading your session from the identity provider. The account rows appear as soon as it answers." }),
		Action: /* @__PURE__ */ jsx("button", {
			type: "button",
			className: "auth-shell__alternate",
			onClick: () => window.location.reload(),
			children: T("dashboard.reload", { defaultValue: "Reload" })
		})
	})] });
	if (AuthError) return /* @__PURE__ */ jsx(DynamicStateReport, {
		Role: "alert",
		Label: StateLabel.Interrupted,
		Sentence: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			T("account:dashboardPage.surface.state.error", { defaultValue: "The identity provider did not answer, so no account rows can be shown. Reloading asks it again." }),
			" ",
			T("dashboard.error", { defaultValue: "Could not load your account. Please refresh." }),
			" ",
			AuthError.message
		] }),
		Action: /* @__PURE__ */ jsx(Button, {
			variant: "outline",
			size: "sm",
			onClick: () => window.location.reload(),
			children: T("tryAgain", { defaultValue: "Try again" })
		})
	});
	if (!IsAuthenticated || !User) return /* @__PURE__ */ jsx(DynamicStateReport, {
		Label: StateLabel.SignInRequired,
		Sentence: T("account:dashboardPage.surface.state.signedOut", { defaultValue: "You are not signed in. Sign in to see your account." }),
		Action: /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => Login(),
			className: "auth-shell__primary emphasis-expressive",
			children: T("dashboard.account.signInButton", { defaultValue: "Sign In" })
		})
	});
	const DisplayName = User.name && User.name !== User.email ? User.name : User.nickname || User.email?.split("@")[0] || "User";
	const MemberSince = User.updated_at ? new Date(User.updated_at).toLocaleDateString("en-US", {
		year: "numeric",
		month: "long"
	}) : "--";
	const Provider = ProviderOf(User.sub);
	const ProviderLabel = Provider?.Label ?? "Email";
	const ProviderIcon = Provider?.Icon ?? null;
	const IsEnterprise = EnterpriseOf(User.sub);
	const OrganizationName = User["org_name"];
	const OrganizationIdentifier = User["org_id"];
	const HasNoProfile = !User.email && !User.name && !User.nickname;
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-3",
		children: [
			HasNoProfile ? /* @__PURE__ */ jsx(DynamicStateReport, {
				Label: StateLabel.Empty,
				Sentence: T("account:dashboardPage.surface.state.noEmail", { defaultValue: "No email on this account. The provider did not return one." }),
				Action: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "auth-shell__alternate",
					onClick: HandleSignOut,
					children: T("logout", { defaultValue: "Sign Out" })
				})
			}) : null,
			/* @__PURE__ */ jsx("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => SetPIIVisible((v) => !v),
					"aria-label": PIIVisible ? "Hide personal data" : "Show personal data",
					className: "text-card-foreground hover:text-card-foreground transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--Primary)]",
					children: PIIVisible ? /* @__PURE__ */ jsx(EyeOff, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ jsx(Eye, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					})
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: `flex justify-center pb-2 transition-all duration-200 ${PIIVisible ? "" : "blur-xs"}`,
				children: [User.picture ? /* @__PURE__ */ jsx("img", {
					src: User.picture,
					alt: `${DisplayName} avatar`,
					title: DisplayName,
					width: "48",
					height: "48",
					loading: "lazy",
					className: "flat h-12 w-12",
					onError: (Event) => {
						Event.target.style.display = "none";
						const Fallback = Event.target.nextElementSibling;
						if (Fallback) Fallback.style.display = "flex";
					}
				}) : null, /* @__PURE__ */ jsx("div", {
					className: `${User.picture ? "hidden" : "flex"} flat bg-mute text-foreground h-12 w-12 items-center justify-center text-lg font-medium`,
					"aria-hidden": "true",
					children: /* @__PURE__ */ jsx(Pii, {
						visible: PIIVisible,
						children: DisplayName.slice(0, 1).toUpperCase()
					})
				})]
			}),
			/* @__PURE__ */ jsxs("dl", {
				className: "record-ledger record-ledger--1",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "record-ledger__row",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "record-ledger__key",
							children: T("dashboard.account.nameLabel", { defaultValue: "Name" })
						}), /* @__PURE__ */ jsx("dd", {
							className: "record-ledger__value",
							children: /* @__PURE__ */ jsx(Pii, {
								visible: PIIVisible,
								children: DisplayName
							})
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "record-ledger__row",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "record-ledger__key",
							children: T("dashboard.account.emailLabel", { defaultValue: "Email" })
						}), /* @__PURE__ */ jsx("dd", {
							className: "record-ledger__value",
							children: /* @__PURE__ */ jsxs("span", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [User.email ? /* @__PURE__ */ jsx(Pii, {
									visible: PIIVisible,
									children: User.email
								}) : /* @__PURE__ */ jsx("span", {
									className: "surface__state",
									children: T("account:dashboardPage.surface.state.noEmail", { defaultValue: "No email on this account. The provider did not return one." })
								}), User.email_verified === true && /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center border border-green-200 bg-green-50 px-1.5 py-0 text-sm font-medium text-green-700",
									title: T("dashboard.account.emailVerifiedTitle", { defaultValue: "Email verified" }),
									children: [
										T("dashboard.account.emailVerifiedBadge", { defaultValue: "Verified" }),
										" ",
										/* @__PURE__ */ jsx(CircleCheck, {
											"aria-hidden": "true",
											className: "text-grpc inline h-4 w-4 align-[-3px]"
										})
									]
								})]
							})
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "record-ledger__row",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "record-ledger__key",
							children: T("dashboard.account.tierLabel", { defaultValue: "Tier" })
						}), /* @__PURE__ */ jsx("dd", {
							className: "record-ledger__value",
							children: Provider?.Tier ?? "UNAVAILABLE"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "record-ledger__row",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "record-ledger__key",
							children: T("dashboard.account.providerLabel", { defaultValue: "Provider" })
						}), /* @__PURE__ */ jsx("dd", {
							className: "record-ledger__value",
							children: /* @__PURE__ */ jsxs("span", {
								className: "flex items-center gap-1.5",
								children: [ProviderIcon && /* @__PURE__ */ jsx(ThemeImage, {
									src: ProviderIcon,
									alt: ProviderLabel,
									width: 14,
									height: 14,
									className: "h-3.5 w-3.5"
								}), /* @__PURE__ */ jsx(Pii, {
									visible: PIIVisible,
									children: ProviderLabel
								})]
							})
						})]
					}),
					IsEnterprise && (OrganizationName || OrganizationIdentifier) && /* @__PURE__ */ jsxs("div", {
						className: "record-ledger__row",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "record-ledger__key",
							children: T("dashboard.account.organizationLabel", { defaultValue: "Organization" })
						}), /* @__PURE__ */ jsx("dd", {
							className: "record-ledger__value",
							children: /* @__PURE__ */ jsx(Pii, {
								visible: PIIVisible,
								children: OrganizationName || OrganizationIdentifier
							})
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "record-ledger__row",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "record-ledger__key",
							children: T("dashboard.account.updatedLabel", { defaultValue: "Last Updated" })
						}), /* @__PURE__ */ jsx("dd", {
							className: "record-ledger__value",
							children: User.updated_at ? /* @__PURE__ */ jsx(Pii, {
								visible: PIIVisible,
								children: MemberSince
							}) : /* @__PURE__ */ jsx("span", {
								className: "surface__state",
								children: T("account:dashboardPage.surface.state.noDate", { defaultValue: "Not recorded. The provider returned no update date for this account." })
							})
						})]
					})
				]
			}),
			IsEnterprise && /* @__PURE__ */ jsxs("div", {
				className: "mt-2 border border-green-200 bg-green-50 px-3 py-2 text-green-700",
				children: [
					T("dashboard.account.enterpriseSSO", { defaultValue: "Enterprise SSO active" }),
					" ",
					/* @__PURE__ */ jsx(Building2, {
						"aria-hidden": "true",
						className: "inline h-4 w-4 align-[-3px]"
					})
				]
			}),
			User.email_verified === false && /* @__PURE__ */ jsxs("div", {
				className: "mt-2 border border-yellow-200 bg-yellow-50 px-3 py-2 text-yellow-700",
				children: [
					T("dashboard.account.emailNotVerified", { defaultValue: "Email not verified. Check your inbox." }),
					" ",
					/* @__PURE__ */ jsx(TriangleAlert, {
						"aria-hidden": "true",
						className: "inline h-4 w-4 align-[-3px]"
					})
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "surface__state mt-3",
				children: T("account:dashboardPage.surface.state.actions", { defaultValue: "Manage opens your account page. Sign Out ends the Auth0 session and clears the local token." })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-3 flex gap-2",
				children: [/* @__PURE__ */ jsx("a", {
					href: "/Account",
					className: "StaccatoButton bg-card hover:bg-secondary inline-flex flex-1 items-center justify-center px-3 py-1.5 font-medium transition-all",
					children: T("dashboard.account.manageButton", { defaultValue: "Manage" })
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: HandleSignOut,
					className: "StaccatoButton bg-card inline-flex flex-1 items-center justify-center px-3 py-1.5 font-medium text-red-600 transition-all hover:bg-red-50",
					children: T("dashboard.account.signOutButton", { defaultValue: "Sign Out" })
				})]
			})
		]
	});
};
/**
* Which provider a session came from, what it is called, its mark and the tier
* `/Portal` files it in are `Library/Identity/Provider`'s one table. This file
* answered that question five times over, and `Auth/Profile` answered it five
* times again - with values that had already drifted from these.
*/
// Source/Component/Dashboard/Scan.tsx
var SCAN_TIMEOUT = 3e3;
var DAEMON_ENDPOINT = [{
	Port: 7979,
	URL: "ws://localhost:7979"
}, {
	Port: 7878,
	URL: "ws://localhost:7878"
}];
var ProbeDaemon = (URL, Port, TimeoutMillisecond) => new Promise((Resolve) => {
	try {
		const Socket = new WebSocket(URL);
		const Timer = setTimeout(() => {
			Socket.close();
			Resolve(null);
		}, TimeoutMillisecond);
		Socket.onopen = () => {
			clearTimeout(Timer);
			Socket.send(JSON.stringify({ Type: "Version" }));
			const VersionTimer = setTimeout(() => {
				Socket.close();
				Resolve({
					Port,
					Version: "unknown"
				});
			}, 500);
			Socket.onmessage = (Event) => {
				clearTimeout(VersionTimer);
				try {
					const Data = JSON.parse(Event.data);
					Socket.close();
					Resolve({
						Port,
						Version: Data.Version || "unknown"
					});
				} catch {
					Socket.close();
					Resolve({
						Port,
						Version: "unknown"
					});
				}
			};
		};
		Socket.onerror = () => {
			clearTimeout(Timer);
			Socket.close();
			Resolve(null);
		};
	} catch {
		Resolve(null);
	}
});
var ScanAnimation = () => /* @__PURE__ */ jsxs("div", {
	className: "flex items-center gap-3",
	children: [/* @__PURE__ */ jsxs("div", {
		className: "flex gap-1",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "StaccatoDot flat inline-block h-2 w-2 animate-pulse bg-[var(--TierLocalFirst)]",
				style: { animationDelay: "0ms" }
			}),
			/* @__PURE__ */ jsx("span", {
				className: "StaccatoDot flat inline-block h-2 w-2 animate-pulse bg-[var(--TierLocalFirst)]",
				style: { animationDelay: "150ms" }
			}),
			/* @__PURE__ */ jsx("span", {
				className: "StaccatoDot flat inline-block h-2 w-2 animate-pulse bg-[var(--TierLocalFirst)]",
				style: { animationDelay: "300ms" }
			})
		]
	}), /* @__PURE__ */ jsx("span", {
		className: "text-card-foreground opacity-70",
		children: "Scanning for Air Daemon..."
	})]
});
var Scan_default = ({ Domain, ClientIdentifier }) => /* @__PURE__ */ jsx(LocalFirstScanInner, {});
var LocalFirstScanInner = () => {
	const { t: T } = useTranslation("common");
	const [Status, SetStatus] = useState("Scanning");
	const [DaemonDetail, SetDaemonDetail] = useState(null);
	const [ScanProgress, SetScanProgress] = useState(0);
	useEffect(() => {
		let Cancelled = false;
		const RunScan = async () => {
			SetStatus("Scanning");
			SetScanProgress(0);
			for (let Index = 0; Index < DAEMON_ENDPOINT.length; Index++) {
				if (Cancelled) return;
				const Endpoint = DAEMON_ENDPOINT[Index];
				if (!Endpoint) continue;
				SetScanProgress(Math.round((Index + 1) / DAEMON_ENDPOINT.length * 100));
				const Result = await ProbeDaemon(Endpoint.URL, Endpoint.Port, SCAN_TIMEOUT);
				if (Result && !Cancelled) {
					SetDaemonDetail(Result);
					SetStatus("Connected");
					return;
				}
			}
			if (!Cancelled) {
				SetScanProgress(100);
				SetStatus("NotFound");
			}
		};
		RunScan();
		return () => {
			Cancelled = true;
		};
	}, []);
	return /* @__PURE__ */ jsx("div", {
		className: "StaccatoCard StaccatoBorderShimmer bg-card p-6",
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-4",
			children: [/* @__PURE__ */ jsx(ThemeImage, {
				src: "/Asset/Logo/Glyph/Land.svg",
				alt: "Land",
				width: 48,
				height: 48
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "text-card-foreground font-medium",
								children: T("dashboard.localFirst.title", { defaultValue: "Air Daemon" })
							}),
							Status === "Scanning" && /* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center border border-[color:var(--TierLocalFirstMute)] bg-[var(--TierLocalFirstSurface)] px-2.5 py-0.5 font-medium text-[color:var(--TierLocalFirstFore)]",
								children: [
									T("dashboard.localFirst.scanning", { defaultValue: "Scanning" }),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "StaccatoDot flat h-1.5 w-1.5 animate-pulse bg-[var(--TierLocalFirst)]",
										"aria-hidden": "true"
									})
								]
							}),
							Status === "Connected" && /* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center border border-[color:var(--SpinegRPCMute)] bg-[var(--SpinegRPCSurface)] px-2.5 py-0.5 font-medium text-[color:var(--SpinegRPCFore)]",
								children: [
									T("dashboard.localFirst.connected", { defaultValue: "Connected" }),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "StaccatoDot flat h-1.5 w-1.5 bg-[var(--SpinegRPC)]",
										"aria-hidden": "true"
									})
								]
							}),
							Status === "NotFound" && /* @__PURE__ */ jsxs("span", {
								className: "bg-mute text-muted-foreground inline-flex items-center px-2.5 py-0.5 font-medium",
								children: [
									T("dashboard.localFirst.notFound", { defaultValue: "Not Detected" }),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "StaccatoDot flat h-1.5 w-1.5 bg-[var(--MuteForeground)]",
										"aria-hidden": "true"
									})
								]
							})
						]
					}),
					Status === "Scanning" && /* @__PURE__ */ jsxs("div", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ jsx(ScanAnimation, {}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-2 h-1 w-full overflow-hidden bg-[var(--Mute)]",
								children: /* @__PURE__ */ jsx("div", {
									className: "h-full bg-[var(--TierLocalFirst)] transition-all duration-500",
									style: { width: `${ScanProgress}%` }
								})
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-card-foreground mt-1 opacity-70",
								children: T("dashboard.localFirst.scanDescription", { defaultValue: "Checking ws://localhost:7979 and ws://localhost:7878" })
							})
						]
					}),
					Status === "Connected" && DaemonDetail && /* @__PURE__ */ jsxs("div", {
						className: "mt-3 space-y-2",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-[color:var(--SpinegRPCFore)]",
								children: T("dashboard.localFirst.connectedMessage", { defaultValue: "Connected to Air Daemon" })
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "text-card-foreground flex flex-wrap gap-3 opacity-70",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ jsx("span", {
											className: "font-medium",
											children: T("dashboard.localFirst.portLabel", { defaultValue: "Port" })
										}), /* @__PURE__ */ jsx("code", { children: DaemonDetail.Port })]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ jsx("span", {
											className: "font-medium",
											children: T("dashboard.localFirst.versionLabel", { defaultValue: "Version" })
										}), /* @__PURE__ */ jsx("code", { children: DaemonDetail.Version })]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ jsx("span", {
											className: "font-medium",
											children: T("dashboard.localFirst.protocolLabel", { defaultValue: "Protocol" })
										}), /* @__PURE__ */ jsx("code", { children: "WebSocket" })]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap gap-2 pt-1",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center border border-[color:var(--SpineIPCMute)] bg-[var(--SpineIPCSurface)] px-2 py-0.5 text-[color:var(--SpineIPCFore)]",
										children: [
											"Peer-to-peer design",
											" ",
											/* @__PURE__ */ jsx("span", {
												className: "StaccatoDot flat h-1 w-1 bg-[var(--SpineIPC)]",
												"aria-hidden": "true"
											})
										]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center border border-[color:var(--SpineIPCMute)] bg-[var(--SpineIPCSurface)] px-2 py-0.5 text-[color:var(--SpineIPCFore)]",
										children: [
											"Local-first",
											" ",
											/* @__PURE__ */ jsx("span", {
												className: "StaccatoDot flat h-1 w-1 bg-[var(--SpineIPC)]",
												"aria-hidden": "true"
											})
										]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center border border-[color:var(--SpineIPCMute)] bg-[var(--SpineIPCSurface)] px-2 py-0.5 text-[color:var(--SpineIPCFore)]",
										children: [
											"No cloud required",
											" ",
											/* @__PURE__ */ jsx("span", {
												className: "StaccatoDot flat h-1 w-1 bg-[var(--SpineIPC)]",
												"aria-hidden": "true"
											})
										]
									})
								]
							})
						]
					}),
					Status === "NotFound" && /* @__PURE__ */ jsxs("div", {
						className: "mt-3 space-y-3",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-card-foreground opacity-70",
							children: T("dashboard.localFirst.notFoundMessage", { defaultValue: "Air Daemon not detected. Launch Code Editor Land to enable local-first features." })
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ jsxs("a", {
								href: "/Download",
								className: "StaccatoButton inline-flex items-center justify-center border border-[color:var(--TierLocalFirstMute)] bg-[var(--TierLocalFirstSurface)] px-4 py-2 font-medium text-[color:var(--TierLocalFirstFore)] transition-all hover:bg-[var(--TierLocalFirstMute)]",
								children: [T("dashboard.localFirst.downloadButton", { defaultValue: "Download Land" }), /* @__PURE__ */ jsx("span", {
									className: "InlineSeparator",
									children: "↓"
								})]
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => window.location.reload(),
								className: "StaccatoButton bg-card hover:bg-secondary inline-flex items-center justify-center px-4 py-2 font-medium transition-all",
								children: T("dashboard.localFirst.retryButton", { defaultValue: "Retry Scan" })
							})]
						})]
					})
				]
			})]
		})
	});
};
// Source/Content/Surface/Dashboard.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/** The page's copy, resolved once. */
var DashboardPage = (T) => {
	const Copy = {
		Title: T("dashboard.pageTitle", { defaultValue: "Dashboard" }),
		Subtitle: T("dashboard.pageSubtitle", { defaultValue: "Your Land account, downloads, and editor connection." }),
		Account: T("dashboard.account.heading", { defaultValue: "Account" }),
		Downloads: "Downloads",
		QuickLinks: "Quick Links",
		Access: T("dashboard.portal.heading", { defaultValue: "Authentication Tiers" }),
		AccessSubtitle: T("common.dashboard.portal.subtitle", { defaultValue: "The four authentication tiers this project offers, and the protocol each one speaks. The account panel above reports which one this session used." }),
		Data: T("dashboard.privacy.heading", { defaultValue: "Privacy & Data Rights" }),
		DataSubtitle: T("dashboard.privacy.subtitle", { defaultValue: "Exercise GDPR rights, request a data export, or delete the account. Requests go straight to our privacy team; each is answered within 30 days." }),
		Build: T("dashboard.buildLog.heading", { defaultValue: "Build Configuration" }),
		BuildSubtitle: T("dashboard.buildLog.subtitle", { defaultValue: "Active build variant and deployment mode.\n\nAvailable over a Local-First Air Daemon connection." }),
		Telemetry: T("dashboard.telemetry.heading", { defaultValue: "Telemetry Architecture" }),
		Editor: T("dashboard.editor.heading", { defaultValue: "Editor Connection" }),
		EditorSubtitle: T("dashboard.editor.subtitle", { defaultValue: "Connect the website to a running Land editor instance." }),
		EditorStatus: T("dashboard.editor.status", { defaultValue: "Not Connected" }),
		EditorDescription: T("dashboard.editor.description", { defaultValue: "The Air Daemon connects this dashboard to a running Land editor over WebSocket.\n\nLaunch Land for real-time build logs, telemetry and configuration management." }),
		Settings: T("dashboard.settings.heading", { defaultValue: "Settings" }),
		Partners: T("dashboard.partners.heading", { defaultValue: "Partners & Attribution" }),
		ComingSoon: T("comingSoon", { defaultValue: "PLANNED" })
	};
	const Surface = {
		title: Copy.Title,
		standfirst: Copy.Subtitle,
		badges: [
			{
				label: "Telemetry Feature Gated",
				tone: "grpc",
				dot: true
			},
			{
				label: "CC0 Licensed",
				tone: "mute"
			},
			{
				label: "Signing Planned",
				tone: "mute"
			},
			{
				label: "Mountain Workbench",
				tone: "ipc",
				dot: true
			}
		],
		downloads: {
			label: T("dashboard.downloads.goButton", { defaultValue: "Go to Downloads" }),
			href: "/Download",
			line: T("dashboard.downloads.description", { defaultValue: "Prepared for macOS, Windows and Linux. No public installer is published yet: building from source is the only way to run Land today." })
		},
		quickLinks: [
			{
				label: T("dashboard.quickLinks.docs", { defaultValue: "Documentation" }),
				href: "/Doc"
			},
			{
				label: T("dashboard.quickLinks.reportIssue", { defaultValue: "Report an Issue" }),
				href: "https://github.com/CodeEditorLand/Land/issues"
			},
			{
				label: T("dashboard.quickLinks.contribute", { defaultValue: "Contribute" }),
				href: "/Contributing"
			}
		],
		telemetry: {
			heading: Copy.Telemetry,
			paths: [
				{
					badges: [{
						label: "Disabled",
						tone: "grpc",
						dot: true
					}, {
						label: "Feature Gated",
						tone: "mute",
						dot: true
					}],
					heading: T("dashboard.telemetry.production.title", { defaultValue: "Absent from the binary. Not just disabled." }),
					text: T("common.dashboard.telemetry.production.description", { defaultValue: "Telemetry and tracing sit behind named Rust feature gates. The build profile decides what is compiled in; nothing is emitted unless a specific feature path is enabled." })
				},
				{
					badges: [{
						label: "Optional",
						tone: "tauri",
						dot: true
					}],
					heading: T("dashboard.telemetry.otel.title", { defaultValue: "Opt-in OpenTelemetry. Your infrastructure only." }),
					text: T("dashboard.telemetry.otel.description", { defaultValue: "Distributed traces for a deployment are opt-in: enable with `cargo build --features Telemetry`.\n\nLocal-only OTEL tracing, metrics and spans. No external transmission; all data stays on your infrastructure." })
				},
				{
					badges: [{
						label: "Active",
						tone: "ipc",
						dot: true
					}],
					heading: T("dashboard.telemetry.effect.title", { defaultValue: "Extension host timing. Stays in the process." }),
					text: T("dashboard.telemetry.effect.description", { defaultValue: "Cocoon uses TelemetryService for internal RPC and bootstrap timing; the data is used for performance diagnostics only.\n\nAll of it stays local, and a TelemetryMock layer is available for zero-overhead testing." })
				}
			]
		},
		build: {
			heading: Copy.Build,
			subtitle: Copy.BuildSubtitle.split("\n\n").filter((Line) => Line.length > 0).join(" "),
			cards: [
				{
					title: "Active Profile",
					badge: {
						label: "Recommended",
						tone: "ipc",
						dot: true
					},
					rows: [
						{
							key: "Profile",
							value: "production",
							mono: true
						},
						{
							key: "Workbench",
							value: "Mountain",
							strong: true
						},
						{
							key: "Features",
							value: "Active Source Path"
						},
						{
							key: "Compiler",
							value: "esbuild",
							mono: true
						}
					]
				},
				{
					title: "Deployment Mode",
					badge: {
						label: "Active",
						tone: "grpc",
						dot: true
					},
					rows: [
						{
							key: "Mode",
							value: "Production Release",
							strong: true
						},
						{
							key: "NODE_ENV",
							value: "production",
							mono: true
						},
						{
							key: "RUST_LOG",
							value: "info",
							mono: true
						},
						{
							key: "Bundle",
							value: "Full"
						}
					]
				},
				{
					title: "Test Matrix",
					badge: {
						label: `16 Permutations`,
						tone: "mute"
					},
					rows: [
						{
							key: "Profiles",
							value: `${BuildProfileRows.filter((Row) => !Row.section).length} named`
						},
						{
							key: "Workbenches",
							value: "5 variants"
						},
						{
							key: "Compilers",
							value: "esbuild, OXC"
						},
						{
							key: "Permutations",
							value: `16 declared`,
							strong: true
						}
					]
				}
			]
		},
		tiers: {
			heading: Copy.Access,
			subtitle: Copy.AccessSubtitle,
			cards: [
				{
					title: "Cloud",
					protocol: ["Auth0", "HTTPS / TLS 1.3"].join(` ${Quad} `),
					badge: {
						label: "Online",
						tone: "ipc",
						dot: true
					},
					glyph: "☁",
					token: "TierCloud"
				},
				{
					title: "Provider",
					protocol: ["OAuth 2.0", "PKCE"].join(` ${Quad} `),
					badge: {
						label: "OAuth",
						tone: "wasm",
						dot: true
					},
					glyph: "♧",
					token: "TierProvider"
				},
				{
					title: "Local-First",
					protocol: [
						"mTLS",
						"CRDTs",
						"WebSocket"
					].join(` ${Quad} `),
					badge: {
						label: "Local",
						tone: "tcp",
						dot: true
					},
					glyph: "⚙",
					token: "TierLocalFirst"
				},
				{
					title: "Enterprise",
					protocol: [
						"OIDC",
						"SAML 2.0",
						"SCIM"
					].join(` ${Quad} `),
					badge: {
						label: "SSO",
						tone: "grpc",
						dot: true
					},
					glyph: "☋",
					token: "TierEnterprise"
				}
			]
		},
		editor: {
			heading: Copy.Editor,
			subtitle: Copy.EditorSubtitle,
			name: "Air Daemon",
			status: Copy.EditorStatus,
			text: Copy.EditorDescription,
			scan: {
				label: T("dashboard.editor.scanButton", { defaultValue: "Scan for Daemon" }),
				href: "/Dashboard?mode=local"
			},
			connect: {
				label: T("dashboard.editor.connect", { defaultValue: "Connect via Portal" }),
				href: "/Portal"
			},
			note: [
				"mTLS",
				"CRDTs",
				"WebSocket",
				"Zero cloud dependency"
			].join(` ${Quad} `)
		},
		partners: {
			heading: Copy.Partners,
			cards: [
				{
					name: "Code Editor Land",
					line: ["Organization", "GitHub"].join(` ${Quad} `),
					href: "https://github.com/CodeEditorLand",
					logo: "/Asset/Logo/Glyph/Land.svg"
				},
				{
					name: "PlayForm",
					line: ["Platform", "PlayForm.Cloud"].join(` ${Quad} `),
					href: "https://PlayForm.Cloud",
					logo: "/Image/PlayForm.svg"
				},
				{
					name: "NLnet Foundation",
					line: "NGI0 Commons Fund",
					href: "https://nlnet.nl/project/Land/",
					tile: "NL"
				}
			]
		},
		privacy: {
			heading: Copy.Data,
			subtitle: Copy.DataSubtitle
		},
		settings: {
			heading: Copy.Settings,
			rows: [
				{
					title: T("dashboard.settings.sync.title", { defaultValue: "Sync Settings" }),
					body: T("dashboard.settings.sync.description", { defaultValue: "Editor preferences follow the account across every device, automatically." }),
					badge: {
						label: Copy.ComingSoon,
						tone: "mute"
					}
				},
				{
					title: T("dashboard.settings.extensionSync.title", { defaultValue: "Extension Sync" }),
					body: T("dashboard.settings.extensionSync.description", { defaultValue: "Installed extensions stay in sync across all machines." }),
					badge: {
						label: Copy.ComingSoon,
						tone: "mute"
					}
				},
				{
					title: T("dashboard.settings.account.title", { defaultValue: "Account" }),
					body: T("dashboard.settings.account.description", { defaultValue: "Update your profile and manage your account." }),
					action: {
						label: "Manage",
						href: "/Account"
					}
				}
			]
		}
	};
	/**
	* The ten regions, in the order they are read - the one list the rail, the
	* heads and the readout script share.
	*
	* Every figure is counted from the data the region prints, so the rail
	* cannot report a set the region no longer holds; the two rows that state a
	* word instead of a count state the region's own: `AUTH0` is the session the
	* account island reads, and `Not Connected` is the editor badge the page
	* prints. The downloads row is a count too - `Targets` is the set the release
	* is prepared for, not the region's destination path, because a value cell
	* names what the region holds and the action beside it already names where it
	* goes.
	*/
	const Regions = [
		{
			id: "account",
			index: "01",
			label: Copy.Account,
			meta: "AUTH0"
		},
		{
			id: "downloads",
			index: "02",
			label: Copy.Downloads,
			meta: `${Padded(Targets.length)} PLATFORMS`
		},
		{
			id: "quick-links",
			index: "03",
			label: Copy.QuickLinks,
			meta: `${Padded(Surface.quickLinks.length)} LINKS`
		},
		{
			id: "telemetry",
			index: "04",
			label: Surface.telemetry.heading,
			meta: `${Padded(Surface.telemetry.paths.length)} PATHS`
		},
		{
			id: "build",
			index: "05",
			label: Surface.build.heading,
			meta: `${Padded(Surface.build.cards.length)} COLUMNS`
		},
		{
			id: "tiers",
			index: "06",
			label: Surface.tiers.heading,
			meta: `${Padded(Surface.tiers.cards.length)} TIERS`
		},
		{
			id: "partners",
			index: "07",
			label: Surface.partners.heading,
			meta: `${Padded(Surface.partners.cards.length)} PARTNERS`
		},
		{
			id: "editor",
			index: "08",
			label: Surface.editor.heading,
			meta: Copy.EditorStatus
		},
		{
			id: "privacy",
			index: "09",
			label: Surface.privacy.heading,
			meta: `${Padded(Rights.cards.length + Support.cards.length + (Erase ? 1 : 0))} ENTRIES`
		},
		{
			id: "settings",
			index: "10",
			label: Surface.settings.heading,
			meta: `${Padded(Surface.settings.rows.length)} ROWS`
		}
	];
	return {
		...Surface,
		regions: Regions
	};
};
// Source/pages/Dashboard.astro
var Dashboard_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Dashboard,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Dashboard = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Dashboard;
	LoadServerNamespace("account");
	const T = GetI18n();
	const { Auth0Domain, Auth0ClientIdentifier } = await import("./Auth_BFOizXBP.mjs");
	const IsLocalMode = Astro.url.searchParams.get("mode") === "local";
	const MetaTitle = T("meta.dashboard.title", { defaultValue: "Dashboard | Code Editor Land" });
	const MetaDescription = T("meta.dashboard.description", { defaultValue: "Manage your account, downloads, and settings.\nYour Code Editor Land dashboard." });
	const Page = DashboardPage(T);
	const Declarations = [
		{
			key: "ROUTE",
			value: Astro.url.pathname.toUpperCase()
		},
		{
			key: "SOURCE",
			value: "SESSION"
		},
		{
			key: "ENV",
			value: IsLocalMode ? "LOCAL" : "WEB"
		},
		{
			key: "AS OF",
			value: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
		}
	];
	const States = [Row("STATUS", "READY")];
	const Head = (ID) => {
		const Region = Page.regions.find((Entry) => Entry.id === ID);
		if (!Region) throw new Error(`Dashboard region "${ID}" is not in the page's own list.`);
		return {
			index: `# ${Region.index}`,
			id: Region.id,
			title: Region.label
		};
	};
	const RailItems = Page.regions.map((Region) => ({
		mark: Region.index,
		label: Region.label,
		meta: Region.meta,
		href: `#${Region.id}`
	}));
	const CardStyle = "--jelly-fill:var(--Card);--jelly-radius:0;--jelly-card-font-size:inherit;--jelly-card-padding-block:var(--space-group);--jelly-card-padding-inline:var(--space-group)";
	const ProfileValue = Page.build.cards[0]?.rows.find((Fact) => Fact.key === "Profile")?.value ?? "UNAVAILABLE";
	const ModeValue = Page.build.cards[1]?.rows.find((Fact) => Fact.key === "Mode")?.value ?? "UNAVAILABLE";
	const MatrixColumns = Page.tiers.cards.map((Card) => ({
		label: Card.title.toUpperCase(),
		ink: `${Card.token}Fore`
	}));
	const MatrixRows = [
		{
			label: "PROFILE:",
			cells: Page.tiers.cards.map(() => ProfileValue)
		},
		{
			label: "MODE:",
			cells: Page.tiers.cards.map(() => ModeValue)
		},
		{
			label: "TIER:",
			cells: Page.tiers.cards.map((Card) => Card.protocol)
		},
		{
			label: "BADGE:",
			cells: Page.tiers.cards.map((Card) => Card.badge.label)
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

		
	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# WORKSPACE_04",
			"label": "THE DASHBOARD"
		}, {
			"default": ($$result) => renderTemplate`
		

		
		

		
		

		${maybeRenderHead($$result)}<div class="dashboard-regions">
			<!-- 01 Account. The identity record. Who is signed in is client state,
			 so the island prints the record and its own loading report; the
			 region states nothing it cannot see. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, { ...Head("account") }, { "default": ($$result) => renderTemplate`
				<div class="surface-panel">
					${renderComponent($$result, "User", User_default, {
				"client:load": true,
				"Domain": Auth0Domain,
				"ClientIdentifier": Auth0ClientIdentifier,
				"client:component-hydration": "load",
				"client:component-path": "/Source/Component/Dashboard/User.tsx",
				"client:component-export": "default"
			})}
				</div>
			` })}

			<!-- 02 Downloads. One fact and the one action that acts on it. The
			 action is a route: the reader is going to another page, not
			 finishing something here, so it takes the ghost register
			 (\`surface__action\`). The page spends its one ink fill on the
			 account record's sign-in - the only thing a reader on this page
			 completes rather than visits - so a band that only offers a door
			 out takes the rule, not the slab. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, { ...Head("downloads") }, { "default": ($$result) => renderTemplate`
				<div class="surface-panel">
					<p class="surface-region__standfirst">
						${Page.downloads.line}
					</p>
					${renderComponent($$result, "ActionRail", $$ActionRail, { "align": "stretch" }, { "default": ($$result) => renderTemplate`
						<a class="surface__action"${addAttribute(Page.downloads.href, "href")}>
							${Page.downloads.label}
							${" "}
							<span aria-hidden="true">→</span>
						</a>
					` })}
				</div>
			` })}

			<!-- 03 Quick Links. A route strip: three destinations, one row each. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, { ...Head("quick-links") }, { "default": ($$result) => renderTemplate`
				<ul class="surface-links">
					${Page.quickLinks.map((Link) => renderTemplate`<li>
							<a class="surface-links__item"${addAttribute(Link.href, "href")}>
								<span>${Link.label}</span>
								<span class="surface-links__arrow" aria-hidden="true">
									→
								</span>
							</a>
						</li>`)}
				</ul>
			` })}

			<!-- 04 Telemetry. Three paths, each a record: its marker, its state
			 badges, its heading and the sentence that qualifies it. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, { ...Head("telemetry") }, { "default": ($$result) => renderTemplate`
				<p class="surface-region__scope">
					PUBLIC PROJECT STATUS${" "}
					<a href="/Download#release-transparency">THE TELEMETRY POLICY</a>
				</p>

				<div class="surface-panel surface-telemetry">
					${Page.telemetry.paths.map((Path, Position) => renderTemplate`<div class="surface-telemetry__row">
							<p class="surface-telemetry__index">
								${String(Position + 1).padStart(2, "0")}
							</p>
							<div class="surface-telemetry__body">
								<div class="surface-telemetry__badges">
									${Path.badges.map((Badge) => renderTemplate`${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
				"label": Badge.label,
				"tone": Badge.tone,
				"dot": Badge.dot
			})}`)}
								</div>
								<h3 class="surface-telemetry__heading">
									${Path.heading}
								</h3>
								${renderComponent($$result, "RichText", RichText, {
				"client:load": true,
				"Text": Path.text,
				"Terms": true,
				"ClassName": "mt-2 text-card-foreground",
				"client:component-hydration": "load",
				"client:component-path": "/Source/Component/UI/RichText.tsx",
				"client:component-export": "RichText"
			})}
							</div>
						</div>`)}
				</div>
			` })}

			<!-- 05 Build Configuration. One instrument, three columns: the three
			 cards the baseline printed become one panel of three ledgers, so the
			 facts read across instead of as three boxes side by side - and under
			 them the build/tier matrix, the comparison the three cards cannot
			 make between themselves. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, {
				...Head("build"),
				"standfirst": Page.build.subtitle
			}, { "default": ($$result) => renderTemplate`
				<p class="surface-region__scope">
					PUBLIC PROJECT STATUS${" "}
					<a href="/Download#release-transparency">THE RELEASE'S BUILD TABLE</a>
				</p>

				<div class="surface-panel surface-build">
					${Page.build.cards.map((Card) => renderTemplate`<div class="surface-build__column">
							<div class="surface-build__head">
								<h3 class="surface-build__title">
									${Card.title}
								</h3>
								${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
				"label": Card.badge.label,
				"tone": Card.badge.tone,
				"dot": Card.badge.dot
			})}
							</div>
							
							${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"class": "surface-build__ledger",
				"rows": Card.rows.map((Fact) => ({
					key: `${Fact.key}:`,
					value: Fact.value,
					code: Fact.mono,
					strong: Fact.strong
				}))
			})}
						</div>`)}
				</div>

				<div class="surface-build__matrix">
					<p class="surface-build__matrix-register">
						MATRIX: PROFILE / MODE / TIER
					</p>
					${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"id": "build-tier-matrix",
				"columns": MatrixColumns,
				"rows": MatrixRows,
				"caption": T("dashboard.buildLog.matrix.caption", { defaultValue: "One build read across four tiers. PROFILE and MODE are the active build's own rows; TIER is what each tier speaks and BADGE is the word each one reports. The four tiers are planned, so the matrix states no arrival." })
			})}
				</div>
			` })}

			<!-- 06 Authentication Tiers. Four destinations, equal because the four
			 modes are equal; each keeps its pastel tile, its protocol and its
			 badge. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, {
				...Head("tiers"),
				"standfirst": Page.tiers.subtitle
			}, { "default": ($$result) => renderTemplate`
				<p class="surface-region__scope">
					PUBLIC PROJECT STATUS${" "}
					<a href="/Portal">THE FOUR TIERS</a>
				</p>

				<div class="surface-tiers">
					${Page.tiers.cards.map((Card) => renderTemplate`<a class="surface-tier"${addAttribute(`--TierWash:var(--${Card.token}Surface);--TierLine:var(--${Card.token}Mute);--TierInk:var(--${Card.token}Fore);--TierEdge:var(--${Card.token})`, "style")} href="/Portal">
							<span class="surface-tier__tile" aria-hidden="true">
								${Card.glyph}
							</span>
							<span class="surface-tier__body">
								<h3 class="surface-tier__title">
									${Card.title}
								</h3>
								<p class="surface-tier__protocol">
									${Card.protocol}
								</p>
							</span>
							${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
				"label": Card.badge.label,
				"tone": Card.badge.tone,
				"dot": Card.badge.dot
			})}
						</a>`)}
				</div>
			` })}

			<!-- 07 Partners. Three attributed organisations. The public block
			 ends here: telemetry, build, tiers and attribution are the project's
			 own facts, and the three regions that follow are this account's
			 operations. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, { ...Head("partners") }, { "default": ($$result) => renderTemplate`
				<div class="surface-partners">
					${Page.partners.cards.map((Card) => renderTemplate`<a class="surface-partner"${addAttribute(Card.href, "href")}>
							${Card.logo ? renderTemplate`<img class="surface-partner__logo"${addAttribute(Card.logo, "src")}${addAttribute(Card.name, "alt")} width="32" height="32">` : renderTemplate`<span class="surface-partner__tile">
									${Card.tile}
								</span>`}
							<span class="surface-partner__body">
								<span class="surface-partner__name">
									${Card.name}
								</span>
								<span class="surface-partner__line">
									${Card.line}
								</span>
							</span>
						</a>`)}
				</div>
			` })}

			<!-- 08 Editor Connection. The absent record, composed: what would be
			 here, why it is not, what to do - then the prose that explains it and
			 the second exit. \`?mode=local\` swaps the panel body for the scan
			 island. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, {
				...Head("editor"),
				"standfirst": Page.editor.subtitle
			}, { "default": ($$result) => renderTemplate`${IsLocalMode ? renderTemplate`${renderComponent($$result, "jelly-card", "jelly-card", { "style": CardStyle }, { "default": ($$result) => renderTemplate`
						${renderComponent($$result, "Scan", Scan_default, {
				"client:load": true,
				"Domain": Auth0Domain,
				"ClientIdentifier": Auth0ClientIdentifier,
				"client:component-hydration": "load",
				"client:component-path": "/Source/Component/Dashboard/Scan.tsx",
				"client:component-export": "default"
			})}
					` })}` : renderTemplate`<div class="surface-editor">
						<div class="surface-editor__head">
							<img class="surface-editor__glyph" src="/Asset/Logo/Glyph/Land.svg" alt="Land" width="32" height="32">
							<div class="surface-editor__body">
								<div class="surface-editor__name">
									<h3 class="surface-editor__title">
										${Page.editor.name}
									</h3>
									${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
				"label": Page.editor.status,
				"tone": "mute",
				"dot": true
			})}
								</div>
								${renderComponent($$result, "RichText", RichText, {
				"client:load": true,
				"Text": Page.editor.text,
				"Terms": true,
				"ClassName": "mt-1 text-card-foreground",
				"client:component-hydration": "load",
				"client:component-path": "/Source/Component/UI/RichText.tsx",
				"client:component-export": "RichText"
			})}
							</div>
						</div>

						${renderComponent($$result, "SurfaceAbsent", $$SurfaceAbsent, {
				"class": "surface-editor__absent",
				"status": "UNAVAILABLE",
				"wouldBe": "Build logs, telemetry and configuration from a running Land editor, over WebSocket.",
				"whyNot": "No Air Daemon is listening on this machine: the editor is not running, or its daemon is not connected.",
				"next": {
					label: Page.editor.scan.label,
					href: Page.editor.scan.href
				}
			})}

						${renderComponent($$result, "ActionRail", $$ActionRail, { "align": "stretch" }, { "default": ($$result) => renderTemplate`
							<a class="surface__action"${addAttribute(Page.editor.connect.href, "href")}>
								${Page.editor.connect.label}
								${" "}
								<span aria-hidden="true">→</span>
							</a>
							<span class="surface-editor__note">
								${Page.editor.note}
							</span>
						` })}
					</div>`}` })}

			<!-- 09 Privacy & Data Rights. The directory keeps its own composition:
			 six statutory rights, four support channels, and the one entry that
			 ends the account. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, {
				...Head("privacy"),
				"standfirst": Page.privacy.subtitle
			}, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "PrivacyRequests", $$PrivacyRequests, {})}
			` })}

			<!-- 10 Settings. Three rows; the two planned settings state their
			 state, the live one states its action. -->
			${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, { ...Head("settings") }, { "default": ($$result) => renderTemplate`
				<div class="surface-panel surface-settings">
					${Page.settings.rows.map((Setting) => renderTemplate`<div class="surface-settings__row">
							<div class="surface-settings__body">
								${Setting.badge ? renderTemplate`${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
				"label": Setting.badge.label,
				"tone": Setting.badge.tone
			})}` : null}
								<h3 class="surface-settings__title">
									${Setting.title}
								</h3>
								<p class="surface-settings__line">
									${Setting.body}
								</p>
							</div>
							${Setting.action ? renderTemplate`<a class="surface__action"${addAttribute(Setting.action.href, "href")}>
									${Setting.action.label}
									${" "}
									<span aria-hidden="true">→</span>
								</a>` : null}
						</div>`)}
				</div>
			` })}
		</div>
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": [{
					label: "/HOME",
					href: "/"
				}, { label: "/DASHBOARD" }]
			})}${renderComponent($$result, "SurfaceHead", $$SurfaceHead, {
				"slot": "head",
				"index": "# DASHBOARD_02",
				"title": Page.title,
				"proposition": Page.standfirst,
				"states": States,
				"declarations": Declarations,
				"life": SurfaceLives.DASHBOARD.term,
				"lifeNote": SurfaceLives.DASHBOARD.source
			}, { "default": ($$result) => renderTemplate`
			<div class="surface-head__marks">
				${Page.badges.map((Badge) => renderTemplate`${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
				"label": Badge.label,
				"tone": Badge.tone,
				"dot": Badge.dot
			})}`)}
			</div>
		` })}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": T("dashboard.regions", { defaultValue: "REGIONS" }),
				"count": Page.regions.length,
				"items": RailItems,
				"current": "location",
				"foot": {
					label: T("dashboard.rail.foot", { defaultValue: "THE ACCOUNT WORKSPACE" }),
					href: "/Account"
				}
			})}`
		})}

	${renderScript($$result, "/Source/pages/Dashboard.astro?astro&type=script&index=0&lang.ts")}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Banner", Banner_default, {
			"client:load": true,
			"slot": "Header",
			"Domain": Auth0Domain,
			"ClientIdentifier": Auth0ClientIdentifier,
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Auth/Banner.tsx",
			"client:component-export": "default"
		})}`
	})}`;
}, "/Source/pages/Dashboard.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Dashboard.astro";
var $$url = "/Dashboard";
// \0virtual:astro:page:Source/pages/Dashboard@_@astro
var page = () => Dashboard_exports;
export { page };

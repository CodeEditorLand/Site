/**
 * Dashboard - the dashboard page's content table.
 *
 * The page renders authenticated surfaces, but almost everything it *states*
 * about the account is server-known: which tiers exist, what the editor
 * connection is called when it is absent, what the build configuration holds,
 * how long a data request takes. Those facts are rows here. The one thing the
 * page cannot know server-side is who is signed in, so the account panel hosts
 * the Auth0 island and this table carries only its heading.
 *
 * Two rules this module keeps:
 *
 * - It takes `T` and never imports the i18n client; the page resolves the
 *   translator and hands it in.
 * - Every value is a value the page already printed. Nothing here invents a
 *   plan, a usage figure or an account field - a row that has no source in the
 *   page's own copy does not exist.
 *
 * Section order is the page's own order: the opening grid (account, downloads,
 * quick links), then the project's public facts (telemetry, the build
 * configuration, the four tiers, the partners), then this account's operations
 * (the editor connection, the data-rights directory, and settings). The public
 * block is contiguous so a reader can tell where the project's own record ends
 * and their account's controls begin; the three scope lines say it in words.
 * The separators are U+2001 (EM QUAD), written as escapes so no editor can
 * fold them into a middle dot, which `DESIGN.md` §1.5 forbids.
 */
import type { TFunction } from "i18next";

import { BuildProfileRows } from "../../Component/Download/Data.js";

import { Targets } from "../Artifact/Manifest.js";

import { Erase, Rights, Support } from "../../Component/Dashboard/Data.js";

import { Padded } from "../../Component/Record/RegisterLine.js";

import type { BadgeTone } from "../../Component/Surface/Badge.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The base route profiles, counted from the Download register's data rows. */
const BaseProfileCount = BuildProfileRows.filter((Row) => !Row.section).length;

/** Every base profile generates the base build and a `-reactor` variation. */
const GeneratedBuildCount = BaseProfileCount * 2;

/*
 * The release's own build table, read once.
 *
 * The Dashboard's build region is a compact summary of the build facts the
 * release states in full on `/Download`'s `/BUILD` region
 * (`Component/Download/Data.ts`). The base-profile count is counted from that
 * module's register and the generated-build count is twice it, because every
 * base route profile also generates a separate `-reactor` variation: 48 base
 * profiles expand to 96 generated builds. The two cards that describe the
 * active profile and its deployment stay this page's own: they are the current
 * build's, not the release's catalogue.
 */

/** A state word and the tint it carries. */
export interface DashboardBadge {
	/** `Disabled`, `Online`, `Coming Soon`. */
	readonly label: string;

	/** The semantic token the badge is tinted from. */
	readonly tone: BadgeTone;

	/** Whether the badge reports a live state and so carries its dot. */
	readonly dot?: boolean;
}

/** One telemetry path: its badges, its sentence, and what it does. */
export interface TelemetryPath {
	/** `Disabled` + `Feature Gated`, or `Optional`, or `Active`. */
	readonly badges: readonly DashboardBadge[];

	/** `Absent from the binary. Not just disabled.` - the row's `h3`. */
	readonly heading: string;

	/** The sentence under it, with its terms badged. */
	readonly text: string;
}

/** One key/value row inside a build-configuration card. */
export interface BuildRow {
	/** `Profile`, `Workbench`, `Profiles`, `Builds`. */
	readonly key: string;

	/** `production`, `Mountain`, `48 base`. */
	readonly value: string;

	/** Print the value as a code token. */
	readonly mono?: boolean;

	/** Print the value at medium weight. */
	readonly strong?: boolean;
}

/** One build-configuration card. */
export interface BuildCard {
	/** `Active Profile`, `Deployment Mode`, `Build Catalog`. */
	readonly title: string;

	/** `Recommended`, `Active`, `96 Generated Builds`. */
	readonly badge: DashboardBadge;

	/** The four rows the card justifies. */
	readonly rows: readonly BuildRow[];
}

/** One authentication tier, as a link card. */
export interface TierCard {
	/** `Cloud`, `Provider`, `Local-First`, `Enterprise`. */
	readonly title: string;

	/** `Auth0 / HTTPS / TLS 1.3`, em-quad separated. */
	readonly protocol: string;

	/** `Online`, `OAuth`, `Local`, `SSO`. */
	readonly badge: DashboardBadge;

	/** The glyph in the pastel tile. */
	readonly glyph: string;

	/**
	 * The tier's token run, without the `--` or the trailing surface word:
	 * `TierCloud`, `TierProvider`, `TierLocalFirst`, `TierEnterprise`. The card
	 * resolves `--<token>Surface` for the tile's wash, `--<token>Mute` for its
	 * hairline, `--<token>Fore` for the glyph and `--<token>` for the border the
	 * card takes on hover. One name per tier, so the pastel is a token and never
	 * a Tailwind literal (`bg-blue-50`, `border-purple-200`) that no other
	 * surface can reach.
	 */
	readonly token: string;
}

/** One partner card. */
export interface PartnerCard {
	/** `Code Editor Land`, `PlayForm`, `NLnet Foundation`. */
	readonly name: string;

	/** `Organization / GitHub`, em-quad separated. */
	readonly line: string;

	/** Where the card goes. */
	readonly href: string;

	/** The logo the card prints, when it has one. */
	readonly logo?: string;

	/** The two-letter tile the card prints instead of a logo. */
	readonly tile?: string;
}

/** One row of the settings card. */
export interface SettingsRow {
	/** `Sync Settings`, `Extension Sync`, `Account`. */
	readonly title: string;

	/** One sentence: what the setting does. */
	readonly body: string;

	/** `Coming Soon`, when the row is not live. */
	readonly badge?: DashboardBadge;

	/** `Manage`, when the row is live. */
	readonly action?: {
		readonly label: string;

		readonly href: string;
	};
}

/** One quick link in the opening grid. */
export interface QuickLink {
	/** `Documentation`, `Report an Issue`, `Contribute`. */
	readonly label: string;

	/** Where it goes. */
	readonly href: string;
}

/**
 * One region of the page: the rail's row and the region's own head, from one
 * list.
 *
 * The page is ten regions on one rail, and before this table the rail and the
 * heads were two statements of one list - a region could be added to the page
 * and missing from the rail. They read this now, and `meta` is counted from the
 * data the region prints rather than typed beside it, so a region that gains a
 * row cannot leave the rail reporting the old figure.
 */
export interface DashboardRegion {
	/** The region's id: its anchor, and the rail row's destination. */
	readonly id: string;

	/** `01` - the region's marker, printed by the head and the rail alike. */
	readonly index: string;

	/** The region's `h2`, and the rail row's label. */
	readonly label: string;

	/**
	 * The rail row's value cell: what the region holds - a count read from the
	 * region's own set, or the word the region states (`Not Connected` for the
	 * editor it cannot reach, `AUTH0` for the session the island reads).
	 */
	readonly meta?: string;
}

/** The whole page, resolved. */
export interface DashboardSurface {
	/** The page's single `h1`. */
	readonly title: string;

	/** One sentence under the `h1`. */
	readonly standfirst: string;

	/** The four badges in the header run. */
	readonly badges: readonly DashboardBadge[];

	/** The downloads panel: one button and one line. */
	readonly downloads: {
		readonly label: string;

		readonly href: string;

		readonly line: string;
	};

	/** The three quick links. */
	readonly quickLinks: readonly QuickLink[];

	/** The telemetry section: three paths in one wide card. */
	readonly telemetry: {
		readonly heading: string;

		readonly paths: readonly TelemetryPath[];
	};

	/** The build-configuration section: three cards in one grid. */
	readonly build: {
		readonly heading: string;

		readonly subtitle: string;

		readonly cards: readonly BuildCard[];
	};

	/** The tier section: four link cards in one grid. */
	readonly tiers: {
		readonly heading: string;

		readonly subtitle: string;

		readonly cards: readonly TierCard[];
	};

	/** The editor-connection section: one card. */
	readonly editor: {
		readonly heading: string;

		readonly subtitle: string;

		readonly name: string;

		readonly status: string;

		readonly text: string;

		readonly scan: {
			readonly label: string;

			readonly href: string;
		};

		readonly connect: {
			readonly label: string;

			readonly href: string;
		};

		readonly note: string;
	};

	/** The partners section: three cards in one grid. */
	readonly partners: {
		readonly heading: string;

		readonly cards: readonly PartnerCard[];
	};

	/** The data-rights section: one heading and one sentence over the directory. */
	readonly privacy: {
		readonly heading: string;

		readonly subtitle: string;
	};

	/** The settings section: three rows in one card. */
	readonly settings: {
		readonly heading: string;

		readonly rows: readonly SettingsRow[];
	};

	/**
	 * The ten regions, in the order they are read. The rail, the region heads
	 * and the page's own readout script all read this one list.
	 */
	readonly regions: readonly DashboardRegion[];
}

/** The page's copy, resolved once. */
export const DashboardPage = (T: TFunction): DashboardSurface => {
	const Copy = {
		Title: T("dashboard.pageTitle", { defaultValue: "Dashboard" }),

		Subtitle: T("dashboard.pageSubtitle", {
			defaultValue:
				"Your Land account, downloads, and editor connection.",
		}),

		Account: T("dashboard.account.heading", {
			defaultValue: "Account",
		}),

		Downloads: "Downloads",

		QuickLinks: "Quick Links",

		Access: T("dashboard.portal.heading", {
			defaultValue: "Authentication Tiers",
		}),

		AccessSubtitle: T("common.dashboard.portal.subtitle", {
			defaultValue:
				"The four authentication tiers this project offers, and the protocol each one speaks. The account panel above reports which one this session used.",
		}),

		Data: T("dashboard.privacy.heading", {
			defaultValue: "Privacy & Data Rights",
		}),

		DataSubtitle: T("dashboard.privacy.subtitle", {
			defaultValue:
				"Exercise GDPR rights, request a data export, or delete the account. Requests go straight to our privacy team; each is answered within 30 days.",
		}),

		Build: T("dashboard.buildLog.heading", {
			defaultValue: "Build Configuration",
		}),

		BuildSubtitle: T("dashboard.buildLog.subtitle", {
			defaultValue:
				"Active build variant and deployment mode.\n\nAvailable over a Local-First Air Daemon connection.",
		}),

		Telemetry: T("dashboard.telemetry.heading", {
			defaultValue: "Telemetry Architecture",
		}),

		Editor: T("dashboard.editor.heading", {
			defaultValue: "Editor Connection",
		}),

		EditorSubtitle: T("dashboard.editor.subtitle", {
			defaultValue:
				"Connect the website to a running Land editor instance.",
		}),

		EditorStatus: T("dashboard.editor.status", {
			defaultValue: "Not Connected",
		}),

		EditorDescription: T("dashboard.editor.description", {
			defaultValue:
				"The Air Daemon connects this dashboard to a running Land editor over WebSocket.\n\nLaunch Land for real-time build logs, telemetry and configuration management.",
		}),

		Settings: T("dashboard.settings.heading", {
			defaultValue: "Settings",
		}),

		Partners: T("dashboard.partners.heading", {
			defaultValue: "Partners & Attribution",
		}),

		ComingSoon: T("comingSoon", { defaultValue: "PLANNED" }),
	};

	const Surface: Omit<DashboardSurface, "regions"> = {
		title: Copy.Title,

		standfirst: Copy.Subtitle,

		badges: [
			{ label: "Telemetry Feature Gated", tone: "grpc", dot: true },

			{ label: "CC0 Licensed", tone: "mute" },

			{ label: "Signing Planned", tone: "mute" },

			{ label: "Mountain Workbench", tone: "ipc", dot: true },
		],

		downloads: {
			label: T("dashboard.downloads.goButton", {
				defaultValue: "Go to Downloads",
			}),

			href: "/Download",

			line: T("dashboard.downloads.description", {
				defaultValue:
					"Prepared for macOS, Windows and Linux. No public installer is published yet: building from source is the only way to run Land today.",
			}),
		},

		quickLinks: [
			{
				label: T("dashboard.quickLinks.docs", {
					defaultValue: "Documentation",
				}),

				href: "/Doc",
			},

			{
				label: T("dashboard.quickLinks.reportIssue", {
					defaultValue: "Report an Issue",
				}),

				href: "https://github.com/CodeEditorLand/Land/issues",
			},

			{
				label: T("dashboard.quickLinks.contribute", {
					defaultValue: "Contribute",
				}),

				href: "/Contributing",
			},
		],

		telemetry: {
			heading: Copy.Telemetry,

			paths: [
				{
					badges: [
						{ label: "Disabled", tone: "grpc", dot: true },

						{ label: "Feature Gated", tone: "mute", dot: true },
					],

					heading: T("dashboard.telemetry.production.title", {
						defaultValue:
							"Absent from the binary. Not just disabled.",
					}),

					text: T(
						"common.dashboard.telemetry.production.description",

						{
							defaultValue:
								"Telemetry and tracing sit behind named Rust feature gates. The build profile decides what is compiled in; nothing is emitted unless a specific feature path is enabled.",
						},
					),
				},

				{
					badges: [{ label: "Optional", tone: "tauri", dot: true }],

					heading: T("dashboard.telemetry.otel.title", {
						defaultValue:
							"Opt-in OpenTelemetry. Your infrastructure only.",
					}),

					text: T("dashboard.telemetry.otel.description", {
						defaultValue:
							"Distributed traces for a deployment are opt-in: enable with `cargo build --features Telemetry`.\n\nLocal-only OTEL tracing, metrics and spans. No external transmission; all data stays on your infrastructure.",
					}),
				},

				{
					badges: [{ label: "Active", tone: "ipc", dot: true }],

					heading: T("dashboard.telemetry.effect.title", {
						defaultValue:
							"Extension host timing. Stays in the process.",
					}),

					text: T("dashboard.telemetry.effect.description", {
						defaultValue:
							"Cocoon uses TelemetryService for internal RPC and bootstrap timing; the data is used for performance diagnostics only.\n\nAll of it stays local, and a TelemetryMock layer is available for zero-overhead testing.",
					}),
				},
			],
		},

		build: {
			heading: Copy.Build,

			subtitle: Copy.BuildSubtitle.split("\n\n")
				.filter((Line) => Line.length > 0)
				.join(" "),

			cards: [
				{
					title: "Active Profile",

					badge: { label: "Recommended", tone: "ipc", dot: true },

					rows: [
						{ key: "Profile", value: "production", mono: true },

						{ key: "Workbench", value: "Mountain", strong: true },

						{ key: "Features", value: "Active Source Path" },

						{ key: "Compiler", value: "esbuild", mono: true },
					],
				},

				{
					title: "Deployment Mode",

					badge: { label: "Active", tone: "grpc", dot: true },

					rows: [
						{
							key: "Mode",

							value: "Production Release",

							strong: true,
						},

						{ key: "NODE_ENV", value: "production", mono: true },

						{ key: "RUST_LOG", value: "info", mono: true },

						{ key: "Bundle", value: "Full" },
					],
				},

				{
					title: "Build Catalog",

					badge: {
						label: `${GeneratedBuildCount} Generated Builds`,

						tone: "mute",
					},

					rows: [
						{
							key: "Profiles",

							value: `${BaseProfileCount} base`,
						},

						{
							key: "Builds",

							value: `${GeneratedBuildCount} generated`,
						},

						{
							key: "Presets",

							value: "23 route presets",
						},

						{
							key: "Shells",

							value: "10 variants",
						},
					],
				},
			],
		},

		tiers: {
			heading: Copy.Access,

			subtitle: Copy.AccessSubtitle,

			cards: [
				{
					title: "Cloud",

					protocol: ["Auth0", "HTTPS / TLS 1.3"].join(` ${Quad} `),

					badge: { label: "Online", tone: "ipc", dot: true },

					glyph: "☁",

					token: "TierCloud",
				},

				{
					title: "Provider",

					protocol: ["OAuth 2.0", "PKCE"].join(` ${Quad} `),

					badge: { label: "OAuth", tone: "wasm", dot: true },

					glyph: "♧",

					token: "TierProvider",
				},

				{
					title: "Local-First",

					protocol: ["mTLS", "CRDTs", "WebSocket"].join(` ${Quad} `),

					badge: { label: "Local", tone: "tcp", dot: true },

					glyph: "⚙",

					token: "TierLocalFirst",
				},

				{
					title: "Enterprise",

					protocol: ["OIDC", "SAML 2.0", "SCIM"].join(` ${Quad} `),

					badge: { label: "SSO", tone: "grpc", dot: true },

					glyph: "☋",

					token: "TierEnterprise",
				},
			],
		},

		editor: {
			heading: Copy.Editor,

			subtitle: Copy.EditorSubtitle,

			name: "Air Daemon",

			status: Copy.EditorStatus,

			text: Copy.EditorDescription,

			scan: {
				label: T("dashboard.editor.scanButton", {
					defaultValue: "Scan for Daemon",
				}),

				href: "/Dashboard?mode=local",
			},

			connect: {
				label: T("dashboard.editor.connect", {
					defaultValue: "Connect via Portal",
				}),

				href: "/Portal",
			},

			note: ["mTLS", "CRDTs", "WebSocket", "Zero cloud dependency"].join(
				` ${Quad} `,
			),
		},

		partners: {
			heading: Copy.Partners,

			cards: [
				{
					name: "Code Editor Land",

					line: ["Organization", "GitHub"].join(` ${Quad} `),

					href: "https://github.com/CodeEditorLand",

					logo: "/Asset/Logo/Glyph/Land.svg",
				},

				{
					name: "PlayForm",

					line: ["Platform", "PlayForm.Cloud"].join(` ${Quad} `),

					href: "https://PlayForm.Cloud",

					logo: "/Image/PlayForm.svg",
				},

				{
					name: "NLnet Foundation",

					line: "NGI0 Commons Fund",

					href: "https://nlnet.nl/project/Land/",

					tile: "NL",
				},
			],
		},

		privacy: {
			heading: Copy.Data,

			subtitle: Copy.DataSubtitle,
		},

		settings: {
			heading: Copy.Settings,

			rows: [
				{
					title: T("dashboard.settings.sync.title", {
						defaultValue: "Sync Settings",
					}),

					body: T("dashboard.settings.sync.description", {
						defaultValue:
							"Editor preferences follow the account across every device, automatically.",
					}),

					badge: { label: Copy.ComingSoon, tone: "mute" },
				},

				{
					title: T("dashboard.settings.extensionSync.title", {
						defaultValue: "Extension Sync",
					}),

					body: T(
						"dashboard.settings.extensionSync.description",

						{
							defaultValue:
								"Installed extensions stay in sync across all machines.",
						},
					),

					badge: { label: Copy.ComingSoon, tone: "mute" },
				},

				{
					title: T("dashboard.settings.account.title", {
						defaultValue: "Account",
					}),

					body: T("dashboard.settings.account.description", {
						defaultValue:
							"Update your profile and manage your account.",
					}),

					action: { label: "Manage", href: "/Account" },
				},
			],
		},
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
	const Regions: readonly DashboardRegion[] = [
		{ id: "account", index: "01", label: Copy.Account, meta: "AUTH0" },

		{
			id: "downloads",

			index: "02",

			label: Copy.Downloads,

			meta: `${Padded(Targets.length)} PLATFORMS`,
		},

		{
			id: "quick-links",

			index: "03",

			label: Copy.QuickLinks,

			meta: `${Padded(Surface.quickLinks.length)} LINKS`,
		},

		{
			id: "telemetry",

			index: "04",

			label: Surface.telemetry.heading,

			meta: `${Padded(Surface.telemetry.paths.length)} PATHS`,
		},

		{
			id: "build",

			index: "05",

			label: Surface.build.heading,

			meta: `${Padded(Surface.build.cards.length)} COLUMNS`,
		},

		{
			id: "tiers",

			index: "06",

			label: Surface.tiers.heading,

			meta: `${Padded(Surface.tiers.cards.length)} TIERS`,
		},

		{
			id: "partners",

			index: "07",

			label: Surface.partners.heading,

			meta: `${Padded(Surface.partners.cards.length)} PARTNERS`,
		},

		{
			id: "editor",

			index: "08",

			label: Surface.editor.heading,

			meta: Copy.EditorStatus,
		},

		{
			id: "privacy",

			index: "09",

			label: Surface.privacy.heading,

			meta: `${Padded(
				Rights.cards.length + Support.cards.length + (Erase ? 1 : 0),
			)} ENTRIES`,
		},

		{
			id: "settings",

			index: "10",

			label: Surface.settings.heading,

			meta: `${Padded(Surface.settings.rows.length)} ROWS`,
		},
	];

	return { ...Surface, regions: Regions };
};

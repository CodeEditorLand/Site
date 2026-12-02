/**
 * Portal - the portal page's content table.
 *
 * Every fact the page prints lives here, not in the template: the hero
 * record's opening type and its three metadata rows, the four tiers with
 * their protocols, their feature sets, their capability runs and their one
 * action each, and the two credit lines the page closes on. The page composes
 * the three movements from this table and owns nothing but their order.
 *
 * Two rules this module keeps:
 *
 * - It takes `T` and never imports the i18n client. The page resolves the
 *   translator and hands it in, so this file stays a pure function of its
 *   arguments and can be read as data.
 * - It derives, it never invents. `index`, `href` and the status word are
 *   computed from the tier identifier the page already carried
 *   (`CLOUD_01`, `/Account/SignIn?connection=cloud`, `PREPARING`), so a tier's
 *   marker and its destination cannot drift apart.
 *
 * A third rule is about where a sentence comes from. Every key here is written
 * `account:portal...`: the rows live inside `Locale/En/Account.json`, which is
 * loaded as the `account` namespace, and `GetI18n()` resolves against
 * `defaultNS: "common"` - so an unqualified `account.portal...` is looked up as
 * `Common.account.portal...`, misses, and prints the row's `Fallback`. The
 * fallbacks are the missing-key arm; with the prefix the copy is the file's.
 *
 * The separators are U+2001 (EM QUAD), the field-record glyph the rest of the
 * site prints. They are written as escapes so no editor can silently fold them
 * into a middle dot, which `DESIGN.md` §1.5 forbids.
 */
import type { TFunction } from "i18next";

import type { FieldRecordElement } from "../../Component/Brand/FieldRecordSeal.js";

import { ChannelOf } from "../../Component/Brand/Evidence.js";

import type {
	LedgerRow,
	MatrixColumn,
	MatrixRow,
} from "../../Component/Record/Type.js";

import { Row } from "../../Component/Surface/State.js";

import type {
	Declaration,
	SurfaceState as StateRow,
} from "../../Component/Surface/State.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/**
 * One state of this surface, in the register's own shape: the key it is stated
 * under, the word, and the tone §1.5 gives that word.
 *
 * The tone is looked up by `Row()` and never written here: a surface states a
 * word from the eight, and the table decides its tone. `PLANNED` is not one of
 * the eight, so writing it here with a hand-set `quiet` tone would render a plan
 * as a state the vocabulary does not own - it prints as a `PLAN:` declaration
 * beside the real state instead.
 */
const State = (Key: string, Word: string): StateRow => Row(Key, Word);

/**
 * One feature row: a marker, a name, and the clause that qualifies the name.
 *
 * The third column is a qualifier rather than a full sentence. Most rows end in
 * `, planned` because the work has not shipped, and a row whose fact needs a
 * verb carries one (`Local editor operation should not require a cloud login`).
 * The column is written to be read as the name's qualification, not as a
 * standalone sentence, and `Portal.astro` prints the three parts in that order.
 */
export interface PortalFeature {
	/**
	 * `01` - the feature's position in its tier's own list, zero-padded. A
	 * feature is one record of the tier's set, and a record carries a marker;
	 * the order is a fact of the table, so it is derived here rather than
	 * invented in the template. `RecordEntry` prints it verbatim.
	 */
	readonly marker: string;

	/** `Sync` - printed uppercase by the row's own class. */
	readonly name: string;

	/** `Workspace sync across devices, planned` - the qualifier clause. */
	readonly description: string;
}

/** One authentication tier, as the page prints it. */
export interface PortalTier {
	/** `CLOUD_01` - the tier's record marker. */
	readonly index: string;

	/** The seal the card's upper-right corner prints. */
	readonly seal: FieldRecordElement;

	/** `CLOUD PLAN` - the card's `h2`, already uppercase. */
	readonly title: string;

	/** The ink the bracketed title prints in: a semantic token name. */
	readonly ink: string;

	/** `HTTPS / TLS 1.3` - what the tier speaks, after `PROTOCOL:`. */
	readonly protocol: string;

	/** `PREPARING` - the only status any tier carries today. */
	readonly status: string;

	/** The tier's one state, as the register prints it: `STATUS` over `PREPARING`. */
	readonly states: readonly StateRow[];

	/** `Online`, `OAuth 2.0`, `Local-First`, `Planned`. */
	readonly badge: string;

	/** The tier's feature set: every name with its description. */
	readonly features: readonly PortalFeature[];

	/** The tier's capability run, one mono line each. */
	readonly capabilities: readonly string[];

	/** The tier's sign-in button: `ENTER CLOUD` and where it goes. */
	readonly action: {
		readonly label: string;

		readonly href: string;
	};
}

/** One key/value row of the hero record's metadata list. */
export interface PortalMetadataRow {
	/** `TARGET` - the block prints the colon. */
	readonly label: string;

	/** `MACOS / WINDOWS / LINUX`. */
	readonly value: string;
}

/** The whole page, resolved. */
export interface PortalSurface {
	/** `PORTAL_01` - the record's marker, printed as `# PORTAL_01`. */
	readonly index: string;

	/** `AUTHENTICATION TIERS` - the page's single `h1`. */
	readonly heading: string;

	/** The ink the `h1` prints in: a semantic token name. */
	readonly headingInk: string;

	/** `FOUR MODES` - the line under the `h1`. */
	readonly subheading: string;

	/** The ink the subheading prints in: a semantic token name. */
	readonly subheadingInk: string;

	/** `HTTPS` - printed after `PROTOCOL`. */
	readonly protocol: string;

	/** `CLOUD PROVIDER LOCAL-FIRST ENTERPRISE`, em-quad separated. */
	readonly program: readonly string[];

	/** `NATIVE OPEN CROSS-PLATFORM`, em-quad separated. */
	readonly banner: readonly string[];

	/** `PREPARING` - the page's one state at the top. */
	readonly status: string;

	/** That state, as the register prints it: `STATUS` over `PREPARING`. */
	readonly states: readonly StateRow[];

	/** `LAND` - the title block; the template prints the colon. */
	readonly title: string;

	/** `EDITOR WITHOUT CHROMIUM` - the proposition under the title. */
	readonly relation: string;

	/** `TARGET:` / `LICENSE:` / `SIGNAL:`. */
	readonly metadata: readonly PortalMetadataRow[];

	/** The evidence panel's image, its crop, and the provenance it prints. */
	readonly evidence: PortalEvidence;

	/** The four tiers, in the order the grid prints them. */
	readonly tiers: readonly PortalTier[];

	/**
	 * The declaration every tier prints beside its state: `PLAN: PLANNED`.
	 *
	 * It is the tiers' fact, not the page's, which is why it lives here rather
	 * than as a literal in `pages/Portal.astro`: a second surface that prints
	 * the same records (the specimen sheet's dossier plate) has to print the
	 * same declaration, and two literals would be two answers to "is this
	 * shipped". `PLANNED` is not one of §1.5's eight states, so it prints as a
	 * declaration next to `STATUS: PREPARING` rather than as a state the
	 * vocabulary does not own.
	 */
	readonly plan: readonly Declaration[];

	/**
	 * The same four tiers read as an audit: what it is of, the facts all four
	 * state, and the token that reaches each.
	 */
	readonly audit: PortalAudit;

	/** The two credit lines the page closes on, em-quad separated. */
	readonly credits: readonly string[];

	/** `↳RETURN TO INDEX` - the footer's one link. */
	readonly returnLabel: string;

	/** `/` - where that link goes. */
	readonly returnHref: string;
}

/** The hero's evidence: the capture, its crop, and the channel it prints. */
export interface PortalEvidence {
	/** The asset the frame loads: `/Evidence/Land/NightGlass-01.png`. */
	readonly src: string;

	/** The description a reader who cannot see the frame is given. */
	readonly alt: string;

	/** The object position the frame crops to: `right`. */
	readonly position: string;

	/** `NightGlass-01` - the figure's own name, from the asset's file name. */
	readonly figure: string;

	/** `/Evidence/Land/NightGlass-01.png` - where the capture is filed. */
	readonly source: string;

	/** `right` - the crop the channel states: the position the frame acts on. */
	readonly crop: string;
}

/**
 * The hero's plate, resolved from the one thing the table knows: the asset it
 * names.
 *
 * The channel's three facts are `Brand/Evidence.ts`'s `ChannelOf`, because the
 * homepage's opening spread frames the same capture and the two heroes must not
 * be able to state two different figure names for one file. The values are the
 * real ones - the channel's display is the stylesheet's `text-transform`, so a
 * reader who copies the path gets a path that resolves.
 */
const Evidence = (
	Src: string,

	Alt: string,

	Position: string,
): PortalEvidence => ({
	src: Src,

	alt: Alt,

	position: Position,

	...ChannelOf(Src, Position),
});

/** One tier audit, resolved: its scope, the comparison, and the token well. */
export interface PortalAudit {
	/** The scope ledger's own name: the register above its rows reads `# SCOPE / 02`. */
	readonly scopeLabel: string;

	/**
	 * What the audit is OF and what it is read across - the audit's scope, not
	 * the four tier records printed a second time.
	 */
	readonly scope: readonly LedgerRow[];

	/** The row-label column's head: `TIER`. */
	readonly corner: string;

	/** The facts all four tiers state, as columns. */
	readonly columns: readonly MatrixColumn[];

	/** The four tiers, read across those columns. */
	readonly rows: readonly MatrixRow[];

	/**
	 * The comparison's provenance: which facts it refused as columns and why,
	 * and how to read the `ENTRY` column. It does not restate the scope (the
	 * ledger's two rows) or the state (the `STATE` column's own words).
	 */
	readonly caption: string;

	/** The connection token: the route parameter that reaches each tier. */
	readonly well: {
		readonly label: string;

		readonly language: string;

		readonly lines: readonly string[];

		readonly source: string;
	};
}

/** A count in the register's own figure: `05`, never `5`. */
const Figure = (Count: number): string => String(Count).padStart(2, "0");

/** The well's column width: the longest entry href, so the arrows line up. */
const WellWidth = 38;

/**
 * The facts the matrix reads across: the five every tier states.
 *
 * One table, because the matrix's head and the scope ledger's `READ:` row name
 * the same five - a second copy of the list is how a column is added to one
 * and not to the other.
 */
const AuditColumns: readonly MatrixColumn[] = [
	{ label: "SPEAKS" },

	{ label: "STATE" },

	{ label: "RECORDS" },

	{ label: "CAPABILITIES" },

	{ label: "ENTRY" },
];

/**
 * The tier audit: the same four records read as a check.
 *
 * ─── THE LEDGER SCOPES THE AUDIT; IT DOES NOT RE-LIST THE TIERS ───────────
 * The four bands above already print each tier's marker, plan, protocol, state
 * and action, and the matrix below reads the facts all four state. The ledger
 * used to print those four tiers a third time - index, title, protocol, state -
 * which is a third display of one set and no new information. It states what
 * the audit is OF and what it is read across instead: the one thing neither the
 * bands nor the matrix says about themselves.
 *
 * ─── THE COLUMNS ARE THE FACTS ALL FOUR STATE ─────────────────────────────
 * `SPEAKS`, `STATE`, `RECORDS`, `CAPABILITIES` and `ENTRY` are carried by every
 * tier in this table, so a cell can never say `UNAVAILABLE` about a tier that
 * simply declares the fact somewhere else. Two facts are deliberately NOT
 * columns:
 *
 * - the **badge** - `ONLINE`, `OAUTH 2.0`, `LOCAL-FIRST` and `PLANNED` answer
 *   different questions, so a column of them would be a column with four
 *   meanings under one head. The badge stays on its record, where the tier's
 *   own ink and seal read it;
 * - the **feature names** - each tier names its own set (sync and backup
 *   against Okta and SCIM), and inferring "this tier does not have that" from a
 *   missing row is exactly the fabricated support this page must not print.
 *   The set's SIZE is comparable and is what the column states.
 *
 * ─── THE CAPTION STATES ONLY WHAT NEITHER TRACK CAN ───────────────────────
 * A table's caption is its provenance, and the caption used to restate two
 * things the audit already prints: what the comparison is of (the scope
 * ledger's `OF:` and `READ:` rows) and that every state reads `PREPARING` (the
 * matrix's own `STATE` column, four squares and four words). Both are gone.
 * What is left is the one thing a reader cannot get from either track - which
 * facts were REFUSED as columns and why - and the qualification the `ENTRY`
 * column needs to be read correctly: the label names an action, the reference
 * names the destination, and a destination is not a live connection. A caption
 * that repeats a column is a second copy of the column; a caption that repeats
 * the scope is a second copy of the ledger.
 *
 * ─── THE WELL IS THE TOKEN, AND IT IS REAL ────────────────────────────────
 * Every tier's action already carries its destination
 * (`/Account/SignIn?connection=<tier>`), so the well prints the contract those
 * four buttons implement rather than a command invented for the audit. That is
 * what makes the check repeatable: a reader can reach any tier by its own
 * parameter, and `STATUS: PREPARING` still says no connection is live. The page
 * DISCLOSES it - one counted summary in the shell's wells track, the well
 * behind it - rather than printing it at the comparison's weight, because the
 * four actions already name the destinations.
 */
const Audit = (Tiers: readonly PortalTier[]): PortalAudit => ({
	scopeLabel: "SCOPE",

	scope: [
		{ key: "OF:", value: `${Figure(Tiers.length)} CONNECTION TIERS` },

		{
			key: "READ:",

			value: AuditColumns.map((Column) => Column.label).join(Quad),
		},
	],

	corner: "TIER",

	columns: AuditColumns,

	rows: Tiers.map((Tier) => ({
		label: Tier.title,
		cells: [
			Tier.protocol,
			Tier.status,
			Figure(Tier.features.length),
			Figure(Tier.capabilities.length),
			Tier.action.label,
		],
	})),

	caption:
		"Two facts are not columns: the badge each record prints - ONLINE, OAUTH 2.0, LOCAL-FIRST and PLANNED answer different questions - and any feature name, because each tier names its own set and a missing row is not a missing capability. ENTRY names the action the record already offers, and THE ENTRY ROUTES states the destination behind it: a route reaches the sign-in step, never a live connection.",

	well: {
		label: "THE CONNECTION TOKEN",
		language: "http",
		lines: Tiers.map(
			(Tier) =>
				`GET ${Tier.action.href.padEnd(WellWidth)} -> ${Tier.index}`,
		),
		source: "SOURCE: SOURCE/CONTENT/SURFACE/PORTAL.TS",
	},
});

/** The marker a tier's record carries, keyed by the tier identifier. */
const TierIndex: Record<string, string> = {
	Cloud: "CLOUD_01",

	Provider: "PROVIDER_02",

	LocalFirst: "LOCALFIRST_03",

	Enterprise: "ENTERPRISE_04",
};

/** The seal a tier's card carries, keyed by the tier identifier. */
const TierSeal: Record<string, FieldRecordElement> = {
	Cloud: "Mountain",

	Provider: "Cocoon",

	LocalFirst: "Wind",

	Enterprise: "Sky",
};

/** The ink a tier's bracketed title prints in, keyed by identifier. */
const TierInk: Record<string, string> = {
	Cloud: "SpineIPCFore",

	Provider: "SpineWASMFore",

	LocalFirst: "CardForeground",

	Enterprise: "MuteForeground",
};

/** The status every tier carries today: planned, never shipped. The word is
 *  §1.5's `PREPARING` (quiet); the plan itself prints as the `PLAN:` declaration
 *  beside it, because `PLANNED` is not a state in the fixed vocabulary. */
const TierStatus = "PREPARING";

/** The label a tier's sign-in button carries: `ENTER CLOUD`. */
const ActionLabel = (Identifier: string): string =>
	`ENTER ${Identifier.toUpperCase()}`;

/** The destination a tier's sign-in button carries. */
const ActionHref = (Identifier: string): string =>
	`/Account/SignIn?connection=${Identifier.toLowerCase()}`;

/** One row of a tier's feature copy, before it is resolved. */
interface PortalFeatureCopy {
	readonly Heading: string;

	readonly Key: string;

	readonly Fallback: string;
}

/** One row of a tier's capability copy, before it is resolved. */
interface PortalCapabilityCopy {
	readonly Key: string;

	readonly Fallback: string;
}

/** A tier's features, one record each. */
const Features = (
	T: TFunction,

	Tier: "cloud" | "provider" | "localfirst" | "enterprise",

	Rows: readonly PortalFeatureCopy[],
): readonly PortalFeature[] =>
	Rows.map((Row, Position) => ({
		marker: String(Position + 1).padStart(2, "0"),
		name: Row.Heading,
		description: T(`account:portal.${Tier}.feature.${Row.Key}`, {
			defaultValue: Row.Fallback,
		}),
	}));

/** A tier's capability run, one line each. */
const Capabilities = (
	T: TFunction,

	Tier: "cloud" | "provider" | "localfirst" | "enterprise",

	Rows: readonly PortalCapabilityCopy[],
): readonly string[] =>
	Rows.map((Row) =>
		T(`account:portal.${Tier}.capability.${Row.Key}`, {
			defaultValue: Row.Fallback,
		}),
	);

/** One tier, assembled from the copy and the facts the page already held. */
const Tier = (Content: {
	readonly Identifier: string;

	readonly Title: string;

	readonly Badge: string;

	readonly Protocol: string;

	readonly Features: readonly PortalFeature[];

	readonly Capabilities: readonly string[];
}): PortalTier => ({
	index: TierIndex[Content.Identifier] ?? Content.Identifier.toUpperCase(),
	seal: TierSeal[Content.Identifier] ?? "Land",
	title: Content.Title.toUpperCase(),
	ink: TierInk[Content.Identifier] ?? "CardForeground",
	protocol: Content.Protocol,
	status: TierStatus,
	states: [State("STATUS", TierStatus)],
	badge: Content.Badge,
	features: Content.Features,
	capabilities: Content.Capabilities,
	action: {
		label: ActionLabel(Content.Identifier),
		href: ActionHref(Content.Identifier),
	},
});

/** The status the page's hero states: work under way, nothing shipped. */
const HeroStatus = "PREPARING";

/**
 * The page, as a function of the translator. Nothing here is conditional on a
 * locale: the page renders English server-side, and the translator is handed in
 * rather than imported so the module stays readable as data.
 */
export const PortalPage = (T: TFunction): PortalSurface => {
	const Cloud = Tier({
		Identifier: "Cloud",
		Title: T("account:portal.cloud.title", { defaultValue: "Cloud Plan" }),
		Badge: "Online",
		Protocol: "HTTPS / TLS 1.3",
		Features: Features(T, "cloud", [
			{
				Heading: "Sync",
				Key: "sync",
				Fallback: "Workspace sync across devices, planned",
			},

			{
				Heading: "Backup",
				Key: "backup",
				Fallback:
					"Encrypted backup for selected configuration, planned",
			},

			{
				Heading: "Team",
				Key: "team",
				Fallback: "Shared team workspace support, planned",
			},

			{
				Heading: "Extensions",
				Key: "extension",
				Fallback:
					"Marketplace installation, planned once local extension paths stabilize",
			},

			{
				Heading: "Remote",
				Key: "remote",
				Fallback: "Remote development integration, planned",
			},
		]),
		Capabilities: Capabilities(T, "cloud", [
			{
				Key: "jwt",
				Fallback:
					"JWT account tokens for hosted services, issued on sign-in",
			},

			{
				Key: "okta",
				Fallback: "Okta SSO belongs to the enterprise plan",
			},

			{
				Key: "mfa",
				Fallback:
					"MFA support depends on the configured identity provider",
			},

			{ Key: "rbac", Fallback: "Gateway RBAC, planned" },

			{ Key: "audit", Fallback: "Audit logging, planned" },

			{
				Key: "cert",
				Fallback: "Developer certificate automation, planned",
			},
		]),
	});

	const Provider = Tier({
		Identifier: "Provider",
		Title: T("account:portal.provider.title", {
			defaultValue: "Provider Plan",
		}),
		Badge: "OAuth 2.0",
		Protocol: "OAuth 2.0 / PKCE",
		Features: Features(T, "provider", [
			{
				Heading: "GitHub",
				Key: "github",
				Fallback: "Identity, planned as a low-friction sign-in option",
			},

			{
				Heading: "SSO",
				Key: "sso",
				Fallback: "Single sign-on across Land services, planned",
			},

			{
				Heading: "Repository",
				Key: "repo",
				Fallback: "Settings sync tied to provider identity, planned",
			},

			{
				Heading: "Team",
				Key: "team",
				Fallback: "Organization and team membership sync, planned",
			},

			{
				Heading: "CI/CD",
				Key: "ci",
				Fallback: "CI/CD integration belongs to later portal work",
			},
		]),
		Capabilities: Capabilities(T, "provider", [
			{
				Key: "oauth",
				Fallback:
					"OAuth 2.0 / PKCE support where provider flows are enabled",
			},

			{
				Key: "scope",
				Fallback:
					"Minimal OAuth scopes: only what each provider integration requires",
			},

			{
				Key: "token",
				Fallback:
					"Refresh token handling depends on provider configuration",
			},

			{ Key: "webhook", Fallback: "Webhook subscriptions, planned" },

			{
				Key: "org",
				Fallback: "Organization-level access policies, planned",
			},

			{
				Key: "cert",
				Fallback: "Developer certificate automation, planned",
			},
		]),
	});

	const LocalFirst = Tier({
		Identifier: "LocalFirst",
		Title: T("account:portal.localfirst.title", {
			defaultValue: "Local-First",
		}),
		Badge: "Local-First",
		Protocol: "mTLS active / WebSocket planned",
		Features: Features(T, "localfirst", [
			{
				Heading: "Air Daemon",
				Key: "daemon",
				Fallback: "Loopback control from the browser, planned",
			},

			{
				Heading: "Build",
				Key: "build",
				Fallback: "Builds launched from the website console, planned",
			},

			{
				Heading: "Deploy",
				Key: "deploy",
				Fallback: "Changes deployed into a running editor, planned",
			},

			{
				Heading: "Configure",
				Key: "configure",
				Fallback: "Editor configuration management, planned",
			},

			{
				Heading: "Extensions",
				Key: "parity",
				Fallback:
					"Installed VS Code extensions run unmodified through the Cocoon path when their APIs are implemented",
			},

			{
				Heading: "Offline",
				Key: "offline",
				Fallback:
					"Local editor operation should not require a cloud login",
			},

			{
				Heading: "Embedded SaaS",
				Key: "bake",
				Fallback: "Portal surfaces embedded into the editor, planned",
			},
		]),
		Capabilities: Capabilities(T, "localfirst", [
			{
				Key: "jwt",
				Fallback:
					"Local session tokens with short expiry, managed by the daemon",
			},

			{
				Key: "mtls",
				Fallback:
					"mTLS mutual authentication is enabled by default for daemon connections",
			},

			{
				Key: "crdt",
				Fallback:
					"CRDT state synchronization, planned for conflict-free offline edits",
			},

			{ Key: "team", Fallback: "Fully local team management, planned" },

			{
				Key: "cert",
				Fallback:
					"Local certificate management, planned; daemon credential storage is active",
			},

			{ Key: "ws", Fallback: "WebSocket loopback connection, planned" },

			{ Key: "rbac", Fallback: "Local RBAC policies, planned" },

			{ Key: "backup", Fallback: "Encrypted local backup, planned" },
		]),
	});

	const Enterprise = Tier({
		Identifier: "Enterprise",
		Title: T("account:portal.enterprise.title", {
			defaultValue: "Enterprise Plan",
		}),
		Badge: "Planned",
		Protocol: "OIDC / SAML 2.0 / SCIM planned",
		Features: Features(T, "enterprise", [
			{
				Heading: "Okta",
				Key: "okta",
				Fallback: "SSO integration, planned",
			},

			{
				Heading: "Azure AD",
				Key: "azure",
				Fallback: "Entra ID integration, planned",
			},

			{
				Heading: "SAML 2.0",
				Key: "saml",
				Fallback: "SAML 2.0 support, planned",
			},

			{
				Heading: "SCIM",
				Key: "scim",
				Fallback: "SCIM provisioning, planned",
			},

			{
				Heading: "Groups",
				Key: "group",
				Fallback: "IdP group to Land role mapping, planned",
			},

			{
				Heading: "Audit",
				Key: "audit",
				Fallback: "Audit export, planned",
			},
		]),
		Capabilities: Capabilities(T, "enterprise", [
			{
				Key: "oidc",
				Fallback:
					"OIDC discovery is handled by the configured identity provider",
			},

			{
				Key: "jit",
				Fallback:
					"Just-in-time provisioning happens through the configured identity provider",
			},

			{
				Key: "mfa",
				Fallback: "MFA enforcement depends on the configured IdP",
			},

			{
				Key: "session",
				Fallback:
					"Session duration follows the configured tenant policy",
			},

			{
				Key: "ca",
				Fallback: "Organization CA certificate management, planned",
			},

			{
				Key: "compliance",
				Fallback: "Compliance documentation, planned",
			},
		]),
	});

	/* The four tiers, in the order the page prints them: the grid's order, the
	   ledger's order, the matrix's order and the well's order are one list. */
	const Tiers = [Cloud, Provider, LocalFirst, Enterprise];

	return {
		index: "PORTAL_01",

		heading: "AUTHENTICATION TIERS",

		headingInk: "SpineIPCFore",

		subheading: "FOUR MODES",

		subheadingInk: "SpineTCPFore",

		protocol: "HTTPS",

		program: ["CLOUD", "PROVIDER", "LOCAL-FIRST", "ENTERPRISE"],

		banner: ["NATIVE", "OPEN", "CROSS-PLATFORM"],

		status: HeroStatus,

		states: [State("STATUS", HeroStatus)],

		title: "LAND",

		relation: "EDITOR WITHOUT CHROMIUM",

		metadata: [
			{ label: "TARGET", value: "MACOS / WINDOWS / LINUX" },

			{ label: "LICENSE", value: "CC0" },

			{ label: "SIGNAL", value: "LOCAL-FIRST" },
		],

		evidence: Evidence(
			"/Evidence/Land/NightGlass-01.png",

			"Rain-speckled glass reflecting a green light at night",

			"right",
		),

		tiers: Tiers,

		plan: [{ key: "PLAN", value: "PLANNED" }],

		audit: Audit(Tiers),

		credits: [
			["CODEEDITORLAND PORTAL", "CC0 LICENSED"].join(Quad),

			[
				"TELEMETRY FEATURE GATED",

				"AUTH0 + OAUTH 2.0",

				"OIDC / SAML PLANNED",
			].join(Quad),
		],

		returnLabel: "RETURN TO INDEX",

		returnHref: "/",
	};
};

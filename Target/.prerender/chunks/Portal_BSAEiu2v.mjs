import { E as addAttribute, S as maybeRenderHead, d as renderComponent, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro, it as Row } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
import { n as ChannelOf } from "./FieldRecordEvidence_CSCLbKJf.mjs";
import { t as $$FieldRecordAction } from "./FieldRecordAction_AAkItwIg.mjs";
import { t as FieldRecordSeal } from "./FieldRecordSeal_DIDidE09.mjs";
import { t as $$SurfaceStatusLine } from "./SurfaceStatusLine_DGbvjqLY.mjs";
import { t as $$Split } from "./Split_d7YIqZqf.mjs";
import { t as $$ShellRow } from "./ShellRow_BWXxn-IG.mjs";
import { t as $$Route } from "./Route___-9bnRs.mjs";
import { t as $$SurfaceBadge } from "./SurfaceBadge_BBbgCnzM.mjs";
import { t as $$Containment } from "./Containment_BWFbVJT5.mjs";
// Source/Component/Portal/TierField.astro
createAstro("https://editor.land");
var $$TierField = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TierField;
	const { label, id, class: Class } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["portal-tier__field", Class], "class:list")}>
	<p class="font-mono type-meta text-muted-foreground tracking-rule uppercase"${addAttribute(id, "id")}>
		${label}
	</p>
	<div class="portal-tier__field-body">
		${renderSlot($$result, $$slots["default"])}
	</div>
</div>`;
}, "/Source/Component/Portal/TierField.astro", void 0);
// Source/Component/Portal/TierFields.astro
createAstro("https://editor.land");
var $$TierFields = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TierFields;
	const { anchor, features, capabilities, class: Class } = Astro.props;
	const FeaturesID = `${anchor}-features`;
	const CapabilitiesID = `${anchor}-capabilities`;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["portal-tier__fields", Class], "class:list")}>
	<div class="portal-tier__fields-grid">
		${renderComponent($$result, "TierField", $$TierField, {
		"label": "FEATURES:",
		"id": FeaturesID
	}, { "default": ($$result) => renderTemplate`
			<ul class="portal-tier__features"${addAttribute(FeaturesID, "aria-labelledby")}>
				${features.map((Feature) => renderTemplate`<li class="portal-tier__feature">
						<span class="portal-tier__feature-index" aria-hidden="true">
							${Feature.marker}
						</span>
						<span class="portal-tier__feature-name">
							${Feature.name}
						</span>
						<span class="portal-tier__feature-description">
							${Feature.description}
						</span>
					</li>`)}
			</ul>
		` })}

		<div class="PortalTierDivider portal-tier__fields-rule" aria-hidden="true">
		</div>

		${renderComponent($$result, "TierField", $$TierField, {
		"label": "CAPABILITIES:",
		"id": CapabilitiesID
	}, { "default": ($$result) => renderTemplate`
			<ul class="portal-tier__capabilities"${addAttribute(CapabilitiesID, "aria-labelledby")}>
				${capabilities.map((Capability) => renderTemplate`<li class="portal-tier__capability">
						${Capability}
					</li>`)}
			</ul>
		` })}
	</div>
</div>`;
}, "/Source/Component/Portal/TierFields.astro", void 0);
// Source/Component/Portal/TierIdentity.astro
createAstro("https://editor.land");
var $$TierIdentity = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TierIdentity;
	const { tier, anchor, declarations = [], class: Class } = Astro.props;
	const BadgeID = `${anchor}-badge`;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["portal-tier__identity", Class], "class:list")}>
	<div class="flex items-start justify-between gap-3">
		<span class="font-mono type-meta uppercase tracking-rule text-[var(--Mark)]">
			# ${tier.index}
		</span>
		${renderComponent($$result, "FieldRecordSeal", FieldRecordSeal, {
		"element": tier.seal,
		"size": "s"
	})}
	</div>

	
	<div class="PortalTierRule mt-3 pt-3">
		<h2 class="font-mono text-card-foreground font-medium uppercase tracking-row">
			${renderComponent($$result, "Containment", $$Containment, {
		"label": tier.title,
		"ink": `var(--${tier.ink})`
	})}
		</h2>
		<p class="font-mono text-card-foreground type-meta uppercase tracking-rule mt-1">
			${renderComponent($$result, "Route", $$Route, {
		"line": `/PROTOCOL:${tier.protocol}`,
		"keyInk": "var(--SemanticSky)",
		"valueInk": "var(--CardForeground)"
	})}
		</p>
	</div>

	
	<div class="PortalTierDivider" aria-hidden="true"></div>
	<div class="portal-tier__status">
		${renderComponent($$result, "SurfaceStatusLine", $$SurfaceStatusLine, {
		"states": tier.states,
		"declarations": declarations
	})}
	</div>

	<div class="PortalTierDivider" aria-hidden="true"></div>
	${renderComponent($$result, "TierField", $$TierField, {
		"label": "BADGE:",
		"id": BadgeID
	}, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": tier.badge,
		"tone": "mute"
	})}
	` })}
</div>`;
}, "/Source/Component/Portal/TierIdentity.astro", void 0);
// Source/Component/Portal/TierRecord.astro
createAstro("https://editor.land");
var $$TierRecord = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TierRecord;
	const { tier, declarations = [], layout = "card", class: Class } = Astro.props;
	const Anchor = `tier-${tier.index.split("_")[0].toLowerCase()}`;
	return renderTemplate`${layout === "dossier" ? renderTemplate`${maybeRenderHead($$result)}<article${addAttribute(Anchor, "id")}${addAttribute([
		"flex flex-col border border-border p-5",
		"portal-tier--dossier",
		Class
	], "class:list")}>
			
			${renderComponent($$result, "Split", $$Split, {
		"ratio": "4/8",
		"threshold": "pane",
		"class": "portal-tier__split"
	}, {
		"leading": ($$result) => renderTemplate`${renderComponent($$result, "TierIdentity", $$TierIdentity, {
			"slot": "leading",
			"tier": tier,
			"anchor": Anchor,
			"declarations": declarations
		})}`,
		"trailing": ($$result) => renderTemplate`${renderComponent($$result, "TierFields", $$TierFields, {
			"slot": "trailing",
			"anchor": Anchor,
			"features": tier.features,
			"capabilities": tier.capabilities
		})}`
	})}

			<div class="portal-tier__foot">
				<div class="PortalTierDivider" aria-hidden="true"></div>
				<div class="pt-3">
					${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": tier.action.label,
		"href": tier.action.href,
		"variant": "button"
	})}
				</div>
			</div>
		</article>` : renderTemplate`<article${addAttribute(Anchor, "id")}${addAttribute(["flex h-full flex-col border border-border p-5", Class], "class:list")}>
			${renderComponent($$result, "TierIdentity", $$TierIdentity, {
		"tier": tier,
		"anchor": Anchor,
		"declarations": declarations
	})}

			<div class="PortalTierDivider" aria-hidden="true"></div>
			${renderComponent($$result, "TierFields", $$TierFields, {
		"anchor": Anchor,
		"features": tier.features,
		"capabilities": tier.capabilities
	})}

			<div class="mt-auto">
				<div class="PortalTierDivider" aria-hidden="true"></div>
				<div class="pt-3">
					${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": tier.action.label,
		"href": tier.action.href,
		"variant": "button"
	})}
				</div>
			</div>
		</article>`}`;
}, "/Source/Component/Portal/TierRecord.astro", void 0);
// Source/Component/Portal/TierSet.astro
createAstro("https://editor.land");
var $$TierSet = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TierSet;
	const { tiers, declarations = [], label, id, layout = "paired", empty, flush = false, class: Class } = Astro.props;
	const Absent = tiers.length === 0;
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(id, "id")}${addAttribute(label, "aria-label")}${addAttribute([
		"portal-tiers w-full py-16 sm:py-20",
		flush && "portal-tiers--flush",
		Class
	], "class:list")}${addAttribute(layout, "data-layout")}${addAttribute(tiers.length, "data-count")}>
	<div class="container mx-auto px-4">
		${Absent ? renderTemplate`<p class="portal-tiers__empty">
					${empty.key && renderTemplate`<span class="portal-tiers__empty-key">${empty.key}</span>`}
					${empty.key && " "}
					<span class="portal-tiers__empty-value">${empty.value}</span>
					${empty.note && renderTemplate`<span class="portal-tiers__empty-note">${empty.note}</span>`}
				</p>` : layout === "dossier" ? renderTemplate`<ul class="portal-tiers__dossier">
					${tiers.map((Tier) => renderTemplate`<li class="portal-tiers__dossier-row">
							${renderComponent($$result, "TierRecord", $$TierRecord, {
		"tier": Tier,
		"declarations": declarations,
		"layout": "dossier"
	})}
						</li>`)}
				</ul>` : renderTemplate`${renderComponent($$result, "ShellRow", $$ShellRow, {
		"tracks": 2,
		"floor": "record",
		"class": "portal-tiers__row"
	}, { "default": ($$result) => renderTemplate`${tiers.map((Tier) => renderTemplate`${renderComponent($$result, "TierRecord", $$TierRecord, {
		"tier": Tier,
		"declarations": declarations
	})}`)}` })}`}
	</div>
</section>`;
}, "/Source/Component/Portal/TierSet.astro", void 0);
// Source/Content/Surface/Portal.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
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
var State = (Key, Word) => Row(Key, Word);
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
var Evidence = (Src, Alt, Position) => ({
	src: Src,
	alt: Alt,
	position: Position,
	...ChannelOf(Src, Position)
});
/** A count in the register's own figure: `05`, never `5`. */
var Figure = (Count) => String(Count).padStart(2, "0");
/** The well's column width: the longest entry href, so the arrows line up. */
var WellWidth = 38;
/**
* The facts the matrix reads across: the five every tier states.
*
* One table, because the matrix's head and the scope ledger's `READ:` row name
* the same five - a second copy of the list is how a column is added to one
* and not to the other.
*/
var AuditColumns = [
	{ label: "SPEAKS" },
	{ label: "STATE" },
	{ label: "RECORDS" },
	{ label: "CAPABILITIES" },
	{ label: "ENTRY" }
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
var Audit = (Tiers) => ({
	scopeLabel: "SCOPE",
	scope: [{
		key: "OF:",
		value: `${Figure(Tiers.length)} CONNECTION TIERS`
	}, {
		key: "READ:",
		value: AuditColumns.map((Column) => Column.label).join(Quad)
	}],
	corner: "TIER",
	columns: AuditColumns,
	rows: Tiers.map((Tier) => ({
		label: Tier.title,
		cells: [
			Tier.protocol,
			Tier.status,
			Figure(Tier.features.length),
			Figure(Tier.capabilities.length),
			Tier.action.label
		]
	})),
	caption: "Two facts are not columns: the badge each record prints - ONLINE, OAUTH 2.0, LOCAL-FIRST and PLANNED answer different questions - and any feature name, because each tier names its own set and a missing row is not a missing capability. ENTRY names the action the record already offers, and THE ENTRY ROUTES states the destination behind it: a route reaches the sign-in step, never a live connection.",
	well: {
		label: "THE CONNECTION TOKEN",
		language: "http",
		lines: Tiers.map((Tier) => `GET ${Tier.action.href.padEnd(WellWidth)} -> ${Tier.index}`),
		source: "SOURCE: SOURCE/CONTENT/SURFACE/PORTAL.TS"
	}
});
/** The marker a tier's record carries, keyed by the tier identifier. */
var TierIndex = {
	Cloud: "CLOUD_01",
	Provider: "PROVIDER_02",
	LocalFirst: "LOCALFIRST_03",
	Enterprise: "ENTERPRISE_04"
};
/** The seal a tier's card carries, keyed by the tier identifier. */
var TierSeal = {
	Cloud: "Mountain",
	Provider: "Cocoon",
	LocalFirst: "Wind",
	Enterprise: "Sky"
};
/** The ink a tier's bracketed title prints in, keyed by identifier. */
var TierInk = {
	Cloud: "SpineIPCFore",
	Provider: "SpineWASMFore",
	LocalFirst: "CardForeground",
	Enterprise: "MuteForeground"
};
/** The status every tier carries today: planned, never shipped. The word is
*  §1.5's `PREPARING` (quiet); the plan itself prints as the `PLAN:` declaration
*  beside it, because `PLANNED` is not a state in the fixed vocabulary. */
var TierStatus = "PREPARING";
/** The label a tier's sign-in button carries: `ENTER CLOUD`. */
var ActionLabel = (Identifier) => `ENTER ${Identifier.toUpperCase()}`;
/** The destination a tier's sign-in button carries. */
var ActionHref = (Identifier) => `/Account/SignIn?connection=${Identifier.toLowerCase()}`;
/** A tier's features, one record each. */
var Features = (T, Tier, Rows) => Rows.map((Row, Position) => ({
	marker: String(Position + 1).padStart(2, "0"),
	name: Row.Heading,
	description: T(`account:portal.${Tier}.feature.${Row.Key}`, { defaultValue: Row.Fallback })
}));
/** A tier's capability run, one line each. */
var Capabilities = (T, Tier, Rows) => Rows.map((Row) => T(`account:portal.${Tier}.capability.${Row.Key}`, { defaultValue: Row.Fallback }));
/** One tier, assembled from the copy and the facts the page already held. */
var Tier = (Content) => ({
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
		href: ActionHref(Content.Identifier)
	}
});
/** The status the page's hero states: work under way, nothing shipped. */
var HeroStatus = "PREPARING";
/**
* The page, as a function of the translator. Nothing here is conditional on a
* locale: the page renders English server-side, and the translator is handed in
* rather than imported so the module stays readable as data.
*/
var PortalPage = (T) => {
	const Tiers = [
		Tier({
			Identifier: "Cloud",
			Title: T("account:portal.cloud.title", { defaultValue: "Cloud Plan" }),
			Badge: "Online",
			Protocol: "HTTPS / TLS 1.3",
			Features: Features(T, "cloud", [
				{
					Heading: "Sync",
					Key: "sync",
					Fallback: "Workspace sync across devices, planned"
				},
				{
					Heading: "Backup",
					Key: "backup",
					Fallback: "Encrypted backup for selected configuration, planned"
				},
				{
					Heading: "Team",
					Key: "team",
					Fallback: "Shared team workspace support, planned"
				},
				{
					Heading: "Extensions",
					Key: "extension",
					Fallback: "Marketplace installation, planned once local extension paths stabilize"
				},
				{
					Heading: "Remote",
					Key: "remote",
					Fallback: "Remote development integration, planned"
				}
			]),
			Capabilities: Capabilities(T, "cloud", [
				{
					Key: "jwt",
					Fallback: "JWT account tokens for hosted services, issued on sign-in"
				},
				{
					Key: "okta",
					Fallback: "Okta SSO belongs to the enterprise plan"
				},
				{
					Key: "mfa",
					Fallback: "MFA support depends on the configured identity provider"
				},
				{
					Key: "rbac",
					Fallback: "Gateway RBAC, planned"
				},
				{
					Key: "audit",
					Fallback: "Audit logging, planned"
				},
				{
					Key: "cert",
					Fallback: "Developer certificate automation, planned"
				}
			])
		}),
		Tier({
			Identifier: "Provider",
			Title: T("account:portal.provider.title", { defaultValue: "Provider Plan" }),
			Badge: "OAuth 2.0",
			Protocol: "OAuth 2.0 / PKCE",
			Features: Features(T, "provider", [
				{
					Heading: "GitHub",
					Key: "github",
					Fallback: "Identity, planned as a low-friction sign-in option"
				},
				{
					Heading: "SSO",
					Key: "sso",
					Fallback: "Single sign-on across Land services, planned"
				},
				{
					Heading: "Repository",
					Key: "repo",
					Fallback: "Settings sync tied to provider identity, planned"
				},
				{
					Heading: "Team",
					Key: "team",
					Fallback: "Organization and team membership sync, planned"
				},
				{
					Heading: "CI/CD",
					Key: "ci",
					Fallback: "CI/CD integration belongs to later portal work"
				}
			]),
			Capabilities: Capabilities(T, "provider", [
				{
					Key: "oauth",
					Fallback: "OAuth 2.0 / PKCE support where provider flows are enabled"
				},
				{
					Key: "scope",
					Fallback: "Minimal OAuth scopes: only what each provider integration requires"
				},
				{
					Key: "token",
					Fallback: "Refresh token handling depends on provider configuration"
				},
				{
					Key: "webhook",
					Fallback: "Webhook subscriptions, planned"
				},
				{
					Key: "org",
					Fallback: "Organization-level access policies, planned"
				},
				{
					Key: "cert",
					Fallback: "Developer certificate automation, planned"
				}
			])
		}),
		Tier({
			Identifier: "LocalFirst",
			Title: T("account:portal.localfirst.title", { defaultValue: "Local-First" }),
			Badge: "Local-First",
			Protocol: "mTLS active / WebSocket planned",
			Features: Features(T, "localfirst", [
				{
					Heading: "Air Daemon",
					Key: "daemon",
					Fallback: "Loopback control from the browser, planned"
				},
				{
					Heading: "Build",
					Key: "build",
					Fallback: "Builds launched from the website console, planned"
				},
				{
					Heading: "Deploy",
					Key: "deploy",
					Fallback: "Changes deployed into a running editor, planned"
				},
				{
					Heading: "Configure",
					Key: "configure",
					Fallback: "Editor configuration management, planned"
				},
				{
					Heading: "Extensions",
					Key: "parity",
					Fallback: "Installed VS Code extensions run unmodified through the Cocoon path when their APIs are implemented"
				},
				{
					Heading: "Offline",
					Key: "offline",
					Fallback: "Local editor operation should not require a cloud login"
				},
				{
					Heading: "Embedded SaaS",
					Key: "bake",
					Fallback: "Portal surfaces embedded into the editor, planned"
				}
			]),
			Capabilities: Capabilities(T, "localfirst", [
				{
					Key: "jwt",
					Fallback: "Local session tokens with short expiry, managed by the daemon"
				},
				{
					Key: "mtls",
					Fallback: "mTLS mutual authentication is enabled by default for daemon connections"
				},
				{
					Key: "crdt",
					Fallback: "CRDT state synchronization, planned for conflict-free offline edits"
				},
				{
					Key: "team",
					Fallback: "Fully local team management, planned"
				},
				{
					Key: "cert",
					Fallback: "Local certificate management, planned; daemon credential storage is active"
				},
				{
					Key: "ws",
					Fallback: "WebSocket loopback connection, planned"
				},
				{
					Key: "rbac",
					Fallback: "Local RBAC policies, planned"
				},
				{
					Key: "backup",
					Fallback: "Encrypted local backup, planned"
				}
			])
		}),
		Tier({
			Identifier: "Enterprise",
			Title: T("account:portal.enterprise.title", { defaultValue: "Enterprise Plan" }),
			Badge: "Planned",
			Protocol: "OIDC / SAML 2.0 / SCIM planned",
			Features: Features(T, "enterprise", [
				{
					Heading: "Okta",
					Key: "okta",
					Fallback: "SSO integration, planned"
				},
				{
					Heading: "Azure AD",
					Key: "azure",
					Fallback: "Entra ID integration, planned"
				},
				{
					Heading: "SAML 2.0",
					Key: "saml",
					Fallback: "SAML 2.0 support, planned"
				},
				{
					Heading: "SCIM",
					Key: "scim",
					Fallback: "SCIM provisioning, planned"
				},
				{
					Heading: "Groups",
					Key: "group",
					Fallback: "IdP group to Land role mapping, planned"
				},
				{
					Heading: "Audit",
					Key: "audit",
					Fallback: "Audit export, planned"
				}
			]),
			Capabilities: Capabilities(T, "enterprise", [
				{
					Key: "oidc",
					Fallback: "OIDC discovery is handled by the configured identity provider"
				},
				{
					Key: "jit",
					Fallback: "Just-in-time provisioning happens through the configured identity provider"
				},
				{
					Key: "mfa",
					Fallback: "MFA enforcement depends on the configured IdP"
				},
				{
					Key: "session",
					Fallback: "Session duration follows the configured tenant policy"
				},
				{
					Key: "ca",
					Fallback: "Organization CA certificate management, planned"
				},
				{
					Key: "compliance",
					Fallback: "Compliance documentation, planned"
				}
			])
		})
	];
	return {
		index: "PORTAL_01",
		heading: "AUTHENTICATION TIERS",
		headingInk: "SpineIPCFore",
		subheading: "FOUR MODES",
		subheadingInk: "SpineTCPFore",
		protocol: "HTTPS",
		program: [
			"CLOUD",
			"PROVIDER",
			"LOCAL-FIRST",
			"ENTERPRISE"
		],
		banner: [
			"NATIVE",
			"OPEN",
			"CROSS-PLATFORM"
		],
		status: HeroStatus,
		states: [State("STATUS", HeroStatus)],
		title: "LAND",
		relation: "NO BUNDLED CHROMIUM",
		metadata: [
			{
				label: "TARGET",
				value: "MACOS / WINDOWS / LINUX"
			},
			{
				label: "LICENSE",
				value: "CC0"
			},
			{
				label: "SIGNAL",
				value: "LOCAL-FIRST"
			}
		],
		evidence: Evidence("/Evidence/Land/NightGlass-01.png", "Rain-speckled glass reflecting a green light at night", "right"),
		tiers: Tiers,
		plan: [{
			key: "PLAN",
			value: "PLANNED"
		}],
		audit: Audit(Tiers),
		credits: [["CODEEDITORLAND PORTAL", "CC0 LICENSED"].join(Quad), [
			"TELEMETRY FEATURE GATED",
			"AUTH0 + OAUTH 2.0",
			"OIDC / SAML PLANNED"
		].join(Quad)],
		returnLabel: "RETURN TO INDEX",
		returnHref: "/"
	};
};
export { $$TierSet as n, PortalPage as t };

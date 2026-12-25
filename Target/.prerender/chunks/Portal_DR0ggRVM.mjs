import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$FieldRecordDataCard } from "./FieldRecordDataCard_BfNJY5Bz.mjs";
import { t as FieldRecordEvidence } from "./FieldRecordEvidence_CSCLbKJf.mjs";
import { t as FieldRecordSeal } from "./FieldRecordSeal_DIDidE09.mjs";
import { K as GetI18n, Kt as createAstro, Ot as RegisterOf, Z as $$RecordLedger, ct as $$Mark, lt as Header, q as LoadServerNamespace, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Containment } from "./Containment_BWFbVJT5.mjs";
import { t as $$Route } from "./Route___-9bnRs.mjs";
import { n as $$TierSet, t as PortalPage } from "./Portal_BSAEiu2v.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$SurfaceHead } from "./SurfaceHead_ChPpSois.mjs";
import { t as $$Fold } from "./Fold_CcY0tSsH.mjs";
import { t as SurfaceLives } from "./Life_BQ93jaTL.mjs";
// Source/pages/Portal.astro
var Portal_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Portal,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Portal = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Portal;
	LoadServerNamespace("account");
	const T = GetI18n();
	const MetaTitle = T("meta.portal.title", { defaultValue: "Editor Portal | Code Editor Land" });
	const MetaDescription = T("meta.portal.description", { defaultValue: "CodeEditorLand account sign-in and planned portal modes for cloud, provider, local-first, and enterprise workflows." });
	const Page = PortalPage(T);
	const Declarations = [
		{
			key: "ROUTE",
			value: Astro.url.pathname.toUpperCase()
		},
		{
			key: "SOURCE",
			value: "RELEASE RECORD"
		},
		{
			key: "AS OF",
			value: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
		}
	];
	const Facts = Page.metadata.map((Row) => ({
		key: `${Row.label}:`,
		value: Row.value
	}));
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	
	

	
	${maybeRenderHead($$result)}<section class="w-full overflow-hidden relative" aria-label="Portal Hero">
		<div class="absolute inset-0 pointer-events-none" style="background-color: var(--Background);"></div>
		<div class="flex flex-col md:flex-row min-h-[60dvh] mx-auto relative" style="padding: clamp(2rem, 5vw, 5rem); gap: clamp(0.5rem, 1.5vw, 1.875rem);">
			<div class="flex flex-col flex-1 justify-center">
				${renderComponent($$result, "FieldRecordDataCard", $$FieldRecordDataCard, { "className": "h-full" }, { "default": ($$result) => renderTemplate`
					<div class="flex flex-col h-full justify-between">
						${renderComponent($$result, "SurfaceHead", $$SurfaceHead, {
			"class": "portal-head",
			"index": `# ${Page.index}`,
			"title": Page.heading,
			"display": true,
			"states": Page.states,
			"declarations": Declarations,
			"life": SurfaceLives.PORTAL.term,
			"lifeNote": SurfaceLives.PORTAL.source,
			"rows": Facts
		}, {
			"default": ($$result) => renderTemplate`
							

							<p class="portal-head__claim">
								${renderComponent($$result, "Containment", $$Containment, {
				"label": Page.subheading,
				"ink": `var(--${Page.subheadingInk})`
			})}
							</p>

							<p class="portal-head__protocol">${renderComponent($$result, "Route", $$Route, {
				"line": `/PROTOCOL:${Page.protocol}`,
				"keyInk": "var(--SemanticSky)",
				"valueInk": "var(--CardForeground)"
			})}</p>
							<p class="portal-head__program">
								${Page.program.join(" ")}
							</p>
							<p class="portal-head__banner">
								${Page.banner.join(" ")}
							</p>
						`,
			"mark": ($$result) => renderTemplate`${renderComponent($$result, "FieldRecordSeal", FieldRecordSeal, {
				"slot": "mark",
				"element": "Land",
				"size": "l"
			})}`
		})}

						<div class="flex-1 my-12" aria-hidden="true"></div>

						<div>
							<p class="font-mono text-card-foreground font-normal text-field-l leading-[1.08]">
								${Page.title}${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}
							</p>
							<p class="font-mono text-card-foreground font-normal leading-[1.1] opacity-70 text-field-s mt-3">
								${renderComponent($$result, "Mark", $$Mark, { "kind": "relation" })}${Page.relation}
							</p>
						</div>
					</div>
				` })}
			</div>

			<!-- The gutter is the keeper's: the site's divider ink, not the creme
			 field. At \`var(--Background)\` the rule was present in the DOM and
			 invisible to the eye - the exact weakness KEEPERS.md names. It names
			 \`--Divider\` now instead of restating the 20 % mix, because the
			 homepage's hero and the Record layer's hero read the same token and
			 three restatements of one ink is how they drift apart. -->
			<div class="hidden md:block w-px" style="background-color: var(--Divider);"></div>

			<!-- The evidence panel: the keeper's plate, and now its channel. The
			 frame is \`FieldRecordEvidence\`'s and keeps the crop the motion
			 layer binds to (\`.portal-hero__evidence img\`); the caption under it
			 is the CALLER's - the primitive prints no text on a photograph -
			 and it states the three facts a plate without provenance cannot:
			 which figure this is, the file it was read out of, and the crop the
			 frame acts on. The values come from the asset's own path, so a
			 replaced capture cannot leave a channel citing the one it
			 replaced. -->
			<figure class="portal-hero__plate">
				${renderComponent($$result, "FieldRecordEvidence", FieldRecordEvidence, {
			"src": Page.evidence.src,
			"alt": Page.evidence.alt,
			"position": Page.evidence.position,
			"className": "portal-hero__evidence h-full w-full min-h-[40dvh]"
		})}
				<figcaption class="portal-hero__channel">
					<p class="portal-hero__channel-row">
						<span class="portal-hero__channel-key">FIGURE:</span>
						<span class="portal-hero__channel-value">${Page.evidence.figure}</span>
					</p>
					<p class="portal-hero__channel-row">
						<span class="portal-hero__channel-key">SOURCE:</span>
						<span class="portal-hero__channel-value">${Page.evidence.source}</span>
					</p>
					<p class="portal-hero__channel-row">
						<span class="portal-hero__channel-key">CROP:</span>
						<span class="portal-hero__channel-value">${Page.evidence.crop}</span>
					</p>
				</figcaption>
			</figure>
		</div>
	</section>

	
	${renderComponent($$result, "TierSet", $$TierSet, {
			"id": "portal-tiers",
			"label": "Authentication Tiers",
			"tiers": Page.tiers,
			"declarations": Page.plan,
			"empty": {
				key: "ABSENT:",
				value: "NO TIER IS FILED",
				note: "A set of none is stated, not drawn: the four connection tiers are this table's whole set, and an empty pair would be a layout that has failed quietly."
			}
		})}

	
	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# AUDIT_03",
			"label": "THE FOUR CONNECTION TIERS",
			"class": "portal-audit"
		}, {
			"default": ($$result) => renderTemplate`
		

		${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": Page.audit.columns,
				"corner": Page.audit.corner,
				"rows": Page.audit.rows,
				"caption": Page.audit.caption
			})}

		
	`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"slot": "rail",
				"register": RegisterOf(Page.audit.scopeLabel, Page.audit.scope),
				"rows": Page.audit.scope,
				"columns": 1
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Fold", $$Fold, {
				"slot": "foot",
				"Name": "THE ENTRY ROUTES",
				"Count": Page.audit.well.lines.length,
				"Wide": true,
				"Open": true,
				"Empty": "No entry route is filed: the four tiers above carry no destination, so there is no reference to disclose."
			}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "Body" }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "RecordWell", $$RecordWell, {
				"label": Page.audit.well.label,
				"language": Page.audit.well.language,
				"lines": Page.audit.well.lines,
				"source": Page.audit.well.source
			})}
			` })}` })}`
		})}

	
	<section id="portal-footer" aria-label="Portal Credits" class="w-full py-12" style="border-top: var(--BorderWidth) solid color-mix(in srgb, var(--CardForeground) 20%, transparent);">
		<div class="container mx-auto px-4">
			<div class="mx-auto max-w-3xl">
				<div class="flex flex-col items-center gap-4 text-center">
					${Page.credits.map((Line) => renderTemplate`<p class="font-mono text-field-s uppercase tracking-wider text-muted-foreground">
							${Line}
						</p>`)}
					<div class="flex items-center gap-4 mt-4">
						<a class="font-mono text-field-s uppercase tracking-wider hover:underline text-accent underline-offset-4"${addAttribute(Page.returnHref, "href")}>
							${renderComponent($$result, "Mark", $$Mark, { "kind": "relation" })}${Page.returnLabel}
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"Mode": "functional",
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Portal.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Portal.astro";
var $$url = "/Portal";
// \0virtual:astro:page:Source/pages/Portal@_@astro
var page = () => Portal_exports;
export { page };

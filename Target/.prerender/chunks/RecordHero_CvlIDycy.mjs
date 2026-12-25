import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$FieldRecordAction } from "./FieldRecordAction_AAkItwIg.mjs";
import { t as $$FieldRecordDataCard } from "./FieldRecordDataCard_BfNJY5Bz.mjs";
import { t as $$FieldRecordIndex } from "./FieldRecordIndex_BpeNQ-BE.mjs";
import { a as HasSource, r as EvidenceOf, t as FieldRecordEvidence } from "./FieldRecordEvidence_CSCLbKJf.mjs";
import { t as FieldRecordSeal } from "./FieldRecordSeal_DIDidE09.mjs";
import { t as FieldRecordStatus } from "./FieldRecordStatus_CrDhWr6D.mjs";
import { n as StampText, t as RouteText } from "./SemanticLedger_D8_hORS3.mjs";
import { Kt as createAstro, Z as $$RecordLedger, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
import { t as $$ActionRail } from "./ActionRail_KiqMpmqY.mjs";
import { t as $$EvidenceState } from "./EvidenceState_FlKPvUa0.mjs";
// Source/Component/Record/RecordHero.astro
createAstro("https://editor.land");
var $$RecordHero = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordHero;
	const { index, claim, route, status, relation, proposition, metadata, evidence, seal, action, treatment, kicker, lede, reference, schema, class: Class } = Astro.props;
	const Purpose = treatment?.toUpperCase();
	const Kicker = kicker ?? (Purpose === void 0 ? void 0 : `LAND / FIELD RECORD / ${Purpose}`);
	const Facts = treatment === "technical" || treatment === "instrument" ? "register" : "rest";
	const ActsFirst = treatment === "distribution";
	const Marker = index.replace(/^#\s*/, "");
	const Composed = Astro.slots.has("default");
	const Picture = evidence !== void 0 && HasSource(evidence.src) && evidence.alt !== void 0 ? {
		src: evidence.src,
		alt: evidence.alt
	} : void 0;
	const Reading = evidence === void 0 ? void 0 : EvidenceOf(evidence.state, Picture !== void 0 || Composed);
	const Tombstone = Reading !== void 0 && Reading.arm !== "rest" ? Reading : void 0;
	const HasEvidence = evidence !== void 0 || Composed;
	const SEAL = "m";
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(["record-hero", Class], "class:list")}${addAttribute(treatment, "data-treatment")}>
	<div${addAttribute(["record-hero__pair", HasEvidence ? null : "record-hero__pair--single"], "class:list")}>
		<div class="record-hero__record">
			${renderComponent($$result, "FieldRecordDataCard", $$FieldRecordDataCard, { "className": "record-hero__card" }, { "default": ($$result) => renderTemplate`
				<div class="record-hero__inset">
					${Kicker && renderTemplate`<p class="record-hero__kicker">${Kicker}</p>`}

					<div class="record-hero__mark">
						${renderComponent($$result, "FieldRecordIndex", $$FieldRecordIndex, { "index": Marker })}
						${seal && renderTemplate`${renderComponent($$result, "FieldRecordSeal", FieldRecordSeal, {
		"element": seal,
		"size": SEAL,
		"className": "record-hero__seal"
	})}`}
					</div>

					<h1 class="type-display record-hero__claim">
						${renderComponent($$result, "StampText", StampText, { "Line": claim })}
					</h1>

					${lede && renderTemplate`<p class="record-hero__lede">${lede}</p>`}

					${route && renderTemplate`<p class="record-hero__route">
							${renderComponent($$result, "RouteText", RouteText, { "Line": route })}
						</p>`}

					<div class="record-hero__status">
						${renderComponent($$result, "FieldRecordStatus", FieldRecordStatus, {
		"status": status.state,
		"tone": status.tone,
		"copy": status.copy
	})}
					</div>

					${ActsFirst && (action || reference) && renderTemplate`${renderComponent($$result, "ActionRail", $$ActionRail, {}, { "default": ($$result) => renderTemplate`${action && renderTemplate`${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": action.label,
		"href": action.href,
		"variant": action.variant ?? "button"
	})}`}${reference && renderTemplate`${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": reference.label,
		"href": reference.href,
		"variant": "record"
	})}`}` })}`}

					${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": metadata,
		"density": Facts,
		"class": "record-hero__facts"
	})}

					<div class="record-hero__blank" aria-hidden="true"></div>

					${relation && renderTemplate`<p class="record-hero__relation">${relation}</p>`}

					${proposition && renderTemplate`<p class="record-hero__proposition">
							${renderComponent($$result, "Mark", $$Mark, { "kind": "relation" })}${proposition}
						</p>`}

					${!ActsFirst && (action || reference) && renderTemplate`${renderComponent($$result, "ActionRail", $$ActionRail, {}, { "default": ($$result) => renderTemplate`${action && renderTemplate`${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": action.label,
		"href": action.href,
		"variant": action.variant ?? "button"
	})}`}${reference && renderTemplate`${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": reference.label,
		"href": reference.href,
		"variant": "record"
	})}`}` })}`}

					
					${schema && schema.length > 0 && renderTemplate`<p class="record-hero__schema">
							${schema.map((Label, Position) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
									${Position > 0 && renderTemplate`<span class="record-hero__schema-sep" aria-hidden="true">
											&#x2001;
										</span>`}
									<span class="record-hero__schema-label">${Label}</span>
								` })}`)}
						</p>`}
				</div>
			` })}
		</div>

		${HasEvidence && renderTemplate`<div class="record-hero__gutter" aria-hidden="true"></div>`}

		${HasEvidence && renderTemplate`<div class="record-hero__evidence">
				${Tombstone ? renderTemplate`${renderComponent($$result, "EvidenceState", $$EvidenceState, {
		"word": Tombstone.word ?? "UNAVAILABLE",
		"prefix": "record-hero__tombstone",
		"next": evidence?.next
	})}` : Picture ? renderTemplate`${renderComponent($$result, "FieldRecordEvidence", FieldRecordEvidence, {
		"src": Picture.src,
		"alt": Picture.alt,
		"position": evidence?.position,
		"className": "record-hero__plate"
	})}` : renderTemplate`${renderSlot($$result, $$slots["default"])}`}
			</div>`}
	</div>
</section>`;
}, "/Source/Component/Record/RecordHero.astro", void 0);
export { $$RecordHero as t };

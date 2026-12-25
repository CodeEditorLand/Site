import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { G as $$Folio, Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import { t as $$See } from "./See_rZDc1zYi.mjs";
// Source/Component/Detail/BandFoot.astro
createAstro("https://editor.land");
var $$BandFoot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BandFoot;
	const { index, part, see, seeLabel, seeState = "rest", seeKeys, figure, count, asOf, source, surface = "band", class: Class } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["detail-foot", Class], "class:list")}${addAttribute(surface, "data-surface")}>
	<div class="detail-foot__row">
		${seeState === "loading" ? renderTemplate`${renderComponent($$result, "See", $$See, {
		"class": "detail-foot__see",
		"items": see ?? [],
		"label": seeLabel,
		"state": "loading",
		"keys": seeKeys
	})}` : see && see.length > 0 ? renderTemplate`${renderComponent($$result, "See", $$See, {
		"class": "detail-foot__see",
		"items": see,
		"label": seeLabel
	})}` : null}

		${renderComponent($$result, "Folio", $$Folio, {
		"class": "detail-foot__folio",
		"index": index,
		"part": part,
		"figure": figure,
		"count": count,
		"asOf": asOf,
		"source": source
	})}
	</div>
</div>`;
}, "/Source/Component/Detail/BandFoot.astro", void 0);
export { $$BandFoot as t };

import { E as addAttribute, S as maybeRenderHead, r as spreadAttributes, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/UI/ActionRail.astro
createAstro("https://editor.land");
var $$ActionRail = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ActionRail;
	const { layout = "row", align, space = "group", label, className, class: Class, ...Rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute([
		"ActionRail",
		className,
		Class
	], "class:list")}${addAttribute(layout, "data-layout")}${addAttribute(align, "data-align")}${addAttribute(space, "data-space")}${spreadAttributes(Rest)}>
	${label && renderTemplate`<p class="ActionRail__label">${label}</p>`}
	${renderSlot($$result, $$slots["default"])}
</div>`;
}, "/Source/Component/UI/ActionRail.astro", void 0);
export { $$ActionRail as t };

import { E as addAttribute, S as maybeRenderHead, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Brand/FieldRecordIndex.astro
createAstro("https://editor.land");
var $$FieldRecordIndex = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FieldRecordIndex;
	const { index, className, class: Class } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute([
		"text-field-s font-mono uppercase tracking-widest",
		className,
		Class
	], "class:list")} style="color:var(--CardForeground)">
	# ${index}
</span>`;
}, "/Source/Component/Brand/FieldRecordIndex.astro", void 0);
export { $$FieldRecordIndex as t };

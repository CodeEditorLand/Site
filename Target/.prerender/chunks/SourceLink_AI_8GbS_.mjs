import { E as addAttribute, S as maybeRenderHead, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Record/SourceLink.astro
createAstro("https://editor.land");
var $$SourceLink = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SourceLink;
	const { href, label, class: Class } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p${addAttribute([Class], "class:list")}>
	<a${addAttribute(href, "href")} target="_blank" rel="noreferrer">
		<span aria-hidden="true">→</span>
		${" "}${label}
	</a>
</p>`;
}, "/Source/Component/Record/SourceLink.astro", void 0);
export { $$SourceLink as t };

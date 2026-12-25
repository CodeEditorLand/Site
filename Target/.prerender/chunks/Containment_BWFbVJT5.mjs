import { E as addAttribute, S as maybeRenderHead, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Mark/Containment.astro
createAstro("https://editor.land");
var $$Containment = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Containment;
	const { label, ink, class: Class } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(["Containment", Class], "class:list")}><span class="Containment__bracket" aria-hidden="true">〈</span><span class="Containment__label"${addAttribute(ink ? `color:${ink}` : void 0, "style")}>${label}</span><span class="Containment__bracket" aria-hidden="true">〉</span></span>`;
}, "/Source/Component/Mark/Containment.astro", void 0);
export { $$Containment as t };

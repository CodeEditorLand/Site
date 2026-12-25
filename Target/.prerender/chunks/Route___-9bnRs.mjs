import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
// Source/Component/Mark/Route.astro
createAstro("https://editor.land");
var $$Route = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Route;
	const { line, keyInk, valueInk, class: Class } = Astro.props;
	const Body = line.startsWith("/") ? line.slice(1) : line;
	const Colon = Body.indexOf(":");
	const Key = Colon === -1 ? Body : Body.slice(0, Colon);
	const Value = Colon === -1 ? void 0 : Body.slice(Colon + 1);
	const KeyStyle = keyInk === void 0 ? void 0 : `color:${keyInk}`;
	const ValueStyle = valueInk === void 0 ? void 0 : `color:${valueInk}`;
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(["Route", Class], "class:list")}>${renderComponent($$result, "Mark", $$Mark, { "kind": "slash" })}<span class="Route__key"${addAttribute(KeyStyle, "style")}>${Key}</span>${Value === void 0 ? null : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Mark", $$Mark, {
		"kind": "colon",
		"style": KeyStyle
	})}<span class="Route__value"${addAttribute(ValueStyle, "style")}>${Value}</span>` })}`}</span>`;
}, "/Source/Component/Mark/Route.astro", void 0);
export { $$Route as t };

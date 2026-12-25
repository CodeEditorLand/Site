import { d as renderComponent, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Shell/ShellRow.astro
createAstro("https://editor.land");
var $$ShellRow = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ShellRow;
	const { tracks = 2, floor = "record", as: Tag = "div", class: ClassName } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Tag", Tag, {
		"class:list": ["PageShell__row", ClassName],
		"data-tracks": tracks,
		"data-floor": floor === "own" ? void 0 : floor
	}, { "default": ($$result) => renderTemplate`
	${renderSlot($$result, $$slots["default"])}
` })}`;
}, "/Source/Component/Shell/ShellRow.astro", void 0);
export { $$ShellRow as t };

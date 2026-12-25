import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Shell/Split.astro
createAstro("https://editor.land");
var $$Split = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Split;
	const { ratio = "5/7", layout = "split", threshold = "pane", order = "leading", class: Class } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["ShellSplit", Class], "class:list")}${addAttribute(ratio, "data-ratio")}${addAttribute(layout, "data-layout")}${addAttribute(threshold, "data-threshold")}>
	<div class="ShellSplit__grid">
		${order === "trailing" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
				<div class="ShellSplit__trail">${renderSlot($$result, $$slots["trailing"])}</div>
				<div class="ShellSplit__seam" aria-hidden="true"></div>
				<div class="ShellSplit__lead">${renderSlot($$result, $$slots["leading"])}</div>
			` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
				<div class="ShellSplit__lead">${renderSlot($$result, $$slots["leading"])}</div>
				<div class="ShellSplit__seam" aria-hidden="true"></div>
				<div class="ShellSplit__trail">${renderSlot($$result, $$slots["trailing"])}</div>
			` })}`}
	</div>
</div>`;
}, "/Source/Component/Shell/Split.astro", void 0);
export { $$Split as t };

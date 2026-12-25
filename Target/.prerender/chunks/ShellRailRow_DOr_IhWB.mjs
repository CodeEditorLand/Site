import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Bt as TargetOf, Kt as createAstro, zt as Attributes } from "./Base_CTcmA8IC.mjs";
// Source/Component/Shell/ShellRailRow.astro
createAstro("https://editor.land");
var $$ShellRailRow = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ShellRailRow;
	const { mark, label, meta, note, href, current = false, kind = "location" } = Astro.props;
	const Row = href ? "a" : "span";
	const ClassName = href ? "ShellRail__row" : "ShellRail__row ShellRail__row--statement";
	const Current = current ? kind : void 0;
	const Tab = href === void 0 ? {} : Attributes(TargetOf(href));
	return renderTemplate`${renderComponent($$result, "Row", Row, {
		"class": ClassName,
		"href": href,
		"aria-current": Current,
		...Tab
	}, { "default": ($$result) => renderTemplate`
	${maybeRenderHead($$result)}<span class="ShellRail__row-mark" aria-hidden="true">${mark ?? ""}</span>
	<span class="ShellRail__row-body">
		<span class="ShellRail__row-label">${label}</span>
		${note ? renderTemplate`<span class="ShellRail__row-note">${note}</span>` : null}
	</span>
	${meta ? renderTemplate`<span class="ShellRail__row-meta">${meta}</span>` : null}` })}`;
}, "/Source/Component/Shell/ShellRailRow.astro", void 0);
export { $$ShellRailRow as t };

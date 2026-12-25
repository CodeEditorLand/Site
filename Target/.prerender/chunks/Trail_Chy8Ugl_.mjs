import { E as addAttribute, S as maybeRenderHead, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Route/Trail.astro
createAstro("https://editor.land");
var $$Trail = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Trail;
	const { trail, label: Label = "Breadcrumb", class: Class } = Astro.props;
	const Last = trail.length - 1;
	return renderTemplate`${trail.length === 0 ? null : renderTemplate`${maybeRenderHead($$result)}<nav${addAttribute(["trail", Class], "class:list")}${addAttribute(Label, "aria-label")}>
			<ol class="trail__list">
				${trail.map((Item, Index) => renderTemplate`<li class="trail__item">
						${Index === Last ? renderTemplate`<span class="trail__current" aria-current="page">
								${Item.label}
							</span>` : Item.href ? renderTemplate`<a class="trail__link"${addAttribute(Item.href, "href")}>
								${Item.label}
							</a>` : renderTemplate`<span class="trail__statement">${Item.label}</span>`}
					</li>`)}
			</ol>
		</nav>`}`;
}, "/Source/Component/Route/Trail.astro", void 0);
export { $$Trail as t };

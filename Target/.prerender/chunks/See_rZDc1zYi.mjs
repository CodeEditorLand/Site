import { E as addAttribute, S as maybeRenderHead, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Detail/See.astro
createAstro("https://editor.land");
var $$See = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$See;
	const { items, label = "SEE", ariaLabel = "Cross-references", class: Class, state = "rest", keys } = Astro.props;
	const LoadingKeys = keys ?? ["ROUTE", "REASON"];
	const References = items.filter((Item) => Item.reason.trim().length > 0);
	return renderTemplate`${state === "loading" ? renderTemplate`${maybeRenderHead($$result)}<nav${addAttribute(["detail-see", Class], "class:list")}${addAttribute(ariaLabel, "aria-label")} data-state="loading" aria-busy="true">
		<p class="detail-see__register">
			<span class="detail-see__mark" aria-hidden="true"><span class="MarkRelation"></span></span>
			${label}
		</p>

		<ul class="detail-see__list">
			${LoadingKeys.map((Key) => renderTemplate`<li class="detail-see__row detail-see__row--loading">
					<span class="detail-see__route">${Key}:</span>
					<span class="detail-see__bar" aria-hidden="true"></span>
				</li>`)}
		</ul>
	</nav>` : References.length > 0 ? renderTemplate`<nav${addAttribute(["detail-see", Class], "class:list")}${addAttribute(ariaLabel, "aria-label")}>
		<p class="detail-see__register">
			<span class="detail-see__mark" aria-hidden="true"><span class="MarkRelation"></span></span>
			${label}
		</p>

		<ul class="detail-see__list">
			${References.map((Item) => renderTemplate`<li class="detail-see__row">
					<a class="detail-see__route"${addAttribute(Item.href, "href")}>
						${Item.route}
					</a>
					<span class="detail-see__reason">${Item.reason}</span>
				</li>`)}
		</ul>
	</nav>` : null}`;
}, "/Source/Component/Detail/See.astro", void 0);
export { $$See as t };

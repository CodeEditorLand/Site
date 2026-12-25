import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, r as spreadAttributes, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Et as Padded, Kt as createAstro } from "./Base_CTcmA8IC.mjs";
// Source/Component/UI/Fold/Fold.astro
createAstro("https://editor.land");
var $$Fold = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Fold;
	const { Items = [], Name = "ON THIS PAGE", Count, Segment, Status, Head = false, Resolve = false, Open = false, Id, Wide = false, Empty, Attrs, class: Class } = Astro.props;
	const Figure = typeof Count === "number" ? Padded(Count) : Count ?? Padded(Items.length);
	const Spoken = Status ?? [
		Name,
		Segment,
		Figure
	].filter(Boolean).join(", ");
	const HasBody = Astro.slots.has("Body");
	return renderTemplate`${maybeRenderHead($$result)}<details${addAttribute([
		"Fold",
		Wide && "Fold--wide",
		Head && "Fold--head",
		Resolve && "Fold--resolve",
		Open && "Fold--still",
		Class
	], "class:list")}${addAttribute(Id, "id")}${addAttribute(Open || void 0, "open")}${spreadAttributes(Attrs)}>
	<summary class="Fold__Summary">
		<span class="register-line__spoken">${Spoken}</span>

		<span class="Fold__Printed" aria-hidden="true">
			${Status ? renderTemplate`<span class="Fold__Name">${Status}</span>` : Head ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
						<span class="Fold__Name">${Name}</span>
						<span class="Fold__Count">${Figure}</span>
					` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
						<span class="Fold__Mark">#</span>
						<span class="Fold__Name">${Name}</span>
						${Segment ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
								<span class="Fold__Rule">/</span>
								<span class="Fold__Segment">${Segment}</span>
							` })}` : null}
						<span class="Fold__Rule">/</span>
						<span class="Fold__Count">${Figure}</span>
					` })}`}
			${Head ? null : renderTemplate`<span class="Fold__Words">
					<span class="Fold__Word Fold__Word--open">OPEN</span>
					<span class="Fold__Word Fold__Word--close">CLOSE</span>
				</span>`}
		</span>
		${Astro.slots.has("Aside") && renderTemplate`<span class="Fold__Aside">
				${renderSlot($$result, $$slots["Aside"])}
			</span>`}
		
		<span class="Fold__Disclosure MarkFold" aria-hidden="true"></span>
	</summary>

	${HasBody ? renderTemplate`<div class="Fold__Body">
				${renderSlot($$result, $$slots["Body"])}
			</div>` : Items.length > 0 ? renderTemplate`<ol class="Fold__List">
				${Items.map((Item) => renderTemplate`<li>
						<a class="Fold__Row"${addAttribute(Item.Href, "href")}>
							<span class="Fold__Index">${Item.Index}</span>
							<span class="Fold__Label">${Item.Label}</span>
							${Item.Meta ? renderTemplate`<span class="Fold__Meta">${Item.Meta}</span>` : null}
						</a>
					</li>`)}
			</ol>` : renderTemplate`<div class="Fold__Empty">
				<p class="Fold__EmptyMark">
					<b aria-hidden="true">◎</b>
					<span>NO SECTION</span>
				</p>
				<p class="Fold__EmptyLine">
					<span class="MarkRelation" aria-hidden="true"></span>${Empty}
				</p>
			</div>`}
</details>`;
}, "/Source/Component/UI/Fold/Fold.astro", void 0);
export { $$Fold as t };

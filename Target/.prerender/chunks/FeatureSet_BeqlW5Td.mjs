import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { $ as $$Register, Kt as createAstro, Ot as RegisterOf } from "./Base_CTcmA8IC.mjs";
import { c as JellyCardFill, i as $$RecordAnatomy, n as $$RecordCard, o as $$ElementRecordHead, s as $$Arrow } from "./ElementCard_k89y3aJy.mjs";
// Source/Component/Home/FeatureCard.astro
createAstro("https://editor.land");
var $$FeatureCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FeatureCard;
	const { card } = Astro.props;
	const Seal = card.SealName;
	const Fill = JellyCardFill(card.SealName);
	const Mark = {
		kind: "figure",
		element: Seal
	};
	const Destination = card.Href;
	return renderTemplate`${renderComponent($$result, "RecordCard", $$RecordCard, {
		"kind": "feature",
		"style": `--card-fill:${Fill}`
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "RecordAnatomy", $$RecordAnatomy, { "card": card }, { "after-route": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="home-record__link-row">
			${Destination === void 0 ? renderTemplate`<span class="home-record__link">${card.Title}</span>` : renderTemplate`<a class="home-record__link"${addAttribute(Destination, "href")} target="_blank" rel="noopener noreferrer">
						${card.Title}: ${renderComponent($$result, "Arrow", $$Arrow, {})}
					</a>`}
		</div>` })}
`,
		"head": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "head" }, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "ElementRecordHead", $$ElementRecordHead, {
			"index": card.Index,
			"seal": Mark
		})}
	` })}`
	})}`;
}, "/Source/Component/Home/FeatureCard.astro", void 0);
// Source/Component/Home/FeatureSet.astro
createAstro("https://editor.land");
var $$FeatureSet = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FeatureSet;
	const { cards, of, layout = "seamed", as: Tag = "div", empty, label = "RECORDS", class: ClassName } = Astro.props;
	const IdentityOf = (Card) => Card.SealName;
	const Ceiling = (Count) => {
		if (Count <= 1) return 1;
		if (Count % 3 === 0) return 3;
		if (Count % 2 === 0) return 2;
		return 3;
	};
	const Support = layout === "leading" ? Math.max(cards.length - 1, 0) : cards.length;
	const CeilingOf = Ceiling(Support);
	const Remainder = CeilingOf === 0 ? 0 : Support % CeilingOf;
	const Universe = of === void 0 ? void 0 : new Set(of.map(IdentityOf));
	const Drawn = Universe !== void 0 && cards.every((Card) => Universe.has(IdentityOf(Card)));
	const Selection = of !== void 0 && Drawn && cards.length < of.length ? {
		register: RegisterOf(label, cards),
		total: of.length
	} : void 0;
	const Absent = cards.length === 0;
	return renderTemplate`${Absent ? renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(["feature-set__empty", ClassName], "class:list")}>
			${empty.key && renderTemplate`<span class="feature-set__empty-key">${empty.key}</span>`}
			${empty.key && " "}
			<span class="feature-set__empty-value">${empty.value}</span>
			${empty.note && renderTemplate`<span class="feature-set__empty-note">${empty.note}</span>`}
		</p>` : renderTemplate`<div${addAttribute(["feature-set", ClassName], "class:list")}${addAttribute(layout, "data-layout")}>
			${renderComponent($$result, "Tag", Tag, {
		"class": "PageShell__row feature-set__row",
		"data-count": cards.length,
		"data-remainder": Remainder,
		"data-tracks": CeilingOf,
		"style": `--row-tracks:${CeilingOf}`
	}, { "default": ($$result) => renderTemplate`${Astro.slots.has("default") ? renderTemplate`${renderSlot($$result, $$slots["default"])}` : cards.map((Card) => Tag === "div" ? renderTemplate`${renderComponent($$result, "FeatureCard", $$FeatureCard, { "card": Card })}` : renderTemplate`<li class="feature-set__item">
								${renderComponent($$result, "FeatureCard", $$FeatureCard, { "card": Card })}
							</li>`)}` })}

			${Selection && renderTemplate`<div class="feature-set__subset">
					
					${renderComponent($$result, "Register", $$Register, {
		"register": Selection.register,
		"class": "feature-set__subset-register"
	})}

					<p class="feature-set__subset-row">
						<span class="feature-set__subset-key">SELECTION:</span>${" "}
						${`${String(cards.length).padStart(2, "0")} OF ${String(Selection.total).padStart(2, "0")}`}
					</p>
				</div>`}
		</div>`}`;
}, "/Source/Component/Home/FeatureSet.astro", void 0);
export { $$FeatureCard as n, $$FeatureSet as t };

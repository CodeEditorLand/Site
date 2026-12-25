import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { n as ElementCards, r as ElementEmpty } from "./Architecture_CdQx1xP4.mjs";
import { n as HomeBands, r as Sequence, t as BandOf } from "./Band_CWqymIlX.mjs";
import { K as GetI18n, Kt as createAstro, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
import { n as IntervalOf, t as HeadingIDOf } from "./Band_CY2lTGID.mjs";
import { t as $$ElementCard } from "./ElementCard_k89y3aJy.mjs";
// Source/Component/Home/StampRun.astro
createAstro("https://editor.land");
var $$StampRun = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$StampRun;
	const { spans } = Astro.props;
	const Ink = (Value) => Value === void 0 ? void 0 : `color:${Value}`;
	return renderTemplate`${spans.map((Span) => "Mark" in Span ? renderTemplate`${renderComponent($$result, "Mark", $$Mark, {
		"kind": Span.Mark,
		"tone": Span.Tone,
		"inline": true,
		"style": Ink(Span.Ink)
	})}` : renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(Ink(Span.Ink), "style")}>${Span.Text}</span>`)}`;
}, "/Source/Component/Home/StampRun.astro", void 0);
// Source/Component/Home/RegisterLine.astro
createAstro("https://editor.land");
var $$RegisterLine = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RegisterLine;
	const { series, index = "01", name, class: Class } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(["home-band__kicker", Class], "class:list")}>
	${series && renderTemplate`<span class="home-band__marker">${`# ${series}_${index}`}</span>`}
	${series && renderTemplate`<span class="home-band__route" aria-hidden="true">
			/
		</span>`}
	<span class="home-band__name">${name}</span>
</p>`;
}, "/Source/Component/Home/RegisterLine.astro", void 0);
// Source/Component/Home/Band.astro
createAstro("https://editor.land");
var $$Band = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Band;
	const { head, series, index = "01", rhythm = "beat" } = Astro.props;
	const HeadingID = HeadingIDOf(head.ID);
	const RunOf = (Line) => {
		const Label = Line.Label === void 0 ? [] : [{ Text: Line.Label }, { Mark: "colon" }];
		const Body = Line.Terms ?? (Line.Text === void 0 ? [] : [{ Text: Line.Text }]);
		return [...Label, ...Body];
	};
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(head.ID, "id")}${addAttribute(HeadingID, "aria-labelledby")} class="home-band"${addAttribute(IntervalOf(rhythm), "data-interval")}>
	<div class="home-band__inner">
		<div class="home-band__head">
			${renderComponent($$result, "RegisterLine", $$RegisterLine, {
		"series": series,
		"index": index,
		"name": head.Kicker
	})}

			<h2 class="home-band__heading"${addAttribute(HeadingID, "id")}>
				${head.Heading}
			</h2>

			${head.Standfirst && renderTemplate`<p class="home-band__standfirst">${head.Standfirst}</p>`}

			${head.Stamp && renderTemplate`<div class="home-band__stamp">
					${head.Stamp.map((Line) => renderTemplate`<span class="home-band__stamp-line">${renderComponent($$result, "StampRun", $$StampRun, { "spans": RunOf(Line) })}</span>`)}
				</div>`}
		</div>

		<div class="home-band__body">
			${renderSlot($$result, $$slots["default"])}
		</div>
	</div>
</section>`;
}, "/Source/Component/Home/Band.astro", void 0);
// Source/Component/Home/ArchitectureBand.astro
createAstro("https://editor.land");
var $$ArchitectureBand = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArchitectureBand;
	const T = GetI18n();
	const Head = Astro.props.head ?? BandOf(HomeBands(T), "testimonials");
	const Depth = Astro.props.depth;
	const Anchor = Astro.props.anchor;
	const Groups = Astro.props.groups ?? [];
	const Cards = Astro.props.cards ?? (Groups.length > 0 ? Groups.flatMap((Group) => Group.Cards) : ElementCards(T));
	const Empty = Astro.props.empty ?? ElementEmpty;
	const Flow = Astro.props.flow ?? "wall";
	const Treatment = Astro.props.treatment;
	const Breaks = new Set(Astro.props.breakBefore ?? []);
	const CountOf = (Length) => String(Length).padStart(2, "0");
	const SpanAt = (Index, Length) => {
		if (Treatment === void 0) return;
		if (Treatment === "ledger") return 12;
		if (Treatment === "editorial") {
			if (Length === 1) return 12;
			if (Index === 0) return Length === 2 ? 8 : 12;
			const Supports = Length - 1;
			return Supports <= 2 ? 6 : Supports === 3 ? 4 : 6;
		}
		if (Length <= 2) return 6;
		if (Length % 3 === 0) return 4;
		if (Length % 3 === 1) return 6;
		return Index >= Length - 2 ? 6 : 4;
	};
	return renderTemplate`${renderComponent($$result, "Band", $$Band, {
		"head": Head,
		"series": "CLASSIFICATION",
		"rhythm": Sequence.testimonials
	}, { "default": ($$result) => renderTemplate`
	${maybeRenderHead($$result)}<div class="home-element__wall">
		${Cards.length === 0 ? renderTemplate`<p class="home-element__empty">
					${Empty.key && renderTemplate`<span class="home-element__empty-key">${Empty.key}</span>`}
					${Empty.key && " "}
					<span class="home-element__empty-value">${Empty.value}</span>
					${Empty.note && renderTemplate`<span class="home-element__empty-note">${Empty.note}</span>`}
				</p>` : Groups.length > 0 ? Groups.map((Group, GroupIndex) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
						<div class="home-element__group"${addAttribute(Group.Key, "data-group")}${addAttribute(Anchor === void 0 ? void 0 : `${Anchor}-${Group.Key}`, "id")}>
							${Treatment === "territories" && renderTemplate`<span class="home-element__group-index">
									${CountOf(GroupIndex + 1)}
								</span>`}

							<h3 class="home-element__group-name">${Group.Name}</h3>

							<span class="home-element__group-count">
								${CountOf(Group.Cards.length)}
							</span>

							<p class="home-element__group-note">${Group.Note}</p>
						</div>

						<div class="home-element__grid"${addAttribute(Flow, "data-flow")}${addAttribute(Group.Cards.length, "data-count")}${addAttribute(Group.Key, "data-group")}${addAttribute(Treatment, "data-treatment")}>
							${Group.Cards.map((Card, Index) => renderTemplate`${renderComponent($$result, "ElementCard", $$ElementCard, {
		"card": Card,
		"depth": Depth,
		"treatment": Treatment,
		"span": SpanAt(Index, Group.Cards.length)
	})}`)}
						</div>
					` })}`) : renderTemplate`<div class="home-element__grid"${addAttribute(Flow, "data-flow")}${addAttribute(Cards.length, "data-count")}${addAttribute(Treatment, "data-treatment")}>
					${Cards.map((Card, Index) => renderTemplate`${renderComponent($$result, "ElementCard", $$ElementCard, {
		"card": Card,
		"depth": Depth,
		"treatment": Treatment,
		"span": SpanAt(Index, Cards.length),
		"rowStart": Flow === "sequence" && Breaks.has(Index)
	})}`)}
				</div>`}
	</div>
` })}`;
}, "/Source/Component/Home/ArchitectureBand.astro", void 0);
export { $$StampRun as i, $$Band as n, $$RegisterLine as r, $$ArchitectureBand as t };

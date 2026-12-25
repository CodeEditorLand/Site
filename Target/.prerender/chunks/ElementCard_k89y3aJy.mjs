import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as ElementFill } from "./SemanticColor_iyZ3TxI8.mjs";
import { Kt as createAstro, Ot as RegisterOf, Z as $$RecordLedger, ct as $$Mark, ot as Tone } from "./Base_CTcmA8IC.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { n as SealNeutral, t as FieldRecordSeal } from "./FieldRecordSeal_DIDidE09.mjs";
import { t as $$Containment } from "./Containment_BWFbVJT5.mjs";
// Source/Component/Dynamic/Interface/Card/Jelly.ts
/**
* THE UNMAPPED ELEMENT - the ink surface's adverse state.
*
* A hue chosen by hashing the element's or the badge's name (FNV-1a) is an
* invented colour: no reader can decode it, two names that hash alike get one
* hue, and it collides with the spine palette where a hue MEANS a protocol. It
* is the exact defect this palette exists to prevent: "when a shade drifts, it
* looks approximate". A card whose element the system does not know takes the
* neutral insert (`--Card`, the white information box), and a badge whose
* domain the rules do not match takes `--Mute` (the creme recess). Both are
* honest: the surface says "this is a record, and this badge claims no domain"
* instead of claiming one at random.
*
* A caller that needs a stable ORDER rather than a stable colour sorts by name,
* which is legible, and the two predicates below are how a caller prints the
* absence instead of painting it.
*/
var JellyCardFill = (Id) => ElementFill(Id) ?? "var(--Card)";
// Source/Component/Home/Arrow.astro
var $$Arrow = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<svg class="home-record__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
	<path d="M15 3h6v6"></path>
	<path d="M10 14 21 3"></path>
	<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
</svg>`;
}, "/Source/Component/Home/Arrow.astro", void 0);
// Source/Component/Home/ElementRecordHead.astro
createAstro("https://editor.land");
var $$ElementRecordHead = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ElementRecordHead;
	const { index, seal, name, glyph, href, rank = "record", orientation = "index" } = Astro.props;
	const Figure = seal.kind === "figure" ? seal : void 0;
	const SealSize = orientation === "index" ? "s" : rank === "page" ? "l" : "m";
	const PageRank = rank === "page";
	const External = href !== void 0 && /^https?:/i.test(href);
	return renderTemplate`${maybeRenderHead($$result)}<div class="home-record__identity"${addAttribute(orientation, "data-orientation")}${addAttribute(rank, "data-rank")}>
	<div class="home-record__head">
		<span class="home-record__index">${index}</span>

		<span class="home-record__seal" aria-hidden="true">
			${Figure === void 0 ? renderTemplate`${renderComponent($$result, "SpecimenSeal", SealNeutral, { "className": "home-record__figure" })}` : renderTemplate`${renderComponent($$result, "FieldRecordSeal", FieldRecordSeal, {
		"element": Figure.element,
		"size": SealSize,
		"className": "home-record__figure"
	})}`}
		</span>
	</div>

	${name !== void 0 && renderTemplate`<div class="home-record__name-row">
				${PageRank ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
						<h1 class="home-record__name home-record__name--page">${name}</h1>

						${glyph !== void 0 && renderTemplate`<span class="home-record__glyph" aria-hidden="true">
								${glyph}
							</span>`}` })}` : href === void 0 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
						<span class="home-record__name">${name}</span>

						${glyph !== void 0 && renderTemplate`<span class="home-record__glyph" aria-hidden="true">
								${glyph}
							</span>`}` })}` : renderTemplate`<a class="home-record__name-link"${addAttribute(href, "href")}${addAttribute(External ? "_blank" : void 0, "target")}${addAttribute(External ? "noopener noreferrer" : void 0, "rel")}>
						<span class="home-record__name">${name}</span>

						${glyph !== void 0 && renderTemplate`<span class="home-record__glyph" aria-hidden="true">
								${glyph}
							</span>`}

						<span class="home-record__source">
							${renderComponent($$result, "Arrow", $$Arrow, {})}
						</span>
					</a>`}
			</div>`}
</div>`;
}, "/Source/Component/Home/ElementRecordHead.astro", void 0);
// Source/Component/Home/Tone.ts
/**
* Tone - the STATUS vocabulary's three tones, resolved for the homepage's cards.
*
* `DESIGN-COMPLETE.md` §1.5 fixes the vocabulary and the tones with it: `ink`
* for READY / LOADING / UNAVAILABLE / INTERRUPTED, `specimen` for ACTIVE /
* VERIFIED, `quiet` for PREPARING / ARCHIVED - and "green never means positive in
* general". The tone is what keeps that true: PREPARING and ACTIVE are two
* different claims and must not wear one ink.
*
* ─── WHY THIS FILE NO LONGER HOLDS THE TABLE ──────────────────────────────
* It used to: three sets and a second copy of §1.5's mapping, beside the one
* `Surface/State.ts` owns. A copy of a vocabulary is a copy that drifts - the
* ledger, the matrix, a badge and this row would each answer for the same word,
* and the first to fall behind would print an ink no other carrier prints. So the
* table stays where it is (`SemanticsByWord`), and this file keeps the one thing
* the homepage's rows need and the vocabulary deliberately does not give: a
* TOTAL answer.
*
* `Tone` answers `undefined` for a word outside the eight, because a word outside
* the eight is not a state. A record's STATUS row must still print, so an unknown
* word takes `ink` - a status the vocabulary does not know is not allowed to
* authenticate itself, and it is not allowed to vanish either.
*
* The name and the signature are unchanged: three card families on this page
* print a status through this function (the feature record, the element record
* and the platform row), and none of them changed when the table moved.
*/
/** Resolve a status value's tone; a word outside the vocabulary takes `ink`. */
var ToneOf = (Value) => Tone(Value) ?? "ink";
// Source/Component/Home/RecordAnatomy.astro
createAstro("https://editor.land");
var $$RecordAnatomy = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordAnatomy;
	const { card } = Astro.props;
	return renderTemplate`${card.Stamp.length > 0 && renderTemplate`${maybeRenderHead($$result)}<div class="home-record__stamps">
		${card.Stamp.map((Line) => renderTemplate`<p class="home-record__stamp">
				${renderComponent($$result, "Containment", $$Containment, {
		"label": Line,
		"ink": "var(--MuteForeground)"
	})}
			</p>`)}
	</div>`}

<div class="home-record__route">
	<p class="home-record__route-line">
		${renderComponent($$result, "Mark", $$Mark, { "kind": "slash" })}<span class="home-record__route-key">${card.Route.Key}</span>${renderComponent($$result, "Mark", $$Mark, {
		"kind": "colon",
		"style": "color:var(--SemanticSky)"
	})}<span class="home-record__route-value">${card.Route.Value}</span>
	</p>
	<p class="home-record__service">${card.Service}</p>
</div>

${renderSlot($$result, $$slots["after-route"])}

<div class="home-record__status">
	<span class="home-record__status-key">${card.Status.Label}${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</span><span class="home-record__status-value"${addAttribute(ToneOf(card.Status.Value), "data-tone")}>${card.Status.Value}</span>
</div>

<dl class="home-record__meta">
	${card.Metadata.map((Row) => renderTemplate`<div class="home-record__row">
			<dt class="home-record__key">${Row.Label}${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
			<dd class="home-record__value">${Row.Value}</dd>
		</div>`)}
</dl>

${renderSlot($$result, $$slots["default"])}`;
}, "/Source/Component/Home/RecordAnatomy.astro", void 0);
// Source/Component/UI/Card.astro
createAstro("https://editor.land");
var $$Card = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Card;
	const { className, class: Class, state, ...Rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "jelly-card", "jelly-card", {
		"class:list": [
			"CardMaterial",
			className,
			Class
		],
		"data-slot": "card",
		"data-state": state,
		...Rest
	}, { "default": ($$result) => renderTemplate`
	${renderSlot($$result, $$slots["default"])}
` })}`;
}, "/Source/Component/UI/Card.astro", void 0);
// Source/Component/Home/RecordCard.astro
createAstro("https://editor.land");
var $$RecordCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordCard;
	const { kind, class: Class, ...Rest } = Astro.props;
	const Shell = [
		"home-card",
		`home-${kind}`,
		Class
	].filter(Boolean).join(" ");
	return renderTemplate`${renderComponent($$result, "Card", $$Card, {
		"class": Shell,
		...Rest
	}, { "default": ($$result) => renderTemplate`
	${maybeRenderHead($$result)}<article class="home-record">
		${renderSlot($$result, $$slots["head"])}
		${renderSlot($$result, $$slots["default"])}
	</article>
` })}`;
}, "/Source/Component/Home/RecordCard.astro", void 0);
// Source/Component/Home/ElementCard.astro
createAstro("https://editor.land");
var $$ElementCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ElementCard;
	const { card, depth = card.Depth, rank = "record", rowStart = false, treatment, span } = Astro.props;
	const SpanOf = (Value) => Number.isFinite(Value) ? Math.min(12, Math.max(1, Math.round(Value))) : 6;
	const Span = SpanOf(span ?? card.Span);
	const Seal = card.SealName;
	const Fill = JellyCardFill(card.SealName);
	const Orientation = treatment === "ledger" || treatment === "territories" ? "index" : depth === "compact" ? "index" : "portrait";
	const Repository = card.Source?.split("/").filter(Boolean).pop();
	const Origin = Repository === void 0 ? void 0 : `LAND/ELEMENT/${Repository}`;
	const Mark = card.Seal === "symbol" ? { kind: "symbol" } : {
		kind: "figure",
		element: Seal
	};
	const RegisterRows = card.Register.map((Row) => ({
		key: `${Row.Label}:`,
		value: Row.Value,
		note: Row.Note,
		code: Row.Code,
		links: Row.Href === void 0 ? void 0 : [{
			text: Row.Value,
			href: Row.Href
		}]
	}));
	const ManualRoute = card.Register.find((Row) => Row.Label === "MANUAL")?.Value ?? "UNAVAILABLE";
	const TraceSteps = card.Trace.map((Step) => ({
		index: Step.Index,
		path: Step.Path,
		note: Step.Note
	}));
	return renderTemplate`${renderComponent($$result, "RecordCard", $$RecordCard, {
		"kind": "element",
		"data-depth": depth,
		"data-treatment": treatment,
		"data-span": Span,
		"data-wall-break": rowStart ? "" : void 0,
		"style": `--masonry-col:${Span};--portrait-fill:${Fill}`
	}, {
		"default": ($$result) => renderTemplate`
	

	${card.Chips.length > 0 && renderTemplate`${maybeRenderHead($$result)}<ul class="home-record__chips">
				${card.Chips.map((Chip) => renderTemplate`<li class="home-record__chip">
						${renderComponent($$result, "jelly-badge", "jelly-badge", {
			"shape": "square",
			"style": "--jelly-fill:var(--OSMacOSMute);--jelly-label:var(--CardForeground);--jelly-badge-radius:0;--jelly-badge-font-size:14px"
		}, { "default": ($$result) => renderTemplate`
							${Chip}
						` })}
					</li>`)}
			</ul>`}${Origin !== void 0 && renderTemplate`<p class="home-record__origin">
				<span class="home-record__origin-key">SOURCE:</span>
				<a class="home-record__origin-link"${addAttribute(card.Source, "href")} target="_blank" rel="noopener noreferrer">
					${Origin}
				</a>
			</p>`}${renderComponent($$result, "RecordAnatomy", $$RecordAnatomy, { "card": card }, { "default": ($$result) => renderTemplate`
		<p class="home-record__body">${card.Body}</p>

		${depth !== "compact" && renderTemplate`<div class="home-record__working">
					${renderComponent($$result, "RecordLedger", $$RecordLedger, {
			"rows": RegisterRows,
			"density": "register",
			"register": RegisterOf("WORKING", RegisterRows),
			"state": RegisterRows.length === 0 ? "empty" : "rest",
			"empty": "NO WORKING IS RECORDED FOR THIS ELEMENT YET: THE RECORD PRINTS ITS OWN FACTS AND NAMES NO SOURCE."
		})}

					${depth === "working" && renderTemplate`${renderComponent($$result, "RecordTrace", $$RecordTrace, { "trace": {
			steps: TraceSteps,
			label: card.Title,
			source: ManualRoute,
			empty: "NO TRACE IS RECORDED FOR THIS ELEMENT: ITS MANUAL PAGE NAMES NO FILE."
		} })}`}
				</div>`}` })}
`,
		"head": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "head" }, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "ElementRecordHead", $$ElementRecordHead, {
			"index": card.Index,
			"seal": Mark,
			"name": card.Title,
			"glyph": card.Glyph,
			"href": card.Href,
			"rank": rank,
			"orientation": Orientation
		})}
	` })}`
	})}`;
}, "/Source/Component/Home/ElementCard.astro", void 0);
export { ToneOf as a, JellyCardFill as c, $$RecordAnatomy as i, $$RecordCard as n, $$ElementRecordHead as o, $$Card as r, $$Arrow as s, $$ElementCard as t };

import { E as addAttribute, S as maybeRenderHead, d as renderComponent, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, ct as $$Mark, ot as Tone } from "./Base_CTcmA8IC.mjs";
// Source/Component/Record/RecordPair.astro
createAstro("https://editor.land");
var $$RecordPair = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordPair;
	const { pair, surface = "card", class: Class } = Astro.props;
	const LabelTag = pair.heading ?? "span";
	if (pair.left.subject && pair.right.subject) console.warn("RecordPair: both pods are marked subject - only the left one renders as the subject.");
	const Paragraphs = (Body) => Body.split(/\n{2,}/).map((Paragraph) => Paragraph.trim()).filter(Boolean);
	const BodyOf = (Side, Pod) => {
		const HasSlot = Astro.slots.has(Side);
		const HasProse = (Pod.body ?? "") !== "";
		if (HasSlot && HasProse) console.warn(`RecordPair: the ${Side} pod carries both prose and a block - the block renders and the prose is dropped.`);
		return {
			HasSlot,
			HasProse
		};
	};
	const Left = BodyOf("left", pair.left);
	const Right = BodyOf("right", pair.right);
	const ToneOf = (Pod) => Pod.state ? Tone(Pod.state.toUpperCase()) ?? "ink" : "ink";
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute([
		"record-pair",
		`record-pair--${surface}`,
		Class
	], "class:list")}>
	<div class="record-pair__pods">
		<div${addAttribute([
		"record-pair__pod",
		"record-pair__pod--left",
		pair.left.subject ? "record-pair__pod--subject" : null
	], "class:list")}>
			<div class="record-pair__bar">
				${renderComponent($$result, "LabelTag", LabelTag, { "class:list": ["record-pair__label", pair.heading ? "record-pair__label--heading" : null] }, { "default": ($$result) => renderTemplate`${pair.left.label}` })}
				${pair.left.state ? renderTemplate`<span class="record-pair__state"${addAttribute(ToneOf(pair.left), "data-tone")}>
						${renderComponent($$result, "Mark", $$Mark, {
		"kind": "square",
		"tone": ToneOf(pair.left),
		"size": "attested"
	})}
						<span class="record-pair__state-key">STATUS:</span>
						${pair.left.state.toUpperCase()}
					</span>` : null}
			</div>
			<div class="record-pair__body">
				${Left.HasSlot ? renderTemplate`${renderSlot($$result, $$slots["left"])}` : Left.HasProse ? Paragraphs(pair.left.body ?? "").map((Paragraph) => renderTemplate`<p>${Paragraph}</p>`) : pair.left.empty ? renderTemplate`<p class="record-pair__empty">
						<span class="record-pair__empty-mark" aria-hidden="true">
							&#9678;
						</span>
						${pair.left.empty}
					</p>` : null}
				${pair.left.note ? renderTemplate`<p class="record-pair__note">
						<span class="record-pair__note-key">SOURCE:</span>
						${pair.left.note}
					</p>` : null}
			</div>
		</div>

		<div${addAttribute(["record-pair__gutter", pair.relation && "record-pair__gutter--relation"], "class:list")}${addAttribute(pair.relation ? void 0 : "true", "aria-hidden")}>
			${pair.relation ? renderTemplate`<span class="record-pair__relation">
					<span class="record-pair__relation-mark" aria-hidden="true">
						&#8627;
					</span>
					${" "}
					${pair.relation}
				</span>` : null}
		</div>

		<div${addAttribute([
		"record-pair__pod",
		"record-pair__pod--right",
		!pair.left.subject && pair.right.subject ? "record-pair__pod--subject" : null
	], "class:list")}>
			<div class="record-pair__bar">
				${renderComponent($$result, "LabelTag", LabelTag, { "class:list": ["record-pair__label", pair.heading ? "record-pair__label--heading" : null] }, { "default": ($$result) => renderTemplate`${pair.right.label}` })}
				${pair.right.state ? renderTemplate`<span class="record-pair__state"${addAttribute(ToneOf(pair.right), "data-tone")}>
						${renderComponent($$result, "Mark", $$Mark, {
		"kind": "square",
		"tone": ToneOf(pair.right),
		"size": "attested"
	})}
						<span class="record-pair__state-key">STATUS:</span>
						${pair.right.state.toUpperCase()}
					</span>` : null}
			</div>
			<div class="record-pair__body">
				${Right.HasSlot ? renderTemplate`${renderSlot($$result, $$slots["right"])}` : Right.HasProse ? Paragraphs(pair.right.body ?? "").map((Paragraph) => renderTemplate`<p>${Paragraph}</p>`) : pair.right.empty ? renderTemplate`<p class="record-pair__empty">
						<span class="record-pair__empty-mark" aria-hidden="true">
							&#9678;
						</span>
						${pair.right.empty}
					</p>` : null}
				${pair.right.note ? renderTemplate`<p class="record-pair__note">
						<span class="record-pair__note-key">SOURCE:</span>
						${pair.right.note}
					</p>` : null}
			</div>
		</div>
	</div>
	${pair.caption ? renderTemplate`<p class="record-pair__caption">${pair.caption}</p>` : null}
</div>`;
}, "/Source/Component/Record/RecordPair.astro", void 0);
export { $$RecordPair as t };

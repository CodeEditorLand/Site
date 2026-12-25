import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { i as HasPicture, r as EvidenceOf, t as FieldRecordEvidence } from "./FieldRecordEvidence_CSCLbKJf.mjs";
import { Kt as createAstro, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
import { t as $$EvidenceState } from "./EvidenceState_FlKPvUa0.mjs";
import { t as $$SourceLink } from "./SourceLink_AI_8GbS_.mjs";
// Source/Component/Record/RecordFigure.astro
createAstro("https://editor.land");
var $$RecordFigure = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordFigure;
	const { caption, provenance, position, captionPlacement = "below", state, folio, open = false, next, class: Class } = Astro.props;
	const IsPicture = (Value) => HasPicture(Value.src, Value.alt);
	const Image = IsPicture(Astro.props) ? {
		src: Astro.props.src,
		alt: Astro.props.alt
	} : void 0;
	const Composed = Astro.slots.has("default");
	const Channel = captionPlacement === "channel";
	const Reading = state === void 0 ? void 0 : EvidenceOf(state, Image !== void 0 || Composed);
	const Tombstone = Reading === void 0 || Reading.arm === "rest" ? void 0 : Reading;
	const CaptionOnly = Reading === void 0 && Image === void 0 && !Composed;
	return renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute([
		"record-figure",
		Channel && "record-figure--channel",
		Tombstone && "record-figure--absent",
		CaptionOnly && "record-figure--caption-only",
		open && "record-figure--open",
		Class
	], "class:list")}>
	${Tombstone ? renderTemplate`${renderComponent($$result, "EvidenceState", $$EvidenceState, {
		"word": Tombstone.word ?? "UNAVAILABLE",
		"prefix": "record-figure__absent",
		"next": next
	})}` : Image ? renderTemplate`<div class="record-figure__media">
			${renderComponent($$result, "FieldRecordEvidence", FieldRecordEvidence, {
		"src": Image.src,
		"alt": Image.alt,
		"position": position,
		"className": "record-figure__plate"
	})}
		</div>` : Composed ? renderTemplate`<div class="record-figure__media">
			${renderSlot($$result, $$slots["default"])}
		</div>` : null}

	<figcaption${addAttribute([
		"record-figure__caption",
		Channel && "record-figure__caption--channel",
		open && "record-figure__caption--open"
	], "class:list")}>
		${open ? renderTemplate`<details class="record-figure__apparatus">
				<summary class="record-figure__summary">
					${folio ? renderTemplate`<span class="record-figure__folio">${folio}</span>` : null}
					${Channel ? renderTemplate`<span class="record-figure__row">
							<span class="record-figure__key">FIGURE:</span>
							<span class="record-figure__caption-text">
								${caption}
							</span>
						</span>` : renderTemplate`<span class="record-figure__caption-text">
							${caption}
						</span>`}
					${renderComponent($$result, "Mark", $$Mark, { "kind": "fold" })}
				</summary>

				<div class="record-figure__apparatus-body">
					<span class="record-figure__row">
						<span class="record-figure__key">SOURCE:</span>
						<span class="record-figure__provenance">
							${provenance ?? "UNAVAILABLE"}
						</span>
					</span>
					${Image ? renderTemplate`${renderComponent($$result, "SourceLink", $$SourceLink, {
		"href": Image.src,
		"label": "OPEN THE SOURCE",
		"class": "record-figure__source-link"
	})}` : null}
				</div>
			</details>` : Channel ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
				${folio ? renderTemplate`<span class="record-figure__folio">${folio}</span>` : null}
				<span class="record-figure__row">
					<span class="record-figure__key">FIGURE:</span>
					<span class="record-figure__caption-text">${caption}</span>
				</span>
				<span class="record-figure__row">
					<span class="record-figure__key">SOURCE:</span>
					<span class="record-figure__provenance">
						${provenance ?? "UNAVAILABLE"}
					</span>
				</span>
			` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
				${folio ? renderTemplate`<span class="record-figure__folio">${folio}</span>` : null}
				<span class="record-figure__caption-text">${caption}</span>
				${provenance && renderTemplate`<span class="record-figure__provenance">${provenance}</span>`}
			` })}`}
	</figcaption>
</figure>`;
}, "/Source/Component/Record/RecordFigure.astro", void 0);
export { $$RecordFigure as t };

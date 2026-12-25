import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { i as HasPicture, r as EvidenceOf, t as FieldRecordEvidence } from "./FieldRecordEvidence_CSCLbKJf.mjs";
import { Kt as createAstro, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
import { t as $$EvidenceState } from "./EvidenceState_FlKPvUa0.mjs";
import { t as $$SourceLink } from "./SourceLink_AI_8GbS_.mjs";
import { t as InstanceID } from "./Instance_Dccbgpbg.mjs";
// Source/Component/Record/PlateFacts.astro
createAstro("https://editor.land");
var $$PlateFacts = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PlateFacts;
	const { facts } = Astro.props;
	return renderTemplate`${facts && facts.length > 0 ? renderTemplate`${maybeRenderHead($$result)}<dl class="record-plate__facts">
			${facts.map((Fact) => renderTemplate`<div class="record-plate__fact">
					<dt class="record-plate__fact-key">${Fact.key}:</dt>
					<dd class="record-plate__fact-value">${Fact.value}</dd>
				</div>`)}
		</dl>` : null}`;
}, "/Source/Component/Record/PlateFacts.astro", void 0);
// Source/Component/Record/RecordPlate.astro
createAstro("https://editor.land");
var $$RecordPlate = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordPlate;
	const { plate, class: Class, scope: Scope } = Astro.props;
	const Image = HasPicture(plate.src, plate.alt) ? {
		src: plate.src,
		alt: plate.alt
	} : void 0;
	const Composed = Astro.slots.has("default");
	const Channel = (plate.placement ?? "channel") === "channel";
	const Wide = (plate.span ?? "wide") === "wide";
	const Ratio = plate.ratio ?? (Wide ? "21 / 9" : "16 / 9");
	const Reading = EvidenceOf(plate.state, Image !== void 0 || Composed);
	const Tombstone = Reading.arm === "rest" ? void 0 : Reading;
	const Id = InstanceID(Scope ?? "plate", plate.index);
	return renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute([
		"record-plate",
		Channel && "record-plate--channel",
		Wide && "record-plate--wide",
		Tombstone && "record-plate--absent",
		Class
	], "class:list")}${addAttribute(Id, "id")}${addAttribute(`--plate-ratio: ${Ratio}`, "style")}>
	<div class="record-plate__frame">
		${Tombstone ? renderTemplate`${renderComponent($$result, "EvidenceState", $$EvidenceState, {
		"word": Tombstone.word ?? "UNAVAILABLE",
		"prefix": "record-plate__tombstone",
		"next": plate.next,
		"nextAbsent": true
	})}` : Image ? renderTemplate`${renderComponent($$result, "FieldRecordEvidence", FieldRecordEvidence, {
		"src": Image.src,
		"alt": Image.alt,
		"position": plate.position,
		"className": "record-plate__picture"
	})}` : Composed ? renderTemplate`<div class="record-plate__composed">
				${renderSlot($$result, $$slots["default"])}
			</div>` : null}
	</div>

	<figcaption${addAttribute(["record-plate__channel", plate.open && "record-plate__channel--open"], "class:list")}>
		<p class="record-plate__head">
			<span class="record-plate__index"># ${plate.index}</span>
			${plate.label ? renderTemplate`<span class="record-plate__label">/ ${plate.label}</span>` : null}
			${plate.asOf ? renderTemplate`<span class="record-plate__asof">
					<span class="record-plate__asof-key">AS OF:</span>
					${plate.asOf}
				</span>` : null}
		</p>

		${plate.open ? renderTemplate`<details class="record-plate__apparatus">
				<summary class="record-plate__row record-plate__summary">
					<span class="record-plate__key">FIGURE:</span>
					<span class="record-plate__subject">
						<span class="record-plate__arrow" aria-hidden="true">
							&#8627;
						</span>
						${plate.subject}
					</span>
					${renderComponent($$result, "Mark", $$Mark, { "kind": "fold" })}
				</summary>

				<div class="record-plate__apparatus-body">
					${plate.caption ? renderTemplate`<p class="record-plate__caption">${plate.caption}</p>` : null}

					${renderComponent($$result, "PlateFacts", $$PlateFacts, { "facts": plate.facts })}

					<p class="record-plate__source">
						<span class="record-plate__source-key">SOURCE:</span>
						${plate.source}
					</p>

					${Image ? renderTemplate`${renderComponent($$result, "SourceLink", $$SourceLink, {
		"href": Image.src,
		"label": "OPEN THE CAPTURE",
		"class": "record-plate__capture-link"
	})}` : null}
				</div>
			</details>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
				<p class="record-plate__row">
					<span class="record-plate__key">FIGURE:</span>
					<span class="record-plate__subject">
						<span class="record-plate__arrow" aria-hidden="true">
							&#8627;
						</span>
						${plate.subject}
					</span>
				</p>

				${plate.caption ? renderTemplate`<p class="record-plate__caption">${plate.caption}</p>` : null}

				${renderComponent($$result, "PlateFacts", $$PlateFacts, { "facts": plate.facts })}

				<p class="record-plate__source">
					<span class="record-plate__source-key">SOURCE:</span>
					${plate.source}
				</p>
			` })}`}
	</figcaption>
</figure>`;
}, "/Source/Component/Record/RecordPlate.astro", void 0);
export { $$RecordPlate as t };

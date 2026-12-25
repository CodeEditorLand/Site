import { E as addAttribute, S as maybeRenderHead, d as renderComponent, k as unescapeHTML, p as Fragment, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Gt as renderScript, Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
/**
* The control's accessible name.
*
* The bar's label is the thing being copied (`RUN`, `COMMAND`, `STEP 01 /
* COMPILE VS CODE SOURCE`), so the name reads `Copy <label> to the clipboard`
* in both hosts rather than one saying `Copy COMMAND` and the other saying
* `Copy bash`.
*/
var WellCopyLabel = (Label) => `Copy ${Label} to the clipboard`;
// Source/Component/Record/RecordWell.astro
createAstro("https://editor.land");
var $$RecordWell = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordWell;
	const { label, language, lines, copy = true, source, wrap = false, window: Window, state, empty, note, class: Class } = Astro.props;
	const Prompt = /^\$ /;
	const Annotation = /\s+(?:#|\/\/).*$/;
	const State = state ?? (lines.length === 0 ? "empty" : "rest");
	const Absent = State !== "rest";
	const Absence = empty ?? "UNAVAILABLE";
	const AbsenceTone = State === "loading" ? "quiet" : "ink";
	const Shown = Window === void 0 ? lines : lines.slice(0, Window.showing);
	const Printed = Shown.map((Line, Index) => Index === Shown.length - 1 ? Line.replace(Prompt, "") : `${Line.replace(Prompt, "")}\n`);
	const Payload = lines.map((Line) => Line.replace(Prompt, "").replace(Annotation, "").trimEnd()).join("\n");
	const CopyLabel = WellCopyLabel(label);
	const HasFoot = Window !== void 0 || note !== void 0 || source !== void 0;
	return renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute([
		"record-well",
		wrap && "record-well--wrap",
		Absent && "record-well--absent",
		Class
	], "class:list")}${addAttribute(State, "data-state")}>
	<figcaption class="record-well__bar">
		<span class="record-well__label">${label}</span>
		${language && renderTemplate`<span class="record-well__lang">${language}</span>`}
		${copy && !Absent && renderTemplate`${renderComponent($$result, "jelly-icon-button", "jelly-icon-button", {
		"class": "record-well__copy",
		"data-record-well-copy": true,
		"data-copy-payload": Payload,
		"size": "small",
		"shape": "square",
		"label": CopyLabel,
		"aria-label": CopyLabel,
		"title": CopyLabel,
		"style": "--jelly-fill: var(--Mute); --jelly-label: var(--Foreground); --jelly-icon-button-radius: 0px; --jelly-ring: var(--Accent);"
	}, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML("<svg\n	xmlns=\"http://www.w3.org/2000/svg\"\n	width=\"24\"\n	height=\"24\"\n	viewBox=\"0 0 24 24\"\n	fill=\"none\"\n	stroke=\"currentColor\"\n	stroke-width=\"2\"\n	stroke-linecap=\"round\"\n	stroke-linejoin=\"round\"\n	style=\"color: var(--jelly-label)\"\n	aria-hidden=\"true\"\n><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" /></svg>")}` })}
			` })}`}
	</figcaption>
	${Absent ? renderTemplate`<p class="record-well__absent" role="status">
			<span class="record-well__absent-mark" aria-hidden="true">
				&#9678;
			</span>
			<span class="record-well__absent-key">STATUS:</span>
			<span${addAttribute(["record-well__absent-state", `record-well__absent-state--${AbsenceTone}`], "class:list")}>
				${State.toUpperCase()}
			</span>
			<span class="record-well__absent-line">${Absence}</span>
		</p>` : renderTemplate`<pre class="record-well__body"><code>${Printed.map((Line) => renderTemplate`<span class="record-well__line">${Line}</span>`)}</code></pre>`}
	${HasFoot && renderTemplate`<div class="record-well__foot">
			${Window !== void 0 && renderTemplate`<p class="record-well__window">
					<span class="record-well__window-key">SHOWING:</span>
					${Window.showing}
					<span class="record-well__window-of">OF</span>
					${Window.total}
				</p>`}
			${note && renderTemplate`<p class="record-well__note">${note}</p>`}
			${source && renderTemplate`<p class="record-well__source">
					<span class="record-well__source-key">SOURCE:</span>
					${source}
				</p>`}
		</div>`}
</figure>

${renderScript($$result, "/Source/Component/Record/RecordWell.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Source/Component/Record/RecordWell.astro", void 0);
export { $$RecordWell as t };

import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, ct as $$Mark, ot as Tone } from "./Base_CTcmA8IC.mjs";
// Source/Component/Record/RecordFailure.astro
createAstro("https://editor.land");
var $$RecordFailure = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordFailure;
	const { failure } = Astro.props;
	const { index, name, symptom, cause, next, state, source, recovery, detail } = failure;
	const ToneOf = Tone(state) ?? "ink";
	const DeadEnd = next.trim() === "" || next.trim().toUpperCase() === "UNAVAILABLE";
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["record-failure", DeadEnd && "record-failure--dead-end"], "class:list")}${addAttribute(ToneOf, "data-tone")} role="group">
	<p class="record-failure__marker">
		<span class="record-failure__hash" aria-hidden="true">
			#
		</span>
		${index}
		<span class="record-failure__slash" aria-hidden="true">
			/
		</span>
		<span class="record-failure__name">${name}</span>
	</p>

	<p class="record-failure__status">
		<span class="record-failure__status-key">STATUS:</span>
		<span class="record-failure__status-value"${addAttribute(ToneOf, "data-tone")}>
			${state.toUpperCase()}
		</span>
	</p>

	<dl class="record-failure__fields">
		<div class="record-failure__field">
			<dt class="record-failure__key">SYMPTOM:</dt>
			<dd class="record-failure__value">${symptom}</dd>
		</div>
		<div class="record-failure__field">
			<dt class="record-failure__key">CAUSE:</dt>
			<dd class="record-failure__value">${cause}</dd>
		</div>
		<div class="record-failure__field record-failure__field--next">
			<dt class="record-failure__key">NEXT:</dt>
			<dd${addAttribute(["record-failure__value", DeadEnd && "record-failure__value--absent"], "class:list")}>
				${DeadEnd ? "UNAVAILABLE" : next}
				${recovery ? renderTemplate`<span class="record-failure__recovery">
						<a${addAttribute(recovery.href, "href")}>
							<span aria-hidden="true">→</span>
							${" "}
							${recovery.label}
						</a>
					</span>` : null}
			</dd>
		</div>
	</dl>

	${detail ? renderTemplate`<details class="record-failure__detail">
			<summary class="record-failure__detail-summary">
				<span class="record-failure__detail-key">DETAIL:</span>
				WHAT THIS FAILURE REPRODUCES
				${renderComponent($$result, "Mark", $$Mark, { "kind": "fold" })}
			</summary>
			<p class="record-failure__detail-body">${detail}</p>
		</details>` : null}

	<p class="record-failure__source">
		<span class="record-failure__source-key">SOURCE:</span>
		${source}
	</p>
</div>`;
}, "/Source/Component/Record/RecordFailure.astro", void 0);
export { $$RecordFailure as t };

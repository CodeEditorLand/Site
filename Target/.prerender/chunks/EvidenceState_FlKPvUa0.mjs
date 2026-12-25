import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, ct as $$Mark, ot as Tone } from "./Base_CTcmA8IC.mjs";
// Source/Component/Record/EvidenceState.astro
createAstro("https://editor.land");
var $$EvidenceState = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EvidenceState;
	const { word, prefix, next, nextAbsent = false, class: Class } = Astro.props;
	const Word = word.trim().toUpperCase();
	const Ink = Tone(Word) ?? "ink";
	const Next = next ?? (nextAbsent ? "UNAVAILABLE" : void 0);
	const NextAbsent = nextAbsent && next === void 0;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute([prefix, Class], "class:list")}>
	${renderComponent($$result, "Mark", $$Mark, {
		"kind": "fallback",
		"class": `${prefix}-mark`
	})}

	<span${addAttribute([`${prefix}-state`, `${prefix}-state--${Ink}`], "class:list")}>
		<span${addAttribute(`${prefix}-key`, "class")}>STATUS${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</span>
		${Word}
	</span>

	${Next ? renderTemplate`<span${addAttribute([`${prefix}-next`, NextAbsent && `${prefix}-next--absent`], "class:list")}>
			<span${addAttribute(`${prefix}-key`, "class")}>NEXT${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</span>
			${Next}
		</span>` : null}
</div>`;
}, "/Source/Component/Record/EvidenceState.astro", void 0);
export { $$EvidenceState as t };

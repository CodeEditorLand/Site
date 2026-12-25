import { E as addAttribute, S as maybeRenderHead, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, X as Languages, Y as LanguageOf } from "./Base_CTcmA8IC.mjs";
// Source/Component/Shell/PageShell.astro
createAstro("https://editor.land");
var $$PageShell = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PageShell;
	const { index, language, label, measure = "prose", railLabel, trail, marginLabel, class: ClassName } = Astro.props;
	const Spec = language ? Languages[language] : LanguageOf(Astro.url.pathname);
	const HasRail = Astro.slots.has("rail");
	const HasMargin = Astro.slots.has("margin");
	const HasHead = Astro.slots.has("head");
	const HasFoot = Astro.slots.has("foot");
	const GivesKey = Spec.key === "record" ? "DECLARES:" : "GIVES:";
	const GivesValue = Spec.key === "record" ? "NOTHING" : Spec.gives;
	const Given = new Set([
		["head", HasHead],
		["rail", HasRail],
		["main", true],
		["margin", HasMargin],
		["foot", HasFoot]
	].map(([Slot, Present]) => Present ? Spec.slots[Slot] : void 0).filter((Word) => Word !== void 0));
	const Tracks = Spec.gives.split(" ").filter((Word) => Given.has(Word)).join(" ");
	const HasSeveralTracks = Tracks.includes(" ");
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["PageShell", ClassName], "class:list")}${addAttribute(Spec.key, "data-layout")}${addAttribute(measure, "data-measure")}${addAttribute(trail, "data-rail")}>
	<div class="PageShell__declaration">
		<p class="PageShell__record">
			<span class="PageShell__mark" aria-hidden="true">
				#
			</span>
			<span class="PageShell__word">LAYOUT</span>
			<span class="PageShell__slash" aria-hidden="true">
				/
			</span>
			<span class="PageShell__name">${Spec.name}</span>
		</p>

		<dl class="PageShell__facts">
			<div class="PageShell__fact">
				<dt class="PageShell__key">${GivesKey}</dt>
				<dd class="PageShell__tracks">${GivesValue}</dd>
			</div>

			${label ? renderTemplate`<div class="PageShell__fact">
					<dt class="PageShell__key">FOR:</dt>
					<dd class="PageShell__label">${label}</dd>
				</div>` : null}

			${HasSeveralTracks ? renderTemplate`<div class="PageShell__fact PageShell__fact--tracks">
					<dt class="PageShell__key">TRACKS:</dt>
					<dd class="PageShell__tracks PageShell__tracks--given">${Tracks}</dd>
				</div>` : null}
		</dl>

		${index ? renderTemplate`<p class="PageShell__index">${index}</p>` : null}

		<ol class="PageShell__declares">
			${Spec.declares.map((Clause) => renderTemplate`<li class="PageShell__clause">
					<span class="PageShell__clause-mark" aria-hidden="true"><span class="MarkRelation"></span></span>
					<span class="PageShell__clause-text">${Clause}</span>
				</li>`)}
		</ol>
	</div>

	${HasHead ? renderTemplate`<div class="PageShell__head">
			${renderSlot($$result, $$slots["head"])}
		</div>` : null}

	<div class="PageShell__grid">
		${HasRail ? renderTemplate`<aside class="PageShell__rail"${addAttribute(railLabel ?? `${Spec.name} rail`, "aria-label")}>
				${renderSlot($$result, $$slots["rail"])}
			</aside>` : null}

		<div class="PageShell__main">
			${renderSlot($$result, $$slots["default"])}
		</div>

		${HasMargin ? renderTemplate`<div class="PageShell__margin"${addAttribute(marginLabel ?? `${Spec.name} margin`, "aria-label")}>
				${renderSlot($$result, $$slots["margin"])}
			</div>` : null}
	</div>

	${HasFoot ? renderTemplate`<div class="PageShell__foot">
			${renderSlot($$result, $$slots["foot"])}
		</div>` : null}
</div>`;
}, "/Source/Component/Shell/PageShell.astro", void 0);
export { $$PageShell as t };

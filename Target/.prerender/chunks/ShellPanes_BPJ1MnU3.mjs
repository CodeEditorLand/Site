import { E as addAttribute, S as maybeRenderHead, d as renderComponent, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
import { t as $$Split } from "./Split_d7YIqZqf.mjs";
// Source/Component/Shell/ShellPane.astro
createAstro("https://editor.land");
var $$ShellPane = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ShellPane;
	const { pane, side, state, empty, keys } = Astro.props;
	const WordOf = (State) => State === "loading" ? "LOADING" : "UNAVAILABLE";
	const ToneOf = (State) => State === "loading" ? "quiet" : "ink";
	const SkeletonKeys = keys?.length ? keys : [
		"RECORD",
		"ROUTE",
		"STATE"
	];
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(["ShellPanes__pane", `ShellPanes__pane--${side}`], "class:list")}${addAttribute(state, "data-state")}>
	<header class="ShellPanes__head">
		<p class="ShellPanes__mark">${pane.mark}</p>
		<p class="ShellPanes__label">${pane.label}</p>
		${pane.meta ? renderTemplate`<p class="ShellPanes__meta">${pane.meta}</p>` : null}
	</header>
	${pane.note ? renderTemplate`<p class="ShellPanes__note">${pane.note}</p>` : null}
	<div class="ShellPanes__body">
		${state === "rest" ? renderTemplate`${renderSlot($$result, $$slots["default"])}` : renderTemplate`<div class="ShellPanes__absent"${addAttribute(state, "data-state")}>
				<p${addAttribute(["ShellPanes__status", `ShellPanes__status--${ToneOf(state)}`], "class:list")}>
					${renderComponent($$result, "Mark", $$Mark, {
		"kind": "square",
		"tone": ToneOf(state)
	})}
					<span class="ShellPanes__status-key">STATUS:</span>
					${WordOf(state)}
				</p>

				${state === "loading" ? renderTemplate`<div class="ShellPanes__skeleton" aria-hidden="true">
						${SkeletonKeys.map((Key, Index) => renderTemplate`<p class="ShellPanes__skeleton-row">
								<span class="ShellPanes__skeleton-key">${Key}:</span>
								<span class="ShellPanes__bar"${addAttribute(`--bar:${[
		64,
		42,
		78,
		55,
		36,
		70
	][Index % 6]}%`, "style")}></span>
							</p>`)}
					</div>` : renderTemplate`<p class="ShellPanes__sentence">${empty ?? "UNAVAILABLE"}</p>`}
			</div>`}
	</div>
</section>`;
}, "/Source/Component/Shell/ShellPane.astro", void 0);
// Source/Component/Shell/ShellPanes.astro
createAstro("https://editor.land");
var $$ShellPanes = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ShellPanes;
	const { primary, secondary, ratio = "5/7", layout = "panes", drawer, dense = false, class: ClassName } = Astro.props;
	const HasDrawer = Astro.slots.has("drawer");
	const HasPrimary = Astro.slots.has("primary");
	const HasSecondary = Astro.slots.has("secondary");
	const StateOf = (Pane, HasSlot) => Pane.state ?? (HasSlot ? "rest" : "empty");
	const PrimaryState = StateOf(primary, HasPrimary);
	const SecondaryState = StateOf(secondary, HasSecondary);
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute([
		"ShellPanes",
		dense ? "ShellPanes--dense" : null,
		ClassName
	], "class:list")}>
	${renderComponent($$result, "Split", $$Split, {
		"ratio": ratio,
		"layout": layout === "stack" ? "stack" : "split",
		"threshold": "pane"
	}, {
		"leading": ($$result) => renderTemplate`${renderComponent($$result, "ShellPane", $$ShellPane, {
			"slot": "leading",
			"side": "primary",
			"pane": primary,
			"state": PrimaryState,
			"empty": primary.empty,
			"keys": primary.keys
		}, { "default": ($$result) => renderTemplate`
			${renderSlot($$result, $$slots["primary"])}
		` })}`,
		"trailing": ($$result) => renderTemplate`${renderComponent($$result, "ShellPane", $$ShellPane, {
			"slot": "trailing",
			"side": "secondary",
			"pane": secondary,
			"state": SecondaryState,
			"empty": secondary.empty,
			"keys": secondary.keys
		}, { "default": ($$result) => renderTemplate`
			${renderSlot($$result, $$slots["secondary"])}
		` })}`
	})}

	${drawer && HasDrawer ? renderTemplate`<details class="ShellPanes__drawer"${addAttribute(drawer.open, "open")}>
			<summary class="ShellPanes__drawer-summary">
				${renderComponent($$result, "Mark", $$Mark, {
		"kind": "fold",
		"class": "ShellPanes__drawer-mark"
	})}
				<span class="ShellPanes__drawer-label">${drawer.label}</span>
				${drawer.note ? renderTemplate`<span class="ShellPanes__drawer-note">${drawer.note}</span>` : null}
			</summary>
			<div class="ShellPanes__drawer-body">
				${renderSlot($$result, $$slots["drawer"])}
			</div>
		</details>` : null}
</div>`;
}, "/Source/Component/Shell/ShellPanes.astro", void 0);
export { $$ShellPanes as t };

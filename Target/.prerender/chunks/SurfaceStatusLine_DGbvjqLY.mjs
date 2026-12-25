import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, at as StateOf, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
// Source/Component/Mark/Punctuation.ts
/**
* Punctuation - the grammar's punctuation as TEXT, for the one place a mark
* cannot be an element.
*
* `Mark/_Punctuation.scss` owns the marks that stand INSIDE a run: a colon, a
* slash, a relation arrow, a state square, a separator. Each is an element that
* prints `--mark-gap` on the side away from its word, and the partial states
* why a margin and not a typed space. This module is the other half of that
* rule for the one place the mark is not an element: a key set in a FIXED
* column - a ledger's 28ch, a card's metadata run, a status line. There the
* column is the air and the key keeps `KEY:` as text (`Mark/_Punctuation.scss`,
* "THE ONE PLACE THE ROW OWNS THE AIR").
*
* ─── EXACTLY ONE COLON ────────────────────────────────────────────────────
*
* The colon closes its key, so a key printed in a column must carry one and
* only one. The DATA owns the key: a content table that writes `TARGET:` keeps
* its colon, and a table that writes `TARGET` gets one. A renderer that
* appended one unconditionally printed `STATUS::` for the first spelling and
* `TARGET:` for the second - one grammar, two printed keys - and a renderer
* that stripped one broke the tables that had it right.
*
* So this is the one text spelling of the rule, and every block that prints a
* key in a column reads it. A block that prints a key VERBATIM (a ledger row,
* whose data already carries the colon by contract) does not: the ledger's own
* header says a key that lacks its colon is a content defect, fixed where the
* data lives. This module serves the blocks whose data does NOT promise the
* colon - a record card's metadata, a surface's state register, a status
* line's declarations - so they can accept either spelling without doubling.
*
* No script and no hydration: this is a string function.
*/
/**
* The key as it prints: the label, with exactly one closing colon.
*
* Verbatim otherwise - the label is never re-cased, trimmed or re-worded, and a
* label that already ends in its colon keeps the exact string it was given.
*/
var Key = (Label) => Label.endsWith(":") ? Label : `${Label}:`;
// Source/Component/Surface/SurfaceState.astro
createAstro("https://editor.land");
var $$SurfaceState = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SurfaceState;
	const { states, columns = 1, dense = false, class: ClassName } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute([
		"surface__states",
		columns === 2 && "surface__states--two",
		dense && "surface__states--dense",
		ClassName
	], "class:list")}>
	${states.map((Row) => renderTemplate`<li class="surface__state-row">
			<span class="surface__state-key">${Key(Row.key)}</span>
			<span${addAttribute(["surface__state-word", `surface__state-word--${Row.tone}`], "class:list")}>
				${renderComponent($$result, "Mark", $$Mark, {
		"kind": "square",
		"tone": Row.tone,
		"fill": StateOf(Row.value)?.fill ?? "known"
	})}
				${Row.value}
			</span>
		</li>`)}
</ul>`;
}, "/Source/Component/Surface/SurfaceState.astro", void 0);
// Source/Component/Surface/SurfaceStatusLine.astro
createAstro("https://editor.land");
var $$SurfaceStatusLine = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SurfaceStatusLine;
	const { states = [], declarations = [], class: ClassName } = Astro.props;
	return renderTemplate`${states.length || declarations.length ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["surface__statusline", ClassName], "class:list")}>
		${states.length ? renderTemplate`${renderComponent($$result, "SurfaceState", $$SurfaceState, { "states": states })}` : null}
		${declarations.length ? renderTemplate`<dl class="surface__declares">
				${declarations.map((Entry) => renderTemplate`<div class="surface__declare">
						<dt class="surface__declare-key">${Key(Entry.key)}</dt>
						<dd class="surface__declare-value">${Entry.value}</dd>
					</div>`)}
			</dl>` : null}
	</div>` : null}`;
}, "/Source/Component/Surface/SurfaceStatusLine.astro", void 0);
export { $$SurfaceState as n, Key as r, $$SurfaceStatusLine as t };

import { E as addAttribute, S as maybeRenderHead, d as renderComponent, k as unescapeHTML, p as Fragment, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$Fold } from "./Fold_CcY0tSsH.mjs";
import { Et as Padded, Gt as renderScript, Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import { t as $$RecordPlate } from "./RecordPlate_DD0-QOfp.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as TrailOf } from "./Trail_CKsV0GGB.mjs";
// Source/Component/Doc/DocContentsList.astro
createAstro("https://editor.land");
var $$DocContentsList = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DocContentsList;
	const { items, class: Class } = Astro.props;
	const Marker = (Position) => String(Position + 1).padStart(2, "0");
	return renderTemplate`${maybeRenderHead($$result)}<ol${addAttribute(["doc-contents__list", Class], "class:list")}>
	${items.map((Item, Position) => renderTemplate`<li class="doc-contents__item">
			<a class="doc-contents__link"${addAttribute(Item.Href, "href")}>
				<span class="doc-contents__marker" aria-hidden="true">
					${Marker(Position)}
				</span>
				<span class="doc-contents__name">${Item.Label}</span>
			</a>
		</li>`)}
</ol>`;
}, "/Source/Component/Doc/DocContentsList.astro", void 0);
// Source/Component/Doc/DocContents.astro
createAstro("https://editor.land");
var $$DocContents = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DocContents;
	const { toc, variant = "rail", collapsible = false, dense = false, target, class: Class } = Astro.props;
	const Items = toc?.Items ?? [];
	const Label = toc?.Label ?? "";
	const Count = Padded(Items.length);
	const RootClass = (Base) => [
		"doc-contents",
		Base,
		collapsible ? "doc-contents--fold" : null,
		dense ? "doc-contents--dense" : null,
		Class
	].filter((Part) => Part !== null).join(" ");
	return renderTemplate`${Items.length > 0 ? variant === "disclosure" ? renderTemplate`${renderComponent($$result, "Fold", $$Fold, {
		"Name": Label,
		"Count": Count,
		"class": RootClass("doc-contents--disclosure"),
		"Empty": "This document has no section headings to list, so there is nowhere to jump to.",
		"Attrs": { "data-doc-contents": target ?? true }
	}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "Body" }, { "default": ($$result) => renderTemplate`
				${maybeRenderHead($$result)}<nav class="doc-contents__nav"${addAttribute(Label, "aria-label")}>
					${renderComponent($$result, "DocContentsList", $$DocContentsList, { "items": Items })}
				</nav>
			` })}` })}` : collapsible ? renderTemplate`${renderComponent($$result, "Fold", $$Fold, {
		"Name": Label,
		"Count": Count,
		"Head": true,
		"Open": true,
		"Wide": true,
		"class": RootClass("doc-contents--rail"),
		"Empty": "This document has no section headings to list, so there is nowhere to jump to.",
		"Attrs": { "data-doc-contents": target ?? true }
	}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "Body" }, { "default": ($$result) => renderTemplate`
				<nav class="doc-contents__nav"${addAttribute(Label, "aria-label")}>
					${renderComponent($$result, "DocContentsList", $$DocContentsList, { "items": Items })}
				</nav>
			` })}` })}` : renderTemplate`<nav${addAttribute(RootClass("doc-contents--rail"), "class")}${addAttribute(Label, "aria-label")}${addAttribute(target ?? true, "data-doc-contents")}>
			<p class="doc-contents__label">
				<span class="doc-contents__label-text">${Label}</span>
				<span class="doc-contents__count">${Count}</span>
			</p>
			${renderComponent($$result, "DocContentsList", $$DocContentsList, { "items": Items })}
		</nav>` : null}

${renderScript($$result, "/Source/Component/Doc/DocContents.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Source/Component/Doc/DocContents.astro", void 0);
// Source/Component/Doc/DocArticle.astro
createAstro("https://editor.land");
var $$DocArticle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DocArticle;
	const { kicker, title, standfirst, standfirstHtml, strip, contents, measure = true, plate, crumbs, source, class: Class, state = "rest", empty, keys } = Astro.props;
	const LoadingKeys = keys ?? [
		"SECTION",
		"HEADING",
		"BLOCK"
	];
	return renderTemplate`${maybeRenderHead($$result)}<article${addAttribute(["doc-article", Class], "class:list")}>
	${crumbs?.length ? renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
		"trail": TrailOf(crumbs),
		"class": "doc-article__crumbs"
	})}` : null}
	<header class="doc-article__header">
		${kicker ? renderTemplate`<p class="doc-article__kicker">${kicker}</p>` : null}
		<h1 class="doc-article__title">${title}</h1>
		
		${standfirstHtml ? renderTemplate`<p class="doc-article__standfirst">${unescapeHTML(standfirstHtml)}</p>` : standfirst ? renderTemplate`<p class="doc-article__standfirst">${standfirst}</p>` : null}
	</header>

	${strip?.length ? renderTemplate`<p class="doc-article__strip">
			${strip.map((Item, Position) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
					${Position > 0 ? renderTemplate`<span class="doc-article__separator" aria-hidden="true">
							${" "}
						</span>` : null}
					<span class="doc-article__field">
						<span class="doc-article__label">${Item.Label}</span>
						<span${addAttribute(["doc-article__value", Item.Tone ? `doc-article__value--${Item.Tone}` : null], "class:list")}>
							${Item.Value}
						</span>
					</span>
				` })}`)}
		</p>` : null}

	${plate ? renderTemplate`<div class="doc-article__plate">
			${renderComponent($$result, "RecordPlate", $$RecordPlate, { "plate": plate })}
		</div>` : null}

	${contents && contents.Items.length > 0 ? renderTemplate`<div class="doc-article__contents">
			${renderComponent($$result, "DocContents", $$DocContents, {
		"toc": contents,
		"variant": "disclosure"
	})}
		</div>` : null}

	<div${addAttribute(["doc-article__body", measure ? "doc-article__body--measure" : null], "class:list")}${addAttribute(source, "data-doc-source")}${addAttribute(state, "data-state")}>
		${state === "empty" ? renderTemplate`<div class="doc-article__absent" data-state="empty">
				<p class="doc-article__absent-mark" aria-hidden="true">
					◎
				</p>
				<p class="doc-article__absent-value">
					${empty ?? "This page has no prose in this build: its source has not been set, so there is nothing to read here yet."}
				</p>
				<p class="doc-article__absent-note">
					STATUS:${" "}UNAVAILABLE
				</p>
			</div>` : state === "loading" ? renderTemplate`<dl class="doc-article__keys" aria-busy="true">
				${LoadingKeys.map((Key) => renderTemplate`<div class="doc-article__key">
						<dt class="doc-article__key-label">${Key}:</dt>
						<dd class="doc-article__key-value">
							<span class="doc-article__bar" aria-hidden="true"></span>
						</dd>
					</div>`)}
			</dl>` : renderTemplate`${renderSlot($$result, $$slots["default"])}`}
	</div>
</article>

${renderScript($$result, "/Source/Component/Doc/DocArticle.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Source/Component/Doc/DocArticle.astro", void 0);
export { $$DocContents as n, $$DocContentsList as r, $$DocArticle as t };

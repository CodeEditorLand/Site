import { E as addAttribute, S as maybeRenderHead, d as renderComponent, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$RecordAside } from "./RecordAside_CgpKsf7n.mjs";
import { t as $$RecordInset } from "./RecordInset_Dp4XHszT.mjs";
import { Kt as createAstro, Z as $$RecordLedger } from "./Base_CTcmA8IC.mjs";
import { t as $$RecordMargin } from "./RecordMargin_BndHVMPA.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as TrailOf } from "./Trail_CKsV0GGB.mjs";
// Source/Component/Blog/BlogArticle.astro
createAstro("https://editor.land");
var $$BlogArticle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlogArticle;
	const { title, summary, tags, author, date, readTime, toc, trail, backLabel, backHref, summaryRows, summaryRegister, notes, insets = [], aside, registerEmpty, related, marginLabel } = Astro.props;
	const Meta = [
		{
			kind: "text",
			value: author
		},
		{
			kind: "separator",
			value: " "
		},
		{
			kind: "date",
			value: date
		},
		{
			kind: "separator",
			value: " "
		},
		{
			kind: "text",
			value: readTime
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<article class="blog-article">
	${renderComponent($$result, "Trail", $$Trail, {
		"trail": TrailOf(trail),
		"class": "blog-article__trail"
	})}

	<header class="blog-article__head">
		${tags.length > 0 ? renderTemplate`<ul class="blog-article__tags">
				${tags.map((Tag) => renderTemplate`<li class="blog-article__tag">
						${renderComponent($$result, "jelly-badge", "jelly-badge", {
		"variant": "platinum",
		"shape": "square",
		"style": "--jelly-fill:var(--Mute);--jelly-label:var(--MuteForeground);--jelly-badge-radius:0;--jelly-badge-font-size:13px"
	}, { "default": ($$result) => renderTemplate`
							${Tag}
						` })}
					</li>`)}
			</ul>` : null}

		<h1 class="blog-article__title">${title}</h1>
		<p class="blog-article__standfirst">${summary}</p>

		<p class="blog-article__meta">
			${Meta.map((Part) => Part.kind === "date" ? renderTemplate`<time class="blog-article__date"${addAttribute(Part.value, "datetime")}>
						${Part.value}
					</time>` : Part.kind === "separator" ? renderTemplate`<span class="blog-article__separator" aria-hidden="true">
						${Part.value}
					</span>` : renderTemplate`<span class="blog-article__fact">${Part.value}</span>`)}
		</p>
	</header>

	<div class="blog-article__workspace">
		<div class="blog-article__main">
			<div class="blog-article__body prose-flow">
				${renderSlot($$result, $$slots["default"])}
			</div>

			<p class="blog-article__back">
				<a${addAttribute(backHref, "href")}>
					${backLabel}
					${" "}
					<span aria-hidden="true">←</span>
				</a>
			</p>

			
			${related ? renderTemplate`<div class="blog-article__onward">
					${renderComponent($$result, "Onward", $$Onward, {
		"rows": related.rows,
		"copy": related.copy
	})}
				</div>` : null}
		</div>

		<div class="blog-article__gutter" aria-hidden="true"></div>

		<aside class="blog-article__margin"${addAttribute(marginLabel, "aria-label")}>
			
			<div class="blog-article__pinned">
				${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": summaryRows,
		"register": summaryRegister
	})}

				${toc ? renderTemplate`<nav class="blog-article__register"${addAttribute(toc.label, "aria-label")}>
						<p class="blog-article__register-label">${toc.label}</p>
						<ol class="blog-article__register-list">
							${toc.items.map((Item) => renderTemplate`<li class="blog-article__register-item">
									<a class="blog-article__register-link"${addAttribute(Item.href, "href")}>
										${Item.label}
									</a>
								</li>`)}
						</ol>
					</nav>` : renderTemplate`<p class="blog-article__register-empty">
						<span class="blog-article__register-mark" aria-hidden="true">
							&#9678;
						</span>
						${registerEmpty}
					</p>`}
			</div>

			${insets.map((Inset) => renderTemplate`${renderComponent($$result, "RecordInset", $$RecordInset, { "inset": Inset })}`)}

			${notes.map((Note) => renderTemplate`${renderComponent($$result, "RecordMargin", $$RecordMargin, { "note": Note })}`)}

			${aside ? renderTemplate`${renderComponent($$result, "RecordAside", $$RecordAside, { "aside": aside })}` : null}
		</aside>
	</div>
</article>`;
}, "/Source/Component/Blog/BlogArticle.astro", void 0);
export { $$BlogArticle as t };

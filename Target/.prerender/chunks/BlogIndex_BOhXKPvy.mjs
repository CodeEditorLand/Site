import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$RecordFigure } from "./RecordFigure_C4v6sWtt.mjs";
import { $ as $$Register, Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$ShellRow } from "./ShellRow_BWXxn-IG.mjs";
import { t as TrailOf } from "./Trail_CKsV0GGB.mjs";
// Source/Component/Blog/BlogCard.astro
createAstro("https://editor.land");
var $$BlogCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlogCard;
	const { row, lead = false, seed } = Astro.props;
	const Scatter = seed ? `--StaccatoSeed:${seed.step};--StaccatoSeedPhase:${seed.phase}` : void 0;
	return renderTemplate`${maybeRenderHead($$result)}<li${addAttribute(["blog-card", lead ? "blog-card--lead" : null], "class:list")}>
	<a class="blog-card__link"${addAttribute(row.href, "href")}>
		<article class="blog-card__surface StaccatoCard"${addAttribute(Scatter, "style")}>
			${row.tags.length > 0 ? renderTemplate`<ul class="blog-card__tags">
					${row.tags.map((Tag) => renderTemplate`<li class="blog-card__tag">
							
							${renderComponent($$result, "jelly-badge", "jelly-badge", {
		"variant": "platinum",
		"shape": "square",
		"style": "--jelly-fill:transparent;--jelly-label:var(--CardForeground);--jelly-badge-radius:0"
	}, { "default": ($$result) => renderTemplate`
								${Tag}
							` })}
						</li>`)}
				</ul>` : null}

			
			${lead ? renderTemplate`<h2 class="blog-card__title">${row.title}</h2>` : renderTemplate`<h3 class="blog-card__title">${row.title}</h3>`}
			<p class="blog-card__summary">${row.summary}</p>

			<p class="blog-card__foot">
				<span class="blog-card__author">${row.author}</span>
				
				<span class="blog-card__foot-stamp">
					<time class="blog-card__date"${addAttribute(row.date, "datetime")}>
						${row.date}
					</time>
					<span class="blog-card__read">${row.readTime}</span>
				</span>
			</p>
		</article>
	</a>
</li>`;
}, "/Source/Component/Blog/BlogCard.astro", void 0);
// Source/Component/Blog/BlogIndex.astro
createAstro("https://editor.land");
var $$BlogIndex = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BlogIndex;
	const { trail, heading, standfirst, rows, emptyTitle, emptyNote, backLabel, backHref, register, plateMeasures, plateCaption, plateSource } = Astro.props;
	const HeadingID = "BlogPostsHeading";
	const PlateState = rows.length === 0 ? "unavailable" : void 0;
	const Seed = (Position) => ({
		step: Position % 3,
		phase: Position % 2
	});
	return renderTemplate`${maybeRenderHead($$result)}<div class="blog-index">
	<div class="blog-index__open">
		${renderComponent($$result, "Trail", $$Trail, {
		"trail": TrailOf(trail),
		"class": "blog-index__trail"
	})}

		<header class="blog-index__head">
			<h1 class="blog-index__heading"${addAttribute(HeadingID, "id")}>
				${heading}
			</h1>
			${standfirst ? renderTemplate`<p class="blog-index__standfirst">${standfirst}</p>` : null}
		</header>
	</div>

	<div class="blog-index__archive-wrap">
		${rows.length === 0 ? renderTemplate`<div class="blog-index__empty">
				<p class="blog-index__empty-title">${emptyTitle}</p>
				<p class="blog-index__empty-note">${emptyNote}</p>
			</div>` : renderTemplate`<section class="blog-index__archive"${addAttribute(HeadingID, "aria-labelledby")}>
				
				${renderComponent($$result, "ShellRow", $$ShellRow, {
		"as": "ul",
		"class": "blog-index__grid",
		"tracks": 3,
		"floor": "card"
	}, { "default": ($$result) => renderTemplate`${rows.map((Row, Position) => renderTemplate`${renderComponent($$result, "BlogCard", $$BlogCard, {
		"row": Row,
		"lead": Position === 0,
		"seed": Seed(Position)
	})}`)}` })}
			</section>`}
	</div>

	
	<div class="blog-index__extent">
		<div class="blog-index__extent-inner">
			${renderComponent($$result, "RecordFigure", $$RecordFigure, {
		"caption": plateCaption,
		"provenance": plateSource,
		"captionPlacement": "channel",
		"state": PlateState
	}, { "default": ($$result) => renderTemplate`
				<div class="blog-index__register">
					${renderComponent($$result, "Register", $$Register, {
		"register": register,
		"class": "blog-index__register-label"
	})}
					<dl class="blog-index__register-rows">
						${plateMeasures.map((Measure) => renderTemplate`<div class="blog-index__register-row">
								<dt class="blog-index__register-key">
									${Measure.label}:
								</dt>
								<dd class="blog-index__register-value">
									${Measure.value}
									${Measure.unit ? renderTemplate`<span class="blog-index__register-unit">
											${Measure.unit}
										</span>` : null}
								</dd>
							</div>`)}
					</dl>
				</div>
			` })}
		</div>
	</div>

	<div class="blog-index__close">
		<p class="blog-index__back">
			<a${addAttribute(backHref, "href")}>
				${backLabel}
				<span aria-hidden="true"> ↑</span>
			</a>
		</p>
	</div>
</div>`;
}, "/Source/Component/Blog/BlogIndex.astro", void 0);
export { $$BlogIndex as t };

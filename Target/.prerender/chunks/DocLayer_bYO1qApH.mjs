import { E as addAttribute, S as maybeRenderHead, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
// Source/Component/Doc/DocLayer.astro
createAstro("https://editor.land");
var $$DocLayer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DocLayer;
	const { label, heading, unit, unitOne, entries, activeId, list = false, indexHref, indexLabel = "THE LAYER'S INDEX" } = Astro.props;
	const Marker = (Position) => String(Position + 1).padStart(2, "0");
	const Unit = entries.length === 1 ? unitOne ?? unit : unit;
	const Ordinal = entries.findIndex((Entry) => Entry.Id === activeId);
	const Spoken = [
		heading,
		`${entries.length} ${Unit}`,
		Ordinal >= 0 ? `page ${Ordinal + 1} of ${entries.length}` : null
	].filter(Boolean).join(", ");
	return renderTemplate`${entries.length > 1 ? list ? renderTemplate`${maybeRenderHead($$result)}<details class="doc-layer">
			<summary class="doc-layer__summary">
				<span class="doc-layer__label">${label}</span>
				<span class="doc-layer__value">${heading}</span>
				<span class="doc-layer__count">
					${entries.length}
					${" "}
					${Unit}
				</span>
				<span class="doc-layer__marker" aria-hidden="true">
					›
				</span>
			</summary>
			<div class="doc-layer__body">
				<ol class="doc-layer__list">
					${entries.map((Entry, Position) => renderTemplate`<li class="doc-layer__item">
							<a${addAttribute(["doc-layer__link", Entry.Id === activeId ? "doc-layer__link--current" : null], "class:list")}${addAttribute(Entry.Href, "href")}${addAttribute(Entry.Id === activeId ? "page" : void 0, "aria-current")}>
								<span class="doc-layer__index" aria-hidden="true">
									${Marker(Position)}
								</span>
								<span class="doc-layer__name">${Entry.Label}</span>
							</a>
						</li>`)}
				</ol>
			</div>
		</details>` : renderTemplate`<div class="doc-layer">
			<p class="doc-layer__summary">
				<span class="register-line__spoken">${Spoken}</span>
				<span class="doc-layer__printed" aria-hidden="true">
					<span class="doc-layer__label">${label}</span>
					<span class="doc-layer__value">${heading}</span>
					<span class="doc-layer__count">
						${entries.length}
						${" "}
						${Unit}
					</span>
					${Ordinal >= 0 ? renderTemplate`<span class="doc-layer__position">
							<span class="doc-layer__position-part">
								${Marker(Ordinal)}
							</span>
							<span class="doc-layer__position-sep">/</span>
							<span class="doc-layer__position-part">
								${Marker(entries.length - 1)}
							</span>
						</span>` : null}
				</span>
			</p>

			${indexHref ? renderTemplate`<p class="doc-layer__return">
					<a class="doc-layer__return-link"${addAttribute(indexHref, "href")}>
						<span class="doc-layer__return-label">
							${indexLabel}
						</span>
						<span class="doc-layer__return-mark" aria-hidden="true">
							↗
						</span>
					</a>
				</p>` : null}
		</div>` : entries.length === 1 ? renderTemplate`<p class="doc-layer doc-layer--solo">
		<span class="doc-layer__label">${label}</span>
		<span class="doc-layer__value">${heading}</span>
		<span class="doc-layer__count">
			${entries.length}
			${" "}
			${Unit}
		</span>
	</p>` : null}`;
}, "/Source/Component/Doc/DocLayer.astro", void 0);
export { $$DocLayer as t };

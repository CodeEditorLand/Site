import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { $ as $$Register, Kt as createAstro, Ot as RegisterOf, ct as $$Mark, rt as MarkOf } from "./Base_CTcmA8IC.mjs";
import { t as InstanceID } from "./Instance_Dccbgpbg.mjs";
// Source/Component/More/StatusBoard.astro
createAstro("https://editor.land");
var $$StatusBoard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$StatusBoard;
	const { columns, caption, observed, empty, class: Class } = Astro.props;
	const Quad = " ";
	const SourcesOf = (Column) => [...new Set(Column.rows.flatMap((Row) => Row.source === void 0 ? [] : [Row.source]))];
	const HeadOf = (Column) => RegisterOf(Column.label, Column.rows, { separator: "quad" });
	const KeyOf = (Row, Index) => [Row.mark.trim() === "" ? String(Index + 1) : Row.mark, Row.key ?? ""].filter((Part) => Part !== "").join(" ");
	const RowId = (Column, Row, Index) => InstanceID(`board-${Column.key}`, KeyOf(Row, Index));
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(["status-board", Class], "class:list")}>
	${columns.length > 0 ? renderTemplate`<div class="status-board__shelves">
			${columns.map((Column) => renderTemplate`<section class="status-board__column"${addAttribute(`board-${Column.key}`, "id")}${addAttribute(`board-${Column.key}-head`, "aria-labelledby")}>
					<header class="status-board__head">
						${renderComponent($$result, "Register", $$Register, {
		"register": HeadOf(Column),
		"nameId": `board-${Column.key}-head`,
		"class": "status-board__register"
	})}

						<p class="status-board__words">
							${Column.words.join(Quad)}
						</p>
					</header>

					<p class="status-board__note">${Column.note}</p>

					${Column.rows.length > 0 ? renderTemplate`<ol class="status-board__rows">
							${Column.rows.map((Row, RowIndex) => {
		const State = MarkOf(Row.state);
		const Statement = Row.href === void 0;
		const Tag = Statement ? "span" : "a";
		return renderTemplate`<li class="status-board__row"${addAttribute(RowId(Column, Row, RowIndex), "id")}>
										${renderComponent($$result, "Tag", Tag, {
			"class": `status-board__link${Statement ? " status-board__link--statement" : ""}`,
			...Statement ? {} : { href: Row.href }
		}, { "default": ($$result) => renderTemplate`
											<span class="status-board__row-mark">
												${Row.mark}
											</span>

											<span class="status-board__row-body">
												<span class="status-board__row-name">
													${Row.label}
												</span>
												<span class="status-board__row-meta">
													${Row.meta}
												</span>
											</span>

											<span${addAttribute(`status-board__row-state status-board__row-state--${State.tone}`, "class")}>
												${State.marked ? renderTemplate`${renderComponent($$result, "Mark", $$Mark, {
			"kind": "square",
			"size": State.attested ? "attested" : "rest",
			"tone": State.tone,
			"fill": State.fill
		})}` : null}
												${Row.state}
											</span>
										` })}

										${Row.note ? renderTemplate`<p class="status-board__row-note">
												${Row.note}
											</p>` : null}
									</li>`;
	})}
						</ol>` : renderTemplate`<p class="status-board__empty">${Column.empty}</p>`}

					${SourcesOf(Column).length > 0 ? renderTemplate`<p class="status-board__source">
							${`SOURCE: ${SourcesOf(Column).join(Quad)}`}
						</p>` : null}
				</section>`)}
		</div>` : empty ? renderTemplate`<p class="status-board__empty">${empty}</p>` : null}

	${observed !== void 0 || caption !== void 0 ? renderTemplate`<footer class="status-board__foot">
			${observed !== void 0 ? renderTemplate`<p class="status-board__observed">
					${`OBSERVED: ${observed}`}
				</p>` : null}

			${caption !== void 0 ? renderTemplate`<p class="status-board__caption">${caption}</p>` : null}
		</footer>` : null}
</section>`;
}, "/Source/Component/More/StatusBoard.astro", void 0);
export { $$StatusBoard as t };

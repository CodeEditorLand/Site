import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, ct as $$Mark, rt as MarkOf } from "./Base_CTcmA8IC.mjs";
// Source/Component/UI/Matrix/Data.ts
/**
* The two rhythms, in the order the switch prints them.
*
* The values are `UI/Density.ts`'s preference - the switch is the preference's
* only face, and the words here are the control's voice for it. The key and the
* attribute are NOT here: they belong to the preference, not to one control's
* copy.
*/
var DensityItems = [{
	Value: "comfortable",
	Label: "COMFORTABLE"
}, {
	Value: "compact",
	Label: "COMPACT"
}];
var MatrixCopy = {
	/**
	* The screen register's `/` name. It names the BAND, not the count: the
	* line under it is `# FILTER / 06 OF 08`, and the two figures are what
	* move. Paper does not print this word - the sheet's tools are gone, so
	* `Print/_Table.scss` prints the table's own name in the `TableRegister`
	* grammar instead.
	*/
	Register: "FILTER",
	/**
	* What the sheet says when the reader had narrowed before printing it.
	*
	* The sheet prints the WHOLE register - every real row, because paper has
	* no window - so the count on it is the matrix's and not the screen's
	* slice. A reader who filtered and then printed is owed that sentence:
	* without it the only figure on the sheet is a number they cannot tell is
	* the whole set or the view. It prints only when there was something to
	* release, so an unfiltered sheet carries no sentence it does not need.
	*/
	PrintScope: "FILTER NOT APPLIED TO THIS SHEET",
	FacetLabel: "FACET:",
	/** The value the facet field prints before anything is narrowed. */
	FacetAll: "ALL COLUMNS",
	MatchLabel: "MATCH:",
	MatchPlaceholder: "a value, a label",
	DensityLabel: "ROWS:",
	CopyLabel: "COPY ROWS",
	/** The step control's label, printed with the remaining count. */
	MoreLabel: "SHOW MORE",
	/** The count's unit, printed after the figure: `13 OF 13`. */
	CountOf: "OF",
	/**
	* The empty state: a matrix with no rows at all. It is not the same fact as
	* "no match" - one is a table that has nothing in it yet, the other is a
	* table the reader has narrowed to nothing - and the two say different
	* things about what to do next.
	*/
	EmptyMark: "NO ROW",
	EmptyLine: "This matrix has no rows yet, so there is nothing to narrow.",
	EmptyNext: "READ THE BAND ABOVE IT FOR WHAT WOULD BE HERE",
	/**
	* The loading state: the matrix is printing the shape of its rows - the
	* labels are the schema and the values have not arrived. It is the third
	* absence, and it is not the empty one: "not yet" and "none" are two
	* different facts and the bar must not print the second for the first.
	*/
	LoadingMark: "LOADING",
	LoadingLine: "This matrix is still being read, so its rows have not arrived yet.",
	/** The void state: rows exist, the reader's own filter matched none. */
	VoidMark: "NO ROW MATCHES",
	/** The cell the void row prints inside the table itself. */
	VoidCell: "THE FILTER ABOVE MATCHED NOTHING",
	VoidLine: "No row in this matrix carries that value or that label.",
	ClearLabel: "CLEAR THE FILTER",
	/** The handoff: the local filter finding nothing opens the global index. */
	HandoffLabel: "FIND ALL RECORDS",
	/**
	* The word the table prints for a cell it was NOT GIVEN.
	*
	* `RecordMatrix` writes it in the cell and marks the cell `data-empty`, so
	* the facet menu offers it as the value it is: a fact the table could not
	* state. It is not the word for a cell the page left blank - an explicit
	* empty string is a choice the caller made, and the menu names that
	* separately (`FacetBlank`) rather than folding it into "not measured".
	*/
	Unavailable: "UNAVAILABLE",
	/**
	* The menu's name for a blank cell.
	*
	* A column can hold a value the page chose to leave empty - the column does
	* not speak to that row - and the table prints it as nothing. That is a
	* category a reader may want to narrow by, and it is the one category with
	* no word of its own in the table, so the control names it here rather than
	* dropping it from the menu or, worse, calling it `UNAVAILABLE`. It is a
	* label about the content, never a conversion of it: the cell still prints
	* nothing.
	*/
	FacetBlank: "BLANK",
	/** The denied state: the preference cannot be remembered past this visit. */
	StorageMark: "NOT REMEMBERED",
	/**
	* The narrowed state: the register is counting a slice, not the matrix.
	* It prints in the screen register's note, which is hidden on paper - the
	* note describes a window the sheet does not have. Paper states the scope
	* in `PrintScope`, beside the count of the whole set.
	*/
	NarrowedMark: "FILTERED",
	StorageLine: "This browser refuses local storage, so the density holds for this visit only.",
	/** The keyboard fact the facet list obeys, in the control's voice. */
	FootHint: "ESC CLOSES THE LIST"
};
/** The count as the grammar prints a figure: two digits, zero-padded. */
var Pad = (Value) => String(Value).padStart(2, "0");
// Source/Component/Record/RecordMatrix.astro
createAstro("https://editor.land");
var $$RecordMatrix = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RecordMatrix;
	const { columns, rows, caption, corner, density = "rest", class: Class, id, state = "rest", empty, emptyCause, emptyNext } = Astro.props;
	const shellClass = [
		"record-matrix",
		density === "dense" ? "record-matrix--dense" : null,
		Class
	].filter(Boolean).join(" ");
	const cellAt = (row, index) => {
		const cell = row.cells?.[index];
		return cell === void 0 || cell === null ? {
			value: MatrixCopy.Unavailable,
			absent: true
		} : {
			value: cell,
			absent: false
		};
	};
	const markOf = (value) => {
		const normalised = value.trim().toLowerCase();
		if (normalised === "yes") return " record-matrix__cell--yes";
		if (normalised === "no") return " record-matrix__cell--no";
		const state = MarkOf(value);
		return state.marked ? ` record-matrix__cell--state record-matrix__cell--${state.tone}` : "";
	};
	const columnClass = (column) => `record-matrix__column${column.align === "center" ? " record-matrix__column--center" : ""}`;
	const cellClass = (column, value) => `record-matrix__cell${column.align === "center" ? " record-matrix__cell--center" : ""}${markOf(value)}`;
	const EmptyText = empty ?? "No row is recorded for this comparison yet. The head prints because the columns are still the schema - what is being compared is known before the values are - and the body states the absence rather than leaving a blank.";
	const Skeleton = [
		0,
		1,
		2
	];
	const Span = columns.length + 1;
	const Busy = state === "loading";
	const Empty = state === "empty" || !Busy && rows.length === 0;
	const RoleOf = (row) => row.section ? "section" : row.total ? "total" : "data";
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(shellClass, "class")}${addAttribute(id, "id")}>
	<table class="record-matrix__table"${addAttribute(Busy ? "true" : void 0, "aria-busy")}>
		${caption && renderTemplate`<caption class="record-matrix__caption">${caption}</caption>`}
		<thead>
			<tr class="record-matrix__head">
				${corner === void 0 ? renderTemplate`<td class="record-matrix__corner"></td>` : renderTemplate`<th scope="col" class="record-matrix__corner record-matrix__corner--named">
						${corner}
					</th>`}
				${columns.map((column) => renderTemplate`<th scope="col"${addAttribute(columnClass(column), "class")}${addAttribute(column.ink ? `--col-ink:var(--${column.ink})` : void 0, "style")}>
						${column.label}
					</th>`)}
			</tr>
		</thead>
		<tbody>
			${Busy ? Skeleton.map((Index) => renderTemplate`<tr class="record-matrix__row record-matrix__row--skeleton" data-role="loading">
						<th scope="row" class="record-matrix__label">
							FACT_${String(Index + 1).padStart(2, "0")}
						</th>
						${columns.map((column) => renderTemplate`<td${addAttribute(cellClass(column, ""), "class")}>
								<span class="record-matrix__bar" aria-hidden="true"></span>
							</td>`)}
					</tr>`) : Empty ? renderTemplate`<tr class="record-matrix__row record-matrix__row--empty" data-role="empty">
					<td class="record-matrix__empty"${addAttribute(Span, "colspan")}>
						
						<div class="TableEmpty">
							<p class="TableEmpty__Head">
								<span class="TableEmpty__Mark record-matrix__empty-mark" aria-hidden="true">
									◎
								</span>
								<span class="TableEmpty__Word">NO ROW</span>
							</p>

							<p class="TableEmpty__Statement">${EmptyText}</p>

							${emptyCause === void 0 ? null : renderTemplate`<p class="TableEmpty__Cause">${emptyCause}</p>`}

							${emptyNext === void 0 ? null : renderTemplate`<a class="TableEmpty__Next"${addAttribute(emptyNext.href, "href")}>
									<span class="MarkRelation" aria-hidden="true"></span>
									${emptyNext.label}
								</a>`}
						</div>
					</td>
				</tr>` : rows.map((row) => {
		const Role = RoleOf(row);
		return renderTemplate`<tr${addAttribute([
			"record-matrix__row",
			row.section && "record-matrix__row--section",
			row.total && !row.section && "record-matrix__row--total"
		], "class:list")}${addAttribute(Role, "data-role")}${addAttribute(row.key, "data-row-key")}>
							
							${row.section ? renderTemplate`<th class="record-matrix__section"${addAttribute(Span, "colspan")}>
									${row.label}
								</th>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
									<th scope="row" class="record-matrix__label">
										${row.label}
									</th>
									
									${columns.map((column, index) => {
			const { value, absent } = cellAt(row, index);
			const Cell = MarkOf(value);
			const Single = row.total === true && (row.cells?.length ?? 0) === 1 && columns.length > 1;
			if (Single && index > 0) return null;
			return renderTemplate`<td${addAttribute(Single ? `record-matrix__cell${markOf(value)}` : cellClass(column, value), "class")}${addAttribute(Single ? columns.length : void 0, "colspan")}${addAttribute(absent ? "true" : void 0, "data-empty")}>
												${Cell.marked ? renderTemplate`<span class="record-matrix__state">
														${renderComponent($$result, "Mark", $$Mark, {
				"kind": "square",
				"fill": Cell.fill,
				"tone": Cell.tone,
				"size": Cell.attested ? "attested" : "rest"
			})}
														${value}
													</span>` : value}
											</td>`;
		})}
								` })}`}
						</tr>`;
	})}
		</tbody>
	</table>
</div>`;
}, "/Source/Component/Record/RecordMatrix.astro", void 0);
export { Pad as i, DensityItems as n, MatrixCopy as r, $$RecordMatrix as t };

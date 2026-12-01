/**
 * The matrix control's shapes.
 *
 * ─── WHAT A FACET IS ───────────────────────────────────────────────────────
 *
 * A facet is one column of a matrix, named the way its header names it. The
 * control does not invent a taxonomy: the columns the block already prints are
 * the only axes a reader can narrow by, because a filter that offered a
 * grouping the table does not have would be a second, invisible table.
 *
 * `Key` is the column's index as a string, and the island indexes each row's
 * cells by it - a column has no id in a printed table, and inventing one would
 * mean touching every matrix on the site to serve one control.
 *
 * ─── WHY DENSITY IS TWO VALUES AND NOT THREE ───────────────────────────────
 *
 * `compact` and `comfortable` are the two rhythms the Record layer already has:
 * its reading rhythm, and `record-matrix--dense` (halved row padding, same
 * type, same rules). A third step would be a size, and size is not a density -
 * the identity has one type ladder and the reader does not get to change it.
 */

export interface MatrixFacet {
	/** The column's index, as a string: `"0"`, `"1"`, `"2"`. */
	Key: string;

	/** The column's header label, as the matrix prints it. */
	Label: string;
}

export type MatrixDensity = "compact" | "comfortable";

/**
 * What a `<tr>` in a matrix body actually is.
 *
 * A matrix body is not a list of facts. `RecordMatrix` prints data rows, a
 * total row, three skeleton rows while the values have not arrived, and one
 * full-span row that states the table is empty; `MatrixControl` appends its own
 * void row when a filter matches nothing. Reading all of them as facts put
 * `FACT_01` into the facet list and a dataset total into the filtered count.
 *
 * `data` is the only role a facet, a count or a copy may be built from. The
 * others are retained for what they mean - a total is still a total - but they
 * are not rows a reader can narrow by.
 */
export type MatrixRowRole = "data" | "total" | "loading" | "empty";

/** One row of the matrix, read out of the printed table on mount. */
export interface MatrixRow {
	/** The `<tr>`, so the control can hide it without re-rendering the table. */
	Element: HTMLTableRowElement;

	/** The row's label cell - the `th[scope=row]` in the first column. */
	Label: string;

	/** One value per column, in the matrix's own order. */
	Cells: string[];

	/** What this row is. Only `data` is a fact. */
	Role: MatrixRowRole;
}

/** The note line's vocabulary, in the order the control checks it. */
export type MatrixNoteKind = "none" | "empty" | "void" | "more" | "storage";

/** The note line's kind and its sentence; the control adds a mark and a next. */
export interface MatrixNote {
	Kind: MatrixNoteKind;

	/** The line's own sentence. Empty when there is nothing to say. */
	Line: string;
}

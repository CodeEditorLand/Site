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
 * The list is a SELECTION over the schema, not a copy of it: a caller may offer
 * fewer columns than the table prints (`/Motion` offers one of three), and the
 * control takes the schema - the void row's width and the copied columns - from
 * the head row. `Label` is therefore the name for a table that has no head to
 * read, not a second name for a column the head already names.
 *
 * ─── WHAT THIS FOLDER DOES NOT OWN ────────────────────────────────────────
 *
 * Density. The switch in the control edits a DOCUMENT-wide preference, not a
 * matrix's own rhythm, so the preference's type, key and attribute live in
 * `UI/Density.ts` and this folder only prints the switch. The block's local arm
 * (`RecordMatrix density="dense"`) is the author's and stays with the block.
 */

export interface MatrixFacet {
	/**
	 * The column's index in the schema, as a string: `"0"`, `"1"`, `"2"`.
	 *
	 * The index is the identity because the printed head row is the schema, and
	 * a head cell has no id. The control reads the column's NAME from that head
	 * row; this key only says which of its columns the menu offers.
	 */
	Key: string;

	/**
	 * The column's name, for a table with no head row to read.
	 *
	 * A controlled matrix always prints its head, so this is the fallback and
	 * not a second name: the field, the menu and the copied header all print
	 * what the table prints, and a label that disagreed with the head would be
	 * two names for one column.
	 */
	Label: string;
}

/**
 * What a `<tr>` in a matrix body actually is.
 *
 * A matrix body is not a list of facts. `RecordMatrix` prints data rows, a total
 * row, section rows that name the runs beneath them, three skeleton rows while
 * the values have not arrived, and one full-span row that states the table is
 * empty; `MatrixControl` appends its own void row when a filter matches nothing.
 * Reading all of them as facts put `FACT_01` into the facet list and a dataset
 * total into the filtered count.
 *
 * `data` is the only role a facet, a count or a copy may be built from. `total`
 * and `section` are structure the table keeps for what it means - a total is
 * still a total, a section still names its run - but they are not rows a reader
 * can narrow by. `loading`, `empty` and `void` are the three absences and are
 * never rows at all.
 *
 * The six words are written by `RecordMatrix` as `data-role` on every `<tr>`
 * (`void` by this control on the row it composes), so this union is the one
 * vocabulary both the writer and every reader name. A reader that finds no
 * attribute falls back to the block's own classes, which is what the rows were
 * before the attribute existed.
 */
export type MatrixRowRole =
	| "data"
	| "total"
	| "section"
	| "loading"
	| "empty"
	| "void";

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

	/**
	 * The row's own key, when the page supplied one (`data-row-key`).
	 *
	 * Absent, `Element` is the identity: the printed `<tr>` is stable for as
	 * long as the table is, and a control that keyed its state by an invented id
	 * would be adding an id to every row to serve one reader.
	 */
	Key: string | null;
}

/** The note line's vocabulary, in the order the control checks it. */
export type MatrixNoteKind =
	| "none"
	| "loading"
	| "empty"
	| "void"
	| "narrowed"
	| "more"
	| "storage";

/** The note line's kind and its sentence; the control adds a mark and a next. */
export interface MatrixNote {
	Kind: MatrixNoteKind;

	/** The line's own sentence. Empty when there is nothing to say. */
	Line: string;
}

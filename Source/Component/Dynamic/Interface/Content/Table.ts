import type TableColumn from "../Column/Table.js";

import type ContentSchema from "../Schema/Content.js";

/**
 * The three parts of an empty table's sentence, in the schema's own casing.
 *
 * The same three every absence on this site prints (`SurfaceAbsent`,
 * `ShellState`, `UI/Table`'s `TableEmpty`): what would be here, why it is not,
 * and where to read the thing itself. A caller that has the real cause and the
 * real destination passes them; a caller that does not leaves them out and the
 * adapter prints the composed default rather than an invented cause.
 */
export interface TableEmptyCopy {
	/** What would be here. */
	Statement: string;

	/** Why it is not. */
	Cause: string;

	/** Where to read the thing itself, when there is somewhere. */
	Next?: {
		/** The link's own words, in the site's voice. */
		Label: string;

		/** The route. */
		Href: string;
	};

	/** The absence's mark. The grammar's fallback (`◎`) when omitted. */
	Mark?: string;
}

/**
 * The table content schema - what a `DynamicTable` is handed.
 *
 * This shape predates `UI/Table` and is kept as it was: `Columns` and `Data` are
 * the contract, and `Render`, `ClassName`, `Striped`, `Hoverable` and
 * `OnRowClick` keep their meaning. What changed is that the adapter now HONOURS
 * the fields it used to destructure into unused locals - `Bordered` and
 * `Compact` were read and thrown away, so a caller that asked for a frame or a
 * dense rhythm got neither.
 *
 * The additions are the ones the frame already owns in `UI/Table`, expressed in
 * this schema's casing so a schema caller never imports a React prop name:
 * `RowKey` for stable row identity, `Empty` and `Loading` for the two states a
 * table prints over no rows, `Caption` for the provenance line, and
 * `ActionLabel` for the row action's words. Every one is optional; a caller that
 * passes none of them gets the behaviour it had.
 */
export default interface Interface<
	T = Record<string, unknown>,
> extends ContentSchema {
	Columns: TableColumn<T>[];

	Data: T[];

	Striped?: boolean;

	Hoverable?: boolean;

	/**
	 * The frame's one hairline, on the scroll container. Off by default because
	 * the declared default was `true` and never applied: the only consumers this
	 * adapter has pass nothing, and turning a dead default into a live one would
	 * change their rendering without a caller asking. A caller that wants the
	 * frame passes `true`.
	 */
	Bordered?: boolean;

	/** The dense row rhythm (halved padding, never smaller type). */
	Compact?: boolean;

	/**
	 * The row's action. Kept, and now rendered as a real button in the row
	 * rather than as a click handler on the `<tr>`: a row that navigates on click
	 * is unreachable by keyboard and nameless to a screen reader.
	 */
	OnRowClick?: (Row: T) => void;

	/**
	 * The row's stable identity, when the data has one. A table keyed by array
	 * index re-keys every row when the set is filtered; a caller with a real key
	 * (a slug, a platform, an id) passes it here and the rows keep their identity.
	 */
	RowKey?: (Row: T, Index: number) => string | number;

	/** The row action's words. `OPEN` when omitted. */
	ActionLabel?: string;

	/** The sentence a table with no rows prints, under its head. */
	Empty?: TableEmptyCopy;

	/**
	 * The values have not arrived. The head stays - the columns are the schema and
	 * are known first - and the body prints bars where the values will be.
	 */
	Loading?: boolean;

	/** The provenance line under the table. */
	Caption?: string;
}

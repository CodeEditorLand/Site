import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableEmpty,
	TableHead,
	TableHeader,
	TableLoading,
	TableRow,
} from "../UI/Table";

import { MatrixCopy } from "../UI/Matrix/Data.js";

import { cn } from "../UI/Utility";

import type TableColumn from "./Interface/Column/Table.js";

import type Property from "./Interface/Property/Table.js";

/**
 * DynamicTable - the schema adapter over `UI/Table`.
 *
 * ─── WHAT THIS FILE IS, AND WHAT IT IS NOT ────────────────────────────────
 * It is the bridge between the site's schema-shaped content
 * (`Content.Columns` / `Content.Data`) and the one table frame the tree owns.
 * It is NOT a second table: every row, head, cell, caption, empty state and
 * busy state below is `UI/Table`'s, and the frame's rules - the bordered edge,
 * the pinned first column, the sticky head, the print release - live in
 * `Stylesheet/System/UI/_Display.scss` and nowhere else.
 *
 * ─── WHY IT KEEPS ITS OLD SHAPE ───────────────────────────────────────────
 * `Dynamic/` is a bridge, not a mistake. The schema adapters and their optional
 * configurations stay, because a content module that already describes a table
 * as columns and rows should not have to be rewritten to render one. What was
 * wrong was the BODY: it wrapped the table's own scroll container in a second
 * overflow div, destructured `Bordered` and `Compact` into unused locals, keyed
 * both axes by array index, printed `String(value ?? "")` so a missing fact read
 * as an empty one, had no empty or loading arm, and made the whole `<tr>` a
 * click target when `OnRowClick` was supplied.
 *
 * ─── WHAT IT ADAPTS, FIELD BY FIELD ───────────────────────────────────────
 *   Columns/Data   the head and the body, unchanged in meaning
 *   Render         a column's own cell, untouched: a caller that renders a
 *                  figure or a mark owns that cell
 *   Bordered       -> the frame's hairline (now forwarded; see the schema)
 *   Compact        -> `density="dense"` (halved padding, never smaller type)
 *   Striped        -> the caller's own row wash, preserved as it was
 *   Hoverable      -> kept; the frame's row hover already answers it
 *   OnRowClick     -> a real `<button>` in a trailing action cell, so the row
 *                  is reachable by keyboard and named for a screen reader
 *   RowKey         -> stable row identity, falling back to the index
 *   Empty/Loading  -> `TableEmpty` / `TableLoading`, under the same head
 *   Caption        -> `TableCaption`, the provenance line under the table
 *
 * ─── A MISSING VALUE IS NOT AN EMPTY ONE ──────────────────────────────────
 * `null` and `undefined` print `UNAVAILABLE` in the cell the frame already
 * quiets (`data-empty`), because the table was not told that fact and a blank
 * cell would say the value is empty. `0`, `false` and `""` are values the caller
 * supplied and print verbatim - an explicit empty string is a choice, and a zero
 * is a measurement.
 *
 * No hydration: the two consumers are the specimen sheet and its composition
 * plate, both of which render this on the server.
 */
const DynamicTable = <T extends Record<string, unknown>>({
	Content,
	ClassName: FrameClassName,
}: Property<T>) => {
	const {
		Id,

		ClassName: TableClassName,

		Columns: ColumnList,

		Data: DataList,

		Striped = false,

		Hoverable = false,

		Bordered = false,

		Compact = false,

		OnRowClick,

		RowKey,

		ActionLabel = "OPEN",

		Empty,

		Loading = false,

		Caption,
	} = Content;

	/** The rows the body prints: none while the values are still arriving. */
	const Rows = Loading ? [] : DataList;

	/** Whether the table has a head over nothing. */
	const Absent = !Loading && Rows.length === 0;

	/** How many columns the head prints, including the action column. */
	const Span = ColumnList.length + (OnRowClick === undefined ? 0 : 1);

	/** The row's identity: the caller's key when it has one, the index when not. */
	const KeyOf = (Row: T, Index: number): string | number =>
		RowKey === undefined ? Index : RowKey(Row, Index);

	/**
	 * Whether the row does not carry this column's value. Only an unrendered cell
	 * can be missing: a column with a `Render` owns its own cell, and the adapter
	 * must not quiet it because the raw value happens to be undefined.
	 */
	const Missing = (Row: T, Column: TableColumn<T>): boolean => {
		if (Column.Render !== undefined) return false;

		const Value = Row[Column.Key];

		return Value === null || Value === undefined;
	};

	/** The row's name, for the action button's accessible label. */
	const NameOf = (Row: T): string => {
		const First = ColumnList[0];

		if (First === undefined) return "";

		const Value = Row[First.Key];

		return Value === null || Value === undefined ? "" : String(Value);
	};

	/** The empty state's one destination, when the caller gave one. */
	const EmptyNext = Empty?.Next;

	/** The caller's own row wash, preserved from the adapter it replaces. */
	const RowClass = (Index: number): string =>
		cn(
			Striped && Index % 2 === 1
				? "bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)]"
				: undefined,

			Hoverable
				? "hover:bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)]"
				: undefined,
		);

	return (
		<Table
			id={Id}
			aria-busy={Loading ? "true" : undefined}
			className={TableClassName}
			frameClassName={FrameClassName}
			bordered={Bordered}
			density={Compact ? "dense" : undefined}
		>
			{Caption === undefined ? null : (
				<TableCaption>{Caption}</TableCaption>
			)}

			<TableHeader>
				<TableRow>
					{ColumnList.map((Column) => (
						<TableHead
							key={String(Column.Key)}
							className={Column.ClassName}
						>
							{Column.Header}
						</TableHead>
					))}

					{OnRowClick === undefined ? null : (
						<TableHead aria-label="ROW ACTION" />
					)}
				</TableRow>
			</TableHeader>

			<TableBody>
				{Loading ? (
					<TableLoading columns={Span} />
				) : Absent ? (
					<TableEmpty
						colSpan={Span}
						mark={Empty?.Mark}
						statement={
							Empty?.Statement ??
							"No row is recorded for this table yet."
						}
						cause={
							Empty?.Cause ??
							"The table was given its columns and no rows, so the head is the only part of it that is still true."
						}
						next={
							EmptyNext === undefined
								? undefined
								: {
										label: EmptyNext.Label,
										href: EmptyNext.Href,
									}
						}
					/>
				) : (
					Rows.map((Row, RowIndex) => (
						<TableRow
							key={KeyOf(Row, RowIndex)}
							className={RowClass(RowIndex)}
						>
							{ColumnList.map((Column) => {
								const Value = Row[Column.Key];

								const Unstated = Missing(Row, Column);

								return (
									<TableCell
										key={String(Column.Key)}
										className={Column.ClassName}
										empty={Unstated}
									>
										{Column.Render !== undefined
											? Column.Render(Value, Row)
											: Unstated
												? MatrixCopy.Unavailable
												: String(Value)}
									</TableCell>
								);
							})}

							{OnRowClick === undefined ? null : (
								<TableCell>
									<button
										type="button"
										className="TableRow__Action"
										aria-label={
											NameOf(Row) === ""
												? ActionLabel
												: `${ActionLabel}: ${NameOf(Row)}`
										}
										onClick={() => OnRowClick(Row)}
									>
										{ActionLabel}
									</button>
								</TableCell>
							)}
						</TableRow>
					))
				)}
			</TableBody>
		</Table>
	);
};

export { DynamicTable };

export default DynamicTable;

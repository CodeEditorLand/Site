"use client";

import * as React from "react";

import { cn } from "./Utility";

/**
 * Table - rows against columns, with a head that names each column.
 *
 * ─── WHAT THIS FILE ADDED, AND WHY ───────────────────────────────────────
 * The kit shipped the six parts of a table and no table: no density, no pinned
 * head, no empty row, no register, and no way for a cell to say that it is a
 * figure rather than a word. The matrix on `/Specimen` printed all four absences
 * at once, so they are answered here rather than in a wrapper:
 *
 *   density      `comfortable` (the reading rhythm) or `dense` (half the row
 *                padding, and nothing else - density is rhythm, never size)
 *   sticky       a head that stays at the top of a frame with a height, so a
 *                twenty-row matrix keeps its column names
 *   pinFirst     the first column stays at the leading edge while the frame
 *                scrolls sideways - a five-column table in a 360px band is read
 *                one row at a time, with the row's name attached to its cells
 *   bordered     the frame's one hairline, on the scroll container and not on
 *                the table, because the scroll moves the table and the edge must
 *                not
 *   TableEmpty   the empty state: the head stays (the head is the schema, and the
 *                schema is still true when there are no rows) and the body prints
 *                what would be here, why it is not, and where to go
 *   TableLoading the busy state: the same head, and a row of bars where the
 *                values will print - a table that waits is not a table that
 *                found nothing
 *   TableRegister  the line above a table: `# TIERS / 04`
 *   TableCaption   the line under a table, printed as the table's FOOT: one
 *                register, one reading sentence, the manifest's facts and the
 *                source. The kit's caption was one sentence; this one carries
 *                four parts, because a caption that states three unrelated
 *                things as one paragraph is three facts with no reading order.
 *
 * ─── THE EMPTY ROW KEEPS THE HEAD ────────────────────────────────────────
 * A table that disappears when it has no rows is a table that hides the one fact
 * it still knows - what its columns are. So `TableEmpty` is a row, not a
 * replacement: the `<thead>` renders, and the body holds one cell spanning the
 * columns.
 *
 * ─── THE ONE-ROW STATE NEEDS NO CODE ─────────────────────────────────────
 * A table of one row is a table. It renders the head, one row and the register,
 * and the register is what makes the state legible: `# TIERS / 01` tells the
 * reader that the set is a set of one, which a bare row cannot.
 */

/** The row rhythm. `comfortable` is the reading rhythm; `dense` halves it. */
type TableDensity = "comfortable" | "dense";

interface TableProps extends React.ComponentProps<"table"> {
	/** The row rhythm. Omitted means the kit's own padding, untouched. */
	density?: TableDensity;

	/**
	 * A class for the FRAME - the scroll container - rather than for the table.
	 * A page that places a table in its own grid or gives it its own spacing is
	 * styling the box the table scrolls inside, and before this prop the only
	 * class the frame could carry was the kit's own. `RecordMatrix` has always
	 * taken its page class on the shell for exactly this reason; the React frame
	 * now answers the same way.
	 */
	frameClassName?: string;

	/** Whether the head pins to the top of the frame. */
	sticky?: boolean;

	/** Whether the first column pins to the leading edge. */
	pinFirst?: boolean;

	/** Whether the scroll container draws the frame's one hairline. */
	bordered?: boolean;

	/**
	 * The frame's height, when the head pins. A sticky head needs a frame with a
	 * height to pin inside; the height belongs to the container, not the table,
	 * because the container is what scrolls.
	 */
	height?: string;
}

function Table({
	className,
	frameClassName,
	density,
	sticky,
	pinFirst,
	bordered,
	height,
	...props
}: TableProps) {
	return (
		<div
			data-slot="table-container"
			data-density={density}
			data-sticky={sticky ? "true" : undefined}
			data-pin-first={pinFirst ? "true" : undefined}
			data-bordered={bordered ? "true" : undefined}
			style={height === undefined ? undefined : { maxBlockSize: height }}
			className={cn("relative w-full overflow-x-auto", frameClassName)}
		>
			<table
				data-slot="table"
				className={cn("w-full caption-bottom", className)}
				{...props}
			/>
		</div>
	);
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
	return (
		<thead data-slot="table-header" className={cn(className)} {...props} />
	);
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
	return (
		<tbody
			data-slot="table-body"
			className={cn("[&_tr:last-child]:border-b-0", className)}
			{...props}
		/>
	);
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
	return (
		<tfoot
			data-slot="table-footer"
			className={cn(
				"border-t border-[var(--Border)] bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)] font-medium [&>tr]:last:border-b-0",
				className,
			)}
			{...props}
		/>
	);
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
	return (
		<tr
			data-slot="table-row"
			className={cn(
				"border-b border-[var(--Border)] transition-colors hover:bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)] data-[state=selected]:bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)]",
				className,
			)}
			{...props}
		/>
	);
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
	return (
		<th
			data-slot="table-head"
			className={cn(
				"h-10 whitespace-nowrap px-4 text-left align-middle font-mono text-sm font-medium uppercase tracking-rule text-card-foreground opacity-70 [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
				className,
			)}
			{...props}
		/>
	);
}

interface TableCellProps extends React.ComponentProps<"td"> {
	/** A figure column: right-aligned and tabular. */
	numeric?: boolean;

	/** A column that may wrap - the long-text column. */
	wrap?: boolean;

	/** A value the table does not have. It prints a word, never an empty cell. */
	empty?: boolean;
}

function TableCell({
	className,
	numeric,
	wrap,
	empty,
	...props
}: TableCellProps) {
	return (
		<td
			data-slot="table-cell"
			data-numeric={numeric ? "true" : undefined}
			data-wrap={wrap ? "true" : undefined}
			data-empty={empty ? "true" : undefined}
			className={cn(
				"whitespace-nowrap p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
				className,
			)}
			{...props}
		/>
	);
}

/** One fact a caption prints under its sentence. */
interface TableCaptionFact {
	/** The `:`-labelled key, printed verbatim (`PERMUTATIONS`). */
	label: string;

	/** The fact itself, printed at the fact's own weight. */
	value: React.ReactNode;

	/**
	 * A second line under the value: the figure's qualification, or where it was
	 * declared. It prints in the caption's quiet ink, so the value stays the
	 * thing the reader came for.
	 */
	note?: string;
}

interface TableCaptionProps extends React.ComponentProps<"caption"> {
	/**
	 * The caption's own register, printed before its sentence: `# TIERS / 04`.
	 *
	 * It is the register's DATA, not a rendered element. The caption used to take
	 * a `TableRegister` node and wrap it in `<div className="TableRegister">`, so
	 * every caption printed two flex containers around one register, each with its
	 * own `margin-block-end`. `TableRegister` already renders the `<p
	 * className="TableRegister">`; the wrapper was the duplicate. The caption now
	 * prints the register itself, once, from what a register is made of, so a
	 * caller cannot hand it a second one. A caption without a register is the
	 * kit's caption, unchanged.
	 */
	register?: TableRegisterProps;

	/**
	 * The caption's facts, printed as the record grammar's manifest rows - the
	 * same `<dl>` `PlateFacts` prints, at the caption's own measure. A caption
	 * that states three unrelated things as one sentence gets these instead:
	 * the register says what the set is, the sentence says how to read it, and
	 * each fact is one row.
	 */
	facts?: readonly TableCaptionFact[];

	/**
	 * The caption's source, printed as the grammar's one next-step line
	 * (`↳ OPEN THE SOURCE FILE`). A caption that names a file in prose leaves
	 * the reader a path they cannot open; a caption with a source leaves them a
	 * destination. It is an anchor with a real `href`, never a copy chip: a file
	 * path and a type name are not commands.
	 */
	source?: { readonly label: string; readonly href: string };
}

function TableCaption({
	className,
	register,
	facts,
	source,
	children,
	...props
}: TableCaptionProps) {
	/**
	 * The reading sentence, in a slot of its own.
	 *
	 * It used to be a bare text node between the register and the facts, and a
	 * text node cannot take a class - so it could not take the caption's ink, and
	 * it printed at the page's ink while every part around it was styled. A
	 * sentence is a part like the register and the facts, so it has a class.
	 */
	const Sentence =
		children === undefined || children === null ? null : (
			<p className="TableCaption__sentence">{children}</p>
		);

	return (
		<caption data-slot="table-caption" className={className} {...props}>
			{/* ONE REGISTER, ONE WRAPPER. `TableRegister` prints the `<p
			    className="TableRegister">` itself, and the caption no longer wraps
			    it in a `div` carrying the same class - two flex containers and two
			    `margin-block-end`s around one line. The caption's spacing and its
			    material are `[data-slot="table-caption"]`'s, so the element
			    carries no utility class of its own. */}
			{register === undefined ? null : <TableRegister {...register} />}
			{Sentence}
			{facts === undefined || facts.length === 0 ? null : (
				<dl className="record-plate__facts TableCaption__facts">
					{facts.map((Fact) => (
						<div className="record-plate__fact" key={Fact.label}>
							<dt className="record-plate__fact-key">
								{Fact.label}:
							</dt>
							<dd className="record-plate__fact-value">
								{Fact.value}
								{Fact.note === undefined ? null : (
									<span className="TableCaption__fact-note">
										{Fact.note}
									</span>
								)}
							</dd>
						</div>
					))}
				</dl>
			)}
			{source === undefined ? null : (
				<p className="TableCaption__source">
					<a
						className="TableCaption__source-link"
						href={source.href}
						target="_blank"
						rel="noreferrer"
					>
						<span className="MarkRelation" aria-hidden="true" />
						{source.label}
					</a>
				</p>
			)}
		</caption>
	);
}

interface TableEmptyProps {
	/** How many columns the empty row spans. */
	colSpan: number;

	/** The absence's mark, printed before the word. Default `◎` - the grammar's fallback. */
	mark?: string;

	/** What would be here. */
	statement: string;

	/** Why it is not. */
	cause: string;

	/** Where to go. Printed as the row's one action. */
	next?: { label: string; href: string };

	/** Extra classes from the caller. */
	className?: string;
}

/**
 * TableEmpty - the empty state, as a row.
 *
 * The head above it is the schema and it stays; this row says what the schema
 * would have held. The three parts are the same three every absence on this site
 * prints (`SurfaceAbsent`, `ShellState`): what would be here, why it is not, and
 * where to read the thing itself.
 */
function TableEmpty({
	colSpan,
	mark = "◎",
	statement,
	cause,
	next,
	className,
}: TableEmptyProps) {
	return (
		<tr data-slot="table-empty" className={className}>
			<td colSpan={colSpan}>
				<div className="TableEmpty">
					<p className="TableEmpty__Head">
						<span className="TableEmpty__Mark" aria-hidden="true">
							{mark}
						</span>
						<span className="TableEmpty__Word">NO ROW</span>
					</p>

					<p className="TableEmpty__Statement">{statement}</p>

					<p className="TableEmpty__Cause">{cause}</p>

					{next === undefined ? null : (
						<a className="TableEmpty__Next" href={next.href}>
							<span className="MarkRelation" aria-hidden="true" />
							{next.label}
						</a>
					)}
				</div>
			</td>
		</tr>
	);
}

interface TableLoadingProps {
	/** How many columns the skeleton spans - one bar per column. */
	columns: number;

	/** How many placeholder rows. Three is the shape of a set that has not arrived. */
	rows?: number;

	/** Extra classes from the caller. */
	className?: string;
}

/**
 * TableLoading - the rows a table prints before its values arrive.
 *
 * A table that prints nothing while it waits is indistinguishable from a table
 * whose answer is nothing, and the head alone says the schema without saying
 * whether it is being read. So the busy state is ROWS: one bar per column, at
 * the same geometry the matrix and the ledger draw (`Mixin.value-bar`), because
 * the site has one way of drawing a value that has not arrived.
 *
 * It is a real row in the body, so the head keeps its column widths and the
 * frame keeps its rules. It prints three rows by default: a set that has not
 * arrived is a set, and one bar is a value, not a set. `data-state="loading"`
 * is the row state the frame already answers with the quiet ink.
 *
 * It never animates. A static page that shimmered would be claiming work it is
 * not doing, and the site's busy geometry is the bar, not a spinner.
 */
function TableLoading({ columns, rows = 3, className }: TableLoadingProps) {
	return (
		<>
			{Array.from({ length: rows }, (_, RowIndex) => (
				<TableRow
					key={RowIndex}
					data-state="loading"
					className={className}
				>
					{Array.from({ length: columns }, (_, ColumnIndex) => (
						<TableCell key={ColumnIndex}>
							<span className="TableBar" aria-hidden="true" />
						</TableCell>
					))}
				</TableRow>
			))}
		</>
	);
}

interface TableRegisterProps {
	/** The set's name. `TIERS` prints as `# TIERS / 04`. */
	label: string;

	/** The set's own length. Zero-padded by the caller where the site pads. */
	count: string | number;

	/** What the figure counts, when that is not obvious. */
	note?: string;
}

/**
 * TableRegister - the line above a table: `# TIERS / 04`.
 *
 * The mark, the label, the `/` rule and the count. It is the same register a
 * `RecordBand` prints, at the table's scale, so a table on this site opens the way
 * every other set does.
 */
function TableRegister({ label, count, note }: TableRegisterProps) {
	return (
		<p className="TableRegister">
			<span className="TableRegister__Mark" aria-hidden="true">
				#
			</span>
			<span className="TableRegister__Label">{label}</span>
			<span className="TableRegister__Rule" aria-hidden="true">
				/
			</span>
			<span className="TableRegister__Count">{count}</span>
			{note === undefined ? null : (
				<span className="TableRegister__Note">{note}</span>
			)}
		</p>
	);
}

export {
	type TableDensity,
	Table,
	TableHeader,
	TableBody,
	TableFooter,
	TableHead,
	TableRow,
	TableCell,
	TableCaption,
	TableEmpty,
	TableLoading,
	TableRegister,
};

"use client";

import * as React from "react";

import { Chord, Segmented } from "../Slip";

import { CopyReceipt, useCopyReceipt } from "../Copy/Copy";

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "../Select";

import {
	ApplyDensity,
	FollowDensity,
	PaintDensity,
	ReadDensity,
} from "../Density";

import type { DensityPreference } from "../Density";

import { DensityItems, MatrixCopy, Pad, Quad } from "./Data";

import type { MatrixFacet, MatrixRow, MatrixRowRole } from "./Type";

/**
 * MatrixControl - the band above a matrix that narrows it, re-weighs it and
 * takes it away.
 *
 * ─── WHY IT ADOPTS THE TABLE INSTEAD OF RENDERING IT ───────────────────────
 *
 * `RecordMatrix` is a printed table: no script, no hydration, and its cells are
 * values rather than data the block exposes. The alternative to adopting it was
 * a second matrix rendered by this island - which would be two tables in the DOM
 * (one for a reader with JS, one without), two chances for them to disagree, and
 * a block that would have to learn to be a component. So the control reads the
 * table it was given, once, on mount: the row labels, the cells, and the schema
 * from the head row. `Facets` says which of those columns a reader may narrow
 * by - it is a selection over the schema, never a second definition of it, so a
 * facet list that is a subset cannot shorten the void row or narrow the copy.
 * Everything it can do afterwards is `hidden` on a `<tr>`, plus one composed
 * row for the void.
 *
 * The consequence is stated plainly: with JS off the control is still a bar with
 * its own register line and the table is complete - the bar's count reads the
 * total the page handed it, the facet field is inert, and nothing is hidden. A
 * control that removes content when the script fails is not a control.
 *
 * ─── THE FACET IS A (COLUMN, VALUE) PAIR, AND IT IS ONE FIELD ──────────────
 *
 * A matrix has N columns and each holds a handful of values; two selects - one
 * for the column, one for the value - would be two controls for one idea, and
 * the second would be empty until the first was answered. The slip lists the
 * values under the column they came from, in the kit's own groups, and the
 * field's value is the chosen column and the value it carries with `␁` between
 * them, so a reader who has used a menu knows the shape.
 *
 * ─── DENSITY IS A ROOT ATTRIBUTE ──────────────────────────────────────────
 *
 * `compact` is not a modifier on one matrix: a reader who wants tighter rows
 * wants them on every matrix, ledger and archive of the document. The switch
 * edits `UI/Density.ts`'s preference - the module owns the key, the attribute,
 * the read and the announcement - and `Stylesheet/System/UI/_Matrix.scss`
 * answers the attribute. The type never changes - only the block padding of a
 * row - because density is rhythm and size is the identity's.
 *
 * ─── THE FOUR ADVERSE STATES ARE COMPOSED, NOT APOLOGISED FOR ─────────────
 *
 *   empty   `◎ NO ROW` - the table has no rows at all; says what would be here
 *   void    `◎ NO ROW MATCHES` - the reader's own filter; the table prints the
 *           mark in a row of its own and the bar carries only the two ways out,
 *           the clear and the handoff to the palette with the reader's words
 *   too much a page of 24 with `→ SHOW MORE` and `24 OF 38` in the register,
 *           plus `14 ROWS BEYOND THIS PAGE` in the note line, so a list of two
 *           hundred still reads as a list
 *   denied  `◎ NOT REMEMBERED` - the browser refused storage, so the density
 *           holds for this visit and the bar says so rather than pretending
 *
 * A filter that finds nothing hands off to the global index (`palette:open` with
 * the reader's words), which is the same contract the documentation rail uses.
 */

interface MatrixControlProps {
	/** The id of the matrix shell this control drives. */
	Target: string;

	/**
	 * The columns a reader may narrow by, in the matrix's own order.
	 *
	 * A selection over the table's schema, not a copy of it: it may name fewer
	 * columns than the table prints. The names the menu and the field show come
	 * from the head row, so this list never has to keep a label in step.
	 */
	Facets: readonly MatrixFacet[];

	/**
	 * The matrix's own name: printed at the end of the screen register, and at
	 * the head of the register the sheet prints (`# NAME / NN`, the static
	 * table's grammar - `Print/_Table.scss`).
	 */
	Name: string;

	/** How many rows the matrix has, counted on the server. */
	Total: number;

	/** How many rows a page holds before the step control appears. */
	PageSize?: number;
}

/** The facet field's sentinel: no column, no value. */
const All = "all";

/**
 * The role a body row declares, or the role its class names when the markup
 * predates the attribute.
 *
 * `RecordMatrix` writes `data-role` on every row it prints and this control
 * writes it on the void row it composes, so the attribute is the contract and
 * the six words are `Type.ts`'s. The class fallback stays for markup that was
 * printed before the attribute existed: a reader that only understood the new
 * shape would treat an old total as a fact, which is the defect this exists to
 * close.
 */
const RoleOf = (Row: Element): MatrixRowRole => {
	const Declared = Row.getAttribute("data-role");

	if (
		Declared === "data" ||
		Declared === "total" ||
		Declared === "section" ||
		Declared === "loading" ||
		Declared === "empty" ||
		Declared === "void"
	)
		return Declared;

	if (Row.classList.contains("MatrixControl__Void")) return "void";

	if (Row.classList.contains("record-matrix__row--skeleton"))
		return "loading";

	if (Row.classList.contains("record-matrix__row--empty")) return "empty";

	if (Row.classList.contains("record-matrix__row--section")) return "section";

	if (Row.classList.contains("record-matrix__row--total")) return "total";

	return "data";
};

/**
 * Read the table once, on mount: what each row is, and what the schema is.
 *
 * `Head` is the schema - the value columns' `<th scope="col">` labels - and it
 * is deliberately NOT the facet list. `Facets` says which columns a reader may
 * narrow by, and that may be a subset of what the table prints; the copy control
 * promises the visible columns and the void row has to span the whole schema, so
 * both read the head rather than counting filters.
 *
 * The ROW-LABEL column is not a value column, and it is read out separately.
 * A matrix with a named corner (`ASPECT`, `MEASURE`) prints a real
 * `<th scope="col">` for it, and counting that head as schema made the copied
 * header one field longer than every row under it - a TSV whose columns shifted
 * by one. `Corner` is the row-label column's own head, or the empty string for
 * the matrices that print an unnamed corner.
 */
const ScanMatrix = (
	Target: string,
): {
	Found: boolean;

	Rows: MatrixRow[];

	Head: string[];

	Corner: string;

	Width: number;
} => {
	const Shell = document.getElementById(Target);

	const Body = Shell?.querySelector("tbody");

	let Corner = "";

	const Head: string[] = [];

	for (const Cell of Shell?.querySelectorAll("thead th[scope=col]") ?? []) {
		const Label = Cell.textContent?.trim() ?? "";

		if (Cell.classList.contains("record-matrix__corner")) Corner = Label;
		else Head.push(Label);
	}

	if (!Body) return { Found: false, Rows: [], Head, Corner, Width: 0 };

	const Rows = [...Body.querySelectorAll("tr")].map((Row) => ({
		Element: Row as HTMLTableRowElement,

		Label: Row.querySelector("th")?.textContent?.trim() ?? "",

		Cells: [...Row.querySelectorAll("td")].map((Cell) => {
			const Text = Cell.textContent?.trim() ?? "";

			if (Text.length > 0) return Text;

			/*
			 * A cell the table does not have says so in `data-empty` - the same
			 * attribute `UI/Table`'s cell carries - and prints `UNAVAILABLE` as
			 * its word. An explicitly empty string is a value the page chose and
			 * carries neither, so it stays empty here: the facet must not narrow
			 * a blank as if it were a fact the table could not state.
			 */
			return Cell.getAttribute("data-empty") === "true"
				? MatrixCopy.Unavailable
				: "";
		}),

		Role: RoleOf(Row),

		Key: Row.getAttribute("data-row-key") || null,
	}));

	/*
	 * The body's own width, as a second statement of the schema.
	 *
	 * The head is the schema, and it is what the void row spans and the copy
	 * exports. But a table can be handed to this control without a head (the
	 * frame carriers print one only when the caller gave columns), and a
	 * fallback that counted the FACETS would print a short void row for a
	 * subset - the defect this split exists to close. The widest fact row is
	 * the table's own answer, and it is only consulted when the head says
	 * nothing. A total's single spanning figure and a section's spanning head
	 * are not facts, so they cannot widen it.
	 */
	const Width = Rows.reduce(
		(Wide, Row) =>
			Row.Role === "data" ? Math.max(Wide, Row.Cells.length) : Wide,

		0,
	);

	return { Found: true, Rows, Head, Corner, Width };
};

const MatrixControl = ({
	Target,
	Facets,
	Name,
	Total,
	PageSize = 24,
}: MatrixControlProps) => {
	const [Query, SetQuery] = React.useState("");

	const [Facet, SetFacet] = React.useState<string>(All);

	const [Density, SetDensity] =
		React.useState<DensityPreference>("comfortable");

	const [Rows, SetRows] = React.useState<MatrixRow[]>([]);

	/** The schema, read from the head row - not the facet list. */
	const [Head, SetHead] = React.useState<string[]>([]);

	/** The row-label column's own head (`ASPECT`), or empty when unnamed. */
	const [Corner, SetCorner] = React.useState("");

	/**
	 * The body's own width, when the table prints no head to take it from.
	 *
	 * Zero until the scan runs; the void row only exists for a body that has
	 * facts, so by the time it is composed this is at least one.
	 */
	const [Width, SetWidth] = React.useState(0);

	/**
	 * Whether the table has actually been read.
	 *
	 * `Rows.length > 0` cannot tell "a table with no rows" from "not read yet",
	 * so an empty hydrated matrix and a pending one printed the same thing. The
	 * scan either ran or it did not, and that is the honest flag.
	 *
	 * A scan that found no body is NOT a read of an empty table: the shell was
	 * missing or the target was wrong, the control never saw a table, and it
	 * keeps printing the figure the page measured instead of claiming `00 OF 00`
	 * about a matrix it could not look at.
	 */
	const [Scanned, SetScanned] = React.useState(false);

	/** The total row(s), kept so a narrowed view can hide them honestly. */
	const [Totals, SetTotals] = React.useState<HTMLTableRowElement[]>([]);

	/** The section rows, kept so a section that lost every row can be hidden. */
	const [Sections, SetSections] = React.useState<HTMLTableRowElement[]>([]);

	/**
	 * Whether the body is a set of facts, a skeleton or one statement of
	 * absence.
	 *
	 * `Rows.length === 0` cannot tell those apart, and the bar used to print
	 * `◎ NO ROW` over a table that was still being read. The roles can: a
	 * loading body is a body waiting for values, and it must not be told it has
	 * none.
	 */
	const [TableState, SetTableState] = React.useState<
		"rest" | "loading" | "empty"
	>("rest");

	/**
	 * Whether this island is awake at all.
	 *
	 * The switch edits the DOCUMENT's density, so its availability must not
	 * depend on the table: a control whose target is missing still has a
	 * density preference to offer. Every other tool needs the scan, and the
	 * server-rendered bar renders all of them disabled, so a reader without
	 * the page's script is told the truth by the markup rather than by a
	 * control that looks live and does nothing.
	 */
	const [Mounted, SetMounted] = React.useState(false);

	const [Page, SetPage] = React.useState(1);

	const [Remembered, SetRemembered] = React.useState(true);

	/** The void row, created once and re-used, so it cannot accumulate. */
	const VoidRef = React.useRef<HTMLTableRowElement | null>(null);

	/** The application of the rows that owns the DOM right now. */
	const ApplyGeneration = React.useRef(0);

	// ── the table, read once ────────────────────────────────────────────────
	/*
	 * THE TABLE IS STATIC, AND THIS CONTROL IS NOT A SUBSCRIPTION.
	 *
	 * Every consumer on the site hands this control a table the page printed
	 * before the island hydrated: the rows are the page's data, not a feed.
	 * So the scan runs once per target and nothing watches the DOM - a
	 * `MutationObserver` here would be a poll dressed as an event, watching a
	 * table no page has asked to watch, and it would re-own rows a page had
	 * every right to replace.
	 *
	 * The contract a LIVE table would need is therefore not invented in
	 * advance. A page whose rows change under the control remounts it (a new
	 * `Target`, or a new island) and the scan adopts the new body; the
	 * cleanup below is what makes that safe, because it releases the body it
	 * adopted before the next one is read. If a real live consumer appears,
	 * that is the moment to state a refresh contract - not before.
	 */
	React.useEffect(() => {
		const Found = ScanMatrix(Target);

		/*
		 * A body is split by what each row IS, not by what it looks like. Only
		 * `data` enters the set the facets, the counts, the filter and the copy
		 * are built from; `total` and `section` are kept as structure the table
		 * still means, and the three absences are read as a state of the body
		 * rather than as rows.
		 */
		SetRows(Found.Rows.filter((Row) => Row.Role === "data"));

		SetTotals(
			Found.Rows.filter((Row) => Row.Role === "total").map(
				(Row) => Row.Element,
			),
		);

		SetSections(
			Found.Rows.filter((Row) => Row.Role === "section").map(
				(Row) => Row.Element,
			),
		);

		SetTableState(
			Found.Rows.some((Row) => Row.Role === "loading")
				? "loading"
				: Found.Rows.some((Row) => Row.Role === "empty")
					? "empty"
					: "rest",
		);

		SetHead(Found.Head);

		SetCorner(Found.Corner);

		SetWidth(Found.Width);

		SetScanned(Found.Found);

		/*
		 * GIVING THE TABLE BACK.
		 *
		 * The control hides rows and composes a void row inside a body it does
		 * not own. When it is pointed at another target - or when the island
		 * unmounts - the old body must be left exactly as it was found: every
		 * row it hid is shown again, the composed void row is taken back out,
		 * and the apply generation is bumped so a view transition still queued
		 * from the old table cannot paint its filter onto the new one.
		 *
		 * The bump belongs here rather than in the apply effect because this
		 * is the table's LIFETIME: the scan is what adopts a table, so the
		 * scan is what lets one go.
		 */
		return () => {
			ApplyGeneration.current += 1;

			for (const Row of Found.Rows) Row.Element.hidden = false;

			VoidRef.current?.remove();

			VoidRef.current = null;
		};
	}, [Target]);

	// ── density, remembered ────────────────────────────────────────────────
	React.useEffect(() => {
		/*
		 * The preference is the DOCUMENT's, not this control's: `UI/Density.ts`
		 * owns the key, the attribute, the read and the announcement. Mounting
		 * therefore asks the document what it is already painting at - the
		 * before-paint script's answer, or a sibling control's - and only falls
		 * back to storage when nothing has painted yet. It then paints the same
		 * value back, so an island that arrives late cannot move the page, and
		 * follows every later choice its siblings make.
		 */
		const { Value, Remembered: CanRemember } = ReadDensity();

		SetDensity(Value);

		SetRemembered(CanRemember);

		PaintDensity(Value);

		SetMounted(true);

		/*
		 * A sibling's choice arrives with BOTH facts - the value the document
		 * is now painting, and whether the browser agreed to remember it. A
		 * control that followed only the value would keep its own storage note
		 * off while the control that made the choice printed it: one page, two
		 * answers about one preference.
		 */
		return FollowDensity((Change) => {
			SetDensity(Change.Value);

			SetRemembered(Change.Remembered);
		});
	}, []);

	const ChooseDensity = React.useCallback((Next: DensityPreference) => {
		SetDensity(Next);

		SetRemembered(ApplyDensity(Next));
	}, []);

	// ── the facet's own values, from the rows ──────────────────────────────
	const FacetValues = React.useMemo(() => {
		const Groups = new Map<string, Set<string>>();

		/** The columns that hold at least one blank, so the menu can name it. */
		const Blanks = new Set<string>();

		for (const FacetColumn of Facets) {
			const Index = Number(FacetColumn.Key);

			const Values = new Set<string>();

			for (const Row of Rows) {
				const Value = Row.Cells[Index]?.trim() ?? "";

				/*
				 * AN EMPTY CELL IS A VALUE, AND IT IS NOT `UNAVAILABLE`.
				 *
				 * Absence arrives from the scan already wearing the
				 * vocabulary's word - a cell the row does not carry prints
				 * `UNAVAILABLE` and is marked `data-empty` - so it is offered
				 * like any other value the table states. A blank is the
				 * opposite: a value the page chose to leave empty, which the
				 * table prints as nothing.
				 *
				 * The control used to drop that blank from the menu, which
				 * quietly removed a category from a table that has one.
				 * Folding it into `UNAVAILABLE` would be worse, because that
				 * word says a fact could not be measured - not that the column
				 * does not speak to the row. So a blank is offered as its own
				 * row, named for what it is (`MatrixCopy.FacetBlank`), and
				 * narrowing to it keeps exactly the cells the page left empty.
				 */
				if (Value.length > 0) Values.add(Value);
				else Blanks.add(FacetColumn.Key);
			}

			Groups.set(FacetColumn.Key, Values);
		}

		return { Groups, Blanks };
	}, [Facets, Rows]);

	/**
	 * The name of a facet's column, as the schema prints it.
	 *
	 * A facet is a (column, value) pair and the column is the SCHEMA's: `Key` is
	 * its index, because a printed table has no column ids. So the name is read
	 * from the head row the control just scanned, and the facet's own `Label` is
	 * the fallback for a table with no head (or a head cell that prints
	 * nothing). A menu and a closed field that named the column differently
	 * from the table would be the second definition this split removes - and
	 * the field used to print the KEY (`0␁SPRING`), which is the index leaking
	 * through a control whose schema is not its facet list.
	 */
	const LabelOf = React.useCallback(
		(Entry: MatrixFacet): string => Head[Number(Entry.Key)] || Entry.Label,

		[Head],
	);

	/**
	 * The chosen facet, split at its FIRST colon.
	 *
	 * A cell value may itself contain a colon (`STATUS: ACTIVE`), so the key is
	 * `column:value` split once - a plain `split(":")` would read the value's own
	 * colon as the separator and narrow to the wrong thing.
	 */
	const At = Facet.indexOf(":");

	const FacetColumn = At === -1 ? All : Facet.slice(0, At);

	const FacetValue = At === -1 ? All : Facet.slice(At + 1);

	/**
	 * The chosen column's name, for the closed field.
	 *
	 * The value is `column:value`, so the column half is the key; the menu
	 * still holds that column, and its name is the schema's. A key the menu no
	 * longer offers (a stale value) falls back to the key itself rather than
	 * inventing a name.
	 */
	const ChosenFacet = Facets.find((Column) => Column.Key === FacetColumn);

	const FacetName = ChosenFacet ? LabelOf(ChosenFacet) : FacetColumn;

	/**
	 * The menu's count, in the facet list's own unit.
	 *
	 * It is the number of columns a reader may narrow by, never the table's
	 * width - `/Motion` offers one facet over a two-column matrix, and a
	 * `1 COL` there would state a schema the table does not have. The server
	 * can count this list; it cannot count a head it has not read, so this is
	 * also the only count that is honest before the island hydrates.
	 */
	const FacetCount = `${Facets.length} FACET${
		Facets.length === 1 ? "" : "S"
	}`;

	/** Whether the reader has narrowed the table at all. */
	const Narrowed = Facet !== All || Query.trim().length > 0;

	// ── matching ───────────────────────────────────────────────────────────
	const Matched = React.useMemo(() => {
		const Needle = Query.trim().toLowerCase();

		const Column = FacetColumn === All ? null : Number(FacetColumn);

		return Rows.filter((Row) => {
			if (Column !== null) {
				/*
				 * The scan already stated absence in the vocabulary's word, so
				 * the filter compares the value the cell prints. A blank stays
				 * blank: narrowing to `UNAVAILABLE` must not match a page's
				 * deliberate empty string.
				 */
				const Value = Row.Cells[Column]?.trim() ?? "";

				if (Value !== FacetValue) return false;
			}

			if (Needle.length === 0) return true;

			const Haystack = [Row.Label, ...Row.Cells].join(" ").toLowerCase();

			return Haystack.includes(Needle);
		});
	}, [FacetColumn, FacetValue, Query, Rows]);

	const Shown = Math.min(Matched.length, Page * PageSize);

	/**
	 * Whether the bar has read facts it can count.
	 *
	 * Before the island hydrates - and for a reader with JS off - the control has
	 * no rows to count, so it prints the figure the page measured. A bar that
	 * printed `00 OF 13` until a script ran would be stating a fact it does not
	 * have, which is the one thing this site does not do. `Scanned` rather than
	 * `Rows.length > 0`, because a table that really has no rows must read as
	 * empty, not as still pending.
	 *
	 * A LOADING body is the same case: the scan ran and found no fact, because
	 * the facts have not arrived. Counting that as `00` would turn "not yet" into
	 * "none", so the bar keeps the page's figure and the note says LOADING.
	 */
	const Live = Scanned && TableState !== "loading";

	// ── apply: hide what is not shown, compose the void row ────────────────
	React.useEffect(() => {
		const Shell = document.getElementById(Target);

		const Body = Shell?.querySelector("tbody");

		if (!Body) return;

		/*
		 * Which application of the rows is current.
		 *
		 * A view transition applies its mutation from a queued callback, and the
		 * reader can move the filter again before that callback runs - in which
		 * case the newer state has already been applied directly and the older
		 * callback must not paint its snapshot over it. The generation is bumped
		 * on every run of this effect; a stale callback sees it is not the owner
		 * and leaves the table alone.
		 */
		const Mine = (ApplyGeneration.current += 1);

		const Apply = () => {
			if (ApplyGeneration.current !== Mine) return;

			/*
			 * Which rows are on screen, by identity.
			 *
			 * A row's identity is the key its page supplied, and the printed
			 * `<tr>` when it supplied none - the element is stable for as long
			 * as the table is, so no matrix has to grow ids to be read. This is
			 * the same rule `MatrixRow.Key` states: identity comes from the
			 * data when the data has it, and from the printed row otherwise.
			 */
			const Visible = new Set<string | HTMLTableRowElement>(
				Matched.slice(0, Shown).map((Row) => Row.Key ?? Row.Element),
			);

			for (const Row of Rows)
				Row.Element.hidden = !Visible.has(Row.Key ?? Row.Element);

			/*
			 * A total is the total of the WHOLE matrix. Once the reader has
			 * narrowed, it no longer describes what is on screen, so it is
			 * hidden rather than restated - this control does not recalculate a
			 * figure it was not given, and printing the dataset's total beside
			 * two matching rows would say the wrong thing twice.
			 */
			for (const Total of Totals) Total.hidden = Narrowed;

			/*
			 * A SECTION names the run beneath it, and a run that has been
			 * narrowed away is not a run. A section keeps its label while at
			 * least one of its rows is on screen and is hidden the moment the
			 * last of them goes - a heading over a hole states a group that is
			 * not there, which is the one thing a filter must not invent.
			 *
			 * The section a row belongs to is the nearest section row ABOVE it
			 * in the body, so this reads the printed order rather than keeping
			 * a second grouping beside it that could disagree with the table.
			 */
			if (Sections.length > 0) {
				const Kept = new Set<HTMLTableRowElement>();

				for (const Row of Rows) {
					if (Row.Element.hidden) continue;

					let Above = Row.Element.previousElementSibling;

					while (Above) {
						if (
							Above instanceof HTMLTableRowElement &&
							RoleOf(Above) === "section"
						) {
							Kept.add(Above);

							break;
						}

						Above = Above.previousElementSibling;
					}
				}

				for (const Section of Sections)
					Section.hidden = !Kept.has(Section);
			}

			if (Matched.length === 0 && Rows.length > 0) {
				if (!VoidRef.current) {
					const Void = document.createElement("tr");

					Void.className = "MatrixControl__Void";

					/*
					 * The void row declares its role like every other row in
					 * the body. It is the control's own row and has no printed
					 * shape, so the attribute is the only thing that says a
					 * seventh read of the table would not count it as a fact.
					 */
					Void.setAttribute("data-role", "void");

					const Cell = document.createElement("td");

					/*
					 * The void row spans the SCHEMA, not the filter list. A
					 * control whose facets are a subset of the columns used to
					 * print a short row that stopped mid-table; the head is
					 * what says how wide the table is, and a headless table
					 * answers with the width of its own fact rows. The facet
					 * count is never the answer: `/Motion` offers one of two
					 * columns and its void row spans three cells.
					 */
					Cell.colSpan = (Head.length || Width) + 1;

					Cell.className = "MatrixControl__VoidCell";

					Cell.textContent = `${MatrixCopy.VoidMark}\u2001${MatrixCopy.VoidCell}`;

					Void.append(Cell);

					VoidRef.current = Void;
				}

				if (!VoidRef.current.isConnected) Body.append(VoidRef.current);
			} else if (VoidRef.current?.isConnected) {
				VoidRef.current.remove();
			}
		};

		/*
		 * The rows are hidden imperatively, so the DOM still holds the previous
		 * order when this effect runs - which is exactly what a view transition
		 * needs. `Script/Motion/Sort.ts` wraps this mutation when the browser
		 * supports it and refuses (returning false) when it does not, when the
		 * reader asked for less motion, before the reader's first gesture, past
		 * sixty named rows, or on the mount pass - in every one of those cases
		 * the rows are applied directly, in one frame.
		 *
		 * Read through a local cast rather than an import: the bridge is installed
		 * by `Script/Motion/Index.ts` and a control that shipped its own copy of
		 * the transition module would bundle it twice.
		 */
		const Bridge = (
			window as Window & {
				LandMotion?: {
					Sort: (
						Shell: HTMLElement | null,

						Mutate: () => void,
					) => boolean;
				};
			}
		).LandMotion;

		if (!Bridge?.Sort(Shell, Apply)) Apply();
	}, [
		Head.length,

		Matched,

		Narrowed,

		Rows,

		Sections,

		Shown,

		Target,

		Totals,

		Width,
	]);

	// A new question is a new page, and a new payload for the copy control.
	const Narrow = React.useCallback(() => {
		SetPage(1);
	}, []);

	React.useEffect(() => {
		Narrow();
	}, [Facet, Narrow, Query]);

	/**
	 * One TSV field. A tab or a newline inside a value would split it into two
	 * columns or two rows, so the separator is flattened to a space - the
	 * content survives, the shape of the export survives.
	 */
	const Field = (Value: string): string => Value.replace(/[	\r\n]+/g, " ");

	const { State, Meta, Copy, Reset } = useCopyReceipt(
		React.useCallback(() => {
			if (Matched.length === 0) return null;

			/*
			 * The copy promises the VISIBLE COLUMNS, so it reads the schema
			 * rather than the facet list. A control whose facets are a subset
			 * of the columns used to export only the filtered ones - a
			 * different table from the one on screen.
			 *
			 * Each column travels with its own index in the row's cells, so the
			 * value under a heading is that heading's value. The schema's index
			 * is its position (the head excludes the corner and the row's cells
			 * exclude the label); the facet fallback uses the facet's own key,
			 * because a subset's positions are not the schema's - a header built
			 * from `Facets` and values read by position would put the first
			 * facet's name over the first column's value.
			 */
			const Columns =
				Head.length > 0
					? Head.map((Label, Index) => ({ Label, Index }))
					: Facets.map((Entry) => ({
							Label: Entry.Label,
							Index: Number(Entry.Key),
						}));

			/*
			 * The header's first cell is the row-label column's own head, so the
			 * copy is the table: `ASPECT` over the labels, then one field per
			 * value column. It used to be a blank cell, which was right while
			 * the corner was unnamed and wrong the moment a page named it - and
			 * it put the corner's word in the same list as the value columns,
			 * shifting every field one to the right.
			 *
			 * Every field - the corner, the column names, the label, the values
			 * - passes through `Field`, because a separator is a property of the
			 * format and not of one kind of field: a head label carrying a tab
			 * would break the header row exactly as a cell value would break a
			 * row.
			 */
			const Header = [
				Field(Corner),
				...Columns.map((Column) => Field(Column.Label)),
			];

			const Lines = Matched.slice(0, Shown).map((Row) =>
				[
					Field(Row.Label),
					...Columns.map((Column) =>
						Field(Row.Cells[Column.Index] ?? ""),
					),
				].join("	"),
			);

			return {
				Text: [Header.join("	"), ...Lines].join("\n"),
				Meta: `${Pad(Shown)} ROWS`,
			};
		}, [Corner, Facets, Head, Matched, Shown]),
	);

	// A standing receipt describes a payload that no longer exists once the
	// filter moves, so the filter resets it. That is the contact form's lesson
	// applied to a control: a receipt outlives its subject is a receipt that lies.
	// The page window is part of the payload too - SHOW MORE changes which rows
	// a copy would carry - so the receipt has to go with it as well.
	//
	// The TARGET is part of it for the same reason: the receipt says `NN ROWS`
	// about a table, and a control pointed at another table would be describing
	// the one it used to drive. A new target is a new payload, whether or not
	// the reader moved the filter.
	React.useEffect(() => {
		Reset();
	}, [Facet, Query, Reset, Shown, Target]);

	/** The note line: one state at a time, in the order a reader needs them. */
	const Note = (() => {
		/*
		 * A body being read is not a body with nothing in it. The two printed
		 * the same `◎ NO ROW` before the roles were read, which told a reader
		 * waiting for values that there were none - the opposite of what the
		 * three skeleton rows beneath the bar are saying.
		 */
		if (Scanned && TableState === "loading")
			return {
				Kind: "loading",
				Mark: MatrixCopy.LoadingMark,
				Line: MatrixCopy.LoadingLine,
				Next: "",
			};

		if (Scanned ? Rows.length === 0 : Total === 0)
			return {
				Kind: "empty",
				Mark: MatrixCopy.EmptyMark,
				Line: MatrixCopy.EmptyLine,
				Next: MatrixCopy.EmptyNext,
			};

		// The table prints its own void row; the bar carries only the way out, so
		// the same sentence is never printed twice in one band.
		if (Rows.length > 0 && Matched.length === 0)
			return { Kind: "void", Mark: "", Line: "", Next: "" };

		/*
		 * A NARROWED register describes a slice, and it has to say so.
		 *
		 * `FILTER / 02 OF 02` is true of the rows on screen and false about the
		 * matrix: eight rows exist and six are behind the filter. The filter
		 * field carries the reader's words, so the scope is legible - but the
		 * register alone would read as the size of the set, and the bar's whole
		 * job is to state a count honestly. Paper goes further and prints the
		 * full register (`Print/_Table.scss`), because a sheet has no filter
		 * field at all.
		 */
		if (Narrowed && Matched.length > 0)
			return {
				Kind: "narrowed",
				Mark: MatrixCopy.NarrowedMark,
				Line:
					`${Pad(Shown)} OF ${Pad(Rows.length)} ROWS SHOWN` +
					(Shown < Matched.length
						? `${Quad}${Pad(Matched.length - Shown)} MATCHING BEYOND THIS PAGE`
						: ""),
				Next: "",
			};

		if (Shown < Matched.length)
			return {
				Kind: "more",
				Mark: "",
				Line: `${Pad(Matched.length - Shown)} ROWS BEYOND THIS PAGE`,
				Next: "",
			};

		if (!Remembered)
			return {
				Kind: "storage",
				Mark: MatrixCopy.StorageMark,
				Line: MatrixCopy.StorageLine,
				Next: "",
			};

		return { Kind: "none", Mark: "", Line: "", Next: "" };
	})();

	const Handoff = React.useCallback(() => {
		if (typeof window === "undefined") return;

		window.dispatchEvent(
			new CustomEvent("palette:open", { detail: { query: Query } }),
		);
	}, [Query]);

	return (
		<section className="MatrixControl" aria-label={`${Name} control`}>
			<div className="MatrixControl__Bar">
				<p className="MatrixControl__Register">
					<span className="MatrixControl__Mark" aria-hidden="true">
						#
					</span>
					<span className="MatrixControl__Name">
						{MatrixCopy.Register}
					</span>
					<span className="MatrixControl__Rule" aria-hidden="true">
						/
					</span>
					<span className="MatrixControl__Count" aria-live="polite">
						{Pad(Live ? Shown : Total)}
					</span>
					<span className="MatrixControl__Of">
						{MatrixCopy.CountOf}{" "}
						{Pad(Live ? Matched.length : Total)}
					</span>
					<span className="MatrixControl__RegisterEnd">{Name}</span>
				</p>

				<div className="MatrixControl__Tools">
					<div className="MatrixControl__Facet">
						<Select
							value={Facet}
							onValueChange={SetFacet}
							disabled={!Scanned || Rows.length === 0}
						>
							<SelectTrigger
								className="MatrixControl__Trigger"
								aria-label="Narrow by a column value"
							>
								<span
									className="SlipField__Label"
									aria-hidden="true"
								>
									{MatrixCopy.FacetLabel}
								</span>
								<SelectValue placeholder={MatrixCopy.FacetAll}>
									{Facet === All
										? MatrixCopy.FacetAll
										: `${FacetName}${Quad}${
												FacetValue === ""
													? MatrixCopy.FacetBlank
													: FacetValue
											}`}
								</SelectValue>
							</SelectTrigger>

							<SelectContent className="MatrixControl__Slip">
								<SelectItem
									value={All}
									mark="✓"
									meta={FacetCount}
								>
									{MatrixCopy.FacetAll}
								</SelectItem>

								{Facets.map((Column) => (
									<SelectGroup key={Column.Key}>
										<SelectLabel>
											{LabelOf(Column)}
										</SelectLabel>

										{[
											...(FacetValues.Groups.get(
												Column.Key,
											) ?? []),
										].map((Value) => (
											<SelectItem
												key={`${Column.Key}:${Value}`}
												value={`${Column.Key}:${Value}`}
												mark="/"
												meta={LabelOf(Column)}
											>
												{Value}
											</SelectItem>
										))}

										{/*
											THE BLANK ARM.

											A column that holds a cell the page
											left empty has a value the table
											prints as nothing, and it is a
											category like any other: it is
											listed LAST, after every word the
											column states, because it is not a
											word - it is the absence of one,
											and putting it first would read as
											the column's default.
										*/}
										{FacetValues.Blanks.has(Column.Key) ? (
											<SelectItem
												value={`${Column.Key}:`}
												mark="/"
												meta={LabelOf(Column)}
											>
												{MatrixCopy.FacetBlank}
											</SelectItem>
										) : null}
									</SelectGroup>
								))}
							</SelectContent>
						</Select>
					</div>

					<label className="MatrixControl__Box">
						<span className="SlipField__Label">
							{MatrixCopy.MatchLabel}
						</span>
						<input
							className="SlipInput"
							type="search"
							value={Query}
							placeholder={MatrixCopy.MatchPlaceholder}
							disabled={!Scanned}
							onChange={(Event) => SetQuery(Event.target.value)}
						/>
					</label>
				</div>

				<div className="MatrixControl__State">
					<span className="MatrixControl__FieldLabel">
						{MatrixCopy.DensityLabel}
					</span>

					<Segmented
						className="MatrixControl__Density"
						Items={DensityItems}
						Value={Density}
						OnChange={ChooseDensity}
						Label="Row density"
						Disabled={!Mounted}
					/>

					<CopyReceipt
						State={State}
						Meta={Meta}
						Label={MatrixCopy.CopyLabel}
						OnCopy={Copy}
						Disabled={!Scanned}
					/>
				</div>
			</div>

			{/*
				THE REGISTER PAPER PRINTS.

				On screen the register counts the slice and the note says how the
				slice was made - the filter field is on the bar, so the reader can
				see both. Paper drops the tools, so a `06 OF 08` from a paged or
				filtered screen would be the only figure on the sheet and would
				read as the register of the matrix. It is not: eight rows exist.
				So the printout prints every real row (`Print/_Table.scss` releases
				`hidden`) and this line counts them.

				The line is the `TableRegister` grammar - `# NAME / NN` - and not
				the bar's. On paper the register is a static table's register, and
				the bar's opening word (`FILTER`) names a control the sheet does
				not have: `FILTER / 08` would read as the size of a slice.

				The count is the figure the bar's own first slot prints: `Live`
				counts the rows it read, and a body it could not count - no script,
				or a matrix whose values have not arrived - prints the page's own
				total. A loading sheet therefore says `13` over the three skeleton
				rows it prints, not `00`, which would be the one figure the sheet
				could print that is false.

				When the reader had narrowed, the line states the scope at its end:
				the sheet is the whole register, and the screen's filter is not
				applied to it. That is the question a reader who filtered and then
				printed is asking, and the sheet answers it rather than leaving it
				to be inferred from a count. The line is hidden on screen, where it
				would be a second register beside the first.
			*/}
			<p className="MatrixControl__Print">
				<span className="MatrixControl__Mark" aria-hidden="true">
					#
				</span>
				<span className="MatrixControl__Name">{Name}</span>
				<span className="MatrixControl__Rule" aria-hidden="true">
					/
				</span>
				<span className="MatrixControl__Count">
					{Pad(Live ? Rows.length : Total)}
				</span>
				{Narrowed ? (
					<span className="MatrixControl__PrintScope">
						{MatrixCopy.PrintScope}
					</span>
				) : null}
			</p>

			{Note.Kind !== "none" ? (
				<p className="MatrixControl__Note" data-kind={Note.Kind}>
					{Note.Mark ? (
						<span
							className="MatrixControl__NoteMark"
							aria-hidden="true"
						>
							◎
						</span>
					) : null}

					{Note.Mark ? (
						<span className="MatrixControl__NoteWord">
							{Note.Mark}
						</span>
					) : null}

					{Note.Line ? (
						<span className="MatrixControl__NoteLine">
							{Note.Line}
						</span>
					) : null}

					{Note.Kind === "void" ? (
						<>
							<button
								type="button"
								className="SlipAction"
								onClick={() => {
									SetQuery("");

									SetFacet(All);
								}}
							>
								<span
									className="MarkRelation"
									aria-hidden="true"
								/>
								{MatrixCopy.ClearLabel}
							</button>

							<button
								type="button"
								className="SlipAction"
								onClick={Handoff}
							>
								<span
									className="MarkArrow"
									data-place="lead"
									aria-hidden="true"
								/>{" "}
								{MatrixCopy.HandoffLabel} <Chord>⌘K</Chord>
							</button>
						</>
					) : null}

					{Note.Kind === "more" ? (
						<button
							type="button"
							className="SlipAction"
							onClick={() => SetPage((Page) => Page + 1)}
						>
							<span
								className="MarkArrow"
								data-place="lead"
								aria-hidden="true"
							/>{" "}
							{MatrixCopy.MoreLabel}
						</button>
					) : null}

					{Note.Kind === "empty" ? (
						<span className="MatrixControl__NoteNext">
							{Note.Next}
						</span>
					) : null}
				</p>
			) : null}
		</section>
	);
};

export { MatrixControl };

export default MatrixControl;

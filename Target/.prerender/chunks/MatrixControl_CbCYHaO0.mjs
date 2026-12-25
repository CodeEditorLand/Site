import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import * as React from "react";
import { Kt as createAstro, T as useCopyReceipt, vt as Chord, w as CopyReceipt, yt as Segmented } from "./Base_CTcmA8IC.mjs";
import { a as SelectLabel, i as SelectItem, n as SelectContent, o as SelectTrigger, r as SelectGroup, s as SelectValue, t as Select } from "./Select_I66DcjXE.mjs";
import { i as Pad, n as DensityItems, r as MatrixCopy } from "./RecordMatrix_CDPgUMNY.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// Source/Component/UI/Density.ts
/**
* The reader's density preference - one axis, one key, one attribute, one owner.
*
* ─── WHY DENSITY IS TWO VALUES AND NOT THREE ───────────────────────────────
*
* `comfortable` is the site as built; `compact` is the same page with the row
* rhythm halved. A third step would be a size, and size is not a density - the
* identity has one type ladder and the reader does not get to change it. The
* halving itself is `Mixin/table-dense`, and the preference is the only thing
* that decides WHICH tables it reaches, never how much it takes.
*
* ─── THE TWO NAMES, AND WHY THE DOCUMENT OWNS ONE OF THEM ─────────────────
*
* A block's prop says `dense` (`RecordMatrix density="dense"`, `UI/Table`'s
* `density="dense"`, a slip's `data-density="dense"`): that is an AUTHOR's
* local arm, documented in the partial that draws it. The document says
* `compact`: that is the READER's arm, persisted and applied to every table at
* once. They are one rhythm (`Mixin/table-dense`), and this module is the only
* place the reader's arm is read, painted, written and announced - so the
* mapping lives in one file instead of in every component that happens to
* mount a switch.
*
* ─── THE ATTRIBUTE IS PRESENT ONLY WHEN THE READER ASKED FOR COMPACT ──────
*
* Its absence IS the built rhythm. That makes the document state identical
* whether the before-paint script painted it or a control did, and it keeps
* `comfortable` from becoming a value the stylesheet has to answer.
*
* ─── BEFORE FIRST PAINT ───────────────────────────────────────────────────
*
* `Layout/Base.astro` cannot import this module: its script is inline and runs
* before any bundle is parsed, which is the whole point of it. It therefore
* carries the key and the value as literals, and its comment names this file as
* the contract between the two copies - a change to either is a change to both.
*/
/** The storage key. One key, one preference, every table on the site. */
var DensityKey = "land:density";
/** The attribute on `<html>` the stylesheet answers. */
var DensityAttribute = "data-density";
/** The event a control raises so every other control on the page agrees. */
var DensityEvent = "land:density-change";
/** Whether a value read from the DOM or from storage is one of the two. */
var IsDensity = (Value) => Value === "compact" || Value === "comfortable";
/**
* What the document is painting at, and whether this browser can remember it.
*
* The ATTRIBUTE first and storage second. The attribute is the live truth - the
* before-paint script set it, or a sibling control already chose - and storage
* only seeds a document that has not painted a preference yet. Reading storage
* first was the defect: a second control mounting after a sibling had chosen a
* value this browser could not persist reset the whole document to the stored
* default while the sibling's switch still printed the chosen one.
*
* `Remembered` is a fact about the browser, not about the choice: it is false
* whenever the read itself was refused, so the bar can say the density will
* hold for this visit before the reader has asked for anything.
*/
var ReadDensity = () => {
	const Painted = document.documentElement.getAttribute(DensityAttribute);
	let Remembered = true;
	let Stored = null;
	try {
		Stored = window.localStorage.getItem(DensityKey);
	} catch {
		Remembered = false;
	}
	return {
		Value: IsDensity(Painted) ? Painted : IsDensity(Stored) ? Stored : "comfortable",
		Remembered
	};
};
/**
* Put the document at a value without claiming the reader chose it.
*
* Used on mount, after `ReadDensity`: it makes the island's arrival idempotent
* with the before-paint script - `compact` sets the attribute, `comfortable`
* removes it - so a page painted by the script and a page painted by a control
* are the same page. It neither persists nor announces: a control that mounted
* is not news to its siblings.
*/
var PaintDensity = (Value) => {
	const Root = document.documentElement;
	if (Value === "compact") Root.setAttribute(DensityAttribute, Value);
	else Root.removeAttribute(DensityAttribute);
};
/**
* Record the reader's choice: paint it, try to remember it, tell the siblings.
*
* Returns whether the browser accepted the write. A refused write is not a
* failed choice - the document is already painting it, the density holds for
* this visit, and the bar says so (`MatrixCopy.StorageLine`) rather than
* pretending the choice will outlive the tab.
*/
var ApplyDensity = (Value) => {
	PaintDensity(Value);
	let Remembered = true;
	try {
		window.localStorage.setItem(DensityKey, Value);
	} catch {
		Remembered = false;
	}
	window.dispatchEvent(new CustomEvent(DensityEvent, { detail: {
		Value,
		Remembered
	} }));
	return Remembered;
};
/**
* Follow the document's density, so every control on the page prints one value.
*
* The handler only sets the calling control's own state: it never writes back,
* which is what keeps two controls from announcing each other in a loop. It
* receives BOTH facts - the value and whether the browser remembered it - so a
* control that mounted before the reader chose does not keep claiming the choice
* will outlive the visit while the control that made it says otherwise. The
* returned function unsubscribes, so an effect can clean up.
*
* A bare value is the event's older shape and is still read: it means the
* document moved and the write was accepted.
*/
var FollowDensity = (Handler) => {
	const Agree = (Event) => {
		const Detail = Event.detail;
		if (IsDensity(Detail)) {
			Handler({
				Value: Detail,
				Remembered: true
			});
			return;
		}
		if (Detail && IsDensity(Detail.Value)) Handler(Detail);
	};
	window.addEventListener(DensityEvent, Agree);
	return () => window.removeEventListener(DensityEvent, Agree);
};
// Source/Component/UI/Matrix/MatrixControl.tsx
/** The facet field's sentinel: no column, no value. */
var All = "all";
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
var RoleOf = (Row) => {
	const Declared = Row.getAttribute("data-role");
	if (Declared === "data" || Declared === "total" || Declared === "section" || Declared === "loading" || Declared === "empty" || Declared === "void") return Declared;
	if (Row.classList.contains("MatrixControl__Void")) return "void";
	if (Row.classList.contains("record-matrix__row--skeleton")) return "loading";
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
var ScanMatrix = (Target) => {
	const Shell = document.getElementById(Target);
	const Body = Shell?.querySelector("tbody");
	let Corner = "";
	const Head = [];
	for (const Cell of Shell?.querySelectorAll("thead th[scope=col]") ?? []) {
		const Label = Cell.textContent?.trim() ?? "";
		if (Cell.classList.contains("record-matrix__corner")) Corner = Label;
		else Head.push(Label);
	}
	if (!Body) return {
		Found: false,
		Rows: [],
		Head,
		Corner,
		Width: 0
	};
	const Rows = [...Body.querySelectorAll("tr")].map((Row) => ({
		Element: Row,
		Label: Row.querySelector("th")?.textContent?.trim() ?? "",
		Cells: [...Row.querySelectorAll("td")].map((Cell) => {
			const Text = Cell.textContent?.trim() ?? "";
			if (Text.length > 0) return Text;
			return Cell.getAttribute("data-empty") === "true" ? MatrixCopy.Unavailable : "";
		}),
		Role: RoleOf(Row),
		Key: Row.getAttribute("data-row-key") || null
	}));
	const Width = Rows.reduce((Wide, Row) => Row.Role === "data" ? Math.max(Wide, Row.Cells.length) : Wide, 0);
	return {
		Found: true,
		Rows,
		Head,
		Corner,
		Width
	};
};
var MatrixControl = ({ Target, Facets, Name, Total, PageSize = 24 }) => {
	const [Query, SetQuery] = React.useState("");
	const [Facet, SetFacet] = React.useState(All);
	const [Density, SetDensity] = React.useState("comfortable");
	const [Rows, SetRows] = React.useState([]);
	/** The schema, read from the head row - not the facet list. */
	const [Head, SetHead] = React.useState([]);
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
	const [Totals, SetTotals] = React.useState([]);
	/** The section rows, kept so a section that lost every row can be hidden. */
	const [Sections, SetSections] = React.useState([]);
	/**
	* Whether the body is a set of facts, a skeleton or one statement of
	* absence.
	*
	* `Rows.length === 0` cannot tell those apart, and the bar used to print
	* `◎ NO ROW` over a table that was still being read. The roles can: a
	* loading body is a body waiting for values, and it must not be told it has
	* none.
	*/
	const [TableState, SetTableState] = React.useState("rest");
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
	const VoidRef = React.useRef(null);
	/** The application of the rows that owns the DOM right now. */
	const ApplyGeneration = React.useRef(0);
	React.useEffect(() => {
		const Found = ScanMatrix(Target);
		SetRows(Found.Rows.filter((Row) => Row.Role === "data"));
		SetTotals(Found.Rows.filter((Row) => Row.Role === "total").map((Row) => Row.Element));
		SetSections(Found.Rows.filter((Row) => Row.Role === "section").map((Row) => Row.Element));
		SetTableState(Found.Rows.some((Row) => Row.Role === "loading") ? "loading" : Found.Rows.some((Row) => Row.Role === "empty") ? "empty" : "rest");
		SetHead(Found.Head);
		SetCorner(Found.Corner);
		SetWidth(Found.Width);
		SetScanned(Found.Found);
		return () => {
			ApplyGeneration.current += 1;
			for (const Row of Found.Rows) Row.Element.hidden = false;
			VoidRef.current?.remove();
			VoidRef.current = null;
		};
	}, [Target]);
	React.useEffect(() => {
		const { Value, Remembered: CanRemember } = ReadDensity();
		SetDensity(Value);
		SetRemembered(CanRemember);
		PaintDensity(Value);
		SetMounted(true);
		return FollowDensity((Change) => {
			SetDensity(Change.Value);
			SetRemembered(Change.Remembered);
		});
	}, []);
	const ChooseDensity = React.useCallback((Next) => {
		SetDensity(Next);
		SetRemembered(ApplyDensity(Next));
	}, []);
	const FacetValues = React.useMemo(() => {
		const Groups = /* @__PURE__ */ new Map();
		/** The columns that hold at least one blank, so the menu can name it. */
		const Blanks = /* @__PURE__ */ new Set();
		for (const FacetColumn of Facets) {
			const Index = Number(FacetColumn.Key);
			const Values = /* @__PURE__ */ new Set();
			for (const Row of Rows) {
				const Value = Row.Cells[Index]?.trim() ?? "";
				if (Value.length > 0) Values.add(Value);
				else Blanks.add(FacetColumn.Key);
			}
			Groups.set(FacetColumn.Key, Values);
		}
		return {
			Groups,
			Blanks
		};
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
	const LabelOf = React.useCallback((Entry) => Head[Number(Entry.Key)] || Entry.Label, [Head]);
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
	const FacetCount = `${Facets.length} FACET${Facets.length === 1 ? "" : "S"}`;
	/** Whether the reader has narrowed the table at all. */
	const Narrowed = Facet !== All || Query.trim().length > 0;
	const Matched = React.useMemo(() => {
		const Needle = Query.trim().toLowerCase();
		const Column = FacetColumn === All ? null : Number(FacetColumn);
		return Rows.filter((Row) => {
			if (Column !== null) {
				if ((Row.Cells[Column]?.trim() ?? "") !== FacetValue) return false;
			}
			if (Needle.length === 0) return true;
			return [Row.Label, ...Row.Cells].join(" ").toLowerCase().includes(Needle);
		});
	}, [
		FacetColumn,
		FacetValue,
		Query,
		Rows
	]);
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
	React.useEffect(() => {
		const Shell = document.getElementById(Target);
		const Body = Shell?.querySelector("tbody");
		if (!Body) return;
		const Mine = ApplyGeneration.current += 1;
		const Apply = () => {
			if (ApplyGeneration.current !== Mine) return;
			const Visible = new Set(Matched.slice(0, Shown).map((Row) => Row.Key ?? Row.Element));
			for (const Row of Rows) Row.Element.hidden = !Visible.has(Row.Key ?? Row.Element);
			for (const Total of Totals) Total.hidden = Narrowed;
			if (Sections.length > 0) {
				const Kept = /* @__PURE__ */ new Set();
				for (const Row of Rows) {
					if (Row.Element.hidden) continue;
					let Above = Row.Element.previousElementSibling;
					while (Above) {
						if (Above instanceof HTMLTableRowElement && RoleOf(Above) === "section") {
							Kept.add(Above);
							break;
						}
						Above = Above.previousElementSibling;
					}
				}
				for (const Section of Sections) Section.hidden = !Kept.has(Section);
			}
			if (Matched.length === 0 && Rows.length > 0) {
				if (!VoidRef.current) {
					const Void = document.createElement("tr");
					Void.className = "MatrixControl__Void";
					Void.setAttribute("data-role", "void");
					const Cell = document.createElement("td");
					Cell.colSpan = (Head.length || Width) + 1;
					Cell.className = "MatrixControl__VoidCell";
					Cell.textContent = `${MatrixCopy.VoidMark}\u2001${MatrixCopy.VoidCell}`;
					Void.append(Cell);
					VoidRef.current = Void;
				}
				if (!VoidRef.current.isConnected) Body.append(VoidRef.current);
			} else if (VoidRef.current?.isConnected) VoidRef.current.remove();
		};
		if (!window.LandMotion?.Sort(Shell, Apply)) Apply();
	}, [
		Head.length,
		Matched,
		Narrowed,
		Rows,
		Sections,
		Shown,
		Target,
		Totals,
		Width
	]);
	const Narrow = React.useCallback(() => {
		SetPage(1);
	}, []);
	React.useEffect(() => {
		Narrow();
	}, [
		Facet,
		Narrow,
		Query
	]);
	/**
	* One TSV field. A tab or a newline inside a value would split it into two
	* columns or two rows, so the separator is flattened to a space - the
	* content survives, the shape of the export survives.
	*/
	const Field = (Value) => Value.replace(/[	\r\n]+/g, " ");
	const { State, Meta, Copy, Reset } = useCopyReceipt(React.useCallback(() => {
		if (Matched.length === 0) return null;
		const Columns = Head.length > 0 ? Head.map((Label, Index) => ({
			Label,
			Index
		})) : Facets.map((Entry) => ({
			Label: Entry.Label,
			Index: Number(Entry.Key)
		}));
		const Header = [Field(Corner), ...Columns.map((Column) => Field(Column.Label))];
		const Lines = Matched.slice(0, Shown).map((Row) => [Field(Row.Label), ...Columns.map((Column) => Field(Row.Cells[Column.Index] ?? ""))].join("	"));
		return {
			Text: [Header.join("	"), ...Lines].join("\n"),
			Meta: `${Pad(Shown)} ROWS`
		};
	}, [
		Corner,
		Facets,
		Head,
		Matched,
		Shown
	]));
	React.useEffect(() => {
		Reset();
	}, [
		Facet,
		Query,
		Reset,
		Shown,
		Target
	]);
	/** The note line: one state at a time, in the order a reader needs them. */
	const Note = (() => {
		if (Scanned && TableState === "loading") return {
			Kind: "loading",
			Mark: MatrixCopy.LoadingMark,
			Line: MatrixCopy.LoadingLine,
			Next: ""
		};
		if (Scanned ? Rows.length === 0 : Total === 0) return {
			Kind: "empty",
			Mark: MatrixCopy.EmptyMark,
			Line: MatrixCopy.EmptyLine,
			Next: MatrixCopy.EmptyNext
		};
		if (Rows.length > 0 && Matched.length === 0) return {
			Kind: "void",
			Mark: "",
			Line: "",
			Next: ""
		};
		if (Narrowed && Matched.length > 0) return {
			Kind: "narrowed",
			Mark: MatrixCopy.NarrowedMark,
			Line: `${Pad(Shown)} OF ${Pad(Rows.length)} ROWS SHOWN` + (Shown < Matched.length ? ` ${Pad(Matched.length - Shown)} MATCHING BEYOND THIS PAGE` : ""),
			Next: ""
		};
		if (Shown < Matched.length) return {
			Kind: "more",
			Mark: "",
			Line: `${Pad(Matched.length - Shown)} ROWS BEYOND THIS PAGE`,
			Next: ""
		};
		if (!Remembered) return {
			Kind: "storage",
			Mark: MatrixCopy.StorageMark,
			Line: MatrixCopy.StorageLine,
			Next: ""
		};
		return {
			Kind: "none",
			Mark: "",
			Line: "",
			Next: ""
		};
	})();
	const Handoff = React.useCallback(() => {
		if (typeof window === "undefined") return;
		window.dispatchEvent(new CustomEvent("palette:open", { detail: { query: Query } }));
	}, [Query]);
	return /* @__PURE__ */ jsxs("section", {
		className: "MatrixControl",
		"aria-label": `${Name} control`,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "MatrixControl__Bar",
				children: [
					/* @__PURE__ */ jsxs("p", {
						className: "MatrixControl__Register",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "MatrixControl__Mark",
								"aria-hidden": "true",
								children: "#"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "MatrixControl__Name",
								children: MatrixCopy.Register
							}),
							/* @__PURE__ */ jsx("span", {
								className: "MatrixControl__Rule",
								"aria-hidden": "true",
								children: "/"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "MatrixControl__Count",
								"aria-live": "polite",
								children: Pad(Live ? Shown : Total)
							}),
							/* @__PURE__ */ jsxs("span", {
								className: "MatrixControl__Of",
								children: [
									MatrixCopy.CountOf,
									" ",
									Pad(Live ? Matched.length : Total)
								]
							}),
							/* @__PURE__ */ jsx("span", {
								className: "MatrixControl__RegisterEnd",
								children: Name
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "MatrixControl__Tools",
						children: [/* @__PURE__ */ jsx("div", {
							className: "MatrixControl__Facet",
							children: /* @__PURE__ */ jsxs(Select, {
								value: Facet,
								onValueChange: SetFacet,
								disabled: !Scanned || Rows.length === 0,
								children: [/* @__PURE__ */ jsxs(SelectTrigger, {
									className: "MatrixControl__Trigger",
									"aria-label": "Narrow by a column value",
									children: [/* @__PURE__ */ jsx("span", {
										className: "SlipField__Label",
										"aria-hidden": "true",
										children: MatrixCopy.FacetLabel
									}), /* @__PURE__ */ jsx(SelectValue, {
										placeholder: MatrixCopy.FacetAll,
										children: Facet === All ? MatrixCopy.FacetAll : `${FacetName} ${FacetValue === "" ? MatrixCopy.FacetBlank : FacetValue}`
									})]
								}), /* @__PURE__ */ jsxs(SelectContent, {
									className: "MatrixControl__Slip",
									children: [/* @__PURE__ */ jsx(SelectItem, {
										value: All,
										mark: "✓",
										meta: FacetCount,
										children: MatrixCopy.FacetAll
									}), Facets.map((Column) => /* @__PURE__ */ jsxs(SelectGroup, { children: [
										/* @__PURE__ */ jsx(SelectLabel, { children: LabelOf(Column) }),
										[...FacetValues.Groups.get(Column.Key) ?? []].map((Value) => /* @__PURE__ */ jsx(SelectItem, {
											value: `${Column.Key}:${Value}`,
											mark: "/",
											meta: LabelOf(Column),
											children: Value
										}, `${Column.Key}:${Value}`)),
										FacetValues.Blanks.has(Column.Key) ? /* @__PURE__ */ jsx(SelectItem, {
											value: `${Column.Key}:`,
											mark: "/",
											meta: LabelOf(Column),
											children: MatrixCopy.FacetBlank
										}) : null
									] }, Column.Key))]
								})]
							})
						}), /* @__PURE__ */ jsxs("label", {
							className: "MatrixControl__Box",
							children: [/* @__PURE__ */ jsx("span", {
								className: "SlipField__Label",
								children: MatrixCopy.MatchLabel
							}), /* @__PURE__ */ jsx("input", {
								className: "SlipInput",
								type: "search",
								value: Query,
								placeholder: MatrixCopy.MatchPlaceholder,
								disabled: !Scanned,
								onChange: (Event) => SetQuery(Event.target.value)
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "MatrixControl__State",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "MatrixControl__FieldLabel",
								children: MatrixCopy.DensityLabel
							}),
							/* @__PURE__ */ jsx(Segmented, {
								className: "MatrixControl__Density",
								Items: DensityItems,
								Value: Density,
								OnChange: ChooseDensity,
								Label: "Row density",
								Disabled: !Mounted
							}),
							/* @__PURE__ */ jsx(CopyReceipt, {
								State,
								Meta,
								Label: MatrixCopy.CopyLabel,
								OnCopy: Copy,
								Disabled: !Scanned
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "MatrixControl__Print",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "MatrixControl__Mark",
						"aria-hidden": "true",
						children: "#"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "MatrixControl__Name",
						children: Name
					}),
					/* @__PURE__ */ jsx("span", {
						className: "MatrixControl__Rule",
						"aria-hidden": "true",
						children: "/"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "MatrixControl__Count",
						children: Pad(Live ? Rows.length : Total)
					}),
					Narrowed ? /* @__PURE__ */ jsx("span", {
						className: "MatrixControl__PrintScope",
						children: MatrixCopy.PrintScope
					}) : null
				]
			}),
			Note.Kind !== "none" ? /* @__PURE__ */ jsxs("p", {
				className: "MatrixControl__Note",
				"data-kind": Note.Kind,
				children: [
					Note.Mark ? /* @__PURE__ */ jsx("span", {
						className: "MatrixControl__NoteMark",
						"aria-hidden": "true",
						children: "◎"
					}) : null,
					Note.Mark ? /* @__PURE__ */ jsx("span", {
						className: "MatrixControl__NoteWord",
						children: Note.Mark
					}) : null,
					Note.Line ? /* @__PURE__ */ jsx("span", {
						className: "MatrixControl__NoteLine",
						children: Note.Line
					}) : null,
					Note.Kind === "void" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "SlipAction",
						onClick: () => {
							SetQuery("");
							SetFacet(All);
						},
						children: [/* @__PURE__ */ jsx("span", {
							className: "MarkRelation",
							"aria-hidden": "true"
						}), MatrixCopy.ClearLabel]
					}), /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "SlipAction",
						onClick: Handoff,
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "MarkArrow",
								"data-place": "lead",
								"aria-hidden": "true"
							}),
							" ",
							MatrixCopy.HandoffLabel,
							" ",
							/* @__PURE__ */ jsx(Chord, { children: "⌘K" })
						]
					})] }) : null,
					Note.Kind === "more" ? /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "SlipAction",
						onClick: () => SetPage((Page) => Page + 1),
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "MarkArrow",
								"data-place": "lead",
								"aria-hidden": "true"
							}),
							" ",
							MatrixCopy.MoreLabel
						]
					}) : null,
					Note.Kind === "empty" ? /* @__PURE__ */ jsx("span", {
						className: "MatrixControl__NoteNext",
						children: Note.Next
					}) : null
				]
			}) : null
		]
	});
};
// Source/Component/UI/Matrix/MatrixControl.astro
createAstro("https://editor.land");
var $$MatrixControl = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MatrixControl;
	const { Target, Facets, Name, Total, PageSize } = Astro.props;
	return renderTemplate`${renderComponent($$result, "MatrixControl", MatrixControl, {
		"client:visible": true,
		"Target": Target,
		"Facets": Facets,
		"Name": Name,
		"Total": Total,
		"PageSize": PageSize,
		"client:component-hydration": "visible",
		"client:component-path": "/Source/Component/UI/Matrix/MatrixControl.tsx",
		"client:component-export": "MatrixControl"
	})}`;
}, "/Source/Component/UI/Matrix/MatrixControl.astro", void 0);
export { $$MatrixControl as t };

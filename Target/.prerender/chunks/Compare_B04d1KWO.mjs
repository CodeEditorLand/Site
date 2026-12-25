import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Ot as RegisterOf, Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordCompare } from "./RecordCompare_Cfhc1WfQ.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordPair } from "./RecordPair_BybnIbCH.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellPanes } from "./ShellPanes_BPJ1MnU3.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { t as $$MatrixControl } from "./MatrixControl_CbCYHaO0.mjs";
import { _ as Show, a as Check, c as CoverageFigure, d as MeasureTotal, g as Rows, h as Record, i as Changes, l as MeasureColumns, m as Rail, n as Carried, o as Columns, p as Measurements, r as Carries, s as CoverageDate, t as Bands, u as MeasureSource, v as Subjects, y as SubstitutionSource } from "./Compare_B3EcJo2E.mjs";
import { t as CompareOnward } from "./Page_CdcKT6_N.mjs";
// Source/pages/Compare.astro
var Compare_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Compare,
	file: () => $$file,
	url: () => $$url
});
var $$Compare = createComponent(($$result, $$props, $$slots) => {
	const MetaTitle = "Compare | Code Editor Land";
	const MetaDescription = "Land against the editor it replaces, aspect by aspect: eight substitutions quoted from the project's own document, what carries over, and the five figures nobody has measured.";
	const RowCells = Rows.map((Row) => ({
		label: Row.aspect,
		cells: [Row.land, Row.other]
	}));
	const MeasureCells = [...Measurements.map((Row) => ({
		label: Row.measure,
		cells: [
			Row.land,
			Row.other,
			Row.source
		]
	})), MeasureTotal];
	const ChangesRegister = RegisterOf("WHAT CHANGES", Changes);
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/COMPARE" }];
	const SubstitutionFacets = Columns.map((Column, Index) => ({
		Key: String(Index),
		Label: Column.label
	}));
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# WORKSPACE_06",
			"label": "THE SUBSTITUTION",
			"class": "PageShell--more",
			"railLabel": "The citations"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Rows }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "RecordPair", $$RecordPair, { "pair": Subjects })}

			${renderComponent($$result, "MatrixControl", $$MatrixControl, {
				"Target": "substitution-matrix",
				"Facets": SubstitutionFacets,
				"Name": "THE SUBSTITUTION",
				"Total": RowCells.length
			})}
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"id": "substitution-matrix",
				"columns": Columns,
				"corner": "ASPECT",
				"rows": RowCells,
				"caption": SubstitutionSource
			})}

			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"register": ChangesRegister,
				"rows": Changes,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Carries }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "ShellPanes", $$ShellPanes, {
				"layout": "stack",
				"primary": {
					mark: "# PANE_01",
					label: "WHAT CARRIES OVER",
					meta: `${Carried} OF ${Carries.stops.length}`,
					note: "Five stops, from the extensions a reader already has to the account they would have to rebuild - the order is the axis's own."
				},
				"secondary": {
					mark: "# PANE_02",
					label: "THE CHECK",
					meta: `${Check.steps.length} FILES`,
					note: "The three documents this page quotes, in the order a reader would open them."
				},
				"drawer": {
					label: "THE COMMAND",
					note: "show the substitution in the tree"
				}
			}, {
				"primary": ($$result) => renderTemplate`${renderComponent($$result, "RecordCompare", $$RecordCompare, {
					"slot": "primary",
					"compare": Carries
				})}`,
				"secondary": ($$result) => renderTemplate`${renderComponent($$result, "RecordTrace", $$RecordTrace, {
					"slot": "secondary",
					"trace": Check
				})}`,
				"drawer": ($$result) => renderTemplate`${renderComponent($$result, "RecordWell", $$RecordWell, {
					"slot": "drawer",
					"label": Show.label,
					"language": Show.language,
					"lines": Show.lines,
					"source": Show.source
				})}`
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Measure }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"class": "more-measured",
				"columns": MeasureColumns,
				"corner": "MEASURE",
				"rows": MeasureCells,
				"caption": MeasureSource
			})}

			${maybeRenderHead($$result)}<div class="more-states">
				${renderComponent($$result, "ShellState", $$ShellState, {
				"kind": "stale",
				"index": "MEASURE / 01",
				"statement": "The one figure on this page was measured in May 2026, and the document that states it has not been re-run since.",
				"cause": "A coverage figure ages with the API surface, not with the page.",
				"asOf": CoverageDate,
				"age": "THE DOCUMENT'S OWN DATE",
				"rows": [{
					key: "FIGURE:",
					value: `${CoverageFigure} WEIGHTED COVERAGE`
				}, {
					key: "DOCUMENT:",
					value: "/BLOG/VSCODE-COMPATIBILITY",
					code: true
				}],
				"note": "SOURCE: SOURCE/CONTENT/BLOG/VSCODECOMPATIBILITY.MD"
			})}

				${renderComponent($$result, "ShellState", $$ShellState, {
				"kind": "partial",
				"index": "MEASURE / 02",
				"statement": "Four of the five measurements a reader wants before switching do not exist on this site: startup time, memory, installer size and a public build.",
				"cause": "Three are unmeasured and one has no artifact to measure. The table prints `UNAVAILABLE` in both columns rather than borrowing a number from a benchmark nobody here ran.",
				"next": {
					label: "BUILD FROM SOURCE",
					href: "/Doc/installation"
				},
				"rows": [{
					key: "EXISTS:",
					value: "EXTENSION COVERAGE, DATED"
				}, {
					key: "UNAVAILABLE:",
					value: "STARTUP, MEMORY, SIZE, BUILD"
				}],
				"note": "SOURCE: SOURCE/CONTENT/MORE/COMPARE.TS"
			})}
			</div>
		` })}

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "RecordHero", $$RecordHero, {
				"slot": "head",
				...Record,
				"treatment": "instrument",
				"lede": "The same editor on a different substrate, aspect by aspect: the substitutions the project's own document quotes, what carries over, and what nobody has measured.",
				"schema": [
					"ASPECT",
					"LAND",
					"VS CODE (ELECTRON)"
				],
				"action": {
					label: "OPEN THE EXTENSION RECORD",
					href: "/Compatibility"
				},
				"reference": {
					label: "DOC/COCOON",
					href: "/Doc/cocoon"
				}
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": "THE CITATIONS",
				"count": Rail.length,
				"items": Rail,
				"current": "page",
				"sticky": false
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
				"slot": "foot",
				"rows": CompareOnward.rows,
				"copy": CompareOnward.copy
			})}`
		})}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"Mode": "functional",
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Compare.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Compare.astro";
var $$url = "/Compare";
// \0virtual:astro:page:Source/pages/Compare@_@astro
var page = () => Compare_exports;
export { page };

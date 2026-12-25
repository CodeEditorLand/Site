import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, p as Fragment, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Et as Padded, Ot as RegisterOf, Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$StatusBoard } from "./StatusBoard_Cdoi7PUe.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordCompare } from "./RecordCompare_Cfhc1WfQ.mjs";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordStage } from "./RecordStage_zBtwxQbR.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$Fold } from "./Fold_CcY0tSsH.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRow } from "./ShellRow_BWXxn-IG.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { t as $$SurfaceHead } from "./SurfaceHead_ChPpSois.mjs";
import { t as $$SurfaceLife } from "./SurfaceLife_BYG_D56O.mjs";
import { a as KindColumns, c as Measures, d as Sources, f as Stages, g as Vocabulary, h as TotalRows, i as Check, l as Publication, m as Targets, n as Bands, o as KindSource, p as Surfaces, r as Board, s as Kinds, t as Artifacts, u as Reading } from "./Status_CzZFjDCl.mjs";
import { r as ManifestSource } from "./Manifest_fLOeze-U.mjs";
import { a as StatusOnward } from "./Page_CdcKT6_N.mjs";
// Source/pages/Status.astro
var Status_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Status,
	file: () => $$file,
	url: () => $$url
});
var $$Status = createComponent(($$result, $$props, $$slots) => {
	const AsOf = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const MetaTitle = "Status | Code Editor Land";
	const MetaDescription = "Every record this site files with a state, under the four columns of the state vocabulary: what is in force, what is on the way, what is retired, and what is claimed but not yet measured.";
	const ColumnLinks = Board.map((Column) => ({
		label: `${Column.label} ${Padded(Column.rows.length)}`,
		href: `#board-${Column.key}`
	}));
	const Scope = [
		{
			key: "RECORDS:",
			value: String(TotalRows),
			note: "on the board"
		},
		{
			key: "COLUMNS:",
			value: String(Board.length),
			note: "of the eight words"
		},
		{
			key: "VOCABULARY:",
			value: String(Vocabulary.length),
			note: "words, closed"
		},
		{
			key: "SOURCES:",
			value: String(Sources),
			note: "modules read"
		}
	];
	const ScopeRegister = RegisterOf("SCOPE", Scope);
	const States = [{
		key: "STATUS",
		value: "ACTIVE",
		tone: "specimen"
	}, {
		key: "EVIDENCE",
		value: "UNAVAILABLE",
		tone: "ink"
	}];
	const Declarations = [
		{
			key: "ROUTE",
			value: "/STATUS"
		},
		{
			key: "SOURCE",
			value: "SOURCE/CONTENT/MORE/STATUS.TS"
		},
		{
			key: "AS OF",
			value: AsOf
		}
	];
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/STATUS" }];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# AUDIT_05",
			"label": "THE STATUS BOARD",
			"class": "PageShell--more"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"register": ScopeRegister,
				"rows": Scope,
				"columns": 2
			})}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Scope }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": KindColumns,
				"corner": "PROGRESS",
				"rows": Kinds,
				"caption": KindSource
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
				...Bands.Board,
				index: ColumnLinks
			} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "StatusBoard", $$StatusBoard, {
				"columns": Board,
				"observed": AsOf,
				"caption": `Every row was read from the module cited under its shelf, at the build named in the board's foot. A column that held nothing prints the sentence saying so, because "nothing is retired" and "retirement is not recorded" are different claims.`
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Axis }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordCompare", $$RecordCompare, { "compare": Publication })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Vocabulary }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": Vocabulary,
				"columns": 2
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Surfaces }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "ShellRow", $$ShellRow, {
				"tracks": 5,
				"floor": "word"
			}, { "default": ($$result) => renderTemplate`${Surfaces.map((Surface) => renderTemplate`${maybeRenderHead($$result)}<div>
						<p class="font-mono type-meta uppercase tracking-rule text-[var(--Mark)]">
							${Surface.route}
						</p>
						${renderComponent($$result, "SurfaceLife", $$SurfaceLife, {
				"dense": true,
				"term": Surface.term
			})}
					</div>`)}` })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Figures }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
				"measures": Measures,
				"caption": "IN FORCE leads because it is the board's largest shelf; the other three columns follow, WORDS USED counts how many of the eight the board states, and every figure cites the modules its own rows were read out of. The board's extent and its grouping are the scope ledger's, above, and the reading's date is the head's declaration - no figure here repeats them.",
				"empty": "The board has no rows, so there is nothing to count. That is a state this page cannot reach while the element records exist, and it is stated rather than left as an empty panel."
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Reading }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordTrace", $$RecordTrace, { "trace": Reading })}
			${renderComponent($$result, "RecordStage", $$RecordStage, {
				"stages": Stages,
				"orientation": "row"
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Limits }, {
				"default": ($$result) => renderTemplate`
			<div class="more-states">
				${renderComponent($$result, "ShellState", $$ShellState, {
					"kind": "partial",
					"index": "LIMIT / 01",
					"statement": "Every element record states ACTIVE. Seven of the sixteen also carry a manifest in the build, and every one of those manifests is a placeholder with no plate beside it.",
					"cause": "The record's status is a claim about the code. The evidence is a claim about the capture, and the capture has not been made.",
					"next": {
						label: "READ THE PLATE SET",
						href: "/Contents"
					},
					"rows": [{
						key: "KNOWN:",
						value: "15 RECORDS, 15 STATUSES"
					}, {
						key: "UNAVAILABLE:",
						value: "8 PLATES, 7 MANIFESTS"
					}],
					"note": "SOURCE: SOURCE/CONTENT/ELEMENT/WORKING.TS"
				})}

				${renderComponent($$result, "ShellState", $$ShellState, {
					"kind": "stale",
					"index": "LIMIT / 02",
					"statement": "The last reading of these records is the build this page was rendered in.",
					"cause": "The records carry no date of their own.",
					"asOf": AsOf,
					"age": "THIS BUILD",
					"rows": [{
						key: "LAST KNOWN:",
						value: AsOf
					}, {
						key: "RECORD DATES:",
						value: "UNAVAILABLE"
					}],
					"note": "SOURCE: SOURCE/CONTENT/RECORD/*.TS"
				})}

				${renderComponent($$result, "ShellState", $$ShellState, {
					"kind": "missing",
					"index": "LIMIT / 03",
					"statement": `All ${Targets} platform records point at the Download page, and the Download page has no artifact for any of them.`,
					"cause": "Every platform row's action leads to a record whose VERSION and SIZE print UNAVAILABLE.",
					"next": {
						label: "BUILD FROM SOURCE",
						href: "/Doc/installation"
					},
					"rows": [
						{
							key: "TARGETS:",
							value: String(Targets)
						},
						{
							key: "ARTIFACTS:",
							value: String(Artifacts)
						},
						{
							key: "ROUTE:",
							value: "/DOWNLOAD",
							code: true
						}
					],
					"note": `SOURCE: SOURCE/${ManifestSource}`
				})}
			</div>

			
		`,
				"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
					"slot": "foot",
					"rows": StatusOnward.rows,
					"copy": StatusOnward.copy
				})}`
			})}

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "SurfaceHead", $$SurfaceHead, {
				"slot": "head",
				"index": "# STATUS_01",
				"title": "The state of every record",
				"proposition": "Every record this site files, under the one word each record states about itself. This page decides no state: it reads the modules that do.",
				"states": States,
				"declarations": Declarations
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Fold", $$Fold, {
				"slot": "foot",
				"Name": "THE COMMAND",
				"Count": Check.lines.length,
				"Wide": true,
				"Open": true,
				"Empty": "No command is filed: the board is read from its modules at build time, so there is nothing to re-run."
			}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "Body" }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "RecordWell", $$RecordWell, {
				"label": Check.label,
				"language": Check.language,
				"lines": Check.lines,
				"source": Check.source
			})}
			` })}` })}`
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
}, "/Source/pages/Status.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Status.astro";
var $$url = "/Status";
// \0virtual:astro:page:Source/pages/Status@_@astro
var page = () => Status_exports;
export { page };

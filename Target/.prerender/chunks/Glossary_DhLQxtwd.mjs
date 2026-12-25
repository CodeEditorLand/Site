import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { S as RailRows, _ as Bands, b as Lexicon, lt as Header, t as $$Base, v as Facts, x as Order } from "./Base_CTcmA8IC.mjs";
import { t as $$BandFoot } from "./BandFoot_DzCRg7pn.mjs";
import { t as $$Lexicon } from "./Lexicon_DkS_laXF.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$QuietHead } from "./QuietHead_yE6XwIYy.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordMargin } from "./RecordMargin_BndHVMPA.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { n as GlossaryOnward } from "./Page_CdcKT6_N.mjs";
// Source/pages/Glossary.astro
var Glossary_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Glossary,
	file: () => $$file,
	url: () => $$url
});
var $$Glossary = createComponent(($$result, $$props, $$slots) => {
	const MetaTitle = "Glossary | Code Editor Land";
	const MetaDescription = "The document's own words: the sixteen elements, the grammar's nouns - record, form, band, ledger, matrix - and the five words this site used and retired.";
	const Proposition = "Look up any word this document uses: the named parts, the grammar's own nouns, and the words the site used and does not any more. Each run is one kind of word, and every entry is the record's or the rule's own words.";
	const Note = {
		index: "NOTE_01",
		label: "THE DEFINITIONS",
		body: "An element's definition is its own record's description, printed whole rather than shortened. The grammar's words are defined as the layer defines them, and each entry's `WHERE:` row names a page where the thing itself is printed. Nothing here is a paraphrase, and a word the tree does not define prints `UNAVAILABLE` rather than a guess.",
		source: "SOURCE/CONTENT/MORE/GLOSSARY.TS"
	};
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/GLOSSARY" }];
	const LimitNumber = String(Order.indexOf("Limits") + 1).padStart(2, "0");
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_09",
			"label": "THE LEXICON",
			"class": "PageShell--more",
			"measure": "full",
			"railLabel": "The runs and the retired words",
			"marginLabel": "Apparatus"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${[
				"Elements",
				"Words",
				"Retired"
			].map((Key, Position) => renderTemplate`${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands[Key] }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "Lexicon", $$Lexicon, {
				"run": Lexicon[Position],
				"index": `RUN_${String(Position + 1).padStart(2, "0")}`,
				"head": false
			})}
			` })}`)}${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
				...Bands.Limits,
				id: "limits"
			} }, {
				"default": ($$result) => renderTemplate`
			${maybeRenderHead($$result)}<div class="more-states">
				${renderComponent($$result, "ShellState", $$ShellState, {
					"kind": "missing",
					"index": "RETIRED / 01",
					"statement": "`VERSION: vPre-release` was printed on every platform card, and no file in this build prints it.",
					"cause": "The word was replaced by `UNAVAILABLE`, which states the same fact without claiming that a version exists.",
					"next": {
						label: "READ THE EDITION",
						href: "/Download"
					},
					"rows": [
						{
							key: "WAS:",
							value: "VERSION: vPre-release",
							code: true
						},
						{
							key: "NOW:",
							value: "UNAVAILABLE"
						},
						{
							key: "FILES:",
							value: "0 PRINT IT"
						}
					],
					"note": "SOURCE: SOURCE/CONTENT/HOME/PLATFORM.TS"
				})}

				${renderComponent($$result, "ShellState", $$ShellState, {
					"kind": "partial",
					"index": "COVERAGE / 01",
					"statement": "Two words the document uses are not in this lexicon: `LAND`, the repository and project name, and `FIDDEE`, the product name for the compiled application.",
					"cause": "The element run covers the sixteen parts, not the product or its binary. A definition invented for either would be this page's own prose in a run that promises the records'.",
					"next": {
						label: "READ THE INTRODUCTION",
						href: "/Doc/introduction"
					},
					"rows": [{
						key: "COVERED:",
						value: "THE SIXTEEN PARTS, THE GRAMMAR'S NOUNS, AND THE RETIRED WORDS"
					}, {
						key: "UNAVAILABLE:",
						value: "LAND, FIDDEE"
					}],
					"note": "SOURCE: SOURCE/CONTENT/DOC/INTRODUCTION.MD"
				})}
			</div>

			
		`,
				"foot": ($$result) => renderTemplate`${renderComponent($$result, "BandFoot", $$BandFoot, {
					"slot": "foot",
					"index": LimitNumber,
					"part": "/THE DOCUMENT",
					"see": [{
						route: "/CONTENTS",
						href: "/Contents",
						reason: "every information type, every address, and the form each one takes"
					}, {
						route: "/DOC/INTRODUCTION",
						href: "/Doc/introduction",
						reason: "`LAND` and `FIDDEE` defined in prose, where the document first uses them"
					}],
					"source": "SOURCE/CONTENT/MORE/GLOSSARY.TS"
				})}`
			})}

		

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "QuietHead", $$QuietHead, {
				"slot": "head",
				"index": "LEXICON_01",
				"label": "/THE DOCUMENT'S OWN WORDS",
				"title": "The words this document uses",
				"proposition": Proposition,
				"rows": Facts
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"class": "more-rail",
				"label": "THE REGISTERS",
				"count": RailRows.length,
				"items": RailRows,
				"current": "page",
				"sticky": false,
				"foot": {
					label: "ALL RECORDS",
					href: "/Contents"
				}
			})}`,
			"margin": ($$result) => renderTemplate`<div>
			${renderComponent($$result, "RecordMargin", $$RecordMargin, { "note": Note })}
		</div>`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
				"slot": "foot",
				"rows": GlossaryOnward.rows,
				"copy": GlossaryOnward.copy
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
}, "/Source/pages/Glossary.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Glossary.astro";
var $$url = "/Glossary";
// \0virtual:astro:page:Source/pages/Glossary@_@astro
var page = () => Glossary_exports;
export { page };

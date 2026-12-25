import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$ElementCard } from "./ElementCard_k89y3aJy.mjs";
import { t as $$ArchitectureBand } from "./ArchitectureBand_C4kwiMPp.mjs";
import { K as GetI18n, Kt as createAstro, Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { i as ElementGroupOf, o as ElementIds, t as ElementCardOf } from "./Architecture_CdQx1xP4.mjs";
// Source/pages/Element/[Slug].astro
var _Slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://editor.land");
function getStaticPaths() {
	return ElementIds.map((Slug) => ({
		params: { Slug },
		props: { Slug }
	}));
}
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { Slug } = Astro.props;
	const T = GetI18n();
	const Card = ElementCardOf(T, Slug);
	if (Card === void 0) throw new Error(`element not in the architecture table: ${Slug}`);
	const Record = Card;
	const Group = ElementGroupOf(T, Slug);
	const Related = (Group?.Cards ?? []).filter((Member) => Member.Id !== Slug);
	const MetaTitle = `${Record.Title} | Code Editor Land`;
	const MetaDescription = Record.Body.split("\n")[0] ?? Record.Title;
	const Limits = [
		{
			key: "THIS RECORD:",
			value: "WHAT IT IS MADE OF AND HOW A CALL REACHES IT",
			note: "six facts in one register, and the three files the trace names"
		},
		{
			key: "NOT IN IT:",
			value: "NO BENCHMARK NO RUNTIME CAPTURE NO RELEASE DATE",
			note: "a record that printed one would be claiming a result nobody measured"
		},
		{
			key: "CHECKED AGAINST:",
			value: `LAND/ELEMENT/${Record.Source?.split("/").filter(Boolean).pop() ?? Record.Title}`,
			code: true,
			note: "the repository the record was read from, at the Current branch"
		}
	];
	const LimitBand = {
		kicker: "/THE LIMITS",
		heading: "What this record states, and what it does not",
		standfirst: "A record can say what an element is made of, where its boundary falls, what it depends on and which files carry the claim. It cannot say how fast the element is: nothing on this site measured it, and a number here would be an invention dressed as evidence.",
		footnote: `EVERY ELEMENT'S RECORD CARRIES THE SAME LIMIT\u2001THE LIMITS ARE THE PAGE'S, NOT THE ELEMENT'S`,
		id: "limits",
		interval: "break",
		tone: "canvas"
	};
	const RelatedBand = {
		ID: "related",
		Kicker: "Related",
		Heading: "Filed beside it",
		Standfirst: `${Group?.Name ?? "ITS TERRITORY"}\u2001the only relationship the tree states between two Elements: what they are grouped with, not what they import.`
	};
	const Rail = [
		{
			mark: "/",
			label: "THE RECORD",
			meta: "WORKING",
			note: "What it is made of, and where the claim is checked."
		},
		{
			mark: "/",
			label: "THE LIMITS",
			meta: "03",
			href: "#limits",
			note: "What it does not claim."
		},
		{
			mark: "/",
			label: "THE RELATED",
			meta: String(Related.length).padStart(2, "0"),
			href: "#related",
			note: `The rest of ${Group?.Name ?? "its territory"}.`
		}
	];
	const TrailItems = [
		{
			label: "/HOME",
			href: "/"
		},
		{
			label: "/ELEMENTS",
			href: "/Elements"
		},
		{ label: `/${Record.Title}` }
	];
	const OnwardRows = [
		{
			mark: "/",
			want: "THE WHOLE SET, FILED BY TERRITORY",
			where: "ELEMENTS",
			href: "/Elements",
			note: "Sixteen records, five territories, one page."
		},
		{
			mark: "/",
			want: "HOW THE SIXTEEN FIT TOGETHER",
			where: "ARCHITECTURE",
			href: "/Doc/architecture",
			note: "The system underneath, read as one operation from the webview to the disk."
		},
		{
			mark: "/",
			want: "WHAT A BUILD FROM SOURCE TAKES",
			where: "DOWNLOAD",
			href: "/Download",
			note: "The install region, with one run entry per platform."
		}
	];
	const OnwardCopy = {
		index: "ONWARD / 03",
		label: "/THE REST OF THE DOCUMENT",
		statement: "One record answers what an element is. These three answer where it sits in the set, how the set runs, and how the set is built.",
		note: "SOURCE: SOURCE/CONTENT/HOME/ARCHITECTURE.TS THE TERRITORY IS THE TREE'S OWN GROUPING",
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_12",
			"label": "THE RECORD",
			"measure": "full",
			"railLabel": "This record",
			"trail": "run"
		}, {
			"default": ($$result) => renderTemplate`
		

		${renderComponent($$result, "ElementCardView", $$ElementCard, {
				"card": Record,
				"depth": "working",
				"rank": "page"
			})}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": LimitBand }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": Limits,
				"columns": 1
			})}
		` })}

		${maybeRenderHead($$result)}<div class="PageShell__wide">
			${renderComponent($$result, "ArchitectureBand", $$ArchitectureBand, {
				"cards": Related,
				"head": RelatedBand,
				"depth": "compact",
				"treatment": "territories",
				"empty": {
					key: "RELATED:",
					value: "NONE",
					note: "This element is the only member of its territory, so there is no neighbour to hand over."
				}
			})}
		</div>

		

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": "THIS RECORD",
				"count": Rail.length,
				"items": Rail,
				"current": "location",
				"foot": {
					label: "ALL SIXTEEN",
					href: "/Elements"
				},
				"sticky": false
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
				"slot": "foot",
				"rows": OnwardRows,
				"copy": OnwardCopy
			})}`
		})}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Element/[Slug].astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Element/[Slug].astro";
var $$url = "/Element/[Slug]";
// \0virtual:astro:page:Source/pages/Element/[Slug]@_@astro
var page = () => _Slug__exports;
export { page };

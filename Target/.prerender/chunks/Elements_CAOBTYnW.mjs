import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$ArchitectureBand } from "./ArchitectureBand_C4kwiMPp.mjs";
import { K as GetI18n, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { a as ElementGroups, n as ElementCards } from "./Architecture_CdQx1xP4.mjs";
// Source/pages/Elements.astro
var Elements_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Elements,
	file: () => $$file,
	url: () => $$url
});
var $$Elements = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const Groups = ElementGroups(T);
	const Cards = ElementCards(T);
	const MetaTitle = "Elements | Code Editor Land";
	const MetaDescription = "Sixteen Elements, filed by what each one does: the workbench, the two extension hosts, the contracts they share, the services that run under the window, and the chain that builds and ships the result.";
	const Record = {
		index: "DIRECTORY_01",
		claim: "THE CONSTITUENT PARTS",
		route: "/ECOLOGY:SIXTEEN ELEMENTS",
		status: {
			state: "active",
			tone: "specimen"
		},
		metadata: [
			{
				key: "RECORDS:",
				value: String(Cards.length),
				note: "one page each"
			},
			{
				key: "TERRITORIES:",
				value: String(Groups.length),
				note: "by architectural responsibility"
			},
			{
				key: "SOURCE:",
				value: "LAND/ELEMENT/.GITMODULES",
				code: true
			},
			{
				key: "MEMBERS:",
				value: "11 RUST",
				note: "Land/Cargo.toml; the other five are TypeScript or Astro"
			}
		],
		relation: "LAND:",
		proposition: "READ THE FIVE TERRITORIES"
	};
	const Ecology = {
		ID: "ecology",
		Kicker: "Ecology",
		Heading: "Five territories, sixteen records",
		Standfirst: "The editor is not one program. It is sixteen repositories, and they group by what they do rather than by what they are called - so the same set reads as an architecture here and as a list of links in the guide."
	};
	const Rail = Groups.map((Group) => ({
		mark: "/",
		label: Group.Name,
		meta: String(Group.Cards.length).padStart(2, "0"),
		href: `#territory-${Group.Key}`,
		note: Group.Note
	}));
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/ELEMENTS" }];
	const OnwardRows = [
		{
			mark: "/",
			want: "HOW THE SIXTEEN FIT TOGETHER",
			where: "ARCHITECTURE",
			href: "/Doc/architecture",
			note: "The system underneath, read as one operation from the webview to the disk."
		},
		{
			mark: "/",
			want: "WHICH ELEMENT OWNS WHAT",
			where: "SYSTEM",
			href: "/System",
			note: "The five crossings, the capability register and the three loopback ports."
		},
		{
			mark: "/",
			want: "WHAT A BUILD FROM SOURCE TAKES",
			where: "DOWNLOAD",
			href: "/Download",
			note: "The install region, with one run entry per platform."
		},
		{
			mark: "/",
			want: "THE WORD FOR THAT THING",
			where: "GLOSSARY",
			href: "/Glossary",
			note: "The grammar's own nouns, and the words this site retired."
		},
		{
			mark: "/",
			want: "EVERY ADDRESS THIS SITE ANSWERS ON",
			where: "CONTENTS",
			href: "/Contents",
			note: "The index, derived from the tree."
		}
	];
	const OnwardCopy = {
		index: "ONWARD / 05",
		label: "/THE REST OF THE DOCUMENT",
		statement: "A directory answers what the set is. These five answer what it does, which of it owns which capability, how it is built, what it is called, and where everything else on this site lives.",
		note: "SOURCE: SOURCE/CONTENT/HOME/ARCHITECTURE.TS THE SET IS THE WALL'S OWN, FILED BY TERRITORY",
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_11",
			"label": "THE SIXTEEN ELEMENTS",
			"measure": "full",
			"railLabel": "The five territories",
			"trail": "run"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${maybeRenderHead($$result)}<div class="PageShell__wide">
			${renderComponent($$result, "ArchitectureBand", $$ArchitectureBand, {
				"groups": Groups,
				"head": Ecology,
				"depth": "compact",
				"anchor": "territory",
				"treatment": "ledger"
			})}
		</div>

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "RecordHero", $$RecordHero, {
				"slot": "head",
				...Record,
				"treatment": "technical",
				"lede": "The roster the wall classifies: every Element, what it is for, where it lives, and which page reads it.",
				"action": {
					label: "OPEN THE BOUNDARIES",
					href: "/System"
				},
				"reference": {
					label: "THE ENGINEERING RECORD",
					href: "/Progress"
				}
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": "THE TERRITORIES",
				"count": Rail.length,
				"items": Rail,
				"current": "location",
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
}, "/Source/pages/Elements.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Elements.astro";
var $$url = "/Elements";
// \0virtual:astro:page:Source/pages/Elements@_@astro
var page = () => Elements_exports;
export { page };

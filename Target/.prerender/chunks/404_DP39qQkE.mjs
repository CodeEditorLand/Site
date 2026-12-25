import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { K as GetI18n, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordFigure } from "./RecordFigure_C4v6sWtt.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellPlate } from "./ShellPlate_2iwaiCTQ.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { i as NotFoundOnwardCopy, r as NotFoundOnward } from "./Page_CdcKT6_N.mjs";
// Source/Content/Layout/NotFound.ts
/** Resolve the route's copy through the page's translator. */
var NotFoundPage = (T) => ({
	plate: {
		figure: T("layout.notFound.figure", { defaultValue: "THE PATH THAT WAS ASKED FOR" }),
		source: T("layout.notFound.source", { defaultValue: "REQUEST URL" }),
		state: "UNAVAILABLE",
		proposition: T("layout.notFound.proposition", { defaultValue: "No record is filed at this address, and no redirect covers it." }),
		mark: "◎",
		note: T("layout.notFound.note", { defaultValue: "REQUESTED PATH" })
	},
	missing: {
		statement: T("layout.notFound.missing.statement", { defaultValue: "A record was requested at this address. The build emits no route here; the redirect table carries no entry for it." }),
		cause: T("layout.notFound.missing.cause", { defaultValue: "The address is well formed; nothing was ever filed under it. A moved page would have left a redirect, a renamed one a tombstone." }),
		next: {
			label: T("layout.notFound.missing.next", { defaultValue: "OPEN THE INDEX" }),
			href: "/Contents"
		}
	},
	tooLong: {
		statement: T("layout.notFound.tooLong.statement", { defaultValue: "The requested path is longer than the plate prints on one line." }),
		cause: T("layout.notFound.tooLong.cause", { defaultValue: "The plate wraps it and stays inside its field, so nothing is lost - only the line count changes." }),
		limit: T("layout.notFound.tooLong.limit", { defaultValue: "ONE LINE AT THE L TIER" }),
		next: {
			label: T("layout.notFound.tooLong.next", { defaultValue: "BACK TO LAND" }),
			href: "/"
		}
	}
});
// Source/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const MetaTitle = T("error.404", { defaultValue: "404: No Record At This Address" });
	const MetaDescription = T("error.pageNotFound", { defaultValue: "No record is filed at this address, and no redirect covers it. The address is well formed; nothing was ever filed under it.\n\n/Contents lists every route the build emits, so a link that used to work can be found there by name.\n\nIf a page of this site sent you here, /Contact takes the report and the path you came from." });
	const RequestedPath = "UNAVAILABLE";
	const TraceLimit = 64;
	const Copy = NotFoundPage(T);
	const Record = {
		index: "ROUTE_404",
		claim: "NOT FOUND",
		route: "/TRACE:REQUEST URL",
		status: {
			state: "interrupted",
			tone: "ink"
		},
		seal: "Land",
		metadata: [{
			key: "SIGNAL:",
			value: "ABSENT"
		}, {
			key: "ROUTE:",
			value: "UNRESOLVED"
		}],
		relation: "LAND:",
		proposition: "RETURN TO INDEX",
		action: {
			label: "BACK TO LAND",
			href: "/",
			variant: "button"
		}
	};
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"noIndex": true
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# PLATE_01",
			"label": "THE MISSING RECORD"
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ShellPlate", $$ShellPlate, {
			"index": "01",
			"figure": Copy.plate.figure,
			"source": Copy.plate.source,
			"state": Copy.plate.state,
			"proposition": Copy.plate.proposition,
			"trace": {
				mark: Copy.plate.mark,
				value: RequestedPath,
				note: Copy.plate.note,
				live: true
			},
			"bleed": "viewport",
			"height": "clamp(15rem, 32vh, 24rem)"
		})}

		${maybeRenderHead($$result)}<div hidden${addAttribute(TraceLimit, "data-request-long")}>
			${renderComponent($$result, "ShellState", $$ShellState, {
			"kind": "too-long",
			"index": "TRACE / 01",
			"limit": Copy.tooLong.limit,
			"statement": Copy.tooLong.statement,
			"cause": Copy.tooLong.cause,
			"next": Copy.tooLong.next,
			"note": "SOURCE: REQUEST URL"
		})}
		</div>

		${renderComponent($$result, "RecordHero", $$RecordHero, { ...Record }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordFigure", $$RecordFigure, {
			"src": "/Evidence/Land/NightGlass-01.png",
			"alt": "Rain-speckled glass reflecting a green light at night",
			"caption": "A 404 has no evidence of its own, so the record prints the site's plate.",
			"provenance": "/EVIDENCE/LAND/NIGHTGLASS-01.PNG"
		})}
		` })}

		${renderComponent($$result, "ShellState", $$ShellState, {
			"kind": "missing",
			"index": "RECORD / 01",
			"statement": Copy.missing.statement,
			"cause": Copy.missing.cause,
			"next": Copy.missing.next,
			"rows": [{
				key: "REASON:",
				value: "NO RECORD FILED"
			}],
			"note": "SOURCE: REQUEST URL FILED: NEVER"
		})}

		${renderComponent($$result, "Onward", $$Onward, {
			"rows": NotFoundOnward,
			"copy": NotFoundOnwardCopy
		})}
	` })}

	<script>
		(() => {
			const Path = window.location.pathname;

			for (const Element of document.querySelectorAll(
				"[data-request-path]",
			)) {
				Element.textContent = Path;
			}

			const Long = document.querySelector("[data-request-long]");

			if (Long) {
				Long.hidden =
					Path.length <= Number(Long.getAttribute("data-request-long"));
			}
		})();
	<\/script>
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/404.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/404.astro";
var $$url = "/404";
// \0virtual:astro:page:Source/pages/404@_@astro
var page = () => _404_exports;
export { page };

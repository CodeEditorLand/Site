import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as getCollection } from "./_astro_content_CQ-Aco_9.mjs";
import { t as $$BlogIndex } from "./BlogIndex_BOhXKPvy.mjs";
import { r as BuildRows } from "./Data_CgFNYtGK.mjs";
import { K as GetI18n, Kt as createAstro, Ot as RegisterOf, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
// Source/pages/Blog.astro
var Blog_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Blog,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Blog = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Blog;
	const T = GetI18n();
	const MetaTitle = T("meta.title", {
		ns: "blog",
		defaultValue: "Blog | Code Editor Land"
	});
	const MetaDescription = T("meta.description", {
		ns: "blog",
		defaultValue: "Architecture deep-dives, release notes, and updates."
	});
	const PageTitle = T("page.title", {
		ns: "blog",
		defaultValue: "Blog"
	});
	const PageSubtitle = T("page.subtitle", {
		ns: "blog",
		defaultValue: "Entries on the architecture, the build and the licence, newest first. Each card prints its date, its tags and the time it takes to read."
	});
	const EmptyTitle = T("empty.title", {
		ns: "blog",
		defaultValue: "NO ENTRIES FILED"
	});
	const EmptySubtitle = T("empty.subtitle", {
		ns: "blog",
		defaultValue: "The collection is empty: no article has been published to Source/Content/blog, so the colophon below prints a tombstone instead of four zeroes. Nothing failed and nothing is hidden - the archive has not started. /DOC carries the manual that is written."
	});
	const MinRead = T("card.minRead", {
		ns: "blog",
		defaultValue: "min read"
	});
	const Home = T("common.breadcrumb.home", { defaultValue: "Home" });
	const BackToTop = T("common.button.backToTop", { defaultValue: "Back to top" });
	const Entries = await getCollection("blog");
	const Rows = BuildRows(Entries, MinRead);
	const Topics = new Set(Rows.flatMap((Row) => Row.tags)).size;
	const Dates = Rows.map((Row) => Row.date).sort();
	const PlateMeasures = [
		{
			label: "TOPICS",
			value: String(Topics),
			unit: "TAGGED"
		},
		{
			label: "SPAN",
			value: `${Dates[0] ?? "UNAVAILABLE"} \u2192 ${Dates[Dates.length - 1] ?? "UNAVAILABLE"}`
		},
		{
			label: "READING",
			value: String(Entries.reduce((Sum, Entry) => Sum + Entry.data.readTime, 0)),
			unit: "MINUTES"
		}
	];
	const Trail = [{
		label: Home,
		href: "/"
	}, { label: PageTitle }];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "BlogIndex", $$BlogIndex, {
			"heading": PageTitle,
			"standfirst": PageSubtitle,
			"trail": Trail,
			"rows": Rows,
			"emptyTitle": EmptyTitle,
			"emptyNote": EmptySubtitle,
			"backLabel": BackToTop,
			"backHref": "#top",
			"register": RegisterOf("BLOG", Rows, { unit: "ENTRIES" }),
			"plateMeasures": PlateMeasures,
			"plateCaption": "The archive's extent, counted from the collection: the distinct topics the entries carry, the dates they span, and the reading time they add up to. The register in this colophon owns the entry count; a figure this page could not count would print UNAVAILABLE, never a zero.",
			"plateSource": "Source/Content/blog/*.md"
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
}, "/Source/pages/Blog.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Blog.astro";
var $$url = "/Blog";
// \0virtual:astro:page:Source/pages/Blog@_@astro
var page = () => Blog_exports;
export { page };

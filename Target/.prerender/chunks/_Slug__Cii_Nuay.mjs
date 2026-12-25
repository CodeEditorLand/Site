import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { r as render, t as getCollection } from "./_astro_content_CQ-Aco_9.mjs";
import { t as $$BlogArticle } from "./BlogArticle_CvU2FA8o.mjs";
import { K as GetI18n, Kt as createAstro, Ot as RegisterOf, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { a as BuildToc, c as ReadTimeLabel, i as BuildSummary, l as RegisterEmpty, n as BuildNotes, o as HasDiagram, s as ManualTargetFor, t as BuildAside, u as RelatedOf } from "./Data_CgFNYtGK.mjs";
import { r as PieceInset, t as $$MermaidFallback } from "./MermaidFallback_CdTJjqZj.mjs";
// Source/pages/Blog/[Slug].astro
var _Slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://editor.land");
async function getStaticPaths() {
	return (await getCollection("blog")).map((Entry) => ({
		params: { Slug: Entry.id },
		props: { Entry }
	}));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { Entry } = Astro.props;
	const { Content, headings } = await render(Entry);
	const T = GetI18n();
	const MetaTitle = `${Entry.data.title} | Code Editor Land`;
	const MetaDescription = Entry.data.summary;
	const TocLabel = T("article.toc", {
		ns: "blog",
		defaultValue: "On this page"
	});
	const MarginLabel = T("article.apparatus", {
		ns: "blog",
		defaultValue: "Article apparatus"
	});
	const MinRead = T("card.minRead", {
		ns: "blog",
		defaultValue: "min read"
	});
	const Home = T("common.breadcrumb.home", { defaultValue: "Home" });
	const PageTitle = T("page.title", {
		ns: "blog",
		defaultValue: "Blog"
	});
	const ReadTime = ReadTimeLabel(Entry.data.readTime, MinRead);
	const Toc = BuildToc(headings, TocLabel);
	const Diagram = HasDiagram(Entry.body);
	const DocIds = (await getCollection("doc")).map((Doc) => Doc.id);
	const Entries = await getCollection("blog");
	const Related = RelatedOf(Entry, Entries);
	const Sections = headings.filter((Heading) => Heading.depth === 2).length;
	const Manual = ManualTargetFor(Entry.id, DocIds);
	const Summary = BuildSummary(Entry, Sections);
	const Notes = BuildNotes(Entry, Sections, Manual, Toc !== null);
	const Aside = BuildAside(Entry);
	const Extent = PieceInset({
		title: Entry.data.title,
		body: Entry.body,
		sections: Sections,
		minutes: Entry.data.readTime,
		readTime: ReadTime,
		file: `SOURCE/CONTENT/BLOG/${Entry.id}.MD`
	});
	const Trail = [
		{
			label: Home,
			href: "/"
		},
		{
			label: PageTitle,
			href: "/Blog"
		},
		{ label: Entry.data.title }
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "BlogArticle", $$BlogArticle, {
			"title": Entry.data.title,
			"summary": Entry.data.summary,
			"tags": Entry.data.tags,
			"author": Entry.data.author,
			"date": Entry.data.publishedAt,
			"readTime": ReadTime,
			"toc": Toc,
			"trail": Trail,
			"backLabel": PageTitle,
			"backHref": "/Blog",
			"summaryRows": Summary,
			"summaryRegister": RegisterOf("SUMMARY", Summary),
			"notes": Notes,
			"insets": [Extent],
			"aside": Aside,
			"registerEmpty": RegisterEmpty,
			"related": Related,
			"marginLabel": MarginLabel
		}, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "Content", Content, {})}
	` })}

	${Diagram ? renderTemplate`${renderComponent($$result, "MermaidFallback", $$MermaidFallback, {})}` : null}`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Blog/[Slug].astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Blog/[Slug].astro";
var $$url = "/Blog/[Slug]";
// \0virtual:astro:page:Source/pages/Blog/[Slug]@_@astro
var page = () => _Slug__exports;
export { page };

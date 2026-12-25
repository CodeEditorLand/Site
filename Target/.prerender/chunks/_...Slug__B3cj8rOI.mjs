import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { t as Rasterise } from "./Raster_eK-yl7o1.mjs";
// Source/pages/OpenGraph/[...Slug].png.ts
var ____Slug__png_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	getStaticPaths: () => getStaticPaths
});
/**
* One card, drawn and delivered.
*
* `Slug` names the route the drawing belongs to and is used only to name a
* failure: an uncovered character or a stale face stops the build and says
* which card printed it.
*/
var Card = (Svg, Slug) => new Response(Rasterise(Svg, `OpenGraph/${Slug}.png`), {
	status: 200,
	headers: {
		"Content-Type": "image/png",
		"Cache-Control": "public, max-age=86400"
	}
});
var GET = async ({ params }) => {
	const Slug = params.Slug ?? "";
	const GenerateOpenGraphSvg = (await import("./OpenGraph_BcJndVO9.mjs")).default;
	const StaticMeta = (await import("./PageMetadata_BKYoGR7f.mjs")).default[Slug];
	if (StaticMeta) {
		const { Title: StaticTitle, Description: StaticDescription, Section: StaticSection, Status: StaticStatus, License: StaticLicense, Target: StaticTarget } = StaticMeta;
		return Card(GenerateOpenGraphSvg(StaticTitle, StaticDescription, StaticSection, {
			Slug,
			Status: StaticStatus,
			License: StaticLicense,
			Target: StaticTarget
		}), Slug);
	}
	if (Slug.startsWith("Blog/")) {
		const BlogSlug = Slug.replace("Blog/", "");
		try {
			const { getCollection } = await import("./_astro_content_C5v5cQKI.mjs");
			const BlogEntry = (await getCollection("blog")).find((Entry) => Entry.id === BlogSlug);
			if (BlogEntry) return Card(GenerateOpenGraphSvg(BlogEntry.data.title, BlogEntry.data.summary ?? BlogEntry.data.title, "Blog", {
				Slug: BlogSlug,
				Target: "PUBLIC"
			}), Slug);
		} catch {}
	}
	if (Slug.startsWith("Doc/")) {
		const DocSlug = Slug.replace("Doc/", "");
		try {
			const { getCollection } = await import("./_astro_content_C5v5cQKI.mjs");
			const DocEntry = (await getCollection("doc")).find((Entry) => Entry.id === DocSlug);
			if (DocEntry) return Card(GenerateOpenGraphSvg(DocEntry.data.title, DocEntry.data.description ?? DocEntry.data.title, "Doc", {
				Slug: DocSlug,
				Target: "GUIDES / API / REFERENCE"
			}), Slug);
		} catch {}
	}
	return Card(GenerateOpenGraphSvg(Slug.replace(/\//g, " | ") || "Code Editor Land", "The next-generation code editor built with Rust and Tauri.", void 0, { Slug }), Slug);
};
var getStaticPaths = async () => {
	const PageMetadata = (await import("./PageMetadata_BKYoGR7f.mjs")).default;
	const { Served } = await import("./Lab_mf1WANGa.mjs");
	const StaticPath = Object.keys(PageMetadata).filter((Slug) => Slug !== "" && Served(`/${Slug}`)).map((Slug) => ({ params: { Slug } }));
	let BlogPath = [];
	try {
		const { getCollection } = await import("./_astro_content_C5v5cQKI.mjs");
		BlogPath = (await getCollection("blog")).map((Entry) => ({ params: { Slug: `Blog/${Entry.id}` } }));
	} catch {}
	let DocPath = [];
	try {
		const { getCollection } = await import("./_astro_content_C5v5cQKI.mjs");
		DocPath = (await getCollection("doc")).map((Entry) => ({ params: { Slug: `Doc/${Entry.id}` } }));
	} catch {}
	return [
		...StaticPath,
		...BlogPath,
		...DocPath
	];
};
// \0virtual:astro:page:Source/pages/OpenGraph/[...Slug].png@_@ts
var page = () => ____Slug__png_exports;
export { page };

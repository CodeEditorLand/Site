import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { r as render, t as getCollection } from "./_astro_content_CQ-Aco_9.mjs";
import { t as $$DocArticle } from "./DocArticle_j6Q9xBQ0.mjs";
import { t as $$DocLayer } from "./DocLayer_bYO1qApH.mjs";
import { t as $$DocLayout } from "./DocLayout_DByKbFxD.mjs";
import { n as WorkingOf } from "./Working_AHtdPGbN.mjs";
import { B as SectionOrder, K as GetI18n, Kt as createAstro, Ot as RegisterOf, V as Slugify, Z as $$RecordLedger, lt as Header, t as $$Base, z as BuildDocSidebar } from "./Base_CTcmA8IC.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { n as ElementCards } from "./Architecture_CdQx1xP4.mjs";
import { t as $$ElementCard } from "./ElementCard_k89y3aJy.mjs";
import { t as $$FeatureSet } from "./FeatureSet_BeqlW5Td.mjs";
import { n as PageInset, t as $$MermaidFallback } from "./MermaidFallback_CdTJjqZj.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordInset } from "./RecordInset_Dp4XHszT.mjs";
import { t as $$RecordMargin } from "./RecordMargin_BndHVMPA.mjs";
import { t as $$RecordTranscript } from "./RecordTranscript_Q7YeZRV2.mjs";
import { n as ElementPlateForSlug, t as ElementForSlug } from "./Plate_macRYF07.mjs";
import { n as SetupSession } from "./Session_DEaFV_ie.mjs";
import { n as ReadingOf, r as RelatedOf } from "./Reading_CX1BjOBe.mjs";
import { t as BuildDocStrip } from "./BuildDocStrip_CxvQ5LLQ.mjs";
// Source/Component/Doc/ElementReference.astro
createAstro("https://editor.land");
var $$ElementReference = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ElementReference;
	const { record, page } = Astro.props;
	const T = GetI18n();
	const Working = WorkingOf(record.Id);
	const Rows = (Working?.Register ?? []).map((Row) => ({
		key: `${Row.Label}:`,
		value: Row.Value,
		note: Row.Note,
		code: Row.Code,
		links: Row.Href === void 0 || Row.Href === page ? void 0 : [{
			text: Row.Value,
			href: Row.Href
		}]
	}));
	const Manual = Working?.Register.find((Row) => Row.Label === "MANUAL")?.Value ?? "UNAVAILABLE";
	const WorkingTrace = {
		steps: (Working?.Trace ?? []).map((Step) => ({
			index: Step.Index,
			path: Step.Path,
			note: Step.Note
		})),
		label: record.Title,
		source: Manual
	};
	const Label = T("reference.label", {
		ns: "doc",
		defaultValue: "The element record"
	});
	const Note = T("reference.note", {
		ns: "doc",
		defaultValue: "The record this page documents, as the site files it: the six facts the claim is checked against, and the three files the manual names to check it."
	});
	return renderTemplate`${Rows.length > 0 ? renderTemplate`${maybeRenderHead($$result)}<section class="doc-reference"${addAttribute(Label, "aria-label")}>
			<p class="doc-reference__note">${Note}</p>

			<div class="doc-reference__working">
				${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Rows,
		"density": "register",
		"register": RegisterOf("WORKING", Rows)
	})}

				${renderComponent($$result, "RecordTrace", $$RecordTrace, { "trace": WorkingTrace })}
			</div>
		</section>` : null}`;
}, "/Source/Component/Doc/ElementReference.astro", void 0);
// Source/Content/Record/Process.ts
/**
* Process - the five element records the architecture document's Process Model
* names, drawn from the sixteen the site files.
*
* ─── WHY THIS SET EXISTS ──────────────────────────────────────────────────
* The architecture page's opening table is the one place the manual says which
* elements are PROCESSES: the native host, the extension host, the two halves of
* the renderer and the optional daemon. Those are records - `Content/Record/*.ts`
* through `Content/Home/Architecture.ts` - so the page prints them instead of
* describing them a second time in prose.
*
* ─── THE ORDER IS THE DOCUMENT'S ──────────────────────────────────────────
* The host first, then what it runs, because the table's own first row is the
* process that owns the lifecycle and orchestrates the others. That is the
* composition's lead (`FeatureSet layout="leading"`): the rank is the document's
* fact, not a promotion the layout made.
*
* ─── A NAME THAT IS NOT FILED IS AN ERROR ─────────────────────────────────
* `ProcessRecords` throws on a name the element table does not carry. A set that
* quietly dropped a process would print a selection nobody authored - and the
* subset figure would state a count the page's own table contradicts.
*/
/** The five the process model names, in the order it names them. */
var Process = [
	"Mountain",
	"Cocoon",
	"Wind",
	"Sky",
	"Air"
];
/** The records the page prints, drawn from the sixteen the site files. */
var ProcessRecords = (T) => {
	const All = ElementCards(T);
	return Process.map((Name) => {
		const Card = All.find((Entry) => Entry.SealName === Name);
		if (Card === void 0) throw new Error(`Content/Record/Process.ts: the process model names ${Name}, and the element table files no such record.`);
		return Card;
	});
};
/** The set's name on its extent figure: `# ELEMENTS / 05`. */
var ProcessRegister = "ELEMENTS";
/**
* The sentence above the set.
*
* It states the selection's scope - five of the sixteen - and the reason the
* first record leads, in the document's own terms. The subset's figure under the
* grid states the count; this sentence states why these five.
*/
var ProcessNote = "The records the process model names, drawn from the sixteen the site files: the native host that owns the application lifecycle, then the extension host, the two halves of the renderer and the background daemon that run under it.";
/**
* The arm a set of none prints.
*
* The words are this page's, not the collection's: `FeatureSet` takes its
* absence from the caller, because "no records" is a sentence about a subject
* rather than about a collection.
*/
var ProcessEmpty = {
	key: "RECORDS:",
	value: "UNAVAILABLE",
	note: "The set files no record: it was handed no element, and a set of none is stated rather than drawn as an empty grid."
};
// Source/Component/Doc/ProcessRecords.astro
var $$ProcessRecords = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const Cards = ProcessRecords(T);
	const Whole = ElementCards(T);
	return renderTemplate`${maybeRenderHead($$result)}<section class="doc-records" aria-label="The process records">
	<p class="doc-records__note">${ProcessNote}</p>

	${renderComponent($$result, "FeatureSet", $$FeatureSet, {
		"cards": Cards,
		"of": Whole,
		"layout": "leading",
		"label": ProcessRegister,
		"empty": ProcessEmpty
	}, { "default": ($$result) => renderTemplate`${Cards.map((Card) => renderTemplate`${renderComponent($$result, "ElementCard", $$ElementCard, { "card": Card })}`)}` })}
</section>`;
}, "/Source/Component/Doc/ProcessRecords.astro", void 0);
// Source/Function/Doc/Nav.ts
/**
* NavLabel - a heading's words, as a navigation row prints them.
*
* Eight of the manual's documents end a `##` heading with a pictograph
* (`## Process Model 🏗️`). In the prose that glyph is the author's; in a
* thirteen-pixel mono rail it is a coloured emoji in a page that has one accent
* and prints ink, and it pushes the words off the row. So a nav label is the
* heading's words with a trailing pictograph dropped, and nothing else is
* touched: the label is not re-cased, truncated or re-worded, and a heading with
* no trailing glyph comes through byte-identical.
*
* Two surfaces print a heading as a row, and they must print the same words or
* a reader cannot match them:
*
* - the rail's index and the narrow disclosure (`BuildDocToc`), which name the
*   sections of the page the reader is on;
* - the provenance row under a fenced block (`Well.ts`), which names the section
*   the command sits under, with the index's own marker beside it.
*
* The rule lives here because it was written twice in one card and the two
* copies would have drifted the first time a heading gained a glyph - which is
* how this site ended up with a manual on a superseded breadcrumb grammar.
*/
/**
* A heading's text as a nav row's label: trailing decoration dropped.
*
* `\p{Extended_Pictographic}` covers the emoji block, `\uFE0F` the variation
* selector that makes one of them render as a glyph rather than a character,
* and `\u200D` the zero-width joiner that fuses two into one. Only the END of
* the string is touched: a pictograph inside a heading's words is the author's.
*/
var NavLabel = (Text) => Text.trim().replace(/\s*[\p{Extended_Pictographic}\uFE0F\u200D]+\s*$/gu, "").trim();
// Source/Function/Doc/BuildDocToc.ts
/**
* The `##` headings as TOC entries, or `null` when this page needs none.
*
* `Label` is the nav's own label (`On this page`), passed in by the page so
* this module stays free of the i18n client.
*/
var BuildDocToc = (Headings, Label) => {
	const Second = Headings.filter((Heading) => Heading.depth === 2);
	if (!Second.at(0) || Second.length < 2) return null;
	return {
		Label,
		Items: Second.map((Heading) => ({
			Label: NavLabel(Heading.text),
			Href: `#${Heading.slug}`
		}))
	};
};
// Source/pages/Doc/[...Slug].astro
var ____Slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Component,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://editor.land");
async function getStaticPaths() {
	return (await getCollection("doc")).map((Entry) => ({
		params: { Slug: Entry.id },
		props: { Entry }
	}));
}
var $$Component = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Component;
	const { Entry } = Astro.props;
	const { Content, headings } = await render(Entry);
	const SectionRankOf = (Section) => {
		const Rank = SectionOrder.indexOf(Section);
		return Rank === -1 ? SectionOrder.length : Rank;
	};
	const AllEntries = (await getCollection("doc")).sort((A, B) => SectionRankOf(A.data.section) - SectionRankOf(B.data.section) || A.data.order - B.data.order);
	const SidebarSections = BuildDocSidebar(AllEntries);
	const SectionEntries = AllEntries.filter((E) => E.data.section === Entry.data.section);
	const SectionIndex = SectionEntries.findIndex((E) => E.id === Entry.id);
	const SectionRank = SectionRankOf(Entry.data.section);
	const PagesOf = (Section) => AllEntries.filter((E) => E.data.section === Section);
	const PreviousSection = SectionOrder.slice(0, SectionRank).reverse().find((Section) => AllEntries.some((E) => E.data.section === Section));
	const FollowingSection = SectionOrder.slice(SectionRank + 1).find((Section) => AllEntries.some((E) => E.data.section === Section));
	const PrevEntry = SectionIndex > 0 ? SectionEntries[SectionIndex - 1] : PreviousSection ? PagesOf(PreviousSection).slice(-1)[0] ?? null : null;
	const NextEntry = SectionIndex >= 0 && SectionIndex < SectionEntries.length - 1 ? SectionEntries[SectionIndex + 1] : FollowingSection ? PagesOf(FollowingSection)[0] ?? null : null;
	const T = GetI18n();
	const PageSource = `Source/Content/doc/${Entry.id}.md`;
	const Reading = ReadingOf(Entry.id, Entry.data.section);
	const PageStrip = BuildDocStrip({
		Layer: Entry.data.section,
		Source: PageSource,
		Extras: [
			{
				Label: T("strip.reading", {
					ns: "doc",
					defaultValue: "READING:"
				}),
				Value: Reading.Name
			},
			{
				Label: T("strip.order", {
					ns: "doc",
					defaultValue: "ORDER:"
				}),
				Value: String(Entry.data.order)
			},
			...Entry.data.group ? [{
				Label: T("strip.group", {
					ns: "doc",
					defaultValue: "GROUP:"
				}),
				Value: Entry.data.group
			}] : []
		]
	}, T);
	const BodyHeadings = /^\s*#\s/.test(Entry.body ?? "") ? headings.slice(1) : headings;
	const Contents = BuildDocToc(BodyHeadings, T("article.toc", {
		ns: "doc",
		defaultValue: "On this page"
	}));
	const SectionCount = BodyHeadings.filter((Heading) => Heading.depth === 2).length;
	const Layer = SectionEntries.map((Page) => ({
		Id: Page.id,
		Label: Page.data.navTitle ?? Page.data.title,
		Href: `/Doc/${Page.id}`
	}));
	const MetaTitle = `${Entry.data.title} | Code Editor Land`;
	const MetaDescription = Entry.data.description;
	const Home = T("common.breadcrumb.home", { defaultValue: "Home" });
	const Documentation = T("sidebar.title", {
		ns: "doc",
		defaultValue: "Documentation"
	});
	const Notes = [{
		index: "NOTE_01",
		label: "CORRECTIONS",
		body: "The prose is a markdown file in the repository. A correction is a pull request against it, not a comment on the page.",
		source: PageSource.toUpperCase(),
		link: {
			label: "OPEN THE SOURCE FILE",
			href: `https://github.com/CodeEditorLand/Site/blob/Current/${PageSource}`
		}
	}];
	const PagePlate = ElementPlateForSlug(Entry.id);
	const ElementRecord = ElementForSlug(Entry.id);
	const PageExtent = PageInset({
		body: Entry.body ?? "",
		sections: SectionCount,
		file: `SOURCE/CONTENT/DOC/${Entry.id.toUpperCase()}.MD`
	});
	const Related = RelatedOf(Entry.id, ElementRecord, AllEntries.map((Page) => ({
		Id: Page.id,
		Title: Page.data.title
	})), Entry.body ?? "");
	const Adjuncts = [
		Entry.id === "architecture" ? "process-model" : null,
		Entry.id === "getting-started" ? "session" : null,
		ElementRecord !== void 0 ? "element-record" : null
	].filter((Kind) => Kind !== null);
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "DocLayout", $$DocLayout, {
			"sections": SidebarSections,
			"activeId": Entry.id,
			"contents": Contents
		}, {
			"default": ($$result) => renderTemplate`
		${renderComponent($$result, "DocArticle", $$DocArticle, {
				"kicker": `/${Entry.data.section}`,
				"title": Entry.data.title,
				"standfirst": Entry.data.description,
				"strip": PageStrip,
				"crumbs": [
					{
						label: Home,
						href: "/"
					},
					{
						label: Documentation,
						href: "/Doc"
					},
					{ label: Entry.data.title }
				],
				"measure": false,
				"plate": PagePlate,
				"source": PageSource
			}, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "jelly-card", "jelly-card", {
				"class": "doc-prose",
				"style": "--jelly-fill:var(--Card);--jelly-radius:0;--jelly-card-font-size:inherit;--jelly-card-padding-block:0;--jelly-card-padding-inline:0"
			}, { "default": ($$result) => renderTemplate`
				${maybeRenderHead($$result)}<div class="doc-article__body doc-prose__body">
					${renderComponent($$result, "Content", Content, {})}
				</div>
			` })}

			${Adjuncts.includes("process-model") ? renderTemplate`${renderComponent($$result, "ProcessRecords", $$ProcessRecords, {})}` : null}${Adjuncts.includes("session") ? renderTemplate`<div class="doc-article__session">
						${renderComponent($$result, "RecordTranscript", $$RecordTranscript, { "transcript": SetupSession })}
					</div>` : null}${Adjuncts.includes("element-record") && ElementRecord ? renderTemplate`${renderComponent($$result, "ElementReference", $$ElementReference, {
				"record": ElementRecord,
				"page": `/Doc/${Entry.id}`
			})}` : null}` })}

		${renderComponent($$result, "MermaidFallback", $$MermaidFallback, {})}

		${renderComponent($$result, "DocLayer", $$DocLayer, {
				"label": T("strip.layer", {
					ns: "doc",
					defaultValue: "LAYER:"
				}),
				"heading": Entry.data.section,
				"unit": T("archive.pages", {
					ns: "doc",
					defaultValue: "PAGES"
				}),
				"unitOne": T("index.page", {
					ns: "doc",
					defaultValue: "PAGE"
				}),
				"entries": Layer,
				"activeId": Entry.id,
				"indexHref": `/Doc#${Slugify(Entry.data.section)}`
			})}

		${(PrevEntry || NextEntry) && renderTemplate`<nav class="doc-pager" aria-label="Page navigation">
				${PrevEntry ? renderTemplate`${renderComponent($$result, "jelly-card", "jelly-card", {
				"class": "doc-pager__card",
				"style": "--jelly-fill:var(--Card);--jelly-radius:0;--jelly-card-font-size:inherit;--jelly-card-padding-block:0;--jelly-card-padding-inline:0"
			}, { "default": ($$result) => renderTemplate`
						<a class="doc-pager__link doc-pager__link--prev"${addAttribute(`/Doc/${PrevEntry.id}`, "href")}>
							<span class="doc-pager__label">
								<span aria-hidden="true">←</span>
								${" "}Previous
							</span>
							<span class="doc-pager__title">
								${PrevEntry.data.title}
							</span>
						</a>
					` })}` : null}
				${NextEntry ? renderTemplate`${renderComponent($$result, "jelly-card", "jelly-card", {
				"class": "doc-pager__card doc-pager__card--next",
				"style": "--jelly-fill:var(--Card);--jelly-radius:0;--jelly-card-font-size:inherit;--jelly-card-padding-block:0;--jelly-card-padding-inline:0"
			}, { "default": ($$result) => renderTemplate`
						<a class="doc-pager__link doc-pager__link--next"${addAttribute(`/Doc/${NextEntry.id}`, "href")}>
							<span class="doc-pager__label">
								Next${" "}
								<span aria-hidden="true">→</span>
							</span>
							<span class="doc-pager__title">
								${NextEntry.data.title}
							</span>
						</a>
					` })}` : null}
			</nav>`}${Related ? renderTemplate`<div class="doc-related">
					${renderComponent($$result, "Onward", $$Onward, {
				"rows": Related.rows,
				"copy": Related.copy
			})}
				</div>` : null}`,
			"margin": ($$result) => renderTemplate`${renderTemplate`<div>
				${renderComponent($$result, "RecordInset", $$RecordInset, { "inset": PageExtent })}
			</div>`}${Notes.map((Note) => renderTemplate`<div>
					${renderComponent($$result, "RecordMargin", $$RecordMargin, { "note": Note })}
				</div>`)}`
		})}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:idle": { timeout: 2e3 },
			"Mode": "functional",
			"slot": "Header",
			"client:component-hydration": "idle",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Doc/[...Slug].astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Doc/[...Slug].astro";
var $$url = "/Doc/[...Slug]";
// \0virtual:astro:page:Source/pages/Doc/[...Slug]@_@astro
var page = () => ____Slug__exports;
export { page };

import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, k as unescapeHTML, p as Fragment, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { n as $$Band, r as $$RegisterLine, t as $$ArchitectureBand } from "./ArchitectureBand_C4kwiMPp.mjs";
import { n as HomeBands, r as Sequence, t as BandOf } from "./Band_CWqymIlX.mjs";
import { a as ElementGroups, n as ElementCards } from "./Architecture_CdQx1xP4.mjs";
import { c as FeatureCards, g as ObservationLabel, i as $$PlatformBand, l as FeatureEmpty, n as $$RoadmapBand, o as DynamicHeroSection, s as HeroBandFor, t as $$WorkingBand } from "./WorkingBand_D5aNddVm.mjs";
import { K as GetI18n, Kt as createAstro, Z as $$RecordLedger, lt as Header, q as LoadServerNamespace, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$FeatureSet } from "./FeatureSet_BeqlW5Td.mjs";
import { n as IntervalOf, t as HeadingIDOf } from "./Band_CY2lTGID.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordStage } from "./RecordStage_zBtwxQbR.mjs";
// Source/Component/Home/FeatureBand.astro
createAstro("https://editor.land");
var $$FeatureBand = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FeatureBand;
	const T = GetI18n();
	const { cards = FeatureCards, of = ElementCards(T), layout } = Astro.props;
	const Head = BandOf(HomeBands(T), "features");
	const Observation = HeroBandFor(T).observation;
	return renderTemplate`${renderComponent($$result, "Band", $$Band, {
		"head": Head,
		"series": "OBSERVATION",
		"rhythm": Sequence.features
	}, { "default": ($$result) => renderTemplate`
	${renderComponent($$result, "FeatureSet", $$FeatureSet, {
		"cards": cards,
		"of": of,
		"layout": layout,
		"empty": FeatureEmpty
	})}

	${maybeRenderHead($$result)}<div class="home-feature__specimen">
		<p class="home-feature__specimen-label">${ObservationLabel}</p>

		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Observation,
		"class": "home-feature__specimen-ledger"
	})}
	</div>
` })}`;
}, "/Source/Component/Home/FeatureBand.astro", void 0);
// Source/Content/Home/Proposition.ts
/**
* The band, resolved against the page's translator.
*
* `Series` and `Index` are not translated: they are the dossier's marker
* grammar (`# PROPOSITION_01`), the same class of string as a band's series, and
* a locale must not be able to renumber a record.
*/
var PropositionFor = (T) => ({
	Series: "PROPOSITION",
	Index: "01",
	Name: T("home:proposition.name", { defaultValue: "The Premise" }),
	Statement: T("home:proposition.statement", { defaultValue: "An editor should be something you can read, rebuild and make your own." }),
	Prose: T("home:proposition.prose", { defaultValue: "Land is not one program but a set of Elements, each a repository of its own: a native host, two extension hosts, the contracts they share, the services that run under the window, and the chain that builds and ships the result. The wall below files all sixteen, and every record names the repository it lives in." }),
	SourceKey: T("home:proposition.source.label", { defaultValue: "SOURCE" }),
	SourceValue: T("home:proposition.source.value", { defaultValue: "LAND/ELEMENT/.GITMODULES" }),
	Note: T("home:proposition.source.note", { defaultValue: "Sixteen submodules declare the set, and every one of them has a record in the wall below." })
});
// Source/Component/Home/PropositionBand.astro
createAstro("https://editor.land");
var $$PropositionBand = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PropositionBand;
	const { class: Class } = Astro.props;
	const Copy = PropositionFor(GetI18n());
	const ID = "proposition";
	const HeadingID = HeadingIDOf(ID);
	const Rhythm = IntervalOf(Sequence.proposition);
	return renderTemplate`${Copy.Statement.length > 0 && renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(ID, "id")}${addAttribute(HeadingID, "aria-labelledby")}${addAttribute([
		"home-band",
		"home-proposition",
		Class
	], "class:list")}${addAttribute(Rhythm, "data-interval")}>
			<div class="home-band__inner">
				${renderComponent($$result, "RegisterLine", $$RegisterLine, {
		"series": Copy.Series,
		"index": Copy.Index,
		"name": Copy.Name
	})}

				<div class="home-proposition__field">
					<h2 class="home-proposition__statement"${addAttribute(HeadingID, "id")}>
						<span class="home-proposition__mark" aria-hidden="true">
							<span class="MarkRelation"></span>
						</span>

						<span class="home-proposition__words">${Copy.Statement}</span>
					</h2>

					<div class="home-proposition__body">
						<p class="home-proposition__prose">${Copy.Prose}</p>

						<div class="home-proposition__apparatus">
							<p class="home-proposition__source">
								<span class="home-proposition__source-key">${Copy.SourceKey}:</span>

								<span class="home-proposition__source-value">${Copy.SourceValue}</span>
							</p>

							<p class="home-proposition__note">${Copy.Note}</p>
						</div>
					</div>
				</div>
			</div>
		</section>`}`;
}, "/Source/Component/Home/PropositionBand.astro", void 0);
/** The register, as `More/Onward` takes it. */
var HomeOnward = {
	rows: [
		{
			mark: "/",
			want: "I WANT TO READ THE MANUAL",
			where: "DOC",
			href: "/Doc",
			note: "The manual: start, guide, elements, reference and workflow, filed as one document."
		},
		{
			mark: "/",
			want: "I WANT TO BUILD IT FROM SOURCE",
			where: "DOWNLOAD",
			href: "/Download",
			note: "The edition, the three targets, and what a build from source takes."
		},
		{
			mark: "/",
			want: "I WANT TO KNOW WHAT SHIPS TODAY",
			where: "STATUS",
			href: "/Status",
			note: "The state of every record, and the manifests the build carries for them."
		},
		{
			mark: "/",
			want: "I WANT TO KNOW HOW IT DIFFERS",
			where: "COMPARE",
			href: "/Compare",
			note: "The substitution, aspect by aspect, and the figures nobody has measured."
		},
		{
			mark: "/",
			want: "I WANT TO HELP BUILD IT",
			where: "CONTRIBUTING",
			href: "/Contributing",
			note: "The process: the branch, the change, the pull request, and the repositories they land in."
		}
	],
	copy: {
		index: "ONWARD / 05",
		label: "/WHERE TO GO NEXT",
		statement: "This page states what the editor is, what it is made of and how its claim is checked. These five addresses take a reader from it: the manual, the build, the release state, the comparison and the way to contribute.",
		note: `SOURCE: SOURCE/CONTENT/HOME/ONWARD.TS EVERY ROW POINTS AT A ROUTE THE BUILD EMITS`,
		empty: "Nowhere to send the reader: this register exists because the page is one record among many, and a site with one page has no onward."
	}
};
// Source/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
createAstro("https://editor.land");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	LoadServerNamespace("home", "download");
	const T = GetI18n();
	const MetaTitle = T("meta.home.title", { defaultValue: "Code Editor Land | Rust and Tauri Editor Stack" });
	const MetaDescription = T("meta.home.description", { defaultValue: "Code Editor Land is an open-source editor stack built with Rust, Tauri, and a VS Code-compatible extension host. Source builds are active while public installers and full extension coverage are still in progress." });
	const SiteURL = Astro.site?.href ?? "";
	const HeroBand = HeroBandFor(T);
	const HeroContent = { PrimaryCTA: { Href: "/Download" } };
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	

	${renderComponent($$result, "DynamicHeroSection", DynamicHeroSection, {
			"Content": HeroContent,
			"Band": HeroBand
		}, {
			"ledger": ($$result) => renderTemplate`${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"slot": "ledger",
				"rows": HeroBand.facts,
				"class": "hero-band__facts"
			})}`,
			"stage": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="hero-band__trace-stage">
			${renderComponent($$result, "RecordStage", $$RecordStage, {
				"stages": HeroBand.steps,
				"orientation": "row"
			})}
		</div>`
		})}

	${renderComponent($$result, "FeatureBand", $$FeatureBand, { "layout": "seamed" })}

	${renderComponent($$result, "RoadmapBand", $$RoadmapBand, {})}

	${renderComponent($$result, "PropositionBand", $$PropositionBand, {})}

	${renderComponent($$result, "ArchitectureBand", $$ArchitectureBand, {
			"flow": "wall",
			"groups": ElementGroups(T),
			"treatment": "editorial"
		})}

	${renderComponent($$result, "WorkingBand", $$WorkingBand, {})}

	${renderComponent($$result, "PlatformBand", $$PlatformBand, {})}

	<div class="home-band__inner">
		
		${renderComponent($$result, "Onward", $$Onward, {
			"rows": HomeOnward.rows,
			"copy": HomeOnward.copy,
			"class": "home-onward"
		})}

		<div class="home-close">
			<p class="home-close__label">/MARKS</p>

			<img alt="Code Editor Land logo" title="Code Editor Land" src="/Asset/Logo/Glyph/Land.svg" width="20" height="20">

			${renderComponent($$result, "jelly-badge", "jelly-badge", {
			"variant": "mint",
			"shape": "square",
			"style": "--jelly-fill:var(--SpinegRPCMute);--jelly-label:var(--SpinegRPCFore);--jelly-badge-radius:0;--jelly-badge-font-size:13px"
		}, { "default": ($$result) => renderTemplate`
				Telemetry Feature Gated&#x2001;
				<span class="home-close__dot" style="background-color:var(--SpinegRPC)" aria-hidden="true"></span>
			` })}

			${renderComponent($$result, "jelly-badge", "jelly-badge", {
			"variant": "mint",
			"shape": "square",
			"style": "--jelly-fill:var(--SpinegRPCMute);--jelly-label:var(--SpinegRPCFore);--jelly-badge-radius:0;--jelly-badge-font-size:13px"
		}, { "default": ($$result) => renderTemplate`
				CC0 Licensed&#x2001;
				<img src="/Image/CC0.svg" alt="" width="12" height="12" aria-hidden="true">
			` })}

			${renderComponent($$result, "jelly-badge", "jelly-badge", {
			"variant": "azure",
			"shape": "square",
			"style": "--jelly-fill:var(--SpineIPCMute);--jelly-label:var(--SpineIPCFore);--jelly-badge-radius:0;--jelly-badge-font-size:13px"
		}, { "default": ($$result) => renderTemplate`
				Rust&#x2001;
				<img src="/Image/Rust.svg" alt="" width="12" height="12" aria-hidden="true">
				&#x2001;+&#x2001;Tauri&#x2001;
				<img src="/Image/Tauri.svg" alt="" width="12" height="12" aria-hidden="true">
			` })}

			${renderComponent($$result, "jelly-badge", "jelly-badge", {
			"variant": "platinum",
			"shape": "square",
			"outline": true,
			"style": "--jelly-label:var(--Foreground);--jelly-badge-radius:0;--jelly-badge-font-size:13px"
		}, { "default": ($$result) => renderTemplate`
				VS Code API In Progress
			` })}

			<a class="home-close__link" href="https://PlayForm.Cloud" target="_blank" rel="noopener noreferrer">
				${renderComponent($$result, "jelly-badge", "jelly-badge", {
			"variant": "platinum",
			"shape": "square",
			"outline": true,
			"style": "--jelly-label:var(--Foreground);--jelly-badge-radius:0;--jelly-badge-font-size:13px"
		}, { "default": ($$result) => renderTemplate`
					PlayForm
				` })}
			</a>

			<a class="home-close__link" href="/">
				${renderComponent($$result, "jelly-badge", "jelly-badge", {
			"variant": "platinum",
			"shape": "square",
			"outline": true,
			"style": "--jelly-label:var(--Foreground);--jelly-badge-radius:0;--jelly-badge-font-size:13px"
		}, { "default": ($$result) => renderTemplate`
					CodeEditorLand
				` })}
			</a>
		</div>
	</div>
`,
		"Head": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "slot": "Head" }, { "default": ($$result) => renderTemplate`
		<script type="application/ld+json">${unescapeHTML(JSON.stringify({
			"@context": "https://schema.org",
			"@type": "SoftwareApplication",
			name: "Code Editor Land",
			alternateName: "Land",
			description: "An open-source editor stack built with Rust, Tauri, and a VS Code-compatible extension host. Source builds are active while public installers and full extension coverage are still in progress.",
			url: SiteURL,
			applicationCategory: "DeveloperApplication",
			operatingSystem: "macOS, Windows, Linux",
			offers: {
				"@type": "Offer",
				price: "0",
				priceCurrency: "USD"
			},
			license: "https://creativecommons.org/publicdomain/zero/1.0/",
			softwareVersion: "Pre-release",
			downloadUrl: `${SiteURL}Download`,
			screenshot: `${SiteURL}Favicon/og-image.png`,
			author: [
				{
					"@type": "Person",
					name: "Nikola R. Hristov",
					url: "https://github.com/NikolaRHristov"
				},
				{
					"@type": "Organization",
					name: "Code Editor Land",
					url: SiteURL
				},
				{
					"@type": "Organization",
					name: "PlayForm",
					url: "https://PlayForm.Cloud"
				}
			],
			publisher: {
				"@type": "Organization",
				name: "Code Editor Land",
				url: SiteURL,
				logo: {
					"@type": "ImageObject",
					url: `${SiteURL}Favicon/favicon.svg`
				}
			},
			featureList: [
				"Native Rust backend with gRPC IPC",
				"VS Code API compatibility through Cocoon",
				"Effect-TS type-safe UI services",
				"Source build targets for macOS, Windows, and Linux",
				"Open source under CC0 license"
			],
			isAccessibleForFree: true
		}))}<\/script>` })}`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/index.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/index.astro";
// \0virtual:astro:page:Source/pages/index@_@astro
var page = () => pages_exports;
export { page };

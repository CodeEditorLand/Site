import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, k as unescapeHTML, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Gt as renderScript, K as GetI18n, Kt as createAstro, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as LinkMentions } from "./CodeMentions_BfiOoN04.mjs";
import { n as $$ReadingDocument, t as $$TrustClause } from "./TrustClause_DZ53KGiR.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { n as $$ReadingRail, t as ComposeFacts } from "./Facts_CxWP31mC.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$BandFoot } from "./BandFoot_DzCRg7pn.mjs";
import { o as LinkFor } from "./Purpose_BErR6CQZ.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { a as ElementGroups } from "./Architecture_CdQx1xP4.mjs";
// Source/Library/Document/Contributing/Data.ts
var Ledger = [{
	key: "VERSION:",
	value: "Current branch",
	note: "a pull request targets it"
}, {
	key: "APPLIES TO:",
	value: "The Land repository on GitHub",
	note: "open source and built in public"
}];
var Index = [
	{
		number: "01",
		label: "Quick Links",
		href: "#quick-links"
	},
	{
		number: "02",
		label: "How to Contribute",
		href: "#how-to-contribute"
	},
	{
		number: "03",
		label: "Sixteen Elements, One Editor",
		href: "#sixteen-elements-one-editor"
	},
	{
		number: "04",
		label: "Ways to Contribute",
		href: "#ways-to-contribute"
	},
	{
		number: "05",
		label: "Funding",
		href: "#funding"
	},
	{
		number: "06",
		label: "Code of Conduct",
		href: "#code-of-conduct"
	}
];
var Process = [
	{
		index: "1",
		titleKey: "contributing.step1.title",
		title: "Fork and Clone",
		lineKey: "contributing.step1.description",
		line: "Fork the Land repository on GitHub and clone it locally with submodules:",
		command: "git clone --recurse-submodules https://github.com/YOUR_USERNAME/Land.git"
	},
	{
		index: "2",
		titleKey: "contributing.step2.title",
		title: "Set Up the Environment",
		lineKey: "contributing.step2.description",
		line: "Install Rust nightly and Node.js 24. Then compile the VS Code Editor submodule first (see Installation guide), then run:",
		command: "cd Land && pnpm install && ./Maintain/Debug/Build.sh --profile debug-electron-bundled"
	},
	{
		index: "3",
		titleKey: "contributing.step3.title",
		title: "Make Your Changes",
		lineKey: "contributing.step3.description",
		line: "Create a branch, make your changes, and follow the PascalCase naming convention used throughout the project."
	},
	{
		index: "4",
		titleKey: "contributing.step4.title",
		title: "Submit a Pull Request",
		lineKey: "contributing.step4.description",
		line: "Push your branch and open a pull request against the Current branch.\n\nDescribe what changed and why. One sentence is enough."
	}
];
/**
* Resolve the process rows into the page's own shape. The page passes its `T`;
* this module never imports the i18n client, and the step order is the array's
* order, so nothing here sorts.
*/
var ResolveSteps = (Rows, Translate) => Rows.map((Row) => ({
	index: Row.index,
	title: Translate(Row.titleKey, Row.title),
	line: Translate(Row.lineKey, Row.line),
	command: Row.command
}));
/** The Element's repository URL, from its name. */
var RepoOf = (Name) => `https://github.com/CodeEditorLand/${Name}`;
/** The sixteen, in the order this guide lists them. */
var Elements = [
	{
		name: "Mountain",
		glyph: "⛰️",
		role: "Native backend"
	},
	{
		name: "Cocoon",
		glyph: "🦋",
		role: "Extension host"
	},
	{
		name: "Wind",
		glyph: "🍃",
		role: "Workbench shell"
	},
	{
		name: "Sky",
		glyph: "🌌",
		role: "UI components"
	},
	{
		name: "Air",
		glyph: "🪁",
		role: "Background daemon"
	},
	{
		name: "Cache",
		glyph: "📦",
		role: "Asset and path cache"
	},
	{
		name: "Echo",
		glyph: "📣",
		role: "Work-stealing scheduler"
	},
	{
		name: "Common",
		glyph: "👨🏻‍🏭",
		role: "Traits & DTOs"
	},
	{
		name: "Vine",
		glyph: "🌿",
		role: "gRPC protocol"
	},
	{
		name: "Rest",
		glyph: "⛱️",
		role: "TypeScript compiler"
	},
	{
		name: "Output",
		glyph: "⚫",
		role: "Build output"
	},
	{
		name: "Mist",
		glyph: "🌫️",
		role: "DNS resolver"
	},
	{
		name: "Grove",
		glyph: "🌳",
		role: "WASM sandbox"
	},
	{
		name: "SideCar",
		glyph: "🚃",
		role: "Node.js binary distributor"
	},
	{
		name: "Worker",
		glyph: "🍩",
		role: "Web Worker pool"
	},
	{
		name: "Maintain",
		glyph: "💪🏻",
		role: "Build orchestrator"
	}
].map((Element) => ({
	...Element,
	repo: RepoOf(Element.name)
}));
// Source/pages/Contributing.astro
var Contributing_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contributing,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Contributing = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Contributing;
	const T = GetI18n();
	const Steps = ResolveSteps(Process, (Key, Default) => T(Key, { defaultValue: Default }));
	const Territories = ElementGroups(T).map((Group) => ({
		Key: Group.Key,
		Name: Group.Name,
		Note: Group.Note,
		Count: String(Group.Cards.length).padStart(2, "0"),
		Members: Group.Cards.map((Card) => {
			return Elements.find((Candidate) => Candidate.name.toLowerCase() === Card.Id) ?? {
				name: Card.Title,
				glyph: Card.Glyph,
				role: Card.Chips[0] ?? "ELEMENT",
				repo: Card.Source ?? Card.Href ?? `/Element/${Card.Id}`
			};
		})
	}));
	const MetaTitle = T("meta.contributing.title", { defaultValue: "Contributing | Code Editor Land" });
	const MetaDescription = T("meta.contributing.description", { defaultValue: "An open source code editor built with Rust and Tauri.\nLearn how to contribute to Code Editor Land." });
	const Card = "--jelly-fill:var(--Card);--jelly-radius:0;--jelly-card-font-size:inherit;--jelly-card-padding-block:var(--space-group);--jelly-card-padding-inline:var(--space-group)";
	const Chip = "--jelly-fill:var(--Card);--jelly-radius:0;--jelly-card-font-size:inherit;--jelly-card-padding-block:var(--space-tight);--jelly-card-padding-inline:var(--space-tight)";
	const Talk = LinkFor("talk");
	const Support = LinkFor("support");
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${maybeRenderHead($$result)}<div class="trust-page">
		<!-- Breadcrumbs -->
		${renderComponent($$result, "Trail", $$Trail, {
			"class": "trust-page__trail",
			"trail": [{
				label: "/HOME",
				href: "/"
			}, { label: "/CONTRIBUTING" }]
		})}

		${renderComponent($$result, "PageShell", $$PageShell, {
			"class": "PageShell--flush",
			"trail": "index",
			"railLabel": "The guide's parts",
			"measure": "full"
		}, {
			"default": ($$result) => renderTemplate`
			

		${renderComponent($$result, "ReadingDocument", $$ReadingDocument, {
				"kicker": "/CONTRIBUTING",
				"heading": T("contributing.pageTitle", { defaultValue: "Contributing" }),
				"standfirstHtml": LinkMentions(T("contributing.pageSubtitle", { defaultValue: "Land is CC0 and built in public.\n\nA change is a branch, a test and one sentence about why. The guide names the files, the toolchain and the branch convention; the four ways in are code, documentation, testing and design." })),
				"rows": ComposeFacts(Ledger),
				"ledgerSurface": "standard",
				"ledgerColumns": 2,
				"measure": "full",
				"class": "PageShell__wide"
			}, { "default": ($$result) => renderTemplate`
			
			<section class="reading-document__part" data-interval="beat">
				
				${renderComponent($$result, "TrustClause", $$TrustClause, {
				"number": "01",
				"id": "quick-links"
			}, { "default": ($$result) => renderTemplate`${T("contributing.quickLinks.heading", { defaultValue: "Quick Links" })}` })}
				<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
					<a href="https://github.com/CodeEditorLand/Land/tree/Current/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" class="block focus:outline-2 focus:outline-offset-2 focus:outline-[var(--Primary)]">
						${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
							<h3 class="text-card-foreground mb-2 type-sub font-medium" id="contributing-guide">
								${T("contributing.guide.title", { defaultValue: "Contributing Guide" })}
								<span class="InlineSeparator">→</span>
							</h3>
							<p class="whitespace-pre-line text-card-foreground">
								${T("contributing.guide.description", { defaultValue: "Read CONTRIBUTING.md on GitHub for the full setup walkthrough: environment, branch conventions, and how to submit changes." })}
							</p>
						` })}
				</a>

					<a href="https://github.com/CodeEditorLand/Land/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22" target="_blank" rel="noopener noreferrer" class="block focus:outline-2 focus:outline-offset-2 focus:outline-[var(--Primary)]">
						${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
							<h3 class="text-card-foreground mb-2 type-sub font-medium" id="good-first-issues">
								${T("contributing.goodFirstIssues.title", { defaultValue: "Good First Issues" })}
								<span class="InlineSeparator">→</span>
							</h3>
							<p class="whitespace-pre-line text-card-foreground">
								
								${T("common.contributing.goodFirstIssues.description", { defaultValue: "Browse issues labeled \"good first issue\" to find approachable tasks for new contributors." })}
							</p>
						` })}
				</a>
				</div>
			</section>

			
			<section class="reading-document__part" data-interval="rest">
				${renderComponent($$result, "TrustClause", $$TrustClause, {
				"number": "02",
				"id": "how-to-contribute"
			}, { "default": ($$result) => renderTemplate`${T("contributing.howToContribute.heading", { defaultValue: "How to Contribute" })}` })}
				<div class="contributing-steps">
					<ol class="contributing-steps__list">
						${Steps.map((Step) => renderTemplate`<li class="contributing-steps__step">
								<span class="contributing-steps__index">
									${Step.index}
								</span>
								<div class="contributing-steps__body">
									<h3 class="contributing-steps__title">
										${Step.title}
									</h3>
									<p class="contributing-steps__line">${unescapeHTML(LinkMentions(Step.line))}</p>
									${Step.command ? renderTemplate`${renderComponent($$result, "RecordWell", $$RecordWell, {
				"class": "contributing-steps__command",
				"label": Step.title,
				"language": "bash",
				"lines": [Step.command]
			})}` : null}
								</div>
							</li>`)}
					</ol>
				</div>
			</section>

			
			<section class="reading-document__part" data-interval="beat">
				
				<a id="fifteen-elements-one-editor" aria-hidden="true"></a>

				${renderComponent($$result, "TrustClause", $$TrustClause, {
				"number": "03",
				"id": "sixteen-elements-one-editor"
			}, { "default": ($$result) => renderTemplate`${T("contributing.elements.heading", { defaultValue: "Sixteen Elements, One Editor" })}` })}
				<p class="mb-6 whitespace-pre-line text-muted-foreground">${unescapeHTML(LinkMentions(T("contributing.elements.description", { defaultValue: "Land is built from sixteen modular Elements, each a standalone Rust crate or TypeScript package. Each element can be developed, tested, and published independently without touching the others." })))}</p>
				
				<div class="flex flex-col gap-8">
					${Territories.map((Territory) => renderTemplate`<div${addAttribute(Territory.Key, "data-territory")}>
							<div class="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
								<h3 class="type-sub font-medium text-card-foreground">
									${Territory.Name}
								</h3>
								<span class="font-mono type-meta text-muted-foreground">
									${Territory.Count}
								</span>
								<p class="text-muted-foreground">${Territory.Note}</p>
								<a${addAttribute(`/Elements#territory-${Territory.Key}`, "href")} class="font-mono type-meta uppercase tracking-rule text-[var(--Mark)] hover:underline">
									/ELEMENTS
								</a>
							</div>
							<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
								${Territory.Members.map((Element) => renderTemplate`<a${addAttribute(Element.repo, "href")} target="_blank" rel="noopener noreferrer" class="block focus:outline-2 focus:outline-offset-2 focus:outline-[var(--Primary)]">
										${renderComponent($$result, "jelly-card", "jelly-card", { "style": Chip }, { "default": ($$result) => renderTemplate`
											<span class="block text-center">
												<span class="font-medium">
													${Element.name}&#x2001;${Element.glyph}
												</span>
												<span class="block text-card-foreground">
													${Element.role}
												</span>
											</span>
										` })}
									</a>`)}
							</div>
						</div>`)}
				</div>
				<p class="mt-4 whitespace-pre-line text-muted-foreground">${unescapeHTML(LinkMentions(T("contributing.elements.docs", { defaultValue: "Every Element has its own README with architecture details. Find them in Land/Element/" })))}</p>
			</section>

			
			<section class="reading-document__part" data-interval="rest">
				${renderComponent($$result, "TrustClause", $$TrustClause, {
				"number": "04",
				"id": "ways-to-contribute"
			}, { "default": ($$result) => renderTemplate`${T("contributing.ways.heading", { defaultValue: "Ways to Contribute" })}` })}
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
						${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
						<h3 class="text-card-foreground mb-2 font-medium" id="code">
							${T("contributing.ways.code.title", { defaultValue: "Code" })}
							&#x2001;&#x1F4BB;
						</h3>
						<p class="whitespace-pre-line text-card-foreground">${unescapeHTML(LinkMentions(T("contributing.ways.code.description", { defaultValue: "Fix bugs, implement features, or improve performance in Rust or TypeScript." })))}</p>
						` })}
						${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
						<h3 class="text-card-foreground mb-2 font-medium" id="documentation">
							${T("contributing.ways.documentation.title", { defaultValue: "Documentation" })}
							&#x2001;&#x1F4D6;
						</h3>
						<p class="whitespace-pre-line text-card-foreground">${unescapeHTML(LinkMentions(T("contributing.ways.documentation.description", { defaultValue: "Improve guides, add examples, or translate existing content into other languages." })))}</p>
						` })}
						${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
						<h3 class="text-card-foreground mb-2 font-medium" id="testing">
							${T("contributing.ways.testing.title", { defaultValue: "Testing" })}
							&#x2001;&#x1F9EA;
						</h3>
						<p class="whitespace-pre-line text-card-foreground">${unescapeHTML(LinkMentions(T("contributing.ways.testing.description", { defaultValue: "Write tests, reproduce reported bugs, or help triage open issues." })))}</p>
						` })}
						${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
						<h3 class="text-card-foreground mb-2 font-medium" id="design">
							${T("contributing.ways.design.title", { defaultValue: "Design" })}
							&#x2001;&#x1F3A8;
						</h3>
						<p class="whitespace-pre-line text-card-foreground">${unescapeHTML(LinkMentions(T("contributing.ways.design.description", { defaultValue: "Contribute UI and UX improvements, icons, or visual design work for the editor or website." })))}</p>
						` })}
				</div>
			</section>

			
			<section class="reading-document__part" data-interval="beat">
				${renderComponent($$result, "TrustClause", $$TrustClause, {
				"number": "05",
				"id": "funding"
			}, { "default": ($$result) => renderTemplate`${T("contributing.funding.heading", { defaultValue: "Funding" })}` })}
				${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
					<div class="mb-4 flex flex-wrap gap-x-4 gap-y-1">
						<a href="https://nlnet.nl/project/Land/" target="_blank" rel="noopener noreferrer" class="font-medium text-card-foreground hover:underline">
							NLnet Project Page
							<span class="InlineSeparator">&#x1F310;</span>
						</a>
						<a href="https://nlnet.nl/commonsfund" target="_blank" rel="noopener noreferrer" class="font-medium text-card-foreground hover:underline">
							NGI0 Commons Fund
							<span class="InlineSeparator">&#x1F91D;</span>
						</a>
						<a href="https://nlnet.nl" target="_blank" rel="noopener noreferrer" class="font-medium text-card-foreground hover:underline">
							NLnet<span class="InlineSeparator">&#x1F3E0;</span>
						</a>
					</div>
					
					<p class="mb-4 whitespace-pre-line text-card-foreground">${unescapeHTML(LinkMentions(T("common.contributing.funding.nlnetIntro", { defaultValue: "Code Editor Land has been funded through the NGI0 Commons Fund, supported by NLnet." })))}</p>
					<p class="whitespace-pre-line text-card-foreground">${unescapeHTML(LinkMentions(T("contributing.funding.playformInfo", { defaultValue: "The project is operated by PlayForm, a company based in Sofia, Bulgaria.\n\nPlayForm acts as the open-source steward for Code Editor Land under the NGI0 Commons Fund grant." })))}</p>
				` })}
			</section>

			
			<section class="reading-document__part" data-interval="rest">
				${renderComponent($$result, "TrustClause", $$TrustClause, {
				"number": "06",
				"id": "code-of-conduct"
			}, { "default": ($$result) => renderTemplate`${T("contributing.conduct.heading", { defaultValue: "Code of Conduct" })}` })}
				${renderComponent($$result, "jelly-card", "jelly-card", { "style": Card }, { "default": ($$result) => renderTemplate`
					<a href="https://github.com/CodeEditorLand/Land/tree/Current/CODE_OF_CONDUCT.md" target="_blank" rel="noopener noreferrer" class="StaccatoButton font-medium text-card-foreground hover:underline">
						Code of Conduct<span class="InlineSeparator">→</span>
					</a>
					<p class="mt-2 text-card-foreground">${unescapeHTML(LinkMentions(T("contributing.conduct.description", { defaultValue: "All participants in the Land community are expected to be respectful and constructive.\n\nRead the full Code of Conduct on GitHub." })))}</p>
				` })}
			</section>

			${renderComponent($$result, "BandFoot", $$BandFoot, {
				"surface": "card",
				"index": "06",
				"part": "/THE BACK MATTER",
				"see": [
					{
						route: "/LICENSE",
						href: "/License",
						reason: "what a contribution is licensed under: the same public-domain dedication as the code"
					},
					{
						route: "/DOC",
						href: "/Doc",
						reason: "the manual a documentation contribution is written against"
					},
					{
						route: "/PROGRESS",
						href: "/Progress",
						reason: "the record a contribution joins: what is built, what is published, and what evidence exists for it"
					},
					{
						route: Talk.Route,
						href: Talk.Href,
						reason: "a question about contributing that this guide does not answer, put to the team"
					},
					{
						route: Support.Route,
						href: Support.Href,
						reason: "technical support, when the build or the editor is what is broken"
					}
				],
				"figure": {
					value: String(Index.length),
					unit: "PARTS"
				},
				"source": "SOURCE/LIBRARY/DOCUMENT/CONTRIBUTING/DATA.TS"
			})}
		` })}
		`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ReadingRail", $$ReadingRail, {
				"slot": "rail",
				"items": Index,
				"label": "Parts"
			})}`
		})}

		<!-- Back to top -->
		<div class="trust-page__close">
			<a href="#top" class="StaccatoButton text-primary hover:underline">
				${T("button.backToTop", { defaultValue: "Back to top" })}
				<span class="InlineSeparator">↑</span>
			</a>
		</div>
	</div>
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}

${renderScript($$result, "/Source/pages/Contributing.astro?astro&type=script&index=0&lang.ts")}

${renderScript($$result, "/Source/pages/Contributing.astro?astro&type=script&index=1&lang.ts")}`;
}, "/Source/pages/Contributing.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Contributing.astro";
var $$url = "/Contributing";
// \0virtual:astro:page:Source/pages/Contributing@_@astro
var page = () => Contributing_exports;
export { page };

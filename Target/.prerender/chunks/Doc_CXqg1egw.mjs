import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as getCollection } from "./_astro_content_CQ-Aco_9.mjs";
import { i as $$DocAppendix, n as $$DocCard, t as $$DocIndex } from "./DocIndex_CI3j-4D-.mjs";
import { t as $$DocArticle } from "./DocArticle_j6Q9xBQ0.mjs";
import { t as $$DocLayout } from "./DocLayout_DByKbFxD.mjs";
import { B as SectionOrder, Et as Padded, K as GetI18n, Kt as createAstro, Ot as RegisterOf, V as Slugify, Z as $$RecordLedger, lt as Header, t as $$Base, z as BuildDocSidebar } from "./Base_CTcmA8IC.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$Split } from "./Split_d7YIqZqf.mjs";
import { t as $$ShellRailRow } from "./ShellRailRow_DOr_IhWB.mjs";
import { t as $$ShellRow } from "./ShellRow_BWXxn-IG.mjs";
import { t as $$RecordArchive } from "./RecordArchive_ekMSXs64.mjs";
import { n as ReadingOf, t as ReadingModes } from "./Reading_CX1BjOBe.mjs";
import { t as BuildDocStrip } from "./BuildDocStrip_CxvQ5LLQ.mjs";
// Source/Component/Doc/DocLead.astro
createAstro("https://editor.land");
var $$DocLead = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DocLead;
	const { entrance, readings } = Astro.props;
	const T = GetI18n();
	const Pages = T("archive.pages", {
		ns: "doc",
		defaultValue: "PAGES"
	});
	const Rows = readings.map((Reading) => ({
		key: Reading.Name,
		value: `${Padded(Reading.Count)} ${Pages}`,
		note: Reading.Note
	}));
	const ReadingsRegister = RegisterOf(T("lead.readings", {
		ns: "doc",
		defaultValue: "THE FIVE READINGS"
	}), Rows);
	const Kicker = `/${T("lead.kicker", {
		ns: "doc",
		defaultValue: "THE MANUAL"
	})}`;
	const Heading = T("lead.heading", {
		ns: "doc",
		defaultValue: "The manual"
	});
	const Standfirst = T("lead.standfirst", {
		ns: "doc",
		defaultValue: "Every page here is one of five readings - something to do, to understand, to map, to look up, or to decide - and the entrance beside the register is the page to open first."
	});
	return renderTemplate`${maybeRenderHead($$result)}<div class="doc-lead">
	${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
		kicker: Kicker,
		heading: Heading,
		standfirst: Standfirst,
		tone: "bare",
		id: "manual"
	} }, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "Split", $$Split, {
		"ratio": "4/8",
		"threshold": "pane",
		"class": "doc-lead__split"
	}, {
		"leading": ($$result) => renderTemplate`<div class="doc-lead__register">
				${renderComponent($$result, "RecordLedger", $$RecordLedger, {
			"rows": Rows,
			"register": ReadingsRegister
		})}
			</div>`,
		"trailing": ($$result) => renderTemplate`${entrance ? renderTemplate`<div class="doc-lead__entrance">
						<ul class="doc-lead__cards">
							${renderComponent($$result, "DocCard", $$DocCard, {
			"card": entrance,
			"index": "01"
		})}
						</ul>
					</div>` : null}`
	})}
	` })}
</div>`;
}, "/Source/Component/Doc/DocLead.astro", void 0);
// Source/Content/Doc/Path.ts
/**
* The four paths, in the order the page prints them.
*
* The ids are `path-` prefixed because a section may be named `Start`, and
* `Slugify("Start")` is already `start` on the section grid below - two anchors
* of one name would make the page's own contents link the wrong block.
*/
var DocPaths = (T) => [
	{
		Id: "path-start",
		Mark: "# PATH_01",
		Name: T("path.start.name", {
			ns: "doc",
			defaultValue: "Start and build"
		}),
		Note: T("path.start.note", {
			ns: "doc",
			defaultValue: "From a first checkout to a running editor: the requirements, the two-step build, and what to do when a step does not produce the result it promises."
		}),
		Steps: [
			{
				Id: "installation",
				Line: T("path.start.installation", {
					ns: "doc",
					defaultValue: "system requirements, submodules, build profiles and the signed artifact path"
				})
			},
			{
				Id: "quickstart",
				Line: T("path.start.quickstart", {
					ns: "doc",
					defaultValue: "the two-step build flow, condensed for a reader who has built it before"
				})
			},
			{
				Id: "getting-started",
				Line: T("path.start.gettingStarted", {
					ns: "doc",
					defaultValue: "the same build walked step by step, with the checkpoints to expect"
				})
			},
			{
				Id: "troubleshooting",
				Line: T("path.start.troubleshooting", {
					ns: "doc",
					defaultValue: "the build, startup and runtime failures, and what resolves them"
				})
			}
		]
	},
	{
		Id: "path-understand",
		Mark: "# PATH_02",
		Name: T("path.understand.name", {
			ns: "doc",
			defaultValue: "Understand the system"
		}),
		Note: T("path.understand.note", {
			ns: "doc",
			defaultValue: "What Land is, how the elements divide the work, and where each part lives in the tree. The element records themselves are filed under Elements, in the directory below."
		}),
		Steps: [
			{
				Id: "introduction",
				Line: T("path.understand.introduction", {
					ns: "doc",
					defaultValue: "what Land is, what works today, and what is not yet complete"
				})
			},
			{
				Id: "architecture",
				Line: T("path.understand.architecture", {
					ns: "doc",
					defaultValue: "the process model and how the components divide the work"
				})
			},
			{
				Id: "project-structure",
				Line: T("path.understand.projectStructure", {
					ns: "doc",
					defaultValue: "the Element monorepo, each element's role, and the rules that hold it"
				})
			},
			{
				Id: "workflow-overview",
				Line: T("path.understand.workflowOverview", {
					ns: "doc",
					defaultValue: "the operations that cross element boundaries, from startup to SCM"
				})
			}
		]
	},
	{
		Id: "path-develop",
		Mark: "# PATH_03",
		Name: T("path.develop.name", {
			ns: "doc",
			defaultValue: "Develop and integrate"
		}),
		Note: T("path.develop.note", {
			ns: "doc",
			defaultValue: "The contribution path, the extension surface, the dependency rules, and the protocols one component speaks to reach another."
		}),
		Steps: [
			{
				Id: "contributing",
				Line: T("path.develop.contributing", {
					ns: "doc",
					defaultValue: "bug reports, pull requests, documentation and compatibility reports"
				})
			},
			{
				Id: "extension-development",
				Line: T("path.develop.extensionDevelopment", {
					ns: "doc",
					defaultValue: "how a VS Code extension runs here, and how to report what it hits"
				})
			},
			{
				Id: "dependency-management",
				Line: T("path.develop.dependencyManagement", {
					ns: "doc",
					defaultValue: "pnpm and Cargo versions, patches and submodule pins"
				})
			},
			{
				Id: "api-reference",
				Line: T("path.develop.apiReference", {
					ns: "doc",
					defaultValue: "the gRPC, Tauri IPC and Spine protocols between components"
				})
			}
		]
	},
	{
		Id: "path-reference",
		Mark: "# PATH_04",
		Name: T("path.reference.name", {
			ns: "doc",
			defaultValue: "Look a fact up"
		}),
		Note: T("path.reference.note", {
			ns: "doc",
			defaultValue: "The reference shelf: what the editor writes to disk, which build variants exist, and which extension API surfaces are implemented."
		}),
		Steps: [
			{
				Id: "filesystem-footprint",
				Line: T("path.reference.filesystemFootprint", {
					ns: "doc",
					defaultValue: "every location the editor reads or writes, and the code that produces it"
				})
			},
			{
				Id: "build-matrix",
				Line: T("path.reference.buildMatrix", {
					ns: "doc",
					defaultValue: "every build variant and the environment it reads"
				})
			},
			{
				Id: "vscode-api-coverage",
				Line: T("path.reference.vscodeApiCoverage", {
					ns: "doc",
					defaultValue: "every vscode.* surface and which element implements it"
				})
			},
			{
				Id: "low-level-shim",
				Line: T("path.reference.lowLevelShim", {
					ns: "doc",
					defaultValue: "the runtime-layer hooks beneath the API"
				})
			}
		]
	}
];
/** The chapter's own register: `# PATHS␁04`, printed on the band's kicker. */
var PathRegister = "PATHS";
// Source/Component/Doc/PathSet.astro
createAstro("https://editor.land");
var $$PathSet = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PathSet;
	const { paths } = Astro.props;
	const T = GetI18n();
	const Readings = T("path.readings", {
		ns: "doc",
		defaultValue: "READINGS"
	});
	const Kicker = `/${PathRegister}\u2001${Padded(paths.length)}\u2001${Readings}`;
	const Heading = T("path.heading", {
		ns: "doc",
		defaultValue: "Paths through the manual"
	});
	const Standfirst = T("path.standfirst", {
		ns: "doc",
		defaultValue: "Four readings by task - build, understand, develop, look up - with the full directory of every page filed by section below."
	});
	return renderTemplate`${maybeRenderHead($$result)}<div class="doc-paths">
	${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
		kicker: Kicker,
		heading: Heading,
		standfirst: Standfirst,
		tone: "bare"
	} }, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "ShellRow", $$ShellRow, {
		"tracks": 2,
		"floor": "record",
		"class": "doc-paths__row"
	}, { "default": ($$result) => renderTemplate`${paths.map((Path) => renderTemplate`<section class="doc-path"${addAttribute(Path.Id, "id")}${addAttribute(`${Path.Id}-name`, "aria-labelledby")}>
					<p class="doc-path__mark" aria-hidden="true">${Path.Mark}</p>

					<h3 class="doc-path__name"${addAttribute(`${Path.Id}-name`, "id")}>
						${Path.Name}
					</h3>

					<p class="doc-path__note">${Path.Note}</p>

					<ol class="doc-path__steps">
						${Path.Steps.map((Step) => renderTemplate`<li class="doc-path__step">
								${renderComponent($$result, "ShellRailRow", $$ShellRailRow, {
		"mark": Step.Mark,
		"label": Step.Label,
		"note": Step.Line,
		"href": Step.Href,
		"kind": "page"
	})}
							</li>`)}
					</ol>
				</section>`)}` })}
	` })}
</div>`;
}, "/Source/Component/Doc/PathSet.astro", void 0);
// Source/Function/Doc/BuildDocIndex.ts
/** The one card constructor: every list below is built through it. */
var Row = (Id, Label, Href, Note, Blank) => ({
	Id,
	Label,
	Href,
	...Note ? { Note } : {},
	...Blank ? { Blank } : {}
});
/**
* One card per page, in the order the collection already put them.
*
* The card's label is the page's `title`, NOT its `navTitle`. The baseline made
* that distinction: the rail printed the short `navTitle` ("Sky", "Overview")
* because a rail is a list of destinations, and the index printed the full
* `title` ("Sky: UI Component Layer", "Filesystem Footprint") because a card is
* a thing a reader chooses between. Using `navTitle` here would silently rename
* every card whose two names differ.
*/
var ToCards = (Entries) => Entries.map((Entry) => Row(Entry.id, Entry.data.title, `/Doc/${Entry.id}`, Entry.data.description));
/** The sixteen elements, as the architecture panel's badge strip. */
var Element = [
	"Mountain",
	"Cocoon",
	"Wind",
	"Sky",
	"Air",
	"Cache",
	"Echo",
	"Common",
	"Vine",
	"Mist",
	"Rest",
	"Output",
	"Grove",
	"Worker",
	"SideCar",
	"Maintain"
];
/**
* The four reading paths, resolved against the collection.
*
* A step is authored as a collection id and one clause (`Content/Doc/Path.ts`);
* its label and route are the entry's. The label is the page's full `title`, the
* same rule the cards below use - a path is a reading list, and the reader is
* choosing a page, not a rail entry.
*
* An id the collection does not file is an ERROR, not a silent drop: the path
* would otherwise print a route nobody authored, and its step count would
* disagree with the pages under it. `Content/Record/Process.ts` refuses the same
* way for the same reason.
*/
var BuildPaths = (Entries, T) => {
	const ById = new Map(Entries.map((Entry) => [Entry.id, Entry]));
	return DocPaths(T).map((Path) => ({
		...Path,
		Steps: Path.Steps.map((Step, Position) => {
			const Entry = ById.get(Step.Id);
			if (Entry === void 0) throw new Error(`Function/Doc/BuildDocIndex.ts: ${Path.Mark} names ${Step.Id}, and the collection files no such page.`);
			return {
				Mark: String(Position + 1).padStart(2, "0"),
				Label: Entry.data.title,
				Href: `/Doc/${Entry.id}`,
				Line: Step.Line
			};
		})
	}));
};
/**
* The five readings, with the number of pages the collection files under each.
*
* `ReadingModes` owns the words and the clauses; this module counts. The count is
* the same `ReadingOf` the article's metadata strip calls, run over every entry,
* so the register's figure and the strip's word are one assignment: a page
* re-filed into another reading moves both in the same build.
*
* A reading with no page prints `00` rather than vanishing: the register is the
* manual's vocabulary, and a word that is currently unused is still one of the
* five - dropping the row would leave four words explaining a five-word strip.
*/
var BuildReadings = (Entries) => {
	const Counts = /* @__PURE__ */ new Map();
	for (const Entry of Entries) {
		const Mode = ReadingOf(Entry.id, Entry.data.section).Mode;
		Counts.set(Mode, (Counts.get(Mode) ?? 0) + 1);
	}
	return ReadingModes.map((Reading) => ({
		Name: Reading.Name,
		Note: Reading.Note,
		Count: Counts.get(Reading.Mode) ?? 0
	}));
};
/**
* The manual's entrance: the page a reader with no task in mind opens first.
*
* It is the collection's `introduction` - the `Start` section's order-zero page -
* and it is looked up by id rather than taken as the first entry, because the
* collection is sorted by `order` alone and two pages may share one: "whichever
* page sorted first" is not the manual's entrance. Absent, the index's opening
* chapter prints its readings register alone.
*/
var BuildEntrance = (Entries) => {
	const Entry = Entries.find((Candidate) => Candidate.id === "introduction");
	if (Entry === void 0) return void 0;
	return Row(Entry.id, Entry.data.title, `/Doc/${Entry.id}`, Entry.data.description);
};
/**
* The three ways in, as the appendix's first panel.
*
* These were the page's masthead - three large cards above the sections - and
* they are not about the manual: the README and the issue tracker are on GitHub,
* and the rustdoc workspace is its own surface. The index now opens on the four
* reading paths, so the ways in print where every other external destination
* prints: the appendix, as a compact list of a destination, its arrow and its
* sentence. Nothing is dropped - the three ids, labels, notes and destinations
* are the ones the cards printed - and the panel comes first in the appendix
* because a reader who has finished the paths is the reader leaving the manual.
*/
var BuildOutside = (T) => ({
	Id: "outside",
	Heading: T("common.docs.outside.heading", { defaultValue: "Outside the manual" }),
	Lede: T("common.docs.outside.intro", { defaultValue: "Three destinations the manual links but does not contain: the workspace README, the issue tracker, and the generated rustdoc workspace." }),
	Kind: "outside",
	Rows: [
		Row("start-readme", T("common.docs.gettingStarted.title", { defaultValue: "Get Started in Minutes" }), "https://github.com/CodeEditorLand/Land#readme", T("common.docs.gettingStarted.description", { defaultValue: "The README walks you through installation, first build, and the sixteen-element architecture. No prior Rust or Tauri knowledge required." }), true),
		Row("start-issues", T("common.docs.issueTracker.title", { defaultValue: "Report a Bug or Request a Feature" }), "https://github.com/CodeEditorLand/Land/issues", T("common.docs.issueTracker.description", { defaultValue: "Open an issue on GitHub. The team monitors daily and labels good-first-issue tasks for new contributors." }), true),
		Row("start-rust", T("common.docs.rustApi.title", { defaultValue: "Rust API Reference" }), "/Doc/Rust", T("common.docs.rustApi.description", { defaultValue: "Browse generated rustdoc output for Mountain, Echo, Air, and 7 more Rust crates." }))
	]
});
/**
* The one word each closing chapter counts its own set in, and the key that
* word is read from. Copy goes through `T` here as it does everywhere else in
* this module.
*
* `outside` and `deployments` share `DESTINATIONS` because they print the same
* kind of thing - somewhere to go - while `architecture` counts its badge strip
* (the sixteen elements) and `backend` counts its four services.
*/
var AppendixNoun = {
	outside: {
		Key: "appendix.count.destinations",
		Default: "DESTINATIONS"
	},
	architecture: {
		Key: "appendix.count.elements",
		Default: "ELEMENTS"
	},
	backend: {
		Key: "appendix.count.services",
		Default: "SERVICES"
	},
	deployments: {
		Key: "appendix.count.destinations",
		Default: "DESTINATIONS"
	}
};
/**
* An appendix as a CHAPTER - the kicker the band prints over its heading.
*
* The index has fourteen chapters: four reading paths' opening chapter, ten
* section grids, and the four artifacts that close it. Thirteen of them opened
* on a counted line; the four closing ones opened on a bare `h2` at the body
* tier, so the page's last four chapters read as an afterthought to the ten
* above them. The band is the same grammar everywhere, and this is the figure
* that lets the closing four join it.
*
* The count is the artifact's OWN set: the rows for three kinds, and the badge
* strip for the architecture panel - which prints sixteen elements beside a
* single link out, so counting its rows would state `01` over sixteen.
*/
var Chapter = (Appendix, T) => {
	const Noun = AppendixNoun[Appendix.Kind];
	const Count = Appendix.Kind === "architecture" ? Appendix.Index?.length ?? 0 : Appendix.Rows.length;
	const Label = Appendix.Id.toUpperCase();
	const Word = T(Noun.Key, { defaultValue: Noun.Default });
	return {
		...Appendix,
		Kicker: `/${Label}\u2001${Padded(Count)}\u2001${Word}`
	};
};
/**
* The closing artifacts: the architecture summary, the backend workers and the
* live deployments. Every row below existed on the page before this module did
* - the hrefs, labels and descriptions are the page's own, moved into data.
*/
var BuildAppendices = (T, Entries) => {
	const Workers = [
		{
			Id: "worker-auth",
			Label: "Auth",
			Href: "https://codeeditorland-auth.playform.workers.dev",
			Note: T("common.docs.workers.auth", { defaultValue: "OAuth 2.0, JWT session tokens, and Auth0 integration" })
		},
		{
			Id: "worker-download",
			Label: "Download",
			Href: "https://codeeditorland-download.playform.workers.dev",
			Note: T("common.docs.workers.download", { defaultValue: "Binary distribution, release metadata, and update checks" })
		},
		{
			Id: "worker-status",
			Label: "Status",
			Href: "https://codeeditorland-status.playform.workers.dev",
			Note: T("common.docs.workers.status", { defaultValue: "Health checks and uptime monitoring" })
		},
		{
			Id: "worker-analytics",
			Label: "Analytics",
			Href: "https://codeeditorland-analytics.playform.workers.dev",
			Note: T("common.docs.workers.analytics", { defaultValue: "Privacy-first usage telemetry routed through Cloudflare Analytics Engine" })
		}
	].map((Worker) => Row(Worker.Id, Worker.Label, Worker.Href, Worker.Note, true));
	const Deployment = [
		{
			Id: "deployment-website",
			Label: T("common.docs.deployments.website", { defaultValue: "editor.land" }),
			Href: "/",
			Note: T("common.docs.deployments.website.description", { defaultValue: "Marketing website (Cloudflare Pages)" }),
			Blank: true
		},
		{
			Id: "deployment-status",
			Label: T("common.docs.deployments.status", { defaultValue: "Status" }),
			Href: "https://Status.editor.land",
			Note: T("common.docs.deployments.status.description", { defaultValue: "Uptime dashboard (Cloudflare Pages)" }),
			Blank: true
		},
		{
			Id: "deployment-rust-mountain",
			Label: T("common.docs.deployments.rustMountain", { defaultValue: "Rust API: Mountain" }),
			Href: "https://Rust.Documentation.Mountain.editor.land",
			Note: T("common.docs.deployments.rustMountain.description", { defaultValue: "rustdoc for Mountain, Echo, Common, Air, SideCar" }),
			Blank: true
		},
		{
			Id: "deployment-rust-rest",
			Label: T("common.docs.deployments.rustRest", { defaultValue: "Rust API: Rest" }),
			Href: "https://Rust.Documentation.Rest.editor.land",
			Note: T("common.docs.deployments.rustRest.description", { defaultValue: "rustdoc for OXC-powered TypeScript compiler" }),
			Blank: true
		},
		{
			Id: "deployment-rust-maintain",
			Label: T("common.docs.deployments.rustMaintain", { defaultValue: "Rust API: Maintain" }),
			Href: "https://Rust.Documentation.Maintain.editor.land",
			Note: T("common.docs.deployments.rustMaintain.description", { defaultValue: "rustdoc for build orchestrator" }),
			Blank: true
		},
		{
			Id: "deployment-rust-common",
			Label: T("common.docs.deployments.rustCommon", { defaultValue: "Rust API: Common" }),
			Href: "https://Rust.Documentation.Common.editor.land",
			Note: T("common.docs.deployments.rustCommon.description", { defaultValue: "rustdoc for abstract traits and DTOs" }),
			Blank: true
		},
		{
			Id: "deployment-rust-echo",
			Label: T("common.docs.deployments.rustEcho", { defaultValue: "Rust API: Echo" }),
			Href: "https://Rust.Documentation.Echo.editor.land",
			Note: T("common.docs.deployments.rustEcho.description", { defaultValue: "rustdoc for work-stealing scheduler" }),
			Blank: true
		},
		{
			Id: "deployment-rust-air",
			Label: T("common.docs.deployments.rustAir", { defaultValue: "Rust API: Air" }),
			Href: "https://Rust.Documentation.Air.editor.land",
			Note: T("common.docs.deployments.rustAir.description", { defaultValue: "rustdoc for background daemon" }),
			Blank: true
		},
		{
			Id: "deployment-rust-sidecar",
			Label: T("common.docs.deployments.rustSideCar", { defaultValue: "Rust API: SideCar" }),
			Href: "https://Rust.Documentation.SideCar.editor.land",
			Note: T("common.docs.deployments.rustSideCar.description", { defaultValue: "rustdoc for Node.js binary distribution" }),
			Blank: true
		},
		{
			Id: "deployment-rust-land",
			Label: T("common.docs.deployments.rustLand", { defaultValue: "Rust API: Land (Workspace)" }),
			Href: "https://Rust.Documentation.Land.editor.land",
			Note: T("common.docs.deployments.rustLand.description", { defaultValue: "rustdoc for the top-level workspace" }),
			Blank: true
		},
		{
			Id: "deployment-knowledge",
			Label: T("common.docs.deployments.knowledge", { defaultValue: "Knowledge Base" }),
			Href: "https://Knowledge.editor.land",
			Note: T("common.docs.deployments.knowledge.description", { defaultValue: "Architecture knowledge graph (Cloudflare Pages)" }),
			Blank: true
		},
		{
			Id: "deployment-rust-interactive",
			Label: T("common.docs.deployments.rustInteractive", { defaultValue: "Rust API (Interactive)" }),
			Href: "/Doc/Rust",
			Note: T("common.docs.deployments.rustInteractive.description", { defaultValue: "Browse all rustdoc sites with embedded iframes" })
		}
	].map((Entry) => Row(Entry.Id, Entry.Label, Entry.Href, Entry.Note, Entry.Blank ?? false));
	return [
		BuildOutside(T),
		{
			Id: "architecture",
			Heading: T("common.docs.architecture.heading", { defaultValue: "How Land Replaces VS Code's Electron Stack" }),
			Lede: T("common.docs.architecture.intro", { defaultValue: "VS Code runs on Electron: a Chromium browser, a Node.js runtime, and an extension-host model. Land replaces those pieces with independent elements while preserving the VS Code extension API as the compatibility target. Browse individual elements in the Element section above, or explore the workspace on GitHub." }),
			Kind: "architecture",
			Index: Element.map((Name) => ({
				label: Name,
				href: Entries.some((Entry) => Entry.id === Name.toLowerCase()) ? `/Doc/${Name.toLowerCase()}` : `/Element/${Name.toLowerCase()}`
			})),
			Rows: [Row("architecture-repositories", T("common.docs.repositories.viewAll", { defaultValue: "View all repositories" }), "https://github.com/CodeEditorLand", void 0, true)]
		},
		{
			Id: "backend",
			Heading: T("common.docs.workers.heading", { defaultValue: "Backend Services" }),
			Lede: T("common.docs.workers.intro", { defaultValue: "Four Cloudflare Workers power the Land backend infrastructure:" }),
			Kind: "backend",
			Rows: Workers
		},
		{
			Id: "deployments",
			Heading: T("common.docs.deployments.heading", { defaultValue: "Live Deployments" }),
			Lede: T("common.docs.deployments.intro", { defaultValue: "Public website and documentation surfaces are deployed separately from the local editor runtime:" }),
			Kind: "deployments",
			Rows: Deployment
		}
	].map((Appendix) => Chapter(Appendix, T));
};
/**
* The closing archive: one row per section, in the order the grid prints them.
*
* The marker column carries the section's size and the title is the section's
* name, so the row reads `12␁PAGES   Elements` and jumps to the grid it counts.
* The figure is padded to two digits (`Padded`), the register's own step: the
* column then aligns down the list, and the archive prints the number in the
* same form as the chapter kicker above it (`/ELEMENTS␁16␁PAGES`).
* The header's count is composed from the same array - `10 SECTIONS` - so the
* number at the far end can never disagree with the ten rows under it; the
* block would derive the length on its own, and the word is what makes a bare
* `10` mean something.
*
* U+2001 is the only separator in a compact label string, so the count and the
* marker use it and never a centre dot.
*/
var BuildArchive = (Sections, T) => {
	const Pages = T("archive.pages", { defaultValue: "PAGES" });
	const SectionsWord = T("archive.sections", { defaultValue: "SECTIONS" });
	return {
		index: "ARCHIVE_01",
		heading: T("archive.heading", { defaultValue: "Documentation archive" }),
		count: `${Sections.length}\u2001${SectionsWord}`,
		entries: Sections.map((Section) => ({
			title: Section.Heading,
			href: `#${Section.Id}`,
			marker: `${Padded(Section.Rows.length)}\u2001${Pages}`
		}))
	};
};
/**
* The whole index: the three ways in, the ten sections in `SectionOrder`, then
* the three closing artifacts and the archive that maps them.
*
* A section that no entry declares is dropped rather than rendered empty -
* `Telemetry` is in `SectionOrder` but the four telemetry pages carry
* `section: Development`, so its section must not appear as a heading with no
* cards under it.
*/
var BuildDocIndex = (Entries, T) => {
	const BySection = /* @__PURE__ */ new Map();
	for (const Entry of Entries) {
		const Section = Entry.data.section ?? "Other";
		if (!BySection.has(Section)) BySection.set(Section, []);
		BySection.get(Section).push(Entry);
	}
	const Sections = SectionOrder.filter((Section) => BySection.has(Section)).map((Section) => ({
		Id: Slugify(Section),
		Heading: Section,
		Rows: ToCards(BySection.get(Section))
	}));
	return {
		Entrance: BuildEntrance(Entries),
		Readings: BuildReadings(Entries),
		Paths: BuildPaths(Entries, T),
		Sections,
		Appendices: BuildAppendices(T, Entries),
		Archive: BuildArchive(Sections, T)
	};
};
// Source/pages/Doc.astro
var Doc_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Doc,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Doc = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Doc;
	const T = GetI18n();
	const DocEntries = (await getCollection("doc")).sort((A, B) => A.data.order - B.data.order);
	const SidebarSections = BuildDocSidebar(DocEntries);
	const Index = BuildDocIndex(DocEntries, T);
	const PageTitle = T("common.docs.pageTitle", { defaultValue: "Documentation" });
	const LeadHeading = T("lead.heading", {
		ns: "doc",
		defaultValue: "The manual"
	});
	const IndexStrip = BuildDocStrip({
		Layer: PageTitle,
		Source: "DOC COLLECTION",
		Extras: [{
			Label: T("strip.pages", {
				ns: "doc",
				defaultValue: "PAGES:"
			}),
			Value: String(DocEntries.length)
		}, {
			Label: T("strip.sections", {
				ns: "doc",
				defaultValue: "SECTIONS:"
			}),
			Value: String(Index.Sections.length)
		}]
	}, T);
	const MetaTitle = T("meta.docs.title", { defaultValue: "Documentation | Code Editor Land" });
	const MetaDescription = T("meta.docs.description", { defaultValue: "Browse the Code Editor Land documentation, architecture guides, and developer resources." });
	const PageStandfirst = T("common.docs.pageSubtitle", { defaultValue: "The manual's landing: the entrance to open first and the five readings every page is filed under, then four reading paths by task, then every page the collection carries, filed by section in the order the sidebar walks it, then the artifacts that close it - the ways out, the architecture, the backend services and the live deployments. Each card is one page with its own description, the article behind it names the file its code blocks were set from, and the strip under this sentence prints the layer, the source and the counts." });
	const Contents = {
		Label: T("article.toc", {
			ns: "doc",
			defaultValue: "On this page"
		}),
		Items: [
			{
				Label: LeadHeading,
				Href: "#manual"
			},
			...Index.Paths.map((Path) => ({
				Label: Path.Name,
				Href: `#${Path.Id}`
			})),
			...Index.Sections.map((Section) => ({
				Label: Section.Heading,
				Href: `#${Section.Id}`
			})),
			...Index.Appendices.map((Appendix) => ({
				Label: Appendix.Heading,
				Href: `#${Appendix.Id}`
			}))
		]
	};
	const Home = T("common.breadcrumb.home", { defaultValue: "Home" });
	const BackToTop = T("common.button.backToTop", { defaultValue: "Back to top" });
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "DocLayout", $$DocLayout, {
			"sections": SidebarSections,
			"mobile": false,
			"contents": Contents
		}, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "DocArticle", $$DocArticle, {
			"title": PageTitle,
			"standfirst": PageStandfirst,
			"strip": IndexStrip,
			"crumbs": [{
				label: Home,
				href: "/"
			}, { label: PageTitle }],
			"measure": false
		}, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "DocLead", $$DocLead, {
			"entrance": Index.Entrance,
			"readings": Index.Readings
		})}

			${renderComponent($$result, "PathSet", $$PathSet, { "paths": Index.Paths })}

			${Index.Sections.map((Section) => renderTemplate`${renderComponent($$result, "DocIndex", $$DocIndex, { "section": Section })}`)}${Index.Appendices.map((Appendix) => renderTemplate`${renderComponent($$result, "DocAppendix", $$DocAppendix, { "appendix": Appendix })}`)}${maybeRenderHead($$result)}<div class="doc-archive">
				${renderComponent($$result, "RecordArchive", $$RecordArchive, {
			"entries": Index.Archive.entries,
			"index": Index.Archive.index,
			"heading": Index.Archive.heading,
			"count": Index.Archive.count
		})}
			</div>

			<p class="doc-index__back">
				<a href="#top">
					${BackToTop}
					<span aria-hidden="true"> ↑</span>
				</a>
			</p>
		` })}
	` })}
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
}, "/Source/pages/Doc.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Doc.astro";
var $$url = "/Doc";
// \0virtual:astro:page:Source/pages/Doc@_@astro
var page = () => Doc_exports;
export { page };

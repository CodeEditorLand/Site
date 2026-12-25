import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$DocArticle } from "./DocArticle_j6Q9xBQ0.mjs";
import { t as $$RustViewer } from "./RustViewer_D8lfDJLg.mjs";
import { Bt as TargetOf, Et as Padded, K as GetI18n, Kt as createAstro, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellPanes } from "./ShellPanes_BPJ1MnU3.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { t as $$ShellRow } from "./ShellRow_BWXxn-IG.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { t as BuildDocStrip } from "./BuildDocStrip_CxvQ5LLQ.mjs";
import { t as LinkMentions } from "./CodeMentions_BfiOoN04.mjs";
// Source/Component/Doc/Rust/Data.ts
/** The nine rustdoc sites, in tab order. */
var RustCrates = [
	{
		Id: "Mountain",
		Label: "Mountain",
		Url: "https://Rust.Documentation.Mountain.editor.land",
		Description: "Native Rust/Tauri backend: window management, file system, process lifecycle, gRPC server"
	},
	{
		Id: "Common",
		Label: "Common",
		Url: "https://Rust.Documentation.Common.editor.land",
		Description: "Shared traits, DTOs, configuration helpers, and cross-element contracts"
	},
	{
		Id: "Echo",
		Label: "Echo",
		Url: "https://Rust.Documentation.Echo.editor.land",
		Description: "Lock-free work-stealing scheduler built on crossbeam-deque"
	},
	{
		Id: "Air",
		Label: "Air",
		Url: "https://Rust.Documentation.Air.editor.land",
		Description: "Background services for updates, downloads, integrity checks, authentication, and indexing"
	},
	{
		Id: "SideCar",
		Label: "SideCar",
		Url: "https://Rust.Documentation.SideCar.editor.land",
		Description: "Node.js binary distribution compiled per target triple"
	},
	{
		Id: "Mist",
		Label: "Mist",
		Url: "https://Rust.Documentation.Mist.editor.land",
		Description: "Embedded DNS resolver for local-first hostname resolution"
	},
	{
		Id: "Rest",
		Label: "Rest",
		Url: "https://Rust.Documentation.Rest.editor.land",
		Description: "OXC-based TypeScript transform work for the output pipeline"
	},
	{
		Id: "Maintain",
		Label: "Maintain",
		Url: "https://Rust.Documentation.Maintain.editor.land",
		Description: "Build orchestrator, configuration, and release profile tooling"
	},
	{
		Id: "Land",
		Label: "Land",
		Url: "https://Rust.Documentation.Land.editor.land",
		Description: "Top-level workspace that ties the Rust element crates together"
	}
];
// Source/Content/Layout/Rust.ts
/** Resolve the surface's copy through the page's translator. */
var RustWorkspace = (T) => ({
	railLabel: T("layout.rust.rail", { defaultValue: "CRATES" }),
	railFoot: {
		label: T("layout.rust.railFoot", { defaultValue: "THE MANUAL" }),
		href: "/Doc"
	},
	frame: {
		mark: "# FRAME_01",
		label: T("layout.rust.frame.label", { defaultValue: "FRAME" })
	},
	reference: {
		mark: "# REFERENCE_01",
		label: T("layout.rust.reference.label", { defaultValue: "WHAT THE FRAME IS" }),
		statement: T("layout.rust.reference.statement", { defaultValue: "The frame is generated rustdoc output, served from each crate's own documentation host and framed here unchanged. It is not a summary this site wrote, and not styled by this site." }),
		source: T("layout.rust.reference.source", { defaultValue: "SOURCE: SOURCE/COMPONENT/DOC/RUST/DATA.TS" })
	},
	partial: {
		statement: T("layout.rust.partial.statement", { defaultValue: "The frame carries no as-of date: the rustdoc build does not record when it was generated, so the page cannot say how current it is." }),
		cause: T("layout.rust.partial.cause", { defaultValue: "AS OF is UNAVAILABLE rather than today's date. A date the page invented would be the one figure on this surface with no source." }),
		next: {
			label: T("layout.rust.partial.next", { defaultValue: "READ THE CRATE SOURCE" }),
			href: "https://github.com/CodeEditorLand"
		}
	},
	empty: {
		statement: T("layout.rust.empty.statement", { defaultValue: "A crate the workspace names whose documentation host is not published prints a statement in the rail, not a dead link." }),
		cause: T("layout.rust.empty.cause", { defaultValue: "A rail row is either a destination or a statement: ShellRailRow renders a span when the row has no href, so an unpublished crate is named where it stands and is not offered as somewhere to go." }),
		next: {
			label: T("layout.rust.empty.next", { defaultValue: "OPEN THE MANUAL" }),
			href: "/Doc"
		}
	}
});
// Source/pages/Doc/Rust.astro
var Rust_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Rust,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Rust = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Rust;
	const T = GetI18n();
	const MetaTitle = T("meta.docs.rust.title", { defaultValue: "Rust API Documentation | Code Editor Land" });
	const MetaDescription = T("meta.docs.rust.description", { defaultValue: "Browse the generated Rust API documentation for Land's core crates." });
	const Heading = T("rust.heading", {
		ns: "doc",
		defaultValue: "Rust API Documentation"
	});
	const Standfirst = "Generated <code>rustdoc</code> output for Land's Rust crates. The rail indexes every crate and opens it in its own tab; the tabs above the frame switch which one the frame shows.";
	const Home = T("common.breadcrumb.home", { defaultValue: "Home" });
	const Documentation = T("common.docs.pageTitle", { defaultValue: "Documentation" });
	const Crumb = T("rust.crumb", {
		ns: "doc",
		defaultValue: "Rust API"
	});
	const PageStrip = BuildDocStrip({
		Layer: Crumb,
		Source: "RUSTDOC"
	}, T);
	const Surface = RustWorkspace(T);
	const CrateRail = RustCrates.map((Crate, Position) => ({
		mark: Padded(Position + 1),
		label: Crate.Label.toUpperCase(),
		note: Crate.Description,
		meta: TargetOf(Crate.Url) === "blank" ? "↗" : "→",
		href: Crate.Url
	}));
	const Gaps = [{
		kind: "partial",
		index: "GAP / 01",
		statement: Surface.partial.statement,
		cause: Surface.partial.cause,
		next: Surface.partial.next,
		rows: [
			{
				key: "SOURCE:",
				value: "RUSTDOC"
			},
			{
				key: "AS OF:",
				value: "UNAVAILABLE"
			},
			{
				key: "CRATES:",
				value: String(RustCrates.length)
			}
		],
		note: "SOURCE: THE BUILD RECORDS NO RUSTDOC DATE"
	}, {
		kind: "empty",
		index: "GAP / 02",
		statement: Surface.empty.statement,
		cause: Surface.empty.cause,
		next: Surface.empty.next,
		note: "SOURCE: REGISTER POLICY"
	}];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# WORKSPACE_05",
			"label": "THE RUST API",
			"class": "doc-rust-workspace"
		}, {
			"default": ($$result) => renderTemplate`
		

		${maybeRenderHead($$result)}<div class="doc-rust">
			${renderComponent($$result, "DocArticle", $$DocArticle, {
				"title": Heading,
				"standfirstHtml": LinkMentions(Standfirst),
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
					{ label: Crumb }
				],
				"measure": false
			}, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "ShellPanes", $$ShellPanes, {
				"layout": "stack",
				"class": "doc-rust__instrument",
				"primary": {
					mark: Surface.frame.mark,
					label: Surface.frame.label,
					meta: "RUSTDOC"
				},
				"secondary": {
					mark: Surface.reference.mark,
					label: Surface.reference.label,
					meta: `${Padded(Gaps.length)}\u2001GAPS`
				}
			}, {
				"primary": ($$result) => renderTemplate`<div>
						${renderComponent($$result, "RustViewer", $$RustViewer, {
					"crates": RustCrates,
					"label": T("rust.viewer.label", {
						ns: "doc",
						defaultValue: "Rust crate group"
					}),
					"title": T("rust.viewer.title", {
						ns: "doc",
						defaultValue: "Rust API Documentation"
					})
				})}
					</div>`,
				"secondary": ($$result) => renderTemplate`<div>
						<p class="doc-rust__contract">
							${Surface.reference.statement}
						</p>
						<p class="doc-rust__contract-source">
							${Surface.reference.source}
						</p>

						${renderComponent($$result, "ShellRow", $$ShellRow, {
					"tracks": 2,
					"floor": "record"
				}, { "default": ($$result) => renderTemplate`${Gaps.map((Gap) => renderTemplate`${renderComponent($$result, "ShellState", $$ShellState, { ...Gap })}`)}` })}
					</div>`
			})}

				<p class="doc-rust__back">
					<a href="/Doc">
						${Documentation}
						${" "}
						<span aria-hidden="true">←</span>
					</a>
				</p>
			` })}
		</div>
	`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": Surface.railLabel,
				"count": RustCrates.length,
				"items": CrateRail,
				"current": "page",
				"foot": Surface.railFoot
			})}`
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
}, "/Source/pages/Doc/Rust.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Doc/Rust.astro";
var $$url = "/Doc/Rust";
// \0virtual:astro:page:Source/pages/Doc/Rust@_@astro
var page = () => Rust_exports;
export { page };

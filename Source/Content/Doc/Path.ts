/**
 * Path - the four readings the documentation index offers, by task.
 *
 * ─── WHY THIS EXISTS ──────────────────────────────────────────────────────
 * The index is a wall of eighty-one cards filed in ten sections. A reader who
 * arrives knowing what they want to DO - build it, understand it, develop
 * against it, look a fact up - has no route: the sections are a filing system,
 * and the three cards that used to open the page pointed at GitHub rather than
 * into the manual. A path is that route: a task, one sentence stating what the
 * path is for, and the pages a reader walks in order.
 *
 * ─── THE STEPS ARE IDS, NOT LINKS ─────────────────────────────────────────
 * A step names a collection id and the one clause that says why it is on the
 * path. It does not carry a title or an href: those belong to the entry, and a
 * second copy here would drift the moment a page is renamed. `BuildDocIndex`
 * resolves each id against the collection it was handed and throws on an id the
 * collection does not file - a path that quietly dropped a step would print a
 * route nobody authored, which is the same defect `Content/Record/Process.ts`
 * refuses.
 *
 * ─── THE ORDER IS THE READING ORDER ───────────────────────────────────────
 * Nothing sorts these. `installation` is first because the requirements come
 * before the build, not because it has a lower `order` - and the two are not the
 * same fact. The same page may appear on two paths (`api-reference` is the
 * integrate protocol AND a reference shelf entry); that is a page serving two
 * readings, not a duplicate.
 *
 * ─── THE CLAUSES ARE GROUNDED IN THE PAGES THEY NAME ──────────────────────
 * Each clause is a compression of the entry's own `description`, not a new
 * claim: `build-matrix` says "Every build configuration variant, environment
 * variable", so the clause says "every build variant and the environment it
 * reads". Where a page states a limit, the clause keeps the limit.
 */
import type { DocTranslate } from "../../Component/Doc/Type.js";

/** One step of a path: the page, and the one clause saying why it is here. */
export interface DocPathStepSource {
	/** The collection id of the page. Resolved to its title and route. */
	readonly Id: string;

	/** One clause, printed under the page's own title. */
	readonly Line: string;
}

/** One reading path: a task, its sentence, and the pages it walks. */
export interface DocPathSource {
	/** The anchor id, e.g. `path-start`. Never a section's slug. */
	readonly Id: string;

	/** The record marker, printed verbatim: `# PATH_01`. */
	readonly Mark: string;

	/** The task's name. The path's `h3`. */
	readonly Name: string;

	/** One sentence: what this path is for, and where it ends. */
	readonly Note: string;

	/** The pages, in reading order. */
	readonly Steps: readonly DocPathStepSource[];
}

/**
 * The four paths, in the order the page prints them.
 *
 * The ids are `path-` prefixed because a section may be named `Start`, and
 * `Slugify("Start")` is already `start` on the section grid below - two anchors
 * of one name would make the page's own contents link the wrong block.
 */
export const DocPaths = (T: DocTranslate): readonly DocPathSource[] => [
	{
		Id: "path-start",

		Mark: "# PATH_01",

		Name: T("path.start.name", {
			ns: "doc",
			defaultValue: "Start and build",
		}),

		Note: T("path.start.note", {
			ns: "doc",
			defaultValue:
				"From a first checkout to a running editor: the requirements, the two-step build, and what to do when a step does not produce the result it promises.",
		}),

		Steps: [
			{
				Id: "installation",

				Line: T("path.start.installation", {
					ns: "doc",
					defaultValue:
						"system requirements, submodules, build profiles and the signed artifact path",
				}),
			},
			{
				Id: "quickstart",

				Line: T("path.start.quickstart", {
					ns: "doc",
					defaultValue:
						"the two-step build flow, condensed for a reader who has built it before",
				}),
			},
			{
				Id: "getting-started",

				Line: T("path.start.gettingStarted", {
					ns: "doc",
					defaultValue:
						"the same build walked step by step, with the checkpoints to expect",
				}),
			},
			{
				Id: "reactor-build",

				Line: T("path.start.reactorBuild", {
					ns: "doc",
					defaultValue:
						"selecting the opt-in Reactor/Proactor cores through flavors, features and generated -reactor profiles, with the separate cache switch",
				}),
			},
			{
				Id: "troubleshooting",

				Line: T("path.start.troubleshooting", {
					ns: "doc",
					defaultValue:
						"the build, startup and runtime failures, and what resolves them",
				}),
			},
		],
	},

	{
		Id: "path-understand",

		Mark: "# PATH_02",

		Name: T("path.understand.name", {
			ns: "doc",
			defaultValue: "Understand the system",
		}),

		Note: T("path.understand.note", {
			ns: "doc",
			defaultValue:
				"What Land is, how the elements divide the work, and where each part lives in the tree. The element records themselves are filed under Elements, in the directory below.",
		}),

		Steps: [
			{
				Id: "introduction",

				Line: T("path.understand.introduction", {
					ns: "doc",
					defaultValue:
						"what Land is, what works today, and what is not yet complete",
				}),
			},
			{
				Id: "architecture",

				Line: T("path.understand.architecture", {
					ns: "doc",
					defaultValue:
						"the process model and how the components divide the work",
				}),
			},
			{
				Id: "substrate",

				Line: T("path.understand.substrate", {
					ns: "doc",
					defaultValue:
						"the shared domain-neutral Rust crates every Element builds on, and how Reactor, Eliminate and Store relate",
				}),
			},
			{
				Id: "reactor",

				Line: T("path.understand.reactor", {
					ns: "doc",
					defaultValue:
						"the opt-in Reactor state-ownership and Proactor completion-driven cores, the gates that compile them, and their limits",
				}),
			},
			{
				Id: "project-structure",

				Line: T("path.understand.projectStructure", {
					ns: "doc",
					defaultValue:
						"the Element monorepo, each element's role, and the rules that hold it",
				}),
			},
			{
				Id: "exchange",

				Line: T("path.understand.exchange", {
					ns: "doc",
					defaultValue:
						"the Element-agnostic construction and export plane that projects declared capabilities into a shared catalog",
				}),
			},
			{
				Id: "water",

				Line: T("path.understand.water", {
					ns: "doc",
					defaultValue:
						"the VS Code parity ledger and probe that reconciles declared surfaces, generated tiles and a live run",
				}),
			},
			{
				Id: "workflow-overview",

				Line: T("path.understand.workflowOverview", {
					ns: "doc",
					defaultValue:
						"the operations that cross element boundaries, from startup to SCM",
				}),
			},
		],
	},

	{
		Id: "path-develop",

		Mark: "# PATH_03",

		Name: T("path.develop.name", {
			ns: "doc",
			defaultValue: "Develop and integrate",
		}),

		Note: T("path.develop.note", {
			ns: "doc",
			defaultValue:
				"The contribution path, the extension surface, the dependency rules, and the protocols one component speaks to reach another.",
		}),

		Steps: [
			{
				Id: "contributing",

				Line: T("path.develop.contributing", {
					ns: "doc",
					defaultValue:
						"bug reports, pull requests, documentation and compatibility reports",
				}),
			},
			{
				Id: "extension-development",

				Line: T("path.develop.extensionDevelopment", {
					ns: "doc",
					defaultValue:
						"how a VS Code extension runs here, and how to report what it hits",
				}),
			},
			{
				Id: "dependency-management",

				Line: T("path.develop.dependencyManagement", {
					ns: "doc",
					defaultValue:
						"pnpm and Cargo versions, patches and submodule pins",
				}),
			},
			{
				Id: "api-reference",

				Line: T("path.develop.apiReference", {
					ns: "doc",
					defaultValue:
						"the gRPC, Tauri IPC and Spine protocols between components",
				}),
			},
		],
	},

	{
		Id: "path-reference",

		Mark: "# PATH_04",

		Name: T("path.reference.name", {
			ns: "doc",
			defaultValue: "Look a fact up",
		}),

		Note: T("path.reference.note", {
			ns: "doc",
			defaultValue:
				"The reference shelf: what the editor writes to disk, which build variants exist, and which extension API surfaces are implemented.",
		}),

		Steps: [
			{
				Id: "filesystem-footprint",

				Line: T("path.reference.filesystemFootprint", {
					ns: "doc",
					defaultValue:
						"every location the editor reads or writes, and the code that produces it",
				}),
			},
			{
				Id: "build-matrix",

				Line: T("path.reference.buildMatrix", {
					ns: "doc",
					defaultValue:
						"every build variant and the environment it reads",
				}),
			},
			{
				Id: "vscode-api-coverage",

				Line: T("path.reference.vscodeApiCoverage", {
					ns: "doc",
					defaultValue:
						"every vscode.* surface and which element implements it",
				}),
			},
			{
				Id: "low-level-shim",

				Line: T("path.reference.lowLevelShim", {
					ns: "doc",
					defaultValue: "the runtime-layer hooks beneath the API",
				}),
			},
		],
	},
];

/** The chapter's own register: `# PATHS␁04`, printed on the band's kicker. */
export const PathRegister = "PATHS";

/**
 * The route registry - the site's route set, in one file.
 *
 * ─── WHAT THIS IS ─────────────────────────────────────────────────────────
 * Every page entry under `Source/pages` is listed here once, with the four
 * facts a route audit needs and cannot get from a directory listing:
 *
 *   Path      the canonical path the build emits (PascalCase, no trailing slash)
 *   File      the page entry, relative to `Source/pages`
 *   Kind      `page` (one built path), `collection` (a template that expands to
 *             one built path per content entry), `dispatch` (a rewrite target)
 *   Canonical whether the path takes part in PascalCase variant generation
 *             (`Map.ts` derives `CanonicalPath` from this flag, so the set has
 *             one definition instead of two)
 *   Baseline  whether the path existed at `57c16c23f`, the fidelity baseline.
 *             These are the 37 routes the behaviour checklist covers.
 *   Heading   the component that prints the page's one `h1`, or `null` when the
 *             route is a trampoline that is never read as a page
 *   Purpose   on a `/Contact` route, what the route is for, who should be sent
 *             there and the label a link to it carries (`Library/Contact/
 *             Purpose.ts`). Absent on every other route, and required on those:
 *             a contact route's meaning is not in its file name, so a page that
 *             linked one by slug alone sent readers to the wrong form
 *   Card      the programme card on the website board that owns the page body
 *             (the frame, the head and this registry are card 12's)
 *
 * ─── WHY IT EXISTS ────────────────────────────────────────────────────────
 * The audit card must enumerate the site without grepping the filesystem, and
 * two readers must agree about what a canonical path is: `Map.ts` (redirects,
 * variants, the dispatch page) and `Layout/Base.astro` (the canonical URL and
 * the OpenGraph image a page advertises). Before this file the canonical set was
 * hand-maintained in `Map.ts` and drifted: `/Motion` and `/Specimen` were added
 * to it by the cards that built those pages, and `/Compare`, `/Contents`,
 * `/Glossary` and `/Status` were not.
 *
 * ─── THE RULE ─────────────────────────────────────────────────────────────
 * A new page file is added here in the same change that adds it under
 * `Source/pages`. A path that is not in this registry is not a route the site
 * claims, and `Base.astro` treats it as unknown (the canonical URL falls back to
 * the request URL and the OpenGraph image to the section's).
 *
 * Collections are listed once, not expanded: `Source/Content/doc` and
 * `Source/Content/blog` are the sources of truth for their own slugs, and a
 * static list of 86 built paths would be a second copy of the content tree.
 */

/**
 * The purpose table is the contact library's, and it is read here rather than
 * restated: one record per `/Contact` route, carrying what the route is for, who
 * should be sent there and the label a link to it carries
 * (`Library/Contact/Purpose.ts`).
 */
import {
	ContactPurposeAt,
	type ContactPurpose,
} from "../../Library/Contact/Purpose.js";

/**
 * The page rhythm's vocabulary - the six shapes a page makes of its movements.
 *
 * Read, never restated: `Component/Record/Rhythm.ts` owns the six names, what
 * each one is for and the movements it is made of. This registry carries only
 * the declaration - which rhythm a route reads as - and the guard below refuses
 * a route that declares none.
 */
import { IsRhythm, type PageRhythm } from "../../Component/Record/Rhythm.js";

/**
 * The lab switch: whether this build carries the exploratory surfaces. The
 * decision and the route list live in `Function/Configuration/Lab.mjs`; this
 * file reads the answer once, below, and every derived table inherits it.
 */
import { Lab, LabRoute } from "../Configuration/Lab.mjs";

/** What kind of built path a page entry produces. */
export type RouteKind = "page" | "collection" | "dispatch";

/** One route, with the facts an audit needs. */
export interface RouteEntry {
	/** The canonical path the build emits: PascalCase, no trailing slash. */
	readonly Path: string;

	/** The page entry, relative to `Source/pages`. */
	readonly File: string;

	/** `page` | `collection` | `dispatch`. */
	readonly Kind: RouteKind;

	/** Whether `Map.ts` derives this path into `CanonicalPath`. */
	readonly Canonical: boolean;

	/** Whether the path existed at the fidelity baseline `57c16c23f`. */
	readonly Baseline: boolean;

	/** The component that prints the page's one `h1`, or `null`. */
	readonly Heading: string | null;

	/**
	 * The page rhythm the route reads as (`Component/Record/Rhythm.ts`).
	 *
	 * Required on every route that prints a page, and absent on a `dispatch`
	 * route, which is a rewrite target rather than a reading: a rhythm is a
	 * sequence of movements, and a trampoline has none.
	 *
	 * The declaration is a CHOICE, not a derivation: the registry says which of
	 * the six shapes the page makes, and the page's own bands say how many
	 * movements and which rungs it takes to keep it. `Content/Index/Rhythm.ts`
	 * reads this field back on `/Contents`, so the six rhythms are printed with
	 * the routes that read them, and the count cannot drift from the set.
	 */
	readonly Rhythm?: PageRhythm;

	/** The programme card that owns the page body. */
	readonly Card: string;

	/**
	 * What the route is for, on a `/Contact` route.
	 *
	 * Required on every contact route and absent elsewhere: a page that links one
	 * of these reads its label from here (`Library/Contact/Purpose.ts`), so a
	 * route cannot be reached by slug alone and a link cannot promise a purpose
	 * the form does not serve.
	 */
	readonly Purpose?: ContactPurpose;

	/** For `collection`: the content directory whose entries become paths. */
	readonly Collection?: string;

	/**
	 * Whether this is a lab surface: a page the owner and the agents compose on,
	 * served in development and absent from the production build.
	 *
	 * `Function/Configuration/Lab.mjs` decides, and the `Lab` export below is
	 * where the registry reads that answer. A route marked here is also listed in
	 * that module's `LabRoute`, which is the list the build step removes and the
	 * sitemap filter reads.
	 */
	readonly Lab?: boolean;
}

/**
 * Every route the tree declares, before the build decides which of them it
 * serves. Order is the board's order - home first, then the destinations, then
 * the record, then the account surfaces, then the dispatch target.
 *
 * `Canonical` is true for the hand-listed PascalCase pages only: those are the
 * paths a person types, so they get the full variant set (case, plural, kebab,
 * flat). A collection path gets case-only variants (`GenerateSlugVariants`) to
 * keep the Cloudflare rule count bounded, and `/404` and `/Visit` get none.
 *
 * `Lab` marks an exploratory surface: `/Specimen` prints the document's own parts
 * so the owner and the agents can compose from primitives, and it is served in
 * development and absent from production (`Function/Configuration/Lab.mjs`). The
 * flag is on the entry rather than in a second list, so the route that is removed
 * is the route that says it may be.
 */
const Declared: readonly RouteEntry[] = [
	{
		Path: "/",

		File: "index.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicHeroSection.tsx",

		Card: "2",

		Rhythm: "editorial",
	},

	{
		Path: "/404",

		File: "404.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Record/RecordHero.astro",

		Card: "3",

		Rhythm: "editorial",
	},

	// ─── Destinations ─────────────────────────────────────────────────────
	{
		Path: "/Download",

		File: "Download.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Download/DownloadMasthead.astro",

		Card: "4",

		Rhythm: "operational",
	},

	{
		Path: "/Doc",

		File: "Doc.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Doc/DocArticle.astro",

		Card: "3",

		Rhythm: "editorial",
	},

	{
		Path: "/Doc/[...Slug]",

		File: "Doc/[...Slug].astro",

		Kind: "collection",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Doc/DocArticle.astro",

		Card: "3",

		Rhythm: "editorial",

		Collection: "Source/Content/doc",
	},

	{
		Path: "/Doc/Rust",

		File: "Doc/Rust.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Doc/DocArticle.astro",

		Card: "3",

		Rhythm: "editorial",
	},

	{
		Path: "/Blog",

		File: "Blog.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Blog/BlogIndex.astro",

		Card: "3",

		Rhythm: "editorial",
	},

	{
		Path: "/Blog/[Slug]",

		File: "Blog/[Slug].astro",

		Kind: "collection",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Blog/BlogArticle.astro",

		Card: "3",

		Rhythm: "editorial",

		Collection: "Source/Content/blog",
	},

	{
		Path: "/Portal",

		File: "Portal.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "6",

		Rhythm: "operational",
	},

	{
		Path: "/Dashboard",

		File: "Dashboard.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "6",

		Rhythm: "operational",
	},

	{
		Path: "/Verify",

		File: "Verify.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "6",

		Rhythm: "operational",
	},

	// ─── The record: license, contributing, the legal set ─────────────────
	{
		Path: "/License",

		File: "License.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Reading/ReadingDocument.astro",

		Card: "5",

		Rhythm: "editorial",
	},

	{
		Path: "/Contributing",

		File: "Contributing.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Reading/ReadingDocument.astro",

		Card: "5",

		Rhythm: "editorial",
	},

	{
		Path: "/Legal/Term",

		File: "Legal/Term.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Reading/ReadingDocument.astro",

		Card: "5",

		Rhythm: "editorial",
	},

	{
		Path: "/Legal/Privacy",

		File: "Legal/Privacy.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Reading/ReadingDocument.astro",

		Card: "5",

		Rhythm: "editorial",
	},

	{
		Path: "/Trust",

		File: "Trust.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "reference",
	},

	{
		Path: "/Compatibility",

		File: "Compatibility.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "reference",
	},

	{
		Path: "/Progress",

		File: "Progress.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "evidence",
	},

	// ─── The project and the workbench ───────────────────────────────────
	// Two readings that open the dossier from the other end: what the
	// project is and who makes it (`/About`), and what using the editor is
	// actually like (`/Experience`). Both are reading pages - a rail of
	// their own chapters and a measure - and neither is an audit: nothing
	// on either is checked against a matrix it does not own.
	{
		Path: "/About",

		File: "About.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "editorial",
	},

	{
		Path: "/Experience",

		File: "Experience.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "evidence",
	},

	// ─── The three technical reference surfaces ──────────────────────────
	// One subject each, and they are read in that order: the contract on the
	// seam, the owner on the far side of it, and the call that crosses it.
	// Every one of them is a reading page with a rail of its own chapters and
	// `measure="full"`, because each carries a table that reads across its own
	// columns. They are not an audit - nothing on any of them is checked
	// against a matrix it does not own.
	{
		Path: "/Protocol",

		File: "Protocol.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "reference",
	},

	{
		Path: "/System",

		File: "System.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "reference",
	},

	{
		Path: "/Workflow",

		File: "Workflow.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "operational",
	},

	// ─── The front desk ───────────────────────────────────────────────────
	{
		Path: "/Contact",

		File: "Contact/index.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Contact/ContactPage.astro",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact"),
	},

	{
		Path: "/Contact/Sale",

		File: "Contact/Sale.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Contact/ContactPage.astro",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Sale"),
	},

	{
		Path: "/Contact/Amend",

		File: "Contact/Amend.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Amend"),
	},

	{
		Path: "/Contact/Claim",

		File: "Contact/Claim.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Claim"),
	},

	{
		Path: "/Contact/Deals",

		File: "Contact/Deals.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Deals"),
	},

	{
		Path: "/Contact/Erase",

		File: "Contact/Erase.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Erase"),
	},

	{
		Path: "/Contact/Guard",

		File: "Contact/Guard.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Guard"),
	},

	{
		Path: "/Contact/Hails",

		File: "Contact/Hails.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Hails"),
	},

	{
		Path: "/Contact/Leave",

		File: "Contact/Leave.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Leave"),
	},

	{
		Path: "/Contact/Legal",

		File: "Contact/Legal.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Legal"),
	},

	{
		Path: "/Contact/Lodge",

		File: "Contact/Lodge.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Lodge"),
	},

	{
		Path: "/Contact/Pause",

		File: "Contact/Pause.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Pause"),
	},

	{
		Path: "/Contact/Query",

		File: "Contact/Query.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Query"),
	},

	{
		Path: "/Contact/Reach",

		File: "Contact/Reach.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Reach"),
	},

	{
		Path: "/Contact/Scout",

		File: "Contact/Scout.astro",

		Kind: "page",

		Canonical: false,

		Baseline: true,

		Heading: "Component/Dynamic/DynamicContactForm.tsx",

		Card: "5",

		Rhythm: "operational",

		Purpose: ContactPurposeAt("/Contact/Scout"),
	},

	// ─── The account surfaces ─────────────────────────────────────────────
	{
		Path: "/Account",

		File: "Account/index.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "6",

		Rhythm: "operational",
	},

	{
		Path: "/Account/SignIn",

		File: "Account/SignIn.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Auth/AuthShell.astro",

		Card: "6",

		Rhythm: "operational",
	},

	{
		Path: "/Account/SignUp",

		File: "Account/SignUp.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Auth/AuthShell.astro",

		Card: "6",

		Rhythm: "operational",
	},

	{
		Path: "/Account/ForgotPassword",

		File: "Account/ForgotPassword.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Auth/AuthShell.astro",

		Card: "6",

		Rhythm: "operational",
	},

	{
		Path: "/Account/ResetPassword",

		File: "Account/ResetPassword.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Auth/AuthShell.astro",

		Card: "6",

		Rhythm: "operational",
	},

	{
		Path: "/OAuth/Success",

		File: "OAuth/Success.astro",

		Kind: "page",

		Canonical: true,

		Baseline: true,

		Heading: "Component/Auth/AuthShell.astro",

		Card: "6",

		Rhythm: "operational",
	},

	// ─── The dispatch target ──────────────────────────────────────────────
	{
		Path: "/Visit",

		File: "Visit.astro",

		Kind: "dispatch",

		Canonical: false,

		Baseline: true,

		Heading: null,

		Card: "13",
	},

	// ─── Added after the baseline ─────────────────────────────────────────
	{
		Path: "/Specimen",

		File: "Specimen.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "post-baseline",

		Rhythm: "evidence",

		// The printer's specimen: the document's own parts at 1:1, for the owner
		// and the agents to compose from. Served by `dum Run`, removed from the
		// production build by `Function/Route/Lab.ts`.
		Lab: true,
	},

	{
		Path: "/Specimen/States",

		File: "Specimen/States.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "post-baseline",

		Rhythm: "technical",

		// The states gallery: every component of the document against every
		// condition it is asked, read from the ten family matrices rather than
		// written again. A lab surface like `/Specimen`, served by `dum Run` and
		// removed from a production build by the same list.
		Lab: true,
	},

	{
		Path: "/Specimen/Reference",

		File: "Specimen/Reference.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "post-baseline",

		Rhythm: "directory",

		// The component reference: one entry per family - what it is for, its
		// slots, what it is asked, what it may never be, and the row that proves
		// it - generated from the same family modules the states gallery reads.
		// A lab surface like `/Specimen/States`, served by `dum Run` and removed
		// from a production build by the same list.
		Lab: true,
	},

	{
		Path: "/Motion",

		File: "Motion.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/More/QuietHead.astro",

		Card: "9",

		Rhythm: "reference",
	},

	{
		Path: "/Compare",

		File: "Compare.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "technical",
	},

	/*
	 * The element directory and the element record.
	 *
	 * `/Elements` is a page: it has one artifact (the roster) and the five
	 * territories are its chapters. `/Element/[Slug]` is a collection, but its
	 * entries are not markdown - the sixteen records are
	 * `Content/Record/*.ts`, filed by `Content/Home/Architecture.ts`, and
	 * `getStaticPaths` reads that table's ids. So the `Collection` field is
	 * absent on purpose: it names a content directory, and this route's source
	 * of truth is the architecture table the wall prints.
	 *
	 * Both are `post-baseline`. `/Elements` takes the canonical variant set (a
	 * path people type); the collection takes case-only variants, like `/Doc/*`
	 * and `/Blog/*`, because sixteen element slugs multiplied by four casings
	 * would be sixty-four rules for paths nobody types.
	 */
	{
		Path: "/Elements",

		File: "Elements.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "directory",
	},

	{
		Path: "/Element/[Slug]",

		File: "Element/[Slug].astro",

		Kind: "collection",

		Canonical: false,

		Baseline: false,

		Heading: "Component/Home/ElementCard.astro",

		Card: "post-baseline",

		Rhythm: "reference",
	},

	{
		Path: "/Contents",

		File: "Contents.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Record/RecordHero.astro",

		Card: "post-baseline",

		Rhythm: "directory",
	},

	{
		Path: "/Glossary",

		File: "Glossary.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/More/QuietHead.astro",

		Card: "post-baseline",

		Rhythm: "reference",
	},

	{
		Path: "/Status",

		File: "Status.astro",

		Kind: "page",

		Canonical: true,

		Baseline: false,

		Heading: "Component/Surface/SurfaceHead.astro",

		Card: "post-baseline",

		Rhythm: "technical",
	},
];

/**
 * The lab list and the entries that claim it, and the rule that keeps them equal.
 *
 * A lab route is named twice, and the two names do different jobs:
 * `Function/Configuration/Lab.mjs`'s `LabRoute` is what the build step removes and
 * what the sitemap filter reads, and `Lab: true` on an entry here is what removes
 * it from every table derived from this registry. A route in one and not the other
 * would be a page the build deletes and the site still links (or the reverse), so
 * the two sets are compared at module load and a disagreement fails the build
 * naming itself - the same guard, for the same reason, as the contact purposes
 * below.
 */
const LabEntry = Declared.filter((Entry) => Entry.Lab === true).map(
	(Entry) => Entry.Path,
);

const LabMismatch = [
	...LabEntry.filter((Path) => !LabRoute.includes(Path)),
	...LabRoute.filter((Path) => !LabEntry.includes(Path)),
];

if (LabMismatch.length > 0) {
	throw new Error(
		`Route/Registry: ${LabMismatch.length} lab route(s) disagree between this registry and Function/Configuration/Lab.mjs: ${LabMismatch.join(", ")}. Mark the entry \`Lab: true\` and list the path in \`LabRoute\`.`,
	);
}

/**
 * The routes this build serves - the set every derived table reads.
 *
 * `RoutePath`, `RouteSet`, `CanonicalRoute`, `BaselineRoute`, `AddedRoute`,
 * `CollectionRoute`, `RouteOf`, `RouteByCase`, `IsRoute`, `ClaimsPath` and
 * `RouteManifest` all come from this array, and `Map.ts` derives the redirect
 * table and the service worker's route map from `CanonicalRoute`. So a lab route
 * is removed from the nav, the sitemap's canonical rewriting, the variants, the
 * palette and the canonical check in the same filter - a build that does not
 * serve the page cannot list it, link it or redirect to it.
 *
 * In development the array is untouched, which is the whole point of a lab
 * surface: `dum Run` serves every specimen exactly as it did before this filter
 * existed.
 */
export const Route: readonly RouteEntry[] = Lab
	? Declared
	: Declared.filter((Entry) => Entry.Lab !== true);

/**
 * The contact routes, and the rule that keeps them honest.
 *
 * A `/Contact` route is the one kind of route whose *meaning* is not visible in
 * its file name: `Reach` is a subject-access request, `Hails` is the general
 * inquiry, `Query` is an objection to processing. A page that linked one of them
 * by slug sent readers to the wrong form - which is the defect this guard exists
 * to make impossible. Every contact route must therefore carry its purpose, and
 * a route added without one fails here, at module load, naming itself, rather
 * than shipping a link that cannot say what it leads to.
 */
const ContactRoute = Route.filter(
	(Entry) => Entry.Path === "/Contact" || Entry.Path.startsWith("/Contact/"),
);

const Unpurposed = ContactRoute.filter(
	(Entry) => Entry.Purpose === undefined,
).map((Entry) => Entry.Path);

if (Unpurposed.length > 0) {
	throw new Error(
		`Route/Registry: ${Unpurposed.length} contact route(s) carry no purpose: ${Unpurposed.join(", ")}. Add them to Library/Contact/Purpose.ts.`,
	);
}

/**
 * The rhythms, and the rule that keeps them complete.
 *
 * Every route that prints a page declares one of the six, because a page whose
 * rhythm is not stated is a page composed by accident - and the site's own
 * register on `/Contents` would print a set with a page missing from it. A
 * `dispatch` route is exempt: it is a rewrite target, and a trampoline has no
 * movements to sequence.
 *
 * The names are checked against the vocabulary as well as the type system: no
 * gate in this tree reads a `.ts` for types, so a name that is not one of the
 * six would otherwise ship and print as `undefined` on the register.
 */
const Unrhythmed = Route.filter(
	(Entry) => Entry.Kind !== "dispatch" && Entry.Rhythm === undefined,
).map((Entry) => Entry.Path);

if (Unrhythmed.length > 0) {
	throw new Error(
		`Route/Registry: ${Unrhythmed.length} route(s) declare no page rhythm: ${Unrhythmed.join(", ")}. Add \`Rhythm\` from Component/Record/Rhythm.ts to each entry.`,
	);
}

const UnknownRhythm = Route.filter(
	(Entry) => Entry.Rhythm !== undefined && !IsRhythm(Entry.Rhythm),
).map((Entry) => `${Entry.Path} (${String(Entry.Rhythm)})`);

if (UnknownRhythm.length > 0) {
	throw new Error(
		`Route/Registry: ${UnknownRhythm.length} route(s) declare a rhythm outside the six: ${UnknownRhythm.join(", ")}. The vocabulary is Component/Record/Rhythm.ts's \`RhythmNames\`.`,
	);
}

/**
 * The routes that read as one rhythm, in registry order.
 *
 * The register on `/Contents` prints the six rhythms with the count of pages
 * that read each one, and it derives the count from this function rather than
 * from a number written beside it: a route that changes its rhythm changes the
 * two counts it left and joined, in the same edit.
 */
export const RhythmRoute = (Name: PageRhythm): readonly RouteEntry[] =>
	Route.filter((Entry) => Entry.Rhythm === Name);

/** Every canonical path, in registry order. */
export const RoutePath: readonly string[] = Route.map((Entry) => Entry.Path);

/** The registry as a set, for `IsRoute` and the frame's canonical check. */
export const RouteSet: ReadonlySet<string> = new Set(RoutePath);

/** The paths `Map.ts` derives into `CanonicalPath` - the hand-listed pages. */
export const CanonicalRoute: readonly RouteEntry[] = Route.filter(
	(Entry) => Entry.Canonical,
);

/** The 37 routes that existed at `57c16c23f` - the behaviour checklist's set. */
export const BaselineRoute: readonly RouteEntry[] = Route.filter(
	(Entry) => Entry.Baseline,
);

/** The routes added after the baseline, so an audit can say so. */
export const AddedRoute: readonly RouteEntry[] = Route.filter(
	(Entry) => !Entry.Baseline,
);

/** The routes whose paths are templates rather than one built path. */
export const CollectionRoute: readonly RouteEntry[] = Route.filter(
	(Entry) => Entry.Kind === "collection",
);

/** One entry by canonical path, or `undefined` when the path is not a route. */
export const RouteOf = (Path: string): RouteEntry | undefined =>
	Route.find((Entry) => Entry.Path === Path);

/**
 * One entry by path, ignoring case.
 *
 * The form a typed or crawled URL arrives in: `/contact/amend`, `/DASHBOARD`,
 * `/doc/rust`. The registry's own paths are canonical, so this is a lookup, not
 * a normalisation - `CanonicalizePath` uses it as the last step before giving up
 * and returning the path as it came.
 */
export const RouteByCase = (Path: string): RouteEntry | undefined => {
	const Lower = Path.toLowerCase();

	return Route.find((Entry) => Entry.Path.toLowerCase() === Lower);
};

/** Whether the registry claims this path. */
export const IsRoute = (Path: string): boolean => RouteSet.has(Path);

/**
 * The path prefix a collection owns: `/Doc/[...Slug]` owns `/Doc/`.
 *
 * A collection expands to one built path per content entry, so the registry
 * cannot list them; the prefix is what lets a reader ask "is this path the
 * site's?" without knowing the content tree.
 */
export const RoutePrefix: readonly string[] = CollectionRoute.map((Entry) =>
	Entry.Path.replace(/\/\[.*$/, "/"),
);

/**
 * Whether the site claims this path - an exact registered route or a path under
 * a collection's prefix (`/Doc/sky`, `/Blog/LocalFirstPhilosophy`).
 *
 * `Layout/Base.astro` asks this before it writes a canonical URL: a path the
 * site does not claim advertises the request URL it arrived on.
 */
export const ClaimsPath = (Path: string): boolean =>
	RouteSet.has(Path) ||
	RoutePrefix.some(
		(Prefix) => Path.startsWith(Prefix) && Path.length > Prefix.length,
	);

/**
 * The registry as a plain manifest - what a build script or an audit reads.
 *
 * Counts are derived here, not typed: `37` baseline routes and `43` page entries
 * are facts about the array above, and a number written twice is a number that
 * drifts.
 */
export const RouteManifest = () => ({
	Entries: Route.length,
	Baseline: BaselineRoute.length,
	Added: AddedRoute.length,
	Canonical: CanonicalRoute.length,
	Collections: CollectionRoute.length,
	Routes: Route,
});

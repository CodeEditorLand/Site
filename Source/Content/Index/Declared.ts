/**
 * Declared - why a module nothing reads still exists.
 *
 * The register's rule is that a file is either doing something visible or saying
 * why it exists. This table is the second half: one sentence per module that has
 * no reader, stating what it carries and what it is waiting for. The index prints
 * it as `/THE DECLARED`, and the generator (`Source/Script/Register.ts`) is what
 * decides which modules are in it - this file only explains the ones it finds, so
 * a module that gains a reader leaves this table without anyone editing it.
 *
 * The sentences are written to be checkable. Each names the file, the line or the
 * mechanism that makes the claim true, because "legacy" is not a reason and
 * "unused" is not an explanation: the point of the band is that nothing in the
 * tree is unexplained, and an explanation that could describe any file explains
 * nothing.
 *
 * A module the generator reports and this table does not describe is printed with
 * its own first sentence instead. That is the additive law applied to a report: a
 * gap in this table is a gap, not a licence to drop the row.
 */

/** One module, and the reason it exists without a reader. */
export interface DeclaredModule {
	/** The module's path, relative to `Source/` - exactly as the register prints it. */
	readonly path: string;

	/** What it carries, in one clause. */
	readonly carries: string;

	/** Why it exists anyway. The claim the band exists to make. */
	readonly reason: string;
}

/** The modules the register reports, in the order the band prints them. */
export const DeclaredModules: readonly DeclaredModule[] = [
	{
		path: "content.config.ts",

		carries: "The framework's entry point for the two content collections.",

		reason: "Astro resolves this file by name, so nothing imports it - it is a door, not a module. It re-exports `Content/Config.ts`, which is where the collections are defined.",
	},

	{
		path: "Component/Brand/FieldRecord.astro",

		carries:
			"The Daylight Field Record template: the record card assembled from its six parts in one file.",

		reason: "It is the orchestrator, and the two compositions that could have used it build the card themselves: `DynamicHeroSection` renders the two-panel pair directly, and `/Portal` composes `FieldRecordDataCard` by hand. Kept as the template the parts were designed against, so the contract is written somewhere other than its call sites.",
	},

	{
		path: "Component/Brand/SpecimenLabel.tsx",

		carries:
			"A record reduced to one label: seal, index, stamp, route and status in a single row.",

		reason: "The React form of the record's own header. Every page that prints one composes it in the record layer instead - `RecordHero` on the index, `SurfaceHead` on the app surfaces, `RecordBand`'s index strip inside a band - so this is the shape the layer was designed from, and nothing mounts it.",
	},

	{
		path: "Component/Dynamic/DynamicHeader.tsx",

		carries:
			"The legacy schema-driven header, reduced to an adapter over `Layout/Header`.",

		reason: "An adapter nothing adapts: every route mounts `Component/Layout/Header` directly. Kept because it is the only written account of the header it replaced - its own bar, its own mobile panel, and a theme toggle on a site with exactly one theme.",
	},

	{
		path: "Component/Dynamic/DynamicFooter.tsx",

		carries:
			"The schema-driven footer: an icon list, a social row and a copyright line.",

		reason: "`Component/Layout/Footer.astro` is the footer every route mounts, and it prints the colophon where this printed an icon row. Kept whole, because it is the record of what the site's closing band was before the colophon.",
	},

	{
		path: "Component/Dynamic/DynamicVerificationInfo.tsx",

		carries:
			"A verification panel: SHA-256 checksums and release signatures, with the copy control for each.",

		reason: "It renders a checksum and a signature for a release, and the build has no published release to verify - `/Download`'s `/POSITION` rail prints `UNAVAILABLE` for CHECKSUM and SIGNATURE instead. Kept as the shape the panel takes on the day one is signed.",
	},

	{
		path: "Component/Dynamic/Platform/Data.ts",

		carries: "The columns, rows and source lines of the platform matrix.",

		reason: "Superseded by `Content/Home/Platform.ts`, which `Component/Home/PlatformBand.astro` reads now that the band's copy lives in the content layer. The derivation it documents - a size and a checksum only when a file exists, a signature only when that file is signed - is the one the content module keeps.",
	},

	{
		path: "Component/Dynamic/Roadmap/Data.ts",

		carries: "Every row, label and derivation the roadmap band printed.",

		reason: "Superseded by `Content/Home/Roadmap.ts` and `Content/Home/Band.ts`. Kept because its header is the argument for the band's shape - one offer in two states, a ledger per state rather than a matrix across editions - and that argument is written nowhere else.",
	},

	{
		path: "Component/Dynamic/Type/Route/Account.ts",

		carries:
			"The four credential routes as one union: `signin | signup | forgot-password | reset-password`.",

		reason: "A three-line type with no importer: `Component/Auth/Type.ts` declares the frame contract those routes read, and `Auth/Account`'s `Route` prop takes the literal at each call site. Kept because it is the only place the four are listed as one set.",
	},

	{
		path: "Component/Dynamic/Type/Route/Verify.ts",

		carries:
			"The verify route's four arms as one union: `pending | verify | success | failure`.",

		reason: "`/Verify` reads its arms from `Content/Layout/Verify.ts` and its interior from `Auth/Gate`, so this union has no importer. Kept as the enumeration the page's own register prints.",
	},

	{
		path: "Background.tsx",

		carries: "The React island that animates the canvas images.",

		reason: "The earlier twin of `Background.astro`. `Layout/Base.astro:4` mounts the `.astro` one; this is the implementation it replaced, kept as the reference for the animation rather than deleted.",
	},

	{
		path: "Footer.tsx",

		carries:
			"The pre-programme React footer: an icon list and a copyright line.",

		reason: "Superseded by `Component/Layout/Footer.astro`, which says so in its own header and now prints the record the site closes on. This file is the record of the footer the site had.",
	},

	{
		path: "Function/Configuration/ServiceWorker.ts",

		carries: "The build switch that would disable the service worker.",

		reason: "Nothing reads it: `Function/Route/Integration.ts:227` compiles `Function/Route/ServiceWorker.ts` unconditionally. The switch is declared and unwired - recorded here rather than quietly deleted, because wiring it is a build change, not a design one.",
	},

	{
		path: "Function/Route/ServiceWorker.ts",

		carries:
			"The service worker: PascalCase normalisation, the auth gate, and the asset caches.",

		reason: "Read by path, never by an import - `Integration.ts:227` esbuild-transforms this file and writes it to the output as `Worker.js`. Its reader count is zero because no module imports it; the build is what reads it.",
	},

	{
		path: "Function/Route/Redirect.ts",

		carries:
			"The layer-three fallback: fetch `RouteMap.json`, redirect a variant to its canonical.",

		reason: "Nothing mounts it. `Visit.astro` is the only route that resolves a variant client-side, and it carries the map inlined at build time (`define:vars`) rather than fetching `RouteMap.json`; the 404 does not resolve at all, because its subject is the address that is not there. The capability is declared and unwired - a wrong address lands on a record rather than on a redirect.",
	},

	{
		path: "Function/Scroll/Layout.astro",

		carries:
			"The specimen host for `Function/Scroll/Code`: a scroll-driven pixel field around a code sample.",

		reason: "The seventeen-element wall replaced the specimen pages that mounted it, so the whole `Scroll/Code` chain now hangs off this one file. Kept as the only caller of that chain.",
	},

	{
		path: "Function/Utility/CN.ts",

		carries: "`clsx` plus `tailwind-merge`: the class-string merger.",

		reason: "Every class string in this tree is written whole, so nothing merges. The helper is the shape a component with conditional utilities would call, and it is here for that component rather than for one that exists: a conditional utility is the one case `clsx` and `tailwind-merge` answer that a written class string cannot.",
	},

	{
		path: "Library/API/Analytics.ts",

		carries:
			"The client's analytics adapter: `Track`, `TrackBatch`, and the event contract.",

		reason: "No island tracks an event yet. The adapter is the shape the first one will call, and it is the only place the event contract is written.",
	},

	{
		path: "Library/API/Download.ts",

		carries:
			"The client's downloads adapter: binaries, the version list, one download by identifier.",

		reason: "The Download page reads a build-time manifest instead of fetching, so nothing calls this. It is the reader the page will use when releases are published.",
	},

	{
		path: "Library/API/Status.ts",

		carries:
			"The client's status adapter, with a sixty-second in-memory cache.",

		reason: "The site prints its status from its own records, and a live probe would be a second source for the same fact. The adapter exists for the surface that needs a live reading; nothing needs one today.",
	},

	{
		path: "Library/Interface/PaginatedResponse.ts",

		carries:
			"The paginated arm of `APIResponse`: `total`, `page`, `limit`, `hasMore`.",

		reason: "`WorkerClient` writes those four fields inline at each call site, and its paginated responses carry `events` and `stats` rather than a bare array, so this type does not fit them yet. It is the type the client should converge on, recorded here rather than forced into a shape it does not describe.",
	},

	{
		path: "Script/Register.ts",

		carries:
			"This generator: the script that writes `Source/Generated/Facts/`.",

		reason: "Run by hand - `node Source/Script/Register.ts` - and never imported. A generator a page imported would run inside the build, which is the one thing it must not do.",
	},
];

/** The reason for a module, or `null` when this table does not describe it. */
export const DeclaredReason = (Path: string): DeclaredModule | null =>
	DeclaredModules.find((Module) => Module.path === Path) ?? null;

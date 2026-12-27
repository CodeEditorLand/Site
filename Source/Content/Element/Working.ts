/**
 * The working behind each element record - the facts a claim is checked against.
 *
 * A record card states what an element is and what it is called. It does not
 * state what the element is made of, how a call reaches it, what it needs to
 * run, where the claim is documented or what evidence the build carries for it.
 * Those six facts are the working, and they are one register per element with
 * the same six keys in the same order - which is what makes seventeen records
 * comparable rather than seventeen paragraphs.
 *
 * THE KEYS ARE THE SCHEMA, NOT A LABEL SET. `FORM`, `WRITTEN IN`, `BOUNDARY`,
 * `DEPENDS ON`, `MANUAL` and `EVIDENCE` answer what, on what, reached how, with
 * what, documented where and evidenced how. A key that only some elements could
 * answer would make the register a prose list with gaps; every one of the six is
 * answerable for all seventeen, and the answer is `UNAVAILABLE` when the tree does
 * not carry it.
 *
 * THE TRACE IS THE PATH THE CLAIM CAN BE CHECKED ALONG. Three files the
 * element's own manual names, or - where the manual page summarises the element
 * instead of listing its parts - the files its own README names under Key
 * Components, each with the one thing it carries. It is not a build transcript
 * and it is not invented output: every path below is a real file in the
 * element's checkout under `Land/Element/<Name>/` (the manual pages are
 * `Content/doc/deep-dive-<element>.md` and the bare `<element>.md` filed under
 * the element's own name) and every note is the file's own role, so a reader can
 * open the file and the manual and find both saying the same thing. `Cache` is
 * filed under the crate's own name rather than under a deep dive, and its three
 * paths are the crate's own `Configuration/Source/AssetMemoryMap/Map.rs`,
 * `Configuration/Source/PathCanon/Canonicalize.rs` and
 * `Configuration/Source/Library.rs`, read from `Land/Element/Cache/`.
 * `Exchange` and `Water` are the two Elements the site
 * added when the tree moved to seventeen: their paths are read from
 * `Land/Element/Exchange/` and `Land/Element/Water/` (both keep their source
 * under `Configuration/Source/`), and their `MANUAL` rows are `/Doc/exchange`
 * and `/Doc/water`. Every element's `MANUAL` row is `/Doc/<id>`, the same shape.
 *
 * EVIDENCE IS THE HONEST COLUMN. Seven of the seventeen elements have an
 * `Evidence/<Element>/manifest.yaml` in the build and none of those manifests
 * has a plate beside it yet (`status: placeholder`); the other ten have no
 * manifest at all. The register prints exactly that, per element, instead of a
 * path that would 404: `MANIFEST␁PLACEHOLDER` with `PLATE NOT IN BUILD`, or
 * `UNAVAILABLE` with `NO MANIFEST IN THE BUILD`. That is the partial state the
 * brief asks for, and it is the reason the row is printed rather than omitted.
 * `Exchange` and `Water` have no manifest in `Public/Evidence`, so both print
 * `NoManifest`: `UNAVAILABLE` / `NO MANIFEST IN THE BUILD`, never a path that
 * would 404. `Output`, retired from the Element set, has no working entry here.
 *
 * The separator is U+2001, the site's only separator. Nothing here is copy: it
 * is a fact table, and a fact table is data.
 */

/** One fact of the working: a `:`-less key, an ink value, an optional qualifier. */
export interface WorkingRow {
	/** `FORM`, `WRITTEN IN`, `BOUNDARY`, `DEPENDS ON`, `MANUAL`, `EVIDENCE`. */
	readonly Label: string;

	/** The fact itself, in the record grammar's upper case. */
	readonly Value: string;

	/** A qualifier printed under the value at caption weight, when the fact needs one. */
	readonly Note?: string;

	/** The value is a route or a path rather than prose. */
	readonly Code?: boolean;

	/** Where the fact leads, when it is a place the reader can open. */
	readonly Href?: string;
}

/** One step of the trace: a file the manual names, and the one thing it carries. */
export interface WorkingStep {
	/** `01`, `02`, `03` - printed verbatim. */
	readonly Index: string;

	/** The path, exactly as the manual writes it. */
	readonly Path: string;

	/** What the file carries, in one line. */
	readonly Note: string;
}

/** One element's working: six register rows and a three-step trace. */
export interface Working {
	readonly Register: readonly WorkingRow[];

	readonly Trace: readonly WorkingStep[];
}

/** The manifest the build carries, when it carries one. */
const Manifest = (Note: string): WorkingRow => ({
	Label: "EVIDENCE",
	Value: "MANIFEST\u2001PLACEHOLDER",
	Note,
});

/** No manifest and no plate: the honest partial, never a path that would 404. */
const NoManifest: WorkingRow = {
	Label: "EVIDENCE",

	Value: "UNAVAILABLE",

	Note: "NO MANIFEST IN THE BUILD",
};

/** One register row, spelled once so the six keys cannot drift per element. */
const Row = (
	Label: string,

	Value: string,

	Note?: string,

	Code?: boolean,
): WorkingRow => ({ Label, Value, Note, Code });

/** The manual route for an element: one page, in the manual's own grammar. */
const Manual = (Slug: string): WorkingRow => ({
	Label: "MANUAL",
	Value: `/DOC/${Slug}`,
	Code: true,
	Href: `/Doc/${Slug.toLowerCase()}`,
});

/**
 * The seventeen elements, keyed by the record's `Id` - which is also the locale
 * key the band resolves its copy against, so a card and its working cannot be
 * matched to the wrong element by position.
 *
 * The order of this table is not the band's order and does not need to be: the
 * wall files its records under five territories (`Content/Home/Architecture.ts`)
 * and reads this table by key, never by walking it, so a territory can be
 * reordered without touching a single fact here.
 *
 * `Output` is deliberately absent: it is no longer an Element (Rest owns the
 * compiled VS Code tree), its record is kept only as retired history, and it
 * appears on neither the active wall nor the plate set.
 */
export const ElementWorking: Readonly<Record<string, Working>> = {
	air: {
		Register: [
			Row("FORM", "BACKGROUND SERVICE"),

			Row("WRITTEN IN", "RUST"),

			Row("BOUNDARY", "LOOPBACK\u2001DAEMON"),

			Row("DEPENDS ON", "MOUNTAIN"),

			Manual("DEEP-DIVE-AIR"),

			Manifest("PLATE NOT IN BUILD"),
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Binary.rs",

				Note: "THE DAEMON BINARY",
			},

			{
				Index: "02",

				Path: "Configuration/Source/HTTP.rs",

				Note: "THE SECURED HTTP CLIENT",
			},

			{
				Index: "03",

				Path: "Configuration/Source/Library.rs",

				Note: "WHAT THE CRATE EXPORTS",
			},
		],
	},

	cache: {
		Register: [
			Row("FORM", "CACHING PRIMITIVES"),

			Row("WRITTEN IN", "RUST"),

			Row("BOUNDARY", "IN-PROCESS\u2001DASHMAP + MOKA"),

			Row("DEPENDS ON", "NONE", "NO ELEMENT DEPENDENCY"),

			Manual("CACHE"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/AssetMemoryMap/Map.rs",

				Note: "THE ASSET MAP",
			},

			{
				Index: "02",

				Path: "Configuration/Source/PathCanon/Canonicalize.rs",

				Note: "THE PATH CACHE",
			},

			{
				Index: "03",

				Path: "Configuration/Source/Library.rs",

				Note: "WHAT THE CRATE EXPORTS",
			},
		],
	},

	cocoon: {
		Register: [
			Row("FORM", "EXTENSION HOST\u2001IN-PROCESS"),

			Row("WRITTEN IN", "TYPESCRIPT\u2001NODE.JS"),

			Row("BOUNDARY", "VINE GRPC\u2001PORT 50052"),

			Row("DEPENDS ON", "MOUNTAIN\u2001VINE"),

			Manual("DEEP-DIVE-COCOON"),

			Manifest("PLATE NOT IN BUILD"),
		],

		Trace: [
			{
				Index: "01",

				Path: "Source/Bootstrap/Implementation/Cocoon/Main.ts",

				Note: "THE BOOTSTRAP ENTRY",
			},

			{
				Index: "02",

				Path: "Source/Bootstrap/Implementation/Cocoon/Port.ts",

				Note: "THE RPC HANDSHAKE",
			},

			{
				Index: "03",
				Path: "Source/Protocol/Relay.ts",
				Note: "THE GRPC RELAY",
			},
		],
	},

	common: {
		Register: [
			Row("FORM", "CONTRACT CRATE"),

			Row("WRITTEN IN", "RUST"),

			Row("BOUNDARY", "TRANSPORT AGNOSTIC"),

			Row("DEPENDS ON", "NONE", "NO TAURI\u2001NO GRPC"),

			Manual("DEEP-DIVE-COMMON"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Runtime/Error.rs",

				Note: "THE ONE ERROR ENUM",
			},

			{
				Index: "02",
				Path: "Configuration/Source/Communication/Transport.rs",
				Note: "THE TRANSPORT CONTRACT",
			},

			{ Index: "03", Path: "Cargo.toml", Note: "ITS DEPENDENCIES" },
		],
	},

	echo: {
		Register: [
			Row("FORM", "TASK SCHEDULER"),

			Row("WRITTEN IN", "RUST"),

			Row("BOUNDARY", "IN-PROCESS"),

			Row("DEPENDS ON", "COMMON"),

			Manual("DEEP-DIVE-ECHO"),

			Manifest("PLATE NOT IN BUILD"),
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Scheduler.rs",

				Note: "THE SCHEDULER",
			},

			{
				Index: "02",

				Path: "Configuration/Source/Queue/StealingQueue.rs",

				Note: "THE WORK-STEALING QUEUE",
			},

			{
				Index: "03",

				Path: "Configuration/Source/Task/Priority.rs",

				Note: "THE THREE PRIORITIES",
			},
		],
	},

	exchange: {
		Register: [
			Row("FORM", "EXPORT PLANE"),

			Row("WRITTEN IN", "RUST\u2001SYN"),

			Row(
				"BOUNDARY",

				"SOURCE\u2001DECLARATION-LEVEL",

				"NO CRATE IMPORTS",
			),

			Row("DEPENDS ON", "NONE", "NO ELEMENT DEPENDENCY"),

			Manual("EXCHANGE"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Library.rs",

				Note: "THE LIBRARY ENTRY",
			},

			{
				Index: "02",

				Path: "Configuration/Source/Declare.rs",

				Note: "THE DECLARATION PARSER",
			},

			{
				Index: "03",

				Path: "Configuration/Generated/Catalog.json",

				Note: "THE GENERATED CATALOG",
			},
		],
	},

	grove: {
		Register: [
			Row("FORM", "WASM RUNTIME"),

			Row("WRITTEN IN", "RUST\u2001WASM"),

			Row("BOUNDARY", "CAPABILITY HOST"),

			Row("DEPENDS ON", "COMMON"),

			Manual("DEEP-DIVE-GROVE"),

			Manifest("PLATE NOT IN BUILD"),
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Host/Runtime/Activation.rs",

				Note: "ACTIVATION",
			},

			{
				Index: "02",

				Path: "Configuration/Source/Host/Runtime/APIBridge.rs",

				Note: "THE API BRIDGE",
			},

			{
				Index: "03",

				Path: "Configuration/Source/Host/Runtime/Lifecycle.rs",

				Note: "LIFECYCLE",
			},
		],
	},

	maintain: {
		Register: [
			Row("FORM", "BUILD ORCHESTRATOR"),

			Row("WRITTEN IN", "RUST\u2001RHAI"),

			Row("BOUNDARY", "COMMAND LINE"),

			Row("DEPENDS ON", "CARGO\u2001TAURI"),

			Manual("DEEP-DIVE-MAINTAIN"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Main.rs",

				Note: "THE BINARY ENTRY",
			},

			{
				Index: "02",

				Path: "Configuration/Source/Build.rs",

				Note: "THE BUILD TRANSACTION",
			},

			{
				Index: "03",

				Path: "Configuration/Source/Run.rs",

				Note: "THE DEVELOPMENT RUN",
			},
		],
	},

	mist: {
		Register: [
			Row("FORM", "DNS SANDBOX"),

			Row("WRITTEN IN", "RUST"),

			Row("BOUNDARY", "LOOPBACK\u2001SOCKET"),

			Row("DEPENDS ON", "MOUNTAIN"),

			Manual("DEEP-DIVE-MIST"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",
				Path: "Configuration/Source/Resolver.rs",
				Note: "THE RESOLVER",
			},

			{
				Index: "02",

				Path: "Configuration/Source/Server.rs",

				Note: "THE LOOPBACK SERVER",
			},

			{
				Index: "03",

				Path: "Configuration/Source/ForwardSecurity.rs",

				Note: "THE ALLOWLIST",
			},
		],
	},

	mountain: {
		Register: [
			Row("FORM", "NATIVE BACKEND"),

			Row("WRITTEN IN", "RUST"),

			Row("BOUNDARY", "VINE GRPC\u2001TAURI IPC"),

			Row("DEPENDS ON", "COMMON\u2001VINE"),

			Manual("DEEP-DIVE-MOUNTAIN"),

			Manifest("PLATE NOT IN BUILD"),
		],

		Trace: [
			{
				Index: "01",
				Path: "Configuration/Source/Binary.rs",
				Note: "THE TAURI ENTRY",
			},

			{
				Index: "02",

				Path: "Configuration/Source/IPC/WindServiceHandlers.rs",

				Note: "THE WIND IPC SURFACE",
			},

			{
				Index: "03",

				Path: "Configuration/Source/ApplicationState/Internal/ExtensionScanner/LoadFromCache.rs",

				Note: "THE EXTENSION SCAN",
			},
		],
	},

	rest: {
		Register: [
			Row("FORM", "COMPILER PIPELINE"),

			Row("WRITTEN IN", "RUST\u2001OXC"),

			Row("BOUNDARY", "IN-PROCESS"),

			Row("DEPENDS ON", "NONE"),

			Manual("DEEP-DIVE-REST"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Compiler.rs",

				Note: "THE COMPILER",
			},

			{
				Index: "02",
				Path: "Configuration/Source/Compiler/Stage/Generate.rs",
				Note: "CODEGEN",
			},

			{
				Index: "03",
				Path: "Configuration/Source/Bundle.rs",
				Note: "THE BUNDLE",
			},
		],
	},

	sidecar: {
		Register: [
			Row("FORM", "PREBUILT BINARY"),

			Row("WRITTEN IN", "NODE.JS"),

			Row("BOUNDARY", "PROCESS\u2001SPAWN"),

			Row("DEPENDS ON", "COCOON"),

			Manual("DEEP-DIVE-SIDECAR"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",
				Path: "Configuration/Source/Download.rs",
				Note: "THE DOWNLOAD",
			},

			{
				Index: "02",

				Path: "SideCar/Cache.json",

				Note: "THE DOWNLOAD CACHE",
			},

			{
				Index: "03",

				Path: "Configuration/Source/CLI/Serve/Run/Support/Binary/Triple.rs",

				Note: "THE TARGET TRIPLE",
			},
		],
	},

	sky: {
		Register: [
			Row("FORM", "UI LAYER"),

			Row("WRITTEN IN", "ASTRO"),

			Row("BOUNDARY", "TAURI WEBVIEW"),

			Row("DEPENDS ON", "WIND"),

			Manual("DEEP-DIVE-SKY"),

			Manifest("PLATE NOT IN BUILD"),
		],

		Trace: [
			{
				Index: "01",
				Path: "Source/Shell/Browser.astro",
				Note: "THE BROWSER ENTRY",
			},

			{
				Index: "02",
				Path: "Source/Shell/Electron.astro",
				Note: "THE ELECTRON SHIM",
			},

			{
				Index: "03",
				Path: "Source/Function/Sky/Bridge/InstallCommands.ts",
				Note: "THE COMMANDS",
			},
		],
	},

	vine: {
		Register: [
			Row("FORM", "IPC BACKBONE"),

			Row("WRITTEN IN", "PROTOBUF"),

			Row("BOUNDARY", "GRPC\u2001TONIC"),

			Row("DEPENDS ON", "COMMON"),

			Manual("DEEP-DIVE-VINE"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Proto/Vine.proto",

				Note: "THE CANONICAL PROTO",
			},

			{
				Index: "02",

				Path: "Configuration/Source/Server.rs",

				Note: "THE SERVER",
			},

			{
				Index: "03",

				Path: "Configuration/Source/Client.rs",

				Note: "THE CLIENT",
			},
		],
	},

	water: {
		Register: [
			Row("FORM", "PARITY LEDGER"),

			Row("WRITTEN IN", "RUST\u2001NAPI"),

			Row(
				"BOUNDARY",

				"TARGET\u2001GENERATED TREES",

				"NEVER MOUNTAIN SOURCE",
			),

			Row(
				"DEPENDS ON",

				"REST\u2001COMMON",

				"SCHEMA FACADE\u2001SHARED TYPES",
			),

			Manual("WATER"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Configuration/Source/Library.rs",

				Note: "THE LIBRARY ENTRY",
			},

			{
				Index: "02",

				Path: "Configuration/Source/Fabric.rs",

				Note: "THE FABRIC MODEL",
			},

			{
				Index: "03",

				Path: "Configuration/Source/Splash.rs",

				Note: "THE SPLASH LOOP",
			},
		],
	},

	wind: {
		Register: [
			Row("FORM", "RENDERER COMPATIBILITY\u2001LAYER"),

			Row("WRITTEN IN", "TYPESCRIPT"),

			Row("BOUNDARY", "IN-PROCESS"),

			Row("DEPENDS ON", "COCOON"),

			Manual("DEEP-DIVE-WIND"),

			Manifest("PLATE NOT IN BUILD"),
		],

		Trace: [
			{
				Index: "01",

				Path: "Source/Configuration/Route.ts",

				Note: "THE ROUTE MANIFEST",
			},

			{
				Index: "02",

				Path: "Source/Workbench/Implementation/WorkbenchIntegrationImplementation.ts",

				Note: "THE WORKBENCH SERVICE",
			},

			{
				Index: "03",
				Path: "Source/Service/TauriMainProcessService.ts",
				Note: "THE NATIVE HOST BRIDGE",
			},
		],
	},

	worker: {
		Register: [
			Row("FORM", "SERVICE WORKER"),

			Row("WRITTEN IN", "TYPESCRIPT"),

			Row("BOUNDARY", "HTTP\u2001CACHE"),

			Row("DEPENDS ON", "SKY"),

			Manual("DEEP-DIVE-WORKER"),

			NoManifest,
		],

		Trace: [
			{
				Index: "01",

				Path: "Source/Worker/Register.ts",

				Note: "REGISTRATION",
			},

			{
				Index: "02",

				Path: "Source/Worker/Policy.ts",

				Note: "THE CACHE POLICY",
			},

			{
				Index: "03",

				Path: "Source/Worker/CSS/Load.ts",

				Note: "CSS LOADING",
			},
		],
	},
};

/** One element's working, or the empty state's reason when the key is unknown. */
export const WorkingOf = (Id: string): Working | undefined =>
	ElementWorking[Id];

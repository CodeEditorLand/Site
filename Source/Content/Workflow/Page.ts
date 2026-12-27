/**
 * Workflow - the two paths a call takes across the boundary, the branches
 * between them, and what each one does when it fails.
 *
 * ─── WHY THIS PAGE EXISTS ─────────────────────────────────────────────────
 * `/Doc/architecture` walks one operation through the system in prose, and it
 * does it well: four numbered steps and a paragraph each. What a prose walk
 * cannot hold is the branch. A call that starts in the renderer is a Tauri
 * command by default (or a `RendererService` gRPC call on a Vine gRPC route);
 * the same capability reached from an extension is a gRPC request through
 * `Relay`; and the renderer's tier can route a call to `Cocoon` through
 * `cocoon:request`. A reader debugging one of them needs the stage, the wire
 * string and the failure side by side rather than narrated.
 *
 * ─── THE SEQUENCES ARE THE TREE'S OWN ─────────────────────────────────────
 * The renderer path is `Wind`'s `TauriChannel` calling `invoke()` by default,
 * which lands in `MountainIPCInvoke::Fn` in
 * `DispatchMatch/Invoke/MountainIPCInvoke.rs` - one dispatch table that routes
 * command strings through the tier gates to their handlers. The extension path
 * is `Cocoon`'s `Relay`, which sends a `GenericRequest` over gRPC to Mountain's
 * `ProcessMountainRequest` and reads a `GenericResponse` back. Both are quoted
 * from the source rather than reconstructed from a diagram.
 *
 * ─── THE FALLBACK IS THE RENDERER'S TIER, NOT AN EXTENSION SHIM ────────────
 * `Wind`'s `TauriChannel` resolves a tier per route: `Node` calls Cocoon through
 * `cocoon:request`, `NodeDeferred` keeps Mountain first and falls back to
 * Cocoon on `undefined` or error, and a `WebSocket` tier uses Mist when enabled.
 * On the extension path, `Cocoon`'s `Relay` records a Mountain
 * `-32601`/`Unimplemented`/`Method ... not found` reply as `Passthrough` and
 * resolves `undefined`; other failures record `Relay:Failed` and propagate.
 *
 * ─── THE FAILURES ARE THE ERROR TYPE'S VARIANTS ───────────────────────────
 * `Land/Element/Vine/Configuration/Source/Error/VineError.rs` enumerates fifteen variants and gives each
 * a recoverability predicate. The five printed here are the five a caller has to
 * decide about - retry, fall back, or surface - because the other ten are
 * conditions the caller cannot act on. Each row names the variant, the symptom a
 * reader sees, the cause, and the next step the tree's own recovery gives it.
 *
 * ─── WHAT THE PAGE REFUSES TO DO ──────────────────────────────────────────
 * It prints no captured output, no log line it did not read, no timing and no
 * progress. There is no recorded session of a real call in this tree, and a
 * transcript invented to illustrate a sequence is the one thing a trace page must
 * never do. The stages are declarations read out of source, and the page says so
 * in every band's footnote.
 */
import type {
	Band,
	Failure,
	Hero,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Measure,
	Pair,
	Stage,
	Trace,
} from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The dispatch table every renderer call lands in. */
const Dispatch =
	"LAND/ELEMENT/MOUNTAIN/CONFIGURATION/SOURCE/IPC/WINDSERVICEHANDLERS/DISPATCHMATCH/INVOKE/MOUNTAINIPCINVOKE.RS";

/** The extension path's relay to Mountain. */
const Relay = "LAND/ELEMENT/COCOON/SOURCE/PROTOCOL/RELAY.TS";

/** The error type whose variants the failure band prints. */
const Error = "LAND/ELEMENT/VINE/CONFIGURATION/SOURCE/ERROR/VINEERROR.RS";

/**
 * The workflow's own extent.
 *
 * Six, and the two that are not a stage count are the two a reader will not
 * find by reading one file: the dispatch table's single entry file and the
 * twelve handler modules the schema index declares. `STAGES` is per path, not
 * total, because the two paths are read separately and a sum would imply they
 * run one after the other. The old command/arm counts are not printed: the
 * current dispatch table routes constants, guards and prefix families, so a
 * literal count is not a verified figure.
 */
export const Measures: readonly Measure[] = [
	{
		label: "PATHS",

		value: "2",

		provenance: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD",

		lead: true,
	},

	{
		label: "STAGES",

		value: "5",

		unit: "PER PATH",

		provenance: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD",
	},

	{
		label: "DISPATCH TABLE",

		value: "1",

		provenance: Dispatch,
	},

	{
		label: "SUBSYSTEMS",

		value: "12",

		unit: "MODULES",

		provenance:
			"LAND/ELEMENT/MOUNTAIN/CONFIGURATION/SOURCE/IPC/WINDSERVICEHANDLERS.RS",
	},

	{
		label: "TIER VALUES",

		value: "3",

		provenance: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD",
	},

	{
		label: "ERROR VARIANTS",

		value: "15",

		provenance: Error,
	},
];

/**
 * The two paths, named at equal rank.
 *
 * Neither pod is marked `subject`: a renderer call and an extension call are two
 * ways to reach the same capability, not a fast path and a slow one. The gutter
 * carries the shorter form of the one thing they share - both end in `Mountain`,
 * or in its declared absence.
 */
export const Paths: Pair = {
	left: {
		label: "PATH A / THE RENDERER",

		body: "A workbench service in `Wind` calls a channel through `TauriChannel`. Stub-listed commands answer locally; routed channels dispatch by the resolved tier to `MountainIPCInvoke` over Tauri `invoke()` by default (or to `Vine.RendererService.Call` on a `VineGRPC`/`VineGRPCWeb` route). The command is a string and the arguments are a JSON array, and `MountainIPCInvoke::Fn` routes the string through one dispatch table. The answer is a JSON value or a string.",

		note: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD",

		state: "active",
	},

	right: {
		label: "PATH B / THE EXTENSION HOST",

		body: "An extension calls `vscode.*` in `Cocoon`, and `Relay.ts` turns a `MainContext` relay call into a `GenericRequest` - an identifier, a method name and a JSON byte array - and sends it over gRPC to port 50051 through `ProcessMountainRequest`. `Mountain` answers with a `GenericResponse` carrying either a result or an `RPCError`. A `-32601`/`Unimplemented`/`Method ... not found` reply is recorded as `Passthrough` and resolves `undefined`; other failures propagate.",

		note: "LAND/ELEMENT/COCOON/SOURCE/PROTOCOL/RELAY.TS",

		state: "active",
	},

	caption:
		"Two paths, one destination. A renderer call and an extension call both end in `Mountain`, and the difference is the mechanism: a Tauri command on a named string (or `RendererService` on the Vine gRPC transport), or a protobuf request on a method name. The renderer path also has a tier that can route to `Cocoon` through `cocoon:request`; the extension path's unknown-method reply resolves `undefined`.",

	relation: "BOTH END IN THE HOST",

	// The pair is a section of the band above it, so its labels are that
	// section's headings - `h3` under the band's `h2`.
	heading: "h3",
};

/**
 * The three things every stage of either path answers.
 *
 * A register rather than a paragraph because the three are the three questions a
 * reader debugging a call asks in order: where am I, what is the value on the
 * wire, and who answers.
 */
export const PathRows: readonly LedgerRow[] = [
	{
		key: "STARTS IN:",

		value: "WIND OR COCOON",

		note: "the renderer's `TauriChannel` service layer, or the extension host's relay",
	},

	{
		key: "CARRIES:",

		value: "A NAME AND A PAYLOAD",

		note: "a command string plus a JSON array, or a method name plus a JSON byte array",
	},

	{
		key: "ANSWERS:",

		value: "MOUNTAIN",

		note: "one handler per name, in a match block or behind a gRPC service",
	},

	{
		key: "OR:",

		value: "COCOON, VIA cocoon:request",

		note: "on the renderer path when the resolved tier is Node, or on NodeDeferred after a miss or error; not a fallback of the extension path",
	},

	{
		key: "NEVER:",

		value: "A REFERENCE",

		note: "nothing crosses a boundary by pointer - every argument is serialised on one side and read on the other",
	},
];

/**
 * The renderer path, as five stages.
 *
 * Five because the tree makes five moves, and each one is a different file: the
 * service, the wire string, the invoke, the dispatch, the handler. A reader
 * looking for where a command's name is decided finds it at stage two; a reader
 * looking for where it is routed finds it at stage four. `detail` carries the
 * file so the rail stays five one-line steps rather than five paragraphs.
 */
export const RendererStages: readonly Stage[] = [
	{
		index: "01",

		label: "THE SERVICE",

		line: "A `Wind` workbench service is asked for the capability.",

		detail: "`Wind` is the renderer's TypeScript compatibility and IPC layer (`@codeeditorland/wind`, with no Effect-TS dependency at this HEAD). `TauriChannel` answers stub-listed commands locally and routes the rest through the resolved tier and transport.",

		state: "verified",
	},

	{
		index: "02",

		label: "THE WIRE STRING",

		line: "The service picks its command name from a constant.",

		detail: "A read picks its wire string from `MountainCommands.READ` rather than typing the string at the call site - which is what makes a command name a fact with one owner instead of a literal in two files that can drift.",

		state: "verified",
	},

	{
		index: "03",

		label: "THE INVOKE",

		line: "`invoke()` crosses the webview boundary with a name and a JSON array; a Vine gRPC route uses `RendererService.Call` instead.",

		detail: "The default `TauriMountainDispatch` sends `MountainIPCInvoke` through `@tauri-apps/api`'s `invoke()`, taking a command string and a JSON array with no port or socket. A service constructed with `CreategRPCMountainDispatch(client)` on a `VineGRPC`/`VineGRPCWeb` route sends the same methods through `Vine.RendererService.Call`/`Notify` over gRPC.",

		state: "verified",
	},

	{
		index: "04",

		label: "THE DISPATCH",

		line: "`MountainIPCInvoke::Fn` routes the command string through one dispatch table.",

		detail: "`DispatchMatch/Invoke/MountainIPCInvoke.rs` holds the routing table as a `Compositional::Trigger!` over `command.as_str()`. Its rows match command constants, literal names, prefix guards and argument-shape guards; tier gates for subsystem families are evaluated before the Mountain-native arms. The old literal count of command names and match arms is no longer a verified figure and is not printed.",

		state: "verified",
	},

	{
		index: "05",

		label: "THE HANDLER",

		line: "A subsystem atom runs, and answers with a JSON value.",

		detail: "`WindServiceHandlers.rs` declares twelve child modules: `DispatchMatch`, `Entry`, `Dispatch`, `Shared`, `Native`, `Process`, `Editor`, `Workspace`, `ExtensionManagement`, `UserData`, `Telemetry` and `SourceControl`. Each category owns its handler atoms. The return type is `Result<serde_json::Value, String>`, so a failure is a string at this boundary and not a typed error.",

		state: "verified",
	},
];

/**
 * The dispatch entry point, verbatim.
 *
 * A well because the two signatures are the whole contract of this path: a
 * reader implementing a command needs the argument order and the error type, and
 * neither is guessable from prose.
 */
export const DispatchWell = {
	label: "THE ENTRY POINT",

	language: "rust",

	lines: [
		"pub async fn Fn(",
		"    ApplicationHandle: tauri::AppHandle,",
		"    command: String,",
		"    Arguments: Vec<serde_json::Value>,",
		") -> Result<serde_json::Value, String>",
		"",
		"pub async fn Fn(",
		"    ApplicationHandle: tauri::AppHandle,",
		"    command: String,",
		"    Arguments: Vec<serde_json::Value>,",
		"    CorrelationID: Option<String>,",
		") -> Result<serde_json::Value, String>",
	],

	source: `LAND/ELEMENT/MOUNTAIN/CONFIGURATION/SOURCE/IPC/WINDSERVICEHANDLERS/ENTRY${Quad}TWO ENTRY SIGNATURES, VERBATIM`,

	note: "The uncorrelated and correlated `Entry` wrappers both forward to `DispatchMatch::Invoke::MountainIPCInvoke::Fn`; the correlated form carries the cancellation id the request arrived with.",

	copy: true,
} as const;

/**
 * The extension path, as five stages.
 *
 * The same five positions as the renderer path, deliberately: a reader comparing
 * the two rails should see the same question answered at the same step. Stage
 * three is where they diverge - a method name instead of a command string, and a
 * protobuf field instead of a JSON array.
 */
export const ExtensionStages: readonly Stage[] = [
	{
		index: "01",

		label: "THE EXTENSION",

		line: "An extension calls a `vscode.*` method in the extension host.",

		detail: "`Cocoon` loads the stock VS Code `extHost*.ts` sources and supplies the RPC glue beside them, so the API an extension was written against is the API it calls.",

		state: "verified",
	},

	{
		index: "02",

		label: "THE RELAY",

		line: "`Relay.ts` normalizes the `MainContext` call into a Mountain method and parameter payload.",

		detail: "A `MainContext` `Relay` call is forwarded by `Element/Cocoon/Source/Protocol/Relay.ts` to `Vine.CocoonService/ProcessMountainRequest` using the shape-aware `RelayMethod` / `RelayParameters` normalization. This path does not fall back to Node: a Mountain `-32601`/`Unimplemented`/`Method ... not found` reply is recorded as `Passthrough` and resolves `undefined`.",

		state: "verified",
	},

	{
		index: "03",

		label: "THE REQUEST",

		line: "A `GenericRequest` carries the identifier, the method and a JSON byte array.",

		detail: "`RequestIdentifier` is a `uint64` the response must carry back; `Method` is the handler name, spelled as the host knows it - `Workspace.FindTextInFiles`, not `workspace.findTextInFiles`; `Parameter` is the arguments JSON-serialised into `bytes`.",

		state: "verified",
	},

	{
		index: "04",

		label: "THE CROSSING",

		line: "gRPC carries it to port 50051, or to 50052 in the other direction.",

		detail: "`Mountain` binds 50051 and `Cocoon` binds 50052, and each hosts the service the other calls. The streaming channel multiplexes every notification, request and response over one h2 stream, routing by `correlation_id` or by channel.",

		state: "verified",
	},

	{
		index: "05",

		label: "THE ANSWER",

		line: "A `GenericResponse` carries the result or an optional `RPCError`; an unknown method resolves `undefined` as `Passthrough`.",

		detail: "`Result` is the JSON-serialised value; `error` is present only on failure, and it is a `RPCError` with a numeric `Code`, a `Message` and optional `Data`. A `-32601`/`Unimplemented`/`Method ... not found` reply is recorded as `Passthrough` and resolves `undefined`; any other failure records `Relay:Failed` and propagates.",

		state: "verified",
	},
];

/**
 * The request and the response, as the fields a reader has to fill.
 *
 * A well rather than a table because this is what a caller writes, not what it
 * looks up: the two shapes printed together are the whole of the wire format for
 * a unary call, and a table would separate them by four rows of prose.
 */
export const ExchangeWell = {
	label: "THE EXCHANGE",

	language: "proto",

	lines: [
		"message GenericRequest {",
		"  uint64 RequestIdentifier = 1;",
		"  string Method = 2;",
		"  bytes Parameter = 3;   // JSON-serialised arguments",
		"}",
		"",
		"message GenericResponse {",
		"  uint64 RequestIdentifier = 1;",
		"  bytes Result = 2;      // JSON-serialised result",
		"  optional RPCError error = 3;",
		"}",
	],

	source: "LAND/ELEMENT/VINE/PROTO/VINE.PROTO",

	note: "`error` is `optional`, so a successful response carries no error field at all rather than an empty one - which is why a client must test for presence and not for emptiness.",

	copy: true,
} as const;

/**
 * The branches, in the order a call meets them.
 *
 * Five rows, and each is a decision with a condition, an outcome and a file. The
 * order is the order a call encounters them: the tier switch is read before the
 * call leaves, the unknown-method branch is taken on the answer, and the two
 * channel rows are about a call that is already in flight.
 */
export const BranchColumns: readonly MatrixColumn[] = [
	{ label: "CONDITION", ink: "Accent" },

	{ label: "WHAT HAPPENS" },

	{ label: "OWNER", ink: "MuteForeground" },
];

export const BranchRows: readonly MatrixRow[] = [
	{
		label: "TierIPC=Mountain",

		cells: [
			"the default",
			"every IPC call routes to `Mountain`",
			"`.env.Land`",
		],
	},

	{
		label: "TierIPC=NodeDeferred",

		cells: [
			"a gradual migration",
			"`Mountain` first; on `undefined` or error, fall back to `Cocoon` through the `cocoon:request` bridge",
			"`.env.Land`",
		],
	},

	{
		label: "TierIPC=Node",

		cells: [
			"a handler that lives in the extension host",
			"every call routes to `Cocoon` through `cocoon:request` and `Mountain` is bypassed",
			"`.env.Land`",
		],
	},

	{
		label: "Tier<Subsystem>",

		cells: [
			"one channel prefix differs from the global",
			"the per-subsystem variable wins - `TierTasks=Node` and `TierAuth=Node` are the shipped exceptions to the `Mountain` default",
			"`.env.Land`",
		],
	},

	{
		label: "Mountain-owned prefix",

		cells: [
			"`nativeHost`, `window`, `nativeDialog` or `dialog`",
			"pinned to `Mountain` even when the tier says `Node`; Cocoon would answer `null` for these native capabilities",
			"`Wind` `_ResolveTierForRoute`",
		],
	},

	{
		label: "WebSocket tier",

		cells: [
			"the resolved tier is `WebSocket`, `TierWebSocket` is not `Disabled` and Mist is available",
			"the call goes through the Mist WebSocket transport; otherwise it falls through to the normal route",
			"`Wind` `TauriChannel`",
		],
	},

	{
		label: "Unknown method",

		cells: [
			"`Mountain` answers `-32601` / `Unimplemented` / `Method ... not found`",
			"`Relay` records `Passthrough` and resolves `undefined`; any other failure records `Relay:Failed` and propagates",
			Relay,
		],
	},

	{
		label: "Stale channel",

		cells: [
			"a frame arrives on a pre-reconnect stream",
			"`ChannelId` no longer matches the id observed at channel-open time, so the frame is detectable as stale",
			"LAND/ELEMENT/VINE/PROTO/VINE.PROTO",
		],
	},

	{
		label: "Cancel",

		cells: [
			"a long-running request must stop",
			"`CancelOperation` asks by identifier, best-effort - the receiver chooses whether to honour it",
			"LAND/ELEMENT/VINE/PROTO/VINE.PROTO",
		],
	},
];
/**
 * The five failures a caller has to decide about.
 *
 * Five of the fifteen variants in `VineError.rs`, and the split is the error type's
 * own: these are the ones whose recoverability predicate a caller can act on.
 * Each carries the variant's own name, the symptom as the message renders it,
 * the cause, the next step, and the state word the block prints - `INTERRUPTED`
 * for a call that stopped, `UNAVAILABLE` for one that cannot be made at all.
 */
export const Failures: readonly Failure[] = [
	{
		index: "FAILURE_01",

		name: "THE SIDECAR IS NOT IN THE POOL",

		symptom:
			"SideCar '<name>' not found or its gRPC client channel is not ready.",

		cause: "`ClientNotConnected` - the connection pool has no entry for that sidecar, which happens when the call is made before `ConnectToSideCar` has completed. `Cocoon` binds its own server before it connects for exactly this reason.",

		next: "Wait for `WaitForClientConnection` rather than retrying the call: the pool is the readiness signal, and a retry against an unconnected pool burns the same failure.",

		state: "unavailable",

		source: `${Error}${Quad}LAND/ELEMENT/VINE/CONFIGURATION/SOURCE/CLIENT/CONNECTION/WAITFORCLIENTCONNECTION.RS`,
	},

	{
		index: "FAILURE_02",

		name: "THE CONNECTION DROPS",

		symptom: "Connection to sidecar '<name>' was lost",

		cause: "`ConnectionLost` - an established channel went away, typically because the sidecar process exited. It is recoverable, which is why the pool reconnects with exponential backoff instead of surfacing it.",

		next: "Treat it as recoverable and let the pool reconnect; a caller that surfaces this failure to the reader is reporting a state the client is already fixing.",

		state: "interrupted",

		source: Error,
	},

	{
		index: "FAILURE_03",

		name: "THE CALL OUTLIVES ITS BUDGET",

		symptom:
			"Request to sidecar '<name>' (method: '<method>') timed out after <n>ms",

		cause: "`RequestTimeout` - the request exceeded the timeout its dispatch was given. The message carries the sidecar, the method and the budget, so a reader can tell a slow handler from a short timeout without reading the caller.",

		next: "Retry with a longer budget only if the method is known to be slow; otherwise the timeout is the finding, and the handler is the place to look.",

		state: "interrupted",

		source: "LAND/ELEMENT/VINE/CONFIGURATION/SOURCE/CLIENT/DISPATCH/SENDREQUEST.RS",
	},

	{
		index: "FAILURE_04",

		name: "THE PAYLOAD IS TOO LARGE",

		symptom:
			"Message size <actual> bytes exceeds maximum allowed size <max> bytes",

		cause: "`MessageTooLarge` - the encoded message exceeded `MAX_MESSAGE_SIZE`, which is 4 MB. The limit is applied per service wrapper before `add_service`, so the failure is raised at the envelope boundary rather than inside a handler.",

		next: "Nothing on the wire is chunked - a payload over the limit has to be sent as a reference the far side can fetch, or the operation has to move to a channel that is not one message.",

		state: "unavailable",

		source: `${Error}${Quad}LAND/ELEMENT/VINE/CONFIGURATION/SOURCE/POLICY/TRANSPORT/MAXMESSAGEBYTES.RS`,
	},

	{
		index: "FAILURE_05",

		name: "THE MESSAGE WILL NOT DECODE",

		symptom: "JSON serialization error for gRPC payload: <detail>",

		cause: "`SerializationError` - `Parameter` and `Result` are JSON inside a `bytes` field, so a payload that is not valid JSON fails on the far side rather than at the call site. This is the cost of a generic envelope: the schema checks the frame and not the contents.",

		next: "Read the `detail` against the method's own argument shape - the failure names the decode, not the argument, and the argument is what a reader has to compare.",

		state: "interrupted",

		source: Error,
	},
];

/**
 * Where the claim can be checked.
 *
 * Four files, in the order a reader opens them to follow one call: the manual
 * that owns the path, the dispatch table, the fallback, and the error type.
 */
export const SourceTrace: Trace = {
	label: "/THE CALL",

	steps: [
		{
			index: "01",

			path: "Source/Content/doc/architecture.md",

			note: "THE PROCESS MODEL, THE IPC MATRIX AND THE TIER SWITCH",
		},

		{
			index: "02",

			path: "Land/Element/Mountain/Configuration/Source/IPC/WindServiceHandlers/DispatchMatch/Invoke/MountainIPCInvoke.rs",

			note: "THE RENDERER PATH'S ROUTING TABLE",
		},

		{
			index: "03",

			path: "Land/Element/Cocoon/Source/Protocol/Relay.ts",

			note: "THE EXTENSION PATH'S RELAY AND ITS PASSTHROUGH RULE",
		},

		{
			index: "04",

			path: "Land/Element/Vine/Configuration/Source/Error/VineError.rs",

			note: "THE FIFTEEN VARIANTS AND THEIR RECOVERABILITY",
		},
	],

	source: `${Dispatch}${Quad}${Relay}${Quad}A STAGE IS A DECLARATION READ OUT OF SOURCE, NOT A CAPTURED RUN`,
};

/** The page's artifact record. */
export const Record: Hero = {
	index: "WORKFLOW_01",

	claim: "TWO PATHS, ONE DESTINATION",

	route: "/WORKFLOW:TRACED",

	status: { state: "active", tone: "specimen" },

	seal: "Land",

	metadata: [
		{
			key: "PATHS:",

			value: "2",

			note: "a Tauri command from the renderer, a gRPC request from the host",
		},

		{
			key: "STAGES:",

			value: "5",

			note: "per path, the same five questions answered at the same step",
		},

		{
			key: "COMMANDS:",

			value: "1 TABLE",

			note: "one dispatch table in `MountainIPCInvoke.rs`; literal command and arm counts are not printed",
		},

		{
			key: "BRANCHES:",

			value: "9",

			note: "three global tier values, a per-subsystem override, Mountain-owned prefixes, the WebSocket tier, the relay's unknown-method rule, and two in-flight conditions",
		},

		{
			key: "FAILURES:",

			value: "5",

			note: "the variants a caller can act on, of fifteen declared",
		},

		{
			key: "LICENCE:",

			value: "CC0",

			links: [{ text: "CC0", href: "/License" }],
		},
	],

	relation: "LAND:",

	proposition: "FOLLOW THE CALL",
};

/** One row of the page's rail. */
export interface RailRow {
	readonly mark?: string;

	readonly label: string;

	readonly meta?: string;

	readonly href?: string;

	readonly note?: string;
}

/** The rail: the page's five chapters as positions, each with its own count. */
export const Rail: readonly RailRow[] = [
	{
		mark: "/",

		label: "THE TWO PATHS",

		meta: "02",

		href: "#pathsHeading",

		note: "A Tauri command and a gRPC request, at equal rank",
	},

	{
		mark: "/",

		label: "THE RENDERER PATH",

		meta: String(RendererStages.length).padStart(2, "0"),

		href: "#rendererHeading",

		note: "Service, wire string, invoke, dispatch, handler",
	},

	{
		mark: "/",

		label: "THE EXTENSION PATH",

		meta: String(ExtensionStages.length).padStart(2, "0"),

		href: "#extensionHeading",

		note: "Extension, relay, request, crossing, answer",
	},

	{
		mark: "/",

		label: "THE BRANCHES",

		meta: String(BranchRows.length).padStart(2, "0"),

		href: "#branchesHeading",

		note: "The tier switch, the fallback, and four in-flight conditions",
	},

	{
		mark: "/",

		label: "THE FAILURES",

		meta: String(Failures.length).padStart(2, "0"),

		href: "#failuresHeading",

		note: "Five conditions with a cause and a next step",
	},
];

/**
 * The page's five movements.
 *
 * `turn`, `break`, `rest`, `beat`, `break` - the fifth band re-opens a rung the
 * second used, which the ladder allows because no two ADJACENT bands share one.
 * The first band is `flush`: the header already ends the page.
 */
export const Bands = {
	Paths: {
		id: "paths",

		kicker: "/THE TWO PATHS",

		interval: "turn",

		heading: "A call leaves by one of two doors",

		standfirst:
			"The workbench is one process and the extension host is another, and each has its own way of asking the host for something. The renderer sends a Tauri command: a name and a JSON array. The extension host sends a gRPC request: a name, an identifier and a JSON byte array. Both end in the same place.",

		footnote: `SOURCE: SOURCE/CONTENT/DOC/ARCHITECTURE.MD${Quad}NEITHER PATH IS A FAST PATH AND A SLOW ONE${Quad}THE FALLBACK IS THE NEXT CHAPTER`,

		tone: "flush",
	} satisfies Band,

	Renderer: {
		id: "renderer",

		kicker: "/THE RENDERER PATH",

		interval: "break",

		heading: "Five moves, and the fourth is a match block",

		standfirst:
			"A workbench service picks a command name from a constant, hands it to `invoke()`, and `MountainIPCInvoke::Fn` routes it through one dispatch table in one file. The rail is five one-line steps because that is what a reader debugging a call needs: the position, not a paragraph about the position.",

		footnote: `SOURCE: ${Dispatch}${Quad}THE DISPATCH TABLE'S OWN HEADER FORBIDS A NEW ARM THERE${Quad}A FAILURE AT THIS BOUNDARY IS A STRING`,

		tone: "paper",
	} satisfies Band,

	Extension: {
		id: "extension",

		kicker: "/THE EXTENSION PATH",

		interval: "rest",

		heading: "The same five questions, one field different",

		standfirst:
			"The extension path answers the same five questions at the same five steps, which is what makes the two rails comparable. The divergence is at stage three: a method name instead of a command string, and a protobuf field instead of a JSON array - so the frame is checked by the schema and the contents are checked by nobody until the far side decodes them.",

		footnote: `SOURCE: LAND/ELEMENT/VINE/PROTO/VINE.PROTO${Quad}${Relay}${Quad}THE SCHEMA CHECKS THE FRAME, NOT THE CONTENTS`,

		tone: "canvas",
	} satisfies Band,

	Branches: {
		id: "branches",

		kicker: "/THE BRANCHES",

		interval: "beat",

		heading: "Where the path forks",

		standfirst:
			"Nine conditions change what a call does: global and per-subsystem tier switches read before the call leaves, Mountain-owned prefixes pinned to the host, the WebSocket tier, the relay's unknown-method rule, and two conditions on a call already in flight. The switches are runtime variables - no rebuild - which is why the same build can serve a handler from the host or route it to the extension host.",

		footnote: `SOURCE: SOURCE/CONTENT/DOC/ARCHITECTURE.MD${Quad}${Relay}${Quad}A TIER VARIABLE IS READ AT RUNTIME AND NEVER AT BUILD`,

		tone: "paper",
	} satisfies Band,

	Failures: {
		id: "failures",

		kicker: "/THE FAILURES",

		interval: "break",

		heading: "Five conditions with a next step",

		standfirst:
			"`VineError.rs` declares fifteen variants and gives each a recoverability predicate. These are the five a caller has to decide about, because the other ten are conditions it cannot act on. Each row prints the variant's own message, the cause the tree states, and the step its recovery names - a failure written as prose loses the next step.",

		footnote: `SOURCE: ${Error}${Quad}A RECOVERABLE FAILURE IS THE POOL'S TO FIX, NOT THE READER'S${Quad}A DEAD END WOULD BE THE ABSENCE OF A DESIGN`,

		tone: "canvas",
	} satisfies Band,
} as const;

/** The page's onward register. */
export const WorkflowOnward = {
	rows: [
		{
			mark: "/",

			want: "THE CONTRACT ON THE WIRE",

			where: "PROTOCOL",

			href: "/Protocol",

			note: "The 13 generic RPCs the paths can reach, and the envelopes they carry.",
		},

		{
			mark: "/",

			want: "WHO IS ON THE FAR SIDE",

			where: "SYSTEM",

			href: "/System",

			note: "The capability domains, the traits that declare them and the host that implements them.",
		},

		{
			mark: "/",

			want: "THE ROUTING DECISION IN FULL",

			where: "COMPATIBILITY",

			href: "/Compatibility",

			note: "The two extension tracks, the per-call rule and the coverage figure.",
		},

		{
			mark: "/",

			want: "THE MANUAL'S OWN WALK",

			where: "ARCHITECTURE",

			href: "/Doc/architecture",

			note: "One operation followed in prose, and the trait tree this page's owner column reads.",
		},
	],

	copy: {
		index: "ONWARD / 04",

		label: "/THE WIRE AND THE OWNER",

		statement:
			"A sequence is only checkable against the things at its ends: the contract it crosses and the element that answers it. This page ends where those two begin, and neither is a place it can describe for you.",

		note: `SOURCE: SOURCE/CONTENT/WORKFLOW/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,

		empty: "Nothing to hand over: every destination this register would list is the page you are on.",
	},
} as const;

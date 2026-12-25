import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordFailure } from "./RecordFailure_Cc93jg6I.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordPair } from "./RecordPair_BybnIbCH.mjs";
import { t as $$RecordStage } from "./RecordStage_zBtwxQbR.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
// Source/Content/Workflow/Page.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/** The dispatch table every renderer call lands in. */
var Dispatch = "LAND/ELEMENT/MOUNTAIN/SOURCE/IPC/WINDSERVICEHANDLERS/DISPATCHMATCH.RS";
/** The fallback that makes the extension path a branch. */
var Dual = "LAND/ELEMENT/COCOON/SOURCE/SERVICES/DUAL/TRACK.TS";
/** The error type whose variants the failure band prints. */
var Error = "LAND/ELEMENT/VINE/SOURCE/ERROR.RS";
/**
* The workflow's own extent.
*
* Seven, and the two that are not a stage count are the two a reader will not
* find by reading one file: 154 command names across 277 match arms in one file,
* and 3 the number of values the `TierIPC` switch accepts. `STAGES` is per path, not
* total, because the two paths are read separately and a sum would imply they
* run one after the other.
*/
var Measures = [
	{
		label: "PATHS",
		value: "2",
		provenance: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD",
		lead: true
	},
	{
		label: "STAGES",
		value: "5",
		unit: "PER PATH",
		provenance: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD"
	},
	{
		label: "COMMANDS",
		value: "154",
		provenance: Dispatch
	},
	{
		label: "ARMS",
		value: "277",
		provenance: Dispatch
	},
	{
		label: "SUBSYSTEMS",
		value: "31",
		unit: "MODULES",
		provenance: "LAND/ELEMENT/MOUNTAIN/SOURCE/IPC/WINDSERVICEHANDLERS/MOD.RS"
	},
	{
		label: "TIER VALUES",
		value: "3",
		provenance: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD"
	},
	{
		label: "ERROR VARIANTS",
		value: "14",
		provenance: Error
	}
];
/**
* The two paths, named at equal rank.
*
* Neither pod is marked `subject`: a renderer call and an extension call are two
* ways to reach the same capability, not a fast path and a slow one. The gutter
* carries the shorter form of the one thing they share - both end in `Mountain`,
* or in its declared absence.
*/
var Paths = {
	left: {
		label: "PATH A / THE RENDERER",
		body: "A workbench service in `Wind` calls a Tauri command through `invoke()`. The command is a string and the arguments are a JSON array, and both land in one function in `Mountain` - `mountain_ipc_invoke` - whose match block routes the string to a handler. The answer is a JSON value or a string, and there is no port involved: this is in-process IPC between the webview and its host.",
		note: "SOURCE/CONTENT/DOC/ARCHITECTURE.MD",
		state: "active"
	},
	right: {
		label: "PATH B / THE EXTENSION HOST",
		body: "An extension calls `vscode.*` in `Cocoon`, and the shim turns it into a `GenericRequest` - an identifier, a method name and a JSON byte array - and sends it over gRPC to port 50051. `Mountain` answers with a `GenericResponse` carrying either a result or an `RPCError`. When `Mountain` has no handler for the method, the shim runs a Node implementation in `Cocoon` instead.",
		note: "LAND/ELEMENT/COCOON/SOURCE/SERVICES/DUAL/TRACK.TS",
		state: "active"
	},
	caption: "Two paths, one destination. A renderer call and an extension call both end in `Mountain`, and the difference is the mechanism: a Tauri command on a named string, or a protobuf request on a method name. The extension path has a third ending the renderer path does not - the Node fallback - and it is the next chapter's subject.",
	relation: "BOTH END IN THE HOST",
	heading: "h3"
};
/**
* The three things every stage of either path answers.
*
* A register rather than a paragraph because the three are the three questions a
* reader debugging a call asks in order: where am I, what is the value on the
* wire, and who answers.
*/
var PathRows = [
	{
		key: "STARTS IN:",
		value: "WIND OR COCOON",
		note: "the renderer's service layer, or the extension host's `vscode` shim"
	},
	{
		key: "CARRIES:",
		value: "A NAME AND A PAYLOAD",
		note: "a command string plus a JSON array, or a method name plus a JSON byte array"
	},
	{
		key: "ANSWERS:",
		value: "MOUNTAIN",
		note: "one handler per name, in a match block or behind a gRPC service"
	},
	{
		key: "OR:",
		value: "COCOON, IN NODE",
		note: "only on the extension path, and only when `Mountain` reports the method unknown"
	},
	{
		key: "NEVER:",
		value: "A REFERENCE",
		note: "nothing crosses a boundary by pointer - every argument is serialised on one side and read on the other"
	}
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
var RendererStages = [
	{
		index: "01",
		label: "THE SERVICE",
		line: "A `Wind` effect service is asked for the capability.",
		detail: "`Wind` implements roughly forty effect services - `IPC`, `Configuration`, `Editor`, `Terminal`, `Clipboard`, `Dialog`, `FileSystem`, `Window` - composed into three layer stacks. `TauriLiveLayer` is the one a shipped build uses, backed by an eager `ManagedRuntime` held on `globalThis.__CEL_WIND_RUNTIME__` so a service lookup costs no construction.",
		state: "verified"
	},
	{
		index: "02",
		label: "THE WIRE STRING",
		line: "The service picks its command name from a constant.",
		detail: "A read picks its wire string from `MountainCommands.READ` rather than typing the string at the call site - which is what makes a command name a fact with one owner instead of a literal in two files that can drift.",
		state: "verified"
	},
	{
		index: "03",
		label: "THE INVOKE",
		line: "`invoke()` crosses the webview boundary with a name and a JSON array.",
		detail: "`@tauri-apps/api`'s `invoke()` is the only door out of the renderer. It takes the command string and a JSON array of arguments, and it has no port and no socket: the webview and its host share a process boundary the platform provides.",
		state: "verified"
	},
	{
		index: "04",
		label: "THE DISPATCH",
		line: "`mountain_ipc_invoke` matches the string against one of 154 command names.",
		detail: "One file in `DispatchMatch.rs` - 2,669 lines, 277 match arms - holds the routing table, and 154 distinct command literals are its keys. Its own header forbids adding an arm there: a new command is a subsystem atom under `WindServiceHandlers/<Subsystem>/` and the arm delegates to it.",
		state: "verified"
	},
	{
		index: "05",
		label: "THE HANDLER",
		line: "A subsystem atom runs, and answers with a JSON value.",
		detail: "Thirty-one modules - `FileSystem`, `Terminal`, `Search`, `Git`, `Storage`, `TreeView`, `Update` and the rest - each hold their own atoms. The return type is `Result<serde_json::Value, String>`, so a failure is a string at this boundary and not a typed error.",
		state: "verified"
	}
];
/**
* The dispatch entry point, verbatim.
*
* A well because the two signatures are the whole contract of this path: a
* reader implementing a command needs the argument order and the error type, and
* neither is guessable from prose.
*/
var DispatchWell = {
	label: "THE ENTRY POINT",
	language: "rust",
	lines: [
		"pub async fn mountain_ipc_invoke(",
		"    ApplicationHandle: tauri::AppHandle,",
		"    command: String,",
		"    Arguments: Vec<serde_json::Value>,",
		") -> Result<serde_json::Value, String>",
		"",
		"pub fn register_wind_ipc_handlers(",
		"    ApplicationHandle: &tauri::AppHandle,",
		") -> Result<(), String>"
	],
	source: `${Dispatch}${Quad}TWO SIGNATURES, VERBATIM`,
	note: "`register_wind_ipc_handlers` is what makes the arms reachable at all: a handler that is declared and never registered is a command that fails on the first call.",
	copy: true
};
/**
* The extension path, as five stages.
*
* The same five positions as the renderer path, deliberately: a reader comparing
* the two rails should see the same question answered at the same step. Stage
* three is where they diverge - a method name instead of a command string, and a
* protobuf field instead of a JSON array.
*/
var ExtensionStages = [
	{
		index: "01",
		label: "THE EXTENSION",
		line: "An extension calls a `vscode.*` method in the extension host.",
		detail: "`Cocoon` loads the stock VS Code `extHost*.ts` sources and supplies the RPC glue beside them, so the API an extension was written against is the API it calls.",
		state: "verified"
	},
	{
		index: "02",
		label: "THE SHIM",
		line: "The shim decides: `Mountain` first, Node second.",
		detail: "`TryMountainThenNode` wraps the call. It is the only decision on this path, and it is made per method rather than per namespace.",
		state: "verified"
	},
	{
		index: "03",
		label: "THE REQUEST",
		line: "A `GenericRequest` carries the identifier, the method and a JSON byte array.",
		detail: "`RequestIdentifier` is a `uint64` the response must carry back; `Method` is the handler name, spelled as the host knows it - `Workspace.FindTextInFiles`, not `workspace.findTextInFiles`; `Parameter` is the arguments JSON-serialised into `bytes`.",
		state: "verified"
	},
	{
		index: "04",
		label: "THE CROSSING",
		line: "gRPC carries it to port 50051, or to 50052 in the other direction.",
		detail: "`Mountain` binds 50051 and `Cocoon` binds 50052, and each hosts the service the other calls. The streaming channel multiplexes every notification, request and response over one h2 stream, routing by `correlation_id` or by channel.",
		state: "verified"
	},
	{
		index: "05",
		label: "THE ANSWER",
		line: "A `GenericResponse` carries the result, or an `RPCError`.",
		detail: "`Result` is the JSON-serialised value; `error` is present only on failure, and it is a `RPCError` with a numeric `Code`, a `Message` and optional `Data` - shaped as a JSON-RPC error object rather than as a string.",
		state: "verified"
	}
];
/**
* The request and the response, as the fields a reader has to fill.
*
* A well rather than a table because this is what a caller writes, not what it
* looks up: the two shapes printed together are the whole of the wire format for
* a unary call, and a table would separate them by four rows of prose.
*/
var ExchangeWell = {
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
		"}"
	],
	source: "LAND/ELEMENT/VINE/PROTO/VINE.PROTO",
	note: "`error` is `optional`, so a successful response carries no error field at all rather than an empty one - which is why a client must test for presence and not for emptiness.",
	copy: true
};
/**
* The branches, in the order a call meets them.
*
* Five rows, and each is a decision with a condition, an outcome and a file. The
* order is the order a call encounters them: the tier switch is read before the
* call leaves, the unknown-method branch is taken on the answer, and the two
* channel rows are about a call that is already in flight.
*/
var BranchColumns = [
	{
		label: "CONDITION",
		ink: "Accent"
	},
	{ label: "WHAT HAPPENS" },
	{
		label: "OWNER",
		ink: "MuteForeground"
	}
];
var BranchRows = [
	{
		label: "TierIPC=Mountain",
		cells: [
			"the default",
			"every IPC call routes to `Mountain`",
			"`.env.Land`"
		]
	},
	{
		label: "TierIPC=NodeDeferred",
		cells: [
			"a gradual migration",
			"`Mountain` first; on a miss or an `undefined` return, the `cocoon:request` bridge",
			"`.env.Land`"
		]
	},
	{
		label: "TierIPC=Node",
		cells: [
			"a handler that lives in the extension host",
			"every call routes to `Cocoon` directly and `Mountain` is bypassed",
			"`.env.Land`"
		]
	},
	{
		label: "Tier<Subsystem>",
		cells: [
			"one channel prefix differs from the global",
			"the per-subsystem variable wins - `TierTasks=Node` and `TierAuth=Node` are the defaults even when `TierIPC=Mountain`",
			"`.env.Land`"
		]
	},
	{
		label: "Unknown method",
		cells: [
			"`Mountain` has no handler for the name",
			"`IsUnknownMethodError` is true, `LogRoute` records `node-fallback`, and the Node implementation runs",
			Dual
		]
	},
	{
		label: "Both fail",
		cells: [
			"the Node fallback throws too",
			"the original error propagates and `LogRoute` records `route=error`",
			Dual
		]
	},
	{
		label: "Stale channel",
		cells: [
			"a frame arrives on a pre-reconnect stream",
			"`ChannelId` no longer matches the id observed at channel-open time, so the frame is detectable as stale",
			"LAND/ELEMENT/VINE/PROTO/VINE.PROTO"
		]
	},
	{
		label: "Cancel",
		cells: [
			"a long-running request must stop",
			"`CancelOperation` asks by identifier, best-effort - the receiver chooses whether to honour it",
			"LAND/ELEMENT/VINE/PROTO/VINE.PROTO"
		]
	}
];
/**
* The five failures a caller has to decide about.
*
* Five of the fourteen variants in `Error.rs`, and the split is the error type's
* own: these are the ones whose recoverability predicate a caller can act on.
* Each carries the variant's own name, the symptom as the message renders it,
* the cause, the next step, and the state word the block prints - `INTERRUPTED`
* for a call that stopped, `UNAVAILABLE` for one that cannot be made at all.
*/
var Failures = [
	{
		index: "FAILURE_01",
		name: "THE SIDECAR IS NOT IN THE POOL",
		symptom: "SideCar '<name>' not found or its gRPC client channel is not ready.",
		cause: "`ClientNotConnected` - the connection pool has no entry for that sidecar, which happens when the call is made before `ConnectToSideCar` has completed. `Cocoon` binds its own server before it connects for exactly this reason.",
		next: "Wait for `WaitForClientConnection` rather than retrying the call: the pool is the readiness signal, and a retry against an unconnected pool burns the same failure.",
		state: "unavailable",
		source: `${Error}${Quad}LAND/ELEMENT/VINE/SOURCE/CLIENT/WAITFORCLIENTCONNECTION.RS`
	},
	{
		index: "FAILURE_02",
		name: "THE CONNECTION DROPS",
		symptom: "Connection to sidecar '<name>' was lost",
		cause: "`ConnectionLost` - an established channel went away, typically because the sidecar process exited. It is recoverable, which is why the pool reconnects with exponential backoff instead of surfacing it.",
		next: "Treat it as recoverable and let the pool reconnect; a caller that surfaces this failure to the reader is reporting a state the client is already fixing.",
		state: "interrupted",
		source: Error
	},
	{
		index: "FAILURE_03",
		name: "THE CALL OUTLIVES ITS BUDGET",
		symptom: "Request to sidecar '<name>' (method: '<method>') timed out after <n>ms",
		cause: "`RequestTimeout` - the request exceeded the timeout its dispatch was given. The message carries the sidecar, the method and the budget, so a reader can tell a slow handler from a short timeout without reading the caller.",
		next: "Retry with a longer budget only if the method is known to be slow; otherwise the timeout is the finding, and the handler is the place to look.",
		state: "interrupted",
		source: "LAND/ELEMENT/VINE/SOURCE/CLIENT/SENDREQUEST.RS"
	},
	{
		index: "FAILURE_04",
		name: "THE PAYLOAD IS TOO LARGE",
		symptom: "Message size <actual> bytes exceeds maximum allowed size <max> bytes",
		cause: "`MessageTooLarge` - the encoded message exceeded `MAX_MESSAGE_SIZE`, which is 4 MB. The limit is applied per service wrapper before `add_service`, so the failure is raised at the envelope boundary rather than inside a handler.",
		next: "Nothing on the wire is chunked - a payload over the limit has to be sent as a reference the far side can fetch, or the operation has to move to a channel that is not one message.",
		state: "unavailable",
		source: `${Error}${Quad}LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS`
	},
	{
		index: "FAILURE_05",
		name: "THE MESSAGE WILL NOT DECODE",
		symptom: "JSON serialization error for gRPC payload: <detail>",
		cause: "`SerializationError` - `Parameter` and `Result` are JSON inside a `bytes` field, so a payload that is not valid JSON fails on the far side rather than at the call site. This is the cost of a generic envelope: the schema checks the frame and not the contents.",
		next: "Read the `detail` against the method's own argument shape - the failure names the decode, not the argument, and the argument is what a reader has to compare.",
		state: "interrupted",
		source: Error
	}
];
/**
* Where the claim can be checked.
*
* Four files, in the order a reader opens them to follow one call: the manual
* that owns the path, the dispatch table, the fallback, and the error type.
*/
var SourceTrace = {
	label: "/THE CALL",
	steps: [
		{
			index: "01",
			path: "Source/Content/doc/architecture.md",
			note: "THE PROCESS MODEL, THE IPC MATRIX AND THE TIER SWITCH"
		},
		{
			index: "02",
			path: "Land/Element/Mountain/Source/IPC/WindServiceHandlers/DispatchMatch.rs",
			note: "THE RENDERER PATH'S ROUTING TABLE"
		},
		{
			index: "03",
			path: "Land/Element/Cocoon/Source/Services/Dual/Track.ts",
			note: "THE EXTENSION PATH'S BRANCH AND ITS THREE LOG LINES"
		},
		{
			index: "04",
			path: "Land/Element/Vine/Source/Error.rs",
			note: "THE FOURTEEN VARIANTS AND THEIR RECOVERABILITY"
		}
	],
	source: `${Dispatch}${Quad}${Dual}${Quad}A STAGE IS A DECLARATION READ OUT OF SOURCE, NOT A CAPTURED RUN`
};
/** The page's artifact record. */
var Record = {
	index: "WORKFLOW_01",
	claim: "TWO PATHS, ONE DESTINATION",
	route: "/WORKFLOW:TRACED",
	status: {
		state: "active",
		tone: "specimen"
	},
	seal: "Land",
	metadata: [
		{
			key: "PATHS:",
			value: "2",
			note: "a Tauri command from the renderer, a gRPC request from the host"
		},
		{
			key: "STAGES:",
			value: "5",
			note: "per path, the same five questions answered at the same step"
		},
		{
			key: "COMMANDS:",
			value: "154",
			note: "distinct command literals, across 277 match arms in one file"
		},
		{
			key: "BRANCHES:",
			value: "8",
			note: "three tier values, a per-subsystem override, and four in-flight conditions"
		},
		{
			key: "FAILURES:",
			value: "5",
			note: "the variants a caller can act on, of fourteen declared"
		},
		{
			key: "LICENCE:",
			value: "CC0",
			links: [{
				text: "CC0",
				href: "/License"
			}]
		}
	],
	relation: "LAND:",
	proposition: "FOLLOW THE CALL"
};
/** The rail: the page's five chapters as positions, each with its own count. */
var Rail = [
	{
		mark: "/",
		label: "THE TWO PATHS",
		meta: "02",
		href: "#pathsHeading",
		note: "A Tauri command and a gRPC request, at equal rank"
	},
	{
		mark: "/",
		label: "THE RENDERER PATH",
		meta: String(RendererStages.length).padStart(2, "0"),
		href: "#rendererHeading",
		note: "Service, wire string, invoke, dispatch, handler"
	},
	{
		mark: "/",
		label: "THE EXTENSION PATH",
		meta: String(ExtensionStages.length).padStart(2, "0"),
		href: "#extensionHeading",
		note: "Extension, shim, request, crossing, answer"
	},
	{
		mark: "/",
		label: "THE BRANCHES",
		meta: String(BranchRows.length).padStart(2, "0"),
		href: "#branchesHeading",
		note: "The tier switch, the fallback, and four in-flight conditions"
	},
	{
		mark: "/",
		label: "THE FAILURES",
		meta: String(Failures.length).padStart(2, "0"),
		href: "#failuresHeading",
		note: "Five conditions with a cause and a next step"
	}
];
/**
* The page's five movements.
*
* `turn`, `break`, `rest`, `beat`, `break` - the fifth band re-opens a rung the
* second used, which the ladder allows because no two ADJACENT bands share one.
* The first band is `flush`: the header already ends the page.
*/
var Bands = {
	Paths: {
		id: "paths",
		kicker: "/THE TWO PATHS",
		interval: "turn",
		heading: "A call leaves by one of two doors",
		standfirst: "The workbench is one process and the extension host is another, and each has its own way of asking the host for something. The renderer sends a Tauri command: a name and a JSON array. The extension host sends a gRPC request: a name, an identifier and a JSON byte array. Both end in the same place.",
		footnote: `SOURCE: SOURCE/CONTENT/DOC/ARCHITECTURE.MD${Quad}NEITHER PATH IS A FAST PATH AND A SLOW ONE${Quad}THE FALLBACK IS THE NEXT CHAPTER`,
		tone: "flush"
	},
	Renderer: {
		id: "renderer",
		kicker: "/THE RENDERER PATH",
		interval: "break",
		heading: "Five moves, and the fourth is a match block",
		standfirst: "A workbench service picks a command name from a constant, hands it to `invoke()`, and the host matches it against one of 154 command names across 277 arms in one file. The rail is five one-line steps because that is what a reader debugging a call needs: the position, not a paragraph about the position.",
		footnote: `SOURCE: ${Dispatch}${Quad}THE DISPATCH TABLE'S OWN HEADER FORBIDS A NEW ARM THERE${Quad}A FAILURE AT THIS BOUNDARY IS A STRING`,
		tone: "paper"
	},
	Extension: {
		id: "extension",
		kicker: "/THE EXTENSION PATH",
		interval: "rest",
		heading: "The same five questions, one field different",
		standfirst: "The extension path answers the same five questions at the same five steps, which is what makes the two rails comparable. The divergence is at stage three: a method name instead of a command string, and a protobuf field instead of a JSON array - so the frame is checked by the schema and the contents are checked by nobody until the far side decodes them.",
		footnote: `SOURCE: LAND/ELEMENT/VINE/PROTO/VINE.PROTO${Quad}${Dual}${Quad}THE SCHEMA CHECKS THE FRAME, NOT THE CONTENTS`,
		tone: "canvas"
	},
	Branches: {
		id: "branches",
		kicker: "/THE BRANCHES",
		interval: "beat",
		heading: "Where the path forks",
		standfirst: "Eight conditions change what a call does, and they are of three kinds: a switch read before the call leaves, a branch taken on the answer, and four conditions that belong to a call already in flight. The switch is a runtime variable - no rebuild - which is why the same build can serve every handler from the host or from the extension host.",
		footnote: `SOURCE: SOURCE/CONTENT/DOC/ARCHITECTURE.MD${Quad}${Dual}${Quad}A TIER VARIABLE IS READ AT RUNTIME AND NEVER AT BUILD`,
		tone: "paper"
	},
	Failures: {
		id: "failures",
		kicker: "/THE FAILURES",
		interval: "break",
		heading: "Five conditions with a next step",
		standfirst: "`Error.rs` declares fourteen variants and gives each a recoverability predicate. These are the five a caller has to decide about, because the other nine are conditions it cannot act on. Each row prints the variant's own message, the cause the tree states, and the step its recovery names - a failure written as prose loses the next step.",
		footnote: `SOURCE: ${Error}${Quad}A RECOVERABLE FAILURE IS THE POOL'S TO FIX, NOT THE READER'S${Quad}A DEAD END WOULD BE THE ABSENCE OF A DESIGN`,
		tone: "canvas"
	}
};
/** The page's onward register. */
var WorkflowOnward = {
	rows: [
		{
			mark: "/",
			want: "THE CONTRACT ON THE WIRE",
			where: "PROTOCOL",
			href: "/Protocol",
			note: "Every method the two paths can reach, and the six messages they carry."
		},
		{
			mark: "/",
			want: "WHO IS ON THE FAR SIDE",
			where: "SYSTEM",
			href: "/System",
			note: "The capability domains, the traits that declare them and the host that implements them."
		},
		{
			mark: "/",
			want: "THE ROUTING DECISION IN FULL",
			where: "COMPATIBILITY",
			href: "/Compatibility",
			note: "The two extension tracks, the per-call rule and the coverage figure."
		},
		{
			mark: "/",
			want: "THE MANUAL'S OWN WALK",
			where: "ARCHITECTURE",
			href: "/Doc/architecture",
			note: "One operation followed in prose, and the trait tree this page's owner column reads."
		}
	],
	copy: {
		index: "ONWARD / 04",
		label: "/THE WIRE AND THE OWNER",
		statement: "A sequence is only checkable against the things at its ends: the contract it crosses and the element that answers it. This page ends where those two begin, and neither is a place it can describe for you.",
		note: `SOURCE: SOURCE/CONTENT/WORKFLOW/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	}
};
// Source/pages/Workflow.astro
var Workflow_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Workflow,
	file: () => $$file,
	url: () => $$url
});
var $$Workflow = createComponent(($$result, $$props, $$slots) => {
	const MetaTitle = "Workflow | Code Editor Land";
	const MetaDescription = "How a call crosses Land's process boundary: a Tauri command from the renderer matched against 154 command names, a gRPC request from the extension host, the Node fallback when the host reports a method unknown, and the five failures a caller can act on.";
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/WORKFLOW" }];
	const WorkflowCaption = `The ${Measures.length} extents of the call this page can count. The stage figure is per path rather than a total: the two paths are read separately, and a sum of their stages would imply they run one after the other.`;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_18",
			"label": "THE CALL",
			"measure": "full",
			"railLabel": "The page's five chapters"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Paths }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
				"measures": Measures,
				"label": "/THE CALL",
				"caption": WorkflowCaption,
				"empty": "No extent is filed: every figure here is read from the manual, the dispatch table or the error type, and none of them answered. That is a state this page cannot reach while the tree exists, and it is stated rather than drawn as an empty panel."
			})}

			${renderComponent($$result, "RecordPair", $$RecordPair, { "pair": Paths })}

			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": PathRows,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Renderer }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordStage", $$RecordStage, {
				"stages": RendererStages,
				"orientation": "stack"
			})}

			${renderComponent($$result, "RecordWell", $$RecordWell, { ...DispatchWell })}

			${renderComponent($$result, "RecordTrace", $$RecordTrace, { "trace": SourceTrace })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Extension }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordStage", $$RecordStage, {
				"stages": ExtensionStages,
				"orientation": "stack"
			})}

			${renderComponent($$result, "RecordWell", $$RecordWell, { ...ExchangeWell })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Branches }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": BranchColumns,
				"corner": "BRANCH",
				"rows": BranchRows,
				"caption": "SOURCE: SOURCE/CONTENT/DOC/ARCHITECTURE.MD LAND/ELEMENT/COCOON/SOURCE/SERVICES/DUAL/TRACK.TS A TIER VARIABLE IS READ AT RUNTIME AND NEVER AT BUILD"
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Failures }, { "default": ($$result) => renderTemplate`${Failures.map((Failure) => renderTemplate`${renderComponent($$result, "RecordFailure", $$RecordFailure, { "failure": Failure })}`)}` })}

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "RecordHero", $$RecordHero, {
				"slot": "head",
				...Record,
				"treatment": "technical",
				"lede": "The two paths a call takes across the boundary, the branch that decides between them, and what each one does when it fails.",
				"action": {
					label: "OPEN THE CONTRACT",
					href: "/Protocol"
				},
				"reference": {
					label: "DOC/ARCHITECTURE",
					href: "/Doc/architecture"
				}
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "rail",
				"label": "THE PAGE'S CHAPTERS",
				"count": Rail.length,
				"items": Rail,
				"current": "location",
				"sticky": false
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
				"slot": "foot",
				"rows": WorkflowOnward.rows,
				"copy": WorkflowOnward.copy
			})}`
		})}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Workflow.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Workflow.astro";
var $$url = "/Workflow";
// \0virtual:astro:page:Source/pages/Workflow@_@astro
var page = () => Workflow_exports;
export { page };

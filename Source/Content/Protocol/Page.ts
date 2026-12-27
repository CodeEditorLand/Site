/**
 * Protocol - the Vine contract, as a lookup register.
 *
 * ─── WHY THIS PAGE EXISTS ─────────────────────────────────────────────────
 * The site states that every element talks through a strongly-typed schema
 * (`/Elements`, the element records, `/Doc/vine`) and that an extension's call
 * takes one of two tracks (`/Compatibility`). None of those pages answers the
 * question a developer actually arrives with: *which method do I call, what does
 * it carry, and what does it answer with?* That answer is a `.proto` file, and a
 * `.proto` file read on the site is a reference page - one subject per table,
 * every row checkable against a line of source.
 *
 * ─── THE FIGURES ARE THE FILE'S OWN ───────────────────────────────────────
 * `Land/Element/Vine/Proto/Vine.proto` declares `package Vine`, three services
 * and one message per concept. Every count on this page was read out of that
 * file, not out of a README: 13 `rpc` declarations (4 on `MountainService`,
 * 4 on `CocoonService`, 5 on `RendererService`), 182 `message` declarations,
 * and 3 `enum`s. The typed per-method RPCs were pruned: every call now travels
 * through the generic envelopes or the multiplexed `Envelope` stream. Four
 * declarations stream (`OpenChannelFromCocoon`, `OpenChannelFromMountain`,
 * `OpenStream`, `Watch`), which is why the panel separates `STREAMING` from
 * the method count instead of folding it in.
 *
 * ─── ONE CONTRACT, TWO BYTE-IDENTICAL COPIES ──────────────────────────────
 * `Land/Element/Vine/Proto/Vine.proto` and
 * `Land/Element/Mountain/Proto/Vine.proto` are the same 1,369 lines; a byte
 * comparison of the two reports no difference. That is a fact worth printing
 * rather than a defect to hide: the crate owns the contract and the host keeps a
 * copy so `Mountain` builds without reaching into a sibling, and a reader who
 * finds the second file should know it is a copy before editing it.
 *
 * ─── WHAT THE PAGE REFUSES TO DO ──────────────────────────────────────────
 * It prints no endpoint, no REST path, no JSON body and no status code - Vine is
 * a gRPC contract over loopback and none of those exists in it. It prints no
 * method the proto does not declare: the four `Provide*` families a reader might
 * expect and not find are absent because the file has no such name, and a
 * reference page that invented one would be the exact failure this page exists
 * to prevent. Every table's caption names the file and the section it was read
 * from.
 */
import type {
	Band,
	Hero,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Measure,
	Trace,
} from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The one file every table on this page was read from. */
const Proto = "LAND/ELEMENT/VINE/PROTO/VINE.PROTO";

/** The host's copy of it, byte-identical. */
const ProtoCopy = "LAND/ELEMENT/MOUNTAIN/PROTO/VINE.PROTO";

/**
 * The contract's own figures.
 *
 * Six, because the six are what a reader needs before opening a table: how many
 * services, how many methods, how many of those stream, how many messages, how
 * many enums, and the two wire limits. `PROTOCOL` is `ProtocolVersion` in
 * `Land/Element/Vine/Source/Library.rs:82` - a version number the crate exports,
 * not a release of the editor.
 */
export const Measures: readonly Measure[] = [
	{
		label: "SERVICES",

		value: "3",

		provenance: Proto,

		lead: true,
	},

	{
		label: "METHODS",

		value: "13",

		unit: "RPC",

		provenance: Proto,
	},

	{
		label: "STREAMING",

		value: "4",

		unit: "METHODS",

		provenance: Proto,
	},

	{
		label: "MESSAGES",

		value: "182",

		provenance: Proto,
	},

	{
		label: "ENUMS",

		value: "3",

		provenance: Proto,
	},

	{
		label: "MAX MESSAGE",

		value: "4",

		unit: "MB",

		provenance: "LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS",
	},

	{
		label: "PROTOCOL",

		value: "1",

		provenance: "LAND/ELEMENT/VINE/SOURCE/LIBRARY.RS",
	},
];

/**
 * The contract's identity, as rows.
 *
 * A register rather than prose because every value is a literal a reader may
 * want to copy: the package name, the syntax level, the two files, the address
 * every server binds, and the two limits the envelope enforces.
 */
export const ContractRows: readonly LedgerRow[] = [
	{
		key: "PACKAGE:",

		value: "Vine",

		code: true,

		note: "the protobuf package every message in the file is namespaced under",
	},

	{
		key: "SYNTAX:",

		value: "proto3",

		code: true,
	},

	{
		key: "CONTRACT:",

		value: Proto,

		code: true,

		note: "the crate's own copy, and the file all three services are generated from",
	},

	{
		key: "COPY:",

		value: ProtoCopy,

		code: true,

		note: "byte-identical to the contract - a copy, not a second version",
	},

	{
		key: "BINDS:",

		value: "[::1]",

		code: true,

		note: "loopback only; `DefaultMountainAddress`, `DefaultCocoonAddress` and `DefaultAirAddress` are the three literals",
	},

	{
		key: "MAX SIZE:",

		value: "4194304",

		code: true,

		note: "`MAX_MESSAGE_SIZE`, 4 MB - applied per service wrapper before `add_service`",
	},

	{
		key: "TIMEOUT:",

		value: "30",

		code: true,

		note: "`CONNECTION_TIMEOUT`, in seconds - the bind helper's own connect budget",
	},
];

/**
 * The three services.
 *
 * Five columns, because the five are the five questions: which service, which
 * process hosts it, which port it binds, how many methods it declares, and which
 * of those streams. `HOSTED BY` is the host's own name rather than a prose
 * description - the pairing is the protocol's whole design and a reader looking
 * up a method needs to know which side answers it.
 */
export const ServiceColumns: readonly MatrixColumn[] = [
	{ label: "HOSTED BY", ink: "Accent" },

	{ label: "PORT", ink: "SpinegRPCFore", align: "center" },

	{ label: "METHODS", align: "center" },

	{ label: "STREAMS", align: "center" },
];

export const ServiceRows: readonly MatrixRow[] = [
	{
		label: "MountainService",

		cells: ["Mountain", "50051", "4", "1"],
	},

	{
		label: "CocoonService",

		cells: ["Cocoon", "50052", "4", "1"],
	},

	{
		label: "RendererService",

		cells: ["Mountain", "50051", "5", "2"],
	},

	{
		label: "TOTAL",

		cells: ["3 SERVICES", "2 PORTS", "13", "4"],

		total: true,
	},
];

/**
 * What `MountainService` declares, in full.
 *
 * Four methods, and they are the whole of the host's own surface: a request, a
 * notification, a cancel and the streaming channel. The `CocoonService` table
 * below is a compact ledger; this one is short enough to print method by
 * method, which is what a reader checking the channel semantics wants.
 */
export const MountainRows: readonly LedgerRow[] = [
	{
		key: "ProcessCocoonRequest:",

		value: "GenericRequest → GenericResponse",

		code: true,

		note: "the unary path - one round trip, one answer or one `RPCError`",
	},

	{
		key: "SendCocoonNotification:",

		value: "GenericNotification → Empty",

		code: true,

		note: "fire-and-forget; the answer carries no payload",
	},

	{
		key: "CancelOperation:",

		value: "CancelOperationRequest → Empty",

		code: true,

		note: "asks the host to abort one in-flight request by its identifier",
	},

	{
		key: "OpenChannelFromCocoon:",

		value: "stream Envelope → stream Envelope",

		code: true,

		note: "the multiplexed channel; every notification, request and response shares one h2 stream",
	},

	{
		key: "MIRROR:",

		value: "OpenChannelFromMountain",

		code: true,

		note: "the same four generic RPCs exist on `CocoonService` in the other direction, so either side can open the stream",
	},
];

/**
 * What `RendererService` declares, in full.
 *
 * Five generic RPCs on Mountain's server, used by the renderer only when its
 * route selects `Transport=VineGRPC` or `VineGRPCWeb`; the Tauri invoke
 * transport stays the default. No typed per-method handler is declared here.
 */
export const RendererRows: readonly LedgerRow[] = [
	{
		key: "Call:",

		value: "GenericRequest → GenericResponse",

		code: true,

		note: "generic request-response; stubs, tiers and routing are shared with the Tauri transport",
	},

	{
		key: "Notify:",

		value: "GenericNotification → Empty",

		code: true,

		note: "fire-and-forget notification from the renderer",
	},

	{
		key: "Cancel:",

		value: "CancelOperationRequest → Empty",

		code: true,

		note: "cancels an in-flight request by `RequestIdentifier`",
	},

	{
		key: "OpenStream:",

		value: "stream Envelope → stream Envelope",

		code: true,

		note: "bidirectional multiplexed `Envelope` channel",
	},

	{
		key: "Watch:",

		value: "GenericNotification → stream Envelope",

		code: true,

		note: "server-streaming event subscription; `Method` filters the channels",
	},
];

/**
 * The envelope, field by field.
 *
 * This is the page's densest table and its most useful: a reader implementing a
 * client against this contract needs the field names, their wire numbers and
 * their types, in the order the file declares them. `section` rows group the
 * fields under their message, so the table is the core messages read as one lookup
 * rather than six tables a reader has to find.
 *
 * `Number` is the protobuf field number, printed as the file writes it. It is
 * not a sequence - it is the wire identity, and a client that renumbers a field
 * breaks the contract silently.
 */
export const EnvelopeColumns: readonly MatrixColumn[] = [
	{ label: "NO.", align: "center" },

	{ label: "TYPE", ink: "SpinegRPCFore" },

	{ label: "CARRIES" },
];

export const EnvelopeRows: readonly MatrixRow[] = [
	{ label: "Envelope", section: true },

	{
		label: "payload",

		cells: ["1-4", "oneof", "exactly one of the four arms below"],
	},

	{
		label: "ChannelId",

		cells: [
			"5",
			"uint64",
			"the registry id of the stream; `0` when unassigned",
		],
	},

	{ label: "GenericRequest", section: true },

	{
		label: "RequestIdentifier",

		cells: ["1", "uint64", "the id a response must carry back"],
	},

	{
		label: "Method",

		cells: [
			"2",
			"string",
			"the handler name, e.g. `Workspace.FindTextInFiles`",
		],
	},

	{
		label: "Parameter",

		cells: ["3", "bytes", "JSON-serialised arguments"],
	},

	{ label: "GenericResponse", section: true },

	{
		label: "RequestIdentifier",

		cells: ["1", "uint64", "the request's id, verbatim"],
	},

	{
		label: "Result",

		cells: ["2", "bytes", "JSON-serialised result"],
	},

	{
		label: "error",

		cells: [
			"3",
			"RPCError",
			"optional - present only when the call failed",
		],
	},

	{ label: "GenericNotification", section: true },

	{
		label: "Method",

		cells: ["1", "string", "the handler name"],
	},

	{
		label: "Parameter",

		cells: ["2", "bytes", "JSON-serialised arguments"],
	},

	{ label: "RPCError", section: true },

	{
		label: "Code",

		cells: ["1", "int32", "the numeric error code"],
	},

	{
		label: "Message",

		cells: ["2", "string", "the error message"],
	},

	{
		label: "Data",

		cells: ["3", "bytes", "optional, additional JSON-serialised data"],
	},

	{ label: "CancelOperationRequest", section: true },

	{
		label: "RequestIdentifierToCancel",

		cells: ["1", "uint64", "the id of the request to abort"],
	},

	{ label: "Empty", section: true },

	{
		label: "(no fields)",

		cells: [
			"-",
			"message",
			"the empty acknowledgement; carries no payload",
		],
	},
];

/**
 * The `Envelope` message, verbatim from the contract.
 *
 * A well rather than a matrix because the comment above the message is the
 * design and a table cannot hold it: the four arms, the pending-request map
 * keyed by `correlation_id`, and the broadcast fan-out. Copying the file's own
 * lines means a reader can diff this page against the source without a
 * translation step.
 */
export const EnvelopeWell = {
	label: "ENVELOPE",

	language: "proto",

	lines: [
		"message Envelope {",
		"  oneof payload {",
		"    GenericNotification notification = 1;",
		"    GenericRequest request = 2;",
		"    GenericResponse response = 3;",
		"    CancelOperationRequest cancel = 4;",
		"  }",
		"  uint64 ChannelId = 5;",
		"}",
	],

	source: `${Proto}${Quad}THE \`Envelope\` MESSAGE, VERBATIM`,

	note: "Each side keeps a `HashMap<u64, oneshot::Sender>` of pending requests keyed by `correlation_id`; a Response frame is routed into the matching sender, and a Notification fans out to a `broadcast` channel.",

	copy: true,
} as const;

/**
 * The RPC declarations, grouped by service in the file's own order.
 *
 * Thirteen declarations, and every one is generic: the typed per-method RPCs
 * were pruned and the methods now travel as `GenericRequest.Method` values.
 * Each row prints the declaration's request and response shape and whether it
 * streams. A total row counts the declarations so the table cannot drift from
 * its own rows.
 */
export const FamilyColumns: readonly MatrixColumn[] = [
	{ label: "CARRIES", ink: "MuteForeground" },

	{ label: "STREAMING", align: "center" },
];

export const FamilyRows: readonly MatrixRow[] = [
	{ label: "MountainService", section: true },

	{
		label: "ProcessCocoonRequest",

		cells: ["GenericRequest → GenericResponse", "no"],
	},

	{
		label: "SendCocoonNotification",

		cells: ["GenericNotification → Empty", "no"],
	},

	{
		label: "CancelOperation",

		cells: ["CancelOperationRequest → Empty", "no"],
	},

	{
		label: "OpenChannelFromCocoon",

		cells: ["stream Envelope → stream Envelope", "bidirectional"],
	},

	{ label: "CocoonService", section: true },

	{
		label: "ProcessMountainRequest",

		cells: ["GenericRequest → GenericResponse", "no"],
	},

	{
		label: "SendMountainNotification",

		cells: ["GenericNotification → Empty", "no"],
	},

	{
		label: "CancelOperation",

		cells: ["CancelOperationRequest → Empty", "no"],
	},

	{
		label: "OpenChannelFromMountain",

		cells: ["stream Envelope → stream Envelope", "bidirectional"],
	},

	{ label: "RendererService", section: true },

	{
		label: "Call",

		cells: ["GenericRequest → GenericResponse", "no"],
	},

	{
		label: "Notify",

		cells: ["GenericNotification → Empty", "no"],
	},

	{
		label: "Cancel",

		cells: ["CancelOperationRequest → Empty", "no"],
	},

	{
		label: "OpenStream",

		cells: ["stream Envelope → stream Envelope", "bidirectional"],
	},

	{
		label: "Watch",

		cells: ["GenericNotification → stream Envelope", "server"],
	},

	{
		label: "TOTAL",

		cells: ["13 rpc declarations across three services", "4 streaming"],

		total: true,
	},
];
/**
 * Where the claim can be checked.
 *
 * Three files, in the order a reader opens them: the contract itself, the
 * constants every bind site reads, and the error type a caller has to handle.
 * The `source` line is the trace's own provenance - a trace without one is a
 * list of links, and this page's whole argument is that a row is checkable.
 */
export const SourceTrace: Trace = {
	label: "/THE CONTRACT",

	steps: [
		{
			index: "01",

			path: "Land/Element/Vine/Proto/Vine.proto",

			note: "EVERY SERVICE, MESSAGE AND FIELD ON THIS PAGE",
		},

		{
			index: "02",

			path: "Land/Element/Vine/Configuration/Source/Server/Constants.rs",

			note: "THE THREE PORTS, THE 4 MB CAP, THE 30 S CONNECT BUDGET",
		},

		{
			index: "03",

			path: "Land/Element/Vine/Configuration/Source/Error/VineError.rs",

			note: "THE FIFTEEN VARIANTS A CALLER HAS TO HANDLE",
		},

		{
			index: "04",

			path: "Land/Element/Vine/Configuration/Source/Library.rs",

			note: "PROTOCOL VERSION, DEFAULT ADDRESSES, MESSAGE-SIZE CONSTANT",
		},
	],

	source: `${Proto}${Quad}LAND/ELEMENT/VINE/CONFIGURATION/SOURCE/ERROR/VINEERROR.RS${Quad}A PATH IS A FILE IN THIS CHECKOUT`,
};

/** The page's artifact record. */
export const Record: Hero = {
	index: "PROTOCOL_01",

	claim: "ONE CONTRACT, EVERY SERVICE",

	route: "/PROTOCOL:VINE",

	status: { state: "active", tone: "specimen" },

	seal: "Land",

	metadata: [
		{
			key: "SERVICES:",

			value: "3",

			note: "MountainService, CocoonService and RendererService; Mountain hosts two of them on 50051",
		},

		{
			key: "METHODS:",

			value: "13",

			note: "4 on the host, 4 on the extension host, 5 on the renderer service",
		},

		{
			key: "MESSAGES:",

			value: "182",

			note: "one per concept, in one package",
		},

		{
			key: "STREAMING:",

			value: "4",

			note: "two `OpenChannel*` methods, `OpenStream` and `Watch`",
		},

		{
			key: "TRANSPORT:",

			value: "GRPC",

			note: "protobuf over h2, bound to `[::1]`",
		},

		{
			key: "LICENCE:",

			value: "CC0",

			links: [{ text: "CC0", href: "/License" }],
		},
	],

	relation: "LAND:",

	proposition: "READ THE CONTRACT",
};

/** One row of the page's rail. */
export interface RailRow {
	readonly mark?: string;

	readonly label: string;

	readonly meta?: string;

	readonly href?: string;

	readonly note?: string;
}

/** The rail: the page's four chapters as positions, each with its own count. */
export const Rail: readonly RailRow[] = [
	{
		mark: "/",

		label: "THE CONTRACT",

		meta: String(Measures.length).padStart(2, "0"),

		href: "#contractHeading",

		note: "The file, its two byte-identical copies, its address and its limits",
	},

	{
		mark: "/",

		label: "THE THREE SERVICES",

		meta: String(ServiceRows.length).padStart(2, "0"),

		href: "#servicesHeading",

		note: "Who hosts which port, and the generic RPCs each service declares",
	},

	{
		mark: "/",

		label: "THE ENVELOPE",

		meta: "07",

		href: "#envelopeHeading",

		note: "The envelope and the six core messages a call is made of, field by field",
	},

	{
		mark: "/",

		label: "THE FAMILIES",

		meta: String(
			FamilyRows.filter((Row) => Row.section !== true).length - 1,
		).padStart(2, "0"),

		href: "#familiesHeading",

		note: "The 13 rpc declarations, grouped by service",
	},
];

/**
 * The page's four movements.
 *
 * `turn`, `break`, `rest`, `beat` - four distinct rungs, so no two adjacent
 * bands open at the same distance. The first band is `flush`: the header already
 * ends the page, and a band that drew its own top rule there would draw a second
 * one over the same boundary.
 */
export const Bands = {
	Contract: {
		id: "contract",

		kicker: "/THE CONTRACT",

		interval: "turn",

		heading: "One file, every service",

		standfirst:
			"Vine is not a library an element links against; it is a `.proto` file each process compiles its own side of. The crate owns it, the host keeps a byte-identical copy, and every message this page prints is a declaration in that file rather than a description of one.",

		footnote: `${Quad}THE TWO PROTO FILES ARE BYTE-IDENTICAL${Quad}A COUNT ON THIS PAGE IS THE FILE'S OWN${Quad}NO METHOD IS PRINTED THAT THE CONTRACT DOES NOT DECLARE`,

		tone: "flush",
	} satisfies Band,

	Services: {
		id: "services",

		kicker: "/THE THREE SERVICES",

		interval: "break",

		heading: "Who answers, and on which port",

		standfirst:
			"Three generic services across two hosts. `MountainService` is the host's own surface and it is four RPCs wide; `CocoonService` is the extension host's and is four RPCs wide in the other direction; `RendererService` adds five RPCs on Mountain for renderer routes that select the Vine gRPC transport instead of the default Tauri invoke. Every method name travels in the request envelope rather than as its own typed RPC.",

		footnote: `SOURCE: ${Proto}${Quad}PORTS FROM LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS${Quad}A METHOD COUNT IS A COUNT OF \`rpc\` DECLARATIONS`,

		tone: "paper",
	} satisfies Band,

	Envelope: {
		id: "envelope",

		kicker: "/THE ENVELOPE",

		interval: "rest",

		heading: "What a call is made of",

		standfirst:
			"Seven messages carry every one of the 13 RPC declarations. A request is an identifier, a method name and a JSON byte array; a response is the identifier back, a result or an optional error; a notification is the same shape without an identifier because nothing answers it. The field numbers are the wire identity and are printed as the file writes them.",

		footnote: `SOURCE: ${Proto}${Quad}A FIELD NUMBER IS THE WIRE CONTRACT, NOT A SEQUENCE${Quad}THE \`Envelope\` WELL IS THE MESSAGE VERBATIM`,

		tone: "canvas",
	} satisfies Band,

	Families: {
		id: "families",

		kicker: "/THE FAMILIES",

		interval: "beat",

		heading: "Thirteen generic RPCs, in the file's own order",

		standfirst:
			"Each service's declarations are printed in the order `Vine.proto` declares them. The typed per-method RPCs were pruned; every row is one of the 13 remaining generic declarations, with its request and response shapes and whether it streams. The total row counts the declarations above it.",

		footnote: `SOURCE: ${Proto}${Quad}SERVICE NAMES ARE THE FILE'S OWN${Quad}EVERY DECLARATION IS GENERIC; NO TYPED PER-METHOD RPC REMAINS`,

		tone: "paper",
	} satisfies Band,
} as const;

/** The page's onward register. */
export const ProtocolOnward = {
	rows: [
		{
			mark: "/",

			want: "THE CALL THAT USES IT",

			where: "WORKFLOW",

			href: "/Workflow",

			note: "The two paths a method is reached by, and what happens when one fails.",
		},

		{
			mark: "/",

			want: "WHO IMPLEMENTS EACH SIDE",

			where: "SYSTEM",

			href: "/System",

			note: "The capability domains, the traits `Common` declares and the host that implements them.",
		},

		{
			mark: "/",

			want: "THE PROTOCOL'S OWN MANUAL",

			where: "VINE",

			href: "/Doc/deep-dive-vine",

			note: "The crate's features, its client pool, its handler tree and its multiplexer.",
		},

		{
			mark: "/",

			want: "THE CONTRACT AS AN ELEMENT",

			where: "VINE RECORD",

			href: "/Element/vine",

			note: "The record, the working register and the three files the manual names.",
		},
	],

	copy: {
		index: "ONWARD / 04",

		label: "/THE CALL AND THE OWNER",

		statement:
			"A contract is only half a reference: the other half is what happens to a call that crosses it, and which element is on the far side. This page ends where those two questions begin.",

		note: `SOURCE: SOURCE/CONTENT/PROTOCOL/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,

		empty: "Nothing to hand over: every destination this register would list is the page you are on.",
	},
} as const;

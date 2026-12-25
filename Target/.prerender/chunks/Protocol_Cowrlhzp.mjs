import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Z as $$RecordLedger, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
// Source/Content/Protocol/Page.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/** The one file every table on this page was read from. */
var Proto = "LAND/ELEMENT/VINE/PROTO/VINE.PROTO";
/** The host's copy of it, byte-identical. */
var ProtoCopy = "LAND/ELEMENT/MOUNTAIN/PROTO/VINE.PROTO";
/**
* The contract's own figures.
*
* Six, because the six are what a reader needs before opening a table: how many
* services, how many methods, how many of those stream, how many messages, how
* many enums, and the two wire limits. `PROTOCOL` is `ProtocolVersion` in
* `Land/Element/Vine/Source/Library.rs:82` - a version number the crate exports,
* not a release of the editor.
*/
var Measures = [
	{
		label: "SERVICES",
		value: "2",
		provenance: Proto,
		lead: true
	},
	{
		label: "METHODS",
		value: "124",
		unit: "RPC",
		provenance: Proto
	},
	{
		label: "STREAMING",
		value: "2",
		unit: "METHODS",
		provenance: Proto
	},
	{
		label: "MESSAGES",
		value: "182",
		provenance: Proto
	},
	{
		label: "ENUMS",
		value: "3",
		provenance: Proto
	},
	{
		label: "MAX MESSAGE",
		value: "4",
		unit: "MB",
		provenance: "LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS"
	},
	{
		label: "PROTOCOL",
		value: "1",
		provenance: "LAND/ELEMENT/VINE/SOURCE/LIBRARY.RS"
	}
];
/**
* The contract's identity, as rows.
*
* A register rather than prose because every value is a literal a reader may
* want to copy: the package name, the syntax level, the two files, the address
* every server binds, and the two limits the envelope enforces.
*/
var ContractRows = [
	{
		key: "PACKAGE:",
		value: "Vine",
		code: true,
		note: "the protobuf package every message in the file is namespaced under"
	},
	{
		key: "SYNTAX:",
		value: "proto3",
		code: true
	},
	{
		key: "CONTRACT:",
		value: Proto,
		code: true,
		note: "the crate's own copy, and the file both services are generated from"
	},
	{
		key: "COPY:",
		value: ProtoCopy,
		code: true,
		note: "byte-identical to the contract - a copy, not a second version"
	},
	{
		key: "BINDS:",
		value: "[::1]",
		code: true,
		note: "loopback only; `DefaultMountainAddress`, `DefaultCocoonAddress` and `DefaultAirAddress` are the three literals"
	},
	{
		key: "MAX SIZE:",
		value: "4194304",
		code: true,
		note: "`MAX_MESSAGE_SIZE`, 4 MB - applied per service wrapper before `add_service`"
	},
	{
		key: "TIMEOUT:",
		value: "30",
		code: true,
		note: "`CONNECTION_TIMEOUT`, in seconds - the bind helper's own connect budget"
	}
];
/**
* The two services.
*
* Five columns, because the five are the five questions: which service, which
* process hosts it, which port it binds, how many methods it declares, and which
* of those streams. `HOSTED BY` is the host's own name rather than a prose
* description - the pairing is the protocol's whole design and a reader looking
* up a method needs to know which side answers it.
*/
var ServiceColumns = [
	{
		label: "HOSTED BY",
		ink: "Accent"
	},
	{
		label: "PORT",
		ink: "SpinegRPCFore",
		align: "center"
	},
	{
		label: "METHODS",
		align: "center"
	},
	{
		label: "STREAMS",
		align: "center"
	}
];
var ServiceRows = [
	{
		label: "MountainService",
		cells: [
			"Mountain",
			"50051",
			"4",
			"1"
		]
	},
	{
		label: "CocoonService",
		cells: [
			"Cocoon",
			"50052",
			"120",
			"1"
		]
	},
	{
		label: "TOTAL",
		cells: [
			"2 HOSTS",
			"2 PORTS",
			"124",
			"2"
		],
		total: true
	}
];
/**
* What `MountainService` declares, in full.
*
* Four methods, and they are the whole of the host's own surface: a request, a
* notification, a cancel and the streaming channel. The `CocoonService` table
* below is 120 rows compressed into families; this one is short enough to print
* method by method, which is what a reader checking the channel semantics wants.
*/
var MountainRows = [
	{
		key: "ProcessCocoonRequest:",
		value: "GenericRequest → GenericResponse",
		code: true,
		note: "the unary path - one round trip, one answer or one `RPCError`"
	},
	{
		key: "SendCocoonNotification:",
		value: "GenericNotification → Empty",
		code: true,
		note: "fire-and-forget; the answer carries no payload"
	},
	{
		key: "CancelOperation:",
		value: "CancelOperationRequest → Empty",
		code: true,
		note: "asks the host to abort one in-flight request by its identifier"
	},
	{
		key: "OpenChannelFromCocoon:",
		value: "stream Envelope → stream Envelope",
		code: true,
		note: "the multiplexed channel; every notification, request and response shares one h2 stream"
	},
	{
		key: "MIRROR:",
		value: "OpenChannelFromMountain",
		code: true,
		note: "the same four methods exist on `CocoonService` in the other direction, so either side can open the stream"
	}
];
/**
* The envelope, field by field.
*
* This is the page's densest table and its most useful: a reader implementing a
* client against this contract needs the field names, their wire numbers and
* their types, in the order the file declares them. `section` rows group the
* fields under their message, so the table is six messages read as one lookup
* rather than six tables a reader has to find.
*
* `Number` is the protobuf field number, printed as the file writes it. It is
* not a sequence - it is the wire identity, and a client that renumbers a field
* breaks the contract silently.
*/
var EnvelopeColumns = [
	{
		label: "NO.",
		align: "center"
	},
	{
		label: "TYPE",
		ink: "SpinegRPCFore"
	},
	{ label: "CARRIES" }
];
var EnvelopeRows = [
	{
		label: "Envelope",
		section: true
	},
	{
		label: "payload",
		cells: [
			"1-4",
			"oneof",
			"exactly one of the four arms below"
		]
	},
	{
		label: "ChannelId",
		cells: [
			"5",
			"uint64",
			"the registry id of the stream; `0` when unassigned"
		]
	},
	{
		label: "GenericRequest",
		section: true
	},
	{
		label: "RequestIdentifier",
		cells: [
			"1",
			"uint64",
			"the id a response must carry back"
		]
	},
	{
		label: "Method",
		cells: [
			"2",
			"string",
			"the handler name, e.g. `Workspace.FindTextInFiles`"
		]
	},
	{
		label: "Parameter",
		cells: [
			"3",
			"bytes",
			"JSON-serialised arguments"
		]
	},
	{
		label: "GenericResponse",
		section: true
	},
	{
		label: "RequestIdentifier",
		cells: [
			"1",
			"uint64",
			"the request's id, verbatim"
		]
	},
	{
		label: "Result",
		cells: [
			"2",
			"bytes",
			"JSON-serialised result"
		]
	},
	{
		label: "error",
		cells: [
			"3",
			"RPCError",
			"optional - present only when the call failed"
		]
	},
	{
		label: "GenericNotification",
		section: true
	},
	{
		label: "Method",
		cells: [
			"1",
			"string",
			"the handler name"
		]
	},
	{
		label: "Parameter",
		cells: [
			"2",
			"bytes",
			"JSON-serialised arguments"
		]
	},
	{
		label: "RPCError",
		cells: [
			"-",
			"message",
			"the failure, shaped as a JSON-RPC error object"
		]
	},
	{
		label: "CancelOperationRequest",
		section: true
	},
	{
		label: "RequestIdentifierToCancel",
		cells: [
			"1",
			"uint64",
			"the id of the request to abort"
		]
	}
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
var EnvelopeWell = {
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
		"}"
	],
	source: `${Proto}${Quad}THE \`Envelope\` MESSAGE, VERBATIM`,
	note: "Each side keeps a `HashMap<u64, oneshot::Sender>` of pending requests keyed by `correlation_id`; a Response frame is routed into the matching sender, and a Notification fans out to a `broadcast` channel.",
	copy: true
};
/**
* The method families, in the contract's own section order.
*
* 124 methods do not fit a table as 124 rows, and they are already grouped by
* the file's own banner comments - so the family is the file's, the count is the
* file's, and the `FIRST DECLARED` column names three methods per run so a
* reader can find the section. Nothing here is a taxonomy this page invented;
* the names in the left column are the section headers `Vine.proto` prints.
*
* The two singleton runs are kept rather than folded into a "remainder": a
* family of one is still the file's own grouping, and a reader looking for
* `ResizeTerminal` should not have to open the proto to learn it has no
* siblings.
*/
var FamilyColumns = [{
	label: "METHODS",
	align: "center"
}, {
	label: "FIRST DECLARED",
	ink: "MuteForeground"
}];
var FamilyRows = [
	{
		label: "MountainService",
		section: true
	},
	{
		label: "The channel",
		cells: ["4", "ProcessCocoonRequest, SendCocoonNotification, CancelOperation, OpenChannelFromCocoon"]
	},
	{
		label: "CocoonService",
		section: true
	},
	{
		label: "The channel",
		cells: ["4", "ProcessMountainRequest, SendMountainNotification, CancelOperation, OpenChannelFromMountain"]
	},
	{
		label: "Initialization",
		cells: ["2", "InitialHandshake, InitExtensionHost"]
	},
	{
		label: "Commands",
		cells: ["3", "RegisterCommand, ExecuteContributedCommand, UnregisterCommand"]
	},
	{
		label: "Language Features",
		cells: ["10", "RegisterHoverProvider, ProvideHover, RegisterCompletionItemProvider"]
	},
	{
		label: "Language Features (Extended)",
		cells: ["36", "RegisterDocumentHighlightProvider, ProvideDocumentHighlights, RegisterDocumentSymbolProvider"]
	},
	{
		label: "Window Operations",
		cells: ["9", "ShowTextDocument, ShowInformationMessage, ShowWarningMessage"]
	},
	{
		label: "Window Operations (Extended)",
		cells: ["7", "ShowQuickPick, ShowInputBox, ShowProgress"]
	},
	{
		label: "File System",
		cells: ["5", "ReadFile, WriteFile, Stat"]
	},
	{
		label: "File System (Extended)",
		cells: ["4", "DeleteFile, RenameFile, CopyFile"]
	},
	{
		label: "Workspace Operations",
		cells: ["7", "FindFiles, FindTextInFiles, OpenDocument"]
	},
	{
		label: "Terminal",
		cells: ["7", "OpenTerminal, TerminalInput, CloseTerminal"]
	},
	{
		label: "Terminal (Extended)",
		cells: ["1", "ResizeTerminal"]
	},
	{
		label: "Output Channels",
		cells: ["5", "CreateOutputChannel, AppendOutput, ClearOutput"]
	},
	{
		label: "Tasks",
		cells: ["3", "RegisterTaskProvider, ExecuteTask, TerminateTask"]
	},
	{
		label: "Authentication",
		cells: ["2", "GetAuthenticationSession, RegisterAuthenticationProvider"]
	},
	{
		label: "Secret Storage",
		cells: ["3", "GetSecret, StoreSecret, DeleteSecret"]
	},
	{
		label: "SCM",
		cells: ["3", "RegisterSCMProvider, UpdateSCMGroup, GitExec"]
	},
	{
		label: "Tree View",
		cells: ["2", "RegisterTreeViewProvider, GetTreeChildren"]
	},
	{
		label: "Debug",
		cells: ["2", "RegisterDebugAdapter, StartDebugging"]
	},
	{
		label: "Debug (Extended)",
		cells: ["1", "StopDebugging"]
	},
	{
		label: "Extensions",
		cells: ["2", "GetExtension, GetAllExtensions"]
	},
	{
		label: "Configuration (Extended)",
		cells: ["1", "GetConfiguration"]
	},
	{
		label: "Save Participants",
		cells: ["1", "ParticipateInSave"]
	},
	{
		label: "TOTAL",
		cells: ["124", "22 named runs plus the two channel runs"],
		total: true
	}
];
/**
* Where the claim can be checked.
*
* Three files, in the order a reader opens them: the contract itself, the
* constants every bind site reads, and the error type a caller has to handle.
* The `source` line is the trace's own provenance - a trace without one is a
* list of links, and this page's whole argument is that a row is checkable.
*/
var SourceTrace = {
	label: "/THE CONTRACT",
	steps: [
		{
			index: "01",
			path: "Land/Element/Vine/Proto/Vine.proto",
			note: "EVERY SERVICE, MESSAGE AND FIELD ON THIS PAGE"
		},
		{
			index: "02",
			path: "Land/Element/Vine/Source/Server/Constants.rs",
			note: "THE THREE PORTS, THE 4 MB CAP, THE 30 S CONNECT BUDGET"
		},
		{
			index: "03",
			path: "Land/Element/Vine/Source/Error.rs",
			note: "THE FOURTEEN VARIANTS A CALLER HAS TO HANDLE"
		},
		{
			index: "04",
			path: "Land/Element/Vine/Source/Library.rs",
			note: "PROTOCOL VERSION, DEFAULT ADDRESSES, MESSAGE-SIZE CONSTANT"
		}
	],
	source: `${Proto}${Quad}LAND/ELEMENT/VINE/SOURCE/ERROR.RS${Quad}A PATH IS A FILE IN THIS CHECKOUT`
};
/** The page's artifact record. */
var Record = {
	index: "PROTOCOL_01",
	claim: "ONE CONTRACT, EVERY SERVICE",
	route: "/PROTOCOL:VINE",
	status: {
		state: "active",
		tone: "specimen"
	},
	seal: "Land",
	metadata: [
		{
			key: "SERVICES:",
			value: "2",
			note: "MountainService and CocoonService, one port each"
		},
		{
			key: "METHODS:",
			value: "124",
			note: "4 on the host, 120 on the extension host"
		},
		{
			key: "MESSAGES:",
			value: "182",
			note: "one per concept, in one package"
		},
		{
			key: "STREAMING:",
			value: "2",
			note: "the two `OpenChannel*` methods, one per direction"
		},
		{
			key: "TRANSPORT:",
			value: "GRPC",
			note: "protobuf over h2, bound to `[::1]`"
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
	proposition: "READ THE CONTRACT"
};
/** The rail: the page's four chapters as positions, each with its own count. */
var Rail = [
	{
		mark: "/",
		label: "THE CONTRACT",
		meta: String(Measures.length).padStart(2, "0"),
		href: "#contractHeading",
		note: "The file, its two copies, its address and its limits"
	},
	{
		mark: "/",
		label: "THE TWO SERVICES",
		meta: String(ServiceRows.length).padStart(2, "0"),
		href: "#servicesHeading",
		note: "Who hosts which port, and the four methods the host declares"
	},
	{
		mark: "/",
		label: "THE ENVELOPE",
		meta: "06",
		href: "#envelopeHeading",
		note: "The six messages a call is made of, field by field"
	},
	{
		mark: "/",
		label: "THE FAMILIES",
		meta: String(FamilyRows.filter((Row) => Row.section !== true).length - 1).padStart(2, "0"),
		href: "#familiesHeading",
		note: "The 124 methods, in the contract's own section order"
	}
];
/**
* The page's four movements.
*
* `turn`, `break`, `rest`, `beat` - four distinct rungs, so no two adjacent
* bands open at the same distance. The first band is `flush`: the header already
* ends the page, and a band that drew its own top rule there would draw a second
* one over the same boundary.
*/
var Bands = {
	Contract: {
		id: "contract",
		kicker: "/THE CONTRACT",
		interval: "turn",
		heading: "One file, every service",
		standfirst: "Vine is not a library an element links against; it is a `.proto` file two processes compile their own side of. The crate owns it, the host keeps a byte-identical copy, and every message this page prints is a declaration in that file rather than a description of one.",
		footnote: `${Quad}THE TWO PROTO FILES ARE BYTE-IDENTICAL${Quad}A COUNT ON THIS PAGE IS THE FILE'S OWN${Quad}NO METHOD IS PRINTED THAT THE CONTRACT DOES NOT DECLARE`,
		tone: "flush"
	},
	Services: {
		id: "services",
		kicker: "/THE TWO SERVICES",
		interval: "break",
		heading: "Who answers, and on which port",
		standfirst: "Two services, one per direction, each hosted by the process that owns the capability. `MountainService` is the host's own surface and it is four methods wide; `CocoonService` is the extension host's and it is a hundred and twenty, because everything an extension can ask the editor for is a method on it.",
		footnote: `SOURCE: ${Proto}${Quad}PORTS FROM LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS${Quad}A METHOD COUNT IS A COUNT OF \`rpc\` DECLARATIONS`,
		tone: "paper"
	},
	Envelope: {
		id: "envelope",
		kicker: "/THE ENVELOPE",
		interval: "rest",
		heading: "What a call is made of",
		standfirst: "Six messages carry every one of the 124 methods. A request is an identifier, a method name and a JSON byte array; a response is the identifier back, a result or an error; a notification is the same shape without an identifier because nothing answers it. The field numbers are the wire identity and are printed as the file writes them.",
		footnote: `SOURCE: ${Proto}${Quad}A FIELD NUMBER IS THE WIRE CONTRACT, NOT A SEQUENCE${Quad}THE \`Envelope\` WELL IS THE MESSAGE VERBATIM`,
		tone: "canvas"
	},
	Families: {
		id: "families",
		kicker: "/THE FAMILIES",
		interval: "beat",
		heading: "A hundred and twenty methods, in the file's own order",
		standfirst: "The extension host's service is too wide to print method by method, and it is already grouped: `Vine.proto` prints a banner comment before every run. So the family is the file's grouping, the count is the file's own, and the third column names three methods per run so a reader can find the section and read the rest there.",
		footnote: `SOURCE: ${Proto}${Quad}FAMILY NAMES ARE THE FILE'S SECTION HEADERS${Quad}A RUN OF ONE IS STILL A RUN`,
		tone: "paper"
	}
};
/** The page's onward register. */
var ProtocolOnward = {
	rows: [
		{
			mark: "/",
			want: "THE CALL THAT USES IT",
			where: "WORKFLOW",
			href: "/Workflow",
			note: "The two paths a method is reached by, and what happens when one fails."
		},
		{
			mark: "/",
			want: "WHO IMPLEMENTS EACH SIDE",
			where: "SYSTEM",
			href: "/System",
			note: "The capability domains, the traits `Common` declares and the host that implements them."
		},
		{
			mark: "/",
			want: "THE PROTOCOL'S OWN MANUAL",
			where: "VINE",
			href: "/Doc/deep-dive-vine",
			note: "The crate's features, its client pool, its handler tree and its multiplexer."
		},
		{
			mark: "/",
			want: "THE CONTRACT AS AN ELEMENT",
			where: "VINE RECORD",
			href: "/Element/vine",
			note: "The record, the working register and the three files the manual names."
		}
	],
	copy: {
		index: "ONWARD / 04",
		label: "/THE CALL AND THE OWNER",
		statement: "A contract is only half a reference: the other half is what happens to a call that crosses it, and which element is on the far side. This page ends where those two questions begin.",
		note: `SOURCE: SOURCE/CONTENT/PROTOCOL/PAGE.TS${Quad}EVERY DESTINATION IS A ROUTE THIS BUILD SERVES`,
		empty: "Nothing to hand over: every destination this register would list is the page you are on."
	}
};
// Source/pages/Protocol.astro
var Protocol_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Protocol,
	file: () => $$file,
	url: () => $$url
});
var $$Protocol = createComponent(($$result, $$props, $$slots) => {
	const MetaTitle = "Protocol | Code Editor Land";
	const MetaDescription = "The Vine contract: one protobuf file, two services on two loopback ports, 124 methods, 182 messages and six envelope messages that carry every call between the native host and the extension host.";
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/PROTOCOL" }];
	const ContractCaption = `The ${Measures.length} figures this page can count from the contract file and the two constants modules beside it. A figure the file does not state is not printed, which is why there is no request-rate, no latency and no payload average here.`;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# READING_16",
			"label": "THE CONTRACT",
			"measure": "full",
			"railLabel": "The page's four chapters"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Contract }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
				"measures": Measures,
				"label": "/THE CONTRACT",
				"caption": ContractCaption,
				"empty": "No figure is filed: every measure on this page is read from the contract file and the two constants modules, and none of them answered. That is a state this page cannot reach while the proto exists, and it is stated rather than drawn as an empty panel."
			})}

			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": ContractRows,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Services }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": ServiceColumns,
				"corner": "SERVICE",
				"rows": ServiceRows,
				"caption": "SOURCE: LAND/ELEMENT/VINE/PROTO/VINE.PROTO PORTS: LAND/ELEMENT/VINE/SOURCE/SERVER/CONSTANTS.RS EACH HOST BINDS THE PORT ITS OWN SERVICE IS NAMED FOR"
			})}

			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": MountainRows,
				"columns": 1
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Envelope }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordWell", $$RecordWell, { ...EnvelopeWell })}

			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": EnvelopeColumns,
				"corner": "FIELD",
				"rows": EnvelopeRows,
				"caption": "SOURCE: LAND/ELEMENT/VINE/PROTO/VINE.PROTO A FIELD NUMBER IS THE WIRE IDENTITY AN ABSENT OPTIONAL FIELD IS NOT AN EMPTY ONE"
			})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Bands.Families }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": FamilyColumns,
				"corner": "RUN",
				"rows": FamilyRows,
				"caption": "SOURCE: LAND/ELEMENT/VINE/PROTO/VINE.PROTO RUN NAMES ARE THE FILE'S OWN SECTION HEADERS THE TWO CHANNEL RUNS HOLD THE FOUR METHODS EACH SERVICE DECLARES FIRST"
			})}

			${renderComponent($$result, "RecordTrace", $$RecordTrace, { "trace": SourceTrace })}
		` })}

		
	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "RecordHero", $$RecordHero, {
				"slot": "head",
				...Record,
				"treatment": "technical",
				"lede": "The Vine contract as a lookup register: which method to call, what it carries, and what it answers with.",
				"action": {
					label: "FOLLOW A CALL",
					href: "/Workflow"
				},
				"reference": {
					label: "DOC/DEEP-DIVE-VINE",
					href: "/Doc/deep-dive-vine"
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
				"rows": ProtocolOnward.rows,
				"copy": ProtocolOnward.copy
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
}, "/Source/pages/Protocol.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Protocol.astro";
var $$url = "/Protocol";
// \0virtual:astro:page:Source/pages/Protocol@_@astro
var page = () => Protocol_exports;
export { page };

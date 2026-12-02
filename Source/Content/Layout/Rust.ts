/**
 * Rust - the API surface's workspace copy.
 *
 * A workspace, not a crate grid: the nine crates are the rail's index, the frame
 * is the instrument, and what the frame *is* - its source, its as-of, its
 * failure modes - prints under it as the reference.
 *
 * The crate names, URLs and descriptions are NOT here: they are
 * `Component/Doc/Rust/Data.ts`'s, and the rail is the one reader of them. This
 * module carries only the copy the surface would otherwise lack - the frame's
 * two names, the reference's sentence and source, and the two limits the rail
 * cannot state (the rustdoc's as-of is not recorded, and a crate whose host is
 * not published is a statement in the rail rather than a dead link).
 */
import type { TFunction } from "i18next";

/** The Rust workspace's two panes, its reference and its gaps. */
export interface RustSurface {
	/** The rail's register word and its closing destination. */
	readonly railLabel: string;

	readonly railFoot: { readonly label: string; readonly href: string };

	/** The instrument's head: the frame the page exists to show. */
	readonly frame: { readonly mark: string; readonly label: string };

	/**
	 * The reference under the instrument: what the frame is, where that claim can
	 * be checked, and the count of gaps stated beside it.
	 */
	readonly reference: {
		readonly mark: string;

		readonly label: string;

		readonly statement: string;

		readonly source: string;
	};

	/** The `partial` state: the rustdoc's as-of is not recorded. */
	readonly partial: {
		readonly statement: string;

		readonly cause: string;

		readonly next: { readonly label: string; readonly href: string };
	};

	/** The `empty` state: a crate with no published site. */
	readonly empty: {
		readonly statement: string;

		readonly cause: string;

		readonly next: { readonly label: string; readonly href: string };
	};
}

/** Resolve the surface's copy through the page's translator. */
export const RustWorkspace = (T: TFunction): RustSurface => ({
	railLabel: T("layout.rust.rail", { defaultValue: "CRATES" }),
	railFoot: {
		label: T("layout.rust.railFoot", { defaultValue: "THE MANUAL" }),
		href: "/Doc",
	},

	frame: {
		mark: "# FRAME_01",
		label: T("layout.rust.frame.label", { defaultValue: "FRAME" }),
	},

	reference: {
		mark: "# REFERENCE_01",
		label: T("layout.rust.reference.label", {
			defaultValue: "WHAT THE FRAME IS",
		}),
		statement: T("layout.rust.reference.statement", {
			defaultValue:
				"The frame is generated rustdoc output, served from each crate's own documentation host and framed here unchanged. It is not a summary this site wrote, and not styled by this site.",
		}),
		source: T("layout.rust.reference.source", {
			defaultValue: "SOURCE: SOURCE/COMPONENT/DOC/RUST/DATA.TS",
		}),
	},

	partial: {
		statement: T("layout.rust.partial.statement", {
			defaultValue:
				"The frame carries no as-of date: the rustdoc build does not record when it was generated, so the page cannot say how current it is.",
		}),
		cause: T("layout.rust.partial.cause", {
			defaultValue:
				"AS OF is UNAVAILABLE rather than today's date. A date the page invented would be the one figure on this surface with no source.",
		}),
		next: {
			label: T("layout.rust.partial.next", {
				defaultValue: "READ THE CRATE SOURCE",
			}),
			href: "https://github.com/CodeEditorLand",
		},
	},

	empty: {
		statement: T("layout.rust.empty.statement", {
			defaultValue:
				"A crate the workspace names whose documentation host is not published prints a statement in the rail, not a dead link.",
		}),
		cause: T("layout.rust.empty.cause", {
			defaultValue:
				"A rail row is either a destination or a statement: ShellRailRow renders a span when the row has no href, so an unpublished crate is named where it stands and is not offered as somewhere to go.",
		}),
		next: {
			label: T("layout.rust.empty.next", {
				defaultValue: "OPEN THE MANUAL",
			}),
			href: "/Doc",
		},
	},
});

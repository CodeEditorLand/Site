/**
 * Data - the Rust API surface's rustdoc hosts.
 *
 * The thirteen hosts and their descriptions are the page's own content, kept
 * out of the template so the page is a composition instead of a table. Nothing
 * here is derived: every URL, label and description is the string the page
 * prints, and the order is the order the rail's rows and the viewer's tabs read
 * in (Mountain first, because it is the crate the frame opens on). Both read
 * THIS array, so the index beside the frame and the switcher above it cannot
 * disagree.
 *
 * Every Element host is the rustdoc site named by that Element's own README:
 * Air, Cache, Common, Echo, Grove, Maintain, Mist, Mountain, Rest, SideCar,
 * Vine and Water each carry both a Cargo.toml and a Documentation/Rust tree.
 * The `Land` entry is the workspace aggregate tree rendered by
 * `Maintain Documentation Render`; it documents every workspace member,
 * including all 25 Substrate crates (Reactor among them). Substrate crates have
 * no individual Documentation/Rust tree or per-crate host, so they are
 * represented by the aggregate rather than invented URLs. `Output` is retired:
 * Rest owns the compiled VS Code tree.
 */
import type { RustCrate } from "./Type.js";

/** The thirteen rustdoc hosts, in tab order: twelve Element trees and the Land aggregate. */
export const RustCrates: readonly RustCrate[] = [
	{
		Id: "Mountain",

		Label: "Mountain",

		Url: "https://Rust.Documentation.Mountain.editor.land",

		Description:
			"Native Rust/Tauri backend: window management, file system, process lifecycle, gRPC server",
	},

	{
		Id: "Common",

		Label: "Common",

		Url: "https://Rust.Documentation.Common.editor.land",

		Description:
			"Shared traits, DTOs, configuration helpers, and cross-element contracts",
	},

	{
		Id: "Echo",

		Label: "Echo",

		Url: "https://Rust.Documentation.Echo.editor.land",

		Description:
			"Lock-free work-stealing scheduler built on crossbeam-deque",
	},

	{
		Id: "Air",

		Label: "Air",

		Url: "https://Rust.Documentation.Air.editor.land",

		Description:
			"Background services for updates, downloads, integrity checks, authentication, and indexing",
	},

	{
		Id: "SideCar",

		Label: "SideCar",

		Url: "https://Rust.Documentation.SideCar.editor.land",

		Description: "Node.js binary distribution compiled per target triple",
	},

	{
		Id: "Mist",

		Label: "Mist",

		Url: "https://Rust.Documentation.Mist.editor.land",

		Description:
			"Embedded DNS resolver for local-first hostname resolution",
	},

	{
		Id: "Rest",

		Label: "Rest",

		Url: "https://Rust.Documentation.Rest.editor.land",

		Description:
			"OXC-based TypeScript compiler; owns the compiled VS Code tree (extension host and workbench bundle)",
	},

	{
		Id: "Maintain",

		Label: "Maintain",

		Url: "https://Rust.Documentation.Maintain.editor.land",

		Description:
			"Rust CLI for build, update, format, codegen and repository maintenance",
	},

	{
		Id: "Cache",

		Label: "Cache",

		Url: "https://Rust.Documentation.Cache.editor.land",

		Description:
			"Process-wide caching primitives: asset memory maps and canonical path handling",
	},

	{
		Id: "Grove",

		Label: "Grove",

		Url: "https://Rust.Documentation.Grove.editor.land",

		Description:
			"Rust/WASM extension host running native extensions in a Wasmtime capability sandbox",
	},

	{
		Id: "Vine",

		Label: "Vine",

		Url: "https://Rust.Documentation.Vine.editor.land",

		Description:
			"gRPC protocol definitions: the Vine.proto service contracts for inter-process communication",
	},

	{
		Id: "Water",

		Label: "Water",

		Url: "https://Rust.Documentation.Water.editor.land",

		Description:
			"Surface-table generation pipeline: emits the generated Water, Vine and Cocoon configuration trees",
	},

	{
		Id: "Land",

		Label: "Land (Workspace)",

		Url: "https://Rust.Documentation.Land.editor.land",

		Description:
			"Workspace-wide rustdoc aggregate: every Land workspace member, including all 25 Substrate crates (Reactor among them) and the Rust Element crates",
	},
];

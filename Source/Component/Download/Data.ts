/**
 * Data - every row, label and ordering the Download page renders.
 *
 * The template composes; this module decides. Nothing here reads the DOM, holds
 * React or imports the i18n client: the page's copy arrives through a resolver
 * the caller passes in, and every other table is a constant lifted verbatim out
 * of the files it came from. Each value below names its source in the comment
 * above it, so a figure on the page can be traced back to the file that states
 * it.
 *
 * The tables are in the order the record reads them: the masthead's eight
 * marks, the record's own head, the release-level ledger, the three platform
 * targets and their matrix, the two build steps, the verification record, and
 * the six regions the artifact continues into. The record-level facts print
 * once; the platform-level facts print once per target. That division is the
 * whole of the recomposition - the baseline printed the same six fields on
 * three cards.
 */
import type TransparencyContent from "../Dynamic/Interface/Content/Transparency.js";

import type DeploymentStrategyItem from "../Dynamic/Interface/Item/DeploymentStrategy.js";

import type {
	Aside,
	Comparison,
	Instrument,
	LedgerRow,
	MatrixColumn,
	MatrixRow,
	Well,
} from "../Record/Type.js";

import type {
	ManifestRecord,
	Mark,
	PlatformMatrix,
	PlatformTarget,
	ProfileRegister,
	Regions,
	Release,
	RequirementsPanel,
	SupportedOS,
	Translate,
} from "./Type.js";

import { ArtifactStateOf, Latest } from "../../Content/Artifact/Manifest.js";

import type { PlatformName } from "../../Content/Artifact/Manifest.js";

// ─── The masthead strip ───────────────────────────────────────────────────
// The masthead's eight marks, in the order the page prints them.
// `Source/pages/Download.astro` supplies the words; the fill and ink token names
// are the ones that file resolves, moved here so the markup loops instead of
// repeating eight near-identical badges.

export const Marks: readonly Mark[] = [
	{
		label: "Telemetry Feature Gated",

		variant: "mint",

		fill: "SpinegRPCMute",

		ink: "SpinegRPCFore",

		dot: "SpinegRPC",
	},

	{
		label: "CC0 Licensed",

		variant: "mint",

		fill: "SpinegRPCMute",

		ink: "SpinegRPCFore",
	},

	{
		label: "Signing Planned",

		variant: "platinum",

		fill: "Mute",

		ink: "MuteForeground",
	},

	{
		label: "Native Rust",

		variant: "azure",

		fill: "SpineIPCMute",

		ink: "SpineIPCFore",

		glyph: { src: "/Image/Rust.svg", alt: "" },
	},

	{
		label: "Tauri",

		variant: "amber",

		fill: "ExtensionTauriMute",

		ink: "ExtensionTauriFore",

		glyph: { src: "/Image/Tauri.svg", alt: "" },
	},

	{
		label: "Effect-TS",

		variant: "platinum",

		fill: "ExtensionEffectTypeScriptMute",

		ink: "ExtensionEffectTypeScriptFore",

		glyph: { src: "/Image/EffectTS.svg", alt: "" },
	},

	{
		label: "macOS + Windows + Linux Targets",

		variant: "platinum",

		fill: "Mute",

		ink: "MuteForeground",
	},

	{
		label: "Unmodified Extensions",

		variant: "platinum",

		fill: "Mute",

		ink: "MuteForeground",
	},
];

// ─── The record's head: `# RELEASE_01` ────────────────────────────────────
// One record, one index, one seal, one claim. The eyebrow keeps the band's own
// name (`Release Manifest`); the claim is the sentence the record actually
// makes, carried verbatim from `download:manifest.headline`. The state line is
// §7's `NO PUBLIC ARTIFACTS` and the note under it is the plain-language
// reading - the band's standfirst restated with every fact it carried, which is
// why the band prints no second long sentence above the same fields.

export function Manifest(T: Translate): ManifestRecord {
	return {
		index: "RELEASE_01",

		eyebrow: T("download:manifest.title", {
			defaultValue: "Release Manifest",
		}),

		heading: T("download:manifest.headline", {
			defaultValue:
				"RELEASE_01 lists three platforms and publishes no artifact.",
		}),

		channel: "PUBLIC",

		state: {
			copy: T("download:state.noArtifacts", {
				defaultValue: "STATUS: NO PUBLIC ARTIFACTS",
			}),

			status: "unavailable",

			tone: "ink",
		},

		note: T("download:state.noArtifactsNote", {
			defaultValue:
				"Source builds are active for all three platforms. No installer, checksum or signature has been published yet, so building from source is the only way to run Land right now.",
		}),

		footnote: T("download:manifest.footnote", {
			defaultValue:
				"The manifest carries a release index, a channel and a per-platform status. It carries no published version, no release date, no release commit and no artifact size - those fields print UNAVAILABLE until a public installer publishes them.",
		}),

		source: T("download:status.footnote", {
			defaultValue:
				"Source build: the two-step build in the Land repository's Documentation/GitHub/Building.md. Installer, availability, signing and checksum status is read from the release manifest at Content/Artifact/Manifest.ts, whose published table is empty.",
		}),
	};
}

/**
 * The release's own facts, printed once in the record's head.
 *
 * These are the fields that belong to the release and not to any one of its
 * three targets: when it shipped, which version and build it is, the commit it
 * was cut at, and the licence it ships under. A field with no published value
 * prints §7's `UNAVAILABLE`, never a dash and never a blank cell - the reader has
 * to be able to tell "not published" from "not thought of" - and each row carries
 * a note naming where its value was read, because this ledger is the audit's
 * scope and a scope that does not say where it came from is a claim about itself.
 *
 * ─── THE FOUR FACTS THAT PRINT SOMEWHERE ELSE ─────────────────────────────
 * The card that asked for a scope ledger named six fields: channel, commit,
 * version, target, signature and checksum. All six are on the page; only two are
 * release-level facts that print nowhere else, and the ledger takes those:
 *
 *   CHANNEL     the record's route line, `/CHANNEL:PUBLIC`, under the claim -
 *               a second copy in this ledger would be the repetition the
 *               composition exists to remove.
 *   TARGET      the matrix's three rows, and the instrument's `TARGETS` figure
 *               directly above them; a count here would be the same fact twice.
 *   SIGNATURE   the matrix's per-target column, because signing material is
 *               issued per artifact and one release-level word would flatten
 *               three states into one.
 *   CHECKSUM    the same column, for the same reason.
 *
 * So the ledger carries what is true of the release as a whole, and the matrix
 * carries what is true of each artifact. That is the one-fact-one-print rule the
 * record's head already applies to the channel, and it is why `COMMIT` is the
 * row this slice adds: it is the one release-level field the tree had no place
 * for.
 */
export function ReleaseFacts(T: Translate): readonly LedgerRow[] {
	const Unavailable = T("download:state.unavailable", {
		defaultValue: "UNAVAILABLE",
	});

	return [
		{
			key: "RELEASED:",

			value: Unavailable,

			note: "no public release date is recorded",
		},

		{
			key: "VERSION:",

			value: Unavailable,

			note: "no public release version is recorded",
		},

		{
			key: "BUILD:",

			value: Unavailable,

			note: "no public release build is recorded",
		},

		{
			key: "COMMIT:",

			value: Unavailable,

			note: "no release commit is recorded",
		},

		{
			key: "LICENSE:",

			value: "CC0",

			note: "the site's own licence record",
		},
	];
}

/**
 * The per-platform facts the release manifest does not carry: what the target
 * builds for, the OS it runs on, and the floor or package formats it needs.
 *
 * One table, because two surfaces print it: the matrix's `ARCH` and
 * `REQUIREMENTS` cells read the compact form, and the supported-OS strip in
 * `/REQUIREMENTS` reads the long one. Two tables would be two places for a
 * platform's floor to drift, and a matrix cell that said `10.15+` beside a chip
 * that said `11+` would be the page contradicting itself in one scroll.
 */
const TargetFacts: Readonly<
	Record<
		PlatformName,
		{ readonly arch: string; readonly os: string; readonly floor: string }
	>
> = {
	macOS: {
		arch: "AARCH64 / X86_64",

		os: "macOS 10.15+",

		floor: "10.15+",
	},

	Windows: {
		arch: "X86_64",

		os: "Windows 10+",

		floor: "10+",
	},

	Linux: {
		arch: "X86_64",

		os: "Ubuntu / Debian (deb) / Fedora (rpm)",

		floor: "DEB / RPM / APPIMAGE",
	},
};

/**
 * The three platforms, in the order the manifest lists them.
 *
 * Every value is the record's own. The identity comes from `TargetFacts` -
 * `AARCH64 / X86_64` for macOS, `X86_64` for the other two, and each target's
 * floor - and the five artifact fields come from `ArtifactStateOf`, which reads
 * the release manifest. Today that prints `PREPARING` for every installer,
 * `UNAVAILABLE` for availability, `IN PREPARATION` for every signature, and §7's
 * `UNAVAILABLE` for a checksum and a size that have not been published; the day
 * the manifest carries a row, the same five fields print its own values.
 *
 * `size` is an artifact field and it is a field, not a footnote: the
 * document prints `SIZE` on every platform beside the checksum, and a field the
 * page only mentions in prose reads as a field nobody thought of. It prints
 * `UNAVAILABLE` like the checksum, because neither value exists until an
 * installer does.
 *
 * The status division is the record's own: the platform whose source build the
 * document walks through is `SOURCE ACTIVE` at the specimen tone, and the other
 * two are `PREPARING` at the quiet tone and print in muted ink. The specimen
 * tone is a 6px square beside the word, never a hue: the page's green is spent
 * on the seal, and a status value that wore it would leave the accent with
 * nothing to authenticate.
 *
 * `run` is the command `Documentation/GitHub/Building.md` documents for that
 * platform under "Running the Application"; `absence` is the `↳` line for the
 * platform the document does not document a run command for. One or the other,
 * never both - the asymmetry is a fact about the document, and the page prints
 * it rather than inventing a path.
 */

export function Platforms(T: Translate): readonly PlatformTarget[] {
	/**
	 * One target: its identity from `TargetFacts`, its five artifact fields from
	 * the release manifest, its status line from the caller.
	 *
	 * The artifact fields are never typed here. `ArtifactStateOf` reads the
	 * published table, so the day an installer exists this function prints its
	 * digest, size and signature without being touched - and today it prints the
	 * words the page has always printed, because the table is empty.
	 */
	const Target = (
		name: PlatformName,

		state: PlatformTarget["state"],

		extra?: { readonly run?: Well; readonly absence?: string },
	): PlatformTarget => ({
		name,

		arch: TargetFacts[name].arch,

		requirement: TargetFacts[name].floor,

		...ArtifactStateOf(name),

		state,

		...(extra?.run ? { run: extra.run } : {}),

		...(extra?.absence ? { absence: extra.absence } : {}),
	});

	return [
		Target(
			"macOS",

			{
				copy: T("download:state.active", {
					defaultValue: "STATUS: SOURCE ACTIVE",
				}),

				status: "active",

				tone: "specimen",
			},

			{
				run: {
					label: "RUN",

					language: "sh",

					lines: [
						"open Element/Mountain/Target/debug/bundle/macos/Mountain.app",
					],

					/* The region's footnote names the third section of the document;
					   the well names it too, because a command with a citation under
					   it and a command without one are two different promises in the
					   same region - and the reader copies from the well, not from
					   the footnote forty lines below it. */
					source: "Documentation/GitHub/Building.md - Running the Application",
				},
			},
		),

		Target(
			"Windows",

			{
				copy: T("download:state.preparing", {
					defaultValue: "STATUS: RELEASE PREPARATION",
				}),

				status: "preparing",

				tone: "quiet",
			},

			{
				absence: "No run command is documented for Windows yet.",
			},
		),

		Target(
			"Linux",

			{
				copy: T("download:state.preparing", {
					defaultValue: "STATUS: RELEASE PREPARATION",
				}),

				status: "preparing",

				tone: "quiet",
			},

			{
				run: {
					label: "RUN",

					language: "sh",

					lines: ["./Element/Mountain/Target/debug/Mountain"],

					source: "Documentation/GitHub/Building.md - Running the Application",
				},
			},
		),
	];
}

/**
 * The platform matrix's columns: the architecture, then the four artifact fields
 * a public release fills in.
 *
 * `RecordMatrix` prints its row labels in an unlabelled first column - a row
 * header, not a column of data - so the platform is the row's key and the first
 * column is `ARCH`. Naming that column `TARGET` would put the word over the
 * architecture values and leave the platform names under a blank header: the
 * table would say `TARGET: AARCH64 / X86_64` about a row it had already labelled
 * `〈MACOS〉`.
 *
 * `ARCH` leads because it is the only cell that differs between the three
 * targets today; the artifact columns are the states the release will publish,
 * and they print `PREPARING` / `UNAVAILABLE` / `IN PREPARATION` /
 * `UNAVAILABLE` / `UNAVAILABLE` on every row - which is itself the finding the
 * three platform cards hid.
 *
 * ─── THE TWO COLUMNS THIS SLICE ADDS ──────────────────────────────────────
 * `AVAILABILITY` answers the question the artifact columns cannot: is there a
 * file a reader can download? It is read from `Content/Artifact/Manifest.ts`,
 * so it is the same table that fills the digest and the size - a published row
 * turns the cell to `PUBLISHED` and the four fields beside it in one edit.
 *
 * `REQUIREMENTS` puts each target's OS floor or package formats on its own row,
 * so a reader comparing targets does not have to scroll to `/REQUIREMENTS` and
 * match a chip back to a row. The long form stays in that region's strip; the
 * cell is the compact floor, read from the one per-platform table in this file.
 *
 * The inks say which columns are context and which are the artifact: `ARCH` and
 * `REQUIREMENTS` are the target's circumstances and print in the muted ink; the
 * five artifact columns print in the page's own ink, because they are what the
 * comparison is about.
 */
export const PlatformColumns: readonly MatrixColumn[] = [
	{ label: "ARCH", ink: "MuteForeground" },

	{ label: "INSTALLER" },

	{ label: "AVAILABILITY" },

	{ label: "SIGNATURE" },

	{ label: "CHECKSUM" },

	{ label: "SIZE" },

	{ label: "REQUIREMENTS", ink: "MuteForeground" },
];

/** The matrix, resolved: three rows under the columns, with provenance. */
export function PlatformTable(T: Translate): PlatformMatrix {
	return {
		columns: PlatformColumns,

		corner: "PLATFORM",

		rows: Platforms(T).map((platform) => ({
			label: `〈${platform.name.toUpperCase()}〉`,
			cells: [
				platform.arch,
				platform.installer,
				platform.availability,
				platform.signature,
				platform.checksum,
				platform.size,
				platform.requirement,
			],
		})),

		caption: T("download:platform.matrix.caption", {
			defaultValue:
				"ARCH and REQUIREMENTS are this page's target facts - what each target builds for and what it needs. INSTALLER, AVAILABILITY, SIGNATURE, CHECKSUM and SIZE are the release manifest's artifact fields; UNAVAILABLE means no public value has been published.",
		}),
	};
}

/**
 * The source build, as the two steps the document names.
 *
 * `Documentation/GitHub/Building.md` calls the build "a two-step linear flow",
 * and the wells are split where the document splits it: Step 1 compiles the
 * VS Code source in the submodule, Step 2 builds the Land application. The lines
 * are the document's own, in its order, including the trailing annotation on the
 * `cd` line - the well prints it and strips it from the copy payload.
 *
 * This is the one action that exists today, so it is the record's install
 * region rather than a button: there is nothing to download, and a reader who
 * wants to run Land has to run these.
 */
export function BuildSteps(T: Translate): readonly Well[] {
	return [
		{
			label: T("download:install.step.one", {
				defaultValue: "STEP 01 / COMPILE VS CODE SOURCE",
			}),

			language: "sh",

			lines: [
				"cd Dependency/Microsoft/Dependency/Editor",

				"nvm use 24",

				"export NODE_ENV=development",

				"git fetch --all",

				"git reset --hard Parent/main",

				"git clean -dfx",

				"npm install",

				"npm run compile",

				"npm run compile-extensions-build",
			],

			source: "Documentation/GitHub/Building.md - Step 1",

			/* The document opens Step 1 by resetting the submodule and cleaning
			   its built files, and those three lines are in the well because a
			   reader following the document runs them. They are destructive, so
			   the well says what they do in the slot a well has for what a
			   command assumes - the note is not printed as a fourth command. */
			note: "git reset --hard Parent/main discards local changes in the submodule and git clean -dfx removes its built files, as the document writes the step.",
		},

		{
			label: T("download:install.step.two", {
				defaultValue: "STEP 02 / BUILD LAND APPLICATION",
			}),

			language: "sh",

			lines: [
				"cd Land # back to repository root",

				"export Trace=all Record=1 Disable=false",

				"./Maintain/Debug/Build.sh --profile debug-electron-bundled",
			],

			source: "Documentation/GitHub/Building.md - Step 2",
		},
	];
}

// ─── The build path: which profile, and the four ways to run it ───────────
// The register is `Maintain/Profile.sh list`'s own set, in its own order: five
// debug profiles, three release profiles and three bundler profiles. The script
// is the owner because it is the one place that declares the set. `Debug/Build.sh`
// accepts fifteen debug profiles and `Release/Build.sh` thirteen release ones -
// more than either script lists - so a page that printed a script's whole switch
// would be printing an implementation detail the project never declared as the
// choice. The commands below are the documented entries: `Building.md` Step 2
// for the debug and release builds, and each script's own header for the two
// entries Building.md does not walk through.

/** One profile row: the name and the three facts the script gives it. */
const Profile = (label: string, cells: readonly string[]): MatrixRow => ({
	label,
	cells,
});

/** One tier row: it names the run beneath it and carries no values. */
const ProfileTier = (label: string): MatrixRow => ({ label, section: true });

/**
 * The build-profile register, as `Maintain/Profile.sh` declares it.
 *
 * The three tier rows are the matrix's `section` arm, so the register prints
 * `DEBUG PROFILES`, `RELEASE PROFILES` and `BUNDLER PROFILES` as runs rather
 * than repeating a tier word on every row. A blank cell is a fact the profile
 * does not carry - the release and bundler entries declare no coverage - and it
 * prints as nothing rather than as `UNAVAILABLE`, because the script did not
 * say "unknown", it said nothing.
 */
export const BuildProfileRows: readonly MatrixRow[] = [
	ProfileTier("DEBUG PROFILES"),

	Profile("debug", ["Browser", "70-80%", "Default debug build"]),

	Profile("debug-mountain", [
		"Mountain",

		"80-90%",

		"Recommended for daily development",
	]),

	Profile("debug-electron", ["Electron", "95%+", "Full feature set"]),

	Profile("debug-electron-compiled", [
		"Electron",

		"95%+",

		"Single binary, embedded resources, debug symbols",
	]),

	Profile("debug-mountain-compiled", [
		"Mountain",

		"80-90%",

		"Single binary, embedded resources, debug symbols",
	]),

	ProfileTier("RELEASE PROFILES"),

	Profile("production", [
		"Mountain",

		"",

		"Optimized release; the default Release.sh profile",
	]),

	Profile("release", [
		"Mountain",

		"",

		"Full release with packaging and signing",
	]),

	Profile("web-browser", ["Browser", "", "Web deployment, no Tauri"]),

	ProfileTier("BUNDLER PROFILES"),

	Profile("bundler-preparation", [
		"-",

		"",

		"Prepare for the SWC/OXC bundler",
	]),

	Profile("swc-bundle", ["-", "", "SWC bundler for fast compilation"]),

	Profile("oxc-bundle", ["-", "", "OXC bundler for the next toolchain"]),
];

/**
 * The permutation figure the build manifest declares.
 *
 * It is a DECLARATION, not a count of the register above and not a run: no
 * test result in the repository backs the number, and the island's caption
 * said so before this pass. The Dashboard's Test Matrix card reads it from
 * here rather than typing its own 16, so the two surfaces cannot disagree -
 * and neither of them calls it verified.
 */
export const BuildMatrixPermutation = 16;

/**
 * The register's figures, each with the source it came from.
 *
 * `PROFILES` is counted from the rows under it, so the figure and the table
 * cannot disagree. `PERMUTATIONS` is not counted from anything: it is the build
 * manifest's declared figure, and the caption says so - a number the register
 * printed as its own count would be a measurement this page never took. The
 * figure was the island's `MATRIX PERMUTATION` fact before the build tables
 * moved, and it survives here rather than being dropped with the table.
 */
export function BuildMeasures(): Instrument {
	return {
		label: "/MEASURED",

		measures: [
			{
				label: "PROFILES",

				value: String(
					BuildProfileRows.filter((Row) => !Row.section).length,
				),

				unit: "NAMED",

				provenance: "THE REGISTER BELOW, ONE ROW PER PROFILE",

				lead: true,
			},
			{
				label: "PERMUTATIONS",

				value: String(BuildMatrixPermutation),

				unit: "DECLARED",

				provenance:
					"THE BUILD MANIFEST'S DECLARED FIGURE, NOT COUNTED FROM THESE ROWS",
			},
		],

		caption:
			"PROFILES is counted from the rows under it. PERMUTATIONS is the build manifest's declaration - the repository records no run that backs the number.",
	};
}

export function BuildProfiles(T: Translate): ProfileRegister {
	return {
		columns: [
			{ label: "WORKBENCH" },

			{ label: "COVERAGE" },

			{ label: "PURPOSE", ink: "MuteForeground" },
		],

		corner: "PROFILE",

		rows: BuildProfileRows,

		caption: T("download:build.register.caption", {
			defaultValue:
				"The profiles Maintain/Profile.sh names, with the workbench and coverage its own list prints. A blank coverage cell is a fact the profile does not declare. Maintain/Debug/Build.sh --help lists the fifteen debug profiles that script accepts; this register is the declared set, not the script's full switch.",
		}),
	};
}

/**
 * The four ways the repository documents running Land, in the order a reader
 * moves through them: the dev server, a debug build, a release build, and the
 * browser deployment.
 *
 * These were the `/TRANSPARENCY` island's deployment cards. They are the build
 * path, not a telemetry disclosure, so they moved here with their commands
 * corrected against the scripts: `Building.md` Step 2 documents
 * `sh Maintain/Release.sh --profile production`, and each script's header
 * documents `sh`, not `bash`. The Debug card's "3 Profiles" was the switch's
 * three workbenches; the register above is the set the project declares, and
 * the card now counts it.
 */
export const BuildStrategies: readonly DeploymentStrategyItem[] = [
	{
		Identifier: "dev-hot-reload",

		Name: "Development",

		Description:
			"Change a file, see it instantly. Hot-reload in Tauri with the Sky dev server. No manual rebuilds needed.",

		Icon: "Zap",

		Command: "sh Maintain/Dev-Mountain.sh",

		Feature: [
			"Hot Reload",

			"Instant Preview",

			"Development Server",

			"No Bundling",
		],
	},

	{
		Identifier: "debug-build",

		Name: "Debug Build",

		Description:
			"Full debug symbols for stepping through code. The register above lists the debug profiles; debug-mountain is the one the profile script recommends.",

		Icon: "Code",

		Command: "./Maintain/Debug/Build.sh --profile debug-mountain",

		Feature: ["Debug Symbols", "15 Profiles", "Source Maps", "File Watch"],
	},

	{
		Identifier: "production-release",

		Name: "Release Build",

		Description:
			"Optimized release packaging path. Public signing and verification artifacts are still being prepared.",

		Icon: "Server",

		Command: "sh Maintain/Release.sh --profile production",

		Feature: ["Optimized", "Signing Planned", "Clean Build", "Packaged"],
	},

	{
		Identifier: "web-only",

		Name: "Web Deployment",

		Description:
			"Run Land in the browser without installing anything. No native shell needed.",

		Icon: "Layers",

		Command: "sh Maintain/Release.sh --profile web-browser",

		Feature: [
			"No Install",
			"Browser Only",
			"Web Deploy",
			"esbuild Bundled",
		],
	},
];

/**
 * The build path's one qualifier, under the four records.
 *
 * Verbatim from the island's own `StrategySet__note`, which is the sentence the
 * set has always printed: what the commands assume is a property of the set,
 * and a note repeated under every record would be the same fact printed four
 * times.
 */
export const BuildPathNote =
	"Each command is the repository's own build script, named by the path its source line prints; the paths are relative to the repository root.";

/**
 * The verification record: what the first installer will publish, and how it
 * will be checked.
 *
 * The six rows are the `Verification()` table the download composition carries.
 * Three of them are artifact facts and are read from the release manifest
 * (`Content/Artifact/Manifest.ts`): the digest, the signature and the key it was
 * issued under. While the table is empty they answer "Available at first public
 * release" - the honest state today, and a better answer than an empty cell
 * because it says when the value will exist - and the day a row publishes they
 * print that row's own values with the file they came from under them. The other
 * three rows are the release's policy sentences and do not derive from anything.
 *
 * The check itself is a template, not a command: the artifact's name is not
 * known until it is published, so the well prints the two checks with
 * `<artifact>` standing in for it. The page says so in the region's footnote
 * rather than letting a reader paste a placeholder into a shell and wonder.
 */
export function Verification(T: Translate): readonly LedgerRow[] {
	/** §7's word for a check field whose artifact has not published yet. */
	const Pending = "Available at first public release";

	/** The newest published artifact, or nothing while the table is empty. */
	const Artifact = Latest;

	/**
	 * Where a published row's three values were read, printed under each of
	 * them: the file, the target it installs on, and the source it came from.
	 * Absent while nothing is published - a provenance line for a value that
	 * does not exist would be a citation of nothing.
	 */
	const Recorded =
		Artifact === undefined
			? undefined
			: `${Artifact.name} (${Artifact.platform} ${Artifact.arch}) - ${Artifact.source}`;

	return [
		{
			key: "SHA-256:",

			value: Artifact?.checksum ?? Pending,

			note: Recorded,
		},

		{
			key: "PGP SIGNATURE:",

			value: Artifact?.signature ?? Pending,

			note: Recorded,
		},

		{
			key: "SIGNING KEY ID:",

			value: Artifact?.keyID ?? Pending,

			note: Recorded,
		},

		{
			key: "PUBLISHED WITH:",

			value: T("download:verification.description", {
				defaultValue:
					"Release downloads will publish checksum and signature material when public installers are available.",
			}),
		},

		{
			key: "INSTRUCTIONS:",

			value: "Verification instructions will be published beside the installer, checksum, and signature artifacts.",
		},

		{
			key: "INTEGRITY CHECK:",

			value: Pending,

			note: "Air contains checksum and integrity code. Public release verification material will be published with the installers.",
		},
	];
}

/** The check a published artifact will be held to, as a template well. */
export const VerificationWell: Well = {
	label: "VERIFICATION / WHEN PUBLISHED",

	language: "sh",

	lines: [
		"shasum -a 256 <artifact>",

		"gpg --verify <artifact>.sig <artifact>",
	],

	/* The well states its own nature, in the slot a well has for what a command
	   assumes. `Verify.astro`'s note and the region's footnote both say this is
	   a template rather than a command to paste - but the footnote does not
	   actually say it, and the well is where a reader is standing when they
	   press copy. `<artifact>` is a name the release has not published yet, so
	   the line is the shape of the check and not the check. */
	note: "<artifact> stands for the published file's name; no artifact has published one yet.",

	source: "Documentation/GitHub/Building.md - the two checks a published artifact is held to",
};

/**
 * The release ladder: one axis from source to signed artifact, and the state of
 * each position on it.
 *
 * The page could already say what is true in each platform column (the matrix)
 * and what each target needs (the pair). What it could not say is the thing a
 * sceptic actually asks first: *how far has this got?* Five positions answer it,
 * and three of them are not reached - which is the honest answer, and the one a
 * blank column would hide.
 *
 * `SOURCE` and `BUILD` carry no state because they are reached; the three
 * artifacts carry `unavailable` because they do not exist yet. The rail prints
 * both kinds as positions, so a reader sees the line rather than a gap.
 */
export function Ladder(): Comparison {
	return {
		label: "/POSITION",

		from: "SOURCE ONLY",

		to: "SIGNED ARTIFACT",

		stops: [
			{
				label: "SOURCE",

				value: "PUBLISHED",

				note: "The repository is public and the tree is readable today.",
			},

			{
				label: "BUILD",

				value: "DOCUMENTED",

				note: "The two steps in /INSTALL produce a running application from a checkout; the build is documented, not verified by this page.",
			},

			{
				label: "INSTALLER",

				value: "NOT PUBLISHED",

				state: "unavailable",
			},

			{
				label: "CHECKSUM",

				value: "NOT PUBLISHED",

				state: "unavailable",
			},

			{
				label: "SIGNATURE",

				value: "NOT PUBLISHED",

				state: "unavailable",
			},
		],

		caption:
			"Two of the five positions are reached today. The three that are not print the state vocabulary's word rather than a blank, because an artifact that does not exist yet still has a place on this line - and the place is what tells a reader how far the release has come.",

		empty: "No position is recorded on this axis. The rail would print the release's path from source to signed artifact; it is empty because the release record it reads is not in this build.",
	};
}

/**
 * The folded aside under the requirements: what a source build assumes.
 *
 * The requirements region prints what the machine needs; this says what the
 * *build* assumes and does not check - the toolchain the scripts expect, the
 * network they need, and the two facts nobody records (a disk figure and an
 * offline path). The last two print `UNAVAILABLE`, because a blank cell would
 * read as "no assumption" and there is one.
 */
export const SourceAssumptions: Aside = {
	index: "ASIDE_01",

	label: "WHAT A SOURCE BUILD ASSUMES",

	line: "The two steps in /INSTALL assume a machine that can already build a browser-sized TypeScript tree.",

	rows: [
		{
			key: "NODE:",

			value: "24, selected with nvm. The first step pins the major version.",
		},

		{
			key: "TOOLCHAIN:",

			value: "The application's own Rust toolchain, as /REQUIREMENTS lists it.",
		},

		{
			key: "NETWORK:",

			value: "Required. Both npm install and the extension build fetch.",
		},

		{
			key: "DISK:",

			value: "UNAVAILABLE - no figure is recorded for a full source build.",
		},

		{
			key: "OFFLINE:",

			value: "UNAVAILABLE - there is no offline build path today.",
		},
	],

	source: "Documentation/GitHub/Building.md",
};

/**
 * The record's one action.
 *
 * There is nowhere to download from, so the action goes where the source builds
 * are: the Land repository's releases page, which is the same destination the
 * baseline's macOS card offered. It is the only ink-filled control on the page,
 * and it sits at the end of `/INSTALL` because that is the region that has just
 * told the reader how to build.
 */
export const InstallAction = {
	label: "VIEW SOURCE BUILDS",

	href: "https://github.com/CodeEditorLand/Land/releases",
};

/**
 * This module on the site's public repository, as a destination a reader can
 * open.
 *
 * The transparency body is written in this file, and its caption used to name
 * the file inside a sentence and hand the reader a copy chip: a path a public
 * page cannot open, offered as though it were a command. The same fact is a
 * link here - the repository, the branch the site builds from, and the file the
 * table's rows are declared in - so a caption's source line has somewhere to go.
 */
export const ModuleSource =
	"https://github.com/CodeEditorLand/Site/blob/Current/Source/Component/Download/Data.ts";

/**
 * The disclosure section's body: six telemetry policy items and the source URL.
 *
 * `Title` and `Subtitle` are deliberately absent. They are the region's heading
 * and standfirst now (`Regions().Transparency`), so the island renders its body
 * without a second `h2` and the record keeps the page's only one. Every string
 * below is the copy the page has always carried - unchanged, including the
 * inline code terms the island's `RichText` turns into chips.
 *
 * ─── THE BUILD TABLES ARE NOT THIS SECTION'S ──────────────────────────────
 * The island used to carry nine named build profiles, the declared permutation
 * figure and four deployment strategies. They were build-path facts under a
 * telemetry heading, so they moved to `/BUILD` with their commands corrected
 * against the scripts (`BuildProfiles` and `BuildStrategies` above). The
 * disclosure keeps its own subject - what the build does and does not emit -
 * and `/BUILD` keeps the register of how it is built.
 */
export function Transparency(): TransparencyContent {
	return {
		Policy: [
			{
				Identifier: "no-telemetry-default",

				Title: "Compile-gated by default.",

				Description:
					"Telemetry and tracing code lives behind `cfg(feature)` gates. In a standard build those paths are not compiled in - no collection, no emission, no runtime cost.",

				Icon: "EyeOff",

				Status: "Disabled",

				Detail: "Telemetry feature paths are excluded from the default build profile.",
			},

			{
				Identifier: "no-crash-reporter",

				Title: "No Microsoft endpoint dependency.",

				Description:
					"Land is built on the Code-OSS source, which is MIT-licensed, with Microsoft service dependencies removed or replaced. The crash reporter, update service, and marketplace endpoints are all replaced with Land-owned wiring or left unconnected.",

				Icon: "Shield",

				Status: "Disabled",

				Detail: "MIT-licensed Code-OSS source with Land-owned service wiring.",
			},

			{
				Identifier: "no-phone-home",

				Title: "Three separate systems, three separate controls.",

				Description:
					"Website analytics, account authentication, and editor telemetry are independent systems. Each is controlled by its own feature flag or environment configuration - none of the three implies the others are active.",

				Icon: "Lock",

				Status: "Disabled",
			},

			{
				Identifier: "zero-cost-noop",

				Title: "Disabled feature paths stay out of the runtime.",

				Description:
					"Rust `cfg(feature)` gates eliminate disabled code paths at compile time, not just at runtime. A published build profile is a verifiable record of exactly which features were included.",

				Icon: "Zap",

				Status: "Active",

				Detail: "Rust cfg(feature) gates eliminate dead code at compile time.",
			},

			{
				Identifier: "opt-in-otel",

				Title: "Need traces? Opt in. Your infrastructure only.",

				Description:
					"OpenTelemetry tracing is available in source and activates only when a deployment explicitly enables it with a named feature flag and a configured endpoint. Trace data goes to your infrastructure.",

				Icon: "Eye",

				Status: "Optional",

				Detail: "cargo build --features Telemetry\nSub-features: MetricsCollection, DistributedTracing.",
			},

			{
				Identifier: "effect-ts-local",

				Title: "Extension host timing stays in the process.",

				Description:
					"Cocoon has internal timing and service diagnostics for extension-host work. Unless a transport is configured, that data is local process instrumentation rather than an external product-analytics claim.",

				Icon: "Layers",

				Status: "Active",

				Detail: "Effect-TS TelemetryService with TelemetryMock layer for zero-overhead testing.",
			},
		],

		SourceURL: "https://github.com/CodeEditorLand/Land",
	};
}

// ─── Requirements: what a build needs ─────────────────────────────────────
// The figures are the ones both readings of the panel carry and they agree: the
// minimum is the row's value, the recommendation is the same fact stated larger,
// which is why the row carries it as a `note` ("Recommended: 8 GB RAM") and the
// panel states it as a second column. Here it is both - one panel each, so the
// reader compares two columns instead of reading a note under every row.
//
// The labels carry their colons: a compact label is `KEY:` in this grammar, and
// a bare word is not a label.

export function Requirements(T: Translate): readonly RequirementsPanel[] {
	return [
		{
			label: T("download:systemRequirements.minimum", {
				defaultValue: "Minimum Requirements",
			}),

			recommended: false,

			rows: [
				{
					key: "PROCESSOR:",

					value: "64-bit processor (x86_64 or Apple Silicon)",
				},

				{ key: "MEMORY:", value: "4 GB RAM" },

				{ key: "DISK:", value: "500 MB" },
			],
		},

		{
			label: T("download:systemRequirements.recommended", {
				defaultValue: "Recommended for the Best Experience",
			}),

			recommended: true,

			rows: [
				{
					key: "PROCESSOR:",

					value: "Multi-core 64-bit processor (x86_64 or Apple Silicon)",
				},

				{ key: "MEMORY:", value: "8 GB RAM" },

				{ key: "DISK:", value: "1 GB SSD" },
			],
		},
	];
}

/**
 * The supported-OS strip: one chip per platform, carrying the OS floor the
 * platform needs and, under it, the architectures and installer formats it
 * ships.
 *
 * The values are the per-platform cards' own, stated once each instead of in
 * three repeating ledgers. The installer phrases are the locale keys
 * (`card.platform.*`), not new copy.
 */
export function OperatingSystems(T: Translate): readonly SupportedOS[] {
	/** The one separator a compact string may use. */
	const Quad = "\u2001";

	/** One chip: the OS name and the architectures, from the one target table. */
	const Chip = (name: PlatformName, description: string): SupportedOS => ({
		name: TargetFacts[name].os,

		note: [TargetFacts[name].arch, description].join(Quad),
	});

	return [
		Chip(
			"macOS",

			T("download:card.platform.macos.universalBadge", {
				defaultValue: "Universal Binary: Apple Silicon and Intel",
			}),
		),

		Chip(
			"Windows",

			T("download:card.platform.windows.description", {
				defaultValue: "64-bit (x64)",
			}),
		),

		Chip(
			"Linux",

			T("download:card.platform.linux.description", {
				defaultValue: "DEB, RPM, AppImage",
			}),
		),
	];
}

/**
 * The toolchain a source build needs, from the Prerequisites section of the
 * Land repository's `Documentation/GitHub/Building.md`. This is not a runtime
 * requirement - it is what the reader has to install before the commands in the
 * record can run.
 */
export const Toolchain: readonly LedgerRow[] = [
	{
		key: "RUST:",

		value: "1.95.0+",

		note: "Workspace MSRV for all Rust elements",
	},

	{
		key: "NODE.JS:",

		value: "24",

		note: "Pinned 24.22.1 in Dependency/Microsoft/Dependency/Editor/.nvmrc",
	},

	{ key: "PNPM:", value: "npm install -g pnpm" },

	{ key: "GIT:", value: "Git with LFS support" },

	{
		key: "PROTOBUF:",

		value: "optional",

		note: "Only if modifying .proto files",
	},
];

// ─── Previous releases: what has shipped before ───────────────────────────
// Empty, and that is the fact. The region says so with §7's `RECORD: EMPTY` and
// one sentence inside a closed disclosure; the columns below are what the
// matrix becomes the day there is a row to put in it, and the disclosure's open
// state prints them as the shape of that record.

export const PreviousReleases: readonly Release[] = [];

export const ReleaseColumns: readonly MatrixColumn[] = [
	{ label: "PUBLISHED" },

	{ label: "PLATFORM" },

	{ label: "CHANGE" },
];

/** The caption the empty matrix prints: the shape of the record to come. */
export const ReleaseCaption =
	"One row per release, newest first: the date it published, the platform it shipped for, and what changed.";

// ─── Published artifacts: the figure the manifest prints ──────────────────
// The count is `Content/Artifact/Manifest.ts`'s `Published.length` - the table of
// files a reader can download - and it is read by the platform region's
// instrument, by the edition's foot and by the record's verification rows. It is
// deliberately NOT a constant here any more: a number in this file could only say
// "zero", and every field beside it would have to be found and changed by hand
// the day the first installer published. The table is empty today, which is the
// fact; appending one row moves every figure that counts one.

// ─── The record's regions ─────────────────────────────────────────────────
// The `# RELEASE_01` artifact continues past its own head into these nine
// regions, in the order a sceptic asks: what the platforms are, how far the
// release has got, what evidence it carries, what a build needs, which build to
// run, how it is built and run, how it is verified, what the build discloses,
// and what shipped before it. Each one is a region of the record - a `/LABEL`,
// an `h3` and a body - not a chapter of the page, so they separate at
// `--space-group` and none of them paints a boundary or a fill.

export function Regions(T: Translate): Regions {
	return {
		Ladder: {
			id: "release-ladder",

			kicker: T("download:ladder.kicker", {
				defaultValue: "/POSITION",
			}),

			heading: T("download:ladder.heading", {
				defaultValue:
					"How far along the line from source to signed artifact.",
			}),

			standfirst: T("download:ladder.standfirst", {
				defaultValue:
					"One axis, five positions, and the state of each. A matrix compares what is true in each column; this line answers a different question - which of these things exists today.",
			}),

			footnote: T("download:ladder.footnote", {
				defaultValue:
					"The order is the release's, not the page's: source, a build from it, an installer, its checksum, its signature. Positions that are not reached print the state vocabulary's word rather than a blank, so the rail says how far the release has come without claiming it has arrived.",
			}),
		},

		Platforms: {
			id: "release-platforms",

			kicker: T("download:platforms.kicker", {
				defaultValue: "/PLATFORMS",
			}),

			heading: T("download:platforms.heading", {
				defaultValue: "What each platform's artifact state is today.",
			}),

			standfirst: T("download:platforms.standfirst", {
				defaultValue:
					"The release manifest's own fields, one row per target. The artifact columns are the ones a public release fills in; the architecture column is the one that differs today.",
			}),
		},

		Evidence: {
			id: "release-evidence",

			kicker: T("download:evidence.kicker", {
				defaultValue: "/EVIDENCE",
			}),

			heading: T("download:evidence.heading", {
				defaultValue:
					"What the release has a picture of, and what it does not.",
			}),

			standfirst: T("download:evidence.standfirst", {
				defaultValue:
					"One verified capture, printed at plate scale, beside the three screens the manual documents in full and the capture the build carries for each: none.",
			}),

			footnote: T("download:evidence.footnote", {
				defaultValue:
					"A plate is not a screenshot. The one capture in the build is a texture study of the Land element's material, and it is printed as evidence of the material rather than of the interface; the set beside it says the same thing cell by cell.",
			}),
		},

		Requirements: {
			id: "release-requirements",

			kicker: T("download:requirements.kicker", {
				defaultValue: "/REQUIREMENTS",
			}),

			heading: T("download:requirements.heading", {
				defaultValue: "What each platform needs before it builds.",
			}),

			/* The fallback is the locale's own sentence, not a shorter paraphrase:
			   a `defaultValue` is what prints when a language has not translated
			   the key, so a fallback that says "before you download" promises a
			   download this page exists to say does not exist. */
			standfirst: T("download:systemRequirements.subtitle", {
				defaultValue:
					"The floor each platform needs before a source build runs, and the figure the project recommends above it.",
			}),

			footnote: T("download:requirements.footnote", {
				defaultValue:
					"Minimum requirements, with the recommended figure in the panel beside it. The processor notes read as a pair: at the minimum your code runs at native CPU speed; at the recommended your work spans every monitor.",
			}),
		},

		Build: {
			id: "release-build",

			kicker: T("download:build.kicker", {
				defaultValue: "/BUILD",
			}),

			heading: T("download:build.heading", {
				defaultValue: "Three questions decide which build to run.",
			}),

			standfirst: T("download:build.standfirst", {
				defaultValue:
					"Which workbench, which packaging, which tier: the register answers the first, the four commands answer the rest, and the install region below walks through the one build the building document names step by step. The workbench column is the runtime distinction: Mountain is the native path - a Rust host and the system WebView, no Electron main process and no bundled Chromium - while Browser runs the workbench in a plain web context and Electron is the compatibility layout Sky still builds.",
			}),

			footnote: T("download:build.footnote", {
				defaultValue:
					"The register is Maintain/Profile.sh's declared set, with the workbench and coverage its own list prints. The commands are Documentation/GitHub/Building.md's Step 2 and the scripts' own headers; none is invented here, and none replaces the debug-electron-bundled build the install region walks through.",
			}),
		},

		Install: {
			id: "release-install",

			kicker: T("download:install.kicker", {
				defaultValue: "/INSTALL",
			}),

			heading: T("download:install.heading", {
				defaultValue:
					"The source build is the only install path today.",
			}),

			standfirst: T("download:install.standfirst", {
				defaultValue:
					"Two steps in the Land repository, then one command to run the app. Every line is copied from the repository's own building document.",
			}),

			footnote: T("download:install.footnote", {
				defaultValue:
					"Commands are quoted from the Land repository's Documentation/GitHub/Building.md: Step 1, Step 2, and Running the Application. The well prints each line as the document writes it and copies it without the shell prompt or the trailing annotation.",
			}),
		},

		Verify: {
			id: "release-verify",

			kicker: T("download:verify.kicker", {
				defaultValue: "/VERIFY",
			}),

			heading: T("download:verification.title", {
				defaultValue: "Verification Will Ship With Public Releases.",
			}),

			standfirst: T("download:verify.standfirst", {
				defaultValue:
					"There is no artifact to check yet. These are the fields the first installer will publish, and the check that will apply to it.",
			}),

			footnote: T("download:verify.footnote", {
				defaultValue:
					"The check is the standard one for the artifacts this record promises: the digest the installer publishes, and the PGP signature the masthead marks as planned. On Linux, sha256sum prints the same digest as shasum -a 256.",
			}),
		},

		Transparency: {
			id: "release-transparency",

			kicker: T("download:transparency.kicker", {
				defaultValue: "/TRANSPARENCY",
			}),

			heading: T("download:transparency.title", {
				defaultValue: "Telemetry Is Compile-Gated in Land.",
			}),

			standfirst: T("download:transparency.subtitle", {
				defaultValue:
					"Telemetry and tracing are behind named Rust feature gates in the native layer. Nothing is emitted by default. The profile a build runs decides which paths are compiled in, and /BUILD prints the register of profiles.",
			}),
		},

		Previous: {
			id: "release-previous",

			kicker: T("download:previousReleases.kicker", {
				defaultValue: "/PREVIOUS RELEASES",
			}),

			heading: T("download:previousReleases.heading", {
				defaultValue: "There is nothing to go back to yet.",
			}),
		},
	};
}

/**
 * Session - the two transcripts the document can honestly print.
 *
 * A transcript is the one block that cannot be invented. Every command below is
 * quoted from `Source/Content/doc/getting-started.md`, and every `↳` turn is the
 * manual's own "What you should see" sentence rather than a captured console: the
 * build records no session log, so the page prints the documented session and
 * says so in the transcript's own note. Both sessions are illustrative quotes
 * from the manual, not captured output.
 *
 * That distinction is the whole design. A transcript that invented plausible
 * output would be the most convincing lie on the site - a reader cannot tell
 * invented output from recorded output by looking - so this module prints the
 * manual's words, marks them as the manual's, and names the file.
 *
 * ─── THE TWO SESSIONS ─────────────────────────────────────────────────────
 * - **`BuildSession`** (`/Download`, `/INSTALL`) - the build as one `Maintain
 *   Build` invocation: Rest Server compiles the VS Code source with OXC and
 *   Maintain assembles the Land application around it. Sixteen turns; the
 *   region prints twelve and names the four it did not print, because a region
 *   that printed the whole flow would be the manual.
 * - **`SetupSession`** (`/Doc/getting-started`) - the toolchain: Node 24, Rust
 *   via rustup (workspace MSRV 1.85, nightly pinned by `rust-toolchain.toml`),
 *   `pnpm@12.30.1`, and the two skip flags for the Editor's own npm install.
 *   Thirteen turns, all of them.
 *
 * The marks are the grammar's: `→` what the reader typed, `↳` what answered, `#`
 * the manual's own note. The speaker column names who is talking, so a reader can
 * follow one voice down the page.
 */

import type { Transcript } from "../../Component/Record/Type.js";

/** The field-record separator: U+2001, never U+00B7. */
const Quad = "\u2001";

/** The file both sessions are quoted from. */
const Manual = `SOURCE/CONTENT/DOC/GETTING-STARTED.MD${Quad}SECTIONS: BUILD OVERVIEW, STEP 1, STEP 2`;

/**
 * The build session: sixteen turns, twelve printed.
 *
 * The window is not a limitation of the block - it is the region's editorial
 * decision. `/INSTALL` is where a reader decides whether to start; the whole flow
 * (including the production profile and the separate signing/notarization/updater
 * steps) belongs to the manual, and the foot says which page has it.
 */
export const BuildSession: Transcript = {
	index: "TRANSCRIPT_01",

	label: "BUILD",

	turns: [
		{
			mark: "#",

			speaker: "MANUAL",

			line: "THE BUILD IS ONE `MAINTAIN BUILD` INVOCATION: REST SERVER COMPILES THE VS CODE SOURCE WITH OXC, THEN MAINTAIN ASSEMBLES THE LAND APPLICATION AROUND IT. EACH STAGE CONSUMES WHAT THE ONE BEFORE IT PRODUCED.",

			stamp: "00",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "cd Dependency/Microsoft/Dependency/Editor",

			stamp: "01",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "nvm use 24",

			stamp: "02",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "git fetch --all",

			stamp: "03",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "git reset --hard Parent/main",

			stamp: "04",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "git clean -dfx",

			stamp: "05",
		},

		{
			mark: "#",

			speaker: "MANUAL",

			line: "THE EDITOR SUBMODULE IS READ AS SOURCE: REST SERVER COMPILES ITS SRC WITH OXC DURING MAINTAIN BUILD. NO NPM INSTALL OR NPM RUN COMPILE IS REQUIRED; THE SUBMODULE USES NPM ONLY FOR ITS OWN TOOLING.",

			stamp: "06",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "cd ../../..",

			stamp: "07",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "export Trace=all Record=1 Disable=false",

			stamp: "08",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "Maintain Build --Profile debug-electron-bundled",

			stamp: "09",
		},

		{
			mark: "↳",

			speaker: "BUILD",

			line: "Maintain Build resolves the route and environment, prints the resolved profile/route, runs Wind, Rest Server, Cocoon, Sky and Mountain/Tauri, then writes the artifacts under Element/Mountain/Target/<level>/ and Element/Rest/Target/Microsoft/VSCode/.",

			stamp: "10",
		},

		{
			mark: "#",

			speaker: "MANUAL",

			line: "SIGNING, NOTARIZATION AND THE UPDATER MANIFEST ARE SEPARATE MAINTAIN SCRIPT OPERATIONS; MAINTAIN BUILD DOES NOT RE-SIGN THE BUNDLE AUTOMATICALLY.",

			stamp: "11",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "Maintain Build --Profile production",

			stamp: "12",
		},

		{
			mark: "#",

			speaker: "MANUAL",

			line: "THE PRODUCTION ROUTE USES THE RELEASE COMPILER PROFILE AND WRITES UNDER ELEMENT/MOUNTAIN/TARGET/RELEASE/; THE OLD MAINTAIN/DEBUG/BUILD.SH AND MAINTAIN/RELEASE/BUILD.SH SCRIPTS NO LONGER EXIST.",

			stamp: "13",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "BundleLevel=debug Maintain Script Sign",

			stamp: "14",
		},

		{
			mark: "#",

			speaker: "MANUAL",

			line: "MAINTAIN SCRIPT SIGN RE-SIGNS THE BUNDLE WITH THE ENTITLEMENTS; MAINTAIN SCRIPT NOTARIZE AND MAINTAIN SCRIPT UPDATER ARE SEPARATE STEPS. THE WHOLE FLOW IS ON /DOC/GETTING-STARTED.",

			stamp: "15",
		},
	],

	source: Manual,

	state: "rest",

	window: { showing: 12, total: "16" },

	note: `THE MANUAL'S ILLUSTRATIVE SESSION, NOT A RECORDED RUN OR CAPTURED OUTPUT. THE FOUR TURNS NOT PRINTED ARE THE PRODUCTION PROFILE AND THE SEPARATE MAINTAIN SCRIPT SIGN/NOTARIZE/UPDATER STEPS; THE WHOLE FLOW IS ON /DOC/GETTING-STARTED.`,
};

/**
 * The toolchain session: thirteen turns, all of them.
 *
 * This is the one place the site prints the two skip flags, which are the reason
 * a first build either finishes or appears to hang. A session is the right shape
 * for it: the flags are typed and they matter only for the Editor's own npm
 * install; the Land build itself does not run that install.
 */
export const SetupSession: Transcript = {
	index: "TRANSCRIPT_02",

	label: "TOOLCHAIN",

	turns: [
		{
			mark: "#",

			speaker: "MANUAL",

			line: "THREE TOOLCHAINS: NODE 24 FOR THE TYPESCRIPT ELEMENTS AND EDITOR TOOLING, RUST VIA RUSTUP (WORKSPACE MSRV 1.85, NIGHTLY PINNED BY RUST-TOOLCHAIN.TOML), AND PNPM 12.30.1 PINNED BY THE ROOT PACKAGEMANAGER. TWO SKIP FLAGS COVER THE EDITOR'S OWN NPM INSTALL, WHICH MAINTAIN BUILD DOES NOT RUN.",

			stamp: "00",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "nvm install 24",

			stamp: "01",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "nvm use 24",

			stamp: "02",
		},

		{
			mark: "#",

			speaker: "MANUAL",

			line: "NODE 24 IS REQUIRED FOR THE TYPESCRIPT ELEMENTS AND THE EDITOR'S OWN TOOLING. THE ROOT .NVMRC PINS 24.22.3; THE EDITOR SUBMODULE'S .NVMRC PINS 24.23.0.",

			stamp: "03",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "rustup install stable",

			stamp: "04",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "rustup default stable",

			stamp: "05",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "rustup target add aarch64-apple-darwin",

			stamp: "06",
		},

		{
			mark: "#",

			speaker: "MANUAL",

			line: 'ON APPLE SILICON THAT IS THE ONLY TARGET NEEDED. X86_64-APPLE-DARWIN IS FOR INTEL HARDWARE OR A UNIVERSAL BINARY VIA LIPO, AND THE LINUX TARGETS ARE FOR CROSS-COMPILATION. RUST-TOOLCHAIN.TOML PINS NIGHTLY AND ITS COMPONENTS; CARGO.TOML DECLARES RUST-VERSION = "1.85".',

			stamp: "07",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "npm install -g pnpm@12.30.1",

			stamp: "08",
		},

		{
			mark: "#",

			speaker: "MANUAL",

			line: "PNPM IS PINNED TO 12.30.1 BY THE ROOT PACKAGEMANAGER FIELD. THE TWO SKIP FLAGS BELOW COVER THE EDITOR SUBMODULE'S OWN NPM INSTALL; THE LAND BUILD DOES NOT RUN THAT INSTALL.",

			stamp: "09",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "export ELECTRON_SKIP_BINARY_DOWNLOAD=1",

			stamp: "10",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1",

			stamp: "11",
		},

		{
			mark: "→",

			speaker: "READER",

			line: "source ~/.zshrc",

			stamp: "12",
		},
	],

	source: Manual,

	state: "rest",

	note: "ILLUSTRATIVE MANUAL SESSION, NOT A RECORDED RUN OR CAPTURED OUTPUT. EVERY COMMAND AND NOTE ABOVE IS QUOTED FROM GETTING-STARTED.MD'S PREREQUISITES, RUST TOOLCHAIN & TARGETS AND SHELL ENVIRONMENT SECTIONS; THE BUILD RECORDS NO SESSION LOG.",
};

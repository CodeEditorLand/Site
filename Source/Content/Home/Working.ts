/**
 * The working band - the mechanism, its release, and what stops it.
 *
 * Three artifacts, one subject: *how the claim on this page is checked*. The
 * trace is the build's six stages, each one a path or a command the manual
 * names; the register is what that build produces, row by row, with the rows
 * that cannot be answered printed as `UNAVAILABLE` rather than left out; the
 * failures are the three documented ways a reader's first run goes wrong, each
 * one read from the manual's own troubleshooting entries with its cause and its
 * fix.
 *
 * WHY A BAND AND NOT A SENTENCE. The page states `SOURCE ACTIVE` and
 * `STATUS: PREPARING`, and a reader deciding whether the thing is real needs the
 * source and what is being prepared beside those two words: the stages, the facts
 * and the failure modes in one place - the manual's working, on the page that
 * makes the claim.
 *
 * THE SIX STAGES ARE THE MANUAL'S SIX STAGES, in the manual's order and with the
 * manual's own paths (`Documentation/GitHub/BuildPipeline.md` § Pipeline
 * Overview). All six are driven by `Maintain Build`; the distribution verbs are
 * separate and never called by the build. None of them is a step this card
 * invented, and none is a command this site runs: the band is a reading of the
 * pipeline, not a runner.
 *
 * THE THREE FAILURES ARE DOCUMENTED FAILURES. `Documentation/GitHub/Building.md`
 * § Troubleshooting (and the site's `/Doc/troubleshooting`) files each one as
 * symptom, cause and fix; the band prints the same three fields in the record
 * grammar and cites the page. `STATUS: INTERRUPTED` is the vocabulary's word for
 * a failed action - not a word this module chose.
 *
 * Every string is upper case and compact because it is a record, and every
 * separator is U+2001. Nothing here is a marketing sentence: the standfirst and
 * the footnote are the only two prose lines, and both count what the band shows.
 */
import type { WorkingStep } from "../Element/Working.js";

/** One failure mode: what the reader sees, why, and the next step. */
export interface FailureNote {
	/** `FAILURE_01` - printed after the `#`. */
	readonly Index: string;

	/** The failure's name, printed after the `/`: `BLANK WORKBENCH`. */
	readonly Name: string;

	/** What the reader sees. */
	readonly Symptom: string;

	/** Why it happens. */
	readonly Cause: string;

	/** The fix, as the manual gives it. */
	readonly Next: string;

	/** The state word, from the fixed eight-word vocabulary. */
	readonly State: "INTERRUPTED";

	/** Where the failure is documented. */
	readonly Source: string;
}

/**
 * The build's six stages, from `Documentation/GitHub/BuildPipeline.md`.
 *
 * The `Path` is what the manual gives for the stage: a submodule path, a
 * command, a generated file, a script. It is printed in the mono register
 * because every one of them is a literal.
 */
export const BuildTrace: readonly WorkingStep[] = [
	{
		Index: "01",

		Path: "Dependency/Microsoft/Dependency/Editor/src",

		Note: "VS CODE PLATFORM COMPILE\u2001REST SERVER\u2001OXC",
	},

	{
		Index: "02",

		Path: "Rest Compile\u2001Rest Bundle\u2001Maintain Pages",

		Note: "TYPESCRIPT BUILD\u2001WIND\u2001COCOON\u2001WORKER\u2001SKY",
	},

	{
		Index: "03",

		Path: "extensions.manifest.json",

		Note: "DERIVED BY REST SERVER FROM THE EXTENSIONS IT PLACES",
	},

	{
		Index: "04",

		Path: "cargo build -p Mountain",

		Note: "RUST WORKSPACE\u2001THE NATIVE BACKEND",
	},

	{
		Index: "05",

		Path: "pnpm tauri build",

		Note: "TAURI BUNDLE\u2001OR THE PROFILE'S CONFIGURED BUILD COMMAND",
	},

	{
		Index: "06",

		Path: "Maintain Script Sign",

		Note: "DISTRIBUTION\u2001NOT CALLED BY MAINTAIN BUILD\u2001RUN ON THE SIGNING HOST",
	},
];

/**
 * What the build produces, as twelve facts.
 *
 * Four of the twelve cannot be answered today and print `UNAVAILABLE` with the
 * reason under them. The rest describe the source tree: no release artifact
 * exists to describe, and one profile has been built and smoke-tested for
 * startup and static serving only. A register that dropped those four rows would
 * be a shorter lie.
 */
export const ReleaseRegister = [
	{
		Label: "VERSION",

		Value: "UNAVAILABLE",

		Note: "NO PUBLISHED RELEASE",
	},

	{ Label: "CHANNEL", Value: "PUBLIC" },

	{
		Label: "ARTIFACTS",

		Value: "0",

		Note: "NO PUBLIC ARTIFACTS",
	},

	{ Label: "SIGNATURE", Value: "UNAVAILABLE", Note: "NOTHING TO SIGN" },

	{ Label: "CHECKSUM", Value: "UNAVAILABLE", Note: "NOTHING TO DIGEST" },

	{ Label: "SIZE", Value: "UNAVAILABLE", Note: "NOTHING TO MEASURE" },

	{
		Label: "TARGETS",

		Value: "3",

		Note: "MACOS\u2001WINDOWS\u2001LINUX\u2001SOURCE TARGETS",
	},

	{
		Label: "TOOLCHAIN",

		Value: "RUST NIGHTLY\u2001TAURI\u2001NODE 24",
	},

	{ Label: "STAGES", Value: "6", Note: "/DOC/BUILD-PIPELINE" },

	{
		Label: "BUILT BY",

		Value: "Maintain Build",

		Code: true,

		Note: "PROFILE OR ALIAS\u2001GENERATED CONFIG",
	},

	{
		Label: "VERIFIED BY",

		Value: "SOURCE SMOKE TEST",

		Note: "production-server-node\u2001STARTUP + STATIC SERVING ONLY\u2001NOT A RELEASE",
	},

	{
		Label: "AS OF",

		Value: "d8c80b5f7",

		Code: true,

		Note: "LAND HEAD\u2001THE BASELINE THIS PAGE DESCRIBES",
	},
];

/**
 * The three documented failures, in the order a first run meets them: the build
 * cannot resolve Rest, a port is already held, the macOS app lacks the
 * entitlements its ad-hoc signature did not embed.
 */
export const Failures: readonly FailureNote[] = [
	{
		Index: "FAILURE_01",

		Name: "REST BINARY NOT FOUND",

		Symptom: "THE ELEMENT BUILD SCRIPTS CANNOT RESOLVE THE Rest BINARY",

		Cause: "RestBinary IS UNSET\u2001Rest IS NOT ON PATH\u2001NO WORKSPACE Target/debug OR Target/release BINARY",

		Next: "export REST_BINARY_PATH=/path/to/Rest\u2001OR BUILD Rest BEFORE THE ELEMENTS",

		State: "INTERRUPTED",

		Source: "/DOC/TROUBLESHOOTING",
	},

	{
		Index: "FAILURE_02",

		Name: "PORT CONFLICT",

		Symptom:
			"NetworkMountainPort OR NetworkCocoonPort IS ALREADY IN USE FROM A PREVIOUS RUN",

		Cause: "AN ORPHANED PROCESS STILL HOLDS THE PORT\u2001COCOON READS MOUNTAIN_GRPC_PORT 50051 AND COCOON_GRPC_PORT 50052",

		Next: "KILL THE ORPHANED PROCESSES\u2001OR CHANGE THE PORT NUMBERS IN .env.Land",

		State: "INTERRUPTED",

		Source: "/DOC/TROUBLESHOOTING",
	},

	{
		Index: "FAILURE_03",

		Name: "MISSING ENTITLEMENTS",

		Symptom:
			"THE APP CRASHES IMMEDIATELY ON MACOS WITH Permission denied\u2001COCOON'S V8 JIT CRASHES\u2001FILE PICKERS DO NOTHING",

		Cause: "TAURI'S AD-HOC SIGNATURE DOES NOT EMBED Element/Mountain/Entitlements.plist",

		Next: "BundleLevel=debug Element/Maintain/Target/release/Maintain Script Sign\u2001AFTER EVERY TAURI BUILD",

		State: "INTERRUPTED",

		Source: "/DOC/TROUBLESHOOTING",
	},
];

/**
 * The band's own labels.
 *
 * The head - kicker, heading, standfirst - is `Content/Home/Band.ts`'s, like
 * every other band's: a second copy here would be two places to change the
 * sentence the band opens on. What lives here is what belongs to the artifacts:
 * the trace's label, the register's name and the band's provenance line.
 */
export const WorkingBandCopy = {
	Footnote:
		"SOURCE: /DOC/BUILD-PIPELINE\u2001/DOC/TROUBLESHOOTING\u2001EVERY FIGURE ON THIS BAND IS READ FROM LAND'S MANUAL AND SOURCE, NOT MEASURED AT RUNTIME",

	TraceLabel: "BUILD",

	RegisterLabel: "WORKING_01",
} as const;

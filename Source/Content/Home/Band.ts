/**
 * The six bands below the hero's opening, in the order the page prints them.
 *
 * The order is the composition's - features, roadmap, proposition, architecture,
 * method, download - and it is data rather than markup so the page cannot drift
 * from it by editing one section and not the others.
 *
 * The method band's heading and two standfirsts (the roadmap's and the method's)
 * are written as literals instead of being read from the locale files, and the
 * roadmap's stamp is a two-line mono block whose terms are printed in three
 * different inks. None is a sentence a locale owns: one is a fixed display
 * string, two state a measured condition, and the stamp is a record.
 *
 * The proposition band is not in this table, and that is not an omission: it has
 * no band head - its assertion IS its `h2` - so there is no `BandHead` for it to
 * read. Its copy is `Content/Home/Proposition.ts`'s, and its rung is in
 * `Sequence` below, which is where a page's rhythm is stated whether or not the
 * band reads a head from here.
 */
import type { BandHead, HomeTranslate, StampLine } from "./Type.js";

/**
 * The page's interval sequence, in reading order, by band id.
 *
 * The homepage is the page that taught this document its rhythm, so its sequence
 * is the reference the four-rung ladder was drawn from. It used to be five
 * bands - wide, wide, tight, wide, tight - and the proposition band added the
 * chapter between the release state and the wall: the page turns into its
 * architecture there, which is why that rung is a second `turn` and not a
 * `break`. On the ladder's names the six are turn / break / turn / rest / turn /
 * beat: three chapters, two of them drawing their boundary rule (the features
 * band's rule is cancelled - the hero already ends the page, and the
 * cancellation is stated at the ladder itself,
 * `Layout/_Interval.scss`, `.hero-band + .home-band[data-interval="turn"]`) and
 * never the same rung twice running.
 *
 * It lives here with the bands' openings rather than in the six components, for
 * the reason the openings live here: a page's sequence is one fact, and six
 * literals in six files is six places for it to drift. The wall's band is a
 * `rest` - air is what a 4,300px band does not need - and the method band's rule
 * is drawn, because the page has to open again after the appendix before it can
 * claim to have checked anything.
 */
export const Sequence = {
	features: "turn",

	pricing: "break",

	proposition: "turn",

	testimonials: "rest",

	method: "turn",

	download: "beat",
} as const;

/**
 * The roadmap's two-line stamp: the funder, then the phase in three inks.
 *
 * Both lines are runs of SEGMENTS, and every mark in them is a mark: the colon
 * that closes `FUNDING` and `PHASE`, and the separators between the phase's
 * three terms, print the mark layer's glyph and gap
 * (`Mark/_Punctuation.scss`) - so this file cannot type a space beside one, and
 * the same line prints the same spacing wherever it is mounted. `Roadmap.ts`
 * builds its manifest rows from the same shape.
 */
const RoadmapStamp: readonly StampLine[] = [
	{
		Terms: [
			{ Text: "FUNDING" },

			{ Mark: "colon" },

			{ Text: "NLNET" },

			{ Mark: "separator" },

			{ Text: "NGI0 COMMONS FUND" },
		],
	},

	{
		Label: "PHASE",

		Terms: [
			{ Text: "ACTIVE SOURCE", Ink: "var(--SpinegRPCFore)" },

			{ Mark: "separator" },

			{ Text: "INTEGRATION", Ink: "var(--SpineIPCFore)" },

			{ Mark: "separator" },

			{ Text: "RELEASE PREPARATION", Ink: "var(--SpineTCPFore)" },
		],
	},
];

/** The five bands below the hero, in the composition's order. */
export const HomeBands = (T: HomeTranslate): readonly BandHead[] => [
	{
		ID: "features",

		Kicker: "Features",

		/**
		 * The runtime distinction, stated where the page used to make an
		 * absolute claim.
		 *
		 * `VS CODE. WITHOUT ELECTRON.` was true of the Mountain-native path and
		 * false of the tree: `Building.md`'s shell variant list names Browser,
		 * Mountain and Electron workbenches, `Sky` builds a layout for each, and
		 * the Windows system WebView (WebView2) is Chromium-based. The heading
		 * now states both halves of the distinction - a native host and the
		 * operating system's WebView - and the standfirst names the three
		 * layouts and the file that lists them.
		 */
		Heading: T("home:features.title", {
			defaultValue: "VS CODE. NATIVE HOST. SYSTEM WEBVIEW.",
		}),

		Standfirst: T("home:features.subtitle", {
			defaultValue:
				"The workbench is the one you already know; the floor is not. Tauri renders it in the operating system's WebView - WebView2 on Windows, WKWebView on macOS, WebKitGTK on Linux - and the Mountain-native path runs a Rust host instead of an Electron main process and bundles no Chromium; Sky also builds Browser and Electron layouts, and Documentation/GitHub/Building.md's shell variant list names all three.",
		}),
	},

	{
		ID: "pricing",

		Kicker: "Roadmap",

		Heading: T("home:roadmap.title", {
			defaultValue: "The Architecture Is Built. What Comes Next.",
		}),

		Standfirst:
			"Two releases: active source today; v1.0 when signed installers ship. Each card prints its six elements and the six manifest rows it declares.",

		Stamp: RoadmapStamp,
	},

	{
		ID: "testimonials",

		Kicker: "Architecture",

		Heading: T("home:architecture.title", {
			defaultValue: "Under the Hood",
		}),

		Standfirst: T("home:architecture.subtitle", {
			defaultValue:
				"Each element owns one piece of the stack, from the editor window to the build chain. All inspectable in source.",
		}),
	},

	{
		ID: "method",

		Kicker: "Method",

		Heading: "How The Claim Is Checked",

		Standfirst:
			"Six stages build it, twelve facts describe what comes out, and three documented failures can stop a first run. The source is public today; no release artifact is published.",
	},

	{
		ID: "download",

		Kicker: "Download",

		Heading: T("download:title", { defaultValue: "Download Land" }),

		Standfirst: T("download:subtitle", {
			defaultValue:
				"Source builds through Maintain Build are the public path today. Public installers, signing and verification artifacts have not shipped; until they do, building from source is the only public install path, and the method band above names the six stages that build it.",
		}),
	},
];

/** The band a page section is named for, by id. */
export const BandOf = (Bands: readonly BandHead[], ID: string): BandHead => {
	const Found = Bands.find((Band) => Band.ID === ID);

	if (Found === undefined) {
		throw new Error(`home band not declared: ${ID}`);
	}

	return Found;
};

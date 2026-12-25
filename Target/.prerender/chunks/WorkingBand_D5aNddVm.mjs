import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment$1, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { K as GetI18n, Kt as createAstro, Ot as RegisterOf, Wt as cn, Z as $$RecordLedger, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
import { a as HasSource, n as ChannelOf, t as FieldRecordEvidence } from "./FieldRecordEvidence_CSCLbKJf.mjs";
import { t as CORNER_GEOMETRY } from "./Data_MnhqTNdc.mjs";
import { t as FieldRecordSeal } from "./FieldRecordSeal_DIDidE09.mjs";
import { t as FieldRecordStatus } from "./FieldRecordStatus_CrDhWr6D.mjs";
import { n as StampText, t as RouteText } from "./SemanticLedger_D8_hORS3.mjs";
import { _ as Air, a as Sky, h as Cocoon, l as Mountain, p as Echo, r as Wind } from "./PageMetadata_BZzsTTJQ.mjs";
import { t as $$Split } from "./Split_d7YIqZqf.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { n as HomeBands, r as Sequence, t as BandOf } from "./Band_CWqymIlX.mjs";
import { n as PlatformCards, t as ReleaseCards } from "./Roadmap_UNsz_ozf.mjs";
import { a as ToneOf, r as $$Card } from "./ElementCard_k89y3aJy.mjs";
import { t as $$Containment } from "./Containment_BWFbVJT5.mjs";
import { i as $$StampRun, n as $$Band } from "./ArchitectureBand_C4kwiMPp.mjs";
import { t as $$RecordFailure } from "./RecordFailure_Cc93jg6I.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { Apple, Box, Cpu, Globe, Layers3, Monitor, Network, Puzzle, Server, Terminal, Zap } from "lucide-react";
/** The strip that files the properties the layer does not claim. */
var FiledLabel = "ALSO FILED";
/** The one architecture proof the layer is allowed: the runtime path. */
var RailLabel = "RUNTIME PATH";
/**
* The six elements' tints, in the baseline's positional order.
*
* `DELETED.md` #12 records the call the deleted band made for its six claim
* cards: `--jelly-fill: JellyCardFill(ElementOrder[Index % 6])`, "so each claim
* carried the semantic tint of its element (Mountain, Cocoon, Wind, Sky, Air,
* Echo, in that positional order)". The order is recovered here rather than
* re-invented: a claim is not an element, but the six claims are the six
* elements' arguments in the same positional sequence, and the tint is what makes
* a grid of records read as six filed claims rather than six white boxes.
*
* Position is the identity the content gives a property (`Id` is a translation
* key, not a name), so a tint resolved from the id would be a hash and two of the
* three claims can land on one colour. Resolving from position cannot: the six
* tints are distinct by construction, and a reordered set keeps its order's
* colours rather than shuffling them.
*/
var ElementOrder = [
	"Mountain",
	"Cocoon",
	"Wind",
	"Sky",
	"Air",
	"Echo"
];
/**
* The specimen observation the record has always carried.
*
* `SPECIMEN OBSERVATION` rather than `SPECIMEN`: the block is filed under the
* features grid and is the one place the second metadata block prints, so its
* label says what the rows are - an observation, not a second set of claims
* about the record.
*/
var ObservationLabel = "SPECIMEN OBSERVATION";
/**
* Where a property is argued at length when it is not one of the three claims.
*
* Every destination is an existing documentation page that makes exactly this
* argument: `why-effect-ts.md` for fibers, `why-tauri.md` for the one source
* tree over the OS WebView, `air.md` for the persistent background daemon,
* `why-cc0.md` for the licence, `why-rust.md` for the native services and
* `cocoon.md` for the unmodified-extension host. A property with no entry has
* no page to point at, so the strip prints it without a link rather than
* inventing a route.
*
* The keys are the ids the content actually carries (`home:features.item.*`).
* The map this replaces was keyed on `architecture` / `cross-platform` /
* `tooling` / `opensource` - four ids no locale file has - so `DocOf[Item.Id]`
* never matched, every record rendered without an `href`, and the arrow the
* motion layer moves for a linked record name was never printed. Measured
* before the fix: 0 of 6 entries carried a destination.
*/
var DocOf = {
	designTokens: "/Doc/why-rust",
	componentLibrary: "/Doc/cocoon",
	documentation: "/Doc/why-effect-ts",
	versionControl: "/Doc/why-tauri",
	cicdIntegration: "/Doc/air",
	collaboration: "/Doc/why-cc0"
};
/**
* The six properties' ids, in the content's own order.
*
* Structure, not copy: an id is a key into `home:features.item.*`, never a word
* a reader sees, and the order is the order the content declares them in. It
* lives here rather than in the component because the component renders the set
* it is handed, and a set the component authored would be a second content
* table.
*/
var PropertyIds = [
	"designTokens",
	"componentLibrary",
	"documentation",
	"versionControl",
	"cicdIntegration",
	"collaboration"
];
/**
* The English copy, verbatim from `Locale/En/Home.json`.
*
* It is the `defaultValue` of every key below, which is the pattern the tree
* states in `DESIGN-COMPLETE.md` §4.5: English lives in the `defaultValue` and
* in the locale file, and a key is never deleted. It is duplicated rather than
* read because a module that imported the JSON would be a module that ships the
* whole locale file to resolve six sentences.
*/
var PropertyCopy = {
	designTokens: {
		title: "Native services where they count.",
		description: "Heavy editor work runs natively, not trapped in a web view. Window management, file I/O, and terminals are native Rust services - no serialized JSON IPC bridge."
	},
	componentLibrary: {
		title: "Unmodified extensions, no fork path.",
		description: "Your VS Code extensions run unmodified - no forks, no rewrites. A compatibility host implements the VS Code extension API surface."
	},
	documentation: {
		title: "Fibers, not Promises.",
		description: "Failures are typed, traceable, and cancellable - one supervised fiber never takes down the rest of the editor."
	},
	versionControl: {
		title: "One source tree, configured targets.",
		description: "Tauri uses the OS WebView on each platform - no bundled Chromium. One codebase compiles to native macOS, Windows, and Linux packages."
	},
	cicdIntegration: {
		title: "Background daemon, always running.",
		description: "Updates, indexing, signing, and health checks run in a persistent daemon that keeps working after the main window closes."
	},
	collaboration: {
		title: "CC0. No restrictions.",
		description: "Fork it, ship it, build commercial products on top of it. The entire codebase is CC0 public domain - no attribution required, no compliance headaches."
	}
};
/**
* The six properties as records, resolved from the copy.
*
* `EntriesOf` adapts a `FeatureItem[]` that some other module assembled; this
* one is the path the tree actually has, because the six properties are copy and
* nothing else - there is no `Content/Feature` table between the locale file and
* the grid. Both return the same shape, so the grid takes either.
*
* The marker is the property's place in the set, zero-padded the way the
* field-record grammar pads a marker. The claim and the paragraph are the
* content's own sentences - no truncation, no summary - so the band cannot lose
* the copy it prints.
*/
var ItemsOf = (T) => PropertyIds.map((Id, Index) => ({
	index: `# ${String(Index + 1).padStart(2, "0")}`,
	id: Id,
	name: T(`home:features.item.${Id}.title`, { defaultValue: PropertyCopy[Id]?.title ?? Id }),
	body: T(`home:features.item.${Id}.description`, { defaultValue: PropertyCopy[Id]?.description ?? "" }),
	...DocOf[Id] ? { href: DocOf[Id] } : {}
}));
/** What the grid prints when the copy resolved to nothing at all. */
var Empty = "No property is filed, so the grid prints nothing. The six are read from the home features copy, and a grid with no records is a locale file that lost six keys, not a page that failed to load.";
/** The three the layer claims, in the content's own order. */
var ClaimsOf = (Entries) => Entries.slice(0, 3);
/** The rest, which the strip files against the pages that argue them. */
var FiledOf = (Entries) => Entries.slice(3);
// Source/Content/Home/Feature.ts
/**
* The features band: six element records, one card each.
*
* The band prints records, not claims. Each card is the element's own
* `Content/Record/*.ts` entry - its marker, its two containment stamps, its
* route over the service line, its repository, its status and its four-row
* ledger - so the six cards are uniform by construction and no sentence is
* authored here.
*
* The six are the six the composition printed, in its own order. The other nine
* elements are not lost: they print in the architecture band two bands below this
* one, where all sixteen do - and `FeatureBand` hands that sixteen to the plate
* as its universe, so the plate states the relation rather than leaving it to
* this docstring: `# RECORDS / 06` and `SELECTION: 06 OF 15` under the seam.
*/
/**
* `"/HOST:MOUNTAIN"` as its key and its value.
*
* A record's route is written as one compact string because that is how the
* grammar prints it; the card needs the two halves in two inks, so the split
* happens here rather than in the template.
*/
var RouteOf = (Record) => {
	const Line = Record.Route?.[0] ?? "";
	const Body = Line.startsWith("/") ? Line.slice(1) : Line;
	const Split = Body.indexOf(":");
	if (Split < 0) return {
		Key: Body,
		Value: ""
	};
	return {
		Key: Body.slice(0, Split),
		Value: Body.slice(Split + 1)
	};
};
/** One record entry as the card's data. */
var CardOf = (Record) => ({
	Index: Record.Index,
	Title: Record.Title,
	Href: Record.Href,
	SealName: Record.Seal,
	Stamp: Record.Stamp ?? [],
	Route: RouteOf(Record),
	Service: Record.Route?.[1] ?? "",
	Status: {
		Label: Record.Status.Label,
		Value: Record.Status.Value
	},
	Metadata: Record.Metadata
});
/** The six cards, in the baseline's order. */
var FeatureCards = [
	Mountain,
	Cocoon,
	Wind,
	Sky,
	Air,
	Echo
].map(CardOf);
/**
* The arm the plate prints when it is handed no record.
*
* It lives with the records because it is a sentence about this set, not about
* collections: `FeatureSet` takes the words from its caller, and a set of none
* printed with a generic absence would be the block writing the page's copy.
* The band passes this; a set assembled on another page states its own absence
* in that page's voice.
*/
var FeatureEmpty = {
	key: "RECORDS:",
	value: "UNAVAILABLE",
	note: "The plate files no record: the band was handed an empty set, and an empty plate is stated rather than drawn as an empty grid."
};
// Source/Content/Home/Stack.ts
/** The strip's own label, above the grid. */
var StackLabel = "TECH STACK";
/** The eight tiles, in the order the baseline printed them. */
var StackTiles = [
	{
		Name: "RUST CORE",
		Icon: "Cpu",
		Ink: "var(--SpineTCP)"
	},
	{
		Name: "TAURI UI",
		Icon: "Box",
		Ink: "var(--SpineIPC)"
	},
	{
		Name: "EFFECT-TS SERVICES",
		Icon: "Layers3",
		Ink: "var(--SpineWASM)"
	},
	{
		Name: "GRPC IPC",
		Icon: "Network",
		Ink: "var(--SpinegRPC)"
	},
	{
		Name: "EXTENSION HOST",
		Icon: "Puzzle",
		Ink: "var(--SpineWASM)"
	},
	{
		Name: "CROSS-PLATFORM",
		Icon: "Globe",
		Ink: "var(--SpineIPC)"
	},
	{
		Name: "VS CODE API",
		Icon: "Server",
		Ink: "var(--SpinegRPC)"
	},
	{
		Name: "OPEN SOURCE CC0",
		Icon: "Zap",
		Ink: "var(--SpineTCP)"
	}
];
/**
* How many tiles one row holds: the largest count that divides the set without
* leaving a short row, or the set itself when it is small enough to be one row.
*
* ─── WHY THE COUNT IS A DERIVATION AND NOT A STYLE ─────────────────────────
* A fixed column count is right for exactly the set it was written for: nine
* tiles in four columns leaves a row of one, and eight tiles in three leaves a
* row of two. A legend with a gap in it reads as a legend that lost a tile.
*
* So the count follows the SET, and the width only decides whether the set's own
* count still fits (`_Stack.scss` holds the floor and the arithmetic). Four
* divides eight, three divides nine, and a set with no divisor at all - seven,
* five, a prime - takes four and prints its short last row honestly, because a
* short row is a fact about the set and a hole is a fact about the layout.
*
* The small sets come first: one tile is one row, not a quarter of one.
*/
var StackTracks = (Tiles) => {
	if (Tiles.length <= 4) return Math.max(1, Tiles.length);
	for (const Tracks of [
		4,
		3,
		2
	]) if (Tiles.length % Tracks === 0 && Tiles.length / Tracks <= 4) return Tracks;
	return 4;
};
// Source/Component/Dynamic/Hero/Data.ts
/** The evidence plate. It lives under `Public/`, so the path is the URL. */
var Plate = "/Evidence/Land/NightGlass-01.png";
/**
* The crop the frame applies to the capture, and the crop the channel states.
*
* One value, two consumers: `object-position` on the photograph and the
* `CROP:` row under it. The light in the capture sits at the right of the
* frame, so the pair keeps it and the channel says so - a crop the reader can
* read is the difference between an edit and an accident.
*/
var Crop = "right";
/** The two destinations that exist today. Neither is a "coming soon". */
var Documentation = "/Doc";
var Source = "/Download";
/**
* A ledger key, printed as the grammar prints it: `TARGET:`.
*
* The colon is grammar, not copy - it is part of the compact field-label form
* the record grammar defines - so it is added here rather than stored in five
* locale files where four of them would lose it. The translatable part is the
* word, and the word is what the locale files carry.
*/
var Label = (Word) => `${Word}:`;
/**
* The band, resolved once per render.
*
* The four-element rail is the runtime path the card names (Mountain → Cocoon →
* Sky → Wind), one line per element, and every line is a claim the tooltips in
* `hero.scene.cards.*` already carried: the rail is that prose in the shape an
* order is read in. The facts are the record's own two metadata blocks, kept
* verbatim - `TARGET`/`LICENSE`/`SIGNAL` say what the record is,
* `SPECIES`/`TEMP`/`WIND` are the specimen observation the field-record grammar
* has always printed beside it, and the hero prints only the first block (see
* `observation` below).
*/
var HeroBandFor = (T) => ({
	claim: {
		kicker: T("home:hero.claim.kicker", { defaultValue: "# LAND_01" }),
		runtime: T("home:hero.claim.runtime", { defaultValue: "RUST + TAURI" }),
		engine: T("home:hero.claim.engine", { defaultValue: "NO ELECTRON MAIN PROCESS" }),
		route: T("home:hero.claim.route", { defaultValue: "/COMPAT: VS CODE" }),
		compat: T("home:hero.claim.compat", { defaultValue: "EXTENSIONS / UNMODIFIED" }),
		project: T("home:hero.claim.project", { defaultValue: "LAND:" }),
		/**
		* The proposition, scoped to the path it is true of.
		*
		* The study's correction: `no Chromium` is a claim about the
		* Mountain-native path, not about every build. Tauri renders in the
		* system WebView (`Content/doc/why-tauri.md`), Windows' WebView2 is
		* Chromium-based, and `Building.md`'s profile table names Browser,
		* Mountain and Electron workbenches. `NO BUNDLED CHROMIUM` is the true
		* form of the old absolute: nothing is bundled, the WebView is the
		* operating system's.
		*/
		relation: T("home:hero.claim.relation", { defaultValue: "NO BUNDLED CHROMIUM" }),
		standfirst: T("home:hero.claim.standfirst", { defaultValue: "A native code editor with the soul of VS Code: Rust and Tauri, the workbench in the operating system's WebView, no Electron main process and no bundled Chromium in the Mountain-native path." })
	},
	status: {
		copy: T("home:hero.status.copy", { defaultValue: "STATUS: SOURCE ACTIVE" }),
		chips: [
			T("home:hero.status.chip.release", { defaultValue: "PRE-RELEASE" }),
			T("home:hero.status.chip.installers", { defaultValue: "INSTALLERS PENDING" }),
			T("home:hero.status.chip.extensions", { defaultValue: "EXTENSION COVERAGE IN PROGRESS" })
		]
	},
	steps: [
		{
			index: "01",
			label: T("home:hero.step.mountain.label", { defaultValue: "Mountain" }),
			line: T("home:hero.step.mountain.line", { defaultValue: "Native Rust backend: files, terminals, processes and gRPC IPC - no Electron main process in the Mountain-native path." })
		},
		{
			index: "02",
			label: T("home:hero.step.cocoon.label", { defaultValue: "Cocoon" }),
			line: T("home:hero.step.cocoon.line", { defaultValue: "Extension host: unmodified VS Code extensions on the VS Code API surface." })
		},
		{
			index: "03",
			label: T("home:hero.step.sky.label", { defaultValue: "Sky" }),
			line: T("home:hero.step.sky.line", { defaultValue: "Astro UI in the operating system WebView; Tauri events bridged to the workbench APIs." })
		},
		{
			index: "04",
			label: T("home:hero.step.wind.label", { defaultValue: "Wind" }),
			line: T("home:hero.step.wind.line", { defaultValue: "Effect-TS workbench services, one typed layer stack per runtime target." })
		}
	],
	facts: [
		{
			key: Label(T("home:hero.fact.target.label", { defaultValue: "TARGET" })),
			value: T("home:hero.fact.target.value", { defaultValue: "MACOS / WINDOWS / LINUX" })
		},
		{
			key: Label(T("home:hero.fact.license.label", { defaultValue: "LICENSE" })),
			value: T("home:hero.fact.license.value", { defaultValue: "CC0" })
		},
		{
			key: Label(T("home:hero.fact.signal.label", { defaultValue: "SIGNAL" })),
			value: T("home:hero.fact.signal.value", { defaultValue: "LOCAL-FIRST" })
		}
	],
	/**
	* The specimen observation. It is the second metadata block the hero has
	* always carried, and it is not a card row:
	* `DesignSystem-Components.md` §1 gives the hero record `TARGET / LICENSE /
	* SIGNAL` and caps it at four rows, so the observation prints in
	* `FeatureBand` (the `# OBSERVATION_01` band), as the filed specimen ledger
	* under the claims it qualifies.
	*/
	observation: [
		{
			key: Label(T("home:hero.fact.species.label", { defaultValue: "SPECIES" })),
			value: T("home:hero.fact.species.value", { defaultValue: "NOCTUA PRONUBA" })
		},
		{
			key: Label(T("home:hero.fact.temp.label", { defaultValue: "TEMP" })),
			value: T("home:hero.fact.temp.value", { defaultValue: "16.2 C" })
		},
		{
			key: Label(T("home:hero.fact.wind.label", { defaultValue: "WIND" })),
			value: T("home:hero.fact.wind.value", { defaultValue: "01.8 KM/H" })
		}
	],
	plate: {
		src: Plate,
		alt: T("home:hero.plate.alt", { defaultValue: "Rain-speckled glass reflecting a green light at night" }),
		caption: T("home:hero.plate.caption", { defaultValue: "Night glass: rain on the pane, one green light behind it." }),
		channel: ChannelOf(Plate, Crop)
	},
	entry: [{
		label: T("home:hero.entry.documentation", { defaultValue: "/READ THE DOCUMENTATION" }),
		href: Documentation
	}, {
		label: T("home:hero.entry.source", { defaultValue: "/BUILD FROM SOURCE" }),
		href: Source,
		primary: true
	}],
	/**
	* The program line: three phrases, each an em-quad-separated run.
	*
	* U+2001 is the grammar's only separator, so it is the only one here - a
	* middle dot between the phrases is forbidden (`DESIGN.md` §1.5), and `→`
	* would claim a progression the three phrases are not. The line therefore
	* prints as one run of em-quad-separated verbs, and the grouping is carried
	* by the phrase order the data already has.
	*/
	program: [
		T("home:hero.program.verbs", { defaultValue: "WALK LISTEN SIGNAL" }),
		T("home:hero.program.values", { defaultValue: "NATIVE OPEN CROSS-PLATFORM" }),
		T("home:hero.program.actions", { defaultValue: "OPEN EDIT SHIP" })
	].join(" ")
});
/**
* The band with its own English defaults and no resolver.
*
* A caller that renders the hero without an i18n provider - a component test, a
* preview - hands no `band` prop. The band then renders its real copy instead of
* throwing or printing empty strings, which is the failure path this module
* exists to keep boring.
*/
var HeroBandDefault = () => HeroBandFor((_Key, Options) => Options.defaultValue);
// Source/Component/Dynamic/DynamicHeroSection.tsx
/**
* DynamicHeroSection - the homepage hero: the canonical **two-panel artifact**.
*
* `DesignSystem-Pages.md` §1, `DesignSystem-Components.md` §1 "Two-panel
* composition rules" and `DESIGN.md` §3.1 describe one shape, and this file
* renders it:
*
*   ┌────────────────────────────┬──────────────────────────────┐
*   │ FIELD RECORD (warm-white)  │ EVIDENCE (full-bleed, text-  │
*   │  # LAND_01          [SEAL] │ free image, object-fit:cover) │
*   │  〈RUST + TAURI〉          │                              │
*   │  ── hairline ──            │                              │
*   │  〈NO ELECTRON〉           │                              │
*   │  /COMPAT: VS CODE          │                              │
*   │  EXTENSIONS / UNMODIFIED   │                              │
*   │  WALK␁LISTEN␁SIGNAL ...      │                              │
*   │  STATUS: SOURCE ACTIVE     │                              │
*   │  [MAJOR BLANK BAND 15-25%] │                              │
*   │  LAND:                     │                              │
*   │  ↳EDITOR WITHOUT CHROMIUM  │                              │
*   │  TARGET / LICENSE / SIGNAL │ caption                      │
*   │  [BUILD FROM SOURCE] /READ │ FIGURE / SOURCE / CROP       │
*   └────────────────────────────┴──────────────────────────────┘
*   RUNTIME PATH  01 MOUNTAIN ─ 02 COCOON ─ 03 SKY ─ 04 WIND
*   TECH STACK    eight chips, one row
*
* The shape is a **panel with a foot**, and the foot is the composition's
* argument: the pair is the instrument (a claim beside its evidence), the trace
* is its wiring, and the stack is its legend. All three are one artifact and one
* screen.
*
* What each panel carries, and why the split is not decoration:
*
* 1. **The record panel** is the engineering: the index, the runtime claim, the
*    compatibility route, the program line, the release status, the blank band,
*    the subject, and the three metadata rows that say what the record is. One
*    left alignment line, one seal, one action. It is the half a reader
*    *reads*.
* 2. **The evidence panel** is the living counterweight: one image, full height,
*    `object-fit: cover`, with no text on it - `FieldRecordEvidence` "rejects
*    text overlays" because a picture with a caption over it is a poster, not
*    evidence. What the picture is evidence *of* survives below the frame, in
*    the plate's own channel (`Record/_Plate.scss`, `pages/Portal.astro`): the
*    reading, and then the three facts a plate without provenance cannot state
*    - `FIGURE:`, the capture's own name; `SOURCE:`, the file it was read out
*    of; `CROP:`, the object position the frame acts on. All three come from
*    `Brand/Evidence.ts`'s `ChannelOf` reading the asset and the crop, so a
*    replaced capture cannot leave a caption citing the file it replaced and
*    this hero cannot name the figure differently from `/Portal`, which frames
*    the same capture. The channel is the composition's, not a second block's:
*    the facts have one owner and each surface arranges them at its own rank.
*
* The geometry is the documents', not this file's invention, and it lives in
* `Stylesheet/System/Component/Dynamic/_Hero.scss` - this file names classes and
* writes no style. `design_system.md`'s ratio blueprint sizes the pair: a
* three-track grid, `49fr 1px 51fr`, so the record panel measures 48.95-48.97% and
* the evidence panel 50.94-50.97% of the pair with the 1px hairline between them;
* the pair is padded `clamp(2rem, 5vw, 5rem)` on all four sides - the Portal
* hero's own outer inset - and the card is inset `2.75rem` block / `1.5rem`
* inline, which is the same `--card-padding-*` the Portal's `FieldRecordDataCard`
* publishes. The gutter's air comes from the pair's `column-gap`
* (`clamp(0.5rem, 1.5vw, 1.875rem)`), so the hairline stands between the panels
* rather than against either one, exactly as the Portal hero's does. The
* blueprint's separate 1.8-2.3% panel gap is not applied as a track - its own
* panel ranges already sum past 100% with a gap between them, so the ratio and
* the hairline win and the air is the gap. The 15-25% blank band is `flex-grow`
* over a floor of `--space-blank` - the token exists for exactly this band.
*
* On mobile the stack is card first, evidence second: the record arrives before
* the evidence (`DesignSystem-Components.md` §1).
*
* What is not in this band, and where the same strings are printed - the density
* budget (`DesignSystem-Grammar.md` §8) allows the hero one field record, one
* evidence image and one primary action, and nothing else:
*
* - the standfirst paragraph  -> `FeatureBand`, the `# OBSERVATION_01` band's
*   opening (the plain-language explanation belongs to the document structure,
*   `DesignSystem-Pages.md` §1);
* - the three status chips    -> `RoadmapBand`, the `# CONDITIONS_01` manifest's
*   stamped headers;
* - `SPECIES` / `TEMP` / `WIND` -> `FeatureBand`'s filed specimen ledger
*   (`Hero/Type.ts` `Metadata.observation`). The card keeps three rows; a
*   fourth block in it would break `DesignSystem-Components.md` §1's
*   `TARGET / LICENSE / SIGNAL` template and its four-row cap.
*
* Each is a move, not a deletion: the strings are the same strings, printed by
* the band whose layer owns them.
*
* The four-element rail is the hero's own: Mountain → Cocoon → Sky → Wind is the
* ordered process the claim asserts, so it prints as the panel's `RecordStage`
* (`DESIGN-COMPLETE.md` §5.2 row 3) - across the foot of the pair, never on the
* plate. `FeatureBand` prints no second copy, because the proof sits under the
* claim it proves and two copies of one rail on one page is not a proof, it is a
* habit. The steps are printed once.
*
* This stays a `.tsx` component because the page's `h1` and its record are one
* artifact and an `.astro` block cannot be imported from a `.tsx` file: the
* `Record*` blocks this record's ledger and evidence mount are `.astro`, and
* splitting the hero across two files would split the two-panel pair the person
* endorsed. The blocks therefore arrive as slots - `slot="ledger"` and
* `slot="stage"` - which Astro renders to HTML and hands this component as
* props (the React renderer's own slot bridge). The route carries the imports;
* this file places them. `FeatureBand` mounts the two blocks the hero's card
* cannot hold.
*
* IT IS NOT AN ISLAND. Nothing here has state, an event handler, a ref or an
* effect - the band is a record and a photograph - so the route renders it with
* no `client:*` directive and the homepage ships no framework code to re-create
* markup the build already wrote. The Jelly surfaces it prints are custom
* elements the site's runtime upgrades wherever they appear; a `jelly-button`
* inside an anchor is a link on a rendered page, hydrated or not. The corner
* frame and the stack tiles are the same argument: geometry read from
* `CornerMarks/Data.ts` and icons from `lucide-react`, both static SVG.
*/
/**
* The card's own ink. The surface - fill, rule, radius and the zero internal
* padding the inset spends - is the card contract's (`UI/_Display.scss`, THE
* MATERIAL), read through `CardMaterial` on the host below. What is left here is
* the one property that is this hero's: the label ink the slotted badges
* inherit from the card they sit in.
*/
var CardInk = { "--jelly-label": "var(--CardForeground)" };
/**
* The action's Jelly ink.
*
* The same five properties `FieldRecordAction/Data.ts` hands the button arm.
* They are repeated as a mapping rather than imported because that constant is
* a *serialized CSS string* - the form an `.astro` element's `style` attribute
* takes - and React needs a property map.
*/
var ActionInk = {
	"--jelly-button-radius": "var(--RadiusButton)",
	"--jelly-button-height": "44px",
	"--jelly-button-padding-inline": "2.6rem",
	"--jelly-button-min-width": "0px",
	"--jelly-color-background-accent": "var(--Foreground)",
	"--jelly-color-foreground-on-accent": "var(--Background)"
};
/** The four corners, in the order `CornerMarks` prints them. */
var CORNERS = [
	"tl",
	"tr",
	"bl",
	"br"
];
/**
* Where a corner anchors its two arms. The values are `CornerMarks/Data.ts`'s
* own anchors, restated as the two style objects React needs; the *numbers*
* (inset, arm length, thickness, stem, ink, opacity) are read from that module,
* so the frame cannot drift from the block's.
*/
var ANCHOR = {
	tl: {
		block: "top",
		inline: "left",
		originH: "0 50%",
		originV: "50% 0"
	},
	tr: {
		block: "top",
		inline: "right",
		originH: "100% 50%",
		originV: "50% 0"
	},
	bl: {
		block: "bottom",
		inline: "left",
		originH: "0 50%",
		originV: "50% 100%"
	},
	br: {
		block: "bottom",
		inline: "right",
		originH: "100% 50%",
		originV: "50% 100%"
	}
};
/** One tick's box: its anchored edge, its arm span, and its slide origin.
*
* The numbers are the mark ladder's, read as tokens with `CornerMarks/Data.ts`'s
* values as the fallback - the same expression the Astro renderer emits, so the
* hero's frame and the component's frame are one frame and neither owns a
* number. The opacity is the GROUP's (`--mark-corner-ink`), so no tick carries
* one and the joint at each corner cannot double it. */
var TickStyle = (Corner, Axis) => {
	const Anchor = ANCHOR[Corner];
	const Inset = `var(--mark-inset, ${CORNER_GEOMETRY.Inset}px)`;
	return {
		position: "absolute",
		backgroundColor: CORNER_GEOMETRY.Color,
		top: Anchor.block === "top" ? Inset : void 0,
		bottom: Anchor.block === "bottom" ? Inset : void 0,
		left: Anchor.inline === "left" ? Inset : void 0,
		right: Anchor.inline === "right" ? Inset : void 0,
		width: Axis === "h" ? `var(--mark-arm, ${CORNER_GEOMETRY.Horizontal}px)` : `var(--mark-tick, ${CORNER_GEOMETRY.StemWidth}px)`,
		height: Axis === "h" ? `var(--mark-tick, ${CORNER_GEOMETRY.Thickness}px)` : `var(--mark-arm, ${CORNER_GEOMETRY.Vertical}px)`,
		transformOrigin: Axis === "h" ? Anchor.originH : Anchor.originV
	};
};
/** The eight ticks: per corner the horizontal arm first, then the vertical. */
var FRAME = CORNERS.flatMap((Corner) => ["h", "v"].map((Axis) => ({
	corner: Corner,
	axis: Axis,
	style: TickStyle(Corner, Axis)
})));
/**
* The channel's rows, in the order a plate prints them.
*
* The values are `ChannelOf`'s - the figure's own name, the source line and the
* crop - and the order is the plate's, so this panel's channel reads like the
* one under `RecordPlate` and the one under `/Portal`'s hero. A table rather
* than three near-identical blocks: the three rows differ only in their key and
* their value.
*/
var ChannelRows = (Channel) => [
	{
		key: "FIGURE",
		value: Channel.figure
	},
	{
		key: "SOURCE",
		value: Channel.source
	},
	{
		key: "CROP",
		value: Channel.crop
	}
];
/** The record panel's picture-frame crosshairs (C19). */
var CornerFrame = () => /* @__PURE__ */ jsx("div", {
	"aria-hidden": "true",
	className: "CornerMarks pointer-events-none absolute inset-0",
	children: FRAME.map((Tick) => /* @__PURE__ */ jsx("span", {
		className: "CornerMarkTick",
		"data-corner": Tick.corner,
		"data-axis": Tick.axis,
		style: Tick.style
	}, `${Tick.corner}-${Tick.axis}`))
});
var DynamicHeroSection = ({ Content, Band, ClassName, ledger, stage }) => {
	const Hero = Band ?? HeroBandDefault();
	/** The page's own primary action, when it sets one. */
	const Primary = Content.PrimaryCTA?.Href;
	const Entry = Hero.entry.map((Destination) => Destination.primary && Primary ? {
		...Destination,
		href: Primary
	} : Destination);
	/**
	* The record offers one primary action (`DesignSystem-Grammar.md` §8) and
	* any further destination as a route line. Exactly one entry is marked
	* primary; the rest keep the `/LABEL` voice and read as routes, which is
	* what the field-record grammar has for a secondary destination.
	*
	* `at(0)` rather than `[0]` so a band handed no entries at all renders no
	* action instead of throwing on an undefined one.
	*/
	const Action = Entry.find((Destination) => Destination.primary) ?? Entry.at(0);
	const Routes = Entry.filter((Destination) => Destination !== Action);
	/**
	* The strip's wanted column count, derived from the set it prints.
	*
	* `StackTracks` is the data module's, not this file's: the count is a fact
	* about the tiles, and a component that recomputed it would be the second
	* place the number lived. The partial reads it as a CEILING - `max-inline-
	* size` per tile - so the count the set wants is also the count the row can
	* never exceed, and the width only decides whether the set's own count still
	* fits.
	*/
	const Tracks = StackTracks(StackTiles);
	/** Whether the record has an evidence plate to show at all. */
	const HasPlate = HasSource(Hero.plate.src);
	return /* @__PURE__ */ jsxs("section", {
		id: "hero",
		"aria-labelledby": "hero-marker hero-claim",
		className: cn("hero-band", ClassName),
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "hero-band__pair",
				"data-plate": HasPlate ? "rest" : "absent",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "hero-band__record",
						children: /* @__PURE__ */ jsx("jelly-card", {
							className: "CardMaterial hero-band__card",
							style: CardInk,
							children: /* @__PURE__ */ jsxs("div", {
								className: "CornerMarkShell hero-band__inset",
								children: [
									/* @__PURE__ */ jsx(CornerFrame, {}),
									/* @__PURE__ */ jsxs("div", {
										className: "hero-band__mark",
										children: [/* @__PURE__ */ jsx("p", {
											id: "hero-marker",
											className: "section-kicker hero-band__kicker",
											children: Hero.claim.kicker
										}), /* @__PURE__ */ jsx(FieldRecordSeal, {
											element: "Land",
											size: "m"
										})]
									}),
									/* @__PURE__ */ jsx("h1", {
										id: "hero-claim",
										className: "type-display hero-band__claim",
										children: /* @__PURE__ */ jsx(StampText, { Line: Hero.claim.runtime })
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "hero-band__stamps",
										children: [
											/* @__PURE__ */ jsxs("p", {
												className: "hero-band__stamp-pair",
												children: [/* @__PURE__ */ jsx("span", {
													className: "hero-band__engine",
													children: /* @__PURE__ */ jsx(StampText, { Line: Hero.claim.engine })
												}), /* @__PURE__ */ jsx("span", {
													className: "hero-band__route",
													children: /* @__PURE__ */ jsx(RouteText, { Line: Hero.claim.route })
												})]
											}),
											/* @__PURE__ */ jsx("p", {
												className: "type-meta hero-band__compat",
												children: Hero.claim.compat
											}),
											/* @__PURE__ */ jsx("p", {
												className: "type-meta hero-band__program",
												children: Hero.program
											})
										]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "hero-band__status",
										children: /* @__PURE__ */ jsx(FieldRecordStatus, {
											status: "active",
											copy: Hero.status.copy
										})
									}),
									/* @__PURE__ */ jsx("div", {
										"aria-hidden": "true",
										className: "hero-band__blank"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "type-section hero-band__subject",
										children: Hero.claim.project
									}),
									/* @__PURE__ */ jsxs("p", {
										className: "type-meta hero-band__relation",
										children: [/* @__PURE__ */ jsx("span", {
											className: "MarkRelation",
											"aria-hidden": "true"
										}), Hero.claim.relation]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "hero-band__ledger",
										children: ledger ?? /* @__PURE__ */ jsx("dl", {
											className: "record-ledger record-ledger--1 hero-band__facts",
											children: Hero.facts.map((Fact) => /* @__PURE__ */ jsxs("div", {
												className: "record-ledger__row",
												children: [/* @__PURE__ */ jsx("dt", {
													className: "record-ledger__key",
													children: Fact.key
												}), /* @__PURE__ */ jsx("dd", {
													className: "record-ledger__value",
													children: Fact.value
												})]
											}, Fact.key))
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "hero-band__action",
										children: [Action ? /* @__PURE__ */ jsx("a", {
											className: "inline-block",
											href: Action.href,
											...Action.href.startsWith("http") ? {
												target: "_blank",
												rel: "noopener noreferrer"
											} : {},
											children: /* @__PURE__ */ jsx("jelly-button", {
												squish: true,
												style: ActionInk,
												children: /* @__PURE__ */ jsx("span", {
													className: "hero-band__action-label",
													children: Action.label
												})
											})
										}) : null, Routes.map((Destination) => /* @__PURE__ */ jsx("a", {
											className: "type-meta hero-band__destination",
											href: Destination.href,
											children: Destination.label
										}, Destination.href))]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "hero-band__gutter"
					}),
					/* @__PURE__ */ jsxs("figure", {
						className: "hero-band__evidence",
						children: [/* @__PURE__ */ jsx(FieldRecordEvidence, {
							alt: Hero.plate.alt,
							className: "hero-band__plate",
							...Hero.plate.src === void 0 ? {} : { src: Hero.plate.src },
							...Hero.plate.state === void 0 ? {} : { state: Hero.plate.state },
							...Hero.plate.channel === void 0 ? {} : { position: Hero.plate.channel.crop }
						}), /* @__PURE__ */ jsxs("figcaption", {
							className: "hero-band__channel",
							children: [/* @__PURE__ */ jsx("p", {
								className: "type-meta hero-band__caption",
								children: Hero.plate.caption
							}), Hero.plate.channel ? ChannelRows(Hero.plate.channel).map((Row) => /* @__PURE__ */ jsxs("p", {
								className: "hero-band__channel-row",
								children: [/* @__PURE__ */ jsx("span", {
									className: "hero-band__channel-key",
									children: `${Row.key}:`
								}), /* @__PURE__ */ jsx("span", {
									className: "hero-band__channel-value",
									children: Row.value
								})]
							}, Row.key)) : null]
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				"aria-labelledby": "hero-trace-label",
				className: "hero-band__trace",
				role: "group",
				children: [/* @__PURE__ */ jsx("p", {
					className: "hero-band__trace-label",
					id: "hero-trace-label",
					children: RailLabel
				}), stage]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "hero-band__stack",
				children: [/* @__PURE__ */ jsxs("p", {
					className: "hero-band__stack-label",
					children: [
						/* @__PURE__ */ jsx("span", { children: StackLabel }),
						/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: " "
						}),
						/* @__PURE__ */ jsx("span", {
							className: "hero-band__stack-count",
							children: `${String(StackTiles.length).padStart(2, "0")} TILES`
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "hero-band__stack-grid",
					"data-count": StackTiles.length,
					"data-tracks": Tracks,
					style: { "--stack-tracks": String(Tracks) },
					children: StackTiles.map((Tile) => {
						const Glyph = StackGlyphs[Tile.Icon] ?? Cpu;
						return /* @__PURE__ */ jsx("div", {
							className: "hero-band__stack-tile",
							children: /* @__PURE__ */ jsxs("div", {
								className: "hero-band__stack-inner",
								children: [/* @__PURE__ */ jsx(Glyph, {
									"aria-hidden": "true",
									className: "hero-band__stack-icon",
									size: 20,
									strokeWidth: 1.5,
									style: { color: Tile.Ink }
								}), /* @__PURE__ */ jsx("span", {
									className: "hero-band__stack-name",
									children: Tile.Name
								})]
							})
						}, Tile.Name);
					})
				})]
			})
		]
	});
};
/** The eight tile glyphs, by the name the strip's data carries. */
var StackGlyphs = {
	Box,
	Cpu,
	Globe,
	Layers3,
	Network,
	Puzzle,
	Server,
	Zap
};
// Source/Component/Home/PlatformCard.astro
createAstro("https://editor.land");
var $$PlatformCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PlatformCard;
	const { card } = Astro.props;
	const Glyph = {
		Apple,
		Monitor,
		Terminal
	}[card.Icon] ?? Monitor;
	return renderTemplate`${maybeRenderHead($$result)}<div class="home-platform">
	<div class="home-platform__id">
		<span class="home-platform__index">${card.Index}</span>

		<h3 class="home-platform__name"${addAttribute(`color:${card.Ink}`, "style")}>
			${renderComponent($$result, "Glyph", Glyph, {
		"className": "home-platform__icon",
		"size": 18,
		"aria-hidden": "true"
	})}
			${card.Name}
		</h3>

		<p class="home-platform__architecture">
			${renderComponent($$result, "Containment", $$Containment, { "label": card.Architecture })}
		</p>
	</div>

	<div class="home-platform__facts">
		
		<p class="home-platform__route">
			${renderComponent($$result, "Mark", $$Mark, { "kind": "slash" })}<span class="home-record__route-key">CHANNEL</span>${renderComponent($$result, "Mark", $$Mark, {
		"kind": "colon",
		"style": "color:var(--SemanticSky)"
	})}<span class="home-record__route-value">${card.Channel}</span>
		</p>

		<dl class="home-platform__ledger">
			<div class="home-platform__row">
				<dt class="home-platform__key">Version${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
				<dd class="home-platform__value">${card.Version}</dd>
			</div>
			<div class="home-platform__row">
				<dt class="home-platform__key">Size${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
				<dd class="home-platform__value">${card.Size}</dd>
			</div>
			<div class="home-platform__row">
				<dt class="home-platform__key">SIGNING${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
				<dd class="home-platform__value">${card.Signing}</dd>
			</div>
			<div class="home-platform__row">
				<dt class="home-platform__key">WEBVIEW${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
				<dd class="home-platform__value">${card.Webview}</dd>
			</div>
			<div class="home-platform__row">
				<dt class="home-platform__key">MINIMUM${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
				<dd class="home-platform__value">${card.Minimum}</dd>
			</div>
			<div class="home-platform__row">
				<dt class="home-platform__key">CHECKSUM${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
				<dd class="home-platform__value">${card.Checksum}</dd>
			</div>
			<div class="home-platform__row">
				<dt class="home-platform__key">TOOLCHAIN${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</dt>
				<dd class="home-platform__value">${card.Toolchain}</dd>
			</div>
		</dl>

		
		<p class="home-platform__note"><span class="home-record__status-key">NOTE${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</span>${card.Note}</p>

		<p class="home-platform__status">
			<span class="home-record__status-key">${card.Status.Label}${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}</span><span class="home-record__status-value"${addAttribute(ToneOf(card.Status.Value), "data-tone")}>${card.Status.Value}</span>
		</p>

		<div class="home-platform__action">
			<a class="home-platform__anchor"${addAttribute(card.Action.Href, "href")}>
				${renderComponent($$result, "jelly-button", "jelly-button", {
		"class": "PlatformDownloadButton",
		"style": "--jelly-button-radius:var(--RadiusButton);--jelly-button-height:40px;--jelly-button-padding-inline:1.25rem;--jelly-button-min-width:0px;--jelly-color-background-accent:var(--Foreground);--jelly-color-foreground-on-accent:var(--Background)"
	}, { "default": ($$result) => renderTemplate`
					${card.Action.Label}
				` })}
			</a>
		</div>
	</div>
</div>`;
}, "/Source/Component/Home/PlatformCard.astro", void 0);
// Source/Component/Home/PlatformBand.astro
createAstro("https://editor.land");
var $$PlatformBand = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PlatformBand;
	const { cards = PlatformCards } = Astro.props;
	const T = GetI18n();
	const Head = BandOf(HomeBands(T), "download");
	return renderTemplate`${renderComponent($$result, "Band", $$Band, {
		"head": Head,
		"series": "ACTION",
		"rhythm": Sequence.download
	}, { "default": ($$result) => renderTemplate`
	${renderComponent($$result, "Card", $$Card, {
		"class": "home-platform__manifest",
		"data-count": cards.length,
		"state": cards.length === 0 ? "empty" : void 0
	}, { "default": ($$result) => renderTemplate`${cards.length === 0 ? renderTemplate`${maybeRenderHead($$result)}<div class="home-platform__absent">
				<p class="home-platform__absent-line">
					<span class="home-platform__absent-key">ARTIFACTS:</span>
					<span class="home-platform__absent-value">UNAVAILABLE</span>
				</p>

				<p class="home-platform__absent-note">
					No artefact is filed for any platform, so the manifest has no
					row to print. Nothing is downloadable yet: every build is
					made from source, and the source is the record this page
					points at.
				</p>

				<p class="home-platform__absent-line">
					<span class="home-platform__absent-key">CHANNEL:</span>
					<span class="home-platform__absent-value">SOURCE</span>
				</p>
			</div>` : cards.map((CardData) => renderTemplate`${renderComponent($$result, "PlatformCard", $$PlatformCard, { "card": CardData })}`)}` })}
` })}`;
}, "/Source/Component/Home/PlatformBand.astro", void 0);
// Source/Component/Home/ReleaseCard.astro
createAstro("https://editor.land");
var $$ReleaseCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ReleaseCard;
	const { card } = Astro.props;
	const Primary = card.Index === "# RELEASE_01";
	return renderTemplate`${maybeRenderHead($$result)}<article class="home-release">
	<div class="home-release__head">
		<div class="home-release__stamp">
			<span class="home-release__index">${card.Index}</span>

			
			${card.Stamp.map((Line) => renderTemplate`<span class="home-release__stamp-line">${renderComponent($$result, "StampRun", $$StampRun, { "spans": Line })}</span>`)}
		</div>

		<div class="home-release__action">
			${Primary ? renderTemplate`<a class="home-release__anchor"${addAttribute(card.Action.Href, "href")} target="_blank" rel="noopener noreferrer">
					${renderComponent($$result, "jelly-button", "jelly-button", {
		"block": true,
		"style": "--jelly-button-radius:var(--RadiusButton);--jelly-button-height:44px;--jelly-button-padding-inline:2.6rem;--jelly-button-min-width:0px;--jelly-color-background-accent:var(--Foreground);--jelly-color-foreground-on-accent:var(--Background)"
	}, { "default": ($$result) => renderTemplate`
						${card.Action.Label}
					` })}
				</a>` : renderTemplate`<a class="home-release__destination"${addAttribute(card.Action.Href, "href")} target="_blank" rel="noopener noreferrer">
					${renderComponent($$result, "Mark", $$Mark, { "kind": "slash" })}${card.Action.Label}
				</a>`}
		</div>

		<h3 class="home-release__title">${card.Title}</h3>
	</div>

	<div class="home-release__body">
		<p class="home-release__section">Elements</p>

		<ul class="home-release__list">
			${card.Elements.map((Element) => renderTemplate`<li class="home-release__item">
					<a class="home-release__element"${addAttribute(Element.Href, "href")}${addAttribute(`color:${Element.Ink}`, "style")}>
						${renderComponent($$result, "jelly-badge", "jelly-badge", {
		"shape": "square",
		"style": "--jelly-fill:var(--SpineIPCMute);--jelly-label:currentColor;--jelly-badge-radius:0px;--jelly-badge-font-size:0.78em"
	}, { "default": ($$result) => renderTemplate`
							${Element.Name}
						` })}
					</a>

					<span class="home-release__role">${Element.Role}</span>

					<span class="home-release__line">
						${Element.Before}
						${Element.Badge && renderTemplate`${renderComponent($$result, "Fragment", Fragment$1, {}, { "default": ($$result) => renderTemplate`${" "}${renderComponent($$result, "jelly-badge", "jelly-badge", {
		"shape": "square",
		"style": "--jelly-fill:var(--SpineIPCMute);--jelly-label:currentColor;--jelly-badge-radius:0px;--jelly-badge-font-size:0.78em"
	}, { "default": ($$result) => renderTemplate`
									${Element.Badge}
								` })}${" "}` })}`}
						${Element.After}
					</span>
				</li>`)}
		</ul>

		<p class="home-release__section">Manifest</p>

		<ul class="home-release__manifest">
			${card.Manifest.map((Line) => renderTemplate`<li class="home-release__manifest-row">${renderComponent($$result, "StampRun", $$StampRun, { "spans": Line })}</li>`)}
		</ul>
	</div>
</article>`;
}, "/Source/Component/Home/ReleaseCard.astro", void 0);
// Source/Component/Home/RoadmapBand.astro
createAstro("https://editor.land");
var $$RoadmapBand = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RoadmapBand;
	const T = GetI18n();
	const Head = BandOf(HomeBands(T), "pricing");
	const States = Astro.props.cards ?? ReleaseCards;
	return renderTemplate`${renderComponent($$result, "Band", $$Band, {
		"head": Head,
		"series": "CONDITIONS",
		"rhythm": Sequence.pricing
	}, { "default": ($$result) => renderTemplate`
	${renderComponent($$result, "Card", $$Card, { "class": "home-manifest" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="home-manifest__grid">
			${States.map((CardData, Index) => renderTemplate`${renderComponent($$result, "Fragment", Fragment$1, {}, { "default": ($$result) => renderTemplate`
					${Index > 0 && renderTemplate`<div class="home-manifest__gutter" aria-hidden="true"></div>`}
					${renderComponent($$result, "ReleaseCard", $$ReleaseCard, { "card": CardData })}
				` })}`)}
		</div>
	` })}
` })}`;
}, "/Source/Component/Home/RoadmapBand.astro", void 0);
// Source/Content/Home/Working.ts
/**
* The build's six stages, from `Content/doc/build-pipeline.md`.
*
* The `Path` is what the manual gives for the stage: a submodule path, a
* command, a generated file, a script. It is printed in the mono register
* because every one of them is a literal.
*/
var BuildTrace = [
	{
		Index: "01",
		Path: "Dependency/Microsoft/Dependency/Editor",
		Note: "VS CODE PLATFORM COMPILE"
	},
	{
		Index: "02",
		Path: "pnpm prepublishOnly",
		Note: "WIND COCOON OUTPUT SKY WORKER"
	},
	{
		Index: "03",
		Path: "extensions.manifest.json",
		Note: "PREBAKE WRITES THE EXTENSION INDEX"
	},
	{
		Index: "04",
		Path: "cargo build -p Mountain",
		Note: "THE NATIVE BACKEND"
	},
	{
		Index: "05",
		Path: "pnpm tauri build",
		Note: "THE APPLICATION BUNDLE"
	},
	{
		Index: "06",
		Path: "Maintain/Script/SignBundle.sh",
		Note: "QUARANTINE STRIPPED ENTITLEMENTS RE-APPLIED"
	}
];
/**
* What the build produces, as twelve facts.
*
* Six of the twelve cannot be answered today and print `UNAVAILABLE` with the
* reason under them. That is the band's honest centre: the source builds, and no
* release artifact exists to describe. A register that dropped those six rows
* would be a shorter lie.
*/
var ReleaseRegister = [
	{
		Label: "VERSION",
		Value: "UNAVAILABLE",
		Note: "NO PUBLISHED RELEASE"
	},
	{
		Label: "CHANNEL",
		Value: "PUBLIC"
	},
	{
		Label: "ARTIFACTS",
		Value: "0",
		Note: "NOTHING TO DOWNLOAD"
	},
	{
		Label: "SIGNATURE",
		Value: "UNAVAILABLE",
		Note: "NOTHING TO SIGN"
	},
	{
		Label: "CHECKSUM",
		Value: "UNAVAILABLE",
		Note: "NOTHING TO DIGEST"
	},
	{
		Label: "SIZE",
		Value: "UNAVAILABLE",
		Note: "NOTHING TO MEASURE"
	},
	{
		Label: "TARGETS",
		Value: "3",
		Note: "MACOS WINDOWS LINUX"
	},
	{
		Label: "TOOLCHAIN",
		Value: "RUST TAURI NODE 24"
	},
	{
		Label: "STAGES",
		Value: "6",
		Note: "/DOC/BUILD-PIPELINE"
	},
	{
		Label: "BUILT BY",
		Value: "Maintain/Debug/Build.sh",
		Code: true
	},
	{
		Label: "VERIFIED BY",
		Value: "UNAVAILABLE",
		Note: "NO PUBLISHED DIGEST"
	},
	{
		Label: "AS OF",
		Value: "c0ebf97fc",
		Code: true,
		Note: "THE BASELINE THIS PAGE DESCRIBES"
	}
];
/**
* The three documented failures, in the order a first run meets them: the window
* opens blank, the bundle crashes on a missing field, the signed app is refused.
*/
var Failures = [
	{
		Index: "FAILURE_01",
		Name: "BLANK WORKBENCH",
		Symptom: "THE WINDOW OPENS AND THE WORKBENCH STAYS BLANK THE EXTENSION HOST NEVER ACTIVATES",
		Cause: "COCOON DID NOT CONNECT WITHIN THE 30 SECOND GRPC BUDGET PORT 50051 OR 50052 ALREADY IN USE",
		Next: "lsof -i :50051 -i :50052 KILL THE ORPHAN OR CHANGE THE PORTS IN .env.Land",
		State: "INTERRUPTED",
		Source: "/DOC/TROUBLESHOOTING"
	},
	{
		Index: "FAILURE_02",
		Name: "PATH ARGUMENT",
		Symptom: "THE BUNDLED WORKBENCH CRASHES AT STARTUP WITH THE path ARGUMENT MUST BE OF TYPE STRING",
		Cause: "ISandboxConfiguration.profiles WAS MISSING IN MOUNTAIN'S ConstructSandboxConfiguration",
		Next: "REBUILD MOUNTAIN AFTER ANY CHANGE TO InitializationData.rs THEN WIPE THE VITE CACHE",
		State: "INTERRUPTED",
		Source: "/DOC/TROUBLESHOOTING"
	},
	{
		Index: "FAILURE_03",
		Name: "DAMAGED BUNDLE",
		Symptom: "GATEKEEPER REFUSES THE APP AS DAMAGED OR INCOMPLETE codesign --verify REPORTS not signed",
		Cause: "TAURI DOES NOT RE-SIGN THE BUNDLE AFTER IT COPIES THE COCOON NODE BINARY INTO THE .app",
		Next: "BundleLevel=debug sh Maintain/Script/SignBundle.sh AFTER EVERY BUILD",
		State: "INTERRUPTED",
		Source: "/DOC/TROUBLESHOOTING"
	}
];
/**
* The band's own labels.
*
* The head - kicker, heading, standfirst - is `Content/Home/Band.ts`'s, like
* every other band's: a second copy here would be two places to change the
* sentence the band opens on. What lives here is what belongs to the artifacts:
* the trace's label, the register's name and the band's provenance line.
*/
var WorkingBandCopy = {
	Footnote: "SOURCE: /DOC/BUILD-PIPELINE /DOC/TROUBLESHOOTING EVERY FIGURE ON THIS BAND IS READ FROM THE MANUAL, NOT MEASURED AT RUNTIME",
	TraceLabel: "BUILD",
	RegisterLabel: "WORKING_01"
};
// Source/Component/Home/WorkingBand.astro
var $$WorkingBand = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const Head = BandOf(HomeBands(T), "method");
	const RegisterRows = ReleaseRegister.map((Row) => ({
		key: `${Row.Label}:`,
		value: Row.Value,
		note: Row.Note,
		code: Row.Code
	}));
	const FailureNotes = Failures.map((Failure) => ({
		index: Failure.Index,
		name: Failure.Name,
		symptom: Failure.Symptom,
		cause: Failure.Cause,
		next: Failure.Next,
		state: Failure.State,
		source: Failure.Source
	}));
	const TraceSteps = BuildTrace.map((Step) => ({
		index: Step.Index,
		path: Step.Path,
		note: Step.Note
	}));
	return renderTemplate`${renderComponent($$result, "Band", $$Band, {
		"head": Head,
		"series": "METHOD",
		"rhythm": Sequence.method
	}, { "default": ($$result) => renderTemplate`
	${maybeRenderHead($$result)}<div class="home-working">
		
		${renderComponent($$result, "Split", $$Split, {
		"ratio": "7/5",
		"threshold": "page"
	}, {
		"leading": ($$result) => renderTemplate`<div class="home-working__trace">
				${renderComponent($$result, "RecordTrace", $$RecordTrace, { "trace": {
			steps: TraceSteps,
			label: WorkingBandCopy.TraceLabel,
			source: "/DOC/BUILD-PIPELINE"
		} })}
			</div>`,
		"trailing": ($$result) => renderTemplate`<div class="home-working__register">
				${renderComponent($$result, "RecordLedger", $$RecordLedger, {
			"rows": RegisterRows,
			"density": "register",
			"register": RegisterOf(WorkingBandCopy.RegisterLabel, RegisterRows),
			"empty": "THE RELEASE RECORD IS NOT WRITTEN YET: NO ARTIFACT EXISTS TO DESCRIBE."
		})}
			</div>`
	})}

		<div class="home-working__failures">
			${FailureNotes.map((Failure) => renderTemplate`<div class="home-working__failure">
					${renderComponent($$result, "RecordFailure", $$RecordFailure, { "failure": Failure })}
				</div>`)}
		</div>

		<p class="home-working__footnote">${WorkingBandCopy.Footnote}</p>
	</div>
` })}`;
}, "/Source/Component/Home/WorkingBand.astro", void 0);
export { $$PlatformCard as a, FeatureCards as c, ElementOrder as d, Empty as f, ObservationLabel as g, ItemsOf as h, $$PlatformBand as i, FeatureEmpty as l, FiledOf as m, $$RoadmapBand as n, DynamicHeroSection as o, FiledLabel as p, $$ReleaseCard as r, HeroBandFor as s, $$WorkingBand as t, ClaimsOf as u };

import type { CSSProperties, ReactNode } from "react";

import { CORNER_GEOMETRY } from "../Brand/CornerMarks/Data.js";

import { HasSource } from "../Brand/Evidence.js";

import type { EvidenceChannel } from "../Brand/Evidence.js";

import { FieldRecordEvidence } from "../Brand/FieldRecordEvidence.js";

import { FieldRecordSeal } from "../Brand/FieldRecordSeal.js";

import { FieldRecordStatus } from "../Brand/FieldRecordStatus.js";

import { RouteText, StampText } from "../Brand/SemanticLedger.js";

import { cn } from "../UI/Utility";

import {
	Box,
	Cpu,
	Globe,
	Layers3,
	Network,
	Puzzle,
	Server,
	Zap,
} from "lucide-react";

import {
	StackLabel,
	StackTiles,
	StackTracks,
} from "../../Content/Home/Stack.js";

import { HeroBandDefault } from "./Hero/Data.js";

import { RailLabel } from "./Properties/Data.js";

import type Property from "./Interface/Property/Hero.js";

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
const CardInk = {
	"--jelly-label": "var(--CardForeground)",
} as CSSProperties;

/**
 * The action's Jelly ink.
 *
 * The same five properties `FieldRecordAction/Data.ts` hands the button arm.
 * They are repeated as a mapping rather than imported because that constant is
 * a *serialized CSS string* - the form an `.astro` element's `style` attribute
 * takes - and React needs a property map.
 */
const ActionInk = {
	"--jelly-button-radius": "var(--RadiusButton)",

	"--jelly-button-height": "44px",

	"--jelly-button-padding-inline": "2.6rem",

	"--jelly-button-min-width": "0px",

	"--jelly-color-background-accent": "var(--Foreground)",

	"--jelly-color-foreground-on-accent": "var(--Background)",
} as CSSProperties;

/** The four corners, in the order `CornerMarks` prints them. */
const CORNERS = ["tl", "tr", "bl", "br"] as const;

type Corner = (typeof CORNERS)[number];

/**
 * Where a corner anchors its two arms. The values are `CornerMarks/Data.ts`'s
 * own anchors, restated as the two style objects React needs; the *numbers*
 * (inset, arm length, thickness, stem, ink, opacity) are read from that module,
 * so the frame cannot drift from the block's.
 */
const ANCHOR: Record<
	Corner,
	{
		readonly block: "top" | "bottom";

		readonly inline: "left" | "right";

		readonly originH: string;

		readonly originV: string;
	}
> = {
	tl: { block: "top", inline: "left", originH: "0 50%", originV: "50% 0" },

	tr: {
		block: "top",

		inline: "right",

		originH: "100% 50%",

		originV: "50% 0",
	},

	bl: {
		block: "bottom",

		inline: "left",

		originH: "0 50%",

		originV: "50% 100%",
	},

	br: {
		block: "bottom",

		inline: "right",

		originH: "100% 50%",

		originV: "50% 100%",
	},
};

/** One tick's box: its anchored edge, its arm span, and its slide origin.
 *
 * The numbers are the mark ladder's, read as tokens with `CornerMarks/Data.ts`'s
 * values as the fallback - the same expression the Astro renderer emits, so the
 * hero's frame and the component's frame are one frame and neither owns a
 * number. The opacity is the GROUP's (`--mark-corner-ink`), so no tick carries
 * one and the joint at each corner cannot double it. */
const TickStyle = (Corner: Corner, Axis: "h" | "v"): CSSProperties => {
	const Anchor = ANCHOR[Corner];

	const Inset = `var(--mark-inset, ${CORNER_GEOMETRY.Inset}px)`;

	return {
		position: "absolute",

		backgroundColor: CORNER_GEOMETRY.Color,

		top: Anchor.block === "top" ? Inset : undefined,

		bottom: Anchor.block === "bottom" ? Inset : undefined,

		left: Anchor.inline === "left" ? Inset : undefined,

		right: Anchor.inline === "right" ? Inset : undefined,

		width:
			Axis === "h"
				? `var(--mark-arm, ${CORNER_GEOMETRY.Horizontal}px)`
				: `var(--mark-tick, ${CORNER_GEOMETRY.StemWidth}px)`,

		height:
			Axis === "h"
				? `var(--mark-tick, ${CORNER_GEOMETRY.Thickness}px)`
				: `var(--mark-arm, ${CORNER_GEOMETRY.Vertical}px)`,

		transformOrigin: Axis === "h" ? Anchor.originH : Anchor.originV,
	};
};

/** The eight ticks: per corner the horizontal arm first, then the vertical. */
const FRAME = CORNERS.flatMap((Corner) =>
	(["h", "v"] as const).map((Axis) => ({
		corner: Corner,

		axis: Axis,

		style: TickStyle(Corner, Axis),
	})),
);

/**
 * The channel's rows, in the order a plate prints them.
 *
 * The values are `ChannelOf`'s - the figure's own name, the source line and the
 * crop - and the order is the plate's, so this panel's channel reads like the
 * one under `RecordPlate` and the one under `/Portal`'s hero. A table rather
 * than three near-identical blocks: the three rows differ only in their key and
 * their value.
 */
const ChannelRows = (Channel: EvidenceChannel) =>
	[
		{ key: "FIGURE", value: Channel.figure },

		{ key: "SOURCE", value: Channel.source },

		{ key: "CROP", value: Channel.crop },
	] as const;

/** The record panel's picture-frame crosshairs (C19). */
const CornerFrame = () => (
	<div
		aria-hidden="true"
		className="CornerMarks pointer-events-none absolute inset-0"
	>
		{FRAME.map((Tick) => (
			<span
				className="CornerMarkTick"
				data-corner={Tick.corner}

				data-axis={Tick.axis}

				key={`${Tick.corner}-${Tick.axis}`}

				style={Tick.style}
			/>
		))}
	</div>
);

/**
 * The two blocks the hero composes but cannot import.
 *
 * `RecordLedger` and `RecordStage` are `.astro` components, and an `.astro`
 * component cannot be imported from a `.tsx` island (BRIDGE §2.1). The route
 * therefore renders them and hands them over as slots; Astro renders a
 * `slot="ledger"` / `slot="stage"` child to HTML and passes the framework
 * component that HTML as a prop, which is the bridge this file places them
 * through. `Type.ts` carries no shape for a React child, so the two props are
 * declared here as the local type `DESIGN.md` §4.2 asks for rather than forced
 * into the shared prop interface another page already imports.
 */
type HeroSlots = {
	/** The record's facts, mounted as `RecordLedger` by the route. */
	readonly ledger?: ReactNode;

	/** The runtime path, mounted as `RecordStage` by the route. */
	readonly stage?: ReactNode;
};

const DynamicHeroSection = ({
	Content,
	Band,
	ClassName,
	ledger,
	stage,
}: Property & HeroSlots) => {
	const Hero = Band ?? HeroBandDefault();

	/** The page's own primary action, when it sets one. */
	const Primary = Content.PrimaryCTA?.Href;

	const Entry = Hero.entry.map((Destination) =>
		Destination.primary && Primary
			? { ...Destination, href: Primary }
			: Destination,
	);

	/**
	 * The record offers one primary action (`DesignSystem-Grammar.md` §8) and
	 * any further destination as a route line. Exactly one entry is marked
	 * primary; the rest keep the `/LABEL` voice and read as routes, which is
	 * what the field-record grammar has for a secondary destination.
	 *
	 * `at(0)` rather than `[0]` so a band handed no entries at all renders no
	 * action instead of throwing on an undefined one.
	 */
	const Action =
		Entry.find((Destination) => Destination.primary) ?? Entry.at(0);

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

	return (
		<section
			id="hero"
			aria-labelledby="hero-marker hero-claim"
			className={cn("hero-band", ClassName)}
		>
			<div
				className="hero-band__pair"
				data-plate={HasPlate ? "rest" : "absent"}
			>
				{/* ══ PANEL 1 - THE FIELD RECORD ═════════════════════════════ */}
				<div className="hero-band__record">
					<jelly-card
						className="CardMaterial hero-band__card"
						style={CardInk}
					>
						<div className="CornerMarkShell hero-band__inset">
							<CornerFrame />

							{/* 1. Index left, one seal upper-right. */}
							<div className="hero-band__mark">
								<p
									id="hero-marker"
									className="section-kicker hero-band__kicker"
								>
									{Hero.claim.kicker}
								</p>

								<FieldRecordSeal element="Land" size="m" />
							</div>

							{/*
							 * 2. THE CLAIM - the page's one XL, on one line.
							 *
							 * The tier is XL (48-72px); the value is the low end
							 * of it because the claim is fifteen glyphs wide and
							 * the card is 49% of the pair. At the top of the
							 * tier it would break after `RUST +`, which turns the
							 * record's assertion into a two-line poster. A
							 * claim that cannot be read as one sentence is not
							 * a claim.
							 */}
							<h1
								id="hero-claim"
								className="type-display hero-band__claim"
							>
								<StampText Line={Hero.claim.runtime} />
							</h1>

							{/*
							 * 3-6. THE STAMP BLOCK - what it is not, what it is
							 * compatible with, what that compatibility means,
							 * and the program line.
							 *
							 * These four are one block, at S, under one
							 * hairline: a stamp is read as a stamp because of
							 * its containment and its tracking, not because it
							 * is 52px tall. Four separate bands at three
							 * different tiers (L, L, S, S) made the card shout
							 * four times before it said anything. The jump from
							 * the claim to this block is the page's hardest tier
							 * jump and it is deliberate - the reader should meet
							 * one assertion and then a block of readings.
							 */}
							<div className="hero-band__stamps">
								{/*
								 * The two stamps sit on one line: they are the
								 * record's pair of qualifiers - what it is not,
								 * and what it is compatible with - and a stamp
								 * row is how a field record prints two
								 * independent qualifications. Stacked, they
								 * read as two more sentences.
								 */}
								<p className="hero-band__stamp-pair">
									<span className="hero-band__engine">
										<StampText Line={Hero.claim.engine} />
									</span>

									<span className="hero-band__route">
										<RouteText Line={Hero.claim.route} />
									</span>
								</p>

								<p className="type-meta hero-band__compat">
									{Hero.claim.compat}
								</p>

								<p className="type-meta hero-band__program">
									{Hero.program}
								</p>
							</div>

							{/* 7. The release state. */}
							<div className="hero-band__status">
								<FieldRecordStatus
									status="active"
									copy={Hero.status.copy}
								/>
							</div>

							{/*
							 * 8. THE BLANK INTERVAL. `aria-hidden`, because it
							 * is a reserved region rather than content: it
							 * grows into the 15-25% of the card the system
							 * requires and never shrinks below
							 * `--space-blank` - "delete, don't shrink".
							 */}
							<div
								aria-hidden="true"
								className="hero-band__blank"
							/>

							{/* 9-10. The subject, and its one-line proposition. */}
							<p className="type-section hero-band__subject">
								{Hero.claim.project}
							</p>

							<p className="type-meta hero-band__relation">
								<span
									className="MarkRelation"
									aria-hidden="true"
								/>
								{Hero.claim.relation}
							</p>

							{/*
							 * 11. The record's three metadata rows, mounted as
							 * `RecordLedger` by the route (`slot="ledger"`):
							 * the block is `.astro` and this component is
							 * `.tsx`, so the page imports it and this file
							 * places it.
							 *
							 * The slot arrives wrapped in `<astro-slot>`, an
							 * inline zero-height element: left as a direct
							 * child of the flex column it takes no space and
							 * the action rides over the facts. The wrapper
							 * below is a real block, so the ledger's height is
							 * the height the record reserves for it.
							 *
							 * THE FALLBACK IS THE PLAIN-ROW ARM AND NOTHING
							 * MORE. `Record/LedgerRow.astro` owns the row's
							 * grammar - `lead`, `note`, `state`/`asOf`, the
							 * marked key - and this island cannot import it. So
							 * the arm below prints the plain row the grammar
							 * reduces to (a `dt`/`dd` pair in the ledger's own
							 * classes) for a caller that renders the hero alone;
							 * a band that needs a richer row hands its
							 * `RecordLedger` in through the slot, which is what
							 * both of this band's real callers do.
							 */}
							<div className="hero-band__ledger">
								{ledger ?? (
									<dl className="record-ledger record-ledger--1 hero-band__facts">
										{Hero.facts.map((Fact) => (
											<div
												className="record-ledger__row"
												key={Fact.key}
											>
												<dt className="record-ledger__key">
													{Fact.key}
												</dt>

												<dd className="record-ledger__value">
													{Fact.value}
												</dd>
											</div>
										))}
									</dl>
								)}
							</div>

							{/* 12. One action, and the routes beside it. */}
							<div className="hero-band__action">
								{Action ? (
									<a
										className="inline-block"
										href={Action.href}

										{...(Action.href.startsWith("http")
											? {
													target: "_blank",

													rel: "noopener noreferrer",
												}
											: {})}
									>
										<jelly-button squish style={ActionInk}>
											<span className="hero-band__action-label">
												{Action.label}
											</span>
										</jelly-button>
									</a>
								) : null}

								{Routes.map((Destination) => (
									<a
										className="type-meta hero-band__destination"
										href={Destination.href}

										key={Destination.href}
									>
										{Destination.label}
									</a>
								))}
							</div>
						</div>
					</jelly-card>
				</div>

				{/* ══ THE HAIRLINE GUTTER ════════════════════════════════════ */}
				<div aria-hidden="true" className="hero-band__gutter" />

				{/* ══ PANEL 2 - THE EVIDENCE ═════════════════════════════════ */}
				<figure className="hero-band__evidence">
					{/*
					 * The plate's three arms travel as conditional spreads, not as
					 * `undefined` props: this project compiles with
					 * `exactOptionalPropertyTypes`, where `src={undefined}` is not
					 * the same fact as omitting `src` - and omitting it is what
					 * asks `FieldRecordEvidence` for its absent arm.
					 *
					 * The crop is the channel's own value rather than a literal
					 * here: the frame and the `CROP:` row under it state one fact,
					 * and a literal in this file could not be the one the channel
					 * prints.
					 */}
					<FieldRecordEvidence
						alt={Hero.plate.alt}
						className="hero-band__plate"
						{...(Hero.plate.src === undefined
							? {}
							: { src: Hero.plate.src })}
						{...(Hero.plate.state === undefined
							? {}
							: { state: Hero.plate.state })}
						{...(Hero.plate.channel === undefined
							? {}
							: { position: Hero.plate.channel.crop })}
					/>

					{/*
					 * The channel: the reading first, then the three facts a plate
					 * without provenance cannot state. The rows are the
					 * composition's arrangement of `ChannelOf`'s answer, so this
					 * panel prints the plate's grammar at the hero's rank instead
					 * of owning a second set of facts about one capture.
					 */}
					<figcaption className="hero-band__channel">
						<p className="type-meta hero-band__caption">
							{Hero.plate.caption}
						</p>

						{Hero.plate.channel
							? ChannelRows(Hero.plate.channel).map((Row) => (
									<p
										className="hero-band__channel-row"
										key={Row.key}
									>
										<span className="hero-band__channel-key">
											{`${Row.key}:`}
										</span>

										<span className="hero-band__channel-value">
											{Row.value}
										</span>
									</p>
								))
							: null}
					</figcaption>
				</figure>
			</div>

			{/*
			 * ══ THE TRACE - the panel's wiring bus ════════════════════════
			 *
			 * The hero's ordered process, mounted as `RecordStage` by the
			 * route (`slot="stage"`): the four-element runtime path the
			 * claim above asserts, printed as a Signal Trace across the
			 * whole measure, under both panels.
			 *
			 * It runs under both panels, not inside the evidence panel: inside,
			 * it took 405 of that panel's 1368px - which turned the evidence
			 * plate into a rail with a photograph under it and pushed the pair
			 * to 1512px. An instrument's wiring runs under the panel, not over
			 * the display: the trace spans the pair, the plate is full height,
			 * and the four steps read left to right in the order they happen.
			 *
			 * Same block, same four steps, same label - and a strengthening,
			 * because a four-across rail at the full measure prints each step's
			 * one line on one line, which the 655px column could not.
			 */}
			<div
				aria-labelledby="hero-trace-label"
				className="hero-band__trace"
				role="group"
			>
				<p className="hero-band__trace-label" id="hero-trace-label">
					{RailLabel}
				</p>

				{stage}
			</div>

			{/* ══ THE TECH-STACK STRIP - THE PANEL'S LEGEND ══════════════════ */}
			{/*
			 * The strip is a legend, and a legend has a count: the set it
			 * explains is a set, so the label prints how many tiles the
			 * reader is looking at (`TECH STACK␁08 TILES`, U+2001 between
			 * the two halves, the site's only separator).
			 *
			 * The row's column count is derived, not asserted:
			 * `StackTracks` reads the tile count and the partial reads that
			 * number as a ceiling. A fixed two-column / four-column pair is
			 * right for exactly the eight tiles it was written for; nine in a
			 * narrow card leave a row of one, and the layout answers with a
			 * hole.
			 */}
			<div className="hero-band__stack">
				<p className="hero-band__stack-label">
					<span>{StackLabel}</span>
					<span aria-hidden="true">{"\u2001"}</span>
					<span className="hero-band__stack-count">
						{`${String(StackTiles.length).padStart(2, "0")} TILES`}
					</span>
				</p>

				<div
					aria-hidden="true"
					className="hero-band__stack-grid"
					data-count={StackTiles.length}
					data-tracks={Tracks}
					style={
						{
							"--stack-tracks": String(Tracks),
						} as CSSProperties
					}
				>
					{StackTiles.map((Tile) => {
						const Glyph =
							StackGlyphs[
								Tile.Icon as keyof typeof StackGlyphs
							] ?? Cpu;

						return (
							<div
								className="hero-band__stack-tile"
								key={Tile.Name}
							>
								<div className="hero-band__stack-inner">
									<Glyph
										aria-hidden="true"
										className="hero-band__stack-icon"
										size={20}
										strokeWidth={1.5}
										style={{ color: Tile.Ink }}
									/>

									<span className="hero-band__stack-name">
										{Tile.Name}
									</span>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

/** The eight tile glyphs, by the name the strip's data carries. */
const StackGlyphs = {
	Box,

	Cpu,

	Globe,

	Layers3,

	Network,

	Puzzle,

	Server,

	Zap,
} as const;

export { DynamicHeroSection };

export default DynamicHeroSection;

/**
 * DynamicTransparency - build transparency section showing SBOM,
 * dependency tree, and build reproducibility information.
 *
 * Renders categorized items with copy-to-clipboard and expandable
 * details. Content is driven by the Transparency interface.
 *
 * **What it costs, and when.** The section is the download page's closing
 * disclosure: everything in it is below the manifest band, so nothing here is
 * needed at first paint. Its only client work is four copy-to-clipboard
 * buttons, and its `client:load` directive is the page's to change.
 *
 * Inside the island, two things are this file's: the icon import, ten named
 * icons rather than a namespace import of the whole set, and the noise engine,
 * which is gated on the section approaching the viewport rather than on mount.
 * The gate is defensive rather than a saving - see the note on the effect, which
 * records that the ref it reads is attached to no element, so the engine has
 * never been fetched at all.
 *
 * The markup, the centred heading, the three sub-blocks and the
 * `Verify in source code` link are this file's content and are printed as
 * `Content` hands them over.
 *
 * **The Build Variants table is not this file's.** It was a hand-written
 * `<table>` with its own `overflow-x-auto` frame and its own cell classes; it is
 * now `UI/Table` - the same frame `RecordMatrix` and `DynamicTable` draw - with
 * `bordered` for the ledger's one hairline and `pinFirst` so the profile's name
 * stays attached to its row when the five columns are read in a narrow band.
 * The rich cells are this file's: a `Badge` in the tier and the status, the
 * feature column's own `wrap`. The frame brings the scroll container, so there
 * is exactly one here.
 *
 * **The verification claim was not.** The sentence said "Every combination
 * verified." over a table that records a tier, a workbench and a declared state
 * - no run, no result, and nothing in the content module that could carry one.
 * The line now says what the table is and what it does not state, and the
 * permutation figure is named as the manifest's declaration rather than a count
 * of these rows.
 */
import {
	Code,
	Cpu,
	Eye,
	EyeOff,
	Layers,
	Lock,
	type LucideIcon,
	Server,
	Shield,
	Zap,
} from "lucide-react";

import { useEffect, useRef } from "react";

import { Badge, type BadgeTone } from "../UI/Badge";

import { RichText } from "../UI/RichText";

import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableEmpty,
	TableHead,
	TableHeader,
	TableRow,
} from "../UI/Table";

import type Property from "../Dynamic/Interface/Property/Transparency.js";

import { StrategyRecord } from "./StrategyRecord";

const TransparencyIconRegistry: Record<string, LucideIcon> = {
	Shield: Shield,

	Eye: Eye,

	EyeOff: EyeOff,

	Lock: Lock,

	Server: Server,

	Cpu: Cpu,

	Code: Code,

	Layers: Layers,

	Zap: Zap,
};

const StatusColor: Record<string, string> = {
	Active: "bg-green-500",

	Disabled: "bg-green-500",

	Optional: "bg-yellow-500",

	Recommended: "bg-blue-500",
};

// A badge carries a real ink pair (`UI/Badge`'s tone map), not an outlined label.
const StatusTone: Record<string, BadgeTone> = {
	Active: "grpc",

	Disabled: "quiet",

	Optional: "ipc",

	Recommended: "accent",

	Available: "grpc",

	Legacy: "tcp",

	Experimental: "wasm",

	Ready: "grpc",

	Preparing: "quiet",

	Unavailable: "tcp",

	Verified: "accent",
};

// The tier is its OWN vocabulary. `Debug`, `Release` and `Build` are the three
// build profiles, not statuses, so reading them through `StatusTone` matched
// nothing and every tier word fell through to `quiet` - a `--Mute` body on a
// creme field is the canvas itself, and its `--MuteForeground` label is the
// bare text the column printed. The tier now has an ink of its own from the
// same palette the statuses use: development is the amber channel, the release
// is the shipped green, a bundler artifact is the build blue.
const TierTone: Record<string, BadgeTone> = {
	Debug: "tcp",

	Release: "grpc",

	Build: "ipc",
};

const VariantStatusColor: Record<string, string> = {
	Recommended: "bg-blue-500",

	Available: "bg-green-500",

	Legacy: "bg-yellow-500",

	Experimental: "bg-purple-500",

	Development: "bg-orange-500",
};

const DynamicTransparency = ({ Content, ClassName }: Property) => {
	const {
		Title,

		Subtitle,

		Policy,

		Variant,

		Strategy,

		MatrixPermutation,

		SourceURL,

		Source,
	} = Content;

	const SectionReference = useRef<HTMLDivElement>(null);

	/**
	 * The register's count, padded the way every register on the site pads it.
	 *
	 * Hoisted rather than inlined: the formatter splits an inline `padStart(2,
	 * "0")` across three lines inside the JSX attribute, and the register's
	 * figure is a value the caption should read, not a call it should spell out.
	 */
	const VariantCount = String(Variant.length).padStart(2, "0");

	useEffect(() => {
		const Section = SectionReference.current;

		if (!Section) return;

		const ReducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		if (ReducedMotion) return;

		let Cancelled = false;

		/**
		 * The engine is fetched when the section is about to be read, not when
		 * the island hydrates.
		 *
		 * `Function/Noise/Staccato` is three chunks (`Staccato` 1.7 kB,
		 * `Noise` 0.2 kB, `simplex-noise` 0.9 kB), and it writes CSS custom
		 * properties from a global frame loop - so it is worth fetching late
		 * and worth fetching only once. The root margin starts the fetch a
		 * viewport early, so the drift is already running by the time the
		 * section is on screen.
		 *
		 * **This effect never runs, and nothing here makes it run.**
		 * `SectionReference` is attached to no element - the `<section>` below
		 * carries no `ref` - so the guard returns on every mount. Wiring it is
		 * one attribute, and it is deliberately absent: `Staccato` writes to
		 * `document.documentElement` from its own `requestAnimationFrame` loop,
		 * so turning it on would *add* a per-frame cost to `/Download` on a page
		 * whose subject is removing one. The gate is kept because it is the only
		 * version of this effect that is safe to wire.
		 */
		const ApplyNoise = async (): Promise<void> => {
			const StaccatoModule =
				await import("../../Function/Noise/Staccato.js");

			const Engine = await StaccatoModule.default;

			if (Cancelled) return;

			Engine.SeedSelector(".TransparencyCard");
		};

		if (typeof IntersectionObserver === "undefined") {
			void ApplyNoise();

			return;
		}

		const Observer = new IntersectionObserver(
			(Entries) => {
				for (const Entry of Entries) {
					if (!Entry.isIntersecting) continue;

					Observer.disconnect();

					void ApplyNoise();
				}
			},

			{ rootMargin: "100% 0px" },
		);

		Observer.observe(Section);

		return () => {
			Cancelled = true;

			Observer.disconnect();
		};
	}, []);

	const GetIcon = (IconName: string): LucideIcon | null => {
		return TransparencyIconRegistry[IconName] || null;
	};

	/**
	 * The sub-blocks' heading level, which follows the arm this island is in.
	 *
	 * On `/Download` the island is a REGION'S BODY: the record publishes the
	 * page's `h2` (`Download/Record.astro`) and `Region` publishes the
	 * `/TRANSPARENCY` `h3`, so a sub-block under it is an `h4` - three `h3`s
	 * under an `h3` would read as three more regions.
	 *
	 * The `Title` arm above prints the island's own centred chapter head as an
	 * `h2`, and a sub-block under that is an `h3`. The level belongs to the
	 * placement, not to the caller, so it is decided here once rather than
	 * repeated in the markup.
	 */
	const SubHeading = Title === undefined ? "h4" : "h3";

	/**
	 * A card's title, one level under the sub-block that owns it - `h5` in the
	 * region arm, `h4` when the island prints its own chapter head.
	 *
	 * The element is a level, not a size: the ladder gives `h3`-`h6` the same S
	 * step, and these titles carry `text-sm` of their own, so the card reads
	 * exactly as it did. What changes is the outline - a card title is not a
	 * sibling of the heading that introduces its set.
	 */
	const CardHeading = Title === undefined ? "h5" : "h4";

	return (
		/*
		 * THE INNER ELEMENT IS NOT A SECOND LANDMARK.
		 *
		 * On `/Download` this island is a REGION'S BODY: `Download/Region`
		 * already publishes the `/TRANSPARENCY` `h3` inside a `<section
		 * aria-labelledby=...>`, so the island's own wrapper is a grouping
		 * element, not a region. It carried `aria-label="Build Transparency"`
		 * unconditionally, which made it a second landmark for the same subject
		 * nested inside the first - the same name announced twice, one of them
		 * by a label the reader cannot see.
		 *
		 * A `<section>` with no accessible name is not a landmark (HTML-AAM maps
		 * it to `region` only when it has one), so the name is the arm's
		 * decision: the standalone arm prints its own `h2` and keeps the label,
		 * the region arm hands the subject to the region and prints none. The
		 * `#Transparency` id stays in both - it is a published anchor.
		 */
		<section
			id="Transparency"
			{...(Title === undefined
				? {}
				: { "aria-label": "Build Transparency" })}
			className={`w-full py-20 ${ClassName || ""}`}
		>
			<div className="container mx-auto px-4">
				{(Title || Subtitle) && (
					<div className="StaccatoBreath mb-16 text-center">
						{Title && (
							<h2 className="type-section mb-4">{Title}</h2>
						)}

						{Subtitle && (
							<div className="mx-auto max-w-3xl text-lg text-muted-foreground opacity-70">
								<RichText Text={Subtitle} />
							</div>
						)}
					</div>
				)}

				{/* Telemetry Policy */}
				<div className="mb-16">
					<SubHeading className="mb-2 text-foreground">
						Telemetry Policy
					</SubHeading>
					<p className="mb-8 text-muted-foreground">
						Full disclosure on what Land collects - and what it does
						not.
					</p>
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
						{Policy.map((Item) => {
							const Icon = GetIcon(Item.Icon);

							return (
								<div
									key={Item.Identifier}
									className="TransparencyCard StaccatoCard StaccatoBorderShimmer flat flex flex-col space-y-4 bg-card p-6"
								>
									<div className="flex items-start justify-between">
										<CardHeading className="font-mono text-sm font-medium text-card-foreground">
											{Item.Title}
										</CardHeading>
										<div className="ml-4 flex items-center gap-3">
											<Badge
												tone={
													StatusTone[Item.Status] ??
													"quiet"
												}
												className="StaccatoBadge"
											>
												{Item.Status}
												{"\u2001"}
												<span
													className={`StaccatoDot StaccatoRhythmDot flat h-2 w-2 ${StatusColor[Item.Status]}`}
													aria-hidden="true"
												/>
											</Badge>
											{Icon && (
												<div
													className="flat flex h-10 w-10 shrink-0 items-center justify-center bg-secondary"
													aria-hidden="true"
												>
													<Icon
														className="StaccatoIcon text-secondary-fg h-5 w-5"
														aria-hidden="true"
													/>
												</div>
											)}
										</div>
									</div>
									<div className="StaccatoBreath text-card-foreground opacity-70">
										<RichText Text={Item.Description} />
									</div>
									{Item.Detail && (
										<div className="text-card-foreground opacity-50">
											<RichText
												Text={Item.Detail}

												Terms
											/>
										</div>
									)}
								</div>
							);
						})}
					</div>
				</div>

				{/* Build Variants */}
				<div className="mb-16">
					<SubHeading className="mb-2 text-foreground">
						Build Variants
					</SubHeading>
					<p className="mb-8 text-foreground opacity-70">
						{Variant.length} named profiles across{" "}
						{MatrixPermutation} declared permutations. Each row
						carries the profile's tier, the workbench it targets and
						its declared state; the table records no verification
						result.
					</p>

					{/*
					 * The table is `UI/Table`'s frame, not this file's markup.
					 * The five columns are the schema the baseline printed and the
					 * nine rows are `Content.Variant`, unchanged; what the frame
					 * brings is the one scroll container (so there is no second
					 * `overflow-x-auto` here), the hairline rules, the mono
					 * register head and the print release.
					 *
					 * `bordered` is the frame's ledger treatment: a rule between
					 * rows, the head in the register's mute, the card behind the
					 * table - the same treatment the release manifest's own
					 * matrix carries above this region.
					 *
					 * `pinFirst` keeps `Profile` attached to its cells while the
					 * frame scrolls sideways: five columns in a narrow band are
					 * read one row at a time, and a row without its name is a row
					 * of unlabelled values.
					 *
					 * The rich cells are this file's: a `Badge` in `Tier` and in
					 * `Status`, the status dot's ink taken from the row's own
					 * data, and `wrap` on `Features` so the one free-text column
					 * reflows instead of forcing the whole table wide.
					 */}
					<Table bordered pinFirst>
						{/*
						 * The caption is a REGISTER, not a paragraph with two copy
						 * chips in it.
						 *
						 * Three unrelated facts were run together as one sentence
						 * - what the rows are, which figure is the manifest's and
						 * is not counted from them, and where it comes from - and
						 * the provenance was a mono chip holding a repository path
						 * a public reader cannot open. The grammar that answers it
						 * already exists on this site, and this caption was the
						 * only one in the tree that ignored it:
						 *
						 *   register  `TableRegister` names the set and counts it,
						 *             the same line `SpecimenDisplay` prints
						 *   facts     the record grammar's manifest row (`PlateFacts`
						 *             classes, one `<dl>`): a label, a figure and
						 *             the note that qualifies it
						 *   source    the mark layer's relation arrow, then the
						 *             citation as an anchor with a real `href` -
						 *             never a copy chip, because a path and a
						 *             type name are not commands
						 *
						 * The count is derived from `Variant.length`, so the
						 * register and the rows cannot disagree. The register is
						 * passed as DATA, not as a `TableRegister` node: the
						 * caption prints the one wrapper itself, so this call site
						 * cannot produce the two flex containers the composed
						 * caption used to print around one register. The sentence
						 * is the one thing only a sentence can say - how to read
						 * the rows - and it prints in the caption's own sentence
						 * slot, at the caption's ink.
						 */}
						<TableCaption
							register={{
								label: "BUILD PROFILES",
								count: VariantCount,
							}}
							facts={[
								{
									label: "MATRIX PERMUTATION",
									value: MatrixPermutation,
									note: "MatrixPermutation is the manifest's declared figure and is not counted from these rows.",
								},
							]}
							source={
								Source === undefined
									? undefined
									: { label: Source.Label, href: Source.Href }
							}
						>
							One row per named build profile.
						</TableCaption>

						<TableHeader>
							<TableRow>
								<TableHead>Profile</TableHead>
								<TableHead>Tier</TableHead>
								<TableHead>Workbench</TableHead>
								<TableHead>Features</TableHead>
								<TableHead>Status</TableHead>
							</TableRow>
						</TableHeader>

						<TableBody>
							{Variant.length === 0 ? (
								<TableEmpty
									colSpan={5}
									statement="A named build profile would be listed here, with its tier, the workbench it targets and its state."
									cause="The build manifest declares no profile, so the head above is the only part of this table that is still true."
								/>
							) : (
								Variant.map((Item) => (
									<TableRow key={Item.Identifier}>
										<TableCell className="font-mono text-foreground">
											{Item.Name}
										</TableCell>
										<TableCell>
											<Badge
												tone={
													TierTone[Item.Tier] ??
													"quiet"
												}
												className="StaccatoBadge"
											>
												{Item.Tier}
											</Badge>
										</TableCell>
										<TableCell>{Item.Workbench}</TableCell>
										<TableCell wrap className="opacity-70">
											{Item.Feature}
										</TableCell>
										<TableCell>
											<Badge className="StaccatoBadge">
												{Item.Status}
												{"\u2001"}
												<span
													className={`StaccatoDot flat h-2 w-2 ${VariantStatusColor[Item.Status]}`}
													aria-hidden="true"
												/>
											</Badge>
										</TableCell>
									</TableRow>
								))
							)}
						</TableBody>
					</Table>
				</div>
				{/* Deployment Strategies */}
				<div className="mb-16">
					<SubHeading className="mb-2 text-foreground">
						Deployment Strategies
					</SubHeading>
					<p className="mb-8 text-foreground opacity-70">
						Four deployment modes from development to production.
					</p>

					{/*
					 * Four records in one capacity row. `.PageShell__row` decides how
					 * many fit from the box it is handed - `data-tracks` is the
					 * ceiling, `data-floor` the width one record needs - so the set
					 * is two across when there is room and one across in a narrow
					 * pane. The viewport query this replaces (`md:grid-cols-2`)
					 * forced two columns at 768px whatever the track could hold.
					 *
					 * The marker is the instruction's own order: development
					 * first, the browser deployment last, which is the order a
					 * reader moves through them. It is a position, not a rank.
					 */}
					<div
						className="PageShell__row StrategySet"
						data-tracks="2"
						data-floor="card"
					>
						{Strategy.map((Item, Index) => (
							<StrategyRecord
								key={Item.Identifier}
								strategy={Item}
								index={String(Index + 1).padStart(2, "0")}
								icon={GetIcon(Item.Icon)}
								heading={CardHeading}
							/>
						))}
					</div>

					<p className="StrategySet__note">
						Each command is the repository's own build script, named
						by the path its source line prints; the paths are
						relative to the repository root.
					</p>
				</div>

				{/* Source Verification */}
				{SourceURL && (
					<div className="text-center">
						<a
							href={SourceURL}

							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center text-foreground underline underline-offset-4 opacity-70 hover:opacity-100"
						>
							Verify in source code
							<span className="InlineSeparator">
								<Code className="h-4 w-4" aria-hidden="true" />
							</span>
						</a>
					</div>
				)}
			</div>
		</section>
	);
};

export { DynamicTransparency };

export default DynamicTransparency;

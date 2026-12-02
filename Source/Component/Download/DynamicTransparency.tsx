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
 * The markup, the centred heading, the policy cards and the
 * `Verify in source code` link are this file's content and are printed as
 * `Content` hands them over.
 *
 * **The build tables are not this file's any more.** The island used to print
 * a Build Variants table and four Deployment Strategies records - build-path
 * facts under a telemetry heading. They moved to `/BUILD`
 * (`Component/Download/BuildPath.astro` and `BuildStrategies.tsx`), which owns
 * the profile register and the four commands, and this island kept its own
 * subject: what a build emits and what it does not. The table's verification
 * sentence travelled with it; the claim it used to make - "Every combination
 * verified." over rows that recorded no run and no result - is not repeated
 * here.
 */
import {
	Code,
	Eye,
	EyeOff,
	Layers,
	Lock,
	type LucideIcon,
	Shield,
	Zap,
} from "lucide-react";

import { useEffect, useRef } from "react";

import { Badge, type BadgeTone } from "../UI/Badge";

import { RichText } from "../UI/RichText";

import type Property from "../Dynamic/Interface/Property/Transparency.js";

const TransparencyIconRegistry: Record<string, LucideIcon> = {
	Shield: Shield,

	Eye: Eye,

	EyeOff: EyeOff,

	Lock: Lock,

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
};

const DynamicTransparency = ({ Content, ClassName }: Property) => {
	const { Title, Subtitle, Policy, SourceURL } = Content;

	const SectionReference = useRef<HTMLDivElement>(null);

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

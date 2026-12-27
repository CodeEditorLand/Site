/**
 * StrategyRecord - one deployment strategy, as a record rather than a card of
 * utilities.
 *
 * ─── WHAT THIS REPLACED ────────────────────────────────────────────────────
 *
 * The strategies used to be one repeated block of utility classes inside
 * `DynamicTransparency`: a `TransparencyCard` grid cell whose head was a flex
 * row, whose command was a `bg-secondary` box with a hand-rolled `<button>`
 * calling `navigator.clipboard.writeText` inside an empty `catch`, and whose
 * features were a wrap of badges coloured by position in a ten-colour cycle.
 * Four things were wrong with that, and only one of them was cosmetic:
 *
 *   - the copy control reported nothing, so a browser that refused the write
 *     looked exactly like one that succeeded;
 *   - the command was a box, not a well: no label, no source, no receipt;
 *   - the feature inks were arbitrary - `FeatureToneCycle[Index % 10]` painted
 *     a mark that meant nothing, which is decoration wearing a status's
 *     clothes;
 *   - and none of it was a record, so a fifth strategy would have been another
 *     twenty copied lines.
 *
 * ─── THE ANATOMY ───────────────────────────────────────────────────────────
 *
 *   # 01                                    the marker, left
 *                                  [icon]  the strategy's own mark, right
 *   Development                             the name, one level under its set
 *   Change a file, see it instantly...      the description, as written
 *   ┌ COMMAND ────────────────── → COPY ┐   the well's bar: label and receipt
 *   │ Maintain Run --Profile debug-mountain │   the command, verbatim
 *   │ SOURCE: Maintain Run              │   the CLI verb the command invokes
 *   └───────────────────────────────────┘
 *   FEATURES:  [Hot Reload] [Instant Preview] ...
 *
 * The head is `Home/ElementRecordHead`'s grammar - the marker left, the 32px
 * seal right - because a record's head is the same row wherever the record is
 * printed. The name is a heading below it, not a label beside it, so the
 * outline stays honest: `# 01` is the record's identity, not its title.
 *
 * ─── THE WELL IS THE EXISTING WELL ─────────────────────────────────────────
 *
 * The command is `RecordWell`'s geometry - `Record/_Well.scss` owns the frame,
 * the title bar, the recessed `--Mute` body and the provenance foot - reused
 * here by class because the island cannot import an `.astro` block. Only the
 * control differs, and it must: the well's own control is a Jelly
 * `jelly-icon-button` wired by `WireWells`, which is the right answer for a
 * static page and the wrong one inside a hydrated island that already owns the
 * clipboard contract in React.
 *
 * So the control is `UI/Copy`'s `CopyReceipt` over `useCopyReceipt` - the same
 * five states (`idle`, `copied`, `denied`, `error`, `empty`), the same words and
 * the same classification every other copy affordance on the site uses. A
 * refused write prints `DENIED / CLIPBOARD UNAVAILABLE` or `INTERRUPTED / TRY
 * AGAIN` in the bar; it never reports a success the clipboard did not give.
 *
 * ─── THE FEATURES KEEP THEIR REAL INKS ─────────────────────────────────────
 *
 * `FeatureTone` names the marks whose ink is the claim's own: `Hot Reload` is
 * the hot channel, `Instant Preview` the IPC channel, `Development Server` the
 * gRPC channel, `Bundle-free`/`No Bundling` the wasm channel. Those are kept
 * verbatim. Everything else - `Dev Cargo Profile`, `Reactor Icon`, `Local
 * Packaging`, `Signing Planned` - states no protocol and no status, so it
 * prints in the badge's `quiet` material: a hairline chip on the card, not a
 * colour chosen by its position in a list. A mark that means nothing must not
 * borrow an ink that means something.
 *
 * ─── WHAT THIS RECORD DOES NOT DO ──────────────────────────────────────────
 *
 * No `ActionRail`: the copy control is the well's own affordance, not a group
 * of page actions, and a rail around one control would be an arrangement
 * invented to look organised. No `client:*` of its own: the island that mounts
 * it is already hydrated. No invented command, no fabricated verification - the
 * command and its source line are the record's own data, printed verbatim.
 */
import type { LucideIcon } from "lucide-react";

import React from "react";

import { Badge, type BadgeTone } from "../UI/Badge";

import { CopyReceipt, useCopyReceipt } from "../UI/Copy/Copy";

import { RichText } from "../UI/RichText";

import { cn } from "../UI/Utility";

import type StrategyItem from "../Dynamic/Interface/Item/DeploymentStrategy.js";

/**
 * The feature inks that mean something.
 *
 * A feature names a protocol, a transport or a bundling strategy and the ink is
 * that thing's own (`UI/Badge`'s tone map: `grpc` is green because it IS gRPC).
 * A feature that names none of those is not a claim with a colour, and it falls
 * through to `quiet` - see `FeatureInk`.
 */
const FeatureTone: Record<string, BadgeTone> = {
	"Hot Reload": "tcp",

	"Instant Preview": "ipc",

	"Development Server": "grpc",

	"Bundle-free": "wasm",

	"No Bundling": "wasm",
};

/**
 * The ink a feature mark prints in.
 *
 * `quiet` is the badge's hairline material, not a fallback colour: it says "this
 * is a feature, it is present, and it is not a status". The cycle this replaces
 * (`FeatureToneCycle[Index % 10]`) gave the same word a different ink depending
 * on where it sat in the array, so the ink carried no fact at all.
 */
const FeatureInk = (Feature: string): BadgeTone =>
	FeatureTone[Feature] ?? "quiet";

/**
 * The Maintain CLI verb a command invokes, when it invokes one.
 *
 * `Maintain Run --Profile debug-mountain` and `Maintain Build --Profile
 * debug-mountain` are run from the repository root; the record's scoped source
 * is the `Maintain` verb pair that owns the command, not a removed shell script
 * path. The first two tokens are that pair; the profile flags and values after
 * them are arguments, not the source.
 *
 * The verb pair is printed as the command writes it. `mono-meta` uppercases it
 * for the register's voice; the DOM keeps the original spelling, so the reader
 * who selects the line still gets the command they can paste.
 */
const SourceOf = (Command: string): string | undefined => {
	const [Program, Verb] = Command.trim().split(/\s+/);

	return Program === "Maintain" && Verb ? `${Program} ${Verb}` : undefined;
};

export interface StrategyRecordProps {
	/** The strategy's own data: name, description, icon key, command, features. */
	strategy: StrategyItem;

	/** The record's marker without its `#` - `01`, `02`, ... */
	index: string;

	/** The strategy's resolved mark, or `null` when its icon key names none. */
	icon: LucideIcon | null;

	/**
	 * The name's heading level, decided by the placement: `h5` when the island is
	 * a region's body under the region's `h3`, `h4` when the island prints its
	 * own chapter head. The level is the caller's; the type is the stylesheet's.
	 */
	heading: "h4" | "h5";

	/** Extra classes from the island, appended after the record's own. */
	className?: string;
}

export const StrategyRecord = ({
	strategy,
	index,
	icon: Icon,
	heading: Heading,
	className,
}: StrategyRecordProps) => {
	const { Name, Description, Command, Feature } = strategy;

	const Source = SourceOf(Command);

	/**
	 * The receipt's payload. `useCopyReceipt` asks for it at press time, so the
	 * callback is stable across renders: the receipt's own generation token is
	 * what invalidates a write in flight, not a new function identity.
	 */
	const Payload = React.useCallback(
		() => ({ Text: Command, Meta: "1 LINE" }),

		[Command],
	);

	const { State, Meta, Copy } = useCopyReceipt(Payload);

	return (
		<article
			className={cn(
				"TransparencyCard",
				"StaccatoCard",
				"StaccatoBorderShimmer",
				"flat",
				"StrategyRecord",
				"bg-card",
				"p-6",
				className,
			)}
		>
			<header className="StrategyRecord__head">
				<span className="StrategyRecord__index"># {index}</span>

				{Icon ? (
					<span className="StrategyRecord__seal" aria-hidden="true">
						<Icon
							className="StrategyRecord__icon"
							aria-hidden="true"
						/>
					</span>
				) : null}
			</header>

			<Heading className="StrategyRecord__name">{Name}</Heading>

			<p className="StrategyRecord__description StaccatoBreath">
				<RichText Text={Description} />
			</p>

			{/* The well: `Record/_Well.scss`'s frame, bar, body and provenance
			    foot, with this island's receipt in the bar. */}
			<figure className="record-well StrategyRecord__well">
				<figcaption className="record-well__bar">
					<span className="record-well__label">COMMAND</span>

					<CopyReceipt
						State={State}
						Meta={Meta}
						Label="COPY COMMAND"
						OnCopy={Copy}
						className="StrategyRecord__copy"
					/>
				</figcaption>

				<pre className="record-well__body">
					<code className="record-well__line">{Command}</code>
				</pre>

				{Source ? (
					<p className="record-well__source">
						<span className="record-well__source-key">SOURCE:</span>{" "}
						{Source}
					</p>
				) : null}
			</figure>

			{Feature.length > 0 ? (
				<div className="StrategyRecord__features">
					<p className="StrategyRecord__features-key">FEATURES:</p>

					<div className="StrategyRecord__feature-row">
						{Feature.map((FeatureName) => (
							<Badge
								key={FeatureName}
								tone={FeatureInk(FeatureName)}
								className="StaccatoBadge"
							>
								{FeatureName}
							</Badge>
						))}
					</div>
				</div>
			) : null}
		</article>
	);
};

StrategyRecord.displayName = "StrategyRecord";

export default StrategyRecord;

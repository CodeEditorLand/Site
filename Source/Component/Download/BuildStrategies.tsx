/**
 * BuildStrategies - the ways the Land repository documents running the editor,
 * as one set of records.
 *
 * ─── WHAT MOVED, AND WHY IT MOVED HERE ────────────────────────────────────
 *
 * These records were the `/TRANSPARENCY` island's "Deployment Strategies"
 * block. They are build-path facts - a dev server, a debug build, a release
 * build, a generated Reactor variation and a browser profile, each with the
 * command that runs it - and a telemetry disclosure is not their owner. They
 * moved to `/BUILD` with their commands corrected against the Maintain CLI,
 * and the island kept its own subject.
 *
 * The island mounted them because it was the page's only hydrated component.
 * A set of static records does not need an island of its own to be read, so this
 * file is the smallest island that carries the set: one root, the records, and
 * the row that decides how many fit. `client:visible` on the mount is the
 * caller's, and the server renders the same markup first - the row and the cards
 * are in the HTML whether or not the island ever hydrates.
 *
 * ─── THE ROW IS `PageShell`'s ──────────────────────────────────────────────
 *
 * `PageShell__row` decides how many records fit from the box it is handed:
 * `data-tracks` is the ceiling and `data-floor` the width one record needs. The
 * viewport query this replaces forced two columns at 768px whatever the track
 * could hold, and a viewport query cannot see the region it is inside. The
 * marker each record prints is its own position in the instruction's order -
 * development first, the browser deployment last - not a rank.
 *
 * ─── THE RECORD IS `StrategyRecord`'s ──────────────────────────────────────
 *
 * Each card, its head, its command well and its receipt are
 * `Component/Download/StrategyRecord.tsx`'s, unchanged. This file owns the set:
 * the row, the order, and the heading level the placement gives the names.
 *
 * `heading="h5"` is the level, not a size: the region publishes the `/BUILD`
 * `h3`, the sub-block below publishes its own `h4`, so a card's name is an
 * `h5` - a card title is not a sibling of the heading that introduces its set.
 * The ladder gives `h3`-`h6` the same step, so the type is unchanged.
 */
import { Code, Cpu, Layers, Server, type LucideIcon, Zap } from "lucide-react";

import { StrategyRecord } from "./StrategyRecord";

import type StrategyItem from "../Dynamic/Interface/Item/DeploymentStrategy.js";

/**
 * The marks, by the key the data names them with.
 *
 * Named icons rather than a namespace import, for the same reason the island's
 * registry was written that way: the bundle carries only the marks this set
 * prints, not the library's whole set.
 */
const IconRegistry: Record<string, LucideIcon> = {
	Code: Code,

	Cpu: Cpu,

	Layers: Layers,

	Server: Server,

	Zap: Zap,
};

export interface BuildStrategiesProps {
	/** The strategies, in the order the set prints them. */
	strategies: readonly StrategyItem[];
}

export const BuildStrategies = ({ strategies }: BuildStrategiesProps) => {
	return (
		<div
			className="PageShell__row StrategySet"
			data-tracks="2"
			data-floor="card"
		>
			{strategies.map((Strategy, Index) => (
				<StrategyRecord
					key={Strategy.Identifier}
					strategy={Strategy}
					index={String(Index + 1).padStart(2, "0")}
					icon={IconRegistry[Strategy.Icon] ?? null}
					heading="h5"
				/>
			))}
		</div>
	);
};

BuildStrategies.displayName = "BuildStrategies";

export default BuildStrategies;

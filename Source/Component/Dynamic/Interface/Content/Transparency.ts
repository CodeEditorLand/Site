import type BuildVariantItem from "../Item/BuildVariant.js";

import type DeploymentStrategyItem from "../Item/DeploymentStrategy.js";

import type TransparencyItem from "../Item/Transparency.js";

export default interface Interface {
	readonly Title?: string;

	readonly Subtitle?: string;

	readonly Policy: readonly TransparencyItem[];

	readonly Variant: readonly BuildVariantItem[];

	readonly Strategy: readonly DeploymentStrategyItem[];

	readonly MatrixPermutation: number;

	readonly SourceURL?: string;

	/**
	 * Where this section's own rows and figures are declared, as a destination
	 * a reader can open.
	 *
	 * The Build Variants table's caption used to name the file inside its
	 * sentence and hand the reader a copy chip - a repository path on a public
	 * page, offered as though it were a command. The same fact is a link here,
	 * so the caption's source line has somewhere to go.
	 */
	readonly Source?: {
		/** The citation's own words: `SOURCE: Transparency() in ...`. */
		readonly Label: string;

		/** The route. A site source file opens on the repository, not in place. */
		readonly Href: string;
	};
}

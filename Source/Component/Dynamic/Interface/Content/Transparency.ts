import type TransparencyItem from "../Item/Transparency.js";

export default interface Interface {
	readonly Title?: string;

	readonly Subtitle?: string;

	readonly Policy: readonly TransparencyItem[];

	readonly SourceURL?: string;
}

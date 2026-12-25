import tailwindcss from "@tailwindcss/postcss";
import cssnano from "cssnano";
import cssnanoPresetAdvanced from "cssnano/presets/advanced";
import postcssCombineDuplicatedSelectors from "postcss-combine-duplicated-selectors";
import postcssCombineMediaQuery from "postcss-combine-media-query";
import postcssReporter from "postcss-reporter";
import postcssUrl from "postcss-url";
import evenlab from "./Source/Library/Evenlab/PostCSS.ts";

const buildId = new Date().getTime();

export default {
	plugins: [
		// Evenlab runs first: its Once pass expands @theme --name-* declarations
		// into static variables before Tailwind reads the theme.
		evenlab(),

		// Tailwind v4 handles imports, nesting and vendor prefixing itself, so
		// postcss-import, tailwindcss/nesting and autoprefixer are gone.
		tailwindcss(),

		postcssUrl([
			{
				filter: "**/Asset/**",
				url: (asset) => {
					if (asset.url.includes("?Time=")) {
						return asset.url;
					}

					return `${asset.url}?Time=${buildId}`;
				},
			},
		]),

		postcssCombineMediaQuery(),

		postcssCombineDuplicatedSelectors({
			removeDuplicatedProperties: true,
			removeDuplicatedValues: false,
		}),

		cssnano({
			// discardUnused's fontFace check only sees literal font-family
			// strings; it can't resolve `font-family: var(--FontSans)`
			// indirection (Global.css → Base.css), so it drops every
			// @font-face rule as "unused". Keep font-face pruning off;
			// leave the rest of discardUnused (keyframes, counter-style,
			// namespace) at its default.
			preset: cssnanoPresetAdvanced,
			options: { discardUnused: { fontFace: false } },
		}),

		postcssReporter(),
	],
};

// SPDX-License-Identifier: MIT. Copyright (c) 2026 The Evenlab authors
// Evenlab for PostCSS (Vite, Next.js, Tailwind and most other build tools run PostCSS): color functions that are worked out while
// your site is built, so visitors get ordinary CSS.
//
//   // postcss.config.mjs
//   import evenlab from './Source/Library/Evenlab/PostCSS.ts';
//   export default { plugins: [evenlab()] };
//
//   color: evenlch(.62 .15 250);                       lightness, chroma, hue (alpha after a slash, as in CSS)
//   background: evenlab-shade(#d92b4b, 700);           shades 50, 100, 200 … 900, 950 of a color
//   color: evenlab-text(#d92b4b);                      black or white, whichever reads better
//   border-color: evenlab-mix(tomato, white, 30%);     30% of the way to the second color
//   background: evenlab-gradient(to right, #ff0055, #00c2ff);       colors may be see-through; add vivid after the direction to go through the hues between
//   --color-brand-*: evenlab-shades(#d92b4b);          --color-brand-50 to --color-brand-950, and --color-brand, the color itself (Tailwind: inside @theme)
//   --chart-*: evenlab-chart(6, white);                --chart-1 to --chart-6, as different as can be, readable on the background
//
// With Tailwind 4 list evenlab() before '@tailwindcss/postcss'. Classes such as bg-[evenlch(.6_.2_250)] then work too.
// evenlab({ gamut: 'p3' }) adds richer colors for wide-gamut screens behind the standard ones. A call that contains var() cannot be worked out in advance:
// it stays as it is, with a warning. For colors that change in the browser use evenlab.css.
import type { Declaration, Plugin, Result, Root } from "postcss";

import {
	parse,
	alphaOf,
	inGamut,
	toHex,
	toCss,
	mix,
	shades,
	shadeIndex,
	textOn,
	cssGradient,
	chartColors,
} from "./Evenlab.ts";

import type { Color, Gamut } from "./Evenlab.ts";

const STEPS: readonly string[] = [
	"50",
	"100",
	"200",
	"300",
	"400",
	"500",
	"600",
	"700",
	"800",
	"900",
	"950",
]; // the shades, in the order of shades()

const CALL = /\bevenl(?:ch|ab(?:-(?:shade|text|mix|gradient))?)\(/; // the start of a function that gives one value
const SET = /^evenlab-(shades|chart)\((.*)\)$/s; // a function that gives several variables
const WITH_VAR =
	"evenlab: a call with var() cannot be worked out while building. Use evenlab.css for colors that change in the browser.";

/** Splits at the commas that are not inside brackets. */
function splitArguments(text: string): string[] {
	const parts = [""];

	let depth = 0;

	for (const char of text) {
		if (char === "(") depth++;

		if (char === ")") depth--;

		if (char === "," && depth === 0) parts.push("");
		else parts[parts.length - 1]! += char;
	}

	return parts.map((part) => part.trim());
}
/** Where the bracket closes that was opened just before `start`. */
function closingBracket(text: string, start: number): number {
	let depth = 1;

	for (let i = start; i < text.length; i++) {
		if (text[i] === "(") depth++;

		if (text[i] === ")") depth--;

		if (depth === 0) return i;
	}

	throw new Error(`missing ) in '${text}'`);
}
/** '30%' or '0.3' as a number. */
function readShare(text: string): number {
	const number = parseFloat(text);

	if (!Number.isFinite(number)) throw new Error(`'${text}' is not a share`);

	return text.endsWith("%") ? number / 100 : number;
}

/** CSS text of a color: hex where sRGB can show it, else a color of the wider gamut. */
const write = (lab: Color, gamut: Gamut): string =>
	gamut === "srgb" || inGamut(lab, "srgb", 1e-4)
		? toHex(lab)
		: toCss(lab, gamut);

function writeWithAlpha(css: string, alpha: string | number): string {
	if (css[0] !== "#") return css.replace(/\)$/, ` / ${alpha})`);

	const codes = [1, 3, 5].map((i) => parseInt(css.slice(i, i + 2), 16));

	return `rgb(${codes.join(" ")} / ${alpha})`;
}

/** evenlch(.62 .15 250) and evenlab(…), with or without alpha. */
function color(name: string, text: string, gamut: Gamut): string {
	const [values, alpha] = text.split("/"),
		css = write(parse(`${name}(${values})`), gamut);

	return alpha ? writeWithAlpha(css, alpha.trim()) : css;
}

type CssFunction = (text: string, gamut: Gamut) => string;

// What each function gives. text is all between the brackets.
const FUNCTIONS: Record<string, CssFunction> = {
	evenlch: (text, gamut) => color("evenlch", text, gamut),

	evenlab: (text, gamut) => color("evenlab", text, gamut),
	"evenlab-shade"(text, gamut) {
		const [base, step] = splitArguments(text),
			index = STEPS.indexOf(step!);

		if (index < 0)
			throw new Error(`no shade '${step}' (use ${STEPS.join(", ")})`);

		return write(shades(base!, undefined, gamut)[index]!, gamut);
	},

	"evenlab-text": (text) => textOn(splitArguments(text)[0]!),
	"evenlab-mix"(text, gamut) {
		const [first, second, share = "50%"] = splitArguments(text);

		const part = readShare(share),
			from = alphaOf(first!),
			to = alphaOf(second!),
			alpha = Math.min(1, Math.max(0, from + (to - from) * part));

		const weight = alpha > 0 ? (part * to) / alpha : part; // as in CSS, a color counts for less the more see-through it is

		const css = write(mix(parse(first!), parse(second!), weight), gamut);

		return alpha < 1 ? writeWithAlpha(css, +alpha.toFixed(4)) : css;
	},
	"evenlab-gradient"(text) {
		const colors = splitArguments(text),
			hasDirection = /^(to |-?[\d.]+(deg|turn|rad|grad)$)/.test(
				colors[0]!,
			);

		const direction = hasDirection ? colors.shift()! : "to bottom",
			vivid = colors[0] === "vivid" ? 1 : 0;

		return cssGradient(colors.slice(vivid), { direction, vivid });
	},
};

/** The CSS value with every Evenlab function replaced. Also handy without PostCSS. */
export function transform(value: string, gamut: Gamut = "srgb"): string {
	let done = "",
		rest = value;

	for (let match: RegExpExecArray | null; (match = CALL.exec(rest));) {
		const inside = match.index + match[0].length,
			end = closingBracket(rest, inside),
			text = rest.slice(inside, end);

		if (text.includes("var(")) {
			done += rest.slice(0, end + 1); // cannot be worked out in advance: leave it as it is
		} else {
			done +=
				rest.slice(0, match.index) +
				FUNCTIONS[match[0].slice(0, -1)]!(
					transform(text, gamut),

					gamut,
				);
		}

		rest = rest.slice(end + 1);
	}

	return done + rest;
}

/** '--color-brand-*' and 'evenlab-shades(#d92b4b)' -> [['--color-brand', '#d92b4b'], ['--color-brand-50', '#…'], …]. */
export function expand(
	name: string,

	value: string,

	gamut: Gamut = "srgb",
): [string, string][] {
	const [, kind = "", text = ""] =
		SET.exec(value) ?? (null as unknown as RegExpExecArray);

	const [first = "", background] = splitArguments(transform(text, gamut));

	if (!name.startsWith("--") || !name.includes("*"))
		throw new Error(
			`evenlab-${kind}() makes several colors: write it as --name-*`,
		);

	const variable = (part: string | number): string =>
		name.replace("*", String(part));

	if (kind === "shades") {
		const all = shades(first, undefined, gamut).map(
			(lab, i): [string, string] => [
				variable(STEPS[i]!),

				write(lab, gamut),
			],
		);

		return /[^-]-\*$/.test(name)
			? [[name.slice(0, -2), all[shadeIndex(first)]![1]], ...all]
			: all; // --color-brand-* also gives --color-brand
	}

	const count = Number(first);

	if (!Number.isInteger(count) || count < 1 || count > 24)
		throw new Error(`evenlab-chart() makes 1 to 24 colors, not '${first}'`);

	return chartColors(count, { on: background || undefined }).map(
		(lab, i): [string, string] => [variable(i + 1), toHex(lab)],
	);
}

/** Options of the plug-in. */
export interface EvenlabOptions {
	/** 'p3' adds richer colors for wide-gamut screens behind the standard ones. */
	gamut?: "srgb" | "p3" | undefined;
}

/** The plug-in. gamut: 'p3' adds richer colors for wide-gamut screens behind the standard ones. */
function evenlab({ gamut = "srgb" }: EvenlabOptions = {}): Plugin {
	function change(declaration: Declaration, result: Result | null): void {
		if (SET.test(declaration.value)) {
			for (const [prop, value] of expand(
				declaration.prop,

				declaration.value,

				gamut,
			))
				declaration.cloneBefore({ prop, value });

			declaration.remove();
		} else if (CALL.test(declaration.value)) {
			const plain = transform(declaration.value),
				rich =
					gamut === "srgb"
						? plain
						: transform(declaration.value, gamut);

			if (rich !== plain) declaration.cloneBefore({ value: plain });

			declaration.value = rich;

			if (result && CALL.test(rich)) declaration.warn(result, WITH_VAR);
		}
	}

	const changeAll = (root: Root, result: Result | null): void => {
		root.walkDecls((declaration) => {
			try {
				change(declaration, result);
			} catch (error) {
				const message = (error as { message: string }).message;

				throw declaration.error(message.replace(/^Evenlab: /, ""), {
					plugin: "evenlab",
				});
			}
		});
	};

	return {
		postcssPlugin: "evenlab",

		Once: (root, { result }) => changeAll(root, result), // before the other plug-ins, and with a warning

		OnceExit: (root) => changeAll(root, null), // and after them, for what they added
	};
}

evenlab.postcss = true;

export default evenlab;

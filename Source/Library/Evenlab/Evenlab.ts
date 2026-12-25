// SPDX-License-Identifier: MIT. Copyright (c) 2026 The Evenlab authors
// Evenlab 0.1: a perceptual color space. ES module, no dependencies.
//
// A color goes in as an Evenlab array [L, a, b] or as any CSS color text ('#0af', 'rgb(…)', 'oklch(…)', 'tomato').
// Colors come out as [L, a, b]; toHex() and toCss() make text. L is 0 for black and 1 for white, and grays have a = b = 0.
// Functions that return a color also take an array to write into as `out`, so that hot loops need not make new ones.
//
// The formula is CIELAB's with two things replaced: X and Z by l and s, which mix in some of the other two channels, and the
// fixed weights 500 and 200 by a fitted 2 × 2 matrix. Then strong chroma is squeezed, because the eye tells vivid colors apart less well.
//
//   [l, y, s] = M_LYS · XYZ               XYZ relative to D65, white Y = 1. The middle channel is Y itself.
//   f(t) = cbrt(t)  if t > (6/29)³  else  t / (3·(6/29)²) + 4/29          (the CIELAB curve)
//   L = 1.16·f(y) − 0.16                  exactly CIE L* / 100
//   a₀ = A00·(f(l) − f(y)) + A01·(f(y) − f(s))
//   b₀ = A10·(f(l) − f(y)) + A11·(f(y) − f(s))
//   c = √(a₀² + b₀²)                      the open chroma
//   (a, b) = (a₀, b₀) · 1.3 / (1 + 1.5·c)
//
// Contents: constants · curves · conversions · color text · hue · pixel buffers · gamut · random colors · chart colors ·
//           shades · blending · CSS · contrast · differences

/** A gamut this library knows: sRGB, Display P3 or Rec. 2020. */
export type Gamut = "srgb" | "p3" | "rec2020";

/** A pair of numbers, such as [from, to]. */
export type Vec2 = [number, number];

/** [L, a, b]. */
export type Vec3 = [number, number, number];

/** [L, a, b] in Evenlab: L is 0 for black and 1 for white. */
export type Lab = Vec3;

/** [L, a, b, alpha]. */
export type Vec4 = [number, number, number, number];

/** A matrix of two rows of two numbers. */
export type Matrix2 = [Vec2, Vec2];

/** A matrix of three rows of three numbers. */
export type Matrix3 = [Vec3, Vec3, Vec3];

/** Any vector with at least three numbers: [x, y, z], a number[], or a typed array. */
export type Vec3Like = readonly number[] | Float32Array | Float64Array;

/** An array or typed array to write three numbers into. */
export type Vec3Out = number[] | Float32Array | Float64Array;

/** CSS color text or [L, a, b]. */
export type Color = string | Vec3Like;

/** A number, or a [from, to] pair. */
export type RangeLimit = number | readonly [number, number];

/** A color-blindness type that simulateColorBlindness() knows. */
export type ColorBlindness = "protan" | "deutan" | "tritan";

/** A repeatable source of random numbers in 0..1. */
export type RandomSource = () => number;

/** The constants of deltaE(). */
export interface DeltaEConstants {
	Lk: number;

	a: number;

	C: number;

	Ck: number;

	Cs: number;

	H: number;

	Hk: number;

	Hs: number;

	Hd: number;

	near: number;

	far: number;

	fk: number;

	power: number;
}
/** The constants of labToUniform(). */
export interface UniformConstants {
	L: number;

	s: number;

	a: number;

	C: number;

	k: number;

	p: number;

	h1: number;

	h2: number;
}
/** The constants of perceivedBrightness(). */
export interface BrightnessConstants {
	C: number;

	a: number;

	b: number;

	hue: number;
}
/** Matrices and limits of one gamut. */
export interface GamutData {
	/** Linear RGB -> [l, y, s]. */
	to: Matrix3;

	/** [l, y, s] -> linear RGB. */
	from: Matrix3;

	/** The largest l and s of any color in the gamut. */
	maxL: number;

	maxS: number;

	/** The largest l / y and s / y. */
	perY: Vec2;
}
/** Limits of randomColor() and the functions built on it. */
export interface RandomColorLimits {
	/** Lightness in 0..1, as a [from, to] pair or one fixed number. */
	L?: RangeLimit | undefined;

	/** Chroma, as a [from, to] pair or one fixed number. */
	C?: RangeLimit | undefined;

	/** Hue in degrees; [330, 30] runs through 0. */
	h?: RangeLimit | undefined;

	gamut?: Gamut | undefined;

	/** Spread picks evenly before strong chroma is squeezed. */
	vivid?: boolean | undefined;

	/** The source of random numbers, for example seededRandom(1). */
	random?: RandomSource | undefined;
}
/** Options of spreadColors(). */
export interface SpreadColorsOptions extends RandomColorLimits {
	/** Colors that the new ones should keep their distance from. */
	avoid?: readonly Color[] | undefined;

	/** Also keep the colors apart as people with red or green color blindness see them. */
	colorBlind?: boolean | undefined;
}
/** Options of randomPalette(). */
export interface RandomPaletteOptions extends RandomColorLimits {
	/** The share of black, grays and white; 0 for none. */
	neutral?: number | undefined;
}
/** Options of chartColors(). */
export interface ChartColorsOptions extends RandomColorLimits {
	/** The background every color must be readable on. */
	on?: Color | undefined;

	/** The contrast every color must have with the background. */
	contrast?: number | undefined;

	/** Colors already in use. */
	avoid?: readonly Color[] | undefined;

	/** Also keep the colors apart for people with red or green color blindness. */
	colorBlind?: boolean | undefined;
}
/** Options of scale(). */
export interface ScaleOptions<As extends (color: Vec3) => unknown> {
	/** Keep the given colors at equal distances in t. */
	pin?: boolean | undefined;

	/** 0 blends straight; 1 goes through the hues between the colors. */
	vivid?: number | undefined;

	gamut?: Gamut | undefined;

	/** What to return; toHex by default. Use c => c for Evenlab arrays. */
	as?: As | undefined;
}
/** Options of gradient(). */
export interface GradientOptions {
	vivid?: number | undefined;

	gamut?: Gamut | undefined;
}
/** Options of cssGradient(). */
export interface CssGradientOptions {
	direction?: string | undefined;

	error?: number | undefined;

	pin?: boolean | undefined;

	vivid?: number | undefined;
}

export const VERSION = "0.1"; // 2 to 7 were unpublished drafts. a, b and C are unchanged since draft 7.0, L since 3.0, and the h of [L, C, h] since 6.0

// ---------------------------------------------------------------------------------------- constants
/** D65 white of sRGB (x = 0.3127, y = 0.3290) as XYZ with Y = 1. */
export const WHITE: Vec3 = [0.3127 / 0.329, 1, (1 - 0.3127 - 0.329) / 0.329];

// Fitted to experiments in which people judged colors
const ROW_L: Vec3 = [1, 0.3651, -0.1559]; // l is proportional to  X + 0.3651 Y − 0.1559 Z

const ROW_S: Vec3 = [0.01537, 0.3778, 1]; // s is proportional to  0.01537 X + 0.3778 Y + Z
/** The matrix that makes a and b (CIELAB's is [[5, 0], [0, 2]]). */
export const A: Matrix2 = [
	[3.935, -0.6056],
	[0.2014, 1.881],
];

/** Constants of deltaE(). Close colors: how fast the weight of a lightness step, 1 at middle gray, drops away from there (Lk); stretch along
 *  a (a); weight of a chroma step (C), its fade with chroma (Ck) and its change with hue (Cs); the same for a hue step (H, Hk, Hs, Hd).
 *  near: the distance around which close hands over to far. far: the weight of a far step. fk: its growth with chroma.
 *  power: how much less each further unit counts. */
export const DE: DeltaEConstants = {
	Lk: 0.535,

	a: 1.07,

	C: 1.57,

	Ck: 36.1,

	Cs: 0.0673,

	H: 1.51,

	Hk: 13.9,

	Hs: 0.12,

	Hd: 0.134,

	near: 0.0094,

	far: 0.115,

	fk: 0.501,

	power: 0.7,
};

/** Constants of labToUniform(): weight of lightness (L) and how fast it drops away from middle gray (s); stretch along a (a); weight of
 *  chroma (C), its fade (k, p) and its change with hue (h1, h2). */
export const UNIFORM: UniformConstants = {
	L: 135,

	s: 1.46,

	a: 1.06,

	C: 304,

	k: 211,

	p: 0.688,

	h1: 0.0852,

	h2: 0.0641,
};

/** Constants of perceivedBrightness(), all on the open chroma: weight of chroma (C), of a and of b, and of chroma times the cosine of twice the hue angle (hue). */
export const BRIGHTNESS: BrightnessConstants = {
	C: 0.094,

	a: 0.046,

	b: -0.094,

	hue: 0.062,
};

/** Chroma c before the squeeze ("open", the C of draft 6) becomes C = GAIN·c / (1 + SQUEEZE·c). See research/fit_squeeze.py. */
export const GAIN = 1.3,
	SQUEEZE = 1.5;

const dot = (row: Vec3, v: Vec3Like): number =>
	row[0] * v[0]! + row[1] * v[1]! + row[2] * v[2]!;

const times = (m: Matrix3, v: Vec3Like): Vec3 => [
	dot(m[0], v),
	dot(m[1], v),
	dot(m[2], v),
];

const transpose = (m: Matrix3): Matrix3 =>
	[0, 1, 2].map((i) => m.map((row) => row[i]!)) as Matrix3;

const product = (p: Matrix3, q: Matrix3): Matrix3 =>
	p.map((row) => times(transpose(q), row)) as Matrix3;

function inverse([[a, b, c], [d, e, f], [g, h, i]]: Matrix3): Matrix3 {
	const p = e * i - f * h,
		q = f * g - d * i,
		r = d * h - e * g;

	const det = a * p + b * q + c * r;

	return [
		[p, c * h - b * i, b * f - c * e],
		[q, a * i - c * g, c * d - a * f],
		[r, b * g - a * h, a * e - b * d],
	].map((row) => row.map((v) => v / det)) as Matrix3;
}
/** Linear RGB to XYZ from the x, y of red, green and blue, scaled so that RGB white is WHITE exactly. */
function rgbToXyz(primaries: [Vec2, Vec2, Vec2]): Matrix3 {
	const colors = transpose(
		primaries.map(([x, y]) => [x / y, 1, (1 - x - y) / y]) as [
			Vec3,

			Vec3,

			Vec3,
		],
	);

	const amounts = times(inverse(colors), WHITE);

	return colors.map((row) => row.map((v, i) => v * amounts[i]!)) as Matrix3;
}

/** XYZ to [l, y, s]. Every row maps white to 1. */
export const M_LYS: Matrix3 = [
	ROW_L.map((v) => v / dot(ROW_L, WHITE)) as Vec3,
	[0, 1, 0],
	ROW_S.map((v) => v / dot(ROW_S, WHITE)) as Vec3,
];

export const M_LYS_INV: Matrix3 = inverse(M_LYS);

const PRIMARIES: Record<Gamut, [Vec2, Vec2, Vec2]> = {
	srgb: [
		[0.64, 0.33],
		[0.3, 0.6],
		[0.15, 0.06],
	],

	p3: [
		[0.68, 0.32],
		[0.265, 0.69],
		[0.15, 0.06],
	],

	rec2020: [
		[0.708, 0.292],
		[0.17, 0.797],
		[0.131, 0.046],
	],
};

/** By name ('srgb', 'p3', 'rec2020'): linear RGB to [l, y, s] (`to`) and back (`from`); the largest l and s of any color in the gamut
 *  (`maxL`, `maxS`); the largest l / y and s / y (`perY`). */
export const GAMUTS: Record<Gamut, GamutData> = {} as Record<Gamut, GamutData>;

for (const name in PRIMARIES) {
	const to = product(M_LYS, rgbToXyz(PRIMARIES[name as Gamut]));

	const largest = (row: Vec3): number =>
		row.reduce((sum, v) => sum + Math.max(v, 0), 0);

	const largestPerY = (row: Vec3): number =>
		Math.max(...row.map((v, i) => Math.max(v, 0) / to[1][i]!));

	GAMUTS[name as Gamut] = {
		to,

		from: inverse(to),

		maxL: largest(to[0]),

		maxS: largest(to[2]),

		perY: [largestPerY(to[0]), largestPerY(to[2])],
	};
}

function gamutOf(name: string): GamutData {
	const gamut = GAMUTS[name as Gamut];

	if (!gamut)
		throw new RangeError(
			`Evenlab: unknown gamut '${name}' (use 'srgb', 'p3' or 'rec2020')`,
		);

	return gamut;
}

// ---------------------------------------------------------------------------------------- curves
const clamp = (v: number, low: number, high: number): number =>
	Math.min(high, Math.max(low, v));

const TOE = 6 / 29; // below TOE³ the curve f is a straight line

// Cube root of a positive number: a guess from the bits of the float, then two of Halley's steps. Relative error below 2e-14.
const FLOAT = new Float32Array(1),
	BITS = new Int32Array(FLOAT.buffer);

function cbrt(t: number): number {
	FLOAT[0] = t;

	BITS[0] = ((BITS[0]! / 3) | 0) + 709921077;

	let root = FLOAT[0]!,
		cube = root * root * root;

	root *= (cube + 2 * t) / (2 * cube + t);

	cube = root * root * root;

	return (root * (cube + 2 * t)) / (2 * cube + t);
}

// The curve f. From the toe up to 2 a table gives the cube root at the middle of a narrow step, and a short polynomial in the
// distance from that middle does the rest: no division, relative error below 2e-11. Numbers are written out because this is the
// hottest line there is: 216/24389 is TOE³, and there are 16 steps to that length.
const STEPS_PER_UNIT = (16 * 24389) / 216;

const ROOTS = new Float64Array(2 * Math.ceil(2 * STEPS_PER_UNIT) + 2); // pairs: root of the middle, 1 / middle

for (let i = 0; i < ROOTS.length; i += 2) {
	const middle = (i / 2 + 0.5) / STEPS_PER_UNIT;

	ROOTS[i] = Math.cbrt(middle);

	ROOTS[i + 1] = 1 / middle;
}

function f(t: number): number {
	if (!(t > 216 / 24389)) return t * (841 / 108) + 4 / 29;

	if (t >= 2) return cbrt(t);

	const i = ((t * ((16 * 24389) / 216)) | 0) * 2;

	const e = t * ROOTS[i + 1]! - 1,
		e2 = e * e;

	return (
		ROOTS[i]! *
		(1 +
			e * (1 / 3) -
			e2 * (1 / 9 - e * (5 / 81) + e2 * (10 / 243 - e * (22 / 729))))
	);
}

const fInverse = (u: number): number =>
	u > TOE ? u * u * u : (u - 4 / 29) * (108 / 841);

/** CIE L* / 100 of a relative luminance. */
export const lstar = (y: number): number => 1.16 * f(y) - 0.16;

/** Relative luminance Y of a lightness L. */
export const luminance = (L: number): number => fInverse((L + 0.16) / 1.16);

/** Linear light to the sRGB curve, for one channel. Negative values mirror positive ones. */
export function srgbEncode(v: number): number {
	const size = Math.abs(v);

	if (size <= 0.0031308) return 12.92 * v;

	const root = Math.cbrt(size);

	const code = 1.055 * root * Math.sqrt(Math.sqrt(root)) - 0.055; // root^(5/4) is size^(1/2.4), faster than pow

	return v < 0 ? -code : code;
}
/** The sRGB curve back to linear light. */
export function srgbDecode(v: number): number {
	const size = Math.abs(v);

	if (size <= 0.04045) return v / 12.92;

	const base = (size + 0.055) / 1.055,
		light = base < 1 ? power24(base) : Math.pow(base, 2.4);

	return v < 0 ? -light : light;
}
// x^2.4 for x in 0.09..1, the same way as f() above: a table and a short polynomial. Relative error below 1e-12, a quarter of the time of pow.
const POWERS = new Float64Array(1024); // pairs: middle^2.4, 1 / middle

for (let i = 0; i < 1024; i += 2) {
	POWERS[i] = Math.pow((i / 2 + 0.5) / 512, 2.4);

	POWERS[i + 1] = 512 / (i / 2 + 0.5);
}

function power24(x: number): number {
	const i = ((x * 512) | 0) * 2,
		e = x * POWERS[i + 1]! - 1;

	return (
		POWERS[i]! *
		(1 + e * (2.4 + e * (1.68 + e * (0.224 - e * (0.0336 - e * 0.010752)))))
	);
}

// ---------------------------------------------------------------------------------------- conversions
// colors.map(labToLch) also passes an index and the list. Neither is meant as `out` or as a gamut, so numbers there are ignored.
const target = (out?: Vec3Out): Vec3Out =>
	typeof out === "object" ? out : [0, 0, 0];

/** Every function that takes a color passes it through here: text is read, and what is not a color is an error at once. */
function asLab(color: Color): Vec3 {
	if (
		typeof color === "object" &&
		color &&
		Number.isFinite(color[0]! + color[1]! + color[2]!)
	)
		return color as Vec3;

	return readOrThrow(color);
}

function readOrThrow(color: unknown): Vec3 {
	// apart, so that asLab() stays small enough for engines to build into its callers
	if (typeof color === "string") {
		const lab = parse(color);

		if (alphaOf(color) < 1)
			throw new TypeError(
				`Evenlab: '${color}' is see-through, and the result cannot be. Give a solid color, or parse() it first to drop the alpha`,
			);

		return lab;
	}

	const shown =
		color && typeof color === "object"
			? JSON.stringify(Array.from(color as ArrayLike<unknown>))
			: String(color);

	throw new TypeError(
		`Evenlab: expected CSS color text or [L, a, b], got ${shown}`,
	);
}

const [[A00, A01], [A10, A11]] = A;

const detA = A00 * A11 - A01 * A10;

const B00 = A11 / detA,
	B01 = -A01 / detA,
	B10 = -A10 / detA,
	B11 = A00 / detA; // the inverse of A

// The squeeze and back. `opening` is the factor that opens a color of chroma C again. C never gets to GAIN / SQUEEZE = 0.87; no real color
// comes near 0.8, and from there on the factor stays the same, so that any number at all gives some color.
const squeezed = (c: number): number => (GAIN * c) / (1 + SQUEEZE * c);

const opening = (C: number): number => 1 / Math.max(GAIN - SQUEEZE * C, 0.1);

const opened = (C: number): number => C * opening(C);

// The formula at the top of this file, and back. m is a matrix from GAMUTS; the result goes to out[i], out[i + 1] and out[i + 2].
function encode(
	m: Matrix3,

	red: number,

	green: number,

	blue: number,

	out: Vec3Out,

	i: number,
): Vec3Out {
	const m0 = m[0],
		m1 = m[1],
		m2 = m[2];

	const y = f(m1[0] * red + m1[1] * green + m1[2] * blue);

	const ly = f(m0[0] * red + m0[1] * green + m0[2] * blue) - y;

	const ys = y - f(m2[0] * red + m2[1] * green + m2[2] * blue);

	const a = A00 * ly + A01 * ys,
		b = A10 * ly + A11 * ys,
		k = GAIN / (1 + SQUEEZE * Math.sqrt(a * a + b * b));

	out[i] = 1.16 * y - 0.16;

	out[i + 1] = a * k;

	out[i + 2] = b * k;

	return out;
}

function decode(
	m: Matrix3,

	L: number,

	a: number,

	b: number,

	out: Vec3Out,

	i: number,
): Vec3Out {
	const m0 = m[0],
		m1 = m[1],
		m2 = m[2];

	const fy = L * (1 / 1.16) + 4 / 29,
		k = opening(Math.sqrt(a * a + b * b));

	a *= k;

	b *= k;

	const y = fInverse(fy),
		l = fInverse(fy + B00 * a + B01 * b),
		s = fInverse(fy - B10 * a - B11 * b);

	out[i] = m0[0] * l + m0[1] * y + m0[2] * s;

	out[i + 1] = m1[0] * l + m1[1] * y + m1[2] * s;

	out[i + 2] = m2[0] * l + m2[1] * y + m2[2] * s;

	return out;
}

const encodeColor = (m: Matrix3, c: Vec3Like, out?: Vec3Out): Vec3Out =>
	encode(m, c[0]!, c[1]!, c[2]!, target(out), 0);

function decodeColor(m: Matrix3, color: Color, out?: Vec3Out): Vec3Out {
	const lab = asLab(color);

	return decode(m, lab[0], lab[1], lab[2], target(out), 0);
}

/** CIE XYZ (D65, white Y = 1) -> Evenlab. */
export function xyzToEvenlab(xyz: Vec3Like): Vec3;

export function xyzToEvenlab<T extends Vec3Out>(xyz: Vec3Like, out: T): T;

export function xyzToEvenlab(xyz: Vec3Like, out: Vec3Out | undefined): Vec3Out;

export function xyzToEvenlab(xyz: Vec3Like, out?: Vec3Out): Vec3Out {
	return encodeColor(M_LYS, xyz, out);
}

export function evenlabToXyz(color: Color): Vec3;

export function evenlabToXyz<T extends Vec3Out>(color: Color, out: T): T;

export function evenlabToXyz(color: Color, out: Vec3Out | undefined): Vec3Out;

export function evenlabToXyz(color: Color, out?: Vec3Out): Vec3Out {
	return decodeColor(M_LYS_INV, color, out);
}

// The same two for sRGB, by far the most used, with its numbers as constants. That saves a tenth of the time.
const SRGB_TO = GAMUTS.srgb.to,
	SRGB_FROM = GAMUTS.srgb.from;

const [[LR, LG, LB], [YR, YG, YB], [SR, SG, SB]] = SRGB_TO;

const [[RL, RY, RS], [GL, GY, GS], [BL, BY, BS]] = SRGB_FROM;

/** Linear-light sRGB -> Evenlab. Values outside 0..1 are fine. */
export function linearSrgbToEvenlab(rgb: Vec3Like): Vec3;

export function linearSrgbToEvenlab<T extends Vec3Out>(
	rgb: Vec3Like,

	out: T,
): T;

export function linearSrgbToEvenlab(
	rgb: Vec3Like,

	out: Vec3Out | undefined,
): Vec3Out;

export function linearSrgbToEvenlab(rgb: Vec3Like, out?: Vec3Out): Vec3Out {
	const red = rgb[0]!,
		green = rgb[1]!,
		blue = rgb[2]!;

	const y = f(YR * red + YG * green + YB * blue);

	const ly = f(LR * red + LG * green + LB * blue) - y;

	const ys = y - f(SR * red + SG * green + SB * blue);

	const a = A00 * ly + A01 * ys,
		b = A10 * ly + A11 * ys,
		k = GAIN / (1 + SQUEEZE * Math.sqrt(a * a + b * b));

	out = target(out);

	out[0] = 1.16 * y - 0.16;

	out[1] = a * k;

	out[2] = b * k;

	return out;
}
/** Evenlab -> linear-light sRGB, not clipped. */
export function evenlabToLinearSrgb(color: Color): Vec3;

export function evenlabToLinearSrgb<T extends Vec3Out>(color: Color, out: T): T;

export function evenlabToLinearSrgb(
	color: Color,

	out: Vec3Out | undefined,
): Vec3Out;

export function evenlabToLinearSrgb(color: Color, out?: Vec3Out): Vec3Out {
	const lab = asLab(color),
		k = opening(Math.sqrt(lab[1] * lab[1] + lab[2] * lab[2])),
		a = lab[1] * k,
		b = lab[2] * k;

	const fy = lab[0] * (1 / 1.16) + 4 / 29;

	const y = fInverse(fy),
		l = fInverse(fy + B00 * a + B01 * b),
		s = fInverse(fy - B10 * a - B11 * b);

	out = target(out);

	out[0] = RL * l + RY * y + RS * s;

	out[1] = GL * l + GY * y + GS * s;

	out[2] = BL * l + BY * y + BS * s;

	return out;
}

/** Linear-light RGB of a gamut ('srgb', 'p3', 'rec2020') -> Evenlab. */
export function linearRgbToEvenlab(rgb: Vec3Like, gamut?: Gamut): Vec3;

export function linearRgbToEvenlab<T extends Vec3Out>(
	rgb: Vec3Like,

	gamut: Gamut | undefined,

	out: T,
): T;

export function linearRgbToEvenlab(
	rgb: Vec3Like,

	gamut: Gamut | undefined,

	out: Vec3Out | undefined,
): Vec3Out;

export function linearRgbToEvenlab(
	rgb: Vec3Like,

	gamut: Gamut | number = "srgb",

	out?: Vec3Out,
): Vec3Out {
	if (typeof gamut === "number") return linearSrgbToEvenlab(rgb);

	return encodeColor(gamutOf(gamut).to, rgb, out);
}

export function evenlabToLinearRgb(color: Color, gamut?: Gamut): Vec3;

export function evenlabToLinearRgb<T extends Vec3Out>(
	color: Color,

	gamut: Gamut | undefined,

	out: T,
): T;

export function evenlabToLinearRgb(
	color: Color,

	gamut: Gamut | undefined,

	out: Vec3Out | undefined,
): Vec3Out;

export function evenlabToLinearRgb(
	color: Color,

	gamut: Gamut | number = "srgb",

	out?: Vec3Out,
): Vec3Out {
	if (typeof gamut === "number") return evenlabToLinearSrgb(color);

	return decodeColor(gamutOf(gamut).from, color, out);
}

/** Ordinary (gamma-encoded) sRGB in 0..1 -> Evenlab. */
export function srgbToEvenlab(rgb: Vec3Like): Vec3;

export function srgbToEvenlab<T extends Vec3Out>(rgb: Vec3Like, out: T): T;

export function srgbToEvenlab(rgb: Vec3Like, out: Vec3Out | undefined): Vec3Out;

export function srgbToEvenlab(rgb: Vec3Like, out?: Vec3Out): Vec3Out {
	return encode(
		SRGB_TO,

		srgbDecode(rgb[0]!),

		srgbDecode(rgb[1]!),

		srgbDecode(rgb[2]!),

		target(out),

		0,
	);
}
/** Evenlab -> ordinary sRGB. Not clipped: call gamutMap() first if the color may lie outside sRGB. */
export function evenlabToSrgb(color: Color): Vec3;

export function evenlabToSrgb<T extends Vec3Out>(color: Color, out: T): T;

export function evenlabToSrgb(color: Color, out: Vec3Out | undefined): Vec3Out;

export function evenlabToSrgb(color: Color, out?: Vec3Out): Vec3Out {
	const rgb = evenlabToLinearSrgb(color, out);

	for (let i = 0; i < 3; i++) rgb[i] = srgbEncode(rgb[i]!);

	return rgb;
}

// 8-bit sRGB codes without pow. Linear light of a code comes from a table. The other way, a table indexed by sqrt(v) gives a code that
// is right or one too low, and one comparison with the point where the next code starts settles it.
const LIGHT_OF_CODE = Float64Array.from({ length: 256 }, (_, code) =>
	srgbDecode(code / 255),
);

// A color halfway between two codes, such as hsl(0 0% 50%), gets the upper one, as in browsers: the 1e-8 keeps rounding errors out of it.
const NEXT_CODE_AT = Float64Array.from({ length: 256 }, (_, code) =>
	code < 255 ? srgbDecode((code + 0.5) / 255) * (1 - 1e-8) : Infinity,
);

const CODE_GUESS = new Uint8Array(1026);

for (let i = 0, code = 0; i < 1026; i++) {
	while ((i / 1024) ** 2 >= NEXT_CODE_AT[code]!) code++;

	CODE_GUESS[i] = code;
}
/** Linear value -> 8-bit sRGB code, clipped to 0..255. Same result as Math.round(255 * srgbEncode(v)). */
export function linearToSrgb8(v: number): number {
	if (!(v > 0)) return 0;

	if (v >= 1) return 255;

	const code = CODE_GUESS[(Math.sqrt(v) * 1024) | 0]!;

	return v >= NEXT_CODE_AT[code]! ? code + 1 : code;
}

// ---------------------------------------------------------------------------------------- color text
const DIGIT = new Uint8Array(128).fill(255); // value of a hex digit by character code; 255 for anything else

"0123456789abcdef".split("").forEach((d, value) => {
	DIGIT[d.charCodeAt(0)] = DIGIT[d.toUpperCase().charCodeAt(0)] = value;
});

const HEX2: string[] = Array.from({ length: 256 }, (_, code) =>
	code.toString(16).padStart(2, "0"),
);

/** The number 0xrrggbb of a hex color, or -1 if the text is not one. Alpha digits are checked and dropped. */
function hexNumber(text: string): number {
	const start = text.charCodeAt(0) === 35 ? 1 : 0; // 35 is '#'

	const length = text.length - start,
		short = length === 3 || length === 4;

	if (!short && length !== 6 && length !== 8) return -1;

	let number = 0;

	for (let i = 0; i < length; i++) {
		const char = text.charCodeAt(start + i),
			digit = char < 128 ? DIGIT[char]! : 255;

		if (digit === 255) return -1;

		if (short && i < 3) number = (number << 8) | (digit * 17); // 'f' stands for 'ff'

		if (!short && i < 6) number = (number << 4) | digit;
	}

	return number;
}
/** '#rgb', '#rgba', '#rrggbb' or '#rrggbbaa' (the # is optional, alpha is dropped) -> Evenlab. Throws on anything else. */
export function fromHex(hex: string): Vec3;

export function fromHex<T extends Vec3Out>(hex: string, out: T): T;

export function fromHex(hex: string, out: Vec3Out | undefined): Vec3Out;

export function fromHex(hex: string, out?: Vec3Out): Vec3Out {
	const n = typeof hex === "string" ? hexNumber(hex) : -1;

	if (n < 0) throw new TypeError(`Evenlab: '${hex}' is not a hex color`);

	return encode(
		SRGB_TO,

		LIGHT_OF_CODE[n >> 16]!,

		LIGHT_OF_CODE[(n >> 8) & 255]!,

		LIGHT_OF_CODE[n & 255]!,

		target(out),

		0,
	);
}
/** A color -> '#rrggbb', or a list of colors -> a list of those. Colors outside sRGB are gamut-mapped first. */
const isColorList = (
	value: Color | readonly Color[],
): value is readonly Color[] =>
	Array.isArray(value) &&
	value.length > 0 &&
	typeof (value as readonly unknown[])[0] !== "number";

const isColorSequence = (
	value: Color | readonly Color[],
): value is readonly Color[] =>
	Array.isArray(value) &&
	typeof (value as readonly unknown[])[0] !== "number";

export function toHex(color: Color): string;

export function toHex(colors: readonly Color[]): string[];

export function toHex(color: Color | readonly Color[]): string | string[] {
	if (isColorList(color)) return color.map((c) => toHex(c));

	const [r, g, b] = evenlabToLinearSrgb(gamutMap(color));

	return (
		"#" +
		HEX2[linearToSrgb8(r)]! +
		HEX2[linearToSrgb8(g)]! +
		HEX2[linearToSrgb8(b)]!
	);
}

const NAMES =
	"aliceblue:f0f8ff antiquewhite:faebd7 aqua:00ffff aquamarine:7fffd4 azure:f0ffff beige:f5f5dc bisque:ffe4c4 black:000000 blanchedalmond:ffebcd blue:0000ff blueviolet:8a2be2 brown:a52a2a burlywood:deb887 cadetblue:5f9ea0 chartreuse:7fff00 chocolate:d2691e coral:ff7f50 cornflowerblue:6495ed cornsilk:fff8dc crimson:dc143c cyan:00ffff darkblue:00008b darkcyan:008b8b darkgoldenrod:b8860b darkgray:a9a9a9 darkgreen:006400 darkgrey:a9a9a9 darkkhaki:bdb76b darkmagenta:8b008b darkolivegreen:556b2f darkorange:ff8c00 darkorchid:9932cc darkred:8b0000 darksalmon:e9967a darkseagreen:8fbc8f darkslateblue:483d8b darkslategray:2f4f4f darkslategrey:2f4f4f darkturquoise:00ced1 darkviolet:9400d3 deeppink:ff1493 deepskyblue:00bfff dimgray:696969 dimgrey:696969 dodgerblue:1e90ff firebrick:b22222 floralwhite:fffaf0 forestgreen:228b22 fuchsia:ff00ff gainsboro:dcdcdc ghostwhite:f8f8ff gold:ffd700 goldenrod:daa520 gray:808080 green:008000 greenyellow:adff2f grey:808080 honeydew:f0fff0 hotpink:ff69b4 indianred:cd5c5c indigo:4b0082 ivory:fffff0 khaki:f0e68c lavender:e6e6fa lavenderblush:fff0f5 lawngreen:7cfc00 lemonchiffon:fffacd lightblue:add8e6 lightcoral:f08080 lightcyan:e0ffff lightgoldenrodyellow:fafad2 lightgray:d3d3d3 lightgreen:90ee90 lightgrey:d3d3d3 lightpink:ffb6c1 lightsalmon:ffa07a lightseagreen:20b2aa lightskyblue:87cefa lightslategray:778899 lightslategrey:778899 lightsteelblue:b0c4de lightyellow:ffffe0 lime:00ff00 limegreen:32cd32 linen:faf0e6 magenta:ff00ff maroon:800000 mediumaquamarine:66cdaa mediumblue:0000cd mediumorchid:ba55d3 mediumpurple:9370db mediumseagreen:3cb371 mediumslateblue:7b68ee mediumspringgreen:00fa9a mediumturquoise:48d1cc mediumvioletred:c71585 midnightblue:191970 mintcream:f5fffa mistyrose:ffe4e1 moccasin:ffe4b5 navajowhite:ffdead navy:000080 oldlace:fdf5e6 olive:808000 olivedrab:6b8e23 orange:ffa500 orangered:ff4500 orchid:da70d6 palegoldenrod:eee8aa palegreen:98fb98 paleturquoise:afeeee palevioletred:db7093 papayawhip:ffefd5 peachpuff:ffdab9 peru:cd853f pink:ffc0cb plum:dda0dd powderblue:b0e0e6 purple:800080 rebeccapurple:663399 red:ff0000 rosybrown:bc8f8f royalblue:4169e1 saddlebrown:8b4513 salmon:fa8072 sandybrown:f4a460 seagreen:2e8b57 seashell:fff5ee sienna:a0522d silver:c0c0c0 skyblue:87ceeb slateblue:6a5acd slategray:708090 slategrey:708090 snow:fffafa springgreen:00ff7f steelblue:4682b4 tan:d2b48c teal:008080 thistle:d8bfd8 tomato:ff6347 turquoise:40e0d0 violet:ee82ee wheat:f5deb3 white:ffffff whitesmoke:f5f5f5 yellow:ffff00 yellowgreen:9acd32";

let hexOfName: Map<string, string> | undefined; // made from NAMES on first use

// CSS Color 4: lab() and lch() are relative to D50, so they need its white and the Bradford matrix to D65
const D50: Vec3 = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585];

const D50_TO_D65: Matrix3 = [
	[0.9554734527042182, -0.023098536874261423, 0.0632593086610217],
	[-0.028369706963208136, 1.0099954580058226, 0.021041398966943008],
	[0.012314001688319899, -0.020507696433477912, 1.3303659366080753],
];

const OKLAB_TO_LMS: Matrix3 = [
	[1, 0.3963377773761749, 0.2158037573099136],
	[1, -0.1055613458156586, -0.0638541728258133],
	[1, -0.0894841775298119, -1.2914855480194092],
];

const LMS_TO_XYZ: Matrix3 = [
	[1.2268798758459243, -0.5578149944602171, 0.2813910456659647],
	[-0.0405757452148008, 1.112286803280317, -0.0717110580655164],
	[-0.0763729366746601, -0.4214933324022432, 1.5869240198367816],
];

function cielabToEvenlab([L, a, b]: Vec3, out?: Vec3Out): Vec3Out {
	const y = (L + 16) / 116,
		xyz = [y + a / 500, y, y - b / 200].map(
			(u, i) => fInverse(u) * D50[i]!,
		);

	return xyzToEvenlab(times(D50_TO_D65, xyz), out);
}

const oklabToEvenlab = (lab: Vec3Like, out?: Vec3Out): Vec3Out =>
	xyzToEvenlab(
		times(
			LMS_TO_XYZ,

			times(OKLAB_TO_LMS, lab).map((v) => v ** 3),
		),

		out,
	);

const fromPolar = (L: number, C: number, h: number): Vec3 => [
	L,
	C * Math.cos(h * RAD),
	C * Math.sin(h * RAD),
];

function rec2020Decode(v: number): number {
	const size = Math.abs(v);

	return (
		Math.sign(v) *
		(size < 0.08124285829863151
			? size / 4.5
			: ((size + 0.09929682680944) / 1.09929682680944) ** (1 / 0.45))
	);
}
/** How much of red, green and blue the pure color of a hue has. */
const pureHue = (h: number): Vec3 =>
	[0, 8, 4].map((shift) => {
		const k = (((shift + h / 30) % 12) + 12) % 12;

		return 0.5 - 0.5 * clamp(Math.min(k - 3, 9 - k), -1, 1);
	}) as Vec3;

/** A CSS number. A percentage is a share of `full`, an angle may carry a unit, `none` is 0. */
function cssNumber(text: string, full = 1): number {
	if (text === "none") return 0;

	const match =
		/^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(%|deg|grad|rad|turn)?$/.exec(
			text,
		);

	if (!match) return NaN;

	const unit = {
		"%": full / 100,

		deg: 1,

		grad: 0.9,

		rad: 1 / RAD,

		turn: 360,
	};

	return +match[1]! * (match[2] ? unit[match[2] as keyof typeof unit] : 1);
}

const cssShare = (text: string): number =>
	clamp(cssNumber(text.replace("%", "")) / 100, 0, 1); // '40%' and '40' are both 0.4 in hsl() and hwb()

const cssChroma = (text: string, full: number): number =>
	Math.max(0, cssNumber(text, full));

// How to read each CSS function. x, y and z are its three values as text. Numbers out of range are clamped where CSS does it too.
type ReadFunction = (x: string, y: string, z: string, out?: Vec3Out) => Vec3Out;

const READ: Record<string, ReadFunction> = {
	rgb: (x, y, z, out) =>
		srgbToEvenlab(
			[x, y, z].map((v) => clamp(cssNumber(v, 255) / 255, 0, 1)),

			out,
		),
	hsl(x, y, z, out) {
		const saturation = cssShare(y),
			lightness = cssShare(z),
			reach = 2 * saturation * Math.min(lightness, 1 - lightness);

		return srgbToEvenlab(
			pureHue(cssNumber(x)).map((v) => lightness + reach * (v - 0.5)),

			out,
		);
	},
	hwb(x, y, z, out) {
		const white = cssShare(y),
			black = cssShare(z),
			sum = white + black;

		return srgbToEvenlab(
			pureHue(cssNumber(x)).map((v) =>
				sum >= 1 ? white / sum : v * (1 - sum) + white,
			),

			out,
		);
	},

	lab: (x, y, z, out) =>
		cielabToEvenlab(
			[
				clamp(cssNumber(x, 100), 0, 100),

				cssNumber(y, 125),

				cssNumber(z, 125),
			],

			out,
		),

	lch: (x, y, z, out) =>
		cielabToEvenlab(
			fromPolar(
				clamp(cssNumber(x, 100), 0, 100),

				cssChroma(y, 150),

				cssNumber(z),
			),

			out,
		),

	oklab: (x, y, z, out) =>
		oklabToEvenlab(
			[clamp(cssNumber(x), 0, 1), cssNumber(y, 0.4), cssNumber(z, 0.4)],

			out,
		),

	oklch: (x, y, z, out) =>
		oklabToEvenlab(
			fromPolar(
				clamp(cssNumber(x), 0, 1),

				cssChroma(y, 0.4),

				cssNumber(z),
			),

			out,
		),

	evenlab: (x, y, z, out) =>
		Object.assign(target(out), [
			cssNumber(x),

			cssNumber(y, 0.4),

			cssNumber(z, 0.4),
		]),

	evenlch: (x, y, z, out) =>
		lchToLab([cssNumber(x), cssNumber(y, 0.4), cssNumber(z)], out),
};

// The spaces of color(…)
type ReadSpaceFunction = (v: Vec3Like, out?: Vec3Out) => Vec3Out;

const READ_SPACE: Record<string, ReadSpaceFunction> = {
	srgb: (v, out) => srgbToEvenlab(v, out),

	"srgb-linear": (v, out) => linearSrgbToEvenlab(v, out),

	"display-p3": (v, out) => linearRgbToEvenlab(v.map(srgbDecode), "p3", out),

	rec2020: (v, out) =>
		linearRgbToEvenlab(v.map(rec2020Decode), "rec2020", out),

	xyz: (v, out) => xyzToEvenlab(v, out),

	"xyz-d65": (v, out) => xyzToEvenlab(v, out),

	"xyz-d50": (v, out) => xyzToEvenlab(times(D50_TO_D65, v), out),
};

function readFunction(text: string, out?: Vec3Out): Vec3Out | null {
	const match = /^([a-z]+)\(([^()]*)\)$/.exec(text);

	if (!match) return null;

	const name = match[1]!.replace(/^(rgb|hsl)a$/, "$1");

	const values = match[2]!
		.split("/")[0]!
		.trim()
		.split(/[\s,]+/); // what follows a slash is alpha

	const space = name === "color" ? (values.shift() ?? "") : "";

	if (values.length < 3) return null;

	const x = values[0]!,
		y = values[1]!,
		z = values[2]!;

	if (Object.hasOwn(READ, name)) return READ[name]!(x, y, z, out);

	if (Object.hasOwn(READ_SPACE, space))
		return READ_SPACE[space]!(
			[x, y, z].map((v) => cssNumber(v)),

			out,
		);

	return null;
}
/** Any CSS color text -> Evenlab: hex, names, rgb(), hsl(), hwb(), lab(), lch(), oklab(), oklch(), color(), and evenlab() and
 *  evenlch() written the same way. Alpha is dropped: alphaOf() reads it. 'transparent' is black, as in CSS. Throws TypeError on
 *  anything else. Other functions that are given a see-through color as text throw, unless they can keep the alpha. */
export function parse(text: string): Vec3;

export function parse<T extends Vec3Out>(text: string, out: T): T;

export function parse(text: string, out: Vec3Out | undefined): Vec3Out;

export function parse(text: string, out?: Vec3Out): Vec3Out {
	const clean = String(text).trim().toLowerCase();

	if (hexNumber(clean) >= 0) return fromHex(clean, out);

	if (clean === "transparent") return fromHex("000", out);

	hexOfName ??= new Map(
		NAMES.split(" ").map((entry) => entry.split(":") as [string, string]),
	);

	if (hexOfName.has(clean)) return fromHex(hexOfName.get(clean)!, out);

	const lab = readFunction(clean, out);

	if (!lab || !Number.isFinite(lab[0]! + lab[1]! + lab[2]!))
		throw new TypeError(
			`Evenlab: '${text}' is not a color this library can read`,
		);

	return lab;
}
/** The alpha of a color, 0 (invisible) to 1 (solid). Everything but text is solid. */
export function alphaOf(color: Color): number {
	if (typeof color !== "string") return 1;

	const clean = color.trim().toLowerCase();

	if (clean === "transparent") return 0;

	if (hexNumber(clean) >= 0) {
		const digits = clean.replace("#", "");

		return digits.length === 4
			? DIGIT[digits.charCodeAt(3)]! / 15
			: digits.length === 8
				? parseInt(digits.slice(6), 16) / 255
				: 1;
	}

	const inside = /\(([^()]*)\)$/.exec(clean);

	if (!inside) return 1;

	const [values, afterSlash] = inside[1]!.split("/");

	const text =
		afterSlash ??
		values!.trim().split(/[\s,]+/)[clean.startsWith("color(") ? 4 : 3]; // rgba(1, 2, 3, .5) has no slash

	const alpha = text === undefined ? 1 : cssNumber(text.trim());

	if (Number.isNaN(alpha))
		throw new TypeError(`Evenlab: cannot read the alpha of '${color}'`);

	return clamp(alpha, 0, 1);
}

// ---------------------------------------------------------------------------------------- hue
// Colors that people see as one hue do not lie on a quite straight line from gray, in any space of this kind. So the h of [L, C, h] is
// the hue people see, and the angle in the a-b plane follows from it. With the open chroma c, q = c / (1 + c) and w = L − ½:
//   angle = h − q·F(h) − w·G(h) − (HB0·q + HB1·w)·exp(−4·(1 + sin h))
// F and G are HF and HG times [1, cos h, sin h]. The last term is a bump around blue.
const HF: Vec3 = [-0.0292, -0.1398, -0.0754],
	HG: Vec3 = [0.0557, -0.0988, -0.2376],
	HB: Vec2 = [-0.5594, 0.1603],
	RAD = Math.PI / 180;

/** The two sums of that formula, which depend on the hue only: angle = h − q·(first) − w·(second). */
function hueTerms(hue: number): { q: number; w: number } {
	const cos = Math.cos(hue),
		sin = Math.sin(hue),
		bump = Math.exp(-4 * (1 + sin));

	return {
		q: HF[0] + HF[1] * cos + HF[2] * sin + HB[0] * bump,

		w: HG[0] + HG[1] * cos + HG[2] * sin + HB[1] * bump,
	};
}
/** The angle in the a-b plane of a hue. Both in radians; c is the open chroma. */
function planeAngle(L: number, c: number, hue: number): number {
	const { q, w } = hueTerms(hue);

	return hue - (c / (1 + c)) * q - (L - 0.5) * w;
}
/** The other way: planeAngle() solved for the hue with Newton's method. */
function hueOfAngle(L: number, c: number, angle: number): number {
	const q = c / (1 + c),
		w = L - 0.5;

	const k0 = q * HF[0] + w * HG[0],
		k1 = q * HF[1] + w * HG[1],
		k2 = q * HF[2] + w * HG[2],
		k3 = q * HB[0] + w * HB[1];

	let hue = angle;

	for (let i = 0; i < 7; i++) {
		const cos = Math.cos(hue),
			sin = Math.sin(hue),
			bump = k3 * Math.exp(-4 * (1 + sin));

		const error = hue - k0 - k1 * cos - k2 * sin - bump - angle;

		const step = error / (1 + k1 * sin - k2 * cos + 4 * cos * bump);

		hue -= step;

		if (Math.abs(step) < 1e-6) break; // the error is now about the square of that
	}

	return hue;
}
/** [L, C, h] -> [L, a, b]. h is in degrees: one h looks like one hue, light or dark, dull or vivid. */
export function lchToLab(lch: Vec3Like): Vec3;

export function lchToLab<T extends Vec3Out>(lch: Vec3Like, out: T): T;

export function lchToLab(lch: Vec3Like, out: Vec3Out | undefined): Vec3Out;

export function lchToLab(lch: Vec3Like, out?: Vec3Out): Vec3Out {
	const L = lch[0]!,
		C = lch[1]!,
		angle = planeAngle(L, opened(C), lch[2]! * RAD);

	out = target(out);

	out[0] = L;

	out[1] = C * Math.cos(angle);

	out[2] = C * Math.sin(angle);

	return out;
}
/** A color -> [L, C, h], h in 0..360. Grays get h = 0. */
export function labToLch(color: Color): Vec3;

export function labToLch<T extends Vec3Out>(color: Color, out: T): T;

export function labToLch(color: Color, out: Vec3Out | undefined): Vec3Out;

export function labToLch(color: Color, out?: Vec3Out): Vec3Out {
	const lab = asLab(color),
		L = lab[0],
		a = lab[1],
		b = lab[2],
		C = Math.sqrt(a * a + b * b);

	const degrees =
		C > 1e-9 ? hueOfAngle(L, opened(C), Math.atan2(b, a)) / RAD : 0;

	out = target(out);

	out[0] = L;

	out[1] = C;

	out[2] = ((degrees % 360) + 360) % 360;

	return out;
}

// ---------------------------------------------------------------------------------------- pixel buffers
// Whole buffers go through WebAssembly SIMD, four colors at a time. Both binaries are evenlab_simd.c, compiled. The first multiplies and
// adds in one instruction (relaxed SIMD), which is faster; browsers without that refuse it and get the second. Where a browser lacks SIMD
// or a page does not allow it, plain loops do the work.
const WASM_FMA =
	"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";

const WASM =
	"AGFzbQEAAAABCgJgAn9/AGABfwADBwYAAQEBAQAFAwEAAQYpBn8BQfDRAgt/AEGQKAt/AEGACAt/AEHw6QELfwBBgOkBC38AQcCIAQsHRwwGbWVtb3J5AgADaW44AAABUgMBAnB4AwIBVAMDA2luRgABAUsDBANsYWIDBQNpbnYAAgNmd2QAAwRvdXRGAAQEb3V0OAAFCq4hBrUEAgJ/BHsCQCAAQQNqQQJ1QTBsIgJBAUgNAEGQqICAACEAQZCogIAAIAJqIQNBgIiAgAAhAgNAIABBIGpB8OmBgAAgAi0AAEEEdGr9AAQAQfDpgYAAIAItAAFBBHRqQYAgav0ABAD95AFB8OmBgAAgAi0AAkEEdGpBgMAAav0ABAD95AEiBEHw6YGAACACIAFqIgItAABBBHRq/QAEAEHw6YGAACACLQABQQR0akGAIGr9AAQA/eQBQfDpgYAAIAItAAJBBHRqQYDAAGr9AAQA/eQBIgX9DQgJCgsYGRobDA0ODxwdHh9B8OmBgAAgAiABaiICLQAAQQR0av0ABABB8OmBgAAgAkEBai0AAEEEdGpBgCBq/QAEAP3kAUHw6YGAACACQQJqLQAAQQR0akGAwABq/QAEAP3kASIGQfDpgYAAIAIgAWoiAi0AAEEEdGr9AAQAQfDpgYAAIAJBAWotAABBBHRqQYAgav0ABAD95AFB8OmBgAAgAkECai0AAEEEdGpBgMAAav0ABAD95AEiB/0NCAkKCxgZGhsMDQ4PHB0eH/0NAAECAwQFBgcQERITFBUWF/0LBAAgAEEQaiAEIAX9DQABAgMQERITBAUGBxQVFhciBCAGIAf9DQABAgMQERITBAUGBxQVFhciBf0NCAkKCwwNDg8YGRobHB0eH/0LBAAgACAEIAX9DQABAgMEBQYHEBESExQVFhf9CwQAIAIgAWohAiAAQTBqIgAgA0kNAAsLC+MEBAF/CnsCfwR7AkAgAEEDakECdUEwbCIAQQFIDQBBkKiAgAAgAGohAUGA6YGAAP0AAxggA/0NAAECAwABAgMAAQIDAAECAyECQYDpgYAA/QACHCAD/Q0AAQIDAAECAwABAgMAAQIDIQRBgOmBgAD9AAQgIAP9DQABAgMAAQIDAAECAwABAgMhBUGA6YGAAP0AAgwgA/0NAAECAwABAgMAAQIDAAECAyEGQYDpgYAA/QAEECAD/Q0AAQIDAAECAwABAgMAAQIDIQdBgOmBgAD9AAIUIAP9DQABAgMAAQIDAAECAwABAgMhCEEAIQBBAP0ABIDpgYAAIAP9DQABAgMAAQIDAAECAwABAgMhCUGA6YGAAP0AAgQgA/0NAAECAwABAgMAAQIDAAECAyEKQYDpgYAA/QADCCAD/Q0AAQIDAAECAwABAgMAAQIDIQsDQEGQqICAACAAaiIMQSBqIAVBwIiBgAAgAGoiDf0AAAAiDiANQRBq/QAAACIP/Q0EBQYHCAkKCxAREhMUFRYXIhAgDUEgav0AAAAiEf0NBAUGBwwNDg8QERITHB0eHyID/eYBIAQgECAPIBH9DQgJCgsMDQ4PFBUWFxgZGhsiEf0NAAECAwgJCgsUFRYXHB0eHyIP/eYBIAIgDiAR/Q0AAQIDDA0ODxAREhMYGRobIg795gH95AH95AH9CwQAIAxBEGogCCAD/eYBIAcgD/3mASAGIA795gH95AH95AH9CwQAIAwgCyAD/eYBIAogD/3mASAJIA795gH95AH95AH9CwQAIABBMGohACAMQTBqIAFJDQALCwurCAQBfxB7An8GewJAIABBA2pBAnVBMGwiAEEBSA0AQZCogIAAIABqIQFBgOmBgAD9AAI8IAP9DQABAgMAAQIDAAECAwABAgMhAkGA6YGAAP0ABEAgA/0NAAECAwABAgMAAQIDAAECAyEEQYDpgYAA/QACRCAD/Q0AAQIDAAECAwABAgMAAQIDIQVBgOmBgAD9AAQwIAP9DQABAgMAAQIDAAECAwABAgMhBkGA6YGAAP0AAjQgA/0NAAECAwABAgMAAQIDAAECAyEHQYDpgYAA/QADOCAD/Q0AAQIDAAECAwABAgMAAQIDIQhBgOmBgAD9AAIkIAP9DQABAgMAAQIDAAECAwABAgMhCUGA6YGAAP0AAyggA/0NAAECAwABAgMAAQIDAAECAyEKQYDpgYAA/QACLCAD/Q0AAQIDAAECAwABAgMAAQIDIQtBgOmBgAD9AARgIgMgA/0NBAUGBwQFBgcEBQYHBAUGByEMIAMgA/0NAAECAwABAgMAAQIDAAECAyENQYDpgYAA/QADWCAD/Q0AAQIDAAECAwABAgMAAQIDIQ5BgOmBgAD9AAJcIAP9DQABAgMAAQIDAAECAwABAgMhD0GA6YGAAP0JAmghEEGA6YGAAP0JAmwhEUEAIQADQEGQqICAACAAaiISQSBqIAVBwIiBgAAgAGoiE/0AAAAiFCATQRBq/QAAACIVIBNBIGr9AAAAIhb9DQgJCgsMDQ4PFBUWFxgZGhsiF/0NAAECAwwNDg8QERITGBkaG/0MCtcjPgrXIz4K1yM+CtcjPv3kAf0MjrBcP46wXD+OsFw/jrBcP/3mASIDIA39DAAAgD8AAIA/AACAPwAAgD8gECARIBQgFf0NBAUGBwgJCgsQERITFBUWFyIVIBb9DQQFBgcMDQ4PEBESExwdHh8iFCAU/eYBIBUgF/0NAAECAwgJCgsUFRYXHB0eHyIVIBX95gH95AH94wH95gH95QH9DM3MzD3NzMw9zczMPc3MzD396wH95wEiFiAV/eYBIhj95gH95QEgDCAWIBT95gEiGf3mAf3lASIW/Qyx3FM+sdxTPrHcUz6x3FM+IhX96wEiFCAUIBT95gH95gEgFiAU/eUB/QwngAM+J4ADPieAAz4ngAM+Ihb95gH95AEiF/3mASADIBX96wEiFCAUIBT95gH95gEgAyAU/eUBIBb95gH95AEiFCAE/eYBIA8gGf3mASADIA4gGP3mAf3kAf3kASIYIBX96wEiAyADIAP95gH95gEgGCAD/eUBIBb95gH95AEiAyAC/eYB/eQB/eQB/QsEACASQRBqIAggF/3mASAUIAf95gEgBiAD/eYB/eQB/eQB/QsEACASIAsgF/3mASAUIAr95gEgCSAD/eYB/eQB/eQB/QsEACAAQTBqIQAgEkEwaiABSQ0ACwsLtggEAX8HewJ/DHsCQCAAQQNqQQJ1QTBsIgBBAUgNAEGQqICAACAAaiEBQYDpgYAA/QAEUCAD/Q0AAQIDAAECAwABAgMAAQIDIQJBgOmBgAD9AAJUIAP9DQABAgMAAQIDAAECAwABAgMhBEGA6YGAAP0AA0ggA/0NAAECAwABAgMAAQIDAAECAyEFQYDpgYAA/QACTCAD/Q0AAQIDAAECAwABAgMAAQIDIQZBgOmBgAD9CQJoIQdBgOmBgAD9CQJsIQhBACEAA0BBwIiBgAAgAGoiCUEgaiACQZCogIAAIABqIgr9AAQAIgMgA/0MpxoRPKcaETynGhE8pxoRPCIL/esBIgP95QH9DGgv+UBoL/lAaC/5QGgv+UAiDP3mASAD/QwAwKFUAMChVADAoVQAwKFUIg0gA/0MAABVVQAAVVUAAFVVAABVVSIO/boB/bEBIg/95gEgD/3mASIQIBD9DAAAgD8AAIA/AACAPwAAgD8iESAQIA/95gH95QEiA/3mASADIAMgAyAD/QxlX9o+ZV/aPmVf2j5lX9o+Ig/95gH9DGol6z5qJes+aiXrPmol6z4iEP3kAf3mAf0Mj9b8Po/W/D6P1vw+j9b8PiIS/eQB/eYB/QweNw4/HjcOPx43Dj8eNw4/IhP95AH95gH9DKqqKj+qqio/qqoqP6qqKj8iFP3kAf3mAf3kAf3kASAKQRBq/QAEACIDIAMgC/3rASID/eUBIAz95gEgAyANIAMgDv26Af2xASIV/eYBIBX95gEiFiAWIBEgFiAV/eYB/eUBIgP95gEgAyADIAMgAyAP/eYBIBD95AH95gEgEv3kAf3mASAT/eQB/eYBIBT95AH95gH95AH95AEiFf3lASIW/eYBIAQgFSAKQSBq/QAEACIDIAMgC/3rASID/eUBIAz95gEgAyANIAMgDv26Af2xASIL/eYBIAv95gEiDCAMIBEgDCAL/eYB/eUBIgP95gEgAyADIAMgAyAP/eYBIBD95AH95gEgEv3kAf3mASAT/eQB/eYBIBT95AH95gH95AH95AH95QEiC/3mAf3kASIDIAcgCCAFIBb95gEgBiAL/eYB/eQBIgsgC/3mASADIAP95gH95AH94wH95gEgEf3kAf3nASID/eYBIhEgFf0M4XqUP+F6lD/hepQ/4XqUP/3mAf0MCtcjvgrXI74K1yO+Ctcjvv3kASIM/Q0AAQIDCAkKCxQVFhccHR4fIg0gCyAD/eYBIgMgEf0NBAUGBwwNDg8UFRYXHB0eHyIR/Q0EBQYHDA0ODxQVFhccHR4f/QsAACAJQRBqIBEgDCAD/Q0AAQIDCAkKCxAREhMYGRobIgP9DQABAgMICQoLFBUWFxwdHh/9CwAAIAkgAyAN/Q0AAQIDCAkKCxAREhMYGRob/QsAACAAQTBqIQAgCkEwaiABSQ0ACwsLhAICA38EewJAIABBA2pBAnVBMGwiAEEBSA0AQZCogIAAIABqIQFBACEAA0BBwIiBgAAgAGoiAkEgakGQqICAACAAaiIDQSBq/QAEACIEIAP9AAQAIgX9DQABAgMICQoLFBUWFxwdHh8iBiADQRBq/QAEACIHIAT9DQQFBgcMDQ4PFBUWFxwdHh8iBP0NBAUGBwwNDg8UFRYXHB0eH/0LAAAgAkEQaiAEIAUgB/0NAAECAwgJCgsQERITGBkaGyIF/Q0AAQIDCAkKCxQVFhccHR4f/QsAACACIAUgBv0NAAECAwgJCgsQERITGBkaG/0LAAAgAEEwaiEAIANBMGogAUkNAAsLC6QFAgN/DnsCQCAAQQNqQQJ1QTBsIgJBAUgNAEGQqICAACEAQZCogIAAIAJqIQMgAUECdCEEQYCIgIAAIQIgAUEERiEBA0AgAv0MAACAPwAAgD8AAIA/AACAPyIF/QwAAAAAAAAAAAAAAAAAAAAAIgYgAEEQav0ABAD96wH96gEiB/3jASII/QyIDV9DiA1fQ4gNX0OIDV9DIgn95gH9DKyCikKsgopCrIKKQqyCikIiCv3kASAH/Qy18ANBtfADQbXwA0G18ANBIgv95gH95QH9DBKgjcASoI3AEqCNwBKgjcAiDCAI/QyCSEFCgkhBQoJIQUKCSEFCIg395gH95QEgB/0MI9pdPSPaXT0j2l09I9pdPSIO/eQBIAj9DATBQj8EwUI/BMFCPwTBQj8iD/3mAf3kAf3nAf3kASAH/Qya6U1FmulNRZrpTUWa6U1FIgj95gEgB/0MHC5NOxwuTTscLk07HC5NOyIQ/UT9Uv0MAABASwAAQEsAAEBLAABASyIR/eQBQQj9qwEgBSAGIAD9AAQA/esB/eoBIgf94wEiEiAJ/eYBIAr95AEgByAL/eYB/eUBIAwgEiAN/eYB/eUBIAcgDv3kASASIA/95gH95AH95wH95AEgByAI/eYBIAcgEP1E/VIgEf3kAf2uASAFIAYgAEEgav0ABAD96wH96gEiB/3jASIFIAn95gEgCv3kASAHIAv95gH95QEgDCAFIA395gH95QEgByAO/eQBIAUgD/3mAf3kAf3nAf3kASAHIAj95gEgByAQ/UT9UiAR/eQBQRD9qwH9rgH9DAAAwHMAAMBzAADAcwAAwHP9rgEiByAHIAf9DQABAgQFBggJCgwNDgMDAwMgARv9CwAAIAIgBGohAiAAQTBqIgAgA0kNAAsLCw==";

const BLOCK = 1024; // colors per call, so that the data stays in the fastest cache

const WORTH_IT = 256; // fewer colors than this are faster in the plain loop

interface SimdExports {
	memory: WebAssembly.Memory;

	K: SimdGlobal;

	T: SimdGlobal;

	lab: SimdGlobal;

	px: SimdGlobal;

	in8(n: number, stride: number): void;

	fwd(n: number): void;

	inv(n: number): void;

	out8(n: number, stride: number): void;

	inF(n: number): void;

	outF(n: number): void;
}

interface SimdGlobal {
	readonly value: number;
}

interface SimdCore {
	wasm: SimdExports;

	colors: Float32Array;

	pixels: Uint8Array;

	use(gamut: GamutData): void;
}

let simdCore: SimdCore | null | undefined; // undefined: not tried yet. null: not available

function loadSimd(): SimdCore | null {
	if (simdCore !== undefined) return simdCore;

	try {
		const bytes = [WASM_FMA, WASM].map((text) =>
			Uint8Array.from(atob(text), (c) => c.charCodeAt(0)),
		);

		const wasm = new WebAssembly.Instance(
			new WebAssembly.Module(
				bytes.find((b) => WebAssembly.validate(b)) ?? bytes[1]!,
			),
		).exports as unknown as SimdExports;

		const floatsAt = (address: SimdGlobal, length: number): Float32Array =>
			new Float32Array(wasm.memory.buffer, address.value, length);

		const constants = floatsAt(wasm.K, 28); // to[9], from[9], A[4], inverse of A[4], GAIN, SQUEEZE

		constants.set(
			[A00, A01, A10, A11, B00, B01, B10, B11, GAIN, SQUEEZE],

			18,
		);

		const table = floatsAt(wasm.T, 3 * 256 * 4); // what each code of red, green and blue adds to l, y, s

		for (let channel = 0; channel < 3; channel++)
			for (let code = 0; code < 256; code++)
				for (let row = 0; row < 3; row++) {
					table[4 * (256 * channel + code) + row] =
						SRGB_TO[row]![channel]! * LIGHT_OF_CODE[code]!;
				}

		simdCore = {
			wasm,

			colors: floatsAt(wasm.lab, 3 * BLOCK),

			pixels: new Uint8Array(
				wasm.memory.buffer,

				wasm.px.value,

				4 * BLOCK,
			),
			use(gamut: GamutData) {
				constants.set(gamut.to.flat());

				constants.set(gamut.from.flat(), 9);
			},
		};
	} catch {
		simdCore = null;
	}

	return simdCore;
}

type ByteBuffer = Uint8Array | Uint8ClampedArray;

type FloatBuffer = Float32Array | Float64Array;

type FloatArray = Float32Array | Float64Array;

const isBytes = (a: ByteBuffer | FloatBuffer): a is ByteBuffer =>
	a instanceof Uint8ClampedArray || a instanceof Uint8Array;

const isFloats = (a: ByteBuffer | FloatBuffer): a is Float32Array =>
	a instanceof Float32Array;

/** The SIMD code if this job is large enough and its arrays are of the right kind, else null. */
const simdFor = (count: number, fits: boolean): SimdCore | null =>
	count >= WORTH_IT && fits ? loadSimd() : null;

/** Copies `count` colors block by block into `input`, runs the steps, and copies the result from `output`. The strides are values per color. */
function inBlocks<D extends FloatBuffer | ByteBuffer>(
	count: number,

	src: FloatBuffer | ByteBuffer,

	srcStride: number,

	input: Float32Array | Uint8Array,

	dst: D,

	dstStride: number,

	output: Float32Array | Uint8Array,

	run: (n: number) => void,
): D {
	for (let i = 0; i < count; i += BLOCK) {
		const n = Math.min(BLOCK, count - i);

		input.set(src.subarray(i * srcStride, (i + n) * srcStride));

		run(n);

		dst.set(output.subarray(0, n * dstStride), i * dstStride);
	}

	return dst;
}

/** 8-bit sRGB pixels (RGBA with stride 4, RGB with stride 3) -> Evenlab, three floats per pixel in `dst`.
 *  Fastest into a Float32Array, and then within 1e-6 of the exact values. evenlabToSrgb8() returns every 8-bit color unchanged. */
export function srgb8ToEvenlab<D extends FloatBuffer>(
	src: ByteBuffer,

	dst: D,

	stride: 3 | 4 = 4,
): D {
	const count = Math.floor((src.length + stride - 3) / stride);

	const simd = simdFor(
		count,

		isBytes(src) && isFloats(dst) && (stride === 4 || stride === 3),
	);

	if (simd)
		return inBlocks(
			count,

			src,

			stride,

			simd.pixels,

			dst,

			3,

			simd.colors,

			(n) => {
				simd.wasm.in8(n, stride);

				simd.wasm.fwd(n);
			},
		);

	for (let k = 0; k < count; k++) {
		const i = k * stride;

		encode(
			SRGB_TO,

			LIGHT_OF_CODE[src[i]!]!,

			LIGHT_OF_CODE[src[i + 1]!]!,

			LIGHT_OF_CODE[src[i + 2]!]!,

			dst,

			3 * k,
		);
	}

	return dst;
}
/** Evenlab (three floats per pixel) -> 8-bit sRGB pixels, clipped to the gamut. With stride 4, alpha is set to 255. */
export function evenlabToSrgb8<D extends ByteBuffer>(
	src: FloatBuffer,

	dst: D,

	stride: 3 | 4 = 4,
): D {
	const count = Math.floor(src.length / 3);

	const simd = simdFor(
		count,

		isFloats(src) && isBytes(dst) && (stride === 4 || stride === 3),
	);

	if (simd) {
		simd.use(GAMUTS.srgb);

		return inBlocks(
			count,

			src,

			3,

			simd.colors,

			dst,

			stride,

			simd.pixels,

			(n) => {
				simd.wasm.inv(n);

				simd.wasm.out8(n, stride);
			},
		);
	}

	const rgb: Vec3 = [0, 0, 0];

	for (let k = 0; k < count; k++) {
		const i = k * stride;

		decode(
			SRGB_FROM,

			src[3 * k]!,

			src[3 * k + 1]!,

			src[3 * k + 2]!,

			rgb,

			0,
		);

		dst[i] = linearToSrgb8(rgb[0]);

		dst[i + 1] = linearToSrgb8(rgb[1]);

		dst[i + 2] = linearToSrgb8(rgb[2]);

		if (stride === 4) dst[i + 3] = 255;
	}

	return dst;
}
/** Linear RGB floats (three per color) -> Evenlab floats, buffer to buffer. `src` and `dst` may be the same array.
 *  Fastest between two Float32Arrays (within 1e-6); Float64Arrays keep full precision. */
export function linearRgbBufferToEvenlab<D extends FloatBuffer>(
	src: FloatBuffer,

	dst: D,

	gamut: Gamut = "srgb",
): D {
	const matrices = gamutOf(gamut),
		count = Math.floor(src.length / 3),
		simd = simdFor(count, isFloats(src) && isFloats(dst));

	if (simd) {
		simd.use(matrices);

		return inBlocks(
			count,

			src,

			3,

			simd.colors,

			dst,

			3,

			simd.colors,

			(n) => {
				simd.wasm.inF(n);

				simd.wasm.fwd(n);
			},
		);
	}

	for (let i = 0; i < 3 * count; i += 3)
		encode(matrices.to, src[i]!, src[i + 1]!, src[i + 2]!, dst, i);

	return dst;
}
/** Evenlab floats -> linear RGB floats, buffer to buffer. Not clipped. */
export function evenlabBufferToLinearRgb<D extends FloatBuffer>(
	src: FloatBuffer,

	dst: D,

	gamut: Gamut = "srgb",
): D {
	const matrices = gamutOf(gamut),
		count = Math.floor(src.length / 3),
		simd = simdFor(count, isFloats(src) && isFloats(dst));

	if (simd) {
		simd.use(matrices);

		return inBlocks(
			count,

			src,

			3,

			simd.colors,

			dst,

			3,

			simd.colors,

			(n) => {
				simd.wasm.inv(n);

				simd.wasm.outF(n);
			},
		);
	}

	for (let i = 0; i < 3 * count; i += 3)
		decode(matrices.from, src[i]!, src[i + 1]!, src[i + 2]!, dst, i);

	return dst;
}

// ---------------------------------------------------------------------------------------- gamut
const SCRATCH: Vec3 = [0, 0, 0];

/** Is the color inside the gamut ('srgb', 'p3', 'rec2020')? */
export function inGamut(
	color: Color,

	gamut?: Gamut,

	tolerance?: number,
): boolean;

export function inGamut(
	color: Color,

	gamut: Gamut | undefined,

	tolerance: number,
): boolean;

export function inGamut(
	color: Color,

	gamut: Gamut | number = "srgb",

	tolerance = 1e-6,
): boolean {
	if (typeof gamut === "number") return inGamut(color);

	const rgb = decodeColor(gamutOf(gamut).from, color, SCRATCH),
		r = rgb[0]!,
		g = rgb[1]!,
		b = rgb[2]!,
		low = -tolerance,
		high = 1 + tolerance;

	return (
		r >= low && r <= high && g >= low && g <= high && b >= low && b <= high
	);
}

/** What firstExit() needs to know about one lightness of a gamut. Each channel is ofL·l + gray + ofS·s. */
interface GamutSlice {
	shows: boolean;

	fy: number;

	y: number;

	from: Matrix3;

	bendL: number;

	bendS: number;
}

function gamutSlice(
	L: number,

	{ from, maxL, maxS, perY }: GamutData,
): GamutSlice {
	const fy = (L + 0.16) / 1.16,
		y = fInverse(fy);

	// Along a ray, l and s bend by at most `bend` times the square of the ray's share in them: half the second derivative of u³ is 3u, and
	// inside the gamut u stays below the cube root of these two limits. On the straight part of the curve nothing bends.
	const bend = (limit: number): number =>
		limit > TOE ** 3 ? 3 * cbrt(limit) : 0;

	return {
		shows: L > 0 && L < 1,
		fy,
		y,
		from,

		bendL: bend(Math.min(maxL, perY[0] * y)),

		bendS: bend(Math.min(maxS, perY[1] * y)),
	};
}
/** Where room + slope·x − bend·x² first gets to zero, for a room above 0. */
function firstZero(room: number, slope: number, bend: number): number {
	const root = Math.sqrt(slope * slope + 4 * bend * room);

	return slope > 0
		? (slope + root) / (2 * bend)
		: (2 * room) / (root - slope);
}
/** The smaller of `step` and the way until a channel first gets to 0 or 1. down and up: how strongly it can bend towards each. */
function stepToLimit(
	step: number,

	value: number,

	slope: number,

	down: number,

	up: number,
): number {
	// most limits are further away than the closest one so far, and then no root is needed
	if (value + step * (slope - step * down) < 0)
		step = firstZero(value, slope, down);

	if (1 - value - step * (slope + step * up) < 0)
		step = firstZero(1 - value, -slope, up);

	return step;
}

const above0 = (v: number): number => (v > 0 ? v : 0);

/** Open chroma at which the ray from gray in direction (cos, sin) of the a-b plane first leaves the gamut.
 *  Red, green and blue must each stay above 0 and below 1. How far a channel is from a limit, how fast that changes and how
 *  strongly it can bend give a distance that is safe to go. The walk takes the smallest of the six, so it cannot jump over an exit.
 *  Close to the exit this is Newton's method: about four steps are enough. */
function firstExit(
	{ shows, fy, y, from, bendL, bendS }: GamutSlice,

	cos: number,

	sin: number,
): number {
	if (!shows) return 0;

	const red = from[0],
		green = from[1],
		blue = from[2]; // by index: taking arrays apart with [a, b] costs time here

	const rl = red[0],
		ry = red[1],
		rs = red[2],
		gl = green[0],
		gy = green[1],
		gs = green[2],
		bl = blue[0],
		by = blue[1],
		bs = blue[2];

	const dirL = B00 * cos + B01 * sin,
		dirS = -B10 * cos - B11 * sin; // how fast f(l) and f(s) change along the ray

	const curveL = dirL * dirL * bendL,
		curveS = dirS * dirS * bendS;

	const downR = above0(-rl) * curveL + above0(-rs) * curveS,
		upR = downR + rl * curveL + rs * curveS;

	const downG = above0(-gl) * curveL + above0(-gs) * curveS,
		upG = downG + gl * curveL + gs * curveS;

	const downB = above0(-bl) * curveL + above0(-bs) * curveS,
		upB = downB + bl * curveL + bs * curveS;

	const grayR = ry * y,
		grayG = gy * y,
		grayB = by * y;

	let c = 0;

	for (let i = 0; i < 4096; i++) {
		const fl = fy + c * dirL,
			fs = fy + c * dirS;

		const l = fInverse(fl),
			slopeL = dirL * (fl > TOE ? 3 * fl * fl : 108 / 841);

		const s = fInverse(fs),
			slopeS = dirS * (fs > TOE ? 3 * fs * fs : 108 / 841);

		const r = rl * l + grayR + rs * s,
			g = gl * l + grayG + gs * s,
			b = bl * l + grayB + bs * s;

		if (r <= 0 || r >= 1 || g <= 0 || g >= 1 || b <= 0 || b >= 1) return c;

		let step = stepToLimit(4, r, rl * slopeL + rs * slopeS, downR, upR);

		step = stepToLimit(step, g, gl * slopeL + gs * slopeS, downG, upG);

		step = stepToLimit(step, b, bl * slopeL + bs * slopeS, downB, upB);

		c += step;

		if (!(step > 1e-5)) break; // what is left is about the square of that
	}

	return c;
}
/** maxChroma() as open chroma. */
function mostOpen(L: number, h: number, gamut: Gamut): number {
	const slice = gamutSlice(L, gamutOf(gamut)),
		hue = h * RAD;

	// The line of one hue is slightly curved, so its direction depends on the chroma that we look for: find the c whose own direction
	// leaves the gamut at c, with the secant method.
	const { q: hueQ, w: hueW } = hueTerms(hue),
		still = hue - (L - 0.5) * hueW;

	const miss = (c: number): number => {
		const angle = still - (c / (1 + c)) * hueQ;

		return firstExit(slice, Math.cos(angle), Math.sin(angle)) - c;
	};

	let last = 0.2 + miss(0.2),
		lastMiss = miss(last),
		c = last + lastMiss;

	for (let i = 0; i < 20 && Math.abs(lastMiss) > 1e-7; i++) {
		const nowMiss = miss(c),
			change = lastMiss - nowMiss;

		if (!(Math.abs(change) > 1e-15)) break;

		const next = Math.max(0, c + (nowMiss * (c - last)) / change);

		last = c;

		lastMiss = nowMiss;

		c = next;
	}

	return c;
}
/** Largest chroma the gamut can show at lightness L and hue h (degrees). */
export function maxChroma(L: number, h: number, gamut: Gamut = "srgb"): number {
	return squeezed(mostOpen(L, h, gamut));
}

const HALF_DEGREE = RAD / 2;

/** The nearest color the gamut can show with the same lightness, so contrast does not change. Mostly this takes chroma away. The
 *  hue moves half as far as the closest match by deltaE() would ask for, which tracks the original better than keeping either
 *  hue or closeness alone. L is clamped to 0..1; colors inside the gamut come back unchanged. */
export function gamutMap(color: Color, gamut?: Gamut): Vec3;

export function gamutMap<T extends Vec3Out>(
	color: Color,

	gamut: Gamut | undefined,

	out: T,
): T;

export function gamutMap(
	color: Color,

	gamut: Gamut | undefined,

	out: Vec3Out | undefined,
): Vec3Out;

export function gamutMap(
	color: Color,

	gamut: Gamut | number = "srgb",

	out?: Vec3Out,
): Vec3Out {
	if (typeof gamut === "number") return gamutMap(color);

	const lab = asLab(color),
		L = clamp(lab[0], 0, 1),
		a = lab[1],
		b = lab[2];

	out = target(out);

	out[0] = L;

	out[1] = a;

	out[2] = b;

	if (inGamut(out, gamut)) return out;

	const C = Math.sqrt(a * a + b * b),
		open = opened(C),
		cosWanted = a / C,
		sinWanted = b / C,
		slice = gamutSlice(L, gamutOf(gamut));

	const turnTo = (by: number): Vec3Out => {
		// the most the gamut can show in a direction `by` away from the wanted one
		const c = Math.cos(by),
			s = Math.sin(by),
			cos = cosWanted * c - sinWanted * s,
			sin = sinWanted * c + cosWanted * s;

		const most = squeezed(Math.min(open, firstExit(slice, cos, sin)));

		out[1] = most * cos;

		out[2] = most * sin;

		return out;
	};

	const wanted: Vec3 = [L, a, b],
		distance = (turn: number): number =>
			rankedDifference(wanted, turnTo(turn * HALF_DEGREE));

	// Find the turn with the smallest distance, to half a degree. Walk in steps of 8 degrees until neither side is closer, then go to the
	// tip of the parabola through the three and on in steps of 2 degrees, then of half a degree. Going to half a degree at once would now
	// and then stop in a dip beside the best turn. After a step to one side, the distance on the other is known already.
	let turn = 0,
		here = distance(0),
		step = 16,
		left = distance(-step),
		right = distance(step);

	for (let i = 0; i < 200; i++) {
		if (right < here && right <= left) {
			turn += step;

			left = here;

			here = right;

			right = distance(turn + step);
		} else if (left < here) {
			turn -= step;

			right = here;

			here = left;

			left = distance(turn - step);
		} else {
			const bend = right + left - 2 * here,
				tip = bend > 1e-12 ? (step * (left - right)) / (2 * bend) : 0;

			if (step === 1) {
				turn += tip;

				break;
			}

			const jump = Math.round(tip);

			step = step > 4 ? 4 : 1;

			if (jump) here = distance((turn += jump));

			left = distance(turn - step);

			right = distance(turn + step);
		}
	}

	return turnTo((turn / 2) * HALF_DEGREE);
}

/** A color -> [L, S, h]: S is chroma as a share (0..1) of the most the gamut can show at that lightness and hue. */
export function labToLsh(color: Color, gamut?: Gamut): Vec3;

export function labToLsh<T extends Vec3Out>(
	color: Color,

	gamut: Gamut | undefined,

	out: T,
): T;

export function labToLsh(
	color: Color,

	gamut: Gamut | undefined,

	out: Vec3Out | undefined,
): Vec3Out;

export function labToLsh(
	color: Color,

	gamut: Gamut | number = "srgb",

	out?: Vec3Out,
): Vec3Out {
	if (typeof gamut === "number") return labToLsh(color);

	const lch = labToLch(color, out),
		most = lch[1]! > 1e-9 ? maxChroma(lch[0]!, lch[2]!, gamut) : 0;

	lch[1] = most > 0 ? lch[1]! / most : 0;

	return lch;
}
/** [L, S, h] -> [L, a, b]. Every L and S in 0..1 with any hue is a color the gamut can show, so sliders have no dead ends. */
export function lshToLab(lsh: Vec3Like, gamut?: Gamut): Vec3;

export function lshToLab<T extends Vec3Out>(
	lsh: Vec3Like,

	gamut: Gamut | undefined,

	out: T,
): T;

export function lshToLab(
	lsh: Vec3Like,

	gamut: Gamut | undefined,

	out: Vec3Out | undefined,
): Vec3Out;

export function lshToLab(
	lsh: Vec3Like,

	gamut: Gamut | number = "srgb",

	out?: Vec3Out,
): Vec3Out {
	if (typeof gamut === "number") return lshToLab(lsh);

	return lchToLab(
		[lsh[0]!, lsh[1]! * maxChroma(lsh[0]!, lsh[2]!, gamut), lsh[2]!],

		out,
	);
}

// ---------------------------------------------------------------------------------------- random colors
/** Repeatable stand-in for Math.random (the generator mulberry32). */
export function seededRandom(seed: number): RandomSource {
	let state = seed >>> 0;

	return () => {
		state = (state + 0x6d2b79f5) | 0;

		let t = Math.imul(state ^ (state >>> 15), 1 | state);

		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

		return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
	};
}
/** A limit given as one number or as [from, to]. */
const range = (limit: RangeLimit): Vec2 =>
	typeof limit === "number" ? [limit, limit] : [limit[0], limit[1]];

const lightnessRange = (limit: RangeLimit): Vec2 => {
	const [low, high] = range(limit);

	return [clamp(low, 0, 1), clamp(high, 0, 1)];
};

const PICK_K = 2.5; // picks are even in log(1 + PICK_K·c) of the open chroma c: then CAM16-UCS, CIEDE2000 and OSA-UCS all rate them as even as possible

const evenRadius = (c: number): number => Math.log1p(PICK_K * c);

// Largest open chroma of a gamut in each of 100 bands of lightness, made on first use. At any lightness it lies on an edge of the RGB cube.
interface BandChroma {
	bands: Float64Array;

	reach: Float64Array;

	reachVivid: Float64Array;
}

const BAND_CHROMA: Partial<Record<Gamut, BandChroma>> = {};

function bandChroma(gamut: Gamut): BandChroma {
	if (BAND_CHROMA[gamut]) return BAND_CHROMA[gamut]!;

	const { to } = gamutOf(gamut),
		most = new Float64Array(100),
		rgb: Vec3 = [0, 0, 0],
		lab: Vec3 = [0, 0, 0];

	for (let axis = 0; axis < 3; axis++)
		for (let corner = 0; corner < 4; corner++)
			for (let i = 0; i <= 1000; i++) {
				rgb[axis] = (i / 1000) ** 3;

				rgb[(axis + 1) % 3] = corner & 1;

				rgb[(axis + 2) % 3] = corner >> 1;

				encodeColor(to, rgb, lab);

				const band = bandOf(lab[0]),
					c =
						1.01 *
						opened(Math.sqrt(lab[1] * lab[1] + lab[2] * lab[2]));

				for (
					let k = Math.max(0, band - 1);
					k <= Math.min(99, band + 1);
					k++
				)
					most[k] = Math.max(most[k]!, c); // a little too much is safe
			}

	return (BAND_CHROMA[gamut] = {
		bands: most,
		reach: most.map((C) => evenRadius(C) ** 2),
		reachVivid: most.map((C) => C * C),
	});
}

const bandOf = (L: number): number => clamp(Math.floor(L * 100), 0, 99);

/** A random color, every perceptibly different color of the gamut being about equally likely. Returns [L, a, b].
 *  Limits, each a [from, to] pair or one fixed number: L in 0..1, C (chroma), h (hue in degrees; [330, 30] runs through 0).
 *  vivid: true spreads picks evenly before strong chroma is squeezed, which gives more saturated colors.
 *  random: the source of random numbers, for example seededRandom(1). Throws if no color meets the limits. */
export function randomColor(limits?: RandomColorLimits): Vec3;

export function randomColor<T extends Vec3Out>(
	limits: RandomColorLimits | undefined,

	out: T,
): T;

export function randomColor(
	limits: RandomColorLimits | undefined,

	out: Vec3Out | undefined,
): Vec3Out;

export function randomColor(
	limits?: RandomColorLimits,

	out?: Vec3Out,
): Vec3Out {
	return colorPicker(limits)(out);
}
/** randomColor() for many colors with the same limits: the limits are worked out once. */
function colorPicker({
	L = [0, 1],
	C = [0, Infinity],
	h = [0, 360],
	gamut = "srgb",
	vivid = false,
	random = Math.random,
}: RandomColorLimits = {}): (out?: Vec3Out) => Vec3Out {
	const [L0, L1] = lightnessRange(L),
		[C0, C1] = range(C).map(opened) as Vec2,
		[h0, h1] = range(h);

	const arc = h1 < h0 ? ((h1 - h0) % 360) + 360 : Math.min(360, h1 - h0);

	if (L0 === L1 && (L0 === 0 || L0 === 1) && C0 <= 0) {
		// black or white: no volume to pick from
		return (out) => Object.assign(target(out), [L0, 0, 0]);
	}
	// from here on, chroma is open
	const radius = (c: number): number => (vivid ? c : evenRadius(c)),
		chromaOf = (r: number): number => (vivid ? r : Math.expm1(r) / PICK_K);

	const { bands, [vivid ? "reachVivid" : "reach"]: reach } =
		bandChroma(gamut);

	let most = 0;

	for (let k = bandOf(L0); k <= bandOf(L1); k++)
		most = Math.max(most, bands[k]!);

	most = Math.min(most, C1);

	const inner = radius(C0) ** 2,
		outer = radius(most) ** 2;

	// Try in a ring around the gray axis that holds the gamut, until a color lands inside. The square root makes the ring evenly filled.
	const tries = C0 <= most && L0 <= L1 ? 100000 : 0;

	return (out?: Vec3Out): Vec3Out => {
		out = target(out);

		for (let i = 0; i < tries; i++) {
			const share = inner + random() * (outer - inner),
				hue = (h0 + random() * arc) * RAD,
				lightness = L0 + random() * (L1 - L0);

			if (share > reach[bandOf(lightness)]!) continue; // more chroma than this lightness has in any hue: a third of the misses

			const c = chromaOf(Math.sqrt(share)),
				angle = arc < 360 ? planeAngle(lightness, c, hue) : hue,
				C = squeezed(c);

			out[0] = lightness;

			out[1] = C * Math.cos(angle);

			out[2] = C * Math.sin(angle);

			if (inGamut(out, gamut, 0)) return out;
		}

		throw new RangeError(
			"Evenlab: no color of the gamut meets these limits",
		);
	};
}

/** The color as people with full, red-blind and green-blind vision see it, or only the first of these. */
const views = (lab: Vec3Like, colorBlind: boolean): Vec3[] => {
	const seen = lab as Vec3;

	return colorBlind
		? [
				seen,
				simulateColorBlindness(seen, "protan"),
				simulateColorBlindness(seen, "deutan"),
			]
		: [seen];
};

/** n random colors that keep their distance from each other and from the colors in `avoid`.
 *  colorBlind: true also keeps them apart as people with red or green color blindness see them.
 *  Takes the limits of randomColor() too. Earlier colors stay the same if you ask for more with the same seed. */
export function spreadColors(
	n: number,

	{ avoid = [], colorBlind = false, ...limits }: SpreadColorsOptions = {},
): Vec3[] {
	const difference = limits.vivid ? openDistance : rankedDifference;

	const taken: Vec3[][] = avoid.map((color) =>
			views(asLab(color), colorBlind),
		),
		colors: Vec3[] = [],
		pick = colorPicker(limits);

	/** Distance to the closest color taken, in the view where it is smallest. Stops early once that is below `enough`. */
	const roomFor = (candidate: Vec3[], enough: number): number => {
		let room = Infinity;

		for (let i = 0; i < taken.length && room > enough; i++) {
			for (let v = 0; v < candidate.length; v++)
				room = Math.min(room, difference(candidate[v]!, taken[i]![v]!));
		}

		return room;
	};

	while (colors.length < n) {
		const tries = taken.length ? 20 + 10 * taken.length : 1;

		let best: Vec3[] | null = null,
			bestRoom = -1;

		for (let k = 0; k < tries; k++) {
			const candidate = views(pick(), colorBlind),
				room = roomFor(candidate, bestRoom);

			if (room > bestRoom) {
				bestRoom = room;

				best = candidate;
			}
		}

		taken.push(best!);

		colors.push(best![0]!);
	}

	return colors;
}

const NEAR_GRAY = squeezed(0.06); // the colorful part of a palette starts at this chroma
/** How many of n palette colors are black, gray or white: the share asked for, but some even in a small palette. */
function neutralCount(n: number, share: number, [C0, C1]: Vec2): number {
	if (C0 > 0) return 0;

	if (C1 < NEAR_GRAY) return n;

	if (n <= 2 || !(share > 0)) return 0;

	return Math.min(
		n,

		Math.max(Math.round(n * share), Math.min(3, Math.round(n / 4))),
	);
}
/** Drops the most crowded of the points, one after another, until `keep` are left; the first `fixed` points always stay. Points are
 *  labToUniform() arrays. Returns which of the others are left. */
function leastCrowded(points: Vec3[], fixed: number, keep: number): number[] {
	let count = points.length;

	const x = Float64Array.from(points, (p) => p[0]),
		y = Float64Array.from(points, (p) => p[1]),
		z = Float64Array.from(points, (p) => p[2]);

	const crowd = new Float64Array(count),
		left = Int32Array.from(points, (_, i) => i);

	/** Adds what point i does to the points from `first` up to `end`, times `sign`. Returns the sum. */
	const push = (
		i: number,

		first: number,

		end: number,

		sign: number,
	): number => {
		const xi = x[i]!,
			yi = y[i]!,
			zi = z[i]!;

		let sum = 0;

		for (let j = first; j < end; j++) {
			const dx = xi - x[j]!,
				dy = yi - y[j]!,
				dz = zi - z[j]!,
				near = 1 / (dx * dx + dy * dy + dz * dz + 1),
				near2 = near * near;

			const crowding = near2 * near2;

			crowd[j] = crowd[j]! + sign * crowding;

			sum += crowding;
		}

		return sum;
	};

	for (let i = fixed; i < count; i++) crowd[i] = push(i, 0, i, 1);

	for (; count - fixed > keep; count--) {
		let worst = fixed;

		for (let i = fixed; i < count; i++)
			if (crowd[i]! > crowd[worst]!) worst = i;

		push(worst, fixed, count, -1);

		for (const list of [x, y, z, crowd, left])
			list.copyWithin(worst, worst + 1, count); // close the gap
	}

	return [...left.subarray(fixed, count)];
}
/** n random colors that together show the whole range of the gamut: black, grays and white, then colors of every hue, from pale to
 *  vivid and from dark to light, each standing for about the same share of all colors. Neutrals come first, dark to light, then the
 *  others in order of hue. neutral: the share of black, grays and white (0.15, but at least three of them from ten colors on; 0 for
 *  none). Takes the limits of randomColor() too. */
export function randomPalette(
	n: number,

	{
		neutral = 0.15,
		L = [0, 1],
		C = [0, Infinity],
		random = Math.random,
		...limits
	}: RandomPaletteOptions = {},
): Vec3[] {
	const [L0, L1] = lightnessRange(L),
		[C0, C1] = range(C),
		neutrals = neutralCount(n, neutral, [C0, C1]);

	const colors: Vec3[] = Array.from({ length: neutrals }, (_, i): Vec3 => {
		// evenly spaced from the darkest to the lightest, shifted at random; the ends often land on pure black or white
		const shift = random() - 0.5,
			at =
				neutrals > 1
					? (i + 0.5 * shift) / (neutrals - 1)
					: 0.5 + 1.5 * shift;

		return [L0 + (L1 - L0) * clamp(at, 0, 1), 0, 0];
	});

	const rest = n - neutrals;

	if (rest <= 0) return colors;

	const pool = [...colors],
		draws = rest * clamp(Math.ceil(1200 / n), 6, 40);

	const pick = colorPicker({
		L: [L0, L1],
		C: [Math.max(C0, Math.min(NEAR_GRAY, C1)), C1],
		...limits,
		random,
	});

	for (let i = 0; i < draws; i++) pool.push(pick() as Vec3);

	const kept = leastCrowded(
		pool.map((c) => labToUniform(c)),

		neutrals,

		rest,
	).map((i) => pool[i]!);

	const turn = new Map<Vec3, number>(
		kept.map(
			(c) =>
				[c, (Math.atan2(c[2], c[1]) + 2 * Math.PI) % (2 * Math.PI)] as [
					Vec3,

					number,
				],
		),
	);

	return [...colors, ...kept.sort((p, q) => turn.get(p)! - turn.get(q)!)];
}

// ---------------------------------------------------------------------------------------- chart colors
// The inner loops of mostDistinct(), each a function of its own so that engines optimize it well.
/** Lowers room[i] to the distance between candidate i and the one that `gap` belongs to. Returns the candidate with the most room left. */
function takeRoom(room: Float32Array, gap: FloatArray): number {
	let top = 0,
		most = -1;

	for (let i = 0; i < room.length; i++) {
		const distance = gap[i]!,
			own = room[i]! < distance ? room[i]! : distance;

		room[i] = own;

		if (own > most) {
			most = own;

			top = i;
		}
	}

	return top;
}
/** Keeps those of the first `count` entries of `list` whose distance is above `limit`. Returns how many. Free of branches that depend on
 *  the distances: processors cannot guess those, and a wrong guess costs more than the rest of the loop. */
function keepFarther(
	list: Int32Array,

	count: number,

	gap: FloatArray,

	limit: number,
): number {
	let kept = 0;

	for (let k = 0; k < count; k++) {
		const i = list[k]!;

		list[kept] = i;

		kept += +(gap[i]! > limit);
	}

	return kept;
}
/** The candidate with the most room when only the picks behind `gaps` are there, if it has more than `least`; else -1. */
function roomiest(
	gaps: FloatArray[],

	free: Float32Array,

	least: number,

	list: Int32Array,
): number {
	let top = -1,
		limit = least + 1e-4,
		count = free.length;

	for (let i = 0; i < count; i++) list[i] = i;

	count = keepFarther(list, count, free, limit);

	for (let j = 0; j < gaps.length && count; j++)
		count = keepFarther(list, count, gaps[j]!, limit);

	for (let k = 0; k < count; k++) {
		const i = list[k]!;

		let own = free[i]!;

		for (let j = 0; j < gaps.length; j++)
			if (gaps[j]![i]! < own) own = gaps[j]![i]!;

		if (own > limit) {
			top = i;

			limit = own + 1e-4;
		}
	}

	return top;
}
/** Distance from candidate i to the closest of the picks, leaving out pick k, and of the fixed colors. */
function roomOf(
	i: number,

	picks: number[],

	k: number,

	gapsOf: (i: number) => FloatArray,

	free: Float32Array,
): number {
	const gap = gapsOf(i);

	let own = free[i]!;

	for (let j = 0; j < picks.length; j++)
		if (j !== k && gap[picks[j]!]! < own) own = gap[picks[j]!]!;

	return own;
}
/** Picks n of the candidates so that the closest two, or a candidate and its closest fixed color, are as far apart as possible.
 *  gapsOf(i) gives the distances from candidate i to all candidates, free[i] is its distance to the closest fixed color. */
function mostDistinct(
	n: number,

	gapsOf: (i: number) => FloatArray,

	free: Float32Array,
): number[] {
	const count = free.length,
		room = new Float32Array(count),
		list = new Int32Array(count);

	let best: number[] = [],
		bestRoom = -1;

	for (let start = 0; start < 60; start++) {
		// begin somewhere and always add the candidate with the most room
		const picks = [Math.floor((start * count) / 60)];

		room.set(free);

		while (picks.length < n)
			picks.push(takeRoom(room, gapsOf(picks[picks.length - 1]!)));

		// then keep moving whichever of the tightest picks can gain most
		let rooms = picks.map((i, k) => roomOf(i, picks, k, gapsOf, free)),
			tightest = Math.min(...rooms);

		for (let round = 0; round < 60; round++) {
			let move = -1,
				to = -1,
				gain = tightest;

			for (let k = 0; k < n; k++)
				if (rooms[k]! <= tightest + 1e-6) {
					const place = roomiest(
						picks.filter((_, j) => j !== k).map(gapsOf),

						free,

						gain,

						list,
					);

					if (place >= 0) {
						gain = roomOf(place, picks, k, gapsOf, free);

						to = place;

						move = k;
					}
				}

			if (move < 0) break;

			picks[move] = to;

			rooms = picks.map((i, k) => roomOf(i, picks, k, gapsOf, free));

			tightest = Math.min(...rooms);
		}

		if (tightest > bestRoom) {
			bestRoom = tightest;

			best = picks;
		}
	}

	return best;
}
/** Puts the picks in order: the two furthest apart, then always the one furthest from those before it. */
function mostDistinctFirst(
	picks: number[],

	gapsOf: (i: number) => FloatArray,

	free: ArrayLike<number>,
): number[] {
	if (picks.length < 2) return picks;

	let pair: number[] = [],
		widest = -1;

	for (const i of picks)
		for (const j of picks) {
			if (i === j) break;

			const gap = gapsOf(i)[j]!;

			if (gap > widest) {
				widest = gap;

				pair = [i, j];
			}
		}

	const order = pair,
		left = picks.filter((i) => !pair.includes(i));

	const room = (i: number): number =>
		order.reduce((r, j) => Math.min(r, gapsOf(i)[j]!), free[i]!);

	while (left.length) {
		const next = left.reduce((top, i) => (room(i) > room(top) ? i : top));

		order.push(next);

		left.splice(left.indexOf(next), 1);
	}

	return order;
}
/** labToUniform() of the colors as each kind of vision sees them, nine numbers per color. Without `colorBlind` they are three times the same. */
function seenPoints(colors: Vec3Like[], colorBlind: boolean): Float64Array {
	const points = new Float64Array(9 * colors.length);

	colors.forEach((color, i) => {
		const seen = views(color, colorBlind);

		for (let v = 0; v < 3; v++)
			points.set(labToUniform(seen[v] ?? color), 9 * i + 3 * v);
	});

	return points;
}
/** Distances from color i of `p` to the first colors of `q`, as many as fit in `gap`, each in the view where it is smallest. Full color
 *  vision asks for `fullVision` times as much as the color-blind views; without that, reds and pinks go missing. */
function distancesFrom<G extends FloatArray>(
	p: Float64Array,

	i: number,

	q: Float64Array,

	gap: G,

	fullVision: number,
): G {
	const at = 9 * i,
		a = p[at]!,
		b = p[at + 1]!,
		c = p[at + 2]!,
		d = p[at + 3]!,
		e = p[at + 4]!,
		f = p[at + 5]!,
		g = p[at + 6]!,
		h = p[at + 7]!,
		k = p[at + 8]!;

	for (let j = 0, m = 0; j < gap.length; j++, m += 9) {
		const x0 = a - q[m]!,
			y0 = b - q[m + 1]!,
			z0 = c - q[m + 2]!,
			x1 = d - q[m + 3]!,
			y1 = e - q[m + 4]!,
			z1 = f - q[m + 5]!;

		const x2 = g - q[m + 6]!,
			y2 = h - q[m + 7]!,
			z2 = k - q[m + 8]!,
			d1 = x1 * x1 + y1 * y1 + z1 * z1,
			d2 = x2 * x2 + y2 * y2 + z2 * z2;

		gap[j] = Math.min(
			Math.sqrt(x0 * x0 + y0 * y0 + z0 * z0) / fullVision,

			Math.sqrt(Math.min(d1, d2)),
		);
	}

	return gap;
}

const PULL_ROUNDS = 160,
	PULL_TRIES = 40;

/** Moves the colors of a chart, one of the tightest at a time, to better places close by, until the closest ones are as far apart as they get.
 *  The candidates of chartColors() are only a sample, so the best places lie between them. allowed() says whether a color meets the limits.
 *  roomAt(p, i, q, skip) is the distance from point i of p to the closest point of q but `skip`, or to the closest fixed color. */
function pullApart(
	colors: Vec3[],

	[L0, L1]: Vec2,

	[C0, C1]: Vec2,

	allowed: (color: Vec3Like) => boolean,

	pointsOf: (colors: Vec3Like[]) => Float64Array,

	roomAt: (
		p: Float64Array,

		i: number,

		q: Float64Array,

		skip: number,
	) => number,
): Vec3[] {
	const random = seededRandom(8),
		n = colors.length,
		tries: Vec3[] = Array.from(
			{ length: PULL_TRIES },

			(): Vec3 => [0, 0, 0],
		);

	colors = colors.map((c): Vec3 => [...c]);

	const points = pointsOf(colors);

	for (let round = 0; round < PULL_ROUNDS; round++) {
		const rooms = colors.map((_, i) => roomAt(points, i, points, i));

		const i = colors.map((_, k) => k).sort((p, q) => rooms[p]! - rooms[q]!)[
			round % Math.min(4, n)
		]!;

		const reach = 0.12 * Math.pow(0.97, round); // smaller and smaller moves

		for (const lab of tries) {
			for (let k = 0; k < 3; k++)
				lab[k] = colors[i]![k]! + reach * (2 * random() - 1);

			const C = Math.sqrt(lab[1] * lab[1] + lab[2] * lab[2]),
				fit = clamp(C, C0, C1) / Math.max(C, 1e-9);

			lab[0] = clamp(lab[0], L0, L1);

			lab[1] *= fit;

			lab[2] *= fit;
		}

		const places = pointsOf(tries);

		let best = -1,
			most = rooms[i]! + 1e-4;

		for (let k = 0; k < PULL_TRIES; k++) {
			const room = roomAt(places, k, points, i);

			if (room > most && allowed(tries[k]!)) {
				most = room;

				best = k;
			}
		}

		if (best < 0) continue;

		colors[i] = [...tries[best]!];

		points.set(places.subarray(9 * best, 9 * best + 9), 9 * i);
	}

	return colors;
}
/** The colors of a chart with n groups: as different from each other as they can be, also for people with red or green color
 *  blindness, the first few most of all. Always the same for the same input. Takes a few hundredths of a second.
 *  on: the background; every color then has a contrast of at least `contrast` (3) with it. avoid: colors already in use.
 *  L, C: how light and how vivid they may be. The default for C, 0.17 to 0.34, is calm enough for large areas; a wider L, such as [0.2, 0.95], keeps the colors
 *  a little further apart. */
export function chartColors(
	n: number,

	{
		on,
		contrast: least = 3,
		avoid = [],
		colorBlind = true,
		L,
		C = [squeezed(0.16), squeezed(0.44)],
		...limits
	}: ChartColorsOptions = {},
): Vec3[] {
	if (!(n > 0)) return [];

	const background: Vec3 | null = on === undefined ? null : asLab(on),
		random = seededRandom(7),
		candidates: Vec3[] = [];

	const readable = (c: Vec3Like): boolean =>
		!background || contrast(c[0]!, background[0]) >= 1.02 * least; // rounding to 8 bits can cost a little

	L = lightnessRange(L ?? (background ? [0.2, 0.95] : [0.3, 0.86]));

	C = range(C);

	const pick = colorPicker({ L, C, ...limits, random });

	for (let i = 0; i < 20000 && candidates.length < 800; i++) {
		const color = pick();

		if (readable(color)) candidates.push(color as Vec3);
	}

	if (candidates.length < n)
		throw new RangeError("Evenlab: too few colors meet these limits");

	const points = seenPoints(candidates, colorBlind),
		fixed = [...avoid.map(asLab), ...(background ? [background] : [])];

	const fixedPoints = seenPoints(fixed, colorBlind),
		fullVision = colorBlind ? 1.6 : 1;

	const rows: Float32Array[] = []; // worked out when asked for: most candidates are never picked

	const gapsOf = (i: number): Float32Array =>
		(rows[i] ??= distancesFrom(
			points,

			i,

			points,

			new Float32Array(candidates.length),

			fullVision,
		));

	const free = Float32Array.from(candidates, (_, i) =>
		Math.min(
			...distancesFrom(
				points,

				i,

				fixedPoints,

				new Float32Array(fixed.length),

				fullVision,
			),
		),
	);

	const picks = mostDistinct(n, gapsOf, free).map((i) => candidates[i]!);

	// From the best of the candidates to the best there is
	const { h = [0, 360], gamut = "srgb" } = limits,
		inHues = hueCheck(h);

	const allowed = (c: Vec3Like): boolean =>
		inGamut(c, gamut, 0) && readable(c) && inHues(c);

	const pointsOf = (list: Vec3Like[]): Float64Array =>
			seenPoints(list, colorBlind),
		one = new Float64Array(1);

	const roomTo = (
		p: Float64Array,

		i: number,

		q: Float64Array,

		count: number,

		skip: number,
	): number => {
		let room = Infinity;

		for (let j = 0; j < count; j++)
			if (j !== skip)
				room = Math.min(
					room,

					distancesFrom(p, i, q.subarray(9 * j), one, fullVision)[0]!,
				);

		return room;
	};

	const roomAt = (
		p: Float64Array,

		i: number,

		q: Float64Array,

		skip: number,
	): number =>
		Math.min(
			roomTo(p, i, q, n, skip),

			roomTo(p, i, fixedPoints, fixed.length, -1),
		);

	const colors = pullApart(
			picks,

			L as Vec2,

			C as Vec2,

			allowed,

			pointsOf,

			roomAt,
		),
		points2 = pointsOf(colors);

	const gaps2 = colors.map((_, i) =>
		distancesFrom(points2, i, points2, new Float64Array(n), fullVision),
	);

	const free2 = colors.map((_, i) =>
		roomTo(points2, i, fixedPoints, fixed.length, -1),
	);

	return mostDistinctFirst(
		colors.map((_, i) => i),

		(i) => gaps2[i]!,

		free2,
	).map((i) => colors[i]!);
}
/** Whether a color has one of the hues `limit` allows, given as in randomColor(). */
function hueCheck(limit: RangeLimit): (color: Color) => boolean {
	const [h0, h1] = range(limit),
		arc = h1 < h0 ? ((h1 - h0) % 360) + 360 : h1 - h0;

	if (arc >= 360) return () => true;

	return (color) =>
		(((labToLch(color)[2] - h0) % 360) + 360) % 360 <= arc + 1e-9;
}

// Machado, Oliveira & Fernandes (2009), severity 1, applied to linear sRGB
const COLOR_BLINDNESS: Partial<Record<ColorBlindness, Matrix3>> = {
	protan: [
		[0.152286, 1.052583, -0.204868],
		[0.114503, 0.786281, 0.099216],
		[-0.003882, -0.048116, 1.051998],
	],

	deutan: [
		[0.367322, 0.860646, -0.227968],
		[0.280085, 0.672501, 0.047413],
		[-0.01182, 0.04294, 0.968881],
	],

	tritan: [
		[1.255528, -0.076749, -0.178779],
		[-0.078411, 0.930809, 0.147602],
		[0.004733, 0.691367, 0.3039],
	],
};

/** The color as it looks with full red ('protan'), green ('deutan') or blue ('tritan') color blindness. */
export function simulateColorBlindness(
	color: Color,

	type?: ColorBlindness,
): Vec3;

export function simulateColorBlindness<T extends Vec3Out>(
	color: Color,

	type: ColorBlindness | undefined,

	out: T,
): T;

export function simulateColorBlindness(
	color: Color,

	type: ColorBlindness | undefined,

	out: Vec3Out | undefined,
): Vec3Out;

export function simulateColorBlindness(
	color: Color,

	type: ColorBlindness | number = "deutan",

	out?: Vec3Out,
): Vec3Out {
	if (typeof type === "number") return simulateColorBlindness(color);

	const matrix = COLOR_BLINDNESS[type];

	if (!matrix)
		throw new RangeError(
			`Evenlab: unknown type '${type}' (use 'protan', 'deutan' or 'tritan')`,
		);

	const seen = times(matrix, evenlabToLinearSrgb(color));

	return linearSrgbToEvenlab(
		seen.map((v) => clamp(v, 0, 1)),

		out,
	);
}

// ---------------------------------------------------------------------------------------- shades
/** The usual lightness levels of shades(). Any two levels at least 0.51 apart have a WCAG contrast of 4.5 or more, whatever the hue. */
export const SHADE_LEVELS: readonly number[] = [
	0.97, 0.94, 0.87, 0.78, 0.68, 0.58, 0.48, 0.39, 0.3, 0.22, 0.13,
];

const LEVEL_REACH = 4; // so many levels away, a level no longer moves along
/** The usual levels, moved so that `own` is one of them. Returns [levels, index of own].
 *  The closest level moves to `own` and takes its neighbors along, less and less, so that no two get crowded. It is the next closest
 *  if that would break a promise: white on 600, black on 500, and 700 on 100, 800 on 200, 900 on 300, 950 on 400. */
function levelsWith(own: number): [number[], number] {
	const readable = (levels: number[]): boolean => {
		const pairs: [number, number][] = [
			[1, levels[6]!],
			[levels[5]!, 0],
			...[1, 2, 3, 4].map(
				(i) => [levels[i]!, levels[i + 6]!] as [number, number],
			),
		];

		return pairs.every(([light, dark]) => contrast(light, dark) >= 4.55); // 4.5, with room for rounding to 8 bits
	};

	const closest = SHADE_LEVELS.map((_, k) => k).sort(
		(i, j) =>
			Math.abs(own - SHADE_LEVELS[i]!) - Math.abs(own - SHADE_LEVELS[j]!),
	);

	for (const k of closest) {
		const levels = SHADE_LEVELS.map((L, i) =>
			i === k
				? own
				: L +
					(own - SHADE_LEVELS[k]!) *
						Math.max(0, 1 - Math.abs(i - k) / LEVEL_REACH),
		);

		if (readable(levels)) return [levels, k];
	}

	throw new RangeError("Evenlab: no levels for this lightness"); // cannot happen for a lightness in 0..1
}
/** Eleven shades of a color, light to dark (50, 100, 200 … 900, 950), keeping its hue and, where the gamut allows, its chroma. Returns
 *  [L, a, b] arrays. The color itself is one of them, exactly; the levels near it move a little to make room. White is readable (4.5) on
 *  600 and darker, black on 500 and lighter, and 700 on 100. shadeIndex() tells which one is the color itself.
 *  levels: your own lightness levels instead, used as they are. shades(color, [...SHADE_LEVELS]) gives every color the same levels. */
export function shades(
	color: Color,

	levels?: readonly number[] | number,

	gamut?: Gamut,
): Vec3[];

export function shades(
	color: Color,

	levels: readonly number[] | number = SHADE_LEVELS,

	gamut: Gamut = "srgb",
): Vec3[] {
	if (typeof levels === "number") return shades(color);

	const own = gamutMap(color, gamut),
		[ownL, ownC, h] = labToLch(own),
		c = opened(ownC);

	const share = ownC < 1e-6 ? 0 : Math.min(1, c / mostOpen(ownL, h, gamut)); // of the most the gamut can show

	const [wanted, ownIndex] =
		levels === SHADE_LEVELS
			? levelsWith(ownL)
			: ([levels, -1] as [readonly number[], number]);

	return wanted.map((L, i): Vec3 => {
		if (i === ownIndex) return [...own] as Vec3;

		if (share === 0) return [L, 0, 0];

		return gamutMap(
			lchToLab([
				L,

				squeezed(Math.min(c, share * mostOpen(L, h, gamut))),

				h,
			]),

			gamut,
		);
	});
}
/** Where the color itself is among its shades(): 0 for 50, 6 for 600, 10 for 950. */
export const shadeIndex = (color: Color): number =>
	levelsWith(gamutMap(color)[0])[1];

/** Lightness of the gray that looks as bright as the color. Most vivid colors look brighter than their L (the Helmholtz–Kohlrausch
 *  effect), above all red, purple and blue; yellow looks a little darker. No color of a screen comes out above white. Fitted to the
 *  lightness people gave to colors in 54 conditions; the most vivid screen colors lean on a published model. */
export function perceivedBrightness(color: Color): number {
	const [L, a, b] = asLab(color),
		C = Math.sqrt(a * a + b * b),
		k = BRIGHTNESS;

	return (
		L +
		(k.C * C +
			k.a * a +
			k.b * b +
			(k.hue * (a * a - b * b)) / Math.max(C, 1e-12)) *
			opening(C)
	);
}

// ---------------------------------------------------------------------------------------- blending
/** Blend; t = 0 gives p, t = 1 gives q. A straight line in [L, a, b]. */
export function mix(p: Color, q: Color, t: number): Vec3;

export function mix<T extends Vec3Out>(
	p: Color,

	q: Color,

	t: number,

	out: T,
): T;

export function mix(
	p: Color,

	q: Color,

	t: number,

	out: Vec3Out | undefined,
): Vec3Out;

export function mix(p: Color, q: Color, t: number, out?: Vec3Out): Vec3Out {
	const first = asLab(p),
		second = asLab(q);

	const u = 1 - t,
		L = u * first[0] + t * second[0],
		a = u * first[1] + t * second[1],
		b = u * first[2] + t * second[2];

	out = target(out);

	out[0] = L;

	out[1] = a;

	out[2] = b;

	return out;
}
/** The way from p to q through the hues between them, at full chroma. A gray end takes the hue of the other. */
function arcBetween(p: Color, q: Color): (t: number) => Vec3 {
	const [L0, C0, hueP] = labToLch(p),
		[L1, C1, hueQ] = labToLch(q),
		grayP = C0 < 1e-6,
		grayQ = C1 < 1e-6;

	const start = grayP ? hueQ : hueP,
		turn = grayP || grayQ ? 0 : ((hueQ - hueP + 540) % 360) - 180; // the shorter way around

	return (t: number): Vec3 =>
		lchToLab([L0 + (L1 - L0) * t, C0 + (C1 - C0) * t, start + turn * t]);
}
/** The way from p to q as a function of t. vivid: 0 is straight, 1 goes around, a number between is a bend between the two. */
function pathBetween(p: Color, q: Color, vivid: number): (t: number) => Vec3 {
	if (!vivid) return (t: number): Vec3 => mix(p, q, t);

	const arc = arcBetween(p, q);

	return vivid >= 1
		? arc
		: (t: number): Vec3 => mix(mix(p, q, t), arc(t), vivid);
}

const PATH_STEPS = 64; // steps measured on the way from one color to the next
/** Evens out a way of several parts. colorAt(k, t) is the color at t in part k; the result takes t in 0..1 over all parts, and equal steps
 *  in it are equally large by difference(). pin: every part gets the same share of t. */
function evenly<C>(
	parts: number,

	colorAt: (k: number, t: number) => C,

	difference: (p: C, q: C) => number,

	pin: boolean,
): (t: number) => C {
	// way[i]: how far one has come after i steps
	const way: number[] = [0];

	for (let k = 0; k < parts; k++) {
		const start = way[way.length - 1]!,
			walked: number[] = [];

		let length = 0,
			previous = colorAt(k, 0);

		for (let i = 1; i <= PATH_STEPS; i++) {
			const next = colorAt(k, i / PATH_STEPS);

			length += difference(previous, next);

			walked.push(length);

			previous = next;
		}
		// Two equal colors in a row have no length: spread t evenly over them, on next to no way unless they are pinned.
		const still = !(length > 1e-6),
			fraction = (i: number): number =>
				still ? (i + 1) / PATH_STEPS : walked[i]! / length;

		const share = pin ? 1 : still ? 1e-6 : length;

		for (let i = 0; i < PATH_STEPS; i++)
			way.push(start + fraction(i) * share);
	}

	return (t: number): C => {
		if (Number.isNaN(+t))
			throw new TypeError(
				`Evenlab: expected a number from 0 to 1, got ${t}`,
			);

		const wanted = clamp(t, 0, 1) * way[way.length - 1]!;

		let low = 0,
			high = way.length - 1;

		while (high - low > 1) {
			const middle = (low + high) >> 1;

			if (way[middle]! <= wanted) low = middle;
			else high = middle;
		}
		// The last steps have no length where a way ends in white, say, before it ends in t. Then this is the end.
		const step = way[high]! - way[low]!,
			position =
				(low + (step > 0 ? (wanted - way[low]!) / step : 1)) /
				PATH_STEPS;

		const k = Math.min(parts - 1, Math.floor(position));

		return colorAt(k, position - k);
	};
}
/** A smooth scale through two or more colors, as a function of t in 0..1, for charts, maps and animation: scale(['#123', '#fea'])(0.3).
 *  Equal steps in t look equally large, whatever the colors. as: what to return, toHex by default; use c => c for Evenlab arrays.
 *  pin: true keeps the given colors at equal distances in t, as the middle of a two-sided scale needs.
 *  vivid: 0 blends straight, so opposite hues meet in gray; 1 goes through the hues between them and stays colorful. */
export function scale(
	colors: readonly Color[],

	options?: ScaleOptions<(color: Vec3) => string>,
): (t: number) => string;

export function scale<As extends (color: Vec3) => unknown>(
	colors: readonly Color[],

	options: ScaleOptions<As>,
): (t: number) => ReturnType<As>;

export function scale(
	colors: readonly Color[],

	{
		pin = false,
		vivid = 0,
		gamut = "srgb",
		as = toHex,
	}: ScaleOptions<(color: Vec3) => unknown> = {},
): (t: number) => unknown {
	if (colors.length < 2)
		throw new RangeError("Evenlab: a scale needs at least two colors");

	const labs: Vec3[] = colors.map(asLab),
		parts = labs.length - 1;

	const paths = labs
		.slice(1)
		.map((next, k) => pathBetween(labs[k]!, next, vivid));

	const colorAt = (k: number, t: number): Vec3 => {
		const lab = paths[k]!(t);

		return gamutMap(lab, gamut, lab);
	};

	const along = evenly(parts, colorAt, deltaE, pin);

	return (t: number): unknown => as(along(t));
}
/** n colors from p to q in steps that look equally large. Returns [L, a, b] arrays. vivid: see scale(). */
export function gradient(
	p: Color,

	q: Color,

	n: number,

	{ vivid = 0, gamut = "srgb" }: GradientOptions = {},
): Vec3[] {
	const colorAt = scale([p, q], { vivid, gamut, as: (lab) => lab });

	return Array.from({ length: n }, (_, i) =>
		colorAt(n > 1 ? i / (n - 1) : 0),
	);
}

// ---------------------------------------------------------------------------------------- CSS
/** CSS text of a color: 'color(srgb …)', 'color(display-p3 …)', or for 'rec2020' 'color(xyz-d65 …)', because browsers
 *  disagree on the rec2020 transfer curve. Colors outside the gamut are mapped into it. */
export function toCss(color: Color, gamut?: Gamut): string;

export function toCss(color: Color, gamut: Gamut | undefined): string;

export function toCss(color: Color, gamut: Gamut | number = "srgb"): string {
	if (typeof gamut === "number") return toCss(color);

	const lab = gamutMap(color, gamut),
		text = (values: Vec3Like): string =>
			values.map((v) => +v.toFixed(5)).join(" ");

	if (gamut === "rec2020") return `color(xyz-d65 ${text(evenlabToXyz(lab))})`;

	const rgb = evenlabToLinearRgb(lab, gamut).map((v) =>
		srgbEncode(clamp(v, 0, 1)),
	);

	return `color(${gamut === "p3" ? "display-p3" : "srgb"} ${text(rgb)})`;
}
/** A see-through color [L, a, b, alpha] as it looks on black (0) or white (1). */
function seenOn(background: number, color: Vec4): Vec3 {
	const rgb = evenlabToSrgb(color).map(
		(v) => v * color[3] + background * (1 - color[3]),
	);

	return srgbToEvenlab(rgb);
}
/** deltaE() for colors with alpha: the average of what it is on black and on white. */
function deltaESeen(p: Vec4, q: Vec4): number {
	if (p[3] === 1 && q[3] === 1) return deltaE(p, q);

	return (
		(deltaE(seenOn(0, p), seenOn(0, q)) +
			deltaE(seenOn(1, p), seenOn(1, q))) /
		2
	);
}
/** Like scale(), but for colors with alpha: a function of t that gives [L, a, b, alpha]. As in CSS, a color counts for less the more
 *  see-through it is, so that a fade to 'transparent' keeps its color. */
function scaleWithAlpha(
	colors: readonly Color[],

	{ pin, vivid }: { pin: boolean; vivid: number },
): (t: number) => Vec4 {
	if (colors.length < 2)
		throw new RangeError("Evenlab: a gradient needs at least two colors");

	const alphas = colors.map(alphaOf),
		labs: Vec3[] = colors.map((color) =>
			typeof color === "string" ? parse(color) : asLab(color),
		);

	const paths = labs.slice(1).map((next, k) => {
		const p = alphas[k]! > 0 ? labs[k]! : next,
			q = alphas[k + 1]! > 0 ? next : labs[k]!; // an invisible end takes the color of the other

		return pathBetween(p, q, vivid);
	});

	const colorAt = (k: number, t: number): Vec4 => {
		const from = alphas[k]!,
			to = alphas[k + 1]!,
			alpha = from + (to - from) * t;

		const lab = gamutMap(
			paths[k]!(from === to || alpha === 0 ? t : (t * to) / alpha),
		);

		return [lab[0], lab[1], lab[2], alpha];
	};

	return evenly(labs.length - 1, colorAt, deltaESeen, pin);
}
/** A CSS linear-gradient() through two or more colors in steps that look equally large, in any browser. Places as few stops as keep
 *  the browser's own blending between them within about `error` deltaE of the true color. cssGradient(p, q) or cssGradient([p, q, r]).
 *  Colors may be see-through: '#ff000080', 'transparent'.
 *  vivid: 1 goes through the hues between the colors instead of straight across; see scale(). */
export function cssGradient(
	p: Color,

	q: Color,

	options?: CssGradientOptions,
): string;

export function cssGradient(
	colors: readonly Color[],

	options?: CssGradientOptions,
): string;

export function cssGradient(
	p: Color | readonly Color[],

	q?: Color | CssGradientOptions,

	options?: CssGradientOptions,
): string {
	const isList = isColorSequence(p);

	const settings: CssGradientOptions =
		(isList ? (q as CssGradientOptions | undefined) : options) ?? {};

	const {
		direction = "to right",
		error = 1,
		pin = false,
		vivid = 0,
	} = settings;

	const colorAt = scaleWithAlpha(isList ? p : [p, q as Color], {
		pin,
		vivid,
	});

	const premultiplied = (color: Vec4): Vec4 =>
		[...evenlabToSrgb(color).map((v) => v * color[3]), color[3]] as Vec4;

	/** Largest difference between the true colors from t0 to t1 and what a browser shows there: a straight blend in premultiplied sRGB. */
	const worstError = (t0: number, t1: number): number => {
		const start = premultiplied(colorAt(t0)),
			end = premultiplied(colorAt(t1));

		let worst = 0;

		for (let k = 1; k < 8; k++) {
			const [r, g, b, alpha] = start.map(
					(v, i) => v + ((end[i]! - v) * k) / 8,
				) as Vec4,
				solid = alpha || 1;

			const shown: Vec4 = [
				...srgbToEvenlab([r / solid, g / solid, b / solid]),
				alpha,
			];

			worst = Math.max(
				worst,

				deltaESeen(shown, colorAt(t0 + ((t1 - t0) * k) / 8)),
			);
		}

		return worst;
	};

	const stops: number[] = [0];

	const addStops = (t0: number, t1: number, depth: number): void => {
		// up to t1, halving until the error is small enough
		if (depth === 8 || worstError(t0, t1) <= error) {
			stops.push(t1);

			return;
		}

		const middle = (t0 + t1) / 2;

		addStops(t0, middle, depth + 1);

		addStops(middle, t1, depth + 1);
	};

	addStops(0, 1, 0);

	const text = stops.map((t) => {
		const color = colorAt(t),
			code = Math.round(255 * color[3]);

		return (
			toHex(color) +
			(code < 255 ? HEX2[code]! : "") +
			(t > 0 && t < 1 ? ` ${+(100 * t).toFixed(2)}%` : "")
		);
	});

	return `linear-gradient(${direction}, ${text.join(", ")})`;
}

// ---------------------------------------------------------------------------------------- contrast
const ratioOf = (y1: number, y2: number): number =>
	(Math.max(y1, y2) + 0.05) / (Math.min(y1, y2) + 0.05); // WCAG 2
/** WCAG 2 contrast ratio between two colors, or two lightness values. Depends on L only, because L fixes luminance. */
export function contrast(p: Color | number, q: Color | number): number {
	const light = (v: Color | number): number =>
		luminance(typeof v === "number" ? v : asLab(v)[0]);

	return ratioOf(light(p), light(q));
}
/** Lightness that gives the WCAG contrast `ratio` against lightness `against`. lighter = true / false picks the side;
 *
 *  undefined picks the darker side if it exists, else the lighter. Returns NaN if no such lightness exists. */
export function lightnessForContrast(
	ratio: number,

	against: number,

	lighter?: boolean,
): number {
	const y = luminance(against) + 0.05,
		above = ratio * y - 0.05,
		below = y / ratio - 0.05;

	const up = above <= 1 ? lstar(above) : NaN,
		down = below >= 0 ? lstar(below) : NaN;

	if (lighter === true) return up;

	if (lighter === false || below >= 0) return down;

	return up;
}

/** Luminance of a hex color as WCAG defines it, with its own rounded weights. */
function wcagLuminance(hex: string): number {
	const n = hexNumber(hex);

	return (
		0.2126 * LIGHT_OF_CODE[n >> 16]! +
		0.7152 * LIGHT_OF_CODE[(n >> 8) & 255]! +
		0.0722 * LIGHT_OF_CODE[n & 255]!
	);
}
/** Hex color of chroma C (reduced if sRGB cannot show it) and hue h whose contrast against `against` (a color or a
 *  lightness) is at least `ratio` after rounding to 8 bits, measured as WCAG defines it. `lighter` as in
 *  lightnessForContrast(). Returns null if there is no such color. */
export function hexForContrast(
	ratio: number,

	against: Color | number,

	C: number,

	h: number,

	lighter?: boolean,
): string | null {
	const y =
		typeof against === "number"
			? luminance(against)
			: wcagLuminance(toHex(against));

	const start = lightnessForContrast(ratio, lstar(y), lighter);

	if (Number.isNaN(start)) return null;

	const away = start > lstar(y) ? 1 : -1; // rounding can cost a little contrast: go on in small steps until it is enough

	for (let i = 0; ; i++) {
		const L = clamp(start + away * i * 0.0005, 0, 1),
			hex = toHex(lchToLab([L, Math.min(C, maxChroma(L, h)), h]));

		if (ratioOf(wcagLuminance(hex), y) >= ratio) return hex;

		if (L === (away > 0 ? 1 : 0)) return null;
	}
}
/** '#ffffff' or '#000000', whichever reads better on the color. The WCAG contrast is always 4.5 or more. */
export function textOn(color: Color): string {
	const y = wcagLuminance(toHex(color));

	return ratioOf(1, y) >= ratioOf(y, 0) ? "#ffffff" : "#000000";
}

// ---------------------------------------------------------------------------------------- differences
/** Plain Euclidean distance × 100. */
export function deltaEEuclid(p: Color, q: Color): number {
	const first = asLab(p),
		second = asLab(q);

	const dL = first[0] - second[0],
		da = first[1] - second[1],
		db = first[2] - second[2];

	return 100 * Math.sqrt(dL * dL + da * da + db * db);
}
/** Plain distance before strong chroma is squeezed: vivid colors count for more. */
function openDistance(p: Vec3Like, q: Vec3Like): number {
	const kp = opening(Math.sqrt(p[1]! * p[1]! + p[2]! * p[2]!)),
		kq = opening(Math.sqrt(q[1]! * q[1]! + q[2]! * q[2]!));

	const dL = p[0]! - q[0]!,
		da = p[1]! * kp - q[1]! * kq,
		db = p[2]! * kp - q[2]! * kq;

	return 100 * Math.sqrt(dL * dL + da * da + db * db);
}
/** deltaE() before its scale is set right: larger for what looks more different, and nothing else. Enough to find the closest color. */
function rankedDifference(p: Vec3Like, q: Vec3Like): number {
	// this formula was fitted to open chroma
	const kp = opening(Math.sqrt(p[1]! * p[1]! + p[2]! * p[2]!)),
		kq = opening(Math.sqrt(q[1]! * q[1]! + q[2]! * q[2]!));

	const p1 = p[1]! * kp,
		p2 = p[2]! * kp,
		q1 = q[1]! * kq,
		q2 = q[2]! * kq;

	const dL = p[0]! - q[0]!,
		da = p1 - q1,
		db = p2 - q2,
		ab2 = da * da + db * db;

	// the difference split into chroma and hue, in a plane stretched a little along a
	const pa = p1 * DE.a,
		pb = p2 / DE.a,
		qa = q1 * DE.a,
		qb = q2 / DE.a;

	const Cp = Math.sqrt(pa * pa + pb * pb),
		Cq = Math.sqrt(qa * qa + qb * qb),
		C = 0.5 * (Cp + Cq);

	const dC = Cp - Cq,
		dH2 = Math.max(
			0,

			(pa - qa) * (pa - qa) + (pb - qb) * (pb - qb) - dC * dC,
		);

	// sine of the hue between the two, and sine of twice that hue; near gray, hue stops counting
	const x = pa + qa,
		y = pb + qb,
		length = Math.sqrt(x * x + y * y) + 1e-9;

	const sin = y / length,
		sin2 = (2 * x * y) / (length * length),
		colorful = C / (C + 0.05);

	const fromMiddle = p[0]! + q[0]! - 1,
		fade = cbrt(1 + DE.Ck * C);

	const weightL = 1 / (1 + DE.Lk * fromMiddle * fromMiddle);

	const weightC =
		(DE.C * (1 + colorful * DE.Cs * sin2)) /
		(fade * Math.sqrt(Math.sqrt(fade))); // fade^(5/4): power 5/12

	const weightH =
		(DE.H * (1 + colorful * (DE.Hs * sin + DE.Hd * sin2))) /
		cbrt(1 + DE.Hk * C);

	const near = Math.sqrt(
		weightL * weightL * dL * dL +
			weightC * weightC * dC * dC +
			weightH * weightH * dH2,
	);

	const growth = 1 + DE.fk * C,
		far = DE.far * Math.sqrt(dL * dL + growth * growth * ab2);

	const closeness = 1 / (1 + Math.sqrt(dL * dL + ab2) / DE.near);

	return closeness * near + (1 - closeness) * far;
}
// x^0.7, the same way as power24(): a table and a short polynomial. 32 steps to each doubling, from 2^-20 to 2^9; relative error below 1e-12.
const SEVENTHS = new Float64Array(2 * 29 * 32); // pairs: middle^0.7, 1 / middle

for (let i = 0; i < SEVENTHS.length; i += 2) {
	const middle = 2 ** ((i >> 6) - 20) * (1 + (((i / 2) % 32) + 0.5) / 32);

	SEVENTHS[i] = Math.pow(middle, DE.power);

	SEVENTHS[i + 1] = 1 / middle;
}

function power07(x: number): number {
	FLOAT[0] = x;

	const i = ((BITS[0]! >> 18) - (107 << 5)) * 2; // the exponent and the first five digits of the float

	if (!(i >= 0 && i < SEVENTHS.length)) return Math.pow(x, DE.power);

	const e = x * SEVENTHS[i + 1]! - 1;

	return (
		SEVENTHS[i]! *
		(1 +
			e *
				(0.7 -
					e *
						(0.105 -
							e * (0.0455 - e * (0.0261625 - e * 0.01726725)))))
	);
}
/** How different two colors look. 1 is a barely visible step: one unit of L* at middle gray, close to one unit of CIEDE2000. White against
 *  black is 25.
 *  Close colors are judged by local sensitivity, which drops as chroma grows and shifts with hue. Far ones are judged by open distance. The
 *  second takes over gradually: at a distance of DE.near they count the same. The result says which step in lightness at middle gray looks as
 *  large, and that step to the power 0.7 is the number, because people count each further unit of a difference for less. Moving away from
 *  a color always makes it grow. */
export function deltaE(p: Color, q: Color): number {
	const size = rankedDifference(asLab(p), asLab(q)),
		{ near, far } = DE;

	// a gray step d has size = d·(near + far·d) / (near + d). Solved for d, in the form that loses no digits
	const u = size - near,
		root = Math.sqrt(u * u + 4 * far * near * size);

	const step =
		u > 0 ? (u + root) / (2 * far) : (2 * near * size) / (root - u);

	return power07(100 * step);
}

/** How the weight of chroma changes with hue in labToUniform(). C is the length of (x, y), above 0. */
const hueWeight = (x: number, y: number, C: number): number =>
	1 + (UNIFORM.h1 * y + (2 * UNIFORM.h2 * x * y) / C) / C;

/** A color -> three numbers in which plain straight-line distance says how different two colors look; 1 is about a barely visible step.
 *  For code that can only use plain distance: nearest-color search, clustering, palettes from photos, training a model. For two single
 *  colors deltaE() is a little more accurate. Black is [0, 0, 0], grays keep the last two at 0, white is [117, 0, 0]. */
export function labToUniform(color: Color): Vec3;

export function labToUniform<T extends Vec3Out>(color: Color, out: T): T;

export function labToUniform(color: Color, out: Vec3Out | undefined): Vec3Out;

export function labToUniform(color: Color, out?: Vec3Out): Vec3Out {
	const { L, s, a, C: weight, k, p } = UNIFORM,
		lab = asLab(color);

	const open = opening(Math.sqrt(lab[1] * lab[1] + lab[2] * lab[2])),
		x = lab[1] * open * a,
		y = (lab[2] * open) / a,
		C = Math.sqrt(x * x + y * y);

	const length = (weight / (k * p)) * (Math.pow(1 + k * C, p) - 1),
		grow = C > 0 ? (length * hueWeight(x, y, C)) / C : 0;

	const lightness =
		(L / s) * (Math.atan(s * (lab[0] - 0.5)) + Math.atan(s / 2));

	out = target(out);

	out[0] = lightness;

	out[1] = x * grow;

	out[2] = y * grow;

	return out;
}
/** Back from labToUniform() to [L, a, b]. */
export function uniformToLab(uniform: Vec3Like): Vec3;

export function uniformToLab<T extends Vec3Out>(uniform: Vec3Like, out: T): T;

export function uniformToLab(
	uniform: Vec3Like,

	out: Vec3Out | undefined,
): Vec3Out;

export function uniformToLab(uniform: Vec3Like, out?: Vec3Out): Vec3Out {
	const { L, s, a, C: weight, k, p } = UNIFORM,
		x = uniform[1]!,
		y = uniform[2]!,
		length = Math.sqrt(x * x + y * y);

	const C =
		length > 0
			? (Math.pow(
					1 + (length * k * p) / (weight * hueWeight(x, y, length)),

					1 / p,
				) -
					1) /
				k
			: 0;

	const shrink = length > 0 ? C / length : 0,
		lightness =
			0.5 + Math.tan((uniform[0]! * s) / L - Math.atan(s / 2)) / s;

	const openA = (x * shrink) / a,
		openB = y * shrink * a,
		close = GAIN / (1 + SQUEEZE * Math.sqrt(openA * openA + openB * openB));

	out = target(out);

	out[0] = lightness;

	out[1] = openA * close;

	out[2] = openB * close;

	return out;
}

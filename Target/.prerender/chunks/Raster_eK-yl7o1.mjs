import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
// Source/Function/OpenGraph/Face.ts
/**
* The share card's faces, as its rasteriser sees them.
*
* GENERATED - do not edit. `Maintain/Script/BuildOpenGraphFont.py` writes this
* file and the three ttf files it names; re-run it when a shipped woff2
* changes. The header of that script is the argument: why the card is
* rasterised at all, why the rasteriser needs a second format, and why the
* second format is asserted rather than trusted.
*
* `Source/Function/OpenGraph/Raster.ts` is the only reader. It hands
* `FacePath()` to resvg with `loadSystemFonts: false`, so these three files are
* the card's entire typeface inventory: no system font can be reached, and a
* character they do not cover cannot be silently substituted.
*/
/** Directory holding the faces, relative to the site root (`WebSite/`). */
var FACE_DIRECTORY = "Maintain/Font/OpenGraph";
/** The faces, in the order the rasteriser loads them. */
var FACE_FILES = [
	"IBMPlexMono-Regular.ttf",
	"IBMPlexMono-Medium.ttf",
	"LandSymbol-Medium.ttf"
];
/**
* sha256 of the shipped woff2 each face was cut from.
*
* The rasteriser hashes those files at build time and refuses to draw the card
* when one has moved: a rebuilt face must not leave a stale ttf setting the
* card in the old drawing. The fix is always the same one command - this
* script.
*/
var SOURCE_SHA256 = {
	"IBMPlexMono-Regular.woff2": "49ce58b41a0e1cb921c0f58d9a5b8b96a2cc21437c7066f3ba4f24873076d131",
	"IBMPlexMono-Medium.woff2": "8c2c290cbd998fa1f647e4572aca6ebbd72589551b0f3f9f8bb8628fbb8219d5",
	"LandSymbol-Medium.woff2": "5d513bbf16db46a57aea0d59588e2dd3d3113a95917bf52f79f0b16804cb17fe"
};
/** Where each source face lives, relative to the site root. */
var SOURCE_FILES = {
	"IBMPlexMono-Regular.woff2": "Public/Font/IBM-Plex-Mono/IBMPlexMono-Regular.woff2",
	"IBMPlexMono-Medium.woff2": "Public/Font/IBM-Plex-Mono/IBMPlexMono-Medium.woff2",
	"LandSymbol-Medium.woff2": "Public/Font/Land-Symbol/LandSymbol-Medium.woff2"
};
/**
* Every codepoint the three faces carry, as inclusive ranges.
*
* The union is 988 codepoints - Plex Mono's 983 plus the six the
* symbol face adds - and it is the card's whole alphabet: `Raster.ts` refuses
* to render a card that prints anything outside it, because with
* `loadSystemFonts: false` an uncovered character is not a substitute face, it
* is a blank.
*/
var COVERED_RANGES = [
	[0, 0],
	[13, 13],
	[32, 126],
	[160, 383],
	[399, 399],
	[402, 402],
	[416, 417],
	[431, 432],
	[461, 476],
	[506, 511],
	[536, 539],
	[567, 567],
	[601, 601],
	[699, 700],
	[710, 711],
	[728, 733],
	[768, 772],
	[774, 780],
	[786, 786],
	[789, 789],
	[795, 795],
	[803, 803],
	[806, 808],
	[960, 960],
	[1024, 1119],
	[1122, 1123],
	[1130, 1131],
	[1138, 1141],
	[1168, 1218],
	[1231, 1241],
	[1244, 1257],
	[1262, 1273],
	[1316, 1317],
	[3647, 3647],
	[7808, 7813],
	[7838, 7838],
	[7840, 7929],
	[8192, 8205],
	[8208, 8213],
	[8216, 8218],
	[8220, 8222],
	[8224, 8226],
	[8230, 8230],
	[8232, 8233],
	[8239, 8240],
	[8242, 8243],
	[8249, 8250],
	[8260, 8260],
	[8287, 8287],
	[8304, 8304],
	[8308, 8313],
	[8320, 8329],
	[8353, 8353],
	[8356, 8356],
	[8358, 8358],
	[8360, 8366],
	[8369, 8370],
	[8372, 8373],
	[8376, 8378],
	[8381, 8381],
	[8383, 8383],
	[8467, 8467],
	[8470, 8470],
	[8482, 8482],
	[8486, 8486],
	[8494, 8494],
	[8528, 8529],
	[8531, 8542],
	[8592, 8601],
	[8617, 8618],
	[8624, 8627],
	[8630, 8631],
	[8634, 8635],
	[8644, 8644],
	[8646, 8646],
	[8706, 8706],
	[8710, 8710],
	[8719, 8719],
	[8721, 8722],
	[8725, 8725],
	[8729, 8730],
	[8734, 8734],
	[8747, 8747],
	[8758, 8758],
	[8776, 8776],
	[8800, 8800],
	[8804, 8805],
	[9001, 9002],
	[9472, 9631],
	[9674, 9674],
	[9678, 9678],
	[10003, 10003],
	[10060, 10060],
	[11022, 11025],
	[12288, 12288],
	[12296, 12297],
	[63191, 63192],
	[64257, 64258],
	[65279, 65279],
	[65533, 65533]
];
// Source/Function/OpenGraph/Raster.ts
/**
* OpenGraph raster - the step that puts the card in the site's own face.
*
* ── WHY THE CARD IS A PNG ────────────────────────────────────────────────────
* A share card is not read by a browser. `og:image` is read by a platform's
* scraper, and no major platform renders SVG: Facebook accepts JPEG, GIF and
* PNG, and X's card documentation says SVG is not supported. So the two card
* endpoints (`pages/OpenGraph.png.ts` and `pages/OpenGraph/[...Slug].png.ts`)
* return PNG, rasterised here at build time from the same SVG string the
* generators have always produced. The drawing did not move; only its delivery
* format did - and with it the question of who supplies the typeface, which is
* the whole point of this file.
*
* ── WHY THE FACE HAS TO BE HANDED OVER ───────────────────────────────────────
* An SVG loaded as an image loads nothing else: it may not fetch an external
* stylesheet and may not fetch a webfont. That is why `Ink.ts` used to omit
* "Land Symbol" from `FONT` - naming a face the renderer cannot fetch would
* only pretend the stamp was drawn in the site's own brackets. Rasterising
* changes the premise: this module hands resvg the face files directly, so the
* card is set in IBM Plex Mono at weight 400 and 500, and the `〈 〉` stamp is
* drawn by `LandSymbol-Medium.woff2`'s own outlines rather than by whatever
* mono the platform would have substituted.
*
* ── WHY NO SYSTEM FONTS ─────────────────────────────────────────────────────
* `loadSystemFonts: false` is the load-bearing option, not a hardening
* afterthought. With it the three files in `Face.ts` are the card's entire
* typeface inventory: a build on this machine and a build on a Linux runner
* produce the same bytes, and no character can silently fall back to a face
* the site does not own. The price is that an uncovered character would print
* as a blank rather than as a substitute, so `VerifyAlphabet` refuses to draw
* the card instead - a card that silently loses a character is worse than a
* build that stops and names it.
*
* ── WHAT IT COSTS ───────────────────────────────────────────────────────────
* One native dependency (`@resvg/resvg-js`, resvg + napi) and one render per
* card route: measured at 40 cards in about two seconds with node's own start
* included (roughly 40 ms a card), ~50 KB each at 1200x675. The faces are the
* ttf twins `Maintain/Script/BuildOpenGraphFont.py` cuts from the shipped woff2
* - resvg cannot decode woff2 (measured: a woff2 handed to `font.fontFiles`
* renders byte-identically to passing no font at all), and the header of that
* script is the argument for the second format.
*/
/**
* The site root, which is also the process's working directory for both
* `astro build` and `astro dev` - the only two places a card is ever drawn.
* The face directory is relative to it, so the paths in `Face.ts` stay
* readable in the source instead of being absolute on one machine.
*/
var SiteRoot = process.cwd();
/** Absolute path of one face, from its name in `Face.ts`. */
var FacePath = (File) => join(SiteRoot, FACE_DIRECTORY, File);
/** Every codepoint the three faces carry, expanded once at module load. */
var Alphabet = /* @__PURE__ */ new Set();
for (const [From, To] of COVERED_RANGES) for (let Point = From; Point <= To; Point += 1) Alphabet.add(Point);
var Verified = false;
/**
* The ttf twins must still be the drawing the site ships.
*
* The woff2 files are the source: the ttf files are cut from them, so a face
* that was rebuilt (or replaced) after the ttf was cut would leave the card
* setting its text in the old drawing while every page used the new one -
* silently, and only on social. Hashing the three shipped faces (92 KB) once
* per build is cheap enough to make that impossible.
*/
var VerifyFaces = () => {
	if (Verified) return;
	for (const [Name, Path] of Object.entries(SOURCE_FILES)) {
		const Bytes = readFileSync(join(SiteRoot, Path));
		const Hash = createHash("sha256").update(Bytes).digest("hex");
		if (Hash !== SOURCE_SHA256[Name]) throw new Error(`OpenGraph: ${Path} is not the face the card's ttf was cut from (sha256 ${Hash}, Face.ts records ${SOURCE_SHA256[Name]}). Run: uv run --with fonttools --with brotli python Maintain/Script/BuildOpenGraphFont.py`);
	}
	for (const File of FACE_FILES) readFileSync(FacePath(File));
	Verified = true;
};
/**
* Refuse to draw a card that prints a character the faces do not carry.
*
* The check runs on what the `<text>` elements print - their content with the
* `<tspan>` wrappers removed - because that is the only place a character can
* come from. Scanning the whole file would flag the markup's own whitespace and
* the ASCII of hex colours and coordinates; scanning the content of every text
* element catches exactly the characters a run prints, and nothing else.
* `EscapeXML` emits named entities rather than numeric ones, so an escaped
* character arrives here as its ASCII spelling, which is covered.
*/
var VerifyAlphabet = (Svg, Card) => {
	const Runs = [...Svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map((Match) => (Match[1] ?? "").replace(/<[^>]*>/g, ""));
	for (const Character of Runs.join("")) {
		const Point = Character.codePointAt(0);
		if (!Alphabet.has(Point)) throw new Error(`OpenGraph: ${Card} prints U+${Point.toString(16).toUpperCase().padStart(4, "0")} (${JSON.stringify(Character)}), which none of the card's faces carry. The card is drawn with loadSystemFonts: false, so that character would be blank. Either reword the card or extend the face - do not let it render empty.`);
	}
};
/**
* One card SVG -> one PNG, at the card's own 1200x675.
*
* `Card` is the route the drawing belongs to (`OpenGraph.png`,
* `OpenGraph/Blog/....png`) and is used only to name the failure.
*/
var Rasterise = (Svg, Card) => {
	VerifyFaces();
	VerifyAlphabet(Svg, Card);
	const Png = new Resvg(Svg, {
		fitTo: { mode: "original" },
		font: {
			fontFiles: FACE_FILES.map(FacePath),
			loadSystemFonts: false,
			defaultFontFamily: "IBM Plex Mono"
		}
	}).render().asPng();
	return new Uint8Array(Png);
};
export { Rasterise as t };

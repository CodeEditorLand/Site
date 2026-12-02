/**
 * Evidence - the one contract every evidence carrier reads: which arm a piece of
 * evidence is in, the word that arm prints, and the ink that word carries.
 *
 * ─── WHY A RESOLVER AND NOT FOUR DECISIONS ────────────────────────────────
 * The family has five carriers - `FieldRecordEvidence` (the raw plate),
 * `RecordFigure`, `RecordPlate`, `RecordPlateSet` and `RecordHero`'s evidence
 * panel - and each one decided for itself what "no picture" means. They
 * disagreed:
 *
 *   - the raw plate was told `state: "rest"` with no `src` and printed the
 *     `UNAVAILABLE` frame under `data-plate="rest"` - a surface that states a
 *     fact it is not in;
 *   - a plate with no `state` and no `src` drew an EMPTY FRAME, because its
 *     tombstone was keyed off `state` alone - the hole the tombstone exists to
 *     prevent;
 *   - a plate-set cell with no `state` and no capture printed a decorative `◎`
 *     and no word at all, so the set stated an absence it never said;
 *   - a hero whose evidence object carried neither a picture nor a state
 *     rendered its slot and, with no slot, an empty column.
 *
 * Every one of those is the same question answered in a different place: *given
 * what the caller declared and what it actually has, which arm is this?* It is
 * answered here, once, in a pure function - no React, no Astro, no DOM - so the
 * primitive and the blocks cannot drift apart again.
 *
 * ─── FOUR ARMS, AND THE WORDS THEY PRINT ──────────────────────────────────
 *   rest      there is media: the photograph, or the composed block
 *   loading   the capture has not arrived - the frame shows the shape of it
 *   absent    there is no capture, and no reason to think one is coming
 *   failed    a capture was taken and did not arrive
 *
 * `failed` is the vocabulary's `INTERRUPTED` under the primitive's own name,
 * and `absent` is `UNAVAILABLE`. They are two arms rather than one word because
 * a capture that failed is KNOWN (`INTERRUPTED` is filled in the state table)
 * and a capture that is not in the build is NOT (`UNAVAILABLE` is hollow) - the
 * mark each one prints differs, so the arm has to differ.
 *
 * ─── THE IMPOSSIBLE PAIR IS NORMALISED, NOT PRINTED ───────────────────────
 * `state: "rest"` with nothing to rest on is not a state the surface can be in.
 * The resolver answers `absent` for it, so a caller that declared the present
 * arm and passed no media gets the honest tombstone instead of a frame that
 * claims a photograph it does not have. That is the whole point of resolving
 * rather than trusting: a declaration is checked against what arrived.
 *
 * A caller's word the vocabulary does not carry (`ARCHIVED`, `PREPARING`, a
 * fact that merely looks like a status) is still the caller's word: it prints
 * verbatim in the tombstone, and `Tone()` answers `undefined` for it, which is
 * the one table's way of saying "this is not one of the eight". The resolver
 * never re-words a caller's value - it only decides the arm.
 *
 * ─── AND WHAT IT DELIBERATELY DOES NOT DO ─────────────────────────────────
 * It does not load the image. A `src` that is set and 404s is a RUNTIME fact
 * the browser discovers after paint, and every carrier on this site is printed
 * with no JavaScript at all: an `onError` here would either never run (no
 * hydration) or turn every plate on the site into a client island. The static
 * contract covers what the page knows before it prints; a broken URL is a
 * deployment defect, not a state the page can be in. `failed` exists for the
 * caller that DOES know - a capture whose pipeline reported a failure - and it
 * is declared, never sniffed.
 */
import { Tone } from "../Surface/State.js";

import type { StatusTone } from "../../Content/Record/FieldRecord.js";

/**
 * Whether a value is a usable media source.
 *
 * `src: ""` is not a source: `<img src="">` draws a broken-image glyph inside a
 * 40dvh panel and a link to it opens the page it is already on. The trim is the
 * whole test, and it is here so the primitive, the figure, the plate, the set
 * and the hero all answer it the same way.
 */
export const HasSource = (Src: string | undefined): Src is string =>
	typeof Src === "string" && Src.trim().length > 0;

/**
 * Whether a caller has handed over a real picture: a source AND the description
 * that makes it evidence rather than decoration. The two travel together in
 * every carrier's props, so the pair is tested in one place.
 */
export const HasPicture = (
	Src: string | undefined,

	Alt: string | undefined,
): boolean =>
	HasSource(Src) && typeof Alt === "string" && Alt.trim().length > 0;

/** Which of the four evidence arms a carrier renders. */
export type EvidenceArm = "rest" | "loading" | "absent" | "failed";

/** What a carrier's state resolves to: the arm, the word it prints, its ink. */
export interface EvidenceReading {
	/** The arm the carrier renders. */
	readonly arm: EvidenceArm;

	/** The word the tombstone prints. Absent at rest - a present plate states none. */
	readonly word?: string;

	/** The word's ink, from the one state table. Absent at rest. */
	readonly tone?: StatusTone;
}

/** The declared words that name an arm, in the vocabulary the site already uses. */
const Arms: Readonly<Record<string, EvidenceArm>> = {
	REST: "rest",

	LOADING: "loading",

	ABSENT: "absent",

	UNAVAILABLE: "absent",

	FAILED: "failed",

	INTERRUPTED: "failed",
};

/**
 * The word each arm prints when the caller declared no word of its own.
 *
 * `rest` is not in the table: a plate that is present prints no state at all,
 * and a state printed over a photograph is a caption competing with its own
 * image.
 */
const Defaults: Readonly<Record<Exclude<EvidenceArm, "rest">, string>> = {
	loading: "LOADING",

	absent: "UNAVAILABLE",

	failed: "INTERRUPTED",
};

/**
 * Resolve one carrier's state and media into its arm, its word and its ink.
 *
 * `Present` is whether the carrier actually has media - an image pair, a
 * composed slot, a capture the build carries. It is a boolean rather than the
 * `src` string because the plate-set's cell, the figure's slot and the hero's
 * panel each hold media the others do not.
 *
 * The two calls that matter:
 *
 *   EvidenceOf("rest", false)      -> absent, UNAVAILABLE   (the impossible pair)
 *   EvidenceOf(undefined, false)   -> absent, UNAVAILABLE   (nothing was passed)
 *
 * and the two that must NOT collapse into them:
 *
 *   EvidenceOf("loading", false)   -> loading, LOADING
 *   EvidenceOf("interrupted", false) -> failed, INTERRUPTED
 */
export const EvidenceOf = (
	State: string | undefined,

	Present: boolean,
): EvidenceReading => {
	const Declared = State?.trim().toUpperCase();

	const Named: EvidenceArm =
		Declared === undefined
			? Present
				? "rest"
				: "absent"
			: (Arms[Declared] ?? "absent");

	/** A declared `rest` with nothing to rest on is the absent arm. */
	const Arm: EvidenceArm = Named === "rest" && !Present ? "absent" : Named;

	if (Arm === "rest") {
		return { arm: Arm };
	}

	/**
	 * The caller's own word survives - `ARCHIVED`, `PREPARING`, a fact - but the
	 * three words that NAME an arm are replaced by the arm's own default, so
	 * `ABSENT` prints `UNAVAILABLE` and `FAILED` prints `INTERRUPTED`: the
	 * primitive's short names are not the vocabulary's.
	 */
	const Word =
		Declared !== undefined &&
		Declared !== "REST" &&
		Declared !== "ABSENT" &&
		Declared !== "FAILED"
			? Declared
			: Defaults[Arm];

	return { arm: Arm, word: Word, tone: Tone(Word) ?? "ink" };
};

/**
 * The three facts a plate's channel states, read off the one thing the caller
 * knows: the asset it loaded and the crop it applied.
 *
 * ─── WHY THEY ARE READ AND NOT TYPED ──────────────────────────────────────
 * The figure's name and the source line are derived from the path rather than
 * written beside it, so a replaced capture cannot leave a channel citing the
 * file it replaced - the failure a hand-typed provenance line invites. The crop
 * is the object position the frame already acts on, so the channel states the
 * fact the frame performs and never a second opinion about it.
 *
 * ─── AND WHY THEY ARE THE REAL VALUES ─────────────────────────────────────
 * A file name, a path and a CSS keyword, never an uppercased copy of them. The
 * channel's display is the stylesheet's `text-transform`, and a path uppercased
 * in data is a path a reader cannot copy, a screen reader cannot spell and a
 * case-sensitive server cannot serve. `/Portal` and the homepage's opening
 * spread print this one answer for the one capture they share.
 */
export interface EvidenceChannel {
	/** The capture's own name, from its file name: `NightGlass-01`. */
	readonly figure: string;

	/** Where the capture is filed: `/Evidence/Land/NightGlass-01.png`. */
	readonly source: string;

	/**
	 * The object position the frame acts on - `right`, `50% 30%` - which is
	 * also the crop the channel prints. One value with two consumers, because a
	 * channel that named a crop the frame did not apply would be a caption
	 * arguing with its own image.
	 */
	readonly crop: string;
}

/** The channel's three facts, from the asset and the crop that produced them. */
export const ChannelOf = (Src: string, Position: string): EvidenceChannel => {
	const Name = Src.split("/").pop() ?? Src;

	return {
		figure: Name.replace(/\.[^.]+$/, ""),

		source: Src,

		crop: Position,
	};
};

/**
 * Band - the one place a band's identity is composed.
 *
 * Two facts make a band a band rather than a section with text in it, and both
 * were written by hand in the two blocks that print one:
 *
 *   the interval it opens at    `Home/Band.astro` resolved it through an alias
 *                               map of its own; `RecordBand.astro` wrote
 *                               `band.interval ?? "beat"`. The ladder has one
 *                               vocabulary and one default
 *                               (`Stylesheet/System/Layout/_Interval.scss`),
 *                               so its resolution is one function.
 *   the id its heading carries  `Home/Band.astro` derived `${ID}Heading` and
 *                               named its section with it; `RecordBand.astro`
 *                               printed a bare `h2` inside a section that had
 *                               no name at all.
 *
 * ─── WHAT IS DELIBERATELY NOT HERE ────────────────────────────────────────
 * The two heads are complementary chapter treatments, not one head with two
 * prop shapes, and the difference is the composition's, not a gap to close:
 *
 *   the homepage's head   `# OBSERVATION_01 / FEATURES` ruled to the margin,
 *                         then the claim and the sentence that qualifies it as
 *                         a 7/5 pair, then a mono stamp whose terms carry
 *                         three inks
 *   the record band's     the caller's `/LABEL` printed verbatim, the heading,
 *                         one sentence, and a strip of index links
 *
 * Their MATERIALS differ: `paper` / `canvas` / `flush` / `bare` belong to the
 * record band, and the homepage's bands take the page's canvas and paint nothing
 * of their own - a shared surface would repaint one of them.
 *
 * Their FRAMING is one rule stated twice, and the measurement says the two
 * statements already agree. A `turn` draws the boundary at `--Divider` in both
 * shells - `.record-band--chapter` through the `chapter-boundary` mixin,
 * `.home-band[data-interval="turn"]` as a literal - and the ladder pays the
 * interval in both. The record band's mixin also asks `--space-chapter` for its
 * padding, but the ladder's payment rule
 * (`.record-band:not(.record-band--bare)`, (0,2,0)) outranks the chapter class
 * ((0,1,0)) in the compiled sheet, so that number never lands: a turn pays
 * `--interval-turn` in both shells. It is left as written rather than collapsed
 * here because a cascade change has to be read against a running page, and this
 * slice had none.
 */
import type { Interval } from "./Type.js";

/**
 * The two register names the ladder replaced: `wide` was the break, `tight` the
 * beat.
 *
 * They are kept because `Home/Band.astro`'s `rhythm` prop is public and a band
 * written before the ladder existed passes one. An alias is the nearest rung of
 * its register, so an un-updated band still speaks at the right volume rather
 * than at a default.
 */
export type IntervalAlias = "wide" | "tight";

/** The rung an alias names. One table, so a third alias cannot mean two things. */
const Aliased: Readonly<Record<IntervalAlias, Interval>> = {
	wide: "break",

	tight: "beat",
};

/** Whether a declared interval is one of the two names the ladder replaced. */
const IsAlias = (
	Declared: Interval | IntervalAlias,
): Declared is IntervalAlias => Declared === "wide" || Declared === "tight";

/**
 * The rung a band opens at.
 *
 * A band that declares nothing is a `beat`: the site's ordinary step, and the
 * one value that cannot make a page worse by being assumed. An alias resolves to
 * its register's nearest rung. The stylesheet prints the same default for a band
 * that declared nothing, so a block that does not ask is spaced like a beat
 * instead of collapsing - this function decides what the block SAYS, and the
 * ladder decides what the box PAYS.
 */
export const IntervalOf = (
	Declared: Interval | IntervalAlias | undefined,
): Interval =>
	Declared === undefined
		? "beat"
		: IsAlias(Declared)
			? Aliased[Declared]
			: Declared;

/**
 * The id a band's heading carries, derived from the id its section carries.
 *
 * One section, one `h2`, and the section is named by that heading - so the two
 * ids are one fact and are composed in one place. A caller that has a section id
 * gets a heading id; a caller that has none gets none, because an id nothing
 * points at is an anchor pretending to be a destination.
 */
export const HeadingIDOf = (SectionID: string): string => `${SectionID}Heading`;

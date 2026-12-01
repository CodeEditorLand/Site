/**
 * Tone - the three state tones as SKIN: the ink a state word takes, the fill
 * its badge sits on, and the two Jelly properties that make that badge the
 * house's badge.
 *
 * ─── WHY THIS MODULE EXISTS ───────────────────────────────────────────────
 *
 * `State.ts` decides what a state MEANS: which word is a state, its tone, its
 * square's fill and whether the surface checked, reported or cannot say. It
 * deliberately stops there - it is a table of claims, not a table of colours.
 *
 * The blocks that paint a state each used to keep their own copy of the next
 * layer down: `StateBadge.tsx` carried a `ToneStyle` map, a `ToneVariant` map
 * and a `ToneInk` map; `SurfaceChips.astro` carried a fourth `Ink` map and a
 * style function. Four tables for one tone meant one tone could be four
 * treatments, and it was: the `specimen` tone printed a neutral creme badge
 * with the record's ink on the static chips and a gRPC-mint badge with a mint
 * label inside the React islands. Same word, same page, two materials.
 *
 * So the skin is stated once, here, and every state badge - Astro or React -
 * reads it. It is the same split the mark layer makes: `Mark/_Square.scss`
 * owns the square's DRAWING and `Mark/_Punctuation.scss` owns its SPACING; this
 * module owns the badge's ink and `Mark/_Square.scss` still owns the square.
 *
 * ─── THE SPECIMEN TONE IS NOT A HUE ───────────────────────────────────────
 *
 * `the-ink-budget` keeper: "The `specimen` tone is the attested state (ACTIVE,
 * VERIFIED): the record's ink, and the state's square at 1.5x the reporting
 * square. It used to be 'the green accent', which put nine green states on a
 * page and no way to find the reader's own position."
 *
 * `--state-ink-attested` is therefore `--Foreground` (`State/_Token.scss`), and
 * the distinction the tone carries is the SQUARE's step, not a fill hue. A
 * state badge takes the neutral creme recess (`--Mute`) for every tone and
 * prints the tone in its ink - a state is a shape and an ink, never a protocol
 * colour. The spine palette (`Badge.ts`'s `BadgeInk`) belongs to the
 * CLASSIFICATION badges, which describe what a thing IS - gRPC, IPC, Tauri,
 * WASM - and that is a different question from what state it is in.
 *
 * ─── WHAT IS NOT HERE ─────────────────────────────────────────────────────
 *
 * The square's geometry. A badge prints `Mark/_Square.scss`'s `.MarkSquare` at
 * `data-mark-size="badge"` (6px, one step up from the 4px rest square because
 * a 4px box beside 13px type reads as dust) and passes the state's fill from
 * `State.ts`. Neither size nor fill is a tone's business.
 *
 * No script and no hydration: these are values and two string builders.
 */
import type { StatusTone } from "../../Content/Record/FieldRecord.js";

/**
 * The ink a state word takes, per tone.
 *
 * `ink` and `specimen` share `--Foreground` on purpose: the attested state is
 * told apart by its square's step, not by a second ink (`the-ink-budget`). Only
 * `quiet` - absent, or not yet - steps down to the muted ink.
 */
export const ToneInk: Readonly<Record<StatusTone, string>> = {
	ink: "var(--Foreground)",

	specimen: "var(--state-ink-attested)",

	quiet: "var(--MuteForeground)",
};

/**
 * The badge's fill: the creme recess, for every tone.
 *
 * One value rather than a table because a state does not tint its own field. A
 * tone-dependent fill is how the specimen badge acquired the gRPC mint: a fill
 * that changes per tone invites a palette name per tone, and the palette's
 * names are protocol names.
 */
export const BadgeFill = "var(--Mute)";

/**
 * The Jelly palette name the badge's soft body shades from.
 *
 * The fill above is what paints the badge, so this only decides the body's
 * shading - but it must be a name Jelly knows, or the element falls back to its
 * default and stops looking like a badge. `platinum` is the neutral body; a
 * state never asks for a protocol body.
 */
export const BadgeVariant = "platinum";

/**
 * The two shape properties the site pins on every badge: square corners, and
 * the 13px badge tier.
 *
 * Both are the badge tier's, not a caller's: a badge at another size is a
 * different component, and a rounded one is not this identity.
 */
export const BadgeShape = {
	"--jelly-badge-radius": "0",

	"--jelly-badge-font-size": "13px",
} as const;

/**
 * The shape properties as the one string a `style` attribute takes.
 *
 * The CLASSIFICATION badge (`SurfaceBadge`) keeps its own ink table - a
 * protocol hue is a different question from a state tone - but the tier is the
 * same tier, so it reads these two properties from here rather than spelling
 * them a second time.
 */
export const BadgeShapeStyle = Object.entries(BadgeShape)
	.map(([Property, Value]) => `${Property}:${Value}`)
	.join(";");

/**
 * One tone's badge as Jelly custom properties, in the object form a React
 * island spreads onto `<jelly-badge style>`.
 *
 * The keys are Jelly's own `--jelly-*` names, so the element is painted from
 * tokens through its public surface and no lane class repaints it.
 *
 * The return type is INFERRED on purpose. React's `CSSProperties` has no
 * index signature, so a `Record<string, string>` would need a double assertion
 * at the call site; an object literal with these five keys is comparable to
 * `CSSProperties` and takes the single `as CSSProperties` the renderer already
 * writes - the same assertion the three hand-written tables needed.
 */
export const BadgeProperties = (Tone: StatusTone) => ({
	"--jelly-fill": BadgeFill,

	"--jelly-label": ToneInk[Tone],

	...BadgeShape,
});

/**
 * The same properties as the one string an Astro `style` attribute takes.
 *
 * Same values, same order, one builder - so the Astro renderer and the React
 * renderer cannot drift into two spellings of one badge.
 */
export const BadgeStyle = (Tone: StatusTone): string =>
	Object.entries(BadgeProperties(Tone))
		.map(([Property, Value]) => `${Property}:${Value}`)
		.join(";");

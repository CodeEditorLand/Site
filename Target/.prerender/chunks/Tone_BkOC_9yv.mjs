// Source/Component/Surface/Tone.ts
/**
* The ink a state word takes, per tone.
*
* `ink` and `specimen` share `--Foreground` on purpose: the attested state is
* told apart by its square's step, not by a second ink (`the-ink-budget`). Only
* `quiet` - absent, or not yet - steps down to the muted ink.
*/
var ToneInk = {
	ink: "var(--Foreground)",
	specimen: "var(--state-ink-attested)",
	quiet: "var(--MuteForeground)"
};
/**
* The badge's fill: the creme recess, for every tone.
*
* One value rather than a table because a state does not tint its own field. A
* tone-dependent fill is how the specimen badge acquired the gRPC mint: a fill
* that changes per tone invites a palette name per tone, and the palette's
* names are protocol names.
*/
var BadgeFill = "var(--Mute)";
/**
* The Jelly palette name the badge's soft body shades from.
*
* The fill above is what paints the badge, so this only decides the body's
* shading - but it must be a name Jelly knows, or the element falls back to its
* default and stops looking like a badge. `platinum` is the neutral body; a
* state never asks for a protocol body.
*/
var BadgeVariant = "platinum";
/**
* The two shape properties the site pins on every badge: square corners, and
* the 13px badge tier.
*
* Both are the badge tier's, not a caller's: a badge at another size is a
* different component, and a rounded one is not this identity.
*/
var BadgeShape = {
	"--jelly-badge-radius": "0",
	"--jelly-badge-font-size": "13px"
};
/**
* The shape properties as the one string a `style` attribute takes.
*
* The CLASSIFICATION badge (`SurfaceBadge`) keeps its own ink table - a
* protocol hue is a different question from a state tone - but the tier is the
* same tier, so it reads these two properties from here rather than spelling
* them a second time.
*/
var BadgeShapeStyle = Object.entries(BadgeShape).map(([Property, Value]) => `${Property}:${Value}`).join(";");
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
var BadgeProperties = (Tone) => ({
	"--jelly-fill": BadgeFill,
	"--jelly-label": ToneInk[Tone],
	...BadgeShape
});
/**
* The same properties as the one string an Astro `style` attribute takes.
*
* Same values, same order, one builder - so the Astro renderer and the React
* renderer cannot drift into two spellings of one badge.
*/
var BadgeStyle = (Tone) => Object.entries(BadgeProperties(Tone)).map(([Property, Value]) => `${Property}:${Value}`).join(";");
export { ToneInk as a, BadgeVariant as i, BadgeShapeStyle as n, BadgeStyle as r, BadgeProperties as t };

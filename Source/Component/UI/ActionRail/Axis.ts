/**
 * Axis - the three things an action rail states, and nothing else.
 *
 * These live apart from `Type.ts` because both faces read them: the `.astro`
 * wrapper, whose props type carries the host's HTML attributes, and the React
 * counterpart, which must not import a file that names an Astro global. One
 * union, two faces - the arrangement is not re-declared per framework.
 */

/** Which line a group of actions reads on. */
export type ActionRailLayout = "row" | "stack";

/** The cross axis of that line. */
export type ActionRailAlign = "center" | "start" | "baseline" | "stretch";

/** The interval above the group. */
export type ActionRailSpace = "group" | "none";

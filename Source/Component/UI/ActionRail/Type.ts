/**
 * Type - the published shape of an action rail.
 *
 * A rail is an ARRANGEMENT, not a control: it holds the caller's own anchors,
 * buttons, submits and links, and states only how they sit together. So its
 * props are the two axes a group of actions actually has - the line it reads
 * on and the interval it keeps - plus the question a group may print above
 * itself.
 *
 * `layout` is `row` or `stack`, and those are the only two arrangements the
 * site uses: controls side by side (wrapping when the measure runs out) or one
 * control per line. There is no third value, because a rail that also laid out
 * a matrix, a menu or a field would be a layout engine rather than the one
 * owner of a group of actions.
 *
 * `align` is the cross axis, and it is stated by the caller because only the
 * caller knows what it put on the line: a control and the sentence that
 * qualifies it align at their top edge, an ink button and a rule-underlined
 * link align at their centre. It is not a density knob and it moves no text.
 *
 * `space` is the interval ABOVE the group. The default is the record's group
 * step - the distance an action closes a record at, which the hero and the
 * surface band already use. `none` is for a caller whose container already
 * spaces its children (a flex column at the group step, a form's own rhythm),
 * where the rail must add nothing or the interval doubles.
 *
 * `label` is the group's question, printed as the rail's first child so it
 * takes the same gap as the controls it asks about.
 *
 * The three unions are `Axis.ts`'s, shared with the React counterpart; this
 * file only publishes the `.astro` host's prop surface around them.
 */
import type {
	ActionRailAlign,
	ActionRailLayout,
	ActionRailSpace,
} from "./Axis.js";

export type Props = astroHTML.JSX.HTMLAttributes & {
	/** Extra classes from the host, appended after the block's own. */
	className?: string;

	/** Which line the group reads on. Defaults to `row`. */
	layout?: ActionRailLayout;

	/** The cross axis. Omitted means the row's own centre. */
	align?: ActionRailAlign;

	/** The interval above the group. Defaults to `group`; `none` adds nothing. */
	space?: ActionRailSpace;

	/** The question the group answers, printed above its controls. */
	label?: string;
};

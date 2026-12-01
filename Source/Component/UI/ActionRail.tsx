/**
 * ActionRail - the React counterpart of `UI/ActionRail.astro`.
 *
 * An island that groups controls (the auth failure's two ways out, the contact
 * form's three ways to send) is the same composition as a static page's group,
 * so it renders the same element with the same three attributes and the same
 * class. `UI/_Action.scss` owns the arrangement; this file owns none of it.
 *
 * It takes `children` rather than a slot because React has no slots, and it
 * forwards `...props` to the div so an island keeps its own `aria-*`, `id`,
 * `style` and data hooks. It holds no state, no handler and no ref: a rail that
 * reached for the controls inside it would be arranging them by force instead
 * of by contract.
 */
import React from "react";

import type {
	ActionRailAlign,
	ActionRailLayout,
	ActionRailSpace,
} from "./ActionRail/Axis.js";

import { cn } from "./Utility";

export interface ActionRailProps extends React.HTMLAttributes<HTMLDivElement> {
	/** Which line the group reads on. Defaults to `row`. */
	layout?: ActionRailLayout;

	/** The cross axis. Omitted means the row's own centre. */
	align?: ActionRailAlign;

	/** The interval above the group. Defaults to `group`; `none` adds nothing. */
	space?: ActionRailSpace;

	/** The question the group answers, printed above its controls. */
	label?: string;
}

export const ActionRail = ({
	layout = "row",
	align,
	space = "group",
	label,
	className,
	children,
	...props
}: ActionRailProps) => (
	<div
		className={cn("ActionRail", className)}
		data-layout={layout}
		data-align={align}
		data-space={space}
		{...props}
	>
		{label ? <p className="ActionRail__label">{label}</p> : null}
		{children}
	</div>
);

ActionRail.displayName = "ActionRail";

export default ActionRail;

"use client";

import * as React from "react";

import { cn } from "../../UI/Utility";

/**
 * Action - one way to send a request, as one row.
 *
 * ─── WHY THIS EXISTS ──────────────────────────────────────────────────────
 * The request form offers three ways to send - the mail client, the clipboard,
 * a conversation - and it typed all three by hand: the same icon in the same
 * place, the same `[title] [note]` pair, the same emphasis tier, the same
 * unavailable treatment. Three copies of one anatomy inside one file is one
 * anatomy that has not been extracted, and a fourth way to send would have been
 * a fourth copy.
 *
 * ─── THE ELEMENT FOLLOWS WHAT THE CONTROL DOES ────────────────────────────
 * A control with a destination is an `<a>`: the browser moves the reader, the
 * address is copyable, and it works with no script at all. A control with only
 * a handler is a `<button type="button">`. Both arms print the same box, the
 * same mark, the same title and the same note - the difference is the element,
 * and the data decides it. Nothing here navigates from a handler.
 *
 * ─── UNAVAILABLE IS NOT `disabled` ────────────────────────────────────────
 * An `<a disabled>` does not exist, and an anchor that keeps its `href` while
 * it refuses is a destination the reader can middle-click, copy or open in a
 * new tab without the guard ever running - a refusal that only holds for one
 * kind of press is not a refusal. So an unavailable destination loses its
 * `href` and becomes the command arm, which is also the honest description of
 * what it does in that state: it files the refusal, renders the receipt and
 * puts the cursor in the first field that needs a value. It stays in the tab
 * order and keeps its box, because an action that quietly ate the press would
 * be an action that lies about why nothing happened.
 *
 * `aria-disabled` stays: it is what the lane's quiet box is keyed on, and it
 * states the truth - this action cannot file the request yet. The press is
 * still answered, and the answer is the point.
 *
 * ─── THE NOTE IS A NODE ───────────────────────────────────────────────────
 * The copy action's note names the pair reference inside its sentence, and the
 * reference is a value this form derives. A note typed as a string would force
 * every caller to flatten its own values into prose.
 */

export interface ActionProps {
	/** The action's mark, from the caller's own icon set. */
	Mark: React.ReactNode;

	/** What the action does. */
	Title: string;

	/** What happens when it is used. */
	Note: React.ReactNode;

	/** A destination. Absent, the action is a command. */
	Href?: string | undefined;

	/** The handler the action runs, before its destination is followed. */
	OnAction?: ((Event: React.MouseEvent<HTMLElement>) => void) | undefined;

	/** The action cannot file the request yet. A destination loses its `href`. */
	Unavailable?: boolean | undefined;

	/** `primary` is the request's one expressive action; `plain` is every other. */
	Tier?: "primary" | "plain" | undefined;

	/** The request cannot be undone: the expressive tier takes `--Destruct`. */
	Destructive?: boolean | undefined;

	/** The destination leaves the site: a second tab, no referrer. */
	External?: boolean | undefined;
}

export const Action = ({
	Mark,
	Title,
	Note,
	Href,
	OnAction,
	Unavailable = false,
	Tier = "plain",
	Destructive = false,
	External = false,
}: ActionProps) => {
	/*
	 * The classes are the lane's, not this component's: `Contact/_Form.scss`
	 * owns the box, the tier and the note's ink, and this file owns none of it.
	 * The primary arm carries the published `.emphasis-expressive` tier; the
	 * plain arm carries its own hairline surface. A destructive request keeps
	 * the expressive tier and swaps its ink, so ERASE never reads as a request
	 * for a copy of your data.
	 */
	const Classes = cn(
		"contact-form__action",

		Tier === "primary"
			? "emphasis-expressive"
			: "contact-form__action--plain",

		Destructive && "contact-form__action--destructive",
	);

	const Content = (
		<>
			{Mark}

			<span className="contact-form__action-text">
				<span className="contact-form__action-title">{Title}</span>

				<span className="contact-form__action-note">{Note}</span>
			</span>
		</>
	);

	return Href && !Unavailable ? (
		<a
			href={Href}
			className={Classes}
			onClick={OnAction}
			{...(External
				? { target: "_blank", rel: "noopener noreferrer" }
				: {})}
		>
			{Content}
		</a>
	) : (
		<button
			type="button"
			className={Classes}
			onClick={OnAction}
			{...(Unavailable ? { "aria-disabled": true } : {})}
		>
			{Content}
		</button>
	);
};

Action.displayName = "Action";

export default Action;

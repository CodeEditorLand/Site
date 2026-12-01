import * as lucide from "lucide-react";

import { Button } from "../UI/Button";

import type Property from "./Interface/Property/Button.js";

export type DynamicButtonProps = Property;

/**
 * Icon registry:direct imports for instant render.
 * Covers all icons used in CTA buttons across the site.
 */
const ButtonIconRegistry: Record<string, lucide.LucideIcon> = {
	ArrowRight: lucide.ArrowRight,

	ChevronRight: lucide.ChevronRight,

	Download: lucide.Download,

	ExternalLink: lucide.ExternalLink,

	GitFork: lucide.GitFork,

	Globe: lucide.Globe,

	Heart: lucide.Heart,

	LogIn: lucide.LogIn,

	Mail: lucide.Mail,

	Search: lucide.Search,

	Send: lucide.Send,

	Sparkles: lucide.Sparkles,
};

/**
 * Dynamic Button - one action, in a Jelly button.
 *
 * The element is Jelly's, so the surface, the padding and the press belong to it
 * (`--jelly-button-padding-inline`, the host's own spring); the site states the
 * one thing Jelly cannot know - the focus ring - in its own `:focus-visible` rule
 * (`_Base.scss`: 2px `--Accent` at 4px). This adapter adds the label, the icon
 * and the busy state, and nothing else.
 *
 * The three `Staccato*` hooks belong to the noise system in `_Noise.scss`, and
 * this adapter does not carry them: they resolve to static values here (a 1.4s
 * opacity transition with nothing to transition between), `StaccatoButton` sets
 * `padding-inline: 1rem` on the host - a second padding outside Jelly's own -
 * and its 0.5s `ease` hover lift is not one of the motion layer's named
 * intervals. A Jelly button keeps its surface, its padding and its press.
 *
 * ─── THE BUSY STATE HAS NO SPINNER ────────────────────────────────────────
 * The spinner argument - that a spinner may stay circular because a square
 * cannot spin - is about the shape, and the shape is not the problem: a spinner
 * is a LOOP, it says "something is happening" for as long as it turns and
 * nothing else, and a state that never resolves is not a state. The busy arm is
 * the record grammar's own - a bar whose value is not known yet, and the word
 * `LOADING` beside it - drawn from the skeleton layer's two tokens so a busy
 * button and a loading record are the same object at two scales. See
 * `Stylesheet/System/State/_Busy.scss`.
 *
 * ─── A NAVIGATION IS A LINK ───────────────────────────────────────────────
 * `Href` used to be `window.location.href` inside a click handler, which makes
 * a navigation that does not exist without JavaScript, cannot be opened in a new
 * tab, cannot be copied as a destination, and is announced as a button. When the
 * control's only job is to go somewhere - `Href` with no `OnAction` and no
 * `OnClick` - it now renders a real `<a>` through `Button`'s `asChild` path, so
 * the browser owns the navigation and the link semantics survive JS-off.
 *
 * The trade is stated rather than hidden: `asChild` renders the anchor directly,
 * so a FILLED variant loses its Jelly host on the link path (Jelly mounts a host
 * element, and putting an anchor inside it would nest two interactive elements).
 * A filled navigation therefore prints the button's own type and spacing on an
 * anchor. A button that also has an action keeps the Jelly surface and composes
 * the handler first, then the navigation.
 *
 * ─── PENDING IS A GATE, NOT A COSMETIC FLAG ───────────────────────────────
 * `disabled` is the ARMED gate, not the wait: a busy control keeps its box and
 * its authority. But a busy control must also not do the thing twice, and a
 * `type="submit"` button submits the form from the click handler's default
 * action whether or not the handler ran - so the busy arm calls
 * `preventDefault()` on a submit, which is what actually stops the second
 * submission (including the keyboard's implicit one).
 */
const DynamicButton = ({ Content, OnAction, IsLoading = false }: Property) => {
	const {
		Text,

		Icon,

		Variant = "ghost",

		Size = "default",

		Type = "button",

		Disabled = false,

		FullWidth = false,

		ClassName,

		Href,

		OnClick,

		...props
	} = Content;

	const IconComponent = Icon ? ButtonIconRegistry[Icon] || null : null;

	const Shape = `${FullWidth ? "w-full" : ""} ${ClassName || ""}`;

	/** The label, the busy readout and the icon - identical in both elements. */
	const Inside = (
		<>
			{Text}

			{IsLoading ? (
				<>
					{"\u2001"}

					<span className="StateBusy">
						<span className="StateBusy__Bar" aria-hidden="true" />

						<span className="StateBusy__Word">Loading</span>
					</span>
				</>
			) : null}

			{!IsLoading && IconComponent ? (
				<>
					{"\u2001"}

					<IconComponent className="h-5 w-5" aria-hidden="true" />
				</>
			) : null}
		</>
	);

	/*
	 * The link arm: a destination and nothing else to run. `asChild` hands the
	 * button's own classes to the anchor, and the anchor keeps `href` in the
	 * markup - so the destination is copyable, the page works with JS off, and
	 * the element is announced as a link because it is one.
	 */
	if (Href && !OnAction && !OnClick) {
		return (
			<Button
				asChild
				variant={Variant}
				size={Size}
				className={Shape}
				aria-busy={IsLoading || undefined}
				{...(IsLoading ? { "aria-label": Text } : {})}
			>
				<a href={Href}>{Inside}</a>
			</Button>
		);
	}

	return (
		<Button
			variant={Variant}
			size={Size}
			type={Type}
			className={Shape}
			onClick={(Event) => {
				/*
				 * The busy arm. A click during the wait does nothing - and on a
				 * submit button it must also stop the form's default action,
				 * because returning from a click handler does not.
				 */
				if (IsLoading) {
					if (Type === "submit") Event.preventDefault();

					return;
				}

				if (OnAction) OnAction();

				if (OnClick) OnClick();

				if (Href) window.location.href = Href;
			}}
			{...props}
			disabled={Disabled}
			aria-busy={IsLoading || undefined}
			{...(IsLoading ? { "aria-label": Text } : {})}
		>
			{Inside}
		</Button>
	);
};

export { DynamicButton };

export default DynamicButton;

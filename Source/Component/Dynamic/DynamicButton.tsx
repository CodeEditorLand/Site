import * as lucide from "lucide-react";

import * as React from "react";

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
 * tab, cannot be copied as a destination, and is announced as a button. A
 * destination is what makes a control a link, so `Href` now decides the element
 * by itself: the adapter renders a real `<a>` through `Button`'s `asChild` path,
 * and the browser owns the navigation - the destination survives JS-off, the
 * context menu, the middle click and the copy.
 *
 * `OnAction` and `OnClick` still run, in that order, before the browser follows
 * the destination, so a caller with something to do on the way (a receipt, a
 * dismissal) keeps it. They are not the navigation: the handler returns without
 * `preventDefault()`, so the anchor's own activation is what moves the reader.
 * A MODIFIED click belongs to the browser, not to the control - Ctrl/Cmd/Shift/
 * Alt-click and the middle button open the destination somewhere else, and
 * running the action there would do the same thing twice for one gesture - so
 * only an unmodified primary click runs the callbacks.
 *
 * The trade is stated rather than hidden: `asChild` renders the anchor directly,
 * so a FILLED variant loses its Jelly host on the link path (Jelly mounts a host
 * element, and putting an anchor inside it would nest two interactive elements).
 * A filled navigation therefore prints the button's own fill, type and spacing
 * on an anchor: `Button`'s variant classes carry the fill and the label colour,
 * and `Auth/_Shell.scss`'s `:where(:not(jelly-button))` block already gives a
 * non-Jelly primary its own hit area. The spring is the one thing the anchor
 * does not carry.
 *
 * ─── A LINK THAT IS NOT ARMED IS NOT A LINK ───────────────────────────────
 * `Disabled` and `IsLoading` are read by the link arm as well as the button
 * arm, so before the link arm existed a navigation-only action armed itself the
 * moment it was given an `Href`: a disabled call to action still navigated, and
 * a busy one navigated a second time. Neither state has a native anchor
 * spelling - `disabled` is not an anchor attribute, and a `preventDefault()` in
 * a click handler still leaves the context menu, the middle click and the
 * copyable destination - so the unavailable anchor is drawn WITHOUT its `href`.
 * It keeps its box, its label and its place in the layout, wears `aria-disabled`
 * (the treatment `State/_Control.scss` already draws for a control whose
 * authority has been withdrawn), and has no destination to follow, open or
 * copy. That is the deliberate inert equivalent of the disabled button this
 * branch replaced, not a link that refuses after the fact.
 *
 * An ARMED link keeps its real `href`, its native activation and the browser's
 * own new-tab behaviour, and it still mounts no Jelly host: Jelly's body is a
 * real `<button>` inside its shadow root (`Vendor/JellyUI`, `button/index.ts`),
 * so an anchor wrapped around it would be two interactive elements and two
 * focus stops for one action. `FieldRecordAction`'s button arm nests the two
 * deliberately and is left as it is; this branch does not copy it.
 *
 * ─── PENDING IS A GATE, NOT A COSMETIC FLAG ───────────────────────────────
 * `disabled` is the ARMED gate, not the wait: a busy control keeps its box and
 * its authority. But a busy control must also not do the thing twice, and a
 * `type="submit"` button submits the form from the click handler's default
 * action whether or not the handler ran - so the busy arm calls
 * `preventDefault()` on a submit, which is what actually stops the second
 * submission from the pointer. The keyboard's implicit submission and Jelly's
 * own `driveForm()` (`form.requestSubmit()` from the shadow button) reach the
 * form without passing that guard, so a busy submit button also holds a
 * FORM-LEVEL guard for as long as it is busy. One guard is a click; the other
 * is the submission itself, and a form that can only be sent once needs both.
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

		Id,

		Children,

		Href,

		OnClick,

		...props
	} = Content;

	const IconComponent = Icon ? ButtonIconRegistry[Icon] || null : null;

	const Shape = `${FullWidth ? "w-full" : ""} ${ClassName || ""}`;

	/**
	 * The control's own element, so a busy submit can find the form it serves.
	 *
	 * `Button` forwards its ref to whatever element it actually rendered - the
	 * plain `<button>`, the Jelly host - and both have `closest("form")`.
	 */
	const Host = React.useRef<HTMLButtonElement | null>(null);

	/*
	 * THE FORM'S GUARD, BESIDE THE CLICK GUARD.
	 *
	 * `preventDefault()` in the click handler stops the browser's default
	 * submission, but it does not stop Jelly's own `driveForm()`: the shadow
	 * button calls `form.requestSubmit()` from its own click listener, before
	 * the event has bubbled to React's root. The keyboard's implicit
	 * submission does not pass through the handler either. So a busy submit
	 * button holds the form itself for as long as it is busy - the submission
	 * cannot happen twice, whichever road the reader took to it.
	 *
	 * The listener is capture-phase and on the form, so it runs before any
	 * handler that would act on the submission; `preventDefault()` leaves the
	 * event to be observed (a form's own `onSubmit` still sees it and can
	 * still guard its own state), it only refuses the navigation.
	 */
	React.useEffect(() => {
		if (Type !== "submit" || !IsLoading) return;

		const Form = Host.current?.closest("form");

		if (!Form) return;

		const Refuse = (Event: Event): void => Event.preventDefault();

		Form.addEventListener("submit", Refuse, true);

		return () => Form.removeEventListener("submit", Refuse, true);
	}, [IsLoading, Type]);

	/** The label, the busy readout and the icon - identical in both elements. */
	const Inside = (
		<>
			{Text}

			{/*
			 * `Children` is the base content schema's own slot, and it prints
			 * after the label rather than being handed to the DOM: an element
			 * attribute called `Children` is not a thing, and a caller who
			 * filled it meant it to be read.
			 */}
			{Children}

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
	 * The link arm: a destination makes this control a link, whether or not the
	 * caller also has something to run. `asChild` hands the button's own classes
	 * to the anchor, and the anchor keeps `href` in the markup - so the
	 * destination is copyable, the page works with JS off, and the element is
	 * announced as a link because it is one.
	 *
	 * `Type` is a button's attribute and an anchor has none, so a destination
	 * wins over it: a control that must submit a form is a button and is given
	 * no `Href`, which is what every form on the site already does.
	 */
	if (Href) {
		/** A destination that cannot be acted on has no destination to carry. */
		const Inert = Disabled || IsLoading;

		return (
			<Button asChild variant={Variant} size={Size} className={Shape}>
				<a
					{...props}
					href={Inert ? undefined : Href}
					id={Id}
					aria-busy={IsLoading || undefined}
					{...(Inert ? { "aria-disabled": true } : {})}
					{...(IsLoading ? { "aria-label": Text } : {})}
					onClick={(Event) => {
						/*
						 * The navigation is the anchor's, not this handler's. A
						 * modified or non-primary click opens the destination
						 * somewhere else, so the callbacks stay out of it -
						 * otherwise one gesture would do the action and the
						 * navigation.
						 */
						if (Inert) return;

						if (
							Event.defaultPrevented ||
							Event.button !== 0 ||
							Event.metaKey ||
							Event.ctrlKey ||
							Event.shiftKey ||
							Event.altKey
						)
							return;

						if (OnAction) OnAction();

						if (OnClick) OnClick();
					}}
				>
					{Inside}
				</a>
			</Button>
		);
	}

	/*
	 * The button arm: a command, or a form's submit. The caller's own attributes
	 * come first and the control's state after them, so a content object cannot
	 * overwrite the handler, the gate or the busy readout it was handed.
	 */
	return (
		<Button
			{...props}
			ref={Host}
			variant={Variant}
			size={Size}
			type={Type}
			id={Id}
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
			}}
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

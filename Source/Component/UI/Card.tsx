import React from "react";

import { cn } from "./Utility";

import type { CardStateKind } from "./Card/State.js";

/**
 * Card - a white insert lying on the creme field.
 *
 * ─── THE SURFACE IS A KEEPER ────────────────────────────────────────────────
 * `Card` is a `jelly-card` with the insert's fill, radius 0 and no padding of its
 * own. `KEEPERS.md` states the Jelly surfaces are the design system's surface family
 * and not a decoration to be replaced, so nothing here swaps one for a `<div>` and a
 * set of utilities: the fill, the radius, the rule and the inset are the card's
 * material, published once as custom properties by `UI/_Display.scss`
 * (THE MATERIAL) and read here as the `CardMaterial` class.
 *
 * That class is the whole of the surface. The properties used to be an inline
 * style on this element, which meant any caller that passed a `style` - and
 * `DynamicCard` passes one on every card - replaced the six of them with its
 * own single property, and the card silently lost its fill, its radius and its
 * padding. A class cannot be replaced by an attribute; a caller's `style` now
 * overrides exactly the properties it names and nothing else.
 *
 * ─── THE CARD'S OWN STATE ───────────────────────────────────────────────────
 * A card that failed to load its body, a card whose values are older than its
 * as-of, a card with nothing in it yet - all three rendered as a card that worked,
 * which is the one thing a dossier may not do. The card carries its state on
 * `data-state` (the stylesheet answers the edge and the ink), and `CardState` prints
 * the sentence at its foot. The state words are `Card/State.ts`'s, because
 * `UI/Card.astro` is the same card in the static tree and the two may not drift.
 *
 * ─── AND THE REGISTER ITS HEADER PRINTS ─────────────────────────────────────
 * `CardRegister` is `# RELEASE_01 / 04` - the mark, the name, the count - because a
 * card on this site opens the way a record opens, and a title alone is a title.
 *
 * ─── NEVER A CARD INSIDE A CARD ─────────────────────────────────────────────
 * §1.3. That is a composition rule and it cannot be enforced in a component; the
 * specimen matrix's `IN A CARD` cell states it, and the card inside a card is
 * marked `NOT APPLICABLE` there with its reason.
 */

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
	/** The body's state. Omitted means a card at rest: no state ink, no state edge. */
	state?: CardStateKind;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
	({ className, state, children, ...props }, ref) => {
		return (
			<jelly-card
				ref={ref as unknown as React.Ref<HTMLElement>}
				data-slot="card"
				data-state={state}
				className={cn("CardMaterial text-card-fg", className)}
				{...props}
			>
				{children}
			</jelly-card>
		);
	},
);

Card.displayName = "Card";

const CardHeader = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	return (
		<div
			ref={ref}
			className={cn("flex flex-col space-y-1.5 p-6", className)}
			{...props}
		/>
	);
});

CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
	HTMLHeadingElement,
	React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
	return (
		<h3
			ref={ref}
			className={cn(
				"font-mono text-sm font-medium leading-snug tracking-tight",
				className,
			)}
			{...props}
		/>
	);
});

CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
	return (
		<p
			ref={ref}
			className={cn("text-sm text-card-foreground opacity-70", className)}
			{...props}
		/>
	);
});

CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	return <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />;
});

CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	return (
		<div
			ref={ref}
			className={cn("flex items-center p-6 pt-0", className)}
			{...props}
		/>
	);
});

CardFooter.displayName = "CardFooter";

interface CardRegisterProps {
	/** The record's name: `RELEASE_01`. */
	label: string;

	/** A figure the card holds, when it holds one: `04`. */
	count?: string | number;

	/** What the figure counts. */
	note?: string;

	/** Extra classes from the caller. */
	className?: string;
}

/**
 * CardRegister - the card's head line: `# RELEASE_01 / 04`.
 *
 * The same register a band and a table print, at the card's scale. It sits above the
 * title rather than replacing it: the register names the record, the title says what
 * the record is about, and the two are different sentences.
 */
function CardRegister({ label, count, note, className }: CardRegisterProps) {
	return (
		<div className={cn("CardRegister", className)}>
			<p className="DisplayRegister">
				<span className="DisplayRegister__Mark" aria-hidden="true">
					#
				</span>
				<span className="DisplayRegister__Label">{label}</span>
				{count === undefined ? null : (
					<>
						<span
							className="DisplayRegister__Rule"
							aria-hidden="true"
						>
							/
						</span>
						<span className="DisplayRegister__Value">{count}</span>
					</>
				)}
			</p>

			{note === undefined ? null : (
				<span className="DisplayRegister__Note">{note}</span>
			)}
		</div>
	);
}

interface CardStateProps {
	/** The state word, from the status vocabulary or the family's two extras. */
	word: string;

	/** The one sentence: what happened, or what is missing. */
	line: string;

	/** Extra classes from the caller. */
	className?: string;
}

/**
 * CardState - the card's foot: the word and the sentence.
 *
 * An adverse card keeps its frame and states the adverse thing at its foot, because
 * the insert is the artifact's surface - a missing body does not unmake the card, and
 * a card that vanished would leave the band with a hole where a record was.
 */
function CardState({ word, line, className }: CardStateProps) {
	return (
		<div className={cn("CardState", className)}>
			<span className="CardState__Word">{word}</span>
			<span className="CardState__Line">{line}</span>
		</div>
	);
}

export {
	type CardStateKind,
	Card,
	CardHeader,
	CardFooter,
	CardTitle,
	CardDescription,
	CardContent,
	CardRegister,
	CardState,
};

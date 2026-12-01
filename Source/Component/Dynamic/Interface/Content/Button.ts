import type ContentSchema from "../Schema/Content.js";

export default interface Interface extends ContentSchema {
	Text?: string;

	Icon?: string;

	Variant?:
		"default" | "destructive" | "outline" | "secondary" | "ghost" | "link";

	Size?: "default" | "sm" | "lg" | "icon";

	Type?: "button" | "submit" | "reset";

	Disabled?: boolean;

	FullWidth?: boolean;

	OnClick?: () => void;

	/**
	 * A destination. A control with one renders an `<a>` and the browser owns
	 * the navigation, so the destination survives JS-off, the context menu and
	 * the middle click. `OnAction` and `OnClick` still run first, on an
	 * unmodified primary click. A form's submit button carries no `Href`: a
	 * submit is a button.
	 */
	Href?: string;
}

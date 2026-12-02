import type Interface from "../../Content/Page/Verify.js";

import type { Answer } from "../../../../../Library/API/Outcome.js";

export default interface Property {
	Content: Interface;

	Route: "pending" | "verify" | "success" | "failure";

	Token?: string;

	Reason?: string;

	/**
	 * The route's own state word, when the route resolved one before the card
	 * boots - the failure arm's `STATUS: INTERRUPTED` / `STATUS: UNAVAILABLE`,
	 * which only the page can tell apart. Omitted, the card resolves its own.
	 */
	State?: string;

	MetaTitle?: string;

	MetaDescription?: string;

	ClassName?: string;

	OnVerify?: (Token: string) => Promise<boolean>;

	OnResend?: (Email: string) => Promise<boolean>;

	OnNavigate?: ((Path: string) => void) | undefined;
}

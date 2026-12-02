import type Interface from "../../Content/Verification/Email.js";

import type { Answer } from "../../../../../Library/API/Outcome.js";

export default interface Property {
	Content: Interface;

	Token?: string;

	UserEmail?: string;

	/**
	 * The exchange. An `Outcome` distinguishes a refusal from no answer; the
	 * older `boolean` contract is still accepted. ABSENT, the card reports
	 * `UNAVAILABLE` - it never treats a missing handler as a success.
	 */
	OnVerify?: (Token: string) => Promise<Answer>;

	/**
	 * The resend. The endpoint is session-scoped, so `Email` is the address the
	 * reader is waiting on, not a recipient the request carries.
	 */
	OnResend?: (Email: string) => Promise<Answer>;

	OnNavigate?: (Path: string) => void;

	ClassName?: string;
}

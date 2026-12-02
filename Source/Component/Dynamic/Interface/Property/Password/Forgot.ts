import type ForgotPasswordContent from "../../Content/Password/Forgot.js";

export default interface Interface {
	Content: ForgotPasswordContent;

	/**
	 * Files the request. It answers whether the provider accepted it: `false`
	 * leaves the form on screen with its error, so a refused request cannot
	 * print the sent state. `void` is the older shape and is read as accepted.
	 */
	OnSubmit?: (Email: string) => Promise<boolean> | void;

	OnResend?: () => void;

	OnNavigate?: (Path: string) => void;

	ClassName?: string;

	IsLoading?: boolean;

	ErrorMessage?: string;
}

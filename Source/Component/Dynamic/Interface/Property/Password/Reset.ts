import type ResetPasswordContent from "../../Content/Password/Reset.js";

export default interface Interface {
	Content: ResetPasswordContent;

	Token?: string;

	/**
	 * Replaces the password. It answers whether the provider accepted it:
	 * `false` keeps the form and its error on screen instead of reporting a
	 * password that was not changed. `void` is the older shape, read as
	 * accepted.
	 */
	OnReset?: (
		Token: string,

		Password: string,

		ConfirmPassword: string,
	) => Promise<boolean> | void;

	OnNavigate?: (Path: string) => void;

	ClassName?: string;

	IsLoading?: boolean;

	ErrorMessage?: string;
}

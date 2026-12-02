import React, { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";

import { AuthReport } from "./Report";

import { StateBadge } from "../Surface/StateBadge";

import { DynamicButton } from "../Dynamic/DynamicButton";

import { DynamicInput } from "../Dynamic/DynamicInput";

import { StateLabel } from "../Dynamic/DynamicStateReport";

import type Property from "../Dynamic/Interface/Property/Password/Reset.js";

import type { default as ResetState } from "../Dynamic/Type/State/Reset.js";

import { StrengthFill, StrengthOf, StrengthSegments } from "./Strength.js";

/**
 * Dynamic ResetPassword component for setting a new password with token
 * validation. Supports 4 states: checking, valid (form), invalid (error),
 * success.
 *
 * The card belongs to the route's `AuthShell`, which prints the page's single
 * `h1`; this component owns the interior, and the form arm opens on its own
 * sentence rather than a second print of the page's name. The checking state is
 * the baseline's - the busy arm and the `Reading the reset token from the
 * address.` status line in the card's own padding - and the other three states
 * land on the same card.
 */
const Reset = ({
	Content,
	Token: PropToken,
	OnReset,
	IsLoading = false,
	ErrorMessage,
}: Property) => {
	const { t: T } = useTranslation("account");

	const {
		PasswordField,

		ConfirmPasswordField,

		SubmitButton,

		SuccessMessage,

		InvalidTokenMessage,

		CheckingMessage,
	} = Content;

	const [State, SetState] = useState<ResetState>(
		PropToken ? "valid" : "checking",
	);

	const [Token, SetToken] = useState<string>(PropToken || "");

	const [Password, SetPassword] = useState("");

	const [ConfirmPassword, SetConfirmPassword] = useState("");

	const [ShowPassword, SetShowPassword] = useState(false);

	const [ShowConfirmPassword, SetShowConfirmPassword] = useState(false);

	const [Errors, SetErrors] = useState<{
		password?: string;

		confirmPassword?: string;
	}>({});

	/*
	 * The address's token, read - not validated.
	 *
	 * This arm used to wait one second and then declare the link valid without
	 * asking anyone: a simulated round trip around a check that does not exist,
	 * so a reader was held on a loading state that verified nothing and then
	 * told, in the state machine, that the credential was good. The token is a
	 * fact of the address and the provider is its only authority; the page reads
	 * the string, keeps it for the submit, and lets the provider answer there.
	 * `checking` stays for the one path that cannot know at render time - a
	 * token arriving from the browser's own query string rather than the page's
	 * props.
	 */
	useEffect(() => {
		const TokenFromUrl =
			PropToken ||
			new URLSearchParams(window.location.search).get("token");

		SetToken(TokenFromUrl ?? "");

		SetState(TokenFromUrl ? "valid" : "invalid");
	}, [PropToken]);

	const Validate = () => {
		const NewErrors: typeof Errors = {};

		if (!Password) {
			NewErrors.password = "Password is required";
		} else if (Password.length < 8) {
			NewErrors.password = "Password must be at least 8 characters";
		}

		if (!ConfirmPassword) {
			NewErrors.confirmPassword = "Please confirm your password";
		} else if (Password !== ConfirmPassword) {
			NewErrors.confirmPassword = "Passwords do not match";
		}

		SetErrors(NewErrors);

		return Object.keys(NewErrors).length === 0;
	};

	/*
	 * The success state is the provider's answer, not the press.
	 *
	 * This used to call `OnReset` and set `success` in the same tick, so a
	 * refused replacement printed "Password updated" while the toast said it
	 * had failed - the reader was told a credential changed when it had not.
	 * The handler answers whether the provider accepted it; a refusal stays on
	 * the form, with the parent's sentence in the card's error row.
	 */
	const HandleSubmit = async (Event: React.FormEvent) => {
		Event.preventDefault();

		if (!Validate() || !Token) return;

		const Accepted = await OnReset?.(Token, Password, ConfirmPassword);

		if (Accepted === false) return;

		SetState("success");
	};

	const Tone = StrengthOf(Password);

	const Filled = StrengthFill[Tone];

	const BackToSignIn = T("account.forgotPassword.backToSignIn", {
		defaultValue: "Back to Sign In",
	});

	const GoToSignIn = T("account.resetPassword.success.button", {
		defaultValue: "Sign In",
	});

	if (State === "checking") {
		return (
			<div className="p-6 pt-6">
				<div className="space-y-4" aria-live="polite">
					<div className="auth-shell__status flex justify-center">
						<StateBadge
							Label={T("auth.resetPassword.checkingStatus", {
								defaultValue: StateLabel.Loading,
							})}
						/>
					</div>

					{/* ─── NO SPINNER ────────────────────────────────────────────
					    This was a 32px `border-4` ring with `animate-spin`: a loop
					    that says "something is happening" for as long as it turns
					    and nothing else. The badge above already prints the word
					    `LOADING`, so the spinner was the second signal and the
					    weaker one. The busy arm is printed instead - two bars in the
					    record grammar, the shape of the sentence that will replace
					    them, from the skeleton layer's own two tokens. The wait is
					    named by the paragraph below it. */}
					<div
						className="StateBusy StateBusy--stack mx-auto w-40"
						aria-busy="true"
						aria-hidden="true"
					>
						<span
							className="StateBusy__Bar"
							style={{ "--bar": "100%" } as React.CSSProperties}
						/>

						<span
							className="StateBusy__Bar"
							style={{ "--bar": "64%" } as React.CSSProperties}
						/>
					</div>

					<p className="text-muted-foreground" role="status">
						{CheckingMessage ||
							"Validating your reset link, please wait..."}
					</p>
				</div>
			</div>
		);
	}

	if (State === "invalid") {
		return (
			<AuthReport
				State={T("auth.resetPassword.expiredStatus", {
					defaultValue: StateLabel.Unavailable,
				})}
				Title={T("account.resetPassword.invalidToken.title", {
					defaultValue: "Link Expired or Invalid",
				})}
				Sentence={
					InvalidTokenMessage ||
					"This password reset link is invalid or has expired. Please request a new one."
				}
				Glyph="alert"
				Role="alert"
			>
				<DynamicButton
					Content={{
						Text: BackToSignIn,
						Variant: "default",
						ClassName: "auth-shell__primary",
						Href: "/Account/SignIn",
					}}
				/>
			</AuthReport>
		);
	}

	if (State === "success") {
		return (
			<AuthReport
				State={T("auth.resetPassword.updatedStatus", {
					defaultValue: StateLabel.Ready,
				})}
				Title={T("account.resetPassword.success.title", {
					defaultValue: "Password updated",
				})}
				Sentence={
					SuccessMessage ||
					"Your password has been reset successfully. You can now sign in with your new password."
				}
				Glyph="check"
				Role="status"
			>
				<DynamicButton
					Content={{
						Text: GoToSignIn,
						Variant: "default",
						ClassName: "auth-shell__primary",
						Href: "/Account/SignIn",
					}}
				/>
			</AuthReport>
		);
	}

	// Valid state - show form
	return (
		<form
			className="space-y-4 p-6"
			onSubmit={HandleSubmit}
			aria-label="Reset password form"
		>
			<div className="flex flex-col space-y-1 text-center">
				<p className="text-sm text-card-foreground opacity-70">
					{Content.Description}
				</p>
			</div>

			<div aria-live="polite" aria-atomic="true">
				{ErrorMessage && (
					<p className="auth-shell__error" role="alert">
						{ErrorMessage}
					</p>
				)}
			</div>

			<div className="auth-shell__field">
				<DynamicInput
					Content={{
						...PasswordField,
						Type: ShowPassword ? "text" : "password",
						OnChange: SetPassword,
						AutoComplete: "new-password",
						Error: Errors.password,
					}}
					Id="password"
				/>

				<button
					type="button"
					className="auth-shell__reveal"
					onClick={() => SetShowPassword(!ShowPassword)}
				>
					{ShowPassword ? "Hide password" : "Show password"}
				</button>
			</div>

			{Password && (
				<div
					className="auth-shell__strength"
					role="status"
					aria-label={
						Tone === "strong" || Tone === "medium"
							? "Strong password"
							: "Weak password"
					}
				>
					{StrengthSegments.map((Segment) => (
						<span
							key={Segment}

							className={[
								"auth-shell__strength-segment",
								Segment < Filled
									? `auth-shell__strength-segment--${Tone}`
									: "",
							]
								.filter(Boolean)
								.join(" ")}
						/>
					))}
				</div>
			)}

			<div className="auth-shell__field">
				<DynamicInput
					Content={{
						...ConfirmPasswordField,
						Type: ShowConfirmPassword ? "text" : "password",
						OnChange: SetConfirmPassword,
						AutoComplete: "new-password",
						Error: Errors.confirmPassword,
					}}
					Id="confirmPassword"
				/>

				<button
					type="button"
					className="auth-shell__reveal"
					onClick={() => SetShowConfirmPassword(!ShowConfirmPassword)}
				>
					{ShowConfirmPassword
						? "Hide confirm password"
						: "Show confirm password"}
				</button>
			</div>

			<DynamicButton
				Content={{
					...SubmitButton,
					Type: "submit",
					Variant: "default",
					FullWidth: true,
					ClassName: "auth-shell__primary",
				}}
				IsLoading={IsLoading}
			/>
		</form>
	);
};

export { Reset };

export default Reset;

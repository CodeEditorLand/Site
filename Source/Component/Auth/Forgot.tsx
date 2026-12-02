import React, { useState } from "react";

import { useTranslation } from "react-i18next";

import { StateBadge } from "../Surface/StateBadge";

import { DynamicButton } from "../Dynamic/DynamicButton";

import { DynamicInput } from "../Dynamic/DynamicInput";

import { StateLabel } from "../Dynamic/DynamicStateReport";

import type Property from "../Dynamic/Interface/Property/Password/Forgot.js";

/**
 * Dynamic ForgotPassword component for password reset request.
 *
 * Renders the baseline's card: one supporting sentence over the email form,
 * then the sent state in the same card. The card itself belongs to the route's
 * `AuthShell`, which prints the page's single `h1` - so the interior opens on
 * the sentence and carries no title of its own: a second print of the page's
 * name under that `h1` is a duplicate, not a rank. This component owns the
 * fields, the validation and the two states.
 */
const Forgot = ({
	Content,
	OnSubmit,
	OnResend,
	IsLoading = false,
	ErrorMessage,
}: Property) => {
	const { t: T } = useTranslation("account");

	const { EmailField, SubmitButton, ResendButton, SuccessMessage } = Content;

	const [Email, SetEmail] = useState("");

	const [IsSubmitted, SetIsSubmitted] = useState(false);

	const [InternalError, SetInternalError] = useState("");

	/*
	 * The sent state is the provider's answer, not the press.
	 *
	 * This used to set `IsSubmitted` as soon as the handler returned, so a
	 * refused request printed "A reset link was sent to <address>" over a toast
	 * that said it had not been. The handler now answers whether the request
	 * was accepted, and only then does the card change state; a refusal stays
	 * on the form, where the durable error sentence sits under the field.
	 */
	const HandleSubmit = async (Event: React.FormEvent) => {
		Event.preventDefault();

		if (!Email) {
			SetInternalError("Email is required");

			return;
		}

		if (!/\S+@\S+\.\S+/.test(Email)) {
			SetInternalError("Please enter a valid email address");

			return;
		}

		SetInternalError("");

		const Accepted = await OnSubmit?.(Email);

		if (Accepted === false) return;

		SetIsSubmitted(true);
	};

	const BackToSignIn = T("account.forgotPassword.backToSignIn", {
		defaultValue: "Back to Sign In",
	});

	return (
		<>
			<div className="flex flex-col space-y-1 p-6 text-center">
				<p className="text-sm text-card-foreground opacity-70">
					{Content.Description}
				</p>
			</div>

			{!IsSubmitted ? (
				<div className="p-6 pt-0">
					<form
						className="space-y-4"
						onSubmit={HandleSubmit}

						aria-label="Password reset request form"
					>
						<div aria-live="polite" aria-atomic="true">
							{(ErrorMessage || InternalError) && (
								<p className="auth-shell__error" role="alert">
									{ErrorMessage || InternalError}
								</p>
							)}
						</div>

						<DynamicInput
							Content={{
								...EmailField,
								OnChange: SetEmail,
							}}

							Id="email"
						/>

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
				</div>
			) : (
				<div
					className="space-y-4 p-6 pt-0"
					role="status"
					aria-live="polite"
				>
					<div className="auth-shell__status flex justify-center">
						<StateBadge
							Label={T("auth.forgotPassword.sentStatus", {
								defaultValue: StateLabel.Ready,
							})}
						/>
					</div>

					{/* The sentence ends on the address it was sent to. The copy
					    ("A reset link was sent to") is a clause with the address as
					    its object, so printing the clause alone left the card
					    saying "sent to" and naming nothing; the value takes the
					    record's own mono ink so it reads as the fact. */}
					<p className="auth-shell__report-sentence">
						{SuccessMessage || "A reset link was sent to"}{" "}
						<span className="auth-shell__report-value">
							{Email}
						</span>
					</p>

					{ResendButton && (
						<>
							<p className="auth-shell__note">
								Didn't receive the email?
							</p>

							<DynamicButton
								Content={{
									Text: ResendButton.Text,
									Variant: "default",
									ClassName: "auth-shell__primary",
								}}
								OnAction={() => OnResend?.()}
							/>
						</>
					)}

					<a className="auth-shell__alternate" href="/Account/SignIn">
						{BackToSignIn}
					</a>
				</div>
			)}
		</>
	);
};

export { Forgot };

export default Forgot;

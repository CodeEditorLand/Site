/**
 * Form - orchestrates sign-in, sign-up, forgot-password, and
 * reset-password views as a single-page flow.
 *
 * Switches between views based on `Route` (`signin` | `signup` |
 * `forgot-password` | `reset-password` - the union
 * `Dynamic/Interface/Property/Page/Account.ts` declares). Handles Auth0 token
 * exchange and error display via toast notifications.
 */
import { useEffect, useState } from "react";

import { toast } from "sonner";

import { AuthAPI as AuthAPIClass } from "../../Library/API/Authentication";

import { SubjectOf } from "../../Library/Session/Read";

import { WriteSession } from "../../Library/Session/Write";

import { RememberLegacyUser } from "../../Library/Session/Legacy";

import { Forgot } from "./Forgot";

import { Reset } from "./Reset";

import { SignIn } from "./SignIn";

import { SignUp } from "./SignUp";

import type Property from "../Dynamic/Interface/Property/Page/Account.js";

const Authentication = new AuthAPIClass();

/**
 * The site's own session, written by the one module that owns the hand-off.
 *
 * `Library/Session/Write` writes the three parts together - the `session`
 * cookie, the `session_token` storage row, and the worker row the `/Dashboard`
 * gate reads before it lets a navigation through. This function used to type
 * the first two by hand and never wrote the third, so a reader who signed in
 * here arrived at a gate that had no row for them.
 *
 * The receipt is not awaited: the form's job after a successful sign-in is to
 * show the session and move on, and `WriteSession` never rejects - it reports
 * what happened, and the surfaces that need to state the receipt read it.
 */
const SetSessionToken = (Token: string): void => {
	void WriteSession(Token, SubjectOf(Token));
};

const NavigateToPath = (Path: string): void => {
	window.location.href = Path;
};

const Form = ({
	Content,
	Route,
	ResetToken,
	ClassName,
	OnSignIn,
	OnSignUp,
	OnForgotPassword,
	OnResetPassword,
	OnNavigate,
}: Property) => {
	/*
	 * The content table's fields are named after the surfaces they fill, so
	 * destructuring them under their own names shadows the components imported
	 * above: `<SignIn>` resolved to `Content.SignIn` - an object - and React
	 * refuses an object as an element type. Only the two entries that collide are
	 * renamed; `ForgotPassword` and `ResetPassword` do not collide because their
	 * components are `Forgot` and `Reset`.
	 */
	const {
		SignIn: SignInContent,

		SignUp: SignUpContent,
		ForgotPassword,
		ResetPassword,
	} = Content;

	const Navigate = OnNavigate || NavigateToPath;

	// Loading states
	const [, SetIsSignInLoading] = useState(false);

	const [, SetIsSignUpLoading] = useState(false);

	const [, SetIsForgotPasswordLoading] = useState(false);

	const [, SetIsResetPasswordLoading] = useState(false);

	const [, SetIsOAuthLoading] = useState(false);

	// Error states
	const [, SetSignInErrorMessage] = useState<string>("");

	const [, SetSignUpErrorMessage] = useState<string>("");

	const [, SetForgotPasswordErrorMessage] = useState<string>("");

	const [, SetResetPasswordErrorMessage] = useState<string>("");

	const HandleSignIn = async (
		Email: string,

		Password: string,
	): Promise<void> => {
		SetIsSignInLoading(true);

		SetSignInErrorMessage("");

		try {
			const ResponseData = await Authentication.Login(Email, Password);

			const { session: SessionData, user: UserData } = ResponseData;

			SetSessionToken(SessionData.token);

			RememberLegacyUser(UserData);

			toast.success(
				UserData.username
					? `Session written: ${UserData.username}`
					: "Session written",
			);

			OnSignIn?.(Email, Password);

			// Redirect to account dashboard
			setTimeout(() => {
				Navigate("/Dashboard");
			}, 1000);
		} catch (ErrorInstance) {
			const ErrorMessage =
				ErrorInstance instanceof Error
					? ErrorInstance.message
					: "An unexpected error occurred";

			SetSignInErrorMessage(ErrorMessage);

			toast.error(ErrorMessage);
		} finally {
			SetIsSignInLoading(false);
		}
	};

	const HandleSignUp = async (
		Email: string,

		Password: string,

		ConfirmPassword: string,

		TermsAccepted: boolean,
	): Promise<void> => {
		SetIsSignUpLoading(true);

		SetSignUpErrorMessage("");

		try {
			const Username = Email.split("@")[0] || "user";

			const ResponseData = await Authentication.Register(
				Email,

				Password,

				Username,

				undefined,
			);

			const { session: SessionData, user: UserData } = ResponseData;

			SetSessionToken(SessionData.token);

			RememberLegacyUser(UserData);

			toast.success(
				"Account created successfully! Please verify your email.",
			);

			OnSignUp?.(Email, Password, ConfirmPassword, TermsAccepted);

			// Redirect to email verification page
			setTimeout(() => {
				Navigate("/Verify");
			}, 1000);
		} catch (ErrorInstance) {
			const ErrorMessage =
				ErrorInstance instanceof Error
					? ErrorInstance.message
					: "An unexpected error occurred";

			SetSignUpErrorMessage(ErrorMessage);

			toast.error(ErrorMessage);
		} finally {
			SetIsSignUpLoading(false);
		}
	};

	const HandleForgotPassword = async (Email: string): Promise<void> => {
		SetIsForgotPasswordLoading(true);

		SetForgotPasswordErrorMessage("");

		try {
			await Authentication.ForgotPassword(Email);

			toast.success(
				"Password reset email sent. Please check your inbox.",
			);

			OnForgotPassword?.(Email);
		} catch (ErrorInstance) {
			const ErrorMessage =
				ErrorInstance instanceof Error
					? ErrorInstance.message
					: "An unexpected error occurred";

			SetForgotPasswordErrorMessage(ErrorMessage);

			toast.error(ErrorMessage);
		} finally {
			SetIsForgotPasswordLoading(false);
		}
	};

	const HandleResetPassword = async (
		Token: string,

		Password: string,

		ConfirmPassword: string,
	): Promise<void> => {
		SetIsResetPasswordLoading(true);

		SetResetPasswordErrorMessage("");

		try {
			await Authentication.ResetPassword(Token, Password);

			toast.success(
				"Password reset successful! You can now sign in with your new password.",
			);

			OnResetPassword?.(Token, Password, ConfirmPassword);

			setTimeout(() => {
				Navigate("/Account/SignIn");
			}, 2000);
		} catch (ErrorInstance) {
			const ErrorMessage =
				ErrorInstance instanceof Error
					? ErrorInstance.message
					: "An unexpected error occurred";

			SetResetPasswordErrorMessage(ErrorMessage);

			toast.error(ErrorMessage);
		} finally {
			SetIsResetPasswordLoading(false);
		}
	};

	const HandleOAuth = async (Provider?: string) => {
		SetIsOAuthLoading(true);

		try {
			// Default to github if no provider specified
			const AuthProvider =
				(Provider as "github" | "google" | "gitlab") || "github";

			await Authentication.OAuth(AuthProvider);

			// oauth() redirects the browser via window.location.href,
			// so we only reach here if something went wrong
		} catch (ErrorInstance) {
			const ErrorMessage =
				ErrorInstance instanceof Error
					? ErrorInstance.message
					: "OAuth initialization failed";

			toast.error(ErrorMessage);

			SetIsOAuthLoading(false);
		}
	};

	// OAuth callback handler:extract token from URL when returning from OAuth
	useEffect(() => {
		const UrlParameters = new URLSearchParams(window.location.search);

		const OAuthToken = UrlParameters.get("token");

		if (OAuthToken && Route === "signin") {
			SetSessionToken(OAuthToken);

			toast.success("OAuth authentication successful!");

			// Fetch user profile with the new token
			Authentication.GetSession()
				.then((SessionResponse) => {
					RememberLegacyUser(SessionResponse.user);
				})
				.catch(() => {
					// Session fetch failed but token is set:user can still proceed
				});

			Navigate("/Dashboard");
		}
	}, [Route, Navigate]);

	return (
		<div className={`auth-shell__form ${ClassName || ""}`}>
			{Route === "signin" && (
				<SignIn
					Content={SignInContent}

					OnSubmit={HandleSignIn}

					OnOAuth={HandleOAuth}

					OnNavigate={Navigate}
				/>
			)}

			{Route === "signup" && (
				<SignUp
					Content={SignUpContent}

					OnSubmit={HandleSignUp}

					OnOAuth={HandleOAuth}

					OnNavigate={Navigate}
				/>
			)}

			{Route === "forgot-password" && (
				<Forgot
					Content={ForgotPassword}

					OnSubmit={HandleForgotPassword}

					OnResend={() => HandleForgotPassword("")}

					OnNavigate={Navigate}
				/>
			)}

			{Route === "reset-password" && (
				<Reset
					Content={ResetPassword}

					Token={ResetToken || ""}

					OnReset={HandleResetPassword}

					OnNavigate={Navigate}
				/>
			)}
		</div>
	);
};

export { Form };

export default Form;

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

import { Continues, WriteSession } from "../../Library/Session/Write";

import type { SessionReceipt } from "../../Library/Session/Write";

import { RememberLegacyUser } from "../../Library/Session/Legacy";

import { Forgot } from "./Forgot";

import { Reset } from "./Reset";

import { SignIn } from "./SignIn";

import { SignUp } from "./SignUp";

import type Property from "../Dynamic/Interface/Property/Page/Account.js";

const Authentication = new AuthAPIClass();

/**
 * What the form says after a hand-off, in the receipt's own words.
 *
 * `written` is the worker's acknowledgement; `pending` is a posted message
 * whose answer missed the window; `unavailable` is a browser with no worker at
 * all. Each prints as itself, because a toast that says "written" over an
 * unconfirmed row is exactly the guess the receipt exists to stop. `refused`
 * is the one arm the form may not navigate through - the worker that guards
 * `/Dashboard` has said it does not hold the row, so the destination would
 * bounce the reader back here.
 */
const HandoffWords: Record<SessionReceipt, (Name: string) => string> = {
	written: (Name) => `Session written${Name}`,

	pending: (Name) =>
		`Session handed over${Name}. The worker that guards the dashboard has not confirmed it yet.`,

	unavailable: (Name) =>
		`Session written in this browser${Name}. This browser has no worker to hand it to.`,

	refused: (Name) =>
		`The worker refused the session row${Name}. The dashboard would refuse the next navigation, so nothing was opened.`,
};

const HandoffOf = (Receipt: SessionReceipt, Subject?: string): string =>
	HandoffWords[Receipt](Subject ? `: ${Subject}` : "");

/**
 * The same four arms, as a trailing clause.
 *
 * Sign-up's own sentence is about the account, not the session, and it must
 * survive the hand-off whatever the worker answered - so the receipt follows
 * it as one clause rather than replacing it.
 */
const HandoffNote: Record<SessionReceipt, string> = {
	written: "The session is written.",

	pending: "The worker has not confirmed the session row yet.",

	unavailable:
		"This browser has no worker, so the session lives in its cookie and storage row.",

	refused:
		"The worker refused the session row; the dashboard may ask you to sign in again.",
};

/**
 * The site's own session, written by the one module that owns the hand-off.
 *
 * `Library/Session/Write` writes the three parts together - the `session`
 * cookie, the `session_token` storage row, and the worker row the `/Dashboard`
 * gate reads before it lets a navigation through. This function used to type
 * the first two by hand and never wrote the third, so a reader who signed in
 * here arrived at a gate that had no row for them.
 *
 * The receipt is returned, not awaited and dropped: the worker's answer is the
 * only evidence the next navigation will be allowed, and `WriteSession` never
 * rejects - it reports which of its four arms happened.
 */
const SetSessionToken = (Token: string): Promise<SessionReceipt> =>
	WriteSession(Token, SubjectOf(Token));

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

			// The receipt is the gate's evidence: by the time this resolves,
			// the dashboard's worker row has been acknowledged, has not
			// answered, or has been refused - so the navigation follows the
			// answer instead of a fixed second that guessed one had arrived.
			const Receipt = await SetSessionToken(SessionData.token);

			const Sentence = HandoffOf(Receipt, UserData.username);

			RememberLegacyUser(UserData);

			OnSignIn?.(Email, Password);

			if (Continues(Receipt)) {
				toast.success(Sentence);

				// Redirect to account dashboard. A browser with no worker has
				// no gate to satisfy, and a pending row may still land, so both
				// continue - only a refusal stays here.
				Navigate("/Dashboard");
			} else {
				// The worker that guards /Dashboard holds no row for this
				// session, so opening the dashboard would bounce the reader
				// straight back. The form stays, and signing in again is the
				// action that is actually available.
				toast.error(Sentence);
			}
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

			const Receipt = await SetSessionToken(SessionData.token);

			RememberLegacyUser(UserData);

			// The account was created whatever the worker answered, so the
			// success sentence stays; the hand-off's own note follows it,
			// because a session the worker refused will be asked for again at
			// the dashboard and the reader should know that now.
			toast.success(
				`Account created successfully! Please verify your email. ${HandoffNote[Receipt]}`,
			);

			OnSignUp?.(Email, Password, ConfirmPassword, TermsAccepted);

			// Redirect to email verification page. `/Verify` is not the
			// worker-gated route, so a refused row does not change this step.
			Navigate("/Verify");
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

	// OAuth callback handler: extract the token from the URL when returning
	// from OAuth. The hand-off is awaited, so the toast states the receipt the
	// worker actually gave and the dashboard is only opened on an arm its gate
	// can honour - this used to post the write and navigate in the same tick.
	useEffect(() => {
		const UrlParameters = new URLSearchParams(window.location.search);

		const OAuthToken = UrlParameters.get("token");

		if (!OAuthToken || Route !== "signin") return;

		let Current = true;

		void (async () => {
			const Receipt = await SetSessionToken(OAuthToken);

			if (!Current) return;

			const Handoff = HandoffOf(Receipt);

			if (!Continues(Receipt)) {
				toast.error(Handoff);

				return;
			}

			toast.success(
				Receipt === "written"
					? "OAuth authentication successful!"
					: `OAuth authentication successful! ${HandoffNote[Receipt]}`,
			);

			// Fetch user profile with the new token
			Authentication.GetSession()
				.then((SessionResponse) => {
					RememberLegacyUser(SessionResponse.user);
				})
				.catch(() => {
					// Session fetch failed but token is set:user can still proceed
				});

			Navigate("/Dashboard");
		})();

		return () => {
			Current = false;
		};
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

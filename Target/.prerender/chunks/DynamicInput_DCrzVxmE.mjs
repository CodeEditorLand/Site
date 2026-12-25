import { r as GetWorkersClient } from "./Base_CTcmA8IC.mjs";
import { t as Field } from "./Field_CuoEKEcP.mjs";
import { t as Input } from "./Input_CA_m1syG.mjs";
import { useId } from "react";
import { jsx } from "react/jsx-runtime";
// Source/Component/Auth/Content.ts
/** The four account forms, shared by /Account/ForgotPassword and /Account/ResetPassword. */
var AccountContent = (T) => ({
	SignIn: {
		Title: T("button.signIn", { defaultValue: "Sign In to Your Account" }),
		Description: "",
		EmailField: { Label: T("label.email", { defaultValue: "Email Address" }) },
		PasswordField: { Label: T("label.password", { defaultValue: "Password" }) },
		SubmitButton: { Text: T("button.signIn", { defaultValue: "Sign In to Your Account" }) }
	},
	SignUp: {
		Title: T("account.signUp.title", { defaultValue: "Create Account" }),
		Description: "",
		EmailField: { Label: T("label.email", { defaultValue: "Email Address" }) },
		PasswordField: { Label: T("label.password", { defaultValue: "Password" }) },
		ConfirmPasswordField: { Label: T("account.signUp.confirmPasswordLabel", { defaultValue: "Confirm Password" }) },
		TermsCheckbox: { Label: T("account.signUp.termsLabel", { defaultValue: "I agree to the Terms of Service and Privacy Policy" }) },
		SubmitButton: { Text: T("common.button.signUp", { defaultValue: "Create Account" }) }
	},
	ForgotPassword: {
		Title: T("account.forgotPassword.title", { defaultValue: "Reset Your Password" }),
		Description: T("account.forgotPassword.subtitle", { defaultValue: "One address. The provider sends a reset link to it, and the link opens for one hour." }),
		EmailField: {
			Label: T("label.email", { defaultValue: "Email Address" }),
			Placeholder: T("account.forgotPassword.emailPlaceholder", { defaultValue: "name@example.com" }),
			Type: "email",
			Required: true
		},
		SubmitButton: {
			Text: T("account.forgotPassword.submit", { defaultValue: "Send Reset Link" }),
			Variant: "default",
			FullWidth: true
		},
		SuccessMessage: T("account.forgotPassword.success.subtitle", { defaultValue: "A reset link was sent to" })
	},
	ResetPassword: {
		Title: T("account.resetPassword.title", { defaultValue: "Set a New Password" }),
		Description: T("account.resetPassword.subtitle", { defaultValue: "The new password replaces the old one at the provider." }),
		PasswordField: {
			Label: T("account.resetPassword.passwordLabel", { defaultValue: "New Password" }),
			Placeholder: T("account.resetPassword.passwordPlaceholder", { defaultValue: "Enter a strong new password" }),
			HelperText: T("account.resetPassword.passwordHint", { defaultValue: "Minimum 8 characters" }),
			Type: "password",
			Required: true
		},
		ConfirmPasswordField: {
			Label: T("account.resetPassword.confirmLabel", { defaultValue: "Confirm New Password" }),
			Placeholder: T("account.resetPassword.confirmPlaceholder", { defaultValue: "Re-enter your new password exactly as above" }),
			Type: "password",
			Required: true
		},
		SubmitButton: {
			Text: T("account.resetPassword.submit", { defaultValue: "Set New Password" }),
			Variant: "default",
			FullWidth: true
		},
		CheckingMessage: T("account.resetPassword.checkingMessage", { defaultValue: "Reading the reset token from the address." }),
		InvalidTokenMessage: T("account.resetPassword.invalidToken.description", { defaultValue: "The reset link has expired or was already used. A link works once and closes after one hour." }),
		SuccessMessage: T("account.resetPassword.success.description", { defaultValue: "The password is changed.\n\nThe old one no longer opens the account; sign in with the new one." })
	},
	Footer: {}
});
/**
* The verify card's four states, shared by /Verify in both entry modes.
*
* The keys carry the `verify:` prefix because `GetI18n()` resolves against
* `defaultNS: "common"`: an unprefixed `verify.pending.title` is looked up as
* `Common.verify.pending.title`, which does not exist, so the call fell
* through to its `defaultValue` and `Verify.json` was never read. The prefix
* makes the file the copy and the default the missing-key arm.
*/
var VerifyContent = (T) => ({ Verification: {
	Pending: {
		Title: T("verify:pending.title", { defaultValue: "Check The Inbox" }),
		Description: T("verify:pending.description", { defaultValue: "A link was sent to the address on the account. It opens for 24 hours and works once.\n\nIf nothing arrives in a few minutes, the spam folder is the next place to look.\n\nThe link is a credential: anyone who opens it verifies the address." }),
		ResendButton: {
			Text: T("verify:pending.resendButton", { defaultValue: "Send A New Link" }),
			Variant: "default",
			FullWidth: true
		}
	},
	Verifying: {
		Title: T("verify:verifying.title", { defaultValue: "Verifying your email" }),
		Description: T("verify:verifying.description", { defaultValue: "Checking the email address with the provider." })
	},
	Success: {
		Title: T("verify:success.title", { defaultValue: "Email Verified" }),
		Description: T("verify:success.description", { defaultValue: "The address on the account is verified. Signing in is the last step before the workspace opens." }),
		ContinueButton: {
			Text: T("verify:success.continueButton", { defaultValue: "OPEN THE DASHBOARD" }),
			Variant: "default",
			FullWidth: true
		}
	},
	Error: {
		Title: T("verify:error.title", { defaultValue: "Verification Interrupted" }),
		Description: T("verify:error.description", { defaultValue: "The link carried no token the provider recognises, or the token's window has closed. A new link is the only way forward." }),
		BackToSignInButton: {
			Text: T("verify:error.backToSignInButton", { defaultValue: "SIGN IN" }),
			Variant: "default",
			FullWidth: true
		}
	}
} });
// Source/Library/API/Outcome.ts
/** The arm that proves the operation ran and succeeded. */
var Confirmed = { Kind: "confirmed" };
/** The worker answered and refused. `Detail` is what it said, if anything. */
var Refused = (Detail) => ({
	Kind: "refused",
	Detail
});
/** Nothing proved anything: no answer came back, or nothing was asked. */
var Unavailable = (Detail) => ({
	Kind: "unavailable",
	Detail
});
/** Read a callback's answer in the outcome vocabulary. */
var OutcomeOf = (Value) => typeof Value === "boolean" ? Value ? Confirmed : Refused() : Value;
/**
* Read the client's response in the outcome vocabulary.
*
* This is the one place `unreachable` is interpreted: it is set only by the
* transport's retry-exhausted arm, so its presence means no response was ever
* read and the `error` is the client's own words rather than the worker's.
*/
var OutcomeFrom = (Response) => Response.success ? Confirmed : Response.unreachable ? Unavailable(Response.error) : Refused(Response.error);
// Source/Library/API/Authentication.ts
/**
* Authentication API adapter - one method per account and session operation.
*
* Most methods return the unwrapped payload or throw the worker's error
* message. The two verification methods return an `Outcome` instead: their
* adverse arms are different facts (the worker refused, or no answer came
* back), and a thrown string cannot carry that difference.
*/
var AuthAPI = class {
	Workers = GetWorkersClient();
	async Login(Email, Password) {
		const Response = await this.Workers.Authentication.Login(Email, Password);
		if (!Response.success || !Response.data) throw new Error(Response.error || "Login failed");
		return Response.data;
	}
	async Register(Email, Password, Username, DisplayName) {
		const Response = await this.Workers.Authentication.Register(Email, Password, Username, DisplayName);
		if (!Response.success || !Response.data) throw new Error(Response.error || "Registration failed");
		return Response.data;
	}
	async Logout() {
		const Response = await this.Workers.Authentication.Logout();
		if (!Response.success) throw new Error(Response.error || "Logout failed");
	}
	async Refresh(Token) {
		const Response = await this.Workers.Authentication.Refresh(Token);
		if (!Response.success || !Response.data) throw new Error(Response.error || "Token refresh failed");
		return Response.data;
	}
	/**
	* Exchange a verification token.
	*
	* Returns the ARM rather than throwing, because the two adverse arms are
	* different facts and every surface above has to print them differently: a
	* worker that answered `success: false` refused the token, while a request
	* that never completed establishes nothing about it. `OutcomeFrom` is the
	* one place the transport's `unreachable` fact is read.
	*/
	async VerifyEmail(Token) {
		return OutcomeFrom(await this.Workers.Authentication.VerifyEmail(Token));
	}
	/**
	* Request a new verification link.
	*
	* The endpoint is SESSION-SCOPED: it posts no body, so the worker resends
	* to the address on the signed-in account. The card's email field is not
	* the recipient and must never be reported as one.
	*/
	async ResendVerification() {
		return OutcomeFrom(await this.Workers.Authentication.ResendVerification());
	}
	async ForgotPassword(Email) {
		const Response = await this.Workers.Authentication.ForgotPassword(Email);
		if (!Response.success || !Response.data) throw new Error(Response.error || "Password reset request failed");
		return Response.data;
	}
	async ResetPassword(Token, Password) {
		const Response = await this.Workers.Authentication.ResetPassword(Token, Password);
		if (!Response.success) throw new Error(Response.error || "Password reset failed");
	}
	async GetSession() {
		const Response = await this.Workers.Authentication.GetSession();
		if (!Response.success || !Response.data) throw new Error(Response.error || "Failed to get session");
		return Response.data;
	}
	async OAuth(Provider) {
		return await this.Workers.Authentication.OAuth(Provider);
	}
};
new AuthAPI();
// Source/Component/Dynamic/DynamicInput.tsx
/**
* Dynamic Input - the content-schema adapter over `UI/Field` + `UI/Input`.
*
* ─── WHY THE FIELD OWNS THE ANATOMY ──────────────────────────────────────
* This adapter used to draw its own six parts: a box, a label printed AFTER it,
* an error paragraph, a helper paragraph that disappeared the moment an error
* appeared, and two ids it picked by hand. That is the field anatomy, and it
* already has an owner - `UI/Field` prints the name, the box, the sentences, the
* counter and the state, and wires the ids it prints to the control it is given.
* So the adapter's whole job is now translation: schema in, one `Field` around
* one `Input` out.
*
* ─── WHAT THE ADAPTER STILL DECIDES, AND WHY ─────────────────────────────
*  - The id. `Id` is the schema's; absent, `useId()` is stable across server and
*    client (a random id caused React #418). It is passed as the field's id, so
*    the label, the sentences and the control all name the same thing.
*  - The hint's visibility. The schema says `HelperText` is the format before the
*    reader gets it wrong and `Error` is the refusal; the older adapter printed
*    them as alternatives and existing forms (recovery, verification) depend on
*    that shape. `Field` can print both - and new callers should - but this
*    adapter keeps the alternative so a migrated form does not gain a sentence
*    its layout was not composed for.
*  - `ClassName` stays on the control, where the schema always put it. The
*    block's own class is additive and inert.
*  - `OnChange` fires ONCE. The handler used to be invoked twice per keystroke
*    (the destructured `OnChange` and `Content.OnChange` are the same function),
*    which doubled every write it performed. The control's own props are not
*    spread after the handler, so a passthrough cannot replace the form's only
*    update path.
*
* ─── WHAT IT DOES NOT DO ─────────────────────────────────────────────────
* No native form submission, no auth, no validation timing: the form owns those
* and the adapter only reports the value up. `value`/`defaultValue` pass through
* as given - a caller that hands a default value keeps an uncontrolled control.
*/
var DynamicInput = ({ Content, Id: PropertyIdentifier }) => {
	const { Label: LabelText, Placeholder, Type = "text", Value, DefaultValue, Error, Disabled = false, Required = false, HelperText, ClassName, OnChange, AutoComplete } = Content;
	const AutoId = useId();
	return /* @__PURE__ */ jsx(Field, {
		Id: PropertyIdentifier || AutoId,
		Label: LabelText,
		Hint: Error ? void 0 : HelperText,
		Error,
		Required,
		Disabled,
		ClassName: "StaccatoInput",
		children: /* @__PURE__ */ jsx(Input, {
			type: Type,
			placeholder: Placeholder,
			value: Value,
			defaultValue: DefaultValue,
			disabled: Disabled,
			required: Required,
			className: ClassName,
			...AutoComplete ? { autoComplete: AutoComplete } : {},
			onChange: (Event) => {
				OnChange?.(Event.target.value);
			}
		})
	});
};
export { AccountContent as a, Unavailable as i, AuthAPI as n, VerifyContent as o, OutcomeOf as r, DynamicInput as t };

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { n as AuthAPI, t as DynamicInput } from "./DynamicInput_DCrzVxmE.mjs";
import { i as SubjectOf, n as WriteSession, t as Continues } from "./Write_CebKngj7.mjs";
import { i as RememberLegacyUser } from "./Legacy_C2DBfyC4.mjs";
import { useTranslation } from "react-i18next";
import * as lucide from "lucide-react";
import { n as StateLabel, r as StateBadge } from "./DynamicStateReport_BZxA1TtL.mjs";
import { t as DynamicButton } from "./DynamicButton_Ai56IFKW.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { t as AuthReport } from "./Report_R1ixKcTH.mjs";
import { t as Checkbox } from "./Checkbox_Trrplig6.mjs";
import { t as Label } from "./Label_i3s_HEWK.mjs";
// Source/Component/Auth/Forgot.tsx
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
var Forgot = ({ Content, OnSubmit, OnResend, IsLoading = false, ErrorMessage }) => {
	const { t: T } = useTranslation("account");
	const { EmailField, SubmitButton, ResendButton, SuccessMessage } = Content;
	const [Email, SetEmail] = useState("");
	const [IsSubmitted, SetIsSubmitted] = useState(false);
	const [InternalError, SetInternalError] = useState("");
	const HandleSubmit = async (Event) => {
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
		if (await OnSubmit?.(Email) === false) return;
		SetIsSubmitted(true);
	};
	const BackToSignIn = T("account.forgotPassword.backToSignIn", { defaultValue: "Back to Sign In" });
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
		className: "flex flex-col space-y-1 p-6 text-center",
		children: /* @__PURE__ */ jsx("p", {
			className: "text-card-foreground text-sm opacity-70",
			children: Content.Description
		})
	}), !IsSubmitted ? /* @__PURE__ */ jsx("div", {
		className: "p-6 pt-0",
		children: /* @__PURE__ */ jsxs("form", {
			className: "space-y-4",
			onSubmit: HandleSubmit,
			"aria-label": "Password reset request form",
			children: [
				/* @__PURE__ */ jsx("div", {
					"aria-live": "polite",
					"aria-atomic": "true",
					children: (ErrorMessage || InternalError) && /* @__PURE__ */ jsx("p", {
						className: "auth-shell__error",
						role: "alert",
						children: ErrorMessage || InternalError
					})
				}),
				/* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						...EmailField,
						OnChange: SetEmail
					},
					Id: "email"
				}),
				/* @__PURE__ */ jsx(DynamicButton, {
					Content: {
						...SubmitButton,
						Type: "submit",
						Variant: "default",
						FullWidth: true,
						ClassName: "auth-shell__primary"
					},
					IsLoading
				})
			]
		})
	}) : /* @__PURE__ */ jsxs("div", {
		className: "space-y-4 p-6 pt-0",
		role: "status",
		"aria-live": "polite",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "auth-shell__status flex justify-center",
				children: /* @__PURE__ */ jsx(StateBadge, { Label: T("auth.forgotPassword.sentStatus", { defaultValue: StateLabel.Ready }) })
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "auth-shell__report-sentence",
				children: [
					SuccessMessage || "A reset link was sent to",
					" ",
					/* @__PURE__ */ jsx("span", {
						className: "auth-shell__report-value",
						children: Email
					})
				]
			}),
			ResendButton && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("p", {
				className: "auth-shell__note",
				children: "Didn't receive the email?"
			}), /* @__PURE__ */ jsx(DynamicButton, {
				Content: {
					Text: ResendButton.Text,
					Variant: "default",
					ClassName: "auth-shell__primary"
				},
				OnAction: () => OnResend?.()
			})] }),
			/* @__PURE__ */ jsx("a", {
				className: "auth-shell__alternate",
				href: "/Account/SignIn",
				children: BackToSignIn
			})
		]
	})] });
};
// Source/Component/Auth/Strength.ts
/** How many of the three segments a tone fills. */
var StrengthFill = {
	none: 0,
	weak: 1,
	medium: 2,
	strong: 3
};
/** The three segments, in order. */
var StrengthSegments = [
	0,
	1,
	2
];
/**
* The one place the thresholds are written.
*
* Twelve characters with at least one non-alphanumeric character is strong,
* eight is medium, six is weak, and anything shorter is no level at all.
*/
var StrengthOf = (Password) => Password.length >= 12 && /[^a-zA-Z0-9]/.test(Password) ? "strong" : Password.length >= 8 ? "medium" : Password.length >= 6 ? "weak" : "none";
// Source/Component/Auth/Reset.tsx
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
var Reset = ({ Content, Token: PropToken, OnReset, IsLoading = false, ErrorMessage }) => {
	const { t: T } = useTranslation("account");
	const { PasswordField, ConfirmPasswordField, SubmitButton, SuccessMessage, InvalidTokenMessage, CheckingMessage } = Content;
	const [State, SetState] = useState(PropToken ? "valid" : "checking");
	const [Token, SetToken] = useState(PropToken || "");
	const [Password, SetPassword] = useState("");
	const [ConfirmPassword, SetConfirmPassword] = useState("");
	const [ShowPassword, SetShowPassword] = useState(false);
	const [ShowConfirmPassword, SetShowConfirmPassword] = useState(false);
	const [Errors, SetErrors] = useState({});
	useEffect(() => {
		const TokenFromUrl = PropToken || new URLSearchParams(window.location.search).get("token");
		SetToken(TokenFromUrl ?? "");
		SetState(TokenFromUrl ? "valid" : "invalid");
	}, [PropToken]);
	const Validate = () => {
		const NewErrors = {};
		if (!Password) NewErrors.password = "Password is required";
		else if (Password.length < 8) NewErrors.password = "Password must be at least 8 characters";
		if (!ConfirmPassword) NewErrors.confirmPassword = "Please confirm your password";
		else if (Password !== ConfirmPassword) NewErrors.confirmPassword = "Passwords do not match";
		SetErrors(NewErrors);
		return Object.keys(NewErrors).length === 0;
	};
	const HandleSubmit = async (Event) => {
		Event.preventDefault();
		if (!Validate() || !Token) return;
		if (await OnReset?.(Token, Password, ConfirmPassword) === false) return;
		SetState("success");
	};
	const Tone = StrengthOf(Password);
	const Filled = StrengthFill[Tone];
	const BackToSignIn = T("account.forgotPassword.backToSignIn", { defaultValue: "Back to Sign In" });
	const GoToSignIn = T("account.resetPassword.success.button", { defaultValue: "Sign In" });
	if (State === "checking") return /* @__PURE__ */ jsx("div", {
		className: "p-6 pt-6",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-4",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "auth-shell__status flex justify-center",
					children: /* @__PURE__ */ jsx(StateBadge, { Label: T("auth.resetPassword.checkingStatus", { defaultValue: StateLabel.Loading }) })
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "StateBusy StateBusy--stack mx-auto w-40",
					"aria-busy": "true",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ jsx("span", {
						className: "StateBusy__Bar",
						style: { "--bar": "100%" }
					}), /* @__PURE__ */ jsx("span", {
						className: "StateBusy__Bar",
						style: { "--bar": "64%" }
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-muted-foreground",
					role: "status",
					children: CheckingMessage || "Validating your reset link, please wait..."
				})
			]
		})
	});
	if (State === "invalid") return /* @__PURE__ */ jsx(AuthReport, {
		State: T("auth.resetPassword.expiredStatus", { defaultValue: StateLabel.Unavailable }),
		Title: T("account.resetPassword.invalidToken.title", { defaultValue: "Link Expired or Invalid" }),
		Sentence: InvalidTokenMessage || "This password reset link is invalid or has expired. Please request a new one.",
		Glyph: "alert",
		Role: "alert",
		children: /* @__PURE__ */ jsx(DynamicButton, { Content: {
			Text: BackToSignIn,
			Variant: "default",
			ClassName: "auth-shell__primary",
			Href: "/Account/SignIn"
		} })
	});
	if (State === "success") return /* @__PURE__ */ jsx(AuthReport, {
		State: T("auth.resetPassword.updatedStatus", { defaultValue: StateLabel.Ready }),
		Title: T("account.resetPassword.success.title", { defaultValue: "Password updated" }),
		Sentence: SuccessMessage || "Your password has been reset successfully. You can now sign in with your new password.",
		Glyph: "check",
		Role: "status",
		children: /* @__PURE__ */ jsx(DynamicButton, { Content: {
			Text: GoToSignIn,
			Variant: "default",
			ClassName: "auth-shell__primary",
			Href: "/Account/SignIn"
		} })
	});
	return /* @__PURE__ */ jsxs("form", {
		className: "space-y-4 p-6",
		onSubmit: HandleSubmit,
		"aria-label": "Reset password form",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "flex flex-col space-y-1 text-center",
				children: /* @__PURE__ */ jsx("p", {
					className: "text-card-foreground text-sm opacity-70",
					children: Content.Description
				})
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-live": "polite",
				"aria-atomic": "true",
				children: ErrorMessage && /* @__PURE__ */ jsx("p", {
					className: "auth-shell__error",
					role: "alert",
					children: ErrorMessage
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "auth-shell__field",
				children: [/* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						...PasswordField,
						Type: ShowPassword ? "text" : "password",
						OnChange: SetPassword,
						AutoComplete: "new-password",
						Error: Errors.password
					},
					Id: "password"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "auth-shell__reveal",
					onClick: () => SetShowPassword(!ShowPassword),
					children: ShowPassword ? "Hide password" : "Show password"
				})]
			}),
			Password && /* @__PURE__ */ jsx("div", {
				className: "auth-shell__strength",
				role: "status",
				"aria-label": Tone === "strong" || Tone === "medium" ? "Strong password" : "Weak password",
				children: StrengthSegments.map((Segment) => /* @__PURE__ */ jsx("span", { className: ["auth-shell__strength-segment", Segment < Filled ? `auth-shell__strength-segment--${Tone}` : ""].filter(Boolean).join(" ") }, Segment))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "auth-shell__field",
				children: [/* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						...ConfirmPasswordField,
						Type: ShowConfirmPassword ? "text" : "password",
						OnChange: SetConfirmPassword,
						AutoComplete: "new-password",
						Error: Errors.confirmPassword
					},
					Id: "confirmPassword"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "auth-shell__reveal",
					onClick: () => SetShowConfirmPassword(!ShowConfirmPassword),
					children: ShowConfirmPassword ? "Hide confirm password" : "Show confirm password"
				})]
			}),
			/* @__PURE__ */ jsx(DynamicButton, {
				Content: {
					...SubmitButton,
					Type: "submit",
					Variant: "default",
					FullWidth: true,
					ClassName: "auth-shell__primary"
				},
				IsLoading
			})
		]
	});
};
// Source/Component/Auth/SignIn.tsx
/**
* SignIn - the credential form for the Cloud tier.
*
* Renders inside the route's `AuthShell`: the page frame (the /KICKER, the
* `h1`, the supporting sentence and the one page-level alternate action)
* belongs to the shell, and this island owns only what is inside it - the two
* fields, the reveal control, the validation, the provider button and the two
* footer alternates.
*
* The vocabulary is the shell's (`auth-shell__form`, `auth-shell__field`,
* `auth-shell__error`, `auth-shell__primary`, `auth-shell__alternate`), so
* sign-in, sign-up, forgot-password and reset-password are one form language
* rather than four centred cards.
*
* This submit stays a native `<button type="submit">`, so it carries the
* published `.emphasis-expressive` tier rather than the Jelly `--jelly-*`
* properties the other auth actions set (DESIGN.md §7 DR-16): it is the form's
* default button, and a form with two blocking fields and no native submit
* button does not submit on Enter - measured in Chromium 157 - so a Jelly
* submit here would cost the keyboard path.
*
* Behaviour: the same two fields, the same validation predicates and messages,
* the same submit gate, the same OAuth hand-off and the same footer
* destinations. The validation result is read, so every error prints as a full
* sentence in the shell's error style.
*/
/** The one place this form's validation messages are written. */
var Messages$1 = {
	emailRequired: "Email is required",
	emailInvalid: "Please enter a valid email",
	passwordRequired: "Password is required"
};
/**
* Dynamic SignIn component that accepts form schema
* Renders email/password form with optional OAuth and footer links
*/
var SignIn = ({ Content, OnSubmit, OnOAuth, OnNavigate, ClassName, IsLoading = false, ErrorMessage }) => {
	const { Title, Description, EmailField, PasswordField, SubmitButton, OauthButton, ShowDivider = true, FooterLinks } = Content;
	const [Email, SetEmail] = useState("");
	const [Password, SetPassword] = useState("");
	const [ShowPassword, SetShowPassword] = useState(false);
	const [Errors, SetErrors] = useState({});
	const { t: T } = useTranslation("account");
	const Validate = () => {
		const NewErrors = {};
		if (!Email) NewErrors.email = Messages$1.emailRequired;
		else if (!/\S+@\S+\.\S+/.test(Email)) NewErrors.email = Messages$1.emailInvalid;
		if (!Password) NewErrors.password = Messages$1.passwordRequired;
		SetErrors(NewErrors);
		return Object.keys(NewErrors).length === 0;
	};
	const HandleSubmit = (Event) => {
		Event.preventDefault();
		if (!IsLoading && Validate()) OnSubmit?.(Email, Password);
	};
	return /* @__PURE__ */ jsxs("form", {
		className: `auth-shell__form ${ClassName || ""}`,
		onSubmit: HandleSubmit,
		"aria-label": "Sign in form",
		children: [
			Title && /* @__PURE__ */ jsx("p", {
				className: "auth-shell__note",
				children: Title
			}),
			Description && /* @__PURE__ */ jsx("p", {
				className: "auth-shell__report-sentence",
				children: Description
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-live": "polite",
				"aria-atomic": "true",
				children: ErrorMessage && /* @__PURE__ */ jsx("p", {
					className: "auth-shell__error",
					role: "alert",
					children: ErrorMessage
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "auth-shell__field",
				children: /* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						...EmailField,
						OnChange: SetEmail,
						...Errors.email ? { Error: Errors.email } : {}
					},
					Id: "email"
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "auth-shell__field",
				children: [/* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						...PasswordField,
						Type: ShowPassword ? "text" : "password",
						OnChange: SetPassword,
						...Errors.password ? { Error: Errors.password } : {}
					},
					Id: "password"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "auth-shell__reveal",
					"aria-label": ShowPassword ? T("signIn.hidePassword", { defaultValue: "Hide password" }) : T("signIn.showPassword", { defaultValue: "Show password" }),
					onClick: () => SetShowPassword(!ShowPassword),
					children: ShowPassword ? /* @__PURE__ */ jsx(lucide.EyeOff, { "aria-hidden": "true" }) : /* @__PURE__ */ jsx(lucide.Eye, { "aria-hidden": "true" })
				})]
			}),
			/* @__PURE__ */ jsx(DynamicButton, {
				Content: {
					...SubmitButton,
					Type: "submit",
					FullWidth: true,
					ClassName: "auth-shell__primary emphasis-expressive"
				},
				IsLoading
			}),
			ShowDivider && /* @__PURE__ */ jsx("p", {
				className: "auth-shell__divider",
				children: "Or"
			}),
			OauthButton && /* @__PURE__ */ jsx(DynamicButton, {
				Content: {
					...OauthButton,
					FullWidth: true
				},
				...OnOAuth ? { OnAction: OnOAuth } : {}
			}),
			(FooterLinks?.SignUp || FooterLinks?.ForgotPassword) && /* @__PURE__ */ jsxs("div", {
				className: "auth-shell__footer",
				children: [FooterLinks?.SignUp && /* @__PURE__ */ jsxs("div", {
					className: "auth-shell__footer-row",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "auth-shell__alternate",
						onClick: () => FooterLinks.SignUp && OnNavigate?.(FooterLinks.SignUp.Href),
						children: FooterLinks.SignUp.Label
					}), /* @__PURE__ */ jsx("p", {
						className: "auth-shell__note",
						children: "Don't have an account?"
					})]
				}), FooterLinks?.ForgotPassword && /* @__PURE__ */ jsxs("div", {
					className: "auth-shell__footer-row",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "auth-shell__alternate",
						onClick: () => FooterLinks.ForgotPassword && OnNavigate?.(FooterLinks.ForgotPassword.Href),
						children: FooterLinks.ForgotPassword.Label
					}), /* @__PURE__ */ jsx("p", {
						className: "auth-shell__note",
						children: "Forgot your password?"
					})]
				})]
			})
		]
	});
};
// Source/Component/Dynamic/DynamicCheckbox.tsx
/**
* Dynamic Checkbox component that accepts content schema
* Composes Checkbox with Label and optional description
*/
var DynamicCheckbox = ({ Content, Name, OnCheckedChange }) => {
	const { Label: LabelText, Description, Checked, DefaultChecked, Disabled = false, Indeterminate = false, OnChange, ClassName, ...props } = Content;
	const HandleCheckedChange = (NewChecked) => {
		if (OnCheckedChange) OnCheckedChange(NewChecked);
		if (OnChange) OnChange(NewChecked);
	};
	const CheckboxProperties = {
		disabled: Disabled,
		onCheckedChange: HandleCheckedChange,
		className: ClassName,
		...props
	};
	if (Checked !== void 0) CheckboxProperties["checked"] = Checked;
	if (DefaultChecked !== void 0) {
		CheckboxProperties["defaultChecked"] = DefaultChecked;
		if (Checked === void 0) CheckboxProperties["checked"] = DefaultChecked;
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "flex items-start space-x-3",
		children: [/* @__PURE__ */ jsx(Checkbox, {
			name: Name,
			...CheckboxProperties,
			children: Indeterminate && /* @__PURE__ */ jsx("span", {
				className: "animate-pulse",
				children: "?"
			})
		}), (LabelText || Description) && /* @__PURE__ */ jsxs("div", {
			className: "space-y-1.5",
			children: [LabelText && /* @__PURE__ */ jsx(Label, {
				className: "cursor-pointer font-normal",
				onClick: (Event) => {
					Event.preventDefault();
					HandleCheckedChange(!((Checked !== void 0 ? Checked : DefaultChecked) || false));
				},
				children: LabelText
			}), Description && /* @__PURE__ */ jsx("p", {
				className: "text-muted-foreground",
				children: Description
			})]
		})]
	});
};
// Source/Component/Auth/SignUp.tsx
/**
* SignUp - the account registration form for the Cloud tier.
*
* Renders inside the route's `AuthShell`, so the page frame (the /KICKER, the
* `h1`, the supporting sentence and the one page-level alternate action) is
* the shell's and this island owns only what sits inside it: the four fields,
* the reveal control, the strength meter, the terms checkbox, the provider
* buttons and the footer alternate.
*
* The strength meter reads its thresholds from `Auth/Strength.ts` and its
* colours from the shell partial's tone modifier classes - never a literal
* colour in a `style` attribute, on the one surface that is supposed to have
* none.
*
* Behaviour: the same fields, the same validation predicates and messages, the
* same submit gate, the same OAuth hand-off, the same footer destination. The
* email and terms errors are rendered, so every failing branch says what failed
* in a sentence.
*/
/** The one place this form's validation messages are written. */
var Messages = {
	emailRequired: "Email is required",
	emailInvalid: "Please enter a valid email",
	passwordRequired: "Password is required",
	passwordShort: "Password must be at least 8 characters",
	confirmRequired: "Please confirm your password",
	confirmMismatch: "Passwords do not match",
	termsRequired: "You must accept the terms and conditions"
};
/**
* Dynamic SignUp component that accepts registration form schema
* Renders email, password, confirm password, terms checkbox, social OAuth
*/
var SignUp = ({ Content, OnSubmit, OnOAuth, OnNavigate, ClassName, IsLoading = false, ErrorMessage }) => {
	const { Title, Description, EmailField, PasswordField, ConfirmPasswordField, TermsCheckbox, SubmitButton, OauthButtons = [], ShowDivider = true, FooterLinks } = Content;
	const [Email, SetEmail] = useState("");
	const [Password, SetPassword] = useState("");
	const [ConfirmPassword, SetConfirmPassword] = useState("");
	const [ShowPassword, SetShowPassword] = useState(false);
	const [TermsAccepted, SetTermsAccepted] = useState(false);
	const { t: T } = useTranslation("account");
	const [Errors, SetErrors] = useState({});
	const Validate = () => {
		const NewErrors = {};
		if (!Email) NewErrors.email = Messages.emailRequired;
		else if (!/\S+@\S+\.\S+/.test(Email)) NewErrors.email = Messages.emailInvalid;
		if (!Password) NewErrors.password = Messages.passwordRequired;
		else if (Password.length < 8) NewErrors.password = Messages.passwordShort;
		if (!ConfirmPassword) NewErrors.confirmPassword = Messages.confirmRequired;
		else if (Password !== ConfirmPassword) NewErrors.confirmPassword = Messages.confirmMismatch;
		if (!TermsAccepted) NewErrors.terms = Messages.termsRequired;
		SetErrors(NewErrors);
		return Object.keys(NewErrors).length === 0;
	};
	const HandleSubmit = (Event) => {
		Event.preventDefault();
		if (Validate()) OnSubmit?.(Email, Password, ConfirmPassword, TermsAccepted);
	};
	const Tone = StrengthOf(Password);
	const Filled = StrengthFill[Tone];
	return /* @__PURE__ */ jsxs("form", {
		className: `auth-shell__form ${ClassName || ""}`,
		onSubmit: HandleSubmit,
		"aria-label": "Sign up form",
		children: [
			Title && /* @__PURE__ */ jsx("p", {
				className: "auth-shell__note",
				children: Title
			}),
			Description && /* @__PURE__ */ jsx("p", {
				className: "auth-shell__report-sentence",
				children: Description
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-live": "polite",
				"aria-atomic": "true",
				children: ErrorMessage && /* @__PURE__ */ jsx("p", {
					className: "auth-shell__error",
					role: "alert",
					children: ErrorMessage
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "auth-shell__field",
				children: /* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						...EmailField,
						OnChange: SetEmail,
						...Errors.email ? { Error: Errors.email } : {}
					},
					Id: "email"
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "auth-shell__field",
				children: [
					/* @__PURE__ */ jsx(DynamicInput, {
						Content: {
							...PasswordField,
							Type: ShowPassword ? "text" : "password",
							OnChange: SetPassword,
							AutoComplete: "new-password",
							...Errors.password ? { Error: Errors.password } : {}
						},
						Id: "password"
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "auth-shell__reveal",
						"aria-label": ShowPassword ? T("signUp.hidePassword", { defaultValue: "Hide password" }) : T("signUp.showPassword", { defaultValue: "Show password" }),
						onClick: () => SetShowPassword(!ShowPassword),
						children: ShowPassword ? /* @__PURE__ */ jsx(lucide.EyeOff, { "aria-hidden": "true" }) : /* @__PURE__ */ jsx(lucide.Eye, { "aria-hidden": "true" })
					}),
					Password && /* @__PURE__ */ jsx("div", {
						className: "auth-shell__strength",
						role: "status",
						"aria-label": Tone === "strong" ? T("signUp.passwordStrength.strong", { defaultValue: "Strong password" }) : T("signUp.passwordStrength.weak", { defaultValue: "Weak password" }),
						children: StrengthSegments.map((Segment) => /* @__PURE__ */ jsx("span", { className: ["auth-shell__strength-segment", Segment < Filled ? `auth-shell__strength-segment--${Tone}` : ""].filter(Boolean).join(" ") }, Segment))
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "auth-shell__field",
				children: /* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						...ConfirmPasswordField,
						Type: "password",
						OnChange: SetConfirmPassword,
						AutoComplete: "new-password",
						...Errors.confirmPassword ? { Error: Errors.confirmPassword } : {}
					},
					Id: "confirmPassword"
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "auth-shell__terms",
				children: [/* @__PURE__ */ jsx(DynamicCheckbox, { Content: {
					...TermsCheckbox,
					Checked: TermsAccepted,
					OnChange: SetTermsAccepted
				} }), Errors.terms && /* @__PURE__ */ jsx("p", {
					className: "auth-shell__error",
					role: "alert",
					children: Errors.terms
				})]
			}),
			/* @__PURE__ */ jsx(DynamicButton, {
				Content: {
					...SubmitButton,
					Type: "submit",
					FullWidth: true,
					ClassName: "auth-shell__primary emphasis-expressive"
				},
				IsLoading
			}),
			ShowDivider && OauthButtons.length > 0 && /* @__PURE__ */ jsx("p", {
				className: "auth-shell__divider",
				children: "Or"
			}),
			OauthButtons.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "auth-shell__oauth",
				children: OauthButtons.map((ButtonItem, Index) => /* @__PURE__ */ jsx(DynamicButton, {
					Content: {
						...ButtonItem,
						FullWidth: true
					},
					OnAction: () => OnOAuth?.(ButtonItem.Icon)
				}, Index))
			}),
			FooterLinks?.SignIn && /* @__PURE__ */ jsx("div", {
				className: "auth-shell__footer",
				children: /* @__PURE__ */ jsxs("div", {
					className: "auth-shell__footer-row",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "auth-shell__alternate",
						onClick: () => FooterLinks.SignIn && OnNavigate?.(FooterLinks.SignIn.Href),
						children: FooterLinks.SignIn.Label
					}), /* @__PURE__ */ jsx("p", {
						className: "auth-shell__note",
						children: "Already have an account?"
					})]
				})
			})
		]
	});
};
// Source/Component/Auth/Form.tsx
/**
* Form - orchestrates sign-in, sign-up, forgot-password, and
* reset-password views as a single-page flow.
*
* Switches between views based on `Route` (`signin` | `signup` |
* `forgot-password` | `reset-password` - the union
* `Dynamic/Interface/Property/Page/Account.ts` declares). Handles Auth0 token
* exchange and error display via toast notifications.
*/
var Authentication = new AuthAPI();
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
var HandoffWords = {
	written: (Name) => `Session written${Name}`,
	pending: (Name) => `Session handed over${Name}. The worker that guards the dashboard has not confirmed it yet.`,
	unavailable: (Name) => `Session written in this browser${Name}. This browser has no worker to hand it to.`,
	refused: (Name) => `The worker refused the session row${Name}. The dashboard would refuse the next navigation, so nothing was opened.`
};
var HandoffOf = (Receipt, Subject) => HandoffWords[Receipt](Subject ? `: ${Subject}` : "");
/**
* The same four arms, as a trailing clause.
*
* Sign-up's own sentence is about the account, not the session, and it must
* survive the hand-off whatever the worker answered - so the receipt follows
* it as one clause rather than replacing it.
*/
var HandoffNote = {
	written: "The session is written.",
	pending: "The worker has not confirmed the session row yet.",
	unavailable: "This browser has no worker, so the session lives in its cookie and storage row.",
	refused: "The worker refused the session row; the dashboard may ask you to sign in again."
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
var SetSessionToken = (Token) => WriteSession(Token, SubjectOf(Token));
var NavigateToPath = (Path) => {
	window.location.href = Path;
};
var Form = ({ Content, Route, ResetToken, ClassName, OnSignIn, OnSignUp, OnForgotPassword, OnResetPassword, OnNavigate }) => {
	const { SignIn: SignInContent, SignUp: SignUpContent, ForgotPassword, ResetPassword } = Content;
	const Navigate = OnNavigate || NavigateToPath;
	const [, SetIsSignInLoading] = useState(false);
	const [, SetIsSignUpLoading] = useState(false);
	const [IsForgotPasswordLoading, SetIsForgotPasswordLoading] = useState(false);
	const [IsResetPasswordLoading, SetIsResetPasswordLoading] = useState(false);
	const [, SetIsOAuthLoading] = useState(false);
	const [, SetSignInErrorMessage] = useState("");
	const [, SetSignUpErrorMessage] = useState("");
	const [ForgotPasswordError, SetForgotPasswordErrorMessage] = useState("");
	const [ResetPasswordError, SetResetPasswordErrorMessage] = useState("");
	const HandleSignIn = async (Email, Password) => {
		SetIsSignInLoading(true);
		SetSignInErrorMessage("");
		try {
			const { session: SessionData, user: UserData } = await Authentication.Login(Email, Password);
			const Receipt = await SetSessionToken(SessionData.token);
			const Sentence = HandoffOf(Receipt, UserData.username);
			RememberLegacyUser(UserData);
			OnSignIn?.(Email, Password);
			if (Continues(Receipt)) {
				toast.success(Sentence);
				Navigate("/Dashboard");
			} else toast.error(Sentence);
		} catch (ErrorInstance) {
			const ErrorMessage = ErrorInstance instanceof Error ? ErrorInstance.message : "An unexpected error occurred";
			SetSignInErrorMessage(ErrorMessage);
			toast.error(ErrorMessage);
		} finally {
			SetIsSignInLoading(false);
		}
	};
	const HandleSignUp = async (Email, Password, ConfirmPassword, TermsAccepted) => {
		SetIsSignUpLoading(true);
		SetSignUpErrorMessage("");
		try {
			const Username = Email.split("@")[0] || "user";
			const { session: SessionData, user: UserData } = await Authentication.Register(Email, Password, Username, void 0);
			const Receipt = await SetSessionToken(SessionData.token);
			RememberLegacyUser(UserData);
			toast.success(`Account created successfully! Please verify your email. ${HandoffNote[Receipt]}`);
			OnSignUp?.(Email, Password, ConfirmPassword, TermsAccepted);
			Navigate("/Verify");
		} catch (ErrorInstance) {
			const ErrorMessage = ErrorInstance instanceof Error ? ErrorInstance.message : "An unexpected error occurred";
			SetSignUpErrorMessage(ErrorMessage);
			toast.error(ErrorMessage);
		} finally {
			SetIsSignUpLoading(false);
		}
	};
	const HandleForgotPassword = async (Email) => {
		SetIsForgotPasswordLoading(true);
		SetForgotPasswordErrorMessage("");
		try {
			await Authentication.ForgotPassword(Email);
			toast.success("Password reset email sent. Please check your inbox.");
			OnForgotPassword?.(Email);
			return true;
		} catch (ErrorInstance) {
			const ErrorMessage = ErrorInstance instanceof Error ? ErrorInstance.message : "An unexpected error occurred";
			SetForgotPasswordErrorMessage(ErrorMessage);
			toast.error(ErrorMessage);
			return false;
		} finally {
			SetIsForgotPasswordLoading(false);
		}
	};
	const HandleResetPassword = async (Token, Password, ConfirmPassword) => {
		SetIsResetPasswordLoading(true);
		SetResetPasswordErrorMessage("");
		try {
			await Authentication.ResetPassword(Token, Password);
			toast.success("Password reset successful! You can now sign in with your new password.");
			OnResetPassword?.(Token, Password, ConfirmPassword);
			setTimeout(() => {
				Navigate("/Account/SignIn");
			}, 2e3);
			return true;
		} catch (ErrorInstance) {
			const ErrorMessage = ErrorInstance instanceof Error ? ErrorInstance.message : "An unexpected error occurred";
			SetResetPasswordErrorMessage(ErrorMessage);
			toast.error(ErrorMessage);
			return false;
		} finally {
			SetIsResetPasswordLoading(false);
		}
	};
	const HandleOAuth = async (Provider) => {
		SetIsOAuthLoading(true);
		try {
			const AuthProvider = Provider || "github";
			await Authentication.OAuth(AuthProvider);
		} catch (ErrorInstance) {
			const ErrorMessage = ErrorInstance instanceof Error ? ErrorInstance.message : "OAuth initialization failed";
			toast.error(ErrorMessage);
			SetIsOAuthLoading(false);
		}
	};
	useEffect(() => {
		const OAuthToken = new URLSearchParams(window.location.search).get("token");
		if (!OAuthToken || Route !== "signin") return;
		let Current = true;
		(async () => {
			const Receipt = await SetSessionToken(OAuthToken);
			if (!Current) return;
			const Handoff = HandoffOf(Receipt);
			if (!Continues(Receipt)) {
				toast.error(Handoff);
				return;
			}
			toast.success(Receipt === "written" ? "OAuth authentication successful!" : `OAuth authentication successful! ${HandoffNote[Receipt]}`);
			Authentication.GetSession().then((SessionResponse) => {
				RememberLegacyUser(SessionResponse.user);
			}).catch(() => {});
			Navigate("/Dashboard");
		})();
		return () => {
			Current = false;
		};
	}, [Route, Navigate]);
	return /* @__PURE__ */ jsxs("div", {
		className: `auth-shell__form ${ClassName || ""}`,
		children: [
			Route === "signin" && /* @__PURE__ */ jsx(SignIn, {
				Content: SignInContent,
				OnSubmit: HandleSignIn,
				OnOAuth: HandleOAuth,
				OnNavigate: Navigate
			}),
			Route === "signup" && /* @__PURE__ */ jsx(SignUp, {
				Content: SignUpContent,
				OnSubmit: HandleSignUp,
				OnOAuth: HandleOAuth,
				OnNavigate: Navigate
			}),
			Route === "forgot-password" && /* @__PURE__ */ jsx(Forgot, {
				Content: ForgotPassword,
				OnSubmit: HandleForgotPassword,
				OnResend: () => HandleForgotPassword(""),
				OnNavigate: Navigate,
				IsLoading: IsForgotPasswordLoading,
				ErrorMessage: ForgotPasswordError
			}),
			Route === "reset-password" && /* @__PURE__ */ jsx(Reset, {
				Content: ResetPassword,
				Token: ResetToken || "",
				OnReset: HandleResetPassword,
				OnNavigate: Navigate,
				IsLoading: IsResetPasswordLoading,
				ErrorMessage: ResetPasswordError
			})
		]
	});
};
export { Form as t };

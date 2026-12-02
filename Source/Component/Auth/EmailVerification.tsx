import { useCallback, useEffect, useRef, useState } from "react";

import { useTranslation } from "react-i18next";

import { AuthReport } from "./Report";

import { FailureOf } from "./Failure.js";

import type { AuthFact } from "./Type.js";

import { DynamicButton } from "../Dynamic/DynamicButton";

import { DynamicInput } from "../Dynamic/DynamicInput";

import { StateLabel } from "../Dynamic/DynamicStateReport";

import type Property from "../Dynamic/Interface/Property/Verification/Email.js";

import type { default as VerificationState } from "../Dynamic/Type/State/Verification.js";

/**
 * Dynamic EmailVerification component with states: pending, verifying,
 * success, error. Auto-verifies if a token is present in the URL, otherwise
 * shows the pending state with resend.
 *
 * Every state is a report in the card's own anatomy (`AuthReport`): the
 * state's coded label, the state's title as an `h2`, one sentence saying what
 * happened, and the action that is available. The pending state is the
 * baseline's - the mail tile, the `Verify Your Email Address` heading, the
 * four-sentence paragraph, the labelled email field and the full-width resend
 * button.
 *
 * **The label is the vocabulary.** `Verify.json` carries `auth.pendingStatus`,
 * `auth.verifyingStatus`, `auth.verifiedStatus` and `auth.failedStatus` -
 * `STATUS: PREPARING`, `LOADING`, `VERIFIED`, `INTERRUPTED` - and every branch
 * passes its own key, so the words in that file are the words this route prints
 * and their tones come from `State.ts` rather than from a branch's opinion about
 * how bad the news is. A state printed only as prose has lost its state.
 * (The file's fifth key, `auth.expiredStatus`, is the failure route's -
 * `pages/Verify.astro` prints it when the provider says the link expired.)
 *
 * **Every key is namespace-qualified.** `useTranslation("verify")` binds the
 * hook's default namespace, but `T("verify:...")` states the namespace at the
 * call site as well, so a lookup cannot be redirected by a different default
 * and a reader can see which file a sentence comes from. `Verify.json` is the
 * copy; each `defaultValue` here is the missing-key arm and repeats the file's
 * sentence verbatim, so a missing key degrades to the same words instead of to
 * an older draft of them.
 */
const EmailVerification = ({
	Content,
	Token: PropToken,
	UserEmail,
	OnVerify,
	OnResend,
}: Property) => {
	const { t: T } = useTranslation("verify");

	const [State, SetState] = useState<VerificationState>("pending");

	const [, SetToken] = useState<string>(PropToken || "");

	const [Email, SetEmail] = useState<string>(UserEmail || "");

	const [Reason, SetReason] = useState<string | null>(null);

	const [ErrorMessage, SetErrorMessage] = useState("");

	const [ResendSuccess, SetResendSuccess] = useState(false);

	const [ResendCooldown, SetResendCooldown] = useState(0);

	const CooldownInterval = useRef<ReturnType<typeof setInterval> | null>(
		null,
	);

	const HandleVerify = useCallback(
		async (VerifyToken: string) => {
			try {
				const Success = OnVerify ? await OnVerify(VerifyToken) : true; // Mock success for demo

				/* The provider ANSWERED: `false` is a refusal it knows about
				   (an expired or already-used link), and the card prints
				   `INTERRUPTED` with the provider's own sentence. */
				SetState(Success ? "success" : "refused");
			} catch {
				/* The provider did not answer. That is not a refusal: nothing
				   was rejected, the check simply did not complete, and the
				   vocabulary's word for it is `UNAVAILABLE`. */
				SetState("unavailable");
			}
		},

		[OnVerify],
	);

	/* The URL is the only place this route's two inputs live. The page is
	   PRERENDERED, so `Token` and `Reason` reach it as `null` on every page the
	   build ships - the card reads both itself, exactly as it already read the
	   token. `Auth/Failure.ts` decides which adverse arm a `reason` names, so
	   the page's word and this card's arm are one mapping.

	   A token wins over a reason: a link that carries one is being exchanged,
	   and the provider's answer is the fact - not the parameter the redirect
	   brought with it. */
	useEffect(() => {
		const Query = new URLSearchParams(window.location.search);

		const UrlToken = PropToken || Query.get("token");

		if (UrlToken) {
			SetToken(UrlToken);

			SetState("verifying");

			void HandleVerify(UrlToken);

			return;
		}

		const Arm = FailureOf(Query.get("reason"));

		SetReason(Query.get("reason"));

		if (Arm) SetState(Arm);
	}, [PropToken, HandleVerify]);

	const StartCooldown = () => {
		SetResendCooldown(60);

		CooldownInterval.current = setInterval(() => {
			SetResendCooldown((Previous) => {
				if (Previous <= 1) {
					if (CooldownInterval.current) {
						clearInterval(CooldownInterval.current);

						CooldownInterval.current = null;
					}

					return 0;
				}

				return Previous - 1;
			});
		}, 1000);
	};

	useEffect(() => {
		return () => {
			if (CooldownInterval.current) {
				clearInterval(CooldownInterval.current);
			}
		};
	}, []);

	const HandleResend = async () => {
		if (!Email || ResendCooldown > 0) return;

		try {
			(await OnResend?.(Email)) || Promise.resolve(true);

			SetResendSuccess(true);

			StartCooldown();

			setTimeout(() => SetResendSuccess(false), 5000);
		} catch {
			SetErrorMessage(
				T("verify:resendFailed", {
					defaultValue:
						"The resend did not go out: the provider rejected the request. The existing link still works until it expires.",
				}),
			);
		}
	};

	/* ─── THE RESULT'S SCOPE ────────────────────────────────────────────────
	   The page states the KIND of record this route checks (`RECORD: EMAIL
	   ADDRESS`), the window and the producer. The card is the only surface that
	   knows the INSTANCE - which address was actually checked - so the report
	   carries it. A reader who leaves with a success report leaves with the
	   address it was about; an address the card does not have prints the
	   vocabulary's word rather than a blank. */
	const Scope: readonly AuthFact[] = [
		{
			key: "ADDRESS:",

			value: Email || "UNAVAILABLE",

			code: Boolean(Email),
		},
	];

	/* ─── WHY THIS ARM, IN THE REGISTER'S WORDS ─────────────────────────────
	   `refused` means the provider answered and said no; `unavailable` means it
	   did not answer, or the link's own window closed before it could. The
	   cause is the fact that distinguishes them, and it is derived from the
	   input that produced the arm - never guessed from how bad it looks. */
	const Cause = (Arm: "refused" | "unavailable"): AuthFact => ({
		key: "CAUSE:",
		value:
			Arm === "refused"
				? "THE PROVIDER REFUSED THE TOKEN"
				: Reason === "expired"
					? "THE 24-HOUR WINDOW CLOSED"
					: "NO ANSWER FROM THE PROVIDER",
	});

	const RenderPending = () => (
		<AuthReport
			State={T("verify:auth.pendingStatus", {
				defaultValue: StateLabel.Preparing,
			})}
			Title={Content.Pending.Title}
			Sentence={Content.Pending.Description}
			Glyph="mail"
		>
			<div className="space-y-4">
				<DynamicInput
					Content={{
						Label: T("verify:emailLabel", {
							defaultValue: "Email",
						}),
						Placeholder: T("verify:emailPlaceholder", {
							defaultValue: "Enter your email address",
						}),
						Type: "email",
						Value: Email,
						OnChange: SetEmail,
					}}
					Id="email"
				/>

				<DynamicButton
					Content={{
						...Content.Pending.ResendButton,
						Text:
							ResendCooldown > 0
								? T("verify:resendCooldown", {
										defaultValue: "Resend in {{seconds}}s",
										seconds: ResendCooldown,
									})
								: (Content.Pending.ResendButton.Text ?? ""),
						FullWidth: true,
						Disabled: !Email || ResendCooldown > 0,
						Variant: "default",
						ClassName: "auth-shell__primary",
					}}
					OnAction={HandleResend}
				/>

				{ResendSuccess && (
					<p className="auth-shell__note" role="status">
						{Content.Pending.ResendSuccessMessage ||
							T("verify:resendSuccess", {
								defaultValue: "Verification email resent.",
							})}
					</p>
				)}

				{Content.Pending.EmailSentMessage && (
					<p className="auth-shell__note">
						{Content.Pending.EmailSentMessage}
					</p>
				)}
			</div>
		</AuthReport>
	);

	const RenderVerifying = () => (
		<AuthReport
			State={T("verify:auth.verifyingStatus", {
				defaultValue: StateLabel.Loading,
			})}
			Title={
				Content.Verifying?.Title ||
				T("verify:verifying.title", {
					defaultValue: "Verifying your email",
				})
			}
			Sentence={
				Content.Verifying?.Description ||
				T("verify:verifying.description", {
					defaultValue:
						"Checking the email address with the provider.",
				})
			}
			Glyph="loading"
			Role="status"
		>
			<a href="/" className="auth-shell__alternate">
				{T("verify:backToEditor", {
					defaultValue: "Back to the editor",
				})}
			</a>
		</AuthReport>
	);

	const RenderSuccess = () => (
		<AuthReport
			State={T("verify:auth.verifiedStatus", {
				defaultValue: StateLabel.Verified,
			})}
			Title={Content.Success.Title}
			Sentence={Content.Success.Description}
			Glyph="check"
			Facts={Scope}
		>
			<DynamicButton
				Content={{
					...Content.Success.ContinueButton,
					FullWidth: true,
					Variant: "default",
					ClassName: "auth-shell__primary",
					Href: "/Dashboard",
				}}
			/>
		</AuthReport>
	);

	/* The provider answered and refused the token. `INTERRUPTED` - an incident
	   it knows about - with the provider's own sentence and the cause. */
	const RenderRefused = () => (
		<AuthReport
			State={T("verify:auth.failedStatus", {
				defaultValue: StateLabel.Interrupted,
			})}
			Title={Content.Error.Title}
			Sentence={ErrorMessage || Content.Error.Description}
			Glyph="alert"
			Role="alert"
			Facts={[...Scope, Cause("refused")]}
		>
			<DynamicButton
				Content={{
					...Content.Error.BackToSignInButton,
					FullWidth: true,
					Variant: "default",
					ClassName: "auth-shell__primary",
					Href: "/Account/SignIn",
				}}
			/>
		</AuthReport>
	);

	/* The check did not complete: no answer came back, or the link's window had
	   already closed. `UNAVAILABLE` - the register does not know - and the
	   sentence is the one that belongs to the cause: the file's own
	   `error.description` already names the closed window, and `errorGeneric`
	   names the missing answer. The STATE and the CAUSE carry the difference;
	   a second title would say the same thing twice. */
	const RenderUnavailable = () => (
		<AuthReport
			State={T("verify:auth.expiredStatus", {
				defaultValue: StateLabel.Unavailable,
			})}
			Title={Content.Error.Title}
			Sentence={
				Reason === "expired"
					? Content.Error.Description
					: T("verify:errorGeneric", {
							defaultValue:
								"The check did not complete: the provider returned no answer for this token. Requesting a new link is the next step.",
						})
			}
			Glyph="alert"
			Role="alert"
			Facts={[...Scope, Cause("unavailable")]}
		>
			<DynamicButton
				Content={{
					...Content.Error.BackToSignInButton,
					FullWidth: true,
					Variant: "default",
					ClassName: "auth-shell__primary",
					Href: "/Account/SignIn",
				}}
			/>
		</AuthReport>
	);

	return (
		<>
			{State === "pending" && RenderPending()}
			{State === "verifying" && RenderVerifying()}
			{State === "success" && RenderSuccess()}
			{State === "refused" && RenderRefused()}
			{State === "unavailable" && RenderUnavailable()}
		</>
	);
};

export { EmailVerification };

export default EmailVerification;

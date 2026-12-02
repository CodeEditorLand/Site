import { useCallback, useEffect, useRef, useState } from "react";

import { useTranslation } from "react-i18next";

import { AuthReport } from "./Report";

import { FailureOf } from "./Failure.js";

import type { AuthFact } from "./Type.js";

import { DynamicButton } from "../Dynamic/DynamicButton";

import { DynamicInput } from "../Dynamic/DynamicInput";

import { StateLabel } from "../Dynamic/DynamicStateReport";

import { ActionRail } from "../UI/ActionRail";

import type Property from "../Dynamic/Interface/Property/Verification/Email.js";

import type { default as VerificationState } from "../Dynamic/Type/State/Verification.js";

import { OutcomeOf, Unavailable } from "../../Library/API/Outcome.js";

/** The resend policy: one request a minute, and a receipt that clears itself. */
const RESEND_COOLDOWN_SECONDS = 60;

const RESEND_RECEIPT_MILLISECONDS = 5000;

/**
 * The resend surface's own state.
 *
 * It is separate from the verification machine on purpose: a resend is not a
 * state of the check. `pending` is the request in flight, `confirmed` is a
 * request the worker accepted, and the two adverse arms are the same
 * `refused` / `unavailable` the exchange uses - one worker answered no, the
 * other never answered.
 */
type Receipt = "idle" | "pending" | "confirmed" | "refused" | "unavailable";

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
 *
 * ─── WHAT AN ANSWER PROVES ────────────────────────────────────────────────
 * `OnVerify` and `OnResend` answer in `Outcome` (`Library/API/Outcome.ts`):
 * `confirmed` is a worker that said yes, `refused` a worker that said no, and
 * `unavailable` a request that never completed. A callback may still answer
 * `boolean` - `true` is a confirmation, `false` a refusal - so a host written
 * against the older contract keeps working.
 *
 * A MISSING callback is not an answer and is never read as one: the card
 * reports `UNAVAILABLE` with `CAUSE: NO VERIFICATION HANDLER IS WIRED` (or
 * disables the resend and says why), because "nobody was asked" and "the
 * answer was yes" are the two facts that must never be confused.
 *
 * ─── THE RESEND'S SCOPE ───────────────────────────────────────────────────
 * The endpoint (`/auth/resend-verification`) posts NO body: the worker
 * resends to the address on the signed-in account. The field on this card is
 * therefore the address the reader is waiting on, never the recipient, and no
 * receipt claims otherwise. `RECIPIENT:` says so before the request; the
 * receipt repeats it after one. The cooldown is a policy on the request, not
 * a stand-in for a success: it starts only when the worker confirmed one.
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

	/* The provider's own words for a refusal or an unreadable answer. They are
	   evidence, printed as `DETAIL:` - never rewritten into a sentence the
	   provider did not send. */
	const [Detail, SetDetail] = useState("");

	const [AttemptedToken, SetAttemptedToken] = useState<string | null>(null);

	const [Receipt, SetReceipt] = useState<Receipt>("idle");

	const [ReceiptDetail, SetReceiptDetail] = useState("");

	const [ResendCooldown, SetResendCooldown] = useState(0);

	/* ─── THE REFS THAT KEEP AN ATTEMPT AN ATTEMPT ─────────────────────────
	   Four facts have to survive a re-render without becoming identities an
	   effect depends on:

	   - the callbacks, because a parent that re-creates a handler on every
	     render would otherwise re-run the exchange and re-settle the card;
	   - the attempt counters, because a settlement that arrives after a newer
	     attempt started belongs to the old one and must not overwrite it;
	   - `Mounted`, because a settlement that arrives after unmount belongs to
	     no surface at all;
	   - `Typed`, because the prefilled address arrives asynchronously and must
	     not overwrite what the reader has typed.

	   The timers live here too, so a new operation can replace the previous
	   one's timer instead of leaving two running against the same state. */
	const VerifyAnswer = useRef(OnVerify);

	const ResendAnswer = useRef(OnResend);

	const Attempt = useRef(0);

	const ResendAttempt = useRef(0);

	const Mounted = useRef(true);

	const Typed = useRef(false);

	const CooldownTimer = useRef<ReturnType<typeof setInterval> | null>(null);

	const ReceiptTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		VerifyAnswer.current = OnVerify;
	}, [OnVerify]);

	useEffect(() => {
		ResendAnswer.current = OnResend;
	}, [OnResend]);

	/* Both timers belong to this component's lifetime: nothing may outlive the
	   card that started it. */
	useEffect(() => {
		Mounted.current = true;

		return () => {
			Mounted.current = false;

			if (CooldownTimer.current) clearInterval(CooldownTimer.current);

			if (ReceiptTimer.current) clearTimeout(ReceiptTimer.current);

			CooldownTimer.current = null;

			ReceiptTimer.current = null;
		};
	}, []);

	/* The address arrives ASYNCHRONOUSLY from the legacy `current_user` row,
	   so the field can be empty on the first render and filled a moment
	   later. It prefills only while the reader has not typed - a value that
	   lands after a keystroke must not overwrite it. */
	useEffect(() => {
		if (Typed.current || !UserEmail) return;

		SetEmail(UserEmail);
	}, [UserEmail]);

	/* The interval stops when the count reaches zero. It is a separate effect
	   rather than a side effect inside the state updater, which React may run
	   more than once for the same transition. */
	useEffect(() => {
		if (ResendCooldown > 0 || !CooldownTimer.current) return;

		clearInterval(CooldownTimer.current);

		CooldownTimer.current = null;
	}, [ResendCooldown]);

	/* ─── ONE ATTEMPT, ONE SETTLEMENT ──────────────────────────────────────
	   `Identity` is the attempt that started this call. A result settles the
	   card only while that attempt is still the current one and the card is
	   still mounted; a newer token, an intentional retry or an unmount makes
	   every older result stale, and a stale result must not print.

	   A callback that throws is `UNAVAILABLE`: it answered nothing, so nothing
	   was decided about the token. */
	const Exchange = useCallback(
		async (VerifyToken: string, Identity: number) => {
			const Answer = VerifyAnswer.current;

			const Result = await Promise.resolve(
				Answer ? Answer(VerifyToken) : Unavailable(),
			)
				.then(OutcomeOf)
				.catch(() => Unavailable());

			if (!Mounted.current || Identity !== Attempt.current) return;

			SetDetail(Result.Kind === "confirmed" ? "" : (Result.Detail ?? ""));

			SetState(
				Result.Kind === "confirmed"
					? "success"
					: Result.Kind === "refused"
						? "refused"
						: "unavailable",
			);
		},

		[],
	);

	/* The URL is the only place this route's two inputs live. The page is
	   PRERENDERED, so `Token` and `Reason` reach it as `null` on every page the
	   build ships - the card reads both itself, exactly as it already read the
	   token. `Auth/Failure.ts` decides which adverse arm a `reason` names, so
	   the page's word and this card's arm are one mapping.

	   A token wins over a reason: a link that carries one is being exchanged,
	   and the provider's answer is the fact - not the parameter the redirect
	   brought with it.

	   The dependency is `PropToken` alone: the exchange reads the callbacks
	   through refs, so a parent that hands in a new handler identity on every
	   render cannot re-run an exchange that already ran. A NEW token value is
	   a new attempt, which is exactly what should re-run it. */
	useEffect(() => {
		const Query = new URLSearchParams(window.location.search);

		const UrlToken = PropToken || Query.get("token");

		const RawReason = Query.get("reason");

		SetReason(RawReason);

		const Arm = FailureOf(RawReason);

		if (!UrlToken) {
			if (Arm) SetState(Arm);

			return;
		}

		SetToken(UrlToken);

		SetAttemptedToken(UrlToken);

		SetState("verifying");

		Attempt.current += 1;

		void Exchange(UrlToken, Attempt.current);
	}, [PropToken, Exchange]);

	/* An intentional retry: the same token, a new attempt identity. It is
	   offered only on the `unavailable` arm - nothing was decided there, so
	   asking again is the next step; retrying a refusal would ask the provider
	   the same question it already answered. */
	const Retry = () => {
		if (!AttemptedToken) return;

		Attempt.current += 1;

		SetState("verifying");

		void Exchange(AttemptedToken, Attempt.current);
	};

	const CanResend = Boolean(OnResend);

	const ResendPending = Receipt === "pending";

	/* ─── THE RESEND'S THREE ANSWERS ───────────────────────────────────────
	   One request at a time, no request without a handler, and the same
	   attempt identity as the exchange: a result that arrives after a newer
	   request or after unmount settles nothing.

	   Only `confirmed` earns a receipt and a cooldown. `refused` is the
	   provider's answer and leaves the button available; `unavailable` is no
	   answer at all, and pretending otherwise - a success note, a cooldown
	   that implies a request went out - would be the fabricated success this
	   card used to print. */
	const HandleResend = async () => {
		if (!CanResend || !Email || ResendPending || ResendCooldown > 0) return;

		ResendAttempt.current += 1;

		const Identity = ResendAttempt.current;

		SetReceipt("pending");

		SetReceiptDetail("");

		if (ReceiptTimer.current) {
			clearTimeout(ReceiptTimer.current);

			ReceiptTimer.current = null;
		}

		const Answer = ResendAnswer.current;

		const Result = await Promise.resolve(
			Answer ? Answer(Email) : Unavailable(),
		)
			.then(OutcomeOf)
			.catch(() => Unavailable());

		if (!Mounted.current || Identity !== ResendAttempt.current) return;

		SetReceiptDetail(
			Result.Kind === "confirmed" ? "" : (Result.Detail ?? ""),
		);

		SetReceipt(Result.Kind);

		if (Result.Kind !== "confirmed") return;

		if (CooldownTimer.current) {
			clearInterval(CooldownTimer.current);

			CooldownTimer.current = null;
		}

		SetResendCooldown(RESEND_COOLDOWN_SECONDS);

		CooldownTimer.current = setInterval(() => {
			SetResendCooldown((Previous) => Math.max(Previous - 1, 0));
		}, 1000);

		ReceiptTimer.current = setTimeout(() => {
			ReceiptTimer.current = null;

			if (Mounted.current) SetReceipt("idle");
		}, RESEND_RECEIPT_MILLISECONDS);
	};

	/* ─── WHAT THE REPORT'S ADDRESS IS ─────────────────────────────────────
	   The exchange answers `APIResponse<void>`: the provider confirms the
	   token and returns no address. The only address this card holds is the
	   field a reader typed for a RESEND - an input, not evidence - so the
	   report names the SCOPE the exchange ran against and says the address
	   itself was not returned, instead of printing typed text as though the
	   provider had confirmed it. */
	const Scope: readonly AuthFact[] = [
		{
			key: "ADDRESS:",

			value: "THE ADDRESS THE LINK WAS ISSUED TO - NOT RETURNED BY THE PROVIDER",
		},
	];

	/* The resend is SESSION-SCOPED, so the field is the address the reader is
	   waiting on and not a recipient. Saying so BEFORE the request is what
	   keeps the receipt afterwards from implying the typed address was sent. */
	const Recipient: readonly AuthFact[] = [
		{
			key: "RECIPIENT:",

			value: "THE ADDRESS ON THE SIGNED-IN ACCOUNT - THE REQUEST CARRIES NO ADDRESS",
		},
	];

	/* ─── WHY THIS ARM, IN THE REGISTER'S WORDS ─────────────────────────────
	   `refused` means the provider answered and said no; `unavailable` means it
	   did not answer, or the link's own window closed before it could, or no
	   handler was wired to ask. The cause is the fact that distinguishes them,
	   and it is derived from the input that produced the arm - never guessed
	   from how bad it looks. */
	const Cause = (Arm: "refused" | "unavailable"): AuthFact => ({
		key: "CAUSE:",
		value:
			Arm === "refused"
				? "THE PROVIDER REFUSED THE TOKEN"
				: !OnVerify
					? "NO VERIFICATION HANDLER IS WIRED"
					: Reason === "expired"
						? "THE 24-HOUR WINDOW CLOSED"
						: "NO ANSWER FROM THE PROVIDER",
	});

	/* The provider's own words, when there are any: a refusal's message or the
	   transport's error. Printed as evidence under the sentence, never merged
	   into it. */
	const Evidence: readonly AuthFact[] = Detail
		? [{ key: "DETAIL:", value: Detail }]
		: [];

	const RenderPending = () => (
		<AuthReport
			State={T("verify:auth.pendingStatus", {
				defaultValue: StateLabel.Preparing,
			})}
			Title={Content.Pending.Title}
			Sentence={Content.Pending.Description}
			Glyph="mail"
			Facts={Recipient}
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
						/* A keystroke marks the field as the reader's: the
						   prefilled value may land later, and it must not
						   replace what was typed. */
						OnChange: (Value: string) => {
							Typed.current = true;

							SetEmail(Value);
						},
					}}
					Id="email"
				/>

				<DynamicButton
					Content={{
						...Content.Pending.ResendButton,
						Text: ResendPending
							? T("verify:resending", {
									defaultValue: "Sending the link.",
								})
							: ResendCooldown > 0
								? T("verify:resendCooldown", {
										defaultValue: "Resend in {{seconds}}s",
										seconds: ResendCooldown,
									})
								: (Content.Pending.ResendButton.Text ?? ""),
						FullWidth: true,
						Disabled:
							!CanResend ||
							!Email ||
							ResendPending ||
							ResendCooldown > 0,
						Variant: "default",
						ClassName: "auth-shell__primary",
					}}
					OnAction={HandleResend}
					IsLoading={ResendPending}
				/>

				{!CanResend && (
					<p className="auth-shell__note">
						{T("verify:resendUnwired", {
							defaultValue:
								"A resend is not available on this page: no resend handler is wired, so no request is made.",
						})}
					</p>
				)}

				{Receipt === "confirmed" && (
					<p className="auth-shell__note" role="status">
						{Content.Pending.ResendSuccessMessage ||
							T("verify:resendSuccess", {
								defaultValue:
									"A new link was requested for the address on the signed-in account. The field above is the address you are waiting on; the request itself carries no address.",
							})}
					</p>
				)}

				{Receipt === "refused" && (
					<p className="auth-shell__error" role="alert">
						{T("verify:resendFailed", {
							defaultValue:
								"The resend did not go out: the provider rejected the request. The existing link still works until it expires.",
						})}
						{ReceiptDetail ? ` DETAIL: ${ReceiptDetail}` : null}
					</p>
				)}

				{Receipt === "unavailable" && (
					<p className="auth-shell__error" role="alert">
						{T("verify:resendUnavailable", {
							defaultValue:
								"The resend did not complete: no answer came back, so nothing is known about a new link. The link already in the inbox still works until it expires.",
						})}
						{ReceiptDetail ? ` DETAIL: ${ReceiptDetail}` : null}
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
			Sentence={Content.Error.Description}
			Glyph="alert"
			Role="alert"
			Facts={[...Scope, Cause("refused"), ...Evidence]}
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
	   a second title would say the same thing twice.

	   The retry is offered only when there is something to retry - a token was
	   attempted and a handler exists. It asks the same question again under a
	   new attempt identity, so its result cannot be mistaken for the first
	   one's. */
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
			Facts={[...Scope, Cause("unavailable"), ...Evidence]}
		>
			<ActionRail layout="stack" space="none">
				{/* The report's action is the retry when there is something to
				   retry: nothing was decided on this arm, so asking again is
				   the next step. Signing in stays the alternate, at the
				   outline tier so the two stacked controls are not the same
				   weight. Both keep the treatment they had - full width, the
				   card's own class, the same destination. */}
				{AttemptedToken && OnVerify && (
					<DynamicButton
						Content={{
							Text: T("verify:retryButton", {
								defaultValue: "TRY THE CHECK AGAIN",
							}),
							FullWidth: true,
							Variant: "default",
							ClassName: "auth-shell__primary",
						}}
						OnAction={Retry}
					/>
				)}

				<DynamicButton
					Content={{
						...Content.Error.BackToSignInButton,
						FullWidth: true,
						Variant: "outline",
						ClassName: "auth-shell__primary",
						Href: "/Account/SignIn",
					}}
				/>
			</ActionRail>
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

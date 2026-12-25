import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as maybeRenderHead, d as renderComponent, p as Fragment$2, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { i as Unavailable, n as AuthAPI, o as VerifyContent, r as OutcomeOf, t as DynamicInput } from "./DynamicInput_DCrzVxmE.mjs";
import { r as AuthFrameFor } from "./Data_SQ1L1WC8.mjs";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { K as GetI18n, Kt as createAstro, Ot as RegisterOf, Rt as LoadNamespace, Z as $$RecordLedger, lt as Header, q as LoadServerNamespace, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { r as ReadLegacyEmail } from "./Legacy_C2DBfyC4.mjs";
import { t as AuthReport } from "./Report_R1ixKcTH.mjs";
import { n as StateLabel } from "./DynamicStateReport_BZxA1TtL.mjs";
import { t as ActionRail } from "./ActionRail_B6WHvhtT.mjs";
import { t as DynamicButton } from "./DynamicButton_Ai56IFKW.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { t as $$SurfaceHead } from "./SurfaceHead_ChPpSois.mjs";
import { t as $$Fold } from "./Fold_CcY0tSsH.mjs";
import { t as SurfaceLives } from "./Life_BQ93jaTL.mjs";
// Source/Component/Auth/Failure.ts
/** Which arm a link's `reason` names. Absent, the link carried none. */
var FailureOf = (Reason) => {
	if (Reason === void 0 || Reason === null || Reason === "") return;
	return Reason === "expired" ? "unavailable" : "refused";
};
/** The `STATUS:` word an arm prints, through the route's translator. */
var FailureStateOf = (T, Arm) => Arm === "unavailable" ? T("verify:auth.expiredStatus", { defaultValue: "STATUS: UNAVAILABLE" }) : T("verify:auth.failedStatus", { defaultValue: "STATUS: INTERRUPTED" });
// Source/Component/Auth/EmailVerification.tsx
/** The resend policy: one request a minute, and a receipt that clears itself. */
var RESEND_COOLDOWN_SECONDS = 60;
var RESEND_RECEIPT_MILLISECONDS = 5e3;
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
var EmailVerification = ({ Content, Token: PropToken, UserEmail, OnVerify, OnResend }) => {
	const { t: T } = useTranslation("verify");
	const [State, SetState] = useState("pending");
	const [, SetToken] = useState(PropToken || "");
	const [Email, SetEmail] = useState(UserEmail || "");
	const [Reason, SetReason] = useState(null);
	const [Detail, SetDetail] = useState("");
	const [AttemptedToken, SetAttemptedToken] = useState(null);
	const [Receipt, SetReceipt] = useState("idle");
	const [ReceiptDetail, SetReceiptDetail] = useState("");
	const [ResendCooldown, SetResendCooldown] = useState(0);
	const VerifyAnswer = useRef(OnVerify);
	const ResendAnswer = useRef(OnResend);
	const Attempt = useRef(0);
	const ResendAttempt = useRef(0);
	const Mounted = useRef(true);
	const Typed = useRef(false);
	const CooldownTimer = useRef(null);
	const ReceiptTimer = useRef(null);
	useEffect(() => {
		VerifyAnswer.current = OnVerify;
	}, [OnVerify]);
	useEffect(() => {
		ResendAnswer.current = OnResend;
	}, [OnResend]);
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
	useEffect(() => {
		if (Typed.current || !UserEmail) return;
		SetEmail(UserEmail);
	}, [UserEmail]);
	useEffect(() => {
		if (ResendCooldown > 0 || !CooldownTimer.current) return;
		clearInterval(CooldownTimer.current);
		CooldownTimer.current = null;
	}, [ResendCooldown]);
	const Exchange = useCallback(async (VerifyToken, Identity) => {
		const Answer = VerifyAnswer.current;
		const Result = await Promise.resolve(Answer ? Answer(VerifyToken) : Unavailable()).then(OutcomeOf).catch(() => Unavailable());
		if (!Mounted.current || Identity !== Attempt.current) return;
		SetDetail(Result.Kind === "confirmed" ? "" : Result.Detail ?? "");
		SetState(Result.Kind === "confirmed" ? "success" : Result.Kind === "refused" ? "refused" : "unavailable");
	}, []);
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
		Exchange(UrlToken, Attempt.current);
	}, [PropToken, Exchange]);
	const Retry = () => {
		if (!AttemptedToken) return;
		Attempt.current += 1;
		SetState("verifying");
		Exchange(AttemptedToken, Attempt.current);
	};
	const CanResend = Boolean(OnResend);
	const ResendPending = Receipt === "pending";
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
		const Result = await Promise.resolve(Answer ? Answer(Email) : Unavailable()).then(OutcomeOf).catch(() => Unavailable());
		if (!Mounted.current || Identity !== ResendAttempt.current) return;
		SetReceiptDetail(Result.Kind === "confirmed" ? "" : Result.Detail ?? "");
		SetReceipt(Result.Kind);
		if (Result.Kind !== "confirmed") return;
		if (CooldownTimer.current) {
			clearInterval(CooldownTimer.current);
			CooldownTimer.current = null;
		}
		SetResendCooldown(RESEND_COOLDOWN_SECONDS);
		CooldownTimer.current = setInterval(() => {
			SetResendCooldown((Previous) => Math.max(Previous - 1, 0));
		}, 1e3);
		ReceiptTimer.current = setTimeout(() => {
			ReceiptTimer.current = null;
			if (Mounted.current) SetReceipt("idle");
		}, RESEND_RECEIPT_MILLISECONDS);
	};
	const Scope = [{
		key: "ADDRESS:",
		value: "THE ADDRESS THE LINK WAS ISSUED TO - NOT RETURNED BY THE PROVIDER"
	}];
	const Recipient = [{
		key: "RECIPIENT:",
		value: "THE ADDRESS ON THE SIGNED-IN ACCOUNT - THE REQUEST CARRIES NO ADDRESS"
	}];
	const Cause = (Arm) => ({
		key: "CAUSE:",
		value: Arm === "refused" ? "THE PROVIDER REFUSED THE TOKEN" : !OnVerify ? "NO VERIFICATION HANDLER IS WIRED" : Reason === "expired" ? "THE 24-HOUR WINDOW CLOSED" : "NO ANSWER FROM THE PROVIDER"
	});
	const Evidence = Detail ? [{
		key: "DETAIL:",
		value: Detail
	}] : [];
	const RenderPending = () => /* @__PURE__ */ jsx(AuthReport, {
		State: T("verify:auth.pendingStatus", { defaultValue: StateLabel.Preparing }),
		Title: Content.Pending.Title,
		Sentence: Content.Pending.Description,
		Glyph: "mail",
		Facts: Recipient,
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsx(DynamicInput, {
					Content: {
						Label: T("verify:emailLabel", { defaultValue: "Email" }),
						Placeholder: T("verify:emailPlaceholder", { defaultValue: "Enter your email address" }),
						Type: "email",
						Value: Email,
						OnChange: (Value) => {
							Typed.current = true;
							SetEmail(Value);
						}
					},
					Id: "email"
				}),
				/* @__PURE__ */ jsx(DynamicButton, {
					Content: {
						...Content.Pending.ResendButton,
						Text: ResendPending ? T("verify:resending", { defaultValue: "Sending the link." }) : ResendCooldown > 0 ? T("verify:resendCooldown", {
							defaultValue: "Resend in {{seconds}}s",
							seconds: ResendCooldown
						}) : Content.Pending.ResendButton.Text ?? "",
						FullWidth: true,
						Disabled: !CanResend || !Email || ResendPending || ResendCooldown > 0,
						Variant: "default",
						ClassName: "auth-shell__primary"
					},
					OnAction: HandleResend,
					IsLoading: ResendPending
				}),
				!CanResend && /* @__PURE__ */ jsx("p", {
					className: "auth-shell__note",
					children: T("verify:resendUnwired", { defaultValue: "A resend is not available on this page: no resend handler is wired, so no request is made." })
				}),
				Receipt === "confirmed" && /* @__PURE__ */ jsx("p", {
					className: "auth-shell__note",
					role: "status",
					children: Content.Pending.ResendSuccessMessage || T("verify:resendSuccess", { defaultValue: "A new link was requested for the address on the signed-in account. The field above is the address you are waiting on; the request itself carries no address." })
				}),
				Receipt === "refused" && /* @__PURE__ */ jsxs("p", {
					className: "auth-shell__error",
					role: "alert",
					children: [T("verify:resendFailed", { defaultValue: "The resend did not go out: the provider rejected the request. The existing link still works until it expires." }), ReceiptDetail ? ` DETAIL: ${ReceiptDetail}` : null]
				}),
				Receipt === "unavailable" && /* @__PURE__ */ jsxs("p", {
					className: "auth-shell__error",
					role: "alert",
					children: [T("verify:resendUnavailable", { defaultValue: "The resend did not complete: no answer came back, so nothing is known about a new link. The link already in the inbox still works until it expires." }), ReceiptDetail ? ` DETAIL: ${ReceiptDetail}` : null]
				}),
				Content.Pending.EmailSentMessage && /* @__PURE__ */ jsx("p", {
					className: "auth-shell__note",
					children: Content.Pending.EmailSentMessage
				})
			]
		})
	});
	const RenderVerifying = () => /* @__PURE__ */ jsx(AuthReport, {
		State: T("verify:auth.verifyingStatus", { defaultValue: StateLabel.Loading }),
		Title: Content.Verifying?.Title || T("verify:verifying.title", { defaultValue: "Verifying your email" }),
		Sentence: Content.Verifying?.Description || T("verify:verifying.description", { defaultValue: "Checking the email address with the provider." }),
		Glyph: "loading",
		Role: "status",
		children: /* @__PURE__ */ jsx("a", {
			href: "/",
			className: "auth-shell__alternate",
			children: T("verify:backToEditor", { defaultValue: "Back to the editor" })
		})
	});
	const RenderSuccess = () => /* @__PURE__ */ jsx(AuthReport, {
		State: T("verify:auth.verifiedStatus", { defaultValue: StateLabel.Verified }),
		Title: Content.Success.Title,
		Sentence: Content.Success.Description,
		Glyph: "check",
		Facts: Scope,
		children: /* @__PURE__ */ jsx(DynamicButton, { Content: {
			...Content.Success.ContinueButton,
			FullWidth: true,
			Variant: "default",
			ClassName: "auth-shell__primary",
			Href: "/Dashboard"
		} })
	});
	const RenderRefused = () => /* @__PURE__ */ jsx(AuthReport, {
		State: T("verify:auth.failedStatus", { defaultValue: StateLabel.Interrupted }),
		Title: Content.Error.Title,
		Sentence: Content.Error.Description,
		Glyph: "alert",
		Role: "alert",
		Facts: [
			...Scope,
			Cause("refused"),
			...Evidence
		],
		children: /* @__PURE__ */ jsx(DynamicButton, { Content: {
			...Content.Error.BackToSignInButton,
			FullWidth: true,
			Variant: "default",
			ClassName: "auth-shell__primary",
			Href: "/Account/SignIn"
		} })
	});
	const RenderUnavailable = () => /* @__PURE__ */ jsx(AuthReport, {
		State: T("verify:auth.expiredStatus", { defaultValue: StateLabel.Unavailable }),
		Title: Content.Error.Title,
		Sentence: Reason === "expired" ? Content.Error.Description : T("verify:errorGeneric", { defaultValue: "The check did not complete: the provider returned no answer for this token. Requesting a new link is the next step." }),
		Glyph: "alert",
		Role: "alert",
		Facts: [
			...Scope,
			Cause("unavailable"),
			...Evidence
		],
		children: /* @__PURE__ */ jsxs(ActionRail, {
			layout: "stack",
			space: "none",
			children: [AttemptedToken && OnVerify && /* @__PURE__ */ jsx(DynamicButton, {
				Content: {
					Text: T("verify:retryButton", { defaultValue: "TRY THE CHECK AGAIN" }),
					FullWidth: true,
					Variant: "default",
					ClassName: "auth-shell__primary"
				},
				OnAction: Retry
			}), /* @__PURE__ */ jsx(DynamicButton, { Content: {
				...Content.Error.BackToSignInButton,
				FullWidth: true,
				Variant: "outline",
				ClassName: "auth-shell__primary",
				Href: "/Account/SignIn"
			} })]
		})
	});
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		State === "pending" && RenderPending(),
		State === "verifying" && RenderVerifying(),
		State === "success" && RenderSuccess(),
		State === "refused" && RenderRefused(),
		State === "unavailable" && RenderUnavailable()
	] });
};
// Source/Component/Auth/Verify.tsx
var Authentication = new AuthAPI();
var NavigateToPath = (Path) => {
	window.location.href = Path;
};
/**
* Verify - the state machine behind /Verify.
*
* Three entry modes: `verify` (a token is in the URL), `pending` (no token,
* no reason - the email is still waiting to be clicked) and `failure` (the
* provider sent a reason). Each mode renders a report inside the route's
* card (`AuthReport`): what the state is, what happened, and the action
* available. The pending mode is the baseline's own card.
*/
var Verify = ({ Content, Route, Token, Reason, State, OnVerify, OnResend, OnNavigate }) => {
	const { t: T } = useTranslation("verify");
	const { Verification } = Content;
	const Navigate = OnNavigate || NavigateToPath;
	const [UserEmail, SetUserEmail] = useState("");
	useEffect(() => {
		LoadNamespace("verify");
	}, []);
	useEffect(() => {
		SetUserEmail(ReadLegacyEmail());
	}, []);
	const HandleVerify = async (VerifyToken) => {
		const Result = await Authentication.VerifyEmail(VerifyToken);
		if (Result.Kind === "confirmed") {
			toast.success("Email verified successfully!");
			return Result;
		}
		toast.error(Result.Detail ?? (Result.Kind === "refused" ? "The provider refused this verification link." : "The check did not complete: no answer came back."));
		return Result;
	};
	const HandleResend = async (_Email) => {
		const Result = await Authentication.ResendVerification();
		if (Result.Kind === "confirmed") {
			toast.success("A new verification link was requested for the account.");
			return Result;
		}
		toast.error(Result.Detail ?? (Result.Kind === "refused" ? "The provider refused the resend." : "The resend did not complete: no answer came back."));
		return Result;
	};
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		(Route === "verify" || Route === "pending") && /* @__PURE__ */ jsx(EmailVerification, {
			Content: Verification,
			...Token ? { Token } : {},
			UserEmail,
			OnVerify: OnVerify || HandleVerify,
			OnResend: OnResend || HandleResend
		}),
		Route === "success" && /* @__PURE__ */ jsx(AuthReport, {
			State: StateLabel.Verified,
			Title: T("success.title", { defaultValue: "Email Verified" }),
			Sentence: T("success.description", { defaultValue: "The address on the account is verified. Signing in is the last step before the workspace opens." }),
			Glyph: "check",
			children: /* @__PURE__ */ jsx(DynamicButton, { Content: {
				Text: T("verify:success.continueButton", { defaultValue: "OPEN THE DASHBOARD" }),
				Variant: "default",
				ClassName: "auth-shell__primary",
				Href: "/Dashboard"
			} })
		}),
		Route === "failure" && /* @__PURE__ */ jsx(AuthReport, {
			State,
			Title: T("error.title", { defaultValue: "Verification failed" }),
			Sentence: /* @__PURE__ */ jsxs(Fragment$1, { children: [
				"This verification link is invalid or has expired.",
				Reason ? ` Reason: ${Reason}` : null,
				" ",
				"Please request a new verification email or contact support if the problem persists."
			] }),
			Glyph: "alert",
			Role: "alert",
			children: /* @__PURE__ */ jsxs(ActionRail, {
				layout: "stack",
				space: "none",
				children: [/* @__PURE__ */ jsx(DynamicButton, {
					Content: {
						Text: "Send New Verification Email",
						Variant: "default",
						ClassName: "auth-shell__primary"
					},
					OnAction: () => Navigate("/Verify")
				}), /* @__PURE__ */ jsx("a", {
					className: "auth-shell__alternate",
					href: "/Account/SignIn",
					children: "Sign In"
				})]
			})
		})
	] });
};
// Source/Content/Layout/Verify.ts
/** The field-record separator: U+2001, never U+00B7. */
var Quad = " ";
/** Resolve the route's audit through the page's translator. */
var VerifyAudit = (T) => ({
	scopeLabel: "CHECK",
	scope: [
		{
			key: "RECORD:",
			value: T("layout.verify.record", { defaultValue: "EMAIL ADDRESS" })
		},
		{
			key: "WINDOW:",
			value: T("layout.verify.window", { defaultValue: "24 HOURS" })
		},
		{
			key: "PRODUCED BY:",
			value: T("layout.verify.producer", { defaultValue: "AUTH0" })
		}
	],
	statesBand: {
		kicker: T("layout.verify.band.kicker", { defaultValue: "/THE STATES" }),
		heading: T("layout.verify.band.heading", { defaultValue: "The five states the link can be in" }),
		standfirst: T("layout.verify.band.standfirst", { defaultValue: "This chapter is the reference, not the reading. The card above is the state this page is in now; the matrix is every state the route's own machine can reach, and the register under it is the adverse subset." }),
		interval: "beat",
		tone: "canvas"
	},
	corner: T("layout.verify.column.state", { defaultValue: "STATE" }),
	columns: [{ label: T("layout.verify.column.means", { defaultValue: "WHAT IT MEANS" }) }, { label: T("layout.verify.column.reader", { defaultValue: "WHAT THE READER DOES" }) }],
	rows: [
		{
			label: T("layout.verify.row.pending", { defaultValue: "PENDING" }),
			cells: [T("layout.verify.pending.means", { defaultValue: "A link was sent and has not been opened." }), T("layout.verify.pending.reader", { defaultValue: "Open the link in the inbox." })]
		},
		{
			label: T("layout.verify.row.verifying", { defaultValue: "VERIFYING" }),
			cells: [T("layout.verify.verifying.means", { defaultValue: "The link carries a token and the card exchanges it." }), T("layout.verify.verifying.reader", { defaultValue: "Nothing - the exchange runs on open." })]
		},
		{
			label: T("layout.verify.row.verified", { defaultValue: "VERIFIED" }),
			cells: [T("layout.verify.verified.means", { defaultValue: "The address is confirmed on the account." }), T("layout.verify.verified.reader", { defaultValue: "Continue to the dashboard." })]
		},
		{
			label: T("layout.verify.row.expired", { defaultValue: "EXPIRED" }),
			cells: [T("layout.verify.expired.means", { defaultValue: "The window closed before the link was opened." }), T("layout.verify.expired.reader", { defaultValue: "Request a new link from the card." })]
		},
		{
			label: T("layout.verify.row.failed", { defaultValue: "FAILED" }),
			cells: [T("layout.verify.failed.means", { defaultValue: "The provider rejected the token." }), T("layout.verify.failed.reader", { defaultValue: "Request a new link from the card." })]
		}
	],
	caption: T("layout.verify.caption", { defaultValue: "Read from the route's own state machine: the five conditions a link arrives in, and the word each one prints. No token, signature or digest is claimed here: the exchange belongs to the provider." }),
	well: {
		label: T("layout.verify.well.label", { defaultValue: "THE LINK" }),
		language: "http",
		lines: [
			"GET /Verify                    -> PREPARING",
			"GET /Verify?token=<token>      -> LOADING",
			"GET /Verify?reason=expired     -> UNAVAILABLE",
			"GET /Verify?reason=<other>     -> INTERRUPTED"
		],
		source: `SOURCE/COMPONENT/AUTH/EMAILVERIFICATION.TSX${Quad}SOURCE/COMPONENT/AUTH/FAILURE.TS`
	},
	adverse: {
		error: {
			statement: T("layout.verify.error.statement", { defaultValue: "The exchange reached the provider and came back rejected, so the token was never accepted." }),
			cause: T("layout.verify.error.cause", { defaultValue: "An expired or already-used link, or a provider that could not read the request. The card names which." }),
			next: {
				label: T("layout.verify.error.next", { defaultValue: "REQUEST A NEW LINK" }),
				href: "/Account/SignIn"
			}
		},
		stale: {
			statement: T("layout.verify.stale.statement", { defaultValue: "The link was issued inside a 24-hour window and the window has closed." }),
			cause: T("layout.verify.stale.cause", { defaultValue: "AGE: PAST THE WINDOW. The address is unchanged and unverified; nothing was lost but the link." }),
			next: {
				label: T("layout.verify.stale.next", { defaultValue: "ISSUE ANOTHER LINK" }),
				href: "/Account/SignIn"
			}
		},
		denied: {
			statement: T("layout.verify.denied.statement", { defaultValue: "This surface confirms an address on an account, so it is only readable with a session that owns one." }),
			cause: T("layout.verify.denied.cause", { defaultValue: "Signed out. The route prints its contract, its states and its failures to every reader - the confirmation itself needs the session." }),
			next: {
				label: T("layout.verify.denied.next", { defaultValue: "SIGN IN" }),
				href: "/Account/SignIn"
			}
		}
	}
});
// Source/pages/Verify.astro
var Verify_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Verify,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Verify = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Verify;
	LoadServerNamespace("verify");
	const T = GetI18n();
	const Words = VerifyContent(T);
	const Token = Astro.url.searchParams.get("token");
	const Reason = Astro.url.searchParams.get("reason");
	const Route = Token ? "verify" : Reason ? "failure" : "pending";
	const FailureArm = Route === "failure" ? FailureOf(Reason) : void 0;
	const FailureState = FailureArm ? FailureStateOf(T, FailureArm) : void 0;
	const Frame = AuthFrameFor("verify", T);
	const Declarations = [
		{
			key: "ROUTE",
			value: "/VERIFY"
		},
		{
			key: "SOURCE",
			value: "EMAIL LINK"
		},
		{
			key: "AS OF",
			value: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
		}
	];
	const Audit = VerifyAudit(T);
	const TrailItems = [
		{
			label: `/${T("breadcrumb.home", { defaultValue: "Home" }).toUpperCase()}`,
			href: "/"
		},
		{
			label: `/${T("breadcrumb.account", { defaultValue: "Account" }).toUpperCase()}`,
			href: "/Account"
		},
		{ label: Frame.kicker }
	];
	const MetaTitle = T("meta.verify.title", { defaultValue: "Verify Email - Code Editor Land" });
	const MetaDescription = T("verify:pending.description", { defaultValue: "A link was sent to the address on the account. It opens for 24 hours and works once.\n\nIf nothing arrives in a few minutes, the spam folder is the next place to look.\n\nThe link is a credential: anyone who opens it verifies the address." });
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"noIndex": true
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# AUDIT_02",
			"label": "THE VERIFICATION LINK"
		}, {
			"default": ($$result) => renderTemplate`
		

		

		

		${maybeRenderHead($$result)}<div class="PageShell__instrument">
			
			${renderComponent($$result, "Verify", Verify, {
				"client:load": true,
				"Content": Words,
				"Route": Route,
				"Token": Token || void 0,
				"Reason": Reason || void 0,
				"State": FailureState,
				"MetaTitle": MetaTitle,
				"MetaDescription": MetaDescription,
				"client:component-hydration": "load",
				"client:component-path": "/Source/Component/Auth/Verify.tsx",
				"client:component-export": "Verify"
			})}
		</div>

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": Audit.statesBand }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
				"columns": Audit.columns,
				"corner": Audit.corner,
				"rows": Audit.rows,
				"caption": Audit.caption
			})}
		` })}

		

		

	`,
			"head": ($$result) => renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
				"slot": "head",
				"trail": TrailItems
			})}${renderComponent($$result, "SurfaceHead", $$SurfaceHead, {
				"slot": "head",
				"index": "# VERIFY_01",
				"title": Frame.heading,
				"proposition": Frame.sentence,
				"declarations": Declarations,
				"life": SurfaceLives.VERIFY.term,
				"lifeNote": SurfaceLives.VERIFY.source,
				"rows": [{
					key: "ALTERNATE:",
					value: Frame.action.label,
					links: [{
						text: Frame.action.label,
						href: Frame.action.href
					}]
				}]
			})}`,
			"rail": ($$result) => renderTemplate`${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"slot": "rail",
				"register": RegisterOf(Audit.scopeLabel, Audit.scope),
				"rows": Audit.scope,
				"columns": 1
			})}`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Fold", $$Fold, {
				"slot": "foot",
				"Name": "THE LINK",
				"Count": Audit.well.lines.length,
				"Wide": true,
				"Open": true,
				"Empty": "No command is filed for this route: the link's shape is the card's own reading, so there is nothing to re-run."
			}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, { "slot": "Body" }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "RecordWell", $$RecordWell, {
				"label": Audit.well.label,
				"language": Audit.well.language,
				"lines": Audit.well.lines,
				"source": Audit.well.source
			})}
			` })}` })}${renderComponent($$result, "Fold", $$Fold, {
				"slot": "foot",
				"Name": "POSSIBLE ARMS",
				"Count": 3,
				"Wide": true,
				"Empty": "This route has no adverse arms beyond the live report above, which would mean the check cannot fail."
			}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, { "slot": "Body" }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "ShellState", $$ShellState, {
				"kind": "error",
				"index": "FAILURE / 01",
				"statement": Audit.adverse.error.statement,
				"cause": Audit.adverse.error.cause,
				"next": Audit.adverse.error.next,
				"note": "SOURCE: PROVIDER RESPONSE"
			})}
				${renderComponent($$result, "ShellState", $$ShellState, {
				"kind": "stale",
				"index": "FAILURE / 02",
				"statement": Audit.adverse.stale.statement,
				"cause": Audit.adverse.stale.cause,
				"next": Audit.adverse.stale.next,
				"asOf": "ISSUED AT LINK CREATION",
				"age": "PAST THE WINDOW",
				"note": "SOURCE: WINDOW DECLARATION"
			})}
				${renderComponent($$result, "ShellState", $$ShellState, {
				"kind": "denied",
				"index": "FAILURE / 03",
				"statement": Audit.adverse.denied.statement,
				"cause": Audit.adverse.denied.cause,
				"next": Audit.adverse.denied.next,
				"note": "SOURCE: SESSION"
			})}
			` })}` })}`
		})}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"Mode": "functional",
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Verify.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Verify.astro";
var $$url = "/Verify";
// \0virtual:astro:page:Source/pages/Verify@_@astro
var page = () => Verify_exports;
export { page };

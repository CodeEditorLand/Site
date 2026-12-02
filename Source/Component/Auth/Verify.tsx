import { useEffect, useState } from "react";

import { toast } from "sonner";

import { useTranslation } from "react-i18next";

import { AuthAPI as AuthAPIClass } from "../../Library/API/Authentication";

import { LoadNamespace } from "../../Library/I18n/Client";

import { ReadLegacyEmail } from "../../Library/Session/Legacy";

import { AuthReport } from "./Report";

import { StateLabel } from "../Dynamic/DynamicStateReport";

import { ActionRail } from "../UI/ActionRail";

import { DynamicButton } from "../Dynamic/DynamicButton";

import { EmailVerification } from "./EmailVerification";

import type Property from "../Dynamic/Interface/Property/Page/Verify.js";

import type { Outcome } from "../../Library/API/Outcome.js";

const Authentication = new AuthAPIClass();

const NavigateToPath = (Path: string): void => {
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
const Verify = ({
	Content,
	Route,
	Token,
	Reason,
	State,
	OnVerify,
	OnResend,
	OnNavigate,
}: Property) => {
	const { t: T } = useTranslation("verify");

	const { Verification } = Content;

	const Navigate = OnNavigate || NavigateToPath;

	const [UserEmail, SetUserEmail] = useState<string>("");

	/*
	 * The browser's translator starts with the four core namespaces only, so
	 * `verify:` would miss in the browser exactly as it missed on the server.
	 * Load the bundle the route reads; until it lands the component prints the
	 * `defaultValue`s, which repeat `Verify.json` verbatim.
	 */
	useEffect(() => {
		void LoadNamespace("verify");
	}, []);

	/* The address to prefill comes from the legacy `current_user` row, read by
	   the module that owns it. A row that is absent, unparseable or carries no
	   address prefills nothing - the same arm this had, written once. */
	useEffect(() => {
		SetUserEmail(ReadLegacyEmail());
	}, []);

	/* ─── THE EXCHANGE'S TWO ADVERSE ARMS ──────────────────────────────────
	   `AuthAPI.VerifyEmail` returns an `Outcome` rather than throwing, so this
	   handler passes the arm through instead of flattening it: `refused` is a
	   worker that answered no, `unavailable` is a request that never
	   completed. The card prints the same fact in its report; neither invents
	   a sentence the worker did not send. */
	const HandleVerify = async (VerifyToken: string): Promise<Outcome> => {
		const Result = await Authentication.VerifyEmail(VerifyToken);

		if (Result.Kind === "confirmed") {
			toast.success("Email verified successfully!");

			return Result;
		}

		toast.error(
			Result.Detail ??
				(Result.Kind === "refused"
					? "The provider refused this verification link."
					: "The check did not complete: no answer came back."),
		);

		return Result;
	};

	/* The resend endpoint takes NO address: it is scoped to the signed-in
	   session, so the worker resends to the address on the account. `_Email`
	   stays in the signature because the card's contract carries it, and it is
	   deliberately not forwarded - claiming the typed address was sent would
	   be a claim this call cannot make. */
	const HandleResend = async (_Email: string): Promise<Outcome> => {
		const Result = await Authentication.ResendVerification();

		if (Result.Kind === "confirmed") {
			toast.success(
				"A new verification link was requested for the account.",
			);

			return Result;
		}

		toast.error(
			Result.Detail ??
				(Result.Kind === "refused"
					? "The provider refused the resend."
					: "The resend did not complete: no answer came back."),
		);

		return Result;
	};

	return (
		<>
			{/* ─── WHICH ARMS A PRERENDERED PAGE CAN REACH ──────────────────────
			    `/Verify` is prerendered, so `Route` arrives as `pending` on every
			    page the build ships: the token and the reason are read in the
			    browser, by `EmailVerification`, which now resolves both itself
			    (the same `Auth/Failure.ts` mapping this page uses). The success
			    and failure arms below are therefore the contract for a host that
			    renders this route on the server - kept, not deleted, and never
			    the second place a state word is decided. */}
			{(Route === "verify" || Route === "pending") && (
				<EmailVerification
					Content={Verification}

					{...(Token ? { Token } : {})}

					UserEmail={UserEmail}

					OnVerify={OnVerify || HandleVerify}

					OnResend={OnResend || HandleResend}
				/>
			)}

			{Route === "success" && (
				<AuthReport
					State={StateLabel.Verified}

					/* The same three words the live card's success arm prints,
					   read from the same file (`Verify.json`) rather than typed
					   here. This arm is the contract for a host that renders
					   the route on a server, and it had drifted: its own title,
					   its own sentence, and a button promising the homepage
					   while going to `/` - beside a card labelling `/Dashboard`
					   "BACK TO LAND". */
					Title={T("success.title", {
						defaultValue: "Email Verified",
					})}

					Sentence={T("success.description", {
						defaultValue:
							"The address on the account is verified. Signing in is the last step before the workspace opens.",
					})}

					Glyph="check"
				>
					<DynamicButton
						Content={{
							Text: T("verify:success.continueButton", {
								defaultValue: "OPEN THE DASHBOARD",
							}),
							Variant: "default",
							ClassName: "auth-shell__primary",
							Href: "/Dashboard",
						}}
					/>
				</AuthReport>
			)}

			{Route === "failure" && (
				<AuthReport
					State={State}

					Title={T("error.title", {
						defaultValue: "Verification failed",
					})}

					Sentence={
						<>
							{
								"This verification link is invalid or has expired."
							}
							{Reason ? ` Reason: ${Reason}` : null}{" "}
							{
								"Please request a new verification email or contact support if the problem persists."
							}
						</>
					}

					Glyph="alert"
					Role="alert"
				>
					<ActionRail layout="stack" space="none">
						<DynamicButton
							Content={{
								Text: "Send New Verification Email",
								Variant: "default",
								ClassName: "auth-shell__primary",
							}}

							OnAction={() => Navigate("/Verify")}
						/>

						<a
							className="auth-shell__alternate"
							href="/Account/SignIn"
						>
							{"Sign In"}
						</a>
					</ActionRail>
				</AuthReport>
			)}
		</>
	);
};

export { Verify };

export default Verify;

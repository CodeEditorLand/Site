"use client";

import { useAuth0 } from "@auth0/auth0-react";

import { Copy, Mail, MessageSquare } from "lucide-react";

import { useState } from "react";

import type { CSSProperties } from "react";

import { Refusal } from "../../Library/Contact/Refusal.js";

import {
	BuildEmailBody,
	BuildMailtoHref,
	GeneratePairId,
	type RequestConfig,
} from "../../Library/Contact/Request.js";

import { InstanceID } from "../../Function/Identity/Instance.js";

import Auth0Provider, { TenantConfigured } from "../Provider/Auth0Provider.js";

import { ProviderOf } from "../../Library/Identity/Provider.js";

import { Action } from "../Contact/Form/Action";

import { Handoff } from "../Contact/Form/Handoff";

import { Receipt } from "../Contact/Form/Receipt";

import { ActionRail } from "../UI/ActionRail";

import { useCopyReceipt } from "../UI/Copy/Copy";

import { FormSummary } from "../UI/FormSummary";

import { Field as FieldFrame, FieldChoice, FieldSet } from "../UI/Field";

// ── Exported wrapper (Auth0 context) ──────────────────────────────────────

/**
 * The identity the form prefills from: the subset of the provider's user the
 * request schema names. `undefined` is a reader who is not signed in - and a
 * build with no tenant, which prefills nothing rather than failing.
 */
interface Identity {
	name?: string;

	nickname?: string;

	email?: string;

	sub?: string;
}

/**
 * The form with the reader's identity, when there is a provider to ask.
 *
 * `useAuth0()` is `useContext(Auth0Context)` and nothing more: with no provider
 * above it the context is `undefined`, so a component that destructures it
 * throws and takes its island down. `Auth0Provider` renders its children
 * unwrapped when the environment carries no tenant - its own header states that
 * as the unconfigured arm - which is exactly the build a fork, a preview or a
 * CI run is. So the read lives here, behind the provider, and the form takes
 * the identity as a value: with no tenant the request route still prints, still
 * validates and still hands the reader a message; it prefills nothing.
 */
const AuthenticatedContactForm = ({ Config }: { Config: RequestConfig }) => {
	const { user: User } = useAuth0();

	return <ContactFormInner Config={Config} User={User} />;
};

export default ({
	Config,
	Domain,
	ClientIdentifier,
}: {
	Config: RequestConfig;

	Domain?: string;

	ClientIdentifier?: string;
}) => (
	<Auth0Provider
		Children={
			TenantConfigured(Domain, ClientIdentifier) ? (
				<AuthenticatedContactForm Config={Config} />
			) : (
				<ContactFormInner Config={Config} />
			)
		}
		{...(Domain ? { Domain } : {})}
		{...(ClientIdentifier ? { ClientIdentifier } : {})}
	/>
);

// ── The form's surface ───────────────────────────────────────────────────────

/**
 * The form's own surface: the white information box on the creme field, square,
 * at the documented inset.
 *
 * The field block is a `jelly-card`, not a `StaccatoCard bg-card` div: a card is
 * a Jelly element (`DESIGN.md` §1.7, §6.5), not a `<div>` plus utilities. The
 * five custom properties are the ones `Doc.astro` and the release manifest pass,
 * so every white box on the site is one surface. `--jelly-card-font-size:
 * inherit` keeps the card from resetting type to Jelly's own default, so every
 * role inside it stays on the site's scale.
 */
const Surface = {
	"--jelly-fill": "var(--Card)",

	"--jelly-radius": "0",

	"--jelly-card-font-size": "inherit",

	"--jelly-card-padding-block": "var(--space-group)",

	"--jelly-card-padding-inline": "var(--space-group)",
} as CSSProperties;

// ── Inner form component ──────────────────────────────────────────────────

/**
 * The form body. Presentation changed; behaviour did not.
 *
 * Every handler, the Auth0 context, the field types, the validation rules, the
 * mailto/copy payloads and the pair reference are exactly as they were. What
 * changed is the surface: the request's title, its sentence and the handler
 * address are printed by the form itself, inside the chip row the baseline
 * opens with - the page's only `h1` is the request title, and it sits at the
 * mono label scale rather than the display scale - and every Tailwind string
 * inside the form was replaced by a class from `Contact/_Form.scss`, so the
 * form's anatomy is in one partial instead of in the markup.
 *
 * ─── THE FORM'S PARTS ARE THE SITE'S NOW ─────────────────────────────────
 * A field is `UI/Field` (`FieldSet` for a set), a choice inside a set is
 * `UI/FieldChoice`, a way to send is `Contact/Form/Action`, the clipboard's
 * receipt is `Contact/Form/Receipt` over `useCopyReceipt`, the mail client's is
 * `Contact/Form/Handoff`, and the three ways to send are arranged by
 * `UI/ActionRail`. This file owns the request: its schema, its values, its
 * validation, its payload, the pair reference, and the one fact only it knows -
 * that the request has been handed to a mail client. It owns no box and no row.
 */
const ContactFormInner = ({
	Config,
	User,
}: {
	Config: RequestConfig;

	User?: Identity | undefined;
}) => {
	const Year = new Date().getFullYear();

	// Build initial values - prefill from Auth0 where possible
	const InitialValues = (): Record<string, string | string[]> => {
		const V: Record<string, string | string[]> = {};

		for (const Field of Config.Fields) {
			if (Field.prefill === "name")
				V[Field.id] = User?.name || User?.nickname || "";
			else if (Field.prefill === "email") V[Field.id] = User?.email || "";
			else if (Field.prefill === "sub") V[Field.id] = User?.sub || "";
			else if (Field.prefill === "provider")
				V[Field.id] =
					ProviderOf(User?.sub)?.Label ?? "Email / Password";
			else if (Field.type === "checkboxes") V[Field.id] = [];
			else V[Field.id] = "";
		}

		return V;
	};

	// Stable pair ID for this form session - generated once, never changes.
	// Appears as CODE-XXXXX in the subject and body so the team can match
	// a reply to its original submission immediately.
	const [PairId] = useState<string>(GeneratePairId);

	const [Values, SetValues] =
		useState<Record<string, string | string[]>>(InitialValues);

	const [Errors, SetErrors] = useState<Record<string, string>>({});

	/**
	 * Whether the request has been handed to the reader's mail client.
	 *
	 * The page cannot send, and it cannot know that a message was sent: the
	 * `mailto:` hand-off leaves the site entirely, and a mail client that opens
	 * is not a delivery. So the form records the one fact it does know - the
	 * hand-off happened - and `Handoff` states the rest as a distinction rather
	 * than as a success. It is cleared on the first edit, because the message
	 * the mail client holds is no longer the message on the page.
	 */
	const [HandedOff, SetHandedOff] = useState<boolean>(false);

	/** The subject and the reference every way to send quotes. */
	const Subject = `[${Config.Code}-${PairId}] ${Config.Title} Request`;

	const Reference = `${Config.Code}-${PairId}`;

	/**
	 * The clipboard's contract, from the site's one receipt hook.
	 *
	 * The hook classifies the write - `copied` only after it resolved, `denied`
	 * when the browser refuses the permission, `error` when the write failed for
	 * a reason that may clear - and it invalidates a settlement whose payload has
	 * moved on. The form does not restate any of that, and it no longer swallows
	 * the failure: the arm that used to be an empty `catch` is the two failure
	 * receipts under the actions.
	 *
	 * `Hold: null` is this lane's one difference: a receipt that names the
	 * reference the reader was told to quote stands until the form changes,
	 * which `Reset` does on the first edit. A copy control in a table returns to
	 * rest on the shared interval; a filed reference does not.
	 */
	const {
		State: CopyState,

		Copy: WriteCopy,

		Reset: ResetCopy,
	} = useCopyReceipt(
		() => ({
			Text: `To: ${Config.To}\nSubject: ${Subject}\n\n${BuildEmailBody(Config, Values, Year, PairId)}`,

			Meta: Reference,
		}),

		{ Hold: null },
	);

	const HandleChange = (Id: string, Value: string | string[]) => {
		SetValues((Prev) => ({ ...Prev, [Id]: Value }));

		SetErrors((Prev) => ({ ...Prev, [Id]: "" }));

		/*
		 * Editing a field invalidates the copy: the text in the clipboard no
		 * longer matches the form, so the receipt that says it does has to go.
		 * This is the only thing that clears it - the receipt stays on the page
		 * until it stops being true, rather than leaving after a few seconds the
		 * way a toast does. The same edit clears the hand-off for the same
		 * reason: the message the mail client holds is no longer this form.
		 */
		ResetCopy();

		SetHandedOff(false);
	};

	const HandleCheckboxGroup = (Id: string, Option: string) => {
		const Current = (Values[Id] as string[]) || [];

		const Next = Current.includes(Option)
			? Current.filter((V) => V !== Option)
			: [...Current, Option];

		HandleChange(Id, Next);
	};

	/**
	 * Every missing required field, and the sentence that says what is missing.
	 *
	 * A pure read: it returns the errors and touches no state, so a caller can
	 * ask "is this fileable?" without committing an interruption - which is what
	 * lets the primary action decide whether to arm itself, explain itself, or
	 * open the mail client, and lets the error receipt name the first field to
	 * fix without a second pass over the rules.
	 *
	 * The three sentences are `Library/Contact/Refusal.ts`'s, not this file's:
	 * the refusal is a published artifact (`UI/FormSummary`), and the lab's proof
	 * of it reads the same words, so neither can describe the refusal differently
	 * from the form that produced it.
	 */
	const ComputeErrors = (): Record<string, string> => {
		const NewErrors: Record<string, string> = {};

		for (const Field of Config.Fields) {
			if (!Field.required) continue;

			const Value = Values[Field.id];

			if (Field.type === "checkbox" && Value !== "true") {
				NewErrors[Field.id] = Refusal.Confirmation;
			} else if (
				Field.type === "checkboxes" &&
				(Value as string[]).length === 0
			) {
				NewErrors[Field.id] = Refusal.Selection;
			} else if (
				Field.type !== "checkbox" &&
				Field.type !== "checkboxes" &&
				(!Value || (Value as string).trim() === "")
			) {
				NewErrors[Field.id] = Refusal.Required;
			}
		}

		return NewErrors;
	};

	/** Commit an interruption, and say whether the form is fileable. */
	const ApplyErrors = (Next: Record<string, string>): boolean => {
		SetErrors(Next);

		return Object.keys(Next).length === 0;
	};

	/** Put the cursor where the fix is. The controls all carry their field's id. */
	const Focus = (Id: string): void => {
		const Control = document.getElementById(Id);

		if (!Control) return;

		Control.focus({ preventScroll: true });

		/*
		 * The site scrolls smoothly, which is right for a link and wrong for a
		 * refusal: the reader pressed a control and has to be taken to the
		 * problem now, not in 300ms. The root's behaviour is `auto` for the one
		 * call and restored afterwards, so no other scroll on the page changes.
		 */
		const Root = document.documentElement;

		const Behavior = Root.style.scrollBehavior;

		Root.style.scrollBehavior = "auto";

		Control.scrollIntoView({ block: "center" });

		Root.style.scrollBehavior = Behavior;
	};

	/**
	 * The primary action, in three states.
	 *
	 * `READY` - every required field carries a value: the link follows its
	 * `mailto:` and the reader's mail client opens with the request in it.
	 *
	 * `PREPARING` - something is missing: the action is unavailable, and
	 * activating it does not open a half-written message. It files the errors,
	 * renders the receipt, and moves the cursor to the first field that needs a
	 * value. An action that refuses has to say why in the same gesture, which is
	 * the whole reason the refusal is a state rather than a `disabled` attribute
	 * on a control that no longer responds at all.
	 *
	 * `Action` renders that state as the command arm - a destination that cannot
	 * be followed yet loses its `href`, so nothing on the page offers the reader
	 * a `mailto:` that would open an empty message.
	 *
	 * The armed press also records the hand-off. The anchor still follows its
	 * `mailto:` - the browser owns that - and the form states the one thing it
	 * can: the request is with the reader's mail client, not with the desk.
	 * Nothing here claims a send, and nothing here can.
	 */
	const HandlePrimary = (Event: React.MouseEvent<HTMLElement>): void => {
		const Next = ComputeErrors();

		if (Object.keys(Next).length === 0) {
			SetErrors({});

			SetHandedOff(true);

			return;
		}

		Event.preventDefault();

		SetErrors(Next);

		const First = Config.Fields.find((Field) => Next[Field.id]);

		if (First) Focus(First.id);
	};

	/**
	 * Copy the request, and nothing else.
	 *
	 * The validation runs first and is the form's own: a request that cannot be
	 * filed is refused here, with the cursor in the field that needs a value,
	 * rather than written to a clipboard as a half-empty message. What the
	 * clipboard then does - succeed, be refused by the browser, or fail for a
	 * reason that may clear - is `useCopyReceipt`'s to classify and the
	 * `Receipt`'s to print.
	 */
	const HandleCopy = (): void => {
		const Next = ComputeErrors();

		if (!ApplyErrors(Next)) {
			const First = Config.Fields.find((Field) => Next[Field.id]);

			if (First) Focus(First.id);

			return;
		}

		WriteCopy();
	};

	// Never call Validate() during render - it calls SetErrors which triggers
	// a state update causing an infinite re-render loop during SSR prerender.
	// Always build the full href; validation fires only on user interaction.
	const MailtoHref = BuildMailtoHref(Config, Values, Year, PairId);

	/**
	 * The form's state, in the site's fixed STATUS vocabulary (`DESIGN.md` §1.5)
	 * and no other word:
	 *
	 * - `PREPARING` - a required field is still empty, so the request is not
	 *   yet fileable. Quiet ink, because nothing is wrong.
	 * - `READY` - every required field carries a value; the request can be
	 *   filed. Full ink.
	 * - `INTERRUPTED` - a send was refused by validation; the errors under the
	 *   fields say which. Full ink, and the errors carry `--Destruct`.
	 *
	 * It reads the same `Values` and `Errors` the controls read, so the word
	 * cannot disagree with the form it describes. No `LOADING` or `VERIFIED`
	 * exists here: the form posts nothing, it hands the reader a message.
	 *
	 * The test is whether any message has words in it, not whether `Errors` has
	 * keys: a field that is edited after a refusal is cleared to an empty
	 * string rather than deleted from the record, and counting keys left the
	 * form interrupted for the rest of its life from the first keystroke.
	 */
	const Complete = Config.Fields.every((Field) => {
		if (!Field.required) return true;

		const Value = Values[Field.id];

		if (Field.type === "checkbox") return Value === "true";

		if (Field.type === "checkboxes")
			return Array.isArray(Value) && Value.length > 0;

		return typeof Value === "string" && Value.trim() !== "";
	});

	const HasErrors = Object.values(Errors).some(
		(Message) => typeof Message === "string" && Message !== "",
	);

	const FormState = HasErrors
		? "INTERRUPTED"
		: Complete
			? "READY"
			: "PREPARING";

	/** The interrupted fields, in the order the form prints them. */
	const Interrupted = Config.Fields.filter((Field) => Errors[Field.id]);

	/** The primary action is armed only when the request is fileable. */
	const Armed = FormState === "READY";

	return (
		<div className="contact-form">
			<div className="contact-form__inner">
				{/* The request's own opening: the pair reference and the form's
				    state as chips, then the page's only `h1` - the request
				    title, at the mono label scale rather than the display
				    scale; then its sentence; then the address it is sent to.
				    The code, the statutory basis and the window are not here:
				    they are the route's facts and the page's record head
				    prints them once, above this form. */}
				<div className="contact-form__open">
					<div className="contact-form__meta">
						<span
							className="contact-form__pair"
							title="Pair reference - income code + instance ID. Quote this in all replies."
						>
							{Reference}
						</span>
						<span
							className="contact-form__state"
							data-state={FormState}
							role="status"
						>
							{FormState}
						</span>
					</div>

					<h1 className="contact-form__title">{Config.Title}</h1>

					<p className="contact-form__standfirst">
						{Config.Subtitle}
					</p>

					<p className="contact-form__handler">
						Sends to:{" "}
						<span className="contact-form__handler-value">
							{Config.To}
						</span>
					</p>
				</div>

				{/* Form - the field block, on the form's one Jelly surface */}
				<jelly-card style={Surface}>
					{/*
					 * The interruption receipt: what was refused, how many
					 * fields, and which ones.
					 *
					 * It heads the field block because it describes the fields
					 * - and because the refusal moves the cursor to the first
					 * field that needs a value, so the receipt is above the
					 * field the reader lands on. A receipt printed under the
					 * actions would appear where the reader pressed, and then
					 * the jump would leave it below the fold - an artifact
					 * nobody reads.
					 *
					 * The artifact itself is `UI/FormSummary`: the words, the
					 * count, the ink and the focus behaviour live in the block,
					 * and the block also carries the next step.
					 */}
					<FormSummary
						Rows={Interrupted.map((Field) => ({
							Id: Field.id,
							Field: Field.label,
							Message: Errors[Field.id] ?? "",
						}))}
						OnSelect={Focus}
						Note="Fill the fields above and the primary action arms itself. Nothing has been sent yet."
					/>

					<div className="contact-form__fields">
						{Config.Fields.map((Field) => {
							const Value = Values[Field.id];

							const Error = Errors[Field.id];

							/**
							 * The hint and the error, in that order, as one id
							 * list: a control that carries a sentence must point
							 * at it, or the sentence is only a colour.
							 */
							const DescribedBy = [
								Field.hint ? `${Field.id}-hint` : null,
								Error ? `${Field.id}-error` : null,
							]
								.filter(Boolean)
								.join(" ");

							if (Field.type === "checkbox") {
								/*
								 * ONE CONSENT, AS ONE ROW.
								 *
								 * A consent is not a field with a frame: it is
								 * a mark and the sentence the reader agrees to,
								 * so the row is `UI/FieldChoice`'s and the
								 * required marker is the family's. The input
								 * stays this form's - native, so the browser
								 * keeps its own checkbox behaviour - and it
								 * keeps its `aria-invalid` and its described-by
								 * list, which is what makes the refusal a
								 * sentence the control points at rather than a
								 * colour beside it.
								 */
								return (
									<div
										key={Field.id}
										className="contact-form__field"
									>
										<FieldChoice
											ID={Field.id}
											Label={Field.label}
											Required={Field.required}
											Note={Field.hint}
											NoteID={
												Field.hint
													? `${Field.id}-hint`
													: undefined
											}
										>
											<input
												id={Field.id}
												type="checkbox"
												checked={Value === "true"}
												aria-invalid={
													Error ? true : undefined
												}
												aria-describedby={
													DescribedBy || undefined
												}
												onChange={(E) =>
													HandleChange(
														Field.id,
														E.target.checked
															? "true"
															: "false",
													)
												}
											/>
										</FieldChoice>

										{Error && (
											<p
												className="contact-form__error"
												id={`${Field.id}-error`}
											>
												{Error}
											</p>
										)}
									</div>
								);
							}

							if (Field.type === "checkboxes") {
								const Selected = (Value as string[]) || [];

								const Options = Field.options || [];

								/*
								 * A GROUP IS ONE FIELD, AND `FieldSet` IS ITS ONE
								 * OWNER.
								 *
								 * This arm used to print its own label, its own
								 * `role="group"`, its own `aria-invalid` and
								 * `aria-describedby`, and its own refusal - the
								 * same four parts `UI/FieldSet` owns, wired by
								 * hand and one edit away from disagreeing with
								 * the group on another route. `FieldSet` prints
								 * the legend as the group's name, the figure a
								 * set can derive (`N OF M SELECTED`), the hint,
								 * the refusal and the described-by list, and it
								 * keeps the native group semantics: a group
								 * named by its legend, which is what a
								 * `<fieldset>` and its `<legend>` mean to a
								 * screen reader.
								 *
								 * The OPTIONS are this form's values: the
								 * `HandleCheckboxGroup` controller, the checked
								 * state and the request schema do not move. Only
								 * the row is the family's now - the mark, the
								 * sentence and the required marker - and each
								 * option's id is the field's own id plus the
								 * option's authored word (`Function/Identity/
								 * Instance.ts`), so two options of one field can
								 * never publish the same address.
								 */
								return (
									<FieldSet
										key={Field.id}
										Legend={Field.label}
										Count={{
											Selected: Selected.length,
											Total: Options.length,
										}}
										Hint={Field.hint}
										Error={Error}
										Required={Field.required}
										ClassName="contact-form__field"
									>
										<div className="contact-form__options">
											{Options.map((Opt) => {
												const OptionID = InstanceID(
													Field.id,
													Opt,
												);

												return (
													<FieldChoice
														key={Opt}
														ID={OptionID}
														Label={Opt}
													>
														<input
															id={OptionID}
															type="checkbox"
															checked={Selected.includes(
																Opt,
															)}
															onChange={() =>
																HandleCheckboxGroup(
																	Field.id,
																	Opt,
																)
															}
														/>
													</FieldChoice>
												);
											})}
										</div>
									</FieldSet>
								);
							}

							if (Field.type === "select") {
								/*
								 * ONE CONTROL, ONE FIELD. A `<select>` is a
								 * single value, so it is `Field`'s shape - the
								 * name before the control, the hint and the
								 * refusal together, and the ids printed on the
								 * control itself.
								 *
								 * It stays a NATIVE `<select>` on purpose.
								 * `UI/Select` is the site's slip-backed select,
								 * and its own header warns that Radix wraps it
								 * in a scroll lock that resets the window to the
								 * top when it opens - correct for a control
								 * opened from a fixed bar, wrong for a field
								 * halfway down a request form. The native
								 * control also keeps the platform's picker on a
								 * phone and its autofill on a desktop, which is
								 * the behaviour this route must not lose. Inside
								 * a `Field` the box is the field's
								 * (`_Input.scss`'s `$FieldControl` names a bare
								 * `select`), so the family's surface is the one
								 * that paints it.
								 *
								 * The schema, the options, the placeholder row
								 * and `HandleChange` stay exactly as they were.
								 */
								return (
									<FieldFrame
										key={Field.id}
										Id={Field.id}
										Label={Field.label}
										Hint={Field.hint}
										Error={Error}
										Required={Field.required}
										ClassName="contact-form__field"
									>
										<select
											value={(Value as string) || ""}
											onChange={(E) =>
												HandleChange(
													Field.id,
													E.target.value,
												)
											}
										>
											<option value="">Select...</option>
											{(Field.options || []).map(
												(Opt) => (
													<option
														key={Opt}
														value={Opt}
													>
														{Opt}
													</option>
												),
											)}
										</select>
									</FieldFrame>
								);
							}

							if (Field.type === "textarea") {
								/*
								 * THE FIELD FRAME, NOT A FOURTH COPY OF IT.
								 *
								 * This arm used to print its own label, hint,
								 * refusal and described-by list - the same four
								 * parts `UI/Field` owns, wired by hand and one
								 * edit away from disagreeing with the field on
								 * the sign-in route. The request schema, the
								 * values, the handlers and the mailto/receipt
								 * path are untouched.
								 */
								return (
									<FieldFrame
										key={Field.id}
										Id={Field.id}
										Label={Field.label}
										Hint={Field.hint}
										Error={Error}
										Required={Field.required}
										ClassName="contact-form__field"
									>
										<textarea
											rows={4}
											placeholder={Field.placeholder}
											value={(Value as string) || ""}
											onChange={(E) =>
												HandleChange(
													Field.id,
													E.target.value,
												)
											}
										/>
									</FieldFrame>
								);
							}

							// text / email
							return (
								<FieldFrame
									key={Field.id}
									Id={Field.id}
									Label={Field.label}
									Hint={Field.hint}
									Error={Error}
									Required={Field.required}
									ClassName="contact-form__field"
								>
									<input
										type={Field.type}
										placeholder={Field.placeholder}
										value={(Value as string) || ""}
										onChange={(E) =>
											HandleChange(
												Field.id,
												E.target.value,
											)
										}
									/>
								</FieldFrame>
							);
						})}
					</div>
				</jelly-card>

				{/* Three action options, arranged by the site's one rail */}
				<ActionRail
					layout="stack"
					space="none"
					label="How would you like to send this?"
				>
					{/* Option A - Email client. The one expressive element: this is
					    the action the form exists for. */}
					<Action
						Mark={<Mail aria-hidden="true" />}
						Title="Open in email client"
						Note="Opens your default mail app with the form pre-filled as plain text - ready to review and send."
						Href={MailtoHref}
						OnAction={HandlePrimary}
						Unavailable={!Armed}
						Tier="primary"
						Destructive={Config.Destructive}
					/>

					{/* Option B - Copy text */}
					<Action
						Mark={<Copy aria-hidden="true" />}
						Title={
							CopyState === "copied"
								? "Copied to clipboard"
								: "Copy request text"
						}
						Note={
							<>
								Copies a formatted plain-text version with pair
								reference{" "}
								<span className="contact-form__mono">
									{Reference}
								</span>{" "}
								- paste into any email, ticket, or chat.
							</>
						}
						OnAction={HandleCopy}
						/*
						 * A refused permission is not a failure that clears: the
						 * browser will refuse the next press too. The row states
						 * that, and the receipt says why and what to do instead -
						 * a control that kept offering a retry that cannot work
						 * would be the one thing `UI/Copy` refuses to draw.
						 * `error` is NOT refused here: there the retry is real.
						 */
						Unavailable={CopyState === "denied"}
					/>

					{/* Option C - Conversation (GitHub / external) */}
					{Config.ConversationHref && (
						<Action
							Mark={<MessageSquare aria-hidden="true" />}
							Title="Open a conversation"
							Note="Start a public or private thread - good for questions that benefit from community input."
							Href={Config.ConversationHref}
							External
						/>
					)}
				</ActionRail>

				{/*
				 * The hand-off receipt, above the clipboard's: the primary
				 * action's outcome is the first thing under the actions,
				 * and it states the distinction this page must not blur -
				 * a mail client that opened is not a request that was
				 * sent. The clipboard's receipt follows, because a reader
				 * who copied after handing off asked a second question.
				 */}
				<Handoff
					State={HandedOff ? "handed" : "idle"}
					Reference={Reference}
				/>

				{/*
				 * The receipt: what the clipboard did, and the reference it was
				 * filed under. A state, not a toast - it stays until the reader
				 * edits the form, and it names the pair reference the note below
				 * then explains. `role="status"` so it is announced once.
				 */}
				<Receipt State={CopyState} Reference={Reference} />

				{/*
				 * The operation's close. A request route is one of fourteen,
				 * and a reader whose request this is not should not have to
				 * use the breadcrumb to find the others: one line, one
				 * destination, after the receipts and before the explainer
				 * that says what the pair reference is for. It is a line and
				 * not a navigation block - the page already has its trail and
				 * its record column, and a third list of routes would be a
				 * second navigation.
				 */}
				<p className="contact-form__onward">
					<span className="contact-form__onward-key">
						NOT THIS REQUEST?
					</span>{" "}
					<a className="contact-form__onward-link" href="/Contact">
						/CONTACT
					</a>{" "}
					<span className="contact-form__onward-note">
						lists every route and the window it answers in.
					</span>
				</p>

				{/* Pair reference explanation */}
				<div className="contact-form__note">
					<span className="contact-form__mono contact-form__mono--strong">
						{Reference}
					</span>{" "}
					is your unique pair reference for this submission -{" "}
					<span className="contact-form__mono">{Config.Code}</span>{" "}
					identifies the request type,{" "}
					<span className="contact-form__mono">{PairId}</span> is the
					instance ID. Quote{" "}
					<span className="contact-form__mono contact-form__mono--strong">
						{Reference}
					</span>{" "}
					in any reply so our team can locate and track your request
					immediately without searching by email address.
				</div>
			</div>
		</div>
	);
};

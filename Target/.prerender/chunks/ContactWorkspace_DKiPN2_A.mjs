import { E as addAttribute, S as maybeRenderHead, d as renderComponent, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { useAuth0 } from "@auth0/auth0-react";
import { Copy, Mail, MessageSquare } from "lucide-react";
import { useState } from "react";
import { t as Refusal } from "./Refusal_CxpEQoop.mjs";
import { c as BuildMailtoHref, l as GeneratePairId, s as BuildEmailBody, u as Requests } from "./Purpose_BErR6CQZ.mjs";
import { t as InstanceID } from "./Instance_Dccbgpbg.mjs";
import { n as TenantConfigured, t as Auth0Provider_default } from "./Auth0Provider_NMyMfdPx.mjs";
import { n as ProviderOf } from "./Provider_Dhztq0mU.mjs";
import { E as CopyCopy, Kt as createAstro, Ot as RegisterOf, T as useCopyReceipt, Wt as cn, Z as $$RecordLedger, it as Row } from "./Base_CTcmA8IC.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { t as ActionRail } from "./ActionRail_B6WHvhtT.mjs";
import { n as FieldChoice, r as FieldSet, t as Field } from "./Field_CuoEKEcP.mjs";
import { t as $$RecordAside } from "./RecordAside_CgpKsf7n.mjs";
import { t as $$RecordMargin } from "./RecordMargin_BndHVMPA.mjs";
import { t as $$SurfaceStatusLine } from "./SurfaceStatusLine_DGbvjqLY.mjs";
import { t as $$Split } from "./Split_d7YIqZqf.mjs";
// Source/Component/Contact/Form/Action.tsx
var Action = ({ Mark, Title, Note, Href, OnAction, Unavailable = false, Tier = "plain", Destructive = false, External = false }) => {
	const Classes = cn("contact-form__action", Tier === "primary" ? "emphasis-expressive" : "contact-form__action--plain", Destructive && "contact-form__action--destructive");
	const Content = /* @__PURE__ */ jsxs(Fragment$1, { children: [Mark, /* @__PURE__ */ jsxs("span", {
		className: "contact-form__action-text",
		children: [/* @__PURE__ */ jsx("span", {
			className: "contact-form__action-title",
			children: Title
		}), /* @__PURE__ */ jsx("span", {
			className: "contact-form__action-note",
			children: Note
		})]
	})] });
	return Href && !Unavailable ? /* @__PURE__ */ jsx("a", {
		href: Href,
		className: Classes,
		onClick: OnAction,
		...External ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		children: Content
	}) : /* @__PURE__ */ jsx("button", {
		type: "button",
		className: Classes,
		onClick: OnAction,
		...Unavailable ? { "aria-disabled": true } : {},
		children: Content
	});
};
Action.displayName = "Action";
// Source/Component/Contact/Form/ReceiptRow.tsx
var ReceiptRow = ({ State, Mark, Word, Subject, Note }) => /* @__PURE__ */ jsxs("p", {
	className: "contact-form__receipt",
	"data-state": State,
	role: "status",
	children: [
		/* @__PURE__ */ jsx("span", {
			className: "contact-form__receipt-mark",
			"aria-hidden": "true",
			children: Mark
		}),
		/* @__PURE__ */ jsx("span", {
			className: "contact-form__receipt-word",
			children: Word
		}),
		Subject ? /* @__PURE__ */ jsx("span", {
			className: "contact-form__receipt-ref",
			children: Subject
		}) : null,
		Note ? /* @__PURE__ */ jsx("span", {
			className: "contact-form__receipt-note",
			children: Note
		}) : null
	]
});
ReceiptRow.displayName = "ReceiptRow";
// Source/Component/Contact/Form/Handoff.tsx
/** The next step, and the recovery when the hand-off did not land. */
var Note = "The mail app opened with this request in it. The desk receives it only when you press Send there - this page cannot see whether you did. If no mail app opened, copy the request below and send it from any client.";
var Handoff = ({ State, Reference }) => State === "idle" ? null : /* @__PURE__ */ jsx(ReceiptRow, {
	State,
	Mark: "→",
	Word: "NOT SENT",
	Subject: Reference,
	Note
});
Handoff.displayName = "Handoff";
// Source/Component/Contact/Form/Receipt.tsx
/**
* The next step for each state.
*
* The failure arms say what to do instead, not merely that something failed -
* the reason alone leaves the reader with a dead end, which is the one thing a
* refusal must never do.
*/
var Notes = {
	idle: "",
	copied: "Paste it into any mail or ticket.",
	denied: "The browser refused the clipboard - select the request text above and copy it by hand. The email action does not use it.",
	error: "The write failed; press the copy action again.",
	empty: "Nothing to copy yet - fill the required fields first."
};
var Receipt = ({ State, Reference }) => {
	const Words = CopyCopy[State];
	return State === "idle" ? null : /* @__PURE__ */ jsx(ReceiptRow, {
		State,
		Mark: Words.Mark,
		Word: Words.Label,
		Subject: State === "copied" ? Reference : Words.Meta || void 0,
		Note: Notes[State]
	});
};
Receipt.displayName = "Receipt";
// Source/Component/UI/FormSummary.tsx
var FormSummary = ({ Rows, State = "INTERRUPTED", OnSelect, Note, Id, ClassName }) => {
	if (Rows.length === 0) return null;
	const Count = Rows.length;
	const Word = Count === 1 ? "FIELD" : "FIELDS";
	return /* @__PURE__ */ jsxs("div", {
		className: cn("FormSummary", ClassName),
		id: Id,
		role: "alert",
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "FormSummary__Head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "FormSummary__Mark",
					children: State
				}), /* @__PURE__ */ jsxs("span", {
					className: "FormSummary__Count",
					children: [
						Count,
						" ",
						Word
					]
				})]
			}),
			/* @__PURE__ */ jsx("ul", {
				className: "FormSummary__List",
				children: Rows.map((Row) => /* @__PURE__ */ jsx("li", {
					className: "FormSummary__Row",
					children: OnSelect ? /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "FormSummary__Link",
						onClick: () => OnSelect(Row.Id),
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "FormSummary__Field",
								children: Row.Field
							}),
							" ",
							Row.Message
						]
					}) : /* @__PURE__ */ jsxs("p", {
						className: "FormSummary__Link",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "FormSummary__Field",
								children: Row.Field
							}),
							" ",
							Row.Message
						]
					})
				}, Row.Id))
			}),
			Note ? /* @__PURE__ */ jsxs("p", {
				className: "FormSummary__Note",
				children: [/* @__PURE__ */ jsx("span", {
					className: "MarkRelation",
					"aria-hidden": "true"
				}), Note]
			}) : null
		]
	});
};
FormSummary.displayName = "FormSummary";
// Source/Component/Dynamic/DynamicContactForm.tsx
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
var AuthenticatedContactForm = ({ Config }) => {
	const { user: User } = useAuth0();
	return /* @__PURE__ */ jsx(ContactFormInner, {
		Config,
		User
	});
};
var DynamicContactForm_default = ({ Config, Domain, ClientIdentifier }) => /* @__PURE__ */ jsx(Auth0Provider_default, {
	Children: TenantConfigured(Domain, ClientIdentifier) ? /* @__PURE__ */ jsx(AuthenticatedContactForm, { Config }) : /* @__PURE__ */ jsx(ContactFormInner, { Config }),
	...Domain ? { Domain } : {},
	...ClientIdentifier ? { ClientIdentifier } : {}
});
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
var Surface = {
	"--jelly-fill": "var(--Card)",
	"--jelly-radius": "0",
	"--jelly-card-font-size": "inherit",
	"--jelly-card-padding-block": "var(--space-group)",
	"--jelly-card-padding-inline": "var(--space-group)"
};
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
var ContactFormInner = ({ Config, User }) => {
	const Year = (/* @__PURE__ */ new Date()).getFullYear();
	const InitialValues = () => {
		const V = {};
		for (const Field of Config.Fields) if (Field.prefill === "name") V[Field.id] = User?.name || User?.nickname || "";
		else if (Field.prefill === "email") V[Field.id] = User?.email || "";
		else if (Field.prefill === "sub") V[Field.id] = User?.sub || "";
		else if (Field.prefill === "provider") V[Field.id] = ProviderOf(User?.sub)?.Label ?? "Email / Password";
		else if (Field.type === "checkboxes") V[Field.id] = [];
		else V[Field.id] = "";
		return V;
	};
	const [PairId] = useState(GeneratePairId);
	const [Values, SetValues] = useState(InitialValues);
	const [Errors, SetErrors] = useState({});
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
	const [HandedOff, SetHandedOff] = useState(false);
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
	const { State: CopyState, Copy: WriteCopy, Reset: ResetCopy } = useCopyReceipt(() => ({
		Text: `To: ${Config.To}\nSubject: ${Subject}\n\n${BuildEmailBody(Config, Values, Year, PairId)}`,
		Meta: Reference
	}), { Hold: null });
	const HandleChange = (Id, Value) => {
		SetValues((Prev) => ({
			...Prev,
			[Id]: Value
		}));
		SetErrors((Prev) => ({
			...Prev,
			[Id]: ""
		}));
		ResetCopy();
		SetHandedOff(false);
	};
	const HandleCheckboxGroup = (Id, Option) => {
		const Current = Values[Id] || [];
		const Next = Current.includes(Option) ? Current.filter((V) => V !== Option) : [...Current, Option];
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
	const ComputeErrors = () => {
		const NewErrors = {};
		for (const Field of Config.Fields) {
			if (!Field.required) continue;
			const Value = Values[Field.id];
			if (Field.type === "checkbox" && Value !== "true") NewErrors[Field.id] = Refusal.Confirmation;
			else if (Field.type === "checkboxes" && Value.length === 0) NewErrors[Field.id] = Refusal.Selection;
			else if (Field.type !== "checkbox" && Field.type !== "checkboxes" && (!Value || Value.trim() === "")) NewErrors[Field.id] = Refusal.Required;
		}
		return NewErrors;
	};
	/** Commit an interruption, and say whether the form is fileable. */
	const ApplyErrors = (Next) => {
		SetErrors(Next);
		return Object.keys(Next).length === 0;
	};
	/** Put the cursor where the fix is. The controls all carry their field's id. */
	const Focus = (Id) => {
		const Control = document.getElementById(Id);
		if (!Control) return;
		Control.focus({ preventScroll: true });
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
	const HandlePrimary = (Event) => {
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
	const HandleCopy = () => {
		const Next = ComputeErrors();
		if (!ApplyErrors(Next)) {
			const First = Config.Fields.find((Field) => Next[Field.id]);
			if (First) Focus(First.id);
			return;
		}
		WriteCopy();
	};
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
		if (Field.type === "checkboxes") return Array.isArray(Value) && Value.length > 0;
		return typeof Value === "string" && Value.trim() !== "";
	});
	const FormState = Object.values(Errors).some((Message) => typeof Message === "string" && Message !== "") ? "INTERRUPTED" : Complete ? "READY" : "PREPARING";
	/** The interrupted fields, in the order the form prints them. */
	const Interrupted = Config.Fields.filter((Field) => Errors[Field.id]);
	/** The primary action is armed only when the request is fileable. */
	const Armed = FormState === "READY";
	return /* @__PURE__ */ jsx("div", {
		className: "contact-form",
		children: /* @__PURE__ */ jsxs("div", {
			className: "contact-form__inner",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "contact-form__open",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "contact-form__meta",
							children: [/* @__PURE__ */ jsx("span", {
								className: "contact-form__pair",
								title: "Pair reference - income code + instance ID. Quote this in all replies.",
								children: Reference
							}), /* @__PURE__ */ jsx("span", {
								className: "contact-form__state",
								"data-state": FormState,
								role: "status",
								children: FormState
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "contact-form__title",
							children: Config.Title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "contact-form__standfirst",
							children: Config.Subtitle
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "contact-form__handler",
							children: [
								"Sends to:",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "contact-form__handler-value",
									children: Config.To
								})
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("jelly-card", {
					style: Surface,
					children: [/* @__PURE__ */ jsx(FormSummary, {
						Rows: Interrupted.map((Field) => ({
							Id: Field.id,
							Field: Field.label,
							Message: Errors[Field.id] ?? ""
						})),
						OnSelect: Focus,
						Note: "Fill the fields above and the primary action arms itself. Nothing has been sent yet."
					}), /* @__PURE__ */ jsx("div", {
						className: "contact-form__fields",
						children: Config.Fields.map((Field$1) => {
							const Value = Values[Field$1.id];
							const Error = Errors[Field$1.id];
							/**
							* The hint and the error, in that order, as one id
							* list: a control that carries a sentence must point
							* at it, or the sentence is only a colour.
							*/
							const DescribedBy = [Field$1.hint ? `${Field$1.id}-hint` : null, Error ? `${Field$1.id}-error` : null].filter(Boolean).join(" ");
							if (Field$1.type === "checkbox") return /* @__PURE__ */ jsxs("div", {
								className: "contact-form__field",
								children: [/* @__PURE__ */ jsx(FieldChoice, {
									ID: Field$1.id,
									Label: Field$1.label,
									Required: Field$1.required,
									Note: Field$1.hint,
									NoteID: Field$1.hint ? `${Field$1.id}-hint` : void 0,
									children: /* @__PURE__ */ jsx("input", {
										id: Field$1.id,
										type: "checkbox",
										checked: Value === "true",
										"aria-invalid": Error ? true : void 0,
										"aria-describedby": DescribedBy || void 0,
										onChange: (E) => HandleChange(Field$1.id, E.target.checked ? "true" : "false")
									})
								}), Error && /* @__PURE__ */ jsx("p", {
									className: "contact-form__error",
									id: `${Field$1.id}-error`,
									children: Error
								})]
							}, Field$1.id);
							if (Field$1.type === "checkboxes") {
								const Selected = Value || [];
								const Options = Field$1.options || [];
								return /* @__PURE__ */ jsx(FieldSet, {
									Legend: Field$1.label,
									Count: {
										Selected: Selected.length,
										Total: Options.length
									},
									Hint: Field$1.hint,
									Error,
									Required: Field$1.required,
									ClassName: "contact-form__field",
									children: /* @__PURE__ */ jsx("div", {
										className: "contact-form__options",
										children: Options.map((Opt) => {
											const OptionID = InstanceID(Field$1.id, Opt);
											return /* @__PURE__ */ jsx(FieldChoice, {
												ID: OptionID,
												Label: Opt,
												children: /* @__PURE__ */ jsx("input", {
													id: OptionID,
													type: "checkbox",
													checked: Selected.includes(Opt),
													onChange: () => HandleCheckboxGroup(Field$1.id, Opt)
												})
											}, Opt);
										})
									})
								}, Field$1.id);
							}
							if (Field$1.type === "select") return /* @__PURE__ */ jsx(Field, {
								Id: Field$1.id,
								Label: Field$1.label,
								Hint: Field$1.hint,
								Error,
								Required: Field$1.required,
								ClassName: "contact-form__field",
								children: /* @__PURE__ */ jsxs("select", {
									value: Value || "",
									onChange: (E) => HandleChange(Field$1.id, E.target.value),
									children: [/* @__PURE__ */ jsx("option", {
										value: "",
										children: "Select..."
									}), (Field$1.options || []).map((Opt) => /* @__PURE__ */ jsx("option", {
										value: Opt,
										children: Opt
									}, Opt))]
								})
							}, Field$1.id);
							if (Field$1.type === "textarea") return /* @__PURE__ */ jsx(Field, {
								Id: Field$1.id,
								Label: Field$1.label,
								Hint: Field$1.hint,
								Error,
								Required: Field$1.required,
								ClassName: "contact-form__field",
								children: /* @__PURE__ */ jsx("textarea", {
									rows: 4,
									placeholder: Field$1.placeholder,
									value: Value || "",
									onChange: (E) => HandleChange(Field$1.id, E.target.value)
								})
							}, Field$1.id);
							return /* @__PURE__ */ jsx(Field, {
								Id: Field$1.id,
								Label: Field$1.label,
								Hint: Field$1.hint,
								Error,
								Required: Field$1.required,
								ClassName: "contact-form__field",
								children: /* @__PURE__ */ jsx("input", {
									type: Field$1.type,
									placeholder: Field$1.placeholder,
									value: Value || "",
									onChange: (E) => HandleChange(Field$1.id, E.target.value)
								})
							}, Field$1.id);
						})
					})]
				}),
				/* @__PURE__ */ jsxs(ActionRail, {
					layout: "stack",
					space: "none",
					label: "How would you like to send this?",
					children: [
						/* @__PURE__ */ jsx(Action, {
							Mark: /* @__PURE__ */ jsx(Mail, { "aria-hidden": "true" }),
							Title: "Open in email client",
							Note: "Opens your default mail app with the form pre-filled as plain text - ready to review and send.",
							Href: MailtoHref,
							OnAction: HandlePrimary,
							Unavailable: !Armed,
							Tier: "primary",
							Destructive: Config.Destructive
						}),
						/* @__PURE__ */ jsx(Action, {
							Mark: /* @__PURE__ */ jsx(Copy, { "aria-hidden": "true" }),
							Title: CopyState === "copied" ? "Copied to clipboard" : "Copy request text",
							Note: /* @__PURE__ */ jsxs(Fragment$1, { children: [
								"Copies a formatted plain-text version with pair reference",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "contact-form__mono",
									children: Reference
								}),
								" ",
								"- paste into any email, ticket, or chat."
							] }),
							OnAction: HandleCopy,
							Unavailable: CopyState === "denied"
						}),
						Config.ConversationHref && /* @__PURE__ */ jsx(Action, {
							Mark: /* @__PURE__ */ jsx(MessageSquare, { "aria-hidden": "true" }),
							Title: "Open a conversation",
							Note: "Start a public or private thread - good for questions that benefit from community input.",
							Href: Config.ConversationHref,
							External: true
						})
					]
				}),
				/* @__PURE__ */ jsx(Handoff, {
					State: HandedOff ? "handed" : "idle",
					Reference
				}),
				/* @__PURE__ */ jsx(Receipt, {
					State: CopyState,
					Reference
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "contact-form__onward",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "contact-form__onward-key",
							children: "NOT THIS REQUEST?"
						}),
						" ",
						/* @__PURE__ */ jsx("a", {
							className: "contact-form__onward-link",
							href: "/Contact",
							children: "/CONTACT"
						}),
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "contact-form__onward-note",
							children: "lists every route and the window it answers in."
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "contact-form__note",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "contact-form__mono contact-form__mono--strong",
							children: Reference
						}),
						" ",
						"is your unique pair reference for this submission -",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "contact-form__mono",
							children: Config.Code
						}),
						" ",
						"identifies the request type,",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "contact-form__mono",
							children: PairId
						}),
						" is the instance ID. Quote",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "contact-form__mono contact-form__mono--strong",
							children: Reference
						}),
						" ",
						"in any reply so our team can locate and track your request immediately without searching by email address."
					]
				})
			]
		})
	});
};
// Source/Component/Contact/RequestContext.astro
createAstro("https://editor.land");
var $$RequestContext = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RequestContext;
	const { code, state = "rest", class: Class } = Astro.props;
	const Config = Requests[code];
	const Record = [{
		key: "MAILBOX:",
		value: Config.To,
		code: true
	}, {
		key: "PROCESS:",
		value: "/CONTACT",
		links: [{
			text: "/CONTACT",
			href: "/Contact#ContactProcessHeading"
		}],
		note: "The desk's four steps, stated once."
	}];
	const Note = {
		REACH: {
			index: "NOTE_01",
			label: "THE COPY",
			body: "This is the export route: the copy is structured and machine-readable.",
			source: "Source/Library/Contact/Request.ts"
		},
		ERASE: {
			index: "NOTE_01",
			label: "THE REMOVAL",
			body: "This is the erasure route: it removes the record it can identify and answers with what was removed.",
			source: "Source/Library/Contact/Request.ts"
		}
	}[Config.Code];
	const Aside = {
		index: "ASIDE_01",
		label: "WHAT THIS ROUTE DOES NOT DO",
		line: "One route, one request.",
		rows: [
			...Config.Code === "ERASE" ? [] : [{
				key: "DELETE:",
				value: "Not this route. Erasure is /CONTACT/ERASE, which answers in its own window."
			}],
			...Config.Code === "REACH" ? [] : [{
				key: "EXPORT:",
				value: "Not this route. A copy of your data is /CONTACT/REACH."
			}],
			{
				key: "URGENT:",
				value: "UNAVAILABLE - the desk has no priority channel. The window is the commitment, and it is printed above."
			}
		],
		source: "Source/Library/Contact/Request.ts"
	};
	const State = state === "interrupted" ? [Row("STATUS", "INTERRUPTED")] : [];
	const Declarations = state === "interrupted" ? [
		{
			key: "ROUTE",
			value: `/CONTACT/${Config.Code}`
		},
		{
			key: "MAILBOX",
			value: Config.To
		},
		{
			key: "SLA",
			value: `${Config.ResponseDays} DAYS`
		}
	] : [];
	return renderTemplate`${maybeRenderHead($$result)}<aside${addAttribute(["contact-shell__record", Class], "class:list")} aria-label="Request record">
	${State.length || Declarations.length ? renderTemplate`${renderComponent($$result, "SurfaceStatusLine", $$SurfaceStatusLine, {
		"states": State,
		"declarations": Declarations,
		"class": "contact-shell__status"
	})}` : null}

	${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Record,
		"register": RegisterOf("REQUEST", Record),
		"pinned": true
	})}

	${Note ? renderTemplate`${renderComponent($$result, "RecordMargin", $$RecordMargin, { "note": Note })}` : null}

	${renderComponent($$result, "RecordAside", $$RecordAside, { "aside": Aside })}
</aside>`;
}, "/Source/Component/Contact/RequestContext.astro", void 0);
// Source/Component/Contact/ContactWorkspace.astro
createAstro("https://editor.land");
var $$ContactWorkspace = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ContactWorkspace;
	const { code, state = "rest", layout, class: Class } = Astro.props;
	const Config = Requests[code];
	const Layout = layout ?? Config.Layout;
	const Order = Layout === "context-leading" ? "leading" : "trailing";
	const SplitLayout = Layout === "stack" ? "stack" : "split";
	const { Auth0Domain, Auth0ClientIdentifier } = await import("./Auth_BFOizXBP.mjs");
	const OwnForm = Astro.slots.has("form");
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["contact-shell", Class], "class:list")}>
	${renderComponent($$result, "Split", $$Split, {
		"ratio": "4/8",
		"threshold": "page",
		"order": Order,
		"layout": SplitLayout
	}, {
		"leading": ($$result) => renderTemplate`${renderComponent($$result, "RequestContext", $$RequestContext, {
			"slot": "leading",
			"code": code,
			"state": state
		})}`,
		"trailing": ($$result) => renderTemplate`<div class="contact-shell__form">
			${OwnForm ? renderTemplate`${renderSlot($$result, $$slots["form"])}` : renderTemplate`${renderComponent($$result, "DynamicContactForm", DynamicContactForm_default, {
			"client:load": true,
			"Config": Config,
			"Domain": Auth0Domain,
			"ClientIdentifier": Auth0ClientIdentifier,
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Dynamic/DynamicContactForm.tsx",
			"client:component-export": "default"
		})}`}
		</div>`
	})}
</div>`;
}, "/Source/Component/Contact/ContactWorkspace.astro", void 0);
export { FormSummary as n, $$ContactWorkspace as t };

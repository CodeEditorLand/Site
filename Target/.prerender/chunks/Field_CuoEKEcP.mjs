import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { Wt as cn } from "./Base_CTcmA8IC.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// Source/Component/UI/Field.tsx
/**
* The figure the counter counts.
*
* The control's declared value first, then the caller's `Value`. A slider's
* value is an array, so a one-element array is unwrapped rather than ignored -
* the alternative is a slider that counts its own thumb as nothing.
*
* `Measure` decides what the figure means: `length` counts the characters of the
* value (a text field against its limit), `value` counts the value itself (a
* slider against its maximum). A number counts its own digits in `length` mode,
* because a number in a text field is still typed as characters.
*/
var CountedFigure = (Child, Value, Measure) => {
	const Declared = React.isValidElement(Child) ? Child.props : void 0;
	const Raw = Declared?.value ?? Declared?.defaultValue ?? Value;
	const Single = Array.isArray(Raw) ? Raw[0] : Raw;
	if (Measure === "value") {
		const Figure = Number(Single);
		return Number.isFinite(Figure) ? Figure : 0;
	}
	if (typeof Single === "string") return Single.length;
	if (typeof Single === "number") return String(Single).length;
	return 0;
};
/** The block's declared state, resolved in the order a reader would ask. */
var ResolveState = (State) => {
	if (State.Loading) return "loading";
	if (State.Disabled) return "disabled";
	if (State.ReadOnly) return "readonly";
	if (State.Error) return "invalid";
	if (State.Valid) return "valid";
	if (State.Focus) return "focus";
	return "rest";
};
var Field = ({ Id, Label, Hint, Error, Valid, Partial, Limit, Measure = "length", Value, Required = false, Disabled, ReadOnly, Dense = false, Loading = false, State, Prefix, Suffix, Action, HeadAction, Meta, OnCard = false, ClassName, children: Children }) => {
	const Control = React.isValidElement(Children) ? Children.props : {};
	const IsDisabled = Disabled ?? Boolean(Control.disabled);
	const IsReadOnly = ReadOnly ?? Boolean(Control.readOnly);
	const Declared = ResolveState({
		Loading,
		Disabled: IsDisabled,
		ReadOnly: IsReadOnly,
		Error,
		Valid,
		Focus: State === "focus"
	});
	const Length = CountedFigure(Children, Value, Measure);
	const Over = Limit !== void 0 && Length > Limit;
	const Near = Limit !== void 0 && !Over && Length >= Limit * .9;
	/**
	* The sentences the control points at, in reading order: the hint, then the
	* refusal. A refused field keeps its hint - the refusal is what to fix, and
	* the format is what stops it being fixed wrong - so both ids are printed.
	*/
	const DescribedBy = [Hint ? `${Id}-hint` : null, Error ? `${Id}-error` : null].filter(Boolean).join(" ");
	const Name = Label ? /* @__PURE__ */ jsxs("label", {
		className: "Field__Label",
		htmlFor: Id,
		children: [Label, Required ? /* @__PURE__ */ jsxs("span", {
			className: "Field__Required",
			"aria-hidden": "true",
			children: [" ", "*"]
		}) : null]
	}) : null;
	return /* @__PURE__ */ jsxs("div", {
		className: cn("Field", Dense && "Field--dense", OnCard && "Field--on-card", Action && "Field--row", ClassName),
		"data-state": Declared,
		children: [
			Name || IsReadOnly || Meta || Limit !== void 0 || HeadAction ? /* @__PURE__ */ jsxs("div", {
				className: "Field__Head",
				children: [
					Name,
					IsReadOnly || Meta || Limit !== void 0 ? /* @__PURE__ */ jsxs("p", {
						className: "Field__Meta",
						children: [
							IsReadOnly ? /* @__PURE__ */ jsx("span", { children: "READ-ONLY" }) : null,
							Meta ? /* @__PURE__ */ jsx("span", { children: Meta }) : null,
							Limit !== void 0 ? /* @__PURE__ */ jsxs("span", {
								className: "Field__Counter",
								"data-over": Over || void 0,
								"data-near": Near || void 0,
								children: [
									Length,
									" / ",
									Limit
								]
							}) : null
						]
					}) : null,
					HeadAction ? /* @__PURE__ */ jsx(Slot, {
						className: "Field__HeadAction",
						children: HeadAction
					}) : null
				]
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "Field__Row",
				children: [/* @__PURE__ */ jsx("div", {
					className: "Field__Control",
					children: Loading ? /* @__PURE__ */ jsxs("div", {
						className: "Field__Skeleton",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "Field__SkeletonMark",
								children: "LOADING"
							}),
							/* @__PURE__ */ jsx("span", { className: "Field__Bar" }),
							/* @__PURE__ */ jsx("span", { className: "Field__Bar Field__Bar--short" })
						]
					}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
						Prefix ? /* @__PURE__ */ jsx("span", {
							className: "Field__Addon Field__Addon--prefix",
							children: Prefix
						}) : null,
						/* @__PURE__ */ jsx(Slot, {
							id: Id,
							"aria-invalid": Error ? true : void 0,
							"aria-describedby": DescribedBy || void 0,
							"aria-required": Required || void 0,
							children: Children
						}),
						Suffix ? /* @__PURE__ */ jsx("span", {
							className: "Field__Addon Field__Addon--suffix",
							children: Suffix
						}) : null
					] })
				}), Action ? /* @__PURE__ */ jsx(Slot, {
					className: "Field__Action",
					children: Action
				}) : null]
			}),
			Hint || Error || Valid || Partial ? /* @__PURE__ */ jsxs("div", {
				className: "Field__Foot",
				children: [
					Error ? /* @__PURE__ */ jsx("p", {
						className: "Field__Error",
						id: `${Id}-error`,
						role: "alert",
						children: Error
					}) : null,
					Valid && !Error ? /* @__PURE__ */ jsx("p", {
						className: "Field__Valid",
						children: Valid
					}) : null,
					Partial ? /* @__PURE__ */ jsx("p", {
						className: "Field__Partial",
						children: Partial
					}) : null,
					Hint ? /* @__PURE__ */ jsx("p", {
						className: cn("Field__Hint", Error ? "Field__Hint--after" : void 0),
						id: `${Id}-hint`,
						children: Error ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("span", {
							className: "MarkRelation",
							"aria-hidden": "true"
						}), Hint] }) : Hint
					}) : null
				]
			}) : null
		]
	});
};
Field.displayName = "Field";
/**
* FieldSet - a field whose value is a set.
*
* A group of checkboxes is not twelve fields: it is one field with twelve
* members, one name, one hint and one refusal. It therefore prints the same head,
* the same foot and the same register as a field - and adds the one figure a set
* has that a single value does not: `3 OF 12 SELECTED`, derived from the group's
* own state by the caller, who is the only one that knows it.
*/
var FieldSet = ({ Legend, Count, Hint, Error, Required = false, Disabled = false, Dense = false, Action, OnCard = false, ClassName, children: Children }) => {
	const Id = React.useId();
	const LabelId = `${Id}-legend`;
	const HintId = `${Id}-hint`;
	const ErrorId = `${Id}-error`;
	return /* @__PURE__ */ jsxs("div", {
		className: cn("Field", Dense && "Field--dense", OnCard && "Field--on-card", ClassName),
		"data-state": Disabled ? "disabled" : Error ? "invalid" : "rest",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "Field__Head",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "Field__Label",
					id: LabelId,
					children: [Legend, Required ? /* @__PURE__ */ jsxs("span", {
						className: "Field__Required",
						"aria-hidden": "true",
						children: [" ", "*"]
					}) : null]
				}), /* @__PURE__ */ jsxs("p", {
					className: "Field__Meta",
					children: [Count ? /* @__PURE__ */ jsxs("span", {
						className: "Field__SetCount",
						children: [
							Count.Selected,
							" OF ",
							Count.Total,
							" SELECTED"
						]
					}) : null, Action ? /* @__PURE__ */ jsx("span", { children: Action }) : null]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				role: "group",
				"aria-labelledby": LabelId,
				"aria-required": Required || void 0,
				"aria-invalid": Error ? true : void 0,
				"aria-describedby": [Hint ? HintId : null, Error ? ErrorId : null].filter(Boolean).join(" ") || void 0,
				children: Children
			}),
			Hint || Error ? /* @__PURE__ */ jsxs("div", {
				className: "Field__Foot",
				children: [Error ? /* @__PURE__ */ jsx("p", {
					className: "Field__Error",
					id: ErrorId,
					role: "alert",
					children: Error
				}) : null, Hint ? /* @__PURE__ */ jsx("p", {
					className: cn("Field__Hint", Error ? "Field__Hint--after" : void 0),
					id: HintId,
					children: Error ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("span", {
						className: "MarkRelation",
						"aria-hidden": "true"
					}), Hint] }) : Hint
				}) : null]
			}) : null
		]
	});
};
FieldSet.displayName = "FieldSet";
/**
* FieldChoice - the row a set is made of: `[mark] [sentence (+note)]`.
*
* ─── WHY IT IS NOT A `<label>` ────────────────────────────────────────────
* The row prints the control, then the sentence as a `<label for>` beside it.
* It is not a label wrapped around the control: a label that contains a button
* re-dispatches the click to it, so a consent clicked once is toggled twice -
* the rule `_Input.scss` states for the kit's marks, and the reason a native
* input is drawn the same way here. A `for` is the association the platform has
* always had; it focuses the control, toggles it and names it, and needs no
* second attribute.
*
* ─── WHY IT IS A COMPONENT ────────────────────────────────────────────────
* The stylesheet has owned `.Field__Choice` and its body since the field family
* was built, and the lab typed the markup four times while the one production
* consumer (the contact form) typed its own two arms by hand - a consent row
* and an option row, in classes of its own. One row, one owner: the mark, the
* sentence, the required marker and the note are written once, and a set on any
* route is the same row as a set in the lab.
*
* The row carries no state of its own beyond `disabled`: a choice has no
* `invalid` of its own inside a set - the SET is refused as a set, and its
* refusal is `FieldSet`'s foot.
*/
var FieldChoice = ({ ID, Label, Note, NoteID, Required = false, Disabled = false, ClassName, children: Children }) => /* @__PURE__ */ jsxs("div", {
	className: cn("Field__Choice", ClassName),
	"data-state": Disabled ? "disabled" : void 0,
	children: [Children, /* @__PURE__ */ jsxs("span", {
		className: "Field__ChoiceBody",
		children: [/* @__PURE__ */ jsxs("label", {
			className: "Field__ChoiceLabel",
			htmlFor: ID,
			children: [Label, Required ? /* @__PURE__ */ jsxs("span", {
				className: "Field__Required",
				"aria-hidden": "true",
				children: [" ", "*"]
			}) : null]
		}), Note ? /* @__PURE__ */ jsx("span", {
			className: "Field__ChoiceNote",
			id: NoteID,
			children: Note
		}) : null]
	})]
});
FieldChoice.displayName = "FieldChoice";
export { FieldChoice as n, FieldSet as r, Field as t };

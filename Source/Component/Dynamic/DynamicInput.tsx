import { useId } from "react";

import { Field } from "../UI/Field";

import { Input } from "../UI/Input";

import type Property from "./Interface/Property/Input.js";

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
const DynamicInput = ({ Content, Id: PropertyIdentifier }: Property) => {
	const {
		Label: LabelText,

		Placeholder,

		Type = "text",

		Value,

		DefaultValue,

		Error,

		Disabled = false,

		Required = false,

		HelperText,

		ClassName,

		OnChange,

		AutoComplete,
	} = Content;

	const AutoId = useId();

	const Identifier = PropertyIdentifier || AutoId;

	return (
		<Field
			Id={Identifier}
			Label={LabelText}
			Hint={Error ? undefined : HelperText}
			Error={Error}
			Required={Required}
			Disabled={Disabled}
			ClassName="StaccatoInput"
		>
			<Input
				type={Type}
				placeholder={Placeholder}
				value={Value}
				defaultValue={DefaultValue}
				disabled={Disabled}
				required={Required}
				className={ClassName}
				{...(AutoComplete ? { autoComplete: AutoComplete } : {})}
				onChange={(Event) => {
					OnChange?.(Event.target.value);
				}}
			/>
		</Field>
	);
};

export { DynamicInput };

export default DynamicInput;

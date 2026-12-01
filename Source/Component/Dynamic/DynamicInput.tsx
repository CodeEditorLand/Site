import { useId } from "react";

import { Input } from "../UI/Input";

import { Label } from "../UI/Label";

import type Property from "./Interface/Property/Input.js";

/**
 * Dynamic Input component that accepts content schema
 * Composes Label + Input with proper error/helper text states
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
		...props
	} = Content;

	// useId() generates a stable ID that is identical on server and client,
	// preventing the React #418 hydration mismatch that Math.random() caused.
	const AutoId = useId();

	const Identifier = PropertyIdentifier || AutoId;

	const ErrorIdentifier = `${Identifier}-error`;

	const HelperIdentifier = `${Identifier}-helper`;

	const DescribedBy = Error
		? ErrorIdentifier
		: HelperText
			? HelperIdentifier
			: undefined;

	return (
		<div className="StaccatoInput flex flex-col gap-2">
			<Input
				/*
				 * The caller's own props spread FIRST, so the attributes this
				 * adapter is responsible for - the id, the described-by pair,
				 * the invalid state, the error ink and the change handler -
				 * cannot be silently replaced by a passthrough. A caller that
				 * could override `onChange` here would take the form's only
				 * update path with it.
				 */
				{...props}
				id={Identifier}
				type={Type}
				placeholder={Placeholder}
				value={Value}
				defaultValue={DefaultValue}
				disabled={Disabled}
				required={Required}
				aria-invalid={!!Error}
				aria-describedby={DescribedBy}
				className={Error ? "border-destructive" : ClassName}
				{...(AutoComplete ? { autoComplete: AutoComplete } : {})}
				onChange={(Event) => {
					/*
					 * ONE call. `OnChange` was destructured out of `Content`
					 * above, so `Content.OnChange` is the same function - the
					 * handler used to fire twice per keystroke, which doubled
					 * every write it performed.
					 */
					OnChange?.(Event.target.value);
				}}
			/>
			{LabelText && (
				<Label
					htmlFor={Identifier}

					className="block text-muted-foreground"
				>
					{LabelText}
				</Label>
			)}
			{Error && (
				<p
					id={ErrorIdentifier}

					className="text-destructive"
					role="alert"
				>
					{Error}
				</p>
			)}
			{!Error && HelperText && (
				<p id={HelperIdentifier} className="text-muted-foreground">
					{HelperText}
				</p>
			)}
		</div>
	);
};

export { DynamicInput };

export default DynamicInput;

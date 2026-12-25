import React from "react";
import { Wt as cn } from "./Base_CTcmA8IC.mjs";
import { jsx } from "react/jsx-runtime";
// Source/Component/UI/Input.tsx
var Input = React.forwardRef(({ className, type = "text", ...props }, ref) => {
	return /* @__PURE__ */ jsx("input", {
		ref,
		type,
		"data-slot": "input",
		className: cn("bg-mute placeholder:text-muted px-3 py-2 ring-offset-[var(--Background)] file:border-0 file:bg-transparent file:font-medium focus-visible:ring-2 focus-visible:ring-[var(--Ring)] focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
});
Input.displayName = "Input";
export { Input as t };

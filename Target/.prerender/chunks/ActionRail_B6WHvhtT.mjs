import "react";
import { Wt as cn } from "./Base_CTcmA8IC.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// Source/Component/UI/ActionRail.tsx
var ActionRail = ({ layout = "row", align, space = "group", label, className, children, ...props }) => /* @__PURE__ */ jsxs("div", {
	className: cn("ActionRail", className),
	"data-layout": layout,
	"data-align": align,
	"data-space": space,
	...props,
	children: [label ? /* @__PURE__ */ jsx("p", {
		className: "ActionRail__label",
		children: label
	}) : null, children]
});
ActionRail.displayName = "ActionRail";
export { ActionRail as t };

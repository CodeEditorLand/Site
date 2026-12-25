import { CircleAlert, CircleCheck, Loader2, Mail } from "lucide-react";
import { r as StateBadge } from "./DynamicStateReport_BZxA1TtL.mjs";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// Source/Component/Auth/Report.tsx
var Glyphs = {
	alert: CircleAlert,
	check: CircleCheck,
	loading: Loader2,
	mail: Mail
};
var AuthReport = ({ State, Title, Sentence, Glyph, Heading = 2, Facts, Action, Role, children }) => {
	const Icon = Glyph ? Glyphs[Glyph] : null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		className: "flex flex-col space-y-1.5 p-6 text-center",
		children: [
			State && /* @__PURE__ */ jsx("div", {
				className: "auth-shell__status mb-3 flex justify-center",
				children: /* @__PURE__ */ jsx(StateBadge, { Label: State })
			}),
			Glyph === "loading" ? /* @__PURE__ */ jsxs("div", {
				className: "StateBusy StateBusy--stack flat mx-auto mb-4 w-40 justify-center bg-[color-mix(in_srgb,var(--Primary)_10%,transparent)] p-4",
				"aria-busy": "true",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ jsx("span", {
					className: "StateBusy__Bar",
					style: { "--bar": "100%" }
				}), /* @__PURE__ */ jsx("span", {
					className: "StateBusy__Bar",
					style: { "--bar": "62%" }
				})]
			}) : Icon ? /* @__PURE__ */ jsx("div", {
				className: "flat mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-[color-mix(in_srgb,var(--Primary)_10%,transparent)]",
				children: /* @__PURE__ */ jsx(Icon, {
					"aria-hidden": "true",
					className: "text-primary h-6 w-6"
				})
			}) : null,
			/* @__PURE__ */ jsx(Heading === 3 ? "h3" : "h2", {
				className: "type-heading",
				children: Title
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-card-foreground text-sm opacity-70",
				children: Sentence
			}),
			Facts && Facts.length > 0 ? /* @__PURE__ */ jsx("dl", {
				className: "auth-shell__facts",
				children: Facts.map((Fact) => /* @__PURE__ */ jsxs("div", {
					className: "auth-shell__fact",
					children: [/* @__PURE__ */ jsx("dt", {
						className: "auth-shell__fact-key",
						children: Fact.key
					}), /* @__PURE__ */ jsx("dd", {
						className: "auth-shell__fact-value",
						children: Fact.code ? /* @__PURE__ */ jsx("code", { children: Fact.value }) : Fact.value
					})]
				}, Fact.key))
			}) : null
		]
	}), children ? /* @__PURE__ */ jsx("div", {
		className: "space-y-6 p-6 pt-0",
		role: Role ?? void 0,
		"aria-live": "polite",
		children
	}) : Action ? /* @__PURE__ */ jsx("div", {
		className: "space-y-6 p-6 pt-0",
		role: Role ?? void 0,
		"aria-live": "polite",
		children: /* @__PURE__ */ jsxs("a", {
			className: "auth-shell__primary auth-shell__report-action",
			href: Action.href,
			children: [
				Action.label,
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: " "
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: "→"
				})
			]
		})
	}) : null] });
};
export { AuthReport as t };

import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$AuthShell } from "./AuthShell_D48sh7v1.mjs";
import { a as AccountContent } from "./DynamicInput_DCrzVxmE.mjs";
import { n as AuthCrumbs, r as AuthFrameFor } from "./Data_SQ1L1WC8.mjs";
import { t as Form } from "./Form_CBvGsbuQ.mjs";
import { K as GetI18n, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
// Source/pages/Account/ForgotPassword.astro
var ForgotPassword_exports = /* @__PURE__ */ __exportAll({
	default: () => $$ForgotPassword,
	file: () => $$file,
	url: () => $$url
});
var $$ForgotPassword = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const Account = AccountContent(T);
	const MetaTitle = T("meta.account.forgotPassword", { defaultValue: "Forgot Password - Code Editor Land" });
	const MetaDescription = T("account.forgotPassword.subtitle", { defaultValue: "Enter your email and we'll send a secure reset link to your inbox." });
	const { kicker, heading, action } = AuthFrameFor("forgotPassword", T);
	const Frame = {
		kicker,
		heading,
		...action ? { action } : {}
	};
	const Crumbs = AuthCrumbs(T, Frame.kicker);
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	
	${renderComponent($$result, "AuthShell", $$AuthShell, {
			"Label": "Forgot password",
			"Frame": Frame,
			"Trail": Crumbs
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Form", Form, {
			"client:load": true,
			"Content": Account,
			"Route": "forgot-password",
			"MetaTitle": MetaTitle,
			"MetaDescription": MetaDescription,
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Auth/Form.tsx",
			"client:component-export": "Form"
		})}
	` })}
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
}, "/Source/pages/Account/ForgotPassword.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Account/ForgotPassword.astro";
var $$url = "/Account/ForgotPassword";
// \0virtual:astro:page:Source/pages/Account/ForgotPassword@_@astro
var page = () => ForgotPassword_exports;
export { page };

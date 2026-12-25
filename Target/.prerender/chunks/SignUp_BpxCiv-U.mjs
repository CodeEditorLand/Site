import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$AuthShell } from "./AuthShell_D48sh7v1.mjs";
import { n as AuthCrumbs, r as AuthFrameFor } from "./Data_SQ1L1WC8.mjs";
import { t as Account_default } from "./Account_DWvMiXaA.mjs";
import { K as GetI18n, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
// Source/pages/Account/SignUp.astro
var SignUp_exports = /* @__PURE__ */ __exportAll({
	default: () => $$SignUp,
	file: () => $$file,
	url: () => $$url
});
var $$SignUp = createComponent(async ($$result, $$props, $$slots) => {
	const T = GetI18n();
	const MetaTitle = T("meta.account.signUp", { defaultValue: "Registration Is Not Open | Code Editor Land" });
	const MetaDescription = T("account.signUp.subtitle", { defaultValue: "Account creation is not open yet while the portal flow is being finished." });
	const { Auth0Domain, Auth0ClientIdentifier } = await import("./Auth_BFOizXBP.mjs");
	const { kicker, heading } = AuthFrameFor("signUp", T);
	const Frame = {
		kicker,
		heading
	};
	const Crumbs = AuthCrumbs(T, Frame.kicker);
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	
	${renderComponent($$result, "AuthShell", $$AuthShell, {
			"Label": "Create an account",
			"Frame": Frame,
			"Trail": Crumbs
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Account", Account_default, {
			"client:load": true,
			"Route": "signup",
			"Domain": Auth0Domain,
			"ClientIdentifier": Auth0ClientIdentifier,
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Auth/Account.tsx",
			"client:component-export": "default"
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
}, "/Source/pages/Account/SignUp.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Account/SignUp.astro";
var $$url = "/Account/SignUp";
// \0virtual:astro:page:Source/pages/Account/SignUp@_@astro
var page = () => SignUp_exports;
export { page };

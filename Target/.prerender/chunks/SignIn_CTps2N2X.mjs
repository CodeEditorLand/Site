import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$AuthShell } from "./AuthShell_D48sh7v1.mjs";
import { n as AuthCrumbs, r as AuthFrameFor } from "./Data_SQ1L1WC8.mjs";
import { t as Account_default } from "./Account_DWvMiXaA.mjs";
import { K as GetI18n, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
// Source/pages/Account/SignIn.astro
var SignIn_exports = /* @__PURE__ */ __exportAll({
	default: () => $$SignIn,
	file: () => $$file,
	url: () => $$url
});
var $$SignIn = createComponent(async ($$result, $$props, $$slots) => {
	const T = GetI18n();
	const MetaTitle = T("meta.account.signIn", { defaultValue: "Sign In - Code Editor Land" });
	const MetaDescription = T("account.signIn.subtitle", { defaultValue: "Sign in to your Land workspace." });
	const { Auth0Domain, Auth0ClientIdentifier } = await import("./Auth_BFOizXBP.mjs");
	const Frame = AuthFrameFor("signIn", T);
	const Crumbs = AuthCrumbs(T, Frame.kicker);
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	
	${renderComponent($$result, "AuthShell", $$AuthShell, {
			"Label": "Sign in",
			"Frame": Frame,
			"Trail": Crumbs
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Account", Account_default, {
			"client:load": true,
			"Route": "signin",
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
}, "/Source/pages/Account/SignIn.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Account/SignIn.astro";
var $$url = "/Account/SignIn";
// \0virtual:astro:page:Source/pages/Account/SignIn@_@astro
var page = () => SignIn_exports;
export { page };

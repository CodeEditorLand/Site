import { d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$ContactPage } from "./ContactPage_Bvhmtdq-.mjs";
import { t as $$ContactWorkspace } from "./ContactWorkspace_DKiPN2_A.mjs";
import { u as Requests } from "./Purpose_BErR6CQZ.mjs";
// Source/Component/Contact/ContactShell.astro
createAstro("https://editor.land");
var $$ContactShell = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ContactShell;
	const { code, state = "rest" } = Astro.props;
	const Config = Requests[code];
	const trail = [
		{
			label: "/HOME",
			href: "/"
		},
		{
			label: "/CONTACT",
			href: "/Contact"
		},
		{ label: `/${Config.Title.toUpperCase()}` }
	];
	return renderTemplate`${renderComponent($$result, "ContactPage", $$ContactPage, {
		"metaTitle": `${Config.Title} | Code Editor Land`,
		"metaDescription": Config.Subtitle,
		"trail": trail,
		"record": {
			code: Config.Code,
			article: Config.Article,
			route: "/CONTACT",
			window: Config.ResponseDays
		},
		"opening": "trail"
	}, { "default": ($$result) => renderTemplate`
	${renderComponent($$result, "ContactWorkspace", $$ContactWorkspace, {
		"code": code,
		"state": state
	})}
` })}`;
}, "/Source/Component/Contact/ContactShell.astro", void 0);
export { $$ContactShell as t };

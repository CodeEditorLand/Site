import { S as maybeRenderHead, d as renderComponent, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { Kt as createAstro, lt as Header, t as $$Base } from "./Base_CTcmA8IC.mjs";
import { t as $$ContactHead } from "./ContactHead_BBtC5gjQ.mjs";
// Source/Component/Contact/ContactPage.astro
createAstro("https://editor.land");
var $$ContactPage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ContactPage;
	const { metaTitle, metaDescription, trail, record, heading, standfirst, width = "wide", opening = "page", state = "rest", empty, mode } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": metaTitle,
		"Description": metaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${maybeRenderHead($$result)}<div class="contact-page">
		${renderComponent($$result, "ContactHead", $$ContactHead, {
			"trail": trail,
			"record": record,
			"heading": heading,
			"standfirst": standfirst,
			"width": width,
			"opening": opening,
			"state": state,
			"empty": empty
		})}

		${renderSlot($$result, $$slots["default"])}
	</div>
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			...mode ? { Mode: mode } : {},
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/Component/Contact/ContactPage.astro", void 0);
export { $$ContactPage as t };

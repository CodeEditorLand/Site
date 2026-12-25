import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$ContactPage } from "./ContactPage_Bvhmtdq-.mjs";
import { K as GetI18n, Ot as RegisterOf, g as ContactSections, h as ContactHubTrail, kt as RegisterText, m as ContactEntries, p as ContactDirect } from "./Base_CTcmA8IC.mjs";
import { t as ContactDesk, u as Requests } from "./Purpose_BErR6CQZ.mjs";
import { t as $$RecordStage } from "./RecordStage_zBtwxQbR.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
// Source/Component/Contact/Register.ts
/**
* Register - the hub's index as records, with the two facts a reader chooses by.
*
* `Library/Contact/Data.ts` gives the hub one entry per route: slug, name,
* sentence, href. That is what the grid prints, and it is derived from the
* request registry so it cannot disagree with the routes. What it does not
* carry is the two facts that separate one request from another: the statutory
* basis the request is filed under, and how long the answer takes.
*
* Both are in the registry already (`Requests[code].Article`,
* `Requests[code].ResponseDays`), so this module reads them rather than
* restating them: an entry's basis and window are the registry's, or they are
* absent. Nothing here is typed twice, and the hub's card cannot promise a
* window the form does not.
*
* `SALE` is the one route that is a page rather than an income code, so it has
* no registry entry and therefore no basis and no window. It prints neither -
* an invented `〈 〉` on the one page that is not a statutory request would be
* the exact kind of pretending this surface is supposed to avoid.
*/
/**
* The registry key a hub slug names. A slug is `/REACH` and its code is `REACH`,
* so the slug is the key rather than a second table that could drift from it.
*/
var CodeOf = (Entry) => Entry.slug.replace(/^\//, "");
/** The fourteen records, in the hub's reading order, with their two facts. */
var RegisterEntries = ContactEntries.map((Entry) => {
	const Code = CodeOf(Entry);
	if (!(Code in Requests)) return Entry;
	const Config = Requests[Code];
	return {
		...Entry,
		...Config.Article ? { basis: Config.Article } : {},
		window: `${Config.ResponseDays}d`
	};
});
/**
* The two contacts that are not a request: the mailbox and the public thread.
*
* They are not routes, so they are not in the register - they are the desk
* behind it. Both are links, never actions: an address and a channel are things
* you write to, not things the page performs, so neither wears the ink-inverted
* action tier (`DESIGN.md` §5 A6, §7 DR-12).
*
* The thread is the one four of the thirteen requests already name as their
* `ConversationHref`, so the channel the hub prints is a channel the site
* already answers on.
*/
var ContactChannel = {
	label: "Or open a thread",
	text: "github.com/CodeEditorLand/Land/discussions",
	href: "https://github.com/CodeEditorLand/Land/discussions"
};
/**
* What happens after a request is sent: the desk's process, as four steps.
*
* The hub prints these as plates, once, under the directory - a field the
* reader may refer back to before choosing a route. A request route names the
* process by reference instead of reprinting it: the same four sentences beside
* thirteen different forms was the sequence stated fourteen times, and its
* answer step repeated the window the record head already prints. The copy
* lives here rather than in the page because two descriptions of one process is
* how the two surfaces would come to disagree about it.
*
* The steps are the registry's own facts, not a promise: the code in the subject
* line is `Request.ts`'s documented contract, the window is
* `Requests[code].ResponseDays`, and the closing sentence is what a closed
* request means. Step 03 therefore names the window without numbering it - the
* route's record head prints the number, and a copy here would be a second
* thing to keep in step.
*/
var ContactProcess = [
	{
		index: "01",
		label: "RECEIVE",
		line: "The request reaches the desk's mailbox with its income code in the subject line, so it is filed before anyone reads it."
	},
	{
		index: "02",
		label: "VERIFY",
		line: "Anything else the desk needs is asked for at the address the request came from - never by a link in a reply."
	},
	{
		index: "03",
		label: "ANSWER",
		line: "The answer arrives inside the window the route's own record prints, at the address you gave."
	},
	{
		index: "04",
		label: "CLOSE",
		line: "The thread closes on the answer. A follow-up is a new request, with its own code and its own window."
	}
];
// Source/pages/Contact/index.astro
var Contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const MetaTitle = T("meta.contact.hub.title", { defaultValue: "Contact | Code Editor Land" });
	const MetaDescription = T("meta.contact.hub.description", { defaultValue: "Contact the Code Editor Land team: data requests, technical support, legal, and enterprise inquiries." });
	const Heading = T("contact.pageTitle", { defaultValue: "Contact" });
	const Standfirst = T("contact.pageSubtitle", {
		routes: ContactDesk.Routes,
		statutory: ContactDesk.Statutory,
		defaultValue: ContactDesk.Sentence
	});
	const BackToTop = T("button.backToTop", { defaultValue: "Back to top" });
	const ProcessRegister = RegisterOf("PROCESS", ContactProcess, { unit: "STEPS" });
	return renderTemplate`${renderComponent($$result, "ContactPage", $$ContactPage, {
		"metaTitle": MetaTitle,
		"metaDescription": MetaDescription,
		"trail": ContactHubTrail,
		"record": {
			code: "CONTACT",
			route: "/INDEX",
			count: RegisterEntries.length
		},
		"heading": Heading,
		"standfirst": Standfirst,
		"mode": "functional"
	}, { "default": ($$result) => renderTemplate`
	${maybeRenderHead($$result)}<div class="contact-hub">
		
		${ContactSections.every((Section) => Section.entries.length === 0) ? renderTemplate`${renderComponent($$result, "ShellState", $$ShellState, {
		"kind": "empty",
		"index": "REGISTER / 00",
		"statement": "The register is empty: no request route is filed, so there is no card to print.",
		"cause": "`Library/Contact/Data.ts` lists the routes the desk answers on, and this build carries none. Nothing failed - the hub has not been given a route yet, and the mailbox below is still read.",
		"next": {
			label: `WRITE TO ${ContactDirect.address}`,
			href: `mailto:${ContactDirect.address}`
		},
		"note": "SOURCE: Library/Contact/Data.ts"
	})}` : null}

		
		${ContactSections.map((Section) => Section.entries.length > 0 ? renderTemplate`<section class="contact-hub__band"${addAttribute(Section.id, "aria-labelledby")}>
					<p class="contact-hub__band-kicker">
						${RegisterText(RegisterOf(Section.label.toUpperCase(), Section.entries))}
					</p>

					<h2 class="contact-hub__band-heading"${addAttribute(Section.id, "id")}>
						${Section.label}
					</h2>

					<p class="contact-hub__band-note">${Section.note}</p>

					<div class="contact-hub__grid">
						${Section.entries.map((Entry) => renderTemplate`<a class="contact-hub__card"${addAttribute(Entry.href, "href")}>
								
								<h3 class="contact-hub__name">${Entry.title}</h3>
								<p class="contact-hub__note">${Entry.subtitle}</p>
								<p class="contact-hub__foot">
									<span class="contact-hub__slug">${Entry.slug}</span>
									${Entry.basis ? renderTemplate`<span class="contact-hub__basis">
											〈${Entry.basis}〉
										</span>` : null}
									${Entry.window ? renderTemplate`<span class="contact-hub__window">
											SLA: ${Entry.window}
										</span>` : null}
								</p>
							</a>`)}
					</div>
				</section>` : null)}

		
		<section class="contact-hub__band" aria-labelledby="ContactProcessHeading">
			<p class="contact-hub__band-kicker">
				${RegisterText(ProcessRegister)}
			</p>
			<h2 class="contact-hub__band-heading" id="ContactProcessHeading">
				What happens after you send
			</h2>
			<p class="contact-hub__band-note">
				Every route above is filed under its income code and answered
				inside the window its own card prints. The four steps are the
				desk's process, not a promise about any one request: the window
				is the commitment.
			</p>
			${renderComponent($$result, "RecordStage", $$RecordStage, {
		"stages": [...ContactProcess],
		"variant": "plates"
	})}
		</section>

		<p class="contact-hub__direct">
			<span class="contact-hub__direct-label">${ContactDirect.label}</span>
			<a class="contact-hub__address"${addAttribute(`mailto:${ContactDirect.address}`, "href")}>
				${ContactDirect.address}
			</a>
			<span class="contact-hub__direct-label">
				${ContactChannel.label}
			</span>
			<a class="contact-hub__address"${addAttribute(ContactChannel.href, "href")} target="_blank" rel="noopener noreferrer">
				${ContactChannel.text}
			</a>
		</p>

		<div class="contact-hub__top">
			<a class="StaccatoButton" href="#top">
				${BackToTop}
				<span class="InlineSeparator">↑</span>
			</a>
		</div>
	</div>
` })}`;
}, "/Source/pages/Contact/index.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Contact/index.astro";
var $$url = "/Contact";
// \0virtual:astro:page:Source/pages/Contact/index@_@astro
var page = () => Contact_exports;
export { page };

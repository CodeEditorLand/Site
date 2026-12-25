import { F as generateCspDigest, I as normalizeCspResourceEntry, M as resolvePortableKey, N as decodeKey, O as markHTMLString, P as decryptString, T as isAstroComponentFactory, _ as createSlotValueFromString, b as isRenderTemplateResult, c as isRoute404, d as renderComponent, f as renderStreaming, g as SlotString, j as isRenderInstruction, l as isRoute500, m as chunkToString, n as createVNode, o as renderPage, s as isRoute3xx, t as AstroJSX, u as renderJSX, x as renderTemplate, y as renderSlotToString } from "./chunks/jsx-runtime_CQiAXOzX.mjs";
import { _ as stripRequestBase, a as collapseDuplicateTrailingSlashes, c as isInternalPath, d as prependForwardSlash, g as slash, h as removeTrailingForwardSlash, i as collapseDuplicateSlashes, n as appendForwardSlash, o as fileExtension, p as removeLeadingForwardSlash, r as collapseDuplicateLeadingSlashes, s as hasFileExtension, t as renderer$1, u as joinPaths, v as trimSlashes } from "./chunks/Vendor/React_BYVQsZ7E.mjs";
import { $ as AstroUserError, B as PrerenderDynamicEndpointPathCollide, D as MiddlewareNotAResponse, E as MiddlewareNoDataOrNextCalled, G as ResponseSentError, I as NoMatchingStaticPathFound, K as RewriteWithBodyUsed, N as NoManifestAvailable, Q as AstroError, R as PageNumberParamNotFound, T as LocalsReassigned, W as ReservedSlotName, _ as GetStaticPathsRequired, a as ClientAddressNotAvailable, b as InvalidGetStaticPathsEntry, et as isAstroError, g as GetStaticPathsInvalidRouteParam, h as GetStaticPathsExpectedParams, i as CacheNotEnabled, n as ActionsReturnedInvalidDataError, p as ForbiddenRewrite, q as StaticClientAddressNotAvailable, r as AstroResponseHeadersReassigned, t as ActionNotFoundError, w as LocalsNotAnObject, x as InvalidGetStaticPathsReturn, z as PrerenderClientAddressNotAvailable } from "./chunks/errors-data_C2Yr_ZU4.mjs";
import { a as REDIRECT_STATUS_CODES, c as clientAddressSymbol, d as responseSentSymbol$1, i as DEFAULT_404_COMPONENT, l as fetchStateSymbol, n as ASTRO_ERROR_HEADER, o as REROUTABLE_STATUS_CODES, r as ASTRO_GENERATOR, s as STATUS_CODE_PAGES, t as renderEndpoint, u as originPathnameSymbol } from "./chunks/server_DhjeyW3S.mjs";
import { t as getAssetsPrefix } from "./chunks/getAssetsPrefix_B2d8VsRY.mjs";
import { escape } from "html-escaper";
import { n as AstroIntegrationLogger, r as astroToRuntimeLogger, t as createConsoleLogger } from "./chunks/console_Cx7CI39n.mjs";
import { n as matchOrigin } from "./chunks/remote_CcUvaoFt.mjs";
import { parse, stringify } from "devalue";
import colors from "piccolore";
import { parseCookie, stringifySetCookie } from "cookie";
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/middleware/noop-middleware.js
var NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
	return await next();
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/app/manifest.js
/**
* Wraps `entryModules` so a lookup by an absolute specifier from an older integration falls back
* to the root-relative key. See {@link resolvePortableKey}.
*
* TODO(v8): remove this compatibility wrapper alongside `resolvePortableKey`.
*/
function createPortableEntryModules(entryModules) {
	return new Proxy(entryModules, {
		get(target, property, receiver) {
			if (typeof property === "string" && !Reflect.has(target, property)) {
				const found = resolvePortableKey((key) => Reflect.has(target, key), property);
				if (found !== void 0) return Reflect.get(target, found, receiver);
			}
			return Reflect.get(target, property, receiver);
		},
		has(target, property) {
			if (typeof property === "string" && !Reflect.has(target, property)) return resolvePortableKey((key) => Reflect.has(target, key), property) !== void 0;
			return Reflect.has(target, property);
		}
	});
}
/**
* A `Map` whose lookups fall back to the root-relative key when queried with an absolute
* specifier from an older integration. See {@link resolvePortableKey}.
*
* TODO(v8): remove this compatibility class alongside `resolvePortableKey`.
*/
var PortableKeyedMap = class extends Map {
	#aliases = /* @__PURE__ */ new Map();
	#resolve(key) {
		if (this.#aliases.has(key)) return this.#aliases.get(key);
		const found = resolvePortableKey((candidate) => super.has(candidate), key);
		this.#aliases.set(key, found);
		return found;
	}
	get(key) {
		const direct = super.get(key);
		if (direct !== void 0 || typeof key !== "string") return direct;
		const found = this.#resolve(key);
		return found === void 0 ? void 0 : super.get(found);
	}
	has(key) {
		if (typeof key !== "string") return super.has(key);
		return super.has(key) || this.#resolve(key) !== void 0;
	}
	set(key, value) {
		if (#aliases in this) this.#aliases.clear();
		return super.set(key, value);
	}
	delete(key) {
		this.#aliases.clear();
		return super.delete(key);
	}
	clear() {
		this.#aliases.clear();
		super.clear();
	}
};
/**
* Returns the directory that contains the server entry, or `undefined` when the entry URL
* cannot act as a base. Opaque URLs such as `blob:` or `data:` parse successfully but throw
* when a relative URL resolves against them, which happens on runtimes like workerd.
*/
function getServerBaseUrl(serverEntryUrl) {
	if (!serverEntryUrl) return void 0;
	try {
		return new URL("./", serverEntryUrl);
	} catch {
		return;
	}
}
/** Parses an absolute URL string, returning `undefined` when it is missing or not absolute. */
function parseAbsoluteDir(href) {
	if (!href || !URL.canParse(href)) return void 0;
	return new URL(href);
}
/**
* When `serverEntryUrl` is provided, relative directory paths in the manifest resolve
* against it so the build output can run from any location. When the entry URL cannot act
* as a base, the build-time absolute server directory recorded in the manifest serves as a
* fallback so the resolved directories keep their configured values on runtimes such as
* workerd.
*/
function deserializeManifest(serializedManifest, routesList, serverEntryUrl) {
	const serverBaseUrl = getServerBaseUrl(serverEntryUrl) ?? parseAbsoluteDir(serializedManifest.absoluteServerDir);
	const resolveDir = (relativePath) => {
		if (serverBaseUrl) return new URL(relativePath, serverBaseUrl);
		if (URL.canParse(relativePath)) return new URL(relativePath);
		return new URL("file:///");
	};
	const routes = [];
	if (serializedManifest.routes) for (const serializedRoute of serializedManifest.routes) routes.push({
		...serializedRoute,
		routeData: deserializeRouteData(serializedRoute.routeData)
	});
	if (routesList) for (const route of routesList?.routes) routes.push({
		file: "",
		links: [],
		scripts: [],
		styles: [],
		routeData: route
	});
	const assets = new Set(serializedManifest.assets);
	const entryModules = createPortableEntryModules(serializedManifest.entryModules);
	const componentMetadata = new PortableKeyedMap(serializedManifest.componentMetadata);
	const inlinedScripts = new PortableKeyedMap(serializedManifest.inlinedScripts);
	const clientDirectives = new Map(serializedManifest.clientDirectives);
	const key = decodeKey(serializedManifest.key);
	return {
		middleware() {
			return { onRequest: NOOP_MIDDLEWARE_FN };
		},
		...serializedManifest,
		rootDir: resolveDir(serializedManifest.rootDir),
		srcDir: resolveDir(serializedManifest.srcDir),
		publicDir: resolveDir(serializedManifest.publicDir),
		outDir: resolveDir(serializedManifest.outDir),
		cacheDir: resolveDir(serializedManifest.cacheDir),
		buildClientDir: resolveDir(serializedManifest.buildClientDir),
		buildServerDir: resolveDir(serializedManifest.buildServerDir),
		assets,
		entryModules,
		componentMetadata,
		inlinedScripts,
		clientDirectives,
		routes,
		key
	};
}
function deserializeRouteData(rawRouteData) {
	return {
		route: rawRouteData.route,
		type: rawRouteData.type,
		pattern: new RegExp(rawRouteData.pattern),
		params: rawRouteData.params,
		component: rawRouteData.component,
		pathname: rawRouteData.pathname || void 0,
		segments: rawRouteData.segments,
		prerender: rawRouteData.prerender,
		redirect: rawRouteData.redirect,
		redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
		fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
			return deserializeRouteData(fallback);
		}),
		isIndex: rawRouteData.isIndex,
		origin: rawRouteData.origin,
		distURL: rawRouteData.distURL
	};
}
// ../../../node_modules/.pnpm/@astrojs+mdx@8.2.1_@astrojs_42e36ea4dca8e5b16fdc942a9c266416/node_modules/@astrojs/mdx/dist/server.js
var slotName = (str) => str.trim().replace(/[-_]([a-z])/g, (_, w) => w.toUpperCase());
async function check(Component, props, { default: children = null, ...slotted } = {}) {
	if (typeof Component !== "function") return false;
	const slots = {};
	for (const [key, value] of Object.entries(slotted)) {
		const name = slotName(key);
		slots[name] = value;
	}
	try {
		return (await Component({
			...props,
			...slots,
			children
		}))[AstroJSX];
	} catch (e) {
		throwEnhancedErrorIfMdxComponent(e, Component);
	}
	return false;
}
async function renderToStaticMarkup(Component, props = {}, { default: children = null, ...slotted } = {}) {
	const slots = {};
	for (const [key, value] of Object.entries(slotted)) {
		const name = slotName(key);
		slots[name] = value;
	}
	const { result } = this;
	try {
		let html = "";
		const destination = { write(chunk) {
			if (chunk instanceof Response) return;
			html += chunkToString(result, chunk);
		} };
		await renderStreaming(createVNode(Component, {
			...props,
			...slots,
			children
		}), result, destination);
		return { html };
	} catch (e) {
		throwEnhancedErrorIfMdxComponent(e, Component);
		throw e;
	}
}
function throwEnhancedErrorIfMdxComponent(error, Component) {
	if (Component[Symbol.for("mdx-component")]) {
		if (AstroUserError.is(error)) return;
		error.title = error.name;
		error.hint = `This issue often occurs when your MDX component encounters runtime errors.`;
		throw error;
	}
}
var renderer = {
	name: "astro:jsx",
	check,
	renderToStaticMarkup
};
// \0virtual:astro:renderers
var renderers = [Object.assign(Object.assign({
	"name": "@astrojs/react",
	"clientEntrypoint": "@astrojs/react/client.js",
	"serverEntrypoint": "@astrojs/react/server.js"
}, { options: {
	include: void 0,
	exclude: void 0,
	experimentalReactChildren: false,
	experimentalDisableStreaming: false
} }), { ssr: renderer$1 }), Object.assign({
	"name": "astro:jsx",
	"serverEntrypoint": "file:///D:/Developer/node_modules/.pnpm/@astrojs+mdx@8.2.1_@astrojs_42e36ea4dca8e5b16fdc942a9c266416/node_modules/@astrojs/mdx/dist/server.js"
}, { ssr: renderer })];
// \0virtual:astro:pages
var _page0 = () => import("./chunks/404_DP39qQkE.mjs");
var _page1 = () => import("./chunks/About_DohkcPPj.mjs");
var _page2 = () => import("./chunks/ForgotPassword_Dc-5e-NH.mjs");
var _page3 = () => import("./chunks/ResetPassword_B4hV5-m6.mjs");
var _page4 = () => import("./chunks/SignIn_CTps2N2X.mjs");
var _page5 = () => import("./chunks/SignUp_BpxCiv-U.mjs");
var _page6 = () => import("./chunks/index_10vaxItg.mjs");
var _page7 = () => import("./chunks/_Slug__Cii_Nuay.mjs");
var _page8 = () => import("./chunks/Blog_BSAADGUT.mjs");
var _page9 = () => import("./chunks/Compare_B04d1KWO.mjs");
var _page10 = () => import("./chunks/Compatibility_B4TFcefP.mjs");
var _page11 = () => import("./chunks/Amend_BXXlT67R.mjs");
var _page12 = () => import("./chunks/Claim_Ukk9HAv7.mjs");
var _page13 = () => import("./chunks/Deals_Dg-0h6ZH.mjs");
var _page14 = () => import("./chunks/Erase_BsUwEp6y.mjs");
var _page15 = () => import("./chunks/Guard_Bxf01zni.mjs");
var _page16 = () => import("./chunks/Hails_DvYKkrc3.mjs");
var _page17 = () => import("./chunks/Leave_kv1sVHIr.mjs");
var _page18 = () => import("./chunks/Legal_DUutnCb_.mjs");
var _page19 = () => import("./chunks/Lodge_DWEN_8jo.mjs");
var _page20 = () => import("./chunks/Pause_4iRLx0an.mjs");
var _page21 = () => import("./chunks/Query_C2EbkpK1.mjs");
var _page22 = () => import("./chunks/Reach_DyP0cvkA.mjs");
var _page23 = () => import("./chunks/Sale_CKRZ1_2b.mjs");
var _page24 = () => import("./chunks/Scout_BDz_Utw3.mjs");
var _page25 = () => import("./chunks/index_Bb4tgMhG.mjs");
var _page26 = () => import("./chunks/Contents_CRkkSo49.mjs");
var _page27 = () => import("./chunks/Contributing_BjoeO3qZ.mjs");
var _page28 = () => import("./chunks/Dashboard_ekcAkD31.mjs");
var _page29 = () => import("./chunks/Rust_CYUmltbJ.mjs");
var _page30 = () => import("./chunks/Doc_CXqg1egw.mjs");
var _page31 = () => import("./chunks/_.._CLHH1nbg.mjs");
var _page32 = () => import("./chunks/Download_p7fvxpUe.mjs");
var _page33 = () => import("./chunks/_Slug__BWeqsvjy.mjs");
var _page34 = () => import("./chunks/Elements_CAOBTYnW.mjs");
var _page35 = () => import("./chunks/Experience_BOSyRScv.mjs");
var _page36 = () => import("./chunks/Glossary_DhLQxtwd.mjs");
var _page37 = () => import("./chunks/Privacy_DAjYLhtB.mjs");
var _page38 = () => import("./chunks/Term_J-ZzAalm.mjs");
var _page39 = () => import("./chunks/License_DfhWrmG-.mjs");
var _page40 = () => import("./chunks/Motion_CJnHW7EN.mjs");
var _page41 = () => import("./chunks/Success_DhsZOvY-.mjs");
var _page42 = () => import("./chunks/_...Slug__B3cj8rOI.mjs");
var _page43 = () => import("./chunks/OpenGraph_DWtaKGcg.mjs");
var _page44 = () => import("./chunks/Portal_DR0ggRVM.mjs");
var _page45 = () => import("./chunks/Progress_0VGGvqHa.mjs");
var _page46 = () => import("./chunks/Protocol_Cowrlhzp.mjs");
var _page47 = () => import("./chunks/Reference_7s2KlUjV.mjs");
var _page48 = () => import("./chunks/States_D8UV4J6O.mjs");
var _page49 = () => import("./chunks/Specimen_CpOj-9L2.mjs");
var _page50 = () => import("./chunks/Status_BWDIR-uD.mjs");
var _page51 = () => import("./chunks/System_CZCQ4g9z.mjs");
var _page52 = () => import("./chunks/Trust_BINbInW8.mjs");
var _page53 = () => import("./chunks/Verify_CDZzOz4n.mjs");
var _page54 = () => import("./chunks/Visit_R3J3ykhP.mjs");
var _page55 = () => import("./chunks/Workflow_DWKDPn7Q.mjs");
var _page56 = () => import("./chunks/index_DbanUMN0.mjs");
var pageMap = /* @__PURE__ */ new Map([
	["Source/pages/404.astro", _page0],
	["Source/pages/About.astro", _page1],
	["Source/pages/Account/ForgotPassword.astro", _page2],
	["Source/pages/Account/ResetPassword.astro", _page3],
	["Source/pages/Account/SignIn.astro", _page4],
	["Source/pages/Account/SignUp.astro", _page5],
	["Source/pages/Account/index.astro", _page6],
	["Source/pages/Blog/[Slug].astro", _page7],
	["Source/pages/Blog.astro", _page8],
	["Source/pages/Compare.astro", _page9],
	["Source/pages/Compatibility.astro", _page10],
	["Source/pages/Contact/Amend.astro", _page11],
	["Source/pages/Contact/Claim.astro", _page12],
	["Source/pages/Contact/Deals.astro", _page13],
	["Source/pages/Contact/Erase.astro", _page14],
	["Source/pages/Contact/Guard.astro", _page15],
	["Source/pages/Contact/Hails.astro", _page16],
	["Source/pages/Contact/Leave.astro", _page17],
	["Source/pages/Contact/Legal.astro", _page18],
	["Source/pages/Contact/Lodge.astro", _page19],
	["Source/pages/Contact/Pause.astro", _page20],
	["Source/pages/Contact/Query.astro", _page21],
	["Source/pages/Contact/Reach.astro", _page22],
	["Source/pages/Contact/Sale.astro", _page23],
	["Source/pages/Contact/Scout.astro", _page24],
	["Source/pages/Contact/index.astro", _page25],
	["Source/pages/Contents.astro", _page26],
	["Source/pages/Contributing.astro", _page27],
	["Source/pages/Dashboard.astro", _page28],
	["Source/pages/Doc/Rust.astro", _page29],
	["Source/pages/Doc.astro", _page30],
	["Source/pages/Doc/[...Slug].astro", _page31],
	["Source/pages/Download.astro", _page32],
	["Source/pages/Element/[Slug].astro", _page33],
	["Source/pages/Elements.astro", _page34],
	["Source/pages/Experience.astro", _page35],
	["Source/pages/Glossary.astro", _page36],
	["Source/pages/Legal/Privacy.astro", _page37],
	["Source/pages/Legal/Term.astro", _page38],
	["Source/pages/License.astro", _page39],
	["Source/pages/Motion.astro", _page40],
	["Source/pages/OAuth/Success.astro", _page41],
	["Source/pages/OpenGraph/[...Slug].png.ts", _page42],
	["Source/pages/OpenGraph.png.ts", _page43],
	["Source/pages/Portal.astro", _page44],
	["Source/pages/Progress.astro", _page45],
	["Source/pages/Protocol.astro", _page46],
	["Source/pages/Specimen/Reference.astro", _page47],
	["Source/pages/Specimen/States.astro", _page48],
	["Source/pages/Specimen.astro", _page49],
	["Source/pages/Status.astro", _page50],
	["Source/pages/System.astro", _page51],
	["Source/pages/Trust.astro", _page52],
	["Source/pages/Verify.astro", _page53],
	["Source/pages/Visit.astro", _page54],
	["Source/pages/Workflow.astro", _page55],
	["Source/pages/index.astro", _page56]
]);
// \0virtual:astro:manifest
var _manifest = deserializeManifest({"rootDir":"file:///D:/Developer/Application/CodeEditorLand/Site/","cacheDir":"file:///D:/Developer/Application/CodeEditorLand/Site/node_modules/.astro/","outDir":"file:///D:/Developer/Application/CodeEditorLand/Site/Target/","srcDir":"file:///D:/Developer/Application/CodeEditorLand/Site/Source/","publicDir":"file:///D:/Developer/Application/CodeEditorLand/Site/Public/","buildClientDir":"file:///D:/Developer/Application/CodeEditorLand/Site/Target/","buildServerDir":"file:///D:/Developer/Application/CodeEditorLand/Site/Target/","adapterName":"","assetsDir":"_astro","routes":[{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/?$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/404.astro","pathname":"/404","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/About","isIndex":false,"type":"page","pattern":"^\\/About\\/?$","segments":[[{"content":"About","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/About.astro","pathname":"/About","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Account/ForgotPassword","isIndex":false,"type":"page","pattern":"^\\/Account\\/ForgotPassword\\/?$","segments":[[{"content":"Account","dynamic":false,"spread":false}],[{"content":"ForgotPassword","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Account/ForgotPassword.astro","pathname":"/Account/ForgotPassword","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Account/ResetPassword","isIndex":false,"type":"page","pattern":"^\\/Account\\/ResetPassword\\/?$","segments":[[{"content":"Account","dynamic":false,"spread":false}],[{"content":"ResetPassword","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Account/ResetPassword.astro","pathname":"/Account/ResetPassword","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Account/SignIn","isIndex":false,"type":"page","pattern":"^\\/Account\\/SignIn\\/?$","segments":[[{"content":"Account","dynamic":false,"spread":false}],[{"content":"SignIn","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Account/SignIn.astro","pathname":"/Account/SignIn","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Account/SignUp","isIndex":false,"type":"page","pattern":"^\\/Account\\/SignUp\\/?$","segments":[[{"content":"Account","dynamic":false,"spread":false}],[{"content":"SignUp","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Account/SignUp.astro","pathname":"/Account/SignUp","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Account","isIndex":true,"type":"page","pattern":"^\\/Account\\/?$","segments":[[{"content":"Account","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Account/index.astro","pathname":"/Account","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"inline","content":".mermaid-fb[data-astro-cid-uxa46hqi]{background:var(--Card);border-radius:0;padding:1rem;margin:1.5rem 0;overflow-x:auto}.mermaid-fb[data-astro-cid-uxa46hqi] svg[data-astro-cid-uxa46hqi]{max-width:100%;height:auto}.mermaid-fb-error[data-astro-cid-uxa46hqi]{color:#d1242f;font-family:monospace;font-size:.85em;padding:.5rem}\n"},{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Blog/[Slug]","isIndex":false,"type":"page","pattern":"^\\/Blog\\/([^/]+?)\\/?$","segments":[[{"content":"Blog","dynamic":false,"spread":false}],[{"content":"Slug","dynamic":true,"spread":false}]],"params":["Slug"],"component":"Source/pages/Blog/[Slug].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Blog","isIndex":false,"type":"page","pattern":"^\\/Blog\\/?$","segments":[[{"content":"Blog","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Blog.astro","pathname":"/Blog","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Compare","isIndex":false,"type":"page","pattern":"^\\/Compare\\/?$","segments":[[{"content":"Compare","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Compare.astro","pathname":"/Compare","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Compatibility","isIndex":false,"type":"page","pattern":"^\\/Compatibility\\/?$","segments":[[{"content":"Compatibility","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Compatibility.astro","pathname":"/Compatibility","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Amend","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Amend\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Amend","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Amend.astro","pathname":"/Contact/Amend","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Claim","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Claim\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Claim","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Claim.astro","pathname":"/Contact/Claim","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Deals","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Deals\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Deals","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Deals.astro","pathname":"/Contact/Deals","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Erase","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Erase\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Erase","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Erase.astro","pathname":"/Contact/Erase","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Guard","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Guard\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Guard","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Guard.astro","pathname":"/Contact/Guard","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Hails","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Hails\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Hails","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Hails.astro","pathname":"/Contact/Hails","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Leave","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Leave\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Leave","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Leave.astro","pathname":"/Contact/Leave","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Legal","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Legal\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Legal","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Legal.astro","pathname":"/Contact/Legal","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Lodge","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Lodge\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Lodge","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Lodge.astro","pathname":"/Contact/Lodge","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Pause","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Pause\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Pause","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Pause.astro","pathname":"/Contact/Pause","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Query","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Query\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Query","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Query.astro","pathname":"/Contact/Query","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Reach","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Reach\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Reach","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Reach.astro","pathname":"/Contact/Reach","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Sale","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Sale\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Sale","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Sale.astro","pathname":"/Contact/Sale","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact/Scout","isIndex":false,"type":"page","pattern":"^\\/Contact\\/Scout\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}],[{"content":"Scout","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/Scout.astro","pathname":"/Contact/Scout","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contact","isIndex":true,"type":"page","pattern":"^\\/Contact\\/?$","segments":[[{"content":"Contact","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contact/index.astro","pathname":"/Contact","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contents","isIndex":false,"type":"page","pattern":"^\\/Contents\\/?$","segments":[[{"content":"Contents","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contents.astro","pathname":"/Contents","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Contributing","isIndex":false,"type":"page","pattern":"^\\/Contributing\\/?$","segments":[[{"content":"Contributing","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Contributing.astro","pathname":"/Contributing","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Dashboard","isIndex":false,"type":"page","pattern":"^\\/Dashboard\\/?$","segments":[[{"content":"Dashboard","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Dashboard.astro","pathname":"/Dashboard","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Doc/Rust","isIndex":false,"type":"page","pattern":"^\\/Doc\\/Rust\\/?$","segments":[[{"content":"Doc","dynamic":false,"spread":false}],[{"content":"Rust","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Doc/Rust.astro","pathname":"/Doc/Rust","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Doc","isIndex":false,"type":"page","pattern":"^\\/Doc\\/?$","segments":[[{"content":"Doc","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Doc.astro","pathname":"/Doc","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"inline","content":".mermaid-fb[data-astro-cid-uxa46hqi]{background:var(--Card);border-radius:0;padding:1rem;margin:1.5rem 0;overflow-x:auto}.mermaid-fb[data-astro-cid-uxa46hqi] svg[data-astro-cid-uxa46hqi]{max-width:100%;height:auto}.mermaid-fb-error[data-astro-cid-uxa46hqi]{color:#d1242f;font-family:monospace;font-size:.85em;padding:.5rem}\n"},{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Doc/[...Slug]","isIndex":false,"type":"page","pattern":"^\\/Doc(?:\\/(.*?))?\\/?$","segments":[[{"content":"Doc","dynamic":false,"spread":false}],[{"content":"...Slug","dynamic":true,"spread":true}]],"params":["...Slug"],"component":"Source/pages/Doc/[...Slug].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Download","isIndex":false,"type":"page","pattern":"^\\/Download\\/?$","segments":[[{"content":"Download","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Download.astro","pathname":"/Download","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Element/[Slug]","isIndex":false,"type":"page","pattern":"^\\/Element\\/([^/]+?)\\/?$","segments":[[{"content":"Element","dynamic":false,"spread":false}],[{"content":"Slug","dynamic":true,"spread":false}]],"params":["Slug"],"component":"Source/pages/Element/[Slug].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Elements","isIndex":false,"type":"page","pattern":"^\\/Elements\\/?$","segments":[[{"content":"Elements","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Elements.astro","pathname":"/Elements","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Experience","isIndex":false,"type":"page","pattern":"^\\/Experience\\/?$","segments":[[{"content":"Experience","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Experience.astro","pathname":"/Experience","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Glossary","isIndex":false,"type":"page","pattern":"^\\/Glossary\\/?$","segments":[[{"content":"Glossary","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Glossary.astro","pathname":"/Glossary","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Legal/Privacy","isIndex":false,"type":"page","pattern":"^\\/Legal\\/Privacy\\/?$","segments":[[{"content":"Legal","dynamic":false,"spread":false}],[{"content":"Privacy","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Legal/Privacy.astro","pathname":"/Legal/Privacy","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Legal/Term","isIndex":false,"type":"page","pattern":"^\\/Legal\\/Term\\/?$","segments":[[{"content":"Legal","dynamic":false,"spread":false}],[{"content":"Term","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Legal/Term.astro","pathname":"/Legal/Term","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/License","isIndex":false,"type":"page","pattern":"^\\/License\\/?$","segments":[[{"content":"License","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/License.astro","pathname":"/License","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Motion","isIndex":false,"type":"page","pattern":"^\\/Motion\\/?$","segments":[[{"content":"Motion","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Motion.astro","pathname":"/Motion","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/OAuth/Success","isIndex":false,"type":"page","pattern":"^\\/OAuth\\/Success\\/?$","segments":[[{"content":"OAuth","dynamic":false,"spread":false}],[{"content":"Success","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/OAuth/Success.astro","pathname":"/OAuth/Success","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[],"routeData":{"route":"/OpenGraph/[...Slug].png","isIndex":false,"type":"endpoint","pattern":"^\\/OpenGraph\\/(.*?)\\.png$","segments":[[{"content":"OpenGraph","dynamic":false,"spread":false}],[{"content":"...Slug","dynamic":true,"spread":true},{"content":".png","dynamic":false,"spread":false}]],"params":["...Slug"],"component":"Source/pages/OpenGraph/[...Slug].png.ts","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[],"routeData":{"route":"/OpenGraph.png","isIndex":false,"type":"endpoint","pattern":"^\\/OpenGraph\\.png$","segments":[[{"content":"OpenGraph.png","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/OpenGraph.png.ts","pathname":"/OpenGraph.png","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Portal","isIndex":false,"type":"page","pattern":"^\\/Portal\\/?$","segments":[[{"content":"Portal","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Portal.astro","pathname":"/Portal","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Progress","isIndex":false,"type":"page","pattern":"^\\/Progress\\/?$","segments":[[{"content":"Progress","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Progress.astro","pathname":"/Progress","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Protocol","isIndex":false,"type":"page","pattern":"^\\/Protocol\\/?$","segments":[[{"content":"Protocol","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Protocol.astro","pathname":"/Protocol","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Specimen/Reference","isIndex":false,"type":"page","pattern":"^\\/Specimen\\/Reference\\/?$","segments":[[{"content":"Specimen","dynamic":false,"spread":false}],[{"content":"Reference","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Specimen/Reference.astro","pathname":"/Specimen/Reference","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Specimen/States","isIndex":false,"type":"page","pattern":"^\\/Specimen\\/States\\/?$","segments":[[{"content":"Specimen","dynamic":false,"spread":false}],[{"content":"States","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Specimen/States.astro","pathname":"/Specimen/States","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Specimen","isIndex":false,"type":"page","pattern":"^\\/Specimen\\/?$","segments":[[{"content":"Specimen","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Specimen.astro","pathname":"/Specimen","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Status","isIndex":false,"type":"page","pattern":"^\\/Status\\/?$","segments":[[{"content":"Status","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Status.astro","pathname":"/Status","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/System","isIndex":false,"type":"page","pattern":"^\\/System\\/?$","segments":[[{"content":"System","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/System.astro","pathname":"/System","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Trust","isIndex":false,"type":"page","pattern":"^\\/Trust\\/?$","segments":[[{"content":"Trust","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Trust.astro","pathname":"/Trust","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Verify","isIndex":false,"type":"page","pattern":"^\\/Verify\\/?$","segments":[[{"content":"Verify","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Verify.astro","pathname":"/Verify","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"inline","content":"body,html{margin:0;padding:0;background:var(--Background,#f2ede3)}.visit-record[data-astro-cid-t4lllsio]{max-width:44rem;margin:14vh auto 0;padding:0 1.5rem 4rem;color:#1c1c1e;font:400 14px/1.65 ui-monospace,IBM Plex Mono,SFMono-Regular,Menlo,monospace}.visit-record__head[data-astro-cid-t4lllsio]{display:flex;justify-content:space-between;gap:1rem;margin:0;padding-bottom:.5rem;border-bottom:1px solid #1c1c1e33;font-size:13px;letter-spacing:.08em;text-transform:uppercase}.visit-record__route[data-astro-cid-t4lllsio]{color:#70685b}.visit-record__state[data-astro-cid-t4lllsio]{margin:1.75rem 0 0;font-size:13px;letter-spacing:.08em}.visit-record__rows[data-astro-cid-t4lllsio]{margin:1.25rem 0 0;padding:0}.visit-record__rows[data-astro-cid-t4lllsio]>div[data-astro-cid-t4lllsio]{display:grid;grid-template-columns:minmax(0,9rem) minmax(0,1fr);gap:1rem;padding:.6rem 0;border-top:1px solid #1c1c1e1f}.visit-record__rows[data-astro-cid-t4lllsio] dt[data-astro-cid-t4lllsio]{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#70685b}.visit-record__rows[data-astro-cid-t4lllsio] dd[data-astro-cid-t4lllsio]{margin:0}.visit-record__note[data-astro-cid-t4lllsio]{margin:1.5rem 0 0;font-size:13px;color:#70685b}.visit-record__back[data-astro-cid-t4lllsio]{margin:2rem 0 0}.visit-record[data-astro-cid-t4lllsio] a[data-astro-cid-t4lllsio]{color:#1c1c1e;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}@media(width<=30rem){.visit-record__rows[data-astro-cid-t4lllsio]>div[data-astro-cid-t4lllsio]{grid-template-columns:minmax(0,1fr);gap:.25rem}}\n"}],"routeData":{"route":"/Visit","isIndex":false,"type":"page","pattern":"^\\/Visit\\/?$","segments":[[{"content":"Visit","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Visit.astro","pathname":"/Visit","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/Workflow","isIndex":false,"type":"page","pattern":"^\\/Workflow\\/?$","segments":[[{"content":"Workflow","dynamic":false,"spread":false}]],"params":[],"component":"Source/pages/Workflow.astro","pathname":"/Workflow","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.CAUoa78w.js"}],"styles":[{"type":"external","src":"_astro/Base.BVd3a6X9.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"Source/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"serverLike":false,"middlewareMode":"classic","site":"https://editor.land","base":"/","serverIslandRoutePrefix":"/_server-islands/","trailingSlash":"ignore","compressHTML":false,"componentMetadata":[["/Source/pages/Contact/Amend.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Claim.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Deals.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Erase.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Guard.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Hails.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Leave.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Legal.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Lodge.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Pause.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Query.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Reach.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Scout.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/Sale.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contact/index.astro",{"propagation":"none","containsHead":true}],["/Source/pages/404.astro",{"propagation":"none","containsHead":true}],["/Source/pages/About.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Account/ForgotPassword.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Account/ResetPassword.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Account/SignIn.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Account/SignUp.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Account/index.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Blog.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Blog/[Slug].astro",{"propagation":"none","containsHead":true}],["/Source/pages/Compare.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Compatibility.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contents.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Contributing.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Dashboard.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Doc.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Doc/Rust.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Doc/[...Slug].astro",{"propagation":"none","containsHead":true}],["/Source/pages/Download.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Element/[Slug].astro",{"propagation":"none","containsHead":true}],["/Source/pages/Elements.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Experience.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Glossary.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Legal/Privacy.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Legal/Term.astro",{"propagation":"none","containsHead":true}],["/Source/pages/License.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Motion.astro",{"propagation":"none","containsHead":true}],["/Source/pages/OAuth/Success.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Portal.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Progress.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Protocol.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Specimen.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Specimen/Reference.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Specimen/States.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Status.astro",{"propagation":"none","containsHead":true}],["/Source/pages/System.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Trust.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Verify.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Workflow.astro",{"propagation":"none","containsHead":true}],["/Source/pages/index.astro",{"propagation":"none","containsHead":true}],["/Source/pages/Visit.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(function(){let e=(e,t)=>{let n=async()=>{await(await e())()},r=typeof t.value==`object`?t.value:void 0,i={timeout:r==null?void 0:r.timeout};`requestIdleCallback`in window?window.requestIdleCallback(n,i):setTimeout(n,i.timeout||200)};(self.Astro||(self.Astro={})).idle=e,window.dispatchEvent(new Event(`astro:idle`))})();"],["load","(function(){let e=async e=>{await(await e())()};(self.Astro||(self.Astro={})).load=e,window.dispatchEvent(new Event(`astro:load`))})();"],["media","(function(){let e=(e,t)=>{let n=async()=>{await(await e())()};if(t.value){let e=matchMedia(t.value);e.matches?n():e.addEventListener(`change`,n,{once:!0})}};(self.Astro||(self.Astro={})).media=e,window.dispatchEvent(new Event(`astro:media`))})();"],["only","(function(){let e=async e=>{await(await e())()};(self.Astro||(self.Astro={})).only=e,window.dispatchEvent(new Event(`astro:only`))})();"],["visible","(function(){let e=(e,t,n)=>{let r=async()=>{await(await e())()},i=typeof t.value==`object`?t.value:void 0,a={rootMargin:i==null?void 0:i.rootMargin},o=new IntersectionObserver(e=>{for(let t of e)if(t.isIntersecting){o.disconnect(),r();break}},a);for(let e of n.children)o.observe(e)};(self.Astro||(self.Astro={})).visible=e,window.dispatchEvent(new Event(`astro:visible`))})();"]],"entryModules":{"astro/entrypoints/prerender":"prerender-entry.C2J649IM.mjs","\u0000virtual:astro:page:Source/pages/404@_@astro":"chunks/404_DP39qQkE.mjs","\u0000virtual:astro:page:Source/pages/About@_@astro":"chunks/About_DohkcPPj.mjs","/Source/Library/I18n/Locale/Fr/Account.json":"_astro/Account.B1Zb_LZP.js","/Source/Library/I18n/Locale/De/Account.json":"_astro/Account.Br6E2GDT.js","/Source/Library/I18n/Locale/Bg/Account.json":"_astro/Account.DDdKKP7L.js","/Source/Library/I18n/Locale/Es/Account.json":"_astro/Account.CGLe9Tr-.js","/Source/Library/I18n/Locale/En/Account.json":"_astro/Account.DBQfQdWr.js","\u0000virtual:astro:page:Source/pages/Contact/Amend@_@astro":"chunks/Amend_BXXlT67R.mjs","/Source/Function/Configuration/Auth.ts":"chunks/Auth_BFOizXBP.mjs","/Source/Library/I18n/Locale/Es/Blog.json":"_astro/Blog.FIg_TdQ_.js","\u0000virtual:astro:page:Source/pages/Blog@_@astro":"chunks/Blog_BSAADGUT.mjs","/Source/Library/I18n/Locale/En/Blog.json":"_astro/Blog.COHwZYx-.js","/Source/Library/I18n/Locale/Bg/Blog.json":"_astro/Blog.siYrppmo.js","/Source/Library/I18n/Locale/De/Blog.json":"_astro/Blog.DNAdmUb5.js","/Source/Library/I18n/Locale/Fr/Blog.json":"_astro/Blog.CNAbDKfV.js","\u0000virtual:astro:page:Source/pages/Contact/Claim@_@astro":"chunks/Claim_Ukk9HAv7.mjs","/Source/Library/I18n/Locale/De/Common.json":"_astro/Common.C5gJTUtO.js","/Source/Library/I18n/Locale/Bg/Common.json":"_astro/Common.DG-NM1x7.js","/Source/Library/I18n/Locale/En/Common.json":"_astro/Common.BEiuoXmi.js","/Source/Library/I18n/Locale/Es/Common.json":"_astro/Common.CHvYe3ki.js","/Source/Library/I18n/Locale/Fr/Common.json":"_astro/Common.BSkahRf7.js","\u0000virtual:astro:page:Source/pages/Compare@_@astro":"chunks/Compare_B04d1KWO.mjs","\u0000virtual:astro:page:Source/pages/Compatibility@_@astro":"chunks/Compatibility_B4TFcefP.mjs","\u0000virtual:astro:page:Source/pages/Contents@_@astro":"chunks/Contents_CRkkSo49.mjs","\u0000virtual:astro:page:Source/pages/Contributing@_@astro":"chunks/Contributing_BjoeO3qZ.mjs","\u0000virtual:astro:page:Source/pages/Dashboard@_@astro":"chunks/Dashboard_ekcAkD31.mjs","\u0000virtual:astro:page:Source/pages/Contact/Deals@_@astro":"chunks/Deals_Dg-0h6ZH.mjs","/Source/Library/I18n/Locale/En/Doc.json":"_astro/Doc.dhf6VRDs.js","/Source/Library/I18n/Locale/Es/Doc.json":"_astro/Doc.CLWCuoIf.js","\u0000virtual:astro:page:Source/pages/Doc@_@astro":"chunks/Doc_CXqg1egw.mjs","/Source/Library/I18n/Locale/Bg/Doc.json":"_astro/Doc.DRnkAaXi.js","/Source/Library/I18n/Locale/Fr/Doc.json":"_astro/Doc.C0x-pxJo.js","/Source/Library/I18n/Locale/De/Doc.json":"_astro/Doc.CLe7FL3M.js","/Source/Library/I18n/Locale/Bg/Download.json":"_astro/Download.DkY9zGks.js","/Source/Library/I18n/Locale/Fr/Download.json":"_astro/Download.CAHClGl2.js","/Source/Library/I18n/Locale/Es/Download.json":"_astro/Download.NwcVG4n3.js","/Source/Library/I18n/Locale/En/Download.json":"_astro/Download.NIqeYncR.js","\u0000virtual:astro:page:Source/pages/Download@_@astro":"chunks/Download_p7fvxpUe.mjs","/Source/Library/I18n/Locale/De/Download.json":"_astro/Download.FkdN2U9J.js","\u0000virtual:astro:page:Source/pages/Elements@_@astro":"chunks/Elements_CAOBTYnW.mjs","\u0000virtual:astro:page:Source/pages/Contact/Erase@_@astro":"chunks/Erase_BsUwEp6y.mjs","\u0000virtual:astro:page:Source/pages/Experience@_@astro":"chunks/Experience_BOSyRScv.mjs","/Source/Library/I18n/Locale/En/Footer.json":"_astro/Footer.DGMqYJHB.js","/Source/Library/I18n/Locale/Bg/Footer.json":"_astro/Footer.bEWQeeHL.js","/Source/Library/I18n/Locale/Es/Footer.json":"_astro/Footer.DIdDqrbh.js","/Source/Library/I18n/Locale/Fr/Footer.json":"_astro/Footer.DDsAhmz-.js","/Source/Library/I18n/Locale/De/Footer.json":"_astro/Footer.Kwj7ICEP.js","\u0000virtual:astro:page:Source/pages/Account/ForgotPassword@_@astro":"chunks/ForgotPassword_Dc-5e-NH.mjs","\u0000virtual:astro:page:Source/pages/Glossary@_@astro":"chunks/Glossary_DhLQxtwd.mjs","\u0000virtual:astro:page:Source/pages/Contact/Guard@_@astro":"chunks/Guard_Bxf01zni.mjs","\u0000virtual:astro:page:Source/pages/Contact/Hails@_@astro":"chunks/Hails_DvYKkrc3.mjs","/Source/Library/I18n/Locale/Fr/Header.json":"_astro/Header.BexAwDLi.js","/Source/Library/I18n/Locale/En/Header.json":"_astro/Header.Bdm4IGFC.js","/Source/Library/I18n/Locale/De/Header.json":"_astro/Header.qXdGJLCs.js","/Source/Library/I18n/Locale/Es/Header.json":"_astro/Header.Bblh9VsB.js","/Source/Library/I18n/Locale/Bg/Header.json":"_astro/Header.BsbysgWK.js","/Source/Library/I18n/Locale/Bg/Home.json":"_astro/Home.DW5yBSVk.js","/Source/Library/I18n/Locale/De/Home.json":"_astro/Home.Ca2TCxud.js","/Source/Library/I18n/Locale/Es/Home.json":"_astro/Home.CNBux_uT.js","/Source/Library/I18n/Locale/Fr/Home.json":"_astro/Home.DVKDmKlo.js","/Source/Library/I18n/Locale/En/Home.json":"_astro/Home.Bt_CgCrT.js","/Source/Function/Configuration/Lab.mjs":"chunks/Lab_mf1WANGa.mjs","/Source/Content/Record/Land.ts":"chunks/Land_CYvl1M5k.mjs","\u0000virtual:astro:page:Source/pages/Contact/Leave@_@astro":"chunks/Leave_kv1sVHIr.mjs","\u0000virtual:astro:page:Source/pages/Contact/Legal@_@astro":"chunks/Legal_DUutnCb_.mjs","\u0000virtual:astro:page:Source/pages/License@_@astro":"chunks/License_DfhWrmG-.mjs","\u0000virtual:astro:page:Source/pages/Contact/Lodge@_@astro":"chunks/Lodge_DWEN_8jo.mjs","/Source/Library/I18n/Locale/Bg/Meta.json":"_astro/Meta.DJNtn71b.js","/Source/Library/I18n/Locale/Fr/Meta.json":"_astro/Meta.EYrcLJZ_.js","/Source/Library/I18n/Locale/En/Meta.json":"_astro/Meta.Bb9A-6EI.js","/Source/Library/I18n/Locale/De/Meta.json":"_astro/Meta.DUw3yHHM.js","/Source/Library/I18n/Locale/Es/Meta.json":"_astro/Meta.DWnlrvDz.js","\u0000virtual:astro:page:Source/pages/Motion@_@astro":"chunks/Motion_CJnHW7EN.mjs","/Source/Function/Configuration/Noise.ts":"_astro/Noise.DUhVeS1G.js","/Source/Function/OpenGraph.ts":"chunks/OpenGraph_BcJndVO9.mjs","\u0000virtual:astro:page:Source/pages/OpenGraph.png@_@ts":"chunks/OpenGraph_DWtaKGcg.mjs","/Source/Function/OpenGraph/PageMetadata.ts":"chunks/PageMetadata_BKYoGR7f.mjs","\u0000virtual:astro:page:Source/pages/Contact/Pause@_@astro":"chunks/Pause_4iRLx0an.mjs","\u0000virtual:astro:page:Source/pages/Portal@_@astro":"chunks/Portal_DR0ggRVM.mjs","\u0000virtual:astro:page:Source/pages/Legal/Privacy@_@astro":"chunks/Privacy_DAjYLhtB.mjs","\u0000virtual:astro:page:Source/pages/Progress@_@astro":"chunks/Progress_0VGGvqHa.mjs","\u0000virtual:astro:page:Source/pages/Protocol@_@astro":"chunks/Protocol_Cowrlhzp.mjs","\u0000virtual:astro:page:Source/pages/Contact/Query@_@astro":"chunks/Query_C2EbkpK1.mjs","\u0000virtual:astro:page:Source/pages/Contact/Reach@_@astro":"chunks/Reach_DyP0cvkA.mjs","\u0000virtual:astro:page:Source/pages/Specimen/Reference@_@astro":"chunks/Reference_7s2KlUjV.mjs","\u0000virtual:astro:page:Source/pages/Account/ResetPassword@_@astro":"chunks/ResetPassword_B4hV5-m6.mjs","\u0000virtual:astro:page:Source/pages/Doc/Rust@_@astro":"chunks/Rust_CYUmltbJ.mjs","\u0000virtual:astro:page:Source/pages/Contact/Sale@_@astro":"chunks/Sale_CKRZ1_2b.mjs","\u0000virtual:astro:page:Source/pages/Contact/Scout@_@astro":"chunks/Scout_BDz_Utw3.mjs","\u0000virtual:astro:page:Source/pages/Account/SignIn@_@astro":"chunks/SignIn_CTps2N2X.mjs","\u0000virtual:astro:page:Source/pages/Account/SignUp@_@astro":"chunks/SignUp_BpxCiv-U.mjs","\u0000virtual:astro:page:Source/pages/Specimen@_@astro":"chunks/Specimen_CpOj-9L2.mjs","/Source/Function/Noise/Staccato.ts":"_astro/Staccato.DpXrR93f.js","\u0000virtual:astro:page:Source/pages/Specimen/States@_@astro":"chunks/States_D8UV4J6O.mjs","\u0000virtual:astro:page:Source/pages/Status@_@astro":"chunks/Status_BWDIR-uD.mjs","\u0000virtual:astro:page:Source/pages/OAuth/Success@_@astro":"chunks/Success_DhsZOvY-.mjs","\u0000virtual:astro:page:Source/pages/System@_@astro":"chunks/System_CZCQ4g9z.mjs","\u0000virtual:astro:page:Source/pages/Legal/Term@_@astro":"chunks/Term_J-ZzAalm.mjs","\u0000virtual:astro:page:Source/pages/Trust@_@astro":"chunks/Trust_BINbInW8.mjs","/Source/Function/Noise/Turbulence.ts":"_astro/Turbulence.D31SJNK4.js","/Source/Library/I18n/Locale/Es/Verify.json":"_astro/Verify.0QQgUzbT.js","\u0000virtual:astro:page:Source/pages/Verify@_@astro":"chunks/Verify_CDZzOz4n.mjs","/Source/Library/I18n/Locale/Fr/Verify.json":"_astro/Verify.UN3xpvMk.js","/Source/Library/I18n/Locale/Bg/Verify.json":"_astro/Verify.DOVoFJzo.js","/Source/Library/I18n/Locale/En/Verify.json":"_astro/Verify.CVwNMVAR.js","/Source/Library/I18n/Locale/De/Verify.json":"_astro/Verify.HNCsA_0e.js","\u0000virtual:astro:page:Source/pages/Visit@_@astro":"chunks/Visit_R3J3ykhP.mjs","\u0000virtual:astro:page:Source/pages/Workflow@_@astro":"chunks/Workflow_DWKDPn7Q.mjs","\u0000virtual:astro:page:Source/pages/OpenGraph/[...Slug].png@_@ts":"chunks/_...Slug__B3cj8rOI.mjs","\u0000virtual:astro:page:Source/pages/Doc/[...Slug]@_@astro":"chunks/_.._CLHH1nbg.mjs","\u0000virtual:astro:page:Source/pages/Element/[Slug]@_@astro":"chunks/_Slug__BWeqsvjy.mjs","\u0000virtual:astro:page:Source/pages/Blog/[Slug]@_@astro":"chunks/_Slug__Cii_Nuay.mjs","\u0000astro:collection-storage":"chunks/_astro_collection-storage_D8QZHt35.mjs","\u0000astro:collections-metadata":"chunks/_astro_collections-metadata_BUTDIUjM.mjs","\u0000astro:content":"chunks/_astro_content_C5v5cQKI.mjs","\u0000astro:data-layer-content":"chunks/_astro_data-layer-content_DUzI-2_H.mjs","\u0000noop-middleware":"chunks/_noop-middleware_D5dhqGDj.mjs","\u0000virtual:astro:get-image":"chunks/_virtual_astro_get-image_DMSkWNWj.mjs","\u0000virtual:astro:server-island-manifest":"chunks/_virtual_astro_server-island-manifest_BhTW5IeR.mjs","\u0000virtual:astro:session-driver":"chunks/_virtual_astro_session-driver_BWWe3pKI.mjs","/.astro/content-assets.mjs":"chunks/content-assets_CLeMUEVR.mjs","/.astro/content-modules.mjs":"chunks/content-modules_DYcV8QGo.mjs","\u0000virtual:astro:page:Source/pages/Account/index@_@astro":"chunks/index_10vaxItg.mjs","\u0000virtual:astro:page:Source/pages/Contact/index@_@astro":"chunks/index_Bb4tgMhG.mjs","\u0000virtual:astro:page:Source/pages/index@_@astro":"chunks/index_DbanUMN0.mjs","\u0000virtual:astro:actions/noop-entrypoint":"chunks/noop-entrypoint_CxXy0p4B.mjs","D:/Developer/node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_BYEUdd-b.mjs","D:/Developer/node_modules/.pnpm/@astrojs+react-renderer@0.1_23b900d409a5ef354f2bf20ee8028573/node_modules/@astrojs/react-renderer/dist/vnode-children.js":"chunks/vnode-children_C5dYvUZD.mjs","/Source/Component/Auth/Account.tsx":"_astro/Account.-cseHDE7.js","/Source/Background.astro?astro&type=script&index=0&lang.ts":"_astro/Background.astro_astro_type_script_index_0_lang.C2ci7KkB.js","/Source/Component/Auth/Banner.tsx":"_astro/Banner.CM4cFA6T.js","/Source/Layout/Base.astro?astro&type=script&index=0&lang.ts":"_astro/Base.astro_astro_type_script_index_0_lang.T061n2fO.js","/Source/Layout/Base.astro?astro&type=script&index=1&lang.ts":"_astro/Base.astro_astro_type_script_index_1_lang.f75waNvV.js","/Source/Layout/Base.astro?astro&type=script&index=2&lang.ts":"_astro/Base.astro_astro_type_script_index_2_lang.DZou44ds.js","/Source/Component/Download/BuildStrategies.tsx":"_astro/BuildStrategies.CfGxo0T6.js","/Source/Component/Auth/Callback.tsx":"_astro/Callback.CJbiOpQo.js","/Source/pages/Contributing.astro?astro&type=script&index=0&lang.ts":"_astro/Contributing.astro_astro_type_script_index_0_lang.BBs4LQGW.js","/Source/pages/Contributing.astro?astro&type=script&index=1&lang.ts":"_astro/Contributing.astro_astro_type_script_index_1_lang.oC0edNrk.js","/Source/pages/Dashboard.astro?astro&type=script&index=0&lang.ts":"_astro/Dashboard.astro_astro_type_script_index_0_lang.WmBNvX8n.js","/Source/Component/Doc/DocArticle.astro?astro&type=script&index=0&lang.ts":"_astro/DocArticle.astro_astro_type_script_index_0_lang.BFdtaLy0.js","/Source/Component/Doc/DocContents.astro?astro&type=script&index=0&lang.ts":"_astro/DocContents.astro_astro_type_script_index_0_lang.CHIGCs3S.js","/Source/Component/Dynamic/DynamicContactForm.tsx":"_astro/DynamicContactForm.DZMtId2F.js","/Source/Component/Dynamic/DynamicDocSidebar.tsx":"_astro/DynamicDocSidebar.CyKD290k.js","/Source/Component/Dynamic/DynamicHeroSection.tsx":"_astro/DynamicHeroSection.UNKT252J.js","/Source/Component/Dynamic/DynamicRichText.tsx":"_astro/DynamicRichText.CmFhx_rI.js","/Source/Component/Download/DynamicTransparency.tsx":"_astro/DynamicTransparency.DxXgPIzn.js","/Source/Component/Auth/Form.tsx":"_astro/Form.DDjZ3pb7.js","/Source/Component/Layout/Header.tsx":"_astro/Header.rulmT-jN.js","/Source/pages/License.astro?astro&type=script&index=0&lang.ts":"_astro/License.astro_astro_type_script_index_0_lang.BBs4LQGW.js","/Source/pages/License.astro?astro&type=script&index=1&lang.ts":"_astro/License.astro_astro_type_script_index_1_lang.oC0edNrk.js","/Source/Component/Layout/LocaleSwitcher.tsx":"_astro/LocaleSwitcher.BUAHt76S.js","/Source/Component/UI/Matrix/MatrixControl.tsx":"_astro/MatrixControl.DSYkrWQy.js","/Source/Component/Dynamic/MermaidFallback.astro?astro&type=script&index=0&lang.ts":"_astro/MermaidFallback.astro_astro_type_script_index_0_lang.-6jpp7bw.js","/Source/Component/Motion/MotionOrigin.tsx":"_astro/MotionOrigin.lOV9qO3A.js","/Source/Component/UI/Palette/Palette.tsx":"_astro/Palette.nL3EIJ10.js","/Source/pages/Legal/Privacy.astro?astro&type=script&index=0&lang.ts":"_astro/Privacy.astro_astro_type_script_index_0_lang.oC0edNrk.js","/Source/Component/Auth/Profile.tsx":"_astro/Profile.D-fzdfZJ.js","/Source/Component/Record/RecordTranscript.astro?astro&type=script&index=0&lang.ts":"_astro/RecordTranscript.astro_astro_type_script_index_0_lang.C1Hsz2ql.js","/Source/Component/Record/RecordWell.astro?astro&type=script&index=0&lang.ts":"_astro/RecordWell.astro_astro_type_script_index_0_lang.BN5owlE5.js","/Source/Component/UI/RichText.tsx":"_astro/RichText.Dwb16aCq.js","/Source/Component/Doc/RustViewer.astro?astro&type=script&index=0&lang.ts":"_astro/RustViewer.astro_astro_type_script_index_0_lang.DlbBa2e_.js","/Source/Component/Dashboard/Scan.tsx":"_astro/Scan.DbP7Guut.js","/Source/Component/Specimen/SpecimenDisplay.tsx":"_astro/SpecimenDisplay.Cwnjv5Td.js","/Source/Component/Specimen/SpecimenField.tsx":"_astro/SpecimenField.BtY-jz9q.js","/Source/Component/Specimen/SpecimenGallery.astro?astro&type=script&index=0&lang.ts":"_astro/SpecimenGallery.astro_astro_type_script_index_0_lang.BtVV100U.js","/Source/Component/Specimen/SpecimenOverlay.tsx":"_astro/SpecimenOverlay.Hs3dnF4M.js","/Source/Component/Specimen/SpecimenReference.astro?astro&type=script&index=0&lang.ts":"_astro/SpecimenReference.astro_astro_type_script_index_0_lang.ulHaM6nx.js","/Source/pages/OAuth/Success.astro?astro&type=script&index=0&lang.ts":"_astro/Success.astro_astro_type_script_index_0_lang.Xp2X-1Ow.js","/Source/pages/Legal/Term.astro?astro&type=script&index=0&lang.ts":"_astro/Term.astro_astro_type_script_index_0_lang.oC0edNrk.js","/Source/Component/Dashboard/User.tsx":"_astro/User._yGIliFw.js","/Source/Component/Auth/Verify.tsx":"_astro/Verify.BZU9rFCY.js","@astrojs/react/client.js":"_astro/client.Cf0suPw6.js","astro:scripts/page.js":"_astro/page.CAUoa78w.js","/Source/Function/Route/Policy.ts":"_astro/Policy.BUUlCNwg.js","/Source/Function/Route/Register.ts":"_astro/Register.C5wl3xdS.js","/Source/Library/Document/WireWells.ts":"_astro/WireWells.DZNfbJN-.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-gitgrap_5d75822f8dd21a7fa1c311b845d35f41/node_modules/@mermaid-js/diagram-gitgraph/dist/ascii.js":"_astro/ascii.0Yj_dIwG.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-eventmo_5cfd6218ed8b6bbf8ff9adae42b6c184/node_modules/@mermaid-js/diagram-eventmodeling/dist/ascii.js":"_astro/ascii.75NG9uHQ.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-treevie_1691365d26389f9cd2b75ee8f3481c5c/node_modules/@mermaid-js/diagram-treeview/dist/ascii.js":"_astro/ascii.9knQ0fLx.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-treemap_f666ba0385a0855e0012fab6b111a1f9/node_modules/@mermaid-js/diagram-treemap/dist/ascii.js":"_astro/ascii.B-2_sv2m.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-cynefin_ead94d6ae38880aeab16decbf73f10b9/node_modules/@mermaid-js/diagram-cynefin/dist/ascii.js":"_astro/ascii.B4q3ubXC.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-flowcha_c697ab56ac3c2d3f51f5baabfe54e250/node_modules/@mermaid-js/diagram-flowchart/dist/ascii.js":"_astro/ascii.B5mqQO76.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-kanban@_6077b48de5600e4df2b18b2eddbc58f2/node_modules/@mermaid-js/diagram-kanban/dist/ascii.js":"_astro/ascii.BBwOnuOK.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-mindmap_3b1c91bc4f56308813a4b8752be03038/node_modules/@mermaid-js/diagram-mindmap/dist/ascii.js":"_astro/ascii.BGeGeHOb.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-usecase_dc18b71268b0e0785503b45955c7f447/node_modules/@mermaid-js/diagram-usecase/dist/ascii.js":"_astro/ascii.BHx4Sp39.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-pie@13._866547f37d9348a929fe1b7745a686dd/node_modules/@mermaid-js/diagram-pie/dist/ascii.js":"_astro/ascii.BIpVrlWb.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-block@1_4c43596ac096aca6d0c735656ff9a1a2/node_modules/@mermaid-js/diagram-block/dist/ascii.js":"_astro/ascii.BJ-o17SW.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-agentfl_a444edf3ac420cd0f6179db45a88fec6/node_modules/@mermaid-js/diagram-agentflow/dist/ascii.js":"_astro/ascii.BKxMMKeS.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-state@1_bbac06aaadaeb41a5c2a9ab24c33889b/node_modules/@mermaid-js/diagram-state/dist/ascii.js":"_astro/ascii.BPi3kL2g.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-packet@_28815c8cce5644149c57b9cd4ca70b81/node_modules/@mermaid-js/diagram-packet/dist/ascii.js":"_astro/ascii.BW57vuM_.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-info@13_4baf1cfc774f00a1a615814ac3fcd6a7/node_modules/@mermaid-js/diagram-info/dist/ascii.js":"_astro/ascii.BXt4laVG.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-c4@13.0_b6c4c37f06a9157f8d353c86d69ebc53/node_modules/@mermaid-js/diagram-c4/dist/ascii.js":"_astro/ascii.Bp5wubZP.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-zenuml@_a22d8032c0f5cd99094d3f02d2ec26c1/node_modules/@mermaid-js/diagram-zenuml/dist/ascii.js":"_astro/ascii.Btpvq-oW.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-sequenc_e5ac5a6d82ef8f27a620776485b0d98e/node_modules/@mermaid-js/diagram-sequence/dist/ascii.js":"_astro/ascii.ByXekEql.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-wardley_d510ae8cf40f02e5a56425d5981f2686/node_modules/@mermaid-js/diagram-wardley/dist/ascii.js":"_astro/ascii.C6Ohq-Yz.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-venn@13_cc6df030ea430936f5ab20bbec88b3da/node_modules/@mermaid-js/diagram-venn/dist/ascii.js":"_astro/ascii.CaUJw2mi.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-sankey@_bff9268477e0f5eb32643b84b4459718/node_modules/@mermaid-js/diagram-sankey/dist/ascii.js":"_astro/ascii.CbDtx_Ht.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-xychart_1c57bdd7a17644463d8d010f9931f5ce/node_modules/@mermaid-js/diagram-xychart/dist/ascii.js":"_astro/ascii.ChQSH_1F.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-require_40079c68d1daf11e7a11cbb3277e76fc/node_modules/@mermaid-js/diagram-requirement/dist/ascii.js":"_astro/ascii.CouXCAEg.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-archite_32c44392c8dd61ac8872d44311dbcb4d/node_modules/@mermaid-js/diagram-architecture/dist/ascii.js":"_astro/ascii.CxVWbueT.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-ishikaw_0f8986ab481267512b29056e5b8c8161/node_modules/@mermaid-js/diagram-ishikawa/dist/ascii.js":"_astro/ascii.DAjj8UF0.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-railroa_1db1cfb9363ba25493426b4aedc24c0a/node_modules/@mermaid-js/diagram-railroad/dist/ascii.js":"_astro/ascii.DF4hKmbm.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-class@1_104ce910e2d930d3e01641b0145b5fc7/node_modules/@mermaid-js/diagram-class/dist/ascii.js":"_astro/ascii.DRYYTE2j.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-timelin_dabd09418e51d176c83daac99efb27de/node_modules/@mermaid-js/diagram-timeline/dist/ascii.js":"_astro/ascii.D_TXalZa.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-gantt@1_988859f7d23f819afb710e2326cc7985/node_modules/@mermaid-js/diagram-gantt/dist/ascii.js":"_astro/ascii.DfG53U8W.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-json@13_7a19ec15af1ac06ddabdedac8b16ea32/node_modules/@mermaid-js/diagram-json/dist/ascii.js":"_astro/ascii.Dk-8MvXf.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-er@13.0_c3343845b450aa2b1bdcfaaaf468e2bd/node_modules/@mermaid-js/diagram-er/dist/ascii.js":"_astro/ascii.IIFHOBJs.js","D:/Developer/node_modules/.pnpm/@mermaid-js+mermaid-base@13.0.0/node_modules/@mermaid-js/mermaid-base/dist/ascii.js":"_astro/ascii.eA2bFTma.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-quadran_5c00d81c8f408fbe9a30db561b0f74bf/node_modules/@mermaid-js/diagram-quadrant/dist/ascii.js":"_astro/ascii.id3nEpPH.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-radar@1_f8e384d85ff4b17b1f8bcc0085a3a3c3/node_modules/@mermaid-js/diagram-radar/dist/ascii.js":"_astro/ascii.s__UHEFI.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-journey_96bf512385edf7c567d6bdb95f04e5dc/node_modules/@mermaid-js/diagram-journey/dist/ascii.js":"_astro/ascii.t_jk6WIu.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/base.js":"_astro/base.CplBcdPt.js","D:/Developer/node_modules/.pnpm/@mermaid-js+mermaid-base@13.0.0/node_modules/@mermaid-js/mermaid-base/dist/block-pass.js":"_astro/block-pass.BVACAh-P.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/classic-dark.js":"_astro/classic-dark.vqH7mgu0.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/classic.js":"_astro/classic.rO3yJ__w.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/layout/compass/index.js":"_astro/compass.buAME3IJ.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/dark.js":"_astro/dark.nTQQIC1n.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-quadran_5c00d81c8f408fbe9a30db561b0f74bf/node_modules/@mermaid-js/diagram-quadrant/dist/index.js":"_astro/dist.B0xYXctI.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-radar@1_f8e384d85ff4b17b1f8bcc0085a3a3c3/node_modules/@mermaid-js/diagram-radar/dist/index.js":"_astro/dist.B6REFeCZ.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-info@13_4baf1cfc774f00a1a615814ac3fcd6a7/node_modules/@mermaid-js/diagram-info/dist/index.js":"_astro/dist.BLa_h_Nx.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-sequenc_e5ac5a6d82ef8f27a620776485b0d98e/node_modules/@mermaid-js/diagram-sequence/dist/index.js":"_astro/dist.BQa0jv2M.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-cynefin_ead94d6ae38880aeab16decbf73f10b9/node_modules/@mermaid-js/diagram-cynefin/dist/index.js":"_astro/dist.BXykmQ_N.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-sankey@_bff9268477e0f5eb32643b84b4459718/node_modules/@mermaid-js/diagram-sankey/dist/index.js":"_astro/dist.BcHbgZXH.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-journey_96bf512385edf7c567d6bdb95f04e5dc/node_modules/@mermaid-js/diagram-journey/dist/index.js":"_astro/dist.Bg9sQmMv.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-timelin_dabd09418e51d176c83daac99efb27de/node_modules/@mermaid-js/diagram-timeline/dist/index.js":"_astro/dist.Bt5qcNp8.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-archite_32c44392c8dd61ac8872d44311dbcb4d/node_modules/@mermaid-js/diagram-architecture/dist/index.js":"_astro/dist.CCI9AaVb.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-mindmap_3b1c91bc4f56308813a4b8752be03038/node_modules/@mermaid-js/diagram-mindmap/dist/index.js":"_astro/dist.CEuxP8MR.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-venn@13_cc6df030ea430936f5ab20bbec88b3da/node_modules/@mermaid-js/diagram-venn/dist/index.js":"_astro/dist.CFGt3w9r.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-gantt@1_988859f7d23f819afb710e2326cc7985/node_modules/@mermaid-js/diagram-gantt/dist/index.js":"_astro/dist.CFtbVKWi.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-treemap_f666ba0385a0855e0012fab6b111a1f9/node_modules/@mermaid-js/diagram-treemap/dist/index.js":"_astro/dist.CNdIWzz8.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-c4@13.0_b6c4c37f06a9157f8d353c86d69ebc53/node_modules/@mermaid-js/diagram-c4/dist/index.js":"_astro/dist.CR-3ZQic.js","D:/Developer/node_modules/.pnpm/mermaid@13.0.0/node_modules/mermaid/dist/index.js":"_astro/dist.CUeQHK7l.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-state@1_bbac06aaadaeb41a5c2a9ab24c33889b/node_modules/@mermaid-js/diagram-state/dist/index.js":"_astro/dist.C_rSEARD.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-class@1_104ce910e2d930d3e01641b0145b5fc7/node_modules/@mermaid-js/diagram-class/dist/index.js":"_astro/dist.C_wBYlBS.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-railroa_1db1cfb9363ba25493426b4aedc24c0a/node_modules/@mermaid-js/diagram-railroad/dist/index.js":"_astro/dist.CcNCqkSp.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-treevie_1691365d26389f9cd2b75ee8f3481c5c/node_modules/@mermaid-js/diagram-treeview/dist/index.js":"_astro/dist.Cco42PFE.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-json@13_7a19ec15af1ac06ddabdedac8b16ea32/node_modules/@mermaid-js/diagram-json/dist/index.js":"_astro/dist.CcyZ5f-5.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-flowcha_c697ab56ac3c2d3f51f5baabfe54e250/node_modules/@mermaid-js/diagram-flowchart/dist/index.js":"_astro/dist.CwAKOzn7.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-packet@_28815c8cce5644149c57b9cd4ca70b81/node_modules/@mermaid-js/diagram-packet/dist/index.js":"_astro/dist.DIg1dNUN.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-pie@13._866547f37d9348a929fe1b7745a686dd/node_modules/@mermaid-js/diagram-pie/dist/index.js":"_astro/dist.DKWLRi7l.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-agentfl_a444edf3ac420cd0f6179db45a88fec6/node_modules/@mermaid-js/diagram-agentflow/dist/index.js":"_astro/dist.DSzFO97t.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-ishikaw_0f8986ab481267512b29056e5b8c8161/node_modules/@mermaid-js/diagram-ishikawa/dist/index.js":"_astro/dist.DX2ks8u2.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-eventmo_5cfd6218ed8b6bbf8ff9adae42b6c184/node_modules/@mermaid-js/diagram-eventmodeling/dist/index.js":"_astro/dist.DeL2rTvE.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-gitgrap_5d75822f8dd21a7fa1c311b845d35f41/node_modules/@mermaid-js/diagram-gitgraph/dist/index.js":"_astro/dist.DhwG3UbT.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-er@13.0_c3343845b450aa2b1bdcfaaaf468e2bd/node_modules/@mermaid-js/diagram-er/dist/index.js":"_astro/dist.DrsFi3z9.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-usecase_dc18b71268b0e0785503b45955c7f447/node_modules/@mermaid-js/diagram-usecase/dist/index.js":"_astro/dist.DucvjaHc.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-xychart_1c57bdd7a17644463d8d010f9931f5ce/node_modules/@mermaid-js/diagram-xychart/dist/index.js":"_astro/dist.EJjcSuUC.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-require_40079c68d1daf11e7a11cbb3277e76fc/node_modules/@mermaid-js/diagram-requirement/dist/index.js":"_astro/dist.Mblsp0mW.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-block@1_4c43596ac096aca6d0c735656ff9a1a2/node_modules/@mermaid-js/diagram-block/dist/index.js":"_astro/dist.WBgJn9i7.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-wardley_d510ae8cf40f02e5a56425d5981f2686/node_modules/@mermaid-js/diagram-wardley/dist/index.js":"_astro/dist.haK0aTAr.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-zenuml@_a22d8032c0f5cd99094d3f02d2ec26c1/node_modules/@mermaid-js/diagram-zenuml/dist/index.js":"_astro/dist.mlvMq92x.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-kanban@_6077b48de5600e4df2b18b2eddbc58f2/node_modules/@mermaid-js/diagram-kanban/dist/index.js":"_astro/dist.teEcEgXL.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/text/font-tables.js":"_astro/font-tables.Bg2P7gQA.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/forest.js":"_astro/forest.wEqKAvQE.js","D:/Developer/node_modules/.pnpm/firebase@13.5.1_@types+reac_58c78dae54fc9540e927bf097d039e69/node_modules/firebase/app/dist/esm/index.esm.js":"_astro/index.esm.CBXnlosT.js","D:/Developer/node_modules/.pnpm/@mermaid-js+diagram-flowcha_c697ab56ac3c2d3f51f5baabfe54e250/node_modules/@mermaid-js/diagram-flowchart/dist/lanes.js":"_astro/lanes.CLM6CKae.js","D:/Developer/node_modules/.pnpm/@mermaid-js+mermaid-base@13.0.0/node_modules/@mermaid-js/mermaid-base/dist/lazy.js":"_astro/lazy.x6XACPzy.js","D:/Developer/node_modules/.pnpm/@mermaid-js+mermaid-base@13.0.0/node_modules/@mermaid-js/mermaid-base/dist/ascii/load-hook.js":"_astro/load-hook.Clrh1oMd.js","D:/Developer/node_modules/.pnpm/mermaid@13.0.0/node_modules/mermaid/dist/ascii/generated/loaders.js":"_astro/loaders.DPbUzLTK.js","D:/Developer/node_modules/.pnpm/@mermaid-js+mermaid-base@13.0.0/node_modules/@mermaid-js/mermaid-base/dist/manifest-loaders.js":"_astro/manifest-loaders.B6XZyo7a.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/neo-dark.js":"_astro/neo-dark.PvxQ2gtf.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/neo.js":"_astro/neo.D_E083n4.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/neutral.js":"_astro/neutral.uj3K-01t.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/redux-dark-color.js":"_astro/redux-dark-color.B8J7VPt5.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/redux-dark.js":"_astro/redux-dark.CbIUb9FI.js","D:/Developer/node_modules/.pnpm/simplex-noise@4.0.3/node_modules/simplex-noise/dist/esm/simplex-noise.js":"_astro/simplex-noise.Dq3WWTld.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/layout/swimlane/index.js":"_astro/swimlane.BrMA948R.js","D:/Developer/node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/layout/tree/index.js":"_astro/tree.DeO_cltk.js","D:/Developer/node_modules/.pnpm/@mermaid-js+mermaid-base@13.0.0/node_modules/@mermaid-js/mermaid-base/dist/web-fonts.js":"_astro/web-fonts.CznAGNzA.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/Source/Background.astro?astro&type=script&index=0&lang.ts","(()=>{const o=document.querySelector(\"#Layout\");o&&o.classList.add(\"Load\")})();"],["/Source/pages/Dashboard.astro?astro&type=script&index=0&lang.ts","var e=Array.from(document.querySelectorAll('.PageShell__rail .ShellRail__row[href^=\"#\"]')),t=Array.from(document.querySelectorAll(\"[data-region]\"));if(e.length>0&&t.length>0){const r=t=>{for(const r of e)r.hash===`#${t}`?r.setAttribute(\"aria-current\",\"location\"):r.removeAttribute(\"aria-current\")};r(t[0].id);for(const t of e)t.addEventListener(\"click\",()=>{r(t.hash.slice(1))});const o=new IntersectionObserver(e=>{const t=e.filter(e=>e.isIntersecting).sort((e,t)=>e.boundingClientRect.top-t.boundingClientRect.top)[0];t&&r(t.target.id)},{rootMargin:\"-120px 0px -55% 0px\",threshold:0});for(const e of t)o.observe(e)}"],["/Source/Component/Doc/DocContents.astro?astro&type=script&index=0&lang.ts","var t=!1,e=t=>{const e=t.getAttribute(\"data-doc-contents\");if(e&&\"true\"!==e){const t=document.getElementById(e)?.querySelector(\".doc-article__body\");if(t)return t}const o=t.closest(\".doc-layout\")?.querySelector(\".doc-article__body\");if(o)return o;const r=t.closest(\".doc-article\")?.querySelector(\".doc-article__body\");if(r)return r;const n=document.querySelectorAll(\".doc-article__body\");return 1===n.length?n[0]:null},o=(t,e)=>{const o=new Map;for(const u of t.querySelectorAll('a[href^=\"#\"]')){const t=decodeURIComponent((u.getAttribute(\"href\")??\"\").slice(1));if(!t)continue;const e=o.get(t)??[];e.push(u),o.set(t,e)}if(!o.size)return;const r=Array.from(e.querySelectorAll(\"[id]\")).filter(t=>o.has(t.id));if(!r.length)return;if(\"undefined\"==typeof IntersectionObserver)return;const n=new Set;let c=null;const l=t=>{const o=(t=>{for(let o=t.parentElement;o;o=o.parentElement){if(o===document.body||o===document.documentElement)return null;const t=getComputedStyle(o).overflowY;if(/(auto|scroll)/.test(t)&&!(o.scrollHeight<=o.clientHeight+1))return o.contains(e)?null:o}return null})(t);if(!o)return;const r=t.getBoundingClientRect(),n=o.getBoundingClientRect();if(r.top>=n.top&&r.bottom<=n.bottom)return;const c=r.top-n.top;Math.abs(c)<1||(o.scrollTop+=c)},i=t=>{if(t!==c){c=t;for(const[e,r]of o){const o=e===t;for(const t of r)t.classList.toggle(\"doc-contents__link--current\",o),o?t.setAttribute(\"aria-current\",\"location\"):t.removeAttribute(\"aria-current\"),o&&l(t)}}},s=new IntersectionObserver(t=>{for(const e of t)e.isIntersecting?n.add(e.target.id):n.delete(e.target.id);(()=>{for(const t of r)if(n.has(t.id))return void i(t.id)})()},{rootMargin:\"-25% 0px -60% 0px\"});for(const u of r)s.observe(u)};(()=>{if(!t){t=!0;for(const t of Array.from(document.querySelectorAll(\"[data-doc-contents]\"))){const r=e(t);r&&o(t,r)}}})();"],["/Source/Component/Doc/RustViewer.astro?astro&type=script&index=0&lang.ts","var e=e=>{const t=Array.from(e.querySelectorAll(\".doc-rust__tab\")),r=e.querySelector(\".doc-rust__frame\"),a=e.querySelector(\"[data-rust-state]\");if(!t.length)return;const s=(e,r)=>{const a=t.indexOf(e);if(-1===a)return;const s=t[(a+r+t.length)%t.length];s&&(s.focus(),s.click())},c=e=>{const a=e.dataset.rustdocUrl,s=e.dataset.id;var c;a&&r&&(r.src=a,c=e,t.forEach(e=>{const t=e===c;e.setAttribute(\"aria-selected\",t?\"true\":\"false\"),e.tabIndex=t?0:-1,e.classList.toggle(\"doc-rust__tab--active\",t)}),s&&history.replaceState(null,\"\",`#${s}`))};t.forEach(e=>{e.addEventListener(\"click\",()=>c(e)),e.addEventListener(\"keydown\",r=>{switch(r.key){case\"ArrowRight\":case\"ArrowDown\":r.preventDefault(),s(e,1);break;case\"ArrowLeft\":case\"ArrowUp\":r.preventDefault(),s(e,-1);break;case\"Home\":r.preventDefault(),t[0]?.focus(),t[0]?.click();break;case\"End\":{r.preventDefault();const e=t.at(-1);e?.focus(),e?.click();break}}})});r?.addEventListener(\"load\",()=>{e.setAttribute(\"data-state\",\"rest\"),a?.remove()});const o=window.location.hash.slice(1);if(o&&void 0===e.dataset.rustRestored){const r=t.find(e=>e.dataset.id===o);r&&(e.dataset.rustRestored=\"true\",r.click())}};document.querySelectorAll(\"[data-rust-viewer]\").forEach(t=>e(t));"],["/Source/Component/Specimen/SpecimenGallery.astro?astro&type=script&index=0&lang.ts","var e=()=>{const e=window.location.hash.slice(1);if(0===e.length)return;const n=document.getElementById(e);n instanceof HTMLDetailsElement&&(n.open=!0)};e(),window.addEventListener(\"hashchange\",e);"],["/Source/Component/Specimen/SpecimenReference.astro?astro&type=script&index=0&lang.ts","var e=()=>{const e=window.location.hash.slice(1);if(0===e.length)return;const n=document.getElementById(e)?.querySelector(\".reference-entry__fold\");n instanceof HTMLDetailsElement&&(n.open=!0)};e(),window.addEventListener(\"hashchange\",e);"]],"assets":["/404.html","/About/index.html","/Account/ForgotPassword/index.html","/Account/ResetPassword/index.html","/Account/SignIn/index.html","/Account/SignUp/index.html","/Account/index.html","/Asset/Artboard/Foundation Biome.png","/Asset/Artboard/Foundation Land.png","/Asset/Artboard/Foundation OXC.png","/Asset/Artboard/Foundation Tauri.png","/Asset/Artboard/Foundation.png","/Asset/Artboard/Masthead.png","/Asset/Artboard/Service Biome.png","/Asset/Artboard/Service Land.png","/Asset/Artboard/Service OXC.png","/Asset/Artboard/Service Tauri.png","/Asset/Avatar/Glyph/Land.png","/Asset/Avatar/Glyph/Land.svg","/Asset/Avatar/Land.png","/Asset/Avatar/Land.svg","/Asset/Background.svg","/Asset/Dark/Avatar/Glyph/Land.png","/Asset/Dark/Avatar/Glyph/Land.svg","/Asset/Dark/Avatar/Land.png","/Asset/Dark/Avatar/Land.svg","/Asset/Dark/Logo/Glyph/Land.png","/Asset/Dark/Logo/Glyph/Land.svg","/Asset/Dark/Logo/Land.png","/Asset/Dark/Logo/Land.svg","/Asset/Dark/Logo/Square/Glyph/Land.png","/Asset/Dark/Logo/Square/Glyph/Land.svg","/Asset/DesktopLargeRock.webp","/Asset/DesktopRock.webp","/Asset/Logo/Glyph/Land.png","/Asset/Logo/Glyph/Land.svg","/Asset/Logo/Land.png","/Asset/Logo/Land.svg","/Asset/Logo/Square/Glyph/Land.png","/Asset/Logo/Square/Glyph/Land.svg","/Asset/Maintain/Strip.sh","/Asset/Maintain/Trim.sh","/Asset/MobileRock.webp","/Asset/Rock.webp","/Asset/TabletRock.webp","/Asset/Transparent/Avatar/Community.png","/Asset/Transparent/Avatar/Glyph/Land.png","/Asset/Transparent/Avatar/Glyph/Land.svg","/Asset/Transparent/Avatar/Land.png","/Asset/Transparent/Avatar/Land.svg","/Asset/Transparent/Dark/Avatar/Glyph/Land.png","/Asset/Transparent/Dark/Avatar/Glyph/Land.svg","/Asset/Transparent/Dark/Avatar/Land.png","/Asset/Transparent/Dark/Avatar/Land.svg","/Asset/Transparent/Dark/Logo/Glyph/Land.png","/Asset/Transparent/Dark/Logo/Glyph/Land.svg","/Asset/Transparent/Dark/Logo/Land.png","/Asset/Transparent/Dark/Logo/Land.svg","/Asset/Transparent/Dark/Logo/Square/Glyph/Land.png","/Asset/Transparent/Dark/Logo/Square/Glyph/Land.svg","/Asset/Transparent/Logo/Glyph/Land.png","/Asset/Transparent/Logo/Glyph/Land.svg","/Asset/Transparent/Logo/Land.png","/Asset/Transparent/Logo/Land.svg","/Asset/Transparent/Logo/Square/Glyph/Land.png","/Asset/Transparent/Logo/Square/Glyph/Land.svg","/Blog/index.html","/Compare/index.html","/Compatibility/index.html","/Contact/Amend/index.html","/Contact/Claim/index.html","/Contact/Deals/index.html","/Contact/Erase/index.html","/Contact/Guard/index.html","/Contact/Hails/index.html","/Contact/Leave/index.html","/Contact/Legal/index.html","/Contact/Lodge/index.html","/Contact/Pause/index.html","/Contact/Query/index.html","/Contact/Reach/index.html","/Contact/Sale/index.html","/Contact/Scout/index.html","/Contact/index.html","/Contents/index.html","/Contributing/index.html","/Dark/Image/Astro.svg","/Dark/Image/Auth0.svg","/Dark/Image/Biome.svg","/Dark/Image/CC0.svg","/Dark/Image/Cargo.svg","/Dark/Image/Cloudflare.svg","/Dark/Image/EffectTS.svg","/Dark/Image/Electron.svg","/Dark/Image/GitHub.svg","/Dark/Image/GitHub/Land.svg","/Dark/Image/GitHub/Made/Tauri.svg","/Dark/Image/GitLab.svg","/Dark/Image/Google.svg","/Dark/Image/Microsoft.svg","/Dark/Image/NLnet.svg","/Dark/Image/NodeJS.svg","/Dark/Image/OXC.svg","/Dark/Image/Okta.svg","/Dark/Image/OpenTelemetry.svg","/Dark/Image/PlayForm.svg","/Dark/Image/React.svg","/Dark/Image/Rhai.svg","/Dark/Image/Rust.svg","/Dark/Image/SWC.svg","/Dark/Image/Tailwind.svg","/Dark/Image/Tauri.svg","/Dark/Image/TypeScript.svg","/Dark/Image/Vite.svg","/Dark/Image/WASM.svg","/Dark/Image/esbuild.svg","/Dark/Image/gRPC.svg","/Dark/Image/pnpm.svg","/Dashboard/index.html","/Doc/Rust/index.html","/Doc/index.html","/Download/index.html","/Elements/index.html","/Evidence/Air/manifest.yaml","/Evidence/Cocoon/manifest.yaml","/Evidence/Echo/manifest.yaml","/Evidence/Grove/manifest.yaml","/Evidence/Land/NightGlass-01.png","/Evidence/Mountain/manifest.yaml","/Evidence/Sky/manifest.yaml","/Evidence/Wind/manifest.yaml","/Evidence/manifest.yaml","/Experience/index.html","/Favicon/apple-touch-icon.png","/Favicon/favicon-96x96.png","/Favicon/favicon.ico","/Favicon/favicon.svg","/Favicon/og-image.png","/Favicon/site.webmanifest","/Favicon/web-app-manifest-192x192.png","/Favicon/web-app-manifest-512x512.png","/Font/IBM-Plex-Mono/IBMPlexMono-Medium.woff2","/Font/IBM-Plex-Mono/IBMPlexMono-Regular.woff2","/Font/IBM-Plex-Mono/license.txt","/Font/Land-Symbol/LandSymbol-Medium.woff2","/Font/Land-Symbol/license.txt","/Glossary/index.html","/Image/Astro.svg","/Image/Auth0.svg","/Image/Biome.svg","/Image/CC0.svg","/Image/Cargo.svg","/Image/Cloudflare.svg","/Image/Dark/Logo/Glyph/Land.svg","/Image/EffectTS.svg","/Image/Electron.svg","/Image/GitHub.svg","/Image/GitHub/Dark.svg","/Image/GitHub/Land.svg","/Image/GitHub/Made/Tauri.svg","/Image/GitLab.svg","/Image/Google.svg","/Image/Microsoft.svg","/Image/NLnet.svg","/Image/NodeJS.svg","/Image/OXC.svg","/Image/Okta.svg","/Image/OpenTelemetry.svg","/Image/PlayForm.svg","/Image/React.svg","/Image/Rhai.svg","/Image/Rust.svg","/Image/SWC.svg","/Image/Tailwind.svg","/Image/Tauri.svg","/Image/TypeScript.svg","/Image/Vite.svg","/Image/WASM.svg","/Image/esbuild.svg","/Image/gRPC.svg","/Image/pnpm.svg","/Legal/Privacy/index.html","/Legal/Term/index.html","/License/index.html","/Manifest.json","/Mermaid/01a12338e1cb7562.svg","/Mermaid/033d441edd08796f.svg","/Mermaid/0be4b3c23f1e8a2c.svg","/Mermaid/1095802e93661f09.svg","/Mermaid/113c3d5fdc05ba01.svg","/Mermaid/15173764de5d4f18.svg","/Mermaid/1671dfde0f64186b.svg","/Mermaid/184bba5eafb26c6d.svg","/Mermaid/1ef7c8936e669b2f.svg","/Mermaid/1f43045a1183657f.svg","/Mermaid/1fb260cfada735e7.svg","/Mermaid/227acacee85aaeda.svg","/Mermaid/2cad35fa555b44b4.svg","/Mermaid/2d1ca0004138ea30.svg","/Mermaid/2d67f67ca7b5dbe8.svg","/Mermaid/2f21cd2157b432e2.svg","/Mermaid/314a3e71f81b47eb.svg","/Mermaid/32628aab22a45d3f.svg","/Mermaid/34a85ab8cb121c5d.svg","/Mermaid/36cf4d884e97b9ca.svg","/Mermaid/378b32a5be76d9a8.svg","/Mermaid/3ac3d18466d160b6.svg","/Mermaid/3dff1b7ccc919ab4.svg","/Mermaid/3ec9349196041cba.svg","/Mermaid/4057d7f8b9f9ed57.svg","/Mermaid/4263fe64a01e3bae.svg","/Mermaid/428e1d586b2589cd.svg","/Mermaid/437ef5e8ea10ac60.svg","/Mermaid/525e1c793a35a144.svg","/Mermaid/5878b3a8ceb83f24.svg","/Mermaid/5a4b0e61fea6b7b0.svg","/Mermaid/5b93deb7f70a9527.svg","/Mermaid/5bd7d1e48e6c5c5d.svg","/Mermaid/5becfbd1ececd232.svg","/Mermaid/5e2be849a7a31a72.svg","/Mermaid/5e843b98af5d6c71.svg","/Mermaid/6177871da7f0ba32.svg","/Mermaid/62d10f27634a3077.svg","/Mermaid/64fac31bdb95d126.svg","/Mermaid/67815590cb2a740a.svg","/Mermaid/6b5ac0ec8a41c400.svg","/Mermaid/733ff9745f1183a3.svg","/Mermaid/790d374d558cfc15.svg","/Mermaid/796f752a8f032ac9.svg","/Mermaid/7bcbde5ff32ca8e5.svg","/Mermaid/7bd604f5f52994da.svg","/Mermaid/7c6bf207410331ba.svg","/Mermaid/7e71cba488932f79.svg","/Mermaid/7eda43fc648d6b38.svg","/Mermaid/7f324b1c75c5f503.svg","/Mermaid/8aac22fc7883b886.svg","/Mermaid/8b570de012b968ab.svg","/Mermaid/8bc86b64cbb3c6d9.svg","/Mermaid/8c9742d4b78ceefe.svg","/Mermaid/8cee2b513c583966.svg","/Mermaid/8d8367d4a86a59e0.svg","/Mermaid/8f062e52e5dd079b.svg","/Mermaid/8f7ee38f7b61f2ef.svg","/Mermaid/936b7cc256ec2eec.svg","/Mermaid/9373fefd713a8973.svg","/Mermaid/954dd992597143be.svg","/Mermaid/98932cae4e0dc4af.svg","/Mermaid/9e999e3dd8c312e6.svg","/Mermaid/9f77c651715fb4f2.svg","/Mermaid/9fe4573a31bb5d94.svg","/Mermaid/a08c62373866bebb.svg","/Mermaid/a70b3ee1f37d6369.svg","/Mermaid/a7c6a35d763a4ed6.svg","/Mermaid/a886e98576e6fe7f.svg","/Mermaid/aa37bf530fa05a5f.svg","/Mermaid/ad063a0e6fcd9139.svg","/Mermaid/adbcc0a78658c231.svg","/Mermaid/b28373dc0b57c551.svg","/Mermaid/b3e92044704c9dea.svg","/Mermaid/b69dda10ae2a79b7.svg","/Mermaid/ba6ccbcd65d41fc6.svg","/Mermaid/bfa821f01d73085b.svg","/Mermaid/c26d16134db1b19e.svg","/Mermaid/c8de42384aea961e.svg","/Mermaid/ce500333327e1492.svg","/Mermaid/d2954fdd8424a8e5.svg","/Mermaid/d60d42f7b1cc87aa.svg","/Mermaid/d7d58c57ba37be8c.svg","/Mermaid/db35696ce4bb1276.svg","/Mermaid/dc004668c806a100.svg","/Mermaid/dd501536bfa01bee.svg","/Mermaid/dda8891a3a241b02.svg","/Mermaid/dff92e52586447cb.svg","/Mermaid/e2988db55cd6791e.svg","/Mermaid/e45f0cbede66f2ee.svg","/Mermaid/e923c9c8a0417198.svg","/Mermaid/eaf339b70a8cb98a.svg","/Mermaid/ed9f510a7159d54f.svg","/Mermaid/f0a6731b0c205de9.svg","/Mermaid/f2360069a9a6dc03.svg","/Mermaid/f28ca06196ba6b72.svg","/Mermaid/f36644aa05d19bfe.svg","/Mermaid/f65329819d9f0d8d.svg","/Mermaid/f66d6d1b22e4006b.svg","/Mermaid/f8eed166325051ea.svg","/Mermaid/fcd9b18a6e360b3d.svg","/Mermaid/fe202d09f7232db0.svg","/Motion/index.html","/OAuth/Success/index.html","/OpenGraph.png","/Portal/index.html","/Progress/index.html","/Protocol/index.html","/Seal/Air.svg","/Seal/Cocoon.svg","/Seal/Echo.svg","/Seal/Grove.svg","/Seal/Land.svg","/Seal/Mountain.svg","/Seal/Sky.svg","/Seal/Wind.svg","/Specimen/Reference/index.html","/Specimen/States/index.html","/Specimen/index.html","/Status/index.html","/System/index.html","/Trust/index.html","/Verify/index.html","/Visit/index.html","/Workflow/index.html","/_astro/Account.-cseHDE7.js","/_astro/Account.B1Zb_LZP.js","/_astro/Account.Br6E2GDT.js","/_astro/Account.CGLe9Tr-.js","/_astro/Account.DBQfQdWr.js","/_astro/Account.DDdKKP7L.js","/_astro/ActionRail.DPLTcm7e.js","/_astro/Auth0Provider.BpI8_2vZ.js","/_astro/Avatar.C37KrmRX.js","/_astro/Badge.pSIFmfi0.js","/_astro/Banner.CM4cFA6T.js","/_astro/Base.BVd3a6X9.css","/_astro/Base.astro_astro_type_script_index_0_lang.T061n2fO.js","/_astro/Base.astro_astro_type_script_index_1_lang.f75waNvV.js","/_astro/Base.astro_astro_type_script_index_2_lang.DZou44ds.js","/_astro/Blog.CNAbDKfV.js","/_astro/Blog.COHwZYx-.js","/_astro/Blog.DNAdmUb5.js","/_astro/Blog.FIg_TdQ_.js","/_astro/Blog.siYrppmo.js","/_astro/BuildStrategies.CfGxo0T6.js","/_astro/Button.CAgolO44.js","/_astro/Callback.CJbiOpQo.js","/_astro/Clear.Bjl4ZwOz.js","/_astro/Client.DVaJwvCa.js","/_astro/Collapsible.CliYNVD2.js","/_astro/Command.BoHvtxpP.js","/_astro/Common.BEiuoXmi.js","/_astro/Common.BSkahRf7.js","/_astro/Common.C5gJTUtO.js","/_astro/Common.CHvYe3ki.js","/_astro/Common.DG-NM1x7.js","/_astro/Contributing.astro_astro_type_script_index_0_lang.BBs4LQGW.js","/_astro/Contributing.astro_astro_type_script_index_1_lang.oC0edNrk.js","/_astro/Control.DD9PynHs.js","/_astro/Copy.B2r07YPB.js","/_astro/CopyCommand.DaaPF-nv.js","/_astro/Data.8NjhFCfw.js","/_astro/Destination.CS9VDp_9.js","/_astro/Doc.C0x-pxJo.js","/_astro/Doc.CLWCuoIf.js","/_astro/Doc.CLe7FL3M.js","/_astro/Doc.DRnkAaXi.js","/_astro/Doc.dhf6VRDs.js","/_astro/DocArticle.astro_astro_type_script_index_0_lang.BFdtaLy0.js","/_astro/Download.CAHClGl2.js","/_astro/Download.DkY9zGks.js","/_astro/Download.FkdN2U9J.js","/_astro/Download.NIqeYncR.js","/_astro/Download.NwcVG4n3.js","/_astro/DropdownMenu.Cl6dRp-s.js","/_astro/DynamicContactForm.DZMtId2F.js","/_astro/DynamicDocSidebar.CyKD290k.js","/_astro/DynamicHeroSection.UNKT252J.js","/_astro/DynamicInput.DyZETMEk.js","/_astro/DynamicRichText.CmFhx_rI.js","/_astro/DynamicStateReport.B-eJXuJ3.js","/_astro/DynamicTransparency.DxXgPIzn.js","/_astro/Field.DMqzVoGC.js","/_astro/Footer.DDsAhmz-.js","/_astro/Footer.DGMqYJHB.js","/_astro/Footer.DIdDqrbh.js","/_astro/Footer.Kwj7ICEP.js","/_astro/Footer.bEWQeeHL.js","/_astro/Form.DDjZ3pb7.js","/_astro/FormSummary.B0TCNXKO.js","/_astro/Header.Bblh9VsB.js","/_astro/Header.Bdm4IGFC.js","/_astro/Header.BexAwDLi.js","/_astro/Header.BsbysgWK.js","/_astro/Header.CHJ_eXob.js","/_astro/Header.qXdGJLCs.js","/_astro/Header.rulmT-jN.js","/_astro/Home.Bt_CgCrT.js","/_astro/Home.CNBux_uT.js","/_astro/Home.Ca2TCxud.js","/_astro/Home.DVKDmKlo.js","/_astro/Home.DW5yBSVk.js","/_astro/Input.BSy6kWGD.js","/_astro/Label.BgTxV8e7.js","/_astro/Legacy.D5RlxrFV.js","/_astro/License.astro_astro_type_script_index_0_lang.BBs4LQGW.js","/_astro/License.astro_astro_type_script_index_1_lang.oC0edNrk.js","/_astro/LocaleSwitcher.BUAHt76S.js","/_astro/LocaleSwitcher.vVQUR5dj.js","/_astro/MatrixControl.DSYkrWQy.js","/_astro/MermaidFallback.astro_astro_type_script_index_0_lang.-6jpp7bw.js","/_astro/Meta.Bb9A-6EI.js","/_astro/Meta.DJNtn71b.js","/_astro/Meta.DUw3yHHM.js","/_astro/Meta.DWnlrvDz.js","/_astro/Meta.EYrcLJZ_.js","/_astro/MotionOrigin.lOV9qO3A.js","/_astro/Noise.DUhVeS1G.js","/_astro/Overlay.Chz5Itox.js","/_astro/Palette.nL3EIJ10.js","/_astro/Policy.BUUlCNwg.js","/_astro/Popover.DeOAeyWS.js","/_astro/Privacy.astro_astro_type_script_index_0_lang.oC0edNrk.js","/_astro/Profile.D-fzdfZJ.js","/_astro/Provider.BBFrdPIw.js","/_astro/RecordTranscript.astro_astro_type_script_index_0_lang.C1Hsz2ql.js","/_astro/RecordWell.astro_astro_type_script_index_0_lang.BN5owlE5.js","/_astro/Register.C5wl3xdS.js","/_astro/Report.Dp_tZnwN.js","/_astro/RichText.Bx5O4Nqe.js","/_astro/RichText.Dwb16aCq.js","/_astro/Scan.DbP7Guut.js","/_astro/Select.6hh6iYxm.js","/_astro/Skeleton.B1hVdg9Q.js","/_astro/Slip.s850cQl-.js","/_astro/SpecimenDisplay.Cwnjv5Td.js","/_astro/SpecimenField.BtY-jz9q.js","/_astro/SpecimenOverlay.Hs3dnF4M.js","/_astro/Staccato.DpXrR93f.js","/_astro/State.D3MdGZc5.js","/_astro/Success.astro_astro_type_script_index_0_lang.Xp2X-1Ow.js","/_astro/Term.astro_astro_type_script_index_0_lang.oC0edNrk.js","/_astro/Theme.DTQ8h13I.js","/_astro/TrustContents.Dn3eOZDR.js","/_astro/Turbulence.D31SJNK4.js","/_astro/Unconfigured.DARKbMgZ.js","/_astro/User._yGIliFw.js","/_astro/Utility.CiVf53c6.js","/_astro/Vendor/Chart.Bu1kmN1O.js","/_astro/Vendor/Firebase.D5UZKsE1.js","/_astro/Vendor/React.C5kVEaWN.js","/_astro/Verify.0QQgUzbT.js","/_astro/Verify.BZU9rFCY.js","/_astro/Verify.CVwNMVAR.js","/_astro/Verify.DOVoFJzo.js","/_astro/Verify.HNCsA_0e.js","/_astro/Verify.UN3xpvMk.js","/_astro/WireWells.CjYzqGCM.js","/_astro/WireWells.DZNfbJN-.js","/_astro/Write.XG9bcOGi.js","/_astro/analysis-cache.DcBJUhyD.js","/_astro/arrowheads.B8pcfr7D.js","/_astro/ascii.0Yj_dIwG.js","/_astro/ascii.75NG9uHQ.js","/_astro/ascii.9knQ0fLx.js","/_astro/ascii.B-2_sv2m.js","/_astro/ascii.B4q3ubXC.js","/_astro/ascii.B5mqQO76.js","/_astro/ascii.BBwOnuOK.js","/_astro/ascii.BGeGeHOb.js","/_astro/ascii.BHx4Sp39.js","/_astro/ascii.BIpVrlWb.js","/_astro/ascii.BJ-o17SW.js","/_astro/ascii.BKxMMKeS.js","/_astro/ascii.BPi3kL2g.js","/_astro/ascii.BW57vuM_.js","/_astro/ascii.BXt4laVG.js","/_astro/ascii.Bp5wubZP.js","/_astro/ascii.Btpvq-oW.js","/_astro/ascii.ByXekEql.js","/_astro/ascii.C6Ohq-Yz.js","/_astro/ascii.CaUJw2mi.js","/_astro/ascii.CbDtx_Ht.js","/_astro/ascii.ChQSH_1F.js","/_astro/ascii.CouXCAEg.js","/_astro/ascii.CxVWbueT.js","/_astro/ascii.DAjj8UF0.js","/_astro/ascii.DF4hKmbm.js","/_astro/ascii.DRYYTE2j.js","/_astro/ascii.D_TXalZa.js","/_astro/ascii.DfG53U8W.js","/_astro/ascii.Dk-8MvXf.js","/_astro/ascii.IIFHOBJs.js","/_astro/ascii.eA2bFTma.js","/_astro/ascii.id3nEpPH.js","/_astro/ascii.s__UHEFI.js","/_astro/ascii.t_jk6WIu.js","/_astro/authored.CcqmdrRg.js","/_astro/base-scales.Cwg9Guo3.js","/_astro/base.CplBcdPt.js","/_astro/basic.qFz2h4Rm.js","/_astro/block-arrow.DkDYaObi.js","/_astro/block-pass.BVACAh-P.js","/_astro/bounds.DLCi9JVj.js","/_astro/canvas.BRNebjma.js","/_astro/cell-layout.C7Z8c_CR.js","/_astro/char-codes.Kx91uhqM.js","/_astro/chars.CcURxJIO.js","/_astro/chart.A6bPXCjs.js","/_astro/check.DXIbqgRH.js","/_astro/classic-dark.vqH7mgu0.js","/_astro/classic-geometry.CldH6Vzr.js","/_astro/classic.rO3yJ__w.js","/_astro/client.Cf0suPw6.js","/_astro/common-values.D0h6l5Xq.js","/_astro/compass.CYVtekYH.js","/_astro/compass.buAME3IJ.js","/_astro/config-snapshot.D-j9qBSA.js","/_astro/config.CvD3MQJ1.js","/_astro/cursor.RjKDF5FM.js","/_astro/curve.ZT_xyy6O.js","/_astro/dark.nTQQIC1n.js","/_astro/declarations.kPE8QSSj.js","/_astro/detect-text.BQMRG11k.js","/_astro/diagnostics.VwBuoTo1.js","/_astro/diagram-start.BqO2cU2g.js","/_astro/diagram.Cv7SNa9F.js","/_astro/display-text.DCZLGCgn.js","/_astro/dist.B0xYXctI.js","/_astro/dist.B6REFeCZ.js","/_astro/dist.B9oY_rJN.js","/_astro/dist.BLa_h_Nx.js","/_astro/dist.BQa0jv2M.js","/_astro/dist.BXykmQ_N.js","/_astro/dist.BcHbgZXH.js","/_astro/dist.Bg9sQmMv.js","/_astro/dist.Bt5qcNp8.js","/_astro/dist.CCI9AaVb.js","/_astro/dist.CEuxP8MR.js","/_astro/dist.CFGt3w9r.js","/_astro/dist.CFtbVKWi.js","/_astro/dist.CNdIWzz8.js","/_astro/dist.CR-3ZQic.js","/_astro/dist.CUeQHK7l.js","/_astro/dist.CXcGX2eQ.js","/_astro/dist.C_rSEARD.js","/_astro/dist.C_wBYlBS.js","/_astro/dist.CcNCqkSp.js","/_astro/dist.Cco42PFE.js","/_astro/dist.CcyZ5f-5.js","/_astro/dist.CwAKOzn7.js","/_astro/dist.DIg1dNUN.js","/_astro/dist.DKWLRi7l.js","/_astro/dist.DSzFO97t.js","/_astro/dist.DX2ks8u2.js","/_astro/dist.DeL2rTvE.js","/_astro/dist.DhwG3UbT.js","/_astro/dist.DrsFi3z9.js","/_astro/dist.DucvjaHc.js","/_astro/dist.EJjcSuUC.js","/_astro/dist.Mblsp0mW.js","/_astro/dist.WBgJn9i7.js","/_astro/dist.haK0aTAr.js","/_astro/dist.mlvMq92x.js","/_astro/dist.teEcEgXL.js","/_astro/document.DVxQTuQa.js","/_astro/document.OL2Y960u.js","/_astro/domains.yKYvznNc.js","/_astro/draw.B8I3xzMd.js","/_astro/drop.BPmqPDhl.js","/_astro/ellipsis.BcYfcx61.js","/_astro/embed-block.BOzWxUS2.js","/_astro/embed.CdutFvNn.js","/_astro/entities.CVO-aWEP.js","/_astro/errors.C2lWB4RM.js","/_astro/escape.DHyYRTkU.js","/_astro/expected.VVMXn_Oa.js","/_astro/facet.CXunOlRp.js","/_astro/flow-parser.ZKYnKFNQ.js","/_astro/flow-tables.Bkg-4zTo.js","/_astro/fold.C8r_qkAH.js","/_astro/font-size.CRJsDy8N.js","/_astro/font-tables.Bg2P7gQA.js","/_astro/fonts.v58d5luL.js","/_astro/forest.wEqKAvQE.js","/_astro/forms.DXDqVNkF.js","/_astro/framed.BTtSeAki.js","/_astro/frontmatter.CgVhcAA5.js","/_astro/generic-types.DhBXWC5T.js","/_astro/geometry.Cv4jPgSk.js","/_astro/graph.BFL_MbWa.js","/_astro/graph.D_RG7Pgq.js","/_astro/graph.KkuQG5at.js","/_astro/group-title-position.Dzwduhhi.js","/_astro/grown.DmkCnJXI.js","/_astro/heap.CUSzu2xC.js","/_astro/icons.BNpuTgy1.js","/_astro/icons.DdogQ2mJ.js","/_astro/index.esm.CBXnlosT.js","/_astro/inert.BBJBcb52.js","/_astro/inline.B75-Ae3e.js","/_astro/jelly.DZbhLWzx.js","/_astro/kit.B926o7hL.js","/_astro/label-source.C8rkTLyK.js","/_astro/label-source.Ci7RKD9j.js","/_astro/labels.CJFZ9sUU.js","/_astro/lanes.CLM6CKae.js","/_astro/layered.D_qVbvYm.js","/_astro/layout.BL571VFK.js","/_astro/layout.CLMgpk5t.js","/_astro/layout.COEh9fiq.js","/_astro/layout.CW3QbJHH.js","/_astro/layout.CkxewKQT.js","/_astro/layout.Db6ni6_b.js","/_astro/layout.Dw_DwjqB.js","/_astro/layout.Nn6rEEJ3.js","/_astro/layout.fEPwIb9d.js","/_astro/lazy.x6XACPzy.js","/_astro/limits.DrNcLWsg.js","/_astro/line-tokens.ENviLPPt.js","/_astro/links.CokgmmDL.js","/_astro/load-hook.Clrh1oMd.js","/_astro/loaders.DPbUzLTK.js","/_astro/manifest-loaders.B6XZyo7a.js","/_astro/markdown-warning.C63JYd6H.js","/_astro/measurer.N2rhfE58.js","/_astro/neo-dark.PvxQ2gtf.js","/_astro/neo.D_E083n4.js","/_astro/neutral.uj3K-01t.js","/_astro/node-paint.Z3id4YEW.js","/_astro/options.B1s_qCHa.js","/_astro/options.BUuUUEmE.js","/_astro/outline.DYiZ83tm.js","/_astro/outline.JC5Lx4XL.js","/_astro/page.CAUoa78w.js","/_astro/page.CAUoa78w.js","/_astro/paint.BE1sgPex.js","/_astro/paint.CW_wJ-Sv.js","/_astro/paint.D9LC1t1J.js","/_astro/palette-source.BaYpmbnN.js","/_astro/path.CnOm_8Sg.js","/_astro/pin.eAMApcRv.js","/_astro/placement-key.CgDZN00_.js","/_astro/positions.DldSaXmc.js","/_astro/preamble.sCEYLC06.js","/_astro/preload-helper.3ZQV0WKN.js","/_astro/prepare.Bsdp2RaK.js","/_astro/preprocess.yQF2-9F9.js","/_astro/readers.Doqwl5A_.js","/_astro/recovery.jvupvlQY.js","/_astro/rect.Bf2I-aIh.js","/_astro/redux-dark-color.B8J7VPt5.js","/_astro/redux-dark-color.D1pkPO93.js","/_astro/redux-dark-values.B76P5oPc.js","/_astro/redux-dark.CbIUb9FI.js","/_astro/redux.w-7O2eno.js","/_astro/registry.DHAOGCRM.js","/_astro/render.DNbOIfNA.js","/_astro/repair.D5OvRW4N.js","/_astro/rolldown-runtime.D8ksij3g.js","/_astro/route.DlP1gtAY.js","/_astro/rule-parser.B0-UXByS.js","/_astro/rule-text.CsYtqzA1.js","/_astro/scale.C9Zc8yMp.js","/_astro/scales.BsCfUM6X.js","/_astro/segment-clip.BWNE6GGA.js","/_astro/sequence.BeLnvm4g.js","/_astro/shares.D5D4vM9n.js","/_astro/simplex-noise.Dq3WWTld.js","/_astro/sizes.zr7suuc7.js","/_astro/snap.CViSxLIA.js","/_astro/source-view.DOKe7fNP.js","/_astro/state-helpers.DTkJmLk_.js","/_astro/state-lexer.Dj_qujXw.js","/_astro/stop.MCR8KUFt.js","/_astro/style-keys.BrSo1Pm0.js","/_astro/style-sources.ChyQ-AOQ.js","/_astro/style.lSAIjreq.js","/_astro/styled-graph.DjGy6R_P.js","/_astro/styles.DYOLFDlH.js","/_astro/support.BDtvmOwr.js","/_astro/support.yYiPM4bN.js","/_astro/swimlane.BrMA948R.js","/_astro/swimlane.DXYU1hkl.js","/_astro/symbol-end.DqljwC0V.js","/_astro/table.CJEwhgHx.js","/_astro/table.XJjS-6Xm.js","/_astro/tags-only.CkDyrLJ6.js","/_astro/tint.DA0y2-Ge.js","/_astro/title.D0Q02eHm.js","/_astro/tokens.BVFvK6Cc.js","/_astro/tree-parser.BWi25_w0.js","/_astro/tree.BtZtC0rf.js","/_astro/tree.DeO_cltk.js","/_astro/units.NiM4sf8H.js","/_astro/unknown-icon.8y2BhqfF.js","/_astro/url-policy.2TutkrAK.js","/_astro/v12-text._e1ai2Jb.js","/_astro/view.BTviyYh9.js","/_astro/vocabulary.DbB9tvkd.js","/_astro/web-fonts.CznAGNzA.js","/_astro/word-space.ewSuhx6r.js","/_astro/writer.Cna093ay.js","/_redirects","/index.html","/robots.txt"],"buildFormat":"directory","checkOrigin":false,"actionBodySizeLimit":1048576,"serverIslandBodySizeLimit":1048576,"allowedDomains":[],"key":"DOrJp/Kl72hdpCyEEyY1+b9oBL46iDM6+1SD+LL1nOA=","image":{},"devToolbar":{"enabled":false,"debugInfoOutput":""},"logLevel":"info","shouldInjectCspMetaTags":false}, void 0, import.meta.url);
var manifestRoutes = _manifest.routes;
var manifest = Object.assign(_manifest, {
	renderers,
	actions: () => import("./chunks/noop-entrypoint_CxXy0p4B.mjs"),
	middleware: () => import("./chunks/_noop-middleware_D5dhqGDj.mjs"),
	sessionDriver: () => import("./chunks/_virtual_astro_session-driver_BWWe3pKI.mjs"),
	serverIslandMappings: () => import("./chunks/_virtual_astro_server-island-manifest_BhTW5IeR.mjs"),
	routes: manifestRoutes,
	pageMap
});
var PAGE_SCRIPT_ID = `astro:scripts/page.js`;
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/redirects/component.js
var RedirectComponentInstance = { default() {
	return new Response(null, { status: 301 });
} };
var RedirectSinglePageBuiltModule = {
	page: () => Promise.resolve(RedirectComponentInstance),
	onRequest: (_, next) => next()
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/render/ssr-element.js
var URL_PARSE_BASE = "https://astro.build";
function splitAssetPath(path) {
	const parsed = new URL(path, URL_PARSE_BASE);
	return {
		pathname: !URL.canParse(path) && !path.startsWith("/") ? parsed.pathname.slice(1) : parsed.pathname,
		suffix: `${parsed.search}${parsed.hash}`
	};
}
function appendQueryParams(path, queryParams) {
	const queryString = queryParams.toString();
	if (!queryString) return path;
	const hashIndex = path.indexOf("#");
	const basePath = hashIndex === -1 ? path : path.slice(0, hashIndex);
	const hash = hashIndex === -1 ? "" : path.slice(hashIndex);
	return `${basePath}${basePath.includes("?") ? "&" : "?"}${queryString}${hash}`;
}
function createAssetLink(href, base, assetsPrefix, queryParams) {
	const { pathname, suffix } = splitAssetPath(href);
	let url = "";
	if (assetsPrefix) {
		const pf = getAssetsPrefix(fileExtension(pathname), assetsPrefix);
		url = joinPaths(pf, slash(pathname)) + suffix;
	} else if (base) url = prependForwardSlash(joinPaths(base, slash(pathname))) + suffix;
	else url = href;
	if (queryParams) url = appendQueryParams(url, queryParams);
	return url;
}
function createStylesheetElement(stylesheet, base, assetsPrefix, queryParams) {
	if (stylesheet.type === "inline") return {
		props: {},
		children: stylesheet.content
	};
	else return {
		props: {
			rel: "stylesheet",
			href: createAssetLink(stylesheet.src, base, assetsPrefix, queryParams)
		},
		children: ""
	};
}
function createStylesheetElementSet(stylesheets, base, assetsPrefix, queryParams) {
	return new Set(stylesheets.map((s) => createStylesheetElement(s, base, assetsPrefix, queryParams)));
}
function createModuleScriptElement(script, base, assetsPrefix, queryParams) {
	if (script.type === "external") return createModuleScriptElementWithSrc(script.value, base, assetsPrefix, queryParams);
	else return {
		props: { type: "module" },
		children: script.value
	};
}
function createModuleScriptElementWithSrc(src, base, assetsPrefix, queryParams) {
	return {
		props: {
			type: "module",
			src: createAssetLink(src, base, assetsPrefix, queryParams)
		},
		children: ""
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/manifest/memo.js
function createManifestMemo(derive) {
	const cache = /* @__PURE__ */ new WeakMap();
	return {
		get(manifest) {
			if (cache.has(manifest)) return cache.get(manifest);
			const value = derive(manifest);
			cache.set(manifest, value);
			return value;
		},
		has(manifest) {
			return cache.has(manifest);
		},
		set(manifest, value) {
			cache.set(manifest, value);
		},
		invalidate(manifest) {
			cache.delete(manifest);
		}
	};
}
/**
* Caches the PROMISE (single-flight: concurrent callers share one derivation).
* On rejection the entry is DELETED so the next call retries a failed lazy
* resolve instead of caching the failure forever.
*
* A caller that joins an existing derivation and sees it fail drops that entry
* and derives once more itself, so the second failure is the one it receives.
*/
function createAsyncManifestMemo(derive) {
	const cache = /* @__PURE__ */ new WeakMap();
	const start = (manifest) => {
		const promise = derive(manifest);
		cache.set(manifest, promise);
		promise.catch(() => {
			if (cache.get(manifest) === promise) cache.delete(manifest);
		});
		return promise;
	};
	return {
		get(manifest) {
			const shared = cache.get(manifest);
			if (!shared) return start(manifest);
			return shared.catch(() => {
				if (cache.get(manifest) === shared) cache.delete(manifest);
				return start(manifest);
			});
		},
		invalidate(manifest) {
			cache.delete(manifest);
		}
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/request-body.js
/**
* Shared utility for reading request bodies with a size limit.
* Used by both Actions and Server Islands to enforce `security.actionBodySizeLimit`
* and `security.serverIslandBodySizeLimit` respectively.
*/
/**
* Read the request body as a `Uint8Array`, enforcing a maximum size limit.
* Checks the `Content-Length` header for early rejection, then streams the body
* and tracks bytes received.
*
* @throws {BodySizeLimitError} if the body exceeds the configured limit
*/
async function readBodyWithLimit(request, limit) {
	const contentLengthHeader = request.headers.get("content-length");
	if (contentLengthHeader) {
		const contentLength = Number.parseInt(contentLengthHeader, 10);
		if (Number.isFinite(contentLength) && contentLength > limit) throw new BodySizeLimitError(limit);
	}
	if (!request.body) return /* @__PURE__ */ new Uint8Array();
	const reader = request.body.getReader();
	const chunks = [];
	let received = 0;
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		if (value) {
			received += value.byteLength;
			if (received > limit) throw new BodySizeLimitError(limit);
			chunks.push(value);
		}
	}
	const buffer = new Uint8Array(received);
	let offset = 0;
	for (const chunk of chunks) {
		buffer.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return buffer;
}
var BodySizeLimitError = class extends Error {
	limit;
	constructor(limit) {
		super(`Request body exceeds the configured limit of ${limit} bytes`);
		this.name = "BodySizeLimitError";
		this.limit = limit;
	}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/pattern.js
function getPattern(segments, base, addTrailingSlash) {
	const pathname = segments.map((segment) => {
		if (segment.length === 1 && segment[0].spread) return "(?:\\/(.*?))?";
		else return "\\/" + segment.map((part) => {
			if (part.spread) return "(.*?)";
			else if (part.dynamic) return "([^/]+?)";
			else return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		}).join("");
	}).join("");
	const trailing = addTrailingSlash && segments.length ? getTrailingSlashPattern(addTrailingSlash) : "$";
	let initial = "\\/";
	if (addTrailingSlash === "never" && base !== "/" && pathname !== "") initial = "";
	return new RegExp(`^${pathname || initial}${trailing}`);
}
function getTrailingSlashPattern(addTrailingSlash) {
	if (addTrailingSlash === "always") return "\\/$";
	if (addTrailingSlash === "never") return "$";
	return "\\/?$";
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/server-islands/endpoint.js
var SERVER_ISLAND_COMPONENT = "_server-islands.astro";
function getServerIslandRoute(prefix) {
	return `${prefix}[name]`;
}
function badRequest(reason) {
	return new Response(null, {
		status: 400,
		statusText: "Bad request: " + reason
	});
}
var DEFAULT_BODY_SIZE_LIMIT = 1048576;
async function getRequestData(request, bodySizeLimit = DEFAULT_BODY_SIZE_LIMIT) {
	switch (request.method) {
		case "GET": {
			const params = new URL(request.url).searchParams;
			if (!params.has("s") || !params.has("e") || !params.has("p")) return badRequest("Missing required query parameters.");
			const encryptedSlots = params.get("s");
			return {
				encryptedComponentExport: params.get("e"),
				encryptedProps: params.get("p"),
				encryptedSlots
			};
		}
		case "POST": try {
			const body = await readBodyWithLimit(request, bodySizeLimit);
			const raw = new TextDecoder().decode(body);
			const data = JSON.parse(raw);
			if (Object.hasOwn(data, "slots") && typeof data.slots === "object") return badRequest("Plaintext slots are not allowed. Slots must be encrypted.");
			if (Object.hasOwn(data, "componentExport") && typeof data.componentExport === "string") return badRequest("Plaintext componentExport is not allowed. componentExport must be encrypted.");
			return data;
		} catch (e) {
			if (e instanceof BodySizeLimitError) return new Response(null, {
				status: 413,
				statusText: e.message
			});
			if (e instanceof SyntaxError) return badRequest("Request format is invalid.");
			throw e;
		}
		default: return new Response(null, { status: 405 });
	}
}
function createEndpoint(manifest) {
	const page = async (result) => {
		const params = result.params;
		if (!params.name) return new Response(null, {
			status: 400,
			statusText: "Bad request"
		});
		const componentId = params.name;
		const data = await getRequestData(result.request, manifest.serverIslandBodySizeLimit);
		if (data instanceof Response) return data;
		let imp = (await (await manifest.serverIslandMappings?.())?.serverIslandMap)?.get(componentId);
		if (!imp) return new Response(null, {
			status: 404,
			statusText: "Not found"
		});
		const key = await manifest.key;
		let componentExport;
		try {
			componentExport = await decryptString(key, data.encryptedComponentExport, `export:${componentId}`);
		} catch (_e) {
			return badRequest("Encrypted componentExport value is invalid.");
		}
		const encryptedProps = data.encryptedProps;
		let props = {};
		if (encryptedProps !== "") try {
			const propString = await decryptString(key, encryptedProps, `props:${componentId}`);
			props = JSON.parse(propString);
		} catch (_e) {
			return badRequest("Encrypted props value is invalid.");
		}
		let decryptedSlots = {};
		const encryptedSlots = data.encryptedSlots;
		if (encryptedSlots !== "") try {
			const slotsString = await decryptString(key, encryptedSlots, `slots:${componentId}`);
			decryptedSlots = JSON.parse(slotsString);
		} catch (_e) {
			return badRequest("Encrypted slots value is invalid.");
		}
		let Component = (await imp())[componentExport];
		const slots = {};
		for (const prop in decryptedSlots) slots[prop] = createSlotValueFromString(decryptedSlots[prop]);
		result.response.headers.set("X-Robots-Tag", "noindex");
		if (isAstroComponentFactory(Component)) {
			const ServerIsland = Component;
			Component = function(...args) {
				return ServerIsland.apply(this, args);
			};
			Object.assign(Component, ServerIsland);
			Component.propagation = "self";
		}
		result._metadata.routeHasPropagation = true;
		const renderPropagatedHead = () => markHTMLString(result._metadata.extraHead.join(""));
		return renderTemplate`${renderPropagatedHead}${renderComponent(result, "Component", Component, props, slots)}`;
	};
	page.isAstroComponentFactory = true;
	return {
		default: page,
		partial: true
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/template/4xx.js
/** Display all errors */
function template({ title, pathname, statusCode = 404, tabTitle, body }) {
	return `<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8">
		<title>${tabTitle}</title>
		<style>
			:root {
				--gray-10: hsl(258, 7%, 10%);
				--gray-20: hsl(258, 7%, 20%);
				--gray-30: hsl(258, 7%, 30%);
				--gray-40: hsl(258, 7%, 40%);
				--gray-50: hsl(258, 7%, 50%);
				--gray-60: hsl(258, 7%, 60%);
				--gray-70: hsl(258, 7%, 70%);
				--gray-80: hsl(258, 7%, 80%);
				--gray-90: hsl(258, 7%, 90%);
				--black: #13151A;
				--accent-light: #E0CCFA;
			}

			* {
				box-sizing: border-box;
			}

			html {
				background: var(--black);
				color-scheme: dark;
				accent-color: var(--accent-light);
			}

			body {
				background-color: var(--gray-10);
				color: var(--gray-80);
				font-family: ui-monospace, Menlo, Monaco, "Cascadia Mono", "Segoe UI Mono", "Roboto Mono", "Oxygen Mono", "Ubuntu Monospace", "Source Code Pro", "Fira Mono", "Droid Sans Mono", "Courier New", monospace;
				line-height: 1.5;
				margin: 0;
			}

			a {
				color: var(--accent-light);
			}

			.center {
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				height: 100vh;
				width: 100vw;
			}

			h1 {
				margin-bottom: 8px;
				color: white;
				font-family: system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
				font-weight: 700;
				margin-top: 1rem;
				margin-bottom: 0;
			}

			.statusCode {
				color: var(--accent-light);
			}

			.astro-icon {
				height: 124px;
				width: 124px;
			}

			pre, code {
				padding: 2px 8px;
				background: rgba(0,0,0, 0.25);
				border: 1px solid rgba(255,255,255, 0.25);
				border-radius: 4px;
				font-size: 1.2em;
				margin-top: 0;
				max-width: 60em;
			}
		</style>
	</head>
	<body>
		<main class="center">
			<svg class="astro-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="80" viewBox="0 0 64 80" fill="none"> <path d="M20.5253 67.6322C16.9291 64.3531 15.8793 57.4632 17.3776 52.4717C19.9755 55.6188 23.575 56.6157 27.3035 57.1784C33.0594 58.0468 38.7122 57.722 44.0592 55.0977C44.6709 54.7972 45.2362 54.3978 45.9045 53.9931C46.4062 55.4451 46.5368 56.9109 46.3616 58.4028C45.9355 62.0362 44.1228 64.8429 41.2397 66.9705C40.0868 67.8215 38.8669 68.5822 37.6762 69.3846C34.0181 71.8508 33.0285 74.7426 34.403 78.9491C34.4357 79.0516 34.4649 79.1541 34.5388 79.4042C32.6711 78.5705 31.3069 77.3565 30.2674 75.7604C29.1694 74.0757 28.6471 72.2121 28.6196 70.1957C28.6059 69.2144 28.6059 68.2244 28.4736 67.257C28.1506 64.8985 27.0406 63.8425 24.9496 63.7817C22.8036 63.7192 21.106 65.0426 20.6559 67.1268C20.6215 67.2865 20.5717 67.4446 20.5218 67.6304L20.5253 67.6322Z" fill="white"/> <path d="M20.5253 67.6322C16.9291 64.3531 15.8793 57.4632 17.3776 52.4717C19.9755 55.6188 23.575 56.6157 27.3035 57.1784C33.0594 58.0468 38.7122 57.722 44.0592 55.0977C44.6709 54.7972 45.2362 54.3978 45.9045 53.9931C46.4062 55.4451 46.5368 56.9109 46.3616 58.4028C45.9355 62.0362 44.1228 64.8429 41.2397 66.9705C40.0868 67.8215 38.8669 68.5822 37.6762 69.3846C34.0181 71.8508 33.0285 74.7426 34.403 78.9491C34.4357 79.0516 34.4649 79.1541 34.5388 79.4042C32.6711 78.5705 31.3069 77.3565 30.2674 75.7604C29.1694 74.0757 28.6471 72.2121 28.6196 70.1957C28.6059 69.2144 28.6059 68.2244 28.4736 67.257C28.1506 64.8985 27.0406 63.8425 24.9496 63.7817C22.8036 63.7192 21.106 65.0426 20.6559 67.1268C20.6215 67.2865 20.5717 67.4446 20.5218 67.6304L20.5253 67.6322Z" fill="url(#paint0_linear_738_686)"/> <path d="M0 51.6401C0 51.6401 10.6488 46.4654 21.3274 46.4654L29.3786 21.6102C29.6801 20.4082 30.5602 19.5913 31.5538 19.5913C32.5474 19.5913 33.4275 20.4082 33.7289 21.6102L41.7802 46.4654C54.4274 46.4654 63.1076 51.6401 63.1076 51.6401C63.1076 51.6401 45.0197 2.48776 44.9843 2.38914C44.4652 0.935933 43.5888 0 42.4073 0H20.7022C19.5206 0 18.6796 0.935933 18.1251 2.38914C18.086 2.4859 0 51.6401 0 51.6401Z" fill="white"/> <defs> <linearGradient id="paint0_linear_738_686" x1="31.554" y1="75.4423" x2="39.7462" y2="48.376" gradientUnits="userSpaceOnUse"> <stop stop-color="#D83333"/> <stop offset="1" stop-color="#F041FF"/> </linearGradient> </defs> </svg>
			<h1>${statusCode ? `<span class="statusCode">${statusCode}: </span> ` : ""}<span class="statusMessage">${title}</span></h1>
			${body || `
				<pre>Path: ${escape(pathname)}</pre>
			`}
			</main>
	</body>
</html>`;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/internal/astro-designed-error-pages.js
var DEFAULT_404_ROUTE = {
	component: DEFAULT_404_COMPONENT,
	params: [],
	pattern: /^\/404\/?$/,
	prerender: false,
	pathname: "/404",
	segments: [[{
		content: "404",
		dynamic: false,
		spread: false
	}]],
	type: "page",
	route: "/404",
	fallbackRoutes: [],
	isIndex: false,
	origin: "internal",
	distURL: []
};
async function default404Page({ pathname }) {
	return new Response(template({
		statusCode: 404,
		title: "Not found",
		tabTitle: "404: Not Found",
		pathname
	}), {
		status: 404,
		headers: { "Content-Type": "text/html" }
	});
}
default404Page.isAstroComponentFactory = true;
var default404Instance = { default: default404Page };
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/default.js
function createDefaultRoutes(manifest) {
	const root = manifest.rootDir;
	return [{
		instance: default404Instance,
		matchesComponent: (filePath) => filePath.href === new URL(DEFAULT_404_COMPONENT, root).href,
		route: DEFAULT_404_ROUTE.route,
		component: DEFAULT_404_COMPONENT
	}, {
		instance: createEndpoint(manifest),
		matchesComponent: (filePath) => filePath.href === new URL(SERVER_ISLAND_COMPONENT, root).href,
		route: getServerIslandRoute(manifest.serverIslandRoutePrefix),
		component: SERVER_ISLAND_COMPONENT
	}];
}
var defaultRoutesMemo = createManifestMemo(createDefaultRoutes);
/** The built-in internal routes for a manifest, derived once per manifest. */
function getDefaultRoutes(manifest) {
	return defaultRoutesMemo.get(manifest);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/i18n/path.js
function pathHasLocale(path, locales) {
	const segments = path.split("/").map(normalizeThePath);
	for (const segment of segments) for (const locale of locales) if (typeof locale === "string") {
		if (normalizeTheLocale(segment) === normalizeTheLocale(locale)) return true;
	} else if (segment === locale.path) return true;
	return false;
}
/**
*
* Given a locale, this function:
* - replaces the `_` with a `-`;
* - transforms all letters to be lowercase;
*/
function normalizeTheLocale(locale) {
	return locale.replaceAll("_", "-").toLowerCase();
}
/**
*
* Given a path or path segment, this function:
* - removes the `.html` extension if it exists
*/
function normalizeThePath(path) {
	return path.endsWith(".html") ? path.slice(0, -5) : path;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/i18n/error-routes.js
function isLocalizedErrorRoute(route, status, locales) {
	if (!locales) return false;
	const suffix = `/${status}`;
	if (!route.endsWith(suffix)) return false;
	const localeSegment = route.slice(0, -suffix.length);
	if (!localeSegment || localeSegment.includes("/", 1)) return false;
	return pathHasLocale(localeSegment, locales);
}
function getErrorRoutePath(pathname, status, routes, locales, appendTrailingSlash = false) {
	const suffix = appendTrailingSlash ? "/" : "";
	if (locales) {
		const firstSegment = pathname.split("/").find(Boolean);
		if (firstSegment && pathHasLocale(`/${firstSegment}`, locales)) {
			const localized = `/${firstSegment}/${status}`;
			if (routes.some((route) => route.route === localized)) return `${localized}${suffix}`;
		}
	}
	return `/${status}${suffix}`;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/helpers.js
/**
* Function guard that checks if a route is redirect. If so, `RouteData.redirectRoute` and
* `RouteData.redirect` aren't `undefined` anymore
* @param route
*/
function routeIsRedirect(route) {
	return route?.type === "redirect";
}
/**
* True if the route represents a fallback entry.
*/
function routeIsFallback(route) {
	return route?.type === "fallback";
}
/**
* Give a route, it returns its fallback routes from a `list` of `RouteInfo[]`.
*
* It throws an error if no fallback routes were found. This means there's an error
* when we construct the list of routes
* @param route
* @param routeList
*/
function getFallbackRoute(route, routeList) {
	const fallbackRoute = routeList.find((r) => {
		if (route.route === "/" && r.routeData.route === "/") return true;
		return r.routeData.fallbackRoutes.find((f) => {
			return f.route === route.route;
		});
	});
	if (!fallbackRoute) throw new Error(`No fallback route found for route ${route.route}`);
	return fallbackRoute.routeData;
}
/**
* Return a user-provided 404 route if one exists.
*/
function getCustom404Route(manifestData) {
	return manifestData.routes.find((r) => isRoute404(r.route));
}
/**
* Return a user-provided 500 route if one exists.
*/
function getCustom500Route(manifestData) {
	return manifestData.routes.find((r) => isRoute500(r.route));
}
/**
* Whether `pathname` reached `routeData` through one of its i18n fallback
* routes rather than through the route's own pattern.
*/
function isFallbackRouteMatch(routeData, pathname) {
	if (routeData.pattern.test(pathname)) return false;
	return routeData.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
}
/**
* Computes the default HTTP status code a route renders with:
* `302` for i18n fallback matches, `404`/`500` for (possibly localized)
* error routes, `200` otherwise.
*/
function getDefaultStatusCode(manifest, routeData, pathname) {
	if (isFallbackRouteMatch(routeData, pathname)) return 302;
	const route = removeTrailingForwardSlash(routeData.route);
	const locales = manifest.i18n?.locales;
	if (isRoute404(route) || isLocalizedErrorRoute(route, 404, locales)) return 404;
	if (isRoute500(route) || isLocalizedErrorRoute(route, 500, locales)) return 500;
	return 200;
}
/**
* Returns true if the route definition contains `.html` as a static segment part,
* as is the case for routes like `[slug].html.astro`. Used to avoid stripping the
* `.html` suffix from pathnames that intentionally include it.
*/
function routeHasHtmlExtension(route) {
	return route.segments.some((segment) => segment.some((part) => !part.dynamic && part.content.includes(".html")));
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/logger/manifest-logger.js
var loggers = /* @__PURE__ */ new WeakMap();
/**
* One identity-stable logger per manifest. Created on first access as a
* console logger at `manifest.logLevel`.
*
* The instance is never replaced: `getResolvedLogger` swaps the
* destination in place via `AstroLogger.setDestination`, so every holder
* (state-captured logger, adapterLogger's retained options) writes to the
* new destination immediately.
*/
function getLogger(manifest) {
	let logger = loggers.get(manifest);
	if (!logger) {
		logger = createConsoleLogger({ level: manifest.logLevel });
		loggers.set(manifest, logger);
	}
	return logger;
}
var resolvedLogger = createAsyncManifestMemo(async (manifest) => {
	const logger = getLogger(manifest);
	try {
		const destination = (await manifest.logger?.())?.default;
		if (destination) logger.setDestination(destination);
	} catch (error) {
		logger.error("config", "Failed to load the configured logger destination; continuing with the console logger.\n" + (error instanceof Error ? error.stack ?? error.message : String(error)));
	}
	return logger;
});
/**
* The manifest's logger with the user-configured destination (the
* `manifest.logger` thunk) resolved and applied via `setDestination` on the
* identity-stable logger. Memoized single-flight; awaited at request entry.
*
* Never rejects: a destination that fails to load is reported through the
* unswapped (console) logger, which stays in place — a broken custom
* destination cannot fail a request. Because the derivation always resolves,
* the memo's delete-on-rejection retry path never triggers: the thunk runs
* at most once per manifest.
*/
function getResolvedLogger(manifest) {
	return resolvedLogger.get(manifest);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/build/util.js
/**
* Given the Astro configuration, it tells if a slash should be appended or not
*/
function shouldAppendForwardSlash(trailingSlash, buildFormat) {
	switch (trailingSlash) {
		case "always": return true;
		case "never": return false;
		case "ignore": switch (buildFormat) {
			case "directory": return true;
			case "preserve":
			case "file": return false;
		}
	}
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/request.js
/**
* Used by astro internals to create a web standard request object.
*
* The user of this function may provide the data in a runtime-agnostic way.
*
* This is used by the static build to create fake requests for prerendering, and by the dev server to convert node requests into the standard request object.
*/
function createRequest({ url, headers, method = "GET", body = void 0, logger, isPrerendered = false, routePattern, init }) {
	const headersObj = isPrerendered ? void 0 : headers instanceof Headers ? headers : new Headers(Object.entries(headers).filter(([name]) => !name.startsWith(":")));
	if (typeof url === "string") url = new URL(url);
	if (isPrerendered) url.search = "";
	const request = new Request(url, {
		method,
		headers: headersObj,
		body: isPrerendered ? null : body,
		...init
	});
	if (isPrerendered) {
		let _headers = request.headers;
		const { value, writable, ...headersDesc } = Object.getOwnPropertyDescriptor(request, "headers") || {};
		Object.defineProperty(request, "headers", {
			...headersDesc,
			get() {
				logger.warn(null, `\`Astro.request.headers\` was used when rendering the route \`${routePattern}'\`. \`Astro.request.headers\` is not available on prerendered pages. If you need access to request headers, make sure that the page is server-rendered using \`export const prerender = false;\` or by setting \`output\` to \`"server"\` in your Astro config to make all your pages server-rendered by default.`);
				return _headers;
			},
			set(newHeaders) {
				_headers = newHeaders;
			}
		});
	}
	return request;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/util/pathname.js
/**
* Thrown when a URL path is encoded so many times that we give up decoding it
* (see {@link validateAndDecodePathname}). When this happens we reject the
* request with a `400` instead of guessing the path. If we let a half-decoded
* path through, your middleware might check one path while Astro routes to a
* different one.
*/
var MultiLevelEncodingError = class extends Error {
	constructor() {
		super("URL encoding depth exceeded the maximum number of decode iterations");
		this.name = "MultiLevelEncodingError";
	}
};
/**
* How many times {@link validateAndDecodePathname} will decode a path before
* giving up. A normal URL is encoded once, or at most twice — for example a
* `[` (`%5B`) can arrive as `%255B` when a link is built from a value that was
* already encoded. A path that is still encoded after this many tries is
* almost certainly an attack, so we reject it instead of decoding again.
*/
var MAX_DECODE_ITERATIONS = 10;
/**
* Decodes a URL path over and over until it stops changing, so a path that was
* encoded several times ends up as a single, final path. This stops someone
* from sneaking a path like `/admin` past middleware by encoding it multiple
* times — middleware always sees the real, decoded path.
*
* @param pathname - The path to decode
* @returns The final, fully decoded path
* @throws Error if the path has broken encoding that can't be decoded at all
*   (for example a lone `%` that isn't followed by two hex digits)
* @throws MultiLevelEncodingError if the path is still changing after
*   {@link MAX_DECODE_ITERATIONS} tries (it was encoded too many times).
*   Handing back a half-decoded path here would bring back the security hole
*   this function exists to close.
*/
function validateAndDecodePathname(pathname) {
	let decoded;
	try {
		decoded = decodeURI(pathname);
	} catch (_e) {
		throw new Error("Invalid URL encoding");
	}
	let iterations = 0;
	while (decoded !== pathname) {
		if (iterations >= MAX_DECODE_ITERATIONS) throw new MultiLevelEncodingError();
		pathname = decoded;
		try {
			decoded = decodeURI(pathname);
		} catch {
			break;
		}
		iterations++;
	}
	return decoded;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/rewrite.js
/**
* Shared logic to retrieve the rewritten route. It returns a tuple that represents:
* 1. The new `Request` object. It contains `base`
* 2.
*/
async function findRouteToRewrite({ payload, routes, request, trailingSlash, buildFormat, base, outDir, validate }) {
	let newUrl = void 0;
	if (payload instanceof URL) newUrl = payload;
	else if (payload instanceof Request) newUrl = new URL(payload.url);
	else newUrl = new URL(collapseDuplicateSlashes(payload), new URL(request.url).origin);
	const { pathname, resolvedUrlPathname } = normalizeRewritePathname(newUrl.pathname, base, trailingSlash, buildFormat);
	newUrl.pathname = resolvedUrlPathname;
	const decodedPathname = validateAndDecodePathname(pathname);
	if (isRoute404(decodedPathname)) {
		const errorRoute = routes.find((route) => isRoute404(route.route));
		if (errorRoute) return {
			routeData: errorRoute,
			newUrl,
			pathname: decodedPathname
		};
	}
	if (isRoute500(decodedPathname)) {
		const errorRoute = routes.find((route) => isRoute500(route.route));
		if (errorRoute) return {
			routeData: errorRoute,
			newUrl,
			pathname: decodedPathname
		};
	}
	let foundRoute;
	let firstValidationError = null;
	for (const route of routes) if (route.pattern.test(decodedPathname)) {
		if (route.params && route.params.length !== 0) {
			if (route.distURL && route.distURL.length !== 0) {
				if (!route.distURL.find((url) => url.href.replace(outDir.toString(), "").replace(/(?:\/index\.html|\.html)$/, "") === trimSlashes(pathname))) continue;
			} else {
				let ownsPathname;
				try {
					ownsPathname = await validate(route, decodedPathname);
				} catch (error) {
					firstValidationError ??= error;
					continue;
				}
				if (!ownsPathname) continue;
			}
		}
		foundRoute = route;
		break;
	}
	if (foundRoute) return {
		routeData: foundRoute,
		newUrl,
		pathname: decodedPathname
	};
	else if (firstValidationError) throw firstValidationError;
	else {
		const custom404 = routes.find((route) => isRoute404(route.route));
		if (custom404) return {
			routeData: custom404,
			newUrl,
			pathname
		};
		else return {
			routeData: DEFAULT_404_ROUTE,
			newUrl,
			pathname
		};
	}
}
/**
* Utility function that creates a new `Request` with a new URL from an old `Request`.
*
* @param newUrl The new `URL`
* @param oldRequest The old `Request`
* @param isPrerendered It needs to be the flag of the previous routeData, before the rewrite
* @param logger
* @param routePattern
*/
function copyRequest(newUrl, oldRequest, isPrerendered, logger, routePattern) {
	const canHaveBody = oldRequest.method !== "GET" && oldRequest.method !== "HEAD";
	if (canHaveBody && oldRequest.bodyUsed) throw new AstroError(RewriteWithBodyUsed);
	return createRequest({
		url: newUrl,
		method: oldRequest.method,
		body: canHaveBody ? oldRequest.body : void 0,
		isPrerendered,
		logger,
		headers: isPrerendered ? {} : oldRequest.headers,
		routePattern,
		init: {
			referrer: oldRequest.referrer,
			referrerPolicy: oldRequest.referrerPolicy,
			mode: oldRequest.mode,
			credentials: oldRequest.credentials,
			cache: oldRequest.cache,
			redirect: oldRequest.redirect,
			integrity: oldRequest.integrity,
			signal: oldRequest.signal,
			keepalive: oldRequest.keepalive,
			duplex: "half"
		}
	});
}
function setOriginPathname(request, pathname, trailingSlash, buildFormat) {
	if (!pathname) pathname = "/";
	const shouldAppendSlash = shouldAppendForwardSlash(trailingSlash, buildFormat);
	let finalPathname;
	if (pathname === "/") finalPathname = "/";
	else if (shouldAppendSlash) finalPathname = appendForwardSlash(pathname);
	else finalPathname = removeTrailingForwardSlash(pathname);
	Reflect.set(request, originPathnameSymbol, encodeURIComponent(finalPathname));
}
function getOriginPathname(request) {
	const origin = Reflect.get(request, originPathnameSymbol);
	if (origin) return decodeURIComponent(origin);
	return new URL(request.url).pathname;
}
/**
* Pure function that normalizes a rewrite target pathname by stripping the base,
* handling trailing slashes, removing `.html` suffixes, and computing the final
* full URL pathname (with base re-prepended).
*/
function normalizeRewritePathname(urlPathname, base, trailingSlash, buildFormat) {
	let pathname = collapseDuplicateSlashes(urlPathname);
	const shouldAppendSlash = shouldAppendForwardSlash(trailingSlash, buildFormat);
	if (base !== "/") {
		if (urlPathname === base || urlPathname === removeTrailingForwardSlash(base)) pathname = "/";
		else if (urlPathname.startsWith(base)) {
			pathname = shouldAppendSlash ? appendForwardSlash(urlPathname) : removeTrailingForwardSlash(urlPathname);
			pathname = pathname.slice(base.length);
		}
	}
	pathname = prependForwardSlash(pathname);
	if (buildFormat === "file") pathname = pathname.replace(/\.html$/, "");
	let resolvedUrlPathname;
	if (base !== "/" && (pathname === "" || pathname === "/") && !shouldAppendSlash) resolvedUrlPathname = removeTrailingForwardSlash(base);
	else resolvedUrlPathname = joinPaths(...[base, pathname].filter(Boolean));
	return {
		pathname,
		resolvedUrlPathname
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/environment/production.js
async function getModuleForRoute$1(manifest, route) {
	for (const defaultRoute of getDefaultRoutes(manifest)) if (route.component === defaultRoute.component) return { page: () => Promise.resolve(defaultRoute.instance) };
	let routeToProcess = route;
	if (routeIsRedirect(route)) {
		if (route.redirectRoute) routeToProcess = route.redirectRoute;
		else return RedirectSinglePageBuiltModule;
	} else if (routeIsFallback(route)) routeToProcess = getFallbackRoute(route, manifest.routes);
	if (manifest.pageMap) {
		const importComponentInstance = manifest.pageMap.get(routeToProcess.component);
		if (!importComponentInstance) throw new Error(`Unexpectedly unable to find a component instance for route ${route.route}`);
		return await importComponentInstance();
	} else if (manifest.pageModule) return manifest.pageModule;
	throw new Error("Astro couldn't find the correct page to render, probably because it wasn't correctly mapped for SSR usage. This is an internal error, please file an issue.");
}
async function getComponentByRoute$1(manifest, routeData) {
	return (await getModuleForRoute$1(manifest, routeData)).page();
}
/**
* The production / bundled environment — the default when nothing is
* registered. A stateless module constant derived from the manifest alone.
*/
var productionEnvironment = {
	name: "production",
	runtimeMode: "production",
	defaultStreaming: () => true,
	async resolve(manifest, specifier) {
		if (!(specifier in manifest.entryModules)) throw new Error(`Unable to resolve [${specifier}]`);
		const bundlePath = manifest.entryModules[specifier];
		if (bundlePath.startsWith("data:") || bundlePath.length === 0) return bundlePath;
		else return createAssetLink(bundlePath, manifest.base, manifest.assetsPrefix);
	},
	async headElements(manifest, routeData) {
		const { assetsPrefix, base } = manifest;
		const routeInfo = manifest.routes.find((route) => route.routeData.route === routeData.route);
		const links = /* @__PURE__ */ new Set();
		const scripts = /* @__PURE__ */ new Set();
		const styles = createStylesheetElementSet(routeInfo?.styles ?? [], base, assetsPrefix);
		for (const script of routeInfo?.scripts ?? []) if ("stage" in script) {
			if (script.stage === "head-inline") scripts.add({
				props: {},
				children: script.children
			});
		} else scripts.add(createModuleScriptElement(script, base, assetsPrefix));
		return {
			links,
			styles,
			scripts
		};
	},
	componentMetadata() {},
	getComponentByRoute: getComponentByRoute$1,
	getModuleForRoute: getModuleForRoute$1,
	async tryRewrite(manifest, payload, request) {
		const { newUrl, pathname, routeData } = await findRouteToRewrite({
			payload,
			request,
			routes: manifest.routes.map((r) => r.routeData),
			trailingSlash: manifest.trailingSlash,
			buildFormat: manifest.buildFormat,
			base: manifest.base,
			outDir: manifest.serverLike ? manifest.buildClientDir : manifest.outDir,
			validate: createRewriteRouteValidator(manifest, getComponentByRoute$1)
		});
		return {
			newUrl,
			pathname,
			componentInstance: await getComponentByRoute$1(manifest, routeData),
			routeData
		};
	},
	getRenderers(manifest) {
		return manifest.renderers;
	},
	errorStrategy: "default",
	rendersRedirectPage: () => false,
	injectCspMetaTagsOnErrorPages: false,
	logsStreamErrors: true,
	logRequest() {}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/environment/index.js
var environments = /* @__PURE__ */ new WeakMap();
/**
* Registers the environment for a manifest. Idempotent; last registration wins
* (build may re-register after internals/options injection if it prefers).
*/
function setEnvironment(manifest, env) {
	environments.set(manifest, env);
}
/**
* The environment for a manifest. Defaults to the production (bundled)
* implementation, which is derivable from the manifest alone — so a bare
* `new FetchState(request)` in a bundled worker needs no registration.
*/
function getEnvironment(manifest) {
	return environments.get(manifest) ?? productionEnvironment;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/generator.js
/**
* Sanitizes the parameters object by normalizing string values and replacing certain characters with their URL-encoded equivalents.
* @param {Record<string, string | number>} params - The parameters object to be sanitized.
* @returns {Record<string, string | number>} The sanitized parameters object.
*/
function sanitizeParams(params) {
	return Object.fromEntries(Object.entries(params).map(([key, value]) => {
		if (typeof value === "string") return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
		return [key, value];
	}));
}
function getParameter(part, params) {
	if (part.spread) return params[part.content.slice(3)] ?? "";
	if (part.dynamic) {
		if (params[part.content] === void 0) throw new TypeError(`Missing parameter: ${part.content}`);
		return params[part.content];
	}
	return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
	const segmentPath = segment.map((part) => getParameter(part, params)).join("");
	return segmentPath ? collapseDuplicateLeadingSlashes("/" + segmentPath) : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
	return (params = {}) => {
		const sanitizedParams = sanitizeParams(params ?? {});
		let trailing = "";
		if (addTrailingSlash === "always" && segments.length) trailing = "/";
		return segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing || "/";
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/internal/validation.js
var VALID_PARAM_TYPES = ["string", "undefined"];
/** Throws error for invalid parameter in getStaticPaths() response */
function validateGetStaticPathsParameter([key, value], route) {
	if (!VALID_PARAM_TYPES.includes(typeof value)) throw new AstroError({
		...GetStaticPathsInvalidRouteParam,
		message: GetStaticPathsInvalidRouteParam.message(key, value, typeof value),
		location: { file: route }
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/params.js
/**
* given a route's Params object, validate parameter
* values and create a stringified key for the route
* that can be used to match request routes
*/
function stringifyParams(params, route, trailingSlash) {
	if (route.type === "endpoint" && hasFileExtension(route.route)) trailingSlash = "never";
	const validatedParams = {};
	for (const [key, value] of Object.entries(params)) {
		validateGetStaticPathsParameter([key, value], route.component);
		if (value !== void 0) validatedParams[key] = trimSlashes(value);
	}
	return getRouteGenerator(route.segments, trailingSlash)(validatedParams);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/validation.js
/** Error for deprecated or malformed route components */
function validateDynamicRouteModule(mod, { ssr, route }) {
	if ((!ssr || route.prerender) && route.origin !== "internal" && !mod.getStaticPaths) throw new AstroError({
		...GetStaticPathsRequired,
		location: { file: route.component }
	});
}
/** Throw error and log warnings for malformed getStaticPaths() response */
function validateGetStaticPathsResult(result, route) {
	if (!Array.isArray(result)) throw new AstroError({
		...InvalidGetStaticPathsReturn,
		message: InvalidGetStaticPathsReturn.message(typeof result),
		location: { file: route.component }
	});
	result.forEach((pathObject) => {
		if (typeof pathObject === "object" && Array.isArray(pathObject) || pathObject === null) throw new AstroError({
			...InvalidGetStaticPathsEntry,
			message: InvalidGetStaticPathsEntry.message(Array.isArray(pathObject) ? "array" : typeof pathObject)
		});
		if (pathObject.params === void 0 || pathObject.params === null || pathObject.params && Object.keys(pathObject.params).length === 0) throw new AstroError({
			...GetStaticPathsExpectedParams,
			location: { file: route.component }
		});
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/render/paginate.js
function generatePaginateFunction(routeMatch, base, trailingSlash) {
	return function paginateUtility(data, args = {}) {
		const generate = getRouteGenerator(routeMatch.segments, trailingSlash);
		let { pageSize: _pageSize, params: _params, props: _props, format: _format } = args;
		const pageSize = _pageSize || 10;
		const paramName = "page";
		const additionalParams = _params || {};
		const additionalProps = _props || {};
		const formatUrl = _format || ((url) => url);
		let includesFirstPageNumber;
		if (routeMatch.params.includes(`...${paramName}`)) includesFirstPageNumber = false;
		else if (routeMatch.params.includes(`${paramName}`)) includesFirstPageNumber = true;
		else throw new AstroError({
			...PageNumberParamNotFound,
			message: PageNumberParamNotFound.message(paramName)
		});
		const lastPage = Math.max(1, Math.ceil(data.length / pageSize));
		return [...Array(lastPage).keys()].map((num) => {
			const pageNum = num + 1;
			const start = pageSize === Number.POSITIVE_INFINITY ? 0 : (pageNum - 1) * pageSize;
			const end = Math.min(start + pageSize, data.length);
			const params = {
				...additionalParams,
				[paramName]: includesFirstPageNumber || pageNum > 1 ? String(pageNum) : void 0
			};
			const current = formatUrl(addRouteBase(generate({ ...params }), base));
			const next = pageNum === lastPage ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: String(pageNum + 1)
			}), base));
			const prev = pageNum === 1 ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: !includesFirstPageNumber && pageNum - 1 === 1 ? void 0 : String(pageNum - 1)
			}), base));
			const first = pageNum === 1 ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: includesFirstPageNumber ? "1" : void 0
			}), base));
			const last = pageNum === lastPage ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: String(lastPage)
			}), base));
			return {
				params,
				props: {
					...additionalProps,
					page: {
						data: data.slice(start, end),
						start,
						end: end - 1,
						size: pageSize,
						total: data.length,
						currentPage: pageNum,
						lastPage,
						url: {
							current,
							next,
							prev,
							first,
							last
						}
					}
				}
			};
		});
	};
}
function addRouteBase(route, base) {
	let routeWithBase = joinPaths(base, route);
	if (routeWithBase === "") routeWithBase = "/";
	return routeWithBase;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/render/route-cache.js
async function callGetStaticPaths({ mod, route, routeCache, ssr, base, trailingSlash }) {
	const cached = routeCache.get(route);
	if (!mod) throw new Error("This is an error caused by Astro and not your code. Please file an issue.");
	if (cached?.staticPaths && cached.mod === mod) return cached.staticPaths;
	validateDynamicRouteModule(mod, {
		ssr,
		route
	});
	if (ssr && !route.prerender || route.origin === "internal") {
		const entry = Object.assign([], { keyed: /* @__PURE__ */ new Map() });
		routeCache.set(route, {
			...cached,
			mod,
			staticPaths: entry
		});
		return entry;
	}
	const keyedStaticPaths = await computeStaticPaths(mod, route, base, trailingSlash);
	routeCache.set(route, {
		mod,
		staticPaths: keyedStaticPaths
	});
	return keyedStaticPaths;
}
/** Replaces a partial entry with the full result, sharing one `getStaticPaths()` call between concurrent misses. */
function completeStaticPaths({ route, routeCache, base, trailingSlash }) {
	const cached = routeCache.get(route);
	if (!cached?.partial) return void 0;
	cached.complete ??= computeStaticPaths(cached.mod, route, base, trailingSlash).then((staticPaths) => {
		routeCache.set(route, {
			mod: cached.mod,
			staticPaths
		});
		return staticPaths;
	});
	return cached.complete;
}
async function computeStaticPaths(mod, route, base, trailingSlash) {
	let staticPaths = [];
	if (!mod.getStaticPaths) throw new Error("Unexpected Error.");
	staticPaths = await mod.getStaticPaths({
		paginate: generatePaginateFunction(route, base, trailingSlash),
		routePattern: route.route
	});
	validateGetStaticPathsResult(staticPaths, route);
	const keyedStaticPaths = Object.assign(staticPaths.slice(), { keyed: /* @__PURE__ */ new Map() });
	for (const sp of keyedStaticPaths) {
		const paramsKey = stringifyParams(sp.params, route, trailingSlash);
		keyedStaticPaths.keyed.set(paramsKey, sp);
	}
	return keyedStaticPaths;
}
/**
* Manage the route cache, responsible for caching data related to each route,
* including the result of calling getStaticPaths(). This gives route matching,
* params/props resolution, and prerender generation a shared static-path table.
*
* In dev, this cache intentionally survives requests. It is invalidated by route
* module identity changes after HMR or by explicit cache clears from content data
* changes, not by each request. Dev route matching can call getStaticPaths()
* before rendering, and render-time props resolution may ask for it again.
*/
var RouteCache = class {
	logger;
	cache = {};
	runtimeMode;
	constructor(logger, runtimeMode = "production") {
		this.logger = logger;
		this.runtimeMode = runtimeMode;
	}
	/** Clear the cache. */
	clearAll() {
		this.cache = {};
	}
	set(route, entry) {
		const key = this.key(route);
		const existing = this.cache[key];
		if (this.runtimeMode === "production" && existing?.staticPaths && !existing.partial) this.logger.warn(null, `Internal Warning: route cache overwritten. (${key})`);
		this.cache[key] = entry;
	}
	get(route) {
		return this.cache[this.key(route)];
	}
	key(route) {
		return `${route.route}_${route.component}`;
	}
};
var routeCaches = createManifestMemo((manifest) => new RouteCache(getLogger(manifest), getEnvironment(manifest).runtimeMode));
/**
* The `RouteCache` for a manifest. Cleared via
* `getRouteCache(manifest).clearAll()` on dev `astro:content-changed`.
*/
function getRouteCache(manifest) {
	return routeCaches.get(manifest);
}
function findPathItemByKey(staticPaths, params, route, logger, trailingSlash) {
	const paramsKey = stringifyParams(params, route, trailingSlash);
	const matchedStaticPath = staticPaths.keyed.get(paramsKey);
	if (matchedStaticPath) return matchedStaticPath;
	logger.debug("router", `findPathItemByKey() - Unexpected cache miss looking for ${paramsKey}`);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/render/params-and-props.js
async function getProps(opts) {
	const { logger, mod, routeData: route, routeCache, pathname, serverLike, base, trailingSlash } = opts;
	if (!route || route.pathname) return {};
	if (routeIsRedirect(route) || routeIsFallback(route) || route.component === "astro-default-404.astro") return {};
	const getStaticPathsOptions = {
		mod,
		route,
		routeCache,
		ssr: serverLike,
		base,
		trailingSlash
	};
	const staticPaths = await callGetStaticPaths(getStaticPathsOptions);
	const params = getParams(route, pathname);
	let matchedStaticPath = findPathItemByKey(staticPaths, params, route, logger, trailingSlash);
	if (!matchedStaticPath) {
		const allStaticPaths = await completeStaticPaths(getStaticPathsOptions);
		if (allStaticPaths) matchedStaticPath = findPathItemByKey(allStaticPaths, params, route, logger, trailingSlash);
	}
	if (!matchedStaticPath && route.origin !== "internal" && (serverLike ? route.prerender : true)) throw new AstroError({
		...NoMatchingStaticPathFound,
		message: NoMatchingStaticPathFound.message(pathname),
		hint: NoMatchingStaticPathFound.hint([route.component])
	});
	if (mod) validatePrerenderEndpointCollision(route, mod, params);
	return matchedStaticPath?.props ? { ...matchedStaticPath.props } : {};
}
/**
* When given a route with the pattern `/[x]/[y]/[z]/svelte`, and a pathname `/a/b/c/svelte`,
* returns the params object: { x: "a", y: "b", z: "c" }.
*/
function getParams(route, pathname) {
	if (!route.params.length) return {};
	const hasHtmlSuffix = pathname.endsWith(".html") && !routeHasHtmlExtension(route);
	const path = hasHtmlSuffix && route.type === "page" ? pathname.slice(0, -5) : pathname;
	const allPatterns = [route, ...route.fallbackRoutes].map((r) => r.pattern);
	let paramsMatch = allPatterns.map((pattern) => pattern.exec(path)).find((x) => x);
	if (!paramsMatch && hasHtmlSuffix && route.type !== "page") {
		const strippedPath = pathname.endsWith("/index.html") ? pathname.slice(0, -11) || "/" : pathname.slice(0, -5);
		paramsMatch = allPatterns.map((pattern) => pattern.exec(strippedPath)).find((x) => x);
	}
	if (!paramsMatch) return {};
	const params = {};
	route.params.forEach((key, i) => {
		if (key.startsWith("...")) params[key.slice(3)] = paramsMatch[i + 1] ? paramsMatch[i + 1] : void 0;
		else params[key] = paramsMatch[i + 1];
	});
	return params;
}
/**
* If we have an endpoint at `src/pages/api/[slug].ts` that's prerendered, and the `slug`
* is `undefined`, throw an error as we can't generate the `/api` file and `/api` directory
* at the same time. Using something like `[slug].json.ts` instead will work.
*/
function validatePrerenderEndpointCollision(route, mod, params) {
	if (route.type === "endpoint" && mod.getStaticPaths) {
		const lastSegment = route.segments[route.segments.length - 1];
		const paramValues = Object.values(params);
		const lastParam = paramValues[paramValues.length - 1];
		if (lastSegment.length === 1 && lastSegment[0].dynamic && lastParam === void 0) throw new AstroError({
			...PrerenderDynamicEndpointPathCollide,
			message: PrerenderDynamicEndpointPathCollide.message(route.route),
			hint: PrerenderDynamicEndpointPathCollide.hint(route.component),
			location: { file: route.component }
		});
	}
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/rewrite-validate.js
/**
* Creates the check `findRouteToRewrite` runs on a dynamic route whose
* `distURL` is empty. Returns `true` when `getStaticPaths()` produces the
* pathname, `false` when it throws `NoMatchingStaticPathFound`, and rethrows
* any other error so a broken `getStaticPaths()` is not hidden as a 404.
*/
function createRewriteRouteValidator(manifest, getComponentByRoute) {
	return async (route, pathname) => {
		try {
			await getProps({
				mod: await getComponentByRoute(manifest, route),
				routeData: route,
				routeCache: getRouteCache(manifest),
				pathname,
				logger: getLogger(manifest),
				serverLike: manifest.serverLike,
				base: manifest.base,
				trailingSlash: manifest.trailingSlash
			});
			return true;
		} catch (e) {
			if (isAstroError(e) && e.title === NoMatchingStaticPathFound.title) return false;
			throw e;
		}
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/build/plugins/util.js
var ASTRO_PAGE_KEY_SEPARATOR = "&";
/**
* Generate a unique key to identify each page in the build process.
* @param route Usually pageData.route.route
* @param componentPath Usually pageData.component
*/
function makePageDataKey(route, componentPath) {
	return route + ASTRO_PAGE_KEY_SEPARATOR + componentPath;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/build/runtime.js
/**
* From its route and component, get the page data from the build internals.
* @param internals Build Internals with all the pages
* @param route The route of the page, used to identify the page
* @param component The component of the page, used to identify the page
*/
function getPageData(internals, route, component) {
	let pageData = internals.pagesByKeys.get(makePageDataKey(route, component));
	if (pageData) return pageData;
}
/**
* Sort a page's CSS by depth. A higher depth means that the CSS comes from shared subcomponents.
* A lower depth means it comes directly from the top-level page.
* Can be used to sort stylesheets so that shared rules come first
* and page-specific rules come after.
*/
function cssOrder(a, b) {
	let depthA = a.depth, depthB = b.depth, orderA = a.order, orderB = b.order;
	if (orderA === -1 && orderB >= 0) return 1;
	else if (orderB === -1 && orderA >= 0) return -1;
	else if (orderA > orderB) return 1;
	else if (orderA < orderB) return -1;
	else if (depthA === -1) return -1;
	else if (depthB === -1) return 1;
	else return depthA > depthB ? -1 : 1;
}
/**
* Merges inline CSS into as few stylesheets as possible,
* preserving ordering when there are non-inlined in between.
*
* CSS chunks containing `@import` are never merged with other chunks.
* Per CSS spec, `@import` rules must appear at the top of a stylesheet
* or browsers silently ignore them. Keeping these chunks as separate
* `<style>` tags ensures the `@import` stays at the top of its own stylesheet.
*/
function mergeInlineCss(acc, current) {
	const lastAdded = acc.at(acc.length - 1);
	const lastWasInline = lastAdded?.type === "inline";
	const currentIsInline = current?.type === "inline";
	if (lastWasInline && currentIsInline) {
		const currentHasImport = current.content.includes("@import");
		const lastHasImport = lastAdded.content.includes("@import");
		if (!currentHasImport && !lastHasImport) {
			const merged = {
				type: "inline",
				content: lastAdded.content + current.content
			};
			acc[acc.length - 1] = merged;
			return acc;
		}
	}
	acc.push(current);
	return acc;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/build/environment.js
async function getModuleForRoute(manifest, route) {
	for (const defaultRoute of getDefaultRoutes(manifest)) if (route.component === defaultRoute.component) return { page: () => Promise.resolve(defaultRoute.instance) };
	let routeToProcess = route;
	if (routeIsRedirect(route)) {
		if (route.redirectRoute) routeToProcess = route.redirectRoute;
		else return RedirectSinglePageBuiltModule;
	} else if (routeIsFallback(route)) routeToProcess = getFallbackRoute(route, manifest.routes);
	if (manifest.pageMap) {
		const importComponentInstance = manifest.pageMap.get(routeToProcess.component);
		if (!importComponentInstance) throw new Error(`Unexpectedly unable to find a component instance for route ${route.route}`);
		return await importComponentInstance();
	} else if (manifest.pageModule) return manifest.pageModule;
	throw new Error("Astro couldn't find the correct page to render, probably because it wasn't correctly mapped for SSR usage. This is an internal error, please file an issue.");
}
async function getComponentByRoute(manifest, routeData) {
	return (await getModuleForRoute(manifest, routeData)).page();
}
function createBuildEnvironment() {
	let internals;
	let options;
	function getInternals() {
		if (!internals) throw new Error("No internals defined");
		return internals;
	}
	function getOptions() {
		if (!options) throw new Error("No options defined");
		return options;
	}
	function getSettings() {
		return getOptions().settings;
	}
	const resolveCache = /* @__PURE__ */ new Map();
	return {
		env: {
			name: "build",
			runtimeMode: "production",
			defaultStreaming: (manifest) => manifest.serverLike,
			async resolve(manifest, specifier) {
				if (resolveCache.has(specifier)) return resolveCache.get(specifier);
				const hashedFilePath = manifest.entryModules[specifier];
				if (typeof hashedFilePath !== "string" || hashedFilePath === "") {
					if (specifier === "astro:scripts/before-hydration.js") {
						resolveCache.set(specifier, "");
						return "";
					}
					throw new Error(`Cannot find the built path for ${specifier}`);
				}
				const assetLink = createAssetLink(hashedFilePath, manifest.base, manifest.assetsPrefix);
				resolveCache.set(specifier, assetLink);
				return assetLink;
			},
			headElements(manifest, routeData) {
				const { assetsPrefix, base } = manifest;
				const settings = getSettings();
				const buildInternals = getInternals();
				const links = /* @__PURE__ */ new Set();
				const pageBuildData = getPageData(buildInternals, routeData.route, routeData.component);
				const scripts = /* @__PURE__ */ new Set();
				const styles = createStylesheetElementSet(pageBuildData?.styles.sort(cssOrder).map(({ sheet }) => sheet).reduce(mergeInlineCss, []) ?? [], base, assetsPrefix);
				if (settings.scripts.some((script) => script.stage === "page")) {
					const hashedFilePath = buildInternals.entrySpecifierToBundleMap.get(PAGE_SCRIPT_ID);
					if (typeof hashedFilePath !== "string") throw new Error(`Cannot find the built path for ${PAGE_SCRIPT_ID}`);
					const src = createAssetLink(hashedFilePath, base, assetsPrefix);
					scripts.add({
						props: {
							type: "module",
							src
						},
						children: ""
					});
				}
				for (const script of settings.scripts) if (script.stage === "head-inline") scripts.add({
					props: {},
					children: script.content
				});
				return {
					scripts,
					styles,
					links
				};
			},
			componentMetadata() {},
			getComponentByRoute,
			getModuleForRoute,
			async tryRewrite(manifest, payload, request) {
				const { routeData, pathname, newUrl } = await findRouteToRewrite({
					payload,
					request,
					routes: manifest.routes.map((r) => r.routeData),
					trailingSlash: manifest.trailingSlash,
					buildFormat: manifest.buildFormat,
					base: manifest.base,
					outDir: manifest.serverLike ? manifest.buildClientDir : manifest.outDir,
					validate: createRewriteRouteValidator(manifest, getComponentByRoute)
				});
				return {
					routeData,
					componentInstance: await getComponentByRoute(manifest, routeData),
					newUrl,
					pathname
				};
			},
			getRenderers(manifest) {
				return manifest.renderers;
			},
			errorStrategy: "build",
			rendersRedirectPage() {
				return getSettings().redirectPage;
			},
			injectCspMetaTagsOnErrorPages: false,
			logsStreamErrors: false,
			logRequest() {}
		},
		setInternals(value) {
			internals = value;
		},
		setOptions(value) {
			options = value;
		},
		getInternals,
		getOptions,
		getSettings
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/app/validate-headers.js
/**
* Parses a potentially comma-separated multi-value header (as produced by
* proxy chains) and returns the first value, trimmed of whitespace.
* Returns `undefined` when the header is absent or empty.
*/
function getFirstForwardedValue(multiValueHeader) {
	return multiValueHeader?.toString().split(",").map((e) => e.trim())[0];
}
/**
* A host is a hostname (DNS name or IPv4 address) with an optional port. Anything else,
* such as userinfo (`user@`), path, query or fragment characters, whitespace or
* percent-encoding, is not a valid `Host`/`X-Forwarded-Host` value.
*/
var HOST_RE = /^[\w-]+(?:\.[\w-]+)*(?::\d{1,5})?$/;
/**
* Returns the host only if it is a plain `hostname[:port]`, otherwise `undefined`.
*/
function sanitizeHost(host) {
	if (!host) return void 0;
	if (!HOST_RE.test(host)) return void 0;
	return host;
}
/**
* Parses a `Host`/`X-Forwarded-Host` value into its hostname and port. Returns
* `undefined` for anything that isn't a plain `hostname[:port]`.
*/
function parseHost(host) {
	const sanitized = sanitizeHost(host);
	if (!sanitized) return void 0;
	const [hostname, port] = sanitized.split(":");
	const urlString = `http://${sanitized}`;
	if (!URL.canParse(urlString)) return void 0;
	const url = new URL(urlString);
	if (url.username !== "" || url.password !== "" || url.hostname !== hostname.toLowerCase()) return;
	return {
		host: sanitized,
		hostname: url.hostname,
		port
	};
}
/**
* Whether a single entry allows this protocol, hostname and port together, using the same
* rules as image `remotePatterns` (see `matchOrigin`).
*
* - `port` is the port of the host (e.g. from `example.com:8080`).
* - `forwardedPort` is the `X-Forwarded-Port` value. It is only allowed by an entry that
*   lists it explicitly.
*/
function matchesEntry(entry, protocol, host, forwardedPort) {
	const url = {
		protocol: `${protocol}:`,
		hostname: host.hostname,
		port: host.port ?? ""
	};
	if (forwardedPort !== void 0) return Boolean(entry.port) && matchOrigin({
		...url,
		port: forwardedPort
	}, entry);
	return matchOrigin(url, entry);
}
function matchesAnyEntry(allowedDomains, protocol, host, forwardedPort) {
	return allowedDomains.some((entry) => matchesEntry(entry, protocol, host, forwardedPort));
}
/**
* Validate a host against allowedDomains.
* Returns the host only if it matches an allowed pattern; otherwise, undefined.
* This prevents SSRF attacks by ensuring the Host header is trusted.
*/
function validateHost(host, protocol, allowedDomains) {
	if (!allowedDomains || allowedDomains.length === 0) return void 0;
	const parsed = parseHost(host);
	if (!parsed) return void 0;
	return matchesAnyEntry(allowedDomains, protocol, parsed) ? parsed.host : void 0;
}
/** A protocol value such as `https`, without the trailing colon. */
var PROTOCOL_RE = /^[a-z][a-z0-9+.-]*$/i;
/**
* Validate forwarded headers (proto, host, port) against allowedDomains.
*
* Protocol, host and port are validated together against each entry, never one at a time:
* - The forwarded host is accepted if an entry allows it with the forwarded protocol, or
*   with `fallback.protocol` (the protocol the server would otherwise use).
* - The forwarded protocol is accepted only if an entry for the host in use (the accepted
*   forwarded host, or else `fallback.host`) allows it. If no entry matches that host, the
*   forwarded protocol is not trusted.
* - The forwarded port is accepted only if the entry for the host in use lists it.
*
* Returns the values to apply. Values that aren't returned must not be applied.
*
* @param fallback What the server would use without forwarded headers: the protocol of the
*   connection or platform request, and the `Host` header or request URL host.
*/
function validateForwardedHeaders(forwardedProtocol, forwardedHost, forwardedPort, allowedDomains, fallback) {
	if (!allowedDomains || allowedDomains.length === 0) return {};
	const protocol = forwardedProtocol && PROTOCOL_RE.test(forwardedProtocol) ? forwardedProtocol.toLowerCase() : void 0;
	const port = forwardedPort && /^\d{1,5}$/.test(forwardedPort) ? forwardedPort : void 0;
	const protocols = protocol ? [protocol, fallback.protocol] : [fallback.protocol];
	/**
	* Finds the first protocol that an entry allows for this host, and whether the forwarded
	* port is allowed with it. A forwarded port that isn't listed for the host is dropped
	* rather than rejecting the host.
	*/
	const resolve = (host, candidates) => {
		for (const candidate of candidates) {
			if (port !== void 0 && matchesAnyEntry(allowedDomains, candidate, host, port)) return {
				protocol: candidate,
				port
			};
			if (matchesAnyEntry(allowedDomains, candidate, host)) return {
				protocol: candidate,
				port: void 0
			};
		}
	};
	const result = {};
	const parsedForwardedHost = parseHost(forwardedHost);
	const forwardedMatch = parsedForwardedHost && resolve(parsedForwardedHost, protocols);
	if (parsedForwardedHost && forwardedMatch) {
		result.host = parsedForwardedHost.host;
		if (protocol !== void 0 && forwardedMatch.protocol === protocol) result.protocol = protocol;
		if (forwardedMatch.port !== void 0) result.port = forwardedMatch.port;
		return result;
	}
	const parsedFallbackHost = parseHost(fallback.host);
	const fallbackMatch = parsedFallbackHost && resolve(parsedFallbackHost, protocols);
	if (fallbackMatch) {
		if (protocol !== void 0 && fallbackMatch.protocol === protocol) result.protocol = protocol;
		if (fallbackMatch.port !== void 0) result.port = fallbackMatch.port;
	}
	return result;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/i18n/domain.js
/**
* For domain-based i18n routing strategies, derives the locale-prefixed
* pathname from the request's `Host` header rather than its URL. For example,
* a request for `/foo` served from `https://example.fr` resolves to `/fr/foo`.
*
* Returns `undefined` when the strategy isn't domain-based or the host isn't
* mapped to a locale — in which case normal pathname routing applies.
*
*/
function computePathnameFromDomain(request, url, i18n, base, trailingSlash, allowedDomains, logger, pathnameFromRequest) {
	let pathname = void 0;
	if (i18n && (i18n.strategy === "domains-prefix-always" || i18n.strategy === "domains-prefix-other-locales" || i18n.strategy === "domains-prefix-always-no-redirect")) {
		const requestHost = request.headers.get("Host") ?? void 0;
		const validated = validateForwardedHeaders(getFirstForwardedValue(request.headers.get("X-Forwarded-Proto") ?? void 0), getFirstForwardedValue(request.headers.get("X-Forwarded-Host") ?? void 0), getFirstForwardedValue(request.headers.get("X-Forwarded-Port") ?? void 0), allowedDomains, {
			protocol: url.protocol.slice(0, -1),
			host: requestHost ?? url.host
		});
		const protocol = validated.protocol ? `${validated.protocol}:` : url.protocol;
		const validatedRequestHost = allowedDomains?.length ? validateHost(requestHost, protocol.slice(0, -1), allowedDomains) : requestHost;
		const host = validated.host ?? validatedRequestHost;
		if (host && protocol) try {
			let locale;
			const hostAsUrl = new URL(`${protocol}//${host}`);
			if (hostAsUrl.username || hostAsUrl.password) return;
			hostAsUrl.port = "";
			for (const [domainKey, localeValue] of Object.entries(i18n.domainLookupTable)) {
				const domainKeyAsUrl = new URL(domainKey);
				if (hostAsUrl.host === domainKeyAsUrl.host && hostAsUrl.protocol === domainKeyAsUrl.protocol) {
					locale = localeValue;
					break;
				}
			}
			if (locale) {
				const requestPathname = pathnameFromRequest ?? stripRequestBase(url.pathname, base);
				pathname = prependForwardSlash(joinPaths(normalizeTheLocale(locale), requestPathname));
				if (trailingSlash === "always") pathname = appendForwardSlash(pathname);
				else if (trailingSlash === "never") pathname = removeTrailingForwardSlash(pathname);
				else if (url.pathname.endsWith("/")) pathname = appendForwardSlash(pathname);
			}
		} catch (e) {
			logger.error("router", `Astro tried to parse ${protocol}//${host} as an URL, but it threw a parsing error. Check the X-Forwarded-Host and X-Forwarded-Proto headers.`);
			logger.error("router", `Error: ${e}`);
		}
	}
	return pathname;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cookies/cookies.js
var DELETED_EXPIRATION = /* @__PURE__ */ new Date(0);
var DELETED_VALUE = "deleted";
var responseSentSymbol = Symbol.for("astro.responseSent");
var identity = (value) => value;
var AstroCookie = class {
	value;
	constructor(value) {
		this.value = value;
	}
	json() {
		if (this.value === void 0) throw new Error(`Cannot convert undefined to an object.`);
		return JSON.parse(this.value);
	}
	number() {
		return Number(this.value);
	}
	boolean() {
		if (this.value === "false") return false;
		if (this.value === "0") return false;
		return Boolean(this.value);
	}
};
var AstroCookies = class {
	#request;
	#requestValues;
	#outgoing;
	#consumed;
	#logger;
	constructor(request, logger) {
		this.#request = request;
		this.#requestValues = null;
		this.#outgoing = null;
		this.#consumed = false;
		this.#logger = logger;
	}
	/**
	* Astro.cookies.delete(key) is used to delete a cookie. Using this method will result
	* in a Set-Cookie header added to the response.
	* @param key The cookie to delete
	* @param options Options related to this deletion, such as the path of the cookie.
	*/
	delete(key, options) {
		this.#ensureOutgoingMap().set(key, [
			DELETED_VALUE,
			stringifySetCookie({
				...options,
				name: key,
				value: DELETED_VALUE,
				expires: DELETED_EXPIRATION,
				maxAge: void 0
			}),
			false
		]);
	}
	/**
	* Astro.cookies.get(key) is used to get a cookie value. The cookie value is read from the
	* request. If you have set a cookie via Astro.cookies.set(key, value), the value will be taken
	* from that set call, overriding any values already part of the request.
	* @param key The cookie to get.
	* @returns An object containing the cookie value as well as convenience methods for converting its value.
	*/
	get(key, options = void 0) {
		if (this.#outgoing?.has(key)) {
			let [serializedValue, , isSetValue] = this.#outgoing.get(key);
			if (isSetValue) return new AstroCookie(serializedValue);
			else return;
		}
		const decode = options?.decode ?? decodeURIComponent;
		const values = this.#ensureParsed();
		if (key in values) {
			const value = values[key];
			if (value !== void 0) {
				let decodedValue;
				try {
					decodedValue = decode(value);
				} catch (_error) {
					decodedValue = value;
				}
				return new AstroCookie(decodedValue);
			}
		}
	}
	/**
	* Astro.cookies.has(key) returns a boolean indicating whether this cookie is either
	* part of the initial request or set via Astro.cookies.set(key)
	* @param key The cookie to check for.
	* @param _options This parameter is no longer used.
	* @returns
	*/
	has(key, _options) {
		if (this.#outgoing?.has(key)) {
			let [, , isSetValue] = this.#outgoing.get(key);
			return isSetValue;
		}
		return this.#ensureParsed()[key] !== void 0;
	}
	/**
	* Astro.cookies.set(key, value) is used to set a cookie's value. If provided
	* an object it will be stringified via JSON.stringify(value). Additionally you
	* can provide options customizing how this cookie will be set, such as setting httpOnly
	* in order to prevent the cookie from being read in client-side JavaScript.
	* @param key The name of the cookie to set.
	* @param value A value, either a string or other primitive or an object.
	* @param options Options for the cookie, such as the path and security settings.
	*/
	set(key, value, options) {
		if (this.#consumed) this.#logger.warn("SKIP_FORMAT", "Astro.cookies.set() was called after the cookies had already been sent to the browser.\nThis may have happened if this method was called in an imported component.\nPlease make sure that Astro.cookies.set() is only called in the frontmatter of the main page.");
		let serializedValue;
		if (typeof value === "string") serializedValue = value;
		else {
			let toStringValue = value.toString();
			if (toStringValue === Object.prototype.toString.call(value)) serializedValue = JSON.stringify(value);
			else serializedValue = toStringValue;
		}
		const { encode, ...attributes } = options ?? {};
		this.#ensureOutgoingMap().set(key, [
			serializedValue,
			stringifySetCookie({
				...attributes,
				name: key,
				value: serializedValue
			}, { encode }),
			true
		]);
		if (this.#request[responseSentSymbol]) throw new AstroError({ ...ResponseSentError });
	}
	/**
	* Merges a new AstroCookies instance into the current instance. Any new cookies
	* will be added to the current instance, overwriting any existing cookies with the same name.
	*/
	merge(cookies) {
		const outgoing = cookies.#outgoing;
		if (outgoing) for (const [key, value] of outgoing) this.#ensureOutgoingMap().set(key, value);
	}
	/**
	* Astro.cookies.header() returns an iterator for the cookies that have previously
	* been set by either Astro.cookies.set() or Astro.cookies.delete().
	* This method is primarily used by adapters to set the header on outgoing responses.
	* @returns
	*/
	*headers() {
		if (this.#outgoing == null) return;
		for (const [, value] of this.#outgoing) yield value[1];
	}
	/**
	* Marks the cookies as consumed and returns the header values.
	* After consumption, any subsequent `set()` calls will warn.
	*/
	consume() {
		this.#consumed = true;
		return this.headers();
	}
	/**
	* @deprecated Use the instance method `cookies.consume()` instead.
	* Kept for backward compatibility with adapters.
	*/
	static consume(cookies) {
		return cookies.consume();
	}
	#ensureParsed() {
		if (!this.#requestValues) this.#parse();
		if (!this.#requestValues) this.#requestValues = Object.create(null);
		return this.#requestValues;
	}
	#ensureOutgoingMap() {
		if (!this.#outgoing) this.#outgoing = /* @__PURE__ */ new Map();
		return this.#outgoing;
	}
	#parse() {
		const raw = this.#request.headers.get("cookie");
		if (!raw) return;
		this.#requestValues = parseCookie(raw, { decode: identity });
	}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cookies/response.js
var astroCookiesSymbol = Symbol.for("astro.cookies");
function attachCookiesToResponse(response, cookies) {
	Reflect.set(response, astroCookiesSymbol, cookies);
}
function getCookiesFromResponse(response) {
	let cookies = Reflect.get(response, astroCookiesSymbol);
	if (cookies != null) return cookies;
	else return;
}
function* getSetCookiesFromResponse(response) {
	const cookies = getCookiesFromResponse(response);
	if (!cookies) return [];
	for (const headerValue of cookies.consume()) yield headerValue;
	return [];
}
/**
* The ambient manifest: the explicitly registered one, else the virtual
* module's. Throws lazily when neither is available, so merely importing a
* module that uses this never fails — only actually handling a request does.
*/
function getAmbientManifest() {
	const manifest$1 = manifest;
	if (!manifest$1) throw new AstroError(NoManifestAvailable);
	return manifest$1;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/app/render-options.js
/**
* Symbol used to attach `ResolvedRenderOptions` to a `Request` object so
* that they can flow through the `FetchHandler` signature (which only takes
* a request) into the request handler chain. This is an internal implementation
* detail between `BaseApp` and the default handler pipeline.
*/
var renderOptionsSymbol = Symbol.for("astro.renderOptions");
/**
* Reads `ResolvedRenderOptions` that were attached to a request via
* `renderOptionsSymbol`. Returns `undefined` if no options are attached.
*/
function getRenderOptions(request) {
	return Reflect.get(request, renderOptionsSymbol);
}
/**
* Attaches `ResolvedRenderOptions` to a request via `renderOptionsSymbol` so
* that downstream handlers can read them.
*/
function setRenderOptions(request, options) {
	Reflect.set(request, renderOptionsSymbol, options);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/middleware/defineMiddleware.js
function defineMiddleware(fn) {
	return fn;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/app/origin-check.js
/**
* Content types that can be passed when sending a request via a form
*
* https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/enctype
* @private
*/
var FORM_CONTENT_TYPES = [
	"application/x-www-form-urlencoded",
	"multipart/form-data",
	"text/plain"
];
var SAFE_METHODS = [
	"GET",
	"HEAD",
	"OPTIONS"
];
/**
* Determines whether a request should be rejected because it is a cross-site
* submission for a route rendered on demand.
*
* This encapsulates the shared logic used by both the origin-check middleware
* and the Astro Actions dispatch, so the check is applied consistently
* regardless of where the request is handled.
*
* @private
*/
function isForbiddenCrossOriginRequest(request, url, isPrerendered) {
	if (isPrerendered) return false;
	if (SAFE_METHODS.includes(request.method)) return false;
	const contentType = request.headers.get("content-type");
	if (contentType && !hasFormLikeHeader(contentType)) return false;
	switch (request.headers.get("sec-fetch-site")) {
		case "":
		case null: break;
		case "same-origin":
		case "none": return false;
		default: return true;
	}
	const origin = request.headers.get("origin");
	if (!origin) return false;
	return origin !== url.origin;
}
/**
* Builds the 403 response returned when a cross-site submission is rejected.
*
* @private
*/
function createCrossOriginForbiddenResponse(request) {
	return new Response(`Cross-site ${request.method} form submissions are forbidden`, { status: 403 });
}
/**
* Returns middleware that rejects cross-origin form submissions.
*
* @private
*/
function createOriginCheckMiddleware() {
	return defineMiddleware((context, next) => {
		const { request, url, isPrerendered } = context;
		if (isForbiddenCrossOriginRequest(request, url, isPrerendered)) return createCrossOriginForbiddenResponse(request);
		return next();
	});
}
function hasFormLikeHeader(contentType) {
	if (contentType) {
		for (const FORM_CONTENT_TYPE of FORM_CONTENT_TYPES) if (contentType.toLowerCase().includes(FORM_CONTENT_TYPE)) return true;
	}
	return false;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/fetch/features.js
/**
* Bit flags for features that handler functions register as "used" when a
* custom `src/fetch.ts` fetch handler is in play. After the first request
* (dev) or at runtime (prod SSR), we compare against the manifest to warn
* about features the user configured but forgot to include in their custom
* fetch handler.
*/
var FetchFeatures = {
	redirects: 1,
	sessions: 2,
	actions: 4,
	middleware: 8,
	i18n: 16,
	cache: 32
};
/** All feature bits ORed together. Keep next to `FetchFeatures` so
*  new flags are hard to forget. */
var ALL_FETCH_FEATURES = FetchFeatures.redirects | FetchFeatures.sessions | FetchFeatures.actions | FetchFeatures.middleware | FetchFeatures.i18n | FetchFeatures.cache;
var usedFeatures = /* @__PURE__ */ new WeakMap();
/** ORs a feature bit into the manifest's used-features bitmask. */
function markFeatureUsed(manifest, feature) {
	const entry = usedFeatures.get(manifest);
	if (entry) entry.bits |= feature;
	else usedFeatures.set(manifest, { bits: feature });
}
/** The used-features bitmask for a manifest; `0` when nothing was marked. */
function getUsedFeatures(manifest) {
	return usedFeatures.get(manifest)?.bits ?? 0;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/invalid-encoding.js
/**
* Returns an empty `400 Bad Request` response when the request path was
* encoded too many times to fully decode, or is not valid percent-encoded
* UTF-8 (`state.invalidEncoding`), or `undefined` otherwise.
*
* Every entry point that routes the request or runs middleware calls this
* first, so composable pipelines reject the request the same way
* `handleRequest` does regardless of which handlers they include.
*/
function rejectInvalidEncoding(state) {
	if (state.invalidEncoding) return new Response(null, {
		status: 400,
		statusText: "Bad Request"
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/actions/consts.js
var ACTION_QUERY_PARAMS = {
	actionName: "_action",
	actionPayload: "_astroActionPayload"
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/actions/runtime/client.js
var codeToStatusMap = {
	BAD_REQUEST: 400,
	UNAUTHORIZED: 401,
	PAYMENT_REQUIRED: 402,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	METHOD_NOT_ALLOWED: 405,
	NOT_ACCEPTABLE: 406,
	PROXY_AUTHENTICATION_REQUIRED: 407,
	REQUEST_TIMEOUT: 408,
	CONFLICT: 409,
	GONE: 410,
	LENGTH_REQUIRED: 411,
	PRECONDITION_FAILED: 412,
	CONTENT_TOO_LARGE: 413,
	URI_TOO_LONG: 414,
	UNSUPPORTED_MEDIA_TYPE: 415,
	RANGE_NOT_SATISFIABLE: 416,
	EXPECTATION_FAILED: 417,
	MISDIRECTED_REQUEST: 421,
	UNPROCESSABLE_CONTENT: 422,
	LOCKED: 423,
	FAILED_DEPENDENCY: 424,
	TOO_EARLY: 425,
	UPGRADE_REQUIRED: 426,
	PRECONDITION_REQUIRED: 428,
	TOO_MANY_REQUESTS: 429,
	REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
	UNAVAILABLE_FOR_LEGAL_REASONS: 451,
	INTERNAL_SERVER_ERROR: 500,
	NOT_IMPLEMENTED: 501,
	BAD_GATEWAY: 502,
	SERVICE_UNAVAILABLE: 503,
	GATEWAY_TIMEOUT: 504,
	HTTP_VERSION_NOT_SUPPORTED: 505,
	VARIANT_ALSO_NEGOTIATES: 506,
	INSUFFICIENT_STORAGE: 507,
	LOOP_DETECTED: 508,
	NETWORK_AUTHENTICATION_REQUIRED: 511
};
var statusToCodeMap = Object.fromEntries(Object.entries(codeToStatusMap).map(([key, value]) => [value, key]));
var ActionError = class ActionError extends Error {
	type = "AstroActionError";
	code = "INTERNAL_SERVER_ERROR";
	status = 500;
	constructor(params) {
		super(params.message);
		this.code = params.code;
		this.status = ActionError.codeToStatus(params.code);
		if (params.stack) this.stack = params.stack;
	}
	static codeToStatus(code) {
		return codeToStatusMap[code];
	}
	static statusToCode(status) {
		return statusToCodeMap[status] ?? "INTERNAL_SERVER_ERROR";
	}
	static fromJson(body) {
		if (isInputError(body)) return new ActionInputError(body.issues);
		if (isActionError(body)) return new ActionError(body);
		return new ActionError({ code: "INTERNAL_SERVER_ERROR" });
	}
};
function isActionError(error) {
	return typeof error === "object" && error != null && "type" in error && error.type === "AstroActionError";
}
function isInputError(error) {
	return typeof error === "object" && error != null && "type" in error && error.type === "AstroActionInputError" && "issues" in error && Array.isArray(error.issues);
}
var ActionInputError = class extends ActionError {
	type = "AstroActionInputError";
	issues;
	fields;
	constructor(issues) {
		super({
			message: `Failed to validate: ${JSON.stringify(issues, null, 2)}`,
			code: "BAD_REQUEST"
		});
		this.issues = issues;
		this.fields = {};
		for (const issue of issues) if (issue.path.length > 0) {
			const key = issue.path[0].toString();
			this.fields[key] ??= [];
			this.fields[key]?.push(issue.message);
		}
	}
};
function deserializeActionResult(res) {
	if (res.type === "error") {
		let json;
		try {
			json = JSON.parse(res.body);
		} catch {
			return {
				data: void 0,
				error: new ActionError({
					message: res.body,
					code: "INTERNAL_SERVER_ERROR"
				})
			};
		}
		if (Object.assign({
			"ASSETS_PREFIX": void 0,
			"BASE_URL": "/",
			"DEV": false,
			"MODE": "production",
			"PROD": true,
			"SITE": "https://editor.land",
			"SSR": true
		}, {
			OS: "Windows_NT",
			Path: "D:\\Developer\\Application\\CodeEditorLand\\Site\\node_modules\\.bin;C:\\Users\\Nikola\\AppData\\Local\\node\\corepack\\v1\\pnpm\\10.28.2\\dist\\node-gyp-bin;D:\\Developer\\node_modules\\.bin;C:\\Users\\Nikola\\AppData\\Local\\Microsoft\\WindowsApps\\Microsoft.PowerShellPreview_8wekyb3d8bbwe;C:\\Program Files\\Microsoft SDKs\\Azure\\CLI2\\wbin;C:\\Program Files\\Python313\\Scripts\\;C:\\Program Files\\Python313\\;C:\\Program Files\\ImageMagick-7.1.2-Q16-HDRI;C:\\Program Files (x86)\\oh-my-posh\\bin\\;C:\\Program Files\\ImageMagick-7.1.1-Q16-HDRI;C:\\WINDOWS\\system32;C:\\WINDOWS;C:\\WINDOWS\\System32\\Wbem;C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\;C:\\WINDOWS\\System32\\OpenSSH\\;C:\\Program Files\\Graphviz\\bin;\\bin;C:\\Program Files\\PuTTY\\;C:\\Program Files\\Cloudflare\\Cloudflare WARP\\;C:\\Program Files (x86)\\Windows Kits\\10\\Windows Performance Toolkit\\;C:\\Program Files\\Tailscale\\;C:\\Program Files\\dotnet\\;C:\\Program Files\\Git\\cmd;C:\\Program Files\\Gpg4win\\..\\GnuPG\\bin;C:\\Program Files\\Go\\bin;C:\\Program Files\\Docker\\Docker\\resources\\bin;C:\\Program Files\\GitHub CLI\\;C:\\Program Files\\Gource\\cmd;C:\\Users\\Nikola\\AppData\\Local\\Author Software\\nvm;C:\\Users\\Nikola\\AppData\\Local\\Author Software\\nvm\\.nodejs;C:\\Users\\Nikola\\AppData\\Local\\Programs\\DeepSeek Harness\\resources\\runtime\\cli\\bin;C:\\Users\\Nikola\\AppData\\Local\\Programs\\Python\\Launcher\\;C:\\Users\\Nikola\\AppData\\Local\\hermes\\bin;C:\\Users\\Nikola\\scoop\\shims;C:\\Users\\Nikola\\.local\\share\\pnpm\\bin;C:\\Users\\Nikola\\.cargo\\bin;C:\\Users\\Nikola\\AppData\\Local\\UniGetUI\\Chocolatey\\bin;C:\\Users\\Nikola\\AppData\\Local\\Microsoft\\WindowsApps;C:\\Users\\Nikola\\AppData\\Local\\Programs\\Microsoft VS Code Insiders\\bin;C:\\Users\\Nikola\\AppData\\Local\\Microsoft\\WinGet\\Links;C:\\Program Files\\Microsoft Visual Studio\\2022\\Preview\\Common7\\IDE\\CommonExtensions\\Microsoft\\CMake\\CMake\\bin;C:\\Program Files\\Microsoft Visual Studio\\2022\\Preview\\VC\\vcpkg;C:\\msys64\\mingw32\\bin;C:\\Program Files\\Graphviz\\bin;C:\\Users\\Nikola\\.local\\bin;C:\\Program Files\\Microsoft Visual Studio\\2022\\Professional\\Common7\\IDE\\CommonExtensions\\Microsoft\\CMake\\CMake\\bin;C:\\Users\\Nikola\\AppData\\Local\\bin\\NASM;C:\\Users\\Nikola\\go\\bin;C:\\Users\\Nikola\\AppData\\Local\\Programs\\Microsoft VS Code Insiders\\bin\\copilot-shim;C:\\Users\\Nikola\\AppData\\Local\\Programs\\UniGetUI;C:\\Users\\Nikola\\.dotnet\\tools;C:\\Users\\Nikola\\AppData\\Local\\PowerToys\\DSCModules\\;C:\\Users\\Nikola\\AppData\\Local\\PowerToys\\bin\\"
		})?.PROD) return {
			error: ActionError.fromJson(json),
			data: void 0
		};
		else {
			const error = ActionError.fromJson(json);
			error.stack = actionResultErrorStack.get();
			return {
				error,
				data: void 0
			};
		}
	}
	if (res.type === "empty") return {
		data: void 0,
		error: void 0
	};
	return {
		data: parse(res.body, { URL: (href) => new URL(href) }),
		error: void 0
	};
}
var actionResultErrorStack = (function actionResultErrorStackFn() {
	let errorStack;
	return {
		set(stack) {
			errorStack = stack;
		},
		get() {
			return errorStack;
		}
	};
})();
function getActionQueryString(name) {
	return `?${new URLSearchParams({ [ACTION_QUERY_PARAMS.actionName]: name }).toString()}`;
}
var ENCODED_DOT = "%2E";
/**
* Encodes one key of an action path. Dots are encoded so that a key containing `.` is not
* read as a nested action. This is the only encoding the server accepts for an action path.
*/
function encodeActionPathKey(key) {
	return encodeURIComponent(key).replaceAll(".", ENCODED_DOT);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/actions/utils.js
function hasActionPayload(locals) {
	return "_actionPayload" in locals;
}
function createGetActionResult(locals) {
	return (actionFn) => {
		if (!hasActionPayload(locals) || actionFn.toString() !== getActionQueryString(locals._actionPayload.actionName)) return;
		return deserializeActionResult(locals._actionPayload.actionResult);
	};
}
function createCallAction(context) {
	return (baseAction, input) => {
		Reflect.set(context, ACTION_API_CONTEXT_SYMBOL, true);
		return baseAction.bind(context)(input);
	};
}
// ../../../node_modules/.pnpm/@astrojs+runtime@0.1.5/node_modules/@astrojs/runtime/dist/internal/core/render/slots.js
function getFunctionExpression(slot) {
	if (!slot) return;
	const expressions = slot?.expressions?.filter((e) => isRenderInstruction(e) === false || isRenderTemplateResult(e));
	if (expressions?.length !== 1) return;
	const expression = expressions[0];
	if (isRenderTemplateResult(expression)) return getFunctionExpression(expression);
	return expression;
}
var Slots = class {
	#result;
	#slots;
	#logger;
	constructor(result, slots, logger) {
		this.#result = result;
		this.#slots = slots;
		this.#logger = logger;
		if (slots) for (const key of Object.keys(slots)) {
			if (this[key] !== void 0) throw new AstroError({
				...ReservedSlotName,
				message: ReservedSlotName.message(key)
			});
			Object.defineProperty(this, key, {
				get() {
					return true;
				},
				enumerable: true
			});
		}
	}
	has(name) {
		if (!this.#slots) return false;
		return Boolean(this.#slots[name]);
	}
	async render(name, args = []) {
		if (!this.#slots || !this.has(name)) return;
		const result = this.#result;
		if (!Array.isArray(args)) this.#logger.warn(null, `Expected second parameter to be an array, received a ${typeof args}. If you're trying to pass an array as a single argument and getting unexpected results, make sure you're passing your array as an item of an array. Ex: Astro.slots.render('default', [["Hello", "World"]])`);
		else if (args.length > 0) {
			const slotValue = this.#slots[name];
			const component = typeof slotValue === "function" ? await slotValue(result) : await slotValue;
			const expression = getFunctionExpression(component);
			if (expression) {
				const slot = async () => typeof expression === "function" ? expression(...args) : expression;
				return await renderSlotToString(result, slot).then((res) => {
					return res;
				});
			}
			if (typeof component === "function") return await renderJSX(result, component(...args)).then((res) => res instanceof SlotString ? chunkToString(result, res) : res != null ? String(res) : res);
		}
		const content = await renderSlotToString(result, this.#slots[name]);
		return chunkToString(result, content);
	}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/csp/runtime.js
/**
* `existingDirective` is something like `img-src 'self'`. Same as `newDirective`.
*
* Returns `undefined` if no directive has been deduped
* @param existingDirective
* @param newDirective
*/
function deduplicateDirectiveValues(existingDirective, newDirective) {
	const [directiveName, ...existingValues] = existingDirective.split(/\s+/).filter(Boolean);
	const [newDirectiveName, ...newValues] = newDirective.split(/\s+/).filter(Boolean);
	if (directiveName !== newDirectiveName) return;
	return `${directiveName} ${Array.from(/* @__PURE__ */ new Set([...existingValues, ...newValues])).join(" ")}`;
}
function pushDirective(directives, newDirective) {
	if (directives.length === 0) return [newDirective];
	const finalDirectives = [];
	let matched = false;
	for (const directive of directives) {
		if (matched) {
			finalDirectives.push(directive);
			continue;
		}
		const result = deduplicateDirectiveValues(directive, newDirective);
		if (result) {
			finalDirectives.push(result);
			matched = true;
		} else finalDirectives.push(directive);
	}
	if (!matched) finalDirectives.push(newDirective);
	return finalDirectives;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/i18n/fallback.js
/**
* Compute fallback route for failed responses.
* Pure function - no APIContext, no Response objects, no URL objects.
*
* This function determines whether a failed request should be redirected or rewritten
* to a fallback locale based on the i18n configuration.
*/
function computeFallbackRoute(options) {
	const { pathname, responseStatus, fallback, fallbackType, locales, defaultLocale, strategy } = options;
	if (responseStatus !== 404) return { type: "none" };
	if (!fallback || Object.keys(fallback).length === 0) return { type: "none" };
	const segments = pathname.split("/");
	const urlLocale = segments.find((segment) => {
		for (const locale of locales) if (typeof locale === "string") {
			if (locale === segment) return true;
		} else if (locale.path === segment) return true;
		return false;
	});
	if (!urlLocale) return { type: "none" };
	if (!Object.keys(fallback).includes(urlLocale)) return { type: "none" };
	const pathFallbackLocale = fallback[urlLocale];
	const localeIndex = segments.indexOf(urlLocale);
	let newPathname;
	if (pathFallbackLocale === defaultLocale && strategy === "pathname-prefix-other-locales") {
		segments.splice(localeIndex, 1);
		newPathname = segments.join("/") || "/";
	} else {
		segments[localeIndex] = pathFallbackLocale;
		newPathname = segments.join("/");
	}
	return {
		type: fallbackType,
		pathname: newPathname
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/i18n/router.js
/**
* Router for i18n routing strategy decisions.
* Determines whether to continue, redirect, or return 404 based on pathname and locale.
*
* This is a pure class that returns decision objects (not HTTP Responses).
* The middleware layer is responsible for converting decisions to HTTP responses.
*/
var I18nRouter = class {
	#strategy;
	#defaultLocale;
	#locales;
	#base;
	#serverIslandRoutePrefix;
	#domains;
	constructor(options) {
		this.#strategy = options.strategy;
		this.#defaultLocale = options.defaultLocale;
		this.#locales = options.locales;
		this.#base = options.base === "/" ? "/" : removeTrailingForwardSlash(options.base || "");
		this.#serverIslandRoutePrefix = `${this.#base === "/" ? "" : this.#base}${options.serverIslandRoutePrefix ?? "/_server-islands/"}`;
		this.#domains = options.domains;
	}
	/**
	* Evaluate routing strategy for a pathname.
	* Returns decision object (not HTTP Response).
	*/
	match(pathname, context) {
		if (this.shouldSkipProcessing(pathname, context)) return { type: "continue" };
		switch (this.#strategy) {
			case "manual": return { type: "continue" };
			case "pathname-prefix-always": return this.matchPrefixAlways(pathname, context);
			case "domains-prefix-always":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixAlways(pathname, context);
			case "pathname-prefix-other-locales": return this.matchPrefixOtherLocales(pathname, context);
			case "domains-prefix-other-locales":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixOtherLocales(pathname, context);
			case "pathname-prefix-always-no-redirect": return this.matchPrefixAlwaysNoRedirect(pathname, context);
			case "domains-prefix-always-no-redirect":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixAlwaysNoRedirect(pathname, context);
			default: return { type: "continue" };
		}
	}
	/**
	* Check if i18n processing should be skipped for this request
	*/
	shouldSkipProcessing(pathname, context) {
		for (const page of STATUS_CODE_PAGES) if (pathname.includes(page)) return true;
		if (pathname.startsWith(this.#serverIslandRoutePrefix)) return true;
		if (context.isReroute) return true;
		if (context.routeType && context.routeType !== "page" && context.routeType !== "fallback") return true;
		return false;
	}
	/**
	* Strategy: pathname-prefix-always
	* All locales must have a prefix, including the default locale.
	*/
	matchPrefixAlways(pathname, context) {
		if (pathname === this.#base + "/" || pathname === this.#base) return {
			type: "redirect",
			location: `${this.#base === "/" ? "" : this.#base}/${this.#defaultLocale}`
		};
		if (!context.allowUnprefixedPath && !pathHasLocale(pathname, this.#locales)) return { type: "notFound" };
		return { type: "continue" };
	}
	/**
	* Strategy: pathname-prefix-other-locales
	* Default locale has no prefix, other locales must have a prefix.
	*/
	matchPrefixOtherLocales(pathname, _context) {
		let pathnameContainsDefaultLocale = false;
		for (const segment of pathname.split("/")) if (normalizeTheLocale(segment) === normalizeTheLocale(this.#defaultLocale)) {
			pathnameContainsDefaultLocale = true;
			break;
		}
		if (pathnameContainsDefaultLocale) return {
			type: "notFound",
			location: pathname.replace(`/${this.#defaultLocale}`, "")
		};
		return { type: "continue" };
	}
	/**
	* Strategy: pathname-prefix-always-no-redirect
	* Like prefix-always but allows root to serve instead of redirecting
	*/
	matchPrefixAlwaysNoRedirect(pathname, context) {
		if (pathname === this.#base + "/" || pathname === this.#base) return { type: "continue" };
		if (!context.allowUnprefixedPath && !pathHasLocale(pathname, this.#locales)) return { type: "notFound" };
		return { type: "continue" };
	}
	/**
	* Check if the current locale doesn't belong to the configured domain.
	* Used for domain-based routing strategies.
	*/
	localeHasntDomain(currentLocale, currentDomain) {
		if (!this.#domains || !currentDomain) return false;
		if (!currentLocale) return false;
		const localesForDomain = this.#domains[currentDomain];
		if (!localesForDomain) return true;
		return !localesForDomain.includes(currentLocale);
	}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/i18n/handler.js
/**
* Pure compile from explicit values — used by `astro:i18n`'s manual-mode
* middleware wrapper (`src/i18n/middleware.ts`), which receives the values as
* arguments rather than reading a manifest.
*/
function compileI18n(i18n, base, trailingSlash, format, serverIslandRoutePrefix) {
	return {
		config: i18n,
		base,
		trailingSlash,
		format,
		router: new I18nRouter({
			strategy: i18n.strategy,
			defaultLocale: i18n.defaultLocale,
			locales: i18n.locales,
			base,
			serverIslandRoutePrefix,
			domains: i18n.domainLookupTable ? Object.keys(i18n.domainLookupTable).reduce((acc, domain) => {
				const locale = i18n.domainLookupTable[domain];
				if (!acc[domain]) acc[domain] = [];
				acc[domain].push(locale);
				return acc;
			}, {}) : void 0
		})
	};
}
var i18nMemo = createManifestMemo((manifest) => {
	const config = manifest.i18n;
	return config && config.strategy !== "manual" ? compileI18n(config, manifest.base, manifest.trailingSlash, manifest.buildFormat, manifest.serverIslandRoutePrefix) : null;
});
/**
* The compiled i18n post-processor for a manifest, or `null` when i18n is
* unset or the routing strategy is `manual`.
*/
function getI18n(manifest) {
	return i18nMemo.get(manifest);
}
/**
* Post-processes a rendered `Response` against the compiled i18n
* configuration, as an explicit step in `handleRequest` after the middleware
* chain returns. The manual-strategy public API (`astro:i18n.middleware(...)`)
* wraps this in a middleware-shaped closure.
*/
async function finalizeI18n(compiled, state, response) {
	markFeatureUsed(state.manifest, FetchFeatures.i18n);
	const i18n = compiled.config;
	if (state.skipErrorReroute && typeof i18n.fallback === "undefined") return response;
	if (state.responseRouteType !== "page" && state.responseRouteType !== "fallback") return response;
	const url = state.url;
	const currentLocale = state.computeCurrentLocale();
	const routeData = state.routeData;
	const isPrerendered = routeData.prerender;
	const routerContext = {
		currentLocale,
		currentDomain: url.hostname,
		routeType: state.responseRouteType,
		isReroute: false,
		allowUnprefixedPath: routeData.origin === "external" && !routeData.segments?.[0]?.some((part) => part.dynamic)
	};
	const routeDecision = compiled.router.match(url.pathname, routerContext);
	switch (routeDecision.type) {
		case "redirect": {
			let location = routeDecision.location;
			if (shouldAppendForwardSlash(compiled.trailingSlash, compiled.format)) location = appendForwardSlash(location);
			return new Response(null, {
				status: routeDecision.status ?? 302,
				headers: { Location: location }
			});
		}
		case "notFound": {
			if (isPrerendered) {
				const prerenderedRes = new Response(response.body, {
					status: 404,
					headers: response.headers
				});
				state.skipErrorReroute = true;
				if (routeDecision.location) prerenderedRes.headers.set("Location", routeDecision.location);
				return prerenderedRes;
			}
			const headers = new Headers();
			if (routeDecision.location) headers.set("Location", routeDecision.location);
			return new Response(null, {
				status: 404,
				headers
			});
		}
	}
	if (i18n.fallback && i18n.fallbackType) {
		const effectiveStatus = isMissingLocalePage(state, routeData, response) ? 404 : response.status;
		const fallbackDecision = computeFallbackRoute({
			pathname: url.pathname,
			responseStatus: effectiveStatus,
			currentLocale,
			fallback: i18n.fallback,
			fallbackType: i18n.fallbackType,
			locales: i18n.locales,
			defaultLocale: i18n.defaultLocale,
			strategy: i18n.strategy,
			base: compiled.base
		});
		switch (fallbackDecision.type) {
			case "redirect": return new Response(null, {
				status: 302,
				headers: { Location: fallbackDecision.pathname + url.search }
			});
			case "rewrite": try {
				return await state.rewrite(fallbackDecision.pathname + url.search);
			} catch {
				break;
			}
		}
	}
	return response;
}
/**
* Whether the render pipeline signals that the page does not exist in the
* requested locale. Two signals exist:
*
* - the fallback sentinel (`X-Astro-Route-Type: fallback`, status 500) for
*   routes of type `fallback`;
* - an on-demand page reached through one of its `fallbackRoutes`, which
*   renders with the `302` that `getDefaultStatusCode` assigns to such
*   matches and no `Location` (#18473; the status stopped being consumed
*   in #15704). A page that took over the response (an explicit redirect or
*   status) is not a missing page and is served as is.
*/
function isMissingLocalePage(state, routeData, response) {
	if (state.responseRouteType === "fallback") return true;
	return isFallbackRouteMatch(routeData, state.pathname) && response.status === 302 && !response.headers.has("Location");
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/i18n/index.js
/**
* Returns an array of only locales, by picking the `code`
* @param locales
*/
function getAllCodes(locales) {
	const result = [];
	for (const loopLocale of locales) if (typeof loopLocale === "string") result.push(loopLocale);
	else result.push(...loopLocale.codes);
	return result;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/i18n/utils.js
/**
* Parses the value of the `Accept-Language` header:
*
* More info: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language
*
* Complex example: `fr-CH, fr;q=0.9, en;q=0.8, de;q=0.7, *;q=0.5`
*
*/
function parseLocale(header) {
	if (header === "*") return [{
		locale: header,
		qualityValue: void 0
	}];
	const result = [];
	const localeValues = header.split(",").map((str) => str.trim());
	for (const localeValue of localeValues) {
		const split = localeValue.split(";").map((str) => str.trim());
		const localeName = split[0];
		const qualityValue = split[1];
		if (!split) continue;
		if (qualityValue && qualityValue.startsWith("q=")) {
			const qualityValueAsFloat = Number.parseFloat(qualityValue.slice(2));
			if (Number.isNaN(qualityValueAsFloat) || qualityValueAsFloat > 1) result.push({
				locale: localeName,
				qualityValue: void 0
			});
			else result.push({
				locale: localeName,
				qualityValue: qualityValueAsFloat
			});
		} else result.push({
			locale: localeName,
			qualityValue: void 0
		});
	}
	return result;
}
function sortAndFilterLocales(browserLocaleList, locales) {
	const normalizedLocales = getAllCodes(locales).map(normalizeTheLocale);
	return browserLocaleList.filter((browserLocale) => {
		if (browserLocale.locale !== "*") return normalizedLocales.includes(normalizeTheLocale(browserLocale.locale));
		return true;
	}).sort((a, b) => {
		const qa = a.locale === "*" ? a.qualityValue ?? 0 : a.qualityValue ?? 1;
		return (b.locale === "*" ? b.qualityValue ?? 0 : b.qualityValue ?? 1) - qa;
	});
}
/**
* Set the current locale by parsing the value passed from the `Accept-Header`.
*
* If multiple locales are present in the header, they are sorted by their quality value and the highest is selected as current locale.
*
*/
function computePreferredLocale(request, locales) {
	const acceptHeader = request.headers.get("Accept-Language");
	let result = void 0;
	if (acceptHeader) {
		const firstResult = sortAndFilterLocales(parseLocale(acceptHeader), locales).at(0);
		if (firstResult && firstResult.locale !== "*") {
			outer: for (const currentLocale of locales) if (typeof currentLocale === "string") {
				if (normalizeTheLocale(currentLocale) === normalizeTheLocale(firstResult.locale)) {
					result = currentLocale;
					break;
				}
			} else for (const currentCode of currentLocale.codes) if (normalizeTheLocale(currentCode) === normalizeTheLocale(firstResult.locale)) {
				result = currentCode;
				break outer;
			}
		}
	}
	return result;
}
function computePreferredLocaleList(request, locales) {
	const acceptHeader = request.headers.get("Accept-Language");
	let result = [];
	if (acceptHeader) {
		const browserLocaleList = sortAndFilterLocales(parseLocale(acceptHeader), locales);
		if (browserLocaleList.length === 1 && browserLocaleList.at(0).locale === "*") return getAllCodes(locales);
		else if (browserLocaleList.length > 0) {
			for (const browserLocale of browserLocaleList) for (const loopLocale of locales) if (typeof loopLocale === "string") {
				if (normalizeTheLocale(loopLocale) === normalizeTheLocale(browserLocale.locale)) result.push(loopLocale);
			} else for (const code of loopLocale.codes) if (normalizeTheLocale(code) === normalizeTheLocale(browserLocale.locale)) result.push(code);
		}
	}
	return result;
}
function computeCurrentLocale(pathname, locales, defaultLocale) {
	for (const segment of pathname.split("/").map(normalizeThePath)) for (const locale of locales) if (typeof locale === "string") {
		if (!segment.includes(locale)) continue;
		if (normalizeTheLocale(locale) === normalizeTheLocale(segment)) return locale;
	} else if (locale.path === segment) return locale.codes.at(0);
	else for (const code of locale.codes) if (normalizeTheLocale(code) === normalizeTheLocale(segment)) return code;
	for (const locale of locales) if (typeof locale === "string") {
		if (locale === defaultLocale) return locale;
	} else if (locale.path === defaultLocale) return locale.codes.at(0);
}
/**
* Check if any of the route's resolved param values match a configured locale.
* This handles dynamic routes like `[locale]` or `[...path]` where the locale
* isn't in a static segment of the route pathname.
*/
function computeCurrentLocaleFromParams(params, locales) {
	const byNormalizedCode = /* @__PURE__ */ new Map();
	const byPath = /* @__PURE__ */ new Map();
	for (const locale of locales) if (typeof locale === "string") byNormalizedCode.set(normalizeTheLocale(locale), locale);
	else {
		byPath.set(locale.path, locale.codes[0]);
		for (const code of locale.codes) byNormalizedCode.set(normalizeTheLocale(code), code);
	}
	for (const value of Object.values(params)) {
		if (!value) continue;
		const pathMatch = byPath.get(value);
		if (pathMatch) return pathMatch;
		const codeMatch = byNormalizedCode.get(normalizeTheLocale(value));
		if (codeMatch) return codeMatch;
	}
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/app/prepare-response.js
/**
* Appends cookies written via `Astro.cookie.set()` to the `Set-Cookie` header
* and marks the response as sent.
*
* This is a pure function with no dependencies on the app; it is shared by
* `handleRequest` and the various error handlers.
*/
function prepareResponse(response, { addCookieHeader }) {
	if (addCookieHeader) for (const setCookieHeaderValue of getSetCookiesFromResponse(response)) response.headers.append("set-cookie", setCookieHeaderValue);
	Reflect.set(response, responseSentSymbol$1, true);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/pages/handler.js
var EMPTY_SLOTS = Object.freeze({});
/**
* Handles dispatch of a matched route (endpoint / redirect / page / fallback)
* at the bottom of the middleware chain. This is a pure dispatch layer — it
* renders whatever route the `FetchState` currently points to without any
* rewrite logic. Rewrites are handled upstream: `executeRewrite()` for
* `Astro.rewrite()` and `handleMiddleware` for `next(payload)`.
*
* `handlePages` is the `next` callback that `handleMiddleware` invokes at
* the end of the middleware chain. Error handlers and the container also
* use it directly for the same dispatch behavior.
*/
async function handlePages(state, ctx) {
	const { logger, streaming } = state;
	state.resetResponseMetadata();
	let response;
	const componentInstance = await state.loadComponentInstance();
	switch (state.routeData.type) {
		case "endpoint":
			response = await renderEndpoint(componentInstance, ctx, state.routeData.prerender, logger, state);
			break;
		case "page": {
			const props = await state.getProps();
			const actionApiContext = state.getActionAPIContext();
			const result = await state.createResult(componentInstance, actionApiContext);
			try {
				response = await renderPage(result, componentInstance?.default, props, state.slots ?? EMPTY_SLOTS, streaming, state.routeData);
			} catch (e) {
				result.cancelled = true;
				throw e;
			}
			state.responseRouteType = "page";
			if (isRoute404(state.routeData.route) || isRoute500(state.routeData.route)) state.skipErrorReroute = true;
			break;
		}
		case "redirect": return new Response(null, {
			status: 404,
			headers: { [ASTRO_ERROR_HEADER]: "true" }
		});
		case "fallback":
			state.responseRouteType = "fallback";
			return new Response(null, { status: 500 });
	}
	const responseCookies = getCookiesFromResponse(response);
	if (responseCookies) state.cookies.merge(responseCookies);
	state.response = response;
	return response;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/match.js
/** Find matching route from pathname */
function matchRoute$1(pathname, manifest) {
	if (isRoute404(pathname)) {
		const errorRoute = manifest.routes.find((route) => isRoute404(route.route));
		if (errorRoute) return errorRoute;
	}
	if (isRoute500(pathname)) {
		const errorRoute = manifest.routes.find((route) => isRoute500(route.route));
		if (errorRoute) return errorRoute;
	}
	return manifest.routes.find((route) => {
		return route.pattern.test(pathname) || route.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
	});
}
/**
* Determines if the given route matches a 404 or 500 error page.
*
* @param {RouteData} route - The route data to check.
* @returns {boolean} `true` if the route matches a 404 or 500 error page; otherwise, `false`.
*/
function isRoute404or500(route) {
	return isRoute404(route.route) || isRoute500(route.route);
}
/**
* Determines if a given route is associated with the server island component.
*
* @param {RouteData} route - The route data object to evaluate.
* @return {boolean} Returns true if the route's component is the server island component; otherwise, false.
*/
function isRouteServerIsland(route) {
	return route.component === SERVER_ISLAND_COMPONENT;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/astro-designed-error-pages.js
function ensure404Route(manifest) {
	if (!manifest.routes.some((route) => isRoute404(route.route))) manifest.routes.push(DEFAULT_404_ROUTE);
	return manifest;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/priority.js
/**
* Comparator for sorting routes in resolution order.
*
* The routes are sorted in by the following rules in order, following the first rule that
* applies:
* - More specific routes are sorted before less specific routes. Here, "specific" means
*   the number of segments in the route, so a parent route is always sorted after its children.
*   For example, `/foo/bar` is sorted before `/foo`.
*   Index routes, originating from a file named `index.astro`, are considered to have one more
*   segment than the URL they represent.
* - Static routes are sorted before dynamic routes.
*   For example, `/foo/bar` is sorted before `/foo/[bar]`.
* - Dynamic routes with single parameters are sorted before dynamic routes with rest parameters.
*   For example, `/foo/[bar]` is sorted before `/foo/[...bar]`.
* - Prerendered routes are sorted before non-prerendered routes.
* - Endpoints are sorted before pages.
*   For example, a file `/foo.ts` is sorted before `/bar.astro`.
* - If both routes are equal regarding all previous conditions, they are sorted alphabetically.
*   For example, `/bar` is sorted before `/foo`.
*   The definition of "alphabetically" is dependent on the default locale of the running system.
*/
function routeComparator(a, b) {
	const commonLength = Math.min(a.segments.length, b.segments.length);
	for (let index = 0; index < commonLength; index++) {
		const aSegment = a.segments[index];
		const bSegment = b.segments[index];
		const aIsStatic = aSegment.every((part) => !part.dynamic && !part.spread);
		const bIsStatic = bSegment.every((part) => !part.dynamic && !part.spread);
		if (aIsStatic && bIsStatic) {
			const aContent = aSegment.map((part) => part.content).join("");
			const bContent = bSegment.map((part) => part.content).join("");
			if (aContent !== bContent) return aContent.localeCompare(bContent);
		}
		if (aIsStatic !== bIsStatic) return aIsStatic ? -1 : 1;
		const aAllDynamic = aSegment.every((part) => part.dynamic);
		if (aAllDynamic !== bSegment.every((part) => part.dynamic)) return aAllDynamic ? 1 : -1;
		const aHasSpread = aSegment.some((part) => part.spread);
		if (aHasSpread !== bSegment.some((part) => part.spread)) return aHasSpread ? 1 : -1;
	}
	const aLength = a.segments.length;
	const bLength = b.segments.length;
	if (aLength !== bLength) {
		const aEndsInRest = a.segments.at(-1)?.some((part) => part.spread);
		const bEndsInRest = b.segments.at(-1)?.some((part) => part.spread);
		if (aEndsInRest !== bEndsInRest && Math.abs(aLength - bLength) === 1) {
			if (aLength > bLength && aEndsInRest) return 1;
			if (bLength > aLength && bEndsInRest) return -1;
		}
		return aLength > bLength ? -1 : 1;
	}
	if (a.type === "endpoint" !== (b.type === "endpoint")) return a.type === "endpoint" ? -1 : 1;
	return a.route.localeCompare(b.route);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/router.js
/**
* Matches request pathnames against a route list with base and trailing slash rules.
*/
var Router = class {
	#routes;
	#base;
	#baseWithoutTrailingSlash;
	#buildFormat;
	#trailingSlash;
	constructor(routes, options) {
		this.#routes = [...routes].sort(routeComparator);
		this.#base = normalizeBase(options.base);
		this.#baseWithoutTrailingSlash = removeTrailingForwardSlash(this.#base);
		this.#buildFormat = options.buildFormat;
		this.#trailingSlash = options.trailingSlash;
	}
	/**
	* Match an input pathname against the route list.
	* If allowWithoutBase is true, a non-base-prefixed path is still considered.
	*/
	match(inputPathname, { allowWithoutBase = false } = {}) {
		const normalized = getRedirectForPathname(inputPathname);
		if (normalized.redirect) return {
			type: "redirect",
			location: normalized.redirect,
			status: 301
		};
		if (this.#base !== "/") {
			const baseWithSlash = `${this.#baseWithoutTrailingSlash}/`;
			if (this.#trailingSlash === "always" && (normalized.pathname === this.#baseWithoutTrailingSlash || normalized.pathname === this.#base)) return {
				type: "redirect",
				location: baseWithSlash,
				status: 301
			};
			if (this.#trailingSlash === "never" && normalized.pathname === baseWithSlash) return {
				type: "redirect",
				location: this.#baseWithoutTrailingSlash,
				status: 301
			};
		}
		const baseResult = stripBase(normalized.pathname, this.#base, this.#baseWithoutTrailingSlash, this.#trailingSlash);
		if (!baseResult) {
			if (!allowWithoutBase) return {
				type: "none",
				reason: "outside-base"
			};
		}
		let pathname = baseResult ?? normalized.pathname;
		if (this.#buildFormat === "file") pathname = normalizeFileFormatPathname(pathname);
		const route = this.#routes.find((candidate) => {
			if (candidate.pattern.test(pathname)) return true;
			return candidate.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
		});
		if (!route) return {
			type: "none",
			reason: "no-match"
		};
		return {
			type: "match",
			route,
			params: getParams(route, pathname),
			pathname
		};
	}
	/**
	* Returns all routes that match the given pathname, in priority order.
	* Used when the first match (e.g. a prerendered route) cannot serve
	* the request and subsequent matches need to be tried.
	*/
	matchAll(inputPathname, { allowWithoutBase = false } = {}) {
		const normalized = getRedirectForPathname(inputPathname);
		if (normalized.redirect) return [];
		const baseResult = stripBase(normalized.pathname, this.#base, this.#baseWithoutTrailingSlash, this.#trailingSlash);
		if (!baseResult && !allowWithoutBase) return [];
		let pathname = baseResult ?? normalized.pathname;
		if (this.#buildFormat === "file") pathname = normalizeFileFormatPathname(pathname);
		return this.#routes.filter((candidate) => {
			if (candidate.pattern.test(pathname)) return true;
			return candidate.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
		});
	}
};
/**
* Normalize a base path to a leading-slash form.
*/
function normalizeBase(base) {
	if (!base) return "/";
	if (base === "/") return base;
	return prependForwardSlash(base);
}
/**
* Provide a redirect target for pathnames that need correction.
* - Ensures a leading slash.
* - Collapses multiple leading slashes into a single slash redirect.
*/
function getRedirectForPathname(pathname) {
	let value = prependForwardSlash(pathname);
	if (value.startsWith("//")) return {
		pathname: value,
		redirect: `/${value.replace(/^\/+/, "")}`
	};
	return { pathname: value };
}
/**
* Strip the configured base from the pathname and account for trailing slash policies.
* Returns null if the pathname is outside the base or should be redirected elsewhere.
*/
function stripBase(pathname, base, baseWithoutTrailingSlash, trailingSlash) {
	if (base === "/") return pathname;
	const baseWithSlash = `${baseWithoutTrailingSlash}/`;
	if (pathname === baseWithoutTrailingSlash || pathname === base) return trailingSlash === "always" ? null : "/";
	if (pathname === baseWithSlash) return trailingSlash === "never" ? null : "/";
	if (pathname.startsWith(baseWithSlash)) return pathname.slice(baseWithoutTrailingSlash.length);
	return null;
}
/**
* Normalize file-format pathnames by removing .html and /index.html suffixes.
*/
function normalizeFileFormatPathname(pathname) {
	if (pathname.endsWith("/index.html")) {
		const trimmed = pathname.slice(0, -11);
		return trimmed === "" ? "/" : trimmed;
	}
	if (pathname.endsWith(".html")) {
		const trimmed = pathname.slice(0, -5);
		return trimmed === "" ? "/" : trimmed;
	}
	return pathname;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/route-table.js
function compileRouteTable(manifest, routes) {
	const routesList = ensure404Route({ routes });
	const router = new Router(routesList.routes, {
		base: manifest.base,
		trailingSlash: manifest.trailingSlash,
		buildFormat: manifest.buildFormat
	});
	return {
		routes: routesList.routes,
		router
	};
}
var routeTables = createManifestMemo((manifest) => compileRouteTable(manifest, (manifest.routes ?? []).map((route) => route.routeData)));
/**
* The route table for a manifest: the derived route list (with the default
* 404 ensured) and the compiled router. All route reads — matching, rewrites,
* custom-404 fallbacks, `manifestData` accessors — go through this single
* entry so dev HMR updates are visible to every consumer at once.
*/
function getRouteTable(manifest) {
	return routeTables.get(manifest);
}
/**
* Atomically replaces the route table for a manifest (dev `astro:routes-updated`).
* Runs `ensure404Route` on the new list, compiles a fresh `Router`, and swaps
* the memo entry in one step, so no consumer can observe a half-updated table.
*/
function updateRouteTable(manifest, routes) {
	routeTables.set(manifest, compileRouteTable(manifest, [...routes]));
}
/**
* Low-level route matching against the manifest routes. Returns the matched
* `RouteData` or `undefined`. Does not filter prerendered routes or check
* public assets — use the app-level match for that.
*/
function matchRoute(manifest, pathname) {
	const match = getRouteTable(manifest).router.match(pathname, { allowWithoutBase: true });
	if (match.type !== "match") return void 0;
	return match.route;
}
/**
* Returns all routes matching the given pathname, in priority order. Used when
* the first match cannot serve the request (e.g. a prerendered dynamic route
* that doesn't cover this specific path) and the caller needs to try
* subsequent matches.
*/
function matchAllRoutes(manifest, pathname) {
	return getRouteTable(manifest).router.matchAll(pathname, { allowWithoutBase: true });
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cache/provider.js
var cacheProviderMemo = createAsyncManifestMemo(async (manifest) => {
	if (manifest.cacheProvider) {
		const factory = (await manifest.cacheProvider())?.default || null;
		return factory ? factory(manifest.cacheConfig?.options) : null;
	}
	return null;
});
/** Resolves the cache provider from the manifest, `null` when none. */
function getCacheProvider(manifest) {
	return cacheProviderMemo.get(manifest);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cache/runtime/utils.js
/**
* Generate default cache response headers from CacheOptions.
* Used when the provider doesn't supply its own `setHeaders()`.
*/
function defaultSetHeaders(options) {
	const headers = new Headers();
	const directives = [];
	if (options.maxAge !== void 0) directives.push(`max-age=${options.maxAge}`);
	if (options.swr !== void 0) directives.push(`stale-while-revalidate=${options.swr}`);
	if (directives.length > 0) headers.set("CDN-Cache-Control", directives.join(", "));
	if (options.tags && options.tags.length > 0) headers.set("Cache-Tag", options.tags.join(", "));
	if (options.lastModified) headers.set("Last-Modified", options.lastModified.toUTCString());
	if (options.etag) headers.set("ETag", options.etag);
	return headers;
}
function isLiveDataEntry(value) {
	return value != null && typeof value === "object" && "id" in value && "data" in value && "cacheHint" in value;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cache/runtime/cache.js
var APPLY_HEADERS = Symbol.for("astro:cache:apply");
var IS_ACTIVE = Symbol.for("astro:cache:active");
var AstroCache = class {
	#options = {};
	#tags = /* @__PURE__ */ new Set();
	#disabled = false;
	#provider;
	enabled = true;
	constructor(provider) {
		this.#provider = provider;
	}
	set(input) {
		if (input === false) {
			this.#disabled = true;
			this.#tags.clear();
			this.#options = {};
			return;
		}
		this.#disabled = false;
		let options;
		if (isLiveDataEntry(input)) {
			if (!input.cacheHint) return;
			options = input.cacheHint;
		} else options = input;
		if ("maxAge" in options && options.maxAge !== void 0) this.#options.maxAge = options.maxAge;
		if ("swr" in options && options.swr !== void 0) this.#options.swr = options.swr;
		if ("etag" in options && options.etag !== void 0) this.#options.etag = options.etag;
		if (options.lastModified !== void 0) {
			if (!this.#options.lastModified || options.lastModified > this.#options.lastModified) this.#options.lastModified = options.lastModified;
		}
		if (options.tags) for (const tag of options.tags) this.#tags.add(tag);
	}
	get tags() {
		return [...this.#tags];
	}
	/**
	* Get the current cache options (read-only snapshot).
	* Includes all accumulated options: maxAge, swr, tags, etag, lastModified.
	*/
	get options() {
		return {
			...this.#options,
			tags: this.tags
		};
	}
	async invalidate(input) {
		if (!this.#provider) throw new AstroError(CacheNotEnabled);
		let options;
		if (isLiveDataEntry(input)) options = { tags: input.cacheHint?.tags ?? [] };
		else options = input;
		return this.#provider.invalidate(options);
	}
	/** @internal */
	[APPLY_HEADERS](response, request) {
		if (this.#disabled) return;
		const finalOptions = {
			...this.#options,
			tags: this.tags
		};
		if (finalOptions.maxAge === void 0 && !finalOptions.tags?.length) return;
		const headers = this.#provider?.setHeaders?.(finalOptions, request) ?? defaultSetHeaders(finalOptions);
		for (const [key, value] of headers) response.headers.set(key, value);
		if (!response.headers.has("Cache-Control") && !response.headers.has("Expires") && (response.headers.has("Last-Modified") || response.headers.has("ETag"))) response.headers.set("Cache-Control", "no-cache");
	}
	/** @internal */
	get [IS_ACTIVE]() {
		return !this.#disabled && (this.#options.maxAge !== void 0 || this.#tags.size > 0);
	}
};
/**
* Apply cache headers to a response.
*/
function applyCacheHeaders(cache, response, request) {
	if (APPLY_HEADERS in cache) cache[APPLY_HEADERS](response, request);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cache/runtime/noop.js
/**
* A no-op cache implementation used in dev mode when cache is configured.
* The API is available so user code doesn't need conditional checks,
* but nothing is actually cached.
*/
var EMPTY_OPTIONS = Object.freeze({ tags: [] });
var NoopAstroCache = class {
	enabled = false;
	set() {}
	get tags() {
		return [];
	}
	get options() {
		return EMPTY_OPTIONS;
	}
	async invalidate() {}
};
var hasWarned = false;
/**
* A no-op cache used when cache is not configured.
* Logs a warning on first use instead of throwing, so libraries
* can call cache methods without needing try/catch.
* `invalidate()` still throws since it implies the caller
* expects purging to actually work.
*/
var DisabledAstroCache = class {
	enabled = false;
	#logger;
	constructor(logger) {
		this.#logger = logger;
	}
	#warn() {
		if (!hasWarned) {
			hasWarned = true;
			this.#logger?.warn("cache", "`cache.set()` was called but caching is not enabled. Configure a cache provider in your Astro config under `cache` to enable caching.");
		}
	}
	set() {
		this.#warn();
	}
	get tags() {
		return [];
	}
	get options() {
		return EMPTY_OPTIONS;
	}
	async invalidate() {
		throw new AstroError(CacheNotEnabled);
	}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/parts.js
var ROUTE_DYNAMIC_SPLIT = /\[(.+?\(.+?\)|.+?)\]/;
var ROUTE_SPREAD = /^\.{3}.+$/;
function getParts(part, file) {
	const result = [];
	part.split(ROUTE_DYNAMIC_SPLIT).map((str, i) => {
		if (!str) return;
		const dynamic = i % 2 === 1;
		const [, content] = dynamic ? /([^(]+)$/.exec(str) || [null, null] : [null, str];
		if (!content || dynamic && !/^(?:\.\.\.)?[\w$]+$/.test(content)) throw new Error(`Invalid route ${file} — parameter name must match /^[a-zA-Z0-9_$]+$/`);
		result.push({
			content,
			dynamic,
			spread: dynamic && ROUTE_SPREAD.test(content)
		});
	});
	return result;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cache/runtime/route-matching.js
/**
* Compile config-level cache route patterns into RegExps.
* The result is memoized on the pipeline — this function is only called once,
* on the first request that needs route matching.
* Returns compiled patterns sorted by Astro's standard route priority (most specific first).
*/
function compileCacheRoutes(routes, base, trailingSlash) {
	const compiled = Object.entries(routes).map(([path, options]) => {
		const segments = removeLeadingForwardSlash(path).split("/").filter(Boolean).map((s) => getParts(s, path));
		return {
			pattern: getPattern(segments, base, trailingSlash),
			options,
			segments,
			route: path
		};
	});
	compiled.sort((a, b) => routeComparator({
		segments: a.segments,
		route: a.route,
		type: "page"
	}, {
		segments: b.segments,
		route: b.route,
		type: "page"
	}));
	return compiled;
}
/**
* Called per-request to find the first matching cache rule for a given pathname.
*/
function matchCacheRoute(pathname, compiledRoutes) {
	for (const route of compiledRoutes) if (route.pattern.test(pathname)) return route.options;
	return null;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/cache/handler.js
var CACHE_KEY = "cache";
/**
* Registers a cache provider on the given `FetchState`. When
* `state.resolve('cache')` is first called, the appropriate cache
* implementation is created (disabled, noop for dev, or real).
*
* Returns synchronously when cache is not configured or in dev mode.
*/
function provideCache(state) {
	const manifest = state.manifest;
	if (!manifest.cacheConfig) {
		state.provide(CACHE_KEY, { create: () => new DisabledAstroCache(state.logger) });
		return;
	}
	if (getEnvironment(manifest).runtimeMode === "development") {
		state.provide(CACHE_KEY, { create: () => new NoopAstroCache() });
		return;
	}
	return provideCacheAsync(state, manifest);
}
async function provideCacheAsync(state, manifest) {
	const cacheProvider = await getCacheProvider(manifest);
	state.provide(CACHE_KEY, { create() {
		const cache = new AstroCache(cacheProvider);
		if (manifest.cacheConfig?.routes) {
			const matched = matchCacheRoute(state.pathname, getCompiledCacheRoutes(manifest));
			if (matched) cache.set(matched);
		}
		return cache;
	} });
}
/**
* Wraps a render callback with cache provider logic. Handles both
* runtime caching (onRequest) and CDN-based providers (headers only).
*
* - When a cache provider with `onRequest` is configured, the callback
*   is wrapped so the provider can serve from cache or fall through.
* - When only CDN headers are needed, the callback runs directly and
*   cache headers are applied to the response.
* - When no cache provider is configured, the callback runs as-is.
*
* Cache headers (`CDN-Cache-Control`, `Cache-Tag`) are stripped from
* the final response after the runtime provider has read them.
*/
async function handleCache(state, next) {
	markFeatureUsed(state.manifest, FetchFeatures.cache);
	if (!state.manifest.cacheProvider) return next();
	const cache = state.resolve(CACHE_KEY);
	const cacheProvider = await getCacheProvider(state.manifest);
	if (cacheProvider?.onRequest) {
		const response = await cacheProvider.onRequest({
			request: state.request,
			url: new URL(state.request.url),
			waitUntil: state.renderOptions.waitUntil,
			logger: {
				info(msg) {
					state.logger.info("cache", msg);
				},
				warn(msg) {
					state.logger.warn("cache", msg);
				},
				error(msg) {
					state.logger.error("cache", msg);
				}
			}
		}, async () => {
			const res = await next();
			applyCacheHeaders(cache, res, state.request);
			return res;
		});
		response.headers.delete("CDN-Cache-Control");
		response.headers.delete("Cache-Tag");
		return response;
	}
	const response = await next();
	applyCacheHeaders(cache, response, state.request);
	return response;
}
var compiledCacheRoutesMemo = createManifestMemo((manifest) => manifest.cacheConfig?.routes ? compileCacheRoutes(manifest.cacheConfig.routes, manifest.base, manifest.trailingSlash) : []);
/**
* Config-level cache routes compiled from `manifest.cacheConfig`, derived
* lazily on the first cache-seeded request.
*/
function getCompiledCacheRoutes(manifest) {
	return compiledCacheRoutesMemo.get(manifest);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/session/provider-disabled.js
function provideSession(state) {
	markFeatureUsed(state.manifest, FetchFeatures.sessions);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/output-filename.js
function getOutputFilename(buildFormat, name, routeData) {
	if (routeData.type === "endpoint") return name;
	if (name === "/" || name === "") return name === "" ? "index.html" : "/index.html";
	if (buildFormat === "file" || STATUS_CODE_PAGES.has(name)) return `${removeTrailingForwardSlash(name || "index")}.html`;
	if (buildFormat === "preserve" && !routeData.isIndex) return `${removeTrailingForwardSlash(name || "index")}.html`;
	return `${removeTrailingForwardSlash(name)}/index.html`;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/errors/default-handler.js
/**
* The default error strategy used in production SSR. Attempts to render the
* matching error route (404.astro / 500.astro), falling back to a plain
* response with the given status. Handles prerendered error pages via
* `prerenderedErrorPageFetch`.
*
* @param streaming Whether to stream the rendered error page. When `undefined`,
*   the environment default (`defaultStreaming`) applies.
*/
async function renderDefaultError(manifest, request, { status, response: originalResponse, skipMiddleware = false, error, pathname, ...resolvedRenderOptions }, streaming) {
	const resolvedPathname = pathname ?? new FetchState(manifest, request).pathname;
	const routeTable = getRouteTable(manifest);
	const errorRouteData = matchRoute$1(getErrorRoutePath(resolvedPathname, status, routeTable.routes, manifest.i18n?.locales, manifest.trailingSlash === "always"), routeTable);
	const url = new URL(request.url);
	if (errorRouteData) {
		if (errorRouteData.prerender) {
			const allowedDomains = manifest.allowedDomains;
			const safeOrigin = validateHost(url.host, url.protocol.replace(":", ""), allowedDomains) ? url.origin : `${url.protocol}//localhost`;
			const statusURL = new URL(`${removeTrailingForwardSlash(manifest.base)}${getOutputFilename(manifest.buildFormat, errorRouteData.route, errorRouteData)}`, safeOrigin);
			if (statusURL.toString() !== request.url && resolvedRenderOptions.prerenderedErrorPageFetch) try {
				const newResponse = mergeResponses(await resolvedRenderOptions.prerenderedErrorPageFetch(statusURL.toString()), originalResponse, {
					status,
					removeContentEncodingHeaders: true
				});
				prepareResponse(newResponse, resolvedRenderOptions);
				return newResponse;
			} catch {
				const response = mergeResponses(new Response(null, { status }), originalResponse);
				prepareResponse(response, resolvedRenderOptions);
				return response;
			}
		}
		const mod = await getEnvironment(manifest).getComponentByRoute(manifest, errorRouteData);
		const errorState = new FetchState(manifest, request);
		if (streaming !== void 0) errorState.streaming = streaming;
		errorState.skipMiddleware = skipMiddleware;
		errorState.clientAddress = resolvedRenderOptions.clientAddress;
		errorState.routeData = errorRouteData;
		errorState.pathname = resolvedPathname;
		errorState.status = status;
		errorState.componentInstance = mod;
		errorState.locals = resolvedRenderOptions.locals ?? {};
		errorState.initialProps = { error };
		try {
			await provideSession(errorState);
			await provideCache(errorState);
			const response = await handleMiddleware(errorState, handlePages);
			if (rewroteToEmptyErrorResponse(skipMiddleware, errorRouteData, errorState.routeData, response)) return renderDefaultError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				response: originalResponse,
				skipMiddleware: true,
				pathname: resolvedPathname
			}, streaming);
			const newResponse = mergeResponses(response, originalResponse);
			prepareResponse(newResponse, resolvedRenderOptions);
			return newResponse;
		} catch {
			if (skipMiddleware === false) return renderDefaultError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				response: originalResponse,
				skipMiddleware: true,
				pathname: resolvedPathname
			}, streaming);
		} finally {
			await errorState.finalizeAll();
		}
	}
	const response = mergeResponses(new Response(null, { status }), originalResponse);
	prepareResponse(response, resolvedRenderOptions);
	return response;
}
function mergeResponses(newResponse, originalResponse, override) {
	let newResponseHeaders = newResponse.headers;
	if (override?.removeContentEncodingHeaders) {
		newResponseHeaders = new Headers(newResponseHeaders);
		newResponseHeaders.delete("Content-Encoding");
		newResponseHeaders.delete("Content-Length");
	}
	if (!originalResponse) {
		if (override !== void 0) return new Response(newResponse.body, {
			status: override.status,
			statusText: newResponse.statusText,
			headers: newResponseHeaders
		});
		return newResponse;
	}
	const status = override?.status ? override.status : originalResponse.status === 200 ? newResponse.status : originalResponse.status;
	try {
		originalResponse.headers.delete("Content-type");
		originalResponse.headers.delete("Content-Length");
		originalResponse.headers.delete("Transfer-Encoding");
	} catch {}
	const newHeaders = new Headers();
	const seen = /* @__PURE__ */ new Set();
	for (const [name, value] of originalResponse.headers) {
		newHeaders.append(name, value);
		seen.add(name.toLowerCase());
	}
	for (const [name, value] of newResponseHeaders) {
		const lower = name.toLowerCase();
		if (!seen.has(lower) || lower === "set-cookie") newHeaders.append(name, value);
	}
	const mergedResponse = new Response(newResponse.body, {
		status,
		statusText: status === 200 ? newResponse.statusText : originalResponse.statusText,
		headers: newHeaders
	});
	const originalCookies = getCookiesFromResponse(originalResponse);
	const newCookies = getCookiesFromResponse(newResponse);
	if (originalCookies) {
		if (newCookies) originalCookies.merge(newCookies);
		attachCookiesToResponse(mergedResponse, originalCookies);
	} else if (newCookies) attachCookiesToResponse(mergedResponse, newCookies);
	return mergedResponse;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/errors/build-handler.js
/**
* The error strategy used during static build / prerendering.
*
* - For 500 errors, returns the original response if present, otherwise
*   throws so the build surfaces the underlying error to the developer.
* - For other errors (e.g. 404), delegates to `renderDefaultError` with
*   `prerenderedErrorPageFetch` cleared (the build pipeline can't fetch
*   prerendered pages the way production SSR can).
*/
async function renderBuildError(manifest, request, options) {
	if (options.status === 500) {
		if (options.response) return options.response;
		throw options.error;
	}
	return renderDefaultError(manifest, request, {
		...options,
		prerenderedErrorPageFetch: void 0
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/errors/dev-handler.js
/**
* The dev-server error strategy. Renders custom 404/500 routes if the user
* has them, otherwise throws so Vite's dev overlay is shown. Shared between
* the Vite dev server and the non-runnable dev pipeline; only
* `shouldInjectCspMetaTags` differs between them (carried by the
* environment record's `injectCspMetaTagsOnErrorPages` static).
*/
async function renderDevError(manifest, request, { skipMiddleware = false, error, status, response: _response, pathname, ...resolvedRenderOptions }, { shouldInjectCspMetaTags }) {
	if (isAstroError(error) && [MiddlewareNoDataOrNextCalled.name, MiddlewareNotAResponse.name].includes(error.name)) throw error;
	const resolvedPathname = pathname ?? new FetchState(manifest, request).pathname;
	const renderRoute = async (routeData) => {
		try {
			const preloadedComponent = await getEnvironment(manifest).getComponentByRoute(manifest, routeData);
			const errorState = new FetchState(manifest, request);
			errorState.skipMiddleware = skipMiddleware;
			errorState.clientAddress = resolvedRenderOptions.clientAddress;
			errorState.shouldInjectCspMetaTags = shouldInjectCspMetaTags ? !!manifest.csp : false;
			errorState.routeData = routeData;
			errorState.pathname = resolvedPathname;
			errorState.status = status;
			errorState.componentInstance = preloadedComponent;
			errorState.locals = resolvedRenderOptions.locals ?? {};
			errorState.initialProps = { error };
			await provideCache(errorState);
			const response = await handleMiddleware(errorState, handlePages);
			if (rewroteToEmptyErrorResponse(skipMiddleware, routeData, errorState.routeData, response)) return renderDevError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				skipMiddleware: true,
				pathname: resolvedPathname
			}, { shouldInjectCspMetaTags });
			if (error) getLogger(manifest).error("router", error.stack || error.message);
			return response;
		} catch (_err) {
			if (skipMiddleware === false) return renderDevError(manifest, request, {
				...resolvedRenderOptions,
				status: 500,
				skipMiddleware: true,
				error: _err,
				pathname: resolvedPathname
			}, { shouldInjectCspMetaTags });
			throw _err;
		}
	};
	if (status === 404) {
		const custom404 = getCustom404Route(getRouteTable(manifest));
		if (custom404) return renderRoute(custom404);
	}
	const custom500 = getCustom500Route(getRouteTable(manifest));
	if (!custom500) throw error;
	else return renderRoute(custom500);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/errors/handler.js
/**
* Renders the error page (404.astro / 500.astro or a plain response) for a
* request, dispatching to the strategy the manifest's environment selects:
* production/container default, dev (overlay + custom error routes, with or
* without CSP meta-tag injection), or build (500s throw so the build fails).
*
* @param streaming The app's streaming flag for the production default
*   strategy. When `undefined`, the environment default applies.
*/
function renderErrorPage(manifest, request, options, streaming) {
	const env = getEnvironment(manifest);
	switch (env.errorStrategy) {
		case "dev": return renderDevError(manifest, request, options, { shouldInjectCspMetaTags: env.injectCspMetaTagsOnErrorPages });
		case "build": return renderBuildError(manifest, request, options);
		case "default": return renderDefaultError(manifest, request, options, streaming);
	}
}
/**
* Dispatches an internal error render for a request flowing through the
* handler chain: through the facade's late-bound `renderError` hook when the
* state was built by `BaseApp.render`'s fast path (preserving instance
* overrides/reassignments, e.g. cloudflare's prerender-error propagation),
* else through the environment's strategy via {@link renderErrorPage}.
*/
function renderErrorFromState(state, request, options) {
	if (state.renderError) return state.renderError(request, options);
	return renderErrorPage(state.manifest, request, options);
}
/**
* Whether a middleware rewrite (`ctx.rewrite()` / `next(payload)`) issued while
* rendering the error page dead-ended in another empty reroutable (404/500)
* response. The rewrite swaps the state's routeData away from the error route,
* so returning that render as-is would produce a blank page; the error handler
* should instead retry rendering the error page without middleware.
*
* @param skipMiddleware Whether middleware was already skipped for this render.
* @param errorRouteData The error route matched before middleware ran.
* @param renderedRouteData The route data on the state after middleware ran.
* @param response The response produced by the middleware-driven render.
*/
function rewroteToEmptyErrorResponse(skipMiddleware, errorRouteData, renderedRouteData, response) {
	return skipMiddleware === false && renderedRouteData !== errorRouteData && response.body === null && REROUTABLE_STATUS_CODES.includes(response.status);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/middleware/callMiddleware.js
/**
* Utility function that is in charge of calling the middleware.
*
* It accepts a `R` generic, which usually is the `Response` returned.
* It is a generic because endpoints can return a different payload.
*
* When calling a middleware, we provide a `next` function, this function might or
* might not be called.
*
* A middleware, to behave correctly, can:
* - return a `Response`;
* - call `next`;
*
* Failing doing so will result an error. A middleware can call `next` and do not return a
* response. A middleware cannot call `next` and return a new `Response` from scratch (maybe with a redirect).
*
* ```js
* const onRequest = async (context, next) => {
*   const response = await next(context);
*   return response;
* }
* ```
*
* ```js
* const onRequest = async (context, next) => {
*   context.locals = "foo";
*   next();
* }
* ```
*
* @param onRequest The function called which accepts a `context` and a `resolve` function
* @param apiContext The API context
* @param responseFunction A callback function that should return a promise with the response
*/
async function callMiddleware(onRequest, apiContext, responseFunction) {
	let nextCalled = false;
	let responseFunctionPromise = void 0;
	const next = async (payload) => {
		nextCalled = true;
		responseFunctionPromise = responseFunction(apiContext, payload);
		return responseFunctionPromise;
	};
	const middlewarePromise = onRequest(apiContext, next);
	return await Promise.resolve(middlewarePromise).then(async (value) => {
		if (nextCalled) {
			/**
			* Then we check if a value is returned. If so, we need to return the value returned by the
			* middleware.
			* e.g.
			* ```js
			* 	const response = await next();
			* 	const new Response(null, { status: 500, headers: response.headers });
			* ```
			*/
			if (typeof value !== "undefined") {
				if (value instanceof Response === false) throw new AstroError(MiddlewareNotAResponse);
				return value;
			} else 
			/**
			* Here we handle the case where `next` was called and returned nothing.
			*/
			if (responseFunctionPromise) return responseFunctionPromise;
			else throw new AstroError(MiddlewareNotAResponse);
		} else if (typeof value === "undefined")
 /**
		* There might be cases where `next` isn't called and the middleware **must** return
		* something.
		*
		* If not thing is returned, then we raise an Astro error.
		*/
		throw new AstroError(MiddlewareNoDataOrNextCalled);
		else if (value instanceof Response === false) throw new AstroError(MiddlewareNotAResponse);
		else return value;
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/middleware/sequence.js
/**
*
* It accepts one or more middleware handlers and makes sure that they are run in sequence.
*/
function sequence(...handlers) {
	const filtered = handlers.filter((h) => !!h);
	const length = filtered.length;
	if (!length) return defineMiddleware((_context, next) => {
		return next();
	});
	return defineMiddleware((context, next) => {
		/**
		* This variable is used to carry the rerouting payload across middleware functions.
		*/
		let carriedPayload = void 0;
		return applyHandle(0, context);
		function applyHandle(i, handleContext) {
			return (0, filtered[i])(handleContext, async (payload) => {
				if (i < length - 1) {
					if (payload) {
						const oldPathname = handleContext.url.pathname;
						const state = Reflect.get(handleContext, fetchStateSymbol);
						if (!state) throw new Error("FetchState not found on APIContext. `next(payload)` rewrites require a context created through Astro's request pipeline.");
						const manifest = state.manifest;
						const { routeData, pathname } = await getEnvironment(manifest).tryRewrite(manifest, payload, handleContext.request);
						let newRequest;
						if (payload instanceof Request) newRequest = payload;
						else {
							const request = handleContext.request.method === "GET" || handleContext.request.method === "HEAD" ? handleContext.request : handleContext.request.clone();
							newRequest = copyRequest(payload instanceof URL ? payload : new URL(payload, handleContext.url.origin), request, false, state.logger, routeData.route);
						}
						if (manifest.serverLike === true && handleContext.isPrerendered === false && routeData.prerender === true) throw new AstroError({
							...ForbiddenRewrite,
							message: ForbiddenRewrite.message(handleContext.url.pathname, pathname, routeData.component),
							hint: ForbiddenRewrite.hint(routeData.component)
						});
						carriedPayload = payload;
						handleContext.request = newRequest;
						handleContext.url = new URL(newRequest.url);
						handleContext.params = getParams(routeData, pathname);
						handleContext.routePattern = routeData.route;
						setOriginPathname(handleContext.request, oldPathname, manifest.trailingSlash, manifest.buildFormat);
					}
					return applyHandle(i + 1, handleContext);
				} else return next(payload ?? carriedPayload);
			});
		}
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/middleware/load.js
var resolvedMiddleware = /* @__PURE__ */ new WeakMap();
var middlewareMemo = createAsyncManifestMemo(async (manifest) => {
	let handler;
	if (manifest.middleware) {
		const internalMiddlewares = [(await manifest.middleware()).onRequest ?? NOOP_MIDDLEWARE_FN];
		if (manifest.checkOrigin) internalMiddlewares.unshift(createOriginCheckMiddleware());
		handler = sequence(...internalMiddlewares);
	} else handler = NOOP_MIDDLEWARE_FN;
	resolvedMiddleware.set(manifest, handler);
	return handler;
});
/**
* Resolves the middleware from the manifest and returns the `onRequest`
* function (prefixed with the origin-check middleware when configured). If
* `onRequest` isn't there, it returns a no-op function.
*/
function getMiddleware(manifest) {
	return middlewareMemo.get(manifest);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/middleware/astro-middleware.js
/**
* Runs Astro's middleware chain (origin check + user `onRequest`) for a
* single render, reading the composed middleware from the manifest and
* per-request data (componentInstance, slots, props, API contexts) off the
* supplied `FetchState`. The actual route dispatch (endpoint / redirect /
* page / fallback) is supplied by the caller as `renderRouteCallback` —
* typically `handlePages`.
*/
async function handleMiddleware(state, renderRouteCallback) {
	markFeatureUsed(state.manifest, FetchFeatures.middleware);
	await state.getProps();
	const apiContext = state.getAPIContext();
	state.counter++;
	if (state.counter === 4) return new Response("Loop Detected", {
		status: 508,
		statusText: "Astro detected a loop where you tried to call the rewriting logic more than four times."
	});
	const next = async (ctx, payload) => {
		if (payload) {
			state.logger.debug("router", "Called rewriting to:", payload);
			applyRewriteToState(state, payload, await getEnvironment(state.manifest).tryRewrite(state.manifest, payload, state.request));
		}
		return renderRouteCallback(state, ctx);
	};
	let response;
	if (state.skipMiddleware) response = await next(apiContext);
	else response = await callMiddleware(sequence(await getMiddleware(state.manifest)), apiContext, next);
	attachCookiesToResponse(response, state.cookies);
	state.response = response;
	return response;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/util/normalized-url.js
/**
* Creates a normalized URL from a request URL string.
* Decodes and validates the pathname, collapses duplicate slashes.
*/
function createNormalizedUrl(requestUrl) {
	return normalizeUrl(new URL(requestUrl));
}
/**
* Assigns `url.pathname` only when the value differs.
* The setter re-parses the whole URL, so a no-op write is still expensive.
*/
function setPathname(url, pathname) {
	if (url.pathname !== pathname) url.pathname = pathname;
}
/**
* Normalizes an already-parsed URL in place: decodes and validates the
* pathname, collapses duplicate slashes. Returns the same URL object.
*
* Collapse runs after the decode is written back: the pathname setter
* rewrites `\` to `/`, so a decoded backslash only becomes `//` once assigned.
*/
function normalizeUrl(url) {
	try {
		setPathname(url, validateAndDecodePathname(url.pathname));
	} catch {
		try {
			setPathname(url, decodeURI(url.pathname));
		} catch {}
	}
	setPathname(url, collapseDuplicateSlashes(url.pathname));
	return url;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/rewrites/handler.js
/**
* Validates and applies a rewrite target to the given `FetchState`.
*
* - Validates that SSR→prerender rewrites are not attempted (except
*   for i18n fallback routes).
* - Mutates `state` to reflect the new route: request, URL, cookies,
*   params, pathname, component instance, etc.
* - Invalidates cached API contexts so they're re-derived from the
*   new route.
*
* Called by both `executeRewrite()` (user-triggered `Astro.rewrite`)
* and `handleMiddleware` (middleware `next(payload)`).
*/
function applyRewriteToState(state, payload, { routeData, componentInstance, newUrl, pathname }, { mergeCookies = false } = {}) {
	const oldPathname = state.pathname;
	const isI18nFallback = routeData.fallbackRoutes && routeData.fallbackRoutes.length > 0;
	if (state.manifest.serverLike && !state.routeData.prerender && routeData.prerender && !isI18nFallback) throw new AstroError({
		...ForbiddenRewrite,
		message: ForbiddenRewrite.message(state.pathname, pathname, routeData.component),
		hint: ForbiddenRewrite.hint(routeData.component)
	});
	state.routeData = routeData;
	state.componentInstance = componentInstance;
	if (payload instanceof Request) state.request = payload;
	else state.request = copyRequest(newUrl, state.request, routeData.prerender, state.logger, state.routeData.route);
	state.url = createNormalizedUrl(state.request.url);
	if (mergeCookies) {
		const newCookies = new AstroCookies(state.request, state.logger);
		if (state.cookies) newCookies.merge(state.cookies);
		state.cookies = newCookies;
	}
	state.params = getParams(routeData, pathname);
	state.pathname = pathname;
	state.isRewriting = true;
	state.status = 200;
	setOriginPathname(state.request, oldPathname, state.manifest.trailingSlash, state.manifest.buildFormat);
	state.invalidateContexts();
}
/**
* Executes a user-triggered rewrite (`Astro.rewrite(...)` /
* `ctx.rewrite(...)`) against a `FetchState`. Resolves the rewrite
* target via the environment's `tryRewrite`, validates it, mutates the
* `FetchState` to reflect the new route, and re-runs the middleware
* and page dispatch to produce the new response.
*/
async function executeRewrite(state, payload) {
	state.logger.debug("router", "Calling rewrite: ", payload);
	applyRewriteToState(state, payload, await getEnvironment(state.manifest).tryRewrite(state.manifest, payload, state.request), { mergeCookies: true });
	state.resetRenderResult();
	return handleMiddleware(state, handlePages);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/manifest/derived.js
var sites = createManifestMemo((manifest) => manifest.site ? new URL(manifest.site) : void 0);
/** The manifest's `site` as a `URL` (used for `Astro.site`). */
function getSite(manifest) {
	return sites.get(manifest);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/server-islands/mappings.js
/**
* The server-island mappings for a manifest. Deliberately NOT memoized: the
* manifest thunk is a module import, which is cheap.
*/
async function getServerIslands(manifest) {
	if (manifest.serverIslandMappings) return manifest.serverIslandMappings();
	return {
		serverIslandMap: /* @__PURE__ */ new Map(),
		serverIslandNameMap: /* @__PURE__ */ new Map()
	};
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/fetch/fetch-state.js
var slotValuesSymbol = Symbol("astro.slotValues");
/** Captures the body of each `<script>` element in an HTML string. */
var INLINE_SCRIPT_RE = /<script\b[^>]*>([\s\S]*?)<\/script>/g;
/**
* Retrieves the `FetchState` stashed on an `APIContext` by
* `FetchState.getAPIContext()`. Throws if not found — this indicates
* the context was not created through Astro's request pipeline.
*/
function getFetchStateFromAPIContext(context) {
	const state = context[fetchStateSymbol];
	if (!state) throw new Error("FetchState not found on APIContext. This is an internal error — the context was not created through Astro's request pipeline.");
	return state;
}
/**
* External `<link href>` / `<script src>` entries are stored with empty
* `children`. Hashing that empty string puts the SHA of `''` in CSP and
* disables `'unsafe-inline'` for that directive.
*/
function isInlineCspHeadContent(element) {
	if (!element.children) return false;
	const props = element.props ?? {};
	return props.href == null && props.src == null;
}
/**
* Holds per-request state as it flows through the handler pipeline.
*
* **This class is user-facing** via `astro/fetch` and `astro/hono`.
* The {@link AstroFetchState} interface defines the stable public
* surface. Members not on that interface are internal and
* may change without notice.
*
* Performance note: fields on this class are plain properties — ES
* private fields (`#foo`) have a non-zero per-access cost in V8
* which is measurable on the hot render path, so `#` is used only
* for rarely-accessed memoized caches and Maps.
*/
var FetchState = class {
	/** The manifest — the single ambient source of static, build-time data. */
	manifest;
	/** The manifest's identity-stable logger, captured once at construction. */
	logger;
	/**
	* Whether page renders stream. From the facade hooks on the fast path,
	* else the environment's default.
	*/
	streaming;
	/**
	* Internal facade hook: late-bound `app.renderError` dispatch. Undefined on
	* bare and custom-handler paths — those fall through to the environment's
	* error strategy (`renderErrorPage`).
	*/
	renderError;
	/**
	* Internal facade hook: late-bound `app.logThisRequest` dispatch. Undefined
	* on bare and custom-handler paths — those fall through to the
	* environment's `logRequest` behavior.
	*/
	logRequest;
	/**
	* The request to render. Mutated during rewrites so subsequent renders
	* see the rewritten URL.
	*/
	request;
	routeData;
	/**
	* The pathname to use for routing and rendering. Starts out as the raw,
	* base-stripped, decoded pathname from the request. May be further
	* normalized by `handleRequest` after routeData is known (in dev, when
	* the matched route has no `.html` extension, `.html` / `/index.html`
	* suffixes are stripped).
	*/
	pathname;
	/** Resolved render options (addCookieHeader, clientAddress, locals, etc.). */
	renderOptions;
	/** When the request started, used to log duration. */
	timeStart;
	/**
	* The route's loaded component module. Set before middleware runs; may
	* be swapped during in-flight rewrites from inside the middleware chain.
	*/
	componentInstance;
	/**
	* Slot overrides supplied by the container API. `undefined` for HTTP
	* requests — `PagesHandler` coalesces to `{}` on read so we don't
	* allocate an empty object per request.
	*/
	slots;
	/**
	* The `Response` produced by handlers, if any. Set after page
	* rendering or middleware completes.
	*/
	response;
	/** Explicitly assigned status; `undefined` until a caller sets one. */
	#status;
	/**
	* Default HTTP status for the rendered response. Callers override
	* before rendering runs (e.g. `handleRequest` sets this from
	* `BaseApp.getDefaultStatusCode`; error handlers set `404` / `500`).
	* Reads `200` until assigned.
	*/
	get status() {
		return this.#status ?? 200;
	}
	set status(value) {
		this.#status = value;
	}
	/**
	* Sets `status` from the matched route (see `getDefaultStatusCode`)
	* unless a caller already assigned one.
	*/
	applyDefaultStatus() {
		if (this.#status === void 0 && this.routeData) this.#status = getDefaultStatusCode(this.manifest, this.routeData, this.pathname);
	}
	/** Whether user middleware should be skipped for this request. */
	skipMiddleware = false;
	/**
	* Set to `true` when the request path was encoded too many times to fully
	* decode, or is not valid percent-encoded UTF-8 (see
	* {@link validateAndDecodePathname}). These requests are rejected with a
	* `400` before middleware or routing run.
	*/
	invalidEncoding = false;
	/** A flag that tells the render content if the rewriting was triggered. */
	isRewriting = false;
	/** A safety net in case of loops (rewrite counter). */
	counter = 0;
	/** Cookies for this request. Created lazily on first access. */
	cookies;
	/** Route params derived from routeData + pathname. Computed lazily. */
	#params;
	get params() {
		if (!this.#params && this.routeData) this.#params = getParams(this.routeData, this.pathname);
		return this.#params;
	}
	set params(value) {
		this.#params = value;
	}
	/** Normalized URL for this request. */
	url;
	/** Client address for this request. */
	clientAddress;
	/** Whether this is a partial render (container API). */
	partial;
	/** Internal metadata about the current response route type. */
	responseRouteType;
	/** Internal flag to prevent rerouting this response to an error page. */
	skipErrorReroute = false;
	/** Whether to inject CSP meta tags. */
	shouldInjectCspMetaTags;
	/** Request-scoped locals object, shared with user middleware. */
	locals = {};
	/**
	* Memoized `props` (see `getProps`). `null` means "not yet computed"
	* — using `null` (rather than `undefined`) keeps the hidden class
	* stable and distinct from a valid-but-empty result.
	*/
	props = null;
	/** Memoized `ActionAPIContext` (see `getActionAPIContext`). */
	actionApiContext = null;
	/** Memoized `APIContext` (see `getAPIContext`). */
	apiContext = null;
	/** Registered context providers keyed by name. Lazy-initialized on first provide(). */
	#providers;
	/** Cached values from resolved providers. Lazy-initialized on first resolve(). */
	#providersResolvedValues;
	/** Cached promise for lazy component instance loading. */
	#componentInstancePromise;
	/** SSR result for the current page render. */
	result;
	/**
	* CSP operations called before the SSR result exists (e.g. from middleware before
	* `next()`). They are replayed on every result created by `createResult`.
	*/
	#pendingCspOperations = [];
	/** Initial props (from container/error handler). */
	initialProps = {};
	/** Memoized Astro page partial. */
	#astroPagePartial;
	/**
	* Locale-prefixed pathname derived from the Host header for domain-based
	* i18n routing (e.g. `/en/boats/1/foo`), or `undefined` when the request
	* isn't served from a locale-mapped domain. When set, `this.pathname` is
	* derived from it so locale/param resolution match the route pattern.
	*/
	#domainPathname;
	/** Memoized current locale. */
	#currentLocale;
	/** Memoized preferred locale. */
	#preferredLocale;
	/** Memoized preferred locale list. */
	#preferredLocaleList;
	constructor(manifest, request, options, hooks) {
		this.manifest = manifest;
		this.logger = getLogger(manifest);
		this.streaming = hooks?.streaming ?? getEnvironment(manifest).defaultStreaming(manifest);
		this.renderError = hooks?.renderError;
		this.logRequest = hooks?.logRequest;
		this.request = request;
		options ??= getRenderOptions(request);
		this.routeData = options?.routeData;
		const self = this;
		this.renderOptions = {
			...options ?? {
				addCookieHeader: false,
				clientAddress: void 0,
				prerenderedErrorPageFetch: fetch,
				routeData: void 0,
				waitUntil: void 0
			},
			get locals() {
				return self.locals;
			}
		};
		this.componentInstance = void 0;
		this.slots = void 0;
		const url = new URL(request.url);
		const publicPathname = this.#normalizePathname(url.pathname);
		const pathname = this.#computePathname(publicPathname);
		setPathname(url, publicPathname);
		setPathname(url, collapseDuplicateSlashes(url.pathname));
		const domainPathname = computePathnameFromDomain(request, url, manifest.i18n, manifest.base, manifest.trailingSlash, manifest.allowedDomains, this.logger, pathname);
		if (domainPathname) {
			this.#domainPathname = domainPathname;
			this.pathname = domainPathname;
		} else this.pathname = pathname;
		this.timeStart = performance.now();
		this.clientAddress = options?.clientAddress;
		this.locals = options?.locals ?? {};
		this.url = url;
		this.cookies = new AstroCookies(request, this.logger);
		if (manifest.allowedDomains && manifest.allowedDomains.length > 0 && !this.routeData?.prerender) this.#applyForwardedHeaders();
		if (!Reflect.get(this.request, originPathnameSymbol)) setOriginPathname(this.request, this.pathname, manifest.trailingSlash, manifest.buildFormat);
		this.#resolveRouteData();
	}
	/**
	* Triggers a rewrite. Delegates to the rewrites handler module.
	*/
	rewrite(payload) {
		return executeRewrite(this, payload);
	}
	/**
	* Creates the SSR result for the current page render.
	*/
	async createResult(mod, ctx) {
		const manifest = this.manifest;
		const env = getEnvironment(manifest);
		const { clientDirectives, inlinedScripts, compressHTML } = manifest;
		const renderers = env.getRenderers(manifest);
		const resolve = (specifier) => env.resolve(manifest, specifier);
		const routeData = this.routeData;
		const { links, scripts, styles } = await env.headElements(manifest, routeData);
		const extraStyleHashes = [];
		const extraScriptHashes = [];
		const shouldInjectCspMetaTags = this.shouldInjectCspMetaTags ?? manifest.shouldInjectCspMetaTags;
		const cspAlgorithm = manifest.csp?.algorithm ?? "SHA-256";
		if (shouldInjectCspMetaTags) {
			for (const style of styles) {
				if (!isInlineCspHeadContent(style)) continue;
				extraStyleHashes.push(await generateCspDigest(style.children, cspAlgorithm));
			}
			for (const script of scripts) {
				if (!isInlineCspHeadContent(script)) continue;
				extraScriptHashes.push(await generateCspDigest(script.children, cspAlgorithm));
			}
			for (const renderer of renderers) {
				const hydrationScript = renderer.ssr.renderHydrationScript?.();
				if (!hydrationScript) continue;
				for (const [, content] of hydrationScript.matchAll(INLINE_SCRIPT_RE)) if (content) extraScriptHashes.push(await generateCspDigest(content, cspAlgorithm));
			}
		}
		const componentMetadata = await env.componentMetadata(manifest, routeData) ?? manifest.componentMetadata;
		const headers = new Headers({ "Content-Type": "text/html" });
		const partial = typeof this.partial === "boolean" ? this.partial : Boolean(mod.partial);
		const actionResult = hasActionPayload(this.locals) ? deserializeActionResult(this.locals._actionPayload.actionResult) : void 0;
		const status = this.status;
		const response = {
			status: actionResult?.error ? actionResult?.error.status : status,
			statusText: actionResult?.error ? actionResult?.error.type : "OK",
			get headers() {
				return headers;
			},
			set headers(_) {
				throw new AstroError(AstroResponseHeadersReassigned);
			}
		};
		const state = this;
		const result = {
			base: manifest.base,
			serverIslandRoutePrefix: manifest.serverIslandRoutePrefix,
			userAssetsBase: manifest.userAssetsBase,
			cancelled: false,
			clientDirectives,
			inlinedScripts,
			componentMetadata,
			compressHTML,
			cookies: this.cookies,
			createAstro: (props, slots) => state.createAstro(result, props, slots, ctx),
			links,
			params: this.params,
			partial,
			pathname: this.pathname,
			logger: env.logsStreamErrors ? astroToRuntimeLogger(this.logger) : void 0,
			renderers,
			resolve,
			response,
			request: this.request,
			scripts,
			styles,
			actionResult,
			async getServerIslandNameMap() {
				return (await getServerIslands(manifest)).serverIslandNameMap ?? /* @__PURE__ */ new Map();
			},
			key: manifest.key,
			trailingSlash: manifest.trailingSlash,
			_metadata: {
				hasHydrationScript: false,
				rendererSpecificHydrationScripts: /* @__PURE__ */ new Set(),
				hasRenderedHead: false,
				renderedScripts: /* @__PURE__ */ new Set(),
				hasDirectives: /* @__PURE__ */ new Set(),
				hasRenderedServerIslandRuntime: false,
				headInTree: false,
				extraHead: [],
				extraStyleHashes,
				extraScriptHashes,
				propagators: /* @__PURE__ */ new Set(),
				routeHasPropagation: false,
				pendingSlotEvaluations: [],
				templateDepth: 0
			},
			cspDestination: manifest.csp?.cspDestination ?? (routeData.prerender ? "meta" : "header"),
			shouldInjectCspMetaTags,
			cspAlgorithm,
			directives: manifest.csp?.directives ? [...manifest.csp.directives] : [],
			scriptHashes: manifest.csp?.scriptHashes ? [...manifest.csp.scriptHashes] : [],
			scriptResources: manifest.csp?.scriptResources ? [...manifest.csp.scriptResources] : [],
			styleHashes: manifest.csp?.styleHashes ? [...manifest.csp.styleHashes] : [],
			styleResources: manifest.csp?.styleResources ? [...manifest.csp.styleResources] : [],
			isStrictDynamic: manifest.csp?.isStrictDynamic ?? false,
			scriptDirective: {
				resources: manifest.csp?.scriptDirective ? [...manifest.csp.scriptDirective.resources] : [],
				hashes: manifest.csp?.scriptDirective ? [...manifest.csp.scriptDirective.hashes] : [],
				strictDynamic: manifest.csp?.scriptDirective?.strictDynamic ?? false
			},
			styleDirective: {
				resources: manifest.csp?.styleDirective ? [...manifest.csp.styleDirective.resources] : [],
				hashes: manifest.csp?.styleDirective ? [...manifest.csp.styleDirective.hashes] : []
			},
			speculationRulesContent: manifest.csp?.speculationRulesContent,
			importMapContent: manifest.csp?.importMapContent,
			internalFetchHeaders: manifest.internalFetchHeaders
		};
		for (const operation of this.#pendingCspOperations) operation(result);
		this.result = result;
		return result;
	}
	/**
	* Creates the Astro global object for a component render.
	*/
	createAstro(result, props, slotValues, apiContext) {
		let astroPagePartial;
		if (this.isRewriting) this.#astroPagePartial = this.createAstroPagePartial(result, apiContext);
		this.#astroPagePartial ??= this.createAstroPagePartial(result, apiContext);
		astroPagePartial = this.#astroPagePartial;
		const Astro = Object.create(astroPagePartial);
		Astro.props = props;
		Astro.self = null;
		Astro[slotValuesSymbol] = slotValues;
		return Astro;
	}
	/**
	* Creates the Astro page-level partial (prototype for Astro global).
	*/
	createAstroPagePartial(result, apiContext) {
		const state = this;
		const { cookies, locals, params, logger, url } = this;
		const { response } = result;
		const redirect = (path, status = 302) => {
			if (state.request[responseSentSymbol$1]) throw new AstroError({ ...ResponseSentError });
			return new Response(null, {
				status,
				headers: { Location: path }
			});
		};
		const rewrite = async (reroutePayload) => {
			return await state.rewrite(reroutePayload);
		};
		const callAction = createCallAction(apiContext);
		const partial = {
			generator: ASTRO_GENERATOR,
			routePattern: this.routeData.route,
			isPrerendered: this.routeData.prerender,
			cookies,
			get slots() {
				const slotsByAstro = result._metadata.slotsByAstro ??= /* @__PURE__ */ new WeakMap();
				let slots = slotsByAstro.get(this);
				if (slots === void 0) {
					slots = new Slots(result, this[slotValuesSymbol] ?? null, logger);
					slotsByAstro.set(this, slots);
				}
				return slots;
			},
			get clientAddress() {
				return state.getClientAddress();
			},
			get currentLocale() {
				return state.computeCurrentLocale();
			},
			params,
			get preferredLocale() {
				return state.computePreferredLocale();
			},
			get preferredLocaleList() {
				return state.computePreferredLocaleList();
			},
			locals,
			redirect,
			rewrite,
			request: this.request,
			response,
			site: getSite(this.manifest),
			getActionResult: createGetActionResult(locals),
			get callAction() {
				return callAction;
			},
			url,
			get originPathname() {
				return getOriginPathname(state.request);
			},
			get csp() {
				return state.getCsp();
			},
			get logger() {
				return astroToRuntimeLogger(logger);
			}
		};
		this.defineProviderGetters(partial);
		return partial;
	}
	getClientAddress() {
		const { clientAddress } = this;
		const routeData = this.routeData;
		if (routeData.prerender) throw new AstroError({
			...PrerenderClientAddressNotAvailable,
			message: PrerenderClientAddressNotAvailable.message(routeData.component)
		});
		if (clientAddress) return clientAddress;
		if (this.manifest.adapterName) throw new AstroError({
			...ClientAddressNotAvailable,
			message: ClientAddressNotAvailable.message(this.manifest.adapterName)
		});
		throw new AstroError(StaticClientAddressNotAvailable);
	}
	getCookies() {
		return this.cookies;
	}
	getCsp() {
		const state = this;
		if (!this.manifest.csp) {
			if (getEnvironment(this.manifest).runtimeMode === "production") this.logger.warn("csp", `context.csp was used when rendering the route ${colors.green(state.routeData.route)}, but CSP was not configured. For more information, see https://docs.astro.build/en/reference/configuration-reference/#securitycsp`);
			return;
		}
		const warnedFallback = /* @__PURE__ */ new Set();
		const warnFallback = (result, family, kind) => {
			if (kind === "default") return;
			const defaultResources = (family === "script" ? result.scriptDirective : result.styleDirective).resources.map(normalizeCspResourceEntry).filter((entry) => entry.kind === "default").map((entry) => entry.resource);
			if (defaultResources.length === 0) return;
			const key = `${family}:${kind}`;
			if (warnedFallback.has(key)) return;
			warnedFallback.add(key);
			const general = `${family}-src`;
			const specific = `${general}-${kind === "element" ? "elem" : "attr"}`;
			state.logger.warn("csp", `A resource was added to \`${specific}\`, but \`${general}\` also defines custom resources (${defaultResources.join(" ")}). Because \`${specific}\` overrides \`${general}\` for its scope (browsers do not fall back), those resources will not apply there. Add them to \`${specific}\` as well if needed.`);
		};
		const apply = (operation) => {
			if (state.result) operation(state.result);
			else state.#pendingCspOperations.push(operation);
		};
		return {
			insertDirective(payload) {
				apply((result) => {
					result.directives = pushDirective(result.directives, payload);
				});
			},
			insertScriptResource(payload) {
				apply((result) => {
					warnFallback(result, "script", normalizeCspResourceEntry(payload).kind);
					result.scriptDirective.resources.push(payload);
				});
			},
			insertStyleResource(payload) {
				apply((result) => {
					warnFallback(result, "style", normalizeCspResourceEntry(payload).kind);
					result.styleDirective.resources.push(payload);
				});
			},
			insertStyleHash(payload) {
				apply((result) => result.styleDirective.hashes.push(payload));
			},
			insertScriptHash(payload) {
				apply((result) => result.scriptDirective.hashes.push(payload));
			}
		};
	}
	computeCurrentLocale() {
		const { url, manifest: { i18n }, routeData } = this;
		if (!i18n || !routeData) return;
		const { defaultLocale, locales, strategy } = i18n;
		const fallbackTo = strategy === "pathname-prefix-other-locales" || strategy === "domains-prefix-other-locales" ? defaultLocale : void 0;
		if (this.#currentLocale) return this.#currentLocale;
		let computedLocale;
		if (isRouteServerIsland(routeData)) {
			let referer = this.request.headers.get("referer");
			if (referer) {
				if (URL.canParse(referer)) referer = new URL(referer).pathname;
				computedLocale = computeCurrentLocale(referer, locales, defaultLocale);
			}
		} else {
			let pathname = routeData.pathname;
			if (this.#domainPathname) pathname = this.pathname;
			else if (url && !routeData.pattern.test(url.pathname)) {
				for (const fallbackRoute of routeData.fallbackRoutes) if (fallbackRoute.pattern.test(url.pathname)) {
					pathname = fallbackRoute.pathname;
					break;
				}
			}
			pathname = pathname && !isRoute404or500(routeData) ? pathname : url.pathname ?? this.pathname;
			computedLocale = computeCurrentLocale(pathname, locales, defaultLocale);
			if (routeData.params.length > 0) {
				const localeFromParams = computeCurrentLocaleFromParams(this.params, locales);
				if (localeFromParams) computedLocale = localeFromParams;
			}
		}
		this.#currentLocale = computedLocale ?? fallbackTo;
		return this.#currentLocale;
	}
	computePreferredLocale() {
		const { manifest: { i18n }, request } = this;
		if (!i18n) return;
		return this.#preferredLocale ??= computePreferredLocale(request, i18n.locales);
	}
	computePreferredLocaleList() {
		const { manifest: { i18n }, request } = this;
		if (!i18n) return;
		return this.#preferredLocaleList ??= computePreferredLocaleList(request, i18n.locales);
	}
	/**
	* Lazily loads the route's component module. Returns the cached
	* instance if already loaded. The promise is cached so concurrent
	* callers share the same load.
	*/
	async loadComponentInstance() {
		if (this.componentInstance) return this.componentInstance;
		if (this.#componentInstancePromise) return this.#componentInstancePromise;
		this.#componentInstancePromise = getEnvironment(this.manifest).getComponentByRoute(this.manifest, this.routeData).then((mod) => {
			this.componentInstance = mod;
			return mod;
		});
		return this.#componentInstancePromise;
	}
	/**
	* Registers a context provider under the given key. Handlers call
	* this to contribute values to the request context (e.g. sessions).
	* The `create` factory is called lazily on the first `resolve(key)`.
	*/
	provide(key, provider) {
		(this.#providers ??= /* @__PURE__ */ new Map()).set(key, provider);
	}
	/**
	* Lazily resolves a provider registered under `key`. Calls
	* `provider.create()` on first access and caches the result.
	* Returns `undefined` if no provider was registered for the key.
	*/
	resolve(key) {
		if (this.#providersResolvedValues?.has(key)) return this.#providersResolvedValues.get(key);
		const provider = this.#providers?.get(key);
		if (!provider) return void 0;
		const value = provider.create();
		(this.#providersResolvedValues ??= /* @__PURE__ */ new Map()).set(key, value);
		return value;
	}
	/**
	* Runs all registered `finalize` callbacks. Should be called after
	* the response is produced, typically in a `finally` block.
	*
	* Returns synchronously (no promise allocation) when nothing needs
	* finalizing — important for the hot path where sessions are not used.
	*/
	finalizeAll() {
		if (!this.#providersResolvedValues || this.#providersResolvedValues.size === 0) return;
		let chain;
		for (const [key, provider] of this.#providers) if (provider.finalize && this.#providersResolvedValues.has(key)) {
			const result = provider.finalize(this.#providersResolvedValues.get(key));
			if (result) chain = chain ? chain.then(() => result) : result;
		}
		return chain;
	}
	/**
	* Adds lazy getters to `target` for each registered provider key.
	* Used by context creation (APIContext, Astro global) so that
	* provider values like `session` and `cache` appear as properties
	* without hard-coding the keys.
	*
	* Always defines a `session` getter (returning `undefined` when no
	* provider is registered) so `ctx.session` / `Astro.session` is a
	* present property regardless of whether the sessions handler was
	* included in the pipeline.
	*/
	defineProviderGetters(target) {
		const state = this;
		if (this.#providers) for (const key of this.#providers.keys()) Object.defineProperty(target, key, {
			get: () => state.resolve(key),
			enumerable: true,
			configurable: true
		});
		if (!this.#providers?.has("session")) {
			let warned = false;
			Object.defineProperty(target, "session", {
				get() {
					if (!warned) {
						warned = true;
						state.logger.warn("session", "`Astro.session` was accessed but no session storage is configured. Either configure the storage manually or use an adapter that provides session storage. For more information, see https://docs.astro.build/en/guides/sessions/");
					}
				},
				enumerable: true,
				configurable: true
			});
		}
	}
	/**
	* Resolves the route to use for this request and stores it on
	* `this.routeData`. If the adapter (or the dev server) provided a
	* `routeData` via render options it's already set and this is a
	* no-op. Otherwise we use the app's synchronous route matcher and
	* fall back to a `404.astro` route so middleware can still run.
	*
	* Called eagerly from the constructor so individual handlers
	* (actions, pages, middleware, etc.) always see a resolved route
	* without the caller needing an extra setup step.
	*
	* Once routeData is known, finalizes `this.pathname`: in dev, if the
	* matched route has no `.html` extension, strip `.html` / `/index.html`
	* suffixes so the rendering pipeline sees the canonical pathname.
	*/
	/**
	* Strip `.html` / `/index.html` suffixes from the pathname so the
	* rendering pipeline sees the canonical route path. Only applies to
	* page routes where `.html` is framework-injected. Endpoint routes
	* preserve `.html` because any such suffix is user-provided (e.g.
	* from `getStaticPaths` params). Skipped when the matched route
	* itself has an `.html` extension in its definition.
	*/
	#stripHtmlExtension() {
		if (this.routeData && this.routeData.type === "page" && !routeHasHtmlExtension(this.routeData)) {
			const original = this.pathname;
			this.pathname = this.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
			if (this.manifest.trailingSlash === "always" && this.pathname !== "" && !this.pathname.endsWith("/")) this.pathname += "/";
			if (this.pathname !== original && this.routeData.pattern.test(original) && !this.routeData.pattern.test(this.pathname)) this.pathname = original;
		}
	}
	#resolveRouteData() {
		if (this.routeData) {
			this.#stripHtmlExtension();
			return;
		}
		const matched = matchRoute(this.manifest, this.pathname);
		if (matched && matched.prerender && this.manifest.serverLike) {
			if (matched.params.length > 0) {
				const allMatches = matchAllRoutes(this.manifest, this.pathname);
				this.routeData = allMatches.find((r) => !r.prerender);
			} else this.routeData = void 0;
		} else this.routeData = matched;
		this.logger.debug("router", "Astro matched the following route for " + this.request.url);
		this.logger.debug("router", "RouteData:\n" + this.routeData);
		if (!this.routeData) {
			const custom404 = getCustom404Route(getRouteTable(this.manifest));
			if (custom404 && !custom404.prerender) this.routeData = custom404;
		}
		if (!this.routeData) {
			this.logger.debug("router", "Astro hasn't found routes that match " + this.request.url);
			this.logger.debug("router", "Here's the available routes:\n", getRouteTable(this.manifest));
			return;
		}
		this.#stripHtmlExtension();
	}
	/**
	* Strips the manifest's base from a normalized request pathname and prepends
	* a forward slash.
	*
	* Mirrors `BaseApp.removeBase`: the router matches against this stripped path
	* while middleware reads the un-stripped `context.url.pathname`, so both must
	* strip the base identically.
	*/
	#computePathname(normalizedPathname) {
		return prependForwardSlash(stripRequestBase(normalizedPathname, this.manifest.base));
	}
	/**
	* Decodes and normalizes the public request pathname before deriving the
	* separate pathname used for route matching.
	*/
	#normalizePathname(pathname) {
		try {
			pathname = validateAndDecodePathname(pathname);
		} catch {
			this.invalidEncoding = true;
		}
		return collapseDuplicateSlashes(pathname);
	}
	/**
	* Reads X-Forwarded-Proto, X-Forwarded-Host, and X-Forwarded-Port
	* from the request headers, validates them against the manifest's
	* `allowedDomains`, and updates `this.url` accordingly. Also resolves
	* `clientAddress` from X-Forwarded-For when the host is trusted.
	*
	* Only called when `allowedDomains` is configured — without it,
	* forwarded headers are never trusted.
	*/
	#applyForwardedHeaders() {
		const headers = this.request.headers;
		const allowedDomains = this.manifest.allowedDomains;
		const validated = validateForwardedHeaders(getFirstForwardedValue(headers.get("x-forwarded-proto") ?? void 0), getFirstForwardedValue(headers.get("x-forwarded-host") ?? void 0), getFirstForwardedValue(headers.get("x-forwarded-port") ?? void 0), allowedDomains, {
			protocol: this.url.protocol.slice(0, -1),
			host: this.url.host
		});
		if (!validated.protocol && !validated.host && !validated.port) return;
		if (validated.protocol) this.url.protocol = validated.protocol + ":";
		if (validated.host) {
			const forwardedUrl = new URL(`${this.url.protocol}//${validated.host}`);
			this.url.hostname = forwardedUrl.hostname;
			this.url.port = forwardedUrl.port;
		}
		if (validated.port) this.url.port = validated.port;
		if (validated.host !== void 0 && !this.clientAddress) {
			const forwardedFor = getFirstForwardedValue(this.request.headers.get("x-forwarded-for") ?? void 0);
			if (forwardedFor) this.clientAddress = forwardedFor;
		}
		this.request = new Request(this.url, this.request);
	}
	/**
	* Returns the resolved `props` for this render, computing them lazily
	* from the route + component module on first access. If the
	* `initialProps` already carries user-supplied props (e.g. the
	* container API) those are used verbatim.
	*/
	async getProps() {
		if (this.props !== null) return this.props;
		if (Object.keys(this.initialProps).length > 0) {
			this.props = this.initialProps;
			return this.props;
		}
		const mod = await this.loadComponentInstance();
		this.props = await getProps({
			mod,
			routeData: this.routeData,
			routeCache: getRouteCache(this.manifest),
			pathname: this.pathname,
			logger: this.logger,
			serverLike: this.manifest.serverLike,
			base: this.manifest.base,
			trailingSlash: this.manifest.trailingSlash
		});
		return this.props;
	}
	/**
	* Returns the `ActionAPIContext` for this render, creating it lazily.
	* Used by middleware, actions, and page dispatch.
	*/
	getActionAPIContext() {
		if (this.actionApiContext !== null) return this.actionApiContext;
		const state = this;
		const ctx = {
			get cookies() {
				return state.cookies;
			},
			routePattern: this.routeData.route,
			isPrerendered: this.routeData.prerender,
			get clientAddress() {
				return state.getClientAddress();
			},
			get currentLocale() {
				return state.computeCurrentLocale();
			},
			generator: ASTRO_GENERATOR,
			get locals() {
				return state.locals;
			},
			set locals(_) {
				throw new AstroError(LocalsReassigned);
			},
			params: this.params,
			get preferredLocale() {
				return state.computePreferredLocale();
			},
			get preferredLocaleList() {
				return state.computePreferredLocaleList();
			},
			request: this.request,
			site: getSite(this.manifest),
			url: this.url,
			get originPathname() {
				return getOriginPathname(state.request);
			},
			get csp() {
				return state.getCsp();
			},
			get logger() {
				return astroToRuntimeLogger(state.logger);
			}
		};
		this.defineProviderGetters(ctx);
		this.actionApiContext = ctx;
		return this.actionApiContext;
	}
	/**
	* Returns the `APIContext` for this render, creating it lazily from
	* the memoized props + action context.
	*
	* Called before `getProps()` has resolved, the context carries
	* `props: null` and is not memoized; the next call after `getProps()`
	* fills in `props` on the same object. Callers that read `props`
	* must await `getProps()` first.
	*/
	getAPIContext() {
		if (this.apiContext !== null) return this.apiContext;
		const actionApiContext = this.getActionAPIContext();
		const state = this;
		const redirect = (path, status = 302) => new Response(null, {
			status,
			headers: { Location: path }
		});
		const rewrite = async (reroutePayload) => {
			return await state.rewrite(reroutePayload);
		};
		actionApiContext[fetchStateSymbol] = this;
		const apiContext = Object.assign(actionApiContext, {
			props: this.props,
			redirect,
			rewrite,
			getActionResult: createGetActionResult(actionApiContext.locals),
			callAction: createCallAction(actionApiContext)
		});
		if (this.props !== null) this.apiContext = apiContext;
		return apiContext;
	}
	/**
	* Invalidates the cached `APIContext` so the next `getAPIContext()`
	* call re-derives it from the (possibly mutated) state. Used
	* after an in-flight rewrite swaps the route / request / params.
	*/
	invalidateContexts() {
		this.props = null;
		this.actionApiContext = null;
		this.apiContext = null;
	}
	/**
	* Drops the current SSR result and any queued CSP operations. Used when
	* a user-triggered rewrite re-runs middleware, so the second pass queues
	* its `context.csp` calls against the render of the new route.
	*/
	resetRenderResult() {
		this.result = void 0;
		this.#pendingCspOperations = [];
	}
	resetResponseMetadata() {
		this.responseRouteType = void 0;
		this.skipErrorReroute = false;
	}
};
// ../../../node_modules/.pnpm/@astrojs+internal-helpers@0.14.1/node_modules/@astrojs/internal-helpers/dist/object.js
/**
* Keys that must be rejected when traversing object paths (e.g. dot-separated
* property lookups) to prevent prototype-pollution attacks.
*/
var FORBIDDEN_PATH_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/actions/noop-actions.js
var NOOP_ACTIONS_MOD = { server: {} };
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/actions/load.js
var actionsMemo = createAsyncManifestMemo(async (manifest) => manifest.actions ? await manifest.actions() : NOOP_ACTIONS_MOD);
/** Resolves the actions module from the manifest (a no-op module when none). */
function getActions(manifest) {
	return actionsMemo.get(manifest);
}
/**
* Looks up a single action handler by its dot-separated path.
*
* Each key of `path` must be encoded exactly as {@link encodeActionPathKey} encodes it.
*
* @throws {AstroError} `ActionNotFoundError` when no action exists at `path`, or when `path`
*   is not in that exact encoding.
* @throws {URIError} when a key is not valid percent-encoding.
*/
async function getAction(manifest, path) {
	const pathKeys = path.split(".").map((key) => decodeURIComponent(key));
	if (pathKeys.map(encodeActionPathKey).join(".") !== path) throw new AstroError({
		...ActionNotFoundError,
		message: ActionNotFoundError.message(path)
	});
	let { server } = await getActions(manifest);
	if (!server || !(typeof server === "object")) throw new TypeError(`Expected \`server\` export in actions file to be an object. Received ${typeof server}.`);
	for (const key of pathKeys) {
		if (typeof server === "function") throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		if (FORBIDDEN_PATH_KEYS.has(key)) throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		if (!Object.hasOwn(server, key)) throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		server = server[key];
	}
	if (typeof server !== "function") throw new TypeError(`Expected handler for action ${pathKeys.join(".")} to be a function. Received ${typeof server}.`);
	return server;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/actions/runtime/server.js
/**
* Access information about Action requests from middleware.
*/
function getActionContext(context) {
	const callerInfo = getCallerInfo(context);
	const actionResultAlreadySet = Boolean(context.locals._actionPayload);
	let action = void 0;
	if (callerInfo && context.request.method === "POST" && !actionResultAlreadySet) {
		const { manifest } = getFetchStateFromAPIContext(context);
		const actionName = shouldAppendForwardSlash(manifest.trailingSlash, manifest.buildFormat) ? removeTrailingForwardSlash(callerInfo.name) : callerInfo.name;
		action = {
			calledFrom: callerInfo.from,
			name: actionName,
			handler: async () => {
				let baseAction;
				try {
					baseAction = await getAction(manifest, actionName);
				} catch (error) {
					if (error instanceof Error && "name" in error && typeof error.name === "string" && error.name === ActionNotFoundError.name) return {
						data: void 0,
						error: new ActionError({ code: "NOT_FOUND" })
					};
					if (error instanceof URIError) return {
						data: void 0,
						error: new ActionError({ code: "NOT_FOUND" })
					};
					throw error;
				}
				const bodySizeLimit = manifest.actionBodySizeLimit;
				let input;
				try {
					input = await parseRequestBody(context.request, bodySizeLimit);
				} catch (e) {
					if (e instanceof ActionError) return {
						data: void 0,
						error: e
					};
					if (e instanceof TypeError) return {
						data: void 0,
						error: new ActionError({ code: "UNSUPPORTED_MEDIA_TYPE" })
					};
					if (e instanceof SyntaxError) return {
						data: void 0,
						error: new ActionError({
							code: "BAD_REQUEST",
							message: "Invalid JSON request body"
						})
					};
					throw e;
				}
				const omitKeys = [
					"props",
					"getActionResult",
					"callAction",
					"redirect"
				];
				const actionAPIContext = Object.create(Object.getPrototypeOf(context), Object.fromEntries(Object.entries(Object.getOwnPropertyDescriptors(context)).filter(([key]) => !omitKeys.includes(key))));
				Reflect.set(actionAPIContext, ACTION_API_CONTEXT_SYMBOL, true);
				return baseAction.bind(actionAPIContext)(input);
			}
		};
	}
	function setActionResult(actionName, actionResult) {
		context.locals._actionPayload = {
			actionResult,
			actionName
		};
	}
	return {
		action,
		setActionResult,
		serializeActionResult,
		deserializeActionResult
	};
}
function getCallerInfo(ctx) {
	if (ctx.routePattern === "/_actions/[...path]") return {
		from: "rpc",
		name: new URL(ctx.request.url).pathname.replace(/^.*\/_actions\//, "")
	};
	const queryParam = ctx.url.searchParams.get(ACTION_QUERY_PARAMS.actionName);
	if (queryParam) return {
		from: "form",
		name: queryParam
	};
}
async function parseRequestBody(request, bodySizeLimit) {
	const contentType = request.headers.get("content-type");
	const contentLengthHeader = request.headers.get("content-length");
	const contentLength = contentLengthHeader ? Number.parseInt(contentLengthHeader, 10) : void 0;
	const hasContentLength = typeof contentLength === "number" && Number.isFinite(contentLength);
	if (!contentType) return void 0;
	if (hasContentLength && contentLength > bodySizeLimit) throw new ActionError({
		code: "CONTENT_TOO_LARGE",
		message: `Request body exceeds ${bodySizeLimit} bytes`
	});
	try {
		if (hasContentType(contentType, formContentTypes)) {
			if (!hasContentLength) {
				const body = await readBodyWithLimit(request.clone(), bodySizeLimit);
				return await new Request(request.url, {
					method: request.method,
					headers: request.headers,
					body: toArrayBuffer(body)
				}).formData();
			}
			return await request.clone().formData();
		}
		if (hasContentType(contentType, ["application/json"])) {
			if (contentLength === 0) return void 0;
			if (!hasContentLength) {
				const body = await readBodyWithLimit(request.clone(), bodySizeLimit);
				if (body.byteLength === 0) return void 0;
				return JSON.parse(new TextDecoder().decode(body));
			}
			return await request.clone().json();
		}
	} catch (e) {
		if (e instanceof BodySizeLimitError) throw new ActionError({
			code: "CONTENT_TOO_LARGE",
			message: `Request body exceeds ${bodySizeLimit} bytes`
		});
		throw e;
	}
	throw new TypeError("Unsupported content type");
}
var ACTION_API_CONTEXT_SYMBOL = Symbol.for("astro.actionAPIContext");
var formContentTypes = ["application/x-www-form-urlencoded", "multipart/form-data"];
function hasContentType(contentType, expected) {
	const type = contentType.split(";")[0].toLowerCase();
	return expected.some((t) => type === t);
}
function serializeActionResult(res) {
	if (res.error) {
		if (Object.assign({
			"ASSETS_PREFIX": void 0,
			"BASE_URL": "/",
			"DEV": false,
			"MODE": "production",
			"PROD": true,
			"SITE": "https://editor.land",
			"SSR": true
		}, { OS: "Windows_NT" })?.DEV) actionResultErrorStack.set(res.error.stack);
		let body;
		if (res.error instanceof ActionInputError) body = {
			type: res.error.type,
			issues: res.error.issues,
			fields: res.error.fields
		};
		else body = {
			...res.error,
			message: res.error.message
		};
		return {
			type: "error",
			status: res.error.status,
			contentType: "application/json",
			body: JSON.stringify(body)
		};
	}
	if (res.data === void 0) return {
		type: "empty",
		status: 204
	};
	let body;
	try {
		body = stringify(res.data, { URL: (value) => value instanceof URL && value.href });
	} catch (e) {
		let hint = ActionsReturnedInvalidDataError.hint;
		if (res.data instanceof Response) hint = REDIRECT_STATUS_CODES.includes(res.data.status) ? "If you need to redirect when the action succeeds, trigger a redirect where the action is called. See the Actions guide for server and client redirect examples: https://docs.astro.build/en/guides/actions." : "If you need to return a Response object, try using a server endpoint instead. See https://docs.astro.build/en/guides/endpoints/#server-endpoints-api-routes";
		throw new AstroError({
			...ActionsReturnedInvalidDataError,
			message: ActionsReturnedInvalidDataError.message(String(e)),
			hint
		});
	}
	return {
		type: "data",
		status: 200,
		contentType: "application/json+devalue",
		body
	};
}
function toArrayBuffer(buffer) {
	const copy = new Uint8Array(buffer.byteLength);
	copy.set(buffer);
	return copy.buffer;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/actions/handler.js
/**
* Handles Astro Action requests in both modes:
*
* - **RPC**: POST requests to `/_actions/<name>` (originating from the
*   generated JS client). Runs the action and returns the serialized result
*   as the response, so the caller can short-circuit rendering.
* - **Form**: POST requests with `?_action=<name>` targeting a page route
*   (originating from an HTML `<form action={actions.foo}>`). Runs the
*   action, stashes the result into `locals._actionPayload`, and returns
*   `undefined` so the caller continues to render the page.
*
* Non-action requests are a no-op (`undefined`).
*
* This handler is invoked at the bottom of the middleware chain, before
* page dispatch. That placement preserves the existing behavior where
* user middleware sees action requests and response finalization (cookies,
* sessions, etc.) runs around the action response.
*
* Expects the APIContext that is already being used by the render pipeline.
* Returns a `Response` when the action fully handles the request (RPC),
* or `undefined` when the caller should continue processing the request
* (form actions or non-action requests).
*/
function handleAction(apiContext, state) {
	markFeatureUsed(state.manifest, FetchFeatures.actions);
	const invalidEncodingResponse = rejectInvalidEncoding(state);
	if (invalidEncodingResponse) return Promise.resolve(invalidEncodingResponse);
	if (apiContext.isPrerendered) return;
	const { action, setActionResult } = getActionContext(apiContext);
	if (!action) return;
	if (state.manifest.checkOrigin && isForbiddenCrossOriginRequest(apiContext.request, apiContext.url, apiContext.isPrerendered)) return Promise.resolve(createCrossOriginForbiddenResponse(apiContext.request));
	return executeAction(action, setActionResult);
}
async function executeAction(action, setActionResult) {
	const serialized = serializeActionResult(await action.handler());
	if (action.calledFrom === "rpc") {
		if (serialized.type === "empty") return new Response(null, { status: serialized.status });
		return new Response(serialized.body, {
			status: serialized.status,
			headers: { "Content-Type": serialized.contentType }
		});
	}
	setActionResult(action.name, serialized);
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/3xx.js
/**
* Generates a minimal HTML redirect page used for SSR redirects.
*/
function redirectTemplate({ status, absoluteLocation, relativeLocation, from }) {
	const delay = status === 302 ? 2 : 0;
	const rel = escape(String(relativeLocation));
	return `<!doctype html>
<title>Redirecting to: ${rel}</title>
<meta http-equiv="refresh" content="${delay};url=${rel}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${escape(String(absoluteLocation))}">
<body>
	<a href="${rel}">Redirecting ${from ? `from <code>${escape(from)}</code> ` : ""}to <code>${rel}</code></a>
</body>`;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/trailing-slash-handler.js
/**
* Handles trailing-slash normalization for incoming requests. If the
* request's pathname does not match the manifest's configured
* `trailingSlash` policy, a redirect `Response` is returned. Otherwise,
* returns `undefined` so the caller can continue processing the request.
* Paths encoded too many times to decode get a 400 instead of a redirect.
*/
function handleTrailingSlash(state) {
	const invalidEncodingResponse = rejectInvalidEncoding(state);
	if (invalidEncodingResponse) return invalidEncodingResponse;
	const url = new URL(state.request.url);
	const redirect = redirectTrailingSlash(state.manifest.trailingSlash, url.pathname);
	if (redirect === url.pathname) return;
	const addCookieHeader = state.renderOptions.addCookieHeader;
	const status = state.request.method === "GET" ? 301 : 308;
	const location = redirect + url.search;
	const response = new Response(redirectTemplate({
		status,
		relativeLocation: location,
		absoluteLocation: location,
		from: state.request.url
	}), {
		status,
		headers: { location }
	});
	prepareResponse(response, { addCookieHeader });
	return response;
}
function redirectTrailingSlash(trailingSlash, pathname) {
	if (pathname === "/" || isInternalPath(pathname)) return pathname;
	const path = collapseDuplicateTrailingSlashes(pathname, trailingSlash !== "never");
	if (path !== pathname) return path;
	if (trailingSlash === "ignore") return pathname;
	if (trailingSlash === "always" && !hasFileExtension(pathname)) return appendForwardSlash(pathname);
	if (trailingSlash === "never") return removeTrailingForwardSlash(pathname);
	return pathname;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/errors/not-found.js
/**
* Renders the 404 error page when no route matched the request, or returns
* `undefined` when a route matched. Returns an empty `400` when the request
* path is over-encoded.
*
* `FetchState` only falls back to an SSR `404.astro`, so this renders a
* prerendered (or absent) custom 404 page: through
* `renderOptions.prerenderedErrorPageFetch` in production, or by rendering
* the page source in dev.
*/
function handleNotFound(state) {
	const invalidEncodingResponse = rejectInvalidEncoding(state);
	if (invalidEncodingResponse) return Promise.resolve(invalidEncodingResponse);
	if (state.routeData) return;
	return renderErrorFromState(state, state.request, {
		...state.renderOptions,
		status: 404,
		pathname: state.pathname
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/redirects/render.js
function isExternalURL(url) {
	return url.startsWith("http://") || url.startsWith("https://") || url.startsWith("//");
}
function redirectIsExternal(redirect) {
	if (typeof redirect === "string") return isExternalURL(redirect);
	else return isExternalURL(redirect.destination);
}
/**
* Computes the HTTP status code for a redirect response.
*
* - If the route has a `redirectRoute` and an explicit numeric status, that status is used.
* - Otherwise: GET → 301, non-GET (e.g. POST) → 308.
*/
function computeRedirectStatus(method, redirect, redirectRoute) {
	return redirectRoute && typeof redirect === "object" ? redirect.status : method === "GET" ? 301 : 308;
}
/**
* Resolves the final redirect target URL by substituting dynamic params into
* the redirect string (e.g. `/[slug]/page` → `/hello/page`).
*
* When `redirectRoute` is provided its route generator is used; otherwise params
* are substituted manually into the string redirect target.
*/
function resolveRedirectTarget(params, redirect, redirectRoute, trailingSlash) {
	if (typeof redirectRoute !== "undefined") return getRouteGenerator(redirectRoute.segments, trailingSlash)(params) || redirectRoute?.pathname || "/";
	else if (typeof redirect === "string") {
		if (redirectIsExternal(redirect)) return redirect;
		else {
			let target = redirect;
			for (const param of Object.keys(params)) {
				const paramValue = params[param];
				target = target.replace(`[${param}]`, () => paramValue).replace(`[...${param}]`, () => paramValue);
			}
			return target;
		}
	} else if (typeof redirect === "undefined") return "/";
	return redirect.destination;
}
async function renderRedirect(state) {
	markFeatureUsed(state.manifest, FetchFeatures.redirects);
	const { redirect, redirectRoute } = state.routeData;
	const status = computeRedirectStatus(state.request.method, redirect, redirectRoute);
	const headers = { location: encodeURI(resolveRedirectTarget(state.params, redirect, redirectRoute, state.manifest.trailingSlash)) };
	if (redirect && redirectIsExternal(redirect)) {
		if (typeof redirect === "string") return Response.redirect(redirect, status);
		else return Response.redirect(redirect.destination, status);
	}
	return new Response(null, {
		status,
		headers
	});
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/redirect-page.js
/** The delay Astro's built-in redirect page uses for `status`. */
function redirectDelayFor(status) {
	return status === 302 ? 2 : 0;
}
/**
* Renders the project's `src/pages/3xx.astro` as the body of a redirect,
* returning its HTML.
*
* Returns `undefined` when the project has no `3xx.astro`, or when rendering it
* fails — the caller falls back to Astro's built-in redirect page so a broken
* custom page degrades to a working redirect instead of failing the build.
*
* Middleware is skipped: it already ran for the request that produced the
* redirect, and re-running it around a template render would let a middleware
* that redirects recurse.
*/
async function renderRedirectPage(manifest, request, props) {
	const route = getRouteTable(manifest).routes.find((candidate) => isRoute3xx(candidate.route));
	if (!route) return;
	const state = new FetchState(manifest, request);
	try {
		state.skipMiddleware = true;
		state.routeData = route;
		state.pathname = route.route;
		state.status = 200;
		state.componentInstance = await getEnvironment(manifest).getComponentByRoute(manifest, route);
		state.initialProps = { ...props };
		return await (await handleMiddleware(state, handlePages)).text();
	} catch (err) {
		state.logger.error("redirects", `Failed to render \`src/pages/3xx.astro\` for the redirect from \`${props.from}\` to \`${props.to}\`. Falling back to the built-in redirect page.\n${err instanceof Error ? err.stack ?? err.message : String(err)}`);
		return;
	} finally {
		try {
			const finalize = state.finalizeAll();
			if (finalize) await finalize;
		} catch (err) {
			state.logger.error("redirects", `Failed to finalize the \`src/pages/3xx.astro\` render for the redirect from \`${props.from}\` to \`${props.to}\`.\n${err instanceof Error ? err.stack ?? err.message : String(err)}`);
		}
	}
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/handler.js
/**
* Dispatches request logging: through the facade's late-bound
* `logThisRequest` hook when the state was built by `BaseApp.render`'s fast
* path (preserving subclass overrides), else through the environment's
* `logRequest` behavior (dev request lines; prod/build/container no-op).
*/
function logRequestFromState(state, payload) {
	if (state.logRequest) state.logRequest(payload);
	else getEnvironment(state.manifest).logRequest(state.manifest, payload);
}
/**
* Runs actions then pages — the callback at the bottom of the middleware
* chain. A module-level function so passing it by reference costs zero
* per-request allocation.
*/
function actionsAndPages(state, ctx) {
	if (!state.skipMiddleware) {
		const actionResult = handleAction(ctx, state);
		if (actionResult) return actionResult.then((response) => response ?? handlePages(state, ctx));
	}
	return handlePages(state, ctx);
}
/**
* Swaps a bodiless redirect response for one carrying the project's rendered
* `src/pages/3xx.astro`.
*
* Only the build environment opts in (see `RenderEnvironment.rendersRedirectPage`):
* a static site has no `Location` header to follow, so the HTML body is the
* redirect. Responses that already carry a body — the trailing-slash
* normalizer's, or a page that rendered its own — are left alone.
*/
async function withRedirectPageBody(state, response) {
	const status = response.status;
	if (status < 300 || status >= 400 || response.body !== null) return response;
	if (!getEnvironment(state.manifest).rendersRedirectPage()) return response;
	const to = response.headers.get("location");
	if (!to) return response;
	const html = await renderRedirectPage(state.manifest, state.request, {
		from: state.pathname,
		to,
		status,
		delay: redirectDelayFor(status)
	});
	if (html === void 0) return response;
	const headers = new Headers(response.headers);
	if (!headers.has("content-type")) headers.set("content-type", "text/html");
	return new Response(html, {
		status,
		statusText: response.statusText,
		headers
	});
}
/**
* The composite "batteries-included" handler that wires up every request
* feature internally; `astro(state)` (astro/fetch) delegates here, as does
* `BaseApp.render`'s default-handler fast path.
*/
async function handleRequest(state) {
	await getResolvedLogger(state.manifest);
	markFeatureUsed(state.manifest, ALL_FETCH_FEATURES);
	const invalidEncodingResponse = rejectInvalidEncoding(state);
	if (invalidEncodingResponse) return invalidEncodingResponse;
	const trailingSlashRedirect = handleTrailingSlash(state);
	if (trailingSlashRedirect) return trailingSlashRedirect;
	const notFoundResponse = handleNotFound(state);
	if (notFoundResponse) return notFoundResponse;
	return render(state);
}
/**
* Renders a response for the given `FetchState`. Assumes trailing-slash
* redirects and routeData resolution have already run.
*
* User-triggered rewrites (`Astro.rewrite` / `ctx.rewrite`) go through
* `executeRewrite` on the current `FetchState` — they mutate the existing
* state in place and re-run middleware + page dispatch.
*/
async function render(state) {
	const routeData = state.routeData;
	const pathname = state.pathname;
	const request = state.request;
	const { addCookieHeader } = state.renderOptions;
	state.status = getDefaultStatusCode(state.manifest, routeData, pathname);
	let response;
	let finalizeError;
	try {
		const sessionP = state.manifest.sessionConfig ? provideSession(state) : void 0;
		const cacheP = provideCache(state);
		if (sessionP || cacheP) await Promise.all([sessionP, cacheP]);
		markFeatureUsed(state.manifest, FetchFeatures.sessions);
		if (routeData.type === "redirect") {
			const redirectResponse = await withRedirectPageBody(state, await renderRedirect(state));
			logRequestFromState(state, {
				pathname,
				method: request.method,
				statusCode: redirectResponse.status,
				isRewrite: false,
				timeStart: state.timeStart
			});
			prepareResponse(redirectResponse, { addCookieHeader });
			state.logger.flush();
			return redirectResponse;
		}
		const i18n = getI18n(state.manifest);
		if (!state.manifest.cacheProvider) {
			markFeatureUsed(state.manifest, FetchFeatures.cache);
			response = await handleMiddleware(state, actionsAndPages);
			if (i18n) response = await finalizeI18n(i18n, state, response);
		} else {
			const runPipeline = async () => {
				let res = await handleMiddleware(state, actionsAndPages);
				if (i18n) res = await finalizeI18n(i18n, state, res);
				return res;
			};
			response = await handleCache(state, runPipeline);
		}
		logRequestFromState(state, {
			pathname,
			method: request.method,
			statusCode: response.status,
			isRewrite: state.isRewriting,
			timeStart: state.timeStart
		});
	} catch (err) {
		state.logger.error(null, err.stack || err.message || String(err));
		return renderErrorFromState(state, request, {
			...state.renderOptions,
			status: 500,
			error: err,
			pathname: state.pathname
		});
	} finally {
		try {
			const finalize = state.finalizeAll();
			if (finalize) await finalize;
		} catch (err) {
			finalizeError = err;
			state.logger.error(null, err.stack || err.message || String(err));
		}
	}
	if (finalizeError) return renderErrorFromState(state, request, {
		...state.renderOptions,
		status: 500,
		error: finalizeError,
		pathname: state.pathname
	});
	if (REROUTABLE_STATUS_CODES.includes(response.status) && response.body === null && !state.skipErrorReroute) return renderErrorFromState(state, request, {
		...state.renderOptions,
		response,
		status: response.status,
		error: response.status === 500 ? null : void 0,
		pathname: state.pathname
	});
	response = await withRedirectPageBody(state, response);
	prepareResponse(response, { addCookieHeader });
	state.logger.flush();
	return response;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/fetch/default-handler.js
/**
* The default request handler for `BaseApp`. Stateless: builds the
* per-request `FetchState` from the manifest and delegates to
* `handleRequest`.
*
* The export path (`astro/app/fetch/default-handler`), the class name, and
* no-arg constructibility are baked into generated builds
* (`core/fetch/vite-plugin.ts` emits `new DefaultFetchHandler()`), so all
* three survive.
*/
var DefaultFetchHandler = class {
	#manifest;
	/**
	* `BaseApp` passes itself so states resolve that app's manifest ahead of
	* the ambient one; generated builds construct the handler with no
	* arguments and use the ambient manifest.
	*/
	constructor(app) {
		this.#manifest = app?.manifest;
	}
	fetch = (request) => {
		const options = getRenderOptions(request);
		return handleRequest(new FetchState(this.#manifest ?? getAmbientManifest(), request, options));
	};
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/routing/match-request.js
/**
* Fully decodes a pathname, falling back to a single decode and then the raw pathname
* when validation fails. Matching runs before `render()`, so it must not throw for
* request input that render-time validation handles.
*/
function safeDecodePathname(manifest, pathname) {
	try {
		return validateAndDecodePathname(pathname);
	} catch (e) {
		new AstroIntegrationLogger(getLogger(manifest).options, manifest.adapterName).debug(e.toString());
		try {
			return decodeURI(pathname);
		} catch {
			return pathname;
		}
	}
}
/**
* Given a `Request`, returns the `RouteData` that matches its pathname — the
* appless, purely functional body of `BaseApp.match()`. By default, prerendered
* routes aren't returned, even if they are matched; when
* `allowPrerenderedRoutes` is `true`, matched prerendered routes are returned
* too.
*/
function matchRequest(manifest, request, allowPrerenderedRoutes = false) {
	const url = new URL(request.url);
	if (manifest.assets.has(url.pathname)) return void 0;
	let pathname = computePathnameFromDomain(request, url, manifest.i18n, manifest.base, manifest.trailingSlash, manifest.allowedDomains, getLogger(manifest));
	if (!pathname) pathname = prependForwardSlash(stripRequestBase(url.pathname, manifest.base));
	pathname = safeDecodePathname(manifest, pathname);
	const routeData = matchRoute(manifest, pathname);
	if (!routeData) return void 0;
	if (allowPrerenderedRoutes) return routeData;
	if (routeData.prerender) {
		if (routeData.params.length > 0) return matchAllRoutes(manifest, pathname).find((r) => !r.prerender);
		return;
	}
	return routeData;
}
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/app/base.js
var BaseApp = class BaseApp {
	manifest;
	#adapterLogger;
	baseWithoutTrailingSlash;
	/**
	* The streaming flag passed to the constructor, surfaced through the
	* protected `resolveStreaming()` hook and fed into the internal
	* `FetchState` facade hooks on the fast path.
	*/
	#streaming;
	/**
	* The handler that turns incoming `Request` objects into `Response`s.
	* Defaults to a `DefaultFetchHandler` pinned to this app and can be
	* overridden via `setFetchHandler` — typically by the bundled
	* entrypoint after importing `virtual:astro:fetchable`.
	*/
	#fetchHandler;
	#errorHandler;
	/**
	* Whether a custom fetch handler (from `src/fetch.ts`) has been set
	* via `setFetchHandler`. When false, the `DefaultFetchHandler` is
	* in use and all features are implicitly active.
	*/
	#hasCustomFetchHandler = false;
	/**
	* Whether the missing-feature check has already run. We only want
	* to warn once — after the first request in dev, or at build end.
	*/
	#featureCheckDone = false;
	get logger() {
		return getLogger(this.manifest);
	}
	/**
	* Route data derived from the manifest, used for route matching. Reads and
	* writes go through the single per-manifest route table, so HMR updates are
	* visible to every consumer at once.
	*/
	get manifestData() {
		return getRouteTable(this.manifest);
	}
	set manifestData(routesList) {
		updateRouteTable(this.manifest, routesList.routes);
	}
	get adapterLogger() {
		const currentOptions = this.logger.options;
		if (!this.#adapterLogger || this.#adapterLogger.options !== currentOptions) this.#adapterLogger = new AstroIntegrationLogger(currentOptions, this.manifest.adapterName);
		return this.#adapterLogger;
	}
	constructor(manifest, streaming = true) {
		this.manifest = manifest;
		this.baseWithoutTrailingSlash = removeTrailingForwardSlash(manifest.base);
		this.#streaming = streaming;
		getRouteTable(manifest);
		getLogger(manifest);
		this.#fetchHandler = new DefaultFetchHandler(this);
		this.#errorHandler = this.createErrorHandler();
	}
	/**
	* Resolves the user-configured logger destination from the manifest and
	* returns the logger. Lazy and only resolves once; safe to call before
	* the first render (adapters use this to log startup messages through
	* the configured destination).
	*/
	getLogger() {
		return getResolvedLogger(this.manifest);
	}
	/**
	* The streaming flag fed into the internal `FetchState` facade hooks on
	* the fast path. Returns the constructor flag by
	* default; `BuildApp` overrides this to return `undefined` so streaming
	* falls through to the environment default (`manifest.serverLike`).
	*/
	resolveStreaming() {
		return this.#streaming;
	}
	/**
	* Override the fetch handler used to dispatch requests. Entrypoints
	* call this with the default export of `virtual:astro:fetchable` to
	* plug in a user-authored handler from `src/fetch.ts`.
	*/
	setFetchHandler(handler) {
		this.#fetchHandler = handler;
		this.#hasCustomFetchHandler = !(handler instanceof DefaultFetchHandler);
	}
	/**
	* Returns the error handler used by this app. The default is a thin
	* bridge over the functional error API — strategy selection (production
	* default / dev / build) is environment-driven inside `renderErrorPage`.
	* External subclasses can override this to customize error rendering.
	*/
	createErrorHandler() {
		return { renderError: (request, options) => renderErrorPage(this.manifest, request, options, this.resolveStreaming()) };
	}
	/**
	* Resets the cached adapter logger so it picks up a new logger instance.
	* Used by BuildApp when the logger is replaced via setOptions().
	*/
	resetAdapterLogger() {
		this.#adapterLogger = void 0;
	}
	getAllowedDomains() {
		return this.manifest.allowedDomains;
	}
	matchesAllowedDomains(forwardedHost, protocol) {
		return BaseApp.validateForwardedHost(forwardedHost, this.manifest.allowedDomains, protocol);
	}
	static validateForwardedHost(forwardedHost, allowedDomains, protocol) {
		return validateHost(forwardedHost, protocol || "https", allowedDomains) !== void 0;
	}
	set setManifestData(newManifestData) {
		updateRouteTable(this.manifest, newManifestData.routes);
	}
	removeBase(pathname) {
		return stripRequestBase(pathname, this.manifest.base);
	}
	/**
	* Fully decodes a pathname, falling back to a single decode and then the raw pathname
	* when validation fails. Adapter matching runs before `render()`, so it must not throw
	* for request input that render-time validation handles.
	*/
	safeDecodePathname(pathname) {
		try {
			return validateAndDecodePathname(pathname);
		} catch (e) {
			this.adapterLogger.debug(e.toString());
			try {
				return decodeURI(pathname);
			} catch {
				return pathname;
			}
		}
	}
	/**
	* Extracts the base-stripped, decoded pathname from a request.
	* Used by adapters to compute the pathname for dev-mode route matching.
	*/
	getPathnameFromRequest(request) {
		const url = new URL(request.url);
		const pathname = prependForwardSlash(this.removeBase(url.pathname));
		return this.safeDecodePathname(pathname);
	}
	/**
	* Given a `Request`, it returns the `RouteData` that matches its `pathname`. By default, prerendered
	* routes aren't returned, even if they are matched.
	*
	* When `allowPrerenderedRoutes` is `true`, the function returns matched prerendered routes too.
	* @param request
	* @param allowPrerenderedRoutes
	*/
	match(request, allowPrerenderedRoutes = false) {
		return matchRequest(this.manifest, request, allowPrerenderedRoutes);
	}
	/**
	* A matching route function to use in the development server.
	* Contrary to the `.match` function, this function resolves props and params, returning the correct
	* route based on the priority, segments. It also returns the correct, resolved pathname.
	* @param pathname
	*/
	devMatch(pathname) {}
	computePathnameFromDomain(request) {
		return computePathnameFromDomain(request, new URL(request.url), this.manifest.i18n, this.manifest.base, this.manifest.trailingSlash, this.manifest.allowedDomains, this.logger);
	}
	async render(request, { addCookieHeader = false, clientAddress = Reflect.get(request, clientAddressSymbol), locals, prerenderedErrorPageFetch = fetch, routeData, waitUntil } = {}) {
		await getResolvedLogger(this.manifest);
		if (routeData) {
			this.logger.debug("router", "The adapter " + this.manifest.adapterName + " provided a custom RouteData for ", request.url);
			this.logger.debug("router", "RouteData");
			this.logger.debug("router", routeData);
		}
		if (locals) {
			if (typeof locals !== "object") {
				const error = new AstroError(LocalsNotAnObject);
				this.logger.error(null, error.stack);
				return this.renderError(request, {
					addCookieHeader,
					clientAddress,
					prerenderedErrorPageFetch,
					locals: void 0,
					routeData,
					waitUntil,
					status: 500,
					error
				});
			}
		}
		if (!routeData) {
			const domainPathname = this.computePathnameFromDomain(request);
			if (domainPathname) routeData = matchRoute(this.manifest, this.safeDecodePathname(domainPathname));
		}
		const resolvedOptions = {
			addCookieHeader,
			clientAddress,
			prerenderedErrorPageFetch,
			locals,
			routeData,
			waitUntil
		};
		let response;
		if (this.#fetchHandler instanceof DefaultFetchHandler) response = await handleRequest(new FetchState(this.manifest, request, resolvedOptions, {
			streaming: this.resolveStreaming(),
			renderError: (req, opts) => this.renderError(req, opts),
			logRequest: (payload) => this.logThisRequest(payload)
		}));
		else {
			setRenderOptions(request, resolvedOptions);
			response = await this.#fetchHandler.fetch(request);
		}
		this.#warnMissingFeatures();
		if (response.headers.get("X-Astro-Error")) {
			response.headers.delete(ASTRO_ERROR_HEADER);
			return this.renderError(request, {
				addCookieHeader,
				clientAddress,
				prerenderedErrorPageFetch,
				locals,
				routeData,
				waitUntil,
				response,
				status: response.status,
				error: response.status === 500 ? null : void 0
			});
		}
		return response;
	}
	setCookieHeaders(response) {
		return getSetCookiesFromResponse(response);
	}
	/**
	* Reads all the cookies written by `Astro.cookie.set()` onto the passed response.
	* For example,
	* ```ts
	* for (const cookie_ of App.getSetCookieFromResponse(response)) {
	*     const cookie: string = cookie_
	* }
	* ```
	* @param response The response to read cookies from.
	* @returns An iterator that yields key-value pairs as equal-sign-separated strings.
	*/
	static getSetCookieFromResponse = getSetCookiesFromResponse;
	/**
	* If it is a known error code, try sending the according page (e.g. 404.astro / 500.astro).
	* This also handles pre-rendered /404 or /500 routes.
	*
	* Delegates to the app's configured `ErrorHandler`. To customize behavior
	* for a specific environment, override `createErrorHandler()` rather than
	* this method.
	*/
	async renderError(request, options) {
		return this.#errorHandler.renderError(request, options);
	}
	/**
	* One-shot check: after the first request with a custom `src/fetch.ts`,
	* compare `usedFeatures` against the manifest and warn about any
	* configured features the user's pipeline doesn't call.
	*/
	#warnMissingFeatures() {
		if (this.#featureCheckDone || !this.#hasCustomFetchHandler) return;
		this.#featureCheckDone = true;
		const manifest = this.manifest;
		const missing = [];
		const used = getUsedFeatures(this.manifest);
		if (manifest.routes.some((r) => r.routeData.type === "redirect") && !(used & FetchFeatures.redirects)) missing.push("redirects");
		if (manifest.sessionConfig && !(used & FetchFeatures.sessions)) missing.push("sessions");
		if (manifest.actions && !(used & FetchFeatures.actions)) missing.push("actions");
		if (manifest.middleware && !(used & FetchFeatures.middleware)) missing.push("middleware");
		if (manifest.i18n && manifest.i18n.strategy !== "manual" && !(used & FetchFeatures.i18n)) missing.push("i18n");
		if (manifest.cacheConfig && !(used & FetchFeatures.cache)) missing.push("cache");
		for (const feature of missing) this.logger.warn("router", `Your project uses ${feature}, but your custom src/fetch.ts does not call the ${feature}() handler. This feature will not work unless your fetch handler calls it.`);
	}
	getDefaultStatusCode(routeData, pathname) {
		return getDefaultStatusCode(this.manifest, routeData, pathname);
	}
	getManifest() {
		return this.manifest;
	}
	logThisRequest({ pathname, method, statusCode, isRewrite, timeStart }) {
		const timeEnd = performance.now();
		this.logRequest({
			pathname,
			method,
			statusCode,
			isRewrite,
			reqTime: timeEnd - timeStart
		});
	}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/core/build/app.js
/**
* The build / prerender facade: a thin shell over the
* build environment record. The two-phase init state (`setInternals` /
* `setOptions`, injected by `createDefaultPrerenderer.setup()` after the
* prerender bundle import) lives in the `BuildEnvironmentSlots` closure
* created by the prerender entrypoint; the facade only forwards across the
* bundle boundary into those slots.
*/
var BuildApp = class extends BaseApp {
	#buildEnv;
	constructor(manifest, buildEnv) {
		super(manifest);
		this.#buildEnv = buildEnv;
	}
	isDev() {
		return true;
	}
	/**
	* Streaming falls through to the environment default
	* (`manifest.serverLike` for the build environment) — we can skip
	* streaming in SSG for performance, as writing strings is faster.
	*/
	resolveStreaming() {}
	setInternals(internals) {
		this.#buildEnv.setInternals(internals);
	}
	setOptions(options) {
		this.#buildEnv.setOptions(options);
		this.logger.setDestination(options.logger.options.destination);
		this.resetAdapterLogger();
	}
	getOptions() {
		return this.#buildEnv.getOptions();
	}
	getSettings() {
		return this.#buildEnv.getSettings();
	}
	/**
	* Route cache and component loader for `StaticPaths`. Defined on the app
	* (rather than reached through the functional core at the call site) so
	* they execute inside the prerender bundle's module graph: the default
	* prerenderer constructs `StaticPaths` from a different bundle, whose
	* copies of the core modules hold separate per-manifest state.
	*/
	get routeCache() {
		return getRouteCache(this.manifest);
	}
	getComponentByRoute(routeData) {
		return getEnvironment(this.manifest).getComponentByRoute(this.manifest, routeData);
	}
	async addStaticPath(routeData, item) {
		const mod = await this.getComponentByRoute(routeData);
		const key = stringifyParams(item.params, routeData, this.manifest.trailingSlash);
		const cached = this.routeCache.get(routeData);
		if (cached?.mod === mod) {
			if (cached.staticPaths.keyed.has(key)) return;
			cached.staticPaths.push(item);
			cached.staticPaths.keyed.set(key, item);
			return;
		}
		const staticPaths = Object.assign([item], { keyed: /* @__PURE__ */ new Map([[key, item]]) });
		this.routeCache.set(routeData, {
			mod,
			staticPaths,
			partial: true
		});
	}
	logRequest(_options) {}
};
// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/entrypoints/prerender.js
var buildEnv = createBuildEnvironment();
setEnvironment(manifest, buildEnv.env);
var app = new BuildApp(manifest, buildEnv);
export { app, manifest };

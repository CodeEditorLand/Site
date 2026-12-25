import { decodeHTML, decodeHTMLAttribute } from "entities";
import { Fragment, createElement } from "react";
import { DOCUMENT_NODE, ELEMENT_NODE, TEXT_NODE, parse } from "ultrahtml";
// ../../../node_modules/.pnpm/@astrojs+react-renderer@0.1_23b900d409a5ef354f2bf20ee8028573/node_modules/@astrojs/react-renderer/dist/vnode-children.js
var RAW_TEXT_ELEMENTS = /* @__PURE__ */ new Set(["script", "style"]);
var ids = 0;
function convert(children) {
	let doc = parse(children.toString().trim());
	let id = ids++;
	let key = 0;
	function createReactElementFromNode(node) {
		const childVnodes = Array.isArray(node.children) && node.children.length ? node.children.map((child) => createReactElementFromNode(child)).filter(Boolean) : void 0;
		if (node.type === DOCUMENT_NODE) return createElement(Fragment, {}, childVnodes);
		else if (node.type === ELEMENT_NODE) {
			const attributes = {};
			for (const [name, value] of Object.entries(node.attributes)) attributes[name] = decodeHTMLAttribute(value);
			const { class: className, ...props } = attributes;
			return createElement(node.name, {
				...props,
				className,
				key: `${id}-${key++}`
			}, childVnodes);
		} else if (node.type === TEXT_NODE) {
			if (!node.value) return void 0;
			if (node.parent?.type === DOCUMENT_NODE && !node.value.trim() && node.value.includes("\n")) return;
			const parentName = node.parent?.name?.toLowerCase();
			if (RAW_TEXT_ELEMENTS.has(parentName)) return node.value;
			const value = parentName === "pre" && node.parent.children[0] === node ? node.value.replace(/^\n/, "") : node.value;
			return value ? decodeHTML(value) : void 0;
		}
	}
	return createReactElementFromNode(doc).props.children;
}
export { convert as default };

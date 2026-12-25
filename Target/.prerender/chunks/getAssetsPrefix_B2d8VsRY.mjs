// ../../../node_modules/.pnpm/astro@7.5.3_@astrojs+markdo_a3cca37f27ebd76b046fe32ef5a4fe4b/node_modules/astro/dist/assets/utils/getAssetsPrefix.js
function getAssetsPrefix(fileExtension, assetsPrefix) {
	let prefix = "";
	if (!assetsPrefix) prefix = "";
	else if (typeof assetsPrefix === "string") prefix = assetsPrefix;
	else prefix = assetsPrefix[fileExtension.slice(1)] || assetsPrefix.fallback;
	return prefix;
}
export { getAssetsPrefix as t };

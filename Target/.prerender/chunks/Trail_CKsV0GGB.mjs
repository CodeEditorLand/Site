// Source/Component/Route/Trail.ts
var TrailOf = (Crumbs) => Crumbs.map((Crumb) => ({
	...Crumb,
	label: `/${Crumb.label.replace(/^\/+/, "").toUpperCase()}`
}));
export { TrailOf as t };

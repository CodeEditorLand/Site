import { E as addAttribute, S as maybeRenderHead, d as renderComponent, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import { Kt as createAstro, Wt as cn, ct as $$Mark } from "./Base_CTcmA8IC.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as $$FieldRecordAction } from "./FieldRecordAction_AAkItwIg.mjs";
import { t as $$ActionRail } from "./ActionRail_KiqMpmqY.mjs";
import { t as $$SurfaceLife } from "./SurfaceLife_BYG_D56O.mjs";
import React from "react";
import { cva } from "class-variance-authority";
import { jsx, jsxs } from "react/jsx-runtime";
// Source/Component/Download/DownloadMasthead.astro
createAstro("https://editor.land");
var $$DownloadMasthead = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DownloadMasthead;
	const { title, sentence, marks, life, lifeNote, action, reference, kicker } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<header class="download-masthead">
	<div class="download-masthead__inner">
		${kicker && renderTemplate`<p class="download-masthead__kicker">${kicker}</p>`}
		<img class="download-masthead__glyph" alt="Land" src="/Asset/Logo/Glyph/Land.svg" width="24" height="24">
		<h1 class="download-masthead__title">${title}</h1>
		<p class="download-masthead__sentence">${sentence}</p>
		${life ? renderTemplate`${renderComponent($$result, "SurfaceLife", $$SurfaceLife, {
		"class": "download-masthead__life",
		"term": life,
		"note": lifeNote
	})}` : null}
		${(action || reference) && renderTemplate`${renderComponent($$result, "ActionRail", $$ActionRail, { "class": "download-masthead__actions" }, { "default": ($$result) => renderTemplate`${action && renderTemplate`${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": action.label,
		"href": action.href,
		"variant": action.variant ?? "button"
	})}`}${reference && renderTemplate`${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": reference.label,
		"href": reference.href,
		"variant": "record"
	})}`}` })}`}
		<div class="download-masthead__marks">
			${marks.map((mark) => renderTemplate`${renderComponent($$result, "jelly-badge", "jelly-badge", {
		"variant": mark.variant,
		"shape": "square",
		"style": `--jelly-fill:var(--${mark.fill});--jelly-label:var(--${mark.ink});--jelly-badge-radius:0;--jelly-badge-font-size:13px`
	}, { "default": ($$result) => renderTemplate`
					${mark.label}
					${mark.dot || mark.glyph ? " " : null}
					${mark.dot ? renderTemplate`${renderComponent($$result, "Mark", $$Mark, {
		"kind": "square",
		"size": "badge",
		"ink": `var(--${mark.dot})`
	})}` : null}
					${mark.glyph ? renderTemplate`<img class="download-masthead__mark MarkGlyph"${addAttribute(mark.glyph.src, "src")} alt="" width="14" height="14" aria-hidden="true">` : null}
				` })}`)}
		</div>
	</div>
</header>`;
}, "/Source/Component/Download/DownloadMasthead.astro", void 0);
cva("inline-flex items-center rounded-none border px-4 py-1.5 font-medium transition-colors focus:outline-hidden focus:ring-2 focus:ring-[var(--Ring)] focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-fg hover:opacity-80",
		secondary: "border-transparent bg-secondary text-secondary-fg hover:opacity-80",
		destructive: "border-transparent bg-destruct text-destruct-fg hover:opacity-80",
		outline: "text-card-fg"
	} },
	defaultVariants: { variant: "default" }
});
var JellyBadgeVariant = {
	default: {
		variant: "graphite",
		fill: "var(--Primary)",
		label: "var(--PrimaryForeground)"
	},
	secondary: {
		variant: "platinum",
		fill: "var(--Secondary)",
		label: "var(--SecondaryForeground)"
	},
	destructive: {
		variant: "rose",
		fill: "var(--Destruct)",
		label: "var(--DestructForeground)"
	},
	outline: {
		variant: "platinum",
		fill: "transparent",
		label: "var(--Foreground)"
	}
};
var JellyBadgeTone = {
	grpc: {
		variant: "mint",
		base: "--SpinegRPC",
		fill: "--SpinegRPCMute",
		label: "--SpinegRPCFore"
	},
	ipc: {
		variant: "azure",
		base: "--SpineIPC",
		fill: "--SpineIPCMute",
		label: "--SpineIPCFore"
	},
	tcp: {
		variant: "amber",
		base: "--SpineTCP",
		fill: "--SpineTCPMute",
		label: "--SpineTCPFore"
	},
	wasm: {
		variant: "violet",
		base: "--SpineWASM",
		fill: "--SpineWASMMute",
		label: "--SpineWASMFore"
	},
	rust: {
		variant: "azure",
		base: "--ExtensionRust",
		fill: "--ExtensionRustMute",
		label: "--ExtensionRustFore"
	},
	tauri: {
		variant: "amber",
		base: "--ExtensionTauri",
		fill: "--ExtensionTauriMute",
		label: "--ExtensionTauriFore"
	},
	effect: {
		variant: "platinum",
		base: "--ExtensionEffectTypeScript",
		fill: "--ExtensionEffectTypeScriptMute",
		label: "--ExtensionEffectTypeScriptFore"
	},
	electron: {
		variant: "violet",
		base: "--ExtensionElectron",
		fill: "--ExtensionElectronMute",
		label: "--ExtensionElectronFore"
	},
	quiet: {
		variant: "platinum",
		base: "--Border",
		fill: "--Mute",
		label: "--MuteForeground"
	},
	accent: {
		variant: "mint",
		base: "--Accent",
		fill: "--AccentDetail",
		label: "--AccentForeground"
	}
};
var BadgeTones = Object.keys(JellyBadgeTone);
var Badge = React.forwardRef(({ className, variant = "default", tone, size, mark, count, children, ...props }, ref) => {
	const jelly = JellyBadgeVariant[variant];
	const ink = tone ? JellyBadgeTone[tone] : void 0;
	return /* @__PURE__ */ jsxs("jelly-badge", {
		ref,
		variant: ink ? ink.variant : jelly.variant,
		shape: "square",
		size: size === "standard" ? "large" : void 0,
		outline: !ink && variant === "outline" ? true : void 0,
		className,
		style: {
			"--jelly-fill": ink ? `var(${ink.fill})` : jelly.fill,
			"--jelly-label": ink ? `var(${ink.label})` : jelly.label,
			"--jelly-badge-radius": "0",
			"--jelly-badge-font-size": ink || size === "meta" ? "13px" : "inherit",
			"--jelly-color-border-default": ink ? `var(${ink.base})` : variant === "outline" ? "var(--Border)" : "transparent"
		},
		...props,
		children: [
			mark === void 0 ? null : /* @__PURE__ */ jsx("span", {
				className: "Badge__Mark",
				"data-kind": mark === "dot" ? "dot" : "glyph",
				"aria-hidden": mark === "dot" ? "true" : void 0,
				children: mark === "dot" ? null : mark
			}),
			children,
			count === void 0 ? null : /* @__PURE__ */ jsx("span", {
				className: "Badge__Count",
				children: count
			})
		]
	});
});
Badge.displayName = "Badge";
/**
* BadgeGroup - a row of marks, and how many are not shown.
*
* The `+N` is the array's own arithmetic: `items.length - shown`. A caller that
* passed the figure would be a caller that could disagree with the set.
*/
function BadgeGroup({ items, max = 4, className }) {
	const Shown = items.slice(0, max);
	const Rest = items.length - Shown.length;
	return /* @__PURE__ */ jsxs("span", {
		className: cn("BadgeGroup", className),
		children: [Shown.map((Item, Index) => /* @__PURE__ */ jsx(React.Fragment, { children: Item }, Index)), Rest > 0 ? /* @__PURE__ */ jsx("span", {
			className: "BadgeGroup__More",
			children: `+${Rest}`
		}) : null]
	});
}
export { $$DownloadMasthead as i, BadgeGroup as n, BadgeTones as r, Badge as t };

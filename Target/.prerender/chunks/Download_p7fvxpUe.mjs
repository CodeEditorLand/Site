import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment$2, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { i as $$DownloadMasthead, t as Badge } from "./Badge_CigXWUwD.mjs";
import { Code, Eye, EyeOff, Layers, Lock, Server, Shield, Zap } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { K as GetI18n, Kt as createAstro, T as useCopyReceipt, Wt as cn, Z as $$RecordLedger, lt as Header, q as LoadServerNamespace, t as $$Base, w as CopyReceipt } from "./Base_CTcmA8IC.mjs";
import { C as Transparency, E as RichText, S as Toolchain, T as VerificationWell, _ as ReleaseCaption, a as BuildSteps, b as Requirements, c as Ladder, d as ModuleSource, f as OperatingSystems, g as Regions, h as PreviousReleases, i as BuildProfiles, l as Manifest, m as Platforms, n as BuildPathNote, o as BuildStrategies$1, p as PlatformTable, s as InstallAction, t as BuildMeasures, u as Marks, v as ReleaseColumns, w as Verification, x as SourceAssumptions, y as ReleaseFacts } from "./Data_D234zk6d.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { t as $$FieldRecordAction } from "./FieldRecordAction_AAkItwIg.mjs";
import { t as FieldRecordStatus } from "./FieldRecordStatus_CrDhWr6D.mjs";
import { n as StampText, t as RouteText } from "./SemanticLedger_D8_hORS3.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { t as $$ActionRail } from "./ActionRail_KiqMpmqY.mjs";
import { i as Published, r as ManifestSource } from "./Manifest_fLOeze-U.mjs";
import { t as $$Fold } from "./Fold_CcY0tSsH.mjs";
import { t as $$FieldRecordIndex } from "./FieldRecordIndex_BpeNQ-BE.mjs";
import { t as FieldRecordSeal } from "./FieldRecordSeal_DIDidE09.mjs";
import { t as $$RecordAside } from "./RecordAside_CgpKsf7n.mjs";
import { t as $$RecordCompare } from "./RecordCompare_Cfhc1WfQ.mjs";
import { t as $$BandFoot } from "./BandFoot_DzCRg7pn.mjs";
import { t as $$RecordPlate } from "./RecordPlate_DD0-QOfp.mjs";
import { n as $$RecordPlateSet, t as $$RecordStamp } from "./RecordStamp_Tn5rTsjC.mjs";
import { t as $$RecordTranscript } from "./RecordTranscript_Q7YeZRV2.mjs";
import { t as $$RecordPair } from "./RecordPair_BybnIbCH.mjs";
import { t as $$SourceLink } from "./SourceLink_AI_8GbS_.mjs";
import { a as ReleasePlateSet, i as ReleasePlate } from "./Plate_macRYF07.mjs";
import { t as BuildSession } from "./Session_DEaFV_ie.mjs";
import { n as ReleaseStamp } from "./Stamp_DVVj9xS_.mjs";
import { t as SurfaceLives } from "./Life_BQ93jaTL.mjs";
import { t as $$Split } from "./Split_d7YIqZqf.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
// Source/Component/Download/StrategyRecord.tsx
/**
* The feature inks that mean something.
*
* A feature names a protocol, a transport or a bundling strategy and the ink is
* that thing's own (`UI/Badge`'s tone map: `grpc` is green because it IS gRPC).
* A feature that names none of those is not a claim with a colour, and it falls
* through to `quiet` - see `FeatureInk`.
*/
var FeatureTone = {
	"Hot Reload": "tcp",
	"Instant Preview": "ipc",
	"Development Server": "grpc",
	"Bundle-free": "wasm",
	"No Bundling": "wasm"
};
/**
* The ink a feature mark prints in.
*
* `quiet` is the badge's hairline material, not a fallback colour: it says "this
* is a feature, it is present, and it is not a status". The cycle this replaces
* (`FeatureToneCycle[Index % 10]`) gave the same word a different ink depending
* on where it sat in the array, so the ink carried no fact at all.
*/
var FeatureInk = (Feature) => FeatureTone[Feature] ?? "quiet";
/**
* The script a command names, when it names one.
*
* `bash Maintain/Debug/Build.sh --profile debug-mountain` is read from the
* repository root, and the path in it is where the command was read - the
* record's scoped source. The first argument that contains a path separator is
* that script; flags (`--profile`) and bare words (`bash`) are not.
*
* The path is printed as the command writes it. `mono-meta` uppercases it for
* the register's voice; the DOM keeps the lower-case spelling, so the reader who
* selects the line still gets a path they can paste.
*/
var ScriptOf = (Command) => Command.split(/\s+/).find((Token) => !Token.startsWith("-") && Token.includes("/"));
var StrategyRecord = ({ strategy, index, icon: Icon, heading: Heading, className }) => {
	const { Name, Description, Command, Feature } = strategy;
	const Script = ScriptOf(Command);
	/**
	* The receipt's payload. `useCopyReceipt` asks for it at press time, so the
	* callback is stable across renders: the receipt's own generation token is
	* what invalidates a write in flight, not a new function identity.
	*/
	const Payload = React.useCallback(() => ({
		Text: Command,
		Meta: "1 LINE"
	}), [Command]);
	const { State, Meta, Copy } = useCopyReceipt(Payload);
	return /* @__PURE__ */ jsxs("article", {
		className: cn("TransparencyCard", "StaccatoCard", "StaccatoBorderShimmer", "flat", "StrategyRecord", "bg-card", "p-6", className),
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "StrategyRecord__head",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "StrategyRecord__index",
					children: ["# ", index]
				}), Icon ? /* @__PURE__ */ jsx("span", {
					className: "StrategyRecord__seal",
					"aria-hidden": "true",
					children: /* @__PURE__ */ jsx(Icon, {
						className: "StrategyRecord__icon",
						"aria-hidden": "true"
					})
				}) : null]
			}),
			/* @__PURE__ */ jsx(Heading, {
				className: "StrategyRecord__name",
				children: Name
			}),
			/* @__PURE__ */ jsx("p", {
				className: "StrategyRecord__description StaccatoBreath",
				children: /* @__PURE__ */ jsx(RichText, { Text: Description })
			}),
			/* @__PURE__ */ jsxs("figure", {
				className: "record-well StrategyRecord__well",
				children: [
					/* @__PURE__ */ jsxs("figcaption", {
						className: "record-well__bar",
						children: [/* @__PURE__ */ jsx("span", {
							className: "record-well__label",
							children: "COMMAND"
						}), /* @__PURE__ */ jsx(CopyReceipt, {
							State,
							Meta,
							Label: "COPY COMMAND",
							OnCopy: Copy,
							className: "StrategyRecord__copy"
						})]
					}),
					/* @__PURE__ */ jsx("pre", {
						className: "record-well__body",
						children: /* @__PURE__ */ jsx("code", {
							className: "record-well__line",
							children: Command
						})
					}),
					Script ? /* @__PURE__ */ jsxs("p", {
						className: "record-well__source",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "record-well__source-key",
								children: "SOURCE:"
							}),
							" ",
							Script
						]
					}) : null
				]
			}),
			Feature.length > 0 ? /* @__PURE__ */ jsxs("div", {
				className: "StrategyRecord__features",
				children: [/* @__PURE__ */ jsx("p", {
					className: "StrategyRecord__features-key",
					children: "FEATURES:"
				}), /* @__PURE__ */ jsx("div", {
					className: "StrategyRecord__feature-row",
					children: Feature.map((FeatureName) => /* @__PURE__ */ jsx(Badge, {
						tone: FeatureInk(FeatureName),
						className: "StaccatoBadge",
						children: FeatureName
					}, FeatureName))
				})]
			}) : null
		]
	});
};
StrategyRecord.displayName = "StrategyRecord";
// Source/Component/Download/BuildStrategies.tsx
/**
* BuildStrategies - the four ways the Land repository documents running the
* editor, as one set of records.
*
* ─── WHAT MOVED, AND WHY IT MOVED HERE ────────────────────────────────────
*
* These four records were the `/TRANSPARENCY` island's "Deployment Strategies"
* block. They are build-path facts - a dev server, a debug build, a release
* build, a browser deployment, each with the command that runs it - and a
* telemetry disclosure is not their owner. They moved to `/BUILD` with their
* commands corrected against the scripts, and the island kept its own subject.
*
* The island mounted them because it was the page's only hydrated component.
* A set of static records does not need an island of its own to be read, so this
* file is the smallest island that carries the set: one root, four records, and
* the row that decides how many fit. `client:visible` on the mount is the
* caller's, and the server renders the same markup first - the row and the cards
* are in the HTML whether or not the island ever hydrates.
*
* ─── THE ROW IS `PageShell`'s ──────────────────────────────────────────────
*
* `PageShell__row` decides how many records fit from the box it is handed:
* `data-tracks` is the ceiling and `data-floor` the width one record needs. The
* viewport query this replaces forced two columns at 768px whatever the track
* could hold, and a viewport query cannot see the region it is inside. The
* marker each record prints is its own position in the instruction's order -
* development first, the browser deployment last - not a rank.
*
* ─── THE RECORD IS `StrategyRecord`'s ──────────────────────────────────────
*
* Each card, its head, its command well and its receipt are
* `Component/Download/StrategyRecord.tsx`'s, unchanged. This file owns the set:
* the row, the order, and the heading level the placement gives the names.
*
* `heading="h5"` is the level, not a size: the region publishes the `/BUILD`
* `h3`, the sub-block below publishes its own `h4`, so a card's name is an
* `h5` - a card title is not a sibling of the heading that introduces its set.
* The ladder gives `h3`-`h6` the same step, so the type is unchanged.
*/
/**
* The four marks, by the key the data names them with.
*
* Ten named icons rather than a namespace import, for the same reason the
* island's registry was written that way: the bundle carries the four this set
* prints, not the library's whole set.
*/
var IconRegistry = {
	Code,
	Layers,
	Server,
	Zap
};
var BuildStrategies = ({ strategies }) => {
	return /* @__PURE__ */ jsx("div", {
		className: "PageShell__row StrategySet",
		"data-tracks": "2",
		"data-floor": "card",
		children: strategies.map((Strategy, Index) => /* @__PURE__ */ jsx(StrategyRecord, {
			strategy: Strategy,
			index: String(Index + 1).padStart(2, "0"),
			icon: IconRegistry[Strategy.Icon] ?? null,
			heading: "h5"
		}, Strategy.Identifier))
	});
};
BuildStrategies.displayName = "BuildStrategies";
// Source/Component/Download/BuildPath.astro
createAstro("https://editor.land");
var $$BuildPath = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BuildPath;
	const { measures, profiles, strategies, note, profilesLabel, strategiesLabel } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="download-build">
	<div class="download-build__block">
		<h4 class="download-build__label">${profilesLabel}</h4>
		${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
		"measures": measures.measures,
		"label": measures.label,
		"caption": measures.caption,
		"class": "download-build__measured"
	})}
		${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
		"columns": profiles.columns,
		"corner": profiles.corner,
		"rows": profiles.rows,
		"caption": profiles.caption,
		"density": "dense",
		"class": "download-build__register"
	})}
	</div>

	<div class="download-build__block">
		<h4 class="download-build__label">${strategiesLabel}</h4>
		${renderComponent($$result, "BuildStrategies", BuildStrategies, {
		"strategies": strategies,
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "/Source/Component/Download/BuildStrategies.tsx",
		"client:component-export": "default"
	})}
		<p class="StrategySet__note">${note}</p>
	</div>
</div>`;
}, "/Source/Component/Download/BuildPath.astro", void 0);
// Source/Component/Download/Install.astro
createAstro("https://editor.land");
var $$Install = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Install;
	const { steps, platforms, action } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="download-install">
	<div class="download-install__steps">
		${steps.map((step) => renderTemplate`${renderComponent($$result, "RecordWell", $$RecordWell, {
		"label": step.label,
		"language": step.language,
		"lines": step.lines,
		"source": step.source,
		"class": "download-install__well"
	})}`)}
	</div>

	<div class="download-install__runs">
		${platforms.map((platform) => renderTemplate`<div class="download-install__run">
				<div class="download-install__identity">
					<p class="download-install__stamp">
						${renderComponent($$result, "StampText", StampText, { "Line": platform.name.toUpperCase() })}
					</p>
					<p class="download-install__state">
						${renderComponent($$result, "FieldRecordStatus", FieldRecordStatus, {
		"status": platform.state.status,
		"tone": platform.state.tone,
		"copy": platform.state.copy
	})}
					</p>
				</div>

				${platform.run ? renderTemplate`${renderComponent($$result, "RecordWell", $$RecordWell, {
		"label": platform.run.label,
		"language": platform.run.language,
		"lines": platform.run.lines,
		"class": "download-install__command"
	})}` : renderTemplate`<p class="download-install__absence">
						<span class="download-install__absence-mark" aria-hidden="true"><span class="MarkRelation"></span></span>
						${platform.absence}
					</p>`}
			</div>`)}
	</div>

	${renderComponent($$result, "ActionRail", $$ActionRail, { "space": "none" }, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"variant": "button",
		"label": action.label,
		"href": action.href
	})}
	` })}
</div>`;
}, "/Source/Component/Download/Install.astro", void 0);
// Source/Component/Download/PlatformMatrix.astro
createAstro("https://editor.land");
var $$PlatformMatrix = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PlatformMatrix;
	const { matrix, artifacts = [] } = Astro.props;
	const Measured = {
		label: "/MEASURED",
		measures: [{
			label: "ARTIFACTS",
			value: String(artifacts.length),
			unit: "PUBLISHED",
			provenance: artifacts.length === 0 ? `THE RELEASE MANIFEST CARRIES NONE (${ManifestSource})` : `THE RELEASE MANIFEST'S PUBLISHED TABLE (${ManifestSource})`,
			lead: true
		}, {
			label: "TARGETS",
			value: String(matrix.rows.length),
			unit: "PLATFORMS",
			provenance: "THE MATRIX BELOW, ONE ROW PER TARGET"
		}],
		caption: "TARGETS is counted from the rows under it, so the figure and the rows cannot disagree. ARTIFACTS is the release manifest's published table - the files a reader can download - never a count of targets."
	};
	return renderTemplate`${maybeRenderHead($$result)}<div class="download-matrix">
	${renderComponent($$result, "RecordInstrument", $$RecordInstrument, {
		"measures": Measured.measures,
		"label": Measured.label,
		"caption": Measured.caption,
		"class": "download-matrix__measured"
	})}
	${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
		"columns": matrix.columns,
		"corner": matrix.corner,
		"rows": matrix.rows,
		"caption": matrix.caption
	})}
</div>`;
}, "/Source/Component/Download/PlatformMatrix.astro", void 0);
// Source/Component/Download/PreviousReleases.astro
createAstro("https://editor.land");
var $$PreviousReleases = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PreviousReleases;
	const { releases, columns, status, empty, caption } = Astro.props;
	const Rows = releases.map((release) => ({
		label: release.version,
		cells: [
			release.published,
			release.platform,
			release.change
		]
	}));
	return renderTemplate`${renderComponent($$result, "Fold", $$Fold, {
		"Name": "RELEASES",
		"Count": releases.length,
		"Status": releases.length === 0 ? status : void 0,
		"Wide": true,
		"Empty": empty,
		"class": "download-releases"
	}, { "Body": ($$result) => renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, { "slot": "Body" }, { "default": ($$result) => renderTemplate`${releases.length === 0 ? renderTemplate`${maybeRenderHead($$result)}<p class="download-releases__sentence">${empty}</p>` : null}${renderComponent($$result, "RecordMatrix", $$RecordMatrix, {
		"columns": columns,
		"rows": Rows,
		"caption": caption,
		"class": "download-releases__matrix"
	})}
	` })}` })}`;
}, "/Source/Component/Download/PreviousReleases.astro", void 0);
// Source/Component/Download/Record.astro
createAstro("https://editor.land");
var $$Record = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Record;
	const { record, release } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<section id="release-manifest" class="download-record" aria-labelledby="release-manifest-heading">
	<div class="download-record__inner">
		<div class="download-record__head">
			<div class="download-record__marker">
				${renderComponent($$result, "FieldRecordIndex", $$FieldRecordIndex, {
		"index": record.index,
		"className": "download-record__index"
	})}
				${renderComponent($$result, "FieldRecordSeal", FieldRecordSeal, {
		"element": "Land",
		"size": "m"
	})}
			</div>

			<div class="download-record__opening">
				<p class="download-record__eyebrow">${record.eyebrow}</p>
				<h2 class="download-record__heading" id="release-manifest-heading">
					${record.heading}
				</h2>
			</div>

			<div class="download-record__head-grid">
				<div class="download-record__claim">
					<p class="download-record__channel">
						${renderComponent($$result, "RouteText", RouteText, { "Line": `/CHANNEL:${record.channel}` })}
					</p>
					<p class="download-record__state">
						${renderComponent($$result, "FieldRecordStatus", FieldRecordStatus, {
		"status": record.state.status,
		"tone": record.state.tone,
		"copy": record.state.copy
	})}
					</p>
					<p class="download-record__note">${record.note}</p>
				</div>

				${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"class": "download-record__ledger",
		"rows": release
	})}
			</div>
		</div>

		${renderSlot($$result, $$slots["default"])}

		<div class="download-record__colophon">
			<p class="download-record__footnote">${record.footnote}</p>
			<p class="download-record__source">${record.source}</p>
		</div>

		
		${Astro.slots.has("foot") ? renderTemplate`${renderSlot($$result, $$slots["foot"])}` : null}
	</div>
</section>`;
}, "/Source/Component/Download/Record.astro", void 0);
// Source/Component/Download/Region.astro
createAstro("https://editor.land");
var $$Region = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Region;
	const { region } = Astro.props;
	const HeadingId = `${region.id}-heading`;
	return renderTemplate`${maybeRenderHead($$result)}<section class="download-region"${addAttribute(region.id, "id")}${addAttribute(HeadingId, "aria-labelledby")}>
	<p class="download-region__kicker">${region.kicker}</p>
	<h3 class="download-region__heading"${addAttribute(HeadingId, "id")}>
		${region.heading}
	</h3>
	${region.standfirst ? renderTemplate`<p class="download-region__standfirst">${region.standfirst}</p>` : null}
	<div class="download-region__body">
		${renderSlot($$result, $$slots["default"])}
	</div>
	${region.footnote ? renderTemplate`<p class="download-region__footnote">${region.footnote}</p>` : null}
</section>`;
}, "/Source/Component/Download/Region.astro", void 0);
// Source/Component/Download/Requirements.astro
createAstro("https://editor.land");
var $$Requirements = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Requirements;
	const { panels, osLabel, operatingSystems, toolchain, toolchainLabel } = Astro.props;
	const [Minimum, Recommended] = panels;
	return renderTemplate`${maybeRenderHead($$result)}<div class="download-requirements">
	${Minimum && Recommended ? renderTemplate`<div class="download-requirements__compare">
			${renderComponent($$result, "RecordPair", $$RecordPair, {
		"class": "download-requirements__pair",
		"pair": {
			left: { label: Minimum.label },
			right: {
				label: Recommended.label,
				subject: true
			},
			caption: "The same three keys in both columns; only the figures differ.",
			heading: "h4"
		}
	}, {
		"left": ($$result) => renderTemplate`${renderComponent($$result, "RecordLedger", $$RecordLedger, {
			"slot": "left",
			"rows": Minimum.rows
		})}`,
		"right": ($$result) => renderTemplate`${renderComponent($$result, "RecordLedger", $$RecordLedger, {
			"slot": "right",
			"rows": Recommended.rows
		})}`
	})}
			
			${renderComponent($$result, "SourceLink", $$SourceLink, {
		"href": ModuleSource,
		"label": "SOURCE: Component/Download/Data.ts",
		"class": "download-requirements__source"
	})}
		</div>` : null}

	<div class="download-requirements__os">
		<h4 class="download-requirements__os-label">${osLabel}</h4>
		<ul class="download-requirements__os-list">
			${operatingSystems.map((operatingSystem) => renderTemplate`<li class="download-requirements__os-chip">
					<p class="download-requirements__os-name">
						${operatingSystem.name}
					</p>
					<p class="download-requirements__os-note">
						${operatingSystem.note}
					</p>
				</li>`)}
		</ul>
	</div>

	${renderComponent($$result, "jelly-card", "jelly-card", {
		"class": "download-requirements__group download-requirements__group--wide",
		"style": "--jelly-fill:var(--Card);--jelly-radius:0;--jelly-card-font-size:inherit;--jelly-card-padding-block:var(--space-group);--jelly-card-padding-inline:var(--space-group)"
	}, { "default": ($$result) => renderTemplate`
		<h4 class="download-requirements__platform">${toolchainLabel}</h4>
		${renderComponent($$result, "RecordLedger", $$RecordLedger, { "rows": toolchain })}
	` })}
</div>`;
}, "/Source/Component/Download/Requirements.astro", void 0);
// Source/Component/Download/Verify.astro
createAstro("https://editor.land");
var $$Verify = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Verify;
	const { rows, well } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="download-verify">
	${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": rows,
		"class": "download-verify__ledger"
	})}

	${renderComponent($$result, "RecordWell", $$RecordWell, {
		"label": well.label,
		"language": well.language,
		"lines": well.lines,
		"class": "download-verify__well"
	})}
</div>`;
}, "/Source/Component/Download/Verify.astro", void 0);
// Source/Component/Download/DynamicTransparency.tsx
/**
* DynamicTransparency - build transparency section showing SBOM,
* dependency tree, and build reproducibility information.
*
* Renders categorized items with copy-to-clipboard and expandable
* details. Content is driven by the Transparency interface.
*
* **What it costs, and when.** The section is the download page's closing
* disclosure: everything in it is below the manifest band, so nothing here is
* needed at first paint. Its only client work is four copy-to-clipboard
* buttons, and its `client:load` directive is the page's to change.
*
* Inside the island, two things are this file's: the icon import, ten named
* icons rather than a namespace import of the whole set, and the noise engine,
* which is gated on the section approaching the viewport rather than on mount.
* The gate is defensive rather than a saving - see the note on the effect, which
* records that the ref it reads is attached to no element, so the engine has
* never been fetched at all.
*
* The markup, the centred heading, the policy cards and the
* `Verify in source code` link are this file's content and are printed as
* `Content` hands them over.
*
* **The build tables are not this file's any more.** The island used to print
* a Build Variants table and four Deployment Strategies records - build-path
* facts under a telemetry heading. They moved to `/BUILD`
* (`Component/Download/BuildPath.astro` and `BuildStrategies.tsx`), which owns
* the profile register and the four commands, and this island kept its own
* subject: what a build emits and what it does not. The table's verification
* sentence travelled with it; the claim it used to make - "Every combination
* verified." over rows that recorded no run and no result - is not repeated
* here.
*/
var TransparencyIconRegistry = {
	Shield,
	Eye,
	EyeOff,
	Lock,
	Layers,
	Zap
};
var StatusColor = {
	Active: "bg-green-500",
	Disabled: "bg-green-500",
	Optional: "bg-yellow-500",
	Recommended: "bg-blue-500"
};
var StatusTone = {
	Active: "grpc",
	Disabled: "quiet",
	Optional: "ipc",
	Recommended: "accent"
};
var DynamicTransparency = ({ Content, ClassName }) => {
	const { Title, Subtitle, Policy, SourceURL } = Content;
	const SectionReference = useRef(null);
	useEffect(() => {
		const Section = SectionReference.current;
		if (!Section) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let Cancelled = false;
		/**
		* The engine is fetched when the section is about to be read, not when
		* the island hydrates.
		*
		* `Function/Noise/Staccato` is three chunks (`Staccato` 1.7 kB,
		* `Noise` 0.2 kB, `simplex-noise` 0.9 kB), and it writes CSS custom
		* properties from a global frame loop - so it is worth fetching late
		* and worth fetching only once. The root margin starts the fetch a
		* viewport early, so the drift is already running by the time the
		* section is on screen.
		*
		* **This effect never runs, and nothing here makes it run.**
		* `SectionReference` is attached to no element - the `<section>` below
		* carries no `ref` - so the guard returns on every mount. Wiring it is
		* one attribute, and it is deliberately absent: `Staccato` writes to
		* `document.documentElement` from its own `requestAnimationFrame` loop,
		* so turning it on would *add* a per-frame cost to `/Download` on a page
		* whose subject is removing one. The gate is kept because it is the only
		* version of this effect that is safe to wire.
		*/
		const ApplyNoise = async () => {
			const Engine = await (await import("./Staccato_CuNyZu2b.mjs")).default;
			if (Cancelled) return;
			Engine.SeedSelector(".TransparencyCard");
		};
		if (typeof IntersectionObserver === "undefined") {
			ApplyNoise();
			return;
		}
		const Observer = new IntersectionObserver((Entries) => {
			for (const Entry of Entries) {
				if (!Entry.isIntersecting) continue;
				Observer.disconnect();
				ApplyNoise();
			}
		}, { rootMargin: "100% 0px" });
		Observer.observe(Section);
		return () => {
			Cancelled = true;
			Observer.disconnect();
		};
	}, []);
	const GetIcon = (IconName) => {
		return TransparencyIconRegistry[IconName] || null;
	};
	/**
	* The sub-blocks' heading level, which follows the arm this island is in.
	*
	* On `/Download` the island is a REGION'S BODY: the record publishes the
	* page's `h2` (`Download/Record.astro`) and `Region` publishes the
	* `/TRANSPARENCY` `h3`, so a sub-block under it is an `h4` - three `h3`s
	* under an `h3` would read as three more regions.
	*
	* The `Title` arm above prints the island's own centred chapter head as an
	* `h2`, and a sub-block under that is an `h3`. The level belongs to the
	* placement, not to the caller, so it is decided here once rather than
	* repeated in the markup.
	*/
	const SubHeading = Title === void 0 ? "h4" : "h3";
	/**
	* A card's title, one level under the sub-block that owns it - `h5` in the
	* region arm, `h4` when the island prints its own chapter head.
	*
	* The element is a level, not a size: the ladder gives `h3`-`h6` the same S
	* step, and these titles carry `text-sm` of their own, so the card reads
	* exactly as it did. What changes is the outline - a card title is not a
	* sibling of the heading that introduces its set.
	*/
	const CardHeading = Title === void 0 ? "h5" : "h4";
	return /* @__PURE__ */ jsx("section", {
		id: "Transparency",
		...Title === void 0 ? {} : { "aria-label": "Build Transparency" },
		className: `w-full py-20 ${ClassName || ""}`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "container mx-auto px-4",
			children: [
				(Title || Subtitle) && /* @__PURE__ */ jsxs("div", {
					className: "StaccatoBreath mb-16 text-center",
					children: [Title && /* @__PURE__ */ jsx("h2", {
						className: "type-section mb-4",
						children: Title
					}), Subtitle && /* @__PURE__ */ jsx("div", {
						className: "text-muted-foreground mx-auto max-w-3xl text-lg opacity-70",
						children: /* @__PURE__ */ jsx(RichText, { Text: Subtitle })
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mb-16",
					children: [
						/* @__PURE__ */ jsx(SubHeading, {
							className: "text-foreground mb-2",
							children: "Telemetry Policy"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-muted-foreground mb-8",
							children: "Full disclosure on what Land collects - and what it does not."
						}),
						/* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
							children: Policy.map((Item) => {
								const Icon = GetIcon(Item.Icon);
								return /* @__PURE__ */ jsxs("div", {
									className: "TransparencyCard StaccatoCard StaccatoBorderShimmer flat bg-card flex flex-col space-y-4 p-6",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-start justify-between",
											children: [/* @__PURE__ */ jsx(CardHeading, {
												className: "text-card-foreground font-mono text-sm font-medium",
												children: Item.Title
											}), /* @__PURE__ */ jsxs("div", {
												className: "ml-4 flex items-center gap-3",
												children: [/* @__PURE__ */ jsxs(Badge, {
													tone: StatusTone[Item.Status] ?? "quiet",
													className: "StaccatoBadge",
													children: [
														Item.Status,
														" ",
														/* @__PURE__ */ jsx("span", {
															className: `StaccatoDot StaccatoRhythmDot flat h-2 w-2 ${StatusColor[Item.Status]}`,
															"aria-hidden": "true"
														})
													]
												}), Icon && /* @__PURE__ */ jsx("div", {
													className: "flat bg-secondary flex h-10 w-10 shrink-0 items-center justify-center",
													"aria-hidden": "true",
													children: /* @__PURE__ */ jsx(Icon, {
														className: "StaccatoIcon text-secondary-fg h-5 w-5",
														"aria-hidden": "true"
													})
												})]
											})]
										}),
										/* @__PURE__ */ jsx("div", {
											className: "StaccatoBreath text-card-foreground opacity-70",
											children: /* @__PURE__ */ jsx(RichText, { Text: Item.Description })
										}),
										Item.Detail && /* @__PURE__ */ jsx("div", {
											className: "text-card-foreground opacity-50",
											children: /* @__PURE__ */ jsx(RichText, {
												Text: Item.Detail,
												Terms: true
											})
										})
									]
								}, Item.Identifier);
							})
						})
					]
				}),
				SourceURL && /* @__PURE__ */ jsx("div", {
					className: "text-center",
					children: /* @__PURE__ */ jsxs("a", {
						href: SourceURL,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-foreground inline-flex items-center underline underline-offset-4 opacity-70 hover:opacity-100",
						children: ["Verify in source code", /* @__PURE__ */ jsx("span", {
							className: "InlineSeparator",
							children: /* @__PURE__ */ jsx(Code, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						})]
					})
				})
			]
		})
	});
};
// Source/pages/Download.astro
var Download_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Download,
	file: () => $$file,
	url: () => $$url
});
var $$Download = createComponent(($$result, $$props, $$slots) => {
	LoadServerNamespace("download");
	const T = GetI18n();
	const RegionCopy = Regions(T);
	const MetaTitle = T("meta.downloads.title", { defaultValue: "Download Code Editor Land | Source Builds and Public Release Prep" });
	const MetaDescription = T("meta.downloads.description", { defaultValue: "Code Editor Land source builds target macOS, Windows, and Linux. Public installers, signing, and verification artifacts are still being prepared." });
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "DownloadMasthead", $$DownloadMasthead, {
			"title": T("download:page.title", { defaultValue: "Download Land" }),
			"sentence": T("download:status.sentence", { defaultValue: "Nothing here is downloadable yet. Land builds from source on macOS, Windows and Linux; public installers, signing and verification artifacts are still in preparation." }),
			"marks": Marks,
			"life": SurfaceLives.DOWNLOAD.term,
			"lifeNote": SurfaceLives.DOWNLOAD.source,
			"action": {
				label: "BUILD FROM SOURCE",
				href: "#release-install"
			},
			"reference": {
				label: "DOC/BUILD-PIPELINE",
				href: "/Doc/build-pipeline"
			},
			"kicker": "LAND / FIELD RECORD / DISTRIBUTION"
		})}

	${renderComponent($$result, "PageShell", $$PageShell, {
			"index": "# AUDIT_04",
			"label": "THE RELEASE MANIFEST"
		}, { "default": ($$result) => renderTemplate`
		${renderComponent($$result, "Record", $$Record, {
			"record": Manifest(T),
			"release": ReleaseFacts(T)
		}, {
			"default": ($$result) => renderTemplate`${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Platforms }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "PlatformMatrix", $$PlatformMatrix, {
				"matrix": PlatformTable(T),
				"artifacts": Published
			})}
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Ladder }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "RecordCompare", $$RecordCompare, { "compare": Ladder() })}
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Evidence }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "Split", $$Split, {
				"ratio": "5/7",
				"threshold": "page"
			}, {
				"leading": ($$result) => renderTemplate`${renderComponent($$result, "RecordPlate", $$RecordPlate, {
					"slot": "leading",
					"plate": ReleasePlate
				})}`,
				"trailing": ($$result) => renderTemplate`${renderComponent($$result, "RecordPlateSet", $$RecordPlateSet, {
					"slot": "trailing",
					"set": ReleasePlateSet
				})}`
			})}
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Requirements }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "Requirements", $$Requirements, {
				"panels": Requirements(T),
				"osLabel": T("download:systemRequirements.supportedOS", { defaultValue: "Supported Operating Systems" }),
				"operatingSystems": OperatingSystems(T),
				"toolchain": Toolchain,
				"toolchainLabel": T("download:requirements.toolchain", { defaultValue: "BUILD TOOLCHAIN (SOURCE)" })
			})}
				${renderComponent($$result, "RecordAside", $$RecordAside, { "aside": SourceAssumptions })}
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Build }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "BuildPath", $$BuildPath, {
				"measures": BuildMeasures(),
				"profiles": BuildProfiles(T),
				"strategies": BuildStrategies$1,
				"note": BuildPathNote,
				"profilesLabel": T("download:build.profiles", { defaultValue: "Build Profiles" }),
				"strategiesLabel": T("download:build.strategies", { defaultValue: "Deployment Strategies" })
			})}
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Install }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "Install", $$Install, {
				"steps": BuildSteps(T),
				"platforms": Platforms(T),
				"action": InstallAction
			})}
				${maybeRenderHead($$result)}<div class="download-region__apparatus">
					${renderComponent($$result, "RecordTranscript", $$RecordTranscript, { "transcript": BuildSession })}
				</div>
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Verify }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "Verify", $$Verify, {
				"rows": Verification(T),
				"well": VerificationWell
			})}
				<div class="download-region__apparatus">
					${renderComponent($$result, "RecordStamp", $$RecordStamp, { "stamp": ReleaseStamp })}
				</div>
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Transparency }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "DynamicTransparency", DynamicTransparency, {
				"Content": Transparency(),
				"ClassName": "download-transparency",
				"client:load": true,
				"client:component-hydration": "load",
				"client:component-path": "/Source/Component/Download/DynamicTransparency.tsx",
				"client:component-export": "DynamicTransparency"
			})}
			` })}

			${renderComponent($$result, "Region", $$Region, { "region": RegionCopy.Previous }, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "PreviousReleases", $$PreviousReleases, {
				"releases": PreviousReleases,
				"columns": ReleaseColumns,
				"status": T("download:previousReleases.state", { defaultValue: "RECORD: EMPTY" }),
				"empty": T("download:previousReleases.description", { defaultValue: "No public releases yet. Older versions will appear here once public releases ship." }),
				"caption": ReleaseCaption
			})}
			` })}

			
		`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "BandFoot", $$BandFoot, {
				"slot": "foot",
				"index": "03",
				"part": "/THE EDITION",
				"see": [
					{
						route: "/STATUS",
						href: "/Status",
						reason: "the same edition read as a board: every record's state, in the vocabulary"
					},
					{
						route: "/DOC",
						href: "/Doc",
						reason: "the manual for building from source, which is what this edition offers today"
					},
					{
						route: "/CONTENTS",
						href: "/Contents",
						reason: "the index: where this record sits in the document, and what else is in it"
					}
				],
				"figure": {
					value: String(Published.length),
					unit: "ARTIFACTS"
				},
				"source": "SOURCE/CONTENT/ARTIFACT/MANIFEST.TS"
			})}`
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
}, "/Source/pages/Download.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Download.astro";
var $$url = "/Download";
// \0virtual:astro:page:Source/pages/Download@_@astro
var page = () => Download_exports;
export { page };

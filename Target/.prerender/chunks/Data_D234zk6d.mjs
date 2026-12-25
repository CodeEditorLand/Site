import { E as CopyCopy, T as useCopyReceipt } from "./Base_CTcmA8IC.mjs";
import { n as Latest, t as ArtifactStateOf } from "./Manifest_fLOeze-U.mjs";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import * as lucide from "lucide-react";
// Source/Component/UI/RichText.tsx
var TermDictionary = /* @__PURE__ */ new Map([
	["Mountain", "Architecture"],
	["Cocoon", "Architecture"],
	["Wind", "Architecture"],
	["Sky", "Architecture"],
	["Air", "Architecture"],
	["Echo", "Architecture"],
	["Vine", "Architecture"],
	["Common", "Architecture"],
	["Rest", "Architecture"],
	["Mist", "Architecture"],
	["Grove", "Architecture"],
	["Worker", "Architecture"],
	["Sidecar", "Architecture"],
	["ExtensionHostCocoon", "Feature"],
	["MistNative", "Feature"],
	["AirIntegration", "Feature"],
	["Telemetry", "Telemetry"],
	["MetricsCollection", "Telemetry"],
	["DistributedTracing", "Telemetry"],
	["CrashReport", "Telemetry"],
	["TelemetryService", "Telemetry"],
	["TelemetryMock", "Telemetry"],
	["gRPC", "Protocol"],
	["OTEL", "Protocol"],
	["OpenTelemetry", "Protocol"],
	["WebSocket", "Protocol"],
	["WASM", "Protocol"],
	["Rhai", "Protocol"],
	["Rust", "Tool"],
	["Tauri", "Tool"],
	["Effect-TS", "Tool"],
	["Cargo", "Tool"],
	["OXC", "Tool"],
	["SWC", "Tool"],
	["Electron", "Tool"],
	["TypeScript", "Tool"],
	["Astro", "Tool"],
	["Vite", "Tool"],
	["React", "Tool"],
	["Tailwind", "Tool"],
	["Node.js", "Tool"],
	["Biome", "Tool"],
	["Cloudflare", "Tool"],
	["Auth0", "Tool"],
	["pnpm", "Tool"],
	["esbuild", "Tool"],
	["CC0", "License"],
	["PGP", "License"],
	["NLnet", "License"],
	["NGI0", "License"]
]);
var CategoryStyle = {
	Architecture: "border-[var(--SpineIPC)] text-[color:var(--SpineIPCFore)]",
	Telemetry: "border-[var(--ExtensionTauri)] text-[color:var(--ExtensionTauriFore)]",
	Protocol: "border-[var(--SpineWASM)] text-[color:var(--SpineWASMFore)]",
	Feature: "border-[var(--SpineTCP)] text-[color:var(--SpineTCPFore)]",
	License: "border-[var(--SpinegRPC)] text-[color:var(--SpinegRPCFore)]",
	Tool: "border-[var(--ExtensionReact)] text-[color:var(--SpineIPCFore)]"
};
var CategoryBadgeStyle = {
	Architecture: "border-[var(--SpineIPC)] text-[color:var(--SpineIPCFore)]",
	Telemetry: "border-[var(--ExtensionTauri)] text-[color:var(--ExtensionTauriFore)]",
	Protocol: "border-[var(--SpineWASM)] text-[color:var(--SpineWASMFore)]",
	Feature: "border-[var(--SpineTCP)] text-[color:var(--SpineTCPFore)]",
	License: "border-[var(--SpinegRPC)] text-[color:var(--SpinegRPCFore)]",
	Tool: "border-[var(--ExtensionReact)] text-[color:var(--SpineIPCFore)]"
};
var CategoryFill = {
	Architecture: "var(--SpineIPCMute)",
	Telemetry: "var(--ExtensionTauriMute)",
	Protocol: "var(--SpineWASMMute)",
	Feature: "var(--SpineTCPMute)",
	License: "var(--SpinegRPCMute)",
	Tool: "var(--ExtensionReactMute)"
};
var CategoryLabel = {
	Architecture: "Architecture element",
	Telemetry: "Telemetry feature",
	Protocol: "Protocol",
	Feature: "Compile feature flag",
	License: "License / Security",
	Tool: "Build tool / Framework"
};
var TermLogo = {
	Rust: "/Image/Rust.svg",
	Tauri: "/Image/Tauri.svg",
	"Effect-TS": "/Image/EffectTS.svg",
	Cargo: "/Image/Cargo.svg",
	TypeScript: "/Image/TypeScript.svg",
	Astro: "/Image/Astro.svg",
	Vite: "/Image/Vite.svg",
	React: "/Image/React.svg",
	Tailwind: "/Image/Tailwind.svg",
	"Node.js": "/Image/NodeJS.svg",
	WASM: "/Image/WASM.svg",
	gRPC: "/Image/gRPC.svg",
	Biome: "/Image/Biome.svg",
	CC0: "/Image/CC0.svg",
	NLnet: "/Image/NLnet.svg",
	Cloudflare: "/Image/Cloudflare.svg",
	Auth0: "/Image/Auth0.svg",
	OXC: "/Image/OXC.svg",
	SWC: "/Image/SWC.svg",
	Electron: "/Image/Electron.svg",
	Rhai: "/Image/Rhai.svg",
	Telemetry: "/Image/OpenTelemetry.svg",
	OpenTelemetry: "/Image/OpenTelemetry.svg",
	OTEL: "/Image/OpenTelemetry.svg",
	pnpm: "/Image/pnpm.svg",
	esbuild: "/Image/esbuild.svg"
};
var BuildTermPattern = () => new RegExp(`\\b(${[...TermDictionary.keys()].join("|")})\\b`, "g");
var ParseInline = (Text, ShowTerms) => {
	const Segments = [];
	const Parts = Text.split(/(`[^`]+`|\*[^*]+\*)/g);
	for (const Part of Parts) {
		if (Part.startsWith("`") && Part.endsWith("`") && Part.length > 2) {
			Segments.push({
				Kind: "Code",
				Value: Part.slice(1, -1)
			});
			continue;
		}
		if (Part.startsWith("*") && Part.endsWith("*") && Part.length > 2) {
			Segments.push({
				Kind: "Em",
				Value: Part.slice(1, -1)
			});
			continue;
		}
		if (ShowTerms) {
			const Pattern = BuildTermPattern();
			let LastIndex = 0;
			let Match;
			while ((Match = Pattern.exec(Part)) !== null) {
				const TermName = Match[1];
				if (!TermName) continue;
				if (Match.index > LastIndex) Segments.push({
					Kind: "Text",
					Value: Part.slice(LastIndex, Match.index)
				});
				const Category = TermDictionary.get(TermName);
				Segments.push({
					Kind: "Term",
					Value: TermName,
					Category
				});
				LastIndex = Match.index + TermName.length;
			}
			if (LastIndex < Part.length) Segments.push({
				Kind: "Text",
				Value: Part.slice(LastIndex)
			});
		} else if (Part.length > 0) Segments.push({
			Kind: "Text",
			Value: Part
		});
	}
	return Segments;
};
/**
* The inline copy chip, on the site's one clipboard contract.
*
* ─── WHAT THIS USED TO BE ──────────────────────────────────────────────────
* It wrote the clipboard inside a `try` and set `Copied` inside the `try`; the
* `catch` was empty. A browser that refused the write - no permission, an
* insecure context, a policy - therefore produced a button that did nothing and
* said nothing, and a reader pressed it again. That is the same false-silence
* the well's control had before `WireWells` grew a refusal arm.
*
* ─── WHAT IT IS NOW ────────────────────────────────────────────────────────
* `useCopyReceipt` decides the state and `CopyCopy` supplies the words, so the
* chip, the well's receipt and the matrix's export report a refusal the same
* way: `denied` for a permission that will not come back this session, `error`
* for a write that might clear, `empty` for no payload. A chip has no room for
* the meta cell, so the reason rides the accessible name and `title` - and
* `aria-invalid` marks the refusal for the motion layer, exactly as the well's
* control does.
*
* The mark keeps its box: the icon swaps, nothing reflows, and the chip does
* not disappear under the pointer that pressed it.
*/
var CopyInlineButton = ({ Code }) => {
	const Payload = useCallback(() => ({
		Text: Code,
		Meta: ""
	}), [Code]);
	const { State, Copy } = useCopyReceipt(Payload);
	const Words = CopyCopy[State];
	const Refused = State === "denied" || State === "error" || State === "empty";
	/** At rest the chip says what it does; a state says what happened. */
	const Label = State === "idle" ? "Copy to clipboard" : Words.Label;
	const Title = State === "idle" || !Words.Meta ? Label : `${Label}: ${Words.Meta}`;
	return /* @__PURE__ */ jsx("button", {
		type: "button",
		onClick: Refused ? void 0 : Copy,
		"data-state": State,
		"aria-invalid": Refused ? true : void 0,
		"aria-label": Title,
		title: Title,
		className: "RichTextCopyButton flat ml-1 inline-flex h-[1.1em] w-[1.1em] shrink-0 items-center justify-center opacity-50 transition-opacity hover:opacity-100 focus-visible:ring-1 focus-visible:ring-[var(--Ring)] focus-visible:outline-hidden",
		children: State === "copied" ? /* @__PURE__ */ jsx(lucide.Check, {
			className: "h-[0.65em] w-[0.65em] text-green-600",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ jsx(lucide.Copy, {
			className: "h-[0.65em] w-[0.65em]",
			"aria-hidden": "true"
		})
	});
};
var SegmentNode = ({ Segment }) => {
	switch (Segment.Kind) {
		case "Code": return /* @__PURE__ */ jsxs("span", {
			className: "inline-flex items-baseline",
			children: [/* @__PURE__ */ jsx("code", {
				className: "flat bg-[color-mix(in_srgb,currentColor_10%,transparent)] px-1.5 py-0.5 font-mono",
				children: Segment.Value
			}), /* @__PURE__ */ jsx(CopyInlineButton, { Code: Segment.Value })]
		});
		case "Em": return /* @__PURE__ */ jsx("em", {
			className: "font-medium not-italic",
			children: Segment.Value
		});
		case "Term": {
			const Logo = TermLogo[Segment.Value];
			const Style = CategoryBadgeStyle[Segment.Category];
			const Fill = CategoryFill[Segment.Category];
			return /* @__PURE__ */ jsxs("jelly-badge", {
				shape: "square",
				className: Style,
				title: `${CategoryLabel[Segment.Category]}: ${Segment.Value}`,
				"aria-label": `${CategoryLabel[Segment.Category]} ${Segment.Value}`,
				style: {
					"--jelly-fill": Fill,
					"--jelly-label": "currentColor",
					"--jelly-badge-radius": "0px",
					"--jelly-badge-font-size": "0.78em"
				},
				children: [Segment.Value, Logo && /* @__PURE__ */ jsxs(Fragment$1, { children: [" ", /* @__PURE__ */ jsx("img", {
					src: Logo,
					alt: "",
					width: 12,
					height: 12,
					className: "inline-block align-middle opacity-60",
					"aria-hidden": "true"
				})] })]
			});
		}
		default: return /* @__PURE__ */ jsx(Fragment$1, { children: Segment.Value });
	}
};
var CommandPrefixes = [
	"cargo ",
	"bash ",
	"./",
	"sh ",
	"pnpm ",
	"npm run ",
	"npm ",
	"git "
];
var IsCommandString = (Text) => CommandPrefixes.some((Prefix) => Text.trimStart().startsWith(Prefix));
var InlineSegments = ({ Text, ShowTerms }) => /* @__PURE__ */ jsx(Fragment$1, { children: ParseInline(Text, ShowTerms).map((Segment, Index) => /* @__PURE__ */ jsx(SegmentNode, { Segment }, Index)) });
var LineNode = ({ Line, ShowTerms }) => {
	const Trimmed = Line.trimStart();
	const EnableMatch = Trimmed.match(/^(enable with:\s*)(cargo\s+[^.]+?)(\.\s*(.+))?$/i);
	if (EnableMatch) {
		const Command = (EnableMatch[2] ?? "").trim();
		const Remainder = EnableMatch[4]?.trim();
		return /* @__PURE__ */ jsxs(Fragment$1, { children: [
			/* @__PURE__ */ jsx("span", {
				className: "text-[color-mix(in_srgb,var(--MuteForeground)_80%,transparent)]",
				children: EnableMatch[1]
			}),
			/* @__PURE__ */ jsxs("span", {
				className: "inline-flex items-baseline",
				children: [/* @__PURE__ */ jsx("code", {
					className: "flat bg-[color-mix(in_srgb,currentColor_10%,transparent)] px-1.5 py-0.5 font-mono",
					children: Command
				}), /* @__PURE__ */ jsx(CopyInlineButton, { Code: Command })]
			}),
			Remainder && /* @__PURE__ */ jsxs(Fragment$1, { children: [".", /* @__PURE__ */ jsx("span", {
				className: "ml-1",
				children: /* @__PURE__ */ jsx(InlineSegments, {
					Text: Remainder,
					ShowTerms
				})
			})] })
		] });
	}
	const SubFeaturesMatch = Trimmed.match(/^(sub-features?:\s*)(.+)$/i);
	if (SubFeaturesMatch) {
		const Items = (SubFeaturesMatch[2] ?? "").split(/,\s*/).map((Item) => Item.trim().replace(/\.$/, "")).filter(Boolean);
		return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("span", {
			className: "text-[color-mix(in_srgb,var(--MuteForeground)_80%,transparent)]",
			children: SubFeaturesMatch[1]
		}), Items.map((Item, Index) => /* @__PURE__ */ jsxs("span", {
			className: "inline-flex items-center",
			children: [Index > 0 && /* @__PURE__ */ jsx("span", {
				className: "text-muted-foreground mx-1",
				children: ","
			}), ShowTerms && TermDictionary.has(Item) ? /* @__PURE__ */ jsx("span", {
				className: `flat inline-flex items-center border px-1.5 py-0.5 align-middle font-mono leading-normal font-medium ${CategoryStyle[TermDictionary.get(Item)]}`,
				title: `${CategoryLabel[TermDictionary.get(Item)]}: ${Item}`,
				children: Item
			}) : /* @__PURE__ */ jsx("em", {
				className: "font-medium not-italic",
				children: Item
			})]
		}, Item))] });
	}
	const DefaultFeaturesMatch = Trimmed.match(/^(default features?:\s*)(.+?)(\.\s*(.+))?$/i);
	if (DefaultFeaturesMatch) {
		const Items = (DefaultFeaturesMatch[2] ?? "").split(/,\s*/).map((Item) => Item.trim()).filter(Boolean);
		const Remainder = DefaultFeaturesMatch[4]?.trim();
		return /* @__PURE__ */ jsxs(Fragment$1, { children: [
			/* @__PURE__ */ jsx("span", {
				className: "text-[color-mix(in_srgb,var(--MuteForeground)_80%,transparent)]",
				children: DefaultFeaturesMatch[1]
			}),
			Items.map((Item, Index) => /* @__PURE__ */ jsxs("span", {
				className: "inline-flex items-center",
				children: [Index > 0 && /* @__PURE__ */ jsx("span", {
					className: "text-muted-foreground mx-1",
					children: ","
				}), ShowTerms && TermDictionary.has(Item) ? /* @__PURE__ */ jsx("span", {
					className: `flat inline-flex items-center border px-1.5 py-0.5 align-middle font-mono leading-normal font-medium ${CategoryStyle[TermDictionary.get(Item)]}`,
					title: `${CategoryLabel[TermDictionary.get(Item)]}: ${Item}`,
					children: Item
				}) : /* @__PURE__ */ jsx("code", {
					className: "flat bg-[color-mix(in_srgb,currentColor_10%,transparent)] px-1.5 py-0.5 font-mono",
					children: Item
				})]
			}, Item)),
			Remainder && /* @__PURE__ */ jsx("span", {
				className: "ml-1",
				children: /* @__PURE__ */ jsx(InlineSegments, {
					Text: Remainder,
					ShowTerms
				})
			})
		] });
	}
	if (IsCommandString(Trimmed)) return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-baseline",
		children: [/* @__PURE__ */ jsx("code", {
			className: "flat bg-[color-mix(in_srgb,currentColor_10%,transparent)] px-1.5 py-0.5 font-mono",
			children: Trimmed
		}), /* @__PURE__ */ jsx(CopyInlineButton, { Code: Trimmed })]
	});
	return /* @__PURE__ */ jsx(InlineSegments, {
		Text: Line,
		ShowTerms
	});
};
/**
* Read the current --StaccatoRaw value from the CSS custom property.
* Returns 0 when Staccato hasn't started yet (SSR / before first tick).
*
* Read at the rate the noise commits, not at the rate the typewriter frames.
*
* `getComputedStyle` on the document element resolves the whole cascade for the
* root, and a four-second reveal runs ~240 frames for a number that changes twice
* a second - 240 cascade resolutions to read 8 values. The noise layer commits on a
* 500 ms cadence (`Function/Noise/Staccato.ts`), so the value is cached for exactly
* that long: the reveal sees every state the noise actually has, and costs one read
* per commit instead of one per frame. On a page with no noise layer the property
* is the `0` its stylesheet declares (`Component/_Noise.scss`), and one read
* establishes that for the rest of the reveal.
*/
var NOISE_READ_INTERVAL = 500;
var CachedNoiseRaw = 0;
var NoiseReadAt = -1e400;
var ReadStaccatoRaw = (Now) => {
	if (typeof document === "undefined") return 0;
	if (Now - NoiseReadAt < NOISE_READ_INTERVAL) return CachedNoiseRaw;
	NoiseReadAt = Now;
	CachedNoiseRaw = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--StaccatoRaw")) || 0;
	return CachedNoiseRaw;
};
/**
* Lerp a value toward a target by factor α (0-1).
* At α = 0.12, a step of ~0.3ms toward target gives organic character timing.
*/
var Lerp = (Current, Target, Alpha) => Current + (Target - Current) * Alpha;
var RichText = ({ Text, Terms = false, ClassName }) => {
	const [Revealed, SetRevealed] = useState(Text.length);
	const [IsAnimating, SetIsAnimating] = useState(false);
	const PreviousText = useRef(Text);
	const ContainerRef = useRef(null);
	const AnimRef = useRef(0);
	/** Lerped character delay in ms - starts at 20ms, noise modulates it. */
	const LerpedDelay = useRef(20);
	const LastTime = useRef(performance.now());
	useEffect(() => {
		if (Text === PreviousText.current) return;
		if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			PreviousText.current = Text;
			SetRevealed(Text.length);
			return;
		}
		if (ContainerRef.current) {
			const Rect = ContainerRef.current.getBoundingClientRect();
			if (Rect.width > 0) {
				ContainerRef.current.style.minWidth = `${Rect.width}px`;
				ContainerRef.current.style.minHeight = `${Rect.height}px`;
				ContainerRef.current.style.display = "inline-block";
			}
		}
		PreviousText.current = Text;
		LerpedDelay.current = 20;
		LastTime.current = performance.now();
		cancelAnimationFrame(AnimRef.current);
		SetIsAnimating(true);
		SetRevealed(0);
		let CharCount = 0;
		const Step = (Now) => {
			const TargetDelay = 18 + (ReadStaccatoRaw(Now) + 1) * .5 * 18;
			LerpedDelay.current = Lerp(LerpedDelay.current, TargetDelay, .12);
			if (Now - LastTime.current >= LerpedDelay.current) {
				CharCount++;
				SetRevealed(CharCount);
				LastTime.current = Now;
				if (CharCount >= Text.length) {
					SetIsAnimating(false);
					if (ContainerRef.current) {
						ContainerRef.current.style.minWidth = "";
						ContainerRef.current.style.minHeight = "";
						ContainerRef.current.style.display = "";
					}
					return;
				}
			}
			AnimRef.current = requestAnimationFrame(Step);
		};
		AnimRef.current = requestAnimationFrame(Step);
		return () => cancelAnimationFrame(AnimRef.current);
	}, [Text]);
	const DisplayText = IsAnimating ? Text.slice(0, Revealed) : Text;
	const Paragraphs = DisplayText.split("\n\n").filter(Boolean);
	const RenderParagraph = (Paragraph, ParagraphIndex, IsLast) => {
		const Lines = Paragraph.split("\n");
		return /* @__PURE__ */ jsx("span", {
			className: "block",
			children: Lines.map((Line, LineIndex) => {
				const IsLastLine = IsLast && LineIndex === Lines.length - 1;
				return /* @__PURE__ */ jsxs("span", { children: [
					LineIndex > 0 && /* @__PURE__ */ jsx("br", {}),
					/* @__PURE__ */ jsx(LineNode, {
						Line,
						ShowTerms: Terms
					}),
					IsAnimating && IsLastLine && /* @__PURE__ */ jsx("span", {
						className: "StaccatoCursor",
						"aria-hidden": "true"
					})
				] }, LineIndex);
			})
		}, ParagraphIndex);
	};
	if (Paragraphs.length <= 1) return /* @__PURE__ */ jsx("span", {
		ref: ContainerRef,
		className: ClassName,
		children: RenderParagraph(DisplayText, 0, true)
	});
	return /* @__PURE__ */ jsx("span", {
		ref: ContainerRef,
		className: `block space-y-3 ${ClassName ?? ""}`,
		children: Paragraphs.map((Paragraph, Index) => RenderParagraph(Paragraph, Index, Index === Paragraphs.length - 1))
	});
};
// Source/Component/Download/Data.ts
var Marks = [
	{
		label: "Telemetry Feature Gated",
		variant: "mint",
		fill: "SpinegRPCMute",
		ink: "SpinegRPCFore",
		dot: "SpinegRPC"
	},
	{
		label: "CC0 Licensed",
		variant: "mint",
		fill: "SpinegRPCMute",
		ink: "SpinegRPCFore"
	},
	{
		label: "Signing Planned",
		variant: "platinum",
		fill: "Mute",
		ink: "MuteForeground"
	},
	{
		label: "Native Rust",
		variant: "azure",
		fill: "SpineIPCMute",
		ink: "SpineIPCFore",
		glyph: {
			src: "/Image/Rust.svg",
			alt: ""
		}
	},
	{
		label: "Tauri",
		variant: "amber",
		fill: "ExtensionTauriMute",
		ink: "ExtensionTauriFore",
		glyph: {
			src: "/Image/Tauri.svg",
			alt: ""
		}
	},
	{
		label: "Effect-TS",
		variant: "platinum",
		fill: "ExtensionEffectTypeScriptMute",
		ink: "ExtensionEffectTypeScriptFore",
		glyph: {
			src: "/Image/EffectTS.svg",
			alt: ""
		}
	},
	{
		label: "macOS + Windows + Linux Targets",
		variant: "platinum",
		fill: "Mute",
		ink: "MuteForeground"
	},
	{
		label: "Unmodified Extensions",
		variant: "platinum",
		fill: "Mute",
		ink: "MuteForeground"
	}
];
function Manifest(T) {
	return {
		index: "RELEASE_01",
		eyebrow: T("download:manifest.title", { defaultValue: "Release Manifest" }),
		heading: T("download:manifest.headline", { defaultValue: "RELEASE_01 lists three platforms and publishes no artifact." }),
		channel: "PUBLIC",
		state: {
			copy: T("download:state.noArtifacts", { defaultValue: "STATUS: NO PUBLIC ARTIFACTS" }),
			status: "unavailable",
			tone: "ink"
		},
		note: T("download:state.noArtifactsNote", { defaultValue: "Source builds are active for all three platforms. No installer, checksum or signature has been published yet, so building from source is the only way to run Land right now." }),
		footnote: T("download:manifest.footnote", { defaultValue: "The manifest carries a release index, a channel and a per-platform status. It carries no published version, no release date, no release commit and no artifact size - those fields print UNAVAILABLE until a public installer publishes them." }),
		source: T("download:status.footnote", { defaultValue: "Source build: the two-step build in the Land repository's Documentation/GitHub/Building.md. Installer, availability, signing and checksum status is read from the release manifest at Content/Artifact/Manifest.ts, whose published table is empty." })
	};
}
/**
* The release's own facts, printed once in the record's head.
*
* These are the fields that belong to the release and not to any one of its
* three targets: when it shipped, which version and build it is, the commit it
* was cut at, and the licence it ships under. A field with no published value
* prints §7's `UNAVAILABLE`, never a dash and never a blank cell - the reader has
* to be able to tell "not published" from "not thought of" - and each row carries
* a note naming where its value was read, because this ledger is the audit's
* scope and a scope that does not say where it came from is a claim about itself.
*
* ─── THE FOUR FACTS THAT PRINT SOMEWHERE ELSE ─────────────────────────────
* The card that asked for a scope ledger named six fields: channel, commit,
* version, target, signature and checksum. All six are on the page; only two are
* release-level facts that print nowhere else, and the ledger takes those:
*
*   CHANNEL     the record's route line, `/CHANNEL:PUBLIC`, under the claim -
*               a second copy in this ledger would be the repetition the
*               composition exists to remove.
*   TARGET      the matrix's three rows, and the instrument's `TARGETS` figure
*               directly above them; a count here would be the same fact twice.
*   SIGNATURE   the matrix's per-target column, because signing material is
*               issued per artifact and one release-level word would flatten
*               three states into one.
*   CHECKSUM    the same column, for the same reason.
*
* So the ledger carries what is true of the release as a whole, and the matrix
* carries what is true of each artifact. That is the one-fact-one-print rule the
* record's head already applies to the channel, and it is why `COMMIT` is the
* row this slice adds: it is the one release-level field the tree had no place
* for.
*/
function ReleaseFacts(T) {
	const Unavailable = T("download:state.unavailable", { defaultValue: "UNAVAILABLE" });
	return [
		{
			key: "RELEASED:",
			value: Unavailable,
			note: "no public release date is recorded"
		},
		{
			key: "VERSION:",
			value: Unavailable,
			note: "no public release version is recorded"
		},
		{
			key: "BUILD:",
			value: Unavailable,
			note: "no public release build is recorded"
		},
		{
			key: "COMMIT:",
			value: Unavailable,
			note: "no release commit is recorded"
		},
		{
			key: "LICENSE:",
			value: "CC0",
			note: "the site's own licence record"
		}
	];
}
/**
* The per-platform facts the release manifest does not carry: what the target
* builds for, the OS it runs on, and the floor or package formats it needs.
*
* One table, because two surfaces print it: the matrix's `ARCH` and
* `REQUIREMENTS` cells read the compact form, and the supported-OS strip in
* `/REQUIREMENTS` reads the long one. Two tables would be two places for a
* platform's floor to drift, and a matrix cell that said `10.15+` beside a chip
* that said `11+` would be the page contradicting itself in one scroll.
*/
var TargetFacts = {
	macOS: {
		arch: "AARCH64 / X86_64",
		os: "macOS 10.15+",
		floor: "10.15+"
	},
	Windows: {
		arch: "X86_64",
		os: "Windows 10+",
		floor: "10+"
	},
	Linux: {
		arch: "X86_64",
		os: "Ubuntu / Debian (deb) / Fedora (rpm)",
		floor: "DEB / RPM / APPIMAGE"
	}
};
/**
* The three platforms, in the order the manifest lists them.
*
* Every value is the record's own. The identity comes from `TargetFacts` -
* `AARCH64 / X86_64` for macOS, `X86_64` for the other two, and each target's
* floor - and the five artifact fields come from `ArtifactStateOf`, which reads
* the release manifest. Today that prints `PREPARING` for every installer,
* `UNAVAILABLE` for availability, `IN PREPARATION` for every signature, and §7's
* `UNAVAILABLE` for a checksum and a size that have not been published; the day
* the manifest carries a row, the same five fields print its own values.
*
* `size` is an artifact field and it is a field, not a footnote: the
* document prints `SIZE` on every platform beside the checksum, and a field the
* page only mentions in prose reads as a field nobody thought of. It prints
* `UNAVAILABLE` like the checksum, because neither value exists until an
* installer does.
*
* The status division is the record's own: the platform whose source build the
* document walks through is `SOURCE ACTIVE` at the specimen tone, and the other
* two are `PREPARING` at the quiet tone and print in muted ink. The specimen
* tone is a 6px square beside the word, never a hue: the page's green is spent
* on the seal, and a status value that wore it would leave the accent with
* nothing to authenticate.
*
* `run` is the command `Documentation/GitHub/Building.md` documents for that
* platform under "Running the Application"; `absence` is the `↳` line for the
* platform the document does not document a run command for. One or the other,
* never both - the asymmetry is a fact about the document, and the page prints
* it rather than inventing a path.
*/
function Platforms(T) {
	/**
	* One target: its identity from `TargetFacts`, its five artifact fields from
	* the release manifest, its status line from the caller.
	*
	* The artifact fields are never typed here. `ArtifactStateOf` reads the
	* published table, so the day an installer exists this function prints its
	* digest, size and signature without being touched - and today it prints the
	* words the page has always printed, because the table is empty.
	*/
	const Target = (name, state, extra) => ({
		name,
		arch: TargetFacts[name].arch,
		requirement: TargetFacts[name].floor,
		...ArtifactStateOf(name),
		state,
		...extra?.run ? { run: extra.run } : {},
		...extra?.absence ? { absence: extra.absence } : {}
	});
	return [
		Target("macOS", {
			copy: T("download:state.active", { defaultValue: "STATUS: SOURCE ACTIVE" }),
			status: "active",
			tone: "specimen"
		}, { run: {
			label: "RUN",
			language: "sh",
			lines: ["open Element/Mountain/Target/debug/bundle/macos/Mountain.app"],
			source: "Documentation/GitHub/Building.md - Running the Application"
		} }),
		Target("Windows", {
			copy: T("download:state.preparing", { defaultValue: "STATUS: RELEASE PREPARATION" }),
			status: "preparing",
			tone: "quiet"
		}, { absence: "No run command is documented for Windows yet." }),
		Target("Linux", {
			copy: T("download:state.preparing", { defaultValue: "STATUS: RELEASE PREPARATION" }),
			status: "preparing",
			tone: "quiet"
		}, { run: {
			label: "RUN",
			language: "sh",
			lines: ["./Element/Mountain/Target/debug/Mountain"],
			source: "Documentation/GitHub/Building.md - Running the Application"
		} })
	];
}
/**
* The platform matrix's columns: the architecture, then the four artifact fields
* a public release fills in.
*
* `RecordMatrix` prints its row labels in an unlabelled first column - a row
* header, not a column of data - so the platform is the row's key and the first
* column is `ARCH`. Naming that column `TARGET` would put the word over the
* architecture values and leave the platform names under a blank header: the
* table would say `TARGET: AARCH64 / X86_64` about a row it had already labelled
* `〈MACOS〉`.
*
* `ARCH` leads because it is the only cell that differs between the three
* targets today; the artifact columns are the states the release will publish,
* and they print `PREPARING` / `UNAVAILABLE` / `IN PREPARATION` /
* `UNAVAILABLE` / `UNAVAILABLE` on every row - which is itself the finding the
* three platform cards hid.
*
* ─── THE TWO COLUMNS THIS SLICE ADDS ──────────────────────────────────────
* `AVAILABILITY` answers the question the artifact columns cannot: is there a
* file a reader can download? It is read from `Content/Artifact/Manifest.ts`,
* so it is the same table that fills the digest and the size - a published row
* turns the cell to `PUBLISHED` and the four fields beside it in one edit.
*
* `REQUIREMENTS` puts each target's OS floor or package formats on its own row,
* so a reader comparing targets does not have to scroll to `/REQUIREMENTS` and
* match a chip back to a row. The long form stays in that region's strip; the
* cell is the compact floor, read from the one per-platform table in this file.
*
* The inks say which columns are context and which are the artifact: `ARCH` and
* `REQUIREMENTS` are the target's circumstances and print in the muted ink; the
* five artifact columns print in the page's own ink, because they are what the
* comparison is about.
*/
var PlatformColumns = [
	{
		label: "ARCH",
		ink: "MuteForeground"
	},
	{ label: "INSTALLER" },
	{ label: "AVAILABILITY" },
	{ label: "SIGNATURE" },
	{ label: "CHECKSUM" },
	{ label: "SIZE" },
	{
		label: "REQUIREMENTS",
		ink: "MuteForeground"
	}
];
/** The matrix, resolved: three rows under the columns, with provenance. */
function PlatformTable(T) {
	return {
		columns: PlatformColumns,
		corner: "PLATFORM",
		rows: Platforms(T).map((platform) => ({
			label: `〈${platform.name.toUpperCase()}〉`,
			cells: [
				platform.arch,
				platform.installer,
				platform.availability,
				platform.signature,
				platform.checksum,
				platform.size,
				platform.requirement
			]
		})),
		caption: T("download:platform.matrix.caption", { defaultValue: "ARCH and REQUIREMENTS are this page's target facts - what each target builds for and what it needs. INSTALLER, AVAILABILITY, SIGNATURE, CHECKSUM and SIZE are the release manifest's artifact fields; UNAVAILABLE means no public value has been published." })
	};
}
/**
* The source build, as the two steps the document names.
*
* `Documentation/GitHub/Building.md` calls the build "a two-step linear flow",
* and the wells are split where the document splits it: Step 1 compiles the
* VS Code source in the submodule, Step 2 builds the Land application. The lines
* are the document's own, in its order, including the trailing annotation on the
* `cd` line - the well prints it and strips it from the copy payload.
*
* This is the one action that exists today, so it is the record's install
* region rather than a button: there is nothing to download, and a reader who
* wants to run Land has to run these.
*/
function BuildSteps(T) {
	return [{
		label: T("download:install.step.one", { defaultValue: "STEP 01 / COMPILE VS CODE SOURCE" }),
		language: "sh",
		lines: [
			"cd Dependency/Microsoft/Dependency/Editor",
			"nvm use 24",
			"export NODE_ENV=development",
			"git fetch --all",
			"git reset --hard Parent/main",
			"git clean -dfx",
			"npm install",
			"npm run compile",
			"npm run compile-extensions-build"
		],
		source: "Documentation/GitHub/Building.md - Step 1",
		note: "git reset --hard Parent/main discards local changes in the submodule and git clean -dfx removes its built files, as the document writes the step."
	}, {
		label: T("download:install.step.two", { defaultValue: "STEP 02 / BUILD LAND APPLICATION" }),
		language: "sh",
		lines: [
			"cd Land # back to repository root",
			"export Trace=all Record=1 Disable=false",
			"./Maintain/Debug/Build.sh --profile debug-electron-bundled"
		],
		source: "Documentation/GitHub/Building.md - Step 2"
	}];
}
/** One profile row: the name and the three facts the script gives it. */
var Profile = (label, cells) => ({
	label,
	cells
});
/** One tier row: it names the run beneath it and carries no values. */
var ProfileTier = (label) => ({
	label,
	section: true
});
/**
* The build-profile register, as `Maintain/Profile.sh` declares it.
*
* The three tier rows are the matrix's `section` arm, so the register prints
* `DEBUG PROFILES`, `RELEASE PROFILES` and `BUNDLER PROFILES` as runs rather
* than repeating a tier word on every row. A blank cell is a fact the profile
* does not carry - the release and bundler entries declare no coverage - and it
* prints as nothing rather than as `UNAVAILABLE`, because the script did not
* say "unknown", it said nothing.
*/
var BuildProfileRows = [
	ProfileTier("DEBUG PROFILES"),
	Profile("debug", [
		"Browser",
		"70-80%",
		"Default debug build"
	]),
	Profile("debug-mountain", [
		"Mountain",
		"80-90%",
		"Recommended for daily development"
	]),
	Profile("debug-electron", [
		"Electron",
		"95%+",
		"Full feature set"
	]),
	Profile("debug-electron-compiled", [
		"Electron",
		"95%+",
		"Single binary, embedded resources, debug symbols"
	]),
	Profile("debug-mountain-compiled", [
		"Mountain",
		"80-90%",
		"Single binary, embedded resources, debug symbols"
	]),
	ProfileTier("RELEASE PROFILES"),
	Profile("production", [
		"Mountain",
		"",
		"Optimized release; the default Release.sh profile"
	]),
	Profile("release", [
		"Mountain",
		"",
		"Full release with packaging and signing"
	]),
	Profile("web-browser", [
		"Browser",
		"",
		"Web deployment, no Tauri"
	]),
	ProfileTier("BUNDLER PROFILES"),
	Profile("bundler-preparation", [
		"-",
		"",
		"Prepare for the SWC/OXC bundler"
	]),
	Profile("swc-bundle", [
		"-",
		"",
		"SWC bundler for fast compilation"
	]),
	Profile("oxc-bundle", [
		"-",
		"",
		"OXC bundler for the next toolchain"
	])
];
/**
* The register's figures, each with the source it came from.
*
* `PROFILES` is counted from the rows under it, so the figure and the table
* cannot disagree. `PERMUTATIONS` is not counted from anything: it is the build
* manifest's declared figure, and the caption says so - a number the register
* printed as its own count would be a measurement this page never took. The
* figure was the island's `MATRIX PERMUTATION` fact before the build tables
* moved, and it survives here rather than being dropped with the table.
*/
function BuildMeasures() {
	return {
		label: "/MEASURED",
		measures: [{
			label: "PROFILES",
			value: String(BuildProfileRows.filter((Row) => !Row.section).length),
			unit: "NAMED",
			provenance: "THE REGISTER BELOW, ONE ROW PER PROFILE",
			lead: true
		}, {
			label: "PERMUTATIONS",
			value: String(16),
			unit: "DECLARED",
			provenance: "THE BUILD MANIFEST'S DECLARED FIGURE, NOT COUNTED FROM THESE ROWS"
		}],
		caption: "PROFILES is counted from the rows under it. PERMUTATIONS is the build manifest's declaration - the repository records no run that backs the number."
	};
}
function BuildProfiles(T) {
	return {
		columns: [
			{ label: "WORKBENCH" },
			{ label: "COVERAGE" },
			{
				label: "PURPOSE",
				ink: "MuteForeground"
			}
		],
		corner: "PROFILE",
		rows: BuildProfileRows,
		caption: T("download:build.register.caption", { defaultValue: "The profiles Maintain/Profile.sh names, with the workbench and coverage its own list prints. A blank coverage cell is a fact the profile does not declare. Maintain/Debug/Build.sh --help lists the fifteen debug profiles that script accepts; this register is the declared set, not the script's full switch." })
	};
}
/**
* The four ways the repository documents running Land, in the order a reader
* moves through them: the dev server, a debug build, a release build, and the
* browser deployment.
*
* These were the `/TRANSPARENCY` island's deployment cards. They are the build
* path, not a telemetry disclosure, so they moved here with their commands
* corrected against the scripts: `Building.md` Step 2 documents
* `sh Maintain/Release.sh --profile production`, and each script's header
* documents `sh`, not `bash`. The Debug card's "3 Profiles" was the switch's
* three workbenches; the register above is the set the project declares, and
* the card now counts it.
*/
var BuildStrategies = [
	{
		Identifier: "dev-hot-reload",
		Name: "Development",
		Description: "Change a file, see it instantly. Hot-reload in Tauri with the Sky dev server. No manual rebuilds needed.",
		Icon: "Zap",
		Command: "sh Maintain/Dev-Mountain.sh",
		Feature: [
			"Hot Reload",
			"Instant Preview",
			"Development Server",
			"No Bundling"
		]
	},
	{
		Identifier: "debug-build",
		Name: "Debug Build",
		Description: "Full debug symbols for stepping through code. The register above lists the debug profiles; debug-mountain is the one the profile script recommends.",
		Icon: "Code",
		Command: "./Maintain/Debug/Build.sh --profile debug-mountain",
		Feature: [
			"Debug Symbols",
			"15 Profiles",
			"Source Maps",
			"File Watch"
		]
	},
	{
		Identifier: "production-release",
		Name: "Release Build",
		Description: "Optimized release packaging path. Public signing and verification artifacts are still being prepared.",
		Icon: "Server",
		Command: "sh Maintain/Release.sh --profile production",
		Feature: [
			"Optimized",
			"Signing Planned",
			"Clean Build",
			"Packaged"
		]
	},
	{
		Identifier: "web-only",
		Name: "Web Deployment",
		Description: "Run Land in the browser without installing anything. No native shell needed.",
		Icon: "Layers",
		Command: "sh Maintain/Release.sh --profile web-browser",
		Feature: [
			"No Install",
			"Browser Only",
			"Web Deploy",
			"esbuild Bundled"
		]
	}
];
/**
* The build path's one qualifier, under the four records.
*
* Verbatim from the island's own `StrategySet__note`, which is the sentence the
* set has always printed: what the commands assume is a property of the set,
* and a note repeated under every record would be the same fact printed four
* times.
*/
var BuildPathNote = "Each command is the repository's own build script, named by the path its source line prints; the paths are relative to the repository root.";
/**
* The verification record: what the first installer will publish, and how it
* will be checked.
*
* The six rows are the `Verification()` table the download composition carries.
* Three of them are artifact facts and are read from the release manifest
* (`Content/Artifact/Manifest.ts`): the digest, the signature and the key it was
* issued under. While the table is empty they answer "Available at first public
* release" - the honest state today, and a better answer than an empty cell
* because it says when the value will exist - and the day a row publishes they
* print that row's own values with the file they came from under them. The other
* three rows are the release's policy sentences and do not derive from anything.
*
* The check itself is a template, not a command: the artifact's name is not
* known until it is published, so the well prints the two checks with
* `<artifact>` standing in for it. The page says so in the region's footnote
* rather than letting a reader paste a placeholder into a shell and wonder.
*/
function Verification(T) {
	/** §7's word for a check field whose artifact has not published yet. */
	const Pending = "Available at first public release";
	/** The newest published artifact, or nothing while the table is empty. */
	const Artifact = Latest;
	/**
	* Where a published row's three values were read, printed under each of
	* them: the file, the target it installs on, and the source it came from.
	* Absent while nothing is published - a provenance line for a value that
	* does not exist would be a citation of nothing.
	*/
	const Recorded = Artifact === void 0 ? void 0 : `${Artifact.name} (${Artifact.platform} ${Artifact.arch}) - ${Artifact.source}`;
	return [
		{
			key: "SHA-256:",
			value: Artifact?.checksum ?? Pending,
			note: Recorded
		},
		{
			key: "PGP SIGNATURE:",
			value: Artifact?.signature ?? Pending,
			note: Recorded
		},
		{
			key: "SIGNING KEY ID:",
			value: Artifact?.keyID ?? Pending,
			note: Recorded
		},
		{
			key: "PUBLISHED WITH:",
			value: T("download:verification.description", { defaultValue: "Release downloads will publish checksum and signature material when public installers are available." })
		},
		{
			key: "INSTRUCTIONS:",
			value: "Verification instructions will be published beside the installer, checksum, and signature artifacts."
		},
		{
			key: "INTEGRITY CHECK:",
			value: Pending,
			note: "Air contains checksum and integrity code. Public release verification material will be published with the installers."
		}
	];
}
/** The check a published artifact will be held to, as a template well. */
var VerificationWell = {
	label: "VERIFICATION / WHEN PUBLISHED",
	language: "sh",
	lines: ["shasum -a 256 <artifact>", "gpg --verify <artifact>.sig <artifact>"],
	note: "<artifact> stands for the published file's name; no artifact has published one yet.",
	source: "Documentation/GitHub/Building.md - the two checks a published artifact is held to"
};
/**
* The release ladder: one axis from source to signed artifact, and the state of
* each position on it.
*
* The page could already say what is true in each platform column (the matrix)
* and what each target needs (the pair). What it could not say is the thing a
* sceptic actually asks first: *how far has this got?* Five positions answer it,
* and three of them are not reached - which is the honest answer, and the one a
* blank column would hide.
*
* `SOURCE` and `BUILD` carry no state because they are reached; the three
* artifacts carry `unavailable` because they do not exist yet. The rail prints
* both kinds as positions, so a reader sees the line rather than a gap.
*/
function Ladder() {
	return {
		label: "/POSITION",
		from: "SOURCE ONLY",
		to: "SIGNED ARTIFACT",
		stops: [
			{
				label: "SOURCE",
				value: "PUBLISHED",
				note: "The repository is public and the tree is readable today."
			},
			{
				label: "BUILD",
				value: "DOCUMENTED",
				note: "The two steps in /INSTALL produce a running application from a checkout; the build is documented, not verified by this page."
			},
			{
				label: "INSTALLER",
				value: "NOT PUBLISHED",
				state: "unavailable"
			},
			{
				label: "CHECKSUM",
				value: "NOT PUBLISHED",
				state: "unavailable"
			},
			{
				label: "SIGNATURE",
				value: "NOT PUBLISHED",
				state: "unavailable"
			}
		],
		caption: "Two of the five positions are reached today. The three that are not print the state vocabulary's word rather than a blank, because an artifact that does not exist yet still has a place on this line - and the place is what tells a reader how far the release has come.",
		empty: "No position is recorded on this axis. The rail would print the release's path from source to signed artifact; it is empty because the release record it reads is not in this build."
	};
}
/**
* The folded aside under the requirements: what a source build assumes.
*
* The requirements region prints what the machine needs; this says what the
* *build* assumes and does not check - the toolchain the scripts expect, the
* network they need, and the two facts nobody records (a disk figure and an
* offline path). The last two print `UNAVAILABLE`, because a blank cell would
* read as "no assumption" and there is one.
*/
var SourceAssumptions = {
	index: "ASIDE_01",
	label: "WHAT A SOURCE BUILD ASSUMES",
	line: "The two steps in /INSTALL assume a machine that can already build a browser-sized TypeScript tree.",
	rows: [
		{
			key: "NODE:",
			value: "24, selected with nvm. The first step pins the major version."
		},
		{
			key: "TOOLCHAIN:",
			value: "The application's own Rust toolchain, as /REQUIREMENTS lists it."
		},
		{
			key: "NETWORK:",
			value: "Required. Both npm install and the extension build fetch."
		},
		{
			key: "DISK:",
			value: "UNAVAILABLE - no figure is recorded for a full source build."
		},
		{
			key: "OFFLINE:",
			value: "UNAVAILABLE - there is no offline build path today."
		}
	],
	source: "Documentation/GitHub/Building.md"
};
/**
* The record's one action.
*
* There is nowhere to download from, so the action goes where the source builds
* are: the Land repository's releases page, which is the same destination the
* baseline's macOS card offered. It is the only ink-filled control on the page,
* and it sits at the end of `/INSTALL` because that is the region that has just
* told the reader how to build.
*/
var InstallAction = {
	label: "VIEW SOURCE BUILDS",
	href: "https://github.com/CodeEditorLand/Land/releases"
};
/**
* This module on the site's public repository, as a destination a reader can
* open.
*
* The transparency body is written in this file, and its caption used to name
* the file inside a sentence and hand the reader a copy chip: a path a public
* page cannot open, offered as though it were a command. The same fact is a
* link here - the repository, the branch the site builds from, and the file the
* table's rows are declared in - so a caption's source line has somewhere to go.
*/
var ModuleSource = "https://github.com/CodeEditorLand/Site/blob/Current/Source/Component/Download/Data.ts";
/**
* The disclosure section's body: six telemetry policy items and the source URL.
*
* `Title` and `Subtitle` are deliberately absent. They are the region's heading
* and standfirst now (`Regions().Transparency`), so the island renders its body
* without a second `h2` and the record keeps the page's only one. Every string
* below is the copy the page has always carried - unchanged, including the
* inline code terms the island's `RichText` turns into chips.
*
* ─── THE BUILD TABLES ARE NOT THIS SECTION'S ──────────────────────────────
* The island used to carry nine named build profiles, the declared permutation
* figure and four deployment strategies. They were build-path facts under a
* telemetry heading, so they moved to `/BUILD` with their commands corrected
* against the scripts (`BuildProfiles` and `BuildStrategies` above). The
* disclosure keeps its own subject - what the build does and does not emit -
* and `/BUILD` keeps the register of how it is built.
*/
function Transparency() {
	return {
		Policy: [
			{
				Identifier: "no-telemetry-default",
				Title: "Compile-gated by default.",
				Description: "Telemetry and tracing code lives behind `cfg(feature)` gates. In a standard build those paths are not compiled in - no collection, no emission, no runtime cost.",
				Icon: "EyeOff",
				Status: "Disabled",
				Detail: "Telemetry feature paths are excluded from the default build profile."
			},
			{
				Identifier: "no-crash-reporter",
				Title: "No Microsoft endpoint dependency.",
				Description: "Land is built on the Code-OSS source, which is MIT-licensed, with Microsoft service dependencies removed or replaced. The crash reporter, update service, and marketplace endpoints are all replaced with Land-owned wiring or left unconnected.",
				Icon: "Shield",
				Status: "Disabled",
				Detail: "MIT-licensed Code-OSS source with Land-owned service wiring."
			},
			{
				Identifier: "no-phone-home",
				Title: "Three separate systems, three separate controls.",
				Description: "Website analytics, account authentication, and editor telemetry are independent systems. Each is controlled by its own feature flag or environment configuration - none of the three implies the others are active.",
				Icon: "Lock",
				Status: "Disabled"
			},
			{
				Identifier: "zero-cost-noop",
				Title: "Disabled feature paths stay out of the runtime.",
				Description: "Rust `cfg(feature)` gates eliminate disabled code paths at compile time, not just at runtime. A published build profile is a verifiable record of exactly which features were included.",
				Icon: "Zap",
				Status: "Active",
				Detail: "Rust cfg(feature) gates eliminate dead code at compile time."
			},
			{
				Identifier: "opt-in-otel",
				Title: "Need traces? Opt in. Your infrastructure only.",
				Description: "OpenTelemetry tracing is available in source and activates only when a deployment explicitly enables it with a named feature flag and a configured endpoint. Trace data goes to your infrastructure.",
				Icon: "Eye",
				Status: "Optional",
				Detail: "cargo build --features Telemetry\nSub-features: MetricsCollection, DistributedTracing."
			},
			{
				Identifier: "effect-ts-local",
				Title: "Extension host timing stays in the process.",
				Description: "Cocoon has internal timing and service diagnostics for extension-host work. Unless a transport is configured, that data is local process instrumentation rather than an external product-analytics claim.",
				Icon: "Layers",
				Status: "Active",
				Detail: "Effect-TS TelemetryService with TelemetryMock layer for zero-overhead testing."
			}
		],
		SourceURL: "https://github.com/CodeEditorLand/Land"
	};
}
function Requirements(T) {
	return [{
		label: T("download:systemRequirements.minimum", { defaultValue: "Minimum Requirements" }),
		recommended: false,
		rows: [
			{
				key: "PROCESSOR:",
				value: "64-bit processor (x86_64 or Apple Silicon)"
			},
			{
				key: "MEMORY:",
				value: "4 GB RAM"
			},
			{
				key: "DISK:",
				value: "500 MB"
			}
		]
	}, {
		label: T("download:systemRequirements.recommended", { defaultValue: "Recommended for the Best Experience" }),
		recommended: true,
		rows: [
			{
				key: "PROCESSOR:",
				value: "Multi-core 64-bit processor (x86_64 or Apple Silicon)"
			},
			{
				key: "MEMORY:",
				value: "8 GB RAM"
			},
			{
				key: "DISK:",
				value: "1 GB SSD"
			}
		]
	}];
}
/**
* The supported-OS strip: one chip per platform, carrying the OS floor the
* platform needs and, under it, the architectures and installer formats it
* ships.
*
* The values are the per-platform cards' own, stated once each instead of in
* three repeating ledgers. The installer phrases are the locale keys
* (`card.platform.*`), not new copy.
*/
function OperatingSystems(T) {
	/** The one separator a compact string may use. */
	const Quad = " ";
	/** One chip: the OS name and the architectures, from the one target table. */
	const Chip = (name, description) => ({
		name: TargetFacts[name].os,
		note: [TargetFacts[name].arch, description].join(Quad)
	});
	return [
		Chip("macOS", T("download:card.platform.macos.universalBadge", { defaultValue: "Universal Binary: Apple Silicon and Intel" })),
		Chip("Windows", T("download:card.platform.windows.description", { defaultValue: "64-bit (x64)" })),
		Chip("Linux", T("download:card.platform.linux.description", { defaultValue: "DEB, RPM, AppImage" }))
	];
}
/**
* The toolchain a source build needs, from the Prerequisites section of the
* Land repository's `Documentation/GitHub/Building.md`. This is not a runtime
* requirement - it is what the reader has to install before the commands in the
* record can run.
*/
var Toolchain = [
	{
		key: "RUST:",
		value: "1.95.0+",
		note: "Workspace MSRV for all Rust elements"
	},
	{
		key: "NODE.JS:",
		value: "24",
		note: "Pinned 24.22.1 in Dependency/Microsoft/Dependency/Editor/.nvmrc"
	},
	{
		key: "PNPM:",
		value: "npm install -g pnpm"
	},
	{
		key: "GIT:",
		value: "Git with LFS support"
	},
	{
		key: "PROTOBUF:",
		value: "optional",
		note: "Only if modifying .proto files"
	}
];
var PreviousReleases = [];
var ReleaseColumns = [
	{ label: "PUBLISHED" },
	{ label: "PLATFORM" },
	{ label: "CHANGE" }
];
/** The caption the empty matrix prints: the shape of the record to come. */
var ReleaseCaption = "One row per release, newest first: the date it published, the platform it shipped for, and what changed.";
function Regions(T) {
	return {
		Ladder: {
			id: "release-ladder",
			kicker: T("download:ladder.kicker", { defaultValue: "/POSITION" }),
			heading: T("download:ladder.heading", { defaultValue: "How far along the line from source to signed artifact." }),
			standfirst: T("download:ladder.standfirst", { defaultValue: "One axis, five positions, and the state of each. A matrix compares what is true in each column; this line answers a different question - which of these things exists today." }),
			footnote: T("download:ladder.footnote", { defaultValue: "The order is the release's, not the page's: source, a build from it, an installer, its checksum, its signature. Positions that are not reached print the state vocabulary's word rather than a blank, so the rail says how far the release has come without claiming it has arrived." })
		},
		Platforms: {
			id: "release-platforms",
			kicker: T("download:platforms.kicker", { defaultValue: "/PLATFORMS" }),
			heading: T("download:platforms.heading", { defaultValue: "What each platform's artifact state is today." }),
			standfirst: T("download:platforms.standfirst", { defaultValue: "The release manifest's own fields, one row per target. The artifact columns are the ones a public release fills in; the architecture column is the one that differs today." })
		},
		Evidence: {
			id: "release-evidence",
			kicker: T("download:evidence.kicker", { defaultValue: "/EVIDENCE" }),
			heading: T("download:evidence.heading", { defaultValue: "What the release has a picture of, and what it does not." }),
			standfirst: T("download:evidence.standfirst", { defaultValue: "One verified capture, printed at plate scale, beside the three screens the manual documents in full and the capture the build carries for each: none." }),
			footnote: T("download:evidence.footnote", { defaultValue: "A plate is not a screenshot. The one capture in the build is a texture study of the Land element's material, and it is printed as evidence of the material rather than of the interface; the set beside it says the same thing cell by cell." })
		},
		Requirements: {
			id: "release-requirements",
			kicker: T("download:requirements.kicker", { defaultValue: "/REQUIREMENTS" }),
			heading: T("download:requirements.heading", { defaultValue: "What each platform needs before it builds." }),
			standfirst: T("download:systemRequirements.subtitle", { defaultValue: "The floor each platform needs before a source build runs, and the figure the project recommends above it." }),
			footnote: T("download:requirements.footnote", { defaultValue: "Minimum requirements, with the recommended figure in the panel beside it. The processor notes read as a pair: at the minimum your code runs at native CPU speed; at the recommended your work spans every monitor." })
		},
		Build: {
			id: "release-build",
			kicker: T("download:build.kicker", { defaultValue: "/BUILD" }),
			heading: T("download:build.heading", { defaultValue: "Three questions decide which build to run." }),
			standfirst: T("download:build.standfirst", { defaultValue: "Which workbench, which packaging, which tier: the register answers the first, the four commands answer the rest, and the install region below walks through the one build the building document names step by step. The workbench column is the runtime distinction: Mountain is the native path - a Rust host and the system WebView, no Electron main process and no bundled Chromium - while Browser runs the workbench in a plain web context and Electron is the compatibility layout Sky still builds." }),
			footnote: T("download:build.footnote", { defaultValue: "The register is Maintain/Profile.sh's declared set, with the workbench and coverage its own list prints. The commands are Documentation/GitHub/Building.md's Step 2 and the scripts' own headers; none is invented here, and none replaces the debug-electron-bundled build the install region walks through." })
		},
		Install: {
			id: "release-install",
			kicker: T("download:install.kicker", { defaultValue: "/INSTALL" }),
			heading: T("download:install.heading", { defaultValue: "The source build is the only install path today." }),
			standfirst: T("download:install.standfirst", { defaultValue: "Two steps in the Land repository, then one command to run the app. Every line is copied from the repository's own building document." }),
			footnote: T("download:install.footnote", { defaultValue: "Commands are quoted from the Land repository's Documentation/GitHub/Building.md: Step 1, Step 2, and Running the Application. The well prints each line as the document writes it and copies it without the shell prompt or the trailing annotation." })
		},
		Verify: {
			id: "release-verify",
			kicker: T("download:verify.kicker", { defaultValue: "/VERIFY" }),
			heading: T("download:verification.title", { defaultValue: "Verification Will Ship With Public Releases." }),
			standfirst: T("download:verify.standfirst", { defaultValue: "There is no artifact to check yet. These are the fields the first installer will publish, and the check that will apply to it." }),
			footnote: T("download:verify.footnote", { defaultValue: "The check is the standard one for the artifacts this record promises: the digest the installer publishes, and the PGP signature the masthead marks as planned. On Linux, sha256sum prints the same digest as shasum -a 256." })
		},
		Transparency: {
			id: "release-transparency",
			kicker: T("download:transparency.kicker", { defaultValue: "/TRANSPARENCY" }),
			heading: T("download:transparency.title", { defaultValue: "Telemetry Is Compile-Gated in Land." }),
			standfirst: T("download:transparency.subtitle", { defaultValue: "Telemetry and tracing are behind named Rust feature gates in the native layer. Nothing is emitted by default. The profile a build runs decides which paths are compiled in, and /BUILD prints the register of profiles." })
		},
		Previous: {
			id: "release-previous",
			kicker: T("download:previousReleases.kicker", { defaultValue: "/PREVIOUS RELEASES" }),
			heading: T("download:previousReleases.heading", { defaultValue: "There is nothing to go back to yet." })
		}
	};
}
export { Transparency as C, RichText as E, Toolchain as S, VerificationWell as T, ReleaseCaption as _, BuildSteps as a, Requirements as b, Ladder as c, ModuleSource as d, OperatingSystems as f, Regions as g, PreviousReleases as h, BuildProfiles as i, Manifest as l, Platforms as m, BuildPathNote as n, BuildStrategies as o, PlatformTable as p, BuildProfileRows as r, InstallAction as s, BuildMeasures as t, Marks as u, ReleaseColumns as v, Verification as w, SourceAssumptions as x, ReleaseFacts as y };

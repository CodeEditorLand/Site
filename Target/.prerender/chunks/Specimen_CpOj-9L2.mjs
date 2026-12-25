import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { E as addAttribute, S as maybeRenderHead, d as renderComponent, p as Fragment$2, v as renderSlot, x as renderTemplate } from "./jsx-runtime_CQiAXOzX.mjs";
import { t as createComponent } from "./astro-component_BXpPpveo.mjs";
import "./Map_DYLn4aYu.mjs";
import { t as getCollection } from "./_astro_content_CQ-Aco_9.mjs";
import { i as $$DownloadMasthead, n as BadgeGroup, r as BadgeTones, t as Badge } from "./Badge_CigXWUwD.mjs";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import React$1, { createElement, useCallback, useEffect, useRef, useState } from "react";
import { $ as $$Register, A as CommandInput, At as RegisterUnavailable, Ct as SlipLoading, D as Command, Dt as RegisterCount, F as DialogDescription, Ft as UseDoorReturn, G as $$Folio, H as $$EdgeTurn, Ht as Button, I as DialogHeader, It as UseSlipRoot, K as GetI18n, Kt as createAstro, L as DialogTitle, Lt as UseTriggerGuard, M as CommandList, Mt as Dismissals, N as Dialog, Nt as DoorContext, O as CommandEmpty, Ot as RegisterOf, P as DialogContent, Pt as UseDoorRef, R as DialogTrigger, St as SlipFoot, Tt as SlipRegister, U as $$EdgeLeaf, Ut as ButtonVariants, Vt as FrameSections, W as $$PrintRecord, Wt as cn, Z as $$RecordLedger, _t as DropdownMenuTrigger, at as StateOf, b as Lexicon, bt as SlipEmpty, ct as $$Mark, dt as DropdownMenuContent, f as Totals, ft as DropdownMenuItem, gt as DropdownMenuSubTrigger, ht as DropdownMenuSubContent, it as Row$1, j as CommandItem, jt as RegisterWindow, k as CommandGroup, lt as Header, mt as DropdownMenuSub, n as TagsOf, ot as Tone, pt as DropdownMenuSeparator, q as LoadServerNamespace, t as $$Base, ut as DropdownMenu, v as Facts$1, vt as Chord, wt as SlipNote, xt as SlipError } from "./Base_CTcmA8IC.mjs";
import { E as RichText, u as Marks } from "./Data_D234zk6d.mjs";
import { t as DynamicLabel } from "./DynamicLabel_DLgVdh_N.mjs";
import { r as MatrixCopy, t as $$RecordMatrix } from "./RecordMatrix_CDPgUMNY.mjs";
import { i as $$DocAppendix, n as $$DocCard, r as $$RecordEntry, t as $$DocIndex } from "./DocIndex_CI3j-4D-.mjs";
import { c as JellyCardFill, i as $$RecordAnatomy, s as $$Arrow, t as $$ElementCard } from "./ElementCard_k89y3aJy.mjs";
import { a as $$PlatformCard, c as FeatureCards, d as ElementOrder, f as Empty, h as ItemsOf, i as $$PlatformBand, l as FeatureEmpty, m as FiledOf, n as $$RoadmapBand, o as DynamicHeroSection, r as $$ReleaseCard, s as HeroBandFor, t as $$WorkingBand, u as ClaimsOf } from "./WorkingBand_D5aNddVm.mjs";
import { t as $$Onward } from "./Onward_wqAOgezN.mjs";
import { t as $$RecordBand } from "./RecordBand_DpTrlqeV.mjs";
import { t as $$Trail } from "./Trail_Chy8Ugl_.mjs";
import { t as $$ShellState } from "./ShellState_BmmPINHT.mjs";
import { t as $$ShellRow } from "./ShellRow_BWXxn-IG.mjs";
import * as RechartsPrimitive from "recharts";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { $ as Rows$4, $t as BuiltCount$8, A as BuiltCount$6, An as Observations$6, At as BuiltOf$1, B as Observations$3, Bt as BuiltCount, C as InGroup$5, Cn as CellCount$9, Ct as MatrixCell$2, D as ReasonCount$5, Dn as InGroup$9, Dt as Rows$2, E as Observations$2, En as Improvements$6, Et as ReasonCount$2, F as Groups$6, Ft as MatrixCell$1, G as BuiltOf$4, Gt as Groups, H as Rows$6, Ht as BuiltOf, I as Improvements$3, It as MatrixRegister$1, J as Groups$4, Jt as MatrixRegister, K as CellCount$4, Kt as InGroup, L as InGroup$6, Lt as ReasonCount$1, M as BuiltOf$6, Mn as Rows$9, Mt as Columns$1, N as CellCount$6, Nn as SpecimenCount$1, Nt as Groups$1, O as Rows$5, On as MatrixCell$9, Ot as Specimens$1, P as Columns$6, Pt as InGroup$1, Q as ReasonCount$4, Qt as Verdicts, R as MatrixCell$6, Rt as Rows$1, S as Improvements$2, Sn as BuiltOf$9, St as InGroup$2, T as MatrixRegister$5, Tn as Groups$9, Tt as Observations, U as Specimens$2, Ut as CellCount, V as ReasonCount$6, Vt as BuiltIn, W as BuiltCount$4, Wt as Columns, X as MatrixCell$4, Xt as Rows, Y as InGroup$4, Yt as ReasonCount, Z as MatrixRegister$4, _ as BuiltIn$3, _t as BuiltOf$2, a as CellCount$7, an as Groups$8, at as Columns$3, b as Columns$5, bn as BuiltCount$9, bt as Groups$2, c as Improvements$4, cn as LabCount, ct as InGroup$3, d as MatrixRegister$7, dn as MatrixRegister$8, dt as Observations$1, en as BuiltIn$6, f as Observations$4, fn as Observations$5, ft as ReasonCount$3, g as BuiltCount$5, gn as SpecimenCount, gt as BuiltIn$1, h as Specimens$3, hn as Rows$8, ht as BuiltCount$2, i as BuiltOf$7, in as DuplicateCount, it as CellCount$3, j as BuiltIn$4, jn as ReasonCount$9, jt as CellCount$1, kn as MatrixRegister$9, kt as BuiltCount$1, l as InGroup$7, ln as LiveCount, lt as MatrixCell$3, m as Rows$7, mn as ReasonCount$8, mt as Specimens, n as BuiltCount$7, nn as CellCount$8, nt as BuiltIn$2, o as Columns$7, on as Improvements$5, ot as Groups$3, p as ReasonCount$7, pn as OrphanCount, pt as Rows$3, q as Columns$4, qt as MatrixCell, r as BuiltIn$5, rn as Columns$8, rt as BuiltOf$3, s as Groups$7, sn as InGroup$8, st as Improvements$1, t as $$SurfaceShell, tn as BuiltOf$8, tt as BuiltCount$3, u as MatrixCell$7, un as MatrixCell$8, ut as MatrixRegister$3, v as BuiltOf$5, vn as VerdictRegister, vt as CellCount$2, w as MatrixCell$5, wn as Columns$9, wt as MatrixRegister$2, x as Groups$5, xn as BuiltIn$7, xt as Improvements, y as CellCount$5, yn as Verdicts$1, yt as Columns$2, z as MatrixRegister$6 } from "./SurfaceShell_CJW_7i3e.mjs";
import { cva } from "class-variance-authority";
import { n as AvatarFallback, o as SkeletonMatrix, r as AvatarGroup, s as SkeletonRecord, t as Avatar } from "./Avatar_DFBjvRFk.mjs";
import { Slot } from "@radix-ui/react-slot";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { DayPicker } from "react-day-picker";
import useEmblaCarousel from "embla-carousel-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import * as lucide from "lucide-react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { i as CollapsibleTrigger, n as Collapsible, r as CollapsibleContent, t as $$DocLayout } from "./DocLayout_DByKbFxD.mjs";
import { Group, Panel, Separator as Separator$1 } from "react-resizable-panels";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { Toaster as Toaster$1, toast } from "sonner";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { t as Checkbox } from "./Checkbox_Trrplig6.mjs";
import { n as FieldChoice, r as FieldSet, t as Field } from "./Field_CuoEKEcP.mjs";
import { n as FormSummary, t as $$ContactWorkspace } from "./ContactWorkspace_DKiPN2_A.mjs";
import { t as Input } from "./Input_CA_m1syG.mjs";
import { OTPInput, OTPInputContext } from "input-otp";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import * as SliderPrimitive from "@radix-ui/react-slider";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { t as Label } from "./Label_i3s_HEWK.mjs";
import { i as SelectItem, n as SelectContent, o as SelectTrigger, s as SelectValue, t as Select } from "./Select_I66DcjXE.mjs";
import { t as $$PageShell } from "./PageShell_x6Cl-L2n.mjs";
import { t as $$ShellPanes } from "./ShellPanes_BPJ1MnU3.mjs";
import { t as $$ShellPlate } from "./ShellPlate_2iwaiCTQ.mjs";
import { t as $$ShellRail } from "./ShellRail_B6rmByXV.mjs";
import { a as Support, i as Rights, n as $$PrivacyRequests, o as $$SurfaceAbsent, t as $$SurfaceRegion } from "./SurfaceRegion_BpqrI5jf.mjs";
import { t as $$SurfaceBadge } from "./SurfaceBadge_BBbgCnzM.mjs";
import { r as BadgeStyle } from "./Tone_BkOC_9yv.mjs";
import { t as $$SurfaceHead } from "./SurfaceHead_ChPpSois.mjs";
import { t as $$SurfaceLife } from "./SurfaceLife_BYG_D56O.mjs";
import { n as $$SurfaceState, r as Key, t as $$SurfaceStatusLine } from "./SurfaceStatusLine_DGbvjqLY.mjs";
import { t as $$RecordArchive } from "./RecordArchive_ekMSXs64.mjs";
import { t as $$RecordAside } from "./RecordAside_CgpKsf7n.mjs";
import { t as $$RecordFailure } from "./RecordFailure_Cc93jg6I.mjs";
import { t as $$RecordFigure } from "./RecordFigure_C4v6sWtt.mjs";
import { t as $$RecordHero } from "./RecordHero_CvlIDycy.mjs";
import { t as $$RecordInset } from "./RecordInset_Dp4XHszT.mjs";
import { t as $$RecordMargin } from "./RecordMargin_BndHVMPA.mjs";
import { t as $$RecordPair } from "./RecordPair_BybnIbCH.mjs";
import { t as $$RecordPlate } from "./RecordPlate_DD0-QOfp.mjs";
import { t as $$RecordStage } from "./RecordStage_zBtwxQbR.mjs";
import { n as $$RecordPlateSet, t as $$RecordStamp } from "./RecordStamp_Tn5rTsjC.mjs";
import { t as $$RecordTranscript } from "./RecordTranscript_Q7YeZRV2.mjs";
import { t as $$RecordWell } from "./RecordWell_DuuUfbkA.mjs";
import { Drawer as Drawer$1 } from "vaul";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as MenubarPrimitive from "@radix-ui/react-menubar";
import { a as PopoverContent, c as $$MotionExpand, i as Popover, n as $$MotionSequence, o as PopoverTrigger, r as $$MotionOrigin, s as $$MotionFold, t as $$MotionSpecimen } from "./MotionSpecimen_uDU5iSqf.mjs";
import { t as $$RecordCompare } from "./RecordCompare_Cfhc1WfQ.mjs";
import { t as $$RecordInstrument } from "./RecordInstrument_BPQ-4ip_.mjs";
import { t as $$RecordTrace } from "./RecordTrace_BsxliEHV.mjs";
import { a as MatrixRowCount, c as AbsentCount, d as PartCount, f as Parts, h as SheetRows, i as MatrixFamilies, l as FoldedCount, m as PrintedParts, n as FamilyCount, o as States, p as PrintedCount, r as MatrixCellCount, s as Vocabulary, t as Families, u as Kinds } from "./Families_qFyHcnqt.mjs";
import { a as Register, i as Onward, n as Head, r as Material, t as Bands } from "./Page_qgTPFbOk.mjs";
import { n as $$DocContents, r as $$DocContentsList, t as $$DocArticle } from "./DocArticle_j6Q9xBQ0.mjs";
import { t as $$DocLayer } from "./DocLayer_bYO1qApH.mjs";
import { t as $$RustViewer } from "./RustViewer_D8lfDJLg.mjs";
import { t as $$BandFoot } from "./BandFoot_DzCRg7pn.mjs";
import { t as $$Leader } from "./Leader_Ctar2GKP.mjs";
import { t as $$See } from "./See_rZDc1zYi.mjs";
import { i as $$TrustContentsList, n as $$ReadingDocument, r as $$TrustContents, t as $$TrustClause } from "./TrustClause_DZ53KGiR.mjs";
import { t as AuthReport } from "./Report_R1ixKcTH.mjs";
import { t as $$AuthShell } from "./AuthShell_D48sh7v1.mjs";
import { t as TrailOf } from "./Trail_CKsV0GGB.mjs";
import { t as $$ContactHead } from "./ContactHead_BBtC5gjQ.mjs";
import { n as $$LexiconEntry, t as $$Lexicon } from "./Lexicon_DkS_laXF.mjs";
import { t as $$QuietHead } from "./QuietHead_yE6XwIYy.mjs";
import { t as $$StatusBoard } from "./StatusBoard_Cdoi7PUe.mjs";
import { r as Board } from "./Status_CzZFjDCl.mjs";
import { i as NotFoundOnwardCopy, r as NotFoundOnward } from "./Page_CdcKT6_N.mjs";
import { t as ContactDesk } from "./Purpose_BErR6CQZ.mjs";
import { a as ElementGroups, n as ElementCards } from "./Architecture_CdQx1xP4.mjs";
import { n as HomeBands, r as Sequence, t as BandOf } from "./Band_CWqymIlX.mjs";
import { n as PlatformCards, t as ReleaseCards } from "./Roadmap_UNsz_ozf.mjs";
import { n as StateLabel, t as DynamicStateReport } from "./DynamicStateReport_BZxA1TtL.mjs";
import { n as $$Band, t as $$ArchitectureBand } from "./ArchitectureBand_C4kwiMPp.mjs";
import { n as $$FeatureCard, t as $$FeatureSet } from "./FeatureSet_BeqlW5Td.mjs";
import { n as $$CornerMarks, t as $$FieldRecordDataCard } from "./FieldRecordDataCard_BfNJY5Bz.mjs";
import { t as $$FieldRecordAction } from "./FieldRecordAction_AAkItwIg.mjs";
import { t as $$FieldRecordIndex } from "./FieldRecordIndex_BpeNQ-BE.mjs";
import { t as FieldRecordSeal } from "./FieldRecordSeal_DIDidE09.mjs";
import { t as FieldRecordStatus } from "./FieldRecordStatus_CrDhWr6D.mjs";
import { n as StampText, r as StatusText, t as RouteText } from "./SemanticLedger_D8_hORS3.mjs";
import { t as FieldRecordEvidence } from "./FieldRecordEvidence_CSCLbKJf.mjs";
import { t as Land } from "./Land_CiDy0EY-.mjs";
import { f as Grove, l as Mountain } from "./PageMetadata_BZzsTTJQ.mjs";
import { n as ClassOf } from "./Register_mo5w4wsf.mjs";
import { t as $$MotionSkeleton } from "./MotionSkeleton_DwAVYttA.mjs";
import { t as $$BlogArticle } from "./BlogArticle_CvU2FA8o.mjs";
import { t as $$BlogIndex } from "./BlogIndex_BOhXKPvy.mjs";
import { n as $$TierSet, t as PortalPage } from "./Portal_BSAEiu2v.mjs";
import { p as Measurements } from "./Compare_B3EcJo2E.mjs";
// Source/Component/Dynamic/DynamicBadge.tsx
/**
* Dynamic Badge - one word in a `UI/Badge`, with an optional protocol dot.
*
* The surface is `UI/Badge`'s: its ink pair comes from the component's own
* variant and tone map, and this adapter adds nothing to it - it places the text
* and the dot.
*
* The dot is a MARK, not a pulse. It carries no noise-system hooks
* (`StaccatoDot` / `StaccatoRhythmDot` would resolve to a stopped pulse's last
* frame - `opacity: 0.5` and `scale(0.9)` - on a dot that never moves). The ink
* it carries is `DotColor`'s protocol token, and that is the whole state.
*/
var DynamicBadge = ({ Content, ClassName }) => {
	const { Text, Variant = "default", ShowDot = false, DotColor = "green", ClassName: ContentClassName, ...props } = Content;
	const DotColorTokenMap = {
		green: "var(--SpinegRPC)",
		yellow: "var(--SpineTCP)",
		red: "var(--Destruct)",
		blue: "var(--SpineIPC)"
	};
	return /* @__PURE__ */ jsxs(Badge, {
		variant: Variant,
		className: `${ContentClassName || ""} ${ClassName || ""}`,
		...props,
		children: [Text, ShowDot && /* @__PURE__ */ jsxs(Fragment, { children: [" ", /* @__PURE__ */ jsx("span", {
			className: "MarkSquare",
			"data-mark-size": "badge",
			style: { color: DotColorTokenMap[DotColor] ?? "var(--SpinegRPC)" },
			"aria-hidden": "true"
		})] })]
	});
};
// Source/Component/Dynamic/DynamicBlogCard.tsx
var DynamicBlogCard = ({ Post }) => /* @__PURE__ */ jsxs("article", {
	className: "StaccatoCard bg-card hover:border-foreground p-6 transition-colors",
	children: [
		Post.Tags.length > 0 && /* @__PURE__ */ jsx("div", {
			className: "mb-3 flex flex-wrap gap-2",
			children: Post.Tags.map((Tag) => /* @__PURE__ */ jsx("span", {
				className: "text-card-foreground bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)] px-2 py-0.5 font-mono text-sm font-medium tracking-widest uppercase opacity-70",
				children: Tag
			}, Tag))
		}),
		/* @__PURE__ */ jsx("h3", {
			className: "text-card-foreground mb-2 font-mono text-sm leading-snug font-medium",
			children: Post.Title
		}),
		/* @__PURE__ */ jsx("p", {
			className: "text-card-foreground mb-4 line-clamp-3 text-sm",
			children: Post.Summary
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "text-card-foreground flex items-center justify-between font-mono text-sm",
			children: [/* @__PURE__ */ jsx("span", { children: Post.Author }), /* @__PURE__ */ jsxs("span", { children: [Post.ReadTime, " min read"] })]
		})
	]
});
// Source/Component/UI/Card.tsx
var Card$1 = React$1.forwardRef(({ className, state, children, ...props }, ref) => {
	return /* @__PURE__ */ jsx("jelly-card", {
		ref,
		"data-slot": "card",
		"data-state": state,
		className: cn("CardMaterial text-card-fg", className),
		...props,
		children
	});
});
Card$1.displayName = "Card";
var CardHeader = React$1.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: cn("flex flex-col space-y-1.5 p-6", className),
		...props
	});
});
CardHeader.displayName = "CardHeader";
var CardTitle = React$1.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ jsx("h3", {
		ref,
		className: cn("font-mono text-sm leading-snug font-medium tracking-tight", className),
		...props
	});
});
CardTitle.displayName = "CardTitle";
var CardDescription = React$1.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ jsx("p", {
		ref,
		className: cn("text-card-foreground text-sm opacity-70", className),
		...props
	});
});
CardDescription.displayName = "CardDescription";
var CardContent = React$1.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: cn("p-6 pt-0", className),
		...props
	});
});
CardContent.displayName = "CardContent";
var CardFooter = React$1.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: cn("flex items-center p-6 pt-0", className),
		...props
	});
});
CardFooter.displayName = "CardFooter";
/**
* CardRegister - the card's head line: `# RELEASE_01 / 04`.
*
* The same register a band and a table print, at the card's scale. It sits above the
* title rather than replacing it: the register names the record, the title says what
* the record is about, and the two are different sentences.
*/
function CardRegister({ label, count, note, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("CardRegister", className),
		children: [/* @__PURE__ */ jsxs("p", {
			className: "DisplayRegister",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Mark",
					"aria-hidden": "true",
					children: "#"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Label",
					children: label
				}),
				count === void 0 ? null : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Rule",
					"aria-hidden": "true",
					children: "/"
				}), /* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Value",
					children: count
				})] })
			]
		}), note === void 0 ? null : /* @__PURE__ */ jsx("span", {
			className: "DisplayRegister__Note",
			children: note
		})]
	});
}
/**
* CardState - the card's foot: the word and the sentence.
*
* An adverse card keeps its frame and states the adverse thing at its foot, because
* the insert is the artifact's surface - a missing body does not unmake the card, and
* a card that vanished would leave the band with a hole where a record was.
*/
function CardState({ word, line, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("CardState", className),
		children: [/* @__PURE__ */ jsx("span", {
			className: "CardState__Word",
			children: word
		}), /* @__PURE__ */ jsx("span", {
			className: "CardState__Line",
			children: line
		})]
	});
}
// Source/Component/Dynamic/DynamicCard.tsx
/**
* Dynamic Card - a Jelly card with three optional sections.
*
* The surface is Jelly's: `UI/Card` renders the `jelly-card` host and carries
* the card contract (`CardMaterial` - the fill, the rule, the flat corner, the
* zero internal padding and the inherited type, published once in
* `UI/_Display.scss`, THE MATERIAL). This adapter only composes a header, a body
* and a footer into it, and the `Style` it forwards is a caller's deviation: it
* overrides exactly the properties it names instead of replacing the surface
* with a single one.
*
* The body's prose carries no `StaccatoBreath`. The class is the noise system's
* live-opacity hook, and on static prose it resolves to a constant `opacity:
* 0.9` under a `1.6s` opacity transition - motion with no state to move between,
* and a second dimming on top of the `opacity-70` the body already carries. A
* card's body is a sentence; a sentence is not loading, and it is not being
* hovered.
*/
var DynamicCard = ({ Sections, ClassName, OnClick, Style }) => {
	const { Header: HeaderSection, Body: BodySection, Footer: FooterSection } = Sections;
	return /* @__PURE__ */ jsxs(Card$1, {
		className: `${ClassName || ""}`,
		onClick: OnClick,
		style: {
			cursor: OnClick ? "pointer" : void 0,
			...Style || {}
		},
		children: [
			HeaderSection && /* @__PURE__ */ jsxs(CardHeader, { children: [
				HeaderSection.title && /* @__PURE__ */ jsx(CardTitle, { children: HeaderSection.title }),
				HeaderSection.content && /* @__PURE__ */ jsx("div", {
					className: "mt-2",
					children: HeaderSection.content
				}),
				HeaderSection.description && /* @__PURE__ */ jsx(CardDescription, { children: HeaderSection.description })
			] }),
			BodySection && /* @__PURE__ */ jsxs(CardContent, { children: [
				BodySection.title && /* @__PURE__ */ jsx("h3", {
					className: "mb-2 font-mono text-sm font-medium",
					children: BodySection.title
				}),
				BodySection.description && /* @__PURE__ */ jsx("div", {
					className: "text-card-foreground mb-4 opacity-70",
					children: /* @__PURE__ */ jsx(RichText, { Text: BodySection.description })
				}),
				BodySection.content
			] }),
			FooterSection && /* @__PURE__ */ jsx(CardFooter, { children: FooterSection.content })
		]
	});
};
// Source/Component/Dynamic/DynamicRichText.tsx
/**
* Thin client island that renders a translated string through the RichText
* parser. Use this in Astro pages where translations contain `\n\n` paragraph
* breaks, inline code (backticks), or other RichText markup.
*
* Usage in .astro:
* <DynamicRichText client:load Text={T("some.key")} ClassName="text-muted-foreground" />
*/
var DynamicRichText = (Props) => /* @__PURE__ */ jsx(RichText, { ...Props });
// Source/Component/UI/Table.tsx
function Table({ className, frameClassName, density, sticky, pinFirst, bordered, height, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "table-container",
		"data-density": density,
		"data-sticky": sticky ? "true" : void 0,
		"data-pin-first": pinFirst ? "true" : void 0,
		"data-bordered": bordered ? "true" : void 0,
		style: height === void 0 ? void 0 : { maxBlockSize: height },
		className: cn("relative w-full overflow-x-auto", frameClassName),
		children: /* @__PURE__ */ jsx("table", {
			"data-slot": "table",
			className: cn("w-full caption-bottom", className),
			...props
		})
	});
}
function TableHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("thead", {
		"data-slot": "table-header",
		className: cn(className),
		...props
	});
}
function TableBody({ className, ...props }) {
	return /* @__PURE__ */ jsx("tbody", {
		"data-slot": "table-body",
		className: cn("[&_tr:last-child]:border-b-0", className),
		...props
	});
}
function TableRow({ className, ...props }) {
	return /* @__PURE__ */ jsx("tr", {
		"data-slot": "table-row",
		className: cn("border-b border-[var(--Border)] transition-colors hover:bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)] data-[state=selected]:bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)]", className),
		...props
	});
}
function TableHead({ className, ...props }) {
	return /* @__PURE__ */ jsx("th", {
		"data-slot": "table-head",
		className: cn("tracking-rule text-card-foreground h-10 px-4 text-left align-middle font-mono text-sm font-medium whitespace-nowrap uppercase opacity-70 [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
		...props
	});
}
function TableCell({ className, numeric, wrap, empty, ...props }) {
	return /* @__PURE__ */ jsx("td", {
		"data-slot": "table-cell",
		"data-numeric": numeric ? "true" : void 0,
		"data-wrap": wrap ? "true" : void 0,
		"data-empty": empty ? "true" : void 0,
		className: cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
		...props
	});
}
function TableCaption({ className, register, facts, source, children, ...props }) {
	/**
	* The reading sentence, in a slot of its own.
	*
	* It used to be a bare text node between the register and the facts, and a
	* text node cannot take a class - so it could not take the caption's ink, and
	* it printed at the page's ink while every part around it was styled. A
	* sentence is a part like the register and the facts, so it has a class.
	*/
	const Sentence = children === void 0 || children === null ? null : /* @__PURE__ */ jsx("p", {
		className: "TableCaption__sentence",
		children
	});
	return /* @__PURE__ */ jsxs("caption", {
		"data-slot": "table-caption",
		className,
		...props,
		children: [
			register === void 0 ? null : /* @__PURE__ */ jsx(TableRegister, { ...register }),
			Sentence,
			facts === void 0 || facts.length === 0 ? null : /* @__PURE__ */ jsx("dl", {
				className: "record-plate__facts TableCaption__facts",
				children: facts.map((Fact) => /* @__PURE__ */ jsxs("div", {
					className: "record-plate__fact",
					children: [/* @__PURE__ */ jsxs("dt", {
						className: "record-plate__fact-key",
						children: [Fact.label, ":"]
					}), /* @__PURE__ */ jsxs("dd", {
						className: "record-plate__fact-value",
						children: [Fact.value, Fact.note === void 0 ? null : /* @__PURE__ */ jsx("span", {
							className: "TableCaption__fact-note",
							children: Fact.note
						})]
					})]
				}, Fact.label))
			}),
			source === void 0 ? null : /* @__PURE__ */ jsx("p", {
				className: "TableCaption__source",
				children: /* @__PURE__ */ jsxs("a", {
					className: "TableCaption__source-link",
					href: source.href,
					target: "_blank",
					rel: "noreferrer",
					children: [/* @__PURE__ */ jsx("span", {
						className: "MarkRelation",
						"aria-hidden": "true"
					}), source.label]
				})
			})
		]
	});
}
/**
* TableEmpty - the empty state, as a row.
*
* The head above it is the schema and it stays; this row says what the schema
* would have held. The three parts are the same three every absence on this site
* prints (`SurfaceAbsent`, `ShellState`): what would be here, why it is not, and
* where to read the thing itself.
*/
function TableEmpty({ colSpan, mark = "◎", statement, cause, next, className }) {
	return /* @__PURE__ */ jsx("tr", {
		"data-slot": "table-empty",
		className,
		children: /* @__PURE__ */ jsx("td", {
			colSpan,
			children: /* @__PURE__ */ jsxs("div", {
				className: "TableEmpty",
				children: [
					/* @__PURE__ */ jsxs("p", {
						className: "TableEmpty__Head",
						children: [/* @__PURE__ */ jsx("span", {
							className: "TableEmpty__Mark",
							"aria-hidden": "true",
							children: mark
						}), /* @__PURE__ */ jsx("span", {
							className: "TableEmpty__Word",
							children: "NO ROW"
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "TableEmpty__Statement",
						children: statement
					}),
					/* @__PURE__ */ jsx("p", {
						className: "TableEmpty__Cause",
						children: cause
					}),
					next === void 0 ? null : /* @__PURE__ */ jsxs("a", {
						className: "TableEmpty__Next",
						href: next.href,
						children: [/* @__PURE__ */ jsx("span", {
							className: "MarkRelation",
							"aria-hidden": "true"
						}), next.label]
					})
				]
			})
		})
	});
}
/**
* TableLoading - the rows a table prints before its values arrive.
*
* A table that prints nothing while it waits is indistinguishable from a table
* whose answer is nothing, and the head alone says the schema without saying
* whether it is being read. So the busy state is ROWS: one bar per column, at
* the same geometry the matrix and the ledger draw (`Mixin.value-bar`), because
* the site has one way of drawing a value that has not arrived.
*
* It is a real row in the body, so the head keeps its column widths and the
* frame keeps its rules. It prints three rows by default: a set that has not
* arrived is a set, and one bar is a value, not a set. `data-state="loading"`
* is the row state the frame already answers with the quiet ink.
*
* It never animates. A static page that shimmered would be claiming work it is
* not doing, and the site's busy geometry is the bar, not a spinner.
*/
function TableLoading({ columns, rows = 3, className }) {
	return /* @__PURE__ */ jsx(Fragment, { children: Array.from({ length: rows }, (_, RowIndex) => /* @__PURE__ */ jsx(TableRow, {
		"data-state": "loading",
		className,
		children: Array.from({ length: columns }, (_, ColumnIndex) => /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("span", {
			className: "TableBar",
			"aria-hidden": "true"
		}) }, ColumnIndex))
	}, RowIndex)) });
}
/**
* TableRegister - the line above a table: `# TIERS / 04`.
*
* The mark, the label, the `/` rule and the count. It is the same register a
* `RecordBand` prints, at the table's scale, so a table on this site opens the way
* every other set does.
*/
function TableRegister({ label, count, note }) {
	return /* @__PURE__ */ jsxs("p", {
		className: "TableRegister",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "TableRegister__Mark",
				"aria-hidden": "true",
				children: "#"
			}),
			/* @__PURE__ */ jsx("span", {
				className: "TableRegister__Label",
				children: label
			}),
			/* @__PURE__ */ jsx("span", {
				className: "TableRegister__Rule",
				"aria-hidden": "true",
				children: "/"
			}),
			/* @__PURE__ */ jsx("span", {
				className: "TableRegister__Count",
				children: count
			}),
			note === void 0 ? null : /* @__PURE__ */ jsx("span", {
				className: "TableRegister__Note",
				children: note
			})
		]
	});
}
// Source/Component/Dynamic/DynamicTable.tsx
/**
* DynamicTable - the schema adapter over `UI/Table`.
*
* ─── WHAT THIS FILE IS, AND WHAT IT IS NOT ────────────────────────────────
* It is the bridge between the site's schema-shaped content
* (`Content.Columns` / `Content.Data`) and the one table frame the tree owns.
* It is NOT a second table: every row, head, cell, caption, empty state and
* busy state below is `UI/Table`'s, and the frame's rules - the bordered edge,
* the pinned first column, the sticky head, the print release - live in
* `Stylesheet/System/UI/_Display.scss` and nowhere else.
*
* ─── WHY IT KEEPS ITS OLD SHAPE ───────────────────────────────────────────
* `Dynamic/` is a bridge, not a mistake. The schema adapters and their optional
* configurations stay, because a content module that already describes a table
* as columns and rows should not have to be rewritten to render one. What was
* wrong was the BODY: it wrapped the table's own scroll container in a second
* overflow div, destructured `Bordered` and `Compact` into unused locals, keyed
* both axes by array index, printed `String(value ?? "")` so a missing fact read
* as an empty one, had no empty or loading arm, and made the whole `<tr>` a
* click target when `OnRowClick` was supplied.
*
* ─── WHAT IT ADAPTS, FIELD BY FIELD ───────────────────────────────────────
*   Columns/Data   the head and the body, unchanged in meaning
*   Render         a column's own cell, untouched: a caller that renders a
*                  figure or a mark owns that cell
*   Bordered       -> the frame's hairline (now forwarded; see the schema)
*   Compact        -> `density="dense"` (halved padding, never smaller type)
*   Striped        -> the caller's own row wash, preserved as it was
*   Hoverable      -> kept; the frame's row hover already answers it
*   OnRowClick     -> a real `<button>` in a trailing action cell, so the row
*                  is reachable by keyboard and named for a screen reader
*   RowKey         -> stable row identity, falling back to the index
*   Empty/Loading  -> `TableEmpty` / `TableLoading`, under the same head
*   Caption        -> `TableCaption`, the provenance line under the table
*
* ─── A MISSING VALUE IS NOT AN EMPTY ONE ──────────────────────────────────
* `null` and `undefined` print `UNAVAILABLE` in the cell the frame already
* quiets (`data-empty`), because the table was not told that fact and a blank
* cell would say the value is empty. `0`, `false` and `""` are values the caller
* supplied and print verbatim - an explicit empty string is a choice, and a zero
* is a measurement.
*
* No hydration: the two consumers are the specimen sheet and its composition
* plate, both of which render this on the server.
*/
var DynamicTable = ({ Content, ClassName: FrameClassName }) => {
	const { Id, ClassName: TableClassName, Columns: ColumnList, Data: DataList, Striped = false, Hoverable = false, Bordered = false, Compact = false, OnRowClick, RowKey, ActionLabel = "OPEN", Empty, Loading = false, Caption } = Content;
	/** The rows the body prints: none while the values are still arriving. */
	const Rows = Loading ? [] : DataList;
	/** Whether the table has a head over nothing. */
	const Absent = !Loading && Rows.length === 0;
	/** How many columns the head prints, including the action column. */
	const Span = ColumnList.length + (OnRowClick === void 0 ? 0 : 1);
	/** The row's identity: the caller's key when it has one, the index when not. */
	const KeyOf = (Row, Index) => RowKey === void 0 ? Index : RowKey(Row, Index);
	/**
	* Whether the row does not carry this column's value. Only an unrendered cell
	* can be missing: a column with a `Render` owns its own cell, and the adapter
	* must not quiet it because the raw value happens to be undefined.
	*/
	const Missing = (Row, Column) => {
		if (Column.Render !== void 0) return false;
		const Value = Row[Column.Key];
		return Value === null || Value === void 0;
	};
	/** The row's name, for the action button's accessible label. */
	const NameOf = (Row) => {
		const First = ColumnList[0];
		if (First === void 0) return "";
		const Value = Row[First.Key];
		return Value === null || Value === void 0 ? "" : String(Value);
	};
	/** The empty state's one destination, when the caller gave one. */
	const EmptyNext = Empty?.Next;
	/** The caller's own row wash, preserved from the adapter it replaces. */
	const RowClass = (Index) => cn(Striped && Index % 2 === 1 ? "bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)]" : void 0, Hoverable ? "hover:bg-[color-mix(in_srgb,var(--CardForeground)_10%,transparent)]" : void 0);
	return /* @__PURE__ */ jsxs(Table, {
		id: Id,
		"aria-busy": Loading ? "true" : void 0,
		className: TableClassName,
		frameClassName: FrameClassName,
		bordered: Bordered,
		density: Compact ? "dense" : void 0,
		children: [
			Caption === void 0 ? null : /* @__PURE__ */ jsx(TableCaption, { children: Caption }),
			/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [ColumnList.map((Column) => /* @__PURE__ */ jsx(TableHead, {
				className: Column.ClassName,
				children: Column.Header
			}, String(Column.Key))), OnRowClick === void 0 ? null : /* @__PURE__ */ jsx(TableHead, { "aria-label": "ROW ACTION" })] }) }),
			/* @__PURE__ */ jsx(TableBody, { children: Loading ? /* @__PURE__ */ jsx(TableLoading, { columns: Span }) : Absent ? /* @__PURE__ */ jsx(TableEmpty, {
				colSpan: Span,
				mark: Empty?.Mark,
				statement: Empty?.Statement ?? "No row is recorded for this table yet.",
				cause: Empty?.Cause ?? "The table was given its columns and no rows, so the head is the only part of it that is still true.",
				next: EmptyNext === void 0 ? void 0 : {
					label: EmptyNext.Label,
					href: EmptyNext.Href
				}
			}) : Rows.map((Row, RowIndex) => /* @__PURE__ */ jsxs(TableRow, {
				className: RowClass(RowIndex),
				children: [ColumnList.map((Column) => {
					const Value = Row[Column.Key];
					const Unstated = Missing(Row, Column);
					return /* @__PURE__ */ jsx(TableCell, {
						className: Column.ClassName,
						empty: Unstated,
						children: Column.Render !== void 0 ? Column.Render(Value, Row) : Unstated ? MatrixCopy.Unavailable : String(Value)
					}, String(Column.Key));
				}), OnRowClick === void 0 ? null : /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "TableRow__Action",
					"aria-label": NameOf(Row) === "" ? ActionLabel : `${ActionLabel}: ${NameOf(Row)}`,
					onClick: () => OnRowClick(Row),
					children: ActionLabel
				}) })]
			}, KeyOf(Row, RowIndex))) })
		]
	});
};
// Source/Component/Dynamic/Interface/Content/Page/PortalData.ts
/**
* Default English Portal tier data.
*
* Consumed by pages/Portal.astro (and its i18n variants) as the base
* PortalContent prop. Translated pages override Title/Subtitle/Feature
* strings via i18n; Icon arrays are locale-invariant.
*
* Color palette aligns with Protocol Spine identity:
* Cloud → IPC blue #3b82f6 / #2563eb
* Provider → WASM purple #8b5cf6 / #7c3aed
* LocalFirst → TCP orange #f97316 / #ea580c
* Enterprise → charcoal #374151 / #1f2937
*
* Feature.Icon[] values reference either:
* - A key in TierIconRegistry (DynamicPortal.tsx) - e.g. "Shield", "Cpu"
* - A Public image path - e.g. "/Image/GitHub.svg"
*/
var PortalData = {
	Title: "Sign In to CodeEditorLand",
	Subtitle: "Choose the connection tier that matches your deployment model.",
	Labels: {
		Included: "Included",
		Capabilities: "Capabilities",
		Protocol: "Protocol:",
		SettingsManaged: "Settings Managed",
		AllTiers: "Included in all tiers"
	},
	Cloud: {
		Identifier: "Cloud",
		Title: "Cloud",
		Subtitle: "Sign in once and every device is in sync. Workspace state encrypted end to end, never readable in transit.",
		Color: "var(--TierCloud)",
		BorderColor: "var(--TierCloudFore)",
		Icon: "Cloud",
		Badge: "Hosted",
		Protocol: "HTTPS   WebSocket   JWT RS256",
		Feature: [
			{
				Heading: "Your data never leaves in plaintext",
				Description: "AES-256-GCM encrypts all workspace state in transit and at rest. The relay sees only ciphertext.",
				Icon: [
					"Lock",
					"Shield",
					"Zap"
				]
			},
			{
				Heading: "Every device in sync, instantly",
				Description: "One account connects unlimited devices. Session tokens rotate on every sign-in so stale credentials can’t be replayed.",
				Icon: [
					"Monitor",
					"Laptop",
					"RefreshCw"
				]
			},
			{
				Heading: "One click to install any extension",
				Description: "Browse, install, update, and publish extensions from the CEL marketplace without leaving the editor.",
				Icon: [
					"Puzzle",
					"Package",
					"Download"
				]
			},
			{
				Heading: "Push once, live in under 60 s",
				Description: "Changes reach your cloud environment in seconds. No manual deploy steps, no waiting for a CI queue.",
				Icon: [
					"Rocket",
					"GitBranch",
					"Timer"
				]
			},
			{
				Heading: "Every action on record",
				Description: "Login events, extension installs, and settings changes are all captured in the audit log. Nothing hidden.",
				Icon: [
					"FileText",
					"Activity",
					"Search"
				]
			}
		],
		Capability: [
			"WebSocket reconnect with exponential back-off: drops heal automatically",
			"JWT RS256: 15 min access   30 day refresh, rotated on sign-in",
			"Rate-limited per IP and per account: brute force blocked at the gateway",
			"CORS-hardened API gateway: no cross-origin leakage",
			"Global CDN edge caching: assets served fast regardless of region"
		]
	},
	Provider: {
		Identifier: "Provider",
		Title: "Provider",
		Subtitle: "Use the developer identity you already have. We request only your email. We never request repository or org access.",
		Color: "var(--TierProvider)",
		BorderColor: "var(--TierProviderFore)",
		Icon: "GitFork",
		Badge: "OAuth",
		Protocol: "OAuth 2.0   PKCE   OpenID Connect",
		Feature: [
			{
				Heading: "No new password to remember",
				Description: "Authenticate via your existing GitHub account. Repository scopes are never requested. Only your identity.",
				Icon: [
					"/Image/GitHub.svg",
					"GitBranch",
					"FolderGit"
				]
			},
			{
				Heading: "Use your Google account, nothing extra granted",
				Description: "Sign in with Google using only the email and profile scopes. Drive, Docs, and everything else stays untouched.",
				Icon: [
					"/Image/Google.svg",
					"Globe",
					"Fingerprint"
				]
			},
			{
				Heading: "Self-hosted or gitlab.com. Both work",
				Description: "Connect any GitLab instance via OAuth 2.0 PKCE. Your company’s self-hosted GitLab works out of the box.",
				Icon: [
					"/Image/GitLab.svg",
					"GitCommit",
					"GitPullRequest"
				]
			},
			{
				Heading: "Your theme and keybindings follow you",
				Description: "Preferences are linked to your provider identity so switching devices never means resetting your setup.",
				Icon: [
					"Settings",
					"Sliders",
					"RefreshCw"
				]
			},
			{
				Heading: "We see your email. Nothing else",
				Description: "CEL requests only read:user and user:email. No repository data, no org membership, no billing info. Ever.",
				Icon: [
					"Lock",
					"Shield",
					"CheckCircle"
				]
			}
		],
		Capability: [
			"PKCE S256 code challenge: auth code interception is impossible",
			"State parameter CSRF protection: phishing tokens are rejected",
			"Tokens in HttpOnly Secure cookies: JavaScript can’t touch them",
			"Provider token never stored server-side: no server breach risk",
			"Account merge across providers: one identity regardless of how you sign in"
		]
	},
	LocalFirst: {
		Identifier: "LocalFirst",
		Title: "Local-First",
		Subtitle: "No internet? No problem. The Air Daemon runs entirely on your machine. Your code and credentials never leave it.",
		Color: "var(--TierLocalFirst)",
		BorderColor: "var(--TierLocalFirstFore)",
		Icon: "Wifi",
		Badge: "Offline",
		Protocol: "Air Daemon   mTLS   JWT ES384",
		Feature: [
			{
				Heading: "Connects over loopback. Never leaves your machine",
				Description: "The browser talks to your Air Daemon over a loopback WebSocket secured by mTLS. Traffic never hits the network.",
				Icon: [
					"Wifi",
					"Network",
					"Radio"
				]
			},
			{
				Heading: "Cryptographic trust, no cloud CA needed",
				Description: "The daemon issues short-lived ES384 JWT certificates locally. No certificate authority call ever leaves your machine.",
				Icon: [
					"Key",
					"Fingerprint",
					"Lock"
				]
			},
			{
				Heading: "Full editor power, internet optional",
				Description: "Editing, terminal, debugger, and extensions all function with zero internet. Ideal for secure or air-gapped environments.",
				Icon: [
					"WifiOff",
					"HardDrive",
					"Cpu"
				]
			},
			{
				Heading: "Extensions install from disk, zero cloud",
				Description: "Mirror the CEL marketplace locally so extensions install instantly from disk without touching the cloud.",
				Icon: [
					"PackageOpen",
					"Box",
					"Terminal"
				]
			},
			{
				Heading: "Auto-reconnects the moment your machine wakes",
				Description: "The status bar pulses daemon health in real time and reconnects automatically after sleep or network flaps.",
				Icon: [
					"Activity",
					"Timer",
					"RefreshCcw"
				]
			}
		],
		Capability: [
			"mTLS mutual auth: both daemon and browser verify each other",
			"JWT ES384: 5 min expiry, rotated on every reconnect",
			"Loopback-only binding: your LAN and internet never see the port",
			"Auto-restart via launchd / systemd / WinSVC on crash or reboot",
			"CRL revocation on daemon uninstall: old certificates instantly invalidated"
		]
	},
	Enterprise: {
		Identifier: "Enterprise",
		Title: "Enterprise",
		Subtitle: "Your IT team controls every seat. OIDC, SAML 2.0, and SCIM mean zero manual provisioning and full directory governance.",
		Color: "var(--PlatformDesktopFore)",
		BorderColor: "var(--PlatformDesktop)",
		Icon: "Building2",
		Badge: "Enterprise",
		Protocol: "OIDC   SAML 2.0   SCIM 2.0",
		Feature: [
			{
				Heading: "One login unlocks every tool",
				Description: "Federate via Okta, Azure AD, PingFederate, or any OIDC / SAML 2.0-compliant IdP. Developers never manage a separate CEL password.",
				Icon: [
					"/Image/Okta.svg",
					"/Image/Microsoft.svg",
					"KeyRound",
					"Shield"
				]
			},
			{
				Heading: "New developers ready in minutes, not days",
				Description: "SCIM syncs users and groups automatically. Create, update, or deactivate seats straight from your corporate directory.",
				Icon: [
					"UserPlus",
					"Users",
					"Building2"
				]
			},
			{
				Heading: "Least privilege, enforced automatically",
				Description: "IdP groups map directly to CEL roles. Access is scoped at the API gateway. No manual role assignment, no privilege drift.",
				Icon: [
					"Layers",
					"Lock",
					"Blocks"
				]
			},
			{
				Heading: "SOC 2 logs flow straight to your SIEM",
				Description: "Every sign-in, role change, and extension install is exported in CEF or JSON. Your security team gets exactly what auditors require.",
				Icon: [
					"FileText",
					"AlertTriangle",
					"Info"
				]
			},
			{
				Heading: "Personal accounts can’t touch org workspaces",
				Description: "Login is locked to verified corporate domains. Contractors and personal accounts are blocked at the identity layer.",
				Icon: [
					"Hash",
					"Globe",
					"CheckCircle"
				]
			}
		],
		Capability: [
			"OIDC Discovery: auto-configured from your IdP metadata URL, zero manual setup",
			"SAML 2.0 SP-initiated and IdP-initiated flows: both supported out of the box",
			"SCIM 2.0 Groups + Users with patch: directory changes reflect instantly",
			"Session duration enforced by IdP policy: IT controls how long tokens live",
			"Force MFA via IdP authentication context: second factor is never optional"
		]
	}
};
// Source/Component/Dynamic/Properties/Grid.astro
createAstro("https://editor.land");
var $$Grid = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Grid;
	const { entries, class: ClassName } = Astro.props;
	const Claims = ClaimsOf(entries);
	const Filed = FiledOf(entries);
	const Surface = (Index) => {
		const Element = ElementOrder[Index % ElementOrder.length] ?? ElementOrder[0];
		return [
			`--jelly-fill:${JellyCardFill(Element)}`,
			"--jelly-radius:0",
			"--jelly-card-padding-block:0",
			"--jelly-card-padding-inline:0",
			"--jelly-card-font-size:inherit"
		].join(";");
	};
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["properties", ClassName], "class:list")}>
	${Claims.length === 0 ? renderTemplate`<p class="properties-empty">${Empty}</p>` : renderTemplate`<div class="properties-grid">
			${Claims.map((Entry, Index) => renderTemplate`${renderComponent($$result, "jelly-card", "jelly-card", { "style": Surface(Index) }, { "default": ($$result) => renderTemplate`
					${renderComponent($$result, "RecordEntry", $$RecordEntry, {
		"class": "properties-entry",
		"index": Entry.index,
		"name": Entry.name,
		"body": Entry.body,
		"href": Entry.href
	})}
				` })}`)}
		</div>`}

	${Filed.length > 0 && renderTemplate`<nav class="properties-filed"${addAttribute("ALSO FILED", "aria-label")}>
			<p class="properties-filed__label">${"ALSO FILED"}</p>
			<ul class="properties-filed__list">
				${Filed.map((Entry) => renderTemplate`<li class="properties-filed__item">
						${Entry.href ? renderTemplate`<a class="properties-filed__link"${addAttribute(Entry.href, "href")}>
								${Entry.name}
							</a>` : renderTemplate`<span class="properties-filed__name">
								${Entry.name}
							</span>`}
					</li>`)}
			</ul>
		</nav>`}
</div>`;
}, "/Source/Component/Dynamic/Properties/Grid.astro", void 0);
// Source/Component/Specimen/SpecimenMaterial.astro
createAstro("https://editor.land");
var $$SpecimenMaterial = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SpecimenMaterial;
	const { items, label, count, empty, class: ClassName } = Astro.props;
	const Paint = (Token) => `var(${Token})`;
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(["specimen-material", ClassName], "class:list")}${addAttribute(`${label}: ${items.length} specimens`, "aria-label")}>
	${renderComponent($$result, "Register", $$Register, {
		"register": RegisterCount(label, count, { separator: "quad" }),
		"class": "specimen-material__register"
	})}

	<ul class="specimen-material__strip">
		${items.length === 0 ? renderTemplate`<li class="specimen-material__empty">${empty}</li>` : null}
		${items.map((Item) => renderTemplate`<li class="specimen-material__item"${addAttribute(Item.kind, "data-kind")}${addAttribute(Item.scale ?? "section", "data-scale")}>
				<span class="specimen-material__swatch" aria-hidden="true">
					${Item.kind === "fill" ? renderTemplate`<span class="specimen-material__fill"${addAttribute(`background:${Paint(Item.token)}`, "style")}></span>` : Item.kind === "ink" ? renderTemplate`<span class="specimen-material__type"${addAttribute(`color:${Paint(Item.token)}`, "style")}>
							${Item.name}
						</span>` : renderTemplate`<span class="specimen-material__rule"></span>`}
				</span>

				<p class="specimen-material__name">${Item.name}</p>

				<p class="specimen-material__token">${Item.token}</p>

				<p class="specimen-material__value">${Item.value}</p>

				<p class="specimen-material__use">${Item.use}</p>
			</li>`)}
	</ul>
</section>`;
}, "/Source/Component/Specimen/SpecimenMaterial.astro", void 0);
// Source/Component/UI/Accordion.tsx
/**
* Accordion - a stack of disclosures, each closed until asked.
*
* ─── THE INTERVAL, AND WHERE IT LIVES ─────────────────────────────────────
* The disclosure is `System/UI/_Display.scss`'s: `display-disclose-open` /
* `display-disclose-close`, driven by Radix's own
* `--radix-accordion-content-height`, with the reduced-motion branch that keeps
* the end state and removes the time. The `animate-accordion-up` /
* `animate-accordion-down` names `AccordionContent` still passes declare nothing
* in this tree - `tailwindcss-animate` is not installed - so the panel's height
* comes from the attribute selector and the class names are inert.
*
* The states are the two the stack meets on a page:
*
*   EMPTY        an accordion with no items. It is not an accordion, it is an
*                absence, and `AccordionEmpty` says so in the family's grammar
*                instead of rendering a ruled void.
*   UNAVAILABLE  a section that cannot open (`disabled` on the item, which Radix
*                carries as `data-disabled`). It stays in the stack - a stack
*                that hides an option lies about the set - and its trigger goes
*                to quiet ink with a `not-allowed` cursor. The kit's
*                `disabled:opacity-50` also fires on it, so the trigger is dimmed
*                as well; the site's rule for a disabled row is that it stays
*                fully legible.
*
* ─── OPEN IS A STATE, NOT A SWITCH ───────────────────────────────────────
* `System/State/_Disclosure.scss` states the site's rule for a `<summary>`: when a
* disclosure opens, the label goes to 500 and the mark goes to the ink, because
* the summary has stopped being a row and become a head. Radix writes
* `data-state="open"` instead of `[open]`, and `_Display.scss` answers it, so the
* kit's stack and the site's `<details>` read as one grammar.
*/
function Accordion({ ...props }) {
	return /* @__PURE__ */ jsx(AccordionPrimitive.Root, {
		"data-slot": "accordion",
		...props
	});
}
function AccordionItem({ className, ...props }) {
	return /* @__PURE__ */ jsx(AccordionPrimitive.Item, {
		"data-slot": "accordion-item",
		className: cn("border-b last:border-b-0", className),
		...props
	});
}
function AccordionTrigger({ className, children, ...props }) {
	return /* @__PURE__ */ jsx(AccordionPrimitive.Header, {
		className: "flex",
		children: /* @__PURE__ */ jsxs(AccordionPrimitive.Trigger, {
			"data-slot": "accordion-trigger",
			className: cn("focus-visible:border-ring flex flex-1 items-start justify-between gap-4 rounded-none py-4 text-left font-medium outline-hidden transition-all hover:underline focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180", className),
			...props,
			children: [children, /* @__PURE__ */ jsx(lucide.ChevronDownIcon, { className: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" })]
		})
	});
}
function AccordionContent({ className, children, ...props }) {
	return /* @__PURE__ */ jsx(AccordionPrimitive.Content, {
		"data-slot": "accordion-content",
		className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden",
		...props,
		children: /* @__PURE__ */ jsx("div", {
			className: cn("pt-0 pb-4", className),
			children
		})
	});
}
/**
* AccordionEmpty - the stack with nothing in it.
*
* An accordion with no items has no trigger to open and no panel to hide, so
* rendering the root alone would print a ruled void. The empty arm is the
* family's absence: `◎ NO SECTION`, the statement, the cause.
*/
function AccordionEmpty({ statement, cause, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("DisplayAbsent", className),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "DisplayAbsent__Mark",
				"aria-hidden": "true",
				children: "◎"
			}),
			/* @__PURE__ */ jsx("span", {
				className: "DisplayAbsent__Word",
				children: "NO SECTION"
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "DisplayAbsent__Statement",
				children: [statement, cause === void 0 ? null : ` ${cause}`]
			})
		]
	});
}
// Source/Component/UI/Alert.tsx
var AlertVariants = cva("relative w-full rounded-none border px-4 py-3 grid has-[>svg]:grid-cols-[calc(var(--Spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current", {
	variants: { variant: {
		default: "bg-card text-card-foreground",
		destructive: "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-[color-mix(in_srgb,var(--Destruct)_90%,transparent)]"
	} },
	defaultVariants: { variant: "default" }
});
function Alert({ className, variant, state, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "alert",
		"data-state": state,
		role: "alert",
		className: cn(AlertVariants({ variant }), className),
		...props
	});
}
function AlertTitle({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "alert-title",
		className: cn("col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight", className),
		...props
	});
}
function AlertDescription({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "alert-description",
		className: cn("text-card-foreground col-start-2 grid justify-items-start gap-1 [&_p]:leading-relaxed", className),
		...props
	});
}
/**
* AlertAction - the two doors an alert has.
*
* `↳` for the next step (read the cause) and `→` for the retry (try the action
* again), which is the grammar's own distinction between "the content of this
* line" and "onward". Neither is an `emphasis-expressive`: an alert is not the one
* action of an artifact, and the page's expressive moment belongs elsewhere.
*/
function AlertAction({ next, retry, className }) {
	if (next === void 0 && retry === void 0) return null;
	return /* @__PURE__ */ jsxs("div", {
		className: cn("AlertAction", className),
		children: [next === void 0 ? null : /* @__PURE__ */ jsxs("a", {
			className: "AlertAction__Next",
			href: next.href,
			children: [/* @__PURE__ */ jsx("span", {
				className: "MarkRelation",
				"aria-hidden": "true"
			}), next.label]
		}), retry === void 0 ? null : /* @__PURE__ */ jsxs("button", {
			type: "button",
			className: "AlertAction__Retry",
			onClick: retry.onClick,
			children: [
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: "→"
				}),
				" ",
				retry.label
			]
		})]
	});
}
// Source/Component/UI/Breadcrumb.tsx
/**
* Breadcrumb - where this page sits in the document.
*
* ─── THE SITE'S TRAIL IS THE PRINTED FORM ────────────────────────────────
* `Component/Route/Trail.astro` prints `/HOME → /DOC → /LAYER` and it is the
* document's own statement of position. The kit's breadcrumb is the same statement
* with the kit's markup, so it wears the trail's register rather than a web nav's:
* mono, tracked, `/` before every place, `→` between them (drawn by the
* stylesheet, so a call site cannot lose the grammar).
*
* ─── THE THREE STATES THE KIT DID NOT HAVE ───────────────────────────────
*
*   MISSING   a crumb whose route is gone. The place is named, the link is not
*             offered, and the mark is a strikethrough - a tombstone in the record
*             grammar, never a dead link.
*   TOO MANY  a trail of nine places does not fit a 360px band. `BreadcrumbCollapse`
*             prints the first, an ellipsis and the last three, and the ellipsis is
*             a real button whose title lists the places it folded away - because a
*             collapse that cannot be undone is a trail that lost the middle of the
*             document.
*   CURRENT   the page itself: ink, and the 2px accent bar at its foot, which is the
*             site's active-route marker and a keeper.
*/
function Breadcrumb({ ...props }) {
	return /* @__PURE__ */ jsx("nav", {
		"aria-label": "breadcrumb",
		"data-slot": "breadcrumb",
		...props
	});
}
function BreadcrumbList({ className, ...props }) {
	return /* @__PURE__ */ jsx("ol", {
		"data-slot": "breadcrumb-list",
		className: cn("text-muted-foreground flex flex-wrap items-center gap-1.5 break-words sm:gap-2.5", className),
		...props
	});
}
function BreadcrumbItem({ className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "breadcrumb-item",
		className: cn("inline-flex items-center gap-0", className),
		...props
	});
}
function BreadcrumbLink({ asChild, className, state, ...props }) {
	return /* @__PURE__ */ jsx(asChild ? Slot : "a", {
		"data-slot": "breadcrumb-link",
		"data-state": state,
		className: cn("hover:text-foreground transition-colors", className),
		...props
	});
}
function BreadcrumbPage({ className, ...props }) {
	return /* @__PURE__ */ jsx("span", {
		"data-slot": "breadcrumb-page",
		role: "link",
		"aria-disabled": "true",
		"aria-current": "page",
		className: cn("text-foreground font-normal", className),
		...props
	});
}
function BreadcrumbSeparator({ children, className, ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "breadcrumb-separator",
		role: "presentation",
		"aria-hidden": "true",
		className: cn("[&>svg]:size-3.5", className),
		...props,
		children: children ?? /* @__PURE__ */ jsx(lucide.ChevronRight, {})
	});
}
/**
* BreadcrumbCollapse - the trail that does not fit.
*
* The ellipsis is a button, not a glyph: its `title` names the places it folded, so
* the middle of the trail is one hover away rather than gone. It is not a
* disclosure - a trail is a statement of position, and opening it would move the
* page - so the hidden places are named in the title and nowhere else.
*/
function BreadcrumbCollapse({ items, tail = 2, className }) {
	const Fits = items.length <= tail + 2;
	const Head = items[0];
	const Rest = Fits ? items.slice(1) : items.slice(-tail);
	const Folded = Fits ? [] : items.slice(1, items.length - tail);
	const Place = (Item, Last) => /* @__PURE__ */ jsxs(React.Fragment, { children: [/* @__PURE__ */ jsx(BreadcrumbItem, { children: Item.href === void 0 || Last ? /* @__PURE__ */ jsx(BreadcrumbPage, { children: Item.label }) : /* @__PURE__ */ jsx(BreadcrumbLink, {
		href: Item.href,
		state: Item.missing ? "missing" : void 0,
		children: Item.label
	}) }), Last ? null : /* @__PURE__ */ jsx(BreadcrumbSeparator, {})] }, `${Item.label}-${Item.href ?? "here"}`);
	return /* @__PURE__ */ jsx(Breadcrumb, {
		className,
		children: /* @__PURE__ */ jsxs(BreadcrumbList, { children: [
			Head === void 0 ? null : Place(Head, items.length === 1),
			Folded.length === 0 ? null : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(BreadcrumbItem, { children: /* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "BreadcrumbCollapse__More",
				title: Folded.map((Item) => Item.label).join(" / "),
				children: ["⋯", /* @__PURE__ */ jsx("span", {
					className: "sr-only",
					children: `${Folded.length} more places`
				})]
			}) }), /* @__PURE__ */ jsx(BreadcrumbSeparator, {})] }),
			Rest.map((Item, Index) => Place(Item, Index === Rest.length - 1))
		] })
	});
}
// Source/Component/UI/Calendar.tsx
/**
* Calendar - a month, printed.
*
* ─── THE VERDICT, STATED WHERE IT IS MADE ────────────────────────────────
* The calendar is the one component in the family the document has no surface for
* yet, and the honest answer is not "delete it". A dossier of this kind carries
* dated facts - release dates, the `as of` on every measurement, the age of a stale
* record - and a date's meaning is its NEIGHBOURS. `14 NOV` is a fact; a month with
* the 14th marked and the four days around it is the fact's context. So the month
* stays, and it is given the form the rest of the document already uses: a matrix of
* days, a head of weekday names, one hairline, no radius.
*
* ─── WHAT IT IS NOT FOR ──────────────────────────────────────────────────
* Picking a booking. The site has no scheduling surface, no form asks for a date,
* and a calendar in a filter would be a fifth control on a bar that has four. The
* month is a PLATE - a figure of a period - and `CalendarPlate` is that form.
*
* ─── THE STATES ──────────────────────────────────────────────────────────
*   empty      the month has no events: the days print and the plate says the month
*              is empty, which is a fact about the period and not a failure.
*   unavailable  the period's facts have not arrived: the plate prints
*              `UNAVAILABLE` and the month still prints, because the calendar of a
*              month is known even when what happened in it is not.
*   disabled   a day outside the window: quiet, and it refuses the press.
*/
function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
	const DayPickerProps = {
		showOutsideDays,
		className: cn("p-3", className),
		classNames: {
			months: "flex flex-col sm:flex-row gap-2",
			month: "flex flex-col gap-4",
			caption: "flex justify-center pt-1 relative items-center w-full",
			caption_label: "font-medium",
			nav: "flex items-center gap-1",
			nav_button: cn(ButtonVariants({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100"),
			nav_button_previous: "absolute left-1",
			nav_button_next: "absolute right-1",
			table: "w-full border-collapse space-x-1",
			head_row: "flex",
			head_cell: "text-muted-foreground flat w-8 font-normal text-sm",
			row: "flex w-full mt-2",
			cell: cn("relative p-0 text-center focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-accent [&:has([aria-selected].day-range-end)]:rounded-none", props.mode === "range" ? "[&:has(>.day-range-end)]:rounded-none [&:has(>.day-range-start)]:rounded-none first:[&:has([aria-selected])]:rounded-none last:[&:has([aria-selected])]:rounded-none" : "[&:has([aria-selected])]:rounded-none"),
			day: cn(ButtonVariants({ variant: "ghost" }), "size-8 p-0 font-normal aria-selected:opacity-100"),
			day_range_start: "day-range-start aria-selected:bg-primary aria-selected:text-primary-foreground",
			day_range_end: "day-range-end aria-selected:bg-primary aria-selected:text-primary-foreground",
			day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
			day_today: "CalendarDay--today bg-accent text-accent-foreground",
			day_outside: "day-outside text-muted-foreground aria-selected:text-muted-foreground",
			day_disabled: "text-muted-foreground opacity-50",
			day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
			day_hidden: "invisible",
			...classNames
		},
		icons: {
			Chevron: lucide.ChevronLeft,
			ChevronLeft: lucide.ChevronLeft,
			ChevronRight: lucide.ChevronRight
		},
		...props
	};
	return /* @__PURE__ */ jsx(DayPicker, { ...DayPickerProps });
}
/**
* CalendarPlate - the month as a plate, with its register and its adverse arms.
*
* The month always prints: which days a month has is known before what happened on
* them is. What the state changes is the note beside the register - `◎ NO MARK` for
* an empty month, `◎ UNAVAILABLE` for one whose facts have not arrived - and the
* `note` prop prints the sentence at the plate's foot. An empty month is a fact
* about the period, not a failure of the page.
*/
function CalendarPlate({ label, period, state, note, children, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("CalendarPlate", className),
		"data-state": state,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "CalendarPlate__Head",
				children: [/* @__PURE__ */ jsxs("p", {
					className: "DisplayRegister",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Mark",
							"aria-hidden": "true",
							children: "#"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Label",
							children: label
						}),
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Rule",
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Value",
							children: period
						})
					]
				}), state === void 0 || state === "rest" ? null : /* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Note",
					children: state === "empty" ? "◎ NO MARK" : "◎ UNAVAILABLE"
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "CalendarPlate__Body",
				children
			}),
			note === void 0 ? null : /* @__PURE__ */ jsxs("p", {
				className: "CalendarPlate__Empty",
				children: [/* @__PURE__ */ jsx("span", {
					className: "MarkRelation",
					"aria-hidden": "true"
				}), note]
			})
		]
	});
}
// Source/Component/UI/Carousel.tsx
var CarouselContext = React.createContext(null);
function UseCarousel() {
	const context = React.useContext(CarouselContext);
	if (!context) throw new Error("UseCarousel must be used within a <Carousel />");
	return context;
}
function Carousel({ orientation = "horizontal", opts, setApi, plugins, className, children, peek, ...props }) {
	const [carouselRef, api] = useEmblaCarousel({
		...opts,
		axis: orientation === "horizontal" ? "x" : "y"
	}, plugins);
	const [canScrollPrev, setCanScrollPrev] = React.useState(false);
	const [canScrollNext, setCanScrollNext] = React.useState(false);
	const [index, setIndex] = React.useState(0);
	const [count, setCount] = React.useState(0);
	const onSelect = React.useCallback((api) => {
		if (!api) return;
		setCanScrollPrev(api.canScrollPrev());
		setCanScrollNext(api.canScrollNext());
		setIndex(api.selectedScrollSnap());
		setCount(api.scrollSnapList().length);
	}, []);
	const scrollPrev = React.useCallback(() => {
		api?.scrollPrev();
	}, [api]);
	const scrollNext = React.useCallback(() => {
		api?.scrollNext();
	}, [api]);
	const handleKeyDown = React.useCallback((event) => {
		if (event.key === "ArrowLeft") {
			event.preventDefault();
			scrollPrev();
		} else if (event.key === "ArrowRight") {
			event.preventDefault();
			scrollNext();
		} else if (event.key === "Home") {
			event.preventDefault();
			api?.scrollTo(0);
		} else if (event.key === "End") {
			event.preventDefault();
			api?.scrollTo(api.scrollSnapList().length - 1);
		}
	}, [
		api,
		scrollPrev,
		scrollNext
	]);
	React.useEffect(() => {
		if (!api || !setApi) return;
		setApi(api);
	}, [api, setApi]);
	React.useEffect(() => {
		if (!api) return;
		onSelect(api);
		api.on("reInit", onSelect);
		api.on("select", onSelect);
		return () => {
			api?.off("select", onSelect);
		};
	}, [api, onSelect]);
	/**
	* Reduced motion: re-init with a zero duration.
	*
	* Embla's movement is a transform on the track, so a stylesheet cannot shorten
	* it - the preference has to reach the library. The listener follows a change of
	* preference as well as its value at mount, because a reader can turn it on
	* while the page is open.
	*/
	React.useEffect(() => {
		if (!api || typeof window === "undefined") return;
		const Query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const Apply = () => {
			if (Query.matches) api.reInit({ duration: 0 });
			else api.reInit();
		};
		Apply();
		Query.addEventListener("change", Apply);
		return () => Query.removeEventListener("change", Apply);
	}, [api, opts?.duration]);
	return /* @__PURE__ */ jsx(CarouselContext.Provider, {
		value: {
			carouselRef,
			api,
			opts,
			orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
			scrollPrev,
			scrollNext,
			canScrollPrev,
			canScrollNext,
			index,
			count
		},
		children: /* @__PURE__ */ jsx("div", {
			onKeyDownCapture: handleKeyDown,
			className: cn("relative", className),
			role: "region",
			"aria-roledescription": "carousel",
			"data-slot": "carousel",
			"data-peek": peek ? "true" : void 0,
			...props,
			children
		})
	});
}
function CarouselContent({ className, ...props }) {
	const { carouselRef, orientation } = UseCarousel();
	return /* @__PURE__ */ jsx("div", {
		ref: carouselRef,
		className: "overflow-hidden",
		"data-slot": "carousel-content",
		children: /* @__PURE__ */ jsx("div", {
			className: cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className),
			...props
		})
	});
}
function CarouselItem({ className, ...props }) {
	const { orientation } = UseCarousel();
	return /* @__PURE__ */ jsx("div", {
		role: "group",
		"aria-roledescription": "slide",
		"data-slot": "carousel-item",
		className: cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className),
		...props
	});
}
function CarouselPrevious({ className, variant = "outline", size = "icon", ...props }) {
	const { orientation, scrollPrev, canScrollPrev } = UseCarousel();
	return /* @__PURE__ */ jsxs(Button, {
		"data-slot": "carousel-previous",
		variant,
		size,
		className: cn("absolute size-8 rounded-none", orientation === "horizontal" ? "top-1/2 -left-12 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", className),
		disabled: !canScrollPrev,
		onClick: scrollPrev,
		...props,
		children: [/* @__PURE__ */ jsx(ArrowLeft, {}), /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			children: "Previous slide"
		})]
	});
}
function CarouselNext({ className, variant = "outline", size = "icon", ...props }) {
	const { orientation, scrollNext, canScrollNext } = UseCarousel();
	return /* @__PURE__ */ jsxs(Button, {
		"data-slot": "carousel-next",
		variant,
		size,
		className: cn("absolute size-8 rounded-none", orientation === "horizontal" ? "top-1/2 -right-12 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", className),
		disabled: !canScrollNext,
		onClick: scrollNext,
		...props,
		children: [/* @__PURE__ */ jsx(ArrowRight, {}), /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			children: "Next slide"
		})]
	});
}
/**
* CarouselStatus - the position, printed.
*
* `# SLIDE / 02 OF 05` in the site's grammar, and `aria-live="polite"` so the change
* is announced once. A set of zero prints `00 OF 00`, which is the empty state's
* figure rather than a lie about a first slide.
*/
function CarouselStatus({ label, className }) {
	const { index, count } = UseCarousel();
	const Pad = (Value) => String(Value).padStart(2, "0");
	return /* @__PURE__ */ jsxs("div", {
		className: cn("CarouselStatus", className),
		"aria-live": "polite",
		children: [/* @__PURE__ */ jsxs("p", {
			className: "DisplayRegister",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Mark",
					"aria-hidden": "true",
					children: "#"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Label",
					children: label ?? "SLIDE"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Rule",
					"aria-hidden": "true",
					children: "/"
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "DisplayRegister__Value",
					children: [
						count === 0 ? "00" : Pad(index + 1),
						" OF ",
						Pad(count)
					]
				})
			]
		}), /* @__PURE__ */ jsx(CarouselDots, {})]
	});
}
/**
* CarouselDots - the set as marks.
*
* A square per slide, filled at the current one, at the size of a state's mark
* (8px). `aria-hidden`: the status line is the accessible statement.
*/
function CarouselDots() {
	const { count, index } = UseCarousel();
	if (count <= 1) return null;
	return /* @__PURE__ */ jsx("span", {
		className: "CarouselDots",
		"aria-hidden": "true",
		children: Array.from({ length: count }, (_, Position) => /* @__PURE__ */ jsx("span", {
			className: "CarouselDots__Dot",
			"data-active": Position === index
		}, Position))
	});
}
/**
* CarouselEmpty - the set with nothing in it.
*
* A carousel of zero slides renders a frame, two disabled arrows and no content.
* That is a control that answers nothing, which the site's grammar forbids, so the
* empty arm replaces the track entirely and says what the set would have held.
*/
function CarouselEmpty({ statement, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("DisplayAbsent", className),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "DisplayAbsent__Mark",
				"aria-hidden": "true",
				children: "◎"
			}),
			/* @__PURE__ */ jsx("span", {
				className: "DisplayAbsent__Word",
				children: "SLIDE / 00"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "DisplayAbsent__Statement",
				children: statement
			})
		]
	});
}
// Source/Component/UI/Chart.tsx
var THEMES = { light: "" };
var ChartContext = React.createContext(null);
function ChartContainer({ id, className, children, config, ...props }) {
	const UniqueId = React.useId();
	const ChartId = `chart-${id || UniqueId.replace(/:/g, "")}`;
	return /* @__PURE__ */ jsx(ChartContext.Provider, {
		value: { config },
		children: /* @__PURE__ */ jsxs("div", {
			"data-slot": "chart",
			"data-chart": ChartId,
			className: cn("[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_line]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_line]:stroke-border flex aspect-video justify-center [&_.recharts-cartesian-grid_line]:stroke-[color-mix(in_srgb,var(--Border)_50%,transparent)] [&_.recharts-dot]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:stroke-transparent [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden", className),
			...props,
			children: [/* @__PURE__ */ jsx(ChartStyle, {
				id: ChartId,
				config
			}), /* @__PURE__ */ jsx(RechartsPrimitive.ResponsiveContainer, { children })]
		})
	});
}
var ChartStyle = ({ id, config }) => {
	const ColorConfig = Object.entries(config).filter(([, config]) => config.theme || config.color);
	if (!ColorConfig.length) return null;
	return /* @__PURE__ */ jsx("style", { dangerouslySetInnerHTML: { __html: Object.entries(THEMES).map(([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${ColorConfig.map(([key, ItemConfig]) => {
		const color = ItemConfig.theme?.[theme] || ItemConfig.color;
		return color ? ` --color-${key}: ${color};` : null;
	}).join("\n")}
}
`).join("\n") } });
};
/**
* ChartFrame - the document's frame around a figure.
*
* ─── WHY A CHART NEEDS A FRAME AT ALL ────────────────────────────────────
* A chart on this site is a claim, and a claim carries its register, its caption and
* its provenance. Without them the figure is a picture that could have come from
* anywhere; with them it is a plate from the same manual as every other plate. The
* frame prints `# MEASUREMENTS / 06` above the plot and the caption under it.
*
* The figure's state is published on `data-state` and nothing in the stylesheet
* answers it: the frame's edge, ink and fill are the same at every state, and the
* arm that states an absence is `ChartEmpty` inside the body. `data-state` is the
* hook a state rule would key on, not a treatment this component applies.
*
* ─── THE STATES ──────────────────────────────────────────────────────────
*   loading   the axes are printed and the bars are not: the shape of the figure is
*             known before its values are, which is the skeleton's own argument.
*   empty     no data: `ChartEmpty` says what would be plotted and why it is not.
*   partial   some points are `UNAVAILABLE` - a gap in the series is a gap, never a
*             zero, because a zero is a measurement.
*   stale     the figure's as-of is older than the page: the frame says the age and
*             the values stay visible.
*   rest      the figure at rest: the state a chart is in when nothing is wrong.
*   error     the figure could not be drawn at all.
*/
function ChartFrame({ label, count, caption, state, height = "16rem", children, className }) {
	return /* @__PURE__ */ jsxs("figure", {
		className: cn("ChartFrame", className),
		"data-slot": "chart-frame",
		"data-state": state,
		children: [
			/* @__PURE__ */ jsx("figcaption", {
				className: "ChartFrame__Head",
				children: /* @__PURE__ */ jsxs("p", {
					className: "DisplayRegister",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Mark",
							"aria-hidden": "true",
							children: "#"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Label",
							children: label
						}),
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Rule",
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "DisplayRegister__Value",
							children: count
						})
					]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "ChartFrame__Body",
				style: { height },
				children
			}),
			caption === void 0 ? null : /* @__PURE__ */ jsxs("p", {
				className: "ChartFrame__Caption",
				children: [/* @__PURE__ */ jsx("span", {
					className: "MarkRelation",
					"aria-hidden": "true"
				}), caption]
			})
		]
	});
}
/**
* ChartEmpty - a figure with no data.
*
* A chart of nothing is a set of axes, which is a claim that the scale is known and
* the values are not. The empty arm says that in words instead of drawing it: the
* `◎` mark, the word `NO SERIES`, what would be plotted and why it is not.
*/
function ChartEmpty({ statement, cause, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("ChartEmpty", className),
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "DisplayRegister",
				children: [/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Mark",
					"aria-hidden": "true",
					children: "◎"
				}), /* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Label",
					children: "NO SERIES"
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "TableEmpty__Statement",
				children: statement
			}),
			/* @__PURE__ */ jsx("p", {
				className: "TableEmpty__Cause",
				children: cause
			})
		]
	});
}
// Source/Component/UI/Pagination.tsx
/**
* Pagination - which slice of a long set is printed.
*
* ─── THE FIGURE IS THE POINT ─────────────────────────────────────────────
* The kit's pagination is a row of links. A reader who cannot see the total cannot
* tell whether they are near the end, so the family's form is a register line and
* then the row: `# PAGE / 03 OF 12` with the slice it is showing
* (`SHOWING 25-36 OF 137`). `PaginationStatus` is that line, and it prints
* `UNAVAILABLE` for a total the page does not know - never `0`, never a guess.
*
* ─── THE STATES ──────────────────────────────────────────────────────────
*
*   ONE PAGE    `PAGE / 01 OF 01`, both arrows disabled. A control that hides
*               itself when there is one page is a control the reader has to
*               learn twice; it stays and states the set's size.
*   MANY PAGES  a window of five numbers with an ellipsis at each open end -
*               `PaginationRange`, derived from the total, so a set of two hundred
*               prints the same seven cells as a set of twelve.
*   UNKNOWN     the total has not arrived: the arrows are offered, the figure says
*               `UNAVAILABLE`, and the count is not invented.
*
* ─── ON PAPER ────────────────────────────────────────────────────────────
* A pagination control prints links to pages that are not printed. The printed
* sheet prints all its rows instead, so the control is hidden in print and the
* table's register carries the figure.
*/
function Pagination({ className, ...props }) {
	return /* @__PURE__ */ jsx("nav", {
		role: "navigation",
		"aria-label": "pagination",
		"data-slot": "pagination",
		className: cn("mx-auto flex w-full justify-center", className),
		...props
	});
}
function PaginationContent({ className, ...props }) {
	return /* @__PURE__ */ jsx("ul", {
		"data-slot": "pagination-content",
		className: cn("flex flex-row items-center gap-1", className),
		...props
	});
}
function PaginationItem({ ...props }) {
	return /* @__PURE__ */ jsx("li", {
		"data-slot": "pagination-item",
		...props
	});
}
function PaginationLink({ className, isActive, size = "icon", ...props }) {
	return /* @__PURE__ */ jsx("a", {
		"aria-current": isActive ? "page" : void 0,
		"data-slot": "pagination-link",
		"data-active": isActive,
		className: cn(ButtonVariants({
			variant: isActive ? "outline" : "ghost",
			size
		}), className),
		...props
	});
}
function PaginationPrevious({ className, ...props }) {
	return /* @__PURE__ */ jsxs(PaginationLink, {
		"aria-label": "Go to previous page",
		size: "default",
		className: cn("gap-1 px-[var(--Spacing2Point5)] sm:pl-[var(--Spacing2Point5)]", className),
		...props,
		children: [/* @__PURE__ */ jsx(lucide.ChevronLeft, {}), /* @__PURE__ */ jsx("span", {
			className: "hidden sm:block",
			children: "Previous"
		})]
	});
}
function PaginationNext({ className, ...props }) {
	return /* @__PURE__ */ jsxs(PaginationLink, {
		"aria-label": "Go to next page",
		size: "default",
		className: cn("gap-1 px-[var(--Spacing2Point5)] sm:pr-[var(--Spacing2Point5)]", className),
		...props,
		children: [/* @__PURE__ */ jsx("span", {
			className: "hidden sm:block",
			children: "Next"
		}), /* @__PURE__ */ jsx(lucide.ChevronRight, {})]
	});
}
function PaginationEllipsis({ className, ...props }) {
	return /* @__PURE__ */ jsxs("span", {
		"aria-hidden": true,
		"data-slot": "pagination-ellipsis",
		className: cn("flex size-9 items-center justify-center", className),
		...props,
		children: [/* @__PURE__ */ jsx(lucide.MoreHorizontal, { className: "size-4" }), /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			children: "More pages"
		})]
	});
}
/**
* PaginationStatus - the register line above the row.
*
* `# PAGE / 03 OF 12` is a register, so it prints the mark, the label, the rule and
* the count in that order. The count is the caller's, because only the caller knows
* whether the total is known - and a total it does not know prints `UNAVAILABLE`.
*/
function PaginationStatus({ page, total, range, className }) {
	const Pad = (Value) => String(Value).padStart(2, "0");
	return /* @__PURE__ */ jsxs("div", {
		className: cn("PaginationStatus", className),
		children: [/* @__PURE__ */ jsxs("p", {
			className: "DisplayRegister",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Mark",
					"aria-hidden": "true",
					children: "#"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Label",
					children: "PAGE"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Rule",
					"aria-hidden": "true",
					children: "/"
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "DisplayRegister__Value",
					children: [
						Pad(page),
						" OF",
						" ",
						total === void 0 ? "UNAVAILABLE" : Pad(total)
					]
				})
			]
		}), range === void 0 ? null : /* @__PURE__ */ jsx("span", {
			className: "PaginationStatus__Range",
			children: range
		})]
	});
}
/**
* PaginationRange - the window of numbers, and the ellipses it needs.
*
* A set of two hundred prints seven cells: the first, an ellipsis, three around the
* current page, an ellipsis, the last. The ellipsis is a glyph and not a control -
* a "jump" that asked for a number would be a second way to do what the numbers
* already do.
*/
function PaginationRange({ page, total, window = 1, hrefOf }) {
	const Pages = /* @__PURE__ */ new Set([1, total]);
	for (let Offset = -window; Offset <= window; Offset += 1) {
		const Candidate = page + Offset;
		if (Candidate >= 1 && Candidate <= total) Pages.add(Candidate);
	}
	const Sorted = [...Pages].sort((A, B) => A - B);
	const Rows = [];
	Sorted.forEach((Value, Index) => {
		const Previous = Sorted[Index - 1];
		if (Previous !== void 0 && Value - Previous > 1) Rows.push(/* @__PURE__ */ jsx(PaginationItem, { children: /* @__PURE__ */ jsx(PaginationEllipsis, {}) }, `gap-${Value}`));
		Rows.push(/* @__PURE__ */ jsx(PaginationItem, { children: /* @__PURE__ */ jsx(PaginationLink, {
			href: hrefOf(Value),
			isActive: Value === page,
			children: String(Value).padStart(2, "0")
		}) }, Value));
	});
	return /* @__PURE__ */ jsx(Fragment, { children: Rows });
}
// Source/Component/UI/Progress.tsx
var Progress = React.forwardRef(({ className, value, label, showValue = true, state, unit = "STEPS", max = 100, ...props }, Ref) => {
	const Root = /* @__PURE__ */ jsx(ProgressPrimitive.Root, {
		ref: Ref,
		"data-slot": "progress",
		max,
		value,
		className: cn("flat relative h-2 w-full overflow-hidden bg-[color-mix(in_srgb,var(--Primary)_20%,transparent)]", className),
		...props,
		children: /* @__PURE__ */ jsx(ProgressPrimitive.Indicator, {
			"data-slot": "progress-indicator",
			className: "bg-primary h-full w-full flex-1 transition-all",
			style: state === "loading" || state === "partial" ? void 0 : { transform: `translateX(-${100 - (value || 0)}%)` }
		})
	});
	if (label === void 0) return Root;
	const Total = state === "partial" || state === "loading" ? "UNAVAILABLE" : String(max);
	const Shown = String(value ?? 0).padStart(2, "0");
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "progress-block",
		"data-state": state,
		children: [/* @__PURE__ */ jsxs("p", {
			className: "DisplayRegister",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Mark",
					"aria-hidden": "true",
					children: "#"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Label",
					children: label
				}),
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Rule",
					"aria-hidden": "true",
					children: "/"
				}),
				showValue ? /* @__PURE__ */ jsxs("span", {
					className: "DisplayRegister__Value",
					children: [
						Shown,
						" OF ",
						Total
					]
				}) : null,
				/* @__PURE__ */ jsx("span", {
					className: "DisplayRegister__Note",
					children: unit
				})
			]
		}), Root]
	});
});
Progress.displayName = "Progress";
// Source/Component/UI/Resizable.tsx
function ResizablePanelGroup({ className, register, children, onLayoutChange, ...props }) {
	const [Sizes, SetSizes] = React.useState([]);
	const HandleLayout = React.useCallback((Layout) => {
		SetSizes(Object.values(Layout));
		onLayoutChange?.(Layout);
	}, [onLayoutChange]);
	const Group_ = /* @__PURE__ */ jsx(Group, {
		"data-slot": "resizable-panel-group",
		onLayoutChange: HandleLayout,
		className: cn("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className),
		...props,
		children
	});
	if (register === void 0) return Group_;
	return /* @__PURE__ */ jsxs("div", {
		className: "ResizableFrame",
		children: [/* @__PURE__ */ jsxs("p", {
			className: "ResizableRatio",
			children: [
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: "#"
				}),
				" ",
				register,
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: " / "
				}),
				Sizes.length === 0 ? "UNAVAILABLE" : Sizes.map((Size) => String(Math.round(Size)).padStart(2, "0")).join(" ")
			]
		}), Group_]
	});
}
function ResizablePanel({ ...props }) {
	return /* @__PURE__ */ jsx(Panel, {
		"data-slot": "resizable-panel",
		...props
	});
}
function ResizableHandle({ withHandle, label, className, ...props }) {
	return /* @__PURE__ */ jsx(Separator$1, {
		"data-slot": "resizable-handle",
		"aria-label": label,
		className: cn("bg-border focus-visible:ring-ring relative flex w-px items-center justify-center after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:translate-x-0 data-[panel-group-direction=vertical]:after:-translate-y-1/2 [&[data-panel-group-direction=vertical]>div]:rotate-90", className),
		...props,
		children: withHandle && /* @__PURE__ */ jsx("div", {
			className: "bg-border z-10 flex h-4 w-3 items-center justify-center rounded-none border",
			children: /* @__PURE__ */ jsx(lucide.GripVerticalIcon, { className: "size-2.5" })
		})
	});
}
// Source/Component/UI/ScrollArea.tsx
/**
* ScrollArea - a window onto content taller than its frame.
*
* ─── THREE THINGS THE KIT DID NOT HAVE ───────────────────────────────────
*
*   A FRAME     the frame div's one hairline, so a scroll area is an inset on the
*               field rather than a region of the page that happens to be shorter
*               than its content. The hairline is on `.ScrollAreaFrame`, not on the
*               viewport, because the head above the viewport is inside the frame.
*   A FIGURE    `# LEDGER / 24 ROWS` above the frame. A reader cannot see how much
*               is behind the fold, and a scrollbar's length is a proportion, not a
*               count. `ScrollAreaFrame` prints the count and the "more" mark.
*   A PRINT RULE  paper has no scroll. The viewport opens in print and every row
*               prints - a scroll that hides rows on paper is a document with
*               missing rows, which is the one thing a dossier may not have.
*
* ─── THE THUMB IS A RULE ─────────────────────────────────────────────────
* No pill, no radius, no fade: the thumb is the `--Divider` rule (`--state-rule-strong`,
* 20 % ink) in the 10px track less its 1px padding, so it reads 8px wide - a rule, not
* a lozenge. The scroll area is an instrument, and an instrument's parts are rules.
*/
function ScrollArea({ className, children, ...props }) {
	return /* @__PURE__ */ jsxs(ScrollAreaPrimitive.Root, {
		"data-slot": "scroll-area",
		className: cn("relative", className),
		...props,
		children: [
			/* @__PURE__ */ jsx(ScrollAreaPrimitive.Viewport, {
				"data-slot": "scroll-area-viewport",
				className: "size-full rounded-none outline-hidden transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] focus-visible:outline-1",
				children
			}),
			/* @__PURE__ */ jsx(ScrollBar, {}),
			/* @__PURE__ */ jsx(ScrollAreaPrimitive.Corner, {})
		]
	});
}
function ScrollBar({ className, orientation = "vertical", ...props }) {
	return /* @__PURE__ */ jsx(ScrollAreaPrimitive.ScrollAreaScrollbar, {
		"data-slot": "scroll-area-scrollbar",
		orientation,
		className: cn("flex touch-none p-px transition-colors select-none", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent", className),
		...props,
		children: /* @__PURE__ */ jsx(ScrollAreaPrimitive.ScrollAreaThumb, {
			"data-slot": "scroll-area-thumb",
			className: "flat bg-border relative flex-1"
		})
	});
}
/**
* ScrollAreaFrame - the framed scroll area, with its register.
*
* The register is above the frame and outside the viewport, so it does not scroll
* away with the rows it counts. That is the whole reason this wrapper exists: a
* count inside the scroll would be a count the reader loses at the first wheel
* turn.
*/
function ScrollAreaFrame({ label, count, unit = "ROWS", height = "18rem", children, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("ScrollAreaFrame", className),
		children: [/* @__PURE__ */ jsxs("div", {
			className: "ScrollAreaFrame__Head",
			children: [/* @__PURE__ */ jsxs("p", {
				className: "DisplayRegister",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "DisplayRegister__Mark",
						"aria-hidden": "true",
						children: "#"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "DisplayRegister__Label",
						children: label
					}),
					/* @__PURE__ */ jsx("span", {
						className: "DisplayRegister__Rule",
						"aria-hidden": "true",
						children: "/"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "DisplayRegister__Value",
						children: count
					}),
					/* @__PURE__ */ jsx("span", {
						className: "DisplayRegister__Note",
						children: unit
					})
				]
			}), /* @__PURE__ */ jsxs("span", {
				className: "ScrollAreaFrame__More",
				children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: "→"
				}), " SCROLL"]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "ScrollAreaFrame__Body",
			children: /* @__PURE__ */ jsx(ScrollArea, {
				style: { height },
				children
			})
		})]
	});
}
// Source/Component/UI/Separator.tsx
var Separator = React.forwardRef(({ className, orientation = "horizontal", decorative = true, weight, spaced, ...props }, Ref) => /* @__PURE__ */ jsx(SeparatorPrimitive.Root, {
	ref: Ref,
	"data-slot": "separator-root",
	"data-weight": weight,
	"data-spaced": spaced ? "true" : void 0,
	decorative,
	orientation,
	className: cn("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", className),
	...props
}));
Separator.displayName = "Separator";
/**
* SeparatorLabel - the rule that names what it separates.
*
* `# WHAT CHANGES / 04` is a register, so it prints the mark, the label, the
* separator and the count in that order - the same order `RecordBand` and
* `TableRegister` print. The two rules on either side are the seam itself, so the
* label sits in the rule rather than above it.
*/
function SeparatorLabel({ label, count, note, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("SeparatorLabel", className),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "SeparatorLabel__Rule",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "SeparatorLabel__Text",
				children: [
					/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: "#"
					}),
					" ",
					label,
					count === void 0 ? null : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: " / "
					}), /* @__PURE__ */ jsx("span", {
						className: "SeparatorLabel__Note",
						children: count
					})] })
				]
			}),
			note === void 0 ? null : /* @__PURE__ */ jsx("span", {
				className: "SeparatorLabel__Note",
				children: note
			}),
			/* @__PURE__ */ jsx("span", {
				className: "SeparatorLabel__Rule",
				"aria-hidden": "true"
			})
		]
	});
}
// Source/Component/UI/Sonner.tsx
/**
* Sonner - a receipt for an action that has already happened.
*
* ─── A TOAST IS THE SHORTEST RECORD THE SITE PRINTS ──────────────────────
* It has the record's four parts at the size of a slip at the corner: the state
* word, the one sentence, the provenance, and - when the action can be taken back -
* the undo. So the toaster is themed as the slip (`--Popover` fill, one `--Divider`
* edge, radius 0, no shadow) and `SonnerReceipt` prints the same anatomy inline,
* where it can be read without pressing anything.
*
* ─── A RECEIPT THAT OUTLIVES ITS SUBJECT IS A RECEIPT THAT LIES ──────────
* The family's one behavioural rule: a receipt is dismissed when the action it
* describes is undone, and an undo dismisses the receipt it undoes. `Notify.receipt`
* returns the id so a caller can do exactly that, and `Notify.dismiss` is the one
* way to take it back.
*
* ─── NO TWO-SECOND RECEIPTS ──────────────────────────────────────────────
* Four seconds by default, not two: a sentence a reader has to read twice is not a
* receipt, and the site's own copy is measured, not clipped. `Notify.failed` stands
* for six - a refusal carries a cause and a door, which is two sentences.
*/
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ jsx(Toaster$1, {
		theme: "light",
		className: "toaster group",
		style: {
			"--normal-bg": "var(--Popover)",
			"--normal-text": "var(--PopoverForeground)",
			"--normal-border": "var(--Border)"
		},
		...props
	});
};
/**
* Notify - the family's receipts, in the record grammar.
*
* `Notify.receipt` prints `STATE ␁ LINE` with an optional undo, and returns the
* toast's id so the caller can dismiss it when the action it describes is undone.
* `Notify.dismiss` is that dismissal, and `Notify.clear` takes every receipt off the
* page - which is what a route change should do, because a receipt for an action on
* the page you just left is a receipt about the wrong page.
*/
var Notify = {
	receipt({ state, line, undo, duration = 4e3 }) {
		return toast(`${state}\u2001${line}`, {
			duration,
			...undo === void 0 ? {} : { action: {
				label: undo.label,
				onClick: undo.onClick
			} }
		});
	},
	/** A failed action: the destructive ink on the receipt's leading edge. */
	failed(line, undo) {
		return toast.error(`UNAVAILABLE\u2001${line}`, {
			duration: 6e3,
			...undo === void 0 ? {} : { action: {
				label: undo.label,
				onClick: undo.onClick
			} }
		});
	},
	/** A completed action: the accent on the receipt's leading edge. */
	verified(line, undo) {
		return toast.success(`VERIFIED\u2001${line}`, {
			duration: 4e3,
			...undo === void 0 ? {} : { action: {
				label: undo.label,
				onClick: undo.onClick
			} }
		});
	},
	dismiss(id) {
		toast.dismiss(id);
	},
	clear() {
		toast.dismiss();
	}
};
/**
* SonnerReceipt - the receipt, printed inline.
*
* The same anatomy as the toast, at the same register, without the fixed position:
* a reader with JS off, or a sheet that must show the state without asking anyone to
* press a button, prints this.
*/
function SonnerReceipt({ state, line, action, type = "default", className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("SonnerReceipt", className),
		"data-type": type,
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "SonnerReceipt__Head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "SonnerReceipt__Mark",
					"aria-hidden": "true",
					children: "#"
				}), /* @__PURE__ */ jsx("span", {
					className: "SonnerReceipt__Word",
					children: state
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "SonnerReceipt__Line",
				children: line
			}),
			action === void 0 ? null : /* @__PURE__ */ jsxs("span", {
				className: "SonnerReceipt__Action",
				children: [/* @__PURE__ */ jsx("span", {
					className: "MarkRelation",
					"aria-hidden": "true"
				}), action]
			})
		]
	});
}
// Source/Component/UI/Tabs.tsx
/**
* Tabs - sibling views of one subject, one visible at a time.
*
* ─── THE TWO STATES RADIX CANNOT GIVE ─────────────────────────────────────
* Radix gives the strip its behaviour: one tab stop for the group, arrow keys,
* Home and End, `aria-selected` on the chosen tab and `hidden` on every panel but
* one. What it cannot give is the two states a strip meets on a real page:
*
*   NO TABS FIT     the labels are wider than the band. The strip scrolls
*                   sideways, and a readout at its trailing edge prints how many
*                   tabs are past the edge - measured, not guessed, from the
*                   triggers' own rects. Zero hides the readout, because a strip
*                   that says `→ 0 MORE` is a strip that talks to itself.
*   KEYBOARD PAST THE EDGE   an arrow key can move the roving tab stop onto a tab
*                   the strip is hiding, and a reader would then be typing into
*                   something they cannot see. The strip scrolls the focused
*                   trigger into view on focus capture, so the keyboard path and
*                   the pointer path see the same strip.
*
* ─── THE OVERFLOW IS A READOUT, NOT A CONTROL ────────────────────────────
* A "more" button at the edge would be a second scroller, and the second scroller
* would disagree with the first. The readout is `aria-hidden` and takes no
* pointer: the tabs are all in the accessibility tree whether or not they are
* past the edge, and the count is a visual affordance for the reader who can see
* the strip is cut.
*
* ─── ON PAPER EVERY PANEL PRINTS ─────────────────────────────────────────
* A tab strip is a control, and paper cannot be clicked. So the list is hidden in
* print and every panel prints under its own name (`data-label`), which is why
* `TabsContent` takes a `label`. Printing one panel of four would be printing a
* quarter of the document.
*/
function Tabs({ className, ...props }) {
	return /* @__PURE__ */ jsx(TabsPrimitive.Root, {
		"data-slot": "tabs",
		className: cn("flex flex-col gap-2", className),
		...props
	});
}
var TabsList = React.forwardRef(({ className, children, overflow = "scroll", label, ...props }, Ref) => {
	const ListRef = React.useRef(null);
	/** How many triggers are past the strip's trailing edge. */
	const [Past, SetPast] = React.useState(0);
	const Measure = React.useCallback(() => {
		const List = ListRef.current;
		if (!List) return;
		const Edge = List.getBoundingClientRect().right;
		const Triggers = [...List.querySelectorAll("[data-slot=\"tabs-trigger\"]")];
		SetPast(Triggers.filter((Trigger) => Trigger.getBoundingClientRect().right > Edge + 1).length);
	}, []);
	React.useEffect(() => {
		Measure();
		const List = ListRef.current;
		if (!List) return;
		const Observer = new ResizeObserver(Measure);
		Observer.observe(List);
		List.addEventListener("scroll", Measure, { passive: true });
		return () => {
			Observer.disconnect();
			List.removeEventListener("scroll", Measure);
		};
	}, [Measure]);
	/**
	* A focused tab is scrolled into the strip.
	*
	* The roving tab stop is Radix's, so an arrow key can land on a tab the strip
	* is hiding. `nearest` moves the strip the shortest distance that makes the
	* tab visible and does nothing when it already is - which is why this can run
	* on every focus without shifting a strip that did not need to move.
	*/
	const Reveal = React.useCallback((Event) => {
		const Target = Event.target;
		if (Target?.dataset["slot"] !== "tabs-trigger") return;
		Target.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "tabs-track",
		"data-overflow": overflow,
		className: "relative flex items-stretch",
		children: [/* @__PURE__ */ jsx(TabsPrimitive.List, {
			ref: (Node) => {
				ListRef.current = Node;
				if (typeof Ref === "function") Ref(Node);
				else if (Ref) Ref.current = Node;
			},
			"data-slot": "tabs-list",
			"aria-label": label,
			onFocusCapture: Reveal,
			className: cn("flat bg-muted text-muted-foreground flex inline-flex h-9 w-fit items-center justify-center p-1", className),
			...props,
			children
		}), /* @__PURE__ */ jsxs("span", {
			"data-slot": "tabs-overflow",
			"data-count": Past,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				children: "→"
			}), ` ${Past} MORE`]
		})]
	});
});
TabsList.displayName = "TabsList";
function TabsTrigger({ className, ...props }) {
	return /* @__PURE__ */ jsx(TabsPrimitive.Trigger, {
		"data-slot": "tabs-trigger",
		className: cn("h-[calc(100% - 1px)] flat text-foreground focus-visible:border-ring focus-visible:outline-ring data-[state=active]:bg-card inline-flex flex-1 items-center justify-center gap-2 border border-transparent px-2 py-1 font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
		...props
	});
}
var TabsContent = React.forwardRef(({ className, label, ...props }, Ref) => /* @__PURE__ */ jsx(TabsPrimitive.Content, {
	ref: Ref,
	"data-slot": "tabs-content",
	"data-label": label,
	className: cn("flex-1 outline-hidden", className),
	...props
}));
TabsContent.displayName = "TabsContent";
/**
* TabsEmpty - a strip with no views on it.
*
* An empty tab strip renders a track with nothing to choose, which is a control that
* answers nothing. The empty arm replaces the track and says what the set would have
* held - the same three-part absence the table's empty row prints.
*/
function TabsEmpty({ statement, cause, className }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("DisplayAbsent", className),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "DisplayAbsent__Mark",
				"aria-hidden": "true",
				children: "◎"
			}),
			/* @__PURE__ */ jsx("span", {
				className: "DisplayAbsent__Word",
				children: "NO VIEW"
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "DisplayAbsent__Statement",
				children: [statement, cause === void 0 ? null : ` ${cause}`]
			})
		]
	});
}
// Source/Component/Specimen/SpecimenDisplay.tsx
/**
* SpecimenDisplay - the display family, printed live.
*
* ─── WHY EVERY ROW IS A REAL COMPONENT ───────────────────────────────────
* The sheet's doctrine: a part with states is shown with its states, because a
* screenshot of a component cannot be composed with. So every row mounts the kit's
* own primitive at the state the row names - the table at `dense`, the tab strip with
* nine labels in a narrow column, the accordion with its panel open, the progress bar
* at 7 of 12, the chart with four bars, the month with its marks.
*
* ─── THE RENDERER DECIDES NOTHING ────────────────────────────────────────
* A row states what it is, which part it exercises, when that state is right and the
* props its specimen needs; this file mounts it. That split is why the matrix and the
* rows cannot drift: both read `Content/Specimen/Display.ts`, and a state added there
* appears on both with no second edit.
*
* ─── THE ROW THAT MEASURES ITS CONTAINER ─────────────────────────────────
* The chart draws itself with `recharts`, which measures its container - so the row
* prints its own loading arm until the island has mounted, which is honest twice
* over: it is what the reader sees while the plot is measured, and it is the chart's
* own loading state printed by the component rather than faked by the sheet.
*/
/** Two digits, because every figure on this sheet is printed at a fixed width. */
var Pad = (Value) => String(Value).padStart(2, "0");
/** One row of the specimen table, keyed by the column names the row declares. */
var TableData = (Count, Columns) => {
	const Tiers = [
		{
			TIER: "CLOUD",
			PROTOCOL: "gRPC",
			FEATURES: "04",
			RELEASE: "0.4.1",
			DATE: "2026-11-14",
			CHANNEL: "PUBLIC",
			STATUS: "ACTIVE",
			ROUTE: "/Contents",
			LAYER: "Chrome"
		},
		{
			TIER: "PROVIDER",
			PROTOCOL: "IPC",
			FEATURES: "03",
			RELEASE: "0.4.0",
			DATE: "2026-10-02",
			CHANNEL: "PUBLIC",
			STATUS: "VERIFIED",
			ROUTE: "/Doc",
			LAYER: "Reading"
		},
		{
			TIER: "LOCAL-FIRST",
			PROTOCOL: "TCP",
			FEATURES: "05",
			RELEASE: "0.3.8",
			DATE: "2026-08-21",
			CHANNEL: "PRE-RELEASE",
			STATUS: "PREPARING",
			ROUTE: "/Download",
			LAYER: "Manifest"
		},
		{
			TIER: "ENTERPRISE",
			PROTOCOL: "WASM",
			FEATURES: "04",
			RELEASE: "0.3.6",
			DATE: "2026-07-09",
			CHANNEL: "PUBLIC",
			STATUS: "ARCHIVED",
			ROUTE: "/Portal",
			LAYER: "App"
		}
	];
	return Array.from({ length: Count }, (_, Index) => {
		const Base = Tiers[Index % Tiers.length];
		const Row = {};
		for (const Column of Columns) Row[Column] = Base[Column] ?? "UNAVAILABLE";
		if (Column(Columns, "RELEASE")) Row["RELEASE"] = `0.4.${String(Index + 1).padStart(2, "0")}`;
		return Row;
	});
};
/** Whether the table's head names a column. */
var Column = (Columns, Name) => Columns.includes(Name);
/** The table, at whatever state the row asked for. */
var TableStage = ({ Row }) => {
	const Columns = Row.columns ?? [
		"TIER",
		"PROTOCOL",
		"FEATURES"
	];
	const Data = TableData(Row.rows ?? 3, Columns);
	const Label = Row.register ?? "TIERS";
	const Empty = Data.length === 0;
	const Partial = Row.variant === "partial";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(TableRegister, {
		label: Label,
		count: Pad(Data.length),
		...Row.dense ? { note: "DENSE" } : {}
	}), /* @__PURE__ */ jsxs(Table, {
		density: Row.dense ? "dense" : "comfortable",
		sticky: Row.sticky ?? false,
		pinFirst: Row.sticky === true || Row.width === "narrow",
		bordered: true,
		...Row.sticky === true ? { height: "18rem" } : {},
		children: [
			/* @__PURE__ */ jsx(TableCaption, {
				register: {
					label: Label,
					count: Pad(Data.length),
					note: `${Columns.length} COLUMNS`
				},
				children: Empty ? "The head is the schema and it stays: a table that disappeared with its rows would hide the one fact it still knows." : `Read across: one ${Label.toLowerCase().replace(/s$/, "")} per row, one fact per column, and the register above carries the set's own length.`
			}),
			/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsx(TableRow, { children: Columns.map((Name) => /* @__PURE__ */ jsx(TableHead, { children: Name }, Name)) }) }),
			/* @__PURE__ */ jsx(TableBody, { children: Empty ? /* @__PURE__ */ jsx(TableEmpty, {
				colSpan: Columns.length,
				statement: "A tier is filed here once a protocol is bound to it.",
				cause: "No tier has been bound yet, so the set is empty rather than missing.",
				next: {
					label: "READ THE PROTOCOL SPINES",
					href: "/Doc"
				}
			}) : Data.map((Entry, Index) => /* @__PURE__ */ jsx(TableRow, { children: Columns.map((Name, ColumnIndex) => {
				const Value = Entry[Name] ?? "UNAVAILABLE";
				const Unknown = Partial && Index === 1 && ColumnIndex === 2;
				return /* @__PURE__ */ jsx(TableCell, {
					numeric: Name === "FEATURES",
					wrap: Name === "RELEASE",
					empty: Unknown,
					children: Unknown ? "UNAVAILABLE" : Value
				}, Name);
			}) }, Index)) })
		]
	})] });
};
var CardStage = ({ Row }) => {
	const State = Row.variant;
	return /* @__PURE__ */ jsxs(Card$1, {
		...State === "empty" ? { state: "empty" } : State === "stale" ? { state: "stale" } : {},
		children: [/* @__PURE__ */ jsxs(CardHeader, { children: [
			/* @__PURE__ */ jsx(CardRegister, {
				label: Row.register ?? "RELEASE_01",
				count: Pad(4),
				note: "4 FACTS"
			}),
			/* @__PURE__ */ jsx(CardTitle, { children: Row.title ?? "WHAT IT CARRIES" }),
			/* @__PURE__ */ jsx(CardDescription, { children: "One card, one artifact: the register names the record, the title says what it is about, the foot states the state." })
		] }), /* @__PURE__ */ jsxs(CardContent, { children: [
			/* @__PURE__ */ jsx("p", {
				className: "TableEmpty__Statement",
				children: Row.note ?? "A header with a register, a body with its sentence, and a foot that prints the status - the same three sections every record card on this site carries."
			}),
			State === "empty" ? /* @__PURE__ */ jsx(CardState, {
				word: "EMPTY",
				line: "No row is filed against this release yet."
			}) : null,
			State === "stale" ? /* @__PURE__ */ jsx(CardState, {
				word: "STALE",
				line: "The figures are as of 14 NOV 2026 - 318 days old."
			}) : null,
			State === void 0 ? /* @__PURE__ */ jsx(CardState, {
				word: "STATUS: ACTIVE",
				line: "CHANNEL: PUBLIC"
			}) : null
		] })]
	});
};
var BadgeStage = ({ Row }) => {
	const Count = Row.rows ?? 6;
	const Items = BadgeTones.filter((Tone) => Tone !== "quiet").slice(0, Count).map((Tone, Index) => /* @__PURE__ */ jsx(Badge, {
		tone: Tone,
		...Index === 0 ? {
			count: Pad(4),
			mark: "dot"
		} : {},
		children: `${Tone.toUpperCase()}: ${Index === 0 ? "gRPC" : Tone === "ipc" ? "IPC" : Tone === "tcp" ? "TCP" : Tone === "wasm" ? "WASM" : Tone === "rust" ? "RUST" : Tone === "tauri" ? "TAURI" : Tone === "effect" ? "EFFECT-TS" : Tone === "electron" ? "ELECTRON" : "ACCENT"}`
	}, Tone));
	return /* @__PURE__ */ jsx(BadgeGroup, {
		items: Items,
		max: Row.width === "narrow" ? 4 : 6
	});
};
var ViewNames = [
	"OVERVIEW",
	"PROTOCOL",
	"ARTIFACTS",
	"CHECKSUMS",
	"COMPATIBILITY",
	"REQUIREMENTS",
	"LICENSE",
	"PROVENANCE",
	"ARCHIVE"
];
var TabsStage = ({ Row }) => {
	const Count = Row.rows ?? 3;
	if (Count === 0) return /* @__PURE__ */ jsx(TabsEmpty, {
		statement: "A view is filed here once a subject has more than one reading.",
		cause: "No view is filed, so the strip would be a track with nothing to choose."
	});
	const Names = ViewNames.slice(0, Count);
	return /* @__PURE__ */ jsxs(Tabs, {
		defaultValue: Names[0],
		children: [/* @__PURE__ */ jsx(TabsList, {
			label: "Views",
			overflow: Row.width === "narrow" ? "scroll" : "wrap",
			children: Names.map((Name) => /* @__PURE__ */ jsx(TabsTrigger, {
				value: Name,
				children: Name
			}, Name))
		}), Names.map((Name, Index) => /* @__PURE__ */ jsx(TabsContent, {
			value: Name,
			label: `/${Name}`,
			children: /* @__PURE__ */ jsx("p", {
				className: "TableEmpty__Statement",
				children: Index === 0 ? "The first view is the one the page opens on: the subject stated, the figures beneath it, and no claim that needs the other tabs to be understood." : `${Name} is a sibling reading of the same subject. One panel is visible at a time, and every panel prints under its own name on paper.`
			})
		}, Name))]
	});
};
var SectionNames = [
	"WHAT IT IS",
	"WHAT IT CARRIES",
	"WHAT IT REFUSES"
];
var AccordionStage = ({ Row }) => {
	const Count = Row.rows ?? 3;
	if (Count === 0) return /* @__PURE__ */ jsx(AccordionEmpty, {
		statement: "A section is filed here once the subject has something to keep closed.",
		cause: "No section is filed, so the stack would be a ruled void."
	});
	return /* @__PURE__ */ jsx(Accordion, {
		type: "single",
		collapsible: true,
		defaultValue: "WHAT IT IS",
		children: SectionNames.slice(0, Count).map((Name) => /* @__PURE__ */ jsxs(AccordionItem, {
			value: Name,
			children: [/* @__PURE__ */ jsx(AccordionTrigger, { children: Name }), /* @__PURE__ */ jsx(AccordionContent, { children: /* @__PURE__ */ jsx("p", {
				className: "TableEmpty__Statement",
				children: Name === "WHAT IT IS" ? "A disclosure that is open is a head: the label goes to 500, the mark goes to the ink, and the rule under it steps to the edge ink. The panel is simply there." : `${Name} stays closed until it is asked for, and the stack keeps its one open panel rather than opening a second.`
			}) })]
		}, Name))
	});
};
var CollapsibleStage = ({ Row }) => {
	const Open = Row.variant === "open";
	return /* @__PURE__ */ jsxs(Collapsible, {
		defaultOpen: Open,
		children: [
			/* @__PURE__ */ jsx(CollapsibleTrigger, { children: /* @__PURE__ */ jsx("span", {
				className: "DisplayRegister__Label",
				children: Open ? "THE REGION, OPEN" : "THE REGION, CLOSED"
			}) }),
			/* @__PURE__ */ jsx(CollapsibleContent, { children: /* @__PURE__ */ jsx("p", {
				className: "TableEmpty__Statement",
				children: "One region and one trigger: the mark is `→` while it is closed and `↳` while it is open, and the panel's height is the only thing that animates. Under reduced motion the panel is simply there."
			}) }),
			Open ? null : /* @__PURE__ */ jsx("p", {
				className: "TableEmpty__Cause",
				children: "Closed: the trigger prints the mark and the panel holds its content without printing it."
			})
		]
	});
};
var ProgressStage = ({ Row }) => /* @__PURE__ */ jsx(Progress, {
	label: Row.label ?? "PREPARING",
	value: Row.value ?? 0,
	max: Row.max ?? 12,
	...Row.variant === "loading" ? { state: "loading" } : Row.variant === "failed" ? { state: "failed" } : Row.variant === "complete" ? { state: "complete" } : {}
});
var SkeletonStage = ({ Row }) => {
	if (Row.variant === "matrix") return /* @__PURE__ */ jsx(SkeletonMatrix, {
		marker: Row.register ?? "# LOADING / 03",
		columns: Row.columns ?? [
			"TIER",
			"PROTOCOL",
			"FEATURES"
		],
		rows: Row.rows ?? 3
	});
	return /* @__PURE__ */ jsx(SkeletonRecord, {
		marker: Row.register ?? "# LOADING / 04",
		keys: [
			"TIER:",
			"PROTOCOL:",
			"FEATURES:",
			"STATUS:"
		],
		waiting: "THE TIER REGISTER",
		age: "318 DAYS"
	});
};
var ChartStage = ({ Row }) => {
	const [Mounted, SetMounted] = React.useState(false);
	React.useEffect(() => {
		SetMounted(true);
	}, []);
	const Count = Row.rows ?? 4;
	const Data = [
		{
			tier: "CLOUD",
			value: 4
		},
		{
			tier: "PROVIDER",
			value: 4
		},
		{
			tier: "LOCAL",
			value: 4
		},
		{
			tier: "ENTERPRISE",
			value: 4
		}
	].slice(0, Count);
	if (Count === 0) return /* @__PURE__ */ jsx(ChartFrame, {
		label: Row.register ?? "TIERS",
		count: "00",
		state: "empty",
		caption: "A figure with no series says what would be plotted rather than drawing a scale it does not have.",
		children: /* @__PURE__ */ jsx(ChartEmpty, {
			statement: "Four tiers, one bar each, once the protocol bindings are counted.",
			cause: "No binding is filed, so the figure has a scale and no values - which is the one thing a chart may not draw."
		})
	});
	return /* @__PURE__ */ jsx(ChartFrame, {
		label: Row.register ?? "TIERS",
		count: Pad(Count),
		caption: "Four tiers against the features each carries: the shape is the claim, and the register is the provenance.",
		children: Mounted ? /* @__PURE__ */ jsx(ChartContainer, {
			config: { value: {
				label: "FEATURES",
				color: "var(--CardForeground)"
			} },
			className: "aspect-auto h-full w-full",
			children: /* @__PURE__ */ jsxs(BarChart, {
				data: Data,
				margin: {
					top: 8,
					right: 8,
					bottom: 8,
					left: 0
				},
				children: [
					/* @__PURE__ */ jsx(CartesianGrid, {
						vertical: false,
						stroke: "var(--Border)"
					}),
					/* @__PURE__ */ jsx(XAxis, {
						dataKey: "tier",
						tickLine: false,
						axisLine: false
					}),
					/* @__PURE__ */ jsx(YAxis, {
						width: 28,
						tickLine: false,
						axisLine: false
					}),
					/* @__PURE__ */ jsx(Bar, {
						dataKey: "value",
						fill: "var(--color-value)",
						radius: 0
					})
				]
			})
		}) : /* @__PURE__ */ jsx(SkeletonMatrix, {
			marker: "# LOADING / 04",
			columns: Data.map((Entry) => Entry.tier),
			rows: 2
		})
	});
};
var CalendarStage = ({ Row }) => {
	const Empty = Row.variant === "empty";
	return /* @__PURE__ */ jsx(CalendarPlate, {
		label: Row.register ?? "RELEASES",
		period: "NOV 2026",
		state: Empty ? "empty" : "rest",
		note: Empty ? "No release is dated in this month. The days still print: which days a month has is known before what happened on them is." : "Two releases are dated in this month, and the plate prints the days around them - a date's meaning is its neighbours.",
		children: /* @__PURE__ */ jsx(Calendar, {
			mode: "single",
			selected: /* @__PURE__ */ new Date(2026, 10, 14),
			modifiers: { marked: [/* @__PURE__ */ new Date(2026, 10, 14), /* @__PURE__ */ new Date(2026, 10, 26)] }
		})
	});
};
var AvatarStage = ({ Row }) => {
	if (Row.kind === "avatargroup") return /* @__PURE__ */ jsx(AvatarGroup, {
		items: [
			"Ada Lovelace",
			"Grace Hopper",
			"Alan Turing",
			"Barbara Liskov",
			"Edsger Dijkstra",
			"Frances Allen",
			"Ken Thompson"
		].slice(0, Row.rows ?? 4).map((Name) => ({ name: Name })),
		max: 4
	});
	return /* @__PURE__ */ jsx(Avatar, {
		size: "plate",
		children: /* @__PURE__ */ jsx(AvatarFallback, {
			empty: true,
			delayMs: 0
		})
	});
};
var AlertStage = ({ Row }) => {
	const Error = Row.variant === "error";
	return /* @__PURE__ */ jsxs(Alert, {
		state: Error ? "error" : "stale",
		children: [
			/* @__PURE__ */ jsx(AlertTitle, { children: Row.label ?? "STATUS: UNAVAILABLE" }),
			/* @__PURE__ */ jsx(AlertDescription, { children: /* @__PURE__ */ jsx("p", { children: Row.note ?? "The action could not be completed." }) }),
			/* @__PURE__ */ jsx(AlertAction, {
				next: {
					label: "READ THE CAUSE",
					href: "/Status"
				},
				...Error ? { retry: {
					label: Row.action ?? "RETRY",
					onClick: () => Notify.failed("The retry was recorded.")
				} } : {}
			})
		]
	});
};
var BreadcrumbStage = ({ Row }) => {
	const Crumbs = [
		"/HOME",
		"/DOC",
		"/DOC/LAYER",
		"/DOC/LAYER/CHROME",
		"/DOC/LAYER/CHROME/HEADER",
		"/DOC/LAYER/CHROME/HEADER/RIBBON",
		"/DOC/LAYER/CHROME/HEADER/RIBBON/STATUS",
		"/DOC/LAYER/CHROME/HEADER/RIBBON/STATUS/VALUE",
		"/SPECIMEN"
	].slice(0, Row.rows ?? 4).map((Place, Index, All) => ({
		label: Place,
		...Index === All.length - 1 ? {} : { href: Place }
	}));
	return /* @__PURE__ */ jsx(BreadcrumbCollapse, {
		items: Crumbs,
		tail: 2
	});
};
var PaginationStage = ({ Row }) => {
	const Total = Row.rows ?? 12;
	const Page = Row.value ?? 1;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PaginationStatus, {
		page: Page,
		...Total === 0 ? {} : { total: Total },
		range: Total === 0 ? "SHOWING 00-00 OF 00" : `SHOWING ${Pad((Page - 1) * 12 + 1)}-${Pad(Page * 12)} OF ${Pad(Total * 12)}`
	}), /* @__PURE__ */ jsx(Pagination, { children: /* @__PURE__ */ jsxs(PaginationContent, { children: [
		/* @__PURE__ */ jsx(PaginationPrevious, {
			href: "#",
			...Page <= 1 ? { "aria-disabled": "true" } : {}
		}),
		Total === 0 ? null : /* @__PURE__ */ jsx(PaginationRange, {
			page: Page,
			total: Total,
			hrefOf: (Value) => `#page-${Value}`
		}),
		/* @__PURE__ */ jsx(PaginationNext, {
			href: "#",
			...Page >= Total ? { "aria-disabled": "true" } : {}
		})
	] }) })] });
};
var ScrollAreaStage = ({ Row }) => {
	const Count = Row.rows ?? 24;
	return /* @__PURE__ */ jsx(ScrollAreaFrame, {
		label: Row.register ?? "LEDGER",
		count: Pad(Count),
		unit: "ROWS",
		children: Array.from({ length: Count }, (_, Index) => /* @__PURE__ */ jsxs("p", {
			className: "TableEmpty__Statement",
			children: [
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: "#"
				}),
				" ",
				Pad(Index + 1),
				`\u2001`,
				`ROW: A LEDGER LINE PRINTED INSIDE THE FRAME`
			]
		}, Index))
	});
};
var ResizableStage = ({ Row }) => /* @__PURE__ */ jsx("div", {
	style: { height: "12rem" },
	children: /* @__PURE__ */ jsxs(ResizablePanelGroup, {
		register: Row.register ?? "PANES",
		orientation: "horizontal",
		children: [
			/* @__PURE__ */ jsx(ResizablePanel, {
				defaultSize: 49,
				minSize: 24,
				children: /* @__PURE__ */ jsxs("div", {
					className: "TableEmpty",
					style: { padding: "var(--space-reading)" },
					children: [/* @__PURE__ */ jsx("p", {
						className: "TableEmpty__Statement",
						children: "THE LEDGER"
					}), /* @__PURE__ */ jsx("p", {
						className: "TableEmpty__Cause",
						children: "49 - the data card's share."
					})]
				})
			}),
			/* @__PURE__ */ jsx(ResizableHandle, {
				withHandle: true,
				label: "RESIZE: LEDGER ␁ NOTES"
			}),
			/* @__PURE__ */ jsx(ResizablePanel, {
				defaultSize: 51,
				minSize: 24,
				children: /* @__PURE__ */ jsxs("div", {
					className: "TableEmpty",
					style: { padding: "var(--space-reading)" },
					children: [/* @__PURE__ */ jsx("p", {
						className: "TableEmpty__Statement",
						children: "THE NOTES"
					}), /* @__PURE__ */ jsx("p", {
						className: "TableEmpty__Cause",
						children: "51 - the evidence's share."
					})]
				})
			})
		]
	})
});
var CarouselStage = ({ Row }) => {
	const Count = Row.rows ?? 4;
	if (Count === 0) return /* @__PURE__ */ jsx(CarouselEmpty, { statement: "A slide is filed here once the set has more than one plate." });
	return /* @__PURE__ */ jsxs(Carousel, {
		opts: { loop: false },
		children: [
			/* @__PURE__ */ jsx(CarouselContent, { children: Array.from({ length: Count }, (_, Index) => /* @__PURE__ */ jsx(CarouselItem, { children: /* @__PURE__ */ jsxs("div", {
				className: "TableEmpty",
				style: {
					padding: "var(--space-group)",
					border: "var(--BorderWidth) var(--BorderStyle) var(--Border)",
					background: "var(--Card)",
					minHeight: "8rem"
				},
				children: [/* @__PURE__ */ jsx("p", {
					className: "TableEmpty__Statement",
					children: `PLATE ${Pad(Index + 1)}`
				}), /* @__PURE__ */ jsx("p", {
					className: "TableEmpty__Cause",
					children: "One slide of the set, printed at the frame's width."
				})]
			}) }, Index)) }),
			/* @__PURE__ */ jsx(CarouselPrevious, {}),
			/* @__PURE__ */ jsx(CarouselNext, {}),
			/* @__PURE__ */ jsx(CarouselStatus, { label: Row.register ?? "PLATES" })
		]
	});
};
var SonnerStage = ({ Row }) => {
	const Error = Row.variant === "error";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(SonnerReceipt, {
		state: Row.label ?? "VERIFIED",
		line: Row.note ?? "The release record was written.",
		type: Error ? "error" : "success",
		...Row.action === void 0 ? {} : { action: Row.action }
	}), /* @__PURE__ */ jsx("p", {
		style: { marginBlockStart: "var(--space-tight)" },
		children: /* @__PURE__ */ jsxs("button", {
			type: "button",
			className: "AlertAction__Next",
			onClick: () => {
				if (Error) Notify.failed(Row.note ?? "The action was refused.");
				else Notify.verified(Row.note ?? "The action was recorded.", {
					label: "UNDO",
					onClick: () => Notify.dismiss()
				});
			},
			children: [/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				children: "→"
			}), " FIRE THE RECEIPT"]
		})
	})] });
};
/** What each kind mounts. The renderer decides nothing about the state. */
var StageOf = (Row) => {
	switch (Row.kind) {
		case "table": return /* @__PURE__ */ jsx(TableStage, { Row });
		case "card": return /* @__PURE__ */ jsx(CardStage, { Row });
		case "badge":
		case "badgegroup": return /* @__PURE__ */ jsx(BadgeStage, { Row });
		case "tabs": return /* @__PURE__ */ jsx(TabsStage, { Row });
		case "accordion": return /* @__PURE__ */ jsx(AccordionStage, { Row });
		case "collapsible": return /* @__PURE__ */ jsx(CollapsibleStage, { Row });
		case "progress": return /* @__PURE__ */ jsx(ProgressStage, { Row });
		case "skeleton": return /* @__PURE__ */ jsx(SkeletonStage, { Row });
		case "separator": return /* @__PURE__ */ jsx(SeparatorLabel, {
			label: Row.label ?? "WHAT CHANGES",
			...Row.value === void 0 ? {} : { count: Pad(Row.value) },
			note: "THE SEAM IT NAMES"
		});
		case "avatar":
		case "avatargroup": return /* @__PURE__ */ jsx(AvatarStage, { Row });
		case "alert": return /* @__PURE__ */ jsx(AlertStage, { Row });
		case "breadcrumb": return /* @__PURE__ */ jsx(BreadcrumbStage, { Row });
		case "pagination": return /* @__PURE__ */ jsx(PaginationStage, { Row });
		case "scrollarea": return /* @__PURE__ */ jsx(ScrollAreaStage, { Row });
		case "resizable": return /* @__PURE__ */ jsx(ResizableStage, { Row });
		case "carousel": return /* @__PURE__ */ jsx(CarouselStage, { Row });
		case "chart": return /* @__PURE__ */ jsx(ChartStage, { Row });
		case "calendar": return /* @__PURE__ */ jsx(CalendarStage, { Row });
		case "sonner": return /* @__PURE__ */ jsx(SonnerStage, { Row });
		default: return null;
	}
};
/** The stage's own width, from the row. */
var SkinClass$1 = (Row) => {
	return `specimen-display__stage specimen-display__stage--${Row.width ?? "band"}`;
};
/** One labelled row: the state, the part, when it is right, and the specimen. */
var RowView$1 = ({ Row: Specimen }) => /* @__PURE__ */ jsxs("article", {
	className: "specimen-display__row",
	id: `display-${Specimen.mark}`,
	children: [/* @__PURE__ */ jsxs("header", {
		className: "specimen-display__spec",
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "specimen-display__mark",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-display__mark-hash",
					"aria-hidden": "true",
					children: "#"
				}), Specimen.mark]
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "specimen-display__state",
				children: Specimen.state
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-display__part",
				children: Specimen.component
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-display__when",
				children: Specimen.when
			})
		]
	}), /* @__PURE__ */ jsx("div", {
		className: SkinClass$1(Specimen),
		"data-skin": Specimen.width ?? "band",
		children: StageOf(Specimen)
	})]
});
var SpecimenDisplay = () => /* @__PURE__ */ jsxs("div", {
	className: "specimen-display",
	children: [/* @__PURE__ */ jsx(Toaster, { position: "bottom-right" }), Groups.map((Group) => /* @__PURE__ */ jsxs("section", {
		className: "specimen-display__group",
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "specimen-display__group-head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-display__group-kicker",
					children: Group.label
				}), /* @__PURE__ */ jsx("span", {
					className: "specimen-display__group-count",
					children: InGroup(Group.key).length
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-display__group-note",
				children: Group.note
			}),
			/* @__PURE__ */ jsx("div", {
				className: "specimen-display__rows",
				children: InGroup(Group.key).map((Entry) => /* @__PURE__ */ jsx(RowView$1, { Row: Entry }, Entry.mark))
			})
		]
	}, Group.key))]
});
// Source/Component/Specimen/SpecimenDisplayMatrix.astro
var $$SpecimenDisplayMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows.flatMap((Row) => Columns.filter((Column) => MatrixCell(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns[Index].group !== Columns[Index - 1].group;
	const Figures = MatrixRegister();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	const VerdictCount = Verdicts.length;
	return renderTemplate`${maybeRenderHead($$result)}<figure class="display-matrix" id="display-matrix">
	<div class="display-matrix__scroll">
		<table class="display-matrix__table">
			<thead>
				<tr class="display-matrix__head-row">
					<th class="display-matrix__corner" scope="col">
						<span class="display-matrix__corner-label">
							COMPONENT
						</span>
						<span class="display-matrix__corner-ask">
							${Columns.length} CONDITIONS
						</span>
					</th>

					${Columns.map((Column, Index) => renderTemplate`<th${addAttribute(["display-matrix__head", OpensGroup(Index) && "display-matrix__head--group"], "class:list")} scope="col">
							<span class="display-matrix__head-label">
								${Column.label}
							</span>
							<span class="display-matrix__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows.map((Row) => renderTemplate`<tr class="display-matrix__row">
						<th class="display-matrix__name" scope="row">
							<span class="display-matrix__name-text">
								${Row.name}
							</span>
							<span class="display-matrix__name-count">
								${BuiltOf(Row)} / ${Columns.length}
							</span>
						</th>

						${Columns.map((Column, Index) => {
		const Cell = MatrixCell(Row, Column);
		return renderTemplate`<td${addAttribute(["display-matrix__cell", OpensGroup(Index) && "display-matrix__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="display-matrix__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="display-matrix__na">
											N/A
											<span class="display-matrix__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="display-matrix__notes">
		<p class="display-matrix__notes-head">
			<span class="display-matrix__notes-label">NOTES:</span>
			<span class="display-matrix__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="display-matrix__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="display-matrix__note"${addAttribute(`display-note-${Note.mark}`, "id")}>
					<span class="display-matrix__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="display-matrix__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="display-matrix__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="display-matrix__caption">
		<span class="display-matrix__caption-key">READ:</span>
		<span class="display-matrix__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount} of ${CellCount} cells are built; ${ReasonCount} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the TABLE row and "built" on the SONNER
			row are not the same construction.
		</span>
		<span class="display-matrix__caption-source">
			<span class="display-matrix__caption-key">SOURCE:</span>
			<span class="display-matrix__caption-value display-matrix__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/DISPLAY.TS
			</span>
		</span>
	</figcaption>

	<div class="display-matrix__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="display-matrix__verdicts">
		<p class="display-matrix__notes-head">
			<span class="display-matrix__notes-label">VERDICTS:</span>
			<span class="display-matrix__notes-count">
				${VerdictCount} COMPONENTS ARGUED, NOT DELETED
			</span>
		</p>

		${Verdicts.map((Verdict) => renderTemplate`<article class="display-matrix__verdict"${addAttribute(Verdict.keep ? "true" : "false", "data-keep")}>
				<header class="display-matrix__verdict-head">
					<span class="display-matrix__verdict-mark" aria-hidden="true">
						#
					</span>
					<span class="display-matrix__verdict-name">
						${Verdict.component}
					</span>
					<span class="display-matrix__verdict-rule" aria-hidden="true">
						/
					</span>
					<span class="display-matrix__verdict-word">
						${Verdict.keep ? "KEEP" : "RETIRE"}
					</span>
					<span class="display-matrix__verdict-mounted">
						MOUNTED: ${Verdict.mounted}
					</span>
				</header>

				<p class="display-matrix__verdict-question">
					${Verdict.question}
				</p>

				<p class="display-matrix__verdict-answer">${Verdict.answer}</p>
			</article>`)}
	</div>

	
	<div class="display-matrix__columns">
		<p class="display-matrix__notes-head">
			<span class="display-matrix__notes-label">BY CONDITION:</span>
			<span class="display-matrix__notes-count">
				HOW MANY OF THE ${Rows.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="display-matrix__column-list">
			${Columns.map((Column) => renderTemplate`<li class="display-matrix__column"${addAttribute(BuiltIn(Column) === Rows.length ? "built" : "partial", "data-disposition")}>
					<span class="display-matrix__column-label">
						${Column.label}
					</span>
					<span class="display-matrix__column-count">
						${BuiltIn(Column)} / ${Rows.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenDisplayMatrix.astro", void 0);
// Source/Component/UI/InputOTP.tsx
function InputOTP({ className, containerClassName, ...props }) {
	return /* @__PURE__ */ jsx(OTPInput, {
		"data-slot": "input-otp",
		containerClassName: cn("flex items-center gap-2 has-disabled:opacity-50", containerClassName),
		className: cn("disabled:cursor-not-allowed", className),
		...props
	});
}
function InputOTPGroup({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "input-otp-group",
		className: cn("flex items-center gap-1", className),
		...props
	});
}
function InputOTPSlot({ index, className, ...props }) {
	const { char, hasFakeCaret, isActive } = React.useContext(OTPInputContext)?.slots[index] ?? {};
	return /* @__PURE__ */ jsxs("div", {
		"data-slot": "input-otp-slot",
		"data-active": isActive,
		className: cn("border-input bg-background data-[active=true]:border-ring aria-invalid:border-destructive data-[active=true]:aria-invalid:border-destructive relative flex h-9 w-9 items-center justify-center border-y border-r outline-hidden transition-all first:rounded-none first:border-l last:rounded-none data-[active=true]:z-10 data-[active=true]:ring-[3px] data-[active=true]:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] data-[active=true]:aria-invalid:ring-[color-mix(in_srgb,var(--Destruct)_20%,transparent)]", className),
		...props,
		children: [char, hasFakeCaret && /* @__PURE__ */ jsx("div", {
			className: "pointer-events-none absolute inset-0 flex items-center justify-center",
			children: /* @__PURE__ */ jsx("div", { className: "animate-caret-blink bg-foreground h-4 w-px duration-1000" })
		})]
	});
}
// Source/Component/UI/RadioGroup.tsx
function RadioGroup({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadioGroupPrimitive.Root, {
		"data-slot": "radio-group",
		className: cn("grid gap-3", className),
		...props
	});
}
function RadioGroupItem({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadioGroupPrimitive.Item, {
		"data-slot": "radio-group-item",
		className: cn("border-input text-primary focus-visible:border-ring aria-invalid:border-destructive aspect-square size-4 shrink-0 rounded-none border outline-hidden transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-[color-mix(in_srgb,var(--Destruct)_20%,transparent)]", className),
		...props,
		children: /* @__PURE__ */ jsx(RadioGroupPrimitive.Indicator, {
			"data-slot": "radio-group-indicator",
			className: "relative flex items-center justify-center",
			children: /* @__PURE__ */ jsx(lucide.Circle, { className: "fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" })
		})
	});
}
// Source/Component/UI/Slider.tsx
function Slider({ className, defaultValue, value, min = 0, max = 100, ...props }) {
	const _values = React.useMemo(() => Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max], [
		value,
		defaultValue,
		min,
		max
	]);
	return /* @__PURE__ */ jsxs(SliderPrimitive.Root, {
		"data-slot": "slider",
		...defaultValue ? { defaultValue } : {},
		...value ? { value } : {},
		min,
		max,
		className: cn("relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col", className),
		...props,
		children: [/* @__PURE__ */ jsx(SliderPrimitive.Track, {
			"data-slot": "slider-track",
			className: cn("bg-muted relative grow overflow-hidden rounded-none data-[orientation=horizontal]:h-4 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"),
			children: /* @__PURE__ */ jsx(SliderPrimitive.Range, {
				"data-slot": "slider-range",
				className: cn("bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full")
			})
		}), Array.from({ length: _values.length }, (_, index) => /* @__PURE__ */ jsx(SliderPrimitive.Thumb, {
			"data-slot": "slider-thumb",
			className: "border-primary bg-background block size-4 shrink-0 rounded-none border ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
		}, index))]
	});
}
// Source/Component/UI/Switch.tsx
function Switch({ className, ...props }) {
	return /* @__PURE__ */ jsx(SwitchPrimitive.Root, {
		"data-slot": "switch",
		className: cn("data-[state=unchecked]:bg-switch-background flat peer focus-visible:border-ring data-[state=checked]:bg-primary inline-flex h-[1.15rem] w-8 shrink-0 items-center border border-transparent outline-hidden transition-all focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ jsx(SwitchPrimitive.Thumb, {
			"data-slot": "switch-thumb",
			className: cn("flat bg-card pointer-events-none block size-4 ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-3px)] data-[state=unchecked]:translate-x-0")
		})
	});
}
// Source/Component/UI/Textarea.tsx
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ jsx("textarea", {
		"data-slot": "textarea",
		className: cn("flat border-input bg-background placeholder:text-muted-foreground focus-visible:border-ring aria-invalid:border-destructive flex field-sizing-content min-h-16 w-full resize-none border px-3 py-2 text-base outline-hidden transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_srgb,var(--Ring)_50%,transparent)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-[color-mix(in_srgb,var(--Destruct)_20%,transparent)]", className),
		...props
	});
}
// Source/Component/Specimen/SpecimenField.tsx
/**
* SpecimenField - the input family, printed live: the conditions, the controls,
* and the four skins.
*
* ─── WHY THE ROWS ARE LIVE ────────────────────────────────────────────────
* The sheet's own doctrine: a part with states is shown with its states, because
* a screenshot of a component cannot be composed with. A field is the one part
* where that is not a preference - a field at rest is not a field. So every row
* here mounts the real primitive inside the real `<Field>`, and every row is
* *interactive*: typing in the counter row moves the count, pressing a radio
* moves the selection, dragging the slider moves the readout. The sheet is a
* lab surface (`dum Run` only, absent from a production build), and a lab that
* printed pictures of controls would be a catalogue.
*
* ─── ONE ISLAND, NOT THIRTY ───────────────────────────────────────────────
* Twenty-nine rows mounted as twenty-nine islands would be twenty-nine hydration
* roots on one page. The page mounts this component once with `client:visible`,
* and the rows are its children - so the family's whole specimen costs one
* island and the controls are live the moment the band is on screen.
*
* ─── THE RENDERER DECIDES NOTHING ─────────────────────────────────────────
* `Content/Specimen/Field.ts` states what each row is, which part it exercises,
* when that state is right, and what props its specimen needs. This file maps a
* row to a primitive and a skin to a box. A state added to the data appears here
* with no edit; a decision taken here would be a second source of truth for the
* matrix the sheet is printing.
*
* ─── THE ONE ROW THAT IS HAND-COMPOSED ────────────────────────────────────
* The `LABEL` row. Its subject is the `Label` primitive itself, so it is bound
* to a real control by `for` and dressed in the family's anatomy by hand - a
* `<Field>` would print `Field__Label` and the primitive under test would never
* appear on its own sheet.
*/
/** The card skin: the five properties every white box on the site passes. */
var CardSkin = {
	"--jelly-fill": "var(--Card)",
	"--jelly-radius": "0",
	"--jelly-card-font-size": "inherit",
	"--jelly-card-padding-block": "var(--space-group)",
	"--jelly-card-padding-inline": "var(--space-group)"
};
/**
* The card skin's box.
*
* `createElement` rather than `<jelly-card>`: the custom element is declared in
* `Source/Type/JellyUI.d.ts` under the legacy global `JSX` namespace, and this
* file is compiled against React 19's `React.JSX` - so the JSX form is a type
* error here while the element is still the right element. Creating it by name
* keeps Jelly as the surface family (a keeper) without a second declaration of
* the same intrinsic.
*/
var Card = ({ children }) => createElement("jelly-card", { style: CardSkin }, children);
/** The stage's class, from the row's skin. */
var SkinClass = (Row) => {
	switch (Row.skin) {
		case "narrow": return "specimen-field__stage specimen-field__stage--narrow";
		case "wide": return "specimen-field__stage specimen-field__stage--wide";
		case "card": return "specimen-field__stage specimen-field__stage--card";
		default: return "specimen-field__stage";
	}
};
/** The field's own props, copied from the row - never inferred. */
var FieldOf = (Row) => ({
	Label: Row.label,
	...Row.hint === void 0 ? {} : { Hint: Row.hint },
	...Row.error === void 0 ? {} : { Error: Row.error },
	...Row.valid === void 0 ? {} : { Valid: Row.valid },
	...Row.partial === void 0 ? {} : { Partial: Row.partial },
	...Row.limit === void 0 ? {} : { Limit: Row.limit },
	...Row.required === void 0 ? {} : { Required: Row.required },
	...Row.dense === void 0 ? {} : { Dense: Row.dense },
	...Row.loading === void 0 ? {} : { Loading: Row.loading },
	...Row.state === void 0 ? {} : { State: Row.state },
	...Row.skin === "card" ? { OnCard: true } : {}
});
/**
* The specimen's stage for one row.
*
* The state is the row's, and it is real: an input's value is controlled so the
* counter is a live count, a group's selection is a live set, a switch's
* position is a live boolean. Nothing here simulates a state with a class.
*/
var Stage$1 = ({ Row }) => {
	const Id = `specimen-field-${Row.mark}`;
	const [Value, SetValue] = useState(Row.value ?? "");
	const [Chosen, SetChosen] = useState(Row.chosen ?? "");
	const [Picked, SetPicked] = useState((Row.options ?? []).slice(1, 3));
	const [On, SetOn] = useState(Row.checked ?? false);
	/** The readout a slider and a code both print: their own value, as a figure. */
	const Readout = Row.kind === "slider" ? Number(Value || Row.min || 0) : 0;
	const Control = () => {
		switch (Row.kind) {
			case "input": return /* @__PURE__ */ jsx(Input, {
				id: Id,
				type: Row.type ?? "text",
				value: Value,
				placeholder: Row.placeholder,
				readOnly: Row.readonly ?? false,
				disabled: Row.disabled ?? false,
				onChange: (Event) => SetValue(Event.target.value)
			});
			case "textarea": return /* @__PURE__ */ jsx(Textarea, {
				id: Id,
				value: Value,
				placeholder: Row.placeholder,
				disabled: Row.disabled ?? false,
				onChange: (Event) => SetValue(Event.target.value)
			});
			case "select": return /* @__PURE__ */ jsxs(Select, {
				value: Chosen,
				onValueChange: SetChosen,
				children: [/* @__PURE__ */ jsx(SelectTrigger, {
					id: Id,
					children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select..." })
				}), /* @__PURE__ */ jsx(SelectContent, { children: (Row.options ?? []).map((Option) => /* @__PURE__ */ jsx(SelectItem, {
					value: Option,
					children: Option
				}, Option)) })]
			});
			case "slider": return /* @__PURE__ */ jsx(Slider, {
				id: Id,
				min: Row.min ?? 0,
				max: Row.max ?? 100,
				value: [Readout],
				onValueChange: ([Next]) => SetValue(String(Next ?? 0))
			});
			case "otp": return /* @__PURE__ */ jsx(InputOTP, {
				id: Id,
				maxLength: Row.slots ?? 6,
				value: Value,
				onChange: SetValue,
				children: /* @__PURE__ */ jsx(InputOTPGroup, { children: Array.from({ length: Row.slots ?? 6 }, (_, Index) => /* @__PURE__ */ jsx(InputOTPSlot, { index: Index }, Index)) })
			});
			default: return null;
		}
	};
	if (Row.kind === "checkbox" && (Row.options ?? []).length > 1) {
		const Options = Row.options ?? [];
		return /* @__PURE__ */ jsx(FieldSet, {
			Legend: Row.label,
			Count: {
				Selected: Picked.length,
				Total: Options.length
			},
			...Row.hint === void 0 ? {} : { Hint: Row.hint },
			...Row.required === void 0 ? {} : { Required: Row.required },
			children: Options.map((Option) => {
				const OptionId = `${Id}-${Option.replace(/\W/g, "")}`;
				return /* @__PURE__ */ jsx(FieldChoice, {
					ID: OptionId,
					Label: Option,
					children: /* @__PURE__ */ jsx(Checkbox, {
						id: OptionId,
						checked: Picked.includes(Option),
						onCheckedChange: (Next) => SetPicked((Previous) => Next === true ? [...Previous, Option] : Previous.filter((Entry) => Entry !== Option))
					})
				}, Option);
			})
		});
	}
	if (Row.kind === "checkbox") return /* @__PURE__ */ jsx(FieldSet, {
		Legend: Row.label,
		...Row.hint === void 0 ? {} : { Hint: Row.hint },
		children: /* @__PURE__ */ jsx(FieldChoice, {
			ID: Id,
			Label: Row.label,
			children: /* @__PURE__ */ jsx(Checkbox, {
				id: Id,
				checked: On,
				onCheckedChange: (Next) => SetOn(Next === true)
			})
		})
	});
	if (Row.kind === "radiogroup") return /* @__PURE__ */ jsx(FieldSet, {
		Legend: Row.label,
		Count: {
			Selected: Chosen === "" ? 0 : 1,
			Total: (Row.options ?? []).length
		},
		...Row.hint === void 0 ? {} : { Hint: Row.hint },
		...Row.required === void 0 ? {} : { Required: Row.required },
		children: /* @__PURE__ */ jsx(RadioGroup, {
			value: Chosen,
			onValueChange: SetChosen,
			children: (Row.options ?? []).map((Option) => {
				const OptionId = `${Id}-${Option.replace(/\W/g, "")}`;
				return /* @__PURE__ */ jsx(FieldChoice, {
					ID: OptionId,
					Label: Option,
					children: /* @__PURE__ */ jsx(RadioGroupItem, {
						value: Option,
						id: OptionId
					})
				}, Option);
			})
		})
	});
	if (Row.kind === "switch") return /* @__PURE__ */ jsx(FieldSet, {
		Legend: Row.label,
		...Row.hint === void 0 ? {} : { Hint: Row.hint },
		children: /* @__PURE__ */ jsx(FieldChoice, {
			ID: Id,
			Label: Row.label,
			Note: On ? "ON" : "OFF",
			children: /* @__PURE__ */ jsx(Switch, {
				id: Id,
				checked: On,
				onCheckedChange: SetOn
			})
		})
	});
	if (Row.kind === "summary") return /* @__PURE__ */ jsx(FormSummary, { Rows: (Row.summary ?? []).map((Entry, Index) => ({
		Id: `${Id}-${Index}`,
		Field: Entry.field,
		Message: Entry.message
	})) });
	if (Row.kind === "label") return /* @__PURE__ */ jsxs("div", {
		className: "Field",
		"data-state": "readonly",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "Field__Head",
				children: [/* @__PURE__ */ jsxs(Label, {
					className: "Field__Label",
					htmlFor: Id,
					children: [Row.label, /* @__PURE__ */ jsxs("span", {
						className: "Field__Required",
						"aria-hidden": "true",
						children: [" ", "*"]
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "Field__Meta",
					children: /* @__PURE__ */ jsx("span", { children: "READ-ONLY" })
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "Field__Row",
				children: /* @__PURE__ */ jsx("div", {
					className: "Field__Control",
					children: /* @__PURE__ */ jsx(Input, {
						id: Id,
						value: Row.value ?? "",
						readOnly: true,
						"aria-required": true
					})
				})
			}),
			Row.hint ? /* @__PURE__ */ jsx("div", {
				className: "Field__Foot",
				children: /* @__PURE__ */ jsx("p", {
					className: "Field__Hint",
					children: Row.hint
				})
			}) : null
		]
	});
	return /* @__PURE__ */ jsx(Field, {
		Id,
		...FieldOf(Row),
		...Row.kind === "slider" ? {
			Limit: Row.max,
			Measure: "value"
		} : {},
		...Row.kind === "slider" && Row.unit !== void 0 ? { Meta: Row.unit } : {},
		...Row.action === void 0 ? {} : { Action: /* @__PURE__ */ jsx("button", {
			type: "button",
			children: Row.action
		}) },
		children: Control()
	});
};
/** One labelled row: the state, the part, when it is right, and the specimen. */
var Row = ({ Row: Specimen }) => /* @__PURE__ */ jsxs("article", {
	className: "specimen-field__row",
	id: `field-${Specimen.mark}`,
	children: [/* @__PURE__ */ jsxs("header", {
		className: "specimen-field__spec",
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "specimen-field__mark",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-field__mark-hash",
					"aria-hidden": "true",
					children: "#"
				}), Specimen.mark]
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "specimen-field__state",
				children: Specimen.state
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-field__part",
				children: Specimen.component
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-field__when",
				children: Specimen.when
			})
		]
	}), /* @__PURE__ */ jsx("div", {
		className: SkinClass(Specimen),
		"data-skin": Specimen.skin ?? "band",
		children: Specimen.skin === "card" ? /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(Stage$1, { Row: Specimen }) }) : /* @__PURE__ */ jsx(Stage$1, { Row: Specimen })
	})]
});
var SpecimenField = () => /* @__PURE__ */ jsx("div", {
	className: "specimen-field",
	children: Groups$1.map((Group) => /* @__PURE__ */ jsxs("section", {
		className: "specimen-field__group",
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "specimen-field__group-head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-field__group-kicker",
					children: Group.label
				}), /* @__PURE__ */ jsx("span", {
					className: "specimen-field__group-count",
					children: InGroup$1(Group.key).length
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-field__group-note",
				children: Group.note
			}),
			/* @__PURE__ */ jsx("div", {
				className: "specimen-field__rows",
				children: InGroup$1(Group.key).map((Entry) => /* @__PURE__ */ jsx(Row, { Row: Entry }, Entry.mark))
			})
		]
	}, Group.key))
});
// Source/Component/Specimen/SpecimenFieldMatrix.astro
var $$SpecimenFieldMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$1.flatMap((Row) => Columns$1.filter((Column) => MatrixCell$1(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$1(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$1[Index].group !== Columns$1[Index - 1].group;
	const Figures = MatrixRegister$1();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="field-matrix" id="field-matrix">
	<div class="field-matrix__scroll">
		<table class="field-matrix__table">
			<thead>
				<tr class="field-matrix__head-row">
					<th class="field-matrix__corner" scope="col">
						<span class="field-matrix__corner-label">
							COMPONENT
						</span>
						<span class="field-matrix__corner-ask">
							${Columns$1.length} CONDITIONS
						</span>
					</th>

					${Columns$1.map((Column, Index) => renderTemplate`<th${addAttribute(["field-matrix__head", OpensGroup(Index) && "field-matrix__head--group"], "class:list")} scope="col">
							<span class="field-matrix__head-label">
								${Column.label}
							</span>
							<span class="field-matrix__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$1.map((Row) => renderTemplate`<tr class="field-matrix__row">
						<th class="field-matrix__name" scope="row">
							<span class="field-matrix__name-text">
								${Row.name}
							</span>
							<span class="field-matrix__name-count">
								${BuiltOf$1(Row)} / ${Columns$1.length}
							</span>
						</th>

						${Columns$1.map((Column, Index) => {
		const Cell = MatrixCell$1(Row, Column);
		return renderTemplate`<td${addAttribute(["field-matrix__cell", OpensGroup(Index) && "field-matrix__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="field-matrix__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="field-matrix__na">
											N/A
											<span class="field-matrix__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="field-matrix__notes">
		<p class="field-matrix__notes-head">
			<span class="field-matrix__notes-label">NOTES:</span>
			<span class="field-matrix__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="field-matrix__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="field-matrix__note"${addAttribute(`field-note-${Note.mark}`, "id")}>
					<span class="field-matrix__note-mark">〈${Note.mark}〉</span>
					<span class="field-matrix__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="field-matrix__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="field-matrix__caption">
		<span class="field-matrix__caption-key">READ:</span>
		<span class="field-matrix__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes below rather than a truncated one in the cell.${" "}
			${BuiltCount$1} of ${CellCount$1} cells are built; ${ReasonCount$1}
			are reasons.
		</span>
		<span class="field-matrix__caption-source">
			<span class="field-matrix__caption-key">SOURCE:</span>
			<span class="field-matrix__caption-value field-matrix__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/FIELD.TS
			</span>
		</span>
	</figcaption>

	<div class="field-matrix__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenFieldMatrix.astro", void 0);
// Source/Component/Surface/SurfaceChips.astro
createAstro("https://editor.land");
var $$SurfaceChips = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SurfaceChips;
	const { chips, class: ClassName } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute(["surface__chips", ClassName], "class:list")}>
	${chips.map((Chip) => renderTemplate`<li>
			${renderComponent($$result, "jelly-badge", "jelly-badge", {
		"shape": "square",
		"variant": "platinum",
		"style": BadgeStyle(Tone(Chip) ?? "ink")
	}, { "default": ($$result) => renderTemplate`
				${renderComponent($$result, "Mark", $$Mark, {
		"kind": "square",
		"size": "badge",
		"tone": Tone(Chip) ?? "ink",
		"fill": StateOf(Chip)?.fill ?? "known"
	})}
				${Chip}
			` })}
		</li>`)}
</ul>`;
}, "/Source/Component/Surface/SurfaceChips.astro", void 0);
// Source/Component/Specimen/SpecimenFrame.astro
var $$SpecimenFrame = createComponent(($$result, $$props, $$slots) => {
	const Prose = "The editor runs natively on macOS, Windows and Linux: Rust and Tauri underneath, the VS Code extension API on top, and no bundled Chromium - the UI renders in the operating system's WebView.";
	const ProseSecond = "Extensions are unmodified: the marketplace's packages load as they are, and nothing in the editor has to be rebuilt to carry them.";
	const DocPart = FrameSections[2];
	const RailItems = [
		{
			mark: "01",
			label: "THE RUNTIME",
			meta: "06"
		},
		{
			mark: "02",
			label: "THE EXTENSION HOST",
			meta: "04"
		},
		{
			mark: "03",
			label: "THE BUILD PIPELINE",
			meta: "03"
		},
		{
			mark: "04",
			label: "THE SUBSTITUTION",
			meta: "05"
		},
		{
			mark: "05",
			label: "TROUBLESHOOTING",
			meta: "02"
		}
	];
	const RailStatements = [
		{
			mark: "§01",
			label: "THE SOFTWARE IS OFFERED AS IT IS",
			meta: "CC0"
		},
		{
			mark: "§02",
			label: "NO WARRANTY IS GIVEN OR IMPLIED",
			meta: "CC0"
		},
		{
			mark: "§03",
			label: "THE MARK COVERS THE TREE",
			meta: "SEALED"
		},
		{
			mark: "§04",
			label: "ATTRIBUTION IS THE ONLY CONDITION",
			meta: "CC0"
		}
	];
	const RailMany = Array.from({ length: 26 }, (_, Index) => ({
		mark: String(Index + 1).padStart(2, "0"),
		label: `SECTION ${String(Index + 1).padStart(2, "0")}`,
		meta: String(Index % 9 + 1).padStart(2, "0")
	}));
	const RailGroups = [
		{
			label: "THE MANUAL",
			mark: "§",
			items: RailItems.slice(0, 3)
		},
		{
			label: "THE RECORD",
			mark: "§",
			items: [
				{
					mark: "06",
					label: "THE EDITION",
					meta: "01"
				},
				{
					mark: "07",
					label: "THE CHECKSUMS",
					meta: "12"
				},
				{
					mark: "08",
					label: "THE COMPATIBILITY TABLE",
					meta: "09"
				}
			]
		},
		{
			label: "THE BACK MATTER",
			mark: "§",
			items: [{
				mark: "09",
				label: "LICENCE",
				meta: "CC0"
			}, {
				mark: "10",
				label: "CONTRIBUTING",
				meta: "04"
			}]
		}
	];
	const Vocabulary = [
		"READY",
		"ACTIVE",
		"LOADING",
		"PREPARING",
		"VERIFIED",
		"UNAVAILABLE",
		"INTERRUPTED",
		"ARCHIVED"
	];
	const Declarations = [
		{
			key: "ROUTE",
			value: "/PORTAL"
		},
		{
			key: "SOURCE",
			value: "RELEASE RECORD"
		},
		{
			key: "BUILT",
			value: "2026-11-19"
		}
	];
	const SurfaceRows = [
		{
			key: "TARGET:",
			value: "MACOS WINDOWS LINUX"
		},
		{
			key: "LICENSE:",
			value: "CC0 PUBLIC DOMAIN"
		},
		{
			key: "SIGNAL:",
			value: "TELEMETRY FEATURE GATED"
		},
		{
			key: "CHANNEL:",
			value: "PUBLIC"
		}
	];
	const PrimaryPane = {
		mark: "# PANE_01",
		label: "THE MANUAL",
		meta: "05 SECTIONS",
		note: "The document's own tree, one row per section, with the count of its subsections in the value column."
	};
	const SecondaryPane = {
		mark: "# PANE_02",
		label: "THE DOCUMENT",
		meta: "READING",
		note: "The section itself, at the reading measure: the pane is as wide as the instrument inside it."
	};
	const SkinClass = (Row) => {
		return `specimen-frame__stage specimen-frame__stage--${Row.width ?? "band"}`;
	};
	const ShellRailSlot = {
		items: RailItems,
		count: "05",
		label: "ON THIS PAGE"
	};
	const ShellLanguage = (Row) => {
		switch (Row.variant) {
			case "record": return "record";
			case "workspace": return "workspace";
			case "audit": return "audit";
			case "plate": return "plate";
			default: return "reading";
		}
	};
	return renderTemplate`${maybeRenderHead($$result)}<div class="specimen-frame">
	${Groups$2.map((Group) => renderTemplate`<section class="specimen-frame__group"${addAttribute(Group.key, "key")}>
			<p class="specimen-frame__group-head">
				<span class="specimen-frame__group-kicker">${Group.label}</span>
				<span class="specimen-frame__group-count">
					${InGroup$2(Group.key).length}
				</span>
			</p>

			<p class="specimen-frame__group-note">${Group.note}</p>

			<div class="specimen-frame__rows">
				${InGroup$2(Group.key).map((Entry) => renderTemplate`<article class="specimen-frame__row"${addAttribute(`frame-${Entry.mark}`, "id")}>
						<header class="specimen-frame__spec">
							<p class="specimen-frame__mark">
								<span class="specimen-frame__mark-hash" aria-hidden="true">
									#
								</span>
								${Entry.mark}
							</p>

							<h3 class="specimen-frame__state">${Entry.state_name}</h3>

							<p class="specimen-frame__part">${Entry.component}</p>

							<p class="specimen-frame__when">${Entry.when}</p>
						</header>

						<div${addAttribute(SkinClass(Entry), "class")}${addAttribute(Entry.width ?? "band", "data-skin")}>
							${Entry.kind === "pageshell" ? renderTemplate`${renderComponent($$result, "PageShell", $$PageShell, {
		"language": ShellLanguage(Entry),
		"index": `# ${Entry.mark.replace("_", "")}`,
		"label": Entry.variant === "incard" ? "A PAGE IN A CARD" : void 0,
		"class": Entry.variant === "inset" ? "PageShell--inset" : void 0
	}, {
		"default": ($$result) => renderTemplate`
									

									${Entry.variant === "workspace" ? renderTemplate`${renderComponent($$result, "ShellPanes", $$ShellPanes, {
			"primary": PrimaryPane,
			"secondary": SecondaryPane
		}, {
			"primary": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
				"slot": "primary",
				"label": "ON THIS PAGE",
				"count": "05",
				"items": RailItems,
				"sticky": false
			})}`,
			"secondary": ($$result) => renderTemplate`<div>
												<p class="specimen-frame__prose">${Prose}</p>
												<p class="specimen-frame__prose">${ProseSecond}</p>
											</div>`
		})}` : Entry.variant === "audit" ? renderTemplate`<div>
											${renderComponent($$result, "RecordLedger", $$RecordLedger, {
			"rows": [
				{
					key: "CLAIM:",
					value: "NATIVE, NOT CHROMIUM"
				},
				{
					key: "CHECKED:",
					value: "2026-11-19"
				},
				{
					key: "AGAINST:",
					value: "THE BUILD PIPELINE"
				}
			],
			"columns": 1
		})}
										</div>` : Entry.variant === "plate" ? renderTemplate`${renderComponent($$result, "ShellPlate", $$ShellPlate, {
			"index": "PLATE_01",
			"figure": "THE OPENING PAIR",
			"source": "/LAND",
			"state": "VERIFIED",
			"proposition": "The claim, printed at the page's own width.",
			"trace": {
				mark: "◎",
				value: "THE EDITOR, NATIVE",
				note: "ONE ARTIFACT, ONE MEASURE"
			}
		})}` : renderTemplate`<div>
											<p class="specimen-frame__prose">${Prose}</p>
											<p class="specimen-frame__prose">${ProseSecond}</p>
										</div>`}`,
		"head": ($$result) => renderTemplate`${renderComponent($$result, "RecordBand", $$RecordBand, {
			"slot": "head",
			"band": {
				kicker: "/THE DECLARATION",
				heading: "The page's own opening",
				standfirst: "The shell declares the tracks; the page's head is the page's.",
				interval: "rest"
			}
		}, { "default": ($$result) => renderTemplate`
										<p class="specimen-frame__prose">${Prose}</p>
									` })}`,
		"rail": ($$result) => renderTemplate`${Entry.variant === "norail" ? null : renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
			"slot": "rail",
			"label": ShellRailSlot.label,
			"count": ShellRailSlot.count,
			"items": ShellRailSlot.items,
			"sticky": false
		})}`}`,
		"margin": ($$result) => renderTemplate`${Entry.variant === "tworails" || Entry.variant === "narrow" ? renderTemplate`<div>
											<p class="specimen-frame__aside-key">NOTE:</p>
											<p class="specimen-frame__prose">
												The register is the page's apparatus: the facts, the
												notes and the as-of that annotate the paper without
												interrupting it.
											</p>
										</div>` : null}`
	})}` : Entry.kind === "panes" ? renderTemplate`${renderComponent($$result, "ShellPanes", $$ShellPanes, {
		"ratio": Entry.variant === "7-5" ? "7/5" : Entry.variant === "1-1" ? "1/1" : "5/7",
		"layout": Entry.variant === "stack" ? "stack" : "panes",
		"primary": Entry.variant === "loading" ? {
			...PrimaryPane,
			state: "loading",
			keys: [
				"SECTION",
				"SUBSECTIONS",
				"READ"
			]
		} : Entry.variant === "absent" ? { ...PrimaryPane } : PrimaryPane,
		"secondary": Entry.variant === "absent" ? {
			...SecondaryPane,
			state: "empty",
			empty: "The document has not been set from its source in this build, so the pane has nothing to print."
		} : SecondaryPane,
		"drawer": Entry.variant === "drawer" ? {
			label: "THE TRANSCRIPT",
			note: "12 TURNS",
			open: true
		} : {
			label: "THE TRANSCRIPT",
			note: "12 TURNS"
		},
		"dense": Entry.dense
	}, {
		"primary": ($$result) => renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
			"slot": "primary",
			"label": "ON THIS PAGE",
			"count": "05",
			"items": RailItems,
			"sticky": false
		})}`,
		"secondary": ($$result) => renderTemplate`<div>
										<p class="specimen-frame__prose">${Prose}</p>
										<p class="specimen-frame__prose">${ProseSecond}</p>
									</div>`,
		"drawer": ($$result) => renderTemplate`<div>
										<p class="specimen-frame__prose">
											The drawer holds what neither pane holds: the log, the
											transcript, the reference the reader consults rather than
											reads.
										</p>
									</div>`
	})}` : Entry.kind === "rail" ? renderTemplate`${renderComponent($$result, "ShellRail", $$ShellRail, {
		"label": Entry.variant === "statement" ? "THE LICENCE" : Entry.variant === "groups" ? "THE MANUAL" : "ON THIS PAGE",
		"count": Entry.variant === "one" ? "01" : Entry.variant === "many" ? "26" : Entry.variant === "groups" ? "08" : Entry.variant === "empty" ? "05" : Entry.variant === "loading" ? "05" : "05",
		"items": Entry.variant === "one" ? [RailItems[0]] : Entry.variant === "many" ? RailMany : Entry.variant === "statement" ? RailStatements : Entry.variant === "long" ? [{
			mark: "01",
			label: "THE RUNTIME, ITS BOUNDARIES, AND WHAT IT DOES NOT OWN",
			note: "One line under the label, when the row needs a qualification.",
			meta: "06"
		}, ...RailItems.slice(1)] : RailItems,
		"groups": Entry.variant === "groups" ? RailGroups : void 0,
		"current": "location",
		"state": Entry.variant === "empty" ? "empty" : Entry.variant === "loading" ? "loading" : "rest",
		"empty": "The manual's sections have not been read in this build, so the rail lists nothing.",
		"keys": [
			"SECTION",
			"SUBSECTIONS",
			"READ"
		],
		"sticky": false,
		"dense": Entry.dense,
		"foot": Entry.variant === "foot" ? {
			label: "READ THE INDEX",
			href: "/Contents"
		} : void 0
	}, {})}` : Entry.kind === "plate" ? renderTemplate`${renderComponent($$result, "ShellPlate", $$ShellPlate, {
		"index": "PLATE_01",
		"figure": "THE BUILD PIPELINE",
		"source": "/DOC/BUILD-PIPELINE",
		"state": Entry.variant === "absence" ? "UNAVAILABLE" : "VERIFIED",
		"proposition": Entry.variant === "absence" ? "The plate's channel is complete and its field states what is missing." : "One artifact, printed at the page's own width, with its provenance beside it.",
		"bleed": Entry.variant === "bleed" ? "viewport" : "container",
		"height": Entry.variant === "tall" ? "34rem" : void 0,
		"media": Entry.variant === "image" ? {
			src: "/Asset/Seal/Land.svg",
			alt: "The Land seal, as a plate's evidence.",
			position: "center"
		} : void 0,
		"trace": Entry.variant === "trace" || Entry.variant === "bleed" ? {
			mark: "〈BUILD〉",
			value: "SOURCE → VERIFY → PREPARE",
			note: "THREE STAGES, NO INTERMEDIATE ARTIFACT"
		} : void 0,
		"absence": Entry.variant === "absence" ? {
			status: "UNAVAILABLE",
			wouldBe: "A photograph of the workbench at the moment the tree resolved, or a printed trace of the build.",
			whyNot: "No capture is filed for this plate: the manifest lists the subject and no image has been made from it yet.",
			next: {
				label: "READ THE MANIFEST",
				href: "/Download"
			}
		} : void 0
	}, { "default": ($$result) => renderTemplate`${Entry.variant === "slot" ? renderTemplate`<div class="specimen-frame__plate-slot">
											<p class="specimen-frame__plate-mark">◎</p>
											<p class="specimen-frame__plate-value">
												THE SHEET, AS A DOCUMENT
											</p>
											<p class="specimen-frame__plate-note">
												A COMPOSED PLATE: THE PAGE'S OWN ELEMENT, FRAMED
											</p>
										</div>` : null}` })}` : Entry.kind === "shell" ? renderTemplate`${renderComponent($$result, "SurfaceShell", $$SurfaceShell, {
		"index": "# PORTAL_01",
		"title": "The portal, and what it holds",
		"standfirst": "One page, one instrument head, and the bands the surface states itself in.",
		"states": [Row$1("STATUS", "VERIFIED")],
		"declarations": Declarations,
		"rows": SurfaceRows,
		"life": Entry.variant === "live" ? "LIVE" : "BETA",
		"lifeNote": "SOURCE: /STATUS READ AT THIS COMMIT"
	}, { "default": ($$result) => renderTemplate`
									<div class="specimen-frame__surface-body">
										<p class="specimen-frame__prose">${Prose}</p>
									</div>
								` })}` : Entry.kind === "head" ? renderTemplate`${renderComponent($$result, "SurfaceHead", $$SurfaceHead, {
		"index": "# ACCOUNT_01",
		"title": "The account, and what it keeps",
		"proposition": "A surface that is named and specified before it is built.",
		"states": [Row$1("STATUS", "PREPARING")],
		"declarations": Declarations,
		"rows": SurfaceRows,
		"life": Entry.variant === "planned" ? "PLANNED" : "RETIRED",
		"lifeNote": "SOURCE: /STATUS READ AT THIS COMMIT"
	}, { "default": ($$result) => renderTemplate`
									<div class="specimen-frame__head-marks">
										${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": "NATIVE",
		"tone": "ipc",
		"dot": true
	})}
										${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": "CC0",
		"tone": "mute"
	})}
									</div>
								` })}` : Entry.kind === "region" ? renderTemplate`${renderComponent($$result, "SurfaceRegion", $$SurfaceRegion, {
		"index": "# 04",
		"id": `frame-region-${Entry.mark}`,
		"title": "The records this region holds",
		"standfirst": "A region is a band, not a card: it opens on an index and an `h2`.",
		"state": Entry.variant === "loading" ? "loading" : "empty",
		"empty": "The records this region lists have not been filed in this build, so the region states what would be here rather than printing an empty body.",
		"keys": [
			"RECORD",
			"ROUTE",
			"STATE"
		]
	}, { "default": ($$result) => renderTemplate`
									<p class="specimen-frame__prose">${Prose}</p>
								` })}` : Entry.kind === "register" ? renderTemplate`${renderComponent($$result, "SurfaceState", $$SurfaceState, {
		"states": Vocabulary.map((Word) => Row$1("STATE", Word)),
		"columns": 2
	})}` : Entry.kind === "statusline" ? renderTemplate`${renderComponent($$result, "SurfaceStatusLine", $$SurfaceStatusLine, {
		"states": [Row$1("STATUS", "VERIFIED"), Row$1("SIGNAL", "LOADING")],
		"declarations": Declarations
	})}` : Entry.kind === "badges" ? renderTemplate`<div class="specimen-frame__marks">
									${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": "Active",
		"tone": "grpc",
		"dot": true
	})}
									${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": "16 Permutations",
		"tone": "mute"
	})}
									${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": "Coming Soon",
		"tone": "tauri"
	})}
									${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": "CC0 Licensed",
		"tone": "ipc"
	})}
									${renderComponent($$result, "SurfaceBadge", $$SurfaceBadge, {
		"label": "Unavailable",
		"tone": "wasm"
	})}
								</div>` : Entry.kind === "chips" ? renderTemplate`${renderComponent($$result, "SurfaceChips", $$SurfaceChips, { "chips": [
		"ACTIVE",
		"PREPARING",
		"UNAVAILABLE",
		"ARCHIVED",
		"VERIFIED"
	] })}` : Entry.kind === "absent" ? renderTemplate`${renderComponent($$result, "SurfaceAbsent", $$SurfaceAbsent, {
		"status": "INTERRUPTED",
		"wouldBe": "The release record for this channel, with its checksums.",
		"whyNot": "The manifest was read and the record's own read failed: the request returned nothing, and nothing is not an empty record.",
		"next": {
			label: "READ THE MANIFEST",
			href: "/Download"
		},
		"retry": Entry.variant === "retry" ? {
			label: "READ THE RECORD AGAIN",
			href: "/Download"
		} : void 0,
		"note": "SOURCE: /DOWNLOAD MANIFEST SECTION 2",
		"dense": Entry.dense
	})}` : Entry.kind === "life" ? renderTemplate`${renderComponent($$result, "SurfaceLife", $$SurfaceLife, {
		"term": "Coming Soon",
		"note": "SOURCE: THE PAGE'S OWN ADJECTIVE, WHICH IS THE DEFECT THIS BLOCK REMOVES."
	})}` : Entry.kind === "state" ? renderTemplate`${renderComponent($$result, "ShellState", $$ShellState, {
		"kind": Entry.variant === "partial" ? "partial" : "stale",
		"index": "REGISTER / 00",
		"statement": Entry.variant === "partial" ? "Three of the record's five facts were read; two were not." : "The release record was last read on 2026-01-05.",
		"cause": Entry.variant === "partial" ? "The build reads the manifest and the licence file; the checksum file is generated by the release job and has not run." : "The record is regenerated when a release is cut, and no release has been cut since.",
		"next": {
			label: "READ THE MANIFEST",
			href: "/Download"
		},
		"rows": Entry.variant === "partial" ? [
			{
				key: "TARGET:",
				value: "MACOS AARCH64"
			},
			{
				key: "LICENSE:",
				value: "CC0"
			},
			{
				key: "CHECKSUM:",
				value: "UNAVAILABLE"
			}
		] : void 0,
		"asOf": Entry.variant === "partial" ? void 0 : "2026-01-05",
		"age": Entry.variant === "partial" ? void 0 : "318 DAYS",
		"surface": Entry.variant === "bare" ? "bare" : "box",
		"dense": Entry.dense
	})}` : Entry.kind === "edgeleaf" ? renderTemplate`${renderComponent($$result, "EdgeLeaf", $$EdgeLeaf, {
		"path": "/Specimen",
		"canonical": "/Specimen",
		"section": DocPart,
		"state": Entry.variant === "stale" ? "stale" : "unfiled"
	})}` : Entry.kind === "edgeturn" ? renderTemplate`${renderComponent($$result, "EdgeTurn", $$EdgeTurn, {
		"canonical": "/Doc/Rust",
		"state": Entry.variant === "missing" ? "missing" : "index"
	})}` : Entry.kind === "print" ? renderTemplate`${renderComponent($$result, "PrintRecord", $$PrintRecord, {})}` : null}
						</div>
					</article>`)}
			</div>
		</section>`)}
</div>`;
}, "/Source/Component/Specimen/SpecimenFrame.astro", void 0);
// Source/Component/Specimen/SpecimenFrameMatrix.astro
var $$SpecimenFrameMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$2.flatMap((Row) => Columns$2.filter((Column) => MatrixCell$2(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$2(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$2[Index].group !== Columns$2[Index - 1].group;
	const Figures = MatrixRegister$2();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="frame-matrix-sheet" id="frame-matrix">
	<div class="frame-matrix-sheet__scroll">
		<table class="frame-matrix-sheet__table">
			<thead>
				<tr class="frame-matrix-sheet__head-row">
					<th class="frame-matrix-sheet__corner" scope="col">
						<span class="frame-matrix-sheet__corner-label">
							COMPONENT
						</span>
						<span class="frame-matrix-sheet__corner-ask">
							${Columns$2.length} CONDITIONS
						</span>
					</th>

					${Columns$2.map((Column, Index) => renderTemplate`<th${addAttribute(["frame-matrix-sheet__head", OpensGroup(Index) && "frame-matrix-sheet__head--group"], "class:list")} scope="col">
							<span class="frame-matrix-sheet__head-label">
								${Column.label}
							</span>
							<span class="frame-matrix-sheet__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$2.map((Row) => renderTemplate`<tr class="frame-matrix-sheet__row">
						<th class="frame-matrix-sheet__name" scope="row">
							<span class="frame-matrix-sheet__name-text">
								${Row.name}
							</span>
							<span class="frame-matrix-sheet__name-file">
								${Row.file}
							</span>
							<span class="frame-matrix-sheet__name-count">
								${BuiltOf$2(Row)} / ${Columns$2.length}
							</span>
						</th>

						${Columns$2.map((Column, Index) => {
		const Cell = MatrixCell$2(Row, Column);
		return renderTemplate`<td${addAttribute(["frame-matrix-sheet__cell", OpensGroup(Index) && "frame-matrix-sheet__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="frame-matrix-sheet__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="frame-matrix-sheet__na">
											N/A
											<span class="frame-matrix-sheet__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="frame-matrix-sheet__notes">
		<p class="frame-matrix-sheet__notes-head">
			<span class="frame-matrix-sheet__notes-label">NOTES:</span>
			<span class="frame-matrix-sheet__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="frame-matrix-sheet__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="frame-matrix-sheet__note"${addAttribute(`frame-note-${Note.mark}`, "id")}>
					<span class="frame-matrix-sheet__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="frame-matrix-sheet__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="frame-matrix-sheet__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="frame-matrix-sheet__caption">
		<span class="frame-matrix-sheet__caption-key">READ:</span>
		<span class="frame-matrix-sheet__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount$2} of ${CellCount$2} cells are built; ${ReasonCount$2} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the PLATE row and "built" on the RAIL
			row are not the same construction.
		</span>
		<span class="frame-matrix-sheet__caption-source">
			<span class="frame-matrix-sheet__caption-key">SOURCE:</span>
			<span class="frame-matrix-sheet__caption-value frame-matrix-sheet__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/FRAME.TS
			</span>
		</span>
	</figcaption>

	<div class="frame-matrix-sheet__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="frame-matrix-sheet__improvements">
		<p class="frame-matrix-sheet__notes-head">
			<span class="frame-matrix-sheet__notes-label">
				IMPROVEMENTS:
			</span>
			<span class="frame-matrix-sheet__notes-count">
				${Improvements.length} BEHAVIOURS THE MATRIX REVEALED
			</span>
		</p>

		${Improvements.map((Improvement) => renderTemplate`<article class="frame-matrix-sheet__improvement">
				<header class="frame-matrix-sheet__improvement-head">
					<span class="frame-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="frame-matrix-sheet__improvement-name">
						${Improvement.component}
					</span>
					<span class="frame-matrix-sheet__improvement-rule" aria-hidden="true">
						/
					</span>
					<span class="frame-matrix-sheet__improvement-from">
						${Improvement.from}
					</span>
				</header>

				<p class="frame-matrix-sheet__improvement-found">
					<span class="frame-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Improvement.found}
				</p>

				<p class="frame-matrix-sheet__improvement-built">
					<span class="frame-matrix-sheet__improvement-key">
						BUILT:
					</span>${" "}
					${Improvement.built}
				</p>
			</article>`)}
	</div>

	
	<div class="frame-matrix-sheet__observations">
		<p class="frame-matrix-sheet__notes-head">
			<span class="frame-matrix-sheet__notes-label">OBSERVED:</span>
			<span class="frame-matrix-sheet__notes-count">
				${Observations.length} THINGS THIS CARD DID NOT FIX
			</span>
		</p>

		${Observations.map((Observation) => renderTemplate`<article class="frame-matrix-sheet__observation">
				<header class="frame-matrix-sheet__observation-head">
					<span class="frame-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="frame-matrix-sheet__improvement-name">
						${Observation.component}
					</span>
				</header>

				<p class="frame-matrix-sheet__improvement-found">
					<span class="frame-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Observation.found}
				</p>

				<p class="frame-matrix-sheet__improvement-built">
					<span class="frame-matrix-sheet__improvement-key">
						OWNER:
					</span>${" "}
					${Observation.owner}
				</p>
			</article>`)}
	</div>

	
	<div class="frame-matrix-sheet__columns">
		<p class="frame-matrix-sheet__notes-head">
			<span class="frame-matrix-sheet__notes-label">
				BY CONDITION:
			</span>
			<span class="frame-matrix-sheet__notes-count">
				HOW MANY OF THE ${Rows$2.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="frame-matrix-sheet__column-list">
			${Columns$2.map((Column) => renderTemplate`<li class="frame-matrix-sheet__column"${addAttribute(BuiltIn$1(Column) === Rows$2.length ? "built" : "partial", "data-disposition")}>
					<span class="frame-matrix-sheet__column-label">
						${Column.label}
					</span>
					<span class="frame-matrix-sheet__column-count">
						${BuiltIn$1(Column)} / ${Rows$2.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenFrameMatrix.astro", void 0);
// Source/Component/Specimen/SpecimenNarrative.astro
var $$SpecimenNarrative = createComponent(($$result, $$props, $$slots) => {
	const Prose = "The editor runs natively on macOS, Windows and Linux: Rust and Tauri underneath, the VS Code extension API on top, and no bundled Chromium - the UI renders in the operating system's WebView.";
	const BandOf = (Row) => ({
		kicker: Row.label ?? "/THE SUBSTITUTION",
		heading: Row.state_name === "DENSE" ? "The section, inside the card" : "The substitution, and what it costs",
		standfirst: "One subject per band: a claim the chapter makes in one sentence, at most two lines.",
		footnote: "SOURCE: /DOC/BUILD-PIPELINE READ AT THIS COMMIT",
		...Row.width === "card" ? {} : { tone: "paper" },
		...Row.dense === true ? { dense: true } : {},
		...Row.state === "empty" || Row.state === "loading" ? { state: Row.state } : {},
		...Row.empty === void 0 ? {} : { empty: Row.empty }
	});
	const EntryFacts = [
		{
			key: "TARGET:",
			value: "MACOS AARCH64"
		},
		{
			key: "LICENSE:",
			value: "CC0 PUBLIC DOMAIN"
		},
		{
			key: "STATUS:",
			value: "ACTIVE"
		}
	];
	const EntryOf = (Row) => {
		const Name = Row.label ?? "LAND";
		return {
			index: `# ${Name}_01`,
			name: Name,
			glyph: "↳",
			chips: [
				"RUST",
				"TAURI",
				"CC0"
			],
			body: `${Name.charAt(0)}${Name.slice(1).toLowerCase()}: ${Prose}`,
			href: "/Doc",
			...Row.state === void 0 ? {} : { state: Row.state },
			...Row.empty === void 0 ? {} : { empty: Row.empty },
			...Row.variant === "facts" ? { facts: EntryFacts } : {},
			note: "Component/Record/Type.ts THE ELEMENT RECORD",
			...Row.dense === true ? { dense: true } : {},
			...Row.surface === void 0 ? {} : { surface: Row.surface }
		};
	};
	const Pipeline = [
		{
			label: "SOURCE",
			line: "the tree at the commit this page was built from"
		},
		{
			label: "VERIFY",
			line: "the checksums, against the registry"
		},
		{
			label: "PREPARE",
			line: "the Tauri bundle, per target"
		},
		{
			label: "SIGN",
			line: "the artifact, once a key exists"
		},
		{
			label: "PUBLISH",
			line: "to the channel the release names"
		},
		{
			label: "ANNOUNCE",
			line: "the record, with its figures"
		},
		{
			label: "ARCHIVE",
			line: "the edition, under its stamp"
		},
		{
			label: "AUDIT",
			line: "the run, against its own transcript"
		},
		{
			label: "RETIRE",
			line: "the previous edition, when it expires"
		}
	];
	const StageOf = (Row) => {
		const Count = Row.rows ?? 4;
		return Array.from({ length: Count }, (_, Index) => {
			const Step = Pipeline[Index % Pipeline.length];
			/**
			* The run's own facts, where the row is about a run: the step the run is
			* at is `ACTIVE`, the steps before it are `VERIFIED`, and the step the
			* run stopped on is `INTERRUPTED` with everything after it `PREPARING`.
			*/
			const Position = Row.current === void 0 ? void 0 : Number(Row.current);
			const Index_ = Index + 1;
			const State = Row.state === "interrupted" ? Index_ === 3 ? "interrupted" : Index_ < 3 ? "verified" : "preparing" : Position === void 0 ? void 0 : Index_ < Position ? "verified" : Index_ === Position ? "active" : "preparing";
			return {
				index: String(Index_).padStart(2, "0"),
				label: Step.label,
				line: Step.line,
				href: "/Doc/Build-Pipeline",
				...State === void 0 ? {} : { state: State },
				...Row.variant === "detail" ? { detail: `${Step.label} is the stage that ${Step.line}. It runs once per target, in the order the pipeline prints, and it writes its own transcript so the run can be checked afterwards.` } : {}
			};
		});
	};
	const LongCaption = "The workbench at first paint, before any document is open: the tree on the left, the editor's own field in the centre, and the panel that will carry the terminal, the problems and the extensions. The capture was taken on the reference machine at the commit this page was built from, at the default window size, with no theme installed - so what it shows is the editor as it ships and not as it can be dressed. The three marks in the corner are the render's own, not an overlay: the plate is a flash observation and the flash is part of what it records.";
	const FigureOf = (Row) => {
		if (Row.variant === "nofigure") return {
			caption: "The figure's evidence is its sentence: three stages, in order, each one a fact the pipeline prints about itself.",
			provenance: "Source/Function/Build/Index.ts THE STAGE LIST",
			folio: "〈FIGURE 02〉"
		};
		if (Row.variant === "long") return {
			caption: LongCaption,
			provenance: "Public/Evidence/Land/Workbench-01.png FLASH OBSERVATION",
			folio: "〈FIGURE 03〉",
			src: "/Evidence/Land/NightGlass-01.png",
			alt: "Rain-speckled glass reflecting a green light at night"
		};
		if (Row.variant === "open") return {
			caption: LongCaption,
			provenance: "Public/Evidence/Land/Workbench-01.png FLASH OBSERVATION",
			folio: "〈FIGURE 04〉",
			open: true,
			src: "/Evidence/Land/NightGlass-01.png",
			alt: "Rain-speckled glass reflecting a green light at night"
		};
		if (Row.state === "unavailable") return {
			caption: "The workbench at first paint. The capture is filed in the element's manifest and is not in this build.",
			provenance: "Public/Evidence/manifest.yaml STATUS: PLACEHOLDER",
			folio: "〈FIGURE 05〉",
			state: "unavailable",
			next: "READ THE ELEMENT'S MANIFEST, WHICH NAMES THE SUBJECT AND THE MODE"
		};
		return {
			caption: "Rain on glass at night, lit from behind: the element's own plate, and the one capture of the sixteen the manifests name that is in the build.",
			provenance: "Public/Evidence/Land/NightGlass-01.png FLASH OBSERVATION",
			folio: "〈FIGURE 01〉",
			src: "/Evidence/Land/NightGlass-01.png",
			alt: "Rain-speckled glass reflecting a green light at night"
		};
	};
	const PlateFacts = [
		{
			key: "MODE",
			value: "FLASH OBSERVATION"
		},
		{
			key: "CROP",
			value: "21 / 9, CENTRE"
		},
		{
			key: "USAGE",
			value: "/DOC, /DOWNLOAD"
		}
	];
	const PlateOf = (Row) => ({
		index: "PLATE_01",
		label: "THE WORKBENCH",
		subject: "The editor at first paint, with no document open.",
		caption: "Read the tree first, then the field, then the panel: the three regions the interface is made of, in the order a reader meets them.",
		facts: PlateFacts,
		source: "Public/Evidence/Land/manifest.yaml",
		asOf: "2026-11-14",
		...Row.variant === "open" ? { open: true } : {},
		...Row.state === "unavailable" ? {
			state: "unavailable",
			next: "READ THE MANIFEST, WHICH NAMES THE SUBJECT AND THE MODE"
		} : {
			src: "/Evidence/Land/NightGlass-01.png",
			alt: "Rain-speckled glass reflecting a green light at night"
		}
	});
	const LongConfig = [
		"{",
		"  \"target\": \"macos-aarch64\",",
		"  \"features\": [\"telemetry\", \"updater\", \"signing\"],",
		"  \"identifier\": \"land.editor.desktop.application.bundle.for.macos.aarch64.with.the.default.entitlements.and.no.sandbox.profile\",",
		"  \"window\": { \"width\": 1440, \"height\": 900 },",
		"}"
	];
	const BuildOutput = Array.from({ length: 12 }, (_, Index) => `stage ${String(Index + 1).padStart(2, "0")} / 12\u2001${Pipeline[Index % Pipeline.length].label.toLowerCase()}\u2001ok`);
	const WellOf = (Row) => {
		if (Row.state === "empty") return {
			label: "INSTALL",
			language: "bash",
			lines: [],
			state: "empty",
			empty: Row.empty,
			source: "/Doc/Install"
		};
		if (Row.variant === "wrap") return {
			label: "CONFIG",
			language: "json",
			lines: LongConfig,
			wrap: true,
			note: "THE CONFIG IS READ, NOT TYPED: THE WELL WRAPS IT SO THE LONGEST VALUE PRINTS IN FULL.",
			source: "tauri.conf.json"
		};
		if (Row.variant === "window") return {
			label: "OUTPUT",
			language: "text",
			lines: BuildOutput,
			window: {
				showing: 4,
				total: "240"
			},
			note: "THE COPY PAYLOAD IS EVERY LINE THE BLOCK HOLDS; THE PAGE PRINTS THE FIRST FOUR AND NAMES THE REST.",
			source: "the build's own log, at this commit"
		};
		return {
			label: "INSTALL",
			language: "bash",
			lines: [
				"$ git clone https://github.com/CodeEditorLand/Site",
				"$ cd Site && dum install",
				"$ dum Run # http://localhost:9999/"
			],
			source: "/Doc/Install"
		};
	};
	const Turns = [
		{
			mark: "→",
			speaker: "READER",
			line: "dum Run",
			stamp: "00:00"
		},
		{
			mark: "↳",
			speaker: "BUILD",
			line: "reading Source/Content/Record/Land.ts",
			stamp: "00:01"
		},
		{
			mark: "↳",
			speaker: "BUILD",
			line: "stage 01 / 12 source ok",
			stamp: "00:04"
		},
		{
			mark: "→",
			speaker: "READER",
			line: "open /Doc/Build-Pipeline",
			stamp: "00:06"
		},
		{
			mark: "↳",
			speaker: "BUILD",
			line: "route resolved: 26 routes in the register",
			stamp: "00:07"
		},
		{
			mark: "#",
			speaker: "DESK",
			line: "the session is recorded from the first command",
			stamp: "00:09"
		}
	];
	const TranscriptOf = (Row) => {
		const Count = Row.rows ?? Turns.length;
		return {
			index: "TRANSCRIPT_01",
			label: "BUILD",
			turns: Array.from({ length: Count }, (_, Index) => {
				const Turn = Turns[Index % Turns.length];
				return Row.state === "failed" && Index === 3 ? {
					...Turn,
					mark: "◎",
					speaker: "BUILD",
					line: "stage 04 / 12 sign failed",
					state: "interrupted",
					cause: "no signing key is configured for this target",
					next: "SET LAND_SIGNING_KEY, OR BUILD WITH SIGNING DISABLED"
				} : Turn;
			}),
			source: "/Doc/Build-Pipeline THE RUN AT THIS COMMIT",
			asOf: "2026-11-19",
			...Row.state === "loading" ? { state: "loading" } : Row.state === "empty" || Count === 0 ? {
				state: "empty",
				empty: Row.empty
			} : {},
			...Row.variant === "window" ? { window: {
				showing: Count,
				total: "240"
			} } : {},
			...Row.state === "failed" ? {
				retry: {
					label: "RE-RUN THE BUILD",
					href: "/Doc/Build-Pipeline"
				},
				note: "THE SESSION STOPS AT THE FIRST FAILED STAGE AND DOES NOT RETRY ITSELF."
			} : {}
		};
	};
	const PairOf = (Row) => ({
		left: {
			label: "/FROM SOURCE",
			body: "Clone the tree, install the workspace, run the dev server. The build you read is the build you ran, and every fact on the page came out of it.",
			subject: true,
			note: "/Doc/Install"
		},
		right: Row.state === "empty" ? {
			label: "/FROM THE RELEASE",
			empty: Row.empty,
			state: "unavailable",
			note: "Public/Release/manifest.yaml"
		} : {
			label: "/FROM THE RELEASE",
			body: "Download the signed artifact for your target. No artifact exists yet: signing is planned and the manifest says so.",
			state: "preparing",
			note: "Public/Release/manifest.yaml"
		},
		...Row.variant === "relation" ? { relation: "BOTH READ THE SAME TREE AT THE SAME COMMIT" } : {},
		caption: "The two ways to get the editor, read against each other: one exists today, and one is a plan with a manifest."
	});
	const HeroFacts = [
		{
			key: "TARGET:",
			value: "MACOS WINDOWS LINUX"
		},
		{
			key: "LICENSE:",
			value: "CC0 PUBLIC DOMAIN"
		},
		{
			key: "SIGNAL:",
			value: "ACTIVE"
		},
		{
			key: "SOURCE:",
			value: "/DOC/BUILD-PIPELINE",
			code: true
		}
	];
	const HeroOf = (Row) => ({
		index: "# LAND_01",
		claim: "〈RUST + TAURI〉",
		route: "/CHANNEL:PUBLIC",
		status: {
			state: "active",
			tone: "specimen"
		},
		metadata: HeroFacts,
		relation: "LAND:",
		proposition: "READ THE BUILD PIPELINE",
		seal: "Land",
		action: {
			label: "READ THE DOCUMENT",
			href: "/Doc"
		},
		...Row.variant === "nofigure" ? {} : Row.state === "unavailable" ? { evidence: {
			state: "unavailable",
			next: "READ THE ELEMENT'S MANIFEST"
		} } : { evidence: {
			src: "/Evidence/Land/NightGlass-01.png",
			alt: "Rain-speckled glass reflecting a green light at night"
		} }
	});
	const DocRows = [
		{
			title: "Build Pipeline",
			note: "the three stages, and the artifact each one produces",
			marker: "/DOC"
		},
		{
			title: "Install",
			note: "from source, on the three targets",
			marker: "/DOC"
		},
		{
			title: "Extensions",
			note: "the unmodified VS Code API",
			marker: "/DOC"
		},
		{
			title: "Protocols",
			note: "gRPC, IPC, TCP and WASM, and when each is used",
			marker: "/DOC"
		},
		{
			title: "Verify",
			note: "the checksums, and what they are checksums of",
			marker: "/DOC"
		},
		{
			title: "License",
			note: "CC0, and what it permits",
			marker: "/DOC"
		},
		{
			title: "Glossary",
			note: "the document's twenty terms",
			marker: "/MORE"
		},
		{
			title: "Compare",
			note: "the editor against the alternatives",
			marker: "/MORE"
		},
		{
			title: "Status",
			note: "what is built and what is not",
			marker: "/MORE"
		},
		{
			title: "Changelog",
			note: "every edition, with its date",
			marker: "/MORE"
		},
		{
			title: "Contributing",
			note: "how a change is proposed",
			marker: "/MORE"
		},
		{
			title: "Privacy",
			note: "what is collected, which is nothing",
			marker: "/LEGAL"
		}
	];
	const ArchiveOf = (Row) => {
		const Count = Row.rows ?? 6;
		const Entries = Array.from({ length: Count }, (_, Index) => {
			const Doc = DocRows[Index % DocRows.length];
			return {
				title: Doc.title,
				href: "/Doc",
				note: Doc.note,
				marker: Doc.marker,
				group: Index < 4 ? "/THE BUILD" : "/THE RECORD",
				...Row.variant === "gone" && Index === 2 ? { state: "gone" } : {}
			};
		});
		return {
			index: "ARCHIVE_01",
			heading: "The document, filed",
			count: Row.variant === "window" ? "240 ENTRIES" : `${Count} ${Count === 1 ? "ENTRY" : "ENTRIES"}`,
			entries: Entries,
			...Row.state === "empty" || Count === 0 ? {
				state: "empty",
				empty: Row.empty
			} : {},
			...Row.variant === "window" ? { window: {
				showing: Count,
				total: "240"
			} } : {},
			note: "READ FROM THE DOC COLLECTION AT BUILD TIME AS OF THIS COMMIT"
		};
	};
	const AsideRows = [
		{
			key: "ELECTRON:",
			value: "NOT USED"
		},
		{
			key: "CHROMIUM:",
			value: "NOT BUNDLED"
		},
		{
			key: "NODE:",
			value: "NOT IN THE PROCESS TREE"
		},
		{
			key: "EXTENSIONS:",
			value: "UNMODIFIED"
		},
		{
			key: "TELEMETRY:",
			value: "FEATURE GATED"
		}
	];
	const AsideOf = (Row) => ({
		index: "ASIDE_01",
		label: "WHAT THIS DOES NOT COVER",
		line: "↳ THE FOUR THINGS A READER ASSUMES AND THIS PAGE DOES NOT PROMISE",
		rows: AsideRows,
		source: "/Doc/Build-Pipeline SECTION 4",
		...Row.variant === "open" ? { open: true } : {},
		...Row.state === "loading" ? { state: "loading" } : {},
		...Row.variant === "count" ? { count: "04 OF 09" } : {}
	});
	const MarginOf = (Row) => ({
		index: "NOTE_01",
		label: "THE DATE",
		body: "Every figure on this page was counted at the commit the page was built from, and the commit is printed in the footer record.",
		source: Row.variant === "nosource" ? void 0 : "Content/Register/Routes.ts COUNTED AT BUILD",
		asOf: "2026-11-19",
		state: Row.variant === "nosource" ? "unavailable" : void 0,
		...Row.variant === "gone" ? { link: {
			label: "THE REGISTER",
			href: "/Contents",
			state: "gone"
		} } : { link: {
			label: "THE REGISTER",
			href: "/Contents"
		} }
	});
	const Bars = [
		{
			label: "SECTIONS",
			value: "09",
			share: .9
		},
		{
			label: "WORDS",
			value: "1,240",
			share: .62
		},
		{
			label: "MINUTES",
			value: "6",
			share: .3
		}
	];
	const InsetOf = (Row) => {
		const Figure = Row.variant === "bars" || Row.variant === "total" ? {
			caption: "The shape of the chapter this note hangs beside.",
			source: "Content/Doc/Build-Pipeline.ts",
			asOf: "2026-11-19",
			bars: Bars,
			...Row.variant === "total" ? { total: {
				label: "TOTAL SECTIONS",
				value: "09",
				share: 1
			} } : {}
		} : Row.variant === "absent" ? {
			caption: "The measure of the chapter, taken at this commit.",
			source: "Content/Doc/Build-Pipeline.ts",
			state: "unavailable",
			next: "READ THE CHAPTER, WHICH PRINTS ITS OWN COUNT"
		} : void 0;
		return {
			index: "INSET_01",
			label: "THE SHAPE",
			body: "The chapter is nine sections and six minutes: short enough to read before deciding, long enough to carry the three stages it describes.",
			source: "Content/Doc/Build-Pipeline.ts",
			state: "verified",
			...Figure === void 0 ? {} : { figure: Figure },
			link: {
				label: "READ THE CHAPTER",
				href: "/Doc/Build-Pipeline"
			}
		};
	};
	const StampOf = (Row) => ({
		index: "STAMP_01",
		label: "EDITION",
		mark: "〈EDITION 01〉",
		route: "/CHANNEL:PUBLIC",
		rows: [
			{
				key: "ISSUED:",
				value: "2026-11-19"
			},
			{
				key: "HOLDING:",
				value: "CC0 PUBLIC DOMAIN"
			},
			{
				key: "REACHES:",
				value: "MACOS WINDOWS LINUX"
			}
		],
		authority: "VERIFY: /VERIFY AGAINST THE CHECKSUMS IN THE MANIFEST",
		state: "verified",
		note: "THE MARK COVERS THE TREE, NOT THE RELEASE ARTIFACTS: NOTHING IS DOWNLOADABLE YET.",
		...Row.state === "revoked" ? {
			revoked: "THE EDITION WAS SUPERSEDED BY EDITION 02 ON 2026-11-19",
			state: "archived"
		} : {},
		...Row.variant === "expires" ? {
			expires: "2027-11-19",
			verify: {
				label: "VERIFY THE MARK",
				href: "/Verify"
			}
		} : {}
	});
	const FailureOf = (Row) => ({
		index: "FAILURE_01",
		name: "BLANK WORKBENCH",
		symptom: "The window opens, the tree is empty, and no document is loaded: the editor is running and has nothing to show.",
		cause: "The workspace was opened at a path the editor cannot read, so the tree resolved to nothing and the last document's handle was stale.",
		next: Row.variant === "deadend" ? "UNAVAILABLE" : "OPEN THE WORKSPACE FROM ITS ROOT, NOT FROM A PARENT DIRECTORY",
		state: "interrupted",
		source: "/Doc/Troubleshooting SECTION 2",
		...Row.variant === "deadend" ? {} : {},
		...Row.variant === "recovery" ? {
			recovery: {
				label: "RE-OPEN THE WORKSPACE",
				href: "/Doc/Troubleshooting"
			},
			detail: "The failure reproduces when the editor is started from a shell whose working directory is the repository's parent: the tree walks up, finds no package manifest, and stops. Starting from the root, or passing the path explicitly, resolves it. The log line is `workspace: resolve -> none` at the moment the window is created."
		} : {}
	});
	const SkinClass = (Row) => {
		return `specimen-narrative__stage specimen-narrative__stage--${Row.width ?? "band"}`;
	};
	return renderTemplate`${maybeRenderHead($$result)}<div class="specimen-narrative">
	${Groups$3.map((Group) => renderTemplate`<section class="specimen-narrative__group"${addAttribute(Group.key, "key")}>
			<p class="specimen-narrative__group-head">
				<span class="specimen-narrative__group-kicker">
					${Group.label}
				</span>
				<span class="specimen-narrative__group-count">
					${InGroup$3(Group.key).length}
				</span>
			</p>

			<p class="specimen-narrative__group-note">${Group.note}</p>

			<div class="specimen-narrative__rows">
				${InGroup$3(Group.key).map((Entry) => renderTemplate`<article class="specimen-narrative__row"${addAttribute(`narrative-${Entry.mark}`, "id")}>
						<header class="specimen-narrative__spec">
							<p class="specimen-narrative__mark">
								<span class="specimen-narrative__mark-hash" aria-hidden="true">
									#
								</span>
								${Entry.mark}
							</p>

							<h3 class="specimen-narrative__state">
								${Entry.state_name}
							</h3>

							<p class="specimen-narrative__part">
								${Entry.component}
							</p>

							<p class="specimen-narrative__when">
								${Entry.when}
							</p>
						</header>

						<div${addAttribute(SkinClass(Entry), "class")}${addAttribute(Entry.width ?? "band", "data-skin")}>
							${Entry.kind === "band" ? renderTemplate`${renderComponent($$result, "RecordBand", $$RecordBand, { "band": BandOf(Entry) }, { "default": ($$result) => renderTemplate`
									<p class="specimen-narrative__prose">
										${Prose}
									</p>
									${renderComponent($$result, "RecordLedger", $$RecordLedger, { "rows": [{
		key: "STAGES:",
		value: "03",
		note: "source, verify, prepare"
	}, {
		key: "TARGET:",
		value: "MACOS AARCH64"
	}] })}
								` })}` : Entry.kind === "entry" ? renderTemplate`${renderComponent($$result, "RecordEntry", $$RecordEntry, { ...EntryOf(Entry) })}` : Entry.kind === "stage" ? renderTemplate`${renderComponent($$result, "RecordStage", $$RecordStage, {
		"stages": StageOf(Entry),
		"variant": Entry.variant === "plates" ? "plates" : "rail",
		"orientation": Entry.rows === 9 ? "stack" : "row",
		"current": Entry.current,
		"state": Entry.rows === 0 ? "empty" : void 0,
		"empty": Entry.empty
	})}` : Entry.kind === "figure" ? renderTemplate`${renderComponent($$result, "RecordFigure", $$RecordFigure, { ...FigureOf(Entry) })}` : Entry.kind === "plate" ? renderTemplate`${renderComponent($$result, "RecordPlate", $$RecordPlate, {
		"plate": PlateOf(Entry),
		"scope": `narrative-${Entry.mark}`
	})}` : Entry.kind === "well" ? renderTemplate`${renderComponent($$result, "RecordWell", $$RecordWell, { ...WellOf(Entry) })}` : Entry.kind === "transcript" ? renderTemplate`${renderComponent($$result, "RecordTranscript", $$RecordTranscript, {
		"transcript": TranscriptOf(Entry),
		"scope": `narrative-${Entry.mark}`
	})}` : Entry.kind === "pair" ? renderTemplate`${renderComponent($$result, "RecordPair", $$RecordPair, { "pair": PairOf(Entry) })}` : Entry.kind === "hero" ? renderTemplate`${renderComponent($$result, "RecordHero", $$RecordHero, { ...HeroOf(Entry) })}` : Entry.kind === "archive" ? renderTemplate`${renderComponent($$result, "RecordArchive", $$RecordArchive, { ...ArchiveOf(Entry) })}` : Entry.kind === "aside" ? renderTemplate`${renderComponent($$result, "RecordAside", $$RecordAside, { "aside": AsideOf(Entry) })}` : Entry.kind === "margin" ? renderTemplate`${renderComponent($$result, "RecordMargin", $$RecordMargin, { "note": MarginOf(Entry) })}` : Entry.kind === "inset" ? renderTemplate`${renderComponent($$result, "RecordInset", $$RecordInset, { "inset": InsetOf(Entry) })}` : Entry.kind === "stamp" ? renderTemplate`${renderComponent($$result, "RecordStamp", $$RecordStamp, {
		"stamp": StampOf(Entry),
		"scope": `narrative-${Entry.mark}`
	})}` : Entry.kind === "failure" ? renderTemplate`${renderComponent($$result, "RecordFailure", $$RecordFailure, { "failure": FailureOf(Entry) })}` : null}
						</div>
					</article>`)}
			</div>
		</section>`)}
</div>`;
}, "/Source/Component/Specimen/SpecimenNarrative.astro", void 0);
// Source/Component/Specimen/SpecimenNarrativeMatrix.astro
var $$SpecimenNarrativeMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$3.flatMap((Row) => Columns$3.filter((Column) => MatrixCell$3(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$3(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$3[Index].group !== Columns$3[Index - 1].group;
	const Figures = MatrixRegister$3();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="narrative-matrix-sheet" id="narrative-matrix">
	<div class="narrative-matrix-sheet__scroll">
		<table class="narrative-matrix-sheet__table">
			<thead>
				<tr class="narrative-matrix-sheet__head-row">
					<th class="narrative-matrix-sheet__corner" scope="col">
						<span class="narrative-matrix-sheet__corner-label">
							COMPONENT
						</span>
						<span class="narrative-matrix-sheet__corner-ask">
							${Columns$3.length} CONDITIONS
						</span>
					</th>

					${Columns$3.map((Column, Index) => renderTemplate`<th${addAttribute(["narrative-matrix-sheet__head", OpensGroup(Index) && "narrative-matrix-sheet__head--group"], "class:list")} scope="col">
							<span class="narrative-matrix-sheet__head-label">
								${Column.label}
							</span>
							<span class="narrative-matrix-sheet__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$3.map((Row) => renderTemplate`<tr class="narrative-matrix-sheet__row">
						<th class="narrative-matrix-sheet__name" scope="row">
							<span class="narrative-matrix-sheet__name-text">
								${Row.name}
							</span>
							<span class="narrative-matrix-sheet__name-file">
								${Row.file}
							</span>
							<span class="narrative-matrix-sheet__name-count">
								${BuiltOf$3(Row)} / ${Columns$3.length}
							</span>
						</th>

						${Columns$3.map((Column, Index) => {
		const Cell = MatrixCell$3(Row, Column);
		return renderTemplate`<td${addAttribute(["narrative-matrix-sheet__cell", OpensGroup(Index) && "narrative-matrix-sheet__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="narrative-matrix-sheet__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="narrative-matrix-sheet__na">
											N/A
											<span class="narrative-matrix-sheet__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="narrative-matrix-sheet__notes">
		<p class="narrative-matrix-sheet__notes-head">
			<span class="narrative-matrix-sheet__notes-label">NOTES:</span>
			<span class="narrative-matrix-sheet__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="narrative-matrix-sheet__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="narrative-matrix-sheet__note"${addAttribute(`narrative-note-${Note.mark}`, "id")}>
					<span class="narrative-matrix-sheet__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="narrative-matrix-sheet__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="narrative-matrix-sheet__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="narrative-matrix-sheet__caption">
		<span class="narrative-matrix-sheet__caption-key">READ:</span>
		<span class="narrative-matrix-sheet__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount$3} of ${CellCount$3} cells are built; ${ReasonCount$3} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the BAND row and "built" on the HERO
			row are not the same construction.
		</span>
		<span class="narrative-matrix-sheet__caption-source">
			<span class="narrative-matrix-sheet__caption-key">SOURCE:</span>
			<span class="narrative-matrix-sheet__caption-value narrative-matrix-sheet__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/NARRATIVE.TS
			</span>
		</span>
	</figcaption>

	<div class="narrative-matrix-sheet__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="narrative-matrix-sheet__improvements">
		<p class="narrative-matrix-sheet__notes-head">
			<span class="narrative-matrix-sheet__notes-label">
				IMPROVEMENTS:
			</span>
			<span class="narrative-matrix-sheet__notes-count">
				${Improvements$1.length} BEHAVIOURS THE MATRIX REVEALED
			</span>
		</p>

		${Improvements$1.map((Improvement) => renderTemplate`<article class="narrative-matrix-sheet__improvement">
				<header class="narrative-matrix-sheet__improvement-head">
					<span class="narrative-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="narrative-matrix-sheet__improvement-name">
						${Improvement.component}
					</span>
					<span class="narrative-matrix-sheet__improvement-rule" aria-hidden="true">
						/
					</span>
					<span class="narrative-matrix-sheet__improvement-from">
						${Improvement.from}
					</span>
				</header>

				<p class="narrative-matrix-sheet__improvement-found">
					<span class="narrative-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Improvement.found}
				</p>

				<p class="narrative-matrix-sheet__improvement-built">
					<span class="narrative-matrix-sheet__improvement-key">
						BUILT:
					</span>${" "}
					${Improvement.built}
				</p>
			</article>`)}
	</div>

	
	<div class="narrative-matrix-sheet__observations">
		<p class="narrative-matrix-sheet__notes-head">
			<span class="narrative-matrix-sheet__notes-label">OBSERVED:</span>
			<span class="narrative-matrix-sheet__notes-count">
				${Observations$1.length} THINGS THIS CARD DID NOT FIX
			</span>
		</p>

		${Observations$1.map((Observation) => renderTemplate`<article class="narrative-matrix-sheet__observation">
				<header class="narrative-matrix-sheet__observation-head">
					<span class="narrative-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="narrative-matrix-sheet__improvement-name">
						${Observation.component}
					</span>
				</header>

				<p class="narrative-matrix-sheet__improvement-found">
					<span class="narrative-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Observation.found}
				</p>

				<p class="narrative-matrix-sheet__improvement-built">
					<span class="narrative-matrix-sheet__improvement-key">
						OWNER:
					</span>${" "}
					${Observation.owner}
				</p>
			</article>`)}
	</div>

	
	<div class="narrative-matrix-sheet__columns">
		<p class="narrative-matrix-sheet__notes-head">
			<span class="narrative-matrix-sheet__notes-label">
				BY CONDITION:
			</span>
			<span class="narrative-matrix-sheet__notes-count">
				HOW MANY OF THE ${Rows$3.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="narrative-matrix-sheet__column-list">
			${Columns$3.map((Column) => renderTemplate`<li class="narrative-matrix-sheet__column"${addAttribute(BuiltIn$2(Column) === Rows$3.length ? "built" : "partial", "data-disposition")}>
					<span class="narrative-matrix-sheet__column-label">
						${Column.label}
					</span>
					<span class="narrative-matrix-sheet__column-count">
						${BuiltIn$2(Column)} / ${Rows$3.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenNarrativeMatrix.astro", void 0);
// Source/Component/UI/ContextMenu.tsx
/**
* ContextMenu - the menu a right-click opens, and the same slip a left-click
* opens.
*
* A context menu is where a site most often stops being software: it is the
* surface with no visible trigger, so the only thing that tells the reader it
* belongs to this document is what it looks like. It is the same `.Slip` a
* dropdown is - same register line, same row grammar, same states - because it is
* the same object arriving by a different gesture.
*
* Radix owns the behaviour: the pointer position, arrow keys, Escape, focus
* return. The one thing this file states itself is the open state, because a
* context menu's door is a region rather than a button and the removed-trigger
* guard needs a `Close` that really closes - see below.
*/
/**
* One context menu.
*
* ─── THE DOOR IS A REGION, AND THE ROOT IS CONTROLLED SO THE GUARD CAN CLOSE ─
*
* `ContextMenu.Root` opens on a right-click, and its open state is *also* a prop
* (`open` / `onOpenChange`) - Radix reads the gesture into the same state a
* caller can hand in. The family therefore owns the mirror: the primitive is
* given `open`, the gesture still opens it through `onOpenChange`, and the
* removed-trigger guard's `Close` is a real close rather than a flag written
* next to an open menu.
*
* That distinction is the whole of this file's behaviour. A guard whose `Close`
* only flipped a local boolean would print `TRIGGER REMOVED` on the matrix and
* leave the menu floating over the hole where the region was - the failure the
* row exists to prove absent.
*
* The door is the trigger *region* - the element the pointer was over - which is
* exactly what a removed-trigger rule should watch, because a region that
* unmounts under an open menu is the same failure as a button that unmounts.
*/
function ContextMenu({ open, defaultOpen, onOpenChange, ...props }) {
	const [Mirrored, SetMirrored] = React.useState(defaultOpen ?? false);
	const IsOpen = open ?? Mirrored;
	const Element = React.useRef(null);
	const Close = React.useCallback(() => {
		SetMirrored(false);
		onOpenChange?.(false);
	}, [onOpenChange]);
	UseTriggerGuard(IsOpen, Element, Close);
	const Door = React.useMemo(() => ({
		Element,
		Open: IsOpen,
		Close
	}), [IsOpen, Close]);
	return /* @__PURE__ */ jsx(DoorContext.Provider, {
		value: Door,
		children: /* @__PURE__ */ jsx(ContextMenuPrimitive.Root, {
			"data-slot": "context-menu",
			open: IsOpen,
			onOpenChange: (Next) => {
				SetMirrored(Next);
				onOpenChange?.(Next);
			},
			...props
		})
	});
}
function ContextMenuTrigger({ ...props }) {
	const Door = React.useContext(DoorContext);
	const Ref = UseDoorRef(Door);
	return /* @__PURE__ */ jsx(ContextMenuPrimitive.Trigger, {
		ref: Ref,
		"data-slot": "context-menu-trigger",
		...props
	});
}
function ContextMenuContent({ className, dense = false, head, empty, foot, children, ...props }) {
	return /* @__PURE__ */ jsx(ContextMenuPrimitive.Portal, { children: /* @__PURE__ */ jsxs(ContextMenuPrimitive.Content, {
		"data-slot": "context-menu-content",
		"data-density": dense ? "dense" : void 0,
		"aria-label": head?.Name,
		className: cn("Slip", className),
		...props,
		children: [
			head ? /* @__PURE__ */ jsx(SlipRegister, { head }) : null,
			children,
			empty === void 0 ? null : /* @__PURE__ */ jsx(SlipEmpty, {
				Mark: empty.Mark ?? "NO RECORD",
				Line: empty.Line
			}),
			foot === void 0 ? null : /* @__PURE__ */ jsx(SlipFoot, { Items: foot })
		]
	}) });
}
function ContextMenuItem({ className, inset, variant = "default", mark = "→", meta, reason, current, ...props }) {
	return /* @__PURE__ */ jsx(ContextMenuPrimitive.Item, {
		"data-slot": "context-menu-item",
		"data-inset": inset,
		"data-variant": variant,
		"data-mark": mark,
		"data-meta": meta,
		"data-reason": reason,
		"data-current": current ? "true" : void 0,
		className: cn("Slip__Row", className),
		...props
	});
}
// Source/Component/UI/Drawer.tsx
function Drawer({ open, defaultOpen, onOpenChange, ...props }) {
	const Root = UseSlipRoot({
		open,
		defaultOpen,
		onOpenChange
	});
	return /* @__PURE__ */ jsx(DoorContext.Provider, {
		value: Root.Door,
		children: /* @__PURE__ */ jsx(Drawer$1.Root, {
			open: Root.Open,
			onOpenChange: Root.OnOpenChange,
			...props
		})
	});
}
function DrawerTrigger({ ...props }) {
	const Door = React.useContext(DoorContext);
	const Ref = UseDoorRef(Door);
	return /* @__PURE__ */ jsx(Drawer$1.Trigger, {
		ref: Ref,
		"data-slot": "drawer-trigger",
		...props
	});
}
function DrawerPortal({ ...props }) {
	return /* @__PURE__ */ jsx(Drawer$1.Portal, {
		"data-slot": "drawer-portal",
		...props
	});
}
function DrawerOverlay({ className, ...props }) {
	return /* @__PURE__ */ jsx(Drawer$1.Overlay, {
		"data-slot": "drawer-overlay",
		className: cn("SlipScrim", className),
		...props
	});
}
function DrawerContent({ className, children, close = true, head, state = "ready", empty, error, foot, bare = false, ...props }) {
	const Return = UseDoorReturn();
	const Head = head === void 0 ? void 0 : state === "loading" ? {
		...head,
		State: "LOADING"
	} : state === "error" ? {
		...head,
		State: "INTERRUPTED"
	} : head;
	return /* @__PURE__ */ jsxs(DrawerPortal, {
		"data-slot": "drawer-portal",
		children: [/* @__PURE__ */ jsx(DrawerOverlay, {}), /* @__PURE__ */ jsxs(Drawer$1.Content, {
			"data-slot": "drawer-content",
			"data-body-state": state,
			"aria-label": Head?.Name,
			onOpenAutoFocus: Return.OnOpenAutoFocus,
			onCloseAutoFocus: Return.OnCloseAutoFocus,
			className: cn("Slip", "Slip--panel", "Slip--drawer", className),
			...props,
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "Slip__Grip",
					"aria-hidden": "true"
				}),
				Head === void 0 ? null : /* @__PURE__ */ jsx(SlipRegister, { head: Head }),
				state === "loading" ? /* @__PURE__ */ jsx(SlipLoading, {}) : null,
				state === "empty" ? /* @__PURE__ */ jsx(SlipEmpty, {
					Mark: empty?.Mark ?? "NO RECORD",
					Line: empty?.Line ?? "NOTHING IS FILED HERE YET"
				}) : null,
				state === "error" ? /* @__PURE__ */ jsx(SlipError, {
					Mark: error?.Mark ?? "INTERRUPTED",
					Line: error?.Line ?? "THE ACTION DID NOT COMPLETE",
					...error?.Cause === void 0 ? {} : { Cause: error.Cause },
					...error?.Next === void 0 ? {} : { Next: error.Next },
					OnRetry: error?.OnRetry,
					...error?.Retry === void 0 ? {} : { Retry: error.Retry }
				}) : null,
				bare ? children : /* @__PURE__ */ jsx("div", {
					className: "Slip__Body",
					children
				}),
				foot === void 0 ? null : /* @__PURE__ */ jsx(SlipFoot, { Items: foot }),
				close ? /* @__PURE__ */ jsxs(Drawer$1.Close, {
					className: "SlipClose",
					children: [/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: "×"
					}), /* @__PURE__ */ jsx("span", {
						className: "sr-only",
						children: "Close"
					})]
				}) : null
			]
		})]
	});
}
// Source/Component/UI/HoverCard.tsx
var SizeClass = {
	sm: "Slip--sm",
	md: "Slip--md"
};
function HoverCard({ openDelay = 240, closeDelay = 120, ...props }) {
	return /* @__PURE__ */ jsx(HoverCardPrimitive.Root, {
		"data-slot": "hover-card",
		openDelay,
		closeDelay,
		...props
	});
}
function HoverCardTrigger({ ...props }) {
	return /* @__PURE__ */ jsx(HoverCardPrimitive.Trigger, {
		"data-slot": "hover-card-trigger",
		...props
	});
}
function HoverCardContent({ className, align = "center", sideOffset = 4, collisionPadding = 16, size, head, note, children, ...props }) {
	return /* @__PURE__ */ jsx(HoverCardPrimitive.Portal, {
		"data-slot": "hover-card-portal",
		children: /* @__PURE__ */ jsxs(HoverCardPrimitive.Content, {
			"data-slot": "hover-card-content",
			"data-size": size,
			align,
			sideOffset,
			collisionPadding,
			"aria-label": head?.Name,
			className: cn("Slip", "Slip--panel", "Slip--hover", size === void 0 ? void 0 : SizeClass[size], className),
			...props,
			children: [
				head === void 0 ? null : /* @__PURE__ */ jsx(SlipRegister, { head }),
				note === void 0 ? null : /* @__PURE__ */ jsx(SlipNote, { children: note }),
				children
			]
		})
	});
}
// Source/Component/UI/Tooltip.tsx
function TooltipProvider({ delayDuration = 0, ...props }) {
	return /* @__PURE__ */ jsx(TooltipPrimitive.Provider, {
		"data-slot": "tooltip-provider",
		delayDuration,
		...props
	});
}
function Tooltip({ ...props }) {
	return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsx(TooltipPrimitive.Root, {
		"data-slot": "tooltip",
		...props
	}) });
}
function TooltipTrigger({ ...props }) {
	return /* @__PURE__ */ jsx(TooltipPrimitive.Trigger, {
		"data-slot": "tooltip-trigger",
		...props
	});
}
function TooltipContent({ className, sideOffset = 0, children, ...props }) {
	return /* @__PURE__ */ jsx(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsxs(TooltipPrimitive.Content, {
		"data-slot": "tooltip-content",
		sideOffset,
		className: cn("animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 flat bg-primary text-primary-foreground pointer-events-none z-50 w-fit origin-(--radix-tooltip-content-transform-origin) px-3 py-1.5 text-center text-balance", className),
		...props,
		children: [children, /* @__PURE__ */ jsx(TooltipPrimitive.Arrow, { className: "bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-none" })]
	}) });
}
// Source/Component/UI/IconTooltip.tsx
/**
* The component, in its two arms.
*
* The trigger is a `<span role="img">` carrying `aria-label` and `title` (the
* first two layers above), at `tabIndex={-1}`: the label reaches a screen
* reader, and the glyph does not join the tab order.
*
* With a Lucide icon:
*   <IconTooltip Label="Sync" Icon={RefreshCw} />
*
* Wrapping a brand mark:
*   <IconTooltip Label="GitHub">
*     <img src="/Image/GitHub.svg" alt="GitHub" width="16" height="16" />
*   </IconTooltip>
*
* With a detail - the tooltip becomes a slip:
*   <IconTooltip Label="gRPC" Icon={Radio} Head={{ Name: "PROTOCOL", Count: 4 }}
*     Detail={<p>…</p>} Note="The spine's transport." />
*
* `DocHref` is accepted and not rendered (see the prop); the inventory at the
* foot of this file is the mapping a link arm would read.
*/
var IconTooltip = ({ Label, Icon, Color, SizeClass = "h-4 w-4", ClassName = "", DocHref: _DocHref, children, Detail, Head, Note, State = "ready" }) => {
	const LabelFlat = Array.isArray(Label) ? Label.join(" ") : Label;
	if (process.env.NODE_ENV === "development" && !LabelFlat) console.warn("IconTooltip: Label (aria-label) is required");
	const Content = children ?? (Icon ? /* @__PURE__ */ jsx(Icon, {
		className: `${SizeClass} ${ClassName}`,
		style: Color ? { color: Color } : void 0,
		"aria-hidden": "true"
	}) : null);
	if (!Content) return null;
	if (Detail !== void 0) return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs(Tooltip, { children: [/* @__PURE__ */ jsx(TooltipTrigger, {
		asChild: true,
		tabIndex: -1,
		children: /* @__PURE__ */ jsx("span", {
			className: "inline-flex items-center",
			"aria-label": LabelFlat,
			title: LabelFlat,
			role: "img",
			children: Content
		})
	}), /* @__PURE__ */ jsxs(TooltipContent, {
		className: "Slip Slip--panel Slip--tip [&>svg]:hidden",
		sideOffset: 6,
		children: [
			Head === void 0 ? null : /* @__PURE__ */ jsx(SlipRegister, { head: Head }),
			Note === void 0 ? null : /* @__PURE__ */ jsx(SlipNote, { children: Note }),
			Detail
		]
	})] }) });
	return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs(Tooltip, { children: [/* @__PURE__ */ jsx(TooltipTrigger, {
		asChild: true,
		tabIndex: -1,
		children: /* @__PURE__ */ jsx("span", {
			className: "inline-flex items-center",
			"aria-label": LabelFlat,
			title: LabelFlat,
			role: "img",
			children: Content
		})
	}), Array.isArray(Label) ? /* @__PURE__ */ jsx(TooltipContent, {
		className: "flex flex-col items-center gap-0 bg-transparent p-0 [&>svg]:hidden",
		children: Label.map((Line, Index) => {
			const Hash = (S) => {
				let H = 0;
				for (let I = 0; I < S.length; I++) H = (H << 5) - H + S.charCodeAt(I) | 0;
				return H / 0x7fffffff;
			};
			const Seed = Hash(`ts-${Index}`).toFixed(3);
			const Phase = Hash(`tp-${Index}`).toFixed(3);
			return /* @__PURE__ */ jsx("p", {
				className: "StaccatoCard flat bg-primary text-primary-foreground w-fit px-3 py-1",
				style: {
					"--StaccatoSeed": Seed,
					"--StaccatoSeedPhase": Phase,
					transform: `translate(calc(var(--StaccatoSeed) * 7px), calc(var(--StaccatoSeedPhase) * 5px)) rotate(calc(var(--StaccatoSeed) * 1.5deg)) scale(1)`
				},
				children: Line
			}, Index);
		})
	}) : /* @__PURE__ */ jsxs(TooltipContent, { children: [State === "unavailable" ? /* @__PURE__ */ jsxs("span", {
		className: "Slip__TipMark",
		"aria-hidden": "true",
		children: ["◎", " "]
	}) : null, Label] })] }) });
};
// Source/Component/UI/Menubar.tsx
/**
* Menubar - the application's own bar, wearing the slip.
*
* ─── THE ONE CONTROL THAT CANNOT BE THE KIT ───────────────────────────────
*
* A menubar is the place a reader meets a *bar of menus* - the place a desktop
* application is most recognisable - so it is the one place the document cannot
* stop being itself. The kit's answer is a popover surface this site does not
* have (`flat z-50 min-w-[12rem] overflow-hidden border bg-popover p-1
* text-popover-foreground`) with `focus:bg-accent` on its rows; neither is a
* material or a state this document prints.
*
* So it is the family's instrument: the bar is `.Menubar` (a ruled strip on the
* card fill, one hairline under it, no fill of its own), the trigger is
* `.Menubar__Trigger` with the row grammar's own hover wash and the accent rule
* when its menu is open, the content is `.Slip`, and every row is `.Slip__Row`
* with `data-mark` / `data-meta` exactly as a dropdown's rows are. Radix owns the
* arrow keys between menus, the typeahead, the Escape and the focus return; the
* bar owns its open state and the removed-trigger rule, because that state
* belongs to the bar rather than to one menu (below).
*
* ─── WHY `head` IS ON THE CONTENT AND NOT ON THE BAR ──────────────────────
*
* The bar is a route strip; the menu is a slip. A slip opens with its register
* line, so `# FILE / 07` belongs to the panel that opens, not to the strip that
* holds the doors - the same split the header rail and the palette already
* make.
*/
function Menubar({ className, value, defaultValue, onValueChange, ...props }) {
	const [Mirrored, SetMirrored] = React.useState(defaultValue ?? "");
	/**
	* The bar is controlled, always.
	*
	* `value` may be handed in by a caller, and the bar mirrors it when it is
	* not - but the primitive is given the resolved value either way. Without
	* that, the removed-trigger rule below could set the mirror to `""` and the
	* bar would go on showing an open menu: a guard that writes a flag beside a
	* surface it cannot close. Radix's menubar reads `value` as the open menu's
	* name, so `""` is the closed bar.
	*/
	const IsOpen = value ?? Mirrored;
	const Close = React.useCallback(() => {
		SetMirrored("");
		onValueChange?.("");
	}, [onValueChange]);
	/**
	* The removed-trigger rule, at the bar's scale.
	*
	* A menubar's open state belongs to the *bar*, not to a menu - Radix
	* coordinates it across the triggers so moving from `FILE` to `EDIT` closes
	* one and opens the other - so the family's per-door guard cannot be used
	* here. The rule is the same one stated at the bar: while a menu is open, if
	* the trigger that owns it has left the tree, close. The selector is Radix's
	* own attribute (`data-state="open"`), not a site class, so this reads the
	* primitive's contract rather than inventing a second one.
	*
	* The check is deferred by one frame. A menubar's most ordinary mutation is
	* the *swap* - `FILE` closing and `EDIT` opening in the same commit - and a
	* synchronous read can land between the two writes and see no open trigger
	* at all. Reading on the next frame reads the settled tree, so the rule fires
	* on a trigger that is really gone and never on one that is being replaced.
	*/
	React.useEffect(() => {
		if (!IsOpen || typeof MutationObserver === "undefined") return;
		let Frame = 0;
		const Settled = () => {
			Frame = 0;
			if (document.querySelector("[data-slot=\"menubar-trigger\"][data-state=\"open\"]") === null) Close();
		};
		const Observer = new MutationObserver(() => {
			if (Frame !== 0) return;
			Frame = requestAnimationFrame(Settled);
		});
		Observer.observe(document.body, {
			childList: true,
			subtree: true
		});
		return () => {
			Observer.disconnect();
			if (Frame !== 0) cancelAnimationFrame(Frame);
		};
	}, [IsOpen, Close]);
	return /* @__PURE__ */ jsx(MenubarPrimitive.Root, {
		"data-slot": "menubar",
		className: cn("Menubar", className),
		value: IsOpen,
		onValueChange: (Next) => {
			SetMirrored(Next);
			onValueChange?.(Next);
		},
		...props
	});
}
/**
* One menu in the bar.
*
* It provides no door of its own: a menubar's open state is the bar's (see
* `Menubar` above), so the guard lives there and this stays a pass-through.
* `DoorContext` keeps its `null` default here, so `MenubarTrigger`'s ref writes
* nowhere - the slip has no single element it came through.
*/
function MenubarMenu({ children, ...props }) {
	return /* @__PURE__ */ jsx(MenubarPrimitive.Menu, {
		"data-slot": "menubar-menu",
		...props,
		children
	});
}
function MenubarPortal({ ...props }) {
	return /* @__PURE__ */ jsx(MenubarPrimitive.Portal, {
		"data-slot": "menubar-portal",
		...props
	});
}
function MenubarTrigger({ className, ...props }) {
	const Door = React.useContext(DoorContext);
	const Ref = UseDoorRef(Door);
	return /* @__PURE__ */ jsx(MenubarPrimitive.Trigger, {
		ref: Ref,
		"data-slot": "menubar-trigger",
		className: cn("Menubar__Trigger", className),
		...props
	});
}
function MenubarContent({ className, align = "start", alignOffset = -4, sideOffset = 8, dense = false, head, empty, children, ...props }) {
	return /* @__PURE__ */ jsx(MenubarPortal, { children: /* @__PURE__ */ jsxs(MenubarPrimitive.Content, {
		"data-slot": "menubar-content",
		"data-density": dense ? "dense" : void 0,
		align,
		alignOffset,
		sideOffset,
		"aria-label": head?.Name,
		className: cn("Slip", className),
		...props,
		children: [
			head === void 0 ? null : /* @__PURE__ */ jsx(SlipRegister, { head }),
			children,
			empty === void 0 ? null : /* @__PURE__ */ jsx(SlipEmpty, {
				Mark: empty.Mark ?? "NO RECORD",
				Line: empty.Line
			})
		]
	}) });
}
function MenubarItem({ className, inset, variant = "default", mark = "→", meta, reason, current, ...props }) {
	return /* @__PURE__ */ jsx(MenubarPrimitive.Item, {
		"data-slot": "menubar-item",
		"data-inset": inset,
		"data-variant": variant,
		"data-mark": mark,
		"data-meta": meta,
		"data-reason": reason,
		"data-current": current ? "true" : void 0,
		className: cn("Slip__Row", className),
		...props
	});
}
function MenubarSeparator({ className, ...props }) {
	return /* @__PURE__ */ jsx(MenubarPrimitive.Separator, {
		"data-slot": "menubar-separator",
		className: cn("Slip__Rule-H", className),
		...props
	});
}
function MenubarSub({ ...props }) {
	return /* @__PURE__ */ jsx(MenubarPrimitive.Sub, {
		"data-slot": "menubar-sub",
		...props
	});
}
function MenubarSubTrigger({ className, inset, children, ...props }) {
	return /* @__PURE__ */ jsx(MenubarPrimitive.SubTrigger, {
		"data-slot": "menubar-sub-trigger",
		"data-inset": inset,
		"data-meta": "›",
		className: cn("Slip__Row", className),
		...props,
		children
	});
}
function MenubarSubContent({ className, head, children, ...props }) {
	return /* @__PURE__ */ jsxs(MenubarPrimitive.SubContent, {
		"data-slot": "menubar-sub-content",
		"aria-label": head?.Name,
		className: cn("Slip", className),
		...props,
		children: [head === void 0 ? null : /* @__PURE__ */ jsx(SlipRegister, { head }), children]
	});
}
// Source/Component/UI/Sheet.tsx
function Sheet({ open, defaultOpen, onOpenChange, ...props }) {
	const Root = UseSlipRoot({
		open,
		defaultOpen,
		onOpenChange
	});
	return /* @__PURE__ */ jsx(DoorContext.Provider, {
		value: Root.Door,
		children: /* @__PURE__ */ jsx(SheetPrimitive.Root, {
			open: Root.Open,
			onOpenChange: Root.OnOpenChange,
			...props
		})
	});
}
function SheetTrigger({ ...props }) {
	const Door = React.useContext(DoorContext);
	const Ref = UseDoorRef(Door);
	return /* @__PURE__ */ jsx(SheetPrimitive.Trigger, {
		ref: Ref,
		"data-slot": "sheet-trigger",
		...props
	});
}
function SheetPortal({ ...props }) {
	return /* @__PURE__ */ jsx(SheetPrimitive.Portal, {
		"data-slot": "sheet-portal",
		...props
	});
}
function SheetOverlay({ className, ...props }) {
	return /* @__PURE__ */ jsx(SheetPrimitive.Overlay, {
		"data-slot": "sheet-overlay",
		className: cn("SlipScrim", className),
		...props
	});
}
function SheetContent({ className, children, side = "right", close = true, head, state = "ready", empty, error, foot, bare = false, ...props }) {
	const Return = UseDoorReturn();
	const Head = head === void 0 ? void 0 : state === "loading" ? {
		...head,
		State: "LOADING"
	} : state === "error" ? {
		...head,
		State: "INTERRUPTED"
	} : head;
	return /* @__PURE__ */ jsxs(SheetPortal, { children: [/* @__PURE__ */ jsx(SheetOverlay, {}), /* @__PURE__ */ jsxs(SheetPrimitive.Content, {
		"data-slot": "sheet-content",
		"data-side": side,
		"data-body-state": state,
		"aria-label": Head?.Name,
		onOpenAutoFocus: Return.OnOpenAutoFocus,
		onCloseAutoFocus: Return.OnCloseAutoFocus,
		className: cn("Slip", "Slip--panel", "Slip--sheet", className),
		...props,
		children: [
			Head === void 0 ? null : /* @__PURE__ */ jsx(SlipRegister, { head: Head }),
			state === "loading" ? /* @__PURE__ */ jsx(SlipLoading, {}) : null,
			state === "empty" ? /* @__PURE__ */ jsx(SlipEmpty, {
				Mark: empty?.Mark ?? "NO RECORD",
				Line: empty?.Line ?? "NOTHING IS FILED HERE YET"
			}) : null,
			state === "error" ? /* @__PURE__ */ jsx(SlipError, {
				Mark: error?.Mark ?? "INTERRUPTED",
				Line: error?.Line ?? "THE ACTION DID NOT COMPLETE",
				...error?.Cause === void 0 ? {} : { Cause: error.Cause },
				...error?.Next === void 0 ? {} : { Next: error.Next },
				OnRetry: error?.OnRetry,
				...error?.Retry === void 0 ? {} : { Retry: error.Retry }
			}) : null,
			bare ? children : /* @__PURE__ */ jsx("div", {
				className: "Slip__Body",
				children
			}),
			foot === void 0 ? null : /* @__PURE__ */ jsx(SlipFoot, { Items: foot }),
			close ? /* @__PURE__ */ jsxs(SheetPrimitive.Close, {
				className: "SlipClose",
				children: [/* @__PURE__ */ jsx(lucide.X, { "aria-hidden": "true" }), /* @__PURE__ */ jsx("span", {
					className: "sr-only",
					children: "Close"
				})]
			}) : null
		]
	})] });
}
// Source/Component/Specimen/SpecimenOverlay.tsx
/**
* SpecimenOverlay - the overlay family, printed live: the matrix's rows, the
* dismissal contract, and every state the site never showed.
*
* ─── WHY EVERY ROW IS A REAL SLIP ────────────────────────────────────────
* The sheet's doctrine: a part with states is shown with its states, because a
* screenshot of a component cannot be composed with. An overlay makes that
* argument stronger than any other part - an overlay at rest is a button, and
* the entire subject is the two seconds after the click. So every row here
* mounts the real primitive, and the reader opens it, dismisses it, opens it
* again from a different scroll position, and watches what happens.
*
* ─── ONE ISLAND, NOT THIRTY-FOUR ─────────────────────────────────────────
* Every row mounted as its own island would be that many hydration roots on one
* page. The page mounts this component once with `client:visible`, and every row
* is its child - so the family's whole specimen costs one island.
*
* ─── THE RENDERER DECIDES NOTHING ────────────────────────────────────────
* `Content/Specimen/Overlay.ts` states what each row is, which part it
* exercises, when that state is right, and which arm mounts it. This file maps
* a row to an arm. A state added to the data appears here with no edit.
*
* ─── THE ONE ROW THAT REMOVES ITS OWN DOOR ───────────────────────────────
* `TRIGGER REMOVED`. The state cannot be faked with a class: the guard watches
* the tree. So the row's trigger unmounts itself 900 ms after the menu opens,
* and the reader watches the slip close on its own. That is the only honest way
* to print a rule about a trigger that is gone.
*/
/** A route row: `/` a destination, `→` an action. */
var Routes = [
	{
		Mark: "/",
		Label: "THE RECORD",
		Meta: "SHEET 01"
	},
	{
		Mark: "/",
		Label: "THE INSTRUMENT",
		Meta: "SHEET 02"
	},
	{
		Mark: "/",
		Label: "THE APPENDIX",
		Meta: "SHEET 03"
	},
	{
		Mark: "→",
		Label: "COPY THE ADDRESS",
		Meta: "〈⌘L〉"
	}
];
/** The rows a panel's body holds, at the ledger's rhythm. */
var Facts = [
	{
		Key: "STATUS",
		Value: "VERIFIED"
	},
	{
		Key: "LICENSE",
		Value: "CC0"
	},
	{
		Key: "TARGET",
		Value: "MACOS WINDOWS LINUX"
	},
	{
		Key: "CHANNEL",
		Value: "PUBLIC"
	}
];
/** Forty rows - the "too much" arm, at a count a reader can feel. */
var Many = Array.from({ length: 40 }, (_, Index) => ({
	Mark: Index % 4 === 0 ? "→" : "/",
	Label: `RECORD_${String(Index + 1).padStart(2, "0")}`,
	Meta: `SHEET ${String(Index % 9 + 1).padStart(2, "0")}`
}));
/** Sixty rows - the dialog that outgrows the viewport. */
var Tall = Array.from({ length: 60 }, (_, Index) => ({
	Key: `ROW_${String(Index + 1).padStart(2, "0")}`,
	Value: Index % 7 === 0 ? "UNAVAILABLE" : `VALUE\u2001${Index + 1}`,
	Missing: Index % 7 === 0
}));
/**
* Six rows, two of them unknown - the `PARTIAL` arm.
*
* The brief's §7 draws a hard line between `partial` and `empty`, and it is the
* line this row prints: a fact that has not arrived is `◎ UNAVAILABLE` in its own
* cell, with the rest of the record still readable around it. A zero in that cell
* would be a different and false statement, and a blank one would be a row the
* reader has to interpret.
*/
var PartialFacts = [
	{
		Key: "STATUS",
		Value: "VERIFIED"
	},
	{
		Key: "LICENSE",
		Value: "CC0"
	},
	{
		Key: "TARGET",
		Value: "MACOS WINDOWS LINUX"
	},
	{
		Key: "CHANNEL",
		Value: "PUBLIC"
	},
	{
		Key: "CHECKSUM",
		Value: "UNAVAILABLE",
		Missing: true
	},
	{
		Key: "SIGNING",
		Value: "UNAVAILABLE",
		Missing: true
	}
];
/**
* A ledger: `KEY:` at the mute, the value at ink, on the row rhythm.
*
* The colon and the fallback `◎` are the mark layer's (`Mark/_Punctuation.scss`,
* `Mark/_Adverse.scss`), so each prints its own `--mark-gap` and this component
* writes no space. A row whose fact is missing says so with `Missing` rather
* than with a character typed into its value - the value is the word, the mark
* is the statement about it.
*/
var Ledger = ({ Rows }) => /* @__PURE__ */ jsx("dl", {
	className: "specimen-overlay__ledger",
	children: Rows.map((Row) => /* @__PURE__ */ jsxs("div", {
		className: "specimen-overlay__ledger-row",
		children: [/* @__PURE__ */ jsxs("dt", { children: [Row.Key, /* @__PURE__ */ jsx("span", {
			className: "MarkColon",
			"aria-hidden": "true"
		})] }), /* @__PURE__ */ jsxs("dd", { children: [Row.Missing ? /* @__PURE__ */ jsx("span", {
			className: "MarkFallback",
			"aria-hidden": "true"
		}) : null, Row.Value] })]
	}, Row.Key))
});
/** The door: the button that opens a slip, in the specimen's own voice. */
var Door = ({ Label, children, ref, ...props }) => /* @__PURE__ */ jsxs("button", {
	type: "button",
	className: "specimen-overlay__door",
	ref,
	...props,
	children: [
		/* @__PURE__ */ jsx("span", {
			className: "specimen-overlay__door-label",
			children: Label
		}),
		/* @__PURE__ */ jsx("span", {
			className: "specimen-overlay__door-mark",
			"aria-hidden": "true",
			children: "→"
		}),
		children
	]
});
/** The body a panel holds when it is not in an adverse state. */
var PanelBody = () => /* @__PURE__ */ jsxs(Fragment, { children: [
	/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: "A record, opened" }), /* @__PURE__ */ jsx(DialogDescription, { children: "One white insert on the creme field: a register line, a body that scrolls, and a foot that states the keyboard path." })] }),
	/* @__PURE__ */ jsx(SlipNote, { children: "The panel is the slip at modal scale - the same frame, the same radius 0, the same arrival a menu has." }),
	/* @__PURE__ */ jsx(Ledger, { Rows: Facts })
] });
/**
* One row's specimen.
*
* Every arm is the real component. The switch exists because every row is its
* own prop set, not because any of them is simulated.
*/
var Stage = ({ Row }) => {
	const [Gone, SetGone] = useState(false);
	const Timer = useRef(null);
	const OnOrphanOpen = useCallback((Next) => {
		if (Timer.current) clearTimeout(Timer.current);
		if (!Next) {
			SetGone(false);
			return;
		}
		Timer.current = setTimeout(() => SetGone(true), 900);
	}, []);
	useEffect(() => () => {
		if (Timer.current) clearTimeout(Timer.current);
	}, []);
	const Kind = Row.kind;
	switch (Kind) {
		case "dialog": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsx(DialogContent, {
			head: {
				Name: "RECORD",
				Count: 4
			},
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}, {
				Chord: "TAB",
				Label: "STAY INSIDE"
			}],
			children: /* @__PURE__ */ jsx(PanelBody, {})
		})] });
		case "dialog-loading": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsx(DialogContent, {
			head: {
				Name: "RECORD",
				Count: 4
			},
			state: "loading",
			children: /* @__PURE__ */ jsx(Ledger, { Rows: Facts })
		})] });
		case "dialog-error": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsx(DialogContent, {
			head: {
				Name: "RECORD",
				Count: 4
			},
			state: "error",
			error: {
				Line: "The record could not be written.",
				Cause: "THE DISK ANSWERED  READ-ONLY ",
				Next: "GRANT WRITE ACCESS, THEN TRY AGAIN",
				OnRetry: () => void 0
			},
			children: /* @__PURE__ */ jsx(Ledger, { Rows: Facts.slice(0, 2) })
		})] });
		case "dialog-empty": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsx(DialogContent, {
			head: {
				Name: "RECORD",
				Count: 0
			},
			state: "empty",
			empty: {
				Mark: "NO RECORD",
				Line: "NOTHING HAS BEEN FILED UNDER THIS MARK"
			}
		})] });
		case "dialog-partial": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsxs(DialogContent, {
			head: {
				Name: "RECORD",
				Count: PartialFacts.length
			},
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}],
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: "Four of six rows" }), /* @__PURE__ */ jsx(DialogDescription, { children: "Two facts have not been read. They say so in their own cell, and the four that have been read stay legible around them." })] }),
				/* @__PURE__ */ jsx(Ledger, { Rows: PartialFacts }),
				/* @__PURE__ */ jsx(SlipNote, { children: "`UNAVAILABLE` is the record's answer, not its absence: a zero here would be a claim the sheet cannot make." })
			]
		})] });
		case "dialog-tall": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsxs(DialogContent, {
			head: {
				Name: "RECORD",
				Count: Tall.length
			},
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}, {
				Chord: "↑↓",
				Label: "SCROLL THE BODY"
			}],
			children: [/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: "Sixty rows" }), /* @__PURE__ */ jsx(DialogDescription, { children: "The head and the foot pin; the body is the only thing that scrolls." })] }), /* @__PURE__ */ jsx(Ledger, { Rows: Tall })]
		})] });
		case "dialog-narrow": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsx(DialogContent, {
			size: "sm",
			head: {
				Name: "CONFIRM",
				Count: 1
			},
			foot: [{
				Chord: "ESC",
				Label: "CANCEL"
			}],
			children: /* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: "Discard the draft?" }), /* @__PURE__ */ jsx(DialogDescription, { children: "The record has not been written. Closing now loses the last edit." })] })
		})] });
		case "dialog-full": return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsxs(DialogContent, {
			size: "full",
			head: {
				Name: "MATRIX",
				Count: 8
			},
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}],
			children: [/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: "The sheet, at the viewport's width" }), /* @__PURE__ */ jsx(DialogDescription, { children: "`full` is bounded by the viewport minus the page gutter, so it cannot overflow at 360px." })] }), /* @__PURE__ */ jsx(Ledger, { Rows: Tall.slice(0, 8) })]
		})] });
		case "sheet": return /* @__PURE__ */ jsxs(Sheet, { children: [/* @__PURE__ */ jsx(SheetTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsxs(SheetContent, {
			side: "right",
			head: {
				Name: "CONTENTS",
				Count: Routes.length
			},
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}],
			children: [/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: "The contents, beside the page" }), /* @__PURE__ */ jsx(DialogDescription, { children: "A sheet is the slip anchored to an edge: one border, on the edge that faces the page." })] }), /* @__PURE__ */ jsx(Ledger, { Rows: Routes.map((Route) => ({
				Key: Route.Mark,
				Value: Route.Label
			})) })]
		})] });
		case "drawer": return /* @__PURE__ */ jsxs(Drawer, { children: [/* @__PURE__ */ jsx(DrawerTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsxs(DrawerContent, {
			head: {
				Name: "RECORD",
				Count: 2
			},
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}, {
				Chord: "↓",
				Label: "DRAG AWAY"
			}],
			children: [/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: "Thrown away, not closed" }), /* @__PURE__ */ jsx(DialogDescription, { children: "vaul owns the drag; the grip is the site's, drawn as a ruled cap rather than a muted pill." })] }), /* @__PURE__ */ jsx(Ledger, { Rows: Facts.slice(0, 2) })]
		})] });
		case "popover": return /* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsxs(PopoverContent, {
			head: {
				Name: "FIGURE",
				Count: 1
			},
			note: "The figure is the record's own, read at build time.",
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}],
			children: [/* @__PURE__ */ jsxs("p", {
				className: "specimen-overlay__figure",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__figure-value",
					children: "03"
				}), /* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__figure-unit",
					children: "PLATFORMS"
				})]
			}), /* @__PURE__ */ jsx(Ledger, { Rows: Facts.slice(0, 2) })]
		})] });
		case "popover-loading": return /* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsx(PopoverContent, {
			head: {
				Name: "FIGURE",
				Count: 1
			},
			state: "loading",
			children: /* @__PURE__ */ jsxs("p", {
				className: "specimen-overlay__figure",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__figure-value",
					children: "03"
				}), /* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__figure-unit",
					children: "PLATFORMS"
				})]
			})
		})] });
		case "popover-error": return /* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
		}), /* @__PURE__ */ jsx(PopoverContent, {
			head: {
				Name: "FIGURE",
				Count: 1
			},
			state: "error",
			error: {
				Line: "The figure could not be read.",
				Cause: "THE REGISTER ANSWERED  UNAVAILABLE ",
				Next: "READ THE RECORD'S OWN PAGE",
				OnRetry: () => void 0
			}
		})] });
		case "popover-edge": return /* @__PURE__ */ jsx("div", {
			className: "specimen-overlay__edge",
			children: /* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
				asChild: true,
				children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
			}), /* @__PURE__ */ jsx(PopoverContent, {
				align: "end",
				side: "bottom",
				collisionPadding: 16,
				head: {
					Name: "FIGURE",
					Count: 1
				},
				note: "Opened at the right edge, the slip is pulled inside the paper by the collision padding rather than clipped by the viewport.",
				children: /* @__PURE__ */ jsx(Ledger, { Rows: Facts.slice(0, 2) })
			})] })
		});
		case "popover-card": return /* @__PURE__ */ jsxs("div", {
			className: "specimen-overlay__insert",
			children: [
				/* @__PURE__ */ jsxs("p", {
					className: "specimen-overlay__insert-label",
					children: [/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						children: "/"
					}), "WHITE INSERT"]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "specimen-overlay__insert-note",
					children: "A control that lives on a card opens its slip over that card. The slip is not a second card: it is the same white insert, framed by the hairline that tells it apart from the page."
				}),
				/* @__PURE__ */ jsxs(Popover, { children: [/* @__PURE__ */ jsx(PopoverTrigger, {
					asChild: true,
					children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
				}), /* @__PURE__ */ jsx(PopoverContent, {
					head: {
						Name: "FIGURE",
						Count: 1
					},
					note: "The popover's own frame sits on the card's, one hairline apart.",
					foot: [{
						Chord: "ESC",
						Label: "CLOSE"
					}],
					children: /* @__PURE__ */ jsx(Ledger, { Rows: Facts.slice(0, 2) })
				})] })
			]
		});
		case "hover": return /* @__PURE__ */ jsxs(HoverCard, { children: [/* @__PURE__ */ jsx(HoverCardTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "HOVER" })
		}), /* @__PURE__ */ jsx(HoverCardContent, {
			head: {
				Name: "TERM",
				Count: 1
			},
			note: "A gloss, not an action: the card appears on a pause and leaves when the pointer does.",
			children: /* @__PURE__ */ jsx("p", {
				className: "specimen-overlay__prose",
				children: "A slip is the site's one control surface - the smallest white insert that can lie on the creme field."
			})
		})] });
		case "hover-long": return /* @__PURE__ */ jsxs(HoverCard, { children: [/* @__PURE__ */ jsx(HoverCardTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "HOVER" })
		}), /* @__PURE__ */ jsxs(HoverCardContent, {
			head: {
				Name: "TERM",
				Count: 2
			},
			note: "Two paragraphs, capped at 24rem wide and 22rem tall.",
			children: [/* @__PURE__ */ jsx("p", {
				className: "specimen-overlay__prose",
				children: "The close delay is 120 ms so the pointer can travel from the trigger into the card. A card whose text cannot be reached is a card that cannot be read."
			}), /* @__PURE__ */ jsx("p", {
				className: "specimen-overlay__prose",
				children: "The card caps its own height and scrolls inside it, because a hover card that grew past the fold would be one the reader cannot leave by moving down."
			})]
		})] });
		case "tip": return /* @__PURE__ */ jsx("span", {
			className: "specimen-overlay__glyph",
			children: /* @__PURE__ */ jsx(IconTooltip, {
				Label: "Local-first",
				children: /* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__glyph-mark",
					"aria-hidden": "true",
					children: "◎"
				})
			})
		});
		case "tip-lines": return /* @__PURE__ */ jsx("span", {
			className: "specimen-overlay__glyph",
			children: /* @__PURE__ */ jsx(IconTooltip, {
				Label: [
					"LOCAL-FIRST",
					"NO ACCOUNT",
					"NO TELEMETRY"
				],
				children: /* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__glyph-mark",
					"aria-hidden": "true",
					children: "◇"
				})
			})
		});
		case "tip-detail": return /* @__PURE__ */ jsx("span", {
			className: "specimen-overlay__glyph",
			children: /* @__PURE__ */ jsx(IconTooltip, {
				Label: "gRPC",
				Head: {
					Name: "PROTOCOL",
					Count: 4
				},
				Note: "One of the four the protocol spine carries.",
				Detail: /* @__PURE__ */ jsx(Ledger, { Rows: [{
					Key: "SPINE:",
					Value: "gRPC"
				}, {
					Key: "INK:",
					Value: "#22C55E"
				}] }),
				children: /* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__glyph-mark",
					"aria-hidden": "true",
					children: "◆"
				})
			})
		});
		case "tip-unavailable": return /* @__PURE__ */ jsx("span", {
			className: "specimen-overlay__glyph",
			children: /* @__PURE__ */ jsx(IconTooltip, {
				Label: "Signing",
				State: "unavailable",
				children: /* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__glyph-mark",
					"aria-hidden": "true",
					children: "◌"
				})
			})
		});
		case "context": return /* @__PURE__ */ jsxs(ContextMenu, { children: [/* @__PURE__ */ jsx(ContextMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsxs("div", {
				className: "specimen-overlay__region",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__region-mark",
					"aria-hidden": "true",
					children: "/"
				}), /* @__PURE__ */ jsx("span", { children: Row.door ?? "RIGHT-CLICK THIS ROW" })]
			})
		}), /* @__PURE__ */ jsx(ContextMenuContent, {
			head: {
				Name: "RECORD",
				Count: 4
			},
			foot: [{
				Chord: "ESC",
				Label: "CLOSE"
			}],
			children: Routes.map((Route) => /* @__PURE__ */ jsx(ContextMenuItem, {
				mark: Route.Mark,
				meta: Route.Meta,
				children: Route.Label
			}, Route.Label))
		})] });
		case "context-empty": return /* @__PURE__ */ jsxs(ContextMenu, { children: [/* @__PURE__ */ jsx(ContextMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsxs("div", {
				className: "specimen-overlay__region",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__region-mark",
					"aria-hidden": "true",
					children: "◎"
				}), /* @__PURE__ */ jsx("span", { children: Row.door ?? "RIGHT-CLICK: NO ACTIONS" })]
			})
		}), /* @__PURE__ */ jsx(ContextMenuContent, {
			head: {
				Name: "RECORD",
				Count: 0
			},
			empty: {
				Mark: "NO ACTION",
				Line: "THIS REGION HOLDS NO ROW THAT CAN BE ACTED ON"
			}
		})] });
		case "menu": return /* @__PURE__ */ jsxs(DropdownMenu, {
			modal: false,
			children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
			}), /* @__PURE__ */ jsxs(DropdownMenuContent, {
				align: "start",
				head: {
					Name: "LOCALE",
					Count: 5
				},
				foot: [{
					Chord: "↑↓",
					Label: "MOVE"
				}],
				children: [
					/* @__PURE__ */ jsx(DropdownMenuItem, {
						current: true,
						children: "ENGLISH"
					}),
					/* @__PURE__ */ jsx(DropdownMenuItem, { children: "DEUTSCH" }),
					/* @__PURE__ */ jsx(DropdownMenuItem, { children: "ESPANOL" }),
					/* @__PURE__ */ jsx(DropdownMenuItem, {
						disabled: true,
						reason: "UNAVAILABLE",
						children: "JAPANESE"
					}),
					/* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
					/* @__PURE__ */ jsx(DropdownMenuItem, {
						mark: "→",
						meta: "〈⌘L〉",
						children: "COPY THE ADDRESS"
					})
				]
			})]
		});
		case "menu-sub": return /* @__PURE__ */ jsxs(DropdownMenu, {
			modal: false,
			children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
			}), /* @__PURE__ */ jsxs(DropdownMenuContent, {
				head: {
					Name: "FILE",
					Count: 3
				},
				children: [/* @__PURE__ */ jsx(DropdownMenuItem, { children: "NEW" }), /* @__PURE__ */ jsxs(DropdownMenuSub, { children: [/* @__PURE__ */ jsx(DropdownMenuSubTrigger, { children: "EXPORT" }), /* @__PURE__ */ jsxs(DropdownMenuSubContent, {
					head: {
						Name: "EXPORT",
						Trail: ["FILE"],
						Count: 3
					},
					children: [/* @__PURE__ */ jsx(DropdownMenuItem, { children: "AS RECORD" }), /* @__PURE__ */ jsxs(DropdownMenuSub, { children: [/* @__PURE__ */ jsx(DropdownMenuSubTrigger, { children: "AS FIGURE" }), /* @__PURE__ */ jsxs(DropdownMenuSubContent, {
						head: {
							Name: "FIGURE",
							Trail: ["FILE", "EXPORT"],
							Count: 2
						},
						children: [/* @__PURE__ */ jsx(DropdownMenuItem, { children: "SVG" }), /* @__PURE__ */ jsx(DropdownMenuItem, { children: "PNG" })]
					})] })]
				})] })]
			})]
		});
		case "menu-empty": return /* @__PURE__ */ jsxs(DropdownMenu, {
			modal: false,
			children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
			}), /* @__PURE__ */ jsx(DropdownMenuContent, {
				head: {
					Name: "LOCALE",
					Count: 0
				},
				empty: {
					Mark: "NO RECORD",
					Line: "NO LOCALE IS FILED FOR THIS BUILD"
				}
			})]
		});
		case "menu-many": return /* @__PURE__ */ jsxs(DropdownMenu, {
			modal: false,
			children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
			}), /* @__PURE__ */ jsx(DropdownMenuContent, {
				head: {
					Name: "RECORD",
					Count: Many.length
				},
				children: Many.map((RowValue) => /* @__PURE__ */ jsx(DropdownMenuItem, {
					mark: RowValue.Mark,
					meta: RowValue.Meta,
					children: RowValue.Label
				}, RowValue.Label))
			})]
		});
		case "menu-dense": return /* @__PURE__ */ jsxs(DropdownMenu, {
			modal: false,
			children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
			}), /* @__PURE__ */ jsx(DropdownMenuContent, {
				dense: true,
				head: {
					Name: "RECORD",
					Count: Many.length
				},
				foot: [{
					Chord: "↑↓",
					Label: "MOVE"
				}],
				children: Many.map((RowValue) => /* @__PURE__ */ jsx(DropdownMenuItem, {
					mark: RowValue.Mark,
					meta: RowValue.Meta,
					children: RowValue.Label
				}, RowValue.Label))
			})]
		});
		case "menu-orphan": return /* @__PURE__ */ jsx("div", {
			className: "specimen-overlay__orphan",
			children: /* @__PURE__ */ jsxs(DropdownMenu, {
				modal: false,
				onOpenChange: OnOrphanOpen,
				children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
					asChild: true,
					children: Gone ? /* @__PURE__ */ jsx("span", {
						className: "specimen-overlay__gone",
						children: "◎ THE DOOR IS GONE"
					}) : /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
				}), /* @__PURE__ */ jsxs(DropdownMenuContent, {
					head: {
						Name: "RECORD",
						Count: 2
					},
					children: [/* @__PURE__ */ jsx(DropdownMenuItem, { children: "/THE RECORD" }), /* @__PURE__ */ jsx(DropdownMenuItem, { children: "/THE APPENDIX" })]
				})]
			})
		});
		case "menubar": return /* @__PURE__ */ jsxs(Menubar, { children: [
			/* @__PURE__ */ jsxs(MenubarMenu, {
				value: "file",
				children: [/* @__PURE__ */ jsx(MenubarTrigger, { children: "FILE" }), /* @__PURE__ */ jsxs(MenubarContent, {
					head: {
						Name: "FILE",
						Count: 3
					},
					children: [
						/* @__PURE__ */ jsx(MenubarItem, { children: "NEW" }),
						/* @__PURE__ */ jsx(MenubarItem, {
							mark: "/",
							children: "OPEN"
						}),
						/* @__PURE__ */ jsx(MenubarSeparator, {}),
						/* @__PURE__ */ jsx(MenubarItem, {
							disabled: true,
							reason: "READ-ONLY",
							children: "SAVE"
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs(MenubarMenu, {
				value: "edit",
				children: [/* @__PURE__ */ jsx(MenubarTrigger, { children: "EDIT" }), /* @__PURE__ */ jsxs(MenubarContent, {
					head: {
						Name: "EDIT",
						Count: 2
					},
					children: [/* @__PURE__ */ jsx(MenubarItem, { children: "UNDO" }), /* @__PURE__ */ jsx(MenubarItem, { children: "REDO" })]
				})]
			}),
			/* @__PURE__ */ jsxs(MenubarMenu, {
				value: "view",
				children: [/* @__PURE__ */ jsx(MenubarTrigger, { children: "VIEW" }), /* @__PURE__ */ jsxs(MenubarContent, {
					head: {
						Name: "VIEW",
						Count: 2
					},
					children: [/* @__PURE__ */ jsx(MenubarItem, {
						current: true,
						children: "DENSE"
					}), /* @__PURE__ */ jsx(MenubarItem, { children: "COMFORTABLE" })]
				})]
			})
		] });
		case "menubar-sub": return /* @__PURE__ */ jsx(Menubar, { children: /* @__PURE__ */ jsxs(MenubarMenu, {
			value: "file",
			children: [/* @__PURE__ */ jsx(MenubarTrigger, { children: "FILE" }), /* @__PURE__ */ jsxs(MenubarContent, {
				head: {
					Name: "FILE",
					Count: 2
				},
				children: [/* @__PURE__ */ jsx(MenubarItem, { children: "NEW" }), /* @__PURE__ */ jsxs(MenubarSub, { children: [/* @__PURE__ */ jsx(MenubarSubTrigger, { children: "EXPORT" }), /* @__PURE__ */ jsxs(MenubarSubContent, {
					head: {
						Name: "EXPORT",
						Trail: ["FILE"],
						Count: 2
					},
					children: [/* @__PURE__ */ jsx(MenubarItem, { children: "AS RECORD" }), /* @__PURE__ */ jsx(MenubarItem, { children: "AS FIGURE" })]
				})] })]
			})]
		}) });
		case "command":
		case "command-loading":
		case "command-empty": {
			const Loading = Kind === "command-loading";
			const Empty = Kind === "command-empty";
			const Count = Empty || Loading ? 0 : Routes.length;
			return /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
				asChild: true,
				children: /* @__PURE__ */ jsx(Door, { Label: Row.door ?? "OPEN" })
			}), /* @__PURE__ */ jsxs(DialogContent, {
				className: "Palette",
				close: false,
				bare: true,
				children: [
					/* @__PURE__ */ jsx(DialogTitle, {
						className: "sr-only",
						children: "The index"
					}),
					/* @__PURE__ */ jsx(DialogDescription, {
						className: "sr-only",
						children: "The specimen's own register, printed in the palette's body."
					}),
					/* @__PURE__ */ jsxs(Command, {
						shouldFilter: false,
						label: "The index",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "Palette__Head",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "Slip__Mark",
										"aria-hidden": "true",
										children: "#"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "Slip__Name",
										"aria-hidden": "true",
										children: "FIND"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "Slip__Rule",
										"aria-hidden": "true",
										children: "/"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "Palette__Count",
										"data-empty": Count === 0,
										"aria-hidden": "true",
										children: Loading ? "LOADING" : String(Count).padStart(2, "0")
									}),
									/* @__PURE__ */ jsx(CommandInput, {
										placeholder: "a part, a section, a record, a word",
										"aria-label": "Filter the index"
									})
								]
							}),
							/* @__PURE__ */ jsxs(CommandList, { children: [
								Empty ? /* @__PURE__ */ jsx(CommandEmpty, {
									Mark: "NO RECORD",
									Line: "TRY A PART, A SECTION, A RECORD, OR A WORD"
								}) : null,
								Loading ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
									className: "Slip__Loading",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ jsxs("p", {
										className: "Slip__Skeleton",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "Slip__SkeletonMark",
												children: "#"
											}),
											/* @__PURE__ */ jsx("span", {
												className: "Slip__SkeletonBar",
												style: { inlineSize: "92%" }
											}),
											/* @__PURE__ */ jsx("span", { className: "Slip__SkeletonMeta" })
										]
									}), /* @__PURE__ */ jsxs("p", {
										className: "Slip__Skeleton",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "Slip__SkeletonMark",
												children: "#"
											}),
											/* @__PURE__ */ jsx("span", {
												className: "Slip__SkeletonBar",
												style: { inlineSize: "74%" }
											}),
											/* @__PURE__ */ jsx("span", { className: "Slip__SkeletonMeta" })
										]
									})]
								}), /* @__PURE__ */ jsxs("p", {
									className: "Slip__EmptyLine",
									children: [/* @__PURE__ */ jsx("span", {
										className: "MarkRelation",
										"aria-hidden": "true"
									}), /* @__PURE__ */ jsx("span", { children: "THE REGISTER IS BEING READ" })]
								})] }) : null,
								!Empty && !Loading ? /* @__PURE__ */ jsx(CommandGroup, {
									heading: "ROUTES",
									children: Routes.map((Route) => /* @__PURE__ */ jsx(CommandItem, {
										value: Route.Label,
										mark: Route.Mark,
										meta: Route.Meta,
										children: Route.Label
									}, Route.Label))
								}) : null
							] }),
							/* @__PURE__ */ jsxs("div", {
								className: "Slip__Foot",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "Slip__FootItem",
										children: [/* @__PURE__ */ jsx(Chord, { children: "↑↓" }), /* @__PURE__ */ jsx("span", { children: "MOVE" })]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "Slip__FootItem",
										children: [/* @__PURE__ */ jsx(Chord, { children: "ENTER" }), /* @__PURE__ */ jsx("span", { children: "OPEN" })]
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "Slip__FootItem",
										children: [/* @__PURE__ */ jsx(Chord, { children: "ESC" }), /* @__PURE__ */ jsx("span", { children: "CLOSE" })]
									})
								]
							})
						]
					})
				]
			})] });
		}
		default: return null;
	}
};
/** One labelled row: the state, the part, when it is right, and the specimen. */
var RowView = ({ Row }) => /* @__PURE__ */ jsxs("article", {
	className: "specimen-overlay__row",
	id: `overlay-${Row.mark}`,
	children: [/* @__PURE__ */ jsxs("header", {
		className: "specimen-overlay__spec",
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "specimen-overlay__mark",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__mark-hash",
					"aria-hidden": "true",
					children: "#"
				}), Row.mark]
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "specimen-overlay__state",
				children: Row.state
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-overlay__part",
				children: Row.component
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-overlay__when",
				children: Row.when
			})
		]
	}), /* @__PURE__ */ jsx("div", {
		className: "specimen-overlay__stage",
		children: /* @__PURE__ */ jsx(Stage, { Row })
	})]
});
var SpecimenOverlay = () => /* @__PURE__ */ jsx("div", {
	className: "specimen-overlay",
	children: Groups$4.map((Group) => /* @__PURE__ */ jsxs("section", {
		className: "specimen-overlay__group",
		children: [
			/* @__PURE__ */ jsxs("p", {
				className: "specimen-overlay__group-head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__group-kicker",
					children: Group.label
				}), /* @__PURE__ */ jsx("span", {
					className: "specimen-overlay__group-count",
					children: InGroup$4(Group.key).length
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "specimen-overlay__group-note",
				children: Group.note
			}),
			/* @__PURE__ */ jsx("div", {
				className: "specimen-overlay__rows",
				children: InGroup$4(Group.key).map((Entry) => /* @__PURE__ */ jsx(RowView, { Row: Entry }, Entry.mark))
			})
		]
	}, Group.key))
});
// Source/Component/Specimen/SpecimenOverlayMatrix.astro
var $$SpecimenOverlayMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$4.flatMap((Row) => Columns$4.filter((Column) => MatrixCell$4(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$4(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$4[Index].group !== Columns$4[Index - 1].group;
	const Figures = MatrixRegister$4();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="overlay-matrix" id="overlay-matrix">
	<div class="overlay-matrix__scroll">
		<table class="overlay-matrix__table">
			<thead>
				<tr class="overlay-matrix__head-row">
					<th class="overlay-matrix__corner" scope="col">
						<span class="overlay-matrix__corner-label">
							COMPONENT
						</span>
						<span class="overlay-matrix__corner-ask">
							${Columns$4.length} CONDITIONS
						</span>
					</th>

					${Columns$4.map((Column, Index) => renderTemplate`<th${addAttribute(["overlay-matrix__head", OpensGroup(Index) && "overlay-matrix__head--group"], "class:list")} scope="col">
							<span class="overlay-matrix__head-label">
								${Column.label}
							</span>
							<span class="overlay-matrix__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$4.map((Row) => renderTemplate`<tr class="overlay-matrix__row">
						<th class="overlay-matrix__name" scope="row">
							<span class="overlay-matrix__name-text">
								${Row.name}
							</span>
							<span class="overlay-matrix__name-part">
								${Row.part}
							</span>
							<span class="overlay-matrix__name-count">
								${BuiltOf$4(Row)} / ${Columns$4.length}
							</span>
						</th>

						${Columns$4.map((Column, Index) => {
		const Cell = MatrixCell$4(Row, Column);
		return renderTemplate`<td${addAttribute(["overlay-matrix__cell", OpensGroup(Index) && "overlay-matrix__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="overlay-matrix__built">
											BUILT
										</span>` : renderTemplate`<span class="overlay-matrix__na">
											N/A
											<span class="overlay-matrix__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="overlay-matrix__notes">
		<p class="overlay-matrix__notes-head">
			<span class="overlay-matrix__notes-label">NOTES:</span>
			<span class="overlay-matrix__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="overlay-matrix__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="overlay-matrix__note"${addAttribute(`overlay-note-${Note.mark}`, "id")}>
					<span class="overlay-matrix__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="overlay-matrix__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="overlay-matrix__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="overlay-matrix__caption">
		<span class="overlay-matrix__caption-key">READ:</span>
		<span class="overlay-matrix__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes below rather than a truncated one in the cell.${" "}
			${BuiltCount$4} of ${CellCount$4} cells are built; ${ReasonCount$4}
			are reasons. The default is \`BUILT\` because this matrix was written
			after the family was put on one surface: the absences are the
			interesting cells and the built ones are the family.
		</span>
		<span class="overlay-matrix__caption-source">
			<span class="overlay-matrix__caption-key">SOURCE:</span>
			<span class="overlay-matrix__caption-value overlay-matrix__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/OVERLAY.TS
			</span>
		</span>
	</figcaption>

	<div class="overlay-matrix__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>
</figure>

<figure class="overlay-contract" id="overlay-contract">
	<p class="overlay-contract__head">
		<span class="overlay-contract__label">THE DISMISSAL CONTRACT:</span>
		<span class="overlay-contract__count">
			${Dismissals.length} RULES, EVERY SLIP
		</span>
	</p>

	<ol class="overlay-contract__list">
		${Dismissals.map((Dismissal) => renderTemplate`<li class="overlay-contract__row">
				<span class="overlay-contract__key">${Dismissal.key}</span>
				<span class="overlay-contract__value">${Dismissal.value}</span>
				<span class="overlay-contract__held">${Dismissal.held}</span>
			</li>`)}
	</ol>

	<figcaption class="overlay-contract__caption">
		<span class="overlay-contract__caption-key">WHY ONE TABLE:</span>
		<span class="overlay-contract__caption-value">
			Eight primitives each dismiss slightly differently, and the
			differences are invisible until they bite. A reader does not
			experience eight correct implementations - they experience one
			document that sometimes forgets where they were. The \`HELD\` column
			names which component keeps each rule, so a row cannot claim a
			behaviour nothing implements.
		</span>
		<span class="overlay-contract__caption-source">
			<span class="overlay-contract__caption-key">SOURCE:</span>
			<span class="overlay-contract__caption-value overlay-contract__caption-value--code">
				SOURCE/COMPONENT/UI/OVERLAY.TSX
			</span>
		</span>
	</figcaption>
</figure>`;
}, "/Source/Component/Specimen/SpecimenOverlayMatrix.astro", void 0);
// Source/Component/Specimen/SpecimenPlate.astro
createAstro("https://editor.land");
var $$SpecimenPlate = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SpecimenPlate;
	const { part: Part, caption, source, stage = "insert", stageNote, class: ClassName } = Astro.props;
	const Id = Part.plate.replace(/^#/, "");
	return renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute(["specimen-plate", ClassName], "class:list")}${addAttribute(Id, "id")}>
	<div class="specimen-plate__grid">
		<header class="specimen-plate__spec">
			<p class="specimen-plate__mark">
				<span class="specimen-plate__mark-hash" aria-hidden="true">
					#
				</span>
				${Part.mark}
			</p>

			<h3 class="specimen-plate__name">${Part.name}</h3>

			<p class="specimen-plate__kind">${Part.kind}</p>

			<dl class="specimen-plate__contract">
				${Part.contract.map((Row) => renderTemplate`<div class="specimen-plate__row">
						<dt class="specimen-plate__key">${Row.key}</dt>
						<dd${addAttribute(["specimen-plate__value", Row.code ? "specimen-plate__value--code" : null], "class:list")}>
							${Row.value}
						</dd>
					</div>`)}
			</dl>
		</header>

		<div class="specimen-plate__stage">
			<p class="specimen-plate__stage-head">
				<span class="specimen-plate__stage-mark" aria-hidden="true">
					#
				</span>
				<span class="specimen-plate__stage-word">LIVE</span>
				<span class="specimen-plate__stage-sep" aria-hidden="true">
					${" "}
				</span>
				<span class="specimen-plate__stage-scale">1:1</span>
				${stageNote ? renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`
						<span class="specimen-plate__stage-sep" aria-hidden="true">
							${" "}
						</span>
						<span class="specimen-plate__stage-note">
							${stageNote}
						</span>
					` })}` : null}
			</p>

			<div class="specimen-plate__field"${addAttribute(stage, "data-stage")}>
				${renderSlot($$result, $$slots["default"])}
			</div>
		</div>
	</div>

	<figcaption class="specimen-plate__caption">
		<span class="specimen-plate__caption-key">READ:</span>
		<span class="specimen-plate__caption-value">${caption}</span>
		<span class="specimen-plate__caption-source">
			<span class="specimen-plate__caption-key">SOURCE:</span>
			<span class="specimen-plate__caption-value specimen-plate__caption-value--code">
				${source}
			</span>
		</span>
	</figcaption>
</figure>`;
}, "/Source/Component/Specimen/SpecimenPlate.astro", void 0);
// Source/Component/Specimen/SpecimenRecord.astro
var $$SpecimenRecord = createComponent(($$result, $$props, $$slots) => {
	const FactPool = [
		{
			key: "TARGET:",
			value: "MACOS AARCH64"
		},
		{
			key: "LICENSE:",
			value: "CC0 PUBLIC DOMAIN",
			note: "no attribution is required"
		},
		{
			key: "SIGNAL:",
			value: "ACTIVE"
		},
		{
			key: "SOURCE:",
			value: "/DOC/BUILD-PIPELINE",
			code: true
		},
		{
			key: "STATUS:",
			value: "PRE-RELEASE",
			note: "builds are from source"
		},
		{
			key: "CHANNEL:",
			value: "PUBLIC"
		},
		{
			key: "RUNTIME:",
			value: "TAURI WEBVIEW"
		},
		{
			key: "EDITOR:",
			value: "MOUNTAIN",
			code: true
		},
		{
			key: "EXTENSIONS:",
			value: "UNMODIFIED VS CODE API"
		},
		{
			key: "TELEMETRY:",
			value: "FEATURE GATED",
			note: "off until it is asked for"
		},
		{
			key: "SIGNING:",
			value: "PLANNED"
		},
		{
			key: "UPDATER:",
			value: "UNAVAILABLE"
		},
		{
			key: "PROTOCOL:",
			value: "gRPC IPC TCP WASM"
		},
		{
			key: "TRANSPORT:",
			value: "UNIX SOCKET",
			code: true
		},
		{
			key: "STORAGE:",
			value: "SQLITE",
			code: true
		},
		{
			key: "LOCALE:",
			value: "EN BG DE FR JA"
		},
		{
			key: "MEMORY:",
			value: "RUST OWNED"
		},
		{
			key: "STARTUP:",
			value: "0.4s",
			note: "cold, on the reference machine"
		},
		{
			key: "BINARY:",
			value: "18.2 MB"
		},
		{
			key: "CONFIG:",
			value: "TOML",
			code: true
		}
	];
	const BaseFacts = FactPool.slice(0, 5);
	const LongKeyFacts = [
		{
			key: "THE NAME THIS BUILD IS REGISTERED UNDER WITH THE PLATFORM:",
			value: "LAND"
		},
		{
			key: "LICENSE:",
			value: "CC0"
		},
		{
			key: "THE ONE FIELD A READER WILL SEARCH THIS RECORD FOR AND NEVER FIND:",
			value: "UNAVAILABLE",
			state: "unavailable"
		},
		{
			key: "SIGNAL:",
			value: "ACTIVE"
		}
	];
	const LongValueFacts = [
		{
			key: "TARGET:",
			value: "MACOS AARCH64"
		},
		{
			key: "SOURCE:",
			value: "SOURCE/DOC/BUILD-PIPELINE.MD, SECTION 4, 'THE THREE STAGES', READ AT THE COMMIT THIS PAGE WAS BUILT FROM - THE SECTION THAT NAMES EVERY STEP OF THE BUILD AND THE ARTIFACT EACH ONE PRODUCES, IN THE ORDER THE PIPELINE RUNS THEM.",
			code: true
		},
		{
			key: "NOTE:",
			value: "A value of three lines is the longest a fact may be before it is a paragraph: a ledger that carried a paragraph would be a record's prose, and prose has its own column.",
			note: "the measure is 62ch"
		},
		{
			key: "SIGNAL:",
			value: "ACTIVE"
		}
	];
	const PartialFacts = [
		{
			key: "TARGET:",
			value: "MACOS AARCH64"
		},
		{
			key: "CHECKSUM:",
			value: "UNAVAILABLE",
			state: "unavailable",
			note: "no artifact exists to hash yet"
		},
		{
			key: "UPDATER:",
			value: "ARCHIVED",
			state: "archived"
		},
		{
			key: "SIGNING:",
			value: "LOADING",
			state: "loading"
		}
	];
	const StaleFacts = [
		{
			key: "TARGET:",
			value: "MACOS AARCH64"
		},
		{
			key: "FEATURES:",
			value: "148",
			asOf: "2026-11-14",
			note: "counted from the registry at that commit"
		},
		{
			key: "EXTENSIONS:",
			value: "212",
			asOf: "2026-11-14"
		}
	];
	const OpenFacts = [
		{
			key: "TARGET:",
			value: "MACOS AARCH64"
		},
		{
			key: "BUILD:",
			value: "THREE STAGES",
			open: [
				{
					key: "STAGE_01:",
					value: "SOURCE → VERIFY"
				},
				{
					key: "STAGE_02:",
					value: "VERIFY → PREPARE"
				},
				{
					key: "STAGE_03:",
					value: "PREPARE → ARTIFACT",
					note: "signed in a later release"
				}
			]
		},
		{
			key: "SIGNAL:",
			value: "ACTIVE"
		},
		{
			key: "SOURCE:",
			value: "/DOC/BUILD-PIPELINE",
			code: true
		}
	];
	const SelectedFacts = [
		{
			key: "CHANNEL:",
			value: "PUBLIC"
		},
		{
			key: "CHANNEL:",
			value: "BETA",
			selected: true,
			note: "the one this record describes"
		},
		{
			key: "CHANNEL:",
			value: "NIGHTLY"
		},
		{
			key: "CHANNEL:",
			value: "ARCHIVED",
			state: "archived"
		}
	];
	const TotalFacts = [
		{
			key: "FEATURES:",
			value: "148"
		},
		{
			key: "EXTENSIONS:",
			value: "212"
		},
		{
			key: "ROUTES:",
			value: "26"
		},
		{
			key: "TOTAL:",
			value: "386",
			total: true,
			note: "the three figures above, added"
		}
	];
	const LedgerRows = (Row) => {
		switch (Row.variant) {
			case "longkey": return LongKeyFacts;
			case "longvalue": return LongValueFacts;
			case "unavailable": return PartialFacts;
			case "stale": return StaleFacts;
			case "open": return OpenFacts;
			case "selected": return SelectedFacts;
			case "total": return TotalFacts;
			default: return FactPool.slice(0, Row.rows ?? BaseFacts.length);
		}
	};
	const LedgerProps = (Row) => {
		const Facts = LedgerRows(Row);
		return {
			rows: Facts,
			...Row.dense ? { density: "register" } : {},
			...Row.surface === "standard" ? { surface: "standard" } : {},
			...Row.state === void 0 ? {} : { state: Row.state },
			...Row.empty === void 0 ? {} : { empty: Row.empty },
			...Row.label === void 0 ? {} : { register: RegisterOf(Row.label, Facts) }
		};
	};
	const ColumnInk = {
		GRPC: "SpinegRPCFore",
		IPC: "SpineIPCFore",
		TCP: "SpineTCPFore",
		WASM: "SpineWASMFore",
		MCP: "SpineIPCFore",
		LSP: "SpineTCPFore",
		DAP: "SpineWASMFore",
		OTEL: "SpinegRPCFore"
	};
	const MatrixColumns = (Row) => (Row.columns ?? [
		"TIER",
		"PROTOCOL",
		"FEATURES"
	]).map((Label, Index) => ({
		label: Label,
		...ColumnInk[Label.toUpperCase()] === void 0 ? {} : { ink: ColumnInk[Label.toUpperCase()] },
		...Index === 0 ? {} : { align: "center" }
	}));
	const MatrixRows = (Row) => {
		const Columns = Row.columns ?? [
			"TIER",
			"PROTOCOL",
			"FEATURES"
		];
		if (Row.state === "loading" || Row.state === "empty") return [];
		if (Columns.length === 1) return [
			{
				label: "CLOUD",
				cells: ["ACTIVE"]
			},
			{
				label: "LOCAL",
				cells: ["ACTIVE"]
			},
			{
				label: "SIDECAR",
				cells: ["UNAVAILABLE"]
			}
		];
		if (Columns.length > 4) return [
			{
				label: "CLOUD",
				cells: Columns.map(() => "YES")
			},
			{
				label: "LOCAL",
				cells: Columns.map(() => "YES")
			},
			{
				label: "SIDECAR",
				cells: Columns.map((_, Index) => Index < 4 ? "YES" : "NO")
			}
		];
		if (Row.variant === "unavailable") return [
			{
				label: "CLOUD",
				cells: [
					"gRPC",
					"04",
					"UNAVAILABLE"
				]
			},
			{
				label: "LOCAL",
				cells: [
					"IPC",
					"06",
					"ACTIVE"
				]
			},
			{
				label: "SIDECAR",
				cells: [
					"TCP",
					"02",
					"UNAVAILABLE"
				]
			}
		];
		if (Row.variant === "total") return [
			{
				label: "CLOUD",
				cells: ["gRPC", "04"]
			},
			{
				label: "LOCAL",
				cells: ["IPC", "06"]
			},
			{
				label: "SIDECAR",
				cells: ["TCP", "02"]
			},
			{
				label: "TOTAL:",
				cells: ["12 FEATURES"],
				total: true
			}
		];
		return [
			{
				label: "CLOUD",
				cells: [
					"gRPC",
					"04",
					"YES"
				]
			},
			{
				label: "LOCAL",
				cells: [
					"IPC",
					"06",
					"YES"
				]
			},
			{
				label: "SIDECAR",
				cells: [
					"TCP",
					"02",
					"NO"
				]
			},
			{
				label: "BROWSER",
				cells: [
					"WASM",
					"03",
					"NO"
				]
			}
		].slice(0, Row.rows ?? 4);
	};
	const MatrixProps = (Row) => ({
		columns: MatrixColumns(Row),
		rows: MatrixRows(Row),
		...Row.state === void 0 ? {} : { state: Row.state },
		...Row.empty === void 0 ? {} : { empty: Row.empty },
		...Row.dense ? { density: "dense" } : {},
		caption: Row.state === "empty" ? void 0 : "SOURCE: CONTENT/SPECIMEN/RECORD.TS. The columns are the sheet's own comparison, printed to show the block's shape rather than a page's claim."
	});
	const Tiers = [
		{
			label: "LOCAL-FIRST",
			value: "THIS MACHINE"
		},
		{
			label: "SELF-HOSTED",
			value: "YOUR SERVER"
		},
		{
			label: "MANAGED",
			value: "OUR TENANT"
		},
		{
			label: "ENTERPRISE",
			value: "YOUR IDENTITY PROVIDER"
		}
	];
	const CompareProps = (Row) => {
		const Base = {
			from: "LOCAL-FIRST",
			to: "ENTERPRISE",
			label: Row.label
		};
		if (Row.state === "loading") return { compare: {
			...Base,
			stops: [],
			state: "loading"
		} };
		if (Row.state === "empty" || Row.rows === 0) return { compare: {
			...Base,
			stops: [],
			empty: Row.empty,
			caption: "The rail prints its ends rather than a blank line: the order being asked about is itself a fact."
		} };
		if (Row.variant === "equal") return { compare: {
			from: "SOURCE",
			to: "SIGNED ARTIFACT",
			label: "/PARITY",
			stops: [
				{
					label: "SOURCE",
					value: "BUILD FROM SOURCE"
				},
				{
					label: "REPRODUCIBLE",
					value: "BUILD FROM SOURCE",
					equal: true
				},
				{
					label: "SIGNED",
					value: "BUILD FROM SOURCE",
					equal: true,
					state: "unavailable"
				}
			],
			caption: "Three positions, one value: the two reached stops sit at the same place on this axis, which the rail draws as one continuous interval rather than two marks that happen to be neighbours."
		} };
		if (Row.variant === "unreached") return { compare: {
			...Base,
			label: "/POSITION",
			stops: Tiers.map((Tier, Index) => ({
				...Tier,
				...Index > 1 ? { state: "unavailable" } : {}
			})),
			caption: "Two tiers hold the identity today and two do not. The rail still shows all four positions, because the order is a fact and only the arrival is not."
		} };
		return { compare: {
			...Base,
			stops: Tiers.slice(0, Row.rows ?? Tiers.length),
			caption: "Four positions on one axis of who holds the identity. A stop with a `state` prints the vocabulary's word and hollows its tick."
		} };
	};
	const BuildSteps = [
		{
			index: "01",
			path: "Source/Function/Build/Source.ts",
			note: "the source tree, read"
		},
		{
			index: "02",
			path: "Source/Function/Build/Verify.ts",
			note: "the checks that must pass"
		},
		{
			index: "03",
			path: "Source/Function/Build/Prepare.ts",
			note: "the artifact, assembled"
		},
		{
			index: "04",
			path: "Source/Function/Build/Sign.ts",
			note: "the signature, in a later release"
		}
	];
	const TraceProps = (Row) => {
		if (Row.state === "loading") return { trace: {
			steps: [],
			label: Row.label,
			source: "/DOC/BUILD-PIPELINE",
			state: "loading"
		} };
		if (Row.state === "empty" || Row.rows === 0) return { trace: {
			steps: [],
			label: Row.label,
			source: "/DOC/BUILD-PIPELINE",
			state: "empty"
		} };
		if (Row.variant === "longpath") return { trace: {
			label: "CHECK",
			source: "/DOC/VERIFY",
			steps: [{
				index: "01",
				path: "Source/Component/Record/LedgerRow.astro",
				note: "the row that prints one fact, and the row that discloses"
			}, {
				index: "02",
				path: "Source/Stylesheet/System/Record/_Ledger.scss",
				note: "the row's three more shapes: total, selected, open - and the divider's ink that separates a total from the facts it sums"
			}]
		} };
		const Count = Row.rows ?? BuildSteps.length;
		if (Count > BuildSteps.length) return { trace: {
			label: Row.label,
			source: "/DOC/BUILD-PIPELINE",
			steps: Array.from({ length: Count }, (_, Index) => ({
				index: String(Index + 1).padStart(2, "0"),
				path: `Source/Function/Build/Stage${String(Index + 1).padStart(2, "0")}.ts`,
				note: Index % 3 === 0 ? "a stage of the pipeline, read in order" : "the next stage of the same run"
			}))
		} };
		return { trace: {
			label: Row.label,
			source: "/DOC/BUILD-PIPELINE",
			steps: BuildSteps.slice(0, Count)
		} };
	};
	const MeasurePool = [
		{
			label: "ROUTES",
			value: "26",
			provenance: "Content/Register/Routes.ts"
		},
		{
			label: "PARTS",
			value: "12",
			provenance: "Content/Specimen/Parts.ts"
		},
		{
			label: "BLOCKS",
			value: "23",
			provenance: "Component/Record/Type.ts"
		},
		{
			label: "COMPONENTS",
			value: "19",
			provenance: "Content/Specimen/Display.ts"
		},
		{
			label: "CONDITIONS",
			value: "24",
			provenance: "Content/Specimen/Record.ts"
		},
		{
			label: "SPECIMENS",
			value: "52",
			provenance: "Content/Specimen/Record.ts"
		},
		{
			label: "ELEMENTS",
			value: "08",
			provenance: "Content/Record/Land.ts"
		},
		{
			label: "LEXICON",
			value: "20",
			provenance: "Content/More/Glossary.ts"
		},
		{
			label: "MOTION",
			value: "13",
			provenance: "System/Motion/Index.scss"
		},
		{
			label: "TOKENS",
			value: "241",
			provenance: "System/_Token.scss"
		},
		{
			label: "EVIDENCE",
			value: "01",
			unit: "PLATE",
			provenance: "Public/Evidence/manifest.yaml"
		},
		{
			label: "FIGURES",
			value: "06",
			provenance: "Content/Specimen/Page.ts"
		}
	];
	const InstrumentProps = (Row) => {
		if (Row.state === "loading") return {
			measures: MeasurePool.slice(0, Row.rows ?? 3),
			label: Row.label,
			state: "loading"
		};
		if (Row.state === "empty" || Row.rows === 0) return {
			measures: [],
			label: Row.label,
			empty: Row.empty
		};
		if (Row.variant === "unavailable") return {
			measures: [
				MeasurePool[0],
				{
					label: "SIZE",
					value: "UNAVAILABLE",
					provenance: "Public/Release/manifest.yaml",
					state: "unavailable"
				},
				MeasurePool[2]
			],
			label: Row.label,
			caption: "A figure that could not be measured prints the vocabulary's word in its place and drops its unit: `UNAVAILABLE ENTRIES` would read as a figure with a unit, which is exactly what it is not."
		};
		if (Row.variant === "total") return {
			measures: [
				{
					...MeasurePool[0],
					lead: true
				},
				MeasurePool[1],
				MeasurePool[2],
				{
					label: "TOTAL",
					value: "61",
					unit: "PARTS",
					provenance: "the three figures above, added",
					total: true
				}
			],
			label: Row.label,
			caption: "A total is a rank of figure rather than one more figure: the divider's rule above it and the sub role, so the sum is never read as a measurement of the same kind."
		};
		if (Row.variant === "stale") return {
			measures: [{
				...MeasurePool[3],
				asOf: "2026-11-14"
			}, {
				...MeasurePool[4],
				asOf: "2026-11-14"
			}],
			label: "/AS OF",
			caption: "Two figures taken at the same moment. The value stays visible and its age is stated beside it, so a stale number is never silent about being old."
		};
		return {
			measures: MeasurePool.slice(0, Row.rows ?? 3),
			label: Row.label,
			caption: "Every figure names the file it was counted in. A panel with a figure and no source is a picture of a number."
		};
	};
	const ElementPlates = [
		{
			index: "01",
			subject: "RAIN-SPECKLED GLASS, REFLECTING A GREEN LIGHT",
			src: "/Evidence/Land/NightGlass-01.png",
			alt: "Rain-speckled glass reflecting a green light at night",
			note: "mode: flash-observation",
			href: "/Evidence/Land/NightGlass-01.png"
		},
		{
			index: "02",
			subject: "STONE STRATA, IN LOW LIGHT",
			state: "unavailable",
			note: "a manifest exists and carries no plate yet"
		},
		{
			index: "03",
			subject: "A COCOON, CUT OPEN",
			state: "unavailable",
			note: "a manifest exists and carries no plate yet"
		},
		{
			index: "04",
			subject: "WIND THROUGH GRASS",
			state: "unavailable",
			note: "a manifest exists and carries no plate yet"
		},
		{
			index: "05",
			subject: "A SKY WITH NO HORIZON",
			state: "unavailable",
			note: "a manifest exists and carries no plate yet"
		},
		{
			index: "06",
			subject: "AIR OVER A STILL SURFACE",
			state: "unavailable",
			note: "a manifest exists and carries no plate yet"
		},
		{
			index: "07",
			subject: "AN ECHO IN A CORRIDOR",
			state: "unavailable",
			note: "a manifest exists and carries no plate yet"
		},
		{
			index: "08",
			subject: "A GROVE, FROM ABOVE",
			state: "unavailable",
			note: "a manifest exists and carries no plate yet"
		}
	];
	const PlateSetProps = (Row) => {
		const Count = Row.rows ?? 6;
		if (Row.state === "empty" || Count === 0) return { set: {
			index: "PLATES_01",
			label: Row.label,
			plates: [],
			state: "empty",
			empty: "No capture is filed for this element yet: its manifest names the subject and the mode and carries no image, so the set prints what it would hold rather than eight empty frames.",
			source: "Public/Evidence/manifest.yaml"
		} };
		if (Row.variant === "window") return { set: {
			index: "PLATES_01",
			label: Row.label,
			plates: Array.from({ length: Count }, (_, Index) => ({
				index: String(Index + 1).padStart(2, "0"),
				subject: `ELEMENT CAPTURE ${String(Index + 1).padStart(2, "0")}`,
				state: Index === 0 ? void 0 : "unavailable",
				...Index === 0 ? {
					src: "/Evidence/Land/NightGlass-01.png",
					alt: "Rain-speckled glass reflecting a green light at night"
				} : { note: "filed in the manifest, no plate in the build" }
			})),
			window: {
				showing: Count,
				total: "240"
			},
			caption: "Twelve of the two hundred and forty captures this edition would carry: a page that rendered all of them would have stopped being a field and started being a directory.",
			source: "Public/Evidence/manifest.yaml"
		} };
		if (Row.variant === "absent") return { set: {
			index: "PLATES_01",
			label: Row.label,
			plates: ElementPlates.slice(0, Count).map((Plate, Index) => Index === 0 ? Plate : {
				...Plate,
				state: "unavailable"
			}),
			caption: "Seven of the eight elements have a manifest and no plate, and one has both. The set prints each cell's own state and reason in the same grammar, so it reads as one register of attempts rather than as a broken gallery.",
			source: "Public/Evidence/manifest.yaml"
		} };
		return { set: {
			index: "PLATES_01",
			label: Row.label,
			plates: ElementPlates.slice(0, Count),
			caption: "The eight elements of this document, at one size. A frame that is absent prints its state and its reason where the capture would be, because an absent plate is a fact about the build and not a gap in the page.",
			source: "Public/Evidence/manifest.yaml"
		} };
	};
	const RegisterProps = (Row) => ({
		register: RegisterCount(Row.label ?? "WHAT CHANGES", Row.count ?? "00", {
			...Row.unit === void 0 ? {} : { unit: Row.unit },
			...Row.separator === "quad" ? { separator: "quad" } : {}
		}),
		...Row.state === void 0 ? {} : { state: Row.state },
		class: "specimen-record__register-line"
	});
	const SkinClass = (Row) => {
		return `specimen-record__stage specimen-record__stage--${Row.width ?? "band"}`;
	};
	return renderTemplate`${maybeRenderHead($$result)}<div class="specimen-record">
	${Groups$5.map((Group) => renderTemplate`<section class="specimen-record__group"${addAttribute(Group.key, "key")}>
			<p class="specimen-record__group-head">
				<span class="specimen-record__group-kicker">${Group.label}</span>
				<span class="specimen-record__group-count">
					${InGroup$5(Group.key).length}
				</span>
			</p>

			<p class="specimen-record__group-note">${Group.note}</p>

			<div class="specimen-record__rows">
				${InGroup$5(Group.key).map((Entry) => renderTemplate`<article class="specimen-record__row"${addAttribute(`record-${Entry.mark}`, "id")}>
						<header class="specimen-record__spec">
							<p class="specimen-record__mark">
								<span class="specimen-record__mark-hash" aria-hidden="true">
									#
								</span>
								${Entry.mark}
							</p>

							<h3 class="specimen-record__state">
								${Entry.state_name}
							</h3>

							<p class="specimen-record__part">
								${Entry.component}
							</p>

							<p class="specimen-record__when">${Entry.when}</p>
						</header>

						<div${addAttribute(SkinClass(Entry), "class")}${addAttribute(Entry.width ?? "band", "data-skin")}>
							${Entry.kind === "ledger" ? renderTemplate`${renderComponent($$result, "RecordLedger", $$RecordLedger, { ...LedgerProps(Entry) })}` : Entry.kind === "matrix" ? renderTemplate`${renderComponent($$result, "RecordMatrix", $$RecordMatrix, { ...MatrixProps(Entry) })}` : Entry.kind === "compare" ? renderTemplate`${renderComponent($$result, "RecordCompare", $$RecordCompare, { ...CompareProps(Entry) })}` : Entry.kind === "trace" ? renderTemplate`${renderComponent($$result, "RecordTrace", $$RecordTrace, { ...TraceProps(Entry) })}` : Entry.kind === "instrument" ? renderTemplate`${renderComponent($$result, "RecordInstrument", $$RecordInstrument, { ...InstrumentProps(Entry) })}` : Entry.kind === "plateset" ? renderTemplate`${renderComponent($$result, "RecordPlateSet", $$RecordPlateSet, {
		...PlateSetProps(Entry),
		"scope": `record-${Entry.mark}`
	})}` : Entry.kind === "register" ? renderTemplate`${renderComponent($$result, "Register", $$Register, { ...RegisterProps(Entry) })}` : Entry.kind === "registerline" ? renderTemplate`<div class="specimen-record__constructors">
									${renderComponent($$result, "Register", $$Register, {
		"register": RegisterOf("A SET THE BLOCK HOLDS", [
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8
		]),
		"class": "specimen-record__register-line"
	})}
									${renderComponent($$result, "Register", $$Register, {
		"register": RegisterCount("A COUNT IT DOES NOT", 26, { unit: "ROUTES" }),
		"class": "specimen-record__register-line"
	})}
									${renderComponent($$result, "Register", $$Register, {
		"register": RegisterUnavailable("A COUNT IT CANNOT KNOW"),
		"class": "specimen-record__register-line"
	})}
									${renderComponent($$result, "Register", $$Register, {
		"register": RegisterWindow("A WINDOW OF A LARGER SET", 12, 240),
		"class": "specimen-record__register-line"
	})}
								</div>` : null}
						</div>
					</article>`)}
			</div>
		</section>`)}
</div>`;
}, "/Source/Component/Specimen/SpecimenRecord.astro", void 0);
// Source/Component/Specimen/SpecimenRecordMatrix.astro
var $$SpecimenRecordMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$5.flatMap((Row) => Columns$5.filter((Column) => MatrixCell$5(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$5(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$5[Index].group !== Columns$5[Index - 1].group;
	const Figures = MatrixRegister$5();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="record-matrix-sheet" id="record-matrix">
	<div class="record-matrix-sheet__scroll">
		<table class="record-matrix-sheet__table">
			<thead>
				<tr class="record-matrix-sheet__head-row">
					<th class="record-matrix-sheet__corner" scope="col">
						<span class="record-matrix-sheet__corner-label">
							COMPONENT
						</span>
						<span class="record-matrix-sheet__corner-ask">
							${Columns$5.length} CONDITIONS
						</span>
					</th>

					${Columns$5.map((Column, Index) => renderTemplate`<th${addAttribute(["record-matrix-sheet__head", OpensGroup(Index) && "record-matrix-sheet__head--group"], "class:list")} scope="col">
							<span class="record-matrix-sheet__head-label">
								${Column.label}
							</span>
							<span class="record-matrix-sheet__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$5.map((Row) => renderTemplate`<tr class="record-matrix-sheet__row">
						<th class="record-matrix-sheet__name" scope="row">
							<span class="record-matrix-sheet__name-text">
								${Row.name}
							</span>
							<span class="record-matrix-sheet__name-file">
								${Row.file}
							</span>
							<span class="record-matrix-sheet__name-count">
								${BuiltOf$5(Row)} / ${Columns$5.length}
							</span>
						</th>

						${Columns$5.map((Column, Index) => {
		const Cell = MatrixCell$5(Row, Column);
		return renderTemplate`<td${addAttribute(["record-matrix-sheet__cell", OpensGroup(Index) && "record-matrix-sheet__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="record-matrix-sheet__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="record-matrix-sheet__na">
											N/A
											<span class="record-matrix-sheet__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="record-matrix-sheet__notes">
		<p class="record-matrix-sheet__notes-head">
			<span class="record-matrix-sheet__notes-label">NOTES:</span>
			<span class="record-matrix-sheet__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="record-matrix-sheet__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="record-matrix-sheet__note"${addAttribute(`record-note-${Note.mark}`, "id")}>
					<span class="record-matrix-sheet__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="record-matrix-sheet__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="record-matrix-sheet__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="record-matrix-sheet__caption">
		<span class="record-matrix-sheet__caption-key">READ:</span>
		<span class="record-matrix-sheet__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount$5} of ${CellCount$5} cells are built; ${ReasonCount$5} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the LEDGER row and "built" on the
			REGISTER row are not the same construction.
		</span>
		<span class="record-matrix-sheet__caption-source">
			<span class="record-matrix-sheet__caption-key">SOURCE:</span>
			<span class="record-matrix-sheet__caption-value record-matrix-sheet__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/RECORD.TS
			</span>
		</span>
	</figcaption>

	<div class="record-matrix-sheet__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="record-matrix-sheet__improvements">
		<p class="record-matrix-sheet__notes-head">
			<span class="record-matrix-sheet__notes-label">IMPROVEMENTS:</span>
			<span class="record-matrix-sheet__notes-count">
				${Improvements$2.length} BEHAVIOURS THE MATRIX REVEALED
			</span>
		</p>

		${Improvements$2.map((Improvement) => renderTemplate`<article class="record-matrix-sheet__improvement">
				<header class="record-matrix-sheet__improvement-head">
					<span class="record-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="record-matrix-sheet__improvement-name">
						${Improvement.component}
					</span>
					<span class="record-matrix-sheet__improvement-rule" aria-hidden="true">
						/
					</span>
					<span class="record-matrix-sheet__improvement-from">
						${Improvement.from}
					</span>
				</header>

				<p class="record-matrix-sheet__improvement-found">
					<span class="record-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Improvement.found}
				</p>

				<p class="record-matrix-sheet__improvement-built">
					<span class="record-matrix-sheet__improvement-key">
						BUILT:
					</span>${" "}
					${Improvement.built}
				</p>
			</article>`)}
	</div>

	
	<div class="record-matrix-sheet__observations">
		<p class="record-matrix-sheet__notes-head">
			<span class="record-matrix-sheet__notes-label">OBSERVED:</span>
			<span class="record-matrix-sheet__notes-count">
				${Observations$2.length} THINGS THIS CARD DID NOT FIX
			</span>
		</p>

		${Observations$2.map((Observation) => renderTemplate`<article class="record-matrix-sheet__observation">
				<header class="record-matrix-sheet__observation-head">
					<span class="record-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="record-matrix-sheet__improvement-name">
						${Observation.name}
					</span>
				</header>

				<p class="record-matrix-sheet__improvement-found">
					<span class="record-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Observation.found}
				</p>

				<p class="record-matrix-sheet__improvement-built">
					<span class="record-matrix-sheet__improvement-key">
						OWNER:
					</span>${" "}
					${Observation.owner}
				</p>
			</article>`)}
	</div>

	
	<div class="record-matrix-sheet__columns">
		<p class="record-matrix-sheet__notes-head">
			<span class="record-matrix-sheet__notes-label">BY CONDITION:</span>
			<span class="record-matrix-sheet__notes-count">
				HOW MANY OF THE ${Rows$5.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="record-matrix-sheet__column-list">
			${Columns$5.map((Column) => renderTemplate`<li class="record-matrix-sheet__column"${addAttribute(BuiltIn$3(Column) === Rows$5.length ? "built" : "partial", "data-disposition")}>
					<span class="record-matrix-sheet__column-label">
						${Column.label}
					</span>
					<span class="record-matrix-sheet__column-count">
						${BuiltIn$3(Column)} / ${Rows$5.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenRecordMatrix.astro", void 0);
// Source/Component/Specimen/SpecimenSheet.astro
createAstro("https://editor.land");
var $$SpecimenSheet = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SpecimenSheet;
	const { rows, label, count, empty, class: ClassName } = Astro.props;
	const Disposition = {
		printed: {
			mark: "→",
			word: "PRINTED"
		},
		absent: {
			mark: "◎",
			word: "ABSENT"
		},
		folded: {
			mark: "↳",
			word: "FOLDED"
		}
	};
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(["specimen-sheet", ClassName], "class:list")}${addAttribute(`${label}: ${rows.length} parts`, "aria-label")}>
	${renderComponent($$result, "Register", $$Register, {
		"register": RegisterCount(label, count, { separator: "quad" }),
		"class": "specimen-sheet__register"
	})}

	${rows.length === 0 ? renderTemplate`<p class="specimen-sheet__empty">${empty}</p>` : renderTemplate`<ol class="specimen-sheet__cells">
			${rows.map((Row) => {
		const State = Disposition[Row.disposition];
		const Body = renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`
						<span class="specimen-sheet__mark" aria-hidden="true">
							${Row.mark}
						</span>
						<span class="specimen-sheet__body">
							<span class="specimen-sheet__name">${Row.name}</span>
							<span class="specimen-sheet__note">${Row.note}</span>
						</span>
						<span class="specimen-sheet__kind">${Row.kind}</span>
						<span${addAttribute(["specimen-sheet__state", `specimen-sheet__state--${Row.disposition}`], "class:list")}>
							<span class="specimen-sheet__state-mark" aria-hidden="true">
								${State.mark}
							</span>
							${State.word}
						</span>
					` })}`;
		return renderTemplate`<li class="specimen-sheet__cell"${addAttribute(Row.disposition, "data-disposition")}>
						
						${Row.disposition !== "printed" || Row.plate === void 0 ? renderTemplate`<span class="specimen-sheet__cell-inner">
								${Body}
							</span>` : renderTemplate`<a class="specimen-sheet__cell-inner"${addAttribute(Row.plate, "href")}>
								${Body}
							</a>`}
					</li>`;
	})}
		</ol>`}
</section>`;
}, "/Source/Component/Specimen/SpecimenSheet.astro", void 0);
// Source/Component/Specimen/SpecimenReading.astro
var $$SpecimenReading = createComponent(($$result, $$props, $$slots) => {
	const Prose = "The editor runs natively on macOS, Windows and Linux: Rust and Tauri underneath, the VS Code extension API on top, and no bundled Chromium - the UI renders in the operating system's WebView.";
	const ProseSecond = "Extensions are unmodified: the marketplace's packages load as they are, and nothing in the editor has to be rebuilt to carry them.";
	const ProseThird = "The build is a pipeline of three stages - source, verify, prepare - and every stage writes what it read, so a claim in this document can be checked against the file it came from.";
	const Toc = (Label, Position) => ({
		Label,
		Href: `#spec-read-${Position}`
	});
	const TocItems = [
		"What the editor is",
		"The runtime, and what it does not own",
		"The extension host",
		"Unmodified extensions",
		"The build pipeline",
		"What a build reads",
		"What a build writes",
		"The compatibility surface",
		"The filesystem footprint",
		"Where the source lives",
		"How to verify a claim",
		"What is not built yet"
	].map((Label, Position) => Toc(Label, Position + 1));
	const TOC = {
		Label: "On this page",
		Items: TocItems
	};
	const TocFor = (Mark) => ({
		Label: TOC.Label,
		Items: TOC.Items.map((Item, Position) => ({
			Label: Item.Label,
			Href: `#spec-read-${Position + 1}-${Mark}`
		}))
	});
	const TOC_ONE = {
		Label: "On this page",
		Items: [Toc("What the editor is", 1)]
	};
	const TOC_MANY = {
		Label: "On this page",
		Items: Array.from({ length: 90 }, (_, Index) => Toc(`SECTION ${String(Index + 1).padStart(2, "0")}`, Index + 1))
	};
	const TOC_LONG = {
		Label: "On this page",
		Items: [{
			Label: "The runtime, its boundaries, and the parts of the platform it deliberately does not own",
			Href: "#spec-read-1"
		}, ...TocItems.slice(1, 4)]
	};
	const SECTIONS = [
		{
			Id: "foundations",
			Label: "Foundations",
			Children: [
				{
					Id: "what-it-is",
					Label: "What the editor is"
				},
				{
					Id: "runtime",
					Label: "The runtime"
				},
				{
					Id: "host",
					Label: "The extension host"
				}
			]
		},
		{
			Id: "deep-dive",
			Label: "Deep Dive",
			Children: [{
				Id: "elements",
				Label: "Elements",
				Children: [
					{
						Id: "land",
						Label: "Land"
					},
					{
						Id: "mountain",
						Label: "Mountain"
					},
					{
						Id: "cocoon",
						Label: "Cocoon"
					}
				]
			}, {
				Id: "pipeline",
				Label: "The build pipeline"
			}]
		},
		{
			Id: "reference",
			Label: "Reference",
			Children: [{
				Id: "compat",
				Label: "Compatibility"
			}, {
				Id: "footprint",
				Label: "Filesystem footprint"
			}]
		}
	];
	const SECTIONS_ONE = [SECTIONS[0]];
	const SECTIONS_MANY = [{
		Id: "manual",
		Label: "The Manual",
		Children: Array.from({ length: 90 }, (_, Index) => ({
			Id: `page-${Index + 1}`,
			Label: `PAGE ${String(Index + 1).padStart(2, "0")}`
		}))
	}];
	const SECTIONS_NONE = [];
	const STRIP = [
		{
			Label: "STATUS:",
			Value: "PUBLISHED"
		},
		{
			Label: "LAYER:",
			Value: "ELEMENTS"
		},
		{
			Label: "SOURCE:",
			Value: "CONTENT/DOC/WHAT-IT-IS.MD"
		},
		{
			Label: "COMPAT:",
			Value: "UNAVAILABLE",
			Tone: "quiet"
		},
		{
			Label: "UPDATED:",
			Value: "2026-11-18"
		}
	];
	const CRUMBS = [
		{
			label: "/DOCUMENTATION",
			href: "/Doc"
		},
		{
			label: "/DEEP DIVE",
			href: "/Doc#deep-dive"
		},
		{ label: "What the editor is" }
	];
	const Card = (Label, Note, Href) => ({
		Id: Href.replace("/Doc/", ""),
		Label,
		Note,
		Href
	});
	const CARDS = [
		Card("What the editor is", "One native application: Rust and Tauri underneath, the VS Code API on top.", "/Doc/what-it-is"),
		Card("The runtime", "The process tree, the IPC it speaks, and the three targets it builds for.", "/Doc/runtime"),
		Card("The extension host", "The marketplace's packages, loaded unmodified, in a host that is not Chromium.", "/Doc/host")
	];
	const CARDS_ABSENT = [
		CARDS[0],
		{
			Id: "runtime",
			Label: "The runtime",
			Href: "/Doc/runtime"
		},
		CARDS[2]
	];
	const CARDS_MANY = Array.from({ length: 16 }, (_, Index) => Card(`PAGE ${String(Index + 1).padStart(2, "0")}`, "One page of the manual, filed under its section, with its own sentence.", `/Doc/page-${Index + 1}`));
	const CHAPTER = {
		Id: "deep-dive",
		Heading: "Deep Dive",
		Rows: CARDS
	};
	const CHAPTER_ABSENT = {
		Id: "deep-dive",
		Heading: "Deep Dive",
		Rows: CARDS_ABSENT
	};
	const CHAPTER_MANY = {
		Id: "reference",
		Heading: "Reference",
		Rows: CARDS_MANY
	};
	const ARCHITECTURE = {
		Id: "architecture",
		Kicker: "/ARCHITECTURE 08 ELEMENTS",
		Heading: "The Architecture",
		Lede: "Sixteen elements, one per part of the machine: each has its own record, its own glyph and its own page.",
		Kind: "architecture",
		Rows: [{
			Id: "organisation",
			Label: "The organisation on GitHub",
			Href: "https://github.com/CodeEditorLand",
			Blank: true
		}],
		Index: [
			{
				label: "Land",
				href: "/Doc/land"
			},
			{
				label: "Mountain",
				href: "/Doc/mountain"
			},
			{
				label: "Cocoon",
				href: "/Doc/cocoon"
			},
			{
				label: "Wind",
				href: "/Doc/wind"
			},
			{
				label: "Sky",
				href: "/Doc/sky"
			},
			{
				label: "Air",
				href: "/Doc/air"
			},
			{
				label: "Echo",
				href: "/Doc/echo"
			},
			{
				label: "Grove",
				href: "/Doc/grove"
			}
		]
	};
	const STRIP_ABSENT = {
		...ARCHITECTURE,
		Index: []
	};
	const BACKEND = {
		Id: "services",
		Kicker: "/SERVICES 04 WORKERS",
		Heading: "The Backend Services",
		Lede: "Four workers behind the editor: each is its own service, and each is written in the same language as the core.",
		Kind: "backend",
		Rows: [
			{
				Id: "cocoon",
				Label: "Cocoon",
				Note: "the extension host's supervisor",
				Href: "https://github.com/CodeEditorLand/Cocoon",
				Blank: true
			},
			{
				Id: "mountain",
				Label: "Mountain",
				Note: "the language services",
				Href: "https://github.com/CodeEditorLand/Mountain",
				Blank: true
			},
			{
				Id: "wind",
				Label: "Wind",
				Note: "the filesystem and the workspace",
				Href: "https://github.com/CodeEditorLand/Wind",
				Blank: true
			},
			{
				Id: "echo",
				Label: "Echo",
				Note: "the telemetry the build does not send",
				Href: "https://github.com/CodeEditorLand/Echo",
				Blank: true
			}
		]
	};
	const DEPLOYMENTS = {
		Id: "deployments",
		Kicker: "/DEPLOYMENTS 12 DESTINATIONS",
		Heading: "The Live Deployments",
		Lede: "Twelve destinations where this document is published and read, each with its own build.",
		Kind: "deployments",
		Rows: Array.from({ length: 12 }, (_, Index) => ({
			Id: `deployment-${Index + 1}`,
			Label: `DEPLOYMENT ${String(Index + 1).padStart(2, "0")}`,
			Note: "One build, one route, one owner.",
			Href: `https://example.editor.land/${Index + 1}`,
			Blank: true
		}))
	};
	const Crate = (Label) => ({
		Id: Label.toLowerCase(),
		Label,
		Url: `https://docs.editor.land/${Label.toLowerCase()}/`
	});
	const CRATES = [
		Crate("Land"),
		Crate("Mountain"),
		Crate("Cocoon"),
		Crate("Wind")
	];
	const CRATE_ONE = [CRATES[0]];
	const CRATES_MANY = Array.from({ length: 9 }, (_, Index) => Crate(`Crate${Index + 1}`));
	const REFERENCES = [
		{
			route: "/LICENSE",
			href: "/License",
			reason: "the whole tree is CC0, and the licence says what that permits"
		},
		{
			route: "/CONTRIBUTING",
			href: "/Contributing",
			reason: "how a patch is written, signed and read before it lands"
		},
		{
			route: "/DOWNLOAD",
			href: "/Download",
			reason: "the manifests, the checksums and what is not built yet"
		}
	];
	const BARE = [{
		route: "/LICENSE",
		href: "/License",
		reason: "  "
	}, {
		route: "/CONTRIBUTING",
		href: "/Contributing",
		reason: ""
	}];
	const CHAPTER_ENTRIES = [
		{
			label: "The Runtime",
			href: "/Doc/runtime",
			meta: "06",
			note: "the process tree and what it does not own"
		},
		{
			label: "The Extension Host",
			href: "/Doc/host",
			meta: "04"
		},
		{
			label: "The Build Pipeline",
			href: "/Doc/pipeline",
			meta: "03"
		},
		{
			label: "The Substitution",
			href: "/Doc/substitution",
			meta: "05"
		},
		{
			label: "Troubleshooting",
			href: "/Doc/troubleshooting",
			meta: "02"
		},
		{
			label: "The Compatibility Surface",
			href: "/Doc/compat",
			meta: "09"
		},
		{
			label: "The Filesystem Footprint",
			href: "/Doc/footprint",
			meta: "07"
		},
		{
			label: "The Back Matter",
			href: "/Doc/back-matter",
			meta: "04"
		}
	];
	const LEADER_ONE = [CHAPTER_ENTRIES[0]];
	const LEADER_MANY = Array.from({ length: 38 }, (_, Index) => ({
		label: `CHAPTER ${String(Index + 1).padStart(2, "0")}`,
		href: `/Contents#chapter-${Index + 1}`,
		meta: String(Index % 9 + 1).padStart(2, "0")
	}));
	const LEADER_UNAVAILABLE = [
		CHAPTER_ENTRIES[0],
		{
			label: "The Checksums",
			href: "/Download",
			state: "unavailable"
		},
		{
			label: "The Edition",
			href: "/Download",
			meta: "01"
		}
	];
	const CHAPTER_REGISTER = RegisterOf("CHAPTERS", CHAPTER_ENTRIES);
	const MANY_REGISTER = RegisterOf("CHAPTERS", LEADER_MANY);
	const FACTS = [
		{
			key: "EFFECTIVE:",
			value: "2026-11-18"
		},
		{
			key: "VERSION:",
			value: "1.0"
		},
		{
			key: "APPLIES TO:",
			value: "THE SOFTWARE AND ITS DOCUMENTATION"
		},
		{
			key: "LICENSE:",
			value: "CC0 PUBLIC DOMAIN"
		}
	];
	const CLAUSES = Array.from({ length: 26 }, (_, Index) => ({
		number: String(Index + 1).padStart(2, "0"),
		label: `Clause ${Index + 1}: ${[
			"the software",
			"the warranty",
			"the mark",
			"attribution"
		][Index % 4]}`,
		href: `#spec-clause-${Index + 1}`
	}));
	const ClausesFor = (Mark) => CLAUSES.map((Clause, Position) => ({
		...Clause,
		href: `#spec-clause-${Position + 1}-${Mark}`
	}));
	const ClauseOneFor = (Mark) => [ClausesFor(Mark)[0]];
	const SkinClass = (Row) => {
		return `specimen-reading__stage specimen-reading__stage--${Row.width ?? "band"}`;
	};
	return renderTemplate`${maybeRenderHead($$result)}<div class="specimen-reading">
	${Groups$6.map((Group) => renderTemplate`<section class="specimen-reading__group">
			<p class="specimen-reading__group-head">
				<span class="specimen-reading__group-kicker">${Group.label}</span>
				<span class="specimen-reading__group-count">
					${InGroup$6(Group.key).length}
				</span>
			</p>

			<p class="specimen-reading__group-note">${Group.note}</p>

			<div class="specimen-reading__rows">
				${InGroup$6(Group.key).map((Entry) => renderTemplate`<article class="specimen-reading__row"${addAttribute(`reading-${Entry.mark}`, "id")}>
						<header class="specimen-reading__spec">
							<p class="specimen-reading__mark">
								<span class="specimen-reading__mark-hash" aria-hidden="true">
									#
								</span>
								${Entry.mark}
							</p>

							<h3 class="specimen-reading__state">${Entry.state_name}</h3>

							<p class="specimen-reading__part">${Entry.component}</p>

							<p class="specimen-reading__when">${Entry.when}</p>
						</header>

						<div${addAttribute(SkinClass(Entry), "class")}${addAttribute(Entry.width ?? "band", "data-skin")}>
							${Entry.kind === "article" ? renderTemplate`${renderComponent($$result, "DocArticle", $$DocArticle, {
		"kicker": "/Deep Dive",
		"title": Entry.variant === "longheading" ? "The runtime, its boundaries, and the parts of the platform it deliberately does not own" : "What the editor is",
		"standfirst": Entry.variant === "nosummary" ? void 0 : "One native application, with the editor's API on top and no bundled Chromium - the UI renders in the system WebView.",
		"strip": STRIP,
		"contents": TocFor(Entry.mark),
		"crumbs": CRUMBS,
		"source": "Source/Content/Doc/WhatItIs.md",
		"state": Entry.variant === "empty" ? "empty" : Entry.variant === "loading" ? "loading" : "rest",
		"empty": "This page's prose has not been set in this build: its source is in the documentation collection, and the setter has not run over it yet."
	}, { "default": ($$result) => renderTemplate`
									<h2${addAttribute(`spec-read-1-${Entry.mark}`, "id")}>What the editor is</h2>
									<p>${Prose}</p>
									<h2${addAttribute(`spec-read-2-${Entry.mark}`, "id")}>
										The runtime, and what it does not own
									</h2>
									<p>${ProseSecond}</p>
									<h2${addAttribute(`spec-read-3-${Entry.mark}`, "id")}>
										The extension host
									</h2>
									<p>${ProseThird}</p>
								` })}` : Entry.kind === "layout" ? renderTemplate`${renderComponent($$result, "DocLayout", $$DocLayout, {
		"sections": Entry.variant === "notree" ? SECTIONS_NONE : Entry.variant === "ninety" ? SECTIONS_MANY : Entry.variant === "onesection" ? SECTIONS_ONE : SECTIONS,
		"contents": Entry.variant === "ninety" ? TOC_MANY : Entry.variant === "onesection" ? TOC_ONE : TOC,
		"activeId": "runtime",
		"mobile": false,
		"id": `spec-read-layout-${Entry.mark}`
	}, { "default": ($$result) => renderTemplate`
									<p class="specimen-reading__prose">${Prose}</p>
									<p class="specimen-reading__prose">${ProseSecond}</p>
								` })}` : Entry.kind === "contents" ? renderTemplate`${renderComponent($$result, "DocContents", $$DocContents, {
		"toc": Entry.variant === "one" ? TOC_ONE : Entry.variant === "many" ? TOC_MANY : Entry.variant === "long" ? TOC_LONG : TOC,
		"variant": Entry.variant === "disclosure" ? "disclosure" : "rail",
		"collapsible": Entry.variant === "fold",
		"dense": Entry.dense
	})}` : Entry.kind === "contentslist" ? renderTemplate`${renderComponent($$result, "DocContentsList", $$DocContentsList, { "items": Entry.variant === "many" ? TOC_MANY.Items : TOC.Items })}` : Entry.kind === "layer" ? renderTemplate`${renderComponent($$result, "DocLayer", $$DocLayer, {
		"label": "LAYER:",
		"heading": "Deep Dive",
		"unit": "PAGES",
		"unitOne": "PAGE",
		"entries": Entry.variant === "one" ? [{
			Id: "solo",
			Label: "The Only Page Of This Layer",
			Href: "/Doc/solo"
		}] : Entry.variant === "long" ? [{
			Id: "long",
			Label: "The Runtime, Its Boundaries, And The Parts Of The Platform It Does Not Own",
			Href: "/Doc/long"
		}, {
			Id: "runtime",
			Label: "The Runtime",
			Href: "/Doc/runtime"
		}] : [
			{
				Id: "land",
				Label: "Land",
				Href: "/Doc/land"
			},
			{
				Id: "mountain",
				Label: "Mountain",
				Href: "/Doc/mountain"
			},
			{
				Id: "cocoon",
				Label: "Cocoon",
				Href: "/Doc/cocoon"
			},
			{
				Id: "wind",
				Label: "Wind",
				Href: "/Doc/wind"
			},
			{
				Id: "sky",
				Label: "Sky",
				Href: "/Doc/sky"
			},
			{
				Id: "air",
				Label: "Air",
				Href: "/Doc/air"
			},
			{
				Id: "echo",
				Label: "Echo",
				Href: "/Doc/echo"
			},
			{
				Id: "grove",
				Label: "Grove",
				Href: "/Doc/grove"
			},
			{
				Id: "pipeline",
				Label: "The Build Pipeline",
				Href: "/Doc/pipeline"
			},
			{
				Id: "compat",
				Label: "The Compatibility Surface",
				Href: "/Doc/compat"
			},
			{
				Id: "footprint",
				Label: "The Filesystem Footprint",
				Href: "/Doc/footprint"
			},
			{
				Id: "back-matter",
				Label: "The Back Matter",
				Href: "/Doc/back-matter"
			},
			{
				Id: "verify",
				Label: "How To Verify A Claim",
				Href: "/Doc/verify"
			},
			{
				Id: "unbuilt",
				Label: "What Is Not Built Yet",
				Href: "/Doc/unbuilt"
			},
			{
				Id: "glossary",
				Label: "The Glossary",
				Href: "/Doc/glossary"
			}
		],
		"activeId": "land",
		"list": Entry.variant !== "one",
		"indexHref": "/Doc#deep-dive"
	})}` : Entry.kind === "index" ? renderTemplate`${renderComponent($$result, "DocIndex", $$DocIndex, { "section": {
		...Entry.variant === "absent" ? CHAPTER_ABSENT : Entry.variant === "many" ? CHAPTER_MANY : CHAPTER,
		Id: `${Entry.variant ?? "chapter"}-${Entry.mark}`
	} })}` : Entry.kind === "card" ? renderTemplate`<ul class="specimen-reading__cards">
									${renderComponent($$result, "DocCard", $$DocCard, {
		"card": Entry.variant === "absent" ? {
			Id: "runtime",
			Label: "The runtime",
			Href: "/Doc/runtime"
		} : Entry.variant === "feature" ? {
			Id: "start",
			Label: "Where to Start",
			Note: "Three pages: what the editor is, how it is built, and how to check the claim.",
			Href: "/Doc#start"
		} : CARDS[0],
		"level": Entry.variant === "feature" ? 2 : 3
	})}
								</ul>` : Entry.kind === "appendix" ? renderTemplate`${renderComponent($$result, "DocAppendix", $$DocAppendix, {
		"appendix": {
			...Entry.variant === "stripabsent" ? STRIP_ABSENT : Entry.variant === "backend" ? BACKEND : Entry.variant === "deployments" ? DEPLOYMENTS : ARCHITECTURE,
			Id: `${Entry.variant ?? "architecture"}-${Entry.mark}`
		},
		"state": Entry.variant === "empty" ? "empty" : "rest",
		"empty": "The destinations this panel lists have not been read in this build, so the panel states what would be here rather than printing an empty body."
	})}` : Entry.kind === "rust" ? renderTemplate`${renderComponent($$result, "RustViewer", $$RustViewer, {
		"crates": Entry.variant === "empty" ? [] : Entry.variant === "one" ? CRATE_ONE : Entry.variant === "many" ? CRATES_MANY : CRATES,
		"label": "Rust crate group",
		"title": "Rust API Documentation",
		"id": `Specimen-${Entry.mark}`
	})}` : Entry.kind === "foot" ? renderTemplate`${renderComponent($$result, "BandFoot", $$BandFoot, {
		"index": "03",
		"part": "/DEEP DIVE",
		"see": Entry.variant === "noxref" ? void 0 : Entry.variant === "loading" ? [] : REFERENCES,
		"seeState": Entry.variant === "loading" ? "loading" : "rest",
		"figure": {
			value: "26",
			unit: "CLAUSES"
		},
		"asOf": "2026-11-18",
		"source": "Source/Content/Index/Chapters.ts",
		"surface": Entry.variant === "card" ? "card" : "band"
	})}` : Entry.kind === "folio" ? renderTemplate`${renderComponent($$result, "Folio", $$Folio, {
		"index": "03",
		"part": Entry.variant === "part" ? "/DOC/DEEP-DIVE-FILESYSTEM-FOOTPRINT-USER-DOTFILE" : "/LEGAL",
		"figure": {
			value: "26",
			unit: "CLAUSES"
		},
		"asOf": "2026-11-18",
		"source": Entry.variant === "source" || Entry.variant === "part" ? "Source/Content/Doc/DeepDive/FilesystemFootprint/UserDotfile.md" : Entry.variant === "partial" ? void 0 : "Source/Content/Index/Chapters.ts"
	})}` : Entry.kind === "see" ? renderTemplate`${renderComponent($$result, "See", $$See, {
		"items": Entry.variant === "bare" ? BARE : REFERENCES,
		"state": Entry.variant === "loading" ? "loading" : "rest"
	})}` : Entry.kind === "reading" ? renderTemplate`${renderComponent($$result, "ReadingDocument", $$ReadingDocument, {
		"kicker": "/LEGAL",
		"heading": "Terms of Use",
		"standfirst": Entry.variant === "nosummary" ? void 0 : "The terms the software is offered under, and what they do and do not promise.",
		"rows": FACTS,
		"index": Entry.variant === "empty" ? ClauseOneFor(Entry.mark) : Entry.variant === "loading" ? ClauseOneFor(Entry.mark) : Entry.variant === "stack" ? ClausesFor(Entry.mark).slice(0, 6) : ClausesFor(Entry.mark),
		"indexLabel": "Clauses",
		"layout": Entry.variant === "rail" ? "rail" : "stack",
		"ledgerSurface": "standard",
		"ledgerColumns": 2,
		"bodyClass": "LegalCard",
		"state": Entry.variant === "empty" ? "empty" : Entry.variant === "loading" ? "loading" : "rest"
	}, { "default": ($$result) => renderTemplate`
									<h2${addAttribute(`spec-clause-1-${Entry.mark}`, "id")}>
										§01 The software is offered as it is
									</h2>
									<p>${Prose}</p>
									<h2${addAttribute(`spec-clause-2-${Entry.mark}`, "id")}>
										§02 No warranty is given or implied
									</h2>
									<p>${ProseSecond}</p>
									<h2${addAttribute(`spec-clause-3-${Entry.mark}`, "id")}>
										§03 The mark covers the tree
									</h2>
									<p>${ProseThird}</p>
								` })}` : Entry.kind === "leader" ? renderTemplate`${renderComponent($$result, "Leader", $$Leader, {
		"items": Entry.variant === "one" ? LEADER_ONE : Entry.variant === "many" ? LEADER_MANY : Entry.variant === "unavailable" ? LEADER_UNAVAILABLE : Entry.variant === "empty" ? [] : Entry.variant === "loading" ? CHAPTER_ENTRIES : CHAPTER_ENTRIES,
		"register": Entry.variant === "many" ? MANY_REGISTER : Entry.variant === "empty" ? RegisterOf("CHAPTERS", []) : CHAPTER_REGISTER,
		"columns": Entry.variant === "many" ? 2 : 1,
		"state": Entry.variant === "empty" ? "empty" : Entry.variant === "loading" ? "loading" : "rest",
		"empty": "No chapter is filed for this set: the index is generated from the collection, and the collection has not been read.",
		"limit": Entry.variant === "many" ? 6 : void 0,
		"more": Entry.variant === "many" ? {
			label: "READ THE INDEX",
			href: "/Contents"
		} : void 0
	})}` : null}
						</div>
					</article>`)}
			</div>
		</section>`)}
</div>`;
}, "/Source/Component/Specimen/SpecimenReading.astro", void 0);
// Source/Component/Specimen/SpecimenReadingMatrix.astro
var $$SpecimenReadingMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$6.flatMap((Row) => Columns$6.filter((Column) => MatrixCell$6(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$6(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$6[Index].group !== Columns$6[Index - 1].group;
	const Figures = MatrixRegister$6();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="reading-matrix-sheet" id="reading-matrix">
	<div class="reading-matrix-sheet__scroll">
		<table class="reading-matrix-sheet__table">
			<thead>
				<tr class="reading-matrix-sheet__head-row">
					<th class="reading-matrix-sheet__corner" scope="col">
						<span class="reading-matrix-sheet__corner-label">
							COMPONENT
						</span>
						<span class="reading-matrix-sheet__corner-ask">
							${Columns$6.length} CONDITIONS
						</span>
					</th>

					${Columns$6.map((Column, Index) => renderTemplate`<th${addAttribute(["reading-matrix-sheet__head", OpensGroup(Index) && "reading-matrix-sheet__head--group"], "class:list")} scope="col">
							<span class="reading-matrix-sheet__head-label">
								${Column.label}
							</span>
							<span class="reading-matrix-sheet__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$6.map((Row) => renderTemplate`<tr class="reading-matrix-sheet__row">
						<th class="reading-matrix-sheet__name" scope="row">
							<span class="reading-matrix-sheet__name-text">
								${Row.name}
							</span>
							<span class="reading-matrix-sheet__name-file">
								${Row.file}
							</span>
							<span class="reading-matrix-sheet__name-count">
								${BuiltOf$6(Row)} / ${Columns$6.length}
							</span>
						</th>

						${Columns$6.map((Column, Index) => {
		const Cell = MatrixCell$6(Row, Column);
		return renderTemplate`<td${addAttribute(["reading-matrix-sheet__cell", OpensGroup(Index) && "reading-matrix-sheet__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="reading-matrix-sheet__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="reading-matrix-sheet__na">
											N/A
											<span class="reading-matrix-sheet__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="reading-matrix-sheet__notes">
		<p class="reading-matrix-sheet__notes-head">
			<span class="reading-matrix-sheet__notes-label">NOTES:</span>
			<span class="reading-matrix-sheet__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="reading-matrix-sheet__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="reading-matrix-sheet__note"${addAttribute(`reading-note-${Note.mark}`, "id")}>
					<span class="reading-matrix-sheet__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="reading-matrix-sheet__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="reading-matrix-sheet__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="reading-matrix-sheet__caption">
		<span class="reading-matrix-sheet__caption-key">READ:</span>
		<span class="reading-matrix-sheet__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount$6} of ${CellCount$6} cells are built; ${ReasonCount$6} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the CONTENTS row and "built" on the
			ARTICLE row are not the same construction.
		</span>
		<span class="reading-matrix-sheet__caption-source">
			<span class="reading-matrix-sheet__caption-key">SOURCE:</span>
			<span class="reading-matrix-sheet__caption-value reading-matrix-sheet__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/READING.TS
			</span>
		</span>
	</figcaption>

	<div class="reading-matrix-sheet__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="reading-matrix-sheet__improvements">
		<p class="reading-matrix-sheet__notes-head">
			<span class="reading-matrix-sheet__notes-label">
				IMPROVEMENTS:
			</span>
			<span class="reading-matrix-sheet__notes-count">
				${Improvements$3.length} BEHAVIOURS THE MATRIX REVEALED
			</span>
		</p>

		${Improvements$3.map((Improvement) => renderTemplate`<article class="reading-matrix-sheet__improvement">
				<header class="reading-matrix-sheet__improvement-head">
					<span class="reading-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="reading-matrix-sheet__improvement-name">
						${Improvement.component}
					</span>
					<span class="reading-matrix-sheet__improvement-rule" aria-hidden="true">
						/
					</span>
					<span class="reading-matrix-sheet__improvement-from">
						${Improvement.from}
					</span>
				</header>

				<p class="reading-matrix-sheet__improvement-found">
					<span class="reading-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Improvement.found}
				</p>

				<p class="reading-matrix-sheet__improvement-built">
					<span class="reading-matrix-sheet__improvement-key">
						BUILT:
					</span>${" "}
					${Improvement.built}
				</p>
			</article>`)}
	</div>

	
	<div class="reading-matrix-sheet__observations">
		<p class="reading-matrix-sheet__notes-head">
			<span class="reading-matrix-sheet__notes-label">OBSERVED:</span>
			<span class="reading-matrix-sheet__notes-count">
				${Observations$3.length} THINGS THIS CARD DID NOT FIX
			</span>
		</p>

		${Observations$3.map((Observation) => renderTemplate`<article class="reading-matrix-sheet__observation">
				<header class="reading-matrix-sheet__observation-head">
					<span class="reading-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="reading-matrix-sheet__improvement-name">
						${Observation.component}
					</span>
				</header>

				<p class="reading-matrix-sheet__improvement-found">
					<span class="reading-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Observation.found}
				</p>

				<p class="reading-matrix-sheet__improvement-built">
					<span class="reading-matrix-sheet__improvement-key">
						OWNER:
					</span>${" "}
					${Observation.owner}
				</p>
			</article>`)}
	</div>

	
	<div class="reading-matrix-sheet__columns">
		<p class="reading-matrix-sheet__notes-head">
			<span class="reading-matrix-sheet__notes-label">
				BY CONDITION:
			</span>
			<span class="reading-matrix-sheet__notes-count">
				HOW MANY OF THE ${Rows$6.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="reading-matrix-sheet__column-list">
			${Columns$6.map((Column) => renderTemplate`<li class="reading-matrix-sheet__column"${addAttribute(BuiltIn$4(Column) === Rows$6.length ? "built" : "partial", "data-disposition")}>
					<span class="reading-matrix-sheet__column-label">
						${Column.label}
					</span>
					<span class="reading-matrix-sheet__column-count">
						${BuiltIn$4(Column)} / ${Rows$6.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenReadingMatrix.astro", void 0);
// Source/Component/Contact/ContactBreadcrumb.astro
createAstro("https://editor.land");
var $$ContactBreadcrumb = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ContactBreadcrumb;
	const { trail, class: Class } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Trail", $$Trail, {
		"trail": TrailOf(trail),
		...Class ? { class: Class } : {}
	})}`;
}, "/Source/Component/Contact/ContactBreadcrumb.astro", void 0);
// Source/Component/Specimen/SpecimenSmall.astro
var $$SpecimenSmall = createComponent(($$result, $$props, $$slots) => {
	const SIGN_IN = {
		kicker: "/SIGN IN",
		heading: "Sign in",
		sentence: "Sign in to your Land workspace.",
		action: {
			label: "Create an account",
			href: "/Account/SignUp"
		}
	};
	const RESET = {
		kicker: "/RESET PASSWORD",
		heading: "Set a new password",
		sentence: "Enter your new password below.",
		action: {
			label: "Back to sign in",
			href: "/Account/SignIn"
		}
	};
	const VERIFY = {
		kicker: "/VERIFY",
		heading: "Verify your email",
		sentence: "Email verification protects the account and the workspace it can reach.",
		action: {
			label: "Back to sign in",
			href: "/Account/SignIn"
		}
	};
	const Loading = [Row$1("STATUS", "LOADING")];
	const Interrupted = [Row$1("STATUS", "INTERRUPTED")];
	const Unavailable = [Row$1("STATUS", "UNAVAILABLE")];
	const Declares = [
		{
			key: "ROUTE",
			value: "/ACCOUNT/RESETPASSWORD"
		},
		{
			key: "SOURCE",
			value: "AUTH0"
		},
		{
			key: "BUILT",
			value: "2026-11-19"
		}
	];
	const CLAUSES = [
		{
			number: "01",
			label: "The software is offered as it is",
			href: "#spec-clause-1"
		},
		{
			number: "02",
			label: "No warranty is given or implied",
			href: "#spec-clause-2"
		},
		{
			number: "03",
			label: "The mark covers the tree",
			href: "#spec-clause-3"
		},
		{
			number: "04",
			label: "Attribution is not required",
			href: "#spec-clause-4"
		},
		{
			number: "05",
			label: "The licence is perpetual",
			href: "#spec-clause-5"
		},
		{
			number: "06",
			label: "Patents are not granted",
			href: "#spec-clause-6"
		},
		{
			number: "07",
			label: "Fee changes",
			href: "#spec-clause-7"
		},
		{
			number: "08",
			label: "Governing law",
			href: "#spec-clause-8"
		}
	];
	const CLAUSES_PARTIAL = [
		CLAUSES[0],
		{
			number: "",
			label: "",
			href: "#spec-clause-2"
		},
		CLAUSES[2]
	];
	const CLAUSES_MANY = Array.from({ length: 26 }, (_, Index) => ({
		number: String(Index + 1).padStart(2, "0"),
		label: `Clause ${Index + 1}: ${[
			"the software",
			"the warranty",
			"the mark",
			"attribution"
		][Index % 4]}`,
		href: `#spec-clause-${Index + 1}`
	}));
	const REACH = {
		code: "REACH",
		article: "GDPR Art. 15 + 20",
		route: "/CONTACT",
		window: 30
	};
	const HUB = {
		code: "INDEX",
		route: "/INDEX",
		count: 14
	};
	const RIGHTS_ONE = {
		...Rights,
		cards: Rights.cards.slice(0, 1)
	};
	const SUPPORT_ONE = {
		...Support,
		cards: Support.cards.slice(0, 1)
	};
	const CLAUSE_ONE = CLAUSES.slice(0, 1);
	const BOARD_ONE = [Board[0]];
	const BOARD_COLUMN_EMPTY = [{
		...Board[2],
		rows: []
	}];
	const RUN = Lexicon[0];
	const RUN_ONE = {
		key: "one",
		label: "/THE SINGLE WORD",
		note: "One word, filed under one letter: the run exists so the head's count and the strip's threshold can both be read.",
		empty: "No word is filed.",
		terms: [{
			term: "LAND",
			definition: "The editor itself: one native application, with the extension host and the workspace inside it.",
			source: "Source/Content/More/Glossary.ts"
		}]
	};
	const RUN_EMPTY = {
		key: "empty",
		label: "/THE EMPTY RUN",
		note: "A run the glossary has not been written for.",
		empty: "No word is filed in this run: the glossary's data has a run and no term, so the run states the absence rather than closing.",
		terms: []
	};
	const RUN_MANY = {
		key: "many",
		label: "/THE LONG RUN",
		note: "Ninety words, filed under as many letters as they use.",
		empty: "No word is filed.",
		terms: Array.from({ length: 90 }, (_, Index) => ({
			term: `TERM ${String(Index + 1).padStart(2, "0")}`,
			definition: "One word of the long run, defined in a sentence so the letter groups and the strip can be read at their real length.",
			source: "Source/Content/More/Glossary.ts"
		}))
	};
	const TERM = RUN.terms[0];
	const TERM_PARTIAL = {
		term: "CHROMIUM",
		expansion: "the runtime this editor does not embed",
		definition: "A browser engine the editor does not ship. The word is retired here, and this entry is the one the tree does not cite."
	};
	const SkinClass = (Entry) => {
		return `specimen-small__stage specimen-small__stage--${Entry.width ?? "band"}`;
	};
	return renderTemplate`${maybeRenderHead($$result)}<div class="specimen-small">
	${Groups$7.map((Group) => renderTemplate`<section class="specimen-small__group">
			<p class="specimen-small__group-head">
				<span class="specimen-small__group-kicker">${Group.label}</span>
				<span class="specimen-small__group-count">
					${InGroup$7(Group.key).length}
				</span>
			</p>

			<p class="specimen-small__group-note">${Group.note}</p>

			<div class="specimen-small__rows">
				${InGroup$7(Group.key).map((Entry) => renderTemplate`<article class="specimen-small__row"${addAttribute(`small-${Entry.mark}`, "id")}>
						<header class="specimen-small__spec">
							<p class="specimen-small__mark">
								<span class="specimen-small__mark-hash" aria-hidden="true">
									#
								</span>
								${Entry.mark}
							</p>

							<h3 class="specimen-small__state">${Entry.state_name}</h3>

							<p class="specimen-small__part">${Entry.component}</p>

							<p class="specimen-small__when">${Entry.when}</p>
						</header>

						<div${addAttribute(SkinClass(Entry), "class")}${addAttribute(Entry.width ?? "band", "data-skin")}>
							${Entry.kind === "authshell" ? renderTemplate`${renderComponent($$result, "AuthShell", $$AuthShell, {
		"Label": Entry.variant === "denied" ? "Verify your email" : "Sign in",
		"Frame": Entry.variant === "expired" ? RESET : Entry.variant === "denied" ? VERIFY : Entry.variant === "frameless" ? void 0 : SIGN_IN,
		"States": Entry.variant === "signingin" ? Loading : Entry.variant === "expired" || Entry.variant === "frameless" ? Interrupted : Entry.variant === "denied" ? Unavailable : [],
		"Declarations": Entry.variant === "expired" || Entry.variant === "frameless" ? Declares : [],
		"Align": Entry.variant === "signingin" ? "center" : "start"
	}, { "default": ($$result) => renderTemplate`${Entry.variant === "signingin" ? renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: LOADING",
		"Title": "Reading the reset token",
		"Sentence": "The token in the address is being checked against the provider. The form opens when it answers.",
		"Glyph": "loading"
	})}` : Entry.variant === "expired" ? renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: INTERRUPTED",
		"Title": "The link has closed",
		"Sentence": "A reset link works once and closes after one hour. This one was already used, or its hour has passed.",
		"Glyph": "alert",
		"Role": "alert",
		"Facts": [
			{
				key: "WINDOW:",
				value: "1 HOUR, ONCE"
			},
			{
				key: "ROUTE:",
				value: "/ACCOUNT/RESETPASSWORD",
				code: true
			},
			{
				key: "RETRY:",
				value: "/ACCOUNT/FORGOTPASSWORD",
				code: true
			}
		],
		"Action": {
			label: "SEND A NEW LINK",
			href: "/Account/ForgotPassword"
		}
	})}` : Entry.variant === "denied" ? renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: UNAVAILABLE",
		"Title": "This page is not open to you",
		"Sentence": "Verification is the step that turns an address into an account. The address this browser is signed in with is not the one the link was issued to.",
		"Glyph": "mail",
		"Facts": [{
			key: "SURFACE:",
			value: "EMAIL VERIFICATION"
		}, {
			key: "NEXT:",
			value: "/ACCOUNT/SIGNIN",
			code: true
		}],
		"Action": {
			label: "SIGN IN",
			href: "/Account/SignIn"
		}
	})}` : Entry.variant === "frameless" ? renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: INTERRUPTED",
		"Title": "The callback returned nothing",
		"Sentence": "The provider sent the browser back without a code or a token, so there is no exchange to run. The state register above is the page's only statement.",
		"Glyph": "alert",
		"Role": "alert",
		"Action": {
			label: "BACK TO SIGN IN",
			href: "/Account/SignIn"
		}
	})}` : renderTemplate`<div class="specimen-small__fields">
											<p class="specimen-small__field">
												<span class="specimen-small__label">EMAIL ADDRESS:</span>
												<span class="specimen-small__value">reader@editor.land</span>
											</p>
											<p class="specimen-small__field">
												<span class="specimen-small__label">PASSWORD:</span>
												<span class="specimen-small__value">••••••••••••</span>
											</p>
											<span class="specimen-small__button">SIGN IN&nbsp;→</span>
											<p class="specimen-small__hint">
												The form is the route's island; the plate prints the
												frame's composition, not a browser.
											</p>
										</div>`}` })}` : Entry.kind === "authreport" ? Entry.variant === "verified" ? renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: VERIFIED",
		"Title": "Email verified",
		"Sentence": "The address on the account is verified. Signing in is the last step before the workspace opens.",
		"Glyph": "check",
		"Action": {
			label: "BACK TO LAND",
			href: "/"
		}
	})}` : Entry.variant === "loading" ? renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: LOADING",
		"Title": "Sending a new link",
		"Sentence": "The provider is writing a new link to the address on the account. The old one is already closed.",
		"Glyph": "loading"
	})}` : Entry.variant === "long" ? renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: INTERRUPTED",
		"Title": "The provider refused the exchange",
		"Sentence": "The identity provider returned an error instead of a session, and the error names a condition this route does not map: the state parameter it received does not match the one it issued, which happens when a second tab completes the same sign-in first.",
		"Glyph": "alert",
		"Role": "alert",
		"Facts": [{
			key: "CAUSE:",
			value: "the state parameter did not match the one this browser issued"
		}, {
			key: "EXCHANGE:",
			value: "/OAUTH/SUCCESS?ERROR=INVALID_STATE",
			code: true
		}],
		"Action": {
			label: "TRY AGAIN",
			href: "/Account/SignIn"
		}
	})}` : renderTemplate`${renderComponent($$result, "AuthReport", AuthReport, {
		"State": "STATUS: INTERRUPTED",
		"Title": "Verification interrupted",
		"Sentence": "The link carried no token the provider recognises, or the token's window has closed. A new link is the only way forward.",
		"Glyph": "alert",
		"Role": "alert",
		"Facts": [
			{
				key: "WINDOW:",
				value: "24 HOURS, ONCE"
			},
			{
				key: "CAUSE:",
				value: "TOKEN NOT RECOGNISED"
			},
			{
				key: "NEXT:",
				value: "/VERIFY",
				code: true
			}
		],
		"Action": {
			label: "SEND A NEW LINK",
			href: "/Verify"
		}
	})}` : Entry.kind === "privacy" ? renderTemplate`${renderComponent($$result, "PrivacyRequests", $$PrivacyRequests, {
		"rights": Entry.variant === "empty" ? {
			...Rights,
			cards: []
		} : Entry.variant === "one" ? RIGHTS_ONE : Rights,
		"support": Entry.variant === "empty" ? {
			...Support,
			cards: []
		} : Entry.variant === "one" ? SUPPORT_ONE : Support,
		"state": Entry.variant === "denied" ? "denied" : "rest"
	})}` : Entry.kind === "clause" ? Entry.variant === "document" ? renderTemplate`<div class="specimen-small__document">
										${CLAUSES.map((Clause) => renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`
												${renderComponent($$result, "TrustClause", $$TrustClause, {
		"number": Clause.number,
		"id": Clause.href.slice(1)
	}, { "default": ($$result) => renderTemplate`${Clause.label}` })}
												<p class="specimen-small__prose">
													One clause of the document, at the clause
													role: the number is the anchor, the name
													is the heading's words, and the paragraph
													is the document's own.
												</p>
											` })}`)}
									</div>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`
										${renderComponent($$result, "TrustClause", $$TrustClause, {
		"number": Entry.variant === "long" ? "07A" : "07",
		"id": `spec-fee-${Entry.mark}`,
		"state": Entry.variant === "missing" ? "missing" : "rest",
		"missing": "The Terms' index files a clause on fee changes and the text this build carries ends at §06. The number is still the document's, so a citation to §07 lands here rather than on the next clause."
	}, { "default": ($$result) => renderTemplate`${Entry.variant === "long" ? "Fee Changes, And The Notice A Change Requires Before It Takes Effect" : "Fee Changes"}` })}
										${Entry.variant === "missing" ? null : renderTemplate`<p class="specimen-small__prose">
												The software is offered without a fee. A future
												edition may charge for a hosted service, and
												this clause is where that change would be
												stated - with the notice it requires.
											</p>`}
									` })}` : Entry.kind === "contents" ? renderTemplate`${renderComponent($$result, "TrustContents", $$TrustContents, {
		"items": Entry.variant === "empty" ? [] : Entry.variant === "many" ? CLAUSES_MANY : CLAUSES,
		"label": "Clauses",
		"variant": Entry.variant === "disclosure" ? "disclosure" : "rail",
		"empty": "The document's index holds no clause: the text has not been set in this build, and the count above is the index's own zero rather than a list that failed to render."
	})}` : Entry.kind === "contentslist" ? renderTemplate`${renderComponent($$result, "TrustContentsList", $$TrustContentsList, {
		"items": Entry.variant === "missing" ? CLAUSES_PARTIAL : Entry.variant === "one" ? CLAUSE_ONE : Entry.variant === "many" ? CLAUSES_MANY : CLAUSES,
		"empty": "The list holds no clause."
	})}` : Entry.kind === "contactworkspace" ? renderTemplate`${renderComponent($$result, "ContactWorkspace", $$ContactWorkspace, {
		"code": Entry.variant === "partial" ? "SCOUT" : "REACH",
		"state": Entry.variant === "interrupted" ? "interrupted" : "rest",
		"layout": Entry.layout
	}, { "form": ($$result) => renderTemplate`<div class="specimen-small__form">
										<p class="specimen-small__form-title">
											${Entry.variant === "partial" ? "Technical Support" : "Data Access & Export"}
										</p>
										<p class="specimen-small__form-sentence">
											The form is the route's island and the plate does not
											hydrate it: the composition, the record column and the
											split are what this row prints.
										</p>
										<p class="specimen-small__field">
											<span class="specimen-small__label">PAIR REFERENCE:</span>
											<span class="specimen-small__value">
												REACH-2026-11-19-014
											</span>
										</p>
										<span class="specimen-small__button">GENERATE THE REQUEST&nbsp;→</span>
									</div>` })}` : Entry.kind === "contacthead" ? renderTemplate`${renderComponent($$result, "ContactHead", $$ContactHead, {
		"trail": Entry.variant === "hub" ? [{
			label: "/HOME",
			href: "/"
		}, { label: "/CONTACT" }] : [
			{
				label: "/HOME",
				href: "/"
			},
			{
				label: "/CONTACT",
				href: "/Contact"
			},
			{ label: "/DATA ACCESS & EXPORT" }
		],
		"record": Entry.variant === "hub" ? HUB : REACH,
		"heading": Entry.variant === "hub" ? "Contact" : void 0,
		"standfirst": Entry.variant === "hub" ? `${ContactDesk.Routes} routes, one desk: each form files one request, with its income code in the subject line.` : void 0,
		"opening": Entry.variant === "hub" ? "page" : "trail",
		"state": Entry.variant === "empty" ? "empty" : "rest",
		"empty": "The form this route files has not been mounted in this build, so the instrument the page exists for is not here. The record above is the route's own and is unchanged."
	})}` : Entry.kind === "breadcrumb" ? renderTemplate`${renderComponent($$result, "ContactBreadcrumb", $$ContactBreadcrumb, { "trail": [
		{
			label: "Home",
			href: "/"
		},
		{
			label: "Contact",
			href: "/Contact"
		},
		{ label: "Data Access & Export" }
	] })}` : Entry.kind === "board" ? renderTemplate`${renderComponent($$result, "StatusBoard", $$StatusBoard, {
		"columns": Entry.variant === "one" ? BOARD_ONE : Entry.variant === "columnempty" ? BOARD_COLUMN_EMPTY : Entry.variant === "empty" ? [] : Board,
		"caption": "SOURCE: SOURCE/CONTENT/MORE/STATUS.TS",
		"empty": "No record is filed for this build. The board's four columns are read from the record registry, and the registry answered with none - so the board states the absence rather than printing four empty shelves."
	})}` : Entry.kind === "lexicon" ? renderTemplate`${renderComponent($$result, "Lexicon", $$Lexicon, {
		"run": Entry.variant === "one" ? RUN_ONE : Entry.variant === "empty" ? RUN_EMPTY : Entry.variant === "many" ? RUN_MANY : RUN,
		"index": Entry.variant === "one" ? "RUN_04" : "RUN_01",
		"unit": "WORDS"
	})}` : Entry.kind === "entry" ? renderTemplate`${renderComponent($$result, "LexiconEntry", $$LexiconEntry, {
		"term": Entry.variant === "partial" ? TERM_PARTIAL : TERM,
		"run": Entry.variant === "partial" ? "retired" : RUN.key
	})}` : Entry.kind === "quiethead" ? renderTemplate`${renderComponent($$result, "QuietHead", $$QuietHead, {
		"index": "LEXICON_01",
		"label": "/THE DOCUMENT'S OWN WORDS",
		"title": "The words this document uses",
		"proposition": "Sixteen named parts, twenty nouns the grammar gives a job, and five words the site used and does not any more. Every definition cites the file it came from.",
		"rows": Entry.variant === "empty" ? [] : Facts$1,
		"empty": "The facts that scope this document have not been read in this build, so the strip states the absence instead of printing an empty frame."
	})}` : Entry.kind === "onward" ? renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
		"rows": Entry.variant === "empty" ? [] : NotFoundOnward,
		"copy": NotFoundOnwardCopy,
		"current": Entry.variant === "current" ? "/Status" : void 0
	})}` : renderTemplate`${renderComponent($$result, "SurfaceAbsent", $$SurfaceAbsent, {
		"status": "UNAVAILABLE",
		"wouldBe": "The Contact page chrome and the request route shell, each with its trail, its record head and its body.",
		"whyNot": Entry.when,
		"next": {
			label: "READ THE WORKSPACE",
			href: "#small-SMALL_21"
		},
		"note": "SOURCE: SOURCE/COMPONENT/CONTACT/CONTACTPAGE.ASTRO"
	})}`}
						</div>
					</article>`)}
			</div>
		</section>`)}
</div>`;
}, "/Source/Component/Specimen/SpecimenSmall.astro", void 0);
// Source/Component/Specimen/SpecimenSmallMatrix.astro
var $$SpecimenSmallMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$7.flatMap((Row) => Columns$7.filter((Column) => MatrixCell$7(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$7(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$7[Index].group !== Columns$7[Index - 1].group;
	const Figures = MatrixRegister$7();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="small-matrix-sheet" id="small-matrix">
	<div class="small-matrix-sheet__scroll">
		<table class="small-matrix-sheet__table">
			<thead>
				<tr class="small-matrix-sheet__head-row">
					<th class="small-matrix-sheet__corner" scope="col">
						<span class="small-matrix-sheet__corner-label">
							COMPONENT
						</span>
						<span class="small-matrix-sheet__corner-ask">
							${Columns$7.length} CONDITIONS
						</span>
					</th>

					${Columns$7.map((Column, Index) => renderTemplate`<th${addAttribute(["small-matrix-sheet__head", OpensGroup(Index) && "small-matrix-sheet__head--group"], "class:list")} scope="col">
							<span class="small-matrix-sheet__head-label">
								${Column.label}
							</span>
							<span class="small-matrix-sheet__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$7.map((Row) => renderTemplate`<tr class="small-matrix-sheet__row">
						<th class="small-matrix-sheet__name" scope="row">
							<span class="small-matrix-sheet__name-text">
								${Row.name}
							</span>
							<span class="small-matrix-sheet__name-file">
								${Row.file}
							</span>
							<span class="small-matrix-sheet__name-count">
								${BuiltOf$7(Row)} / ${Columns$7.length}
							</span>
						</th>

						${Columns$7.map((Column, Index) => {
		const Cell = MatrixCell$7(Row, Column);
		return renderTemplate`<td${addAttribute(["small-matrix-sheet__cell", OpensGroup(Index) && "small-matrix-sheet__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="small-matrix-sheet__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="small-matrix-sheet__na">
											N/A
											<span class="small-matrix-sheet__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="small-matrix-sheet__notes">
		<p class="small-matrix-sheet__notes-head">
			<span class="small-matrix-sheet__notes-label">NOTES:</span>
			<span class="small-matrix-sheet__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="small-matrix-sheet__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="small-matrix-sheet__note"${addAttribute(`small-note-${Note.mark}`, "id")}>
					<span class="small-matrix-sheet__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="small-matrix-sheet__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="small-matrix-sheet__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="small-matrix-sheet__caption">
		<span class="small-matrix-sheet__caption-key">READ:</span>
		<span class="small-matrix-sheet__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount$7} of ${CellCount$7} cells are built; ${ReasonCount$7} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the \`EMPTY\` row and "built" on the
			\`SIGNED IN\` row are not the same construction.
		</span>
		<span class="small-matrix-sheet__caption-source">
			<span class="small-matrix-sheet__caption-key">SOURCE:</span>
			<span class="small-matrix-sheet__caption-value small-matrix-sheet__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/SMALL.TS
			</span>
		</span>
	</figcaption>

	<div class="small-matrix-sheet__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="small-matrix-sheet__improvements">
		<p class="small-matrix-sheet__notes-head">
			<span class="small-matrix-sheet__notes-label">
				IMPROVEMENTS:
			</span>
			<span class="small-matrix-sheet__notes-count">
				${Improvements$4.length} BEHAVIOURS THE MATRIX REVEALED
			</span>
		</p>

		${Improvements$4.map((Improvement) => renderTemplate`<article class="small-matrix-sheet__improvement">
				<header class="small-matrix-sheet__improvement-head">
					<span class="small-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="small-matrix-sheet__improvement-name">
						${Improvement.component}
					</span>
					<span class="small-matrix-sheet__improvement-rule" aria-hidden="true">
						/
					</span>
					<span class="small-matrix-sheet__improvement-from">
						${Improvement.from}
					</span>
				</header>

				<p class="small-matrix-sheet__improvement-found">
					<span class="small-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Improvement.found}
				</p>

				<p class="small-matrix-sheet__improvement-built">
					<span class="small-matrix-sheet__improvement-key">
						BUILT:
					</span>${" "}
					${Improvement.built}
				</p>
			</article>`)}
	</div>

	
	<div class="small-matrix-sheet__observations">
		<p class="small-matrix-sheet__notes-head">
			<span class="small-matrix-sheet__notes-label">OBSERVED:</span>
			<span class="small-matrix-sheet__notes-count">
				${Observations$4.length} THINGS THIS CARD DID NOT FIX
			</span>
		</p>

		${Observations$4.map((Observation) => renderTemplate`<article class="small-matrix-sheet__observation">
				<header class="small-matrix-sheet__observation-head">
					<span class="small-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="small-matrix-sheet__improvement-name">
						${Observation.component}
					</span>
				</header>

				<p class="small-matrix-sheet__improvement-found">
					<span class="small-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Observation.found}
				</p>

				<p class="small-matrix-sheet__improvement-built">
					<span class="small-matrix-sheet__improvement-key">
						OWNER:
					</span>${" "}
					${Observation.owner}
				</p>
			</article>`)}
	</div>

	
	<div class="small-matrix-sheet__columns">
		<p class="small-matrix-sheet__notes-head">
			<span class="small-matrix-sheet__notes-label">
				BY CONDITION:
			</span>
			<span class="small-matrix-sheet__notes-count">
				HOW MANY OF THE ${Rows$7.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="small-matrix-sheet__column-list">
			${Columns$7.map((Column) => renderTemplate`<li class="small-matrix-sheet__column"${addAttribute(BuiltIn$5(Column) === Rows$7.length ? "built" : "partial", "data-disposition")}>
					<span class="small-matrix-sheet__column-label">
						${Column.label}
					</span>
					<span class="small-matrix-sheet__column-count">
						${BuiltIn$5(Column)} / ${Rows$7.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenSmallMatrix.astro", void 0);
// Source/Component/Brand/FieldRecordMetadata.astro
createAstro("https://editor.land");
var $$FieldRecordMetadata = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FieldRecordMetadata;
	const { pairs, rows, className, class: Class } = Astro.props;
	const Items = pairs || rows || [];
	return renderTemplate`${maybeRenderHead($$result)}<dl${addAttribute([
		"space-y-1",
		className,
		Class
	], "class:list")} style="color:var(--CardForeground)">
	${Items.map((Pair) => renderTemplate`<div class="flex gap-2">
			<dt class="text-field-s font-mono uppercase tracking-wider opacity-70" style="color:var(--CardForeground)">
				${Key(Pair.label)}
			</dt>
			<dd class="text-field-s font-mono uppercase tracking-wider">
				${Pair.value}
			</dd>
		</div>`)}
</dl>`;
}, "/Source/Component/Brand/FieldRecordMetadata.astro", void 0);
// Source/Component/Brand/FieldRecord.astro
createAstro("https://editor.land");
var $$FieldRecord = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FieldRecord;
	const { record, className, class: Class } = Astro.props;
	const Index = record.Index.replace(/^#\s*/, "");
	const Status = record.Status.Value.toLowerCase();
	const Frame = [
		"h-full",
		className,
		Class
	].filter(Boolean).join(" ");
	return renderTemplate`${renderComponent($$result, "FieldRecordDataCard", $$FieldRecordDataCard, { "className": Frame }, { "default": ($$result) => renderTemplate`
	${maybeRenderHead($$result)}<div class="flex h-full flex-col justify-between">
		<div class="flex items-start justify-between">
			${renderComponent($$result, "FieldRecordIndex", $$FieldRecordIndex, { "index": Index })}
			${renderComponent($$result, "FieldRecordSeal", FieldRecordSeal, { "element": record.Seal })}
		</div>

		${record.Stamp?.length ? renderTemplate`<div class="mt-8">
				${record.Stamp.map((Line) => renderTemplate`<p class="text-field-l font-mono font-normal leading-[1.0] tracking-join text-card-foreground">
						${renderComponent($$result, "StampText", StampText, { "Line": Line })}
					</p>`)}
			</div>` : null}

		${record.Route?.length ? renderTemplate`<div class="mt-6">
				${record.Route.map((Line) => renderTemplate`<p class="text-field-s font-mono font-normal leading-[1.1]">
						${renderComponent($$result, "RouteText", RouteText, { "Line": Line })}
					</p>`)}
			</div>` : null}

		${record.Program?.length ? renderTemplate`<p class="text-field-s mt-6 font-mono uppercase tracking-rule text-card-foreground opacity-60">
				${record.Program.join(" ")}
			</p>` : null}

		<div class="my-8 flex-1" aria-hidden="true"></div>

		<div>
			<p class="text-field-l font-mono font-normal leading-[1.08] text-card-foreground">
				${record.Title}${renderComponent($$result, "Mark", $$Mark, { "kind": "colon" })}
			</p>

			${record.Relation ? renderTemplate`<p class="text-field-s mt-3 font-mono font-normal leading-[1.1] text-card-foreground opacity-70">
					${renderComponent($$result, "Mark", $$Mark, { "kind": "relation" })}${record.Relation}
				</p>` : null}
		</div>

		<div class="mt-6">
			${renderComponent($$result, "FieldRecordStatus", FieldRecordStatus, {
		"status": Status,
		"tone": record.Status.Tone
	})}
		</div>

		${record.Metadata?.length ? renderTemplate`<div class="mt-4">
				${renderComponent($$result, "FieldRecordMetadata", $$FieldRecordMetadata, { "rows": record.Metadata.map((Row) => ({
		label: Row.Label,
		value: Row.Value
	})) })}
			</div>` : null}

		${record.Action ? renderTemplate`<div class="mt-6">
				${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": record.Action.Label,
		"href": record.Action.Href
	})}
			</div>` : null}
	</div>
` })}`;
}, "/Source/Component/Brand/FieldRecord.astro", void 0);
// Source/Component/Brand/SpecimenLabel.tsx
/**
* SpecimenLabel - the element-series ledger artifact (Daylight Field Record).
*
* The distinct physical form for the element series: ink directly on the
* creme canvas (NO --Card white background - the canvas shows through),
* hairline rgba(7,7,7,0.08) rules between rows, dense left-aligned mono
* uppercase ledger type, and a small seal as the specimen anchor. The STATUS
* row takes no hue: the attested tone is a shape, never the accent - and the
* shape is now actually printed. `StatusText` used to print the value alone and
* leave the square to `FieldRecordStatus`, which this label does not compose,
* so a specimen's `STATUS: ACTIVE` rendered exactly like an ordinary fact. Both
* renderers read `MarkOf()` (`Surface/State.ts`) and the record's own tone is
* passed through, so the row carries the state's square at the record's step
* without the label growing a second status grammar.
*
* The field-record grammar is preserved (# INDEX, 〈STAMP〉, /ROUTE, PROGRAM,
* TITLE:, STATUS:, metadata rows) but stamps render at ledger scale
* (text-sm), never the hero-scale text-field-l, so they fit card-width
* specimens without overflowing or wrapping awkwardly.
*
* This is deliberately NOT the white FieldRecordDataCard box used by the
* hero / 404 / Portal hero / pricing / download sections.
*/
var SpecimenLabel = ({ record, className, sealSize = "s", showHeader = true, showTitle = true, action }) => {
	const Index = record.Index.replace(/^#\s*/, "");
	return /* @__PURE__ */ jsxs("div", {
		className: cn("flex flex-col", className),
		children: [
			showHeader && /* @__PURE__ */ jsxs("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "tracking-rule text-card-foreground font-mono text-sm font-medium uppercase",
					children: ["# ", Index]
				}), /* @__PURE__ */ jsx(FieldRecordSeal, {
					element: record.Seal,
					size: sealSize,
					className: "shrink-0"
				})]
			}),
			record.Stamp?.length ? /* @__PURE__ */ jsx("div", {
				className: "border-border mt-3 border-t pt-3",
				children: record.Stamp.map((Line) => /* @__PURE__ */ jsx("p", {
					className: "tracking-rule text-card-foreground font-mono text-sm leading-none font-medium uppercase",
					children: /* @__PURE__ */ jsx(StampText, { Line })
				}, Line))
			}) : null,
			record.Route?.length ? /* @__PURE__ */ jsx("div", {
				className: "border-border mt-3 border-t pt-3",
				children: record.Route.map((Line) => /* @__PURE__ */ jsx("p", {
					className: "tracking-rule font-mono text-sm leading-none uppercase",
					children: /* @__PURE__ */ jsx(RouteText, { Line })
				}, Line))
			}) : null,
			record.Program?.length ? /* @__PURE__ */ jsx("div", {
				className: "border-border mt-3 border-t pt-3",
				children: /* @__PURE__ */ jsx("p", {
					className: "text-meta tracking-rule text-card-foreground font-mono uppercase opacity-60",
					children: record.Program.join(" ")
				})
			}) : null,
			showTitle && /* @__PURE__ */ jsxs("div", {
				className: "border-border mt-3 border-t pt-3",
				children: [record.Href ? /* @__PURE__ */ jsxs("a", {
					href: record.Href,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "tracking-row text-card-foreground inline-flex items-center gap-1.5 font-mono text-lg leading-tight font-medium uppercase hover:underline",
					children: [
						record.Title,
						":",
						/* @__PURE__ */ jsx(ExternalLink, {
							className: "h-3.5 w-3.5 shrink-0 text-current",
							"aria-hidden": "true"
						})
					]
				}) : /* @__PURE__ */ jsxs("p", {
					className: "tracking-row text-card-foreground font-mono text-lg leading-tight font-medium uppercase",
					children: [record.Title, /* @__PURE__ */ jsx("span", {
						className: "MarkColon",
						"aria-hidden": "true"
					})]
				}), record.Relation ? /* @__PURE__ */ jsxs("p", {
					className: "text-card-foreground mt-1.5 font-mono text-sm leading-relaxed opacity-70",
					children: [/* @__PURE__ */ jsx("span", {
						className: "MarkRelation",
						"aria-hidden": "true"
					}), record.Relation]
				}) : null]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "border-border mt-3 border-t pt-3",
				children: /* @__PURE__ */ jsx("p", {
					className: "tracking-rule font-mono text-sm font-medium uppercase",
					children: /* @__PURE__ */ jsx(StatusText, {
						value: record.Status.Value,
						tone: record.Status.Tone
					})
				})
			}),
			record.Metadata?.length ? /* @__PURE__ */ jsx("div", {
				className: "border-border mt-3 border-t pt-3",
				children: record.Metadata.map((Row) => /* @__PURE__ */ jsxs("div", {
					className: "flex gap-3 py-0.5",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "tracking-row text-card-foreground w-28 shrink-0 font-mono text-sm whitespace-nowrap uppercase opacity-60",
						children: [Row.Label, ":"]
					}), /* @__PURE__ */ jsx("span", {
						className: "tracking-rule text-card-foreground font-mono text-sm font-medium uppercase",
						children: Row.Value
					})]
				}, Row.Label))
			}) : null,
			action ? /* @__PURE__ */ jsx("div", {
				className: "border-border mt-3 border-t pt-3",
				children: action
			}) : null
		]
	});
};
// Source/Component/Specimen/SpecimenComposition.astro
var $$SpecimenComposition = createComponent(($$result, $$props, $$slots) => {
	const T = GetI18n();
	const HeroBand = HeroBandFor(T);
	const HeroContent = { PrimaryCTA: { Href: "/Download" } };
	const HeroFacts = HeroBand.facts.map((Fact) => ({
		key: Fact.key,
		value: Fact.value
	}));
	const HeroNoPlate = {
		...HeroBand,
		plate: {
			alt: HeroBand.plate.alt,
			caption: HeroBand.plate.caption
		}
	};
	const HeroLoading = {
		...HeroBand,
		plate: {
			...HeroBand.plate,
			state: "loading"
		}
	};
	const HeroLone = {
		...HeroBand,
		entry: HeroBand.entry.filter((Destination) => Destination.primary)
	};
	const HeroNoAction = {
		...HeroBand,
		entry: []
	};
	const FeatureThree = FeatureCards.slice(0, 3);
	const FeatureOne = FeatureCards.slice(0, 1);
	const Elements = ElementCards(T);
	const ElementThree = Elements.slice(0, 3);
	const ElementSequence = [
		"Sky",
		"Wind",
		"Mountain",
		"Cocoon"
	].map((Name) => {
		const Card = Elements.find((Entry) => Entry.SealName === Name);
		if (Card === void 0) throw new Error(`SpecimenComposition.astro: the request chain names ${Name}, and the element table files no such record.`);
		return Card;
	});
	const ElementOne = Elements.slice(0, 1);
	const WallArm = (Variant) => Variant === "three" ? { cards: ElementThree } : Variant === "one" ? { cards: ElementOne } : Variant === "none" ? { cards: [] } : Variant === "sequence" ? {
		cards: ElementSequence,
		flow: "sequence",
		breakBefore: [1, 2]
	} : Variant === "editorial" || Variant === "ledger" || Variant === "territories" ? {
		groups: ElementGroups(T),
		treatment: Variant
	} : {};
	const ReleaseOne = ReleaseCards.slice(0, 1);
	const PlatformOne = PlatformCards.slice(0, 1);
	const Bands = HomeBands(T);
	const StampHead = BandOf(Bands, "pricing");
	const MastheadTitle = T("download:page.title", { defaultValue: "Download Land" });
	const MastheadSentence = T("download:status.sentence", { defaultValue: "Nothing here is downloadable yet. Land builds from source on macOS, Windows and Linux; public installers, signing and verification artifacts are still in preparation." });
	const Card = FeatureCards[0];
	const Element = Elements[0];
	const ElementPlate = Elements.find((Card) => Card.Depth === "working") ?? Element;
	const LongCard = {
		...Card,
		Title: "EXTENSION HOST COMPATIBILITY SURFACE"
	};
	const { Href: _CardHref, ...CardNoDestination } = Card;
	const { Href: _ElementHref, Source: _ElementSource, ...ElementNoDestination } = ElementPlate;
	const MetadataSix = [
		{
			label: "TARGET",
			value: "LINUX"
		},
		{
			label: "LICENSE",
			value: "CC0"
		},
		{
			label: "SIGNAL",
			value: "ABSENT"
		},
		{
			label: "SPECIES",
			value: "OBSERVED"
		},
		{
			label: "TEMP",
			value: "NOMINAL"
		},
		{
			label: "WIND",
			value: "STEADY"
		}
	];
	const TierColumns = [{
		Header: "TIER",
		Key: "tier"
	}, {
		Header: "PROTOCOL",
		Key: "protocol"
	}];
	const TierRows = [];
	const Post = {
		Slug: "the-runtime",
		Title: "What the runtime is, and what it is not",
		Summary: "One native application, with the editor's API on top and no bundled Chromium - the UI renders in the system WebView.",
		PublishedAt: "2026-10-14",
		Tags: ["RUNTIME", "TAURI"],
		Author: "Nikola R. Hristov",
		ReadTime: 6
	};
	const Absences = {
		footer: {
			status: "UNAVAILABLE",
			wouldBe: "A second footer: the five facts, the social glyphs, the closing record.",
			whyNot: "Nothing imports it. Every page wears `Layout/Footer`, whose five facts are a `RecordLedger` and whose closing is the `/Contents` part - and two closing records is the one thing the record grammar cannot have.",
			next: {
				label: "READ THE VERDICT",
				href: "#composition-matrix"
			},
			note: "SOURCE/COMPONENT/DYNAMIC/DYNAMICFOOTER.TSX"
		},
		header: {
			status: "UNAVAILABLE",
			wouldBe: "The legacy schema-driven bar, with its own nav and its own action row.",
			whyNot: "Nothing imports it, and its whole body is a translation layer between an old schema and `Layout/Header`. A bar with two schemas is two bars.",
			next: {
				label: "READ THE VERDICT",
				href: "#composition-matrix"
			},
			note: "SOURCE/COMPONENT/DYNAMIC/DYNAMICHEADER.TSX"
		},
		portal: {
			status: "UNAVAILABLE",
			wouldBe: "The four connection tiers as a pricing surface, 1,556 lines.",
			whyNot: "Nothing imports it: `/Portal` composes the tiers itself from `Content/Surface/Portal.ts` and prints the four protocols as a table. This is the largest piece of dead code in the family.",
			next: {
				label: "READ THE VERDICT",
				href: "#composition-matrix"
			},
			note: "SOURCE/COMPONENT/DYNAMIC/DYNAMICPORTAL.TSX"
		},
		verification: {
			status: "UNAVAILABLE",
			wouldBe: "Checksums and signatures with a copy button.",
			whyNot: "Nothing imports it: `/Download` prints its checksums through `Download/Verify.astro`, which is live and already carries the copy control.",
			next: {
				label: "READ THE VERDICT",
				href: "#composition-matrix"
			},
			note: "SOURCE/COMPONENT/DYNAMIC/DYNAMICVERIFICATIONINFO.TSX"
		}
	};
	const SkinClass = (Entry) => {
		return `specimen-composition__stage specimen-composition__stage--${Entry.width ?? "band"}`;
	};
	return renderTemplate`${maybeRenderHead($$result)}<div class="specimen-composition">
	${Groups$8.map((Group) => renderTemplate`<section class="specimen-composition__group">
			<p class="specimen-composition__group-head">
				<span class="specimen-composition__group-kicker">${Group.label}</span>
				<span class="specimen-composition__group-count">
					${InGroup$8(Group.key).length}
				</span>
			</p>

			<p class="specimen-composition__group-note">${Group.note}</p>

			<div class="specimen-composition__rows">
				${InGroup$8(Group.key).map((Entry) => renderTemplate`<article class="specimen-composition__row"${addAttribute(`composition-${Entry.mark}`, "id")}>
						<header class="specimen-composition__spec">
							<p class="specimen-composition__mark">
								<span class="specimen-composition__mark-hash" aria-hidden="true">
									#
								</span>
								${Entry.mark}
							</p>

							<h3 class="specimen-composition__state">${Entry.state_name}</h3>

							<p class="specimen-composition__part">${Entry.component}</p>

							<p class="specimen-composition__when">${Entry.when}</p>
						</header>

						<div${addAttribute(SkinClass(Entry), "class")}${addAttribute(Entry.width ?? "band", "data-skin")}>
							${Entry.kind === "hero" ? renderTemplate`${renderComponent($$result, "DynamicHeroSection", DynamicHeroSection, {
		"client:visible": true,
		"Band": Entry.variant === "noplate" ? HeroNoPlate : Entry.variant === "loading" ? HeroLoading : Entry.variant === "lone" ? HeroLone : Entry.variant === "noaction" ? HeroNoAction : HeroBand,
		"Content": HeroContent,
		"client:component-hydration": "visible",
		"client:component-path": "/Source/Component/Dynamic/DynamicHeroSection.tsx",
		"client:component-export": "DynamicHeroSection"
	}, {
		"ledger": ($$result) => renderTemplate`${renderComponent($$result, "RecordLedger", $$RecordLedger, {
			"slot": "ledger",
			"rows": HeroFacts,
			"class": "hero-band__facts"
		})}`,
		"stage": ($$result) => renderTemplate`<div class="hero-band__trace-stage">
										${renderComponent($$result, "RecordStage", $$RecordStage, {
			"stages": HeroBand.steps,
			"orientation": "row"
		})}
									</div>`
	})}` : Entry.kind === "masthead" ? renderTemplate`${renderComponent($$result, "DownloadMasthead", $$DownloadMasthead, {
		"title": MastheadTitle,
		"sentence": MastheadSentence,
		"marks": Entry.variant === "long" ? Marks.map((Mark) => ({
			...Mark,
			label: `${Mark.label}\u2001·\u2001AND UNMODIFIED EXTENSIONS`
		})) : Entry.variant === "empty" ? [] : Marks
	})}` : Entry.kind === "band" ? renderTemplate`${renderComponent($$result, "Band", $$Band, {
		"head": Entry.variant === "second" ? {
			...BandOf(Bands, "features"),
			ID: "specimen-second-index"
		} : StampHead,
		"index": Entry.variant === "second" ? "02" : "01",
		"rhythm": Sequence.features,
		"series": "OBSERVATION"
	}, { "default": ($$result) => renderTemplate`
									<p class="specimen-composition__band-body">
										The band's body is the caller's: a grid, a manifest, a
										wall or a sentence. What this row prints is the head
										that opens every one of them.
									</p>
								` })}` : Entry.kind === "featureset" ? renderTemplate`${renderComponent($$result, "FeatureSet", $$FeatureSet, {
		"cards": Entry.variant === "subset" ? FeatureThree : Entry.variant === "one" ? FeatureOne : Entry.variant === "empty" ? [] : FeatureCards,
		"of": Entry.variant === "empty" ? void 0 : FeatureCards,
		"layout": Entry.variant === "separated" ? "separated" : Entry.variant === "leading" ? "leading" : "seamed",
		"empty": FeatureEmpty
	})}` : Entry.kind === "architecture" ? renderTemplate`${renderComponent($$result, "ArchitectureBand", $$ArchitectureBand, { ...WallArm(Entry.variant) })}` : Entry.kind === "roadmap" ? renderTemplate`${renderComponent($$result, "RoadmapBand", $$RoadmapBand, { ...Entry.variant === "one" ? { cards: ReleaseOne } : {} })}` : Entry.kind === "platform" ? renderTemplate`${renderComponent($$result, "PlatformBand", $$PlatformBand, { "cards": Entry.variant === "one" ? PlatformOne : Entry.variant === "empty" ? [] : PlatformCards })}` : Entry.kind === "working" ? renderTemplate`${renderComponent($$result, "WorkingBand", $$WorkingBand, {})}` : Entry.kind === "featurecard" ? renderTemplate`${renderComponent($$result, "FeatureCard", $$FeatureCard, { "card": Entry.variant === "long" ? LongCard : Entry.variant === "nodestination" ? CardNoDestination : Card })}` : Entry.kind === "elementcard" ? renderTemplate`${renderComponent($$result, "ElementCard", $$ElementCard, { "card": Entry.variant === "compact" ? {
		...Element,
		Depth: "compact"
	} : Entry.variant === "record" ? {
		...Element,
		Depth: "dossier"
	} : Entry.variant === "nochips" ? {
		...Element,
		Chips: []
	} : Entry.variant === "nodestination" ? ElementNoDestination : ElementPlate })}` : Entry.kind === "releasecard" ? renderTemplate`${renderComponent($$result, "ReleaseCard", $$ReleaseCard, { "card": Entry.variant === "route" ? ReleaseCards[1] ?? ReleaseCards[0] : ReleaseCards[0] })}` : Entry.kind === "platformcard" ? renderTemplate`${renderComponent($$result, "PlatformCard", $$PlatformCard, { "card": PlatformCards[0] })}` : Entry.kind === "anatomy" ? renderTemplate`${renderComponent($$result, "RecordAnatomy", $$RecordAnatomy, { "card": Card })}` : Entry.kind === "datacard" ? renderTemplate`${renderComponent($$result, "FieldRecordDataCard", $$FieldRecordDataCard, {})}` : Entry.kind === "seal" ? renderTemplate`<div class="specimen-composition__seal">
									${renderComponent($$result, "FieldRecordSeal", FieldRecordSeal, {
		"element": Entry.variant === "neutral" ? "Common" : "Land",
		"size": Entry.variant === "neutral" ? "m" : Entry.variant
	})}
								</div>` : Entry.kind === "corners" ? renderTemplate`<div class="specimen-composition__corner-shell">
									${renderComponent($$result, "CornerMarks", $$CornerMarks, {})}
									<p class="specimen-composition__corner-text">
										A white insert, with its frame.
									</p>
								</div>` : Entry.kind === "status" ? renderTemplate`<div class="specimen-composition__status">
									${renderComponent($$result, "FieldRecordStatus", FieldRecordStatus, {
		"status": Entry.variant === "quiet" ? "preparing" : "active",
		"tone": Entry.variant === "quiet" ? "quiet" : "specimen"
	})}
								</div>` : Entry.kind === "arrow" ? renderTemplate`<p class="specimen-composition__arrow-row">
									<span>LAND:</span>
									${renderComponent($$result, "Arrow", $$Arrow, {})}
								</p>` : Entry.kind === "ledger" ? renderTemplate`<div class="specimen-composition__inks">
									<p>
										${renderComponent($$result, "StampText", StampText, { "Line": HeroBand.claim.runtime })}
									</p>
									<p>
										${renderComponent($$result, "StampText", StampText, { "Line": HeroBand.claim.engine })}
									</p>
									<p>
										${renderComponent($$result, "RouteText", RouteText, { "Line": HeroBand.claim.route })}
									</p>
									<p class="specimen-composition__inks-note">
										${HeroBand.claim.compat}
									</p>
								</div>` : Entry.kind === "specimenlabel" ? renderTemplate`${renderComponent($$result, "SpecimenLabel", SpecimenLabel, { "record": Land })}` : Entry.kind === "fieldrecord" ? renderTemplate`${renderComponent($$result, "FieldRecord", $$FieldRecord, { "record": Entry.variant === "noaction" ? Mountain : Entry.variant === "partial" ? {
		...Grove,
		Status: {
			Label: "STATUS",
			Value: "UNAVAILABLE",
			Tone: "quiet"
		}
	} : Land })}` : Entry.kind === "index" ? renderTemplate`<div class="specimen-composition__index">
									${renderComponent($$result, "FieldRecordIndex", $$FieldRecordIndex, { "index": Entry.variant === "bare" ? "" : "LAND_01" })}
								</div>` : Entry.kind === "metadata" ? renderTemplate`${renderComponent($$result, "FieldRecordMetadata", $$FieldRecordMetadata, { "rows": MetadataSix })}` : Entry.kind === "action" ? renderTemplate`<div class="specimen-composition__action">
									${renderComponent($$result, "FieldRecordAction", $$FieldRecordAction, {
		"label": "READ THE RECORD",
		"href": "/Doc",
		"variant": Entry.variant === "button" ? "button" : "record"
	})}
								</div>` : Entry.kind === "evidence" ? renderTemplate`${renderComponent($$result, "FieldRecordEvidence", FieldRecordEvidence, {
		"alt": HeroBand.plate.alt,
		"className": "specimen-composition__plate",
		...Entry.variant === void 0 && HeroBand.plate.src !== void 0 ? { src: HeroBand.plate.src } : {},
		"state": Entry.variant === "loading" ? "loading" : Entry.variant === "absent" ? "absent" : "rest"
	})}` : Entry.kind === "badge" ? renderTemplate`<div class="specimen-composition__badges">
									${renderComponent($$result, "DynamicBadge", DynamicBadge, { "Content": {
		Text: "PROTOCOL: gRPC",
		ShowDot: true,
		DotColor: "green",
		Variant: "secondary"
	} })}
									${renderComponent($$result, "DynamicBadge", DynamicBadge, { "Content": {
		Text: "PROTOCOL: IPC",
		ShowDot: true,
		DotColor: "blue",
		Variant: "secondary"
	} })}
									${renderComponent($$result, "DynamicBadge", DynamicBadge, { "Content": {
		Text: "LICENSE: CC0",
		Variant: "outline"
	} })}
								</div>` : Entry.kind === "card" ? renderTemplate`${renderComponent($$result, "DynamicCard", DynamicCard, { "Sections": {} })}` : Entry.kind === "blogcard" ? renderTemplate`${renderComponent($$result, "DynamicBlogCard", DynamicBlogCard, { "Post": Post })}` : Entry.kind === "table" ? renderTemplate`${renderComponent($$result, "DynamicTable", DynamicTable, { "Content": {
		Columns: TierColumns,
		Data: TierRows
	} })}` : Entry.kind === "richtext" ? renderTemplate`${renderComponent($$result, "DynamicRichText", DynamicRichText, {
		"client:visible": true,
		"Text": "A record states what it is before it states what it wants.\n\n`TARGET:` is a field label, and the second paragraph is the proposition.",
		"ClassName": "specimen-composition__prose",
		"client:component-hydration": "visible",
		"client:component-path": "/Source/Component/Dynamic/DynamicRichText.tsx",
		"client:component-export": "DynamicRichText"
	})}` : Entry.kind === "state" ? renderTemplate`<div class="specimen-composition__report">
									${renderComponent($$result, "DynamicStateReport", DynamicStateReport, {
		"Label": Entry.variant === "loading" ? StateLabel.Loading : Entry.variant === "error" ? StateLabel.Interrupted : StateLabel.Unavailable,
		"Loading": Entry.variant === "loading",
		"Role": Entry.variant === "error" ? "alert" : "status",
		"Sentence": Entry.variant === "loading" ? "The session is being read. Nothing has failed; nothing has arrived yet." : Entry.variant === "error" ? "The provider did not answer. The cause is a refused connection, and the retry is the one action available." : "This record holds nothing yet: no scan has been filed for this account, so there is no figure to print."
	})}
								</div>` : Entry.kind === "absent" ? renderTemplate`${renderComponent($$result, "SurfaceAbsent", $$SurfaceAbsent, { ...Absences[Entry.variant ?? "footer"] })}` : null}
						</div>
					</article>`)}
			</div>
		</section>`)}
</div>`;
}, "/Source/Component/Specimen/SpecimenComposition.astro", void 0);
// Source/Component/Specimen/SpecimenCompositionMatrix.astro
var $$SpecimenCompositionMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$8.flatMap((Row) => Columns$8.filter((Column) => MatrixCell$8(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$8(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$8[Index].group !== Columns$8[Index - 1].group;
	const Figures = MatrixRegister$8();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	const VerdictFigures = VerdictRegister();
	const VerdictLine = RegisterOf("THE VERDICTS", VerdictFigures);
	const ImporterText = (Names) => Names.length === 0 ? "NO IMPORTER" : Names.join(" · ");
	return renderTemplate`${maybeRenderHead($$result)}<figure class="composition-matrix-sheet" id="composition-matrix">
	<div class="composition-matrix-sheet__scroll">
		<table class="composition-matrix-sheet__table">
			<thead>
				<tr class="composition-matrix-sheet__head-row">
					<th class="composition-matrix-sheet__corner" scope="col">
						<span class="composition-matrix-sheet__corner-label">
							COMPONENT
						</span>
						<span class="composition-matrix-sheet__corner-ask">
							${Columns$8.length} CONDITIONS
						</span>
					</th>

					${Columns$8.map((Column, Index) => renderTemplate`<th${addAttribute(["composition-matrix-sheet__head", OpensGroup(Index) && "composition-matrix-sheet__head--group"], "class:list")} scope="col">
							<span class="composition-matrix-sheet__head-label">
								${Column.label}
							</span>
							<span class="composition-matrix-sheet__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$8.map((Row) => renderTemplate`<tr class="composition-matrix-sheet__row">
						<th class="composition-matrix-sheet__name" scope="row">
							<span class="composition-matrix-sheet__name-text">
								${Row.name}
							</span>
							<span class="composition-matrix-sheet__name-file">
								${Row.file}
							</span>
							<span class="composition-matrix-sheet__name-count">
								${BuiltOf$8(Row)} / ${Columns$8.length}
							</span>
						</th>

						${Columns$8.map((Column, Index) => {
		const Cell = MatrixCell$8(Row, Column);
		return renderTemplate`<td${addAttribute(["composition-matrix-sheet__cell", OpensGroup(Index) && "composition-matrix-sheet__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="composition-matrix-sheet__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="composition-matrix-sheet__na">
											N/A
											<span class="composition-matrix-sheet__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="composition-matrix-sheet__notes">
		<p class="composition-matrix-sheet__notes-head">
			<span class="composition-matrix-sheet__notes-label">NOTES:</span>
			<span class="composition-matrix-sheet__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="composition-matrix-sheet__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="composition-matrix-sheet__note"${addAttribute(`composition-note-${Note.mark}`, "id")}>
					<span class="composition-matrix-sheet__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="composition-matrix-sheet__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="composition-matrix-sheet__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="composition-matrix-sheet__caption">
		<span class="composition-matrix-sheet__caption-key">READ:</span>
		<span class="composition-matrix-sheet__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount$8} of ${CellCount$8} cells are built; ${ReasonCount$8} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the BAND row and "built" on the SEAL
			row are not the same construction.
		</span>
		<span class="composition-matrix-sheet__caption-source">
			<span class="composition-matrix-sheet__caption-key">SOURCE:</span>
			<span class="composition-matrix-sheet__caption-value composition-matrix-sheet__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/COMPOSITION.TS
			</span>
		</span>
	</figcaption>

	<div class="composition-matrix-sheet__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="composition-matrix-sheet__verdicts">
		<p class="composition-matrix-sheet__notes-head">
			<span class="composition-matrix-sheet__notes-label">VERDICTS:</span>
			<span class="composition-matrix-sheet__notes-count">
				${LabCount + OrphanCount} OF ${Verdicts$1.length} PARTS HAVE NO
				PRODUCTION IMPORTER
			</span>
		</p>

		<p class="composition-matrix-sheet__verdict-lead">
			The brief asked for this by name, and the answer is uncomfortable:
			of the ${Verdicts$1.length} \`Dynamic/*\` parts, ${LiveCount} are mounted by
			a page or a live block, ${LabCount} only by this sheet, and${" "}
			${OrphanCount} by nothing at all. ${DuplicateCount} of them
			re-implement a block that already exists. Every row below names the
			importers as the tree has them at this commit, and the decision is
			an ask rather than a proposal - nothing was deleted to write this
			table, and a file with no importer is a decision the owner has not
			made yet.
		</p>

		<ul class="composition-matrix-sheet__verdict-list">
			${Verdicts$1.map((Verdict) => renderTemplate`<li class="composition-matrix-sheet__verdict"${addAttribute(Verdict.state, "data-state")}>
					<p class="composition-matrix-sheet__verdict-head">
						<span class="composition-matrix-sheet__verdict-mark" aria-hidden="true">
							#
						</span>
						<span class="composition-matrix-sheet__verdict-name">
							${Verdict.name}
						</span>
						<span class="composition-matrix-sheet__verdict-rule" aria-hidden="true">
							/
						</span>
						<span class="composition-matrix-sheet__verdict-state">
							${Verdict.state.toUpperCase()}
						</span>
					</p>

					<p class="composition-matrix-sheet__verdict-file">
						${Verdict.file}
					</p>

					<p class="composition-matrix-sheet__verdict-line">
						<span class="composition-matrix-sheet__verdict-key">
							MOUNTED BY:
						</span>${" "}
						<span class="composition-matrix-sheet__verdict-importers">
							${ImporterText(Verdict.mounted_by)}
						</span>
					</p>

					${Verdict.duplicate && renderTemplate`<p class="composition-matrix-sheet__verdict-line">
							<span class="composition-matrix-sheet__verdict-key">
								DUPLICATES:
							</span>${" "}
							<span class="composition-matrix-sheet__verdict-importers">
								${Verdict.duplicate}
							</span>
						</p>`}

					<p class="composition-matrix-sheet__verdict-note">
						${Verdict.note}
					</p>

					<p class="composition-matrix-sheet__verdict-decision">
						<span class="composition-matrix-sheet__verdict-key">
							DECISION:
						</span>${" "}
						${Verdict.decision}
					</p>
				</li>`)}
		</ul>

		<div class="composition-matrix-sheet__verdict-register">
			${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": VerdictFigures,
		"columns": 2,
		"register": VerdictLine
	})}
		</div>
	</div>

	
	<div class="composition-matrix-sheet__improvements">
		<p class="composition-matrix-sheet__notes-head">
			<span class="composition-matrix-sheet__notes-label">
				IMPROVEMENTS:
			</span>
			<span class="composition-matrix-sheet__notes-count">
				${Improvements$5.length} BEHAVIOURS THE MATRIX REVEALED
			</span>
		</p>

		${Improvements$5.map((Improvement) => renderTemplate`<article class="composition-matrix-sheet__improvement">
				<header class="composition-matrix-sheet__improvement-head">
					<span class="composition-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="composition-matrix-sheet__improvement-name">
						${Improvement.component}
					</span>
					<span class="composition-matrix-sheet__improvement-rule" aria-hidden="true">
						/
					</span>
					<span class="composition-matrix-sheet__improvement-from">
						${Improvement.from}
					</span>
				</header>

				<p class="composition-matrix-sheet__improvement-found">
					<span class="composition-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Improvement.found}
				</p>

				<p class="composition-matrix-sheet__improvement-built">
					<span class="composition-matrix-sheet__improvement-key">
						BUILT:
					</span>${" "}
					${Improvement.built}
				</p>
			</article>`)}
	</div>

	
	<div class="composition-matrix-sheet__observations">
		<p class="composition-matrix-sheet__notes-head">
			<span class="composition-matrix-sheet__notes-label">OBSERVED:</span>
			<span class="composition-matrix-sheet__notes-count">
				${Observations$5.length} THINGS THIS CARD DID NOT FIX
			</span>
		</p>

		${Observations$5.map((Observation) => renderTemplate`<article class="composition-matrix-sheet__observation">
				<header class="composition-matrix-sheet__observation-head">
					<span class="composition-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="composition-matrix-sheet__improvement-name">
						${Observation.component}
					</span>
				</header>

				<p class="composition-matrix-sheet__improvement-found">
					<span class="composition-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Observation.found}
				</p>

				<p class="composition-matrix-sheet__improvement-built">
					<span class="composition-matrix-sheet__improvement-key">
						OWNER:
					</span>${" "}
					${Observation.owner}
				</p>
			</article>`)}
	</div>

	
	<div class="composition-matrix-sheet__columns">
		<p class="composition-matrix-sheet__notes-head">
			<span class="composition-matrix-sheet__notes-label">
				BY CONDITION:
			</span>
			<span class="composition-matrix-sheet__notes-count">
				HOW MANY OF THE ${Rows$8.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="composition-matrix-sheet__column-list">
			${Columns$8.map((Column) => renderTemplate`<li class="composition-matrix-sheet__column"${addAttribute(BuiltIn$6(Column) === Rows$8.length ? "built" : "partial", "data-disposition")}>
					<span class="composition-matrix-sheet__column-label">
						${Column.label}
					</span>
					<span class="composition-matrix-sheet__column-count">
						${BuiltIn$6(Column)} / ${Rows$8.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenCompositionMatrix.astro", void 0);
// Source/Component/Specimen/SpecimenFamilies.astro
createAstro("https://editor.land");
var $$SpecimenFamilies = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SpecimenFamilies;
	const { families, label, count, empty, class: ClassName } = Astro.props;
	const OpensGroup = (Index) => Index > 0 && families[Index].group !== families[Index - 1].group;
	const StatesHref = (Row) => `/Specimen/States#sheet-${Row.href.replace(/^#/, "")}`;
	return renderTemplate`${maybeRenderHead($$result)}<nav${addAttribute(["specimen-families", ClassName], "class:list")}${addAttribute(`${label}: ${families.length} bands`, "aria-label")}>
	${renderComponent($$result, "Register", $$Register, {
		"register": RegisterCount(label, count, { separator: "quad" }),
		"class": "specimen-families__register"
	})}

	${families.length === 0 ? renderTemplate`<p class="specimen-families__empty">${empty}</p>` : renderTemplate`<ol class="specimen-families__rows">
			${families.map((Row, Index) => renderTemplate`<li${addAttribute(["specimen-families__row", OpensGroup(Index) && "specimen-families__row--group"], "class:list")}${addAttribute(Row.group, "data-group")}>
					<a class="specimen-families__link"${addAttribute(Row.href, "href")}>
						<span class="specimen-families__mark">
							<span aria-hidden="true">#</span>
							${Row.index}
						</span>

						<span class="specimen-families__body">
							<span class="specimen-families__label">
								${Row.label}
							</span>
							<span class="specimen-families__argues">
								${Row.argues}
							</span>
							<span class="specimen-families__read">
								${Row.read}
							</span>
						</span>

						<span class="specimen-families__figure">
							${Row.figure}
						</span>
					</a>

					${Row.group === "family" ? renderTemplate`<p class="specimen-families__states">
							<span class="specimen-families__states-key">FULL MATRIX:</span>
							<a class="specimen-families__states-link"${addAttribute(StatesHref(Row), "href")}>
								/SPECIMEN/STATES<span aria-hidden="true">${" "}→</span>
							</a>
						</p>` : null}
				</li>`)}
		</ol>`}
</nav>`;
}, "/Source/Component/Specimen/SpecimenFamilies.astro", void 0);
// Source/Component/Specimen/SpecimenApparatus.astro
var $$SpecimenApparatus = createComponent(($$result, $$props, $$slots) => {
	const FOLD = ClassOf("FOLD");
	const FOLD_LEAVES = [
		{
			index: "01",
			label: "Why the licence is CC0 and not MIT",
			note: "A licence that asks for attribution is a licence a fork can fail.",
			meta: "3 SOURCES"
		},
		{
			index: "02",
			label: "What the telemetry gate covers",
			href: "/Download",
			note: "The feature is built and switched off until the policy is published.",
			meta: "FEATURE GATED"
		},
		{
			index: "03",
			label: "Where the Rust core is documented",
			href: "/Doc/Rust",
			meta: "12 PAGES"
		}
	];
	const FOLD_LEAVES_GONE = [
		FOLD_LEAVES[0],
		{
			index: "02",
			label: "What the telemetry gate covers",
			gone: true,
			meta: "WAS: /TELEMETRY"
		},
		FOLD_LEAVES[2]
	];
	const FOLD_LEAVES_LONG = Array.from({ length: 40 }, (_, Index) => ({
		index: String(Index + 1).padStart(2, "0"),
		label: `Question ${Index + 1}: ${[
			"the licence",
			"the telemetry gate",
			"the Rust core",
			"the extension host"
		][Index % 4]}`,
		meta: Index % 3 === 0 ? "3 SOURCES" : void 0
	}));
	const SKELETON_KEYS = [
		"CHECKSUM:",
		"SIGNED BY:",
		"BUILT:",
		"TARGETS:"
	];
	const EXPAND_RECORDS = [
		{
			index: "RECORD_01",
			name: "The licence",
			fact: "CC0 1.0",
			rows: [
				{
					key: "SOURCE:",
					value: "LICENSE",
					code: true
				},
				{
					key: "AS OF:",
					value: "2026-11-19"
				},
				{
					key: "METHOD:",
					value: "Read from the repository's root licence file."
				}
			],
			source: "SOURCE/COMPONENT/RECORD/REGISTERLINE.TS"
		},
		{
			index: "RECORD_02",
			name: "The build",
			fact: "SOURCE ONLY",
			rows: [
				{
					key: "SOURCE:",
					value: "MAINTAIN/SCRIPT/BUILD.MJS",
					code: true
				},
				{
					key: "AS OF:",
					value: "2026-11-19"
				},
				{
					key: "CHECKSUM:",
					value: "UNAVAILABLE"
				}
			],
			source: "SOURCE/CONTENT/MORE/STATUS.TS"
		},
		{
			index: "RECORD_03",
			name: "The targets",
			fact: "3 PLATFORMS",
			rows: [
				{
					key: "MACOS:",
					value: "aarch64 + x86_64"
				},
				{
					key: "WINDOWS:",
					value: "x86_64"
				},
				{
					key: "LINUX:",
					value: "x86_64"
				}
			],
			source: "SOURCE/CONTENT/MORE/COMPARE.TS"
		}
	];
	const EXPAND_GONE = [
		EXPAND_RECORDS[0],
		{
			index: "RECORD_02",
			name: "The build",
			fact: "SOURCE ONLY",
			rows: [],
			source: "SOURCE/CONTENT/MORE/STATUS.TS",
			missing: "a status page that was retired when the build moved to source"
		},
		EXPAND_RECORDS[2]
	];
	const EXPAND_NOFACT = [{
		index: "RECORD_01",
		name: "The signature",
		fact: "PLANNED",
		rows: [],
		source: "SOURCE/CONTENT/MORE/STATUS.TS"
	}];
	const SEQUENCE = {
		name: "THE COPY",
		nodes: [
			{
				index: "01",
				state: "READY",
				note: "The well is printed and the command is selectable."
			},
			{
				index: "02",
				state: "ACTIVE",
				note: "The reader pressed copy; the clipboard call is running."
			},
			{
				index: "03",
				state: "VERIFIED",
				note: "The clipboard answered; the label says so."
			},
			{
				index: "04",
				state: "READY",
				note: "The label returns after two seconds."
			}
		],
		edges: [
			{
				motion: "PRESS",
				interval: "150 MS",
				explains: "the input landed, and the control says it heard"
			},
			{
				motion: "SETTLE",
				interval: "320 MS",
				explains: "the state resolved, and the ink changes with it"
			},
			{
				motion: "RETURN",
				interval: "200 MS",
				explains: "the label gives way, and nothing is claimed any more"
			}
		],
		source: "SOURCE/STYLESHEET/SYSTEM/MOTION/_EXPAND.SCSS",
		empty: "A sequence needs at least two states and one edge between each pair."
	};
	const SEQUENCE_REDUCED = {
		...SEQUENCE,
		reduced: "the state changes in one frame and the label is simply there - the end state is declared unconditionally and only the interval is gated"
	};
	const SEQUENCE_ONE = {
		name: "THE COPY",
		nodes: [{
			index: "01",
			state: "READY",
			note: "One state is not a sequence."
		}],
		edges: [],
		source: "SOURCE/STYLESHEET/SYSTEM/MOTION/_EXPAND.SCSS",
		empty: "A sequence is a state change drawn, so a run of one state has no transition to draw and no interval to print."
	};
	const SEQUENCE_UNMEASURED = {
		name: "THE HANDOVER",
		nodes: [
			{
				index: "01",
				state: "ACTIVE",
				note: "The page the reader is on."
			},
			{
				index: "02",
				state: "PREPARING",
				note: "The next document is being fetched."
			},
			{
				index: "03",
				state: "READY",
				note: "The next document is painted."
			}
		],
		edges: [{
			motion: "HANDOVER",
			explains: "the page gives way to another"
		}, {
			motion: "RESOLVE",
			interval: "320 MS",
			explains: "the new document settles into place"
		}],
		source: "SOURCE/STYLESHEET/SYSTEM/MOTION/_HANDOVER.SCSS",
		empty: "A sequence needs at least two states and one edge between each pair."
	};
	const STAGE_FOLD_LEAVES = [{
		index: "01",
		label: "The leaves move and the box does not",
		note: "A box that grows is a layout animation."
	}, {
		index: "02",
		label: "The interval is the class's, not the block's",
		note: "200ms on the arrive curve, and 0ms at reduced motion."
	}];
	const SHEET_FORTY = Array.from({ length: 40 }, (_, Index) => ({
		mark: String(Index + 1).padStart(2, "0"),
		name: `PART ${String(Index + 1).padStart(2, "0")}`,
		note: "One cell of a sheet of forty, printed to prove the grid holds.",
		kind: [
			"SURFACE",
			"FORM",
			"CONTENT",
			"BLOCK"
		][Index % 4],
		disposition: "printed"
	}));
	const PLATE_PART = {
		mark: "APPARATUS",
		name: "MATERIAL",
		kind: "SURFACE",
		file: "COMPONENT/SPECIMEN/SPECIMENMATERIAL.ASTRO",
		note: "The six things the document is printed with.",
		contract: [
			{
				key: "TAKES:",
				value: "items, label, count, empty",
				code: true
			},
			{
				key: "PRINTS:",
				value: "A register line and a strip of six specimens, each a swatch, a token, a value and a use."
			},
			{
				key: "STYLESHEET:",
				value: "System/Component/Specimen/_Material.scss",
				code: true
			},
			{
				key: "CONSUMER:",
				value: "THIS SHEET, /THE MATERIAL"
			}
		],
		disposition: "printed",
		plate: "#apparatus-APPARATUS_23"
	};
	const PLATE_PART_FIELD = {
		...PLATE_PART,
		plate: "#apparatus-APPARATUS_24"
	};
	const HEAD_PAGE = TagsOf({
		title: "Specimen | Code Editor Land",
		description: "The document's own parts, printed: twelve components at 1:1 with their contracts, three stated absences, and the nine adverse states composed.",
		url: "https://editor.land/Specimen"
	});
	const HEAD_NO_IMAGE = TagsOf({
		title: "Specimen | Code Editor Land",
		description: "The document's own parts, printed: twelve components at 1:1 with their contracts, three stated absences, and the nine adverse states composed.",
		url: "https://editor.land/Specimen",
		image: null
	});
	const HEAD_ARTICLE = TagsOf({
		title: "How the build system is designed",
		description: "Every artefact the editor ships is built from source, and the pipeline that does it is part of the product.",
		url: "https://editor.land/Blog/BuildSystemDesign",
		type: "article",
		publishedTime: "2026-11-19",
		author: "Nikola R. Hristov"
	});
	const HEAD_NOINDEX = TagsOf({
		title: "Specimen | Code Editor Land",
		description: "The document's own parts, printed: twelve components at 1:1 with their contracts, three stated absences, and the nine adverse states composed.",
		url: "https://editor.land/Specimen",
		noIndex: true
	});
	const TagRows = (Tags) => Tags.filter((Tag) => Tag.kind !== "jsonld").map((Tag) => ({
		key: `${Tag.key}:`,
		value: Tag.value
	}));
	const NodeRows = (Tags) => {
		const Node = Tags.find((Tag) => Tag.kind === "jsonld");
		if (Node === void 0) return [];
		const Parsed = JSON.parse(Node.value);
		return [
			{
				key: "@TYPE:",
				value: String(Parsed["@type"])
			},
			{
				key: "NAME:",
				value: String(Parsed["name"])
			},
			{
				key: "URL:",
				value: String(Parsed["url"])
			}
		];
	};
	const ANALYTICS_LIVE = [
		{
			key: "CONTEXT:",
			value: "AnalyticsContext"
		},
		{
			key: "CALLS:",
			value: "track / trackPageView / identify",
			code: true
		},
		{
			key: "AVAILABLE:",
			value: "true"
		},
		{
			key: "REASON:",
			value: "LIVE"
		},
		{
			key: "RENDERS:",
			value: "Its children and no markup of its own."
		}
	];
	const ANALYTICS_BLOCKED = [
		{
			key: "CONTEXT:",
			value: "AnalyticsContext"
		},
		{
			key: "CALLS:",
			value: "track / trackPageView / identify",
			code: true
		},
		{
			key: "AVAILABLE:",
			value: "false"
		},
		{
			key: "REASON:",
			value: "BLOCKED"
		},
		{
			key: "CAUSE:",
			value: "GetWorkersClient() threw - an ad-blocker or a dead network."
		},
		{
			key: "EFFECT:",
			value: "Every call is a no-op and the page is intact."
		}
	];
	const AUTH0_CONFIGURED = [
		{
			key: "CONTEXT:",
			value: "Auth0Context"
		},
		{
			key: "DOMAIN:",
			value: "editor-land.eu.auth0.com",
			code: true
		},
		{
			key: "CLIENT:",
			value: "CONFIGURED",
			code: true
		},
		{
			key: "REDIRECT:",
			value: "/OAUTH/SUCCESS",
			code: true
		},
		{
			key: "ORGANIZATION:",
			value: "UNAVAILABLE",
			code: true
		}
	];
	const AUTH0_UNCONFIGURED = [
		{
			key: "CONTEXT:",
			value: "Auth0Context"
		},
		{
			key: "DOMAIN:",
			value: "UNAVAILABLE"
		},
		{
			key: "CLIENT:",
			value: "UNAVAILABLE"
		},
		{
			key: "REDIRECT:",
			value: "UNAVAILABLE"
		},
		{
			key: "EFFECT:",
			value: "The children render unwrapped and the surface still prints."
		}
	];
	const TRACKER_LIVE = [
		{
			key: "CONTEXT:",
			value: "AnalyticsContext"
		},
		{
			key: "LISTENS:",
			value: "popstate / pushState / replaceState",
			code: true
		},
		{
			key: "INSTALLS:",
			value: "Once, by the first tracker."
		},
		{
			key: "REMOVES:",
			value: "Once, by the last."
		},
		{
			key: "RENDERS:",
			value: "Nothing."
		}
	];
	const TRACKER_INERT = [
		{
			key: "CONTEXT:",
			value: "UNAVAILABLE"
		},
		{
			key: "LISTENS:",
			value: "Nothing - the effect returns before it subscribes."
		},
		{
			key: "SENDS:",
			value: "Nothing."
		},
		{
			key: "RENDERS:",
			value: "Nothing."
		}
	];
	const TRAIL_FIVE = [
		{
			label: "/HOME",
			href: "/"
		},
		{
			label: "/DOC",
			href: "/Doc"
		},
		{
			label: "/ARCHITECTURE",
			href: "/Doc/Architecture"
		},
		{
			label: "/THE RECORD LAYER",
			href: "/Doc/Record"
		},
		{ label: "/A LEDGER" }
	];
	const TRAIL_ONE = [{ label: "/SPECIMEN" }];
	const TRAIL_LONG = [
		{
			label: "/HOME",
			href: "/"
		},
		{
			label: "/DOC",
			href: "/Doc"
		},
		{ label: "/THE RECORD LAYER, AND THE FOUR FORMS A FACT IS STATED IN ACROSS THE DOCUMENT" }
	];
	const TRAIL_GAP = [
		{
			label: "/HOME",
			href: "/"
		},
		{
			label: "/DOC",
			href: "/Doc"
		},
		{ label: "/THE RECORD LAYER" },
		{ label: "/A LEDGER" }
	];
	const BLOG_ROWS = [
		{
			href: "/Blog/BuildSystemDesign",
			date: "2026-11-19",
			title: "How the build system is designed",
			summary: "Every artefact the editor ships is built from source, and the pipeline that does it is part of the product.",
			author: "Nikola R. Hristov",
			readTime: "9 min read",
			tags: ["BUILD", "RUST"]
		},
		{
			href: "/Blog/RecordLayer",
			date: "2026-11-04",
			title: "The record layer, and why a fact needs four forms",
			summary: "A ledger, a matrix, a stage and a well are not four designs of one thing; they are four information types.",
			author: "Nikola R. Hristov",
			readTime: "12 min read",
			tags: ["DESIGN", "GRAMMAR"]
		},
		{
			href: "/Blog/ExtensionHost",
			date: "2026-10-22",
			title: "The extension host is unmodified",
			summary: "The editor runs the extension API as it is, and the compatibility table says which parts are still in progress.",
			author: "Nikola R. Hristov",
			readTime: "6 min read",
			tags: ["EXTENSIONS"]
		}
	];
	const BLOG_REGISTER = RegisterOf("BLOG", BLOG_ROWS, { unit: "ENTRIES" });
	const BLOG_MEASURES = [
		{
			label: "TAGS",
			value: String(new Set(BLOG_ROWS.flatMap((Row) => Row.tags)).size)
		},
		{
			label: "AUTHORS",
			value: String(new Set(BLOG_ROWS.map((Row) => Row.author)).size)
		},
		{
			label: "NEWEST",
			value: BLOG_ROWS[0].date
		}
	];
	const ARTICLE_SUMMARY = [
		{
			key: "FILED:",
			value: "2026-11-19"
		},
		{
			key: "BY:",
			value: "Nikola R. Hristov"
		},
		{
			key: "READING:",
			value: "9 min read"
		},
		{
			key: "TAGGED:",
			value: "BUILD, RUST"
		},
		{
			key: "SECTIONS:",
			value: "5"
		}
	];
	const ARTICLE_REGISTER = RegisterOf("SUMMARY", ARTICLE_SUMMARY);
	const ARTICLE_NOTES = [{
		index: "NOTE_01",
		label: "THE DATE",
		body: "The build pipeline described here is the one this site was published from; the date is the day the piece was filed, not the day the tree was read.",
		source: "SOURCE/BLOG/BUILDSYSTEMDESIGN.MD"
	}, {
		index: "NOTE_02",
		label: "THE CORRECTION",
		body: "A correction to this piece is filed as an issue on the repository, and the correction is printed in the piece rather than appended to it.",
		source: "SOURCE/CONTENT/BLOG/INDEX.TS"
	}];
	const ARTICLE_TOC = {
		label: "ON THIS PAGE",
		items: [{
			label: "The shape of the pipeline",
			href: "#the-shape-of-the-pipeline"
		}, {
			label: "What is built and what is fetched",
			href: "#what-is-built"
		}]
	};
	const SkinClass = (Entry) => {
		return `specimen-apparatus__stage specimen-apparatus__stage--${Entry.width ?? "band"}`;
	};
	const LedgerOf = (Label, Rows) => RegisterOf(Label, Rows);
	return renderTemplate`${maybeRenderHead($$result)}<div class="specimen-apparatus">
	${Groups$9.map((Group) => renderTemplate`<section class="specimen-apparatus__group">
			<p class="specimen-apparatus__group-head">
				<span class="specimen-apparatus__group-kicker">${Group.label}</span>
				<span class="specimen-apparatus__group-count">
					${InGroup$9(Group.key).length}
				</span>
			</p>

			<p class="specimen-apparatus__group-note">${Group.note}</p>

			<div class="specimen-apparatus__rows">
				${InGroup$9(Group.key).map((Entry) => renderTemplate`<article class="specimen-apparatus__row"${addAttribute(`apparatus-${Entry.mark}`, "id")}>
						<header class="specimen-apparatus__spec">
							<p class="specimen-apparatus__mark">
								<span class="specimen-apparatus__mark-hash" aria-hidden="true">
									#
								</span>
								${Entry.mark}
							</p>

							<h3 class="specimen-apparatus__state">
								${Entry.state_name}
							</h3>

							<p class="specimen-apparatus__part">
								${Entry.component}
							</p>

							<p class="specimen-apparatus__when">${Entry.when}</p>
						</header>

						<div${addAttribute(SkinClass(Entry), "class")}${addAttribute(Entry.width ?? "band", "data-skin")}>
							${Entry.kind === "motionfold" ? renderTemplate`${renderComponent($$result, "MotionFold", $$MotionFold, {
		"name": "OPEN QUESTIONS",
		"label": Entry.variant === "long" ? "THE RUN" : "AS FILED",
		"count": Entry.variant === "long" ? "40" : Entry.variant === "empty" ? "00" : Entry.variant === "loading" ? void 0 : "03",
		"leaves": Entry.variant === "gone" ? FOLD_LEAVES_GONE : Entry.variant === "long" ? FOLD_LEAVES_LONG : Entry.variant === "empty" || Entry.variant === "loading" ? [] : FOLD_LEAVES,
		"state": Entry.variant === "loading" ? "loading" : "rest",
		"keys": Entry.variant === "loading" ? SKELETON_KEYS : [],
		"waiting": Entry.variant === "loading" ? "THE FOUR ANSWERS THIS FOLD IS FOR" : void 0,
		"long": Entry.variant === "long",
		"more": Entry.variant === "long" ? "Forty leaves. The run scrolls inside its own frame and the summary still prints the whole count." : void 0,
		"empty": "No question is filed against this subject yet, so the fold opens onto a statement rather than onto a blank: the count above is the set's own zero."
	})}` : Entry.kind === "motionexpand" ? renderTemplate`${renderComponent($$result, "MotionExpand", $$MotionExpand, {
		"marker": "# EXPAND / 03",
		"records": Entry.variant === "gone" ? EXPAND_GONE : Entry.variant === "nofact" ? EXPAND_NOFACT : EXPAND_RECORDS,
		"empty": "No record is filed, so there is nothing to open: the set states what it would hold rather than printing a disclosure onto nothing."
	})}` : Entry.kind === "motionsequence" ? renderTemplate`${renderComponent($$result, "MotionSequence", $$MotionSequence, { "sequence": Entry.variant === "one" ? SEQUENCE_ONE : Entry.variant === "unmeasured" ? SEQUENCE_UNMEASURED : Entry.variant === "reduced" ? SEQUENCE_REDUCED : SEQUENCE })}` : Entry.kind === "motionskeleton" ? renderTemplate`${renderComponent($$result, "MotionSkeleton", $$MotionSkeleton, {
		"marker": "# LOADING / 04",
		"keys": Entry.variant === "empty" ? [] : SKELETON_KEYS,
		"waiting": "THE RELEASE MANIFEST",
		"age": Entry.variant === "empty" ? "318 DAYS" : "3 DAYS",
		"empty": "The manifest's own field names have not arrived either, so this block can state that it is waiting and not what it is waiting for - the arm this card added."
	})}` : Entry.kind === "motionspecimen" ? renderTemplate`${renderComponent($$result, "MotionSpecimen", $$MotionSpecimen, {
		"motion": Entry.variant === "plate" ? void 0 : FOLD,
		"variant": "wide",
		"note": Entry.variant === "plate" ? "The plate arm: no register column, because the class was stated above it." : "The stage holds a real fold. Open it: the leaves move and the box does not."
	}, { "default": ($$result) => renderTemplate`
									${renderComponent($$result, "MotionFold", $$MotionFold, {
		"name": "WHAT THE FOLD KEEPS",
		"label": "THE RULE",
		"count": "02",
		"leaves": STAGE_FOLD_LEAVES,
		"empty": "No rule is filed."
	})}
								` })}` : Entry.kind === "motionorigin" ? renderTemplate`${renderComponent($$result, "MotionOrigin", $$MotionOrigin, {})}` : Entry.kind === "sheet" ? renderTemplate`${renderComponent($$result, "SpecimenSheet", $$SpecimenSheet, {
		"rows": Entry.variant === "one" ? SheetRows.slice(0, 1) : Entry.variant === "many" ? SHEET_FORTY : Entry.variant === "empty" ? [] : SheetRows,
		"label": "SHEET",
		"count": Entry.variant === "one" ? "01 PART" : Entry.variant === "many" ? "40 PARTS" : Entry.variant === "empty" ? "00 PARTS" : `${SheetRows.length} PARTS`,
		"empty": "No part is filed, so there is nothing on this sheet. A specimen sheet with no parts is a document that has not been written yet, not a page that failed to load."
	})}` : Entry.kind === "plate" ? renderTemplate`${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
		"part": Entry.variant === "field" ? PLATE_PART_FIELD : PLATE_PART,
		"caption": "The material strip at 1:1 on the surface it is printed on. A plate is one part, its contract beside it, and the caption that says what to look at.",
		"source": "SOURCE/COMPONENT/SPECIMEN/SPECIMENMATERIAL.ASTRO",
		"stage": Entry.variant === "field" ? "field" : "insert"
	}, { "default": ($$result) => renderTemplate`
									${renderComponent($$result, "SpecimenMaterial", $$SpecimenMaterial, {
		"items": Material,
		"label": "MATERIAL",
		"count": `${Material.length} SPECIMENS`,
		"empty": "No specimen is filed, so the strip prints nothing."
	})}
								` })}` : Entry.kind === "material" ? renderTemplate`${renderComponent($$result, "SpecimenMaterial", $$SpecimenMaterial, {
		"items": Entry.variant === "empty" ? [] : Material,
		"label": "MATERIAL",
		"count": Entry.variant === "empty" ? "00 SPECIMENS" : `${Material.length} SPECIMENS`,
		"empty": "No specimen is filed, so the strip prints nothing. The material is not a preference that can be missing: it is read from the token sheet, and a strip with no rows is a build that lost the file."
	})}` : Entry.kind === "families" ? renderTemplate`${renderComponent($$result, "SpecimenFamilies", $$SpecimenFamilies, {
		"families": Entry.variant === "one" ? Families.slice(0, 1) : Families,
		"label": "GALLERY",
		"count": Entry.variant === "one" ? "01 BAND" : `${Families.length} BANDS`,
		"empty": "No band is filed, so the gallery states that it has nothing to index rather than printing a contents list with no contents."
	})}` : Entry.kind === "head" ? renderTemplate`<div class="specimen-apparatus__register">
									${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Entry.variant === "noimage" ? TagRows(HEAD_NO_IMAGE) : Entry.variant === "article" ? TagRows(HEAD_ARTICLE) : Entry.variant === "noindex" ? TagRows(HEAD_NOINDEX) : TagRows(HEAD_PAGE),
		"columns": 2,
		"register": LedgerOf("HEAD", TagRows(Entry.variant === "noimage" ? HEAD_NO_IMAGE : Entry.variant === "article" ? HEAD_ARTICLE : Entry.variant === "noindex" ? HEAD_NOINDEX : HEAD_PAGE))
	})}

									${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": NodeRows(Entry.variant === "article" ? HEAD_ARTICLE : Entry.variant === "noindex" ? HEAD_NOINDEX : Entry.variant === "noimage" ? HEAD_NO_IMAGE : HEAD_PAGE),
		"columns": 3,
		"register": LedgerOf("JSON-LD", NodeRows(Entry.variant === "article" ? HEAD_ARTICLE : Entry.variant === "noindex" ? HEAD_NOINDEX : Entry.variant === "noimage" ? HEAD_NO_IMAGE : HEAD_PAGE))
	})}
								</div>` : Entry.kind === "analytics" ? renderTemplate`<div class="specimen-apparatus__register">
									${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Entry.variant === "blocked" ? ANALYTICS_BLOCKED : ANALYTICS_LIVE,
		"columns": 2,
		"register": LedgerOf("CONTEXT", Entry.variant === "blocked" ? ANALYTICS_BLOCKED : ANALYTICS_LIVE)
	})}
								</div>` : Entry.kind === "auth0" ? renderTemplate`<div class="specimen-apparatus__register">
									${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Entry.variant === "unconfigured" ? AUTH0_UNCONFIGURED : AUTH0_CONFIGURED,
		"columns": 2,
		"register": LedgerOf("IDENTITY", Entry.variant === "unconfigured" ? AUTH0_UNCONFIGURED : AUTH0_CONFIGURED)
	})}
								</div>` : Entry.kind === "tracker" ? renderTemplate`<div class="specimen-apparatus__register">
									${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Entry.variant === "inert" ? TRACKER_INERT : TRACKER_LIVE,
		"columns": 2,
		"register": LedgerOf("TRACKER", Entry.variant === "inert" ? TRACKER_INERT : TRACKER_LIVE)
	})}
								</div>` : Entry.kind === "trail" ? renderTemplate`${renderComponent($$result, "Trail", $$Trail, { "trail": Entry.variant === "one" ? TRAIL_ONE : Entry.variant === "empty" ? [] : Entry.variant === "long" ? TRAIL_LONG : Entry.variant === "gap" ? TRAIL_GAP : TRAIL_FIVE })}` : Entry.kind === "blogindex" ? renderTemplate`${renderComponent($$result, "BlogIndex", $$BlogIndex, {
		"trail": [{
			label: "/HOME",
			href: "/"
		}, { label: "/BLOG" }],
		"heading": "The archive",
		"standfirst": "Every piece filed against this project, newest first.",
		"rows": Entry.variant === "one" ? BLOG_ROWS.slice(0, 1) : Entry.variant === "empty" ? [] : BLOG_ROWS,
		"emptyTitle": "No entry is filed",
		"emptyNote": "The archive is built from the collection, and the collection answered with nothing. The plate above states the same fact in the record grammar rather than printing four zeroes.",
		"backLabel": "Back to the top",
		"backHref": "#apparatus-APPARATUS_43",
		"register": Entry.variant === "one" ? RegisterOf("BLOG", BLOG_ROWS.slice(0, 1), { unit: "ENTRIES" }) : Entry.variant === "empty" ? RegisterOf("BLOG", [], { unit: "ENTRIES" }) : BLOG_REGISTER,
		"plateMeasures": Entry.variant === "empty" ? [] : BLOG_MEASURES,
		"plateCaption": "What this archive is, measured: the tags its entries carry, the authors who filed them, and the newest date among them. The register in this colophon owns the entry count.",
		"plateSource": "SOURCE/CONTENT/BLOG/INDEX.TS"
	})}` : Entry.kind === "blogarticle" ? renderTemplate`${renderComponent($$result, "BlogArticle", $$BlogArticle, {
		"title": "How the build system is designed",
		"summary": "Every artefact the editor ships is built from source, and the pipeline that does it is part of the product.",
		"tags": ["BUILD", "RUST"],
		"author": "Nikola R. Hristov",
		"date": "2026-11-19",
		"readTime": "9 min read",
		"marginLabel": "Article apparatus",
		"toc": Entry.variant === "noregister" ? null : ARTICLE_TOC,
		"trail": [
			{
				label: "/HOME",
				href: "/"
			},
			{
				label: "/BLOG",
				href: "/Blog"
			},
			{ label: "/BUILD SYSTEM DESIGN" }
		],
		"backLabel": "Back to the archive",
		"backHref": "#apparatus-APPARATUS_46",
		"summaryRows": ARTICLE_SUMMARY,
		"summaryRegister": ARTICLE_REGISTER,
		"notes": ARTICLE_NOTES,
		"aside": null,
		"registerEmpty": "This piece is shorter than the register's floor: it has fewer than five sections, so a contents list would be a list of two and a reader can see both by scrolling."
	}, { "default": ($$result) => renderTemplate`
									<p id="the-shape-of-the-pipeline">
										The editor is built from source, and the
										pipeline that builds it is part of the
										product rather than a script beside it.
										Every artefact the site publishes is
										produced by the same pass that reads the
										tree, which is why a figure on a page and
										the file it cites cannot disagree.
									</p>
									<p id="what-is-built">
										The pipeline has three stages: the tree is
										read, the content is composed, and the
										artefacts are written. The first stage is
										the only one that can fail in a way a
										reader sees, and it fails at build time
										rather than at request time.
									</p>
								` })}` : renderTemplate`${renderComponent($$result, "SurfaceAbsent", $$SurfaceAbsent, {
		"status": "UNAVAILABLE",
		"wouldBe": "The fold's leaves, printed on paper, under the register line that counts them.",
		"whyNot": Entry.when,
		"next": {
			label: "READ THE OBSERVATION",
			href: "#apparatus-matrix"
		},
		"note": "SOURCE: SOURCE/STYLESHEET/SYSTEM/MOTION/_FOLD.SCSS"
	})}`}
						</div>
					</article>`)}
			</div>
		</section>`)}
</div>`;
}, "/Source/Component/Specimen/SpecimenApparatus.astro", void 0);
// Source/Component/Specimen/SpecimenApparatusMatrix.astro
var $$SpecimenApparatusMatrix = createComponent(($$result, $$props, $$slots) => {
	const Notes = Rows$9.flatMap((Row) => Columns$9.filter((Column) => MatrixCell$9(Row, Column).disposition === "na").map((Column) => ({
		Row,
		Column,
		Cell: MatrixCell$9(Row, Column)
	}))).map((Note, Index) => ({
		...Note,
		mark: String(Index + 1).padStart(2, "0")
	}));
	const NoteMark = (RowName, Key) => Notes.find((Note) => Note.Row.name === RowName && Note.Column.key === Key)?.mark;
	const OpensGroup = (Index) => Index > 0 && Columns$9[Index].group !== Columns$9[Index - 1].group;
	const Figures = MatrixRegister$9();
	const Matrix = RegisterOf("THE MATRIX", Figures);
	return renderTemplate`${maybeRenderHead($$result)}<figure class="apparatus-matrix-sheet" id="apparatus-matrix">
	<div class="apparatus-matrix-sheet__scroll">
		<table class="apparatus-matrix-sheet__table">
			<thead>
				<tr class="apparatus-matrix-sheet__head-row">
					<th class="apparatus-matrix-sheet__corner" scope="col">
						<span class="apparatus-matrix-sheet__corner-label">
							COMPONENT
						</span>
						<span class="apparatus-matrix-sheet__corner-ask">
							${Columns$9.length} CONDITIONS
						</span>
					</th>

					${Columns$9.map((Column, Index) => renderTemplate`<th${addAttribute(["apparatus-matrix-sheet__head", OpensGroup(Index) && "apparatus-matrix-sheet__head--group"], "class:list")} scope="col">
							<span class="apparatus-matrix-sheet__head-label">
								${Column.label}
							</span>
							<span class="apparatus-matrix-sheet__head-ask">
								${Column.ask}
							</span>
						</th>`)}
				</tr>
			</thead>

			<tbody>
				${Rows$9.map((Row) => renderTemplate`<tr class="apparatus-matrix-sheet__row">
						<th class="apparatus-matrix-sheet__name" scope="row">
							<span class="apparatus-matrix-sheet__name-text">
								${Row.name}
							</span>
							<span class="apparatus-matrix-sheet__name-file">
								${Row.file}
							</span>
							<span class="apparatus-matrix-sheet__name-count">
								${BuiltOf$9(Row)} / ${Columns$9.length}
							</span>
						</th>

						${Columns$9.map((Column, Index) => {
		const Cell = MatrixCell$9(Row, Column);
		return renderTemplate`<td${addAttribute(["apparatus-matrix-sheet__cell", OpensGroup(Index) && "apparatus-matrix-sheet__cell--group"], "class:list")}${addAttribute(Cell.disposition, "data-disposition")}>
									${Cell.disposition === "built" ? renderTemplate`<span class="apparatus-matrix-sheet__built"${addAttribute(Cell.note ?? void 0, "title")}>
											BUILT
										</span>` : renderTemplate`<span class="apparatus-matrix-sheet__na">
											N/A
											<span class="apparatus-matrix-sheet__note-mark">
												〈
												${NoteMark(Row.name, Column.key)}
												〉
											</span>
										</span>`}
								</td>`;
	})}
					</tr>`)}
			</tbody>
		</table>
	</div>

	<div class="apparatus-matrix-sheet__notes">
		<p class="apparatus-matrix-sheet__notes-head">
			<span class="apparatus-matrix-sheet__notes-label">NOTES:</span>
			<span class="apparatus-matrix-sheet__notes-count">
				${Notes.length} CELLS THAT CANNOT EXIST
			</span>
		</p>

		<ol class="apparatus-matrix-sheet__notes-list">
			${Notes.map((Note) => renderTemplate`<li class="apparatus-matrix-sheet__note"${addAttribute(`apparatus-note-${Note.mark}`, "id")}>
					<span class="apparatus-matrix-sheet__note-mark">
						〈${Note.mark}〉
					</span>
					<span class="apparatus-matrix-sheet__note-where">
						${Note.Row.name} / ${Note.Column.label}
					</span>
					<span class="apparatus-matrix-sheet__note-reason">
						${Note.Cell.reason}
					</span>
				</li>`)}
		</ol>
	</div>

	<figcaption class="apparatus-matrix-sheet__caption">
		<span class="apparatus-matrix-sheet__caption-key">READ:</span>
		<span class="apparatus-matrix-sheet__caption-value">
			A cell is \`BUILT\` when the family renders that combination and \`N/A\`
			when it cannot exist - and a cell that cannot exist carries its
			reason in the notes above rather than a truncated one in the cell.
			${BuiltCount$9} of ${CellCount$9} cells are built; ${ReasonCount$9} are
			reasons. A built cell may carry a note saying which construction
			built it, because "built" on the \`EMPTY\` row and "built" on the
			\`REDUCED\` row are not the same construction.
		</span>
		<span class="apparatus-matrix-sheet__caption-source">
			<span class="apparatus-matrix-sheet__caption-key">SOURCE:</span>
			<span class="apparatus-matrix-sheet__caption-value apparatus-matrix-sheet__caption-value--code">
				SOURCE/CONTENT/SPECIMEN/APPARATUS.TS
			</span>
		</span>
	</figcaption>

	<div class="apparatus-matrix-sheet__register">
		${renderComponent($$result, "RecordLedger", $$RecordLedger, {
		"rows": Figures,
		"columns": 2,
		"register": Matrix
	})}
	</div>

	
	<div class="apparatus-matrix-sheet__improvements">
		<p class="apparatus-matrix-sheet__notes-head">
			<span class="apparatus-matrix-sheet__notes-label">
				IMPROVEMENTS:
			</span>
			<span class="apparatus-matrix-sheet__notes-count">
				${Improvements$6.length} BEHAVIOURS THE MATRIX REVEALED
			</span>
		</p>

		${Improvements$6.map((Improvement) => renderTemplate`<article class="apparatus-matrix-sheet__improvement">
				<header class="apparatus-matrix-sheet__improvement-head">
					<span class="apparatus-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="apparatus-matrix-sheet__improvement-name">
						${Improvement.component}
					</span>
					<span class="apparatus-matrix-sheet__improvement-rule" aria-hidden="true">
						/
					</span>
					<span class="apparatus-matrix-sheet__improvement-from">
						${Improvement.from}
					</span>
				</header>

				<p class="apparatus-matrix-sheet__improvement-found">
					<span class="apparatus-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Improvement.found}
				</p>

				<p class="apparatus-matrix-sheet__improvement-built">
					<span class="apparatus-matrix-sheet__improvement-key">
						BUILT:
					</span>${" "}
					${Improvement.built}
				</p>
			</article>`)}
	</div>

	
	<div class="apparatus-matrix-sheet__observations">
		<p class="apparatus-matrix-sheet__notes-head">
			<span class="apparatus-matrix-sheet__notes-label">OBSERVED:</span>
			<span class="apparatus-matrix-sheet__notes-count">
				${Observations$6.length} THINGS THIS CARD DID NOT FIX
			</span>
		</p>

		${Observations$6.map((Observation) => renderTemplate`<article class="apparatus-matrix-sheet__observation">
				<header class="apparatus-matrix-sheet__observation-head">
					<span class="apparatus-matrix-sheet__improvement-mark" aria-hidden="true">
						#
					</span>
					<span class="apparatus-matrix-sheet__improvement-name">
						${Observation.component}
					</span>
				</header>

				<p class="apparatus-matrix-sheet__improvement-found">
					<span class="apparatus-matrix-sheet__improvement-key">
						FOUND:
					</span>${" "}
					${Observation.found}
				</p>

				<p class="apparatus-matrix-sheet__improvement-built">
					<span class="apparatus-matrix-sheet__improvement-key">
						OWNER:
					</span>${" "}
					${Observation.owner}
				</p>
			</article>`)}
	</div>

	
	<div class="apparatus-matrix-sheet__columns">
		<p class="apparatus-matrix-sheet__notes-head">
			<span class="apparatus-matrix-sheet__notes-label">
				BY CONDITION:
			</span>
			<span class="apparatus-matrix-sheet__notes-count">
				HOW MANY OF THE ${Rows$9.length} PARTS HOLD EACH ONE
			</span>
		</p>

		<ul class="apparatus-matrix-sheet__column-list">
			${Columns$9.map((Column) => renderTemplate`<li class="apparatus-matrix-sheet__column"${addAttribute(BuiltIn$7(Column) === Rows$9.length ? "built" : "partial", "data-disposition")}>
					<span class="apparatus-matrix-sheet__column-label">
						${Column.label}
					</span>
					<span class="apparatus-matrix-sheet__column-count">
						${BuiltIn$7(Column)} / ${Rows$9.length}
					</span>
				</li>`)}
		</ul>
	</div>
</figure>`;
}, "/Source/Component/Specimen/SpecimenApparatusMatrix.astro", void 0);
// Source/pages/Specimen.astro
var Specimen_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Specimen,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://editor.land");
var $$Specimen = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Specimen;
	const MetaTitle = "Specimen | Code Editor Land";
	const MetaDescription = `The document's own parts, printed: the sheet's ${PartCount} parts, each in the disposition it is filed under; ${PrintedParts.length} of them mounted live at 1:1 with their contracts; the ${AbsentCount} parts no page can print, stated as absences; the adverse states composed; the gallery's index of all ${FamilyCount} bands with the figure each matrix counted; the ${MatrixFamilies} family chapters, each a state matrix with its live rows, the behaviours it produced and the observations it did not fix; the verdict on all ${Verdicts$1.length} Dynamic parts; and the ${Material.length} things the site is printed with.`;
	const Printed = PrintedParts;
	const Absent = Parts.filter((Part) => Part.disposition === "absent");
	const RegisterRows = Register({
		Parts: PartCount,
		Printed: PrintedCount,
		Absent: AbsentCount,
		Folded: FoldedCount,
		Kinds: Kinds.length
	});
	const CountedRegister = RegisterOf("REGISTER", RegisterRows);
	const Entries = await getCollection("blog");
	const Newest = [...Entries].sort((A, B) => A.data.publishedAt.localeCompare(B.data.publishedAt)).at(-1);
	const LongestTitle = Entries.reduce((Longest, Entry) => Entry.data.title.length > Longest.length ? Entry.data.title : Longest, Entries[0]?.data.title ?? "UNAVAILABLE");
	const Dated = Measurements.find((Row) => Row.asOf !== void 0)?.asOf ?? "UNAVAILABLE";
	const AgeInDays = (AsOf) => {
		const Then = (/* @__PURE__ */ new Date(`${AsOf}T00:00:00Z`)).getTime();
		const Now = Date.now();
		if (Number.isNaN(Then)) return "UNAVAILABLE";
		return `${Math.max(0, Math.round((Now - Then) / 864e5))} DAYS`;
	};
	const StateCells = States({
		LongestTitle,
		AsOf: Dated,
		Age: AgeInDays(Dated),
		RouteCount: Totals.Routes
	});
	const TierRows = [
		PortalData.Cloud,
		PortalData.Provider,
		PortalData.LocalFirst,
		PortalData.Enterprise
	].flatMap((Tier) => Tier ? [Tier] : []).map((Tier) => ({
		tier: Tier.Title,
		protocol: Tier.Protocol ?? "UNAVAILABLE",
		badge: Tier.Badge ?? "UNAVAILABLE",
		features: String(Tier.Feature.length)
	}));
	const TierColumns = [
		{
			Header: "TIER",
			Key: "tier"
		},
		{
			Header: "PROTOCOL",
			Key: "protocol"
		},
		{
			Header: "BADGE",
			Key: "badge"
		},
		{
			Header: "FEATURES",
			Key: "features"
		}
	];
	LoadServerNamespace("home");
	LoadServerNamespace("account");
	const Properties = ItemsOf(GetI18n());
	const Portal = PortalPage(GetI18n());
	const TrailItems = [{
		label: "/HOME",
		href: "/"
	}, { label: "/SPECIMEN" }];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"Title": MetaTitle,
		"Description": MetaDescription,
		"Url": Astro.url.href,
		"Language": "en"
	}, {
		"default": ($$result) => renderTemplate`
	

	${renderComponent($$result, "Trail", $$Trail, {
			"trail": TrailItems,
			"class": "specimen-page__trail"
		})}

	${renderComponent($$result, "SurfaceShell", $$SurfaceShell, {
			"index": Head.index,
			"title": Head.title,
			"standfirst": Head.proposition,
			"states": [Row$1("SHEET", "VERIFIED")]
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Gallery,
			id: "gallery"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenFamilies", $$SpecimenFamilies, {
			"families": Families,
			"label": "GALLERY",
			"count": `${FamilyCount} BANDS`,
			"empty": "No band is filed, so the gallery states that it has nothing to index rather than printing a contents list with no contents."
		})}

			${maybeRenderHead($$result)}<p class="specimen-page__note">
				${FamilyCount} bands: ${MatrixCellCount} cells of state matrix
				printed across ${MatrixRowCount} live rows, plus the sheet's own
				apparatus, the material and the closing register. Every figure is
				the family module's own export - a component added to a family
				moves the row above it in the same edit, and the index cannot
				claim a count the matrix beside it does not print.
				${` `}The row's \`argues\` line is the family's question, and its
				\`read\` line is what the band prints: a reader who reads only this
				band has seen the shape of the document.
				${` `}The conditions every matrix asks, and every component's answer
				to each, are collected on one page:${" "}
				<a class="specimen-page__link" href="/Specimen/States">
					/SPECIMEN/STATES
				</a>${" "}
				- the term sheet this index is the table of contents for.
				${` `}The occasions behind the state changes these bands print - and
				the intervals and curves they cost - are the motion register:${" "}
				<a class="specimen-page__link" href="/Motion">
					/MOTION
				</a>
				. A family chapter shows its alternatives and its adverse states;
				the exhaustive cross-family matrix and the motion register are the
				two instruments it hands over rather than reprints.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Sheet,
			id: "sheet"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenSheet", $$SpecimenSheet, {
			"rows": SheetRows,
			"label": "SHEET",
			"count": `${PartCount} PARTS`,
			"empty": "No part is filed, so there is nothing on this sheet. A specimen sheet with no parts is a document that has not been written yet, not a page that failed to load."
		})}

			<p class="specimen-page__note">
				The sheet indexes the document's parts - the gallery above
				indexes the sheet's bands - and it is the page's adverse state
				at once: a part that cannot be printed keeps its cell, and the
				cell says so.
				${` ${PartCount} `} cells, ${` ${PrintedCount} `} of them printed
				and
				${` ${AbsentCount} `} of them stated.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Plates,
			id: "plates"
		} }, { "default": ($$result) => renderTemplate`${PrintedCount === 0 ? renderTemplate`${renderComponent($$result, "ShellState", $$ShellState, {
			"kind": "empty",
			"index": "PLATES / 00",
			"statement": "No part on this sheet can be printed, so the band holds no plate.",
			"cause": "Every part is either absent or folded, and the sheet states each one's reason in THE ABSENCES below rather than printing a stage with nothing on it.",
			"next": {
				label: "READ THE ABSENCES",
				href: "#absences"
			},
			"note": "SOURCE: CONTENT/SPECIMEN/PARTS.TS"
		})}` : renderTemplate`<div class="specimen-page__plates">
					${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
			"part": Printed[0],
			"caption": "Two of the badge's four variants. The `default` variant is the inverted one, and an inverted surface on this site belongs to the thing the reader clicks - so the sheet prints the two light variants and leaves the inverted one to the pages that have an action.",
			"source": "SOURCE/COMPONENT/DYNAMIC/DYNAMICBADGE.TSX"
		}, { "default": ($$result) => renderTemplate`
						<div class="specimen-page__row">
							${renderComponent($$result, "DynamicBadge", DynamicBadge, { "Content": {
			Text: "PROTOCOL: gRPC",
			Variant: "secondary"
		} })}
							${renderComponent($$result, "DynamicBadge", DynamicBadge, { "Content": {
			Text: "LICENSE: CC0",
			Variant: "outline"
		} })}
						</div>
					` })}

					${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
			"part": Printed[1],
			"caption": "The label states its own two conditions on itself: `aria-required` and `aria-disabled` travel with the label, not only with the control it names. The field beside it is a specimen field, not a form - nothing here submits anywhere.",
			"source": "SOURCE/COMPONENT/DYNAMIC/DYNAMICLABEL.TSX"
		}, { "default": ($$result) => renderTemplate`
						<div class="specimen-page__field-set">
							<div class="specimen-page__field-row">
								${renderComponent($$result, "DynamicLabel", DynamicLabel, {
			"Content": {
				Text: "EMAIL",
				Required: true
			},
			"HTMLFor": "specimen-field"
		})}
								<input class="specimen-page__input" id="specimen-field" type="email" value="reader@editor.land" readonly>
							</div>
							<div class="specimen-page__field-row">
								${renderComponent($$result, "DynamicLabel", DynamicLabel, {
			"Content": {
				Text: "HANDLE",
				Disabled: true
			},
			"HTMLFor": "specimen-field-disabled"
		})}
								<input class="specimen-page__input" id="specimen-field-disabled" type="text" value="UNAVAILABLE" disabled readonly>
							</div>
						</div>
					` })}

					${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
			"part": Printed[2],
			"caption": "Three sections on one Jelly card, on the creme field - where a card lies on a page. The stage is the field rather than the white insert, because a white card on a white stage is a card inside a box.",
			"source": "SOURCE/COMPONENT/DYNAMIC/DYNAMICCARD.TSX",
			"stage": "field"
		}, { "default": ($$result) => renderTemplate`
						${renderComponent($$result, "DynamicCard", DynamicCard, { "Sections": {
			Header: {
				title: "RELEASE_01",
				description: "One card, three sections, and a state at its foot."
			},
			Body: {
				title: "WHAT IT CARRIES",
				description: "A header with a title and a description, a body with a second title and its prose, and a footer for the one thing the card is for."
			},
			Footer: { content: "STATUS: UNAVAILABLE CHANNEL: PUBLIC" }
		} })}
					` })}

					${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
			"part": Printed[3],
			"caption": "The four connection tiers, read across. The protocol spines are the only place in the tree that states them, and until this plate no page printed them - the portal reads the tiers one per band, and this plate reads them as a set.",
			"source": "SOURCE/COMPONENT/DYNAMIC/INTERFACE/CONTENT/PAGE/PORTALDATA.TS"
		}, { "default": ($$result) => renderTemplate`
						${renderComponent($$result, "DynamicTable", DynamicTable, { "Content": {
			Columns: TierColumns,
			Data: TierRows
		} })}
					` })}

					${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
			"part": Printed[4],
			"caption": "One string, parsed: a blank line is a paragraph and a backtick is code. The island ships only where the parser is read, so the plate mounts it lazily rather than on every visit to the sheet.",
			"source": "SOURCE/COMPONENT/DYNAMIC/DYNAMICRICHTEXT.TSX"
		}, { "default": ($$result) => renderTemplate`
						${renderComponent($$result, "DynamicRichText", DynamicRichText, {
			"client:visible": true,
			"Text": "A record states what it is before it states what it wants.\n\nThe second paragraph is the proposition, and `TARGET:` is a field label.",
			"ClassName": "specimen-page__prose",
			"client:component-hydration": "visible",
			"client:component-path": "/Source/Component/Dynamic/DynamicRichText.tsx",
			"client:component-export": "DynamicRichText"
		})}
					` })}

					${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
			"part": Printed[5],
			"caption": "The newest entry in the collection, as a card. The card is fed by the collection rather than written here, so it cannot describe an article that does not exist.",
			"source": "SOURCE/COMPONENT/DYNAMIC/DYNAMICBLOGCARD.TSX",
			"stage": "field"
		}, { "default": ($$result) => renderTemplate`${Newest ? renderTemplate`${renderComponent($$result, "DynamicBlogCard", DynamicBlogCard, { "Post": {
			Slug: Newest.id,
			Title: Newest.data.title,
			Summary: Newest.data.summary,
			PublishedAt: Newest.data.publishedAt,
			Tags: Newest.data.tags,
			Author: Newest.data.author,
			ReadTime: Newest.data.readTime
		} })}` : renderTemplate`${renderComponent($$result, "ShellState", $$ShellState, {
			"kind": "empty",
			"index": "ARTICLE / 00",
			"statement": "The collection holds no entry, so the article card has nothing to print.",
			"cause": "A card fed by a collection prints what the collection holds. With no entries there is no card, and the plate says so rather than printing a card made of placeholders.",
			"next": {
				label: "READ THE ARCHIVE",
				href: "/Blog"
			},
			"surface": "bare"
		})}`}` })}

					${renderComponent($$result, "SpecimenPlate", $$SpecimenPlate, {
			"part": Printed[6],
			"caption": "The six properties the proof band carries, as records: three claimed, three filed against the pages that argue them. The homepage prints the six *elements* one band down and prints them as records of their own, so the claim grid has no page of its own - it is printed here, at 1:1, the way every part on this sheet is.",
			"source": "SOURCE/COMPONENT/DYNAMIC/PROPERTIES/GRID.ASTRO",
			"stage": "field"
		}, { "default": ($$result) => renderTemplate`
						${renderComponent($$result, "Grid", $$Grid, { "entries": Properties })}
					` })}
				</div>`}` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.TierRecord,
			id: "tier-record"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "TierSet", $$TierSet, {
			"layout": "dossier",
			"flush": true,
			"label": "Authentication Tiers",
			"tiers": Portal.tiers,
			"declarations": Portal.plan,
			"empty": {
				key: "ABSENT:",
				value: "NO TIER IS FILED",
				note: "The band prints the four tiers the portal's table resolves; a set of none would be stated here rather than drawn as an empty pair."
			}
		})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Absences,
			id: "absences"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "ShellRow", $$ShellRow, {
			"tracks": 2,
			"floor": "own",
			"class": "specimen-page__absences"
		}, { "default": ($$result) => renderTemplate`${Absent.map((Part) => Part.absence === void 0 ? null : renderTemplate`<div class="specimen-page__absence">
							${renderComponent($$result, "SurfaceAbsent", $$SurfaceAbsent, {
			"status": Part.absence.status,
			"wouldBe": Part.absence.wouldBe,
			"whyNot": Part.absence.whyNot,
			"next": Part.absence.next,
			"note": Part.absence.note
		})}
						</div>`)}` })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.States,
			id: "states"
		} }, { "default": ($$result) => renderTemplate`
			<div class="specimen-page__legend">
				<p class="specimen-page__legend-key">THE EIGHT WORDS:</p>
				${renderComponent($$result, "SurfaceChips", $$SurfaceChips, { "chips": Vocabulary })}
			</div>

			${renderComponent($$result, "ShellRow", $$ShellRow, {
			"tracks": 3,
			"floor": "own",
			"class": "specimen-page__states"
		}, { "default": ($$result) => renderTemplate`${StateCells.map((Cell) => renderTemplate`<div class="specimen-page__state">
						${renderComponent($$result, "ShellState", $$ShellState, {
			"kind": Cell.kind,
			"index": Cell.index,
			"statement": Cell.statement,
			"cause": Cell.cause,
			"next": Cell.next,
			"rows": Cell.rows,
			"shown": Cell.shown,
			"total": Cell.total,
			"value": Cell.value,
			"limit": Cell.limit,
			"asOf": Cell.asOf,
			"age": Cell.age,
			"keys": Cell.keys,
			"note": Cell.note,
			"surface": "bare"
		})}
					</div>`)}` })}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Field,
			id: "field"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenFieldMatrix", $$SpecimenFieldMatrix, {})}

			${renderComponent($$result, "SpecimenField", SpecimenField, {
			"client:visible": true,
			"client:component-hydration": "visible",
			"client:component-path": "/Source/Component/Specimen/SpecimenField.tsx",
			"client:component-export": "default"
		})}

			<p class="specimen-page__note">
				The matrix and the rows read one file: Content/Specimen/Field.ts
				states every cell's disposition, every row's state and the one
				line that says when it is right. A state added there appears on
				both - the matrix's figures and the rows' order - with no second
				edit, which is the same rule the parts table above follows.
				${` `}This band is not on /THE SHEET and that is a boundary
				rather than a gap: the sheet indexes the twelve Dynamic parts,
				one cell and one plate each, and this band is the first one
				about a family of primitives - ten components whose subject is
				their states, which a plate holding one part at 1:1 could not
				print.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Overlay,
			id: "overlay"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenOverlayMatrix", $$SpecimenOverlayMatrix, {})}

			${renderComponent($$result, "SpecimenOverlay", SpecimenOverlay, {
			"client:visible": true,
			"client:component-hydration": "visible",
			"client:component-path": "/Source/Component/Specimen/SpecimenOverlay.tsx",
			"client:component-export": "default"
		})}

			<p class="specimen-page__note">
				The matrix, the contract and the rows read one file each:
				Content/Specimen/Overlay.ts states every cell's disposition and
				every row's state, and Component/UI/Overlay.tsx states the five
				dismissals once for the whole family. A condition added to the
				data appears on the matrix's figures and in the rows' order with
				no second edit - the same rule /THE FIELD follows.
				${` `}This band is the second about a family rather than a part,
				and it is here rather than on /THE SHEET for the same boundary:
				the sheet indexes the twelve Dynamic parts, and a band whose
				subject is the two seconds after a click cannot stand on a plate
				holding one part at 1:1.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Display,
			id: "display"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenDisplayMatrix", $$SpecimenDisplayMatrix, {})}

			${renderComponent($$result, "SpecimenDisplay", SpecimenDisplay, {
			"client:visible": true,
			"client:component-hydration": "visible",
			"client:component-path": "/Source/Component/Specimen/SpecimenDisplay.tsx",
			"client:component-export": "default"
		})}

			<p class="specimen-page__note">
				The matrix, the verdicts and the rows read one file:
				Content/Specimen/Display.ts states every cell's disposition,
				both verdicts and every row's state. A condition added there
				appears on the matrix's figures, in the conditions' own list and
				in the rows' order with no second edit - the same rule /THE
				FIELD and /THE OVERLAY follow.
				${` `}This band is the third about a family rather than a part,
				and the first about the components the document only ever READS.
				That is why it carries a verdict section the other two do not
				need: Chart and Calendar are not mounted by any page, and a
				component that is neither used nor argued is a file waiting for
				someone.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Record,
			id: "record"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenRecordMatrix", $$SpecimenRecordMatrix, {})}

			${renderComponent($$result, "SpecimenRecord", $$SpecimenRecord, {})}

			<p class="specimen-page__note">
				The matrix, the improvements and the rows read one file:
				Content/Specimen/Record.ts states every cell's disposition,
				every behaviour the exploration produced with the condition that
				produced it, the three observations this card did not fix, and
				every row's state. A condition added there appears on the
				matrix's figures, in the columns' own list and in the rows'
				order with no second edit - the same rule /THE FIELD, /THE
				OVERLAY and /THE DISPLAY follow.
				${` `}This band is the fourth about a family rather than a part,
				and the first whose subject is trust rather than use: a reader
				does not touch a ledger, they check the project against it. That
				is why its improvements section exists where the other three
				families' bands do not need one - a fact that has lost its
				adverse state is a fact that lies, and a lie is the one defect
				this family cannot survive.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Narrative,
			id: "narrative"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenNarrativeMatrix", $$SpecimenNarrativeMatrix, {})}

			${renderComponent($$result, "SpecimenNarrative", $$SpecimenNarrative, {})}

			<p class="specimen-page__note">
				The matrix, the improvements and the rows read one file:
				Content/Specimen/Narrative.ts states every cell's disposition,
				every behaviour the exploration produced with the condition that
				produced it, the four observations this card did not fix, and
				every row's state. A condition added there appears on the
				matrix's figures, in the columns' own list and in the rows'
				order with no second edit - the same rule /THE FIELD, /THE
				OVERLAY, /THE DISPLAY and /THE RECORD follow.
				${` `}This band is the fifth about a family rather than a part,
				and the first whose subject is a SENTENCE: a ledger is checked, a
				display is read, an overlay is dismissed, and a narrative block is
				the thing a reader is told. That is why its improvements section
				carries the three behaviours the brief named by hand - a stage
				that can advance, a well that can wrap long lines, a figure that
				can open - and why each of them is a prop of the block itself
				rather than a wrapper around it.
				${` `}${Specimens.length} rows, ${` `}four groups, and not
				one of them is a screenshot: every state is mounted live, because
				a picture of a state cannot be composed with.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Frame,
			id: "frame"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenFrameMatrix", $$SpecimenFrameMatrix, {})}

			${renderComponent($$result, "SpecimenFrame", $$SpecimenFrame, {})}

			<p class="specimen-page__note">
				The matrix, the improvements and the rows read one file:
				Content/Specimen/Frame.ts states every cell's disposition,
				every behaviour the exploration produced with the condition that
				produced it, the four observations this card did not fix, and
				every row's arm. A condition added there appears on the
				matrix's figures, in the columns' own list and in the rows'
				order with no second edit - the same rule /THE FIELD, /THE
				OVERLAY, /THE DISPLAY, /THE RECORD and /THE NARRATIVE follow.
				${` `}This band is the sixth about a family rather than a part,
				and the first whose subject is not what the document says but
				what it sits in. That is why its five compositions are columns
				of the matrix and not a paragraph: a page with no rail, a page
				with two, a shell inside a shell, a pane pair at 640px and a
				plate with no image are not states a component can be in - they
				are the frame's own worst combinations, and a frame that
				survives them is a frame whose design is real.
				${` `}${Specimens$1.length} rows, seven groups, and not one of
				them is a screenshot: every composition is mounted live,
				because a picture of a shell cannot be re-composed with.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Reading,
			id: "reading"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenReadingMatrix", $$SpecimenReadingMatrix, {})}

			${renderComponent($$result, "SpecimenReading", $$SpecimenReading, {})}

			<p class="specimen-page__note">
				The matrix, the improvements and the rows read one file:
				Content/Specimen/Reading.ts states every cell's disposition,
				every behaviour the exploration produced with the condition that
				produced it, the four observations this card did not fix, and
				every row's arm. A condition added there appears on the matrix's
				figures, in the columns' own list and in the rows' order with no
				second edit - the same rule /THE FIELD, /THE OVERLAY, /THE
				DISPLAY, /THE RECORD, /THE NARRATIVE and /THE FRAME follow.
				${` `}This band is the seventh about a family rather than a part,
				and the first whose subject is not what the document says, sits in
				or is believed for, but whether a reader can FIND it: a rail that
				says where you are in the manual, a contents list that says where
				you are in the page, a folio that says where you have got to. That
				is why its six named compositions are columns of the matrix and
				not a paragraph - a document with one section, a document with
				ninety, a heading wider than the rail, an article with no summary,
				a foot with no cross-references and a strip at 640px are not states
				a block can be in; they are the furniture's own worst
				combinations, and furniture that survives them is furniture whose
				design is real.
				${` `}${Specimens$2.length} rows, six groups, and not one of them
				is a screenshot: every state is mounted live, because a picture of
				a state cannot be composed with.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Composition,
			id: "composition"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenCompositionMatrix", $$SpecimenCompositionMatrix, {})}

			${renderComponent($$result, "SpecimenComposition", $$SpecimenComposition, {})}

			<p class="specimen-page__note">
				The matrix, the verdicts and the rows read one file:
				Content/Specimen/Composition.ts states every cell's
				disposition, every part's verdict with the importers the tree
				has at this commit, every behaviour the exploration produced,
				the five observations this card did not fix, and every row's
				arm. A condition added there appears on the matrix's figures,
				in the columns' own list and in the rows' order with no second
				edit - the same rule /THE FIELD, /THE OVERLAY, /THE DISPLAY,
				/THE RECORD, /THE NARRATIVE, /THE FRAME and /THE READING
				follow.
				${` `}This band is the eighth about a family rather than a part,
				and the first that has to argue a LAYER rather than a block:
				of the ${Verdicts$1.length} \`Dynamic/*\` parts, ${LabCount} are
				mounted only by this sheet and ${OrphanCount} by nothing at
				all. That is why its verdicts section exists where the other
				seven families' bands do not need one - a part with no
				importer is not a design defect, it is a decision the owner
				has not made yet, and this sheet's job is to print the
				evidence for the decision rather than to make it.
				${` `}${SpecimenCount} rows, eight groups, and not one
				of them is a screenshot: every composition is mounted live,
				because a picture of a hero cannot be re-composed with.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Small,
			id: "small"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenSmallMatrix", $$SpecimenSmallMatrix, {})}

			${renderComponent($$result, "SpecimenSmall", $$SpecimenSmall, {})}

			<p class="specimen-page__note">
				The matrix, the improvements and the rows read one file:
				Content/Specimen/Small.ts states every cell's disposition,
				every behaviour the exploration produced with the condition
				that produced it, the five observations this card did not fix,
				and every row's arm. A condition added there appears on the
				matrix's figures, in the columns' own list and in the rows'
				order with no second edit - the same rule /THE FIELD, /THE
				OVERLAY, /THE DISPLAY, /THE RECORD, /THE NARRATIVE, /THE
				FRAME, /THE READING and /THE COMPOSITION follow.
				${` `}This band is the ninth about a family rather than a part,
				and the first whose subject is the page a reader reaches when
				they cannot get in. That is why its seven compositions are
				columns of the matrix and not a paragraph - signed out,
				signing in, signed in, expired, denied, a failed submit and a
				missing clause are not states a block can be in; they are the
				states these pages are READ in, and a small surface that
				survives them is a small surface whose design frame is real.
				${` `}${Specimens$3.length} rows, six groups, and not one of
				them is a screenshot: every state is mounted live, because a
				picture of a locked-out page cannot be re-composed with.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Apparatus,
			id: "apparatus"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenApparatusMatrix", $$SpecimenApparatusMatrix, {})}

			${renderComponent($$result, "SpecimenApparatus", $$SpecimenApparatus, {})}

			<p class="specimen-page__note">
				The matrix, the improvements and the rows read one file:
				Content/Specimen/Apparatus.ts states every cell's disposition,
				every behaviour the exploration produced with the cell that
				produced it, the five observations this card did not fix, and
				every row's arm. A condition added there appears on the matrix's
				figures, in the columns' own list and in the rows' order with no
				second edit - the same rule /THE FIELD, /THE OVERLAY, /THE
				DISPLAY, /THE RECORD, /THE NARRATIVE, /THE FRAME, /THE READING,
				/THE COMPOSITION and /THE SMALL SURFACES follow.
				${` `}This band is the tenth about a family rather than a part, and
				the first whose subject is what the document does when it is
				working: a motion that explains a change, a specimen that shows
				one, a head that states one, a provider that carries one. That is
				why its seven compositions are columns of the matrix and not a
				paragraph - reduced motion, no trigger, no image, no logo,
				unfurled, offline and unconfigured are not states a block is
				styled for; they are the conditions under which the apparatus
				either tells the truth or lies by omission.
				${` `}${SpecimenCount$1} rows, seven groups, and not one of
				them is a screenshot: every state is mounted live, and the three
				that cannot be mounted - the head, the two providers and the
				pageview walker - print the contract they expose rather than a
				picture of a context.
			</p>
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Material,
			id: "material"
		} }, { "default": ($$result) => renderTemplate`
			${renderComponent($$result, "SpecimenMaterial", $$SpecimenMaterial, {
			"items": Material,
			"label": "MATERIAL",
			"count": `${Material.length} SPECIMENS`,
			"empty": "No specimen is filed, so the strip prints nothing. The material is not a preference that can be missing: it is read from the token sheet, and a strip with no rows is a build that lost the file."
		})}
		` })}

		${renderComponent($$result, "RecordBand", $$RecordBand, { "band": {
			...Bands.Register,
			id: "register"
		} }, {
			"default": ($$result) => renderTemplate`
			<div class="specimen-page__register">
				${renderComponent($$result, "RecordLedger", $$RecordLedger, {
				"rows": RegisterRows,
				"columns": 2,
				"register": CountedRegister
			})}
			</div>

			
		`,
			"foot": ($$result) => renderTemplate`${renderComponent($$result, "Onward", $$Onward, {
				"slot": "foot",
				"rows": Onward.rows,
				"copy": Onward.copy
			})}`
		})}
	` })}
`,
		"Header": ($$result) => renderTemplate`${renderComponent($$result, "Header", Header, {
			"client:load": true,
			"slot": "Header",
			"client:component-hydration": "load",
			"client:component-path": "/Source/Component/Layout/Header.tsx",
			"client:component-export": "Header"
		})}`
	})}`;
}, "/Source/pages/Specimen.astro", void 0);
var $$file = "D:/Developer/Application/CodeEditorLand/Site/Source/pages/Specimen.astro";
var $$url = "/Specimen";
// \0virtual:astro:page:Source/pages/Specimen@_@astro
var page = () => Specimen_exports;
export { page };

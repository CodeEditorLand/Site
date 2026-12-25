import React from "react";
import { a as StampWordInk, i as ROUTE_KEYWORD_INK, n as GLYPH_INK, r as KeywordInk } from "./SemanticColor_iyZ3TxI8.mjs";
import { rt as MarkOf } from "./Base_CTcmA8IC.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// Source/Component/Brand/SemanticLedger.tsx
/**
* Render one stamp segment: exact keyword match first, then per-word ink
* (SideCar PREBUILT/BINARY/TRIPLE/PER/TARGET), then ink fallback.
*/
var RenderStampSegment = (Segment) => {
	const Whole = KeywordInk(Segment);
	if (Whole) return /* @__PURE__ */ jsx("span", {
		style: { color: Whole },
		children: Segment
	});
	const Words = Segment.split(/\s+/);
	const WordInks = Words.map((Word) => StampWordInk(Word));
	if (Words.length > 1 && WordInks.every((Ink) => Ink !== null)) return Words.map((Word, WordIndex) => /* @__PURE__ */ jsxs("span", { children: [WordIndex > 0 && " ", /* @__PURE__ */ jsx("span", {
		style: { color: WordInks[WordIndex] ?? "var(--CardForeground)" },
		children: Word
	})] }, WordIndex));
	return /* @__PURE__ */ jsx("span", {
		style: { color: StampWordInk(Segment) ?? "var(--CardForeground)" },
		children: Segment
	});
};
/** 〈KEYWORD〉 with gray brackets and keyword-colored text inside. */
var StampText = ({ Line, className }) => {
	const Segments = Line.split(" + ");
	return /* @__PURE__ */ jsxs("span", {
		className,
		children: [
			/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				style: { color: GLYPH_INK },
				children: "〈"
			}),
			Segments.map((Segment, Index) => /* @__PURE__ */ jsxs(React.Fragment, { children: [Index > 0 && /* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				style: { color: "var(--MuteForeground)" },
				children: " + "
			}), RenderStampSegment(Segment)] }, Index)),
			/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				style: { color: GLYPH_INK },
				children: "〉"
			})
		]
	});
};
var ROUTE_SHAPE = /^\//;
/**
* `/KEY:VALUE` route row: the mark layer's slash, the key in the route ink, the
* mark layer's colon, the value in ink.
*
* The marks print their own `--mark-gap` (`Mark/_Punctuation.scss`): the slash
* opens the line and the colon closes the key, so each takes one gap on one
* side. This renderer prints no space of its own - the old one printed the
* slash against the key (`/COMPAT: VS CODE`) while the roadmap printed it with
* a word space (`/ CHANNEL`), and that is the drift the mark layer removes.
*/
var RouteText = ({ Line, className }) => {
	if (!ROUTE_SHAPE.test(Line)) return /* @__PURE__ */ jsx("span", {
		className,
		children: /* @__PURE__ */ jsx("span", {
			className: "opacity-70",
			children: Line
		})
	});
	const Body = Line.slice(1);
	const ColonIndex = Body.indexOf(":");
	if (ColonIndex === -1) return /* @__PURE__ */ jsxs("span", {
		className,
		children: [/* @__PURE__ */ jsx("span", {
			className: "MarkSlash",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", {
			style: { color: ROUTE_KEYWORD_INK },
			children: Body
		})]
	});
	return /* @__PURE__ */ jsxs("span", {
		className,
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "MarkSlash",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("span", {
				style: { color: ROUTE_KEYWORD_INK },
				children: Body.slice(0, ColonIndex)
			}),
			/* @__PURE__ */ jsx("span", {
				className: "MarkColon",
				style: { color: ROUTE_KEYWORD_INK },
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("span", {
				style: { color: "var(--CardForeground)" },
				children: Body.slice(ColonIndex + 1)
			})
		]
	});
};
/** STATUS: ink label + the value in the record's ink, with the state's square.
*
*  The square is the mark layer's (`Mark/_Square.scss`) at the row's step, and
*  it is not optional for a state: §1.5 asks a status to carry a marker beside
*  the word, because a status that renders exactly like an ordinary fact has
*  lost its state. This renderer used to print the value alone and rely on
*  `FieldRecordStatus` for the shape - which left the specimen label, its only
*  consumer, printing `STATUS: ACTIVE` with no mark at all. Both renderers now
*  read `MarkOf()` (`Surface/State.ts`), so one word prints one shape wherever
*  a `STATUS:` row appears.
*
*  The ink follows the tone: `quiet` steps to the muted foreground, everything
*  else is the record's own ink. The colon is the mark layer's
*  (`Mark/_Punctuation.scss`) and prints the gap - this renderer writes no
*  space, so the row reads `STATUS: VALUE` at `--mark-gap` like every other
*  colon on the site.
*/
var StatusText = ({ value, tone, className }) => {
	const Mark = MarkOf(value, tone);
	const ValueColor = Mark.tone === "quiet" ? "var(--MuteForeground)" : "var(--CardForeground)";
	return /* @__PURE__ */ jsxs("span", {
		className,
		children: [/* @__PURE__ */ jsxs("span", {
			style: { color: "var(--CardForeground)" },
			children: ["STATUS", /* @__PURE__ */ jsx("span", {
				className: "MarkColon",
				"aria-hidden": "true"
			})]
		}), /* @__PURE__ */ jsxs("span", {
			style: { color: ValueColor },
			children: [Mark.marked ? /* @__PURE__ */ jsx("span", {
				className: "MarkSquare",
				"data-mark-size": Mark.attested ? "attested" : "rest",
				"data-mark-fill": Mark.fill,
				"data-mark-tone": Mark.tone,
				"data-mark-inline": "true",
				style: { color: ValueColor },
				"aria-hidden": "true"
			}) : null, value]
		})]
	});
};
export { StampText as n, StatusText as r, RouteText as t };

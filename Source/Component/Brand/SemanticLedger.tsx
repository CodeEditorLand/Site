import React from "react";

import {
	GLYPH_INK,
	INK,
	KeywordInk,
	PlatformDescriptionParts,
	ROUTE_KEYWORD_INK,
	StampWordInk,
} from "../../Function/Theme/SemanticColor";

import { MarkOf } from "../Surface/State.js";

import type { StatusTone } from "../../Content/Record/FieldRecord.js";

/**
 * SemanticLedger - character-level color renderers for the field-record
 * grammar (C17 collage method).
 *
 * StampText:   〈KEYWORD〉 -> gray bracket glyphs, keyword-colored text.
 *              "RUST + TAURI" style joins color each side, the "+" separator
 *              in the glyph ink like the brackets.
 * RouteText:   /KEYWORD:VALUE -> gray slash, sky-blue keyword, ink rest.
 *              Lines without route shape render as plain muted ink.
 * StatusText:  "STATUS:" ink, the value in the record's ink, and the state's
 *              square from `MarkOf()` - the attested tone is a shape, never a
 *              hue, and a status that prints like an ordinary fact has lost its
 *              state.
 * PlatformDescriptionText: platform keyword chips colored per map.
 */

export interface StampTextProps {
	Line: string;

	className?: string;
}

/**
 * Render one stamp segment: exact keyword match first, then per-word ink
 * (SideCar PREBUILT/BINARY/TRIPLE/PER/TARGET), then ink fallback.
 */
const RenderStampSegment = (Segment: string): React.ReactNode => {
	const Whole = KeywordInk(Segment);

	if (Whole) {
		return <span style={{ color: Whole }}>{Segment}</span>;
	}

	const Words = Segment.split(/\s+/);

	const WordInks = Words.map((Word) => StampWordInk(Word));

	if (Words.length > 1 && WordInks.every((Ink) => Ink !== null)) {
		return Words.map((Word, WordIndex) => (
			<span key={WordIndex}>
				{WordIndex > 0 && " "}
				<span
					style={{
						color: WordInks[WordIndex] ?? "var(--CardForeground)",
					}}
				>
					{Word}
				</span>
			</span>
		));
	}

	return (
		<span
			style={{
				color: StampWordInk(Segment) ?? "var(--CardForeground)",
			}}
		>
			{Segment}
		</span>
	);
};

/** 〈KEYWORD〉 with gray brackets and keyword-colored text inside. */
export const StampText: React.FC<StampTextProps> = ({ Line, className }) => {
	const Segments = Line.split(" + ");

	return (
		<span className={className}>
			<span aria-hidden="true" style={{ color: GLYPH_INK }}>
				〈
			</span>
			{Segments.map((Segment, Index) => (
				<React.Fragment key={Index}>
					{Index > 0 && (
						<span aria-hidden="true" style={{ color: GLYPH_INK }}>
							{" + "}
						</span>
					)}

					{RenderStampSegment(Segment)}
				</React.Fragment>
			))}
			<span aria-hidden="true" style={{ color: GLYPH_INK }}>
				〉
			</span>
		</span>
	);
};

export interface RouteTextProps {
	Line: string;

	className?: string;
}

const ROUTE_SHAPE = /^\//;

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
export const RouteText: React.FC<RouteTextProps> = ({ Line, className }) => {
	if (!ROUTE_SHAPE.test(Line)) {
		return (
			<span className={className}>
				<span className="opacity-70">{Line}</span>
			</span>
		);
	}

	const Body = Line.slice(1);

	const ColonIndex = Body.indexOf(":");

	if (ColonIndex === -1) {
		return (
			<span className={className}>
				<span className="MarkSlash" aria-hidden="true" />
				<span style={{ color: ROUTE_KEYWORD_INK }}>{Body}</span>
			</span>
		);
	}

	return (
		<span className={className}>
			<span className="MarkSlash" aria-hidden="true" />
			<span style={{ color: ROUTE_KEYWORD_INK }}>
				{Body.slice(0, ColonIndex)}
			</span>
			<span
				className="MarkColon"
				style={{ color: ROUTE_KEYWORD_INK }}
				aria-hidden="true"
			/>
			<span style={{ color: "var(--CardForeground)" }}>
				{Body.slice(ColonIndex + 1)}
			</span>
		</span>
	);
};

export interface StatusTextProps {
	value: string;

	/**
	 * The caller's register for a word the eight do not describe.
	 *
	 * A record's status value is not always a vocabulary word - `PUBLISHED`,
	 * `LOCAL-FIRST`, `SOURCE ACTIVE` - and the eight-word table cannot answer
	 * for one. The caller knows the tone it filed the value under, so it passes
	 * it, and `MarkOf()` uses it ONLY then: for the eight the table decides and
	 * a caller's tone cannot disagree with the word.
	 */
	tone?: StatusTone;

	/**
	 * Kept for compatibility. It used to tint the value green; the attested tone
	 * is a shape now (the square), never the accent, so this changes nothing -
	 * and a caller that still states it is not broken by the change.
	 */
	active?: boolean;

	className?: string;
}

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
export const StatusText: React.FC<StatusTextProps> = ({
	value,
	tone,
	className,
}) => {
	const Mark = MarkOf(value, tone);

	const ValueColor =
		Mark.tone === "quiet"
			? "var(--MuteForeground)"
			: "var(--CardForeground)";

	return (
		<span className={className}>
			<span style={{ color: "var(--CardForeground)" }}>
				STATUS
				<span className="MarkColon" aria-hidden="true" />
			</span>
			<span style={{ color: ValueColor }}>
				{Mark.marked ? (
					<span
						className="MarkSquare"
						data-mark-size={Mark.attested ? "attested" : "rest"}
						data-mark-fill={Mark.fill}
						data-mark-tone={Mark.tone}
						data-mark-inline="true"
						style={{ color: ValueColor }}
						aria-hidden="true"
					/>
				) : null}
				{value}
			</span>
		</span>
	);
};

export interface PlatformDescriptionTextProps {
	Text: string;

	className?: string;
}

/** Platform chips: keyword-colored segments, separators stay ink. */
export const PlatformDescriptionText: React.FC<
	PlatformDescriptionTextProps
> = ({ Text, className }) => (
	<span className={className}>
		{PlatformDescriptionParts(Text).map((Part, Index) => (
			<span
				key={Index}

				style={{
					color: Part.Ink ?? "var(--CardForeground)",
				}}
			>
				{Part.Text}
			</span>
		))}
	</span>
);

export { INK };

import React from "react";

import { cn } from "../UI/Utility";

import { EvidenceOf, HasSource } from "./Evidence.js";

/**
 * FieldRecordEvidence - the raw evidence media: one photograph in the site's one
 * frame, and the arms it has when there is no photograph.
 *
 * ─── A PLATE IS EVIDENCE, NOT DECORATION ──────────────────────────────────
 * The block renders one photograph, `object-fit: cover`, with no text on it. It
 * is the counterweight to a record's claim: the record says what is true and the
 * plate shows what was seen. `RecordFigure`'s contract already forbids a text
 * overlay - a picture with a caption across it is a poster - which is why the
 * caption and the provenance are the *caller's* figcaption and never this
 * block's.
 *
 * ─── AND A PLATE THAT IS NOT THERE IS STILL A PLATE ───────────────────────
 * `<img src="">` draws a broken-image glyph inside a 40dvh panel, the caption
 * underneath describes a plate that is not there, and the panel's whole 51% of
 * the pair becomes a browser error message. A broken glyph is not an adverse
 * state; it is an absence the design never drew.
 *
 * So the block prints one of four arms, and the arm is RESOLVED rather than
 * trusted (`Brand/Evidence.ts`):
 *
 *   rest     the photograph, `object-fit: cover`, and no text on it;
 *   loading  the plate has not arrived: the same frame, the same measure, and
 *            three barred lines where the drawing will be. No spinner - the
 *            brief is explicit that the skeleton is drawn in the record grammar,
 *            and a spinner in a 51% panel is a machine apologising.
 *   absent   there is no photograph: the plate keeps its frame, its measure and
 *            its place in the pair, prints the grammar's `◎`, the row
 *            `PLATE: UNAVAILABLE` and - under it - the description that would
 *            have been the image's alt text. Nothing is invented and nothing is
 *            lost: the sentence a reader needs ("what would be here") is the
 *            sentence the alt already carried.
 *   failed   a capture was taken and did not arrive: the same frame, the same
 *            description, and the vocabulary's own word for it, `INTERRUPTED`.
 *
 * `absent` and `failed` are two arms and not one because the state table draws
 * them differently: `UNAVAILABLE` is hollow (the build does not know) and
 * `INTERRUPTED` is filled (an incident is known). Collapsing them would print
 * "not known" for "went wrong".
 *
 * ─── THE IMPOSSIBLE PAIR, NORMALISED ──────────────────────────────────────
 * This block used to fall into the absent arm when it was told
 * `state: "rest"` with no `src` - and print it under `data-plate="rest"`, so a
 * surface that showed `UNAVAILABLE` said in its markup that it was at rest. The
 * resolver answers `absent` for that pair, so the attribute and the words now
 * agree, and `data-plate` is the arm that actually rendered.
 *
 * A `src` that is set and fails to load is NOT one of these arms. It is a
 * runtime fact the browser discovers after paint, and this block ships no
 * JavaScript at all - it is printed by Astro with no hydration, so an `onError`
 * here would never run, and making it run would turn every plate on the site
 * into a client island. The page declares what it knows (`failed` when its own
 * capture pipeline reported a failure); a broken URL is a deployment defect, and
 * the browser's own alt text is what a reader gets until it is fixed.
 *
 * ─── ONE NAME PER IMAGE ───────────────────────────────────────────────────
 * The image carries `alt` and no `aria-label`: two names for one thing is the
 * same sentence twice, and `aria-label` wins, so the `alt` would be dead weight
 * in the accessible tree. The alt is the description and the only one. In the
 * arms with no photograph the frame is the image - `role="img"` with the
 * description as its accessible name - because that is exactly what a missing
 * image is to a screen reader: one thing, named.
 *
 * ─── NO NUMBER, NO INK, NO MOTION ─────────────────────────────────────────
 * Nothing here paints a colour of its own: the frame is the site's divider ink,
 * the `◎` is the mark layer's fallback glyph, the colon is the mark layer's, and
 * the word is the vocabulary's. A plate that has failed is not allowed to invent
 * an urgency of its own - the block that owns the record's tombstone (`RecordFigure`,
 * `RecordPlate`, `RecordHero`) prints the tone; this primitive prints the fact.
 */

export interface FieldRecordEvidenceProps {
	/**
	 * The image. Optional on purpose: a record whose evidence has not been shot
	 * passes nothing and gets the absent arm rather than a broken glyph.
	 */
	src?: string;

	/**
	 * The image's description - and, when there is no image, the description of
	 * what the plate would have shown. Required in every arm: an uncaptioned
	 * figure is decoration, and an unexplained absence is a hole.
	 */
	alt: string;

	/** The crop's anchor, for the `object-position` of a real photograph. */
	position?: string;

	/**
	 * The plate's state, where the caller knows it. `absent` is also derived
	 * from an empty `src`, so a caller that has nothing to pass passes nothing;
	 * `rest` with nothing to rest on resolves to `absent` rather than printing a
	 * frame that claims a photograph it does not have.
	 */
	state?: "rest" | "loading" | "absent" | "failed";

	className?: string;
}

const FieldRecordEvidence: React.FC<FieldRecordEvidenceProps> = ({
	src,
	alt,
	position = "center",
	state,
	className,
}) => {
	const Reading = EvidenceOf(state, HasSource(src));

	if (Reading.arm === "rest" && HasSource(src)) {
		return (
			<div
				className={cn("overflow-hidden", className)}
				style={{ borderRadius: 0 }}
				data-plate="rest"
			>
				<img
					src={src}
					alt={alt}
					className="block h-full w-full"
					style={{
						objectFit: "cover",
						objectPosition: position,
						borderRadius: 0,
					}}
				/>
			</div>
		);
	}

	/**
	 * The arms that have no photograph share one frame: the plate's own box, a
	 * hairline, and the grammar. They differ in what the middle says -
	 * `UNAVAILABLE` with the description under it, `INTERRUPTED` with the same
	 * description, or `LOADING` with the drawing barred - and in nothing else, so
	 * a plate that is late, a plate that failed and a plate that will never come
	 * are read at the same measure.
	 */
	const Word = Reading.word ?? "UNAVAILABLE";

	return (
		<div
			className={cn("FieldRecordPlate", className)}
			data-plate={Reading.arm}
			role="img"
			aria-label={
				Reading.arm === "loading" ? `Plate loading: ${alt}` : alt
			}
		>
			<p className="FieldRecordPlate__mark" aria-hidden="true">
				<span className="MarkFallback" />
			</p>

			<p className="FieldRecordPlate__line">
				<span className="FieldRecordPlate__key">
					PLATE
					<span className="MarkColon" aria-hidden="true" />
				</span>
				{Word}
			</p>

			{Reading.arm === "loading" ? (
				<div className="FieldRecordPlate__bars" aria-hidden="true">
					<span className="FieldRecordPlate__bar" />
					<span className="FieldRecordPlate__bar" />
					<span className="FieldRecordPlate__bar" />
				</div>
			) : (
				<p className="FieldRecordPlate__note">{alt}</p>
			)}
		</div>
	);
};

export { FieldRecordEvidence };

export default FieldRecordEvidence;

/**
 * Tone - the STATUS vocabulary's three tones, resolved for the homepage's cards.
 *
 * `DESIGN-COMPLETE.md` §1.5 fixes the vocabulary and the tones with it: `ink`
 * for READY / LOADING / UNAVAILABLE / INTERRUPTED, `specimen` for ACTIVE /
 * VERIFIED, `quiet` for PREPARING / ARCHIVED - and "green never means positive in
 * general". The tone is what keeps that true: PREPARING and ACTIVE are two
 * different claims and must not wear one ink.
 *
 * ─── WHY THIS FILE NO LONGER HOLDS THE TABLE ──────────────────────────────
 * It used to: three sets and a second copy of §1.5's mapping, beside the one
 * `Surface/State.ts` owns. A copy of a vocabulary is a copy that drifts - the
 * ledger, the matrix, a badge and this row would each answer for the same word,
 * and the first to fall behind would print an ink no other carrier prints. So the
 * table stays where it is (`SemanticsByWord`), and this file keeps the one thing
 * the homepage's rows need and the vocabulary deliberately does not give: a
 * TOTAL answer.
 *
 * `Tone` answers `undefined` for a word outside the eight, because a word outside
 * the eight is not a state. A record's STATUS row must still print, so an unknown
 * word takes `ink` - a status the vocabulary does not know is not allowed to
 * authenticate itself, and it is not allowed to vanish either.
 *
 * The name and the signature are unchanged: three card families on this page
 * print a status through this function (the feature record, the element record
 * and the platform row), and none of them changed when the table moved.
 */
import { Tone as VocabularyTone } from "../Surface/State.js";

import type { StatusTone } from "../../Content/Record/FieldRecord.js";

/** The three tones the record grammar prints. */
export type Tone = StatusTone;

/** Resolve a status value's tone; a word outside the vocabulary takes `ink`. */
export const ToneOf = (Value: string): Tone => VocabularyTone(Value) ?? "ink";

/**
 * NavLabel - a heading's words, as a navigation row prints them.
 *
 * Eight of the manual's documents end a `##` heading with a pictograph
 * (`## Process Model 🏗️`). In the prose that glyph is the author's; in a
 * thirteen-pixel mono rail it is a coloured emoji in a page that has one accent
 * and prints ink, and it pushes the words off the row. So a nav label is the
 * heading's words with a trailing pictograph dropped, and nothing else is
 * touched: the label is not re-cased, truncated or re-worded, and a heading with
 * no trailing glyph comes through byte-identical.
 *
 * Two surfaces print a heading as a row, and they must print the same words or
 * a reader cannot match them:
 *
 * - the rail's index and the narrow disclosure (`BuildDocToc`), which name the
 *   sections of the page the reader is on;
 * - the provenance row under a fenced block (`Well.ts`), which names the section
 *   the command sits under, with the index's own marker beside it.
 *
 * The rule lives here because it was written twice in one card and the two
 * copies would have drifted the first time a heading gained a glyph - which is
 * how this site ended up with a manual on a superseded breadcrumb grammar.
 */

/**
 * A heading's text as a nav row's label: trailing decoration dropped.
 *
 * `\p{Extended_Pictographic}` covers the emoji block, `\uFE0F` the variation
 * selector that makes one of them render as a glyph rather than a character,
 * and `\u200D` the zero-width joiner that fuses two into one. Only the END of
 * the string is touched: a pictograph inside a heading's words is the author's.
 */
export const NavLabel = (Text: string): string =>
	Text.trim()
		.replace(/\s*[\p{Extended_Pictographic}\uFE0F\u200D]+\s*$/gu, "")
		.trim();

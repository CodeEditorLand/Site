/**
 * Punctuation - the grammar's punctuation as TEXT, for the one place a mark
 * cannot be an element.
 *
 * `Mark/_Punctuation.scss` owns the marks that stand INSIDE a run: a colon, a
 * slash, a relation arrow, a state square, a separator. Each is an element that
 * prints `--mark-gap` on the side away from its word, and the partial states
 * why a margin and not a typed space. This module is the other half of that
 * rule for the one place the mark is not an element: a key set in a FIXED
 * column - a ledger's 28ch, a card's metadata run, a status line. There the
 * column is the air and the key keeps `KEY:` as text (`Mark/_Punctuation.scss`,
 * "THE ONE PLACE THE ROW OWNS THE AIR").
 *
 * ─── EXACTLY ONE COLON ────────────────────────────────────────────────────
 *
 * The colon closes its key, so a key printed in a column must carry one and
 * only one. The DATA owns the key: a content table that writes `TARGET:` keeps
 * its colon, and a table that writes `TARGET` gets one. A renderer that
 * appended one unconditionally printed `STATUS::` for the first spelling and
 * `TARGET:` for the second - one grammar, two printed keys - and a renderer
 * that stripped one broke the tables that had it right.
 *
 * So this is the one text spelling of the rule, and every block that prints a
 * key in a column reads it. A block that prints a key VERBATIM (a ledger row,
 * whose data already carries the colon by contract) does not: the ledger's own
 * header says a key that lacks its colon is a content defect, fixed where the
 * data lives. This module serves the blocks whose data does NOT promise the
 * colon - a record card's metadata, a surface's state register, a status
 * line's declarations - so they can accept either spelling without doubling.
 *
 * No script and no hydration: this is a string function.
 */

/**
 * The key as it prints: the label, with exactly one closing colon.
 *
 * Verbatim otherwise - the label is never re-cased, trimmed or re-worded, and a
 * label that already ends in its colon keeps the exact string it was given.
 */
export const Key = (Label: string): string =>
	Label.endsWith(":") ? Label : `${Label}:`;

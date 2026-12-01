/**
 * Slug - an authored key as the token a DOM id can carry.
 *
 * An index is written for a reader (`PLATE_01`, `RELEASE_01`, `ON THE WAY / 03`)
 * and an id is read by a fragment. They are not the same string: the authored
 * one keeps its case and its punctuation, and a fragment may hold neither. This
 * turns one into the other and decides nothing else - what the id *is* belongs
 * to `InstanceID`, and what the page *prints* stays exactly as authored.
 *
 * Leading and trailing separators are dropped: a key that begins or ends with
 * punctuation would otherwise publish `#plate--01`, an address whose double
 * dash reads as an empty part between two real ones.
 */
export const Slug = (Value: string): string =>
	Value.trim()
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");

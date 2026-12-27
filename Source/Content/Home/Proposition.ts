/**
 * The proposition band: the premise the wall below rests on.
 *
 * ─── WHY THE PAGE HAS THIS BAND ───────────────────────────────────────────
 * The page asserts a claim (the hero), files the six records that carry it, and
 * states what is released (the roadmap). Between that and the wall of seventeen
 * there was no sentence saying WHY the editor is made of seventeen things - the
 * wall arrived as an appendix to a claim the reader had only been shown, never
 * told. This band is that sentence, and it is one movement rather than a
 * paragraph added to a band: an open field, one assertion, one paragraph of
 * measured prose, and the provenance of both.
 *
 * ─── THE ASSERTION IS EDITORIAL, THE PARAGRAPH IS FACT ────────────────────
 * The statement is a design principle - what an editor ought to be - and it
 * claims nothing about the software. The paragraph is a fact about the tree and
 * every clause in it is a territory the wall prints: a native host (Mountain),
 * two extension hosts (Cocoon, Grove), the contracts they share (Common, Vine),
 * the services under the window (Cache, Air, Echo, Mist, Worker), and the chain
 * that builds and ships the result (Maintain, Rest, Exchange, Water, SideCar).
 * The five territory heads below repeat the same five phrases, so the proposition
 * introduces the wall's structure instead of describing it loosely.
 *
 * ─── THE PROVENANCE LINE IS THE HONEST COUNT ──────────────────────────────
 * `Land/Element/.gitmodules` declares seventeen submodules and the site publishes
 * seventeen active records, so the two numbers agree and the note says so. They
 * did not agree for most of this site's life: the tree carried sixteen gitlinks
 * and the wall printed fifteen, because `Cache` had no record. The sixteenth
 * record (`Content/Record/Cache.ts`) closed that. The Element set then moved to
 * seventeen: `Exchange` and `Water` joined, and `Output` was retired (Rest owns
 * the compiled VS Code tree), so the wall now files the seventeen current
 * Elements and no longer prints `Output`. This line is where a reader can count
 * the claim - which is why it names the file it was read from rather than
 * asserting a figure.
 *
 * Every string is `T(key, { defaultValue })` and the English lives both here and
 * in `Library/I18n/Locale/En/Home.json` under `proposition.*`, so the resolver
 * and the default cannot drift.
 */
import type { HomeTranslate } from "./Type.js";

/** The band's copy, resolved once per render. */
export interface Proposition {
	/** `PROPOSITION` - the series the band files under. */
	readonly Series: string;

	/** `01` - the band's index in its series. */
	readonly Index: string;

	/** The `/THE PREMISE` after the marker. */
	readonly Name: string;

	/** The band's only `h2`: the assertion the wall rests on. */
	readonly Statement: string;

	/** The measured paragraph under it: what the set is, in five phrases. */
	readonly Prose: string;

	/** `SOURCE:` - the ledger's compact key form. */
	readonly SourceKey: string;

	/** The file the paragraph was read from. */
	readonly SourceValue: string;

	/** The sentence under the source: the count, and where it was read. */
	readonly Note: string;
}

/**
 * The band, resolved against the page's translator.
 *
 * `Series` and `Index` are not translated: they are the dossier's marker
 * grammar (`# PROPOSITION_01`), the same class of string as a band's series, and
 * a locale must not be able to renumber a record.
 */
export const PropositionFor = (T: HomeTranslate): Proposition => ({
	Series: "PROPOSITION",

	Index: "01",

	Name: T("home:proposition.name", { defaultValue: "The Premise" }),

	Statement: T("home:proposition.statement", {
		defaultValue:
			"An editor should be something you can read, rebuild and make your own.",
	}),

	Prose: T("home:proposition.prose", {
		defaultValue:
			"Land is not one program but a set of Elements, each a repository of its own: a native host, two extension hosts, the contracts they share, the services that run under the window, and the chain that builds and ships the result. The wall below files all seventeen, and every record names the repository it lives in.",
	}),

	SourceKey: T("home:proposition.source.label", { defaultValue: "SOURCE" }),

	SourceValue: T("home:proposition.source.value", {
		defaultValue: "LAND/ELEMENT/.GITMODULES",
	}),

	Note: T("home:proposition.source.note", {
		defaultValue:
			"Seventeen submodules declare the set, and every one of them has a record in the wall below.",
	}),
});

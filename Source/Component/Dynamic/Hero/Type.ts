/**
 * Type - the shapes the homepage hero band hands to its own anatomy.
 *
 * The hero is one band and it says four things in this order: the claim, the
 * status, the evidence and the entry. All four are data here, so the component
 * maps rows and writes no copy: `Data.ts` builds this object from the i18n
 * resolver the page passes in (BRIDGE §2.2), and `DynamicHeroSection` renders
 * it.
 *
 * Field names are lower camel case and every array is `readonly`, matching the
 * Record layer's contract (`../../Record/Type.js`): a band body renders the
 * data it is handed and never sorts, splices or pushes it.
 */
import type { EvidenceChannel } from "../../Brand/Evidence.js";

/**
 * The i18n resolver the band is handed.
 *
 * The data module may not import the i18n client (BRIDGE §2.2), so the resolver
 * travels as an argument: one call, one key, one `defaultValue`, always.
 *
 * `options` is required rather than optional on purpose. i18next's `TFunction`
 * accepts either `(key, defaultValue)` or `(key, options)` and never
 * `(key, undefined)`, so a resolver whose options are optional is not
 * assignable from the `t` a `useTranslation()` call returns - the page would
 * need an adapter at every call site to satisfy a type it already satisfies.
 * Every key this band reads has an English default, so requiring the options
 * object costs nothing and makes `HeroBandFor(T)` typecheck as written.
 */
export type Translate = (
	key: string,

	options: { readonly defaultValue: string },
) => string;

/** The claim: the record's marker and the runtime assertion under it. */
export interface Claim {
	/** The record's own marker, printed verbatim: `# LAND_01`. */
	readonly kicker: string;

	/** The runtime assertion - half of the band's one display line. */
	readonly runtime: string;

	/** What the runtime is not - the other half of the same line. */
	readonly engine: string;

	/** The compatibility route, in the site's `/KEY:VALUE` grammar. */
	readonly route: string;

	/** What that compatibility means in practice. */
	readonly compat: string;

	/**
	 * The project's own label, printed verbatim: `LAND:`. The record names
	 * itself twice - `# LAND_01` is its index in the set, `LAND:` is the
	 * subject the index points at.
	 */
	readonly project: string;

	/** The record's relation to the product, one label long. */
	readonly relation: string;

	/**
	 * The standfirst: one sentence, at most two lines.
	 *
	 * The hero does not print it - the hero card is one claim, not a claim and
	 * its gloss - and the band that opens the document structure prints its own
	 * fuller note from `home:features.subtitle` (`Content/Home/Band.ts`). This
	 * field is the claim's one-sentence form: what the record asserts, in the
	 * same breath as the claim block, and scoped to the Mountain-native path.
	 */
	readonly standfirst: string;
}

/** The status: what is true today, at meta weight, never shouted. */
export interface Status {
	/**
	 * The whole status line, e.g. `STATUS: SOURCE ACTIVE`. The component splits
	 * it so `STATUS:` and its value keep their own inks - both ink; the
	 * attested tone is a 6px square, never a hue (`FieldRecordStatus`).
	 */
	readonly copy: string;

	/**
	 * The honest qualifiers beside it: installers, extension coverage. Carried
	 * for the manifest that prints them; the hero card prints none - one
	 * record, one status row.
	 */
	readonly chips: readonly string[];
}

/** One step of the evidence rail. */
export interface Step {
	/** The rail number, as written: `01`-prefixed. */
	readonly index: string;

	/** The step's name - an element of the runtime. */
	readonly label: string;

	/** One line. A step that needs a paragraph is not a step. */
	readonly line: string;
}

/** One key/value fact of the record. */
export interface Fact {
	/** Mono key, e.g. `TARGET`, `LICENSE`, `SIGNAL`. */
	readonly key: string;

	/** Ink value, printed verbatim. */
	readonly value: string;
}

/**
 * The record's own metadata, in the two blocks the field-record template gives
 * it and no third.
 *
 * `facts` is the record card's `<dl>`: `TARGET`, `LICENSE`, `SIGNAL` - what the
 * record is. `observation` is the specimen observation that has always been
 * printed beside it (`SPECIES`, `TEMP`, `WIND`) - what was seen. The card holds
 * the first block and only the first block: `DesignSystem-Components.md` §1
 * gives a hero record `TARGET / LICENSE / SIGNAL` and caps it at four metadata
 * rows. The observation block therefore travels to the band that is an
 * observation (`FeatureBand.astro`, the `# OBSERVATION_01` band), where it is
 * printed as the specimen ledger it always was.
 */
export interface Metadata {
	/** The record card's three rows: what the record is. */
	readonly facts: readonly Fact[];

	/** The specimen observation: what was seen. */
	readonly observation: readonly Fact[];
}

/** The evidence plate: what was observed, and the file it came out of. */
export interface Plate {
	/**
	 * The photograph. Optional: a record whose evidence has not been shot passes
	 * nothing, and `FieldRecordEvidence` prints the plate's absent arm - the
	 * frame, the grammar's `◎`, `PLATE: UNAVAILABLE` and the description below -
	 * rather than an `<img>` with an empty source. A required `src` could only
	 * be satisfied with a broken one, and a broken glyph is not a state.
	 */
	readonly src?: string;

	/** Required: an uncaptioned image is decoration, not evidence. When there
	 *  is no image this is the description of what the plate would have shown. */
	readonly alt: string;

	/** What the plate shows, at caption weight. */
	readonly caption: string;

	/**
	 * The plate's state, where the band knows it. Absent means "decide from
	 * `src`": a source prints the photograph and no source prints the absence.
	 * `loading` is the third arm - a band whose evidence is being prepared can
	 * say so, and the plate prints the same frame with the drawing barred.
	 */
	readonly state?: "rest" | "loading" | "absent";

	/**
	 * The channel under the frame: the figure's own name, the file it was read
	 * out of and the crop the frame acts on.
	 *
	 * `Brand/Evidence.ts`'s `ChannelOf` derives all three from `src` and the
	 * crop, so a replaced capture cannot leave a caption citing the file it
	 * replaced, and the hero and `/Portal` - which frame the same capture -
	 * cannot state two different names for one file.
	 *
	 * Absent when there is no capture: a plate with nothing to frame has no
	 * figure to name, and its absence is already stated by the primitive's own
	 * tombstone. The channel is not a second place to say `UNAVAILABLE`.
	 */
	readonly channel?: EvidenceChannel;
}

/** One destination the band opens. */
export interface Entry {
	/** The `/LABEL` form the site's actions use. */
	readonly label: string;

	readonly href: string;

	/**
	 * This is the page's primary action, so a page that sets its own
	 * `Content.PrimaryCTA.Href` overrides this destination's href. Exactly one
	 * entry per band sets it.
	 */
	readonly primary?: boolean;
}

/** The hero band, in the order it is read. */
export interface HeroBand {
	readonly claim: Claim;

	readonly status: Status;

	readonly steps: readonly Step[];

	/**
	 * The record card's own metadata: `TARGET`, `LICENSE`, `SIGNAL`. Three
	 * rows, because that is what the canonical hero card carries
	 * (`DesignSystem-Components.md` §1: `TARGET / LICENSE / SIGNAL`).
	 */
	readonly facts: readonly Fact[];

	/**
	 * The specimen observation, `SPECIES` / `TEMP` / `WIND`. Not a card row -
	 * it is the observation `FeatureBand` prints in the `# OBSERVATION_01`
	 * band.
	 */
	readonly observation: readonly Fact[];

	readonly plate: Plate;

	readonly entry: readonly Entry[];

	/** The program line closing the band: the verbs the product is for. */
	readonly program: string;
}

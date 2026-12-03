/**
 * Rhythm - the six shapes a page makes of its movements, and the four directions
 * that push one of them further.
 *
 * ─── WHAT THIS IS, AND WHY IT IS NOT A COMPONENT ──────────────────────────
 * A page's rhythm is not a layout, a shell or a block. It is the ORDER of the
 * movements a page is made of and how much each one HOLDS, named once so that a
 * page can say which one it reads as, a register can print the set, and two
 * pages that answer the same reader task cannot drift into two different
 * sequences without saying so.
 *
 * Nothing here renders. `RhythmOf` answers a definition and the page composes it
 * out of the blocks it already has - the same rule `DesignSystem-Pages.md` §9
 * states for the nine geometries: a rhythm is a choice, never a builder.
 *
 * ─── THE RUNG IS THE UNIT, THE RHYTHM IS THE SENTENCE ─────────────────────
 * `Band.ts` resolves the interval a band opens at - one of four distances
 * (`rest`, `beat`, `break`, `turn`), paid by `RecordBand` and `Home/Band`. A
 * rhythm does NOT restate those distances: a page's rungs are its own, declared
 * in its data and read back by `Content/Index/Rhythm.ts` on `/Contents`. What a
 * rhythm states is the KIND of movement and its DENSITY, so two pages that read
 * the same way may open at different volumes without either being wrong.
 *
 * The two axes are independent on purpose. A `turn` is a chapter and a `beat` is
 * a sibling subject; a `dense` movement is a set or a table and a `measured` one
 * is prose. A dense movement at a `beat` is a register inside a chapter; a
 * measured movement at a `turn` is a chapter of prose. Binding the two would
 * make the ladder a consequence of the density, and the ladder is the one thing
 * the site has already measured.
 *
 * ─── WHY SIX, AND WHY NOT A SEVENTH ──────────────────────────────────────
 * The six are the six things a reader does on this site: read one argument
 * (`editorial`), scan values across a table (`technical`), look one subject up
 * and check its source (`reference`), perform an operation and read the receipt
 * (`operational`), be shown an artifact and told what it proves (`evidence`), or
 * find one thing in a set (`directory`). A seventh would have to name a seventh
 * task; a page whose task is one of the six but whose arrangement is new is a
 * GEOMETRY (`DesignSystem-Pages.md` §9), and a page that needs neither is a page
 * that has not chosen.
 *
 * ─── THE FOUR DIRECTIONS ARE ENHANCEMENTS, NOT A SECOND SET OF RHYTHMS ────
 * An `Evolution` is what a rhythm gains when the page is at its strongest - the
 * direction the 2026-12-02 visual studies pushed: less interface around the
 * information, varied arrangements, evidence with its provenance, and more
 * design inside the record. Each names the owners that already realize it and
 * the routes it is realized on, so a direction cannot become a wish: it is
 * either printed somewhere or it is not on the list.
 */

/**
 * The six page rhythms. One word each, chosen by what the reader DOES with the
 * page - never by which arrangement looks newer.
 */
export type PageRhythm =
	| "editorial"
	| "technical"
	| "reference"
	| "operational"
	| "evidence"
	| "directory";

/**
 * The kinds of movement a page is made of.
 *
 * A movement is a JOB, not a block: `records` is a set of records whether it
 * prints as `FeatureSet`, an `ArchitectureBand` wall or a run of `RecordEntry`;
 * `instrument` is a measured table whether it prints as `RecordMatrix` or
 * `RecordInstrument`. That is what lets six rhythms be composed from one
 * component tree, and why a seventh movement would be a block the site does not
 * have rather than a word this file forgot.
 */
export type Movement =
	/** The page's claim, and the evidence beside it: the loudest movement. */
	| "open"
	/** One proposition on the open field, with no box drawn around it. */
	| "field"
	/** A set of records, read as a set rather than one at a time. */
	| "records"
	/** A measured table or panel: the chapter IS the instrument. */
	| "instrument"
	/** A compact counted list: an index, an archive, a run of groups. */
	| "register"
	/** Evidence at plate scale, with its caption channel and provenance. */
	| "plate"
	/** The facts of one object, or two objects read against each other. */
	| "ledger"
	/** A working operation and the receipt that says what happened. */
	| "action"
	/** The path a claim can be checked along, with its source. */
	| "trace"
	/** The quiet onward register: the page decelerates rather than stopping. */
	| "close";

/**
 * How much a movement holds.
 *
 * `open` is the page's loudest movement and there is one of it; `measured` is
 * prose at the reading measure; `dense` is a set, a table or a register; `quiet`
 * is a closing line. Density is a contrast, not a size: a page whose every
 * movement is `dense` has no contrast left to say "this is the part to read",
 * which is the defect the rhythm exists to prevent.
 */
export type Density = "open" | "measured" | "dense" | "quiet";

/** One movement of a rhythm: its job, how much it holds, and what it carries. */
export interface Step {
	/** The job this movement does (`Movement`, above). */
	readonly movement: Movement;

	/** How much it holds (`Density`, above). */
	readonly density: Density;

	/**
	 * What the movement carries on this page type, in one clause. It is the
	 * rhythm's reading of the job - `open` on an `evidence` page carries the
	 * claim the evidence is evidence FOR, not the artifact itself.
	 */
	readonly what: string;
}

/** One page rhythm: what the reader does, and the movements in their order. */
export interface Rhythm {
	/** The rhythm's one word. */
	readonly name: PageRhythm;

	/** The reader task this rhythm answers, in one sentence. */
	readonly readerDoes: string;

	/** The movements, in the order a reader meets them. */
	readonly steps: readonly Step[];
}

/**
 * The six rhythms.
 *
 * The compositions are the 2026-12-02 rhythm studies' skeletons, translated to
 * the blocks this tree already has - the studies' `[ full field ]` is a `field`
 * movement, their `[ 3 equal records ]` a `records` movement, their
 * `[ 1:2 rail-main ]` a `register` movement beside the schema. No study's
 * movement was dropped to make a rhythm read evenly, and no rhythm was given a
 * movement the studies did not name.
 *
 * The movements are the ARCHETYPE. A page realizes one with the bands it has:
 * `/About` reads as `editorial` in seven movements (its hero, five bands and its
 * onward register) where the archetype names six, because its five commitments
 * and its boundary are two `ledger` movements where the archetype has one. The
 * archetype says the order; the page says how many bands it takes to keep it.
 */
export const Rhythms: Readonly<Record<PageRhythm, Rhythm>> = {
	editorial: {
		name: "editorial",

		readerDoes: "reads one argument from its claim to its evidence",

		steps: [
			{
				movement: "open",

				density: "open",

				what: "the claim and its evidence, at the page's loudest",
			},
			{
				movement: "field",

				density: "measured",

				what: "one proposition on the field, with no box drawn around it",
			},
			{
				movement: "records",

				density: "dense",

				what: "the supporting records, read as a set",
			},
			{
				movement: "field",

				density: "measured",

				what: "the broad chapter the records are evidence for",
			},
			{
				movement: "ledger",

				density: "dense",

				what: "the apparatus as a 2:1 pair: the reading beside its facts",
			},
			{
				movement: "close",

				density: "quiet",

				what: "the onward register, at the rest interval",
			},
		],
	},

	technical: {
		name: "technical",

		readerDoes:
			"scans values across a wide table and reads the explanation beside it",

		steps: [
			{
				movement: "open",

				density: "open",

				what: "the claim, and the table it is about named under it",
			},
			{
				movement: "instrument",

				density: "dense",

				what: "the wide measured table: the chapter is the instrument",
			},
			{
				movement: "ledger",

				density: "measured",

				what: "the context the table needs, at the reading measure",
			},
			{
				movement: "instrument",

				density: "dense",

				what: "the reference the table is checked against",
			},
			{
				movement: "records",

				density: "dense",

				what: "the records that follow it, read as a set",
			},
			{
				movement: "close",

				density: "quiet",

				what: "the onward register",
			},
		],
	},

	reference: {
		name: "reference",

		readerDoes:
			"looks one subject up and checks the source beside the claim",

		steps: [
			{
				movement: "open",

				density: "open",

				what: "the subject, and the one line that says what it is",
			},
			{
				movement: "register",

				density: "measured",

				what: "the local index, so a reader can jump rather than scroll",
			},
			{
				movement: "register",

				density: "dense",

				what: "the wide schema or record the page exists to print",
			},
			{
				movement: "field",

				density: "measured",

				what: "the explanation, kept distinct from the facts",
			},
			{
				movement: "trace",

				density: "dense",

				what: "the reference and the source beside it",
			},
			{
				movement: "close",

				density: "quiet",

				what: "the onward register",
			},
		],
	},

	operational: {
		name: "operational",

		readerDoes:
			"does the operation, then reads the receipt that says what happened",

		steps: [
			{
				movement: "open",

				density: "open",

				what: "the identity of the thing being operated",
			},
			{
				movement: "ledger",

				density: "measured",

				what: "the context the operation needs, before it is asked for",
			},
			{
				movement: "action",

				density: "dense",

				what: "the task itself, as the real control",
			},
			{
				movement: "action",

				density: "dense",

				what: "the process, in the order it runs",
			},
			{
				movement: "register",

				density: "quiet",

				what: "the receipt: one live state, printed once",
			},
			{
				movement: "close",

				density: "quiet",

				what: "the onward register",
			},
		],
	},

	evidence: {
		name: "evidence",

		readerDoes:
			"is shown the artifact, then reads what it does and does not prove",

		steps: [
			{
				movement: "open",

				density: "open",

				what: "the claim the evidence is evidence for",
			},
			{
				movement: "plate",

				density: "open",

				what: "the plate at its own scale, with its caption channel",
			},
			{
				movement: "records",

				density: "dense",

				what: "the related captures, read as a set",
			},
			{
				movement: "field",

				density: "measured",

				what: "the scope the evidence covers, and what it does not",
			},
			{
				movement: "ledger",

				density: "dense",

				what: "the source, beside the limitation",
			},
		],
	},

	directory: {
		name: "directory",

		readerDoes:
			"finds one thing in a set, and can see the whole set while doing it",

		steps: [
			{
				movement: "open",

				density: "open",

				what: "the head, and the count the directory actually holds",
			},
			{
				movement: "records",

				density: "dense",

				what: "the lead records, at the rank the reader needs first",
			},
			{
				movement: "ledger",

				density: "measured",

				what: "the lead read against its support",
			},
			{
				movement: "register",

				density: "dense",

				what: "the groups, so a reader can find a run rather than an item",
			},
			{
				movement: "register",

				density: "dense",

				what: "the complete register, printed once",
			},
			{
				movement: "records",

				density: "quiet",

				what: "the related destinations, as references rather than repeats",
			},
		],
	},
};

/**
 * The six names, in the order the document reads them: the six reader tasks,
 * from the page that argues to the page that files.
 *
 * `Rhythms` is keyed by name because a page looks its rhythm up; this array
 * exists because a register PRINTS the set, and a record's key order is not an
 * order a reader was promised.
 */
export const RhythmNames: readonly PageRhythm[] = [
	"editorial",

	"technical",

	"reference",

	"operational",

	"evidence",

	"directory",
];

/** One rhythm by name. Total: every `PageRhythm` is a key of `Rhythms`. */
export const RhythmOf = (Name: PageRhythm): Rhythm => Rhythms[Name];

/**
 * Whether a string is one of the six names.
 *
 * The guard `Function/Route/Registry.ts` reads before it accepts a route's
 * declaration: a rhythm written as a string is only checked by the type system,
 * and no gate in this tree reads the `.ts` a page is built from.
 */
export const IsRhythm = (Name: string): Name is PageRhythm =>
	RhythmNames.some((Known) => Known === Name);

/**
 * The four directions the visual studies push a page in.
 *
 * Each is an enhancement of a rhythm, never a fifth thing to choose: a page
 * reads as one rhythm and is pushed by one or two directions, and a direction
 * that names no owner is a wish rather than a design.
 */
export type Evolution =
	| "editorial-field"
	| "architectural-rhythm"
	| "technical-plates"
	| "working-records";

/** One direction: what it adds, which owners realize it, and where it prints. */
export interface Direction {
	/** The direction's name, as the register prints it. */
	readonly name: Evolution;

	/**
	 * The enhancement as one short label: what the page gains, in the register's
	 * own voice (`LESS INTERFACE AROUND THE INFORMATION`).
	 */
	readonly head: string;

	/** The enhancement spelled out: what the label means on a page. */
	readonly adds: string;

	/**
	 * The owners that realize it, as paths into `Source/`. Every one of them is
	 * mounted on a route in `readOn`, so the direction is a printed fact rather
	 * than a proposal - the check a study's `Borrow X; Y; Z` line gets.
	 */
	readonly owner: readonly string[];

	/** The routes the direction is already realized on. */
	readonly readOn: readonly string[];
}

/**
 * The four directions, in the order the visual reference names them.
 *
 * `editorial-field` and `working-records` are the two ends of one axis: less
 * interface around the information, and more design inside the record. A page
 * can read both, because they meet at different movements - the field is the
 * prose, the record is the artifact.
 */
export const Evolutions: readonly Direction[] = [
	{
		name: "editorial-field",

		head: "LESS INTERFACE AROUND THE INFORMATION",

		adds: "the chapter head at display scale, the prose on the open field, and one fine rule where a card would have drawn a frame",

		owner: [
			"Component/Reading/ReadingDocument.astro",

			"Component/Record/RecordMargin.astro",

			"Component/Record/RecordBand.astro",
		],

		readOn: [
			"/About",

			"/License",

			"/Contributing",

			"/Legal/Term",

			"/Legal/Privacy",

			"/Blog",

			"/Doc",
		],
	},

	{
		name: "architectural-rhythm",

		head: "VARIED ARRANGEMENTS",

		adds: "an asymmetric wall, controlled intervals, and broad evidence alternating with a compact register, so no two chapters have the same height or the same shape",

		owner: [
			"Component/Home/ArchitectureBand.astro",

			"Component/Shell/ShellRow.astro",

			"Component/Shell/Split.astro",
		],

		readOn: ["/", "/Elements", "/Element/[Slug]", "/Experience"],
	},

	{
		name: "technical-plates",

		head: "EVIDENCE WITH PURPOSE",

		adds: "a wide or measured plate, its index, and the caption channel carrying provenance - never a conceptual mark standing in for an observation",

		owner: [
			"Component/Record/RecordPlate.astro",

			"Component/Record/RecordPlateSet.astro",

			"Component/Record/RecordFigure.astro",
		],

		readOn: [
			"/Experience",
			"/Trust",
			"/Download",
			"/Contents",
			"/Progress",
		],
	},

	{
		name: "working-records",

		head: "MORE DESIGN INSIDE THE RECORD",

		adds: "the indexed entry, its facts, and the real action with its receipt, so a record is a place to work rather than a paragraph about work",

		owner: [
			"Component/Record/RecordEntry.astro",

			"Component/Record/RecordLedger.astro",

			"Component/UI/ActionRail/Axis.ts",

			"Component/Brand/FieldRecordStatus.tsx",
		],

		readOn: [
			"/Download",
			"/Workflow",
			"/Status",
			"/Portal",
			"/Account",
			"/Progress",
		],
	},
];

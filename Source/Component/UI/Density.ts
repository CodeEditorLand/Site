/**
 * The reader's density preference - one axis, one key, one attribute, one owner.
 *
 * ─── WHY DENSITY IS TWO VALUES AND NOT THREE ───────────────────────────────
 *
 * `comfortable` is the site as built; `compact` is the same page with the row
 * rhythm halved. A third step would be a size, and size is not a density - the
 * identity has one type ladder and the reader does not get to change it. The
 * halving itself is `Mixin/table-dense`, and the preference is the only thing
 * that decides WHICH tables it reaches, never how much it takes.
 *
 * ─── THE TWO NAMES, AND WHY THE DOCUMENT OWNS ONE OF THEM ─────────────────
 *
 * A block's prop says `dense` (`RecordMatrix density="dense"`, `UI/Table`'s
 * `density="dense"`, a slip's `data-density="dense"`): that is an AUTHOR's
 * local arm, documented in the partial that draws it. The document says
 * `compact`: that is the READER's arm, persisted and applied to every table at
 * once. They are one rhythm (`Mixin/table-dense`), and this module is the only
 * place the reader's arm is read, painted, written and announced - so the
 * mapping lives in one file instead of in every component that happens to
 * mount a switch.
 *
 * ─── THE ATTRIBUTE IS PRESENT ONLY WHEN THE READER ASKED FOR COMPACT ──────
 *
 * Its absence IS the built rhythm. That makes the document state identical
 * whether the before-paint script painted it or a control did, and it keeps
 * `comfortable` from becoming a value the stylesheet has to answer.
 *
 * ─── BEFORE FIRST PAINT ───────────────────────────────────────────────────
 *
 * `Layout/Base.astro` cannot import this module: its script is inline and runs
 * before any bundle is parsed, which is the whole point of it. It therefore
 * carries the key and the value as literals, and its comment names this file as
 * the contract between the two copies - a change to either is a change to both.
 */

/** The storage key. One key, one preference, every table on the site. */
export const DensityKey = "land:density";

/** The attribute on `<html>` the stylesheet answers. */
export const DensityAttribute = "data-density";

/** The event a control raises so every other control on the page agrees. */
export const DensityEvent = "land:density-change";

/**
 * What a control announces: the rhythm the document is painting at, and whether
 * the browser accepted the write.
 *
 * Both facts travel because both are the document's. A sibling that only learned
 * the value would keep printing the value while the bar beside it said the
 * choice could not be remembered - one page, two answers about one choice.
 */
export interface DensityChange {
	/** The rhythm the document is now painting. */
	readonly Value: DensityPreference;

	/** Whether the browser accepted the write, so it outlives this visit. */
	readonly Remembered: boolean;
}

/** The reader's two rhythms: the page as built, and the same page tightened. */
export type DensityPreference = "comfortable" | "compact";

/** Whether a value read from the DOM or from storage is one of the two. */
export const IsDensity = (Value: unknown): Value is DensityPreference =>
	Value === "compact" || Value === "comfortable";

/**
 * What the document is painting at, and whether this browser can remember it.
 *
 * The ATTRIBUTE first and storage second. The attribute is the live truth - the
 * before-paint script set it, or a sibling control already chose - and storage
 * only seeds a document that has not painted a preference yet. Reading storage
 * first was the defect: a second control mounting after a sibling had chosen a
 * value this browser could not persist reset the whole document to the stored
 * default while the sibling's switch still printed the chosen one.
 *
 * `Remembered` is a fact about the browser, not about the choice: it is false
 * whenever the read itself was refused, so the bar can say the density will
 * hold for this visit before the reader has asked for anything.
 */
export const ReadDensity = (): {
	Value: DensityPreference;

	Remembered: boolean;
} => {
	const Painted = document.documentElement.getAttribute(DensityAttribute);

	let Remembered = true;

	let Stored: string | null = null;

	try {
		Stored = window.localStorage.getItem(DensityKey);
	} catch {
		Remembered = false;
	}

	const Value = IsDensity(Painted)
		? Painted
		: IsDensity(Stored)
			? Stored
			: "comfortable";

	return { Value, Remembered };
};

/**
 * Put the document at a value without claiming the reader chose it.
 *
 * Used on mount, after `ReadDensity`: it makes the island's arrival idempotent
 * with the before-paint script - `compact` sets the attribute, `comfortable`
 * removes it - so a page painted by the script and a page painted by a control
 * are the same page. It neither persists nor announces: a control that mounted
 * is not news to its siblings.
 */
export const PaintDensity = (Value: DensityPreference): void => {
	const Root = document.documentElement;

	if (Value === "compact") Root.setAttribute(DensityAttribute, Value);
	else Root.removeAttribute(DensityAttribute);
};

/**
 * Record the reader's choice: paint it, try to remember it, tell the siblings.
 *
 * Returns whether the browser accepted the write. A refused write is not a
 * failed choice - the document is already painting it, the density holds for
 * this visit, and the bar says so (`MatrixCopy.StorageLine`) rather than
 * pretending the choice will outlive the tab.
 */
export const ApplyDensity = (Value: DensityPreference): boolean => {
	PaintDensity(Value);

	let Remembered = true;

	try {
		window.localStorage.setItem(DensityKey, Value);
	} catch {
		Remembered = false;
	}

	window.dispatchEvent(
		new CustomEvent<DensityChange>(DensityEvent, {
			detail: { Value, Remembered },
		}),
	);

	return Remembered;
};

/**
 * Follow the document's density, so every control on the page prints one value.
 *
 * The handler only sets the calling control's own state: it never writes back,
 * which is what keeps two controls from announcing each other in a loop. It
 * receives BOTH facts - the value and whether the browser remembered it - so a
 * control that mounted before the reader chose does not keep claiming the choice
 * will outlive the visit while the control that made it says otherwise. The
 * returned function unsubscribes, so an effect can clean up.
 *
 * A bare value is the event's older shape and is still read: it means the
 * document moved and the write was accepted.
 */
export const FollowDensity = (
	Handler: (Change: DensityChange) => void,
): (() => void) => {
	const Agree = (Event: Event): void => {
		const Detail = (Event as CustomEvent<DensityChange | DensityPreference>)
			.detail;

		if (IsDensity(Detail)) {
			Handler({ Value: Detail, Remembered: true });

			return;
		}

		if (Detail && IsDensity(Detail.Value)) Handler(Detail);
	};

	window.addEventListener(DensityEvent, Agree);

	return () => window.removeEventListener(DensityEvent, Agree);
};

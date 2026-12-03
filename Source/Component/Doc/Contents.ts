/**
 * Contents - the page's own contents list, marked as the reader scrolls.
 *
 * `DocContents` renders ONE list on a documentation page: the register at the
 * head of the rail, which is the sticky column at the wide measure and the
 * in-flow row above the paper below it. This module marks that list, and it
 * marks it against the document the list is ABOUT - never against whichever
 * `.doc-article__body` happened to come first in the page.
 *
 * Six rules it keeps:
 *
 * - **One root, one body, resolved by the DOM that owns them.** A register
 *   names its document one of three ways, in this order: `data-doc-contents`
 *   carrying the id of the shell it belongs to; the `.doc-layout` it sits
 *   inside; or - for a standalone register on a page with exactly one paper -
 *   that paper. A page with two documents and no explicit target is left
 *   unwired rather than wired to a guess: marking the wrong document's rows is
 *   worse than marking none, because the mark is a claim about where the reader
 *   is.
 * - **It reads the DOM, it does not guess.** The anchors point at the ids the
 *   markdown pipeline wrote, and the marked element is whatever element carries
 *   that id - a `##` heading on an article, a section wrapper on the index. No
 *   slug is re-derived here, so a link and its target cannot disagree.
 * - **The current entry is a location, not a page.** `aria-current="location"`
 *   is the value for "the reader is here within this document"; `page` belongs
 *   to the rail's tree, which marks the document itself.
 * - **Nothing is required.** With JavaScript off the list is still a list of
 *   anchors that jump to their headings; only the marking is absent. No entry is
 *   hidden, no entry is disabled, and the list is never re-ordered.
 * - **The page has no scroll handler.** A `scroll` listener comparing
 *   `window.scrollY` against offsets cached at wire time is cheap per event, but
 *   it is still a handler on the one event a reader generates sixty times a
 *   second, and the cache goes stale the moment the document's geometry changes
 *   underneath it (a font landing, an image decoding, a block below the fold
 *   being laid out for the first time). An `IntersectionObserver` on the headings
 *   replaces both: the browser reports the crossings, the callback reads nothing
 *   from layout, and a reflow that moves a heading moves the observation with it,
 *   because the observation *is* the geometry.
 * - **One write per section change.** The callback maintains a set of ids inside
 *   the reading band; the current entry is the first of them in document order.
 *   Nothing is written unless the answer differs from the one already marked, so
 *   a reader scrolling through a section costs zero DOM writes.
 * - **A register scrolls itself.** The marked row is brought into the register by
 *   writing the register's own `scrollTop` - never by `scrollIntoView`, which
 *   scrolls every scrollable ancestor and so can move the page under a reader who
 *   was reading it. The rail follows the reader; the page never follows the rail.
 *
 * The band is the header's band, not a second opinion: `-25% 0px -60% 0px` is the
 * `rootMargin` `Component/Layout/Header.tsx` uses to decide which section the
 * running head is in. The two registers answer the same question about the same
 * page, so they are given the same answer by construction rather than by two
 * tuned thresholds drifting apart.
 *
 * The marking is a position, not a transition: nothing animates, so nothing needs
 * a reduced-motion branch.
 */

let Wired = false;

/**
 * The document a register answers for.
 *
 * The order is deliberate. An explicit id wins, because it is the one answer a
 * page gave on purpose. The shell the register sits in is the manual's own
 * composition - the rail and the paper are two tracks of one `.doc-layout`.
 * The lone paper is the last resort, and it is only taken when there is exactly
 * one: a page with two papers and no target is a page this module cannot answer
 * honestly.
 */
const BodyFor = (Root: HTMLElement): HTMLElement | null => {
	const Key = Root.getAttribute("data-doc-contents");

	if (Key && Key !== "true") {
		const Named = document.getElementById(Key);

		const Body = Named?.querySelector<HTMLElement>(".doc-article__body");

		if (Body) return Body;
	}

	const Shell = Root.closest(".doc-layout");

	const ShellBody = Shell?.querySelector<HTMLElement>(".doc-article__body");

	if (ShellBody) return ShellBody;

	/* A register inside its own article - the shell's standalone arm - is
	   answered by that article and nothing else. */
	const ArticleBody =
		Root.closest(".doc-article")?.querySelector<HTMLElement>(
			".doc-article__body",
		);

	if (ArticleBody) return ArticleBody;

	const Bodies = document.querySelectorAll<HTMLElement>(".doc-article__body");

	return Bodies.length === 1 ? Bodies[0]! : null;
};

/** Wire one register against the one document it answers for. */
const WireOne = (Root: HTMLElement, Body: HTMLElement): void => {
	/** Every anchor in this root, filed by the id it points at. */
	const Links = new Map<string, HTMLAnchorElement[]>();

	for (const Link of Root.querySelectorAll<HTMLAnchorElement>(
		'a[href^="#"]',
	)) {
		const Id = decodeURIComponent(
			(Link.getAttribute("href") ?? "").slice(1),
		);

		if (!Id) continue;

		const Found = Links.get(Id) ?? [];

		Found.push(Link);

		Links.set(Id, Found);
	}

	if (!Links.size) return;

	/**
	 * The targets, in document order: any element the list points at. On an
	 * article these are the body's `##` headings; on the index they are the
	 * section wrappers, which is where the anchor lives there.
	 */
	const Targets = Array.from(
		Body.querySelectorAll<HTMLElement>("[id]"),
	).filter((Target) => Links.has(Target.id));

	if (!Targets.length) return;

	/* No observer, no marking: the list is still a working jump list, which is
	   the contract this module has always kept on a browser it cannot use. */
	if (typeof IntersectionObserver === "undefined") return;

	/** The targets inside the reading band right now. */
	const InBand = new Set<string>();

	/** The id currently marked, so a frame with the same answer writes nothing. */
	let Marked: string | null = null;

	/**
	 * The scroll register a row sits in, if it sits in one.
	 *
	 * The rail's head is capped at half the rail and scrolls (`_Layout.scss`),
	 * so on a document with ninety sections the marked row can be forty rows
	 * below the register's edge - marked in the DOM and invisible to the
	 * reader, which is the one failure a marking can have. The register is
	 * found by walking up from the row to the first ancestor that actually
	 * scrolls, so the same code serves the rail's head and the clause rail
	 * without either block naming the other's class.
	 *
	 * `html` and `body` are refused: the flow register's list is inside a
	 * `<details>` in the document, and revealing a row there would scroll the
	 * PAGE, which is the reader's own business and not a marking's.
	 *
	 * A box that holds the article body is refused for the same reason, and it
	 * is the reason the viewport is not a frame either: the page's own scroller
	 * is an ancestor that reports `overflow-y: auto` with more content than it
	 * shows, and a write to its `scrollTop` is a write to the page - a row
	 * leaving the rail's edge would take the document with it, which is exactly
	 * the jump this tracker used to cause at the foot of a long article. The
	 * rail sits BESIDE the body, so a register can never contain it; a box that
	 * does is the page, whatever its class or its height.
	 */
	const Register = (From: HTMLElement): HTMLElement | null => {
		for (let Node = From.parentElement; Node; Node = Node.parentElement) {
			if (Node === document.body || Node === document.documentElement) {
				return null;
			}

			const Overflow = getComputedStyle(Node).overflowY;

			if (!/(auto|scroll)/.test(Overflow)) continue;

			if (Node.scrollHeight <= Node.clientHeight + 1) continue;

			if (Node.contains(Body)) return null;

			return Node;
		}

		return null;
	};

	/**
	 * Keep the marked row inside its register.
	 *
	 * One write, and only when the row is outside the box: a reader scrolling
	 * the page while a row is already visible costs nothing, and a reader
	 * crossing into a section whose row is off the register's edge gets the
	 * mark brought to them. Instant, not smooth - the mark is a position, and
	 * motion is for a change of state a reader did not cause (`DESIGN.md`
	 * §2.9); this one they did.
	 *
	 * THE WRITE IS THE REGISTER'S OWN `scrollTop`, NOT `scrollIntoView`.
	 * `scrollIntoView` scrolls every scrollable ancestor, so the row it was
	 * asked to reveal could take the document with it - and the row that
	 * leaves this box is exactly the last heading of an article, which becomes
	 * current as the reader reaches the foot of it. That call yanked the page
	 * back up under the reader at the end of every long document. One property
	 * on one box cannot move anything above the register.
	 *
	 * The row's start goes to the register's start rather than to the nearer
	 * edge, because that is the register's own resting position: the rows are
	 * `scroll-snap-align: start` (`Doc/_Contents.scss`), so a start-aligned
	 * write is already a snap position and the browser's proximity snap has
	 * nothing to re-align - a nearest-edge write would land between two snap
	 * points and could be pulled back off the row it was revealing.
	 */
	const Reveal = (Link: HTMLAnchorElement): void => {
		const Box = Register(Link);

		if (!Box) return;

		const Row = Link.getBoundingClientRect();

		const Frame = Box.getBoundingClientRect();

		if (Row.top >= Frame.top && Row.bottom <= Frame.bottom) return;

		const Delta = Row.top - Frame.top;

		if (Math.abs(Delta) < 1) return;

		Box.scrollTop += Delta;
	};

	const Paint = (Current: string | null): void => {
		if (Current === Marked) return;

		Marked = Current;

		for (const [Id, Found] of Links) {
			const IsCurrent = Id === Current;

			for (const Link of Found) {
				Link.classList.toggle("doc-contents__link--current", IsCurrent);

				if (IsCurrent) Link.setAttribute("aria-current", "location");
				else Link.removeAttribute("aria-current");

				if (IsCurrent) Reveal(Link);
			}
		}
	};

	/**
	 * The current entry: the first target in document order that is inside the
	 * band. Reading `Targets` rather than `InBand` is what makes "first" mean
	 * *first in the document* - a `Set` iterates in insertion order, which is the
	 * order the crossings arrived in, and a reader scrolling back up would get the
	 * answer backwards.
	 *
	 * Nothing in the band means the reader is between two sections: the last mark
	 * stands, because a register that blanks itself between sections has lost the
	 * reader it was guiding.
	 */
	const Resolve = (): void => {
		for (const Target of Targets) {
			if (InBand.has(Target.id)) {
				Paint(Target.id);

				return;
			}
		}
	};

	const Observer = new IntersectionObserver(
		(Entries) => {
			for (const Entry of Entries) {
				if (Entry.isIntersecting) InBand.add(Entry.target.id);
				else InBand.delete(Entry.target.id);
			}

			Resolve();
		},

		{ rootMargin: "-25% 0px -60% 0px" },
	);

	for (const Target of Targets) Observer.observe(Target);
};

export const WireContents = (): void => {
	if (Wired) return;

	Wired = true;

	for (const Root of Array.from(
		document.querySelectorAll<HTMLElement>("[data-doc-contents]"),
	)) {
		const Body = BodyFor(Root);

		if (Body) WireOne(Root, Body);
	}
};

export default WireContents;

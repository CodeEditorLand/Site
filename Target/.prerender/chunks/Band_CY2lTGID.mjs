// Source/Component/Record/Band.ts
/** The rung an alias names. One table, so a third alias cannot mean two things. */
var Aliased = {
	wide: "break",
	tight: "beat"
};
/** Whether a declared interval is one of the two names the ladder replaced. */
var IsAlias = (Declared) => Declared === "wide" || Declared === "tight";
/**
* The rung a band opens at.
*
* A band that declares nothing is a `beat`: the site's ordinary step, and the
* one value that cannot make a page worse by being assumed. An alias resolves to
* its register's nearest rung. The stylesheet prints the same default for a band
* that declared nothing, so a block that does not ask is spaced like a beat
* instead of collapsing - this function decides what the block SAYS, and the
* ladder decides what the box PAYS.
*/
var IntervalOf = (Declared) => Declared === void 0 ? "beat" : IsAlias(Declared) ? Aliased[Declared] : Declared;
/**
* The id a band's heading carries, derived from the id its section carries.
*
* One section, one `h2`, and the section is named by that heading - so the two
* ids are one fact and are composed in one place. A caller that has a section id
* gets a heading id; a caller that has none gets none, because an id nothing
* points at is an anchor pretending to be a destination.
*/
var HeadingIDOf = (SectionID) => `${SectionID}Heading`;
export { IntervalOf as n, HeadingIDOf as t };

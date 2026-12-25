// Source/Function/Identity/Slug.ts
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
var Slug = (Value) => Value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
// Source/Function/Identity/Instance.ts
/**
* InstanceID - the address of one instance of a repeated block.
*
* A block that stands once on a page can name itself after what it prints: a
* plate is `#plate-plate-01`, and the content's own index is enough because
* there is one of it. A block that a page may legitimately print twice cannot -
* two plates of the same subject, or three board rows that are one release on
* three platforms, would publish the same id and the second one would be an
* anchor that reaches the first. The address is therefore a PLACE and a KEY:
* the section path the instance actually stands at, and the stable key the
* content already carries. Both are authored, neither is a random value, an
* array position or a render counter - an address that changes when a row above
* it is retired is not an address.
*
* A block standing alone keeps its old address by passing its own prefix as the
* place (`InstanceID("plate", plate.index)` -> `plate-plate-01`), so a published
* fragment and an existing inbound anchor are untouched. A page that repeats the
* block passes the section instead (`InstanceID("record-03", set.index)` ->
* `record-03-plates-01`), and the printed code keeps its authored case.
*
* An empty part is dropped rather than joined as a trailing separator: a caller
* with no key for an instance still gets an address, and never one ending in a
* dash that points at nothing.
*/
var InstanceID = (Place, Key) => [Place, Key].map(Slug).filter((Part) => Part !== "").join("-");
export { InstanceID as t };

// Source/Content/Artifact/Manifest.ts
/**
* Manifest - the release's published artifacts, as data.
*
* `Component/Download/Data.ts` owns the words and the order of the record; this
* module owns the one table those words are read against: the files a reader can
* download, with the facts they are checked by.
*
* ─── WHY A TABLE AND NOT A NUMBER ─────────────────────────────────────────
* The page carried `PublishedArtifacts = 0`, a constant whose own comment
* promised it was "the one place that changes" when the first artifact shipped.
* A number cannot say *which* file, on which target, at which digest - so every
* figure beside it (the instrument's count, each platform's installer,
* availability, signature, checksum and size, the verification record, the
* edition's foot) would have had to be found and changed by hand, and a page
* that changed four of five would be a page that lies about the fifth.
*
* The table is empty today and that is the fact, not a placeholder: no public
* installer, checksum or signature exists. Appending one row is the whole of
* publishing a release - the count, the availability, the digest, the signature
* and the size all follow from it, because each of them is derived here rather
* than typed beside it. The count is the table's length, never a target row's
* count: a platform the release is *prepared for* is not a file a reader can
* download, and the two sets are allowed to differ.
*
* ─── THE SIGNATURE IS A STATE, NOT A CLAIM ────────────────────────────────
* `signature` is `VERIFIED` only when the published signature actually checks.
* A row that ships a signature nobody has checked says `IN PREPARATION`, which
* is the same word the platform matrix prints for a target with no signing
* material at all - the masthead's `Signing Planned` is the plan, and this field
* is what happened. A page may not read the first as the second.
*
* `source` on a row is where the row was read from (a release manifest, a
* published checksum file), so the page's provenance lines can name the real
* authority instead of the module that happens to hold it.
*/
/**
* The three platforms a release publishes for, in the manifest's order.
*
* The list is the owner and the type is derived from it, so a fourth target
* cannot be added to the union and left out of the count the dashboard prints
* (`Targets.length`), nor counted without being a platform a row may name.
*/
var Targets = [
	"macOS",
	"Windows",
	"Linux"
];
/**
* The release's published artifacts, oldest first.
*
* Empty: nothing has been published, so building from source is the only way to
* run Land today. The first row added here is the first public artifact, and
* every figure on the page that counts one moves with it.
*/
var Published = [];
/** Where the page says this table lives, in the site's path voice. */
var ManifestSource = "CONTENT/ARTIFACT/MANIFEST.TS";
/** The artifacts published for one platform, in the table's order. */
function ArtifactsOf(platform) {
	return Published.filter((artifact) => artifact.platform === platform);
}
/** The newest published artifact, or nothing while the table is empty. */
var Latest = Published[Published.length - 1];
/** One platform's five artifact fields, read from the table above. */
function ArtifactStateOf(platform) {
	const artifacts = ArtifactsOf(platform);
	const latest = artifacts[artifacts.length - 1];
	return latest === void 0 ? {
		availability: "UNAVAILABLE",
		installer: "PREPARING",
		signature: "IN PREPARATION",
		checksum: "UNAVAILABLE",
		size: "UNAVAILABLE"
	} : {
		availability: "PUBLISHED",
		installer: latest.name,
		signature: latest.signature,
		checksum: latest.checksum,
		size: latest.size
	};
}
export { Targets as a, Published as i, Latest as n, ManifestSource as r, ArtifactStateOf as t };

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
export const Targets = ["macOS", "Windows", "Linux"] as const;

/** One platform a release publishes for. */
export type PlatformName = (typeof Targets)[number];

/** The signing state a published artifact can be in. */
export type SignatureState = "VERIFIED" | "IN PREPARATION" | "UNAVAILABLE";

/** One published artifact: the file, and the facts a reader checks it with. */
export interface PublishedArtifact {
	/** The file's name, exactly as the release publishes it. */
	readonly name: string;

	/** The platform the file installs on. */
	readonly platform: PlatformName;

	/** The architectures the file carries (`universal`, `x86_64`). */
	readonly arch: string;

	/** The published byte count with its unit (`184 MB`). */
	readonly size: string;

	/** The published digest, as its source prints it. */
	readonly checksum: string;

	/** The signing state: `VERIFIED` only when the signature checks. */
	readonly signature: SignatureState;

	/** The key the signature was issued under, when the source records it. */
	readonly keyID?: string;

	/** The day the artifact published (`2026-12-01`). */
	readonly published: string;

	/** Where the row was read from. */
	readonly source: string;
}

/**
 * The release's published artifacts, oldest first.
 *
 * Empty: nothing has been published, so building from source is the only way to
 * run Land today. The first row added here is the first public artifact, and
 * every figure on the page that counts one moves with it.
 */
export const Published: readonly PublishedArtifact[] = [];

/** Where the page says this table lives, in the site's path voice. */
export const ManifestSource = "CONTENT/ARTIFACT/MANIFEST.TS";

/** The artifacts published for one platform, in the table's order. */
export function ArtifactsOf(
	platform: PlatformName,
): readonly PublishedArtifact[] {
	return Published.filter((artifact) => artifact.platform === platform);
}

/** The newest published artifact, or nothing while the table is empty. */
export const Latest: PublishedArtifact | undefined =
	Published[Published.length - 1];

/**
 * One platform's artifact fields, derived from the table.
 *
 * The five fields are the release's own field set. A platform that publishes
 * nothing states what the page has always stated - `PREPARING` for the
 * installer, `IN PREPARATION` for the signature, `UNAVAILABLE` for the digest
 * and the size - and a platform that publishes one reads its own row.
 *
 * `availability` and `installer` are two answers, not one repeated. `AVAILABILITY`
 * is the artifact-level question - is there a file a reader can download - and it
 * is the only one of the five that answers yes or no. `INSTALLER` names the file
 * once one publishes, and before that it states the preparation word: a column
 * whose subject is the installer artifact either has one to name or is still
 * being prepared, and printing `PUBLISHED` in both columns would spend one fact
 * twice in one row.
 */
export interface ArtifactState {
	/** Is there a file to download? `PUBLISHED` or `UNAVAILABLE`. */
	readonly availability: string;

	/** The installer artifact: its file name once published, `PREPARING` before. */
	readonly installer: string;

	/** The signing material's state. */
	readonly signature: string;

	/** The published digest, or the vocabulary's word for a fact nobody has. */
	readonly checksum: string;

	/** The artifact's byte count, once an artifact exists. */
	readonly size: string;
}

/** One platform's five artifact fields, read from the table above. */
export function ArtifactStateOf(platform: PlatformName): ArtifactState {
	const artifacts = ArtifactsOf(platform);

	const latest = artifacts[artifacts.length - 1];

	return latest === undefined
		? {
				availability: "UNAVAILABLE",

				installer: "PREPARING",

				signature: "IN PREPARATION",

				checksum: "UNAVAILABLE",

				size: "UNAVAILABLE",
			}
		: {
				availability: "PUBLISHED",

				installer: latest.name,

				signature: latest.signature,

				checksum: latest.checksum,

				size: latest.size,
			};
}

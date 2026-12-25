// Source/Library/I18n/Locale/En/Download.json
var card = { "platform": {
	"linux": {
		"description": "DEB, RPM, AppImage",
		"title": "Linux"
	},
	"macos": {
		"title": "macOS",
		"universalBadge": "Universal Binary: Apple Silicon and Intel"
	},
	"windows": {
		"description": "64-bit (x64)",
		"title": "Windows"
	}
} };
var page = {
	"subtitle": "Source builds are active today. Public installers, signing and verification artifacts are still in preparation.",
	"title": "Download Land"
};
var state = {
	"active": "STATUS: SOURCE ACTIVE",
	"activeNote": "Builds from source today. The public installer, signature and checksum for this platform are in preparation.",
	"preparing": "STATUS: PREPARING",
	"preparingNote": "Builds from source today. The public installer, signature and checksum for this platform are in preparation.",
	"noArtifacts": "STATUS: NO PUBLIC ARTIFACTS",
	"noArtifactsNote": "Source builds are active for all three platforms. No installer, checksum or signature has been published yet, so a source build is the only way to run Land today.",
	"unavailable": "UNAVAILABLE"
};
var status = {
	"kicker": "SOURCE ACTIVE INSTALLERS IN PROGRESS",
	"heading": "Land builds from source today. No installer is available to download yet.",
	"standfirst": "macOS, Windows and Linux all build from the repository. None has a published installer, signature or checksum, so a source build is the only way to run Land today.",
	"footnote": "Source build: the two-step build in the Land repository's Documentation/GitHub/Building.md. Installer, signing and checksum status is quoted from this page's release manifest.",
	"sentence": "Nothing here is downloadable yet. Land builds from source on macOS, Windows and Linux; public installers, signing and verification artifacts are still in preparation.",
	"well": "BUILD FROM SOURCE"
};
var ladder = {
	"kicker": "/POSITION",
	"heading": "How far along the line from source to signed artifact.",
	"standfirst": "One axis, five positions, and the state of each. A matrix compares what is true in each column; this line answers a different question - which of these things exists today.",
	"footnote": "The order is the release's, not the page's: source, a build from it, an installer, its checksum, its signature. Positions that are not reached print the state vocabulary's word rather than a blank, so the rail says how far the release has come without claiming it has arrived."
};
var platforms = {
	"kicker": "/PLATFORMS",
	"heading": "What each platform's artifact state is today.",
	"standfirst": "The release manifest's own fields, one row per target. The artifact columns are the ones a public release fills in; the architecture column is the one that differs today."
};
var evidence = {
	"kicker": "/EVIDENCE",
	"heading": "What the release has a picture of, and what it does not.",
	"standfirst": "One verified capture, printed at plate scale, beside the three screens the manual documents in full and the capture the build carries for each: none.",
	"footnote": "A plate is not a screenshot. The one capture in the build is a texture study of the Land element's material, and it is printed as evidence of the material rather than of the interface; the set beside it says the same thing cell by cell."
};
var requirements = {
	"kicker": "/REQUIREMENTS",
	"heading": "What each platform needs before it builds.",
	"footnote": "Minimum requirements, with the recommended figure in the panel beside it. The processor notes read as a pair: at the minimum your code runs at native CPU speed; at the recommended your work spans every monitor.",
	"toolchain": "BUILD TOOLCHAIN (SOURCE)"
};
var install = {
	"kicker": "/INSTALL",
	"heading": "The source build is the only install path today.",
	"standfirst": "Two steps in the Land repository, then one command to run the app. Every line is copied from the repository's own building document.",
	"footnote": "Commands are quoted from the Land repository's Documentation/GitHub/Building.md: Step 1, Step 2, and Running the Application. The well prints each line as the document writes it and copies it without the shell prompt or the trailing annotation.",
	"step": {
		"one": "STEP 01 / COMPILE VS CODE SOURCE",
		"two": "STEP 02 / BUILD LAND APPLICATION"
	}
};
var previousReleases = {
	"description": "No public releases yet. Older versions appear here when they ship; until one does, the record prints EMPTY and keeps its address.",
	"title": "Previous Releases",
	"kicker": "/PREVIOUS RELEASES",
	"heading": "Nothing to go back to yet.",
	"state": "RECORD: EMPTY"
};
var subtitle = "Source builds are active today. Public installers, signing and verification artifacts are still in preparation; until they ship, the build from source is the only install path, and the method band above names the six stages that build it.";
var systemRequirements = {
	"minimum": "Minimum Requirements",
	"recommended": "Recommended for the Best Experience",
	"subtitle": "The floor each platform needs before a source build runs, and the figure the project recommends above it.",
	"supportedOS": "Supported Operating Systems",
	"title": "System Requirements"
};
var title = "Download Land";
var verification = {
	"description": "Release downloads publish checksums and signatures when public installers are available.",
	"downloadButton": "View Verification Plan",
	"title": "Verification Ships With Public Releases.",
	"verifyButton": "Verify Download"
};
var verify = {
	"kicker": "/VERIFY",
	"standfirst": "There is no artifact to check yet. These are the fields the first installer will publish, and the check that will apply to it.",
	"footnote": "The check is the standard one for the artifacts this record promises: the digest the installer publishes, and the PGP signature the masthead marks as planned. On Linux, sha256sum prints the same digest as shasum -a 256."
};
var labels = {
	"version": "Version:",
	"size": "Size:",
	"requirements": "Requirements:",
	"loading": "Reading the release manifest",
	"errorTitle": "The release manifest did not load",
	"downloadFailed": "The download did not start: no artifact is published for this platform.",
	"downloadFor": "Download for {{platform}}",
	"copiedToClipboard": "{{label}} copied to clipboard.",
	"failedToCopy": "Could not copy {{label}}",
	"sha256Checksum": "SHA-256 Checksum",
	"pgpSignature": "PGP Signature",
	"verificationInstructions": "Verification Instructions",
	"downloadVerification": "Download Verification",
	"integrityCheck": "Integrity Check",
	"copy": "Copy",
	"signedWithKeyId": "Signed with key ID  {{keyId}}"
};
var manifest = {
	"title": "Release Manifest",
	"heading": "Release Manifest",
	"subtitle": "Source builds are active today. Public installers, signing and verification artifacts are still in preparation.",
	"kicker": "/RELEASE MANIFEST",
	"headline": "RELEASE_01 lists three platforms and publishes no artifact.",
	"footnote": "The manifest carries a release index, a channel and a per-platform status. It carries no version, no release date and no artifact size - those print UNAVAILABLE until a public installer publishes them.",
	"empty": "No release is published. The manifest prints the fields it cannot fill as UNAVAILABLE; the source build is the only path that exists."
};
var transparency = {
	"title": "Telemetry Is Compile-Gated in Land.",
	"subtitle": "Telemetry and tracing sit behind named Rust feature gates in the native layer. Nothing is emitted by default; each build profile explicitly lists which paths are compiled in.",
	"kicker": "/TRANSPARENCY"
};
var platform = {
	"matrix": { "caption": "ARCH and REQUIREMENTS are this page's target facts - what each target builds for and what it needs. INSTALLER, AVAILABILITY, SIGNATURE, CHECKSUM and SIZE are the release manifest's artifact fields; UNAVAILABLE means no public value has been published." },
	"field": {
		"arch": "ARCH:",
		"signing": "SIGNING:",
		"size": "SIZE:",
		"checksum": "CHECKSUM:"
	},
	"status": {
		"active": "STATUS: ACTIVE",
		"preparing": "STATUS: PREPARING"
	},
	"note": { "preparation": "STATUS: PREPARING" }
};
var Download_default = {
	card,
	page,
	state,
	status,
	ladder,
	platforms,
	evidence,
	requirements,
	install,
	previousReleases,
	subtitle,
	systemRequirements,
	title,
	verification,
	verify,
	labels,
	manifest,
	transparency,
	platform
};
export { title as _, labels as a, verify as b, page as c, previousReleases as d, requirements as f, systemRequirements as g, subtitle as h, install as i, platform as l, status as m, card as n, ladder as o, state as p, evidence as r, manifest as s, Download_default as t, platforms as u, transparency as v, verification as y };

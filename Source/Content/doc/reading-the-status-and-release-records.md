---
title: "Reading the Status and Release Records"
section: "Reference"
order: 13
description:
    "How to read the Download manifest and the Status board - what a target, a
    published artifact, a lifecycle word and a known zero each mean."
navTitle: "Status and Release Records"
---

The [Download](/Download) and [Status](/Status) pages answer different questions, and their
words are not interchangeable. Download describes the distribution record: the platforms a
release is prepared for, the artifact fields a public release fills in, and the source build
that is the only install path today. Status groups every record the site files with a state,
under the four columns of the state vocabulary.

A target named in a manifest is not evidence that an installable artifact exists. This page
states how to read both records without turning one into the other.

## Read the Scope Before the Count 🔢

| Figure       | Value today           | What it counts                        | Source                                      |
| ------------ | --------------------- | ------------------------------------- | ------------------------------------------- |
| `TARGETS`    | 3                     | The platform table's length           | `Content/Artifact/Manifest.ts`, `Targets`   |
| `ARTIFACTS`  | 0                     | The published-artifact table's length | `Content/Artifact/Manifest.ts`, `Published` |
| `RECORDS`    | the board's row count | Every record filed with a state       | `Content/More/Status.ts`, `TotalRows`       |
| `VOCABULARY` | 8                     | The closed state vocabulary           | `Content/More/Status.ts`, `Vocabulary`      |

`ARTIFACTS: 0` is a known zero: the set exists and contains no published items. It is not
`UNAVAILABLE`, which the vocabulary defines as a fact that exists and is empty - "never a
zero: a zero is a measurement". The two are different answers to different questions, and a
page that printed one where the other belongs would be lying about what it measured.

## The Two Records 🗂️

| Record   | Question it answers                                                      | What it reads                                                | Route                  |
| -------- | ------------------------------------------------------------------------ | ------------------------------------------------------------ | ---------------------- |
| Download | What is the distribution, and what can I install?                        | `Component/Download/Data.ts`; `Content/Artifact/Manifest.ts` | [/Download](/Download) |
| Status   | What is live, what is on the way, what is retired, what is not measured? | `Content/More/Status.ts`; the record modules it reads        | [/Status](/Status)     |

Download's manifest carries a release index, a channel and a per-platform status. It carries
no published version, release date, release commit or artifact size until a public installer
publishes them; those fields print `UNAVAILABLE`. Status derives every row from the record
modules rather than retyping a status, so the board is the records rather than a second copy
of them.

## The Eight-Word Vocabulary 🔤

| Word          | Meaning                                                                        | Column       |
| ------------- | ------------------------------------------------------------------------------ | ------------ |
| `READY`       | The action can be taken now. Used of a surface, never of an element.           | none today   |
| `ACTIVE`      | The record exists and is being worked on. The site's ordinary live state.      | IN FORCE     |
| `LOADING`     | The thing is arriving and has not arrived. Used of a release in flight.        | ON THE WAY   |
| `PREPARING`   | The thing is announced and not yet started. Used of a target with no artifact. | ON THE WAY   |
| `VERIFIED`    | The claim was checked against something outside this site. Rare on purpose.    | IN FORCE     |
| `UNAVAILABLE` | The fact exists and is empty. Never a zero: a zero is a measurement.           | NOT MEASURED |
| `INTERRUPTED` | An action failed. Always printed with its cause and its next step.             | none today   |
| `ARCHIVED`    | The record existed and does not now. It keeps its address and its facts.       | RETIRED      |

The four columns are the four questions a reader arrives with: IN FORCE (`ACTIVE`,
`VERIFIED`), ON THE WAY (`PREPARING`, `LOADING`), RETIRED (`ARCHIVED`) and NOT MEASURED
(`UNAVAILABLE`). `READY` and `INTERRUPTED` answer no column's question because no record the
board files states either today; a column for a word nothing states would be a shelf kept
empty on purpose.

## Publication Is Not a Target 📦

Download's ladder has five positions: SOURCE, BUILD, INSTALLER, CHECKSUM and SIGNATURE.
Today the first two are reached - the repository is public and the two build steps produce a
running application - and the last three print `NOT PUBLISHED`. Status's publication axis
states the same progression from SOURCE to SIGNED ARTIFACT, with `UNSIGNED INSTALLER` and
`SIGNED INSTALLER` at `NOT BUILT` and `STORE CHANNEL` at `NOT OPEN`, all three in the
`UNAVAILABLE` state.

A platform row can say `SOURCE ACTIVE` while its installer, availability, checksum,
signature and size say `PREPARING` or `UNAVAILABLE`. Those are two facts at two scopes: the
platform's source build is documented, and the artifact for that platform has not published.
Read the row's artifact columns before reading its status word.

## Known Zero, Unavailable, Preparing ⚖️

| State           | What it means                                                  | Example today                                        |
| --------------- | -------------------------------------------------------------- | ---------------------------------------------------- |
| Known zero      | The set was measured and contains no members                   | `ARTIFACTS: 0`; `Published` is empty                 |
| `UNAVAILABLE`   | The fact exists and is empty; not a measurement of zero        | Release date, version, build, commit, checksum, size |
| `PREPARING`     | The thing is announced and not yet started                     | Each platform's installer before publication         |
| `NOT PUBLISHED` | A position on the publication ladder that has not been reached | Installer, checksum and signature                    |

The distinction matters because each one licenses a different sentence. "No artifact has
published" is a statement about the table; "the checksum is unavailable" is a statement
about a field; "the installer is preparing" is a statement about a target. None of them
means "the download failed", and none of them is evidence that a build exists.

## Where to Verify ✅

- [/Download](/Download) - the release manifest, the per-platform matrix and the source-build commands.
- [/Status](/Status) - the board of every record with a state, its four columns and the publication axis.
- `Source/Content/Artifact/Manifest.ts` - the published-artifact table and the derived artifact fields.
- `Source/Component/Download/Data.ts` - the manifest's words, the platform table and the release ladder.
- `Source/Content/More/Status.ts` - the board's rows, the eight-word vocabulary and the publication axis.

While the published table is empty, the verification well is a template: `<artifact>` stands
for a file name no release has published yet. Do not paste it into a shell and expect a
result, and do not read a target name, a badge or a planned signature as a published
artifact.

## Related Documentation 📖

- [Installation](/Doc/installation) - the source-build guide the Download record points to
- [Choosing a Build Path](/Doc/choosing-a-build-path) - the three build paths and the supported distribution
- [First Launch Checkpoints](/Doc/first-launch-checkpoints) - what to observe after the build
- [Build Matrix](/Doc/build-matrix) - build variants and environment variables
- [CI/CD Pipeline](/Doc/ci-cd-pipeline) - the automation, and why a green workflow is not a built application

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)

---
title: "Why We Chose CC0 1.0 Universal for a Code Editor"
summary: "Public domain licensing, no CLA, no copyright assignment - maximum freedom."
publishedAt: "2026-04-03"
tags: ["Open Source", "Licensing", "CC0", "Community"]
author: "CodeEditorLand"
readTime: 3
---

Code Editor Land is released under
[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) - a
public domain dedication. This means the entire codebase, including every `Rust`
crate, `TypeScript` package, and build script, carries no copyright restrictions
whatsoever.

## What CC0 Actually Means

CC0 is not a license in the traditional sense. It is a waiver. The copyright
holders irrevocably surrender all copyright and related rights to the work, to
the fullest extent permitted by law. Where waiver is not legally possible (as
in some jurisdictions), CC0 includes a permissive fallback license.

In practical terms:

- You can use [Land](https://github.com/CodeEditorLand/Land)'s code in proprietary software.
- You can modify it without publishing your changes.
- You do not need to include attribution (though it is appreciated).
- You can sell products built on top of it.
- No patent claims are made or reserved.

## No CLA, No Copyright Assignment

Many open-source projects require contributors to sign a Contributor License
Agreement (CLA) that transfers or grants broad rights over their contributions.
Others require full copyright assignment to a corporate entity.

[Land](https://github.com/CodeEditorLand/Land) requires neither.

When you submit a pull request to any CodeEditorLand repository, your
contribution is accepted under the same CC0 dedication. There is no paperwork,
no legal review, no waiting period. You retain the ability to use your own code
however you wish - CC0 does not restrict the contributor, only the project's
ability to restrict others.

## Why Not MIT, Apache 2.0, or GPL?

Each of these licenses carries conditions that create friction:

| License    | Condition                                        |
| ---------- | ------------------------------------------------ |
| MIT        | Must include copyright notice and license text   |
| Apache 2.0 | Must include notice, state changes, patent grant |
| GPL 3.0    | Must distribute source for derivative works      |

These conditions are reasonable and well-intentioned. But for a code editor - a
tool that developers use to build everything else - we wanted zero friction. You
should not need a lawyer to decide whether you can embed a snippet from your
editor's source into your project.

CC0 eliminates that question entirely.

## The Architecture Decision

A CC0 dedication is a deliberate architectural choice, not only a legal one. It
shapes how the codebase is organized. When every component carries no
restrictions, there is no need for licensing headers on every file, no license
compliance tooling in CI, and no per-component license auditing. The build
pipeline stays lean. The [`Maintain`](https://github.com/CodeEditorLand/Maintain) element focuses on build orchestration,
build-manual/codegen/icon generation, and development tooling rather than
license compliance. Source inlining lives in the shared
`Substrate/Eliminate` crate and is invoked through `Maintain Eliminate`.

Every [Land](https://github.com/CodeEditorLand/Land) element -- [`Mountain`](https://github.com/CodeEditorLand/Mountain), [`Cocoon`](https://github.com/CodeEditorLand/Cocoon), [`Grove`](https://github.com/CodeEditorLand/Grove), [`Sky`](https://github.com/CodeEditorLand/Sky), [`Wind`](https://github.com/CodeEditorLand/Wind), [`Vine`](https://github.com/CodeEditorLand/Vine),
[`Air`](https://github.com/CodeEditorLand/Air), [`Echo`](https://github.com/CodeEditorLand/Echo), and the rest of the current 17 Elements -- shares the same public domain status. This means
components can be extracted, combined, or embedded without license compatibility
analysis.

## How NLnet Makes This Possible

Developing a full-featured code editor without a commercial license or a SaaS
revenue model requires funding that does not depend on restricting the output.
The [NGI0 Commons Fund](https://nlnet.nl/commonsfund/), established by
[NLnet](https://nlnet.nl) with financial support from the European Commission's
Next Generation Internet program, provides exactly this. The grant funds
development of open internet infrastructure without requiring proprietary
lock-in.

[PlayForm](https://PlayForm.Cloud) develops and maintains the project under this funding model. The
funding model ensures that CC0 licensing is sustainable - contributors and
maintainers are compensated through public interest funding, not through
monetizing user data or restricting distribution.

## What This Means for You

- **If you are an individual developer** - CC0 means [Land](https://github.com/CodeEditorLand/Land) is yours. Fork it, ship it,
  break it apart, rebuild it.
- **If you are a company** - CC0 means there is no license compliance burden. Your
  legal team does not need to audit it. Your procurement process does not need to
  flag it.
- **If you are a contributor** - CC0 means your code reaches the widest possible
  audience without gatekeepers.

That is the kind of freedom a code editor should provide.

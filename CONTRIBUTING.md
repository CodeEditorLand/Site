# Contributing Guidelines

## Code of Conduct

We are committed to creating a welcoming and inclusive environment for all
contributors. Please read and abide by our Code of Conduct below. By
participating in this community, you agree to uphold these standards.

### Our Pledge

We pledge to make participation in our community a harassment-free experience
for everyone, regardless of age, body size, visible or invisible disability,
ethnicity, sex characteristics, gender identity and expression, level of
experience, education, socio-economic status, nationality, personal appearance,
race, caste, color, religion, or sexual identity and orientation.

### Our Standards

We strive to create a positive environment. Examples of behavior that
contributes to this include:

- Demonstrating empathy and kindness
- Being respectful of differing opinions and experiences
- Giving and gracefully accepting constructive feedback
- Accepting responsibility for mistakes and learning from them
- Focusing on the best interests of the community

Unacceptable behavior includes harassment, derogatory comments, personal
attacks, publishing private information without permission, and other
unprofessional conduct.

### Enforcement

Instances of abusive or unacceptable behavior may be reported to
Community@editor.land. All complaints will be reviewed and investigated fairly.
Community leaders will enforce these standards and may take corrective action,
including warning, temporary banning, or permanent banning from the community.

The full Code of Conduct is adapted from the
[Contributor Covenant](https://www.contributor-covenant.org/).

---

## How to Contribute

We welcome contributions from the community. See our
development workflow, coding standards, and pull request process.

### Getting Started

#### Prerequisites

- **Node.js 26.14+** - Download from [nodejs.org](https://nodejs.org/); pinned in
  `.node-version` / `.nvmrc`, and `package.json` requires `>=26.14.0`
- **pnpm** - CI pins 9.3.0 via `pnpm/action-setup`; the local shim reports 10.x
- **Git** for version control

#### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
    ```bash
    git clone https://github.com/YOUR_USERNAME/Site.git
    cd Site
    ```
3. Add the upstream remote:
    ```bash
    git remote add upstream https://github.com/CodeEditorLand/Site.git
    ```

#### Install Dependencies

```bash
# Install dependencies from the repository root
cd Site
pnpm install
```

### Development Workflow

#### Frontend (Site)

```bash
cd Site

# Start development server with HMR
pnpm run Run
# Access at http://localhost:9999

# Type checking
pnpm exec tsc --noEmit

# Formatting
pnpm run Format

# Unit tests
pnpm run test

# Build for production
pnpm prepublishOnly
# Output in Target/ directory
```

#### Backend (Workers)

The Cloudflare Workers backend is not part of this repository. The Site reads
its URLs from `PUBLIC_AUTH_WORKER_URL`, `PUBLIC_DOWNLOAD_WORKER_URL`,
`PUBLIC_ANALYTICS_WORKER_URL`, and `PUBLIC_STATUS_WORKER_URL`; the defaults in
`.env.example` are ports 8787, 8788, 8789, and 8790 respectively.

#### Environment Configuration

Copy the example and fill in your Auth0 credentials:

```bash
cp .env.example .env
```

**`.env`** - minimum required for local dev:

```env
PUBLIC_AUTH_WORKER_URL=http://localhost:8787
PUBLIC_DOWNLOAD_WORKER_URL=http://localhost:8788
PUBLIC_ANALYTICS_WORKER_URL=http://localhost:8789
PUBLIC_STATUS_WORKER_URL=http://localhost:8790
PUBLIC_FRONTEND_URL=http://localhost:9999

# Auth0 - create a Single Page Application at manage.auth0.com
# No client secret needed: SPA type uses PKCE (secret-free by design)
AUTH0_DOMAIN=<your-tenant>.eu.auth0.com
AUTH0_CLIENT_ID=<your-client-id>
```

In your Auth0 application settings, add these for local development:

| Field                 | Value                                 |
| --------------------- | ------------------------------------- |
| Allowed Callback URLs | `http://localhost:9999/OAuth/Success` |
| Allowed Logout URLs   | `http://localhost:9999`               |
| Allowed Web Origins   | `http://localhost:9999`               |

See `.env.example` for the full reference including enterprise SSO and
production Cloudflare Pages setup. The dev server port (9999) comes from
`Configuration.json`; some older comments in `.env.example` still show `4321`.

### Code Style

We enforce consistent code style across the project:

- **TypeScript Strict Mode:** All code uses `strict: true` and
  `exactOptionalPropertyTypes: true`
- **PascalCase:** Files, components, interfaces, classes, type definitions
- **camelCase:** Variables, functions, methods, properties
- **kebab-case:** URLs, CSS classes, file names for assets
- **UPPER_SNAKE_CASE:** Constants, environment variables, configuration keys
- **Imports:** Grouped by external (Node, third-party) then internal,
  alphabetized within groups
- **Formatting:** Run `pnpm run Format` (`sh Maintain/Format.sh`). Prettier uses
  `prettier.config.cjs` (tabs, 4-wide, double quotes, 80 columns); the script
  also runs the Markdown table formatter and the TypeScript blank-line
  formatter. Formatting is not applied automatically on commit.

#### TypeScript Rules

- No use of `any` type without explicit justification
- All function parameters and return types must be typed
- All React component props must have proper interface definitions
- Use `unknown` instead of `any` for values of unknown type
- Prefer `type` for union types, `interface` for object shapes
- All async functions must have proper error handling with try/catch

#### Component Standards

All UI components must:

- Use shadcn/ui primitives as base (do not modify directly)
- Enforce the design tokens in `Source/Stylesheet/System/_Token.scss` and the
  base rules in `_Base.scss`
- The site is light-only: use the design tokens, with no dark/light mode switch
- Be accessible: proper ARIA labels, keyboard navigation, color contrast
- Include proper TypeScript interfaces for props
- Use `className` prop for style extension (passed to root element)
- Avoid inline styles, use Tailwind utility classes

### Project Structure

```
Site/
├── Source/
│   ├── Component/             # UI families: UI/ (shadcn primitives), Dynamic/, Layout/,
│   │                          # Home/, Doc/, Auth/, Download/, Social/, ...
│   ├── Content/               # Page content and docs (Doc/, Home/, Specimen/, ...)
│   ├── Function/              # Configuration, Markdown, Route, OpenGraph, ...
│   ├── Generated/             # Generated source artifacts
│   ├── Layout/                # Base.astro
│   ├── Library/               # API/, I18n/ (Locale/<Locale>/*.json), Theme/, ...
│   ├── pages/                 # Astro page routes (including Specimen/, Doc/, ...)
│   ├── Script/                # Client scripts (Motion/, Firebase.ts, Register.ts)
│   ├── Stylesheet/            # Tailwind.css + System/ (SCSS design system)
│   ├── Test/                  # Vitest setup and tests
│   ├── Type/                  # Shared TypeScript types
│   └── Variable/              # Shared variables
├── Public/                    # Static public assets
├── Documentation/             # Site documentation (Component-Reference.md is generated)
├── Maintain/                  # Format.sh, Format/, Script/Reference.mjs, JELLY_CONVERSION.md
├── Vendor/JellyUI/            # Git submodule
├── Target/                    # Build output (generated)
├── astro.config.ts
├── Configuration.json         # Site URL, port (9999), and build switches
├── package.json
├── tsconfig.json
├── prettier.config.cjs
├── tailwind.config.js         # Legacy theme/typography config loaded by Tailwind v4
└── vitest.config.ts
```

### Adding New Components

When creating new components:

1. **Determine category:**
    - `UI/` - Base primitives extending shadcn (rare)
    - `Dynamic/` - Content-driven components with schemas
    - `Layout/` - Page layout components (Header, Footer)
    - `Home/` - Homepage bands and sections
    - `Doc/` - Documentation/manual components
    - `Auth/` - Authentication flows
    - `Download/` - Download-related components
    - `Social/` - Social sharing, meta tags
    - Other feature folders under `Source/Component/` follow the same pattern.

2. **Use PascalCase** for filename: `MyComponent.tsx`

3. **Define TypeScript interface** for props/content:

    ```typescript
    interface MyComponentProps {
    	title: string;
    	items?: string[];
    }

    export function MyComponent({ title, items = [] }: MyComponentProps) {
    	// Component implementation
    }
    ```

4. **Implement with shadcn primitives** (if UI component):

    ```typescript
    import { Button } from "../UI/Button";
    import { Card } from "../UI/Card";
    ```

5. **Add translations** to appropriate namespace JSON files:

    ```json
    // Source/Library/I18n/Locale/En/Home.json
    {
    	"myComponent": {
    		"title": "My Title",
    		"description": "My description"
    	}
    }
    ```

6. **Export from index.ts** in component category:

    ```typescript
    // Components/MyCategory/index.ts
    export { MyComponent } from "./MyComponent";
    ```

7. **Update the generated reference** by changing the family module under
   `Source/Content/Specimen/` and running `node Maintain/Script/Reference.mjs`;
   never edit `Documentation/Component-Reference.md` by hand

### Adding New Translations

Translation keys are namespace-based. Locale folders are `En`, `Bg`, `De`,
`Es`, and `Fr`; each namespace is a PascalCase JSON file under
`Source/Library/I18n/Locale/<Locale>/` (for example `En/Home.json`).

1. **Add keys** to the English namespace file first:
    ```json
    // Source/Library/I18n/Locale/En/Home.json
    {
    	"myComponent": {
    		"title": "English Title",
    		"description": "English description"
    	}
    }
    ```
2. **Mirror the keys** in the other locale folders (`Bg/`, `De/`, `Es/`, `Fr/`)
   in the matching namespace file
3. **Use in component:**
    ```typescript
    const { t } = useTranslation('home');
    return <h1>{t('myComponent.title')}</h1>;
    ```

### Translation Namespaces

| Namespace  | Purpose                         | File            |
| ---------- | ------------------------------- | --------------- |
| `account`  | Authentication forms            | `Account.json`  |
| `blog`     | Blog content                    | `Blog.json`     |
| `common`   | Shared button/label/error texts | `Common.json`   |
| `doc`      | Documentation/manual content    | `Doc.json`      |
| `download` | Download page content           | `Download.json` |
| `footer`   | Footer text and links           | `Footer.json`   |
| `header`   | Navigation labels               | `Header.json`   |
| `home`     | Homepage content                | `Home.json`     |
| `meta`     | Page meta titles/descriptions   | `Meta.json`     |
| `verify`   | Email verification states       | `Verify.json`   |

### Design System Compliance

All UI components must adhere to the Code Editor Land design tokens in
`Source/Stylesheet/System/_Token.scss` and the base rules in
`Source/Stylesheet/System/_Base.scss`. Tailwind CSS v4 enters through
`Source/Stylesheet/Tailwind.css`, which loads the legacy JS theme/typography
config (`tailwind.config.js`) via `@config`.

- **Light-only:** there is no dark mode; the token layer declares no dark theme.
- **Flat:** the token layer declares no gradients and no shadows.
- **Radius and borders:** use the token variables and base rules rather than
  hardcoding one-off radii or border widths in components.
- **Colors:** use the token-backed utilities (`bg-primary`, `text-foreground`,
  `border-border`, etc.) rather than literal colors.

### External Workers

The Site talks to four Cloudflare Workers through the URL variables documented
in `.env.example`: Auth (`PUBLIC_AUTH_WORKER_URL`, port 8787), Download
(`PUBLIC_DOWNLOAD_WORKER_URL`, port 8788), Analytics
(`PUBLIC_ANALYTICS_WORKER_URL`, port 8789), and Status
(`PUBLIC_STATUS_WORKER_URL`, port 8790). Their source, deployment, and endpoint
implementations are not part of this repository.

The Site's API wrappers live in `Source/Library/API/` (`Authentication.ts`,
`Download.ts`, `Status.ts`, `Analytics.ts`, and `Outcome.ts`), with shared
transport code in `Source/Library/WorkerClient.ts`.

### Testing

#### Frontend Testing

```bash
cd Site

# Type checking
pnpm exec tsc --noEmit

# Formatting
pnpm run Format

# Unit tests
pnpm run test

# Build verification
pnpm prepublishOnly
```

#### Backend Testing

The Cloudflare Workers backend is not part of this repository; its checks run
outside the Site repository.

#### Integration Testing

1. Start any external Workers required by the flow
2. Start the Site: `cd Site && pnpm run Run`
3. Test full user flows:
    - Registration → email verification → login → logout
    - Download flow (after uploading binaries to R2)
    - Pageview tracking → analytics queries
    - OAuth (with valid OAuth app credentials)

### Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

**Types:**

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Formatting, missing semicolons, etc. (no code change)
- `refactor` - Code restructuring (no functional change)
- `perf` - Performance improvement
- `test` - Adding or fixing tests
- `build` - Build system, dependencies, CI changes
- `ci` - CI/CD changes
- `chore` - Other changes (no production code impact)
- `revert` - Revert a previous commit

**Examples:**

```
feat(auth): add OAuth support for Google and GitLab

fix(button): add missing border class to Button component

docs(reference): regenerate Component-Reference.md from family matrices

chore(deps): update TypeScript to 7.1.2
```

### Pull Request Process

1. **Create a feature branch** from `Current`:

    ```bash
    git checkout -b feat/my-feature
    ```

2. **Make your changes** following code style guidelines.

3. **Test your changes** locally:
    - Site type-checks and builds without errors
    - `pnpm run test` passes
    - Formatting is clean
    - Manual testing of affected features

4. **Commit your changes** with conventional commit message:

    ```bash
    git add .
    git commit -m "feat(component): add new DynamicCard with schema validation"
    ```

5. **Push to your fork**:

    ```bash
    git push origin feat/my-feature
    ```

6. **Open a Pull Request** against the `Current` branch of the upstream
   repository.

7. **PR Description:**
    - Explain what the change does and why
    - Reference related issues (e.g., "Closes #123")
    - Include screenshots for UI changes
    - Note any breaking changes

8. **Code Review:**
    - Maintainers will review your code
    - Address review comments (request changes if needed)
    - Squash commits before merging (maintain clean history)

9. **Merge:**
    - After approval, maintainers will merge your PR
    - We use "Squash and merge" to keep history clean

### Issue Reporting

Found a bug or have a feature request?

1. **Search existing issues** to avoid duplicates
2. **Open a new issue** using the appropriate template
3. **Provide detailed information:**
    - Steps to reproduce (for bugs)
    - Expected vs actual behavior
    - Screenshots if applicable
    - Environment details (OS, browser, Node version)
    - Logs or error messages

Issue templates are available for:

- Bug report
- Feature request
- Documentation improvement

### Community

- **GitHub Discussions:** For questions, ideas, and general discussion
- **Discord:** [Land Community](https://discord.gg/land) for real-time chat
- **Email:** support@editor.land for sensitive matters

---

## Additional Resources

- [README.md](./README.md) - Project overview and development commands
- [Documentation/README.md](./Documentation/README.md) - Site documentation and
  the generated component reference workflow
- [Documentation/Component-Reference.md](./Documentation/Component-Reference.md) -
  Generated component reference (do not edit by hand)
- [Maintain/JELLY_CONVERSION.md](./Maintain/JELLY_CONVERSION.md) - Jelly surface
  conversion notes

---

## Thank You

Your contributions make Code Editor Land possible. We appreciate your time and
effort in improving this project for everyone.

**Built with gratitude by the Code Editor Land team**

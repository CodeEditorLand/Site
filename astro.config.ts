export const __INCREMENT__ = `${(await import("./Source/Function/Configuration/Environment.js")).default}-${(await import("ulid")).ulid()}`;

const On = (await import("./Source/Function/Configuration/On.js")).default;

const Sourcemap = (await import("./Source/Function/Configuration/Sourcemap.js"))
	.default;

const { resolve: Resolve } = await import("node:path");

// The lab switch, and the build step that keeps a lab route out of the output.
// Both are read here and nowhere else in this file: `Served` decides the sitemap,
// `LabIntegration` removes the emitted directory. `Function/Configuration/Lab.mjs`
// holds the decision, `Function/Route/Lab.ts` the wiring.
const { Served } = await import("./Source/Function/Configuration/Lab.mjs");

const { default: LabIntegration } =
	await import("./Source/Function/Route/Lab.js");

const { default: remarkCallout } =
	await import("./Source/Function/Markdown/Callout.js");

const { default: remarkMermaid } =
	await import("./Source/Function/Markdown/Mermaid.js");

const { default: remarkCodeMentions } =
	await import("./Source/Function/Markdown/CodeMentions.js");

const { default: remarkHeading } =
	await import("./Source/Function/Markdown/Heading.js");

const { unified } = await import("@astrojs/markdown-remark");

const MarkdownProcessor = unified({
	remarkPlugins: [
		remarkCallout,
		remarkMermaid,
		remarkCodeMentions,
		remarkHeading,
	],
});

export default (await import("astro/config")).defineConfig({
	markdown: {
		syntaxHighlight: "shiki",

		shikiConfig: {
			theme: "github-light",
		},

		processor: MarkdownProcessor,
	},

	srcDir: "./Source",

	publicDir: "./Public",

	outDir: "./Target",

	site: (await import("./Source/Function/Configuration/Site.js")).default,

	compressHTML: (
		await import("./Source/Function/Configuration/CompressHTML.js")
	).default,

	devToolbar: {
		enabled: (await import("./Source/Function/Configuration/DevToolbar.js"))
			.default,
	},

	prefetch: {
		defaultStrategy: (
			await import("./Source/Function/Configuration/PrefetchStrategy.js")
		).default,

		prefetchAll: (
			await import("./Source/Function/Configuration/PrefetchAll.js")
		).default,
	},

	server: {
		port: (await import("./Source/Function/Configuration/Port.js")).default,

		host: true,
	},

	build: {
		concurrency: (
			await import("./Source/Function/Configuration/BuildConcurrency.js")
		).default,
	},

	integrations: [
		// The lab runs first, and the order is the mechanism: `Route/Integration.ts`
		// scans `Target/` in its own `astro:build:done` to build `RouteMap.json`,
		// the service worker's route table and `_redirects`, so the directory has
		// to be gone before that hook runs - otherwise a removed route leaves a
		// `301 /specimen → /Specimen` rule pointing at nothing. The sitemap is
		// kept out of the lab by its filter below, not by this hook.
		LabIntegration(),

		(await import("@astrojs/react")).default({
			// @ts-ignore
			devtools: On,
		}),

		(await import("@astrojs/mdx")).default({
			syntaxHighlight: "shiki",

			shikiConfig: {
				theme: "github-light",
			},
		}),

		(await import("@astrojs/sitemap")).default({
			filter: (Page) => {
				const Lower = Page.toLowerCase();

				// The path this entry will be served at, without its trailing
				// slash: the form `Served` compares. `@astrojs/sitemap` hands over
				// absolute URLs, so the origin comes off first; a path that
				// arrives relative is already one.
				const Path =
					(Page.includes("://")
						? new URL(Page).pathname
						: Page
					).replace(/\/+$/, "") || "/";

				// `@astrojs/sitemap` writes its list from the `pages` array Astro
				// hands the hook, not from a directory scan - so removing the
				// directory cannot keep a route out of the sitemap on its own.
				// `Served` is the lock here, and it is the same predicate the
				// registry and the build step read.
				return (
					!Lower.includes("/dashboard") &&
					!Lower.includes("/account/") &&
					!Lower.includes("/oauth/") &&
					Served(Path)
				);

				// TODO: Add blog slugs once B1/B2 (Blog Content Collections) are merged
			},
		}),

		// Route Redirect - local-first PascalCase URL routing + caching.
		// Must run AFTER @astrojs/sitemap so the sitemap post-processor
		// can rewrite lowercase URLs to PascalCase canonicals.
		// Handles:
		//   1. Route redirect (variant URLs → PascalCase canonical)
		//   2. Network-first page cache (offline support)
		//   3. Cache-first asset cache (_astro/*, Asset/*, Favicon/*)
		//   4. Cloudflare _redirects generation
		//   5. Sitemap URL canonicalization
		(await import("./Source/Function/Route/Integration.js")).default(),

		...((await import("./Source/Function/Configuration/InlineCSS.js"))
			.default
			? [
					(await import("@playform/inline")).default({
						Logger: 1,

						Beasties: {
							pruneSource: false,
						},
					}),
				]
			: []),

		...((await import("./Source/Function/Configuration/Compress.js"))
			.default
			? [
					(await import("@playform/compress")).default({
						Logger: 1,

						/*
						 * No HTML minification.
						 *
						 * `html-minifier-terser` rewrites the document Astro
						 * already rendered, and the islands then hydrate
						 * against a tree React did not produce: React 19
						 * raises error #418 ("the server rendered text
						 * didn't match the client") and regenerates the
						 * subtree on the client - on every page that carries
						 * an island, which is all of them.
						 *
						 * It is the HTML step, not one option in it. Turning
						 * `collapseWhitespace`, `collapseInlineTagWhitespace`,
						 * `trimCustomFragments` and `minifyJS` off changed
						 * nothing; turning `JavaScript` off changed nothing;
						 * `COMPRESS=false` and `HTML: false` both clear it.
						 *
						 * The cost is ~18 KB per document before gzip, which
						 * is almost entirely the whitespace this step was
						 * removing. A hydration-clean tree is worth more.
						 */
						HTML: false,

						CSS: {
							csso: false,
						},

						/*
						 * No second pass over the JavaScript either.
						 *
						 * Vite has already minified these bundles, and this
						 * block used to run terser over them again with
						 * `compress.unused` and `dead_code` on. That is not
						 * what caused #418 - the HTML step was - but a second
						 * optimizer over already-minified vendor code buys
						 * almost nothing and can only take things away.
						 */
						JavaScript: false,
					}),
				]
			: []),
	],

	experimental: {
		clientPrerender: (
			await import("./Source/Function/Configuration/ClientPrerender.js")
		).default,

		contentIntellisense: (
			await import("./Source/Function/Configuration/ContentIntellisense.js")
		).default,
	},

	vite: {
		optimizeDeps: {
			// @auth0/auth0-react is excluded from pre-bundling because its
			// peer-dep resolution is incompatible with Vite's optimizer.
			// The include list below ensures React itself is ALWAYS in the
			// pre-bundle - without this, auth0 (excluded) would resolve React
			// from its own node_modules while the rest of the app uses Vite's
			// pre-bundled copy, creating two React instances and triggering
			// "Invalid hook call" on every SSR render after a dep re-optimization.
			exclude: ["@auth0/auth0-react"],

			include: [
				"react",

				"react-dom",

				"react-dom/client",

				"react/jsx-runtime",

				"react/jsx-dev-runtime",

				"firebase/app",
			],
		},

		define: {
			__DEV__: JSON.stringify(On),

			__INCREMENT__: JSON.stringify(__INCREMENT__),

			__NOISE_SPEED__: JSON.stringify(
				Number(process.env["NOISE_SPEED"]) || undefined,
			),

			__NOISE_STEP__: JSON.stringify(
				Number(process.env["NOISE_STEP"]) || undefined,
			),
		},

		build: {
			sourcemap: Sourcemap,

			manifest: (
				await import("./Source/Function/Configuration/Manifest.js")
			).default,

			minify: (await import("./Source/Function/Configuration/Minify.js"))
				.default,

			cssMinify: (
				await import("./Source/Function/Configuration/CSSMinify.js")
			).default,

			terserOptions: On
				? {
						compress: false,

						ecma: 2020,

						enclose: false,

						format: {
							ascii_only: false,

							braces: false,

							comments: false,

							ie8: false,

							indent_level: 4,

							indent_start: 0,

							inline_script: false,

							keep_numbers: true,

							keep_quoted_props: true,

							max_line_len: 80,

							preamble: "",

							ecma: 5,

							preserve_annotations: true,

							quote_keys: false,

							quote_style: 3,

							safari10: true,

							semicolons: true,

							shebang: false,

							shorthand: false,

							webkit: true,

							wrap_func_args: true,

							wrap_iife: true,
						},

						sourceMap: true,

						ie8: true,

						keep_classnames: true,

						keep_fnames: true,

						mangle: false,

						module: true,

						toplevel: true,
					}
				: {},

			rollupOptions: {
				output: {
					manualChunks(Identifier: string) {
						if (Identifier.includes("node_modules")) {
							// React + Radix + i18next share one chunk.
							// Radix imports React internals (splitting
							// creates circular deps). i18next/react-i18next
							// call React.createContext() at module level -
							// keeping them in a separate async chunk caused
							// that call to see undefined on first navigation
							// because the top-level await in Client.ts made
							// the I18n chunk async, racing React's live
							// binding establishment.
							if (
								Identifier.includes("react-dom") ||
								Identifier.includes("react/") ||
								Identifier.includes("scheduler") ||
								Identifier.includes("@radix-ui") ||
								Identifier.includes("i18next") ||
								Identifier.includes("react-i18next")
							) {
								return "Vendor/React";
							}

							if (Identifier.includes("@auth0")) {
								return "Vendor/Auth0";
							}

							if (Identifier.includes("lucide-react")) {
								return "Vendor/Icon";
							}

							if (Identifier.includes("firebase")) {
								return "Vendor/Firebase";
							}

							if (
								Identifier.includes("recharts") ||
								Identifier.includes("d3-")
							) {
								return "Vendor/Chart";
							}
						}
					},
				},
			},
		},

		resolve: {
			// dedupe forces Vite to always resolve to one copy of React,

			// even when excluded packages (e.g. @auth0/auth0-react) bring
			// their own React into the module graph. Without this, two React
			// instances coexist and any hook call throws "Invalid hook call".
			dedupe: ["react", "react-dom"],

			alias: {
				"@": Resolve("./Source"),

				"@Stylesheet": Resolve("./Source/Stylesheet"),

				"@Function": Resolve("./Source/Function"),

				"@Layout": Resolve("./Source/Layout"),

				"@Script": Resolve("./Source/Script"),

				"@Variable": Resolve("./Source/Variable"),
			},

			preserveSymlinks: (
				await import("./Source/Function/Configuration/PreserveSymlinks.js")
			).default,
		},

		dev: {
			sourcemap: {
				css: Sourcemap,
			},
		},

		css: {
			transformer: (
				await import("./Source/Function/Configuration/CSSTransformer.js")
			).default,
		},

		plugins: [
			{
				name: "CrossOrigin",

				transform(Code, Identifier, _) {
					// Skip virtual modules (no real file path) - they contain
					// serialized data where injecting unescaped quotes breaks
					// string literals (e.g. astro:data-layer-content).
					if (!Identifier.startsWith("/")) return;

					const CrossOrigin =
						Identifier.includes(".mjs") ||
						Identifier.includes(".js") ||
						Identifier.includes(".astro")
							? `crossorigin=\\"anonymous\\"`
							: 'crossorigin="anonymous"';

					return Code.replace(/<script/g, `<script ${CrossOrigin}`)
						.replace(
							/<link[^>]*(?=.*rel="preload")(?=.*href="[^"]*\.js")(?=.*as="script")[^>]*/g,

							`$& ${CrossOrigin}`,
						)
						.replace(
							/<link[^>]*(?=.*rel="preload")(?=.*as="font")[^>]*/g,

							`$& ${CrossOrigin}`,
						)
						.replace(
							/<link[^>]*(?=.*rel="stylesheet")(?=.*href="https?:\/\/[^"]*")[^>]*/g,

							`$& ${CrossOrigin}`,
						);
				},
			},

			// Astro's createFileBasedRoutes() walks Source/pages with
			// readdirSync() and then statSync() per entry, and does not tolerate
			// an entry vanishing between the two: the stat throws ENOENT, the
			// rejection is unhandled, and the whole dev server dies mid-edit
			// (create-manifest.js: `const isDir = fs.statSync(resolved)...`).
			//
			// Every atomic writer opens that window: a tool that writes "page"
			// through "page.<temp>" in the same directory and renames it into
			// place - dos2unix (d2utmpXXXXXX, fixed in Maintain/Format.sh), an
			// editor save, or an agent's own dot-prefixed tmp write. Dot-prefixing the
			// temp does NOT help: the dot skip in create-manifest.js runs AFTER
			// the stat. So the dev server tolerates exactly that one rejection
			// and nothing else.
			{
				name: "VanishedPageEntry",

				apply: "serve",

				configureServer() {
					const Guard = Symbol.for("editor.land/vanished-page-entry");

					// configureServer runs again on every dev-server restart;
					// install the listener once.
					if ((process as any)[Guard] === true) {
						return;
					}

					(process as any)[Guard] = true;

					process.on("unhandledRejection", (Reason: unknown) => {
						const Error_ = Reason as {
							code?: string;

							path?: string;
						} | null;

						const Vanished = Boolean(
							Error_ &&
							Error_.code === "ENOENT" &&
							typeof Error_.path === "string" &&
							/[/\\]Source[/\\]pages[/\\]/.test(Error_.path),
						);

						if (Vanished) {
							return;
						}

						// Anything else keeps Node's default: crash loudly.
						throw Reason;
					});
				},
			},
		],
	},
});

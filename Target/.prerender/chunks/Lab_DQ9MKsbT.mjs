// Source/Function/Configuration/Lab.mjs
/**
* Lab - the one switch that decides whether this build carries the site's
* exploratory surfaces.
*
* ─── WHAT A LAB ROUTE IS ──────────────────────────────────────────────────
* `/Specimen` prints the document's own parts at 1:1 so that the owner and the
* agents can compose from primitives. It is a tool, not a chapter: a reader who
* arrives from a search engine finds a printer's sheet about the site instead of
* the site. So it is served in development and absent from production.
*
* ─── WHY ONE MODULE ───────────────────────────────────────────────────────
* Four things have to agree about that, and each one is a chance to leak the
* page if it decides for itself:
*
*   - `Function/Route/Registry.ts` - the route set every derived table reads
*     (the canonical check, the redirect table, the variant generation);
*   - `Function/Route/LabOutput.mjs` - the removal that deletes the emitted
*     directory, called by `Function/Route/Lab.ts` in `astro:build:done` and by
*     `Maintain/Script/RemoveLabRoutes.mjs` from the command line;
*   - `astro.config.ts` - the sitemap filter, which decides from the pages Astro
*     reports rather than from the output directory;
*   - every data module that can print an address or count one
*     (`Content/Index/Page.ts`, `Content/Index/Rhythm.ts`,
*     `Component/Shell/Language.ts`, `Library/Index/Register.ts`,
*     `Component/UI/Palette/Data.ts`).
*
* They all import `Lab`, `LabRoute` and `Served` from here, so a lab route is
* declared once and removed everywhere by the same predicate. A second list, or
* a second expression reading the environment, would be a second thing to keep
* in step.
*
* ─── HOW IT IS DECIDED ────────────────────────────────────────────────────
* Development keeps the lab; a build does not. `NODE_ENV` is the same signal
* `Configuration/On.ts` already reads for the dev toolbar and compression, and
* `import.meta.env` is Vite's own answer inside a bundled module - either one
* saying "development" is enough. The asymmetry is deliberate: guessing wrong
* towards "show the lab" puts a tool in a preview, and guessing wrong towards
* "hide it" takes away the surface the owner composes on.
*
* `LAB=1` / `LAB=0` overrides the default in either direction. That is how a
* production build of the lab is made on purpose (`LAB=1 dum build`), and how a
* development server can be told to behave like the reader's site.
*
* This file is plain ESM, not TypeScript, on purpose: `Maintain/Script/` runs it
* under Node with no bundler, and the site imports it through Vite. A `.ts`
* module would be readable by only one of the two.
*/
/** The environment, when this module is running under Node. */
var Environment = typeof process === "undefined" ? void 0 : process.env;
/**
* Vite's answer, when this module is being read through a bundler.
*
* The cast is a JSDoc annotation only - the expression it wraps is
* `import.meta.env` verbatim, which is what Vite replaces with the environment
* object. Writing it out and not through an alias is the whole point: the
* replacement is textual.
*/
var Bundled = /** @type {{ MODE?: string; DEV?: boolean } | undefined} */ (Object.assign({
	"ASSETS_PREFIX": void 0,
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SITE": "https://editor.land",
	"SSR": true
}, {
	NODE: "C:\\Users\\Nikola\\AppData\\Local\\Author Software\\nvm\\.nodejs\\node.exe",
	NODE_ENV: "production",
	Path: "D:\\Developer\\Application\\CodeEditorLand\\Site\\node_modules\\.bin;C:\\Users\\Nikola\\AppData\\Local\\node\\corepack\\v1\\pnpm\\10.28.2\\dist\\node-gyp-bin;D:\\Developer\\node_modules\\.bin;C:\\Users\\Nikola\\AppData\\Local\\Microsoft\\WindowsApps\\Microsoft.PowerShellPreview_8wekyb3d8bbwe;C:\\Program Files\\Microsoft SDKs\\Azure\\CLI2\\wbin;C:\\Program Files\\Python313\\Scripts\\;C:\\Program Files\\Python313\\;C:\\Program Files\\ImageMagick-7.1.2-Q16-HDRI;C:\\Program Files (x86)\\oh-my-posh\\bin\\;C:\\Program Files\\ImageMagick-7.1.1-Q16-HDRI;C:\\WINDOWS\\system32;C:\\WINDOWS;C:\\WINDOWS\\System32\\Wbem;C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\;C:\\WINDOWS\\System32\\OpenSSH\\;C:\\Program Files\\Graphviz\\bin;\\bin;C:\\Program Files\\PuTTY\\;C:\\Program Files\\Cloudflare\\Cloudflare WARP\\;C:\\Program Files (x86)\\Windows Kits\\10\\Windows Performance Toolkit\\;C:\\Program Files\\Tailscale\\;C:\\Program Files\\dotnet\\;C:\\Program Files\\Git\\cmd;C:\\Program Files\\Gpg4win\\..\\GnuPG\\bin;C:\\Program Files\\Go\\bin;C:\\Program Files\\Docker\\Docker\\resources\\bin;C:\\Program Files\\GitHub CLI\\;C:\\Program Files\\Gource\\cmd;C:\\Users\\Nikola\\AppData\\Local\\Author Software\\nvm;C:\\Users\\Nikola\\AppData\\Local\\Author Software\\nvm\\.nodejs;C:\\Users\\Nikola\\AppData\\Local\\Programs\\DeepSeek Harness\\resources\\runtime\\cli\\bin;C:\\Users\\Nikola\\AppData\\Local\\Programs\\Python\\Launcher\\;C:\\Users\\Nikola\\AppData\\Local\\hermes\\bin;C:\\Users\\Nikola\\scoop\\shims;C:\\Users\\Nikola\\.local\\share\\pnpm\\bin;C:\\Users\\Nikola\\.cargo\\bin;C:\\Users\\Nikola\\AppData\\Local\\UniGetUI\\Chocolatey\\bin;C:\\Users\\Nikola\\AppData\\Local\\Microsoft\\WindowsApps;C:\\Users\\Nikola\\AppData\\Local\\Programs\\Microsoft VS Code Insiders\\bin;C:\\Users\\Nikola\\AppData\\Local\\Microsoft\\WinGet\\Links;C:\\Program Files\\Microsoft Visual Studio\\2022\\Preview\\Common7\\IDE\\CommonExtensions\\Microsoft\\CMake\\CMake\\bin;C:\\Program Files\\Microsoft Visual Studio\\2022\\Preview\\VC\\vcpkg;C:\\msys64\\mingw32\\bin;C:\\Program Files\\Graphviz\\bin;C:\\Users\\Nikola\\.local\\bin;C:\\Program Files\\Microsoft Visual Studio\\2022\\Professional\\Common7\\IDE\\CommonExtensions\\Microsoft\\CMake\\CMake\\bin;C:\\Users\\Nikola\\AppData\\Local\\bin\\NASM;C:\\Users\\Nikola\\go\\bin;C:\\Users\\Nikola\\AppData\\Local\\Programs\\Microsoft VS Code Insiders\\bin\\copilot-shim;C:\\Users\\Nikola\\AppData\\Local\\Programs\\UniGetUI;C:\\Users\\Nikola\\.dotnet\\tools;C:\\Users\\Nikola\\AppData\\Local\\PowerToys\\DSCModules\\;C:\\Users\\Nikola\\AppData\\Local\\PowerToys\\bin\\"
}));
/** The words an operator may write in `LAB`, and what each set means. */
var Affirmative = /* @__PURE__ */ new Set([
	"1",
	"true",
	"on",
	"yes"
]);
var Negative = /* @__PURE__ */ new Set([
	"0",
	"false",
	"off",
	"no"
]);
/** What the operator asked for, if anything. */
var Override = Environment?.["LAB"]?.trim().toLowerCase();
/** The mode this module is being read in: `development` or `production`. */
var Mode = Environment?.["NODE_ENV"] ?? Bundled?.MODE;
/**
* Whether this build carries the lab.
*
* `true` in development, and in any build where `LAB` says so; `false` in a
* production build, which is the only state a reader ever sees.
*
* @type {boolean}
*/
var Lab = Override !== void 0 && Affirmative.has(Override) ? true : Override !== void 0 && Negative.has(Override) ? false : Mode === "development" || Bundled?.DEV === true;
/**
* The routes that are lab surfaces: served in development, removed from the
* production build.
*
* A route listed here is also the entry marked `Lab: true` in
* `Function/Route/Registry.ts`, and that registry compares the two at module load:
* a path in one list and not the other fails the build naming itself, so the list
* and the flag cannot drift into "the build removes a page the site still links".
*
* @type {readonly string[]}
*/
var LabRoute = Object.freeze([
	"/Specimen",
	"/Specimen/States",
	"/Specimen/Reference"
]);
/**
* The lab routes as a set of lower-cased paths.
*
* A route is written `/Specimen` and printed `/SPECIMEN`; a path's case is the
* redirect layer's business, not this predicate's, so the comparison folds it.
*
* @type {ReadonlySet<string>}
*/
var LabPath = new Set(LabRoute.map((Path) => Path.toLowerCase()));
/**
* Whether a path is a lab surface.
*
* @param {string} Path
* @returns {boolean}
*/
var IsLabRoute = (Path) => LabPath.has(Path.replace(/\/+$/, "").toLowerCase());
/**
* Whether this build serves a path: every route but a lab one, plus the lab ones
* when the lab is on.
*
* This is the predicate a link site asks - "may this address be printed in this
* build?" - and it is the same answer `Lab` gives the registry, one route at a
* time.
*
* @param {string} Path
* @returns {boolean}
*/
var Served = (Path) => Lab || !IsLabRoute(Path);
export { Served as i, Lab as n, LabRoute as r, IsLabRoute as t };

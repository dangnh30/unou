import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import boundaries from "eslint-plugin-boundaries";

/** Same feature as the importing file. */
const SAME_FEATURE = { feature: "{{ from.element.captured.feature }}" };

const layer = (type, sameFeature = true) => ({
  to: { element: { type, ...(sameFeature && { captured: SAME_FEATURE }) } },
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // ─── Architecture boundaries ──────────────────────────────────────────────
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "import/resolver": {
        typescript: { alwaysTryTypes: true, project: "./tsconfig.json" },
      },
      "boundaries/include": ["src/**/*"],
      "boundaries/elements": [
        // Order matters: the first matching descriptor wins.
        { type: "feature-domain", pattern: "src/features/*/domain", capture: ["feature"], partialMatch: false },
        {
          type: "feature-application",
          pattern: "src/features/*/application",
          capture: ["feature"],
          partialMatch: false,
        },
        {
          type: "feature-infrastructure",
          pattern: "src/features/*/infrastructure",
          capture: ["feature"],
          partialMatch: false,
        },
        {
          type: "feature-presentation",
          pattern: "src/features/*/presentation",
          capture: ["feature"],
          partialMatch: false,
        },
        // Feature root: index.ts (public API) + composition root (providers wiring the layers).
        { type: "feature", pattern: "src/features/*", capture: ["feature"], partialMatch: false },
        { type: "app", pattern: "src/app", partialMatch: false },
        { type: "providers", pattern: "src/providers", partialMatch: false },
        { type: "shared", pattern: "src/shared", partialMatch: false },
        { type: "config", pattern: "src/config", partialMatch: false },
      ],
    },
    rules: {
      "boundaries/no-unknown-files": "error",
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          message:
            "{{ from.element.types.[0] }} must not import {{ to.element.types.[0] }} (Clean Architecture boundary)",
          policies: [
            // Third-party / Node modules are handled by no-restricted-imports below.
            { allow: { to: { module: { origin: ["external", "core"] } } } },

            // domain → only itself
            { from: { element: { type: "feature-domain" } }, allow: [layer("feature-domain")] },

            // application → domain, shared
            {
              from: { element: { type: "feature-application" } },
              allow: [layer("feature-application"), layer("feature-domain"), layer("shared", false)],
            },

            // infrastructure → application (ports), domain, shared, config
            {
              from: { element: { type: "feature-infrastructure" } },
              allow: [
                layer("feature-infrastructure"),
                layer("feature-application"),
                layer("feature-domain"),
                layer("shared", false),
                layer("config", false),
              ],
            },

            // presentation → application (hooks), domain (types), shared
            {
              from: { element: { type: "feature-presentation" } },
              allow: [
                layer("feature-presentation"),
                layer("feature-application"),
                layer("feature-domain"),
                layer("shared", false),
              ],
            },

            // feature root (index.ts / composition) → own layers, shared, config
            {
              from: { element: { type: "feature" } },
              allow: [
                layer("feature"),
                layer("feature-domain"),
                layer("feature-application"),
                layer("feature-infrastructure"),
                layer("feature-presentation"),
                layer("shared", false),
                layer("config", false),
              ],
            },

            // Cross-feature: application/presentation may use ANOTHER feature only via its index.ts
            {
              from: { element: { types: ["feature-application", "feature-presentation"] } },
              allow: { to: { element: { type: "feature" }, file: { path: "**/index.ts" } } },
            },

            // app (routing) → features' public API, shared, providers, config
            {
              from: { element: { type: "app" } },
              allow: [
                { to: { element: { type: "feature" }, file: { path: "**/index.ts" } } },
                layer("shared", false),
                layer("providers", false),
                layer("config", false),
              ],
            },

            {
              from: { element: { type: "providers" } },
              allow: [layer("providers", false), layer("shared", false), layer("config", false)],
            },
            { from: { element: { type: "shared" } }, allow: [layer("shared", false), layer("config", false)] },
            { from: { element: { type: "config" } }, allow: [layer("config", false)] },
          ],
        },
      ],
    },
  },

  // ─── Domain: pure TypeScript, no framework / third-party imports ─────────
  {
    files: ["src/features/*/domain/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^(?!\\.{1,2}/)",
              message: "Domain must be pure TypeScript: only relative imports inside the domain are allowed.",
            },
          ],
        },
      ],
    },
  },

  // ─── Only the shared HTTP client may call fetch ───────────────────────────
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/shared/lib/http/**"],
    rules: {
      "no-restricted-globals": [
        "error",
        { name: "fetch", message: "Do not call fetch directly. Go through a repository using @/shared/lib/http." },
      ],
    },
  },

  // Must be last: disables stylistic rules that conflict with Prettier.
  prettier,

  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;

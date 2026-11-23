import { defineConfig } from "oxfmt";

export default defineConfig({
	ignorePatterns: [
		"pnpm-lock.yaml",
		"**/dist/**",
		"**/reports/**",
		"public/mockServiceWorker.js",
	],
	printWidth: 80,
	useTabs: true,
	sortImports: {
		order: "asc",
		groups: [
			["builtin"],
			["external"],
			["internal", "subpath"],
			["parent"],
			["sibling", "index"],
			["type"],
		],
	},
	overrides: [
		{ files: ["*.{json,jsonc}"], options: { trailingComma: "none" } },
		{ files: ["pnpm-workspace.yaml"], options: { singleQuote: true } },
	],
});

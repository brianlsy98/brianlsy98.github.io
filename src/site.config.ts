import type { AstroExpressiveCodeOptions } from "astro-expressive-code";
import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
	// Used as both a meta property & the generated satori png
	author: "LSY Blog",
	// Date.prototype.toLocaleDateString() parameters
	date: {
		locale: "en-GB",
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
	// Used as the default description meta property
	description: "Personal portfolio and research blog of LSY Blog",
	// HTML lang property
	lang: "en-GB",
	// Meta property
	ogLocale: "en_GB",
	title: "LSY Blog",
	// ! IMPORTANT: Set this to your GitHub Pages URL
	url: "https://brianlsy98.github.io/",
};

// https://expressive-code.com/reference/configuration/
export const expressiveCodeOptions: AstroExpressiveCodeOptions = {
	styleOverrides: {
		borderRadius: "4px",
		codeFontFamily:
			'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
		codeFontSize: "0.875rem",
		codeLineHeight: "1.7142857rem",
		codePaddingInline: "1rem",
		frames: {
			frameBoxShadowCssValue: "none",
		},
		uiLineHeight: "inherit",
	},
	themes: ["github-light"],
	useThemedScrollbars: false,
};

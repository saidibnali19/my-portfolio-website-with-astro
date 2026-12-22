import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Used for canonical URLs and Open Graph tags
	site: 'https://saidbali.netlify.app',

	security: {
		// Adds a Content-Security-Policy <meta> tag with hashes for the page's own scripts and styles.
		// The headers that a <meta> tag can't carry (framing, nosniff, ...) live in public/_headers.
		csp: {
			directives: [
				"default-src 'self'",
				"img-src 'self' data:",
				"font-src 'self'",
				"connect-src 'self' https://formspree.io",
				"form-action 'self' https://formspree.io",
				"base-uri 'self'",
				"object-src 'none'",
			],
		},
	},
});

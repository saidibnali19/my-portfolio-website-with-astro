import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Only web links: blocks things like javascript: URLs from the CMS
const webUrl = z
	.string()
	.url()
	.refine((u) => /^https?:\/\//i.test(u), {
		message: "Must be a web address starting with http:// or https://",
	});

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	// A missing or mistyped field fails the build instead of rendering a broken card.
	schema: ({ image }) =>
		z.object({
			title: z.string().min(1),
			// Used in the URL (/projects/<slug>) and as the entry id
			slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
				message: "Use lowercase letters, numbers and single hyphens only",
			}),
			// One or two sentences for cards and share previews
			summary: z.string().min(1),
			// The fuller description shown on the project's own page
			description: z.string().min(1),
			role: z.string().optional(),
			stack: z.array(z.string().min(1)).default([]),
			liveUrl: webUrl.optional(),
			codeUrl: webUrl.optional(),
			// Screenshot in src/assets/projects, so it is resized and converted at build time
			image: image(),
			// Describes the screenshot for people using screen readers
			imageAlt: z.string().min(1),
			// Featured projects appear on the home page
			featured: z.boolean().default(false),
			// Lower numbers come first
			order: z.number().default(100),
			status: z.enum(["live", "in-progress", "archived"]),
			kind: z.enum(["web", "data"]),
		}),
});

export const collections = { projects };

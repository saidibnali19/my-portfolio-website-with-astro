import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	// A missing or mistyped field now fails the build instead of rendering a broken card.
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		// Only web links: blocks things like javascript: URLs from the CMS
		url: z.string().url().refine((u) => /^https?:\/\//i.test(u), {
			message: "Project URL must start with http:// or https://",
		}),
		image: z.string().min(1),
		// Short description of the screenshot for screen readers (optional)
		imageAlt: z.string().optional(),
	}),
});

export const collections = { projects };

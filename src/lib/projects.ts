import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export const STATUS_LABELS = {
	live: "Live",
	"in-progress": "In progress",
	archived: "Archived",
} as const;

const byOrder = (a: Project, b: Project) =>
	a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);

/** Every project that should be shown on the site (archived ones are hidden everywhere). */
export async function getVisibleProjects(): Promise<Project[]> {
	const projects = await getCollection("projects", ({ data }) => data.status !== "archived");
	return projects.sort(byOrder);
}

/** Projects marked "featured", in display order. Used on the home page. */
export async function getFeaturedProjects(): Promise<Project[]> {
	return (await getVisibleProjects()).filter((p) => p.data.featured);
}

/** A project has its own page when it has a write-up in the body of its Markdown file. */
export const hasCaseStudy = (project: Project) => Boolean(project.body?.trim());

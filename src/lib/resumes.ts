import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "../data/site";

/** The resumes whose PDF is actually in /public, so the site never links to a missing file. */
export function getAvailableResumes() {
	return site.resumes
		.filter(({ file }) => existsSync(join(process.cwd(), "public", file)))
		.map(({ label, file }) => ({ label, href: `/${file}` }));
}

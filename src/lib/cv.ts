import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "../data/site";

/** The CV link, or null while the PDF isn't in /public, so the site never links to a missing file. */
export function getCv() {
	const { label, file } = site.cv;
	return existsSync(join(process.cwd(), "public", file)) ? { label, href: `/${file}` } : null;
}

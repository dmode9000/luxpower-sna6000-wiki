import { createContentLoader } from "vitepress";
import {
  CATEGORIES,
  STATUSES,
  TYPES,
  extractTitle,
  normalizeIssue,
  type Issue,
} from "../known-issues";

export interface KnownIssuesData {
  issues: Issue[];
  /** slug налаштування → заголовок і URL сторінки, для посилань «Пов'язані налаштування». */
  settings: Record<string, { title: string; url: string }>;
}

declare const data: KnownIssuesData;
export { data };

export default createContentLoader(["known-issues/*.md", "settings/*.md"], {
  includeSrc: true,
  transform(pages): KnownIssuesData {
    const issues: Issue[] = [];
    const settings: KnownIssuesData["settings"] = {};

    for (const page of pages) {
      const title = extractTitle(page.src ?? "") ?? page.url;
      const setting = page.url.match(/\/settings\/([^/.]+)(\.html)?$/);
      if (setting) {
        settings[setting[1]] = { title, url: page.url };
        continue;
      }
      if (!page.frontmatter.affected) continue; // index.md розділу

      const fm = page.frontmatter;
      const where = `known-issues: ${page.url}`;
      if (!(fm.type in TYPES)) console.warn(`${where}: невідомий type "${fm.type}"`);
      if (!(fm.category in CATEGORIES)) console.warn(`${where}: невідома category "${fm.category}"`);
      for (const a of fm.affected ?? []) {
        if (!(a?.status in STATUSES)) console.warn(`${where}: невідомий status "${a?.status}" для ${a?.model}`);
      }
      issues.push(normalizeIssue(fm, page.url, title));
    }

    for (const issue of issues) {
      for (const slug of issue.related_settings) {
        if (!settings[slug]) console.warn(`known-issues: ${issue.url}: немає сторінки settings/${slug}.md`);
      }
    }

    const order = Object.keys(CATEGORIES);
    issues.sort(
      (a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.title.localeCompare(b.title, "uk"),
    );
    return { issues, settings };
  },
});

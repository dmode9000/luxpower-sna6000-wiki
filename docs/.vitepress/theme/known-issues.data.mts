import { createContentLoader } from "vitepress";
import {
  CATEGORIES,
  STATUSES,
  TYPES,
  extractTitle,
  normalizeIssue,
  type Issue,
} from "../known-issues";
import { ALL_MODELS } from "../models";

export interface Setting {
  title: string;
  url: string;
  /** Є лише в цих моделях. */
  only: string[];
  /** Спільне налаштування, але в цих моделях його немає. */
  missing_in: string[];
  /** Спільне налаштування, але значення на сторінці для цих моделей інші або можуть відрізнятися. */
  other_values: string[];
  /** Спільне налаштування, перевірене і на цих моделях. */
  checked_on: string[];
  hasGenSection: boolean;
}

export interface KnownIssuesData {
  issues: Issue[];
  /** slug налаштування → дані сторінки, для посилань «Пов'язані налаштування» і перемикача моделей. */
  settings: Record<string, Setting>;
}

declare const data: KnownIssuesData;
export { data };

/** Список моделей із frontmatter сторінки налаштування. Невідомі назви — помилка для npm run check. */
function modelList(value: unknown, where: string): string[] {
  const list = [value ?? []].flat().map(String);
  for (const m of list) if (!ALL_MODELS.includes(m)) console.warn(`${where}: невідома модель "${m}"`);
  return list;
}

export default createContentLoader(["known-issues/*.md", "settings/*.md"], {
  includeSrc: true,
  transform(pages): KnownIssuesData {
    const issues: Issue[] = [];
    const settings: KnownIssuesData["settings"] = {};

    for (const page of pages) {
      const title = extractTitle(page.src ?? "") ?? page.url;
      const setting = page.url.match(/\/settings\/([^/.]+)(\.html)?$/);
      if (setting) {
        const { only, missing_in, other_values, checked_on } = page.frontmatter;
        const where = `settings: ${page.url}`;
        settings[setting[1]] = {
          title,
          url: page.url,
          only: modelList(only, where),
          missing_in: modelList(missing_in, where),
          other_values: modelList(other_values, where),
          checked_on: modelList(checked_on, where),
          hasGenSection: (page.src ?? "").includes("{#gen-lb-eu}"),
        };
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

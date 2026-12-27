// Спільні довідники для розділу «Відомі баги» (docs/known-issues/).
// Використовуються і в config.mts (сайдбар), і в компонентах теми.
import { ALL_MODELS } from "./models";

/** Моделі, що мають окремий стовпець у матриці. Інші моделі потрапляють у стовпець «Інші». */
export const MODELS = ["SNA6000", "SNA Pro 6.5K", "Geta"] as const;

export const STATUSES = {
  confirmed: { icon: "⚠️", label: "Присутній" },
  unconfirmed: { icon: "🔸", label: "Не підтверджено" },
  fixed: { icon: "✅", label: "Виправлено" },
  not_affected: { icon: "➖", label: "Не проявляється" },
} as const;

export const NO_DATA = { icon: "❓", label: "Немає даних" } as const;

export const TYPES = {
  bug: { icon: "🐞", label: "Баг" },
  quirk: { icon: "🌀", label: "Особливість поведінки" },
} as const;

/** Порядок тут = порядок груп у сайдбарі та в матриці. */
export const CATEGORIES = {
  grid: "Мережа та EPS",
  battery: "АКБ та BMS",
  generator: "Генератор",
  pv: "Сонячні панелі",
  parallel: "Паралельна робота",
  monitoring: "Моніторинг та Dongle",
  other: "Інше",
} as const;

export type Status = keyof typeof STATUSES;
export type IssueType = keyof typeof TYPES;
export type Category = keyof typeof CATEGORIES;

export interface AffectedModel {
  model: string;
  status: Status;
  firmware?: string;
  fixed_in?: string;
  note?: string;
}

export interface Issue {
  url: string;
  title: string;
  type: IssueType;
  category: Category;
  affected: AffectedModel[];
  related_settings: string[];
}

const squash = (s: string) => s.toLowerCase().replace(/[\s.,_-]/g, "");

/** "SNA 6000", "sna6000", "SNA Pro 6,5K" → канонічна назва з ALL_MODELS; інші назви без змін. */
export function canonicalModel(name: unknown): string {
  const raw = String(name ?? "").trim();
  return ALL_MODELS.find((m) => squash(m) === squash(raw)) ?? raw;
}

/** Приводить frontmatter сторінки бага до єдиного вигляду. Невідомі значення замінюються на дефолтні. */
export function normalizeIssue(fm: Record<string, any>, url = "", title = ""): Issue {
  const affected: AffectedModel[] = (Array.isArray(fm.affected) ? fm.affected : []).map((a: any) => ({
    model: canonicalModel(a?.model),
    status: a?.status in STATUSES ? a.status : "unconfirmed",
    firmware: a?.firmware != null ? String(a.firmware) : undefined,
    fixed_in: a?.fixed_in != null ? String(a.fixed_in) : undefined,
    note: a?.note != null ? String(a.note) : undefined,
  }));
  return {
    url,
    title,
    type: fm.type in TYPES ? fm.type : "bug",
    category: fm.category in CATEGORIES ? fm.category : "other",
    affected,
    related_settings: Array.isArray(fm.related_settings) ? fm.related_settings.map(String) : [],
  };
}

/** Перший заголовок H1 сторінки (без frontmatter). */
export function extractTitle(src: string): string | undefined {
  return src
    .replace(/^---\r?\n[\s\S]*?\r?\n---/, "")
    .match(/^#\s+(.+?)\s*$/m)?.[1];
}

export const isMainModel = (model: string) => (MODELS as readonly string[]).includes(model);

/**
 * Проблема вже не актуальна: для конкретної моделі — якщо там статус fixed;
 * загалом — якщо на всіх моделях вона виправлена або не проявляється (і хоча б на одній виправлена).
 */
export function isResolved(issue: Pick<Issue, "affected">, model?: string): boolean {
  if (model) return issue.affected.find((a) => a.model === model)?.status === "fixed";
  return (
    issue.affected.some((a) => a.status === "fixed") &&
    issue.affected.every((a) => a.status === "fixed" || a.status === "not_affected")
  );
}

import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

// Меню для known-issues/ будується автоматично, решта розділів прописана в config.mts вручну.
const SECTIONS = ['settings', 'faq', 'troubleshooting'];
// Сторінки, яких навмисно немає в меню. Додали сторінку в меню — приберіть її звідси.
const NOT_IN_SIDEBAR = [
  '/settings/tou_charge', // функція ще не досліджена
];

const docs = new URL('../docs/', import.meta.url);
const config = readFileSync(new URL('.vitepress/config.mts', docs), 'utf8');
const links = [...config.matchAll(/link: "(\/[^"]+)"/g)].map((m) => m[1]);

test('every page is listed in the sidebar', () => {
  const pages = SECTIONS.flatMap((section) =>
    readdirSync(new URL(`${section}/`, docs))
      .filter((file) => file.endsWith('.md') && file !== 'index.md')
      .map((file) => `/${section}/${file.slice(0, -3)}`));
  assert.ok(pages.length > 0);
  assert.deepEqual(pages.filter((page) => !links.includes(page)).sort(), NOT_IN_SIDEBAR);
});

test('every sidebar link points to an existing page', () => {
  const missing = links.filter((link) =>
    !existsSync(new URL(link.endsWith('/') ? `.${link}index.md` : `.${link}.md`, docs)));
  assert.deepEqual(missing, []);
});

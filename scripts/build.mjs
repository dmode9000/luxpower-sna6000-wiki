// Збірка сайту. На Windows VS Code може відкрити проєкт як `c:\` (мала літера диска), а VitePress
// порівнює шляхи з урахуванням регістру і падає з "Cannot read properties of undefined (reading 'imports')".
// Тому запускаємо його з кореня проєкту з великою літерою диска.
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)).replace(/^[a-z](?=:)/, (d) => d.toUpperCase());
const cli = join(root, "node_modules/vitepress/bin/vitepress.js");

const { status, error } = spawnSync(process.execPath, [cli, "build", "docs", ...process.argv.slice(2)], {
  cwd: root,
  stdio: "inherit",
});
if (error) throw error;
process.exit(status ?? 1);

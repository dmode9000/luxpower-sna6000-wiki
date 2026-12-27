// Повна перевірка перед комітом: збірка (зокрема биті посилання) + тести з tests/.
// Вивід збірки показуємо лише тоді, коли щось не так.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const node = (args, options) => {
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: "utf8", ...options });
  if (result.error) throw result.error;
  return result;
};

const build = node(["scripts/build.mjs"], {
  env: { ...process.env, VITEPRESS_BASE: "/luxpower-sna6000-wiki/" },
});
const output = build.stdout + build.stderr;
if (build.status !== 0) {
  console.error(output);
  console.error("✖ Збірка не пройшла");
  process.exit(1);
}

// known-issues.data.mts лише попереджає про помилки у frontmatter; тут вважаємо їх помилкою.
const warnings = [...new Set(output.split(/\r?\n/).filter((line) => line.includes("known-issues: ")))];
if (warnings.length) console.error(warnings.join("\n") + "\n✖ Помилки у frontmatter відомих багів");
else console.log("✔ Збірка пройшла");

const tests = node(["--test", "tests/*.test.mjs"], { stdio: "inherit" });
process.exit(warnings.length || tests.status !== 0 ? 1 : 0);

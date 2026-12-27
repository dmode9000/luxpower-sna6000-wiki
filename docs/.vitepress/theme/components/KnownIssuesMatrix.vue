<script setup lang="ts">
// Матриця «баг × модель» з фільтром за моделлю. Виправлені проблеми за замовчуванням сховані.
// Стан фільтрів зберігається в ?model=...&fixed=1, щоб можна було дати посилання.
import { computed, onMounted, ref } from "vue";
import { withBase } from "vitepress";
import {
  CATEGORIES,
  MODELS,
  NO_DATA,
  STATUSES,
  TYPES,
  isMainModel,
  isResolved,
  type Issue,
} from "../../known-issues";
import { data } from "../known-issues.data.mts";

const selected = ref<string | null>(null);
const showFixed = ref(false);

onMounted(() => {
  const params = new URLSearchParams(location.search);
  const m = params.get("model");
  if (m && (MODELS as readonly string[]).includes(m)) selected.value = m;
  showFixed.value = params.get("fixed") === "1";
});

function syncUrl() {
  const url = new URL(location.href);
  if (selected.value) url.searchParams.set("model", selected.value);
  else url.searchParams.delete("model");
  if (showFixed.value) url.searchParams.set("fixed", "1");
  else url.searchParams.delete("fixed");
  history.replaceState(history.state, "", url);
}

function select(model: string | null) {
  selected.value = model;
  syncUrl();
}

function toggleFixed() {
  showFixed.value = !showFixed.value;
  syncUrl();
}

const entry = (issue: Issue, model: string) => issue.affected.find((a) => a.model === model);

const byModel = computed(() =>
  selected.value
    ? data.issues.filter((i) => {
        const e = entry(i, selected.value!);
        return e && e.status !== "not_affected";
      })
    : data.issues,
);

const resolved = (issue: Issue) => isResolved(issue, selected.value ?? undefined);
const resolvedCount = computed(() => byModel.value.filter(resolved).length);
const visible = computed(() => (showFixed.value ? byModel.value : byModel.value.filter((i) => !resolved(i))));

const groups = computed(() =>
  (Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[])
    .map((key) => ({ key, label: CATEGORIES[key], issues: visible.value.filter((i) => i.category === key) }))
    .filter((g) => g.issues.length),
);

const hasOthers = computed(() => data.issues.some((i) => i.affected.some((a) => !isMainModel(a.model))));
const columns = computed(() => MODELS.length + 2 + (hasOthers.value ? 1 : 0));

function cell(issue: Issue, model: string) {
  const e = entry(issue, model);
  if (!e) return { icon: NO_DATA.icon, title: NO_DATA.label, dim: true };
  const s = STATUSES[e.status];
  const fixed = e.status === "fixed" && e.fixed_in ? ` у ${e.fixed_in}` : "";
  return { icon: s.icon, title: `${s.label}${fixed}${e.firmware ? ` (прошивки: ${e.firmware})` : ""}`, dim: false };
}

const others = (issue: Issue) =>
  issue.affected
    .filter((a) => !isMainModel(a.model))
    .map((a) => ({ model: a.model, icon: STATUSES[a.status].icon, title: STATUSES[a.status].label }));
</script>

<template>
  <div class="ki-matrix">
    <div class="ki-filter" role="group" aria-label="Фільтр за моделлю">
      <button :class="{ active: !selected }" @click="select(null)">Усі моделі</button>
      <button v-for="m in MODELS" :key="m" :class="{ active: selected === m }" @click="select(m)">
        {{ m }}
      </button>
      <label v-if="resolvedCount" class="ki-toggle">
        <input type="checkbox" :checked="showFixed" @change="toggleFixed" />
        Показати виправлені ({{ resolvedCount }})
      </label>
    </div>

    <table v-if="groups.length">
      <thead>
        <tr>
          <th>Проблема</th>
          <th>Тип</th>
          <th v-for="m in MODELS" :key="m" class="ki-c" :class="{ 'ki-sel': selected === m }">{{ m }}</th>
          <th v-if="hasOthers">Інші</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="g in groups" :key="g.key">
          <tr class="ki-group">
            <td :colspan="columns">{{ g.label }}</td>
          </tr>
          <tr v-for="issue in g.issues" :key="issue.url" :class="{ 'ki-resolved': resolved(issue) }">
            <td>
              <a :href="withBase(issue.url)">{{ issue.title }}</a>
            </td>
            <td class="ki-c" :title="TYPES[issue.type].label">{{ TYPES[issue.type].icon }}</td>
            <td
              v-for="m in MODELS"
              :key="m"
              class="ki-c"
              :class="{ 'ki-dim': cell(issue, m).dim, 'ki-sel': selected === m }"
              :title="cell(issue, m).title"
            >
              {{ cell(issue, m).icon }}
            </td>
            <td v-if="hasOthers">
              <span v-for="o in others(issue)" :key="o.model" :title="o.title" class="ki-other">
                {{ o.model }} {{ o.icon }}
              </span>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
    <p v-else class="ki-empty">
      <template v-if="resolvedCount">Актуальних проблем{{ selected ? ` для ${selected}` : "" }} немає, усі описані вже виправлені.</template>
      <template v-else>Для {{ selected }} поки не описано жодної проблеми.</template>
    </p>

    <p class="ki-legend">
      <span v-for="(s, key) in STATUSES" :key="key">{{ s.icon }} {{ s.label }}</span>
      <span>{{ NO_DATA.icon }} {{ NO_DATA.label }}</span>
      <span v-for="(t, key) in TYPES" :key="key">{{ t.icon }} {{ t.label }}</span>
    </p>
  </div>
</template>

<style scoped>
.ki-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0;
}
.ki-filter button {
  padding: 4px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  font-size: 14px;
  transition: border-color 0.2s, background-color 0.2s;
}
.ki-filter button:hover {
  border-color: var(--vp-c-brand-1);
}
.ki-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  font-size: 14px;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.ki-resolved td {
  opacity: 0.6;
}
.ki-resolved td:first-child a {
  text-decoration: line-through;
}
.ki-filter button.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.ki-c {
  text-align: center;
  white-space: nowrap;
}
.ki-sel {
  background: var(--vp-c-brand-soft);
}
.ki-dim {
  opacity: 0.45;
}
.ki-group td {
  font-weight: 600;
  background: var(--vp-c-bg-soft);
}
.ki-other {
  display: inline-block;
  margin-right: 8px;
  white-space: nowrap;
}
.ki-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.ki-empty {
  color: var(--vp-c-text-2);
}
</style>

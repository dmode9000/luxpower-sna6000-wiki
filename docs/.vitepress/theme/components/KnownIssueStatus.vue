<script setup lang="ts">
// Блок «тип / категорія / статус по моделях» на сторінці бага. Дані — з frontmatter поточної сторінки.
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import {
  CATEGORIES,
  MODELS,
  NO_DATA,
  STATUSES,
  TYPES,
  isMainModel,
  normalizeIssue,
} from "../../known-issues";
import { data } from "../known-issues.data.mts";

const { frontmatter } = useData();
const issue = computed(() => normalizeIssue(frontmatter.value));

const rows = computed(() => {
  const { affected } = issue.value;
  const main = MODELS.map(
    (model) => affected.find((a) => a.model === model) ?? { model, status: null as null },
  );
  return [...main, ...affected.filter((a) => !isMainModel(a.model))];
});

const hasFirmware = computed(() => issue.value.affected.some((a) => a.firmware));
const hasNotes = computed(() => issue.value.affected.some((a) => a.note));

const statusText = (row: any) => {
  if (!row.status) return `${NO_DATA.icon} ${NO_DATA.label}`;
  const s = STATUSES[row.status as keyof typeof STATUSES];
  return `${s.icon} ${s.label}${row.status === "fixed" && row.fixed_in ? ` у ${row.fixed_in}` : ""}`;
};
</script>

<template>
  <div class="ki-status">
    <p class="ki-meta">
      <span class="ki-pill">{{ TYPES[issue.type].icon }} {{ TYPES[issue.type].label }}</span>
      <span class="ki-pill">{{ CATEGORIES[issue.category] }}</span>
    </p>
    <table>
      <thead>
        <tr>
          <th>Модель</th>
          <th>Статус</th>
          <th v-if="hasFirmware">Прошивки з проблемою</th>
          <th v-if="hasNotes">Примітка</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.model" :class="{ 'ki-nodata': !row.status }">
          <td>{{ row.model }}</td>
          <td>{{ statusText(row) }}</td>
          <td v-if="hasFirmware">{{ (row as any).firmware ?? "" }}</td>
          <td v-if="hasNotes">{{ (row as any).note ?? "" }}</td>
        </tr>
      </tbody>
    </table>
    <p v-if="issue.related_settings.length" class="ki-related">
      Пов'язані налаштування:
      <template v-for="(slug, i) in issue.related_settings" :key="slug">
        <a v-if="data.settings[slug]" :href="withBase(data.settings[slug].url)">{{ data.settings[slug].title }}</a
        ><code v-else>{{ slug }}</code
        ><span v-if="i < issue.related_settings.length - 1">, </span>
      </template>
    </p>
  </div>
</template>

<style scoped>
.ki-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.ki-pill {
  padding: 2px 10px;
  border-radius: 12px;
  background: var(--vp-c-default-soft);
  font-size: 14px;
}
.ki-nodata td {
  color: var(--vp-c-text-3);
}
.ki-related {
  font-size: 14px;
}
</style>

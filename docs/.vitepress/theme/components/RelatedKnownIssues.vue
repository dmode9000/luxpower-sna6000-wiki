<script setup lang="ts">
// Попередження на сторінці налаштування, якщо якийсь баг посилається на неї через related_settings.
// Актуальні проблеми — у жовтому блоці, повністю виправлені — окремим непомітним рядком.
// Проблеми, які не проявляються на вибраній моделі, не показуємо.
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { STATUSES, isResolved } from "../../known-issues";
import { data } from "../known-issues.data.mts";
import { model } from "../model";

const { page } = useData();

const related = computed(() => {
  const slug = page.value.relativePath.match(/^settings\/(.+)\.md$/)?.[1];
  if (!slug) return [];
  return data.issues.filter(
    (i) =>
      i.related_settings.includes(slug) &&
      !i.affected.some((a) => a.model === model.value && a.status === "not_affected"),
  );
});
const open = computed(() => related.value.filter((i) => !isResolved(i)));
const fixed = computed(() => related.value.filter((i) => isResolved(i)));

const models = (issue: (typeof data.issues)[number]) =>
  issue.affected
    .filter((a) => a.status !== "not_affected")
    .map((a) => `${a.model} ${STATUSES[a.status].icon}`)
    .join(", ");
</script>

<template>
  <div v-if="related.length" class="vp-doc ki-banner">
    <div v-if="open.length" class="custom-block warning">
      <p class="custom-block-title">Відомі проблеми з цим налаштуванням</p>
      <ul>
        <li v-for="issue in open" :key="issue.url">
          <a :href="withBase(issue.url)">{{ issue.title }}</a>
          <span v-if="models(issue)" class="ki-models"> — {{ models(issue) }}</span>
        </li>
      </ul>
    </div>
    <p v-if="fixed.length" class="ki-fixed">
      ✅ Виправлено в нових прошивках:
      <template v-for="(issue, i) in fixed" :key="issue.url">
        <a :href="withBase(issue.url)">{{ issue.title }}</a
        ><span v-if="i < fixed.length - 1">; </span>
      </template>
    </p>
  </div>
</template>

<style scoped>
.ki-banner {
  margin-bottom: 24px;
}
.ki-models {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.ki-fixed {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.ki-fixed a {
  color: inherit;
}
</style>

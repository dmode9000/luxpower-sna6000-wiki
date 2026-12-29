<script setup lang="ts">
// Плашка на сторінці налаштування: чи стосується вона вибраної моделі.
import { computed } from "vue";
import { useData } from "vitepress";
import { BASE_MODELS, VALUE_NOTES } from "../../models";
import { data } from "../known-issues.data.mts";
import { model } from "../model";

const { page } = useData();

const genSection = computed(() => {
  const slug = page.value.relativePath.match(/^settings\/(.+)\.md$/)?.[1];
  return (!model.value || model.value === "GEN") && slug && data.settings[slug]?.hasGenSection;
});

const text = computed(() => {
  const slug = page.value.relativePath.match(/^settings\/(.+)\.md$/)?.[1];
  const setting = slug && data.settings[slug];
  if (!setting) return page.value.relativePath === "index.md" && model.value ? `Мій інвертор · ${model.value}` : "";

  const m = model.value;
  if (setting.only.length) return m && setting.only.includes(m) ? "" : `Лише для ${setting.only.join(", ")}`;
  if (!m) return "";
  if (setting.missing_in.includes(m)) return `У ${m} цього налаштування немає`;
  if (setting.other_values.includes(m)) {
    return `⚠️ Значення наведено для інверторів SNA. На ${m} ${VALUE_NOTES[m] ?? "вони можуть бути іншими"}`;
  }
  if (BASE_MODELS.includes(m)) return "";
  if (setting.checked_on.includes(m)) return `Перевірено на ${m}`;
  return `Описано за інверторами SNA. На ${m} ще не перевірено`;
});
</script>

<template>
  <p v-if="genSection" class="model-notice">
    <a href="#gen-lb-eu">Особливості GEN-LB-EU 7–10K ↓</a>
    <span v-if="model === 'GEN'"> · Для GEN звірте назви, межі й умови в цьому розділі.</span>
  </p>
  <p v-else-if="text" class="model-notice">{{ text }}</p>
</template>

<style scoped>
.model-notice {
  margin-bottom: 16px;
  padding: 8px 16px;
  border-radius: 8px;
  background: var(--vp-c-default-soft);
  font-size: 14px;
}
</style>

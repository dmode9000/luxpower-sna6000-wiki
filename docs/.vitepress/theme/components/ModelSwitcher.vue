<script setup lang="ts">
// Перемикач «Мій інвертор» над боковим меню.
import { MODEL_OPTIONS, model, selectModel } from "../model";

const onChange = (e: Event) => selectModel((e.target as HTMLSelectElement).value || null);
</script>

<template>
  <div class="model-switcher">
    <label>
      Мій інвертор
      <select :value="model ?? ''" @change="onChange">
        <option value="">Усі моделі</option>
        <option v-for="m in MODEL_OPTIONS" :key="m" :value="m">{{ m }}</option>
      </select>
    </label>
  </div>
</template>

<style scoped>
.model-switcher {
  padding: 16px 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.model-switcher select {
  display: block;
  width: 100%;
  margin-top: 6px;
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background-color: var(--vp-c-bg);
  font-size: 14px;
  color: var(--vp-c-text-1);
  appearance: auto;
}
.model-switcher select:hover {
  border-color: var(--vp-c-brand-1);
}
</style>

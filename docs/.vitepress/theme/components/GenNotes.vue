<script setup lang="ts">
import { model } from "../model";
</script>

<template>
  <section v-if="!model || model === 'GEN'" class="gen-notes">
    <slot />
  </section>
</template>

<style scoped>
.gen-notes :deep([id]) {
  scroll-margin-top: calc(var(--vp-nav-height) + 56px);
}
</style>

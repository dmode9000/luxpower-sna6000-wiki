<script setup>
import DefaultTheme from "vitepress/theme";
import { nextTick, onMounted, watch } from "vue";
import { useRoute } from "vitepress";
import mediumZoom from "medium-zoom";
import "./medium-zoom.css";
import ModelNotice from "./components/ModelNotice.vue";
import ModelSwitcher from "./components/ModelSwitcher.vue";
import RelatedKnownIssues from "./components/RelatedKnownIssues.vue";
import { useModel } from "./model";

const { Layout } = DefaultTheme;
const route = useRoute();
useModel();

const initMediumZoom = async () => {
  await nextTick();
  mediumZoom(".vp-doc img", {
    background: "var(--vp-c-bg)",
  });
};

onMounted(initMediumZoom);

watch(
  () => route.path,
  () => {
    initMediumZoom();
  },
);
</script>

<template>
  <Layout>
    <template #sidebar-nav-before>
      <ModelSwitcher />
    </template>
    <template #doc-before>
      <ModelNotice />
      <RelatedKnownIssues />
    </template>
  </Layout>
</template>

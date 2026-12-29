import { defineAsyncComponent } from "vue";
import DefaultTheme from "vitepress/theme";
import { inBrowser } from "vitepress";
import GenNotes from "./components/GenNotes.vue";
import MyLayout from "./MyLayout.vue";
import KnownIssueStatus from "./components/KnownIssueStatus.vue";
import KnownIssuesMatrix from "./components/KnownIssuesMatrix.vue";

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.component("KnownIssueStatus", KnownIssueStatus);
    app.component("KnownIssuesMatrix", KnownIssuesMatrix);

    app.component("GenNotes", GenNotes);
    app.component("GenExample", defineAsyncComponent(() => import("./components/gen/GenExample.vue")));
    app.component("GenRelations", defineAsyncComponent(() => import("./components/gen/GenRelations.vue")));

    if (!inBrowser) {
      return;
    }

    const browserLang = navigator.language.toLowerCase();
    const path = window.location.pathname;
    const isRootHome = path === "/" || path === "/index.html";

    // if (isRootHome && browserLang.startsWith("en")) {
    //   window.location.replace("/en/");
    // }
  },
  Layout: MyLayout,
};

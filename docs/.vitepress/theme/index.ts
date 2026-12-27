import DefaultTheme from "vitepress/theme";
import { inBrowser } from "vitepress";
import MyLayout from "./MyLayout.vue";
import KnownIssueStatus from "./components/KnownIssueStatus.vue";
import KnownIssuesMatrix from "./components/KnownIssuesMatrix.vue";

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.component("KnownIssueStatus", KnownIssueStatus);
    app.component("KnownIssuesMatrix", KnownIssuesMatrix);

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

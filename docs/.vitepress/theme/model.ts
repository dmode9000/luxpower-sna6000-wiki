// Один вибір моделі для навігації, позначок та матриці проблем.
import { computed, onMounted, onUnmounted, provide, ref } from "vue";
import { dataSymbol, useData, useRouter, withBase, type DefaultTheme, type Router } from "vitepress";
import { ALL_MODELS, BASE_MODELS } from "../models";
import { data, type Setting } from "./known-issues.data.mts";

const described = new Set(
  Object.values(data.settings).flatMap((s) => [...s.only, ...s.missing_in, ...s.other_values, ...s.checked_on]),
);
export const MODEL_OPTIONS = ALL_MODELS.filter((m) => BASE_MODELS.includes(m) || described.has(m));
export const model = ref<string | null>(null);

function settingFor(path: string) {
  const slug = path.match(/(?:^|\/)settings\/([^/.?#]+)(?:\.(?:md|html))?(?:[?#]|$)/)?.[1];
  return slug ? data.settings[slug] : undefined;
}

function visible(s: Setting | undefined, value: string | null) {
  if (!s || !value) return true;
  if (s.only.length) return s.only.includes(value);
  if (s.missing_in.includes(value)) return false;
  // Спільна форма інших серій містить і пункти, яких немає в описі GEN.
  return value !== "GEN" || s.hasGenSection || s.checked_on.includes(value) || s.other_values.includes(value);
}

function remember(value: string | null) {
  model.value = value;
  try {
    if (value) localStorage.setItem("model", value);
    else localStorage.removeItem("model");
  } catch { /* У приватному вікні вибір залишається в адресі. */ }
}

function setQuery(url: URL, value: string | null) {
  if (value) url.searchParams.set("model", value);
  else url.searchParams.delete("model");
}

// Матриця проблем змінює лише свій фільтр. Перемикач у меню також відкриває
// потрібну статтю або покажчик, коли вибрана сторінка для іншої серії.
export function selectModel(value: string | null, router?: Router) {
  const url = new URL(location.href);
  remember(value);
  if (!router) {
    setQuery(url, value);
    history.replaceState(history.state, "", url);
    return;
  }
  const page = router.route.data.relativePath;
  const setting = settingFor(page);
  const home = page === "index.md" || page === "settings/gen_lb_eu.md";
  if (home || !visible(setting, value)) {
    url.pathname = withBase(value === "GEN" ? "/settings/gen_lb_eu.html" : "/");
    url.hash = "";
    url.search = "";
  } else if (setting?.hasGenSection) {
    url.hash = value === "GEN" ? "gen-lb-eu" : "";
  }
  setQuery(url, value);
  return router.go(url.pathname + url.search + url.hash);
}

const filterItems = (items: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem[] =>
  items
    .map((item) => (item.items ? { ...item, items: filterItems(item.items) } : item))
    .filter((item) => (item.items ? item.items.length : visible(settingFor(item.link ?? ""), model.value)));

export function useModel() {
  const siteData = useData<DefaultTheme.Config>();
  const router = useRouter();
  const theme = computed(() => {
    const config = siteData.theme.value;
    if (!model.value) return config;
    const selected = model.value === "GEN" ? "GEN-LB-EU" : model.value;
    return {
      ...config,
      siteTitle: "LuxPower " + selected,
      sidebar: filterItems(config.sidebar as DefaultTheme.SidebarItem[]),
    };
  });
  // Переобчислити зміст при зміні моделі на тій самій сторінці.
  const frontmatter = computed(() => ({
    ...siteData.frontmatter.value,
    selectedModel: model.value,
  }));
  provide(dataSymbol, { ...siteData, theme, frontmatter });

  function restore() {
    const url = new URL(location.href);
    const setting = settingFor(router.route.data.relativePath);
    let value = url.searchParams.get("model");
    if (!value || !MODEL_OPTIONS.includes(value)) {
      value = model.value;
      if (!value) {
        try { value = localStorage.getItem("model"); } catch { /* сховище недоступне */ }
      }
    }
    if (!value || !MODEL_OPTIONS.includes(value)) value = null;
    if (setting?.only.length === 1 && value && !visible(setting, value)) value = setting.only[0];
    if (setting?.hasGenSection && value && /^#(?:gen-|guide-)/.test(url.hash)) value = "GEN";
    if (!visible(setting, value)) value = null;
    remember(value);
    setQuery(url, value);
    history.replaceState({ ...history.state, wikiModel: value }, "", url);
  }
  // «Назад» і «Вперед» також відновлюють «Усі моделі» без параметра в URL.
  function pop(event: PopStateEvent) {
    if (event.state && "wikiModel" in event.state) remember(event.state.wikiModel);
  }
  onMounted(() => {
    restore();
    window.addEventListener("popstate", pop);
    router.onAfterRouteChange = restore;
  });
  onUnmounted(() => {
    window.removeEventListener("popstate", pop);
    if (router.onAfterRouteChange === restore) router.onAfterRouteChange = undefined;
  });
}

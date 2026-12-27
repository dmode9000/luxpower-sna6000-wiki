// Вибрана модель інвертора: спільний стан для перемикача, меню, плашок і матриці багів.
import { computed, onMounted, provide, ref } from "vue";
import { dataSymbol, useData, type DefaultTheme } from "vitepress";
import { ALL_MODELS, BASE_MODELS } from "../models";
import { data } from "./known-issues.data.mts";

const described = new Set(
  Object.values(data.settings).flatMap((s) => [...s.only, ...s.missing_in, ...s.other_values, ...s.checked_on]),
);
export const MODEL_OPTIONS = ALL_MODELS.filter((m) => BASE_MODELS.includes(m) || described.has(m));

/** null = «Усі моделі». */
export const model = ref<string | null>(null);

/** Запам'ятовує вибір і додає ?model=... в адресу, щоб можна було дати посилання. */
export function selectModel(value: string | null) {
  model.value = value;
  const url = new URL(location.href);
  if (value) {
    localStorage.setItem("model", value);
    url.searchParams.set("model", value);
  } else {
    localStorage.removeItem("model");
    url.searchParams.delete("model");
  }
  history.replaceState(history.state, "", url);
}

function isVisible(link = "") {
  const setting = data.settings[link.replace("/settings/", "")];
  if (!setting || !model.value) return true;
  if (setting.only.length) return setting.only.includes(model.value);
  return !setting.missing_in.includes(model.value);
}

const filterItems = (items: DefaultTheme.SidebarItem[]): DefaultTheme.SidebarItem[] =>
  items
    .map((item) => (item.items ? { ...item, items: filterItems(item.items) } : item))
    .filter((item) => (item.items ? item.items.length : isVisible(item.link)));

/**
 * Викликати один раз у Layout. Відновлює вибір (?model=... важливіше за збережене) і підміняє дані теми:
 * меню та посилання «Попередня/Наступна сторінка» отримують лише сторінки вибраної моделі.
 */
export function useModel() {
  const siteData = useData<DefaultTheme.Config>();
  const theme = computed(() => {
    const config = siteData.theme.value;
    return model.value ? { ...config, sidebar: filterItems(config.sidebar as DefaultTheme.SidebarItem[]) } : config;
  });
  provide(dataSymbol, { ...siteData, theme });

  onMounted(() => {
    const candidates = [new URLSearchParams(location.search).get("model"), localStorage.getItem("model")];
    model.value = candidates.find((m) => m && MODEL_OPTIONS.includes(m)) ?? null;
  });
}

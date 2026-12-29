<script setup>
import { computed, ref } from "vue";
import { ceiBatteryLimit, voltWattKw, euPath, euPercent, euPresets, weeklyStart } from "./calculations.mjs";
defineProps({ kind: String });
const profile = ref("AS4777"),
  state = ref("pv"),
  enabled = ref(true),
  q = ref("unity");
const v3 = ref(250),
  v4 = ref(265),
  u = ref(257.5);
const baseKw = ref(8);
const wasLimited = ref(false);
const fixed = computed(() => ceiBatteryLimit(u.value, wasLimited.value));
function example() {
  profile.value = "AS4777";
  state.value = "pv";
  q.value = "unity";
  enabled.value = true;
  baseKw.value = 8;
  v3.value = 242;
  v4.value = 253;
  u.value = 250;
  wasLimited.value = false;
}
const fmt = (value) =>
  value.toLocaleString("uk-UA", { maximumFractionDigits: 2 });
const path = computed(() =>
  euPath(profile.value, state.value, enabled.value, q.value === "unity"),
);
function preset() {
  wasLimited.value = false;
  const p = euPresets[profile.value];
  if (p) {
    [v3.value, v4.value] = p;
    u.value = Math.round((p[0] + p[1]) * 5) / 10;
  }
}
function point(v, low, high) {
  return (
    Number.isFinite(v) &&
    v >= low &&
    v <= high &&
    Math.abs(Math.round(v * 10) - v * 10) < 1e-7
  );
}
const issue = computed(() => {
  if (!enabled.value) return "Voltage-Active Power Mode вимкнено.";
  if (!Object.hasOwn(euPresets, profile.value))
    return "Для цього Rule шлях EU за V3/V4 не працює.";
  if (q.value !== "unity")
    return "Для кривої EU потрібен Unity PF. Саме значення коефіцієнта 1,000 в іншому режимі не дає дозволу.";
  if (path.value === "off")
    return "У цьому робочому стані обмеження за V3/V4 не застосовується.";
  if (!point(u.value, 0, 400))
    return "Введіть середню напругу від 0 до 400 В із кроком 0,1 В.";
  if (path.value === "fixed") return "";
  if (
    !point(v3.value, 0, 320) ||
    !point(v4.value, 230.1, 320)
  )
    return "Заповніть поля з кроком 0,1 В. Для номіналу 230 В діапазон V3 становить 0–320 В, V4 — 230,1–320 В. Діапазон прикладу для U становить 0–400 В.";
  if (v3.value === v4.value)
    return "Точки збігаються. На межі та вище ліміт одразу падає до нуля. Для плавної кривої потрібно V3 < V4.";
  if (v3.value > v4.value)
    return "Порядок точок порушено. Для спадної кривої потрібно V3 < V4.";
  return "";
});
const pct = computed(() => path.value === "fixed"
  ? fixed.value?.pct ?? null
  : euPercent(v3.value, v4.value, u.value));
const maxKw = computed(() => voltWattKw(pct.value, baseKw.value));
const end = computed(() => v4.value + (v4.value - v3.value) / 4);
// The left and right margins extend the curve by a fraction of the V3–V4 interval.
const x = computed(() =>
  Math.min(
    336,
    Math.max(30, 72 + (192 * (u.value - v3.value)) / (v4.value - v3.value)),
  ),
);
const names = [
  "AC Charge",
  "Charge First (PV)",
  "Forced Discharge",
  "Grid Peak Shaving",
];
const basis = ref("soc"),
  offset = ref(0),
  pick = ref(1);
const isV = computed(() => basis.value === "voltage");
const target = computed(
  () => (isV.value ? [517, 524, 531] : [61, 68, 75])[pick.value],
);
const sample = computed(() => target.value + offset.value);
const show = (n) => (isV.value ? fmt(n / 10) + " В" : n + "%");
</script>
<template>
  <div v-if="kind === 'volt-watt'" class="gen-example" data-check="volt">
    <strong>Volt-Watt · EU / International · 230 В</strong>
    <p>
      Вибір профілю підставляє його початкові точки в приклад. Замість них можна
      ввести свої покази V3 і V4. Приклад не змінює налаштування інвертора.
    </p>
    <div class="inputs">
      <label
        >Grid Regulation (Rule)<select v-model="profile" @change="preset">
          <option
            v-for="name in [...Object.keys(euPresets), 'General', 'EN50549']"
            :key="name"
          >
            {{ name }}
          </option>
        </select></label
      >
      <label
        >Reactive Power Command Type<select v-model="q">
          <option value="unity">Unity PF</option>
          <option value="constant">Constant PF · 1,000</option>
          <option value="qv">Voltage-Reactive Power</option>
          <option value="other">Інший режим Q</option>
        </select></label
      >
    </div>
    <label
      >Status<select v-model="state" @change="wasLimited = false">
        <option value="pv">PV Grid On</option>
        <option value="exportCharge">PV Charge + Grid On</option>
        <option value="battery">Battery Grid On</option>
        <option value="hybrid">PV + Battery Grid On</option>
        <option value="idle">Standby</option>
        <option value="charge">PV Charge</option>
        <option value="ac">AC Charge</option>
        <option value="bothCharge">PV + AC Charge</option>
        <option value="eps">EPS</option>
      </select></label
    >
    <label>
      <input type="checkbox" v-model="enabled" /> Voltage-Active Power Mode
    </label>
    <button type="button" @click="example">Приклад 242 / 253 В · 8 кВт</button>
    <button v-if="path === 'curve'" type="button" @click="preset">Точки профілю</button>
    <p v-if="path === 'fixed'">
      CEI 0-21 · Battery Grid On. Діють фіксовані пороги 253,0 В та 248,4 В.
      Поля V3 і V4 на цей розрахунок не впливають.
    </p>
    <div class="inputs points" v-if="path !== 'off'">
      <template v-if="path === 'curve'">
        <label>V3(V)<input type="number" min="0" max="320" step="0.1" v-model.number="v3" /></label>
        <label>V4(V)<input type="number" min="230.1" max="320" step="0.1" v-model.number="v4" /></label>
      </template>
      <label>Середня U, В<input type="number" min="0" max="400" step="0.1" v-model.number="u" /></label>
      <label>База, кВт<select v-model.number="baseKw">
        <option v-for="kw in [7, 8, 10]" :key="kw" :value="kw">{{ kw }}</option>
      </select></label>
    </div>
    <template v-if="path === 'fixed'">
      <label><input type="checkbox" v-model="wasLimited" /> Обмеження вже спрацювало й потужність ще не відновилась</label>
      <button type="button" @click="u = 254; wasLimited = false">Підйом до 254 В</button>
      <button type="button" @click="u = 250; wasLimited = true">Після піка · 250 В</button>
      <button type="button" @click="u = 248.4; wasLimited = true">Відновлення · 248,4 В</button>
    </template>
    <section aria-live="polite">
      <p v-if="issue">{{ issue }}</p>
      <template v-else-if="path === 'fixed' && fixed?.phase === 'hold'">
        <p><strong>Попередній ліміт зберігається.</strong> Напруга ще вища за 248,4 В.
        Для точного значення потрібна історія потужності й напруги.</p>
      </template>
      <template v-else-if="path === 'fixed' && fixed?.phase === 'recover'">
        <p><strong>Дозволено поступове відновлення.</strong> На темп впливає Ramp rate(%).
        За однією напругою не можна визначити поточну потужність.</p>
      </template>
      <template v-else-if="maxKw !== null">
        <p><strong>{{ fmt(pct) }}% базової потужності при {{ fmt(u) }} В</strong></p>
        <p>Ліміт за цією кривою <strong>{{ fmt(maxKw) }} кВт</strong> для бази {{ baseKw }} кВт.
          Фактична потужність може бути нижчою.</p>
        <template v-if="path === 'curve'">
        <svg
          viewBox="0 0 354 162"
          role="img"
          aria-label="Спад потужності від 100% на V3 через 20% на V4 до нуля. Кругла позначка показує поточний приклад."
        >
          <g
            stroke="currentColor"
            opacity=".35"
            stroke-dasharray="3 4"
            fill="none"
          >
            <path d="M72,24V132 M264,104V132 M22,74H336 M22,124H336" />
          </g>
          <path
            d="M30,24H72L312,124H336"
            fill="none"
            stroke="var(--vp-c-brand-1)"
            stroke-width="3"
          />
          <circle
            :cx="x"
            :cy="124 - pct"
            r="5"
            fill="var(--vp-c-brand-1)"
            stroke="var(--vp-c-bg)"
            stroke-width="1.5"
          />
          <g fill="currentColor" font-size="13">
            <text x="30" y="15">100%</text>
            <text x="260" y="92">20%</text>
            <text x="314" y="112">0%</text>
            <text x="72" y="149" text-anchor="middle">V3</text>
            <text x="264" y="149" text-anchor="middle">V4</text>
          </g>
        </svg>
        <p>
          Розрахункова межа досягає нуля при {{ fmt(end) }} В. На графіку
          показано ділянку поблизу V3 та V4. Крайні значення U позначено на краю
          графіка.
        </p>
        </template>
      </template>
    </section>
  </div>
  <div v-else class="gen-example" data-check="week">
    <strong>Перший запит за однакового порога</strong>
    <p>
      Режими перевіряються окремо. Вікно активне, інші запити відсутні. Для AC
      Charge вибрано Time.
    </p>
    <div class="inputs">
      <label
        >Порівняння за<select v-model="basis" @change="offset = 0">
          <option value="soc">SOC</option>
          <option value="voltage">Voltage</option>
        </select></label
      >
      <label
        >Поріг вікна<select v-model="pick">
          <option
            v-for="(n, i) in isV ? [517, 524, 531] : [61, 68, 75]"
            :key="i"
            :value="i"
          >
            {{ show(n) }}
          </option>
        </select></label
      >
    </div>
    <label
      >Поточне значення · {{ show(sample)
      }}<input
        type="range"
        min="-24"
        max="24"
        step="1"
        :aria-valuetext="show(sample)"
        v-model.number="offset"
    /></label>
    <button
      v-for="d in isV ? [-21, -20, 0, 20] : [-1, 0, 4, 5]"
      type="button"
      :key="d"
      @click="offset = d"
    >
      {{ show(target + d) }}
    </button>
    <section aria-live="polite">
      <p v-for="(name, i) in names" :key="name">
        {{ name }} ·
        <strong>{{
          weeklyStart(i, basis, target, sample)
            ? i === 3
              ? "є запит резерву"
              : "є запит"
            : "нового запиту немає"
        }}</strong>
      </p>
    </section>
  </div>
</template>
<style scoped src="./example.css"></style>
<style scoped>
.points {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 116px), 1fr));
  margin-top: 12px;
}
svg {
  display: block;
  width: 100%;
  max-width: 520px;
  margin: auto;
}
input[type="range"] {
  padding: 0;
  accent-color: var(--vp-c-brand-1);
}
</style>

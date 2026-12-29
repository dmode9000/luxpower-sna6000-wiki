<script setup>
import GenChecks from "./GenChecks.vue";
import { ref, computed, onMounted } from "vue";
import { withBase } from "vitepress";
import {
  pairs,
  checkPair,
  clockState,
  dModes,
  deltaState,
  socFor,
  kw,
  powerValues,
} from "./calculations.mjs";
const details = [
  "/settings/grid_peak_shaving.html#gen-start-peak-shaving-soc-1",
  "/settings/stop_discharge_soc.html#gen-stop-discharge-soc",
  "/settings/system_charge_soc_limit.html#gen-system-charge-soc-limit",
  "/settings/on_grid_cut_off_soc.html#gen-on-grid-cut-off-soc",
  "/settings/off_grid_cut_off_soc.html#gen-off-grid-cut-off-soc",
  "/settings/grid_peak_shaving.html#gen-start-peak-shaving-volt-1",
  "/settings/stop_discharge_volt.html#gen-stop-discharge-volt",
  "/settings/system_charge_volt_limit.html#gen-system-charge-volt-limit",
  "/settings/on_grid_cut_off_volt.html#gen-on-grid-cut-off-volt",
  "/settings/off_grid_cut_off_volt.html#gen-off-grid-cut-off-volt",
  "/settings/ac_charge_enable.html#gen-stop-ac-charge-volt",
  "/settings/stop_charge_first_volt.html#gen-stop-charge-first-volt",
];
const { kind } = defineProps({ kind: String });
const soc = ref(45),
  fall = ref(false),
  gap = ref(5);
const time = ref("05:00"),
  plan = ref("weekly"),
  extra = ref(false),
  enabled = ref(true);
const inputs = [
  "Навантаження будинку",
  "Max. AC Input Power",
  "AC Charge Power",
  "Grid Peak Shaving Power",
];
const watts = ref([2, 4, 4, 5]);
const pi = ref(0),
  p = computed(() => pairs[pi.value]),
  x = ref(p.value[8]),
  y = ref(p.value[9]);
const pv = computed(() => p.value[0].includes("Voltage"));
function preset() {
  x.value = p.value[8];
  y.value = p.value[9];
}
const di = ref(0),
  mode = computed(() => dModes[di.value]),
  volts = computed(() => di.value >= 5),
  step = computed(() => (volts.value ? 0.1 : 1));
const target = ref(40),
  delta = ref(5),
  now = ref(43);
function init() {
  target.value = mode.value[4];
  delta.value = volts.value ? 2 : 5;
  now.value = mode.value[5];
}
function valid(n, lo, hi, by) {
  return (
    Number.isFinite(n) &&
    n >= lo &&
    n <= hi &&
    Math.abs(n / by - Math.round(n / by)) < 1e-6
  );
}
const ds = computed(() =>
  deltaState(di.value, +target.value, +delta.value, +now.value),
);
const disabled = computed(
  () =>
    (di.value === 0 && target.value === 100) ||
    (di.value === 2 && target.value > 100),
);
function valueAt(pt) {
  const val =
    pt === "limit"
      ? target.value
      : pt === "back"
        ? ds.value.back
        : Math.round((target.value + ds.value.back) / 2 / step.value) *
          step.value;
  if (Number.isFinite(val) && val >= 0 && val <= 100)
    now.value = +val.toFixed(1);
}
const result = computed(() => {
  if (kind === "examples") {
    const [title, text] = socFor(soc.value, fall.value, gap.value),
      other = socFor(soc.value, !fall.value, gap.value);
    return [
      title,
      text,
      other[0] === title
        ? "У цьому прикладі результат однаковий для обох напрямків."
        : "Для протилежного напрямку можливий інший результат — " +
          other[0] +
          ".",
    ];
  }
  if (kind === "schedules")
    return clockState(time.value, plan.value, extra.value, enabled.value);
  if (kind === "max-ac-input-power") {
    if (watts.value.some((v, i) => !valid(v, 0, i === 2 ? 10 : 25.5, 0.1)))
      return [
        "Перевірте потужність",
        "Крок 0,1 кВт. Введіть 0–10 кВт для AC Charge Power та 0–25,5 кВт для решти полів.",
      ];
    const [l, m, c, power] = watts.value,
      [normal, peak, missing] = powerValues(...watts.value);
    return [
      "Звичайний AC Charge — до " + kw(normal),
      "За активного резерву Peak — до " +
        kw(peak) +
        ". Це окремі сценарії. Значення не додаються.",
      peak > c
        ? "У прикладі з резервом Peak використовується окрема межа, тому результат може перевищувати задані для AC Charge " +
          kw(c) +
          "."
        : "",
      missing ? "Для утримання межі Peak бракує " + kw(missing) + "." : "",
      l >= m
        ? "Навіть повне припинення заряду не зменшить споживання будинку."
        : m - l - 0.4 > c
          ? "Заряд обмежує AC Charge Power."
          : "У розрахунку враховано запас 0,4 кВт.",
      Math.max(m, l, power) > 15
        ? "Значення вище за паспортні 15 кВт використано тільки для розрахунку."
        : "",
    ].filter(Boolean);
  }
  if (kind === "limits") {
    const [ok, why] = checkPair(p.value, x.value, y.value);
    const v = pv.value,
      z = p.value;
    const detail = [];
    if (
      valid(x.value, z[3], z[4], v ? 0.1 : 1) &&
      valid(y.value, z[5], z[6], v ? 0.1 : 1)
    ) {
      const n = (value) =>
        Number(value.toFixed(1)).toLocaleString("uk-UA") + (v ? " В" : " п.");
      const diff = Math.round((y.value - x.value) * 10) / 10;
      const reason =
        diff < z[7]
          ? "До потрібної різниці бракує " + n(z[7] - diff) + "."
          : z[7] === 0
            ? "У цій парі рівність дозволена."
            : "Мінімальна різниця становить " + n(z[7]) + ".";
      detail.push(
        "Друге значення мінус перше дорівнює " +
          n(diff) +
          ". " +
          reason +
          " Це перевірка під час налаштування.",
      );
    }
    return [
      ok ? "Умова виконується" : "Перевірте пороги",
      why,
      z[10],
      ...detail,
    ];
  }
  if (kind === "delta") {
    const t = target.value,
      d = delta.value,
      present = now.value,
      v = volts.value,
      m = mode.value;
    if (
      !valid(t, m[2], m[3], step.value) ||
      !valid(d, v ? 2 : 5, v ? 10 : 80, step.value) ||
      !valid(present, 0, 100, step.value)
    )
      return [
        "Перевірте введені значення",
        m[1] +
          " від " +
          m[2] +
          " до " +
          m[3] +
          (v
            ? " В. Delta Voltage від 2 до 10 В. Крок 0,1 В."
            : "%. Delta SOC від 5 до 80 пунктів. Крок 1 пункт.") +
          " Поточний показ у прикладі від 0 до 100.",
      ];
    const r = ds.value;
    if (di.value === 2 && t > 100) {
      return [
        "Цей поріг недосяжний",
        "Ціль " + r.fmt(t) + " перевищує 100%. Нової зупинки за цим порогом не буде.",
        r.back > 100
          ? "Розрахункова межа повернення " + r.fmt(r.back) + " перевищує 100%. Звичайний SOC вже нижче цієї межі."
          : "Якщо заряд було заблоковано раніше, звичайна умова повернення — " +
            r.fmt(r.back) + " або нижче. " +
            (r.state === "held" ? "Вона ще не виконується." : "Її вже виконано."),
        "Окремо перевірте дозволи BMS та ціль активного режиму.",
      ];
    }
    const h =
      r.state === "hit"
        ? m[7]
        : r.state === "free"
          ? m[8]
          : "Зберігається попередній стан";
    return [
      h,
      r.state === "held"
        ? "Якщо основний поріг уже спрацював і повернення ще не було — " +
          m[7] +
          ". В іншому випадку — " +
          m[8] +
          "."
        : "Поточний показ " +
          r.fmt(present) +
          ". " +
          (r.state === "hit"
            ? "Досягнуто основного порога."
            : "Виконується умова повернення."),
      r.why,
      r.info,
      "Спрацювання при " +
        r.fmt(t) +
        (r.upper ? " або вище." : " або нижче.") +
        ((!v && r.back > 100) || disabled.value
          ? ""
          : " Повернення при " +
            r.fmt(r.back) +
            (r.upper ? " або нижче." : " або вище.")),
      "Приклад не перевіряє взаємні межі полів, стан BMS, час або доступність джерела.",
    ].filter(Boolean);
  }
  return [];
});
// Посилання з опису параметра відкриває потрібний приклад.
onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  for (const [name, index, items, reset] of [
    ["delta", di, dModes, init],
    ["check", pi, pairs, preset],
  ]) {
    const raw = params.get(name);
    if (!raw || !/^\d+$/.test(raw) || Number(raw) >= items.length) continue;
    index.value = Number(raw);
    reset();
  }
});
</script>
<template>
  <GenChecks
    v-if="kind === 'volt-watt' || kind === 'weekly-start'"
    :kind="kind"
  />
  <div v-else class="gen-example">
    <template v-if="kind === 'examples'">
      <div class="inputs">
        <label
          >Попередній стан<select v-model="fall">
            <option :value="false">Зростання від 39%</option>
            <option :value="true">Зниження від 80%</option>
          </select></label
        >
        <label
          >Delta SOC, пункти<select v-model.number="gap">
            <option v-for="n in [5, 10, 20, 25, 30, 40]" :key="n" :value="n">
              {{ n }}
            </option>
          </select></label
        >
      </div>
      <label
        >Поточний SOC · {{ soc }}%<input
          v-model.number="soc"
          type="range"
          min="30"
          max="80"
          step="1"
      /></label>
      <button
        v-for="n in [39, 40, 43, 44, 45, 50, 60, 70]"
        :key="n"
        @click="soc = n"
      >
        {{ n }}%
      </button>
    </template>
    <template v-if="kind === 'schedules'">
      <div class="inputs">
        <label
          >Розклад<select v-model="plan">
            <option value="daily">Щоденний</option>
            <option value="weekly">Тижневий</option>
            <option value="blank">Тижневий, вівторок порожній</option>
          </select></label
        >
        <label>Час у вівторок<input v-model="time" type="time" /></label>
      </div>
      <label><input v-model="enabled" type="checkbox" />AC Charge</label>
      <label
        ><input v-model="extra" type="checkbox" />Додатково 05:00–05:30</label
      >
      <button
        v-for="n in [
          '00:30',
          '01:00',
          '02:00',
          '04:00',
          '05:00',
          '05:30',
          '07:00',
        ]"
        :key="n"
        @click="time = n"
      >
        {{ n }}
      </button>
    </template>
    <template v-if="kind === 'max-ac-input-power'">
      <div class="inputs">
        <label v-for="(name, i) in inputs" :key="i"
          >{{ name }}, кВт<input
            v-model.number="watts[i]"
            type="number"
            min="0"
            :max="i === 2 ? 10 : 25.5"
            step="0.1"
        /></label>
      </div>
      <button @click="watts = [2, 4, 4, 5]">Початкові значення</button
      ><button v-for="n in [1, 7]" :key="n" @click="watts[0] = n">
        Будинок {{ n }} кВт
      </button>
    </template>
    <template v-if="kind === 'limits'">
      <label
        >Пара порогів<select v-model.number="pi" @change="preset">
          <option v-for="(r, i) in pairs" :key="i" :value="i">
            {{ r[0] }}
          </option>
        </select></label
      >
      <div class="inputs">
        <label
          >{{ p[1] }} ({{ pv ? "В" : "%" }})<input
            type="number"
            :min="p[3]"
            :max="p[4]"
            :step="pv ? 0.1 : 1"
            v-model.number="x"
        /></label>
        <label
          >{{ p[2] }} ({{ pv ? "В" : "%" }})<input
            type="number"
            :min="p[5]"
            :max="p[6]"
            :step="pv ? 0.1 : 1"
            v-model.number="y"
        /></label>
      </div>
      <button @click="y = x">Зробити рівними</button
      ><button @click="preset">Приклад</button>
    </template>
    <template v-if="kind === 'delta'">
      <label
        >Яку умову перевірити<select v-model.number="di" @change="init">
          <option v-for="(r, i) in dModes" :value="i" :key="i">
            {{ r[0] }}
          </option>
        </select></label
      >
      <div class="inputs">
        <label
          >{{ mode[1] }} ({{ volts ? "В" : "%" }})<input
            type="number"
            v-model.number="target"
            :min="mode[2]"
            :max="mode[3]"
            :step="step"
        /></label>
        <label
          >{{ volts ? "Delta Voltage, В" : "Delta SOC, пункти"
          }}<input
            type="number"
            v-model.number="delta"
            :min="volts ? 2 : 5"
            :max="volts ? 10 : 80"
            :step="step"
        /></label>
        <label
          >{{ volts ? "Поточна напруга, В" : "Поточний SOC, %"
          }}<input
            type="number"
            min="0"
            max="100"
            v-model.number="now"
            :step="step"
        /></label>
      </div>
      <button @click="valueAt('limit')" :disabled="target > 100">Поріг</button
      ><button @click="valueAt('mid')" :disabled="disabled">Середина</button
      ><button @click="valueAt('back')" :disabled="disabled || ds.back > 100">
        Повернення</button
      ><button @click="init">Приклад</button>
    </template>
    <section aria-live="polite">
      <p v-for="(line, i) in result" :key="i">
        <strong v-if="!i">{{ line }}</strong><template v-else>{{
          line
        }}</template>
      </p>
    </section>
    <p v-if="kind === 'delta'">
      <a :href="withBase(details[di])">Умови налаштування</a>
    </p>
    <p v-else-if="kind === 'limits'">
      <a href="#guide-delta">Як працює дельта під час роботи</a>
    </p>
  </div>
</template>
<style scoped src="./example.css"></style>

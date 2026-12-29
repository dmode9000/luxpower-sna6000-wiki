<script setup>
import { computed, ref, onMounted } from "vue";
import { withBase } from "vitepress";
import { fields, cases } from "./relations.json";
const byName = (a, b) => a.name.localeCompare(b.name, "en", { numeric: true });
const byId = new Map(fields.map((x) => [x.id, x]));
const options = [...fields].sort(byName);
const first = ref("ac-charge-enable"),
  second = ref("grid-peak-shaving");
const a = computed(() => byId.get(first.value)),
  b = computed(() => byId.get(second.value));
const descriptions = new Map();
const graph = new Map(fields.map((f) => [f.id, new Set()]));
const key = (x, y) => [x, y].sort().join("|");
function join(x, y) {
  if (x === y) return;
  graph.get(x).add(y);
  graph.get(y).add(x);
}
for (const [l, r, h, t] of cases) {
  join(l, r);
  descriptions.set(key(l, r), { h, t });
}
for (const f of fields)
  for (const [, , others] of f.rules) for (const o of others) join(f.id, o);
const pairs = computed(() =>
  [...graph.get(first.value)]
    .map((id) => byId.get(id))
    .sort(
      (x, y) =>
        Number(descriptions.has(key(y.id, first.value))) -
          Number(descriptions.has(key(x.id, first.value))) || byName(x, y),
    ),
);
const note = computed(() => descriptions.get(key(first.value, second.value)));
const details = computed(() =>
  [a.value, b.value].flatMap((x) =>
    x.rules
      .filter((r) => r[2].includes(x === a.value ? second.value : first.value))
      .map((r) => [x.name, r[0], r[1]]),
  ).filter((row, i, rows) =>
    row[2] !== note.value?.t && rows.findIndex((other) => other[2] === row[2]) === i,
  ),
);
function changeFirst(e) {
  first.value = e.target.value;
  if (!graph.get(first.value).has(second.value))
    second.value = pairs.value[0].id;
}
const link = ref(""),
  message = ref("");
function sync() {
  const url = new URL(window.location.href);
  url.searchParams.set("pair", first.value + "," + second.value);
  url.hash = "gen-pairs";
  link.value = url.toString();
  message.value = "";
}
onMounted(() => {
  const [l, r] = (new URL(location.href).searchParams.get("pair") || "").split(
    ",",
  );
  if (graph.get(l)?.has(r)) {
    first.value = l;
    second.value = r;
  }
  sync();
});
async function copy() {
  sync();
  try {
    await navigator.clipboard.writeText(link.value);
    message.value = "Посилання скопійовано.";
  } catch {
    message.value = "Скопіюйте адресу з поля нижче.";
  }
}
</script>
<template>
  <div class="gen-example">
    <div class="inputs">
      <label
        >Перше налаштування<select
          :value="first"
          @change="
            changeFirst($event);
            sync();
          "
        >
          <option v-for="x in options" :value="x.id" :key="x.id">
            {{ x.name }}
          </option>
        </select></label
      >
      <label
        >Пов’язане налаштування<select v-model="second" @change="sync">
          <option v-for="x in pairs" :value="x.id" :key="x.id">
            {{ x.name }}
          </option>
        </select></label
      >
    </div>
    <section aria-live="polite">
      <p v-if="note">
        <strong>{{ note.h }}</strong
        ><br />{{ note.t }}
      </p>
      <p v-for="([n, h, t], i) in details" :key="i">
        <strong>{{ n }} · {{ h }}</strong
        ><br />{{ t }}
      </p>
      <p>
        <a :href="withBase(a.path)">{{ a.name }}</a> ·
        <a :href="withBase(b.path)">{{ b.name }}</a>
      </p>
    </section>
    <button type="button" @click="copy">Скопіювати посилання на пару</button>
    <span role="status">{{ message }}</span>
    <input
      v-if="message.startsWith('Скопіюйте')"
      aria-label="Посилання на пару"
      :value="link"
      readonly
      @focus="$event.target.select()"
    />
  </div>
</template>
<style scoped src="./example.css"></style>

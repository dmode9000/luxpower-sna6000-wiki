// Розрахункові приклади GEN-LB-EU 7–10K. Не надсилають команд інвертору.
const pairs = [
  [
    "AC Charge · SOC",
    "Start AC Charge SOC",
    "Stop AC Charge SOC",
    0,
    90,
    0,
    100,
    1,
    40,
    80,
    "Початок має бути строго нижчим за кінець. У пороговому режимі при рівності зі стартом нового запиту ще немає.",
  ],
  [
    "AC Charge · Voltage",
    "Start AC Charge Volt",
    "Stop AC Charge Volt",
    40,
    57,
    42,
    59,
    2,
    49,
    53,
    "Кінець має бути вище мінімум на 2,0 В. Для пуску рівності з нижнім порогом достатньо.",
  ],
  [
    "Grid Peak-Shaving · LuxCloud · T1",
    "On-Grid Cut-Off SOC",
    "Start Peak-Shaving SOC 1",
    0,
    90,
    0,
    100,
    1,
    30,
    40,
    "Поріг першого щоденного вікна має бути строго вище нижньої межі.",
  ],
  [
    "Grid Peak-Shaving · LuxCloud · T2",
    "On-Grid Cut-Off SOC",
    "Start Peak-Shaving SOC 2",
    0,
    90,
    0,
    100,
    0,
    30,
    30,
    "Для другого щоденного вікна дозволено рівність.",
  ],
  [
    "Grid Peak-Shaving · LuxCloud · Voltage",
    "On-Grid Cut-Off Volt",
    "Start Peak-Shaving Volt",
    40,
    52,
    40,
    59,
    0.1,
    49,
    51,
    "Обидва пороги напруги Peak мають бути строго вищими за мережеву нижню межу.",
  ],
  [
    "Generator · SOC",
    "Charge Start SOC",
    "Charge End SOC",
    0,
    100,
    0,
    100,
    1,
    30,
    80,
    "Старт має бути строго нижчим. Генератор запускається після падіння нижче старту.",
  ],
  [
    "Generator · Voltage",
    "Charge Start Volt",
    "Charge End Volt",
    40,
    57,
    42,
    59,
    2,
    49,
    53,
    "Різниця від 2,0 В включно. На самій напрузі запуску нового запиту ще немає.",
  ],
  [
    "Smart Load · SOC",
    "Smart Load End SOC",
    "Smart Load Start SOC",
    0,
    100,
    0,
    100,
    5,
    70,
    80,
    "Старт має бути вищим за кінець мінімум на 5 пунктів. При Grid Always On перевірка може не впливати на живлення виходу.",
  ],
  [
    "Smart Load · Voltage",
    "Smart Load End Volt",
    "Smart Load Start Volt",
    40,
    59,
    40,
    59,
    2,
    50,
    53,
    "Увімкнення має бути вище вимкнення мінімум на 2,0 В.",
  ],
  [
    "AC Couple · LuxCloud · SOC",
    "AC Couple Start SOC",
    "AC Couple End SOC",
    0,
    80,
    0,
    100,
    1,
    75,
    95,
    "За формою LuxCloud Start не перевищує 80%, End має бути строго вище. Початкові налаштування можуть відрізнятися.",
  ],
  [
    "AC Couple · LuxCloud · Voltage",
    "AC Couple Start Volt",
    "AC Couple End Volt",
    40,
    52,
    42,
    56,
    2,
    51,
    55,
    "Кінець вищий за старт мінімум на 2,0 В. Це поріг дозволу, а не цільова напруга заряджання.",
  ],
  [
    "Battery · LuxCloud · SOC",
    "Off-Grid Cut-Off SOC",
    "On-Grid Cut-Off SOC",
    0,
    90,
    0,
    90,
    0,
    15,
    30,
    "Рівність дозволена. Тоді немає додаткового запасу між цими двома межами.",
  ],
  [
    "Battery · LuxCloud · Voltage",
    "Off-Grid Cut-Off Volt",
    "On-Grid Cut-Off Volt",
    40,
    56,
    40,
    52,
    0,
    44,
    48,
    "Автономна нижня межа не повинна бути вищою за мережеву.",
  ],
  [
    "Lead-acid · LuxCloud · Voltage",
    "Float Voltage",
    "Absorb Voltage",
    50,
    56,
    50,
    59,
    0,
    53,
    56,
    "Float може дорівнювати Absorb, але не може бути вище. Уточніть потрібні напруги у виробника АКБ.",
  ],
  [
    "Weekly Schedule · Peak SOC",
    "On-Grid Cut-Off SOC",
    "Grid Peak Shaving Start SOC",
    0,
    90,
    0,
    100,
    0,
    30,
    30,
    "У тижневому інтервалі SOC може дорівнювати мережевій нижній межі. Для напруги потрібне вище значення.",
  ],
  [
    "Volt-Watt · V1/V2 · Voltage",
    "Volt-Watt V1",
    "Volt-Watt V2",
    252,
    261.6,
    254.4,
    264,
    2.4,
    254.4,
    256.8,
    "Це перевірка альтернативної пари V1 і V2. Для V3 та V4 у EU різниця 2,4 В не потрібна. Перевіряйте профіль і режим керування Q.",
  ],
  [
    "Weekly Schedule · AC Charge SOC",
    "Start AC Charge SOC",
    "Weekly AC Charge · Stop SOC",
    0,
    90,
    0,
    100,
    1,
    30,
    80,
    "Ціль активного інтервалу має бути вищою за загальний поріг. Додатково перевірте напругу для того самого інтервалу.",
  ],
  [
    "Weekly Schedule · AC Charge Voltage",
    "Start AC Charge Volt",
    "Weekly AC Charge · Stop Volt",
    40,
    57,
    42,
    59,
    2,
    49,
    51,
    "Різниці 2,0 В достатньо. Для ввімкненого інтервалу ця перевірка виконується також при керуванні за SOC.",
  ],
  [
    "Weekly Schedule · Peak Voltage",
    "On-Grid Cut-Off Volt",
    "Weekly Grid Peak-Shaving · Start Volt",
    40,
    52,
    40,
    59,
    0.1,
    48,
    48.1,
    "Потрібно строго більше за мережеву межу. У парі SOC для цього ж графіка рівність допускається.",
  ],
  [
    "Lead-acid · Derate Voltage",
    "On Grid Discharge Derate Vbatt",
    "Absorb Voltage",
    40,
    56.9,
    50,
    59,
    2.1,
    52.9,
    55,
    "Різниця має перевищувати 2 В. За кроку 0,1 В потрібно щонайменше 2,1 В. Окремо перевірте нижню межу. Для плавного зменшення потужності поріг має бути більш як на 1 В вище Off-Grid Cut-Off Volt.",
  ],
  [
    "AC Couple · контролер · SOC",
    "AC Couple Start SOC",
    "AC Couple End SOC",
    0,
    100,
    1,
    255,
    1,
    80,
    95,
    "У контролері Start нижче End. Вище 100% зупинка за SOC недосяжна. Перевіряйте також інші дозволи. Це перевірка збереженої пари, а не рекомендація для батареї.",
  ],
  [
    "AC Couple · контролер · Voltage",
    "AC Couple Start Volt",
    "AC Couple End Volt",
    40,
    59.5,
    42,
    80,
    2,
    52,
    54,
    "Верхня межа дозволу AC Couple може перевищувати фактичну напругу батареї. Цей параметр не задає напругу заряду.",
  ],
  [
    "Battery · контролер · SOC",
    "Off-Grid Cut-Off SOC",
    "On-Grid Cut-Off SOC",
    0,
    100,
    0,
    100,
    0,
    15,
    20,
    "Рівність дозволена. Для відновлення після відсічення окремо враховується Delta SOC.",
  ],
  [
    "Battery · контролер · Voltage",
    "Off-Grid Cut-Off Volt",
    "On-Grid Cut-Off Volt",
    40,
    56,
    40,
    56,
    0,
    46,
    48,
    "Автономна межа не вища за мережеву. Для щоденного й тижневого Peak стартова напруга має бути строго вищою за мережеву межу.",
  ],
  [
    "Lead-acid · контролер · Voltage",
    "Float Voltage",
    "Absorb Voltage",
    48,
    59,
    48,
    59,
    0,
    54,
    56,
    "Перевіряється кінцева пара. При зміні одного поля контролер порівнює його з уже збереженим сусіднім значенням.",
  ],
  [
    "EU · робоча крива V3/V4 · Voltage",
    "Volt-Var V3",
    "Volt-Var V4",
    0,
    320,
    230.1,
    320,
    0.1,
    246,
    253,
    "Для номіналу 230 В значення V4 має перевищувати 230 В. Для висхідного порядку точок потрібне також V4 > V3. Це перевірка геометрії кривої, яка не встановлює, чи діє вона у вибраному Rule.",
  ],
];
function checkPair(p, a, b) {
  let step = p[0].includes("Voltage") ? 0.1 : 1,
    unit = step === 1 ? "%" : " В",
    n = (v) => v.toLocaleString("uk-UA", { maximumFractionDigits: 1 }) + unit;
  for (let [x, idx, label] of [
    [a, 3, 1],
    [b, 5, 2],
  ]) {
    if (x == null || String(x).trim() === "" || !Number.isFinite(+x))
      return [false, "Заповніть обидва значення."];
    if (
      +x < p[idx] ||
      +x > p[idx + 1] ||
      Math.abs(x / step - Math.round(x / step)) > 1e-6
    )
      return [
        false,
        p[label] +
          " має бути від " +
          n(p[idx]) +
          " до " +
          n(p[idx + 1]) +
          " з кроком " +
          n(step) +
          ".",
      ];
  }
  let min = (Math.round(a * 10) + Math.round(p[7] * 10)) / 10;
  if (min > p[6])
    return [
      false,
      "За такого першого порога немає допустимого другого значення.",
    ];
  min = Math.max(min, p[5]);
  return [
    +b >= min,
    "При " + p[1] + " = " + n(+a) + " потрібно " + p[2] + " ≥ " + n(min) + ".",
  ];
}

function clockState(t, plan, extra, on) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))
    return ["Перевірте час", "Виберіть годину та хвилини."];
  if (!on)
    return [
      "AC Charge вимкнений",
      "Звичайного заряду за цими інтервалами не буде. Додаткові пів години самі не вмикають AC Charge.",
    ];
  if (plan === "weekly" && t >= "01:00" && t < "04:00")
    return [
      "Діє вівторок · до 3 кВт · ціль 65%",
      "Чинні години й ціль вівторка. Якщо батарея вже має 65%, звичайний заряд від мережі не потрібен.",
    ];
  if (plan === "daily" && t < "07:00")
    return [
      "Діє добове вікно · до 4 кВт · ціль 80%",
      "Опівночі почався добовий інтервал. О 07:00 він закінчиться.",
    ];
  if (extra && t >= "05:00" && t < "05:30")
    return [
      "Додаткові пів години · до 4 кВт · ціль 80%",
      "Зараз немає активного тижневого вікна. Півгодинний розклад дає час, а потужність і ціль беруться із загальних налаштувань.",
    ];
  return [
    "Звичайний заряд за часом не дозволено",
    plan === "blank"
      ? "Вівторок порожній. Добові години не підставляються автоматично."
      : plan === "weekly"
        ? "Зараз поза інтервалом 01:00–04:00. Звичайне добове вікно замінене графіком вівторка."
        : "Час поза інтервалом 00:00–07:00.",
  ];
}

const dModes = [
  [
    "Grid Peak Shaving · SOC",
    "Start Peak-Shaving SOC",
    0,
    100,
    40,
    43,
    "peak",
    "Резерв потрібен",
    "Резерв знято",
    47,
  ],
  [
    "Forced Discharge · SOC",
    "Stop Discharge SOC",
    0,
    100,
    30,
    33,
    "floor",
    "Поріг забороняє розряд",
    "Поріг допускає розряд",
    59,
  ],
  [
    "System Charge SOC Limit",
    "System Charge SOC Limit",
    10,
    255,
    90,
    88,
    "system",
    "Поріг забороняє заряд",
    "Поріг допускає заряд",
    74,
  ],
  [
    "On-Grid Cut-Off SOC",
    "On-Grid Cut-Off SOC",
    0,
    90,
    30,
    33,
    "floor",
    "Мережевий розряд обмежений",
    "Це обмеження розряду знято",
    81,
  ],
  [
    "Off-Grid Cut-Off SOC",
    "Off-Grid Cut-Off SOC",
    0,
    90,
    15,
    18,
    "floor",
    "Автономний розряд обмежений",
    "Це обмеження розряду знято",
    80,
  ],
  [
    "Grid Peak Shaving · Voltage",
    "Start Peak-Shaving Volt",
    40,
    59,
    50,
    51,
    "floor",
    "Резерв потрібен",
    "Резерв знято",
    48,
  ],
  [
    "Forced Discharge · Voltage",
    "Stop Discharge Volt",
    40,
    56,
    48,
    49,
    "floor",
    "Поріг забороняє розряд",
    "Поріг допускає розряд",
    60,
  ],
  [
    "System Charge Volt Limit",
    "System Charge Volt Limit",
    40,
    59.5,
    56,
    55,
    "top",
    "Поріг забороняє заряд",
    "Поріг допускає заряд",
    75,
  ],
  [
    "On-Grid Cut-Off Volt",
    "On-Grid Cut-Off Volt",
    40,
    52,
    49,
    50,
    "floor",
    "Мережевий розряд обмежений",
    "Це обмеження розряду знято",
    83,
  ],
  [
    "Off-Grid Cut-Off Volt",
    "Off-Grid Cut-Off Volt",
    40,
    56,
    46,
    47,
    "floor",
    "Автономний розряд обмежений",
    "Це обмеження розряду знято",
    82,
  ],
  [
    "AC Charge · Time · Voltage",
    "Stop AC Charge Volt",
    42,
    59,
    55,
    54,
    "top",
    "Ціль зупиняє заряд",
    "Поріг допускає заряд",
    43,
  ],
  [
    "Charge First (PV) · Voltage",
    "Stop Charge First Volt",
    48,
    59,
    54,
    53,
    "top",
    "Пріоритет знято",
    "Поріг допускає пріоритет",
    55,
  ],
];

function deltaState(i, t, d, x) {
  const mode = dModes[i][6],
    upper = ["system", "top"].includes(mode),
    v = i >= 5;
  const unit = v ? " В" : "%",
    fmt = (y) =>
      Number(y.toFixed(1)).toLocaleString("uk-UA", {
        minimumFractionDigits: v ? 1 : 0,
      }) + unit;
  const gap = mode === "system" && d > t ? 5 : d;
  let back = Math.round((t + (upper ? -gap : gap)) * 10) / 10;
  let why =
    fmt(t) +
    (upper ? " − " : " + ") +
    (v ? fmt(gap) : gap + " п.") +
    " = " +
    fmt(back) +
    ".";
  let info = "";
  if (mode === "peak" && back > 100 && t < 100) {
    back = 100;
    info = "На 100% діє окрема умова зняття резерву.";
  }
  if (mode === "peak" && t === 100) {
    why = "Start 100%.";
    info =
      "Навіть на 100% умова ввімкнення резерву виконується першою. Зміна Delta SOC цього не виправить.";
  } else if (!v && back > 100)
    info =
      "Після спрацювання поріг повернення перевищує 100%. Звичайним підйомом SOC цієї межі не досягти.";
  if (mode === "system" && t > 100)
    info =
      "SOC не досягає цієї межі. За нормального SOC ця умова сама не зупинить заряд. Залишаються інші ліміти.";
  else if (mode === "system" && d > t)
    info =
      "Delta SOC більша за саму межу, тому для повернення діє фіксована різниця 5 пунктів.";
  else if (mode === "system" && d === t)
    info =
      "Різниця дорівнює межі. Повернення припало б на 0%. Спеціально розряджати батарею до нуля не потрібно.";
  if (v && (back > 59.5 || back < 40))
    info =
      "Розрахункова межа може бути недосяжною для батареї. Зіставте її з реальною робочою напругою та обмеженнями BMS.";
  let trigger = upper ? x >= t : x <= t;
  let reset = upper ? x <= back : x >= back;
  const state = trigger ? "hit" : reset ? "free" : "held";
  return { back, info, why, upper, fmt, state };
}

function socFor(n, down = false, gap = 5) {
  const reset = Math.min(100, 40 + gap);
  if (n <= 40 || (!down && n < reset))
    return [
      "Резерв Peak Shaving",
      "SOC досягав 40% або нижче. Потрібно " + reset + "%, щоб зняти резерв.",
    ];
  let note =
    down && n < reset
      ? "Резерв уже був знятий. Для запуску треба знову опуститися до 40%. "
      : "";
  if (n < 60)
    return [
      "AC Charge + PV Charge Priority",
      note + "Обидві цілі заряду вище поточного SOC.",
    ];
  if (n < 70)
    return [
      "PV Charge Priority",
      note + "На 60% запит AC припиняється. Ціль PV становить 70%.",
    ];
  if (!down && n < 30 + gap)
    return [
      "Примусовий розряд ще може чекати",
      note +
        "Після зупинки на 30% для повернення потрібно " +
        (30 + gap) +
        "%.",
    ];
  return [
    "Можливий Forced Discharge",
    note + "Умов для звичайного заряду немає. Перевіряються дозволи розряду.",
  ];
}

function kw(n) {
  return n.toLocaleString("uk-UA", { maximumFractionDigits: 2 }) + " кВт";
}
function powerValues(l, m, c, p) {
  return [
    Math.min(10, c, Math.max(0, m - l - 0.4)),
    Math.min(10, Math.max(0, p - l - 0.4)),
    Math.max(0, l - p),
  ].map((v) => Math.round(v * 100) / 100);
}
export {
  pairs,
  checkPair,
  clockState,
  dModes,
  deltaState,
  socFor,
  kw,
  powerValues,
};

// Each entry is a first request in an eligible weekly interval with no pending request.
// Voltage comparisons use decivolts. The example uses 5 percentage points and 2 V.
export function weeklyStart(mode, basis, target, sample) {
  if (
    ![0, 1, 2, 3].includes(mode) ||
    !["soc", "voltage"].includes(basis) ||
    ![target, sample].every(Number.isInteger)
  )
    throw new RangeError("Invalid scenario");
  if (mode === 3) return sample <= target;
  const voltage = basis === "voltage";
  if (mode === 2) return sample >= target + (voltage ? 20 : 5);
  return voltage ? sample <= target - 20 : sample < target;
}

export const euPresets = {
  AS4777: [250, 265],
  "New Zealand": [244, 255],
  "CEI 0-21": [248.4, 253],
  Czech: [241.5, 248.4],
};
export function euPath(profile, status, enabled, unity, family = "EU") {
  if (
    family !== "EU" ||
    !Object.hasOwn(euPresets, profile) ||
    !enabled ||
    !unity ||
    !["pv", "exportCharge", "battery", "hybrid"].includes(status)
  )
    return "off";
  return profile === "CEI 0-21" && status === "battery" ? "fixed" : "curve";
}
// Return null if a usable falling curve cannot be defined. All inputs in volts.
export function euPercent(v3, v4, u) {
  if (![v3, v4, u].every(Number.isFinite) || v3 >= v4) return null;
  if (u <= v3) return 100;
  return Math.max(0, 100 - (80 * (u - v3)) / (v4 - v3));
}

// CEI 0-21, Battery Grid On. Falling-voltage recovery depends on prior state.
export function ceiBatteryLimit(u, wasLimited) {
  if (!Number.isFinite(u) || u < 0) return null;
  if (u >= 253) return { phase: "curve", pct: Math.max(0, 100 - 180 * (u - 253) / 4.6) };
  if (!wasLimited) return { phase: "initial", pct: 100 };
  return { phase: u <= 248.4 ? "recover" : "hold", pct: null };
}

export function voltWattKw(pct, baseKw) {
  if (![pct, baseKw].every(Number.isFinite) || baseKw <= 0 || pct < 0 || pct > 100) return null;
  return baseKw * pct / 100;
}

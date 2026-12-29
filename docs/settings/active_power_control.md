---
only: [GEN]
outline: [2, 3]
---

# Active Power Control (Обмеження активної потужності)

## Призначення

> [!WARNING] Мережевий профіль і захист
> Значення залежать від обладнання й вимог оператора мережі. Зміни узгодьте з монтажником.

Параметри визначають, як інвертор змінює активну потужність за напругою, частотою та командами обмеження. Зміни мережевого профілю узгодьте з фахівцем.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Регулювання P і Q](/settings/active_power_control#guide-curves)

[Volt-Watt і профілі](#guide-eu-volt-watt) · [Налаштування в LuxCloud](#guide-vw-luxcloud) · [Робочі стани](#guide-vw-status) · [Розрахунок у кВт](#guide-vw-power) · [CEI 0-21](#guide-vw-cei) · [Перевірка в Data History](#guide-vw-history)

| Група | Налаштування |
| --- | --- |
| Загальні | [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) · [`Power Soft Start Slope`](/settings/active_power_control#gen-power-soft-start-slope) · [`Limit Active Power Enable`](/settings/active_power_control#gen-limit-active-power-enable) · [`Active Power Percent`](/settings/active_power_control#gen-active-power-percent) |
| Volt-Watt · EU / International | [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) · [`Volt-Var V3`](/settings/reactive_power_control#gen-volt-var-v3) · [`Volt-Var V4`](/settings/reactive_power_control#gen-volt-var-v4) · [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) |
| Volt-Watt · інше сімейство правил | [`Volt-Watt V1`](/settings/active_power_control#gen-volt-watt-v1) · [`Volt-Watt V2`](/settings/active_power_control#gen-volt-watt-v2) · [`Volt-Watt P2`](/settings/active_power_control#gen-volt-watt-p2) |
| Частота | [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode) · [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof) · [`Under frequency Droop dbUF`](/settings/active_power_control#gen-under-frequency-droop-dbuf) · [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof) · [`Under frequency Droop kUF`](/settings/active_power_control#gen-under-frequency-droop-kuf) · [`Over Frequency Load Shedding F-stop Enable`](/settings/active_power_control#gen-over-frequency-load-shedding-f-stop-enable) · [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding) · [`End frequency of underfrequency response`](/settings/active_power_control#gen-end-frequency-of-underfrequency-response) |
| Час реакції та частота | [`Volt-Watt · Open Loop Response Time`](/settings/active_power_control#gen-volt-watt-open-loop-response-time) · [`Frequency-Watt · Open Loop Response Time`](/settings/active_power_control#gen-frequency-watt-open-loop-response-time) · [`Overfrequency Load Reduction`](/settings/active_power_control#gen-over-frequency-load-reduction) |

## Логіка роботи

### Активна та реактивна потужність {#guide-curves}

P — активна потужність, яку споживають прилади. Q — реактивна складова, яка також впливає на струм і напругу.

#### Які режими замінюють один одного

Для керування Q інвертор вибирає один спосіб. Наприклад, при Q(V) значення [`Constant Power Factor`](/settings/reactive_power_control#gen-constant-power-factor) може залишатися в меню. Для обмеження P за точками V3/V4 у сімействі EU / International потрібен **Unity PF**. Якщо вибрати Q(V), точки напруги визначатимуть реакцію Q, навіть коли перемикач Volt-Watt залишається ввімкненим.

| Назва | На що реагує | Що змінює |
| --- | --- | --- |
| Volt-Watt | Напруга мережі | Активну потужність P |
| Volt-Var | Напруга мережі | Реактивну потужність Q |
| Frequency-Watt | Частота мережі | Активну потужність P |
| P-Q Mode | Активна потужність | Реактивну потужність Q |

### Volt-Watt у GEN-LB-EU {#guide-eu-volt-watt}

Коли напруга мережі зростає, **Volt-Watt** поступово знижує допустиму активну потужність інвертора. Для сумісних профілів **EU / International** перемикач і точки кривої розташовані у двох різних розділах LuxCloud.

| Що шукаєте | Де це в LuxCloud | Що має бути для цієї кривої |
| --- | --- | --- |
| Дозвіл Volt-Watt | [Voltage-Active Power Mode](#gen-voltage-active-power-mode) | **Enable** |
| Напруги початку й продовження спаду | [Voltage-Reactive Power Mode](/settings/reactive_power_control#gen-voltage-reactive-power-mode) | Поля **V3(V)** і **V4(V)**. Перемикач самого режиму залишається в положенні **Disable** |
| Спосіб керування реактивною потужністю | [Reactive Power Command Type](/settings/reactive_power_control#gen-reactive-power-command-type) | **Unity PF**. Якщо окремого пункту Unity PF немає, перевірте, що всі спеціальні режими реактивної потужності вимкнені |

**Поширена помилка.** Якщо ввімкнути **Constant Power Factor Mode** та задати **Constant Power Factor = 1,000**, на екрані коефіцієнт потужності теж дорівнюватиме одиниці. Однак для контролера вибрано інший режим, і крива Volt-Watt за V3/V4 не діятиме. Увімкнений Volt-Var також блокує цю криву. Змінювати Q3 та Q4 для неї не потрібно.

#### Які профілі підтримують V3 і V4

Перевірте **Grid Rule Family Selector** та **Grid Regulation** ([Rule](/settings/rule#gen-rule)). Для сімейства EU / International ці чотири профілі мають такі початкові точки при 230 В і 50 Гц.

| Grid Regulation | V3(V) | V4(V) |
| --- | ---: | ---: |
| AS4777 | 250,0 В | 265,0 В |
| New Zealand | 244,0 В | 255,0 В |
| CEI 0-21 | 248,4 В | 253,0 В |
| Czech | 241,5 В | 248,4 В |

Фактичні значення перевірте через **Read**. **General**, **EN50549** та інші профілі поза таблицею не використовують цю криву. Зміна самих напруг її не активує. Повторний вибір уже чинного профілю може залишити попередні точки.

> [!IMPORTANT]
> Залиште заводське сімейство правил і погоджений з оператором мережі стандарт. Якщо для вашого підключення потрібне інше регулювання реактивної потужності, залиште його чинним. Значення в прикладах призначені для розрахунку.

### Як перевірити й задати V3 та V4 у LuxCloud {#guide-vw-luxcloud}

1. Відкрийте **General Grid Regulations** і натисніть **Read**. Перевірте модель, профіль та поточні режими. Збережіть **Export PDF** або знімок екрана. Від прав облікового запису залежить, які поля можна змінювати.
2. У **Reactive power capability** перевірте **Unity PF**. Якщо регламент установки дозволяє таку зміну, виберіть **Disable** для активного спеціального режиму. Переконайтеся, що **Constant Power Factor Mode** також вимкнено.
3. У **Voltage-Reactive Power Mode** залиште **Disable**. Введіть погоджені напруги **V3(V)** і **V4(V)**. Підтверджуйте кожне поле окремо кнопкою **Set**. На кожному кроці має виконуватися **V3 < V4**.
4. У **Voltage-Active Power Mode** виберіть **Enable**. Поля **Volt-Watt V1(V)** і **Volt-Watt V2(V)** в цьому розділі не задають точки кривої EU.
5. Знову натисніть **Read**. Перевірте обидві напруги, **Grid Regulation**, **Unity PF** і **Voltage-Active Power Mode**. Зробіть це також після зміни [Grid Type](/settings/grid_connect#gen-grid-type), [Grid Frequency](/settings/eps_frequency_set#gen-grid-frequency) або профілю. Контролер може повернути профільні значення й вимкнути Volt-Watt.

| Поле в LuxCloud | Інша назва | Межі введення для номіналу 230 В | Крок |
| --- | --- | ---: | ---: |
| [V3(V)](/settings/reactive_power_control#gen-volt-var-v3) | QV Curve V1H | 0,0–320,0 В | 0,1 В |
| [V4(V)](/settings/reactive_power_control#gen-volt-var-v4) | QV Curve V2H | 230,1–320,0 В | 0,1 В |

Це межі, які перевіряє контролер для окремих полів. Дозволені робочі значення визначає мережевий профіль. Для V4 мінімум на 0,1 В вищий за номінальну напругу.

**Яку точку змінювати першою?** Якщо нова V3 дорівнює поточній V4 або вища за неї, спершу підніміть V4. Якщо нова V4 дорівнює поточній V3 або нижча за неї, спершу зменште V3. Після першого **Set** перечитайте пару. [Перевірити порядок точок](/settings/delta_soc_voltage?check=25#guide-limits).

**Що ще звірити після збереження перемикача.** Коли [Grid Peak-Shaving](/settings/grid_peak_shaving#gen-grid-peak-shaving) вимкнено, спільне збереження налаштувань може обнулити потужності обох його вікон. Якщо [Batt Charge Control](/settings/batt_charge_control#gen-batt-charge-control) та [Batt Discharge Control](/settings/batt_discharge_control#gen-batt-discharge-control) мали різні критерії SOC і Voltage, вони можуть стати однаковими. Перечитайте обидва параметри перед наступною зміною.

### Коли діє крива {#guide-vw-status}

Знайдіть **Status** у **Data History**. Важливо, з яких джерел інвертор зараз живить навантаження і чи працює він із мережею. **Продаж у мережу не обов’язковий.** Навіть за нульового експорту інвертор може живити будинок і обмежувати активну потужність.

| Status | Що відбувається | Чи використовуються V3 і V4 |
| --- | --- | --- |
| PV Grid On | Інвертор працює із сонячними панелями та мережею | Так |
| PV Charge + Grid On | Сонячна енергія одночасно живить навантаження через інвертор і заряджає АКБ | Так |
| Battery Grid On | У мережевому режимі енергію дає тільки АКБ | Так, крім [CEI 0-21](#guide-vw-cei) |
| PV + Battery Grid On | Сонячні панелі та АКБ віддають енергію разом | Так, зокрема для CEI 0-21 |
| Standby, PV Charge, AC Charge, PV + AC Charge | Очікування або заряд без указаних вище станів інвертування | Ні |

Режим **EPS** без мережі також не використовує цю мережеву криву. За самими показами потужності батареї важко відрізнити **PV Charge** від **PV Charge + Grid On**. Для цього перевіряйте **Status** у тому самому рядку історії.

### Як розрахувати ліміт потужності {#guide-vw-power}

Для звичайної кривої **V3 < V4** контролер використовує середню напругу мережі **U** за вісім внутрішніх вимірювань.

- До V3 включно доступно 100% базової потужності.
- Посередині між V3 та V4 залишається 60%, на V4 — 20%.
- Вище V4 спад триває з тим самим нахилом. Ліміт дорівнює нулю при `V4 + (V4 − V3) / 4` і вище.

Для U вище V3 частка потужності у відсотках дорівнює `max(0, 100 − 80 × (U − V3) / (V4 − V3))`. Щоб отримати кіловати, помножте базову потужність на цю частку й поділіть на 100.

**Приклад для V3 = 242,0 В, V4 = 253,0 В.** При 250 В залишається 41,8%. Для бази 8 кВт розрахункова межа становить **3,35 кВт**. Якщо доступно тільки 2 кВт, спад не буде помітним. При 247,5 В і базі 10 кВт межа становить 6 кВт. Якщо будинок споживає 2 кВт, на експорт залишиться приблизно 4 кВт за відсутності інших обмежень і заряду АКБ.

<GenExample kind="volt-watt" />

::: details Таблиця розрахунку для 242,0 і 253,0 В

| Середня напруга | Ліміт | Для бази 8 кВт |
| ---: | ---: | ---: |
| 242,0 В | 100,0% | 8,00 кВт |
| 243,0 В | 92,7% | 7,42 кВт |
| 244,0 В | 85,5% | 6,84 кВт |
| 245,0 В | 78,2% | 6,25 кВт |
| 246,0 В | 70,9% | 5,67 кВт |
| 247,0 В | 63,6% | 5,09 кВт |
| 248,0 В | 56,4% | 4,51 кВт |
| 249,0 В | 49,1% | 3,93 кВт |
| 250,0 В | 41,8% | 3,35 кВт |
| 251,0 В | 34,5% | 2,76 кВт |
| 252,0 В | 27,3% | 2,18 кВт |
| 253,0 В | 20,0% | 1,60 кВт |
| 254,0 В | 12,7% | 1,02 кВт |
| 255,0 В | 5,5% | 0,44 кВт |
| 255,8 В | 0,0% | 0,00 кВт |

Точна межа нуля в цьому прикладі становить 255,75 В. При кроці відображення 0,1 В перше значення на нульовій ділянці — 255,8 В. Кіловати розраховано до округлення відсотка.

:::

**Якщо порушено порядок точок.** Інвертор може прийняти кожне поле окремо. Якщо V3 = V4, на самій межі й вище розрахунковий ліміт одразу падає до нуля. Якщо V3 вище V4, вираз може дати понад 100% до застосування інших обмежень. Обидві пари непридатні для плавного зниження.

### Окрема крива CEI 0-21 {#guide-vw-cei}

Лише для **CEI 0-21** у стані **Battery Grid On** контролер використовує фіксовані пороги. Зміна V3 і V4 їх не пересуває. Якщо до розряду батареї додасться сонячна генерація і стан зміниться на **PV + Battery Grid On**, знову діятиме звичайна пара V3/V4.

| Подія | Реакція |
| --- | --- |
| Напруга зростає до 253,0 В | На самій межі доступно 100%. Вище неї починається спад |
| 254,0 В | Залишається приблизно 60,9% |
| 255,6 В | Розрахункова межа вже дорівнює нулю |
| Після обмеження напруга падає, але ще вища за 248,4 В і нижча за 253,0 В | Знижений ліміт зберігається |
| 248,4 В або нижче | Починається поступове відновлення. На темп впливає [Ramp rate(%)](#gen-power-soft-start-slope), також можуть діяти значення профілю |

Тому при 250 В у цьому стані результат залежить від попередніх подій. До першого перевищення 253 В обмеження могло ще не бути. Після піка 254 В падіння до 250 В саме по собі не повертає повну потужність.

### Як перевірити роботу в Data History {#guide-vw-history}

Виберіть період, коли напруга **природно** перетнула V3 і джерело могло дати більше за розраховану межу. Не підвищуйте напругу штучно. Порівнюйте дані за однаковий час.

| Поля в Data History | Що перевірити |
| --- | --- |
| **Status** | Чи діє крива для цього [робочого стану](#guide-vw-status) |
| **Vac(r)(V)** | Напруга мережі у вольтах. Вісім записів LuxCloud не відтворюють вісім внутрішніх вимірів |
| **Pinv(r)(W)** | Потужність інвертування у ватах. Саме її порівнюйте з межею, попередньо привівши обидва значення до одних одиниць |
| **Ppv1(W)**, **Ppv2(W)** | Скільки потужності надійшло з кожного з двох сонячних входів |
| **pCharge(W)**, **pDisCharge(W)** | Чи забирала батарея частину енергії, чи додавала її |
| **pToGrid(r)(W)**, **pToUser(r)(W)** | Експорт та імпорт. Частина потужності інвертора може споживатися в будинку |

**Якщо спад не видно.** Перевірте спочатку **Status** і режим реактивної потужності. Далі зіставте **Pinv(r)(W)** з доступною генерацією і споживанням. Інші обмеження, наприклад [Active Power Percent](#gen-active-power-percent), [Grid Sell Back Power](/settings/export_to_grid#gen-grid-sell-back-power) або дозволи BMS, можуть знизити потужність раніше. Коротка зміна може не потрапити до історії LuxCloud. Відключення від мережі за захистом перевіряйте окремо в [Grid Connect](/settings/grid_connect#guide-grid).

### Коли застосовуються V1 і V2 {#guide-vw-other}

Окремі [`Volt-Watt V1`](/settings/active_power_control#gen-volt-watt-v1), [`Volt-Watt V2`](/settings/active_power_control#gen-volt-watt-v2), [`Volt-Watt P2`](/settings/active_power_control#gen-volt-watt-p2) і [`Volt-Watt · Open Loop Response Time`](/settings/active_power_control#gen-volt-watt-open-loop-response-time) стосуються іншого сімейства правил. У EU / International вони не задають форму кривої V3/V4. Наприклад, для V1 = 254,4 В перевірка V2 потребує щонайменше 256,8 В. На пару V3/V4 ця різниця 2,4 В не поширюється.

#### Як читати назви на графіках

V — напруга, P — активна потужність, Q — реактивна. Цифра в назві точки показує її місце на кривій. На графіку [`Volt-Var V2`](/settings/reactive_power_control#gen-volt-var-v2) та Q2 позначають координати однієї точки. Наявність усіх чотирьох підписів Q у загальній формі не гарантує окремого керування кожним із них. У `Volt-Watt V2` належить до іншої кривої.

За Volt-Watt зі зростанням напруги інвертор може знижувати активну потужність. Якщо панелі добре освітлені, а виробіток зменшується саме при високій напрузі, перевірте, чи діє цей режим та чи є дозвіл віддавати надлишок.

У деяких профілях Q(V) набуває чинності лише після перевищення порога активної потужності. Якщо межі ввімкнення й вимкнення становлять 30% та 20%, на 25% поведінка залежить від того, чи був режим активний раніше. Ці числа пояснюють принцип. Параметри мережі визначаються правилами підключення.

#### Межа ввімкнення й межа вимкнення

У відповідному профілі [`Lock-In Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-0) 30% і [`Lock-Out Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-1) 20% означають, що на 25% зберігається попередній стан. За строгих порівнянь самі 30% ще не створюють нового дозволу, а 20% ще не скидають активний. Для інших профілів правило рівності слід перевіряти окремо.

**Див. також** · [Мережа й захисти](/settings/grid_connect#guide-grid) · [Автоматичні зміни](/settings/gen_working_modes#guide-changes)

## Налаштування

### Grid Soft Start {#gen-grid-soft-start}

Дозволяє плавно нарощувати потужність після підключення до мережі.

- **Меню GEN** · `Grid Setting → Power Command → Grid Power Soft Start`
- **Інші назви** · `Grid Power Soft Start`

Спочатку інвертор перевіряє напругу і частоту та чекає дозволу на підключення. Далі, якщо профіль передбачає плавний старт, починає діяти `Power Soft Start Slope`. Зміна швидкості набору потужності не скоротить час, поки інвертор очікує підключення.

**Логіка роботи**

- **Що може зменшити результат.** Якщо при поновленні роботи вже діють [`Limit Active Power Enable`](/settings/active_power_control#gen-limit-active-power-enable) або [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode), плавний старт може завершитися нижче номінальної потужності. Додатково перевірте, чи є куди віддати енергію.

**Приклад.** Якщо після приєднання до мережі потужність наростає поступово, звірте `Power Soft Start Slope`. Якщо потужність не росте вище певного рівня, перевірте активний ліміт і доступну енергію.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-soft-start,connect-time#gen-pairs)

::: details Що перевірити · Grid Soft Start

**Чому після синхронізації потужність зростає поступово?**

Зіставте час фактичного підключення з початком плавного підйому. Коли підйом припинився, перевірте поточну генерацію і межу активної потужності.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

**Пов’язані налаштування** · [`Power Soft Start Slope`](/settings/active_power_control#gen-power-soft-start-slope) · [`Active Power Percent`](/settings/active_power_control#gen-active-power-percent)

### Power Soft Start Slope {#gen-power-soft-start-slope}

Визначає, як швидко зростає потужність під час плавного старту. Важливо, за який час задано відсоток номіналу.

- **Меню GEN** · `Grid Setting → Power Command → Power Soft Start Slope`
- **Інші назви** · `Ramp Rate` · `Ramp rate(%)`

Перевірте, чи діє `Grid Soft Start` у вибраному мережевому профілі. Цей параметр описує набір потужності під час запуску. За ним не можна передбачити, як швидко інвертор відреагує на кожну зміну навантаження протягом дня.

**Логіка роботи**

- **Коли відновлюється потужність.** У профілі CEI 0-21 під час Battery Grid On після спрацювання [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) напруга має впасти до 248,4 В або нижче. Потужність повертається поступово. На швидкість впливає Ramp rate(%), при цьому [`Rule`](/settings/rule#gen-rule) може задати власне значення.
- **Одиниця нахилу.** У цьому варіанті контролер розпізнає 0–60 000 проміле за хвилину. Крок 1 проміле за хвилину відповідає 0,1% номіналу за хвилину. Нуль обнуляє саме цю добавку. Для окремих профілів діє власне наростання, тому перевірте [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) і [`Rule`](/settings/rule#gen-rule).
- **Де шукати причину затримки.** Якщо потужність ще нульова, перевірте умови [`Connect Time`](/settings/grid_connect#gen-connect-time) чи [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time). Якщо потужність уже росте повільно, далі перевіряють вибір [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) і одиницю вимірювання нахилу.

**Приклад.** Якщо інтерфейс показує 10% номіналу за хвилину, для 8 кВт це 0,8 кВт за хвилину. Це приклад перерахунку. Інший ліміт може зупинити зростання раніше.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=power-soft-start-slope,voltage-active-power-mode#gen-pairs)

::: details Що перевірити · Power Soft Start Slope

**Що означає частка від номіналу?**

Для 10 кВт один відсоток номіналу дорівнює 100 Вт. Якщо нахил указаний за секунду, це зміна за секунду, а для шкали за хвилину — за хвилину. Звірте одиницю в профілі.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

**Пов’язані налаштування** · [`Limit Active Power Enable`](/settings/active_power_control#gen-limit-active-power-enable) · [`Active Power Percent`](/settings/active_power_control#gen-active-power-percent)

### Limit Active Power Enable {#gen-limit-active-power-enable}

Дозволяє застосувати вказану користувачем відсоткову межу активної потужності.

- **Меню GEN** · `Grid Setting → Power Command → Active Power Command Enable`
- **Інші назви** · `Active Power Command Enable`

Коли вимкнено, збережена цифра може не впливати на звичайну роботу. Мережеві захисти та інші причини зниження потужності залишаються.

**Логіка роботи**

- **Яке значення діє.** За активного обмеження перевірте [`Active Power Percent`](/settings/active_power_control#gen-active-power-percent). Якщо інша команда вже дозволяє менше, підняття цього відсотка може не дати приросту.
- **Приклад взаємодії.** За обмеження 80% та діючої зовнішньої межі 50% підняття до 90% не прибере нижчу межу. Потрібно з’ясувати джерело обмеження у профілі [`Rule`](/settings/rule#gen-rule).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=limit-active-power-enable,grid-soft-start#gen-pairs)

::: details Що перевірити · Limit Active Power Enable

**Чому збережені 70% не зменшили генерацію?**

Спочатку потрібен активний дозвіл. Якщо на моделі 10 кВт панелі дають лише 4 кВт, верхня межа 7 кВт поточний результат не змінить.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) · [`Power Soft Start Slope`](/settings/active_power_control#gen-power-soft-start-slope)

### Active Power Percent {#gen-active-power-percent}

Обмежує активну потужність часткою від базової потужності моделі.

- **Меню GEN** · `Grid Setting → Power Command → Active Power Percent`

**Діапазон значень та умови.** Від 0 до 100% із кроком 1 відсотковий пункт. Перевіряйте, чи ввімкнений `Limit Active Power Enable`.

Наприклад, 60% від 10 кВт відповідає 6 кВт. Це інше обмеження, ніж [`Grid Sell Back Power`](/settings/export_to_grid#gen-grid-sell-back-power), яке стосується саме віддачі в мережу. Менший чинний дозвіл може знизити результат ще більше.

**Логіка роботи**

- **Коли враховується.** Для звичайного ручного обмеження потрібен [`Limit Active Power Enable`](/settings/active_power_control#gen-limit-active-power-enable). Відсоток від номіналу й обсяг продажу в мережу описують різні точки системи.

**Приклад.** Для бази 8 кВт частка 75% відповідає 6 кВт. Якщо будинок забирає частину потужності, на вводі мережі ви побачите іншу величину.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=active-power-percent,limit-active-power-enable#gen-pairs)

::: details Що перевірити · Active Power Percent

**Чи дорівнює це межі продажу?**

Для бази 8 кВт частка 75% дорівнює 6 кВт. З цього частина може живити прилади. Експорт додатково обмежується окремим налаштуванням.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) · [`Power Soft Start Slope`](/settings/active_power_control#gen-power-soft-start-slope)

### Voltage-Active Power Mode {#gen-voltage-active-power-mode}

Зменшує доступну активну потужність у міру зростання напруги мережі.

- **Інші назви** · `Volt-Watt`

Панелі можуть мати запас сонячної енергії, однак віддача зменшиться через напругу. Це окрема причина обмеження поряд із лімітом експорту.

[Коли діють V3/V4](#guide-eu-volt-watt) · [Як задати точки в LuxCloud](#guide-vw-luxcloud) · [Приклад і калькулятор](#guide-vw-power) · [Що перевірити в історії](#guide-vw-history)

**Логіка роботи**

- **Що звірити після збереження.** Якщо [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) вимкнено, спільне збереження може обнулити [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) та [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2). Якщо [`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control) та [`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control) використовували різні критерії, перевірте, чи вони збереглися.
- **Як перевірити результат.** Порівнюйте Pinv(r)(W) і Vac(r)(V) за один час. Навіть якщо [`Grid Sell Back`](/settings/export_to_grid#gen-grid-sell-back) вимкнено, крива може обмежувати потужність на власне навантаження. Перевірте також [`Active Power Percent`](/settings/active_power_control#gen-active-power-percent) і стан батареї.
- **Вибір режиму.** Для EU / International потрібен Unity PF у [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type). Вибір [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode) блокує цей розрахунок обмеження активної потужності. Сам дозвіл Volt-Watt при цьому може залишатися ввімкненим.
- **Які точки перевірити.** Для AS4777, New Zealand, CEI 0-21 і Czech перевірте [`Volt-Var V3`](/settings/reactive_power_control#gen-volt-var-v3) та [`Volt-Var V4`](/settings/reactive_power_control#gen-volt-var-v4). При CEI 0-21 і мережевому розряді тільки АКБ діють фіксовані пороги. Після зміни [`Rule`](/settings/rule#gen-rule) або [`Grid Frequency`](/settings/eps_frequency_set#gen-grid-frequency) перевірте дозвіл повторно.

[Зв’язки з іншими налаштуваннями (23)](/settings/gen_working_modes?pair=voltage-active-power-mode,voltage-reactive-power-mode#gen-pairs)

::: details Що перевірити · Voltage-Active Power Mode

**Чому зниження генерації залежить від години?**

Зіставте одночасні покази напруги та потужності. Якщо напруга досягає робочої ділянки кривої саме під час максимального сонця, діятиме нижча межа P.

**Коли потужність вже обмежена з іншої причини**

Якщо доступно лише 2 кВт від панелей, зниження дозволеної потужності з 8 до 6 кВт саме по собі не дасть видимої зміни. Перевірте напругу під час зміни, ліміт експорту та інші обмеження активної потужності.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Volt-Watt · Open Loop Response Time`](/settings/active_power_control#gen-volt-watt-open-loop-response-time)

### Volt-Watt V1 {#gen-volt-watt-v1}

Початкова точка альтернативної кривої V1/V2. Для EU / International дивіться [V3 і V4](#guide-eu-volt-watt).

**Діапазон значень та умови.** 252,0–261,6 В із кроком 0,1 В. Після зміни повторно перевіряють V2.

Нижня точка має залишатися нижчою за V2. Після зміни V1 перевірте обидві точки, бо встановлення першої не завжди перевіряє другу.

**Логіка роботи**

- **Чому два значення не узгоджені.** При зміні першої точки контролер може перевірити лише її власний діапазон. Для другої [`Volt-Watt V2`](/settings/active_power_control#gen-volt-watt-v2) враховується відстань від уже збереженої першої.
- **Чому запис не змінює обмеження.** Спочатку звірте [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode). Після зміни [`Grid Frequency`](/settings/eps_frequency_set#gen-grid-frequency) або [`Grid Type`](/settings/grid_connect#gen-grid-type) режим міг вимкнутися, а значення самих точок залишитися на екрані.

**Приклад.** Якщо V1 дорівнює 255,0 В, то для перевірки другої точки 257,3 В замало, а 257,4 В дає рівно 2,4 В різниці. Це приклад перевірки чисел у відповідному профілі.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=volt-watt-v1,volt-var-v3#gen-pairs)

::: details Що перевірити · Volt-Watt V1

**Що відбудеться між V1 і V2?**

У підтримуваному профілі між точками формується ділянка зниження. Зміна V1 при незмінній V2 змінює її ширину. Допустимість пари перевіряють окремо.

:::

[Перевірити пару порогів](/settings/delta_soc_voltage?check=15#guide-limits)

**Пов’язані налаштування** · [`Volt-Watt P2`](/settings/active_power_control#gen-volt-watt-p2) · [`Volt-Watt · Open Loop Response Time`](/settings/active_power_control#gen-volt-watt-open-loop-response-time)

### Volt-Watt V2 {#gen-volt-watt-v2}

Друга точка альтернативної кривої V1/V2. Для EU / International дивіться [V3 і V4](#guide-eu-volt-watt).

**Діапазон значень та умови.** Від V1 + 2,4 В до 264,0 В включно з кроком 0,1 В.

Для зміни V2 контролер вимагає щонайменше 2,4 В понад поточну V1. При однакових точках повноцінної похилої ділянки не буде. Профіль може переписати обидві точки.

**Логіка роботи**

- **Що змінює відстань.** При тих самих кінцевих потужностях більша різниця від [`Volt-Watt V1`](/settings/active_power_control#gen-volt-watt-v1) до V2 означає пологіше зниження на кожен вольт у лінійній частині кривої.
- **Що не змінює.** Це точка регулювання потужності. Напруга допустимого підключення [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high) і ступені відключення працюють окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=volt-watt-v2,volt-var-v4#gen-pairs)

::: details Що перевірити · Volt-Watt V2

**Чи обов’язково інвертор вимкнеться при V2?**

V2 стосується характеристики обмеження потужності. За відключення відповідають окремі ступені захисту з власним часом.

:::

[Перевірити пару порогів](/settings/delta_soc_voltage?check=15#guide-limits)

**Пов’язані налаштування** · [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) · [`Volt-Watt P2`](/settings/active_power_control#gen-volt-watt-p2) · [`Volt-Watt · Open Loop Response Time`](/settings/active_power_control#gen-volt-watt-open-loop-response-time)

### Volt-Watt P2 {#gen-volt-watt-p2}

Визначає рівень активної потужності на другій точці кривої, якщо профіль використовує це поле.

У сімействі EU / International точка V4 відповідає 20% базової потужності при звичайній спадній кривій. Зміна P2 цей відсоток не пересуває. У сімействі з V1/V2 значення P2 зберігається з кроком 1 відсотковий пункт. Внутрішні значення 0–100 відповідають 0…+100%, а 101–200 відповідають −1…−100%. Цей діапазон не визначає доступні в меню варіанти та напрямок фактичного потоку.

**Логіка роботи**

- **Коли є ефект.** Потрібна підтримка цього параметра вибраним [`Rule`](/settings/rule#gen-rule) та активний [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode). Лише у відповідній кривій [`Volt-Watt V2`](/settings/active_power_control#gen-volt-watt-v2) задає напругу, на якій досягається P2.
- **Що означає P2.** Це частка активної потужності біля другої точки напруги. Якщо профіль використовує власну характеристику, змінене число в меню може не впливати на результат. Перевірте також [`Active Power Percent`](/settings/active_power_control#gen-active-power-percent).

**Приклад.** Для лінійної ділянки зі 100% до 60% посередині між V1 і V2 розрахунок дасть 80% базової потужності. Фактична віддача може бути нижчою через інші обмеження.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=volt-watt-p2,rule#gen-pairs)

::: details Що перевірити · Volt-Watt P2

**Чому значення P2 у двох розділах різні?**

У Volt-Watt це потужність, пов’язана з другою точкою напруги. У P-Q потужність P2 використовується для пошуку реактивної складової за іншою характеристикою.

:::

**Пов’язані налаштування** · [`Volt-Watt V1`](/settings/active_power_control#gen-volt-watt-v1) · [`Volt-Watt · Open Loop Response Time`](/settings/active_power_control#gen-volt-watt-open-loop-response-time)

### Frequency-Active Power Mode {#gen-frequency-active-power-mode}

Змінює активну потужність, коли частота виходить за задану область.

- **Інші назви** · `Frequency-Watt`

Підвищення і зниження частоти мають різні пороги та нахили. Крива може почати обмеження раніше, ніж спрацює захист і від’єднає мережу.

**Логіка роботи**

- **Як обирається напрямок.** На високій частоті перевіряють [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof) та [`Overfrequency Load Reduction`](/settings/active_power_control#gen-over-frequency-load-reduction), на низькій — [`Under frequency Droop dbUF`](/settings/active_power_control#gen-under-frequency-droop-dbuf). Доступний спосіб розрахунку залежить від [`Rule`](/settings/rule#gen-rule).
- **Якщо мережу від’єднано.** Практично розрізняйте зменшення потужності під час паралельної роботи та спрацювання захисту. Для останнього діють поріг, витримка й окреме очікування [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).

[Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=frequency-active-power-mode,grid-frequency#gen-pairs)

::: details Що перевірити · Frequency-Active Power Mode

**Як відрізнити регулювання від аварії?**

Під час регулювання інвертор може змінити активну потужність, залишаючись у мережі. Відключення перевіряйте за станом GRID і спрацюванням частотного захисту.

**Інвертор зменшив потужність, але залишився в мережі**

Зіставте напрямок відхилення з потрібною частиною характеристики. Регулювання Frequency-Watt змінює потужність. Ступені Grid Freq Limit визначають іншу подію — відключення за частотою.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof) · [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding) · [`Frequency-Watt · Open Loop Response Time`](/settings/active_power_control#gen-frequency-watt-open-loop-response-time) · [`Under frequency Droop kUF`](/settings/active_power_control#gen-under-frequency-droop-kuf) · [`End frequency of underfrequency response`](/settings/active_power_control#gen-end-frequency-of-underfrequency-response)

### Over frequency Droop dbOF {#gen-over-frequency-droop-dbof}

Задає межу початку реакції на завелику частоту.

- **Інші назви** · `dbOF`

**Діапазон значень та умови.** Крок 0,01 Гц. Для двоточкової характеристики початок має бути строго нижче за кінець. У контролері межі цих двох частот 50,01–67,00 Гц. Конкретні значення визначає профіль.

Коли частота досягає верхнього порога, інвертор може почати знижувати активну потужність. Кінцева частота для такого зниження має бути строго вищою за початкову. Це інше завдання, ніж аварійне від’єднання за частотою.

**Логіка роботи**

- **На початку кривої.** На самій частоті запуску контролер уже запам’ятовує вихідну потужність, але перша поправка дорівнює нулю. Початок має бути строго нижче [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding). Подальший спад залежить від профілю, у частині режимів також від [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof).
- **Залежність від профілю.** Для кривої з двома точками початок має бути нижче [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding). В іншому профілі поведінку визначає [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof). Зміна правила мережі може повернути стандартні пороги.
- **Коли видно реакцію.** Наявність [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode) і достатня потужність важливі для порівняння. Якщо виробіток уже обмежений сонцем, початок зниження можна не помітити.

[Зв’язки з іншими налаштуваннями (9)](/settings/gen_working_modes?pair=over-frequency-droop-dbof,grid-frequency#gen-pairs)

::: details Що перевірити · Over frequency Droop dbOF

**Чому зміна порога не змінює схил?**

Поріг позначає початок реакції. Надалі розмір зміни залежить від характеристики, коефіцієнта нахилу й доступної потужності.

:::

**Пов’язані налаштування** · [`Frequency-Watt · Open Loop Response Time`](/settings/active_power_control#gen-frequency-watt-open-loop-response-time)

### Under frequency Droop dbUF {#gen-under-frequency-droop-dbuf}

Вказує початок реакції на замалу частоту.

- **Інші назви** · `dbUF`

**Діапазон значень та умови.** Крок 0,01 Гц. Внутрішня перевірка дозволяє однакові частоти початку та кінця. Для поступової зміни між двома точками потрібен ненульовий інтервал, кінцева частота нижча за початкову.

На нижній межі та нижче можлива підтримка мережі, якщо її дозволяє вибраний профіль. Кінцева точка має бути не вищою за початкову. Доступна енергія і номінальна потужність обмежують допомогу.

**Логіка роботи**

- **Коли обидві умови перетинаються.** Перевірка високої частоти може відбутися першою. Нижня перевіряється, якщо верхню не вибрано. При 0 Гц звичайна додатна частота нижнього порога не досягне. [`End frequency of underfrequency response`](/settings/active_power_control#gen-end-frequency-of-underfrequency-response) може дорівнювати початку, але на звичайній кривій тоді немає інтервалу для зміни потужності.
- **Пов’язана межа.** Значення [`End frequency of underfrequency response`](/settings/active_power_control#gen-end-frequency-of-underfrequency-response) може бути таким самим або нижчим. За рівності в типовому розрахунку за двома точками інтервал для поступової реакції зникає.
- **Чому немає приросту.** Навіть якщо частота низька, потрібне доступне джерело й запас потужності. Якщо інвертор уже досяг місцевої або апаратної межі, потужність може не зрости.
- **Значення нуль.** За початкової частоти 0 Гц додатна робоча частота не досягне умови зниження. Окремі захисти, включно з [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low), при цьому зберігаються.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=under-frequency-droop-dbuf,frequency-active-power-mode#gen-pairs)

::: details Що перевірити · Under frequency Droop dbUF

**Чому на низькій частоті генерація не зростає?**

Якщо джерела вже віддають доступний максимум або батарея не дозволяє розряд, додаткової активної потужності може не бути.

:::

**Пов’язані налаштування** · [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode) · [`Under frequency Droop kUF`](/settings/active_power_control#gen-under-frequency-droop-kuf)

### Over frequency Droop kOF {#gen-over-frequency-droop-kof}

Впливає на нахил зміни потужності при підвищеній частоті.

- **Інші назви** · `kOF`

Частина профілів задає нахил двома кінцевими частотами. У такому разі окремий коефіцієнт може не визначати результат.

**Логіка роботи**

- **Як читати коефіцієнт.** Допустиме ціле значення від 0 до 100, крок 1. У режимі, який використовує коефіцієнт, один крок відповідає 1/60 базової потужності на 1 Гц відхилення від [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof). При нулі цей нахил відсутній. Якщо профіль обчислює нахил за двома точками, перевірте натомість [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding).
- **Коли порівнювати.** Спочатку частота має потрапити в ділянку дії [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof). У профілі, що використовує коефіцієнт, він визначає величину зміни потужності зі зміною частоти.
- **Якщо результат незмінний.** Перевірте, чи нахил не заданий через [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding), а також чи завершилася затримка [`Frequency-Watt · Open Loop Response Time`](/settings/active_power_control#gen-frequency-watt-open-loop-response-time). Коефіцієнт не змінює поріг захисту.
- **Коли нахил залежить від іншого.** В одних профілях нахил задає цей коефіцієнт. В інших його визначає відстань між частотами початку й кінця. Наявність обох полів не означає, що контролер використовує їх одночасно.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=over-frequency-droop-kof,over-frequency-droop-dbof#gen-pairs)

::: details Що перевірити · Over frequency Droop kOF

**Коли порівнювати результати?**

Для оцінки нахилу потрібні дві точки після початку реакції за однакових інших обмежень. На номінальній частоті зміна нахилу може бути непомітною.

:::

**Пов’язані налаштування** · [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode)

### Under frequency Droop kUF {#gen-under-frequency-droop-kuf}

Впливає на величину реакції при зниженні частоти.

- **Інші назви** · `kUF`

В одних профілях контролер використовує коефіцієнт, в інших — дві частотні точки. У першому випадку нуль може прибрати зміну потужності з частотою.

**Логіка роботи**

- **Як читати коефіцієнт.** Допустиме ціле значення від 0 до 100, крок 1. У режимі, який використовує коефіцієнт, один крок відповідає 1/60 базової потужності на 1 Гц відхилення від [`Under frequency Droop dbUF`](/settings/active_power_control#gen-under-frequency-droop-dbuf). При нулі цей нахил відсутній. Якщо профіль обчислює нахил за двома точками, перевірте натомість [`End frequency of underfrequency response`](/settings/active_power_control#gen-end-frequency-of-underfrequency-response).
- **Який напрямок.** Застосовується на нижній частотній ділянці [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode). Реакція на підвищення частоти має власний [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof).
- **Що може обмежити.** Спочатку перевірте [`Under frequency Droop dbUF`](/settings/active_power_control#gen-under-frequency-droop-dbuf) і спосіб побудови кривої за [`Rule`](/settings/rule#gen-rule). Збільшення запиту не створить додаткову енергію від панелей або батареї.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=under-frequency-droop-kuf,under-frequency-droop-dbuf#gen-pairs)

::: details Що перевірити · Under frequency Droop kUF

**Чи визначає коефіцієнт час повернення?**

Він стосується залежності потужності від частоти. Час реакції та час повторного підключення мають інше призначення.

:::

**Пов’язані налаштування** · [`End frequency of underfrequency response`](/settings/active_power_control#gen-end-frequency-of-underfrequency-response)

### Over Frequency Load Shedding F-stop Enable {#gen-over-frequency-load-shedding-f-stop-enable}

Обирає застосування кінцевої частотної точки там, де це передбачено профілем.

Перевірте разом із верхнім порогом початку й кінцевою частотою. Не в усіх профілях перемикач має окремий підтверджений ефект.

**Логіка роботи**

- **Залежність від профілю.** У схемі з двома точками враховуються [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof) і [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding). В іншому варіанті контролер використовує [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof). Збережений стан перемикача сам по собі не показує, який варіант активний.

**Приклад.** Якщо потужність почала падати зі зростанням частоти, звірте початок і кінець частотної реакції. Якщо інвертор повністю від’єднався, окремо перевірте ступені частотного захисту.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=over-frequency-load-shedding-f-stop-enable,over-frequency-droop-dbof#gen-pairs)

::: details Що перевірити · Over Frequency Load Shedding F-stop Enable

**Що звіряти разом із перемикачем?**

Перевірте підтримку функції обраним Rule, початок зниження, кінцеву точку та факт роботи `Frequency-Active Power Mode`.

:::

### End frequency of overclocking and load shedding {#gen-end-frequency-of-overclocking-and-load-shedding}

Кінцева частота зниження потужності при надмірній частоті мережі.

За кроку 0,01 Гц перша допустима кінцева точка лежить на 0,01 Гц вище [dbOF](#gen-over-frequency-droop-dbof). Перевірте вимоги вибраного профілю.

У режимі з двома точками інтервал від початку до завершення визначає нахил. Ця межа стосується кривої. Поріг аварійного відключення задається окремо.

**Логіка роботи**

- **Межі.** Кінцева частота має бути строго вищою за [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof). У відповідній двоточковій характеристиці на кінці потужність може знизитися до нуля без спрацювання частотного захисту.
- **Як відрізнити.** Коли віддача впала до нуля, перевірте, чи зберігається підключення. Після захисного відключення додатково діє [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=end-frequency-of-overclocking-and-load-shedding,grid-frequency#gen-pairs)

::: details Що перевірити · End frequency of overclocking and load shedding

**Чи ця частота дорівнює порогу захисту?**

Для зниження потужності та відключення існують окремі умови. Щоб оцінити причину відключення, подивіться ще й ступінь Grid Freq Limit High і його час.

:::

**Пов’язані налаштування** · [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode) · [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof) · [`Frequency-Watt · Open Loop Response Time`](/settings/active_power_control#gen-frequency-watt-open-loop-response-time)

### End frequency of underfrequency response {#gen-end-frequency-of-underfrequency-response}

Кінцева точка реакції на знижену частоту.

За кроку 0,01 Гц кінцева точка може збігтися з [dbUF](#gen-under-frequency-droop-dbuf). Тоді між ними не залишається ділянки для плавної зміни потужності.

Для спадної ділянки кінцева частота має бути меншою за початкову. За однакових частот не залишається інтервалу для плавної зміни.

**Логіка роботи**

- **Коли рівність нічого не дає.** У звичайному розрахунку за двома точками при рівності з [`Under frequency Droop dbUF`](/settings/active_power_control#gen-under-frequency-droop-dbuf) контролер не обчислює нахил із нульового проміжку. В іншому профілі може застосовуватися окрема формула чи [`Under frequency Droop kUF`](/settings/active_power_control#gen-under-frequency-droop-kuf).

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=end-frequency-of-underfrequency-response,under-frequency-droop-dbuf#gen-pairs)

::: details Що перевірити · End frequency of underfrequency response

**Чи відповідає ця точка відновленню після аварії?**

Кінцева точка робочої характеристики не визначає дозвіл на повторне підключення. Для повернення потрібні допустимі напруга й частота та завершена витримка.

:::

**Пов’язані налаштування** · [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode)

### Volt-Watt · Open Loop Response Time {#gen-volt-watt-open-loop-response-time}

Може згладжувати зміну активної потужності. Більше згладжування зменшує реакцію на короткий стрибок.

- **Інші назви** · `Open Loop Response Time`

У сімействі EU / International цей параметр не згладжує криву V3/V4. В альтернативній схемі V1/V2 вага нової цілі за один перерахунок становить `5 / (5 + N)`, де N — ціле значення 0–65 535. При N = 0 береться вся нова ціль, при N = 5 — половина зміни. Відповідність N секундам не встановлена.

**Логіка роботи**

- **Як працює згладжування.** Для сімейства з [`Volt-Watt V1`](/settings/active_power_control#gen-volt-watt-v1) та [`Volt-Watt V2`](/settings/active_power_control#gen-volt-watt-v2) значення від 0 до 65 535 з кроком 1 визначає частку нового завдання. При 0 вона становить 100%, при 5 — 50%, при 20 — 20%. Для звичайної європейської кривої V3/V4 дія цього параметра не підтверджена.
- **Коли впливає.** У сумісному профілі змінює темп наближення до розрахованої потужності [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode). Положення точок [`Volt-Watt V1`](/settings/active_power_control#gen-volt-watt-v1) та [`Volt-Watt V2`](/settings/active_power_control#gen-volt-watt-v2) при цьому залишається попереднім.
- **Чому немає зміни.** Частина профілів обходиться власним розрахунком. Якщо напруга поза похилою ділянкою і ціль не змінилася, оцінювати швидкість реакції за цим випадком не варто.
- **Як читати час.** Підпис із секундами не дає універсального часу реагування. У сумісній конфігурації що більше значення, то менша частка нового завдання враховується за один перерахунок. Спочатку перевірте [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=volt-watt-open-loop-response-time,volt-watt-v1#gen-pairs)

::: details Що перевірити · Volt-Watt · Open Loop Response Time

**Чому обмеження потужності видно із запізненням?**

Оцініть, коли напруга перетнула V1 і як довго перебувала на характеристиці. Окремо перевірте частоту оновлення графіка.

:::

**Пов’язані налаштування** · [`Volt-Watt P2`](/settings/active_power_control#gen-volt-watt-p2)

### Frequency-Watt · Open Loop Response Time {#gen-frequency-watt-open-loop-response-time}

У частині профілів задає затримку до частотного обмеження. В іншій конфігурації може згладжувати реакцію.

- **Інші назви** · `Open Loop Response Time`

Впливає на реакцію при підвищенні частоти. Це окрема затримка регулювання, а не час відключення за частотним захистом.

**Логіка роботи**

- **Допустима величина.** Від 0 до 1 000 з кроком 1. Для частотної реакції важливо відрізняти витримку перед початком від поступового згладжування після розрахунку. Їх не слід додавати як два послідовні таймери.
- **Приклад для значення 20.** У варіанті з витримкою умова виконується після перевищення 20, тобто на 21-му зарахованому кроці. За кроку 1 мс це близько 21 мс. У варіанті зі згладжуванням частка нового результату дорівнює 5 ÷ (5 + 20) = 20%. Який варіант діє, визначає [`Rule`](/settings/rule#gen-rule) разом із сімейством мережевих правил.
- **Відмінність між профілями.** Один профіль чекає певний час до початку реакції, інший поступово згладжує зміну. Перевірте [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode) та [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof).
- **Якщо є відключення.** Порівняйте подію з [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) і часом його ступеня. Затримка регулювання не задає затримку повторного підключення [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Виняток при нулі.** У профілі зі згладжуванням нуль дає нове завдання без змішування зі старим. У профілі з відліком усе одно потрібен перший крок перевірки. Після зміни [`Rule`](/settings/rule#gen-rule) або [`Grid Frequency`](/settings/eps_frequency_set#gen-grid-frequency) звірте це поле знову.

[Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=frequency-watt-open-loop-response-time,grid-frequency#gen-pairs)

::: details Що перевірити · Frequency-Watt · Open Loop Response Time

**Чи змінює цей час поріг частоти?**

Параметр впливає на відгук активної потужності. Початок реакції й окремі ступені частотного відключення перевіряють за їхніми полями.

:::

**Пов’язані налаштування** · [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof) · [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding)

### Overfrequency Load Reduction {#gen-over-frequency-load-reduction}

Дозволяє зменшувати активну потужність у відповідь на підвищення частоти.

Початок реакції, її нахил і кінцеву точку визначає мережевий профіль. Це регулювання під час роботи. Відключення за надмірною частотою має окремі межі та час. Не плутайте з побутовим обмеженням імпорту [`Grid Peak Shaving`](/settings/grid_peak_shaving#guide-peak).

**Логіка роботи**

- **Що перевірити спочатку.** [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof) визначає початок, [`Frequency-Watt · Open Loop Response Time`](/settings/active_power_control#gen-frequency-watt-open-loop-response-time) впливає на темп реакції. Спосіб визначення нахилу через [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof) або кінцеву точку залежить від [`Rule`](/settings/rule#gen-rule).
- **Відмінність від Peak.** Зменшення генерації за частотою можливе навіть за малого споживання будинку. [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) реагує на імпорт і стан запасу батареї, а не на цей частотний поріг.

[Зв’язки з іншими налаштуваннями (7)](/settings/gen_working_modes?pair=over-frequency-load-reduction,micro-grid#gen-pairs)

::: details Що перевірити · Overfrequency Load Reduction

**Чому потужність впала при незмінній напрузі?**

Зіставте падіння генерації з частотою. Якщо вона зросла, реакція на частоту може обмежити P навіть без спрацювання Volt-Watt.

:::

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

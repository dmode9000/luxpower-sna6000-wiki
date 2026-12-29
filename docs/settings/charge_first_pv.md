---
only: [GEN]
outline: [2, 3]
---

# Charge First (PV) (Пріоритет заряду від сонячних панелей)

## Призначення

Пріоритетне заряджання акумулятора від сонячних панелей. Залишок сонячної енергії доступний споживачам. На дисплеї відкрийте **Charge → Charge first (PV)**.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [PV Charge Priority](/settings/charge_first_pv#guide-pv-priority)

[`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) · [`Charge First Power`](/settings/charge_first_pv#gen-charge-first-power) · [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1) · [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) · [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3)

## Логіка роботи

### PV Charge Priority · спочатку батарея {#guide-pv-priority}

Сонячна енергія спочатку йде на заряд, потім на споживачів та експорт.

Увімкніть режим та задайте вікно, потужність і кінцевий SOC або напругу. За слабкого сонця будинок може добирати потужність із мережі, поки панелі заряджають АКБ.

Цей запит може діяти одночасно з [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge). Коли заряд від мережі закінчився на 60%, PV може продовжувати до своєї цілі, наприклад 70%.

> [!NOTE]
> Навіть якщо потужність пріоритетного заряду дорівнює нулю, активний запит може блокувати примусовий розряд. Для скасування запиту перевірте сам перемикач і розклад.

#### Чому при сонці зростає імпорт

Панелі дають 4 кВт, будинку потрібно 3 кВт, а `Charge First Power` встановлено на 2 кВт. Якщо батарея приймає 2 кВт, на будинок залишається 2 кВт сонячної потужності. Відсутній 1 кВт надходить з мережі, хоча `AC Charge` вимкнено. Це імпорт на навантаження, а не заряд від мережі.

Коли SOC досягає [`Stop Charge First SOC`](/settings/stop_charge_first_soc#gen-stop-charge-first-soc), пріоритет припиняється. При поверненні з 70% до 69% умова за SOC знову виконується, але після активного заряду можлива пауза перед повторним запитом. Тепер за тих самих умов будинок може отримати всі 3 кВт від PV, а залишок 1 кВт усе ще може заряджати батарею. При керуванні напругою для повернення пріоритету після зупинки зазвичай потрібне падіння на [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage).

#### Пріоритет без звичайного вікна

Після сильного падіння заряду окрема умова від On-Grid Cut-Off може запросити пріоритет PV навіть при вимкненому Charge First. Якщо сонце одночасно покриває весь будинок і заряджає батарею, це може бути й звичайний розподіл надлишку. Перевірте, як змінювався імпорт.

**Див. також** · [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [Спільна робота режимів](/settings/gen_working_modes#guide-examples) · [Self Consumption](/settings/self_consumption#guide-self) · [Charge Last](/settings/self_consumption#guide-charge-last)

**Пороги завершення** · [`Stop Charge First SOC`](/settings/stop_charge_first_soc#gen-stop-charge-first-soc) · [`Stop Charge First Volt`](/settings/stop_charge_first_volt#gen-stop-charge-first-volt). В оригінальному меню вікі ці статті згруповано під `AC First`. Для GEN перейдіть до розділів за посиланнями вище.

## Налаштування

### Charge First (PV) {#gen-charge-first-pv}

У дозволений час спрямовує сонячну енергію насамперед у батарею.

- **Меню GEN** · `Working Mode Setting → PV Charge Priority Mode → Charge First Enable`
- **Display (LCD)** · `Charge → Charge first (PV)`
- **Інші назви** · `PV Charge Priority` · `Charge First Enable`

Якщо PV дає 3 кВт, а будинок бере 2 кВт, заряд може використати всі 3 кВт і будинок добере приблизно 2 кВт із мережі. Одночасний `AC Charge` теж можливий.

**Логіка роботи**

- **Якщо панель відхилила потужність.** Навіть після помилки в [`Charge First Power`](/settings/charge_first_pv#gen-charge-first-power) або цілі вже могли змінитися дозвіл режиму і час у [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1), [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) та [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3). Звірте всі три інтервали. За ввімкненого [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) додатково перевірте чинний запис дня.
- **Що має перевагу.** Активний резерв [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) може зняти сонячний пріоритет. [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) може заряджати паралельно. Поки є запит Charge First, примусовий розряд відкладається.
- **Коли ціль досягнуто.** Перевірте [`Stop Charge First SOC`](/settings/stop_charge_first_soc#gen-stop-charge-first-soc) або [`Stop Charge First Volt`](/settings/stop_charge_first_volt#gen-stop-charge-first-volt). Звичайний надлишок від панелей усе ще може піти в батарею, якщо немає іншого пріоритету.
- **Тижневий графік.** За активного тижневого інтервалу відкрийте [`Weekly Charge First (PV)`](/settings/weekly_schedule#gen-weekly-charge-first). Потужність та обидві цілі зберігаються окремо для кожного з двох вікон дня.
- **Чому запуск затримується.** При цілі 70% і поверненні до 69% умова SOC знову виконується. Для напруги треба окремо врахувати `Delta Voltage`. Після зупинки вже активного режиму можлива пауза перед наступною перевіркою. Час у секундах не підтверджено.
- **Виняток при низькому заряді.** Умова низького заряду від [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) або [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt) може створити пріоритет поза розкладом. Саме по собі заряджання надлишком ще не доводить, що ця умова спрацювала.

**Приклад.** Заряд від мережі задано до 60%, сонячний пріоритет до 70%. На 60% перший запит завершується. Батарея може продовжити заряджатися від PV до 70%.

**Разом із [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable)** · Пріоритет заряджання від PV

Коли запит Charge First активний, примусовий розряд чекає. Навіть ліміт сонячного пріоритету 0 кВт не завжди прибирає сам запит.

**Разом із [`Charge Last`](/settings/self_consumption#gen-charge-last)** · Різна черговість використання PV

При активному Charge First сонце насамперед заряджає батарею. За звичайного [`Charge Last`](/settings/self_consumption#guide-charge-last) і дозволеного продажу спочатку живиться будинок, далі йде експорт, а залишок отримує батарея.

**Разом із [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc)** · Як впливають пороги

При 30% у перевіреному сценарії окрема умова пріоритету PV спрацьовує на 20%. З [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) 5 вона знімається на 25%. Це інша подія, ніж повернення звичайного розряду на 35%. Це додатковий запит навіть при вимкненому звичайному пріоритеті.

**Разом із [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt)** · Як впливають пороги

Якщо мережевий поріг 49 В, сонячний пріоритет при низькій напрузі може виникнути на 46 В і знятися на 47 В. Це окремі фіксовані відступи від мережевої межі. Це додатковий запит навіть при вимкненому звичайному пріоритеті.

[Зв’язки з іншими налаштуваннями (18)](/settings/gen_working_modes?pair=charge-first-pv,ac-charge-enable#gen-pairs)

::: details Що перевірити · Charge First (PV)

**Чому PV раптом заряджає батарею поза годинами пріоритету?**

Спершу перевірте, чи залишився звичайний надлишок. Якщо будинок бере енергію з мережі, перевірте також окрему умову низького заряду від On-Grid Cut-Off.

**SOC уже вище цілі, а заряд іде**

Перевірте джерело енергії. Після завершення пріоритету надлишок панелей може заряджати батарею у [`Self Consumption`](/settings/self_consumption#guide-self). `AC Charge` також може мати вищу власну ціль.

:::

[Два режими в одні й ті самі години](/settings/charge_first_pv#gen-example-charge-first-pv-17) · [Розібрати заряд поза графіком за кроками](/settings/gen_working_modes#guide-recovery)

**Пов’язані налаштування** · [`Charge First Power`](/settings/charge_first_pv#gen-charge-first-power) · [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1) · [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) · [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3) · [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) · [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule)

### Charge First Power {#gen-charge-first-power}

Обмежує потужність пріоритетного заряду від сонця. Крок 0,1 кВт.

- **Меню GEN** · `Working Mode Setting → PV Charge Priority Mode → Charge First Power`
- **Display (LCD)** · `Charge → Charge first power (kW)`
- **Інші назви** · `Charge First Power 1` · `PV Charge Priority Power`

**Діапазон значень та умови.** Крок 0,1 кВт. Верхня межа залежить від моделі й конфігурації. Для GEN 8K у штатному варіанті вона становить 8,0 кВт. У тижневому графіку перевірте також потужність вибраного інтервалу.

Нульове значення може залишити запит активним і блокувати [`Forced Discharge`](/settings/forced_discharge_enable#guide-forced). Щоб вимкнути пріоритет, перевірте сам перемикач і розклад. Звичайний надлишок PV у `Self Consumption` обробляється окремо.

**Логіка роботи**

- **Чим обмежено.** Потужність береться з поточного тижневого вікна або із загального налаштування. Реальний заряд залежить від потужності панелей і доступного струму [`Charge Current Limit`](/settings/charge_current_limit_adc#gen-charge-current-limit).

**Приклад.** Панелі дають 4 кВт, пріоритетний заряд обмежено до 2 кВт. Якщо батарея може прийняти лише 1 кВт, пріоритет не примусить її взяти ще 1 кВт. Залишок доступний іншим споживачам з урахуванням обмежень експорту.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=charge-first-power,charge-first-pv#gen-pairs)

::: details Що перевірити · Charge First Power

**Чому заряд більший за налаштовану потужність пріоритету?**

Порівняйте складові. Наприклад, 1 кВт від PV і 2 кВт від AC дають приблизно 3 кВт до втрат, якщо батарея дозволяє стільки прийняти.

**SOC уже вище цілі, а заряд іде**

Перевірте джерело енергії. Після завершення пріоритету надлишок панелей може заряджати батарею у `Self Consumption`. `AC Charge` також може мати вищу власну ціль.

:::

[Два режими в одні й ті самі години](/settings/charge_first_pv#gen-example-charge-first-pv-17)

**Пов’язані налаштування** · [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) · [`Stop Charge First SOC`](/settings/stop_charge_first_soc#gen-stop-charge-first-soc) · [`Stop Charge First Volt`](/settings/stop_charge_first_volt#gen-stop-charge-first-volt)

### Charge First T1 {#gen-charge-first-t1}

Це перше добове вікно, що дозволяє пріоритет сонячного заряду. Початкова хвилина входить до вікна, кінцева — ні.

- **Меню GEN** · `Working Mode Setting → PV Charge Priority Mode → Charge First T1`
- **Display (LCD)** · `Charge → Charge first (PV) → Time 1`
- **Інші назви** · `PV Charge Priority T1` · `Charge First Time 1` · `Time 1` · `Charge First Period 1`

**Для T1, T2 і T3.** Час від 00:00 до 23:59, крок 1 хв. Якщо час початку та завершення однаковий, це вікно вимкнене.

Після кінця вікна звичайний надлишок сонця все ще може заряджати батарею. Якщо діє [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule), перевірте сьогоднішні інтервали.

**Логіка роботи**

- **Що потрібно.** Увімкнений [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv), відповідний час і потреба в заряді за [`Stop Charge First SOC`](/settings/stop_charge_first_soc#gen-stop-charge-first-soc) або [`Stop Charge First Volt`](/settings/stop_charge_first_volt#gen-stop-charge-first-volt).
- **Які значення спільні.** У звичайному добовому графіку T1, T2 й T3 задають час для одного набору параметрів режиму. Окрему потужність і ціль на кожний інтервал можна перевірити у [`Weekly Charge First (PV)`](/settings/weekly_schedule#gen-weekly-charge-first).
- **Якщо ввімкнено план за днями.** Для цього режиму діє [`Weekly Charge First (PV)`](/settings/weekly_schedule#gen-weekly-charge-first). За відсутності відповідного вікна перевірте додатковий дозвіл [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule).

**Приклад.** T1 триває до 12:00, цілі досягнуто об 11:10. Пріоритет заряду завершується достроково. Якщо будинок уже забезпечено, звичайний надлишок PV усе ще може йти в батарею.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=charge-first-t1,charge-first-pv#gen-pairs)

::: details Що перевірити · Charge First T1

**Чому після початку T1 немає заряду від сонця?**

При 1 кВт доступного сонця пріоритет на 3 кВт не додасть 2 кВт із мережі автоматично. Перевірте доступну генерацію, ціль і дію резерву Peak.

:::

[Чому одна хвилина змінює результат](/settings/ac_charge_t1_t2_t3#gen-example-time-1) · [Зіставити добові, тижневі та півгодинні інтервали](/settings/weekly_schedule#guide-schedules)

**Пов’язані налаштування** · [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) · [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3) · [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule)

### Charge First T2 {#gen-charge-first-t2}

Це друге добове вікно, що дозволяє пріоритет сонячного заряду. Інтервал 22:00–06:00 переходить через північ.

- **Меню GEN** · `Working Mode Setting → PV Charge Priority Mode → Charge First T2`
- **Display (LCD)** · `Charge → Charge first (PV) → Time 2`
- **Інші назви** · `PV Charge Priority T2` · `Charge First Time 2` · `Time 2` · `Charge First Period 2`

[Час і крок для всіх трьох вікон](#gen-charge-first-t1). Щоб вимкнути тільки T2, задайте для нього однакові години та хвилини початку й завершення.

**Логіка роботи**

- **Якщо є ще AC Charge.** Перекриття з [`AC Charge T2`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t2) дозволяє два запити заряду. Кожен має власну ціль, а допустимий сумарний струм залежить від батареї.
- **Що перериває пріоритет.** За активного резерву [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) звичайний пріоритет PV може бути заблокований. Після виходу з резерву раніше відкрите T2 може ще діяти.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=charge-first-t2,charge-first-pv#gen-pairs)

::: details Що перевірити · Charge First T2

**Чи збільшується потужність у перетині T1 і T2?**

Якщо обидва вікна активні о 12:30, вони дозволяють один і той самий пріоритет. Загальна ціль та гранична потужність залишаються одними.

:::

[Чому одна хвилина змінює результат](/settings/ac_charge_t1_t2_t3#gen-example-time-1) · [Зіставити добові, тижневі та півгодинні інтервали](/settings/weekly_schedule#guide-schedules)

**Пов’язані налаштування** · [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1) · [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3) · [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) · [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule)

### Charge First T3 {#gen-charge-first-t3}

Це третє добове вікно, що дозволяє пріоритет сонячного заряду. Однаковий початок і кінець вимикають цей інтервал.

- **Меню GEN** · `Working Mode Setting → PV Charge Priority Mode → Charge First T3`
- **Display (LCD)** · `Charge → Charge first (PV) → Time 3`
- **Інші назви** · `PV Charge Priority T3` · `Charge First Time 3` · `Time 3` · `Charge First Period 3`

[Спільні умови T1–T3](#gen-charge-first-t1). Для окремої потужності на цей період дивіться [Weekly Charge First (PV)](/settings/weekly_schedule#gen-weekly-charge-first).

**Логіка роботи**

- **Що може залишитися після T3.** Перевірте [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule) та інші добові вікна. Якщо більше немає дозволу на пріоритет PV, звичайний розподіл надлишку залежить від [`Charge Last`](/settings/self_consumption#gen-charge-last) та доступного експорту.
- **Виняток.** Нульова [`Charge First Power`](/settings/charge_first_pv#gen-charge-first-power) не рівнозначна вимкненню T3. Запит може залишатися й відкладати примусовий розряд.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=charge-first-t3,charge-first-pv#gen-pairs)

::: details Що перевірити · Charge First T3

**Чому батарея заряджається після кінця T3?**

Коли будинок уже забезпечений сонцем, звичайний надлишок PV може надходити в АКБ. Окремо оцініть умову відновлення після низького заряду.

:::

[Чому одна хвилина змінює результат](/settings/ac_charge_t1_t2_t3#gen-example-time-1) · [Зіставити добові, тижневі та півгодинні інтервали](/settings/weekly_schedule#guide-schedules)

**Пов’язані налаштування** · [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1) · [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) · [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) · [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule)

## Приклади роботи · GEN

### Два режими в одні й ті самі години {#gen-example-charge-first-pv-17}

Активні `Charge First (PV)` до 70% та `Forced Discharge` до 30%. `Charge Last` увімкнено. `AC Charge`, Backup і резерв Peak не задіяні.

| Ситуація | Що робить GEN | Як це пояснити |
| --- | --- | --- |
| SOC 65% | Є пріоритет PV | Він відкладає примусовий розряд навіть при Charge First Power 0 кВт. |
| SOC 70% | Можливий запит розряду | Пріоритет заряду припинився. Часове вікно PV ще може стримувати Charge Last. |
| Вікно PV закрилось | Можливі обидва дозволи | Forced Discharge керує батареєю. Charge Last стосується надлишку сонця. |

Для експорту лише від панелей перевірте [`Export PV Only`](/settings/forced_discharge_enable#gen-export-pv-only) та загальний дозвіл [`Grid Sell Back`](/settings/export_to_grid#gen-grid-sell-back). За забороненого експорту результат не можна оцінювати лише за станом перемикачів.

### Матеріали виробника {#gen-reference}

- [Заряд, розряд і генератор · PDF, с. 42](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=42)
- [Пріоритет заряду від PV · PDF, с. 37](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=37)
- [Приклад екрана · PDF, с. 42](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=42)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

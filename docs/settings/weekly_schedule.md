---
only: [GEN]
outline: [2, 3]
---

# Weekly Schedule / Half-hour Schedule (Щоденні, півгодинні та тижневі розклади)

## Призначення

Звірте годинник інвертора та день тижня. У таблицях нижче наведені послідовність вибору розкладу й доступні режими. Активний проміжок часу не гарантує заряду або розряду.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Розклади](/settings/weekly_schedule#guide-schedules)

[`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) · [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule) · [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge) · [`Weekly Charge First (PV)`](/settings/weekly_schedule#gen-weekly-charge-first) · [`Weekly Forced Discharge`](/settings/weekly_schedule#gen-weekly-forced-discharge) · [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving)

## Логіка роботи

### Як інвертор вибирає розклад {#guide-schedules}

Тижневий графік замінює щоденний. Півгодинний додає час для вибраної дії. Для кожної дії потрібно ввімкнути відповідний режим.

#### Пріоритети розкладів

Години задають дозвіл звичайного режиму. Наприклад, якщо після низького заряду з’явився [окремий запит відновлення](/settings/gen_working_modes#guide-recovery), час його появи може не збігатися з жодним зі звичайних вікон.

Спочатку GEN вибирає основний графік. Потім перевіряє, чи додано ще пів години для потрібного режиму. Якщо одночасно дозволено кілька дій, результат залежить від [пріоритетів самих режимів](/settings/gen_working_modes#guide-priorities).

| Розклад | Коли діє | Звідки беруться потужність і пороги |
| --- | --- | --- |
| [Weekly Schedule](/settings/weekly_schedule#gen-weekly-schedule) (Тижневий) | Має перевагу над щоденним, коли ввімкнений. Порожній день не повертає щоденний графік. | Із чинного інтервалу цього дня. Якщо два вікна одного режиму збігаються, перше має перевагу. Для AC Charge поріг запуску залишається загальним. |
| [Daily Schedule](/settings/gen_lb_eu#group-daily) (Щоденний) | Основний графік, коли Weekly Schedule вимкнено. Повторюється щодня. | Спільні для трьох вікон одного режиму. У Grid Peak Shaving кожне з двох вікон має власну потужність і поріг. |
| [Half-hour Schedule](/settings/weekly_schedule#gen-half-hour-schedule) (Півгодинний) | Доповнює будь-який основний графік. На кожні 30 хвилин можна додати одну дію. Порожній проміжок нічого не скасовує. | Власних лімітів немає. У межах тижневого вікна того самого режиму діють його умови. Поза ним діють загальні налаштування режиму. |

#### Доступні режими для кожного розкладу

Число в таблиці показує, скільки інтервалів можна задати **для одного режиму за добу**. Натисніть назву режиму, щоб відкрити його умови.

| Режим | Щоденний | Тижневий | Півгодинний |
| --- | --- | --- | --- |
| [AC Charge](/settings/ac_charge_enable#guide-ac-charge) | До 3 | До 2 | Так |
| [PV Charge Priority](/settings/charge_first_pv#guide-pv-priority) | До 3 | До 2 | Так |
| [Forced Discharge (Export PV Only)](/settings/forced_discharge_enable#guide-forced) | До 3 | До 2 | Так |
| [Grid Peak Shaving](/settings/grid_peak_shaving#guide-peak) | До 2 | До 2 | Ні |

Усього є 48 півгодинних проміжків, спільних для трьох дій. Наприклад, з 05:00 до 05:30 можна додати [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge) або [`PV Charge Priority`](/settings/charge_first_pv#guide-pv-priority). Якщо одну дію вже дозволяє основний графік, іншу можна додати на ці пів години.

**Export PV Only** використовує години [`Forced Discharge`](/settings/forced_discharge_enable#guide-forced) і може діяти, навіть якщо примусовий розряд батареї вимкнено. **Backup Mode** і **Quick Charge** мають власні умови запуску. **Charge Last** змінює порядок використання сонячної енергії. **Self Consumption** діє, коли немає інших активних пріоритетів. Backup, [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge), [`Charge Last`](/settings/self_consumption#guide-charge-last) і [`Self Consumption`](/settings/self_consumption#guide-self) не мають власних вікон у цих таблицях.

Години [автозапуску генератора](/settings/gen_port_function#guide-generator) та [Dark Start](/settings/dark_start#guide-dark-start) належать до окремих функцій порту GEN.

#### Якщо потрібен тільки нічний заряд від мережі

Для звичайного щоденного графіка ввімкніть **AC Charge Enable**, виберіть **AC Charge Based On → Time** та задайте **AC Charge T1** від 00:00 до 07:00. Для невикористаних T2 і T3 встановіть однаковий початок і кінець. Перевірте **AC Charge Power** і ціль **Stop AC Charge SOC** або **Stop AC Charge Volt**.

Якщо опівночі батарея має 55%, а ціль становить 80%, розклад дозволяє почати заряд. Якщо батарея вже має 80%, додаткового заряду за графіком не буде. Якщо вона досягне цілі о 05:00, інвертор припинить звичайний заряд раніше. Якщо о 07:00 ще тільки 72%, це вікно все одно закриється.

> [!NOTE]
> **Перевірте, який графік зараз діє.** Якщо діє `Weekly Schedule`, зміна звичайного T1 не замінить вікно конкретного дня. Додаткові розклади доступні не в кожному інтерфейсі GEN. Якщо бачите лише Time 1, Time 2 і Time 3, це добові інтервали.

#### Який перемикач потрібен для кожного режиму

Вимога однакова для всіх підтримуваних розкладів. Якщо вибрано [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) → SOC / Voltage, звичайний заряд визначають пороги без перевірки годин. Для прив’язки до часу використовуйте Time або Time + SOC / Voltage.

Кожен режим вмикається окремо. Для звичайного нічного запиту потрібні [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable), варіант Time, чинне вікно й недосягнута ціль. Інші режими можна залишити вимкненими. Час визначає, коли інвертор може виконати дію. Умови батареї та пріоритети визначають, чи виконає він її.

| Що потрібно | Що увімкнути | Коли дія закінчиться |
| --- | --- | --- |
| Заряд від мережі | [AC Charge Enable](/settings/ac_charge_enable#guide-ac-charge) | Коли досягнуто цілі або закінчився час, якщо вибрано режим із часом. |
| Спочатку заряджати батарею від сонця | [Charge First (PV)](/settings/charge_first_pv#guide-pv-priority) | Після досягнення цілі чи завершення вікна повертається звичайний розподіл сонячної енергії. |
| Примусовий розряд батареї | [Forced Discharge Enable](/settings/forced_discharge_enable#gen-forced-discharge-enable) | Коли досягнуто нижнього порога або закінчилося вікно. |
| Експорт лише сонячної енергії | [Export PV Only](/settings/forced_discharge_enable#gen-export-pv-only) | Використовує ті самі години. Якщо Forced Discharge Enable вимкнено, Export PV Only усе ще може діяти. Для віддачі в мережу потрібен Grid Sell Back. |
| Обмежити піки імпорту | [Grid Peak-Shaving](/settings/grid_peak_shaving#guide-peak) | Наприкінці вікна. Усередині нього підтримання резерву може завершитися раніше. |

#### Коли один графік накладається на інший

**Два вікна AC Charge.** На вівторок задано перше вікно 01:00–04:00 з ціллю 65% і друге 03:00–06:00 з ціллю 80%. О 03:30 діє ціль 65%. Навіть якщо батарея досягла її, друге вікно не підміняє перше достроково. О 04:00 чинною стає ціль 80%.

**Різні режими.** На вівторок задано `Forced Discharge` до 06:00, а на 05:00–05:30 додано `AC Charge`. Якщо обидва перемикачі ввімкнено й виник запит на заряд, він блокує примусовий розряд. Якщо заряд не потрібен, самого збігу годин недостатньо, щоб стверджувати, що батарея заряджається.

**Порожній день.** Якщо тижневий графік увімкнений, а для вівторка немає вікон, щоденний заряд 00:00–07:00 не повернеться. Додатковий півгодинний дозвіл все одно можливий.

#### Перевірте на прикладі вівторка

Добовий графік дозволяє заряд від 00:00 до 07:00 з потужністю до 4 кВт і ціллю 80%. На вівторок задано 01:00–04:00, до 3 кВт і 65%. Додатковий інтервал діє з 05:00 до 05:30.

<GenExample kind="schedules" />

У прикладі вибрано Time. Він показує дозвіл за годинником і чинну ціль. Фактичний заряд залежить також від SOC, лімітів струму та доступної потужності.

### Що спрацьовує на межі тижневого вікна {#guide-weekly-start}

Перший запуск у вікні й повернення після зупинки можуть мати різні умови. Після завершення заряду чи розряду до повторної перевірки можлива пауза. Її тривалість у секундах невідома.

Щоб порівняти режими, візьмемо момент, коли вікно вже відкрите, відповідний режим увімкнений, а запиту з попереднього циклу ще немає. У прикладі обидва способи керування батареєю узгоджені, AC Charge працює за часом. **T** означає значення саме цього вікна. Для перших трьох режимів це ціль завершення, для Grid Peak Shaving це поріг резерву.

| Режим | Коли з’являється перший запит за SOC | Коли з’являється перший запит за напругою |
| --- | --- | --- |
| AC Charge | SOC < T | Напруга ≤ T − 2,0 В |
| Charge First (PV) | SOC < T | Напруга ≤ T − 2,0 В |
| Forced Discharge | SOC ≥ T + 5 відсоткових пунктів | Напруга ≥ T + 2,0 В |
| Grid Peak Shaving | SOC ≤ T | Напруга ≤ T |

**Як читати таблицю.** Якщо ціль заряду 68%, на 67% можливий новий запит, а на 68% його вже немає. У вікні Peak із порогом 68% рівність достатня для запиту резерву. Якщо нижня ціль примусового розряду 68%, за різниці 5 пунктів потрібні щонайменше 73%. Це три різні ролі одного числа.

<GenExample kind="weekly-start" />

Таблиця і приклад показують перевірені умови за різниць 5 пунктів і 2,0 В. Для іншої конфігурації перевірте [Delta SOC та Delta Voltage](/settings/delta_soc_voltage#guide-delta). Щоб визначити продовження роботи, потрібен попередній стан. Не використовуйте межу першого запиту як поріг вимкнення. У **Time + SOC / Voltage** для AC Charge додатково діє загальний поріг запуску.

**Що змінюється за днями.** Перевірені обидва вікна кожного з семи днів для всіх чотирьох режимів. Якщо змінити тільки потужність активного вікна, режим може залишитися тим самим, а його ліміт зміниться. З вимкненим Weekly Schedule ці зміни тижневих значень не керують режимом. Час, ліміти BMS і [пріоритети режимів](/settings/gen_working_modes#guide-priorities) далі перевіряються окремо.

#### Як відрізнити збережений поріг від робочого

Однаковий час початку й завершення вимикає вікно. Значення, яке збереглося у вимкненому вікні, може бути відхилене при ввімкненні. Після зміни загальних порогів перевірте обидва вікна дня, їхні SOC, напругу та потужність. Виняткові значення з [AC Couple](/settings/ac_couple_start_stop#gen-ac-couple-end-soc) не можна переносити у тижневі цілі.

#### Як рахувати хвилини та перехід через північ

Приклади нижче стосуються графіків `AC Charge`, Charge First, `Forced Discharge` та Peak Shaving. Для автозапуску генератора й [`Dark Start`](/settings/dark_start#gen-dark-start) діють власні умови.

| Інтервал | Як його розуміє GEN |
| --- | --- |
| 00:00–07:00 | Початок входить у вікно, кінець ні. Остання активна хвилина — 06:59. |
| 00:00–00:00 | Однаковий час вимикає інтервал. Це стосується й інших однакових пар. |
| 00:00–23:59 | Спеціальний випадок повної доби, включно з останньою хвилиною. |
| 01:00–23:59 щодня | О 23:59 дозвіл уже знято. Спеціальний виняток діє лише від 00:00. |
| 22:00–07:00 щодня | Працює через північ. |
| 22:00–07:00 за днями тижня | Один такий інтервал не зберігається. Якщо завершити перший день о 23:59 і почати наступний о 00:00, хвилина 23:59 залишиться поза графіком. |

#### Чому не зберігається окремий день

Для кожного активного тижневого інтервалу перевіряються одразу і відсотки, і напруга. Перевірте обидва інтервали, навіть якщо помітили помилку лише в одному. Коли після перерви знову вмикаєте старе вікно, перевірте збережені там цілі.

| Режим | Як вибрати SOC | Як вибрати напругу |
| --- | --- | --- |
| AC Charge | Вище загального Start AC Charge SOC і не більше 100%. | 42–59 В. Щонайменше на 2 В вище Start AC Charge Volt. |
| Charge First (PV) | Від 0 до 100%. | Від 48 до 59 В. |
| Forced Discharge | Від 0 до 100%. | Від 40 до 56 В. |
| Grid Peak Shaving | Не нижче On-Grid Cut-Off SOC і не вище 100%. | 40–59 В і строго вище On-Grid Cut-Off Volt. |

Для перших трьох режимів верхня межа потужності зазвичай залежить від моделі — 7, 8 або 10 кВт. В окремих конфігураціях доступно менше. Для [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) у тижневому інтервалі межа поля імпорту становить 25,4 кВт. Фактичне обмеження вводу залежить від установки.

Перегляньте [поля окремих режимів тижневого графіка](/settings/gen_lb_eu#group-weekly) з прикладами для кожного з чотирьох режимів.

#### Що зміниться, якщо підняти поріг старту

Нехай загальна ціль 80%, а у вівторок 45%. Якщо пізніше підняти загальний старт з 30% до 50%, попередній графік може залишитися. За SOC 47% інвертор уже нижче старту і водночас вище цілі дня. У пороговому режимі перевірка запуску може спрацювати першою. Після зміни старту звірте цілі кожного дня.

#### Чому після 07:00 заряд іде далі

У режимі **SOC / Voltage** пороги можуть запустити заряд у будь-яку годину. У **Time + SOC / Voltage** мають одночасно діяти час і потреба в заряді. Навіть поза обома графіками перевірте [Backup](/settings/battery_backup_mode#guide-backup), [Quick Charge](/settings/battery_backup_mode#guide-quick), [Grid Peak Shaving](/settings/grid_peak_shaving#guide-peak) та [захисний заряд](/settings/batt_charge_control#guide-bms). Якщо є сонце, батарея може заряджатися від панелей.

#### Як перевірити межу між двома вікнами

Розгляньте останню хвилину першого інтервалу, саму межу і наступну хвилину. Коли перше вікно завершується о 04:00, а друге починається о 04:00, часової прогалини немає. Але ціль другого може бути нижче поточного SOC. Тоді заряд припиниться попри безперервний графік. Після низького SOC можливі й окремі запити поза цими годинами.

**Див. також** · [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [AC Charge](/settings/ac_charge_enable#guide-ac-charge) · [Пріоритети режимів](/settings/gen_working_modes#guide-priorities) · [Grid Peak Shaving](/settings/grid_peak_shaving#guide-peak) · [Спільна робота режимів](/settings/gen_working_modes#guide-examples) · [Автоматичні зміни](/settings/gen_working_modes#guide-changes)

## Налаштування

### Weekly Schedule {#gen-weekly-schedule}

Вибирає окремий графік для кожного дня тижня замість однакових годин на всі дні.

- **Інші назви** · `Weekly Time` · `Weekly Charge`

Для кожного режиму можна задати два інтервали на день. Якщо вони перекриваються, перший має перевагу. Час завершення має бути пізнішим за початок. Однакові години вимикають інтервал. Коли день порожній, звичайні добові вікна не повертаються. Пороги без прив’язки до часу й інші причини заряду залишаються чинними.

**Логіка роботи**

- **Коли старий запис діє, але знову не зберігається.** Після зміни загального порога інвертор не перераховує всі дні. Наприклад, якщо підняти [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) після створення вікна [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving), старий старт може ще діяти. При наступному збереженні перевірка врахує нову нижню межу. Звірте і SOC, і напругу в кожному ввімкненому вікні.
- **Чому змінився тільки ліміт.** Коли вікно дозволяє той самий режим, зміна потужності може залишити запит активним. Перевірте значення саме у [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge), [`Weekly Charge First (PV)`](/settings/weekly_schedule#gen-weekly-charge-first), [`Weekly Forced Discharge`](/settings/weekly_schedule#gen-weekly-forced-discharge) чи [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving).
- **Що замінюється.** Для `AC Charge`, Charge First, `Forced Discharge` і Peak вибраний тижневий запис задає години, потужність і ціль. [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) та [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) залишаються спільними.
- **Виняток.** [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule) може додати дозвіл поза вікнами дня. За порогового запуску `AC Charge` без Time навіть порожній день не забороняє заряд.
- **Параметри кожного дня.** Окремі сторінки для [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge), [`Weekly Charge First (PV)`](/settings/weekly_schedule#gen-weekly-charge-first), [`Weekly Forced Discharge`](/settings/weekly_schedule#gen-weekly-forced-discharge) та [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving) пояснюють, які значення перевіряються разом.

**Приклад.** У понеділок ціль 80%, у вівторок 60%. Якщо встановити загальний старт 65%, ціль вівторка вже нижча за нього. Перевірте обидва вікна кожного дня після зміни старту.

**Разом із [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule)** · Тиждень замінює години, пів години можуть їх додати

Якщо тижневого вікна в цей час немає, півгодинна дія може дати часовий дозвіл для `AC Charge`, Charge First або `Forced Discharge`. Тоді використовуються загальні значення режиму. Усередині тижневого вікна чинними залишаються його значення.

[Зв’язки з іншими налаштуваннями (22)](/settings/gen_working_modes?pair=weekly-schedule,half-hour-schedule#gen-pairs)

::: details Що перевірити · Weekly Schedule

**Які години перевіряти після опівночі?**

Відкрийте поточний день і перевірте обидва інтервали потрібного режиму. Порожній день сам не підставляє добовий графік. Півгодинний дозвіл перевіряється окремо.

**День не зберігається**

Перевірте початок і кінець кожної активної пари, потужність за моделлю та обидва поля батареї. Навіть за керування SOC некоректна напруга в іншому інтервалі може завадити збереженню дня.

:::

[Чому одна хвилина змінює результат](/settings/ac_charge_t1_t2_t3#gen-example-time-1) · [Які налаштування бере інвертор о 05:10](/settings/weekly_schedule#gen-example-weekly-schedule-19) · [Перевірити пару порогів](/settings/delta_soc_voltage?check=14#guide-limits)

**Пов’язані налаштування** · [`Time`](/settings/gen_device#gen-time) · [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) · [`AC Charge T1`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t1) · [`AC Charge T2`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t2) · [`AC Charge T3`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t3) · [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1) · [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) · [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3) · [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) · [`Forced Discharge T1`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t1) · [`Forced Discharge T2`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t2) · [`Forced Discharge T3`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t3) · [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable)

### Half-hour Schedule {#gen-half-hour-schedule}

Дозволяє додати пів години для `AC Charge`, Charge First або запланованого розряду.

Для кожної пів години вибирають одну дію або залишають час без доповнення. Потрібен дозвіл вибраного режиму. Порожній проміжок не скасовує добовий чи тижневий графік. [`Grid Peak Shaving`](/settings/grid_peak_shaving#guide-peak) має власні години. Для спільного інтервалу розряду й експорту достатньо ввімкнути [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable) або [`Export PV Only`](/settings/forced_discharge_enable#gen-export-pv-only) відповідно до потрібної дії.

**Логіка роботи**

- **Коли додані пів години нічого не змінять.** Якщо [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) працює тільки за SOC / Voltage, додатковий час не знизить потрібний поріг запуску. У Time + SOC / Voltage півгодини можуть забезпечити час, але запит має окремо пройти перевірку за [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) або [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt). Додаткове вікно не надає окремої потужності.
- **Звідки ліміти.** При збігу з тижневим вікном того самого режиму діють його ціль і потужність. Поза цим вікном беруться загальні значення режиму.
- **Якщо дії різні.** Дозвіл на заряд може накластися на вікно [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable). Коли є запит заряджання, він має перевагу. Якщо заряду не потрібно, сам збіг годин не визначає результат.
- **Як рахувати пів години.** 00:00–07:00 охоплює 14 півгодинних проміжків. Останній починається о 06:30. Проміжок із 07:00 вже додає час до 07:30. За активного [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge) його ціль і потужність зберігаються.

**Приклад.** У тижневому графіку `AC Charge` до 04:00 із ціллю 65%. Додатковий інтервал 05:00–05:30 використовує загальну ціль 80%, якщо немає іншого тижневого інтервалу `AC Charge`.

[Зв’язки з іншими налаштуваннями (17)](/settings/gen_working_modes?pair=half-hour-schedule,weekly-schedule#gen-pairs)

::: details Що перевірити · Half-hour Schedule

**Чи замінює окрема пів години ціль заряду?**

Ні. Коли вже діє тижневе вікно, у нього свої параметри. Поза ним додатковий час може використовувати загальну ціль і потужність.

:::

[Чому одна хвилина змінює результат](/settings/ac_charge_t1_t2_t3#gen-example-time-1) · [Які налаштування бере інвертор о 05:10](/settings/weekly_schedule#gen-example-weekly-schedule-19)

**Пов’язані налаштування** · [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) · [`Time`](/settings/gen_device#gen-time) · [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) · [`AC Charge T1`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t1) · [`AC Charge T2`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t2) · [`AC Charge T3`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t3) · [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1) · [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) · [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3) · [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) · [`Forced Discharge T1`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t1) · [`Forced Discharge T2`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t2) · [`Forced Discharge T3`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t3) · [`Export PV Only`](/settings/forced_discharge_enable#gen-export-pv-only)

### Weekly AC Charge {#gen-weekly-ac-charge}

Окремо на кожен день задає до двох інтервалів заряду від мережі, їхню потужність і ціль. Потрібен відповідний дозвіл заряду.

- **Інші назви** · `Weekly AC Charge T1` · `Weekly AC Charge T2`

**Діапазон значень та умови.** До 100% із кроком 1 відсотковий пункт. Напруга 42–59 В із кроком 0,1 В. Потужність задається з кроком 0,1 кВт.

Увімкніть `Weekly Schedule` та перевірте `AC Charge Enable`. У Time + SOC / Voltage інвертор використовує загальний поріг старту й ціль вибраного інтервалу. Коли обрано лише SOC / Voltage, розклад сам по собі не обмежує час запуску.

**Логіка роботи**

- **Коли два записи збігаються.** У перетині двох тижневих інтервалів AC діє перший. Потужності не додаються. Після закінчення першого перевірте ціль другого. Навіть якщо години не змінювали, поведінка може змінитися через [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on).
- **Перший запит у Time.** Для активного вікна [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) при SOC, рівному цілі, новий заряд не починається. За напругою у перевіреному прикладі з [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) 2 В та ціллю 52,4 В для першого запиту потрібно 50,4 В або менше.
- **Що перевіряється при збереженні.** Ціль SOC має бути вищою за [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc). Напруга має перевищувати [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) щонайменше на 2 В. Перевіряються обидві цілі, навіть коли робочий вибір лише один.
- **Коли ціль змінилася.** Після зміни загального старту звірте всі сім днів. У поточному вікні [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) також може використати тижневу ціль. Значення звичайного [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) цього не показує.
- **Як зберегти день.** Для [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) у кожного дня своя пара вікон. Час задають з точністю до хвилини. Однакові початок і кінець вимикають вікно. Помилка в другому інтервалі може завадити зберегти обидва.
- **Повторний запуск.** Перевірте [спосіб запуску AC Charge](/settings/ac_charge_based_on#gen-ac-charge-based-on). У варіанті з порогом Start він залишається спільним для тижневих вікон, навіть коли їхні цілі різні.
- **Повторна перевірка.** Чинне вікно дає верхню ціль. У пороговому режимі діють загальні [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) або [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt), а в Time за напругою повернення після зупинки залежить від [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage).

**Приклад.** Перший інтервал у вівторок з 00:00 до 05:00 має ціль 80%, другий з 04:00 до 06:00 має ціль 90%. О 04:30 діє 80%. О 05:00 діє вже 90%. Чи почнеться новий заряд, залежить від `AC Charge Based On`.

[Зв’язки з іншими налаштуваннями (15)](/settings/gen_working_modes?pair=weekly-ac-charge,battery-backup-mode#gen-pairs)

::: details Що перевірити · Weekly AC Charge

**Чому вівторок і понеділок стартують за однаковим SOC, але завершуються по-різному?**

У пороговому варіанті Start спільний. Кожен інтервал може мати власні Stop та потужність. У Time нижня умова запуску взагалі не потрібна.

:::

[Які налаштування бере інвертор о 05:10](/settings/weekly_schedule#gen-example-weekly-schedule-19) · [Перевірити пороги SOC](/settings/delta_soc_voltage?check=16#guide-limits) · [Перевірити пороги напруги](/settings/delta_soc_voltage?check=17#guide-limits) · [Пріоритети й перевірка розкладів](/settings/weekly_schedule#guide-schedules)

### Weekly Charge First (PV) {#gen-weekly-charge-first}

Для кожного дня визначає, коли сонячна енергія йде насамперед на заряд батареї.

- **Інші назви** · `Weekly PV Charge Priority` · `Weekly Charge First T1` · `Weekly Charge First T2`

**Діапазон значень та умови.** SOC 0–100%, напруга 48–59 В. Крок становить 1 відсотковий пункт, 0,1 В та 0,1 кВт для відповідних полів.

Окремо потрібен [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv). Обидва інтервали дня мають свої потужності та цілі. Коли батарея досягає цілі, зникає пріоритет. За наявності надлишку сонця звичайний заряд усе ще можливий.

**Логіка роботи**

- **Сонячний пріоритет.** Коли діє [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule), перший запит за SOC можливий нижче цілі вікна. За напругою при різниці 2 В і цілі 52,4 В поріг першого запиту становить 50,4 В. Реальний заряд залежить також від PV та [`Charge Current Limit`](/settings/charge_current_limit_adc#gen-charge-current-limit).
- **Який ліміт береться.** В активному інтервалі [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) перевірте його потужність. Зміна добового [`Charge First Power`](/settings/charge_first_pv#gen-charge-first-power) не підміняє значення в поточному дні.
- **Що може завадити.** Підтримання резерву [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) може заблокувати пріоритет PV. Інший активний запит [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge) може мати власну ціль і тривати далі.
- **Після досягнення цілі.** У межах вибраного дня порівнюйте поточний SOC із ціллю саме цього інтервалу. [Приклад повернення до 69%](/settings/charge_first_pv#gen-charge-first-pv) стосується цілі 70%.
- **Повторна перевірка.** За SOC достатньо опуститись нижче чинної цілі. За напругою при повторному дозволі від верхнього порога віднімають [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage).

**Приклад.** На суботу встановлено ціль 70% і потужність 2 кВт. Якщо до 70% батарею довів заряд від мережі, пріоритет сонця може завершитися ще до появи достатньої генерації.

[Зв’язки з іншими налаштуваннями (12)](/settings/gen_working_modes?pair=weekly-charge-first,charge-first-pv#gen-pairs)

::: details Що перевірити · Weekly Charge First (PV)

**Чи діє в середу недільна ціль 90%?**

Якщо активне вікно середи має ціль 65%, перевіряється саме вона. Коли SOC вже 70%, звичайний пріоритет цього інтервалу не потрібен, але надлишок PV усе ще може заряджати.

**Після зміни добового параметра нічого не змінилося**

Відкрийте поточний день. Поки тижневий інтервал активний, добова потужність і поріг можуть залишатися без впливу. Після закриття першого вікна перевірте друге.

:::

[Які налаштування бере інвертор о 05:10](/settings/weekly_schedule#gen-example-weekly-schedule-19) · [Пріоритети й перевірка розкладів](/settings/weekly_schedule#guide-schedules)

### Weekly Forced Discharge {#gen-weekly-forced-discharge}

У кожному дні задає два інтервали розряду з окремими потужністю та нижньою межею.

- **Інші назви** · `Weekly Forced Discharge T1` · `Weekly Forced Discharge T2`

**Діапазон значень та умови.** SOC 0–100%, напруга 40–56 В. Крок становить 1 відсотковий пункт, 0,1 В та 0,1 кВт для відповідних полів.

Перевірте `Forced Discharge Enable` і `Export PV Only`. У спільному часовому вікні вибір експорту лише сонячної енергії сам по собі не вимагає розряду батареї.

**Логіка роботи**

- **Коли з’явиться запит.** Для [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) при цілі 68% і [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) 5 пунктів перший запит можливий від 73%. При цілі 52,4 В і [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) 2 В потрібно від 54,4 В. Активний запит заряду має перевагу.
- **Що зупиняє розряд.** За керування SOC після досягнення тижневого порога для нового дозволу потрібне зростання на [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc). За керування напругою використовується [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage). Загальні межі батареї продовжують діяти.
- **Коли вікно залишається без розряду.** Якщо є пріоритетний запит заряду чи активний резерв [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving), перевірте їх завершення. Потім звірте [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable) і [`Export PV Only`](/settings/forced_discharge_enable#gen-export-pv-only).
- **Повторний запуск.** Для Stop 30% і [Delta SOC](/settings/delta_soc_voltage#gen-delta-soc) 5 пунктів потрібно щонайменше 35%. Якщо тим часом вікно закрилося, нового запиту від нього не буде.
- **Повторна перевірка.** Повторний дозвіл після зупинки потребує підйому від чинного Stop на [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) чи [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) залежно від способу контролю.

**Приклад.** На середу встановлено зупинку на 35%, `Delta SOC` становить 5 пунктів. Після зупинки на 35% повернення до 39% недостатньо. При 40% можливий повторний дозвіл, якщо інтервал ще відкритий.

[Зв’язки з іншими налаштуваннями (11)](/settings/gen_working_modes?pair=weekly-forced-discharge,delta-soc#gen-pairs)

::: details Що перевірити · Weekly Forced Discharge

**Як змінюється повторний дозвіл між днями?**

Після зупинки на 30% орієнтир із `Delta SOC` 5 становить 35%. За чинної цілі іншого дня 50% такий самий розрахунок дає 55%. Важливий також стан на вході в інтервал.

:::

[Які налаштування бере інвертор о 05:10](/settings/weekly_schedule#gen-example-weekly-schedule-19) · [Розрахувати поріг повернення](/settings/delta_soc_voltage#guide-delta)

### Weekly Grid Peak-Shaving {#gen-weekly-grid-peak-shaving}

Для кожного інтервалу задає ціль імпорту та поріг підтримання резерву батареї.

- **Інші назви** · `Weekly Peak Shaving T1` · `Weekly Peak Shaving T2`

**Діапазон значень та умови.** Потужність імпорту 0–25,4 кВт із кроком 0,1 кВт. SOC до 100% із кроком 1 пункт. Напруга 40–59 В із кроком 0,1 В. Виробник вказує для роботи Peak потужність понад 0,2 кВт. За кроку 0,1 кВт перше таке значення дорівнює 0,3 кВт.

Це обмеження загального відбору з мережі в точці обліку. Під час підтримання резерву інвертор може спрямувати вільну потужність на заряд. Якщо вікна наклалися, діють усі параметри першого.

**Логіка роботи**

- **На самому порозі.** У [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) рівність за SOC або напругою вже достатня для запиту резерву. За наявності цього запиту напрямок потоку визначається ще й навантаженням відносно поточної межі [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power).
- **Де можна поставити рівне значення.** У тижневому інтервалі SOC може дорівнювати [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc). Напруга має бути строго вищою за [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt). Для звичайного першого вікна [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) правило SOC суворіше.
- **Коли не буде підміни.** [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule) не додає інтервалів для цього режиму. Перевірте [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving), сьогоднішню дату й обидва записи дня.
- **Повторна перевірка.** Після входу в резерв перевіряють підйом на [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) чи [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) від чинної нижньої межі. Перший інтервал при перекритті має перевагу.

**Приклад.** [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) становить 25%. Тижневий поріг 25% проходить перевірку рівності. Якщо [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt) дорівнює 48,0 В, значення 48,0 В не пройде. Для цієї перевірки потрібно щонайменше 48,1 В.

[Зв’язки з іншими налаштуваннями (14)](/settings/gen_working_modes?pair=weekly-grid-peak-shaving,delta-soc#gen-pairs)

::: details Що перевірити · Weekly Grid Peak-Shaving

**Чи успадкує друге вікно потужність першого?**

Для кожного вікна звіряйте власні потужність і Start. За перекриття перевірте перше вікно. Попередній стан резерву може зберігатися і після зміни порога.

:::

[Як змінюється резерв при однаковому SOC](/settings/grid_peak_shaving#gen-example-grid-peak-shaving-15) · [Які налаштування бере інвертор о 05:10](/settings/weekly_schedule#gen-example-weekly-schedule-19) · [Перевірити пороги SOC](/settings/delta_soc_voltage?check=14#guide-limits) · [Перевірити пороги напруги](/settings/delta_soc_voltage?check=18#guide-limits) · [Розрахувати поріг повернення](/settings/delta_soc_voltage#guide-delta)

## Приклади роботи · GEN

### Які налаштування бере інвертор о 05:10 {#gen-example-weekly-schedule-19}

Для `AC Charge` вибрано Time. Щодня задано 00:00–07:00 до 80% з потужністю 3 кВт. У понеділок за тижнем є лише інтервал 01:00–04:00 до 65% з потужністю 2 кВт.

| Варіант | Часовий дозвіл | Чинна ціль |
| --- | --- | --- |
| Weekly Schedule вимкнено | Є час до 07:00 | Загальна ціль 80%, до 3 кВт. |
| Тижневий графік увімкнено | О 05:10 час уже вийшов | Добове вікно саме не повертається. |
| Додано пів години AC з 05:00 | О 05:10 час є | Активного тижневого запису вже немає. Застосовуються загальні 80% та 3 кВт. |
| Замість 05:10 зараз 02:00 | Активний понеділок | Застосовуються тижневі 65% і 2 кВт. |

Якщо `AC Charge Enable` вимкнено, саме цей звичайний графік заряд не запустить. У `Grid Peak-Shaving` додаткових півгодин немає. Не переносіть нічне вікно через північ одним тижневим записом.

### Матеріали виробника {#gen-reference}

- [Grid Peak-Shaving та AC Charge · PDF, с. 38](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=38)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

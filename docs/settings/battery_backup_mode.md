---
only: [GEN]
outline: [2, 3]
---

# Battery Backup Mode / Quick Charge (Резерв акумулятора та швидкий заряд)

## Призначення

Підтримання резерву акумулятора та разове швидке заряджання мають різні умови завершення. Обидва режими можуть впливати на звичайний розклад заряду.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Backup Mode](/settings/battery_backup_mode#guide-backup) · [Quick Charge](/settings/battery_backup_mode#guide-quick)

[`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) · [`Backup SOC`](/settings/battery_backup_mode#gen-backup-soc) · [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt) · [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time)

## Логіка роботи

### Backup Mode · резерв батареї {#guide-backup}

Тримайте запас енергії для випадку, коли зникне мережа.

За наявності мережі GEN може зарядити батарею до резервної цілі навіть поза розкладом або з вимкненим звичайним [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge). Параметр [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) впливає на потужність.

#### Що зміниться при ввімкненні

- Швидкий заряд `Quick Charge` та його таймер скинуться.
- За керування через SOC ціль [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) встановлюється на 100%. У режимі напруги Stop Voltage встановлюється на 57,6 В. Значення можна змінити після ввімкнення.
- Резерв Peak і [`Charge Last`](/settings/self_consumption#guide-charge-last) не діятимуть. Запит PV може залишитися.

> [!WARNING]
> 57,6 В — поведінка програми при активації. Перевірте допустиму напругу для своєї АКБ та вимоги BMS.

Backup підтримує енергетичний резерв. Дозвіл роботи виходу LOAD при зникненні мережі перевіряйте у налаштуваннях EPS окремо.

#### Чому знову з’явилося 100%

До ввімкнення стояло 80%. У момент переходу з OFF на ON інвертор встановив 100%. Після цього користувач задав нову ціль 85%. Повторне підтвердження вже активного режиму не повинно знову скидати ціль. Вимкнення й нове ввімкнення може повторити скидання.

`Backup SOC` та `Stop AC Charge SOC` використовують одну ціль. Для напруги аналогічно пов’язані `Backup Volt` і [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt).

#### Чому Backup не завжди заряджає до 100%

Припустімо, у звичайному графіку ціль 80%, у поточному тижневому інтервалі 90%, батарея має 85%. Коли діє саме цей інтервал, Backup може запросити заряд до 90%. Зміна спільної цілі `Backup SOC` і `Stop AC Charge SOC` не змінює окремо задані цілі кожного дня.

Якщо LuxCloud не дозволяє разом увімкнути `Battery Backup Mode` та [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable), для підтримання резерву не потрібно домагатися двох увімкнених перемикачів. Перевірте ціль Backup і доступну потужність мережі.

#### Що перевіряти наступної ночі

Збережена раніше ціль 60% могла змінитися при активації Backup. Перед оцінкою розкладу перечитайте `Stop AC Charge SOC` чи Volt і переконайтеся, що режим резерву більше не просить заряд. Для активного тижневого інтервалу перевірте також його власну ціль.

**Див. також** · [Розклади](/settings/weekly_schedule#guide-schedules) · [Резервний вихід EPS](/settings/power_backup#guide-eps) · [Max. AC Input Power](/settings/max_ac_input_power#guide-max-ac-input-power)

### Quick Charge · швидкий заряд {#guide-quick}

Тимчасовий запит на поповнення батареї без редагування звичайних часових вікон.

На старті таймер встановлюється на 60 хвилин. Залишок часу можна змінити, доки швидкий заряд активний. Щоб завершити його раніше, вимкніть сам перемикач. У неактивному стані залишок дорівнює нулю.

Backup скидає швидкий заряд. Під час `Quick Charge` звичайний вибір Peak не застосовується. За відсутності дозволу батареї таймер не доводить наявності струму.

#### Чи вимкнеться заряд після таймера

Швидкий заряд, запущений о 06:30 на годину, може працювати й після завершення нічного вікна о 07:00. Коли таймер вичерпано, закінчується саме `Quick Charge`. Якщо о 07:30 є інша причина заряджання, наприклад резерв [`Grid Peak Shaving`](/settings/grid_peak_shaving#guide-peak), надходження енергії до батареї може тривати.

#### Коли відлік закінчився, а заряд залишився

Наприклад, `Quick Charge` завершився о 01:30, а звичайний `AC Charge` дозволений до 07:00. За потреби в заряді потужність може змінитися без повної зупинки. Окремо перевірте, чи не повернувся резерв Peak.

**Див. також** · [Пріоритети режимів](/settings/gen_working_modes#guide-priorities) · [Grid Peak Shaving](/settings/grid_peak_shaving#guide-peak)

## Налаштування

### Battery Backup Mode {#gen-battery-backup-mode}

Зберігає енергію батареї на випадок відключення. Поки мережа доступна, інвертор може поповнювати запас навіть за межами `AC Charge`.

- **Меню GEN** · `Working Mode Setting → Backup → Battery Backup`
- **Інші назви** · `Backup Mode` · `Battery Backup`

Має перевагу над `Quick Charge` і підтриманням резерву `Grid Peak Shaving`. При ввімкненні перевірте, чи не змінилася спільна ціль `AC Charge` на 100% або 57,6 В. В активному тижневому інтервалі застосовується його власна ціль. [`Power Backup`](/settings/power_backup#gen-power-backup) окремо дозволяє живлення LOAD.

**Логіка роботи**

- **Приклад із різними цілями.** Після ввімкнення Backup загальну ціль змінили на 80%. Зараз у батареї 85%, а у чинному інтервалі [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge) задано 90%. Із загальною ціллю заряд уже не потрібен, із тижневою він ще можливий. Зміна [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) не переписує всі дні тижня.
- **Під час увімкнення.** Якщо діяв [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge), його таймер обнулиться. Одноразове встановлення цілі відбувається при переході з OFF на ON. Подальшу зміну [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) або [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) режим може зберегти.
- **Поза графіком.** Звичайний дозвіл [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) для поповнення резерву не обов’язковий. LuxCloud може не дозволити ввімкнути обидва перемикачі разом.

**Приклад.** Загальна ціль 80%, батарея має 85%. Якщо чинне тижневе вікно задає 90%, Backup може продовжити заряд до 90%. За загальною ціллю заряд уже не потрібен.

**Разом із [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge)** · Backup скидає `Quick Charge`

Увімкнення Backup припиняє швидкий заряд і скидає залишок часу. Заряд батареї може тривати вже через потребу підтримати резерв.

**Разом із [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable)** · Спільна ціль заряду

LuxCloud може не дозволити одночасне ввімкнення. Якщо обидва дозволи збереглися, Backup може заряджати поза годинами `AC Charge`. Перевірте спільну ціль після ввімкнення Backup.

**Разом із [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving)** · Пріоритет Backup

Під час Backup звичайний запит підтримання резерву Peak знімається. Розклад Peak при цьому може залишитися збереженим.

**Разом із [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable)** · Вирішальним є запит на заряд

Поки Backup поповнює батарею від мережі, звичайний [`Forced Discharge`](/settings/forced_discharge_enable#guide-forced) не отримує запиту. У перевіреному прикладі після досягнення цілі 100% контролер знову дозволив запит розряду у відкритому вікні. Це не гарантує фактичного експорту. Для збереження резерву не залишайте непотрібний розклад розряду.

[Зв’язки з іншими налаштуваннями (13)](/settings/gen_working_modes?pair=battery-backup-mode,quick-charge#gen-pairs)

::: details Що перевірити · Battery Backup Mode

**Чому після вимкнення резерву лишилася нова ціль?**

Backup змінює спільне значення в момент увімкнення. Перед наступною ніччю перевірте `Stop AC Charge SOC` або Volt. Не покладайтеся на автоматичне повернення попередньої цілі.

:::

[Чому змінилася ціль нічного заряду](/settings/battery_backup_mode#gen-example-battery-backup-mode-10)

**Пов’язані налаштування** · [`Power Backup`](/settings/power_backup#gen-power-backup) · [`Backup SOC`](/settings/battery_backup_mode#gen-backup-soc) · [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) · [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) · [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time)

### Backup SOC {#gen-backup-soc}

Задає потрібний рівень заряду в режимі резерву, якщо вибрано керування за SOC.

- **Меню GEN** · `Working Mode Setting → Backup → AC Charge SOC Limit`

**Діапазон значень та умови.** Спільна ціль зі `Stop AC Charge SOC`. Максимум 100%.

Якщо після ввімкнення Backup ви змінили її на 85%, перевірте й ціль звичайного `AC Charge`. Дві назви на сторінках не означають двох незалежних значень.

**Логіка роботи**

- **Коли діє.** Для [`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control) має бути вибрано SOC. За керування напругою інвертор орієнтується на [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt).
- **Що має перевагу.** Всередині активного вікна [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) діє його ціль. Якщо загальна межа [`System Charge SOC Limit`](/settings/system_charge_soc_limit#gen-system-charge-soc-limit) спрацює раніше, досягнути вищої цілі звичайним зарядом не вдасться.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=backup-soc,batt-charge-control#gen-pairs)

::: details Що перевірити · Backup SOC

**Чи можна задати окремо 90% на ніч і 70% для резерву?**

Для звичайної спільної цілі зміна одного поля відобразиться й у другому. Якщо діє тижнева програма, окремо визначте, яку ціль використовує її активний інтервал.

:::

[Чому змінилася ціль нічного заряду](/settings/battery_backup_mode#gen-example-battery-backup-mode-10)

**Пов’язані налаштування** · [`Power Backup`](/settings/power_backup#gen-power-backup) · [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) · [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) · [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) · [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time) · [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) · [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc)

### Backup Volt {#gen-backup-volt}

Задає ціль резерву при керуванні зарядом за напругою.

- **Меню GEN** · `Working Mode Setting → Backup → AC Charge End Voltage`

**Діапазон значень та умови.** 42–59 В, зазвичай не менш як на 2 В вище [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt).

Використовує спільне значення зі `Stop AC Charge Volt`. При переході в Backup перевірте відповідність отриманої напруги вимогам вашої батареї.

**Логіка роботи**

- **Після ввімкнення.** За керування напругою [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) може спочатку встановити 57,6 В. Це автоматичне значення інвертора. Робочу напругу звірте з паспортом батареї.
- **Яку ціль перевірити.** У чинному тижневому вікні діє його напруга. Якщо заряд зупиняється раніше, перевірте [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit) та обмеження BMS.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=backup-volt,backup-soc#gen-pairs)

::: details Що перевірити · Backup Volt

**За яким показом порівнювати?**

У режимі Voltage зіставляйте ціль із напругою з боку інвертора в момент заряду. Після зменшення струму напруга може знизитися. Одного пізнішого знімка недостатньо.

:::

[Чому змінилася ціль нічного заряду](/settings/battery_backup_mode#gen-example-battery-backup-mode-10)

**Пов’язані налаштування** · [`Backup SOC`](/settings/battery_backup_mode#gen-backup-soc) · [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time) · [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) · [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt)

### Quick Charge {#gen-quick-charge}

Дає тимчасовий запит на заряд від мережі без зміни добового графіка.

Під час роботи має перевагу над вибором Peak. Якщо активувати `Battery Backup Mode`, швидкий заряд і таймер скинуться. Кінець таймера не блокує наступний звичайний заряд.

**Логіка роботи**

- **Якщо залишився час, а заряд перервався.** Увімкнення [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) може скасувати швидкий заряд. Після повернення звірте сам Quick Charge, поточну ціль та [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time). Залишок часу самостійно не запускає новий сеанс.
- **Час і ціль.** Під час швидкого заряду звичайні години й нижній поріг [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) не потрібні. Збережений графік лишається. Досягнення цілі або заборона BMS можуть припинити потік енергії до кінця таймера.
- **Після завершення.** Знову діють умови [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) та [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving). Якщо потрібен звичайний заряд, перерви між режимами може не бути.

**Приклад.** О 06:30 завершується `Quick Charge`. Вікно `AC Charge` триває до 07:00, батарея нижче цілі. Заряд може тривати ще пів години за звичайним розкладом.

**Разом із [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving)** · Тимчасова перевага `Quick Charge`

Поки триває швидкий заряд, запит на підтримання резерву [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) не діє. Після завершення знову перевіряються час і стан резерву.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=quick-charge,battery-backup-mode#gen-pairs)

::: details Що перевірити · Quick Charge

**Чому є відлік, але майже немає струму?**

Звірте поточний дозвіл BMS, її ліміт струму й доступну потужність після навантаження. Сам відлік не означає, що весь цей час заряд ітиме на повній потужності.

:::

[Чому змінилася ціль нічного заряду](/settings/battery_backup_mode#gen-example-battery-backup-mode-10)

**Пов’язані налаштування** · [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) · [`Backup SOC`](/settings/battery_backup_mode#gen-backup-soc) · [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power)

### Quick Charge Time {#gen-quick-charge-time}

Залишок часу швидкого заряду в хвилинах.

- **Інші назви** · `Quick Charge Duration` · `Quick Charge Remaining Time`

**Діапазон значень та умови.** Таймер показує хвилини, крок 1 хв. Під час швидкого заряду найменший ненульовий залишок становить 1 хв. Зміна тривалості не запускає новий цикл.

На початку таймер встановлюється на 60 хвилин. Змінювати залишок можна під час `Quick Charge`. Щоб завершити дію раніше, вимкніть сам режим. `Battery Backup Mode` також припиняє `Quick Charge` та скидає таймер.

**Логіка роботи**

- **Хвилини до завершення.** При звичайному старті відлік починається з 60 хвилин. Під час активного сеансу контролер приймає від 1 до 65 535 хвилин з кроком 1 хвилина. Панель може пропонувати вужчий вибір. Для завершення сеансу вимкніть [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge).
- **Коли зміну прийнято.** Спочатку має запрацювати [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge). Таймер показує залишок у хвилинах. Нуль як нова тривалість не приймається.
- **Виняток.** Хвилини можуть залишатися, коли батарея вже не приймає струму. Порівняйте поточний заряд із [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) або [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) і перевірте дозвіл BMS.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=quick-charge-time,quick-charge#gen-pairs)

::: details Що перевірити · Quick Charge Time

**Як зрозуміти, що відлік перервався?**

Звірте момент обнулення з моментом увімкнення `Battery Backup Mode`. Якщо заряд триває за нульового таймера, перевірте інші причини заряду.

:::

[Чому змінилася ціль нічного заряду](/settings/battery_backup_mode#gen-example-battery-backup-mode-10)

**Пов’язані налаштування** · [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) · [`Backup SOC`](/settings/battery_backup_mode#gen-backup-soc) · [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt) · [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power)

## Приклади роботи · GEN

### Чому змінилася ціль нічного заряду {#gen-example-battery-backup-mode-10}

На початку було задано `Stop AC Charge SOC` 80%. Керування за SOC, без тижневого графіка.

| Ситуація | Що робить GEN | Як це пояснити |
| --- | --- | --- |
| Триває Quick Charge | Відлік тимчасового режиму | Це окремий запит поза добовим графіком. |
| Увімкнено Backup | Quick Charge скидається | Перевірте спільну ціль. При ввімкненні вона може стати 100%. |
| Змінили резерв до 85% | Змінилася і ціль звичайного AC Charge | Два підписи ведуть до одного параметра. |
| Повертаєтесь до нічного графіка | Звірте кінцевий SOC і час | Попередні 80% потрібно перевірити повторно. |

За керування напругою перевірте `Stop AC Charge Volt`. При активному тижневому інтервалі важлива також ціль цього інтервалу.

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

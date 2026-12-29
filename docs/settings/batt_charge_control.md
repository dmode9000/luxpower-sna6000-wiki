---
only: [GEN]
outline: [2, 3]
---

# Batt Charge Control / Charge Voltage Limitation (Керування зарядом акумулятора)

## Призначення

Тут розглянуто вибір способу керування зарядом, обмеження напруги й температурні умови. Дозволи BMS можуть додатково зменшити заряд.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Дозволи батареї](/settings/batt_charge_control#guide-bms) · [Пробудження від PV](/settings/batt_charge_control#guide-pv-wake)

[`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control) · [`Charge Voltage Limitation`](/settings/batt_charge_control#gen-charge-voltage-limitation) · [`Charge Low Temperature Limit`](/settings/batt_charge_control#gen-charge-low-temperature-limit) · [`Charge High Temperature Limit`](/settings/batt_charge_control#gen-charge-high-temperature-limit)

## Логіка роботи

### Як BMS впливає на роботу {#guide-bms}

BMS — система, що стежить за станом батареї й повідомляє інвертору, скільки енергії можна прийняти чи віддати.

#### Дозвіл, межа та фактичний струм

Дозвіл заряду означає, що батарея готова приймати енергію. Струмовий ліміт визначає максимум. Наприклад, 100 А в меню інвертора і 40 А від BMS за напруги 52 В дають верхню оцінку 2,08 кВт, якщо інших обмежень немає. Фактичний струм може знижуватись ще до кінцевого SOC.

**Де інвертор бере напругу.** Для низки порогів GEN порівнює власний відлік напруги батареї. На екрані Battery Details може відображатися напруга від BMS або паралельної групи. Різниця в кілька десятих вольта біля порога може пояснити, чому очікуваний перехід ще не відбувся.

**Один модуль і вся батарея.** BMS передає SOC для кожного розпізнаного модуля окремо. Новий пакет оновлює показ саме цього модуля. Parallel number стосується батарей, а кількість інверторів визначається окремо. Перевіряйте час оновлення показів, дозволи Charge і Discharge та межі струму для всієї групи. Разова зміна показу SOC не означає, що батарея отримала або віддала відповідну енергію.

#### Чому заряд вмикається сам

Деякі сумісні батареї можуть надсилати Force Charge. Такий окремий запит може бути пов’язаний з низьким зарядом або станом комірок. Він не є звичайним часовим вікном. Окремо перевірте Backup, [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) та резерв Peak.

#### Чому високий SOC не гарантує розряду

Якщо одна комірка досягла нижньої межі або температура неприйнятна, батарея може обмежити розряд навіть за достатнього загального SOC. За спільної батареї враховуйте всю групу.

#### Два різні запити на відновлення заряду

**Захист самого інвертора.** У режимі SOC при досягненні [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) може з’явитися окремий запит заряду від мережі. Наприклад, при межі 10% він виникає на 10% або нижче й знімається від 13%. Різниця тут становить 3 відсоткові пункти, навіть якщо [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) дорівнює 5.

За керування напругою подібний запит виникає на [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) або нижче й знімається після підйому на 2 В. Для порога 46 В це 48 В. Запит не створює джерело живлення, коли мережа відсутня.

**Запит батареї.** За деяких протоколів BMS може окремо попросити Force Charge. Тому заряд можливий навіть після досягнення звичайної цілі або при вимкненому [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable). Перевірте, чи батарея одночасно дозволяє заряд і який струм готова прийняти.

#### Чому батарея просить заряд, але отримує мало

При 52 В і дозволі BMS 40 А орієнтовна верхня межа на батареї становить 52 × 40 = 2080 Вт. Встановлені 4 кВт [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) самі по собі не піднімуть її. Якщо [`Charge Current Limit`](/settings/charge_current_limit_adc#gen-charge-current-limit) обмежує струм до 30 А, за тієї самої напруги виходить приблизно 1560 Вт. Це оцінка з боку батареї без урахування додаткових обмежень.

#### Звідки береться пріоритет від PV

Низький рівень відносно On-Grid Cut-Off може дати локальний запит до сонячного джерела. Одночасний пріоритет PV і заряд від AC не доводять, що BMS передала Force Charge. Перевірте окремий запит батареї й останні мінімальні значення SOC або напруги.

**Див. також** · [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [Батарея та пороги](/settings/battery_type#guide-battery) · [Температура](/settings/start_discharge_p_import#guide-temperature) · [Паралельна робота](/settings/set_system_type#guide-parallel)

### Пробудження батареї від сонця {#guide-pv-wake}

Коли батарея перейшла в режим сну, інвертор може використати енергію панелей, щоб допомогти їй відновити роботу.

У [технічному паспорті GEN, с. 2](https://luxpowertek.com/wp-content/uploads/2025/08/GEN-LB-EU-7-10K-Datasheet-1.pdf#page=2) ця можливість має назву **Force wake up battery from PV**. Вона заявлена для моделей на 7, 8 і 10 кВт. Окрему кнопку запуску, налаштовуваний поріг SOC і точний час очікування для цієї функції виробник у паспорті не вказує.

#### Що відбувається після сходу сонця

Якщо батарея підтримує пробудження від зовнішнього джерела, поява достатньої сонячної енергії дає інвертору можливість її розбудити. Щоб далі пішов заряд, батарея має його дозволити. Наприклад, BMS може вже передавати SOC, але через низьку температуру ще обмежувати заряд до 0 А.

#### Як розрізнити схожі функції

| Ситуація | Що перевірити |
| --- | --- |
| Батарея спить, з’явилося сонце | У документації батареї перевірте, чи підтримує вона пробудження від джерела заряду. Сам факт появи напруги на панелях не гарантує запуску. |
| Батарея на зв’язку, струм заряду нульовий | Звірте дозволи BMS, температуру та межі заряду. Дивіться [Як працює BMS](/settings/batt_charge_control#guide-bms). |
| Потрібно експортувати сонячну енергію в задані години | [PV Sell First / Export PV Only](/settings/forced_discharge_enable#gen-export-pv-only) використовує години Forced Discharge. Цей вибір не запускає пробудження. |
| Потрібно відновити роботу автономної системи за низького заряду | Перевірте окремі умови [Dark Start](/settings/dark_start#guide-dark-start) та підключення джерела. |

Якщо спрацював захист батареї, дотримуйтеся процедури відновлення, передбаченої її виробником.

#### Чому ранкового світла замало

Напруга на панелях може вже досягти порога запуску, тоді як потужності ще бракує для власних потреб і заряду. Перевірте, чи залишився доступний зв’язок із батареєю після спроби пробудження і чи дозволила вона приймання струму.

**Див. також** · [Батарея та пороги](/settings/battery_type#guide-battery) · [Сонячні панелі](/settings/pv_input_mode#guide-pv) · [Dark Start і DRY](/settings/dark_start#guide-dark-start)

## Налаштування

### Batt Charge Control {#gen-batt-charge-control}

Визначає, за чим керувати зарядом. SOC означає відсоток заряду, Voltage — напругу.

- **Меню GEN** · `Battery Setting → Charging → Battery Charge Control`
- **Display (LCD)** · `Charge → Operating Mode`
- **Інші назви** · `Battery Charge Control` · `Charge Operating Mode` · `Use SOC %` · `Use Bat V` · `Operating Mode (Charge)` · `Operating Mode`

Впливає на [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge), Charge First, запуск генератора, загальну межу заряду й умову [`Dark Start`](/settings/dark_start#gen-dark-start). Зміна може також перевести [`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control) на ту саму основу. Перечитайте обидва поля.

| Значення | Пояснення |
| --- | --- |
| `Use SOC %` | Робочі пороги порівнюються із зарядом батареї у відсотках. Потрібні достовірні дані SOC. |
| `Use Bat V` | Для керування використовується напруга. Вона може просідати під навантаженням і зростати під час заряду навіть без суттєвої зміни SOC. |

**Логіка роботи**

- **Коли разом змінилися два напрямки.** При груповому збереженні на дисплеї вибір SOC або Voltage може змінитися для заряду й [`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control) ще до перевірки струму. Якщо панель відхилила [`Charge Current Limit`](/settings/charge_current_limit_adc#gen-charge-current-limit), звірте обидва перемикачі. Старе число ампер не підтверджує, що спосіб керування лишився тим самим.
- **Що вибирається.** У SOC заряд від мережі орієнтується на [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) та [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc). У Voltage використовуються [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) та [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt). У режимі Time нижній поріг запуску не потрібен.
- **Зв’язок із розрядом.** Під час збереження інвертор може узгодити вибір із [`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control). Після зміни перевірте також [`Smart Load`](/settings/smart_load#gen-smart-load) і [`AC Couple`](/settings/ac_couple#gen-ac-couple), навіть якщо налаштовували лише заряд.
- **Де шукати на LCD.** У меню Charge пункт Operating Mode стосується заряду. Однойменний рядок у Discharge веде до [`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control). За зміни способу керування знову перевірте обидві сторінки.

**Приклад.** При Use SOC % зміна [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) сама по собі не пересуне старт, заданий через [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc). Перевірте також, чи [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) враховує нижній поріг.

**Разом із [`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control)** · Перевірте обидва поля після збереження

У меню Charge і Discharge показані два пункти Operating Mode. У перевіреному способі збереження зміна лише одного напрямку приводила обидва до спільного вибору SOC або напруги. Інтерфейс може відобразити оновлення із затримкою.

Для кожного напрямку інвертор читає власний вибір. Якщо спробувати зберегти різні основи разом, результат може залежати від попереднього стану. Повтор того самого змішаного вибору іноді знову перемикає обидва пункти. Після збереження відкрийте налаштування заново й перевірте, за чим інвертор фактично порівнює пороги.

[Зв’язки з іншими налаштуваннями (16)](/settings/gen_working_modes?pair=batt-charge-control,batt-discharge-control#gen-pairs)

::: details Що перевірити · Batt Charge Control

**Що зміниться для змішаного графіка?**

Перевірте, яка пара цілей дійсно використовується для AC та PV. Після зміни на Voltage батарея може мати низький SOC, але напругу, яка вже вища за поріг запуску.

**Рівень SOC виглядає правдоподібно, але струму немає**

Перевірте стан зв’язку, дозволи Charge і Discharge та обидва ліміти BMS. Батарея може окремо дозволяти розряд і забороняти заряд, наприклад при низькій температурі. Порівняйте також режим керування після повторного відкриття параметрів.

**Змінився також сусідній режим**

На екрані є два пункти Operating Mode. У перевіреному способі збереження GEN узгоджував вибір для обох напрямків. Після вибору Use Bat V відкрийте і Charge, і Discharge. Якщо обидва тепер за напругою, пороги SOC не пояснять перемикання.

:::

**Пов’язані налаштування** · [`System Charge SOC Limit`](/settings/system_charge_soc_limit#gen-system-charge-soc-limit) · [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit) · [`Charge Start SOC`](/settings/gen_charge_start_stop#gen-charge-start-soc) · [`Charge End SOC`](/settings/gen_charge_start_stop#gen-charge-end-soc) · [`Charge Start Volt`](/settings/gen_charge_start_stop#gen-charge-start-volt) · [`Charge End Volt`](/settings/gen_charge_start_stop#gen-charge-end-volt)

### Charge Voltage Limitation {#gen-charge-voltage-limitation}

Місцева ціль для напруги заряду. Вона може обмежити напругу навіть за активного запиту на заряд.

- **Меню GEN** · `Battery Setting → Charging → Lead-Acid Charge Voltage`

**Діапазон значень та умови.** У формі LuxCloud 50–59 В. Для місцевої уставки враховується також [`Float Voltage`](/settings/float_voltage#gen-float-voltage).

Це та сама місцева ціль, яка для свинцевої батареї підписана [`Absorb Voltage`](/settings/absorb_voltage#gen-absorb-voltage). За наявності зв’язку з BMS робоча напруга може надходити від батареї. [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit) окремо визначає, коли інвертор зніме дозвіл заряджати за напругою.

**Логіка роботи**

- **Коли зміни не видно.** За штатної роботи з BMS перевірте запитану нею напругу. У паралелі чинна команда може прийти від групи. Зміна місцевої цілі тоді не обов’язково змінить напругу на клемах.
- **Порядок перевірки.** Для свинцевої АКБ [`Float Voltage`](/settings/float_voltage#gen-float-voltage) має бути не вищою за цю ціль. Якщо струм повністю зникає, перевірте також загальний дозвіл за [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit).
- **Як відрізнити від загальної зупинки.** Порівняйте ціль основного етапу [`Absorb Voltage`](/settings/absorb_voltage#gen-absorb-voltage) із [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit). Перша визначає, до якої напруги прямує заряд у відповідному профілі. Друга може зняти дозвіл на заряд ще до досягнення цілі.
- **Чому інша назва змінюється.** На цьому GEN значення пов’язане з [`Absorb Voltage`](/settings/absorb_voltage#gen-absorb-voltage). Якщо після редагування змінилося й інше поле, порівняйте збережені значення. За обміну з BMS діють також її обмеження.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=charge-voltage-limitation,system-charge-volt-limit#gen-pairs)

::: details Що перевірити · Charge Voltage Limitation

**Чим відрізняється від System Charge Volt Limit?**

Місцева ціль 55 В може втримати напругу нижче загальної межі 56 В. Через це батарея може перейти на малий струм задовго до спрацювання загальної заборони.

:::

[Три напруги з різним призначенням](/settings/absorb_voltage#gen-example-absorb-voltage-21)

**Пов’язані налаштування** · [`Float Charge Current Threshold`](/settings/float_voltage#gen-float-charge-current-threshold) · [`On Grid Discharge Derate Vbatt`](/settings/absorb_voltage#gen-on-grid-discharge-derate-vbatt)

### Charge Low Temperature Limit {#gen-charge-low-temperature-limit}

Поріг заряду з кроком 0,1 °C. Коли показ зовнішнього датчика батареї нижче цього рівня, GEN блокує відповідний напрямок. Збільшення `Charge Current Limit` не зніме блокування. Див. [умови повторного дозволу](/settings/start_discharge_p_import#guide-temperature).

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=charge-low-temperature-limit,charge-high-temperature-limit#gen-pairs)

### Charge High Temperature Limit {#gen-charge-high-temperature-limit}

Поріг заряду з кроком 0,1 °C. Коли показ зовнішнього датчика батареї вище цього рівня, GEN блокує відповідний напрямок. Якщо між нижнім і верхнім порогом лише 10 °C, немає жодної температури, віддаленої від обох меж більш ніж на 5 °C. Див. [умови повторного дозволу](/settings/start_discharge_p_import#guide-temperature).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=charge-high-temperature-limit,charge-low-temperature-limit#gen-pairs)

## Приклади роботи · GEN

### Чому після потепління струм не повернувся {#gen-example-charge-low-temperature-limit-30}

Умовний приклад для підтримуваного зовнішнього датчика батареї. Для одного напрямку задано межі 0 і 45 °C. Розглядаємо відновлення після попередньої заборони.

| Показ датчика | Умова | Результат |
| --- | --- | --- |
| −1 або 46 °C | За межами | Відповідний напрямок блокується. |
| 5 або 40 °C | Рівно 5 °C від межі | Лічильник відновлення не просувається. |
| 5,1–39,9 °C | Усередині з потрібним запасом | Для відновлення ще потрібно, щоб контролер зарахував 101 перевірку. |

Для заряду і розряду діють різні пари. Це не температура радіатора, не алгоритм запуску вентиляторів і не допустимі температури для будь-якого типу комірок. Дозволи самої BMS перевіряються окремо.

### Матеріали виробника {#gen-reference}

- [Basic та Charge · PDF, с. 41](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=41)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

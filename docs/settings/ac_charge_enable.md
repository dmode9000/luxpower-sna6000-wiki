---
only: [GEN]
outline: [2, 3]
---

# AC Charge (Заряд від мережі)

## Призначення

Дозволяє заряджати акумулятор від електромережі. На дисплеї відкрийте **Charge → AC charge**. Окремо перевірте потужність, години й пороги.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [AC Charge](/settings/ac_charge_enable#guide-ac-charge)

[`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) · [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) · [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) · [`AC Charge Power Variation`](/settings/ac_charge_enable#gen-ac-charge-power-variation)

## Логіка роботи

### AC Charge · заряд від мережі {#guide-ac-charge}

Виберіть, за якої умови інвертор має почати заряджати батарею.

| Режим | Початок | Завершення |
| --- | --- | --- |
| Time | У дозволений час, якщо цілі ще не досягнуто. Start SOC не потрібний. | Досягнення цілі або кінець дозволеного часу. |
| SOC / Voltage | Незалежно від часу, якщо SOC нижчий за Start SOC або напруга не вища за Start Voltage. | Досягнення Stop SOC або Stop Voltage. |
| Time + SOC / Voltage | Потрібні і дозволений час, і поріг старту. | Досягнення цілі або кінець дозволеного часу. |

#### Приклад нічного заряду

Для прикладу обрано `AC Charge`, керування за SOC, Time, T1 з 00:00 до 07:00 та Stop SOC 80%. Перевірте T2 і T3, тижневий розклад та додаткові півгодинні інтервали. Для звичайної роботи від порогів задайте Start нижче за Stop.

Наприклад, при Start 40%, Stop 80% і поточному SOC 50% режим Time може заряджати. Режим Time + SOC не запустить новий заряд. Якщо заряд уже почався при 39%, він може продовжуватися до 80%.

> [!NOTE]
> Якщо заряд триває вдень, перевірте резерв Peak, Backup, [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) та запит BMS. Режим Time не встановлює загальної заборони для інших джерел.

#### Чому потужність змінюється

Коли навантаження зростає, зменшується вільна потужність на вході. Окрема опція щохвилинної зміни може знижувати робочу межу без зміни збереженого `AC Charge Power`. Порівнюйте імпорт з мережі та потужність на батареї окремо.

#### Чому о 00:00 заряд почався при 50%, хоча старт 40%

У Time + SOC інвертор може запам’ятати, що рівень раніше опускався нижче 40%, ще до відкриття вікна. Якщо батарея встигла піднятися лише до 50%, але ще не досягла Stop 80%, запит може зберегтися. Без попереднього падіння до 39% за тих самих 50% нового запиту немає.

> [!NOTE]
> **Особливий випадок із нулем.** При [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) 0% звичайна умова «нижче 0%» недосяжна. У Time стартовий поріг узагалі не використовується. Це не загальна заборона заряду.

[Перевірити власні пороги заряду](/settings/delta_soc_voltage#guide-limits)

#### Чи можна на ніч залишити тільки мережу?

Якщо з 00:00 до 07:00 потрібні нульовий заряд і нульовий розряд за будь-якого SOC, одного графіка `AC Charge` недостатньо для такої гарантії. При Time та цілі 30% батарея з 50% не потребує звичайного заряду, проте звідси не випливає заборона живити будинок від АКБ. При нульовій потужності може зберегтися запит, який впливає на інші режими. Окремо можуть втрутитися Peak, Backup чи захист батареї.

#### Що відбувається після зупинки

За SOC у Time нова потреба виникає нижче цілі. Якщо заряд справді йшов у момент досягнення цілі, контролер може затримати повторний запуск. Це пояснює, чому навіть за відкритого графіка повернення з 60% до 59% не завжди дає негайний струм.

У режимі Time за напругою інвертор може чекати, поки напруга знизиться на [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage). Якщо `Stop AC Charge Volt` становить 55 В, а `Delta Voltage` дорівнює 2 В, після зупинки звичайний повторний запуск очікується від 53 В і нижче. Навіть коли умова виконана, повторний старт може затриматися. Час закінчення вікна не переноситься.

При зміні [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) попередня потреба в заряді за порогами скидається. Якщо спочатку батарея була нижче Start, а зараз уже між Start і Stop, після перемикання інвертор може чекати нового падіння.

> [!NOTE]
> Досягнення [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) припиняє звичайний заряд від мережі. Це не гарантує, що до кінця вікна батарея стоятиме без руху. Сонячний заряд, підтримання резерву та захист батареї мають свої умови.

#### Як відрізнити два запуски на однакових 50%

При Start 30% і Stop 60% у Time + SOC після попереднього мінімуму 29% запит може дочекатися дозволеної години. Якщо між цими подіями батарея досягла 60%, та сама ситуація на 50% дасть інший результат. Окремі запити відновлення, резерву та швидкого заряду перевірте незалежно.

У [посібнику LuxPower, § 4.1.3](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=38) є примітка про відсутність розряду під час AC-заряджання. Пріоритети суміщених режимів нижче розглядаються окремо за матеріалами аналізу GEN.

**Див. також** · [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [Max. AC Input Power](/settings/max_ac_input_power#guide-max-ac-input-power) · [Розклади](/settings/weekly_schedule#guide-schedules) · [Спільна робота режимів](/settings/gen_working_modes#guide-examples)

## Налаштування

### AC Charge Enable {#gen-ac-charge-enable}

Дозволяє звичайне заряджання від мережі, коли виконано умови `AC Charge Based On`.

- **Меню GEN** · `Working Mode Setting → AC Charge → AC Charge Enable`
- **Display (LCD)** · `Charge → AC charge`
- **Інші назви** · `AC Charge`

Вимкнення `AC Charge` припиняє звичайний запит з мережі. Поповнення резерву, швидкий заряд та відновлення за запитом батареї мають власні умови.

**Логіка роботи**

- **Якщо дисплей відхилив зміну.** При спільному збереженні режиму і його параметрів панель може вже застосувати перемикач, [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) та години до перевірки потужності й цілі. Перечитайте [`AC Charge T1`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t1), [`AC Charge T2`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t2) та [`AC Charge T3`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t3) разом із [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power).
- **Що запускає заряд.** Перемикач дозволяє режим. [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) визначає, чи потрібен розклад, нижній поріг або обидві умови. [`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control) обирає перевірку SOC або напруги.
- **Що має перевагу.** Коли [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) уже підтримує резерв, поповнення батареї може відбуватися за умовами [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving). Звичайний запит `AC Charge` може діяти разом із [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) і зупиняє [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable).
- **Тижневий графік.** За активного тижневого інтервалу відкрийте [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge). Потужність та обидві цілі зберігаються окремо для кожного з двох вікон дня.
- **Чому запуск затримується.** За вибору Time повернення з 60% до 59% при цілі 60% знову задовольняє умову за SOC. У Time + SOC новий цикл чекатиме падіння нижче Start. Після зупинки вже активного режиму можлива пауза перед наступною перевіркою. Час у секундах не підтверджено.
- **Виняток при низькому заряді.** Окремий запит відновлення можливий при досягненні [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) чи [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt). Для його виникнення не обов’язково мати активний звичайний розклад.

**Приклад.** Заряд заплановано на 00:00–07:00. Якщо вибрано SOC / Voltage без Time, падіння нижче порога о 14:00 може запустити заряд. Перевірте тип запуску перед зміною годин.

**Разом із [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving)** · Пріоритет залежить від резерву

Поки інвертор не підтримує резерв, `AC Charge` може працювати за своїм розкладом. Коли SOC падає до порога Start Peak-Shaving SOC або нижче у вікні `Grid Peak-Shaving`, інвертор може заряджати батарею з мережі навіть після завершення `AC Charge`. За порога 100% запит на підтримання резерву може залишатися активним усе вікно. Фактичний струм залежить і від дозволу батареї.

**Разом із [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv)** · Можуть працювати разом

При цілях 60% для AC і 70% для PV на рівні 60% завершується перший запит. Другий ще може діяти. Фактичну сумарну потужність може обмежувати батарея.

**Разом із [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable)** · Вікно і фактичний запит мають різну дію

Поки `AC Charge` просить заряд, примусовий розряд відкладається. Якщо батарея досягла цілі AC раніше за кінець вікна, а Charge First і резерв Peak неактивні, може з’явитися запит на розряд уже в цьому самому вікні.

**Разом із [`Charge Last`](/settings/self_consumption#gen-charge-last)** · Вікно може бути довшим за заряд

Якщо вікно триває до 07:00, а заряд завершився о 05:00, [`Charge Last`](/settings/self_consumption#guide-charge-last) може ще дві години залишатися заблокованим. Перемикач при цьому залишається ввімкненим.

**Разом із [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc)** · Як впливають пороги

Навіть за вимкненого звичайного `AC Charge` при досягненні автономної межі може виникнути окремий запит відновлення. Він зникає після підйому на 3 відсоткові пункти.

**Разом із [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt)** · Як впливають пороги

Навіть за вимкненого звичайного `AC Charge` при досягненні автономної межі може виникнути окремий запит відновлення. Він зникає після підйому на 2 В.

[Зв’язки з іншими налаштуваннями (18)](/settings/gen_working_modes?pair=ac-charge-enable,grid-peak-shaving#gen-pairs)

::: details Що перевірити · AC Charge Enable

**Чи виключає OFF будь-який заряд від мережі?**

Звичайне вікно вже не дає запиту. Окремо перевірте резерв, швидкий заряд і відновлення після низького SOC. Важливе мінімальне значення до початку заряду.

**Заряд триває після 07:00**

Спочатку звірте `AC Charge Based On`. Потім перевірте інші вікна, резерв Peak, Backup і `Quick Charge`. Якщо імпорт зріс удень, порівняйте його зі споживанням будинку. Сонце може заряджати батарею, а мережа в цей час живити будинок.

**Потужність 0 кВт, розряд не починається**

У звичайному `AC Charge` для GEN 10K контролер міг залишити запит на заряд при обмеженні до 0 кВт. Такий запит перешкоджав [`Forced Discharge`](/settings/forced_discharge_enable#guide-forced). Якщо потрібно прибрати причину, перевірте перемикач, режим запуску й вікно. Нульова потужність не рівнозначна вимкненню.

:::

[Як пройде доба у трьох режимах](/settings/ac_charge_enable#gen-example-ac-charge-enable-12) · [Розібрати заряд поза графіком за кроками](/settings/gen_working_modes#guide-recovery)

**Пов’язані налаштування** · [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) · [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) · [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) · [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) · [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) · [`AC Charge T1`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t1) · [`AC Charge T2`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t2) · [`AC Charge T3`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t3) · [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) · [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule)

### AC Charge Power {#gen-ac-charge-power}

Задає бажану верхню межу заряду від AC у кіловатах.

- **Меню GEN** · `Working Mode Setting → Backup → AC Charge Power (kW)` · `Working Mode Setting → AC Charge → AC Charge Power (kW)`
- **Display (LCD)** · `Charge → AC charge power (kW)`
- **Інші назви** · `AC Charge Power 1` · `AC Charge Power (kW)`

**Діапазон значень та умови.** Крок 0,1 кВт. Для 7K, 8K і 10K звичайна верхня межа становить відповідно 7, 8 і 10 кВт. Залежно від конфігурації може бути меншою.

Ця потужність також використовується для Backup. У тижневому вікні її може замінити значення вибраного дня. Споживання будинку, загальна межа струму та BMS можуть зменшити фактичний заряд.

**Логіка роботи**

- **Джерело ліміту.** В активному вікні [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) спершу перевірте потужність для цього дня. Далі можуть діяти зовнішня команда [`DRMS`](/settings/protection_setting#gen-drms) та [`AC Charge Power Variation`](/settings/ac_charge_enable#gen-ac-charge-power-variation).
- **Потужність на батареї.** Порівнюйте доступну потужність із межею [`Charge Current Limit`](/settings/charge_current_limit_adc#gen-charge-current-limit) і дозволом BMS. Вати на вході та вати на батареї відрізняються через перетворення енергії.

**Приклад.** За 50 В і дозволу BMS 40 А батарея може прийняти приблизно 2 кВт. Значення `AC Charge Power` 4 кВт цю межу не підніме.

**Разом із [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable)** · Чому нульова потужність не звільняє розряд

У звичайному сценарії GEN 10K при `AC Charge Power` 0 кВт запит заряду був активним, а команда потужності нульовою. Примусовий розряд очікував завершення запиту. Перевірте `AC Charge Enable` та оцінку порогів.

[Зв’язки з іншими налаштуваннями (13)](/settings/gen_working_modes?pair=ac-charge-power,max-ac-input-power#gen-pairs)

::: details Що перевірити · AC Charge Power

**Чому задані 4 кВт перетворилися приблизно на 2 кВт?**

За ліміту BMS 40 А і напруги 50 В з боку АКБ доступно близько 2 кВт. Збільшення запиту до 5 кВт не змінить цього добутку.

**Межа змінюється без редагування**

Спочатку звірте ціль активного дня. За звичайного заряду від мережі, якщо зовнішня команда DRMS нижча за ліміт графіка, обирається DRMS. Інакше порівнюються ліміт графіка та щохвилинна межа. Отже, правило «найменше з трьох чисел» спрацьовує не в кожному випадку.

**Потужність 0 кВт, розряд не починається**

У звичайному `AC Charge` для GEN 10K контролер міг залишити запит на заряд при обмеженні до 0 кВт. Такий запит перешкоджав `Forced Discharge`. Якщо потрібно прибрати причину, перевірте перемикач, режим запуску й вікно. Нульова потужність не рівнозначна вимкненню.

:::

[Що зміниться, якщо увімкнути чайник](/settings/max_ac_input_power#gen-example-max-ac-input-power-11)

**Пов’язані налаштування** · [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time) · [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`Max. AC Input Power`](/settings/max_ac_input_power#gen-max-ac-input-power) · [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) · [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) · [`Gen Rated Power`](/settings/gen_max_input_power_w#gen-gen-rated-power) · [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) · [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) · [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) · [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) · [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt)

### Start AC Charge Volt {#gen-start-ac-charge-volt}

У пороговому режимі заряд може початися при напрузі, що дорівнює порогу або нижча за нього. Діапазон 40,0–57,0 В.

- **Меню GEN** · `Working Mode Setting → AC Charge → AC Charge Start Voltage`
- **Display (LCD)** · `Charge → Start AC charge Volt (V)`
- **Інші назви** · `AC Charge Start Voltage` · `Start AC Charge Volt 1`

**Діапазон значень та умови.** 40–57 В. До верхнього порога має залишатися щонайменше 2 В.

Якщо старт 50,0 В, то 50,0 В уже підходить. Завершення має бути щонайменше 52,0 В. Це відрізняється від перевірки SOC, де для запуску потрібне значення строго нижче.

**Логіка роботи**

- **Відмінність від SOC.** У пороговому режимі при старті 49,0 В саме значення 49,0 В вже дає запит. Для [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) рівності недостатньо. Верхня межа [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) має бути вищою щонайменше на 2,0 В.
- **Коли враховується.** Потрібні керування за напругою в [`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control) та один із двох порогових режимів [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on). У Time нижній поріг не запускає заряд.
- **Чому заряд не зупинився.** Після старту напруга може відразу піднятися вище початкового порога. Запит зберігається до [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) або втрати дозволу на заряд.
- **Після зміни порога.** Перевірте також [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge). Зміна загального старту не виправляє автоматично старі цілі кожного дня. Якщо умови запуску і зупинки наклалися, у цій перевірці першою спрацьовує умова запуску.

[Зв’язки з іншими налаштуваннями (9)](/settings/gen_working_modes?pair=start-ac-charge-volt,start-ac-charge-soc#gen-pairs)

::: details Що перевірити · Start AC Charge Volt

**Чому при 49 В старт є, а за SOC рівності замало?**

У режимі Voltage достатньо напруги на Start або нижче. Для нового запиту за SOC контролер очікує показ нижче Start. Правило рівності залежить від вибраного способу.

:::

[Чи достатньо рівно 49,0 В](/settings/ac_charge_enable#gen-example-start-ac-charge-volt-14) · [Перевірити пару порогів](/settings/delta_soc_voltage?check=1#guide-limits)

**Пов’язані налаштування** · [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt) · [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) · [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) · [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) · [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)

### Stop AC Charge Volt {#gen-stop-ac-charge-volt}

Завершує заряд від мережі при досягненні заданої напруги. Діапазон 42,0–59,0 В, крок 0,1 В.

- **Меню GEN** · `Working Mode Setting → AC Charge → AC Charge End Voltage`
- **Display (LCD)** · `Charge → Stop AC charge Volt (V)`
- **Інші назви** · `AC Charge End Voltage` · `Stop AC Charge Volt 1`

**Діапазон значень та умови.** 42–59 В. Не менше `Start AC Charge Volt` плюс 2 В.

Розрив між Start і Stop має бути щонайменше 2,0 В. У Time звичайний повторний пуск після зупинки за напругою враховує `Delta Voltage`. У режимах із порогом запуску діє `Start AC Charge Volt`.

**Логіка роботи**

- **Коли діє різниця напруг.** Для звичайного Time після зупинки на 56,0 В і при [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) 2,0 В повторний запит можливий при 54,0 В або нижче. У режимах із порогом початку дивіться [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt). Якщо раніше спрацював [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit), його дозвіл відновлюється окремо.
- **Порядок перевірки.** У [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) діє напруга поточного вікна. [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt) і загальна ціль `AC Charge` використовують одне значення. Окремо заряд може обмежити [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit).

**Приклад.** Ціль 55 В, `Delta Voltage` 2 В, Start 50 В. Після зупинки в режимі Time повторний дозвіл можливий уже на 53 В. У Time + Voltage доведеться дочекатися 50 В і відкритого вікна.

**Разом із [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)** · Як впливають пороги

За `Delta Voltage` 2 В у Time орієнтиром буде 53 В. У Time + Voltage зі Start 49 В потрібні 49 В або нижче й дозволений час. Це два різні сценарії.

[Зв’язки з іншими налаштуваннями (10)](/settings/gen_working_modes?pair=stop-ac-charge-volt,delta-voltage#gen-pairs)

::: details Що перевірити · Stop AC Charge Volt

**Яка напруга потрібна після зупинки на 55 В?**

:::

[Чи достатньо рівно 49,0 В](/settings/ac_charge_enable#gen-example-start-ac-charge-volt-14) · [Перевірити пару порогів](/settings/delta_soc_voltage?check=1#guide-limits) · [Розрахувати поріг повернення](/settings/delta_soc_voltage?delta=10#guide-delta)

**Пов’язані налаштування** · [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) · [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) · [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) · [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) · [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) · [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)

### AC Charge Power Variation {#gen-ac-charge-power-variation}

Може змінювати дозволену потужність звичайного `AC Charge` на початку кожної хвилини.

- **Інші назви** · `Minute-by-minute AC Charge Power Variation` · `AC Charge Power Variation per Minute`

Коли настав час і потрібен заряд, вибирається випадковий ліміт між 2% номіналу та поточною межею. Менша за 2% межа залишається без змін. Значення `AC Charge Power` у меню не змінюється. Для генератора та зовнішнього обмеження DRMS діють окремі умови.

**Логіка роботи**

- **Як обирається межа.** На початку нової хвилини потрібен активний запит заряду. За наявності [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) за верхню межу береться потужність чинного вікна.
- **Виняток DRMS.** Якщо команда [`DRMS`](/settings/protection_setting#gen-drms) нижча за потужність розкладу, контролер спершу вибирає її. За інших умов порівнює розклад із випадковою межею. Тому правило «завжди найменше з трьох» тут не підходить.

**Приклад.** Для GEN 10 кВт ліміт 4 кВт відповідає 40% номіналу. Без іншої команди хвилинна межа може змінюватися від 0,2 до 4 кВт. Фактичний заряд може бути ще меншим.

**Разом із [`DRMS`](/settings/protection_setting#gen-drms)** · Коли хвилинне обмеження не обирається

Зовнішній ліміт, менший за поточний ліміт розкладу, може бути переданий без порівняння з хвилинним. Тому різниця між фактичною та заданою потужністю не завжди є ознакою несправності.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=ac-charge-power-variation,drms#gen-pairs)

::: details Що перевірити · AC Charge Power Variation

**Як відрізнити цю зміну від обмеження BMS?**

Зіставте час стрибків із початком хвилини, навантаженням та струмом, який дозволяє BMS. Випадкова межа змінює запит і може не проявитися, якщо батарея дозволяє ще менше.

:::

## Приклади роботи · GEN

### Як пройде доба у трьох режимах {#gen-example-ac-charge-enable-12}

Вікно 00:00–07:00, Start 30%, Stop 60%. На початку батарея не потребувала заряду за нижнім порогом. Читайте рядки по черзі. «Так» означає звичайний запит `AC Charge`.

| Час і SOC | Time | SOC | Time + SOC |
| --- | --- | --- | --- |
| 01:00 · 50% | Так | Ні | Ні |
| 02:00 · 30% | Так | Ні | Ні |
| 03:00 · 29% | Так | Так | Так |
| 04:00 · 50% | Так | Так | Так |
| 05:00 · 60% | Ні | Ні | Ні |
| 06:00 · 59% | Так¹ | Ні | Ні |
| 07:00 · 29% | Ні | Так | Ні |
| 08:00 · 50% | Ні | Так | Ні |
| Наступні 00:00 · 50% | Так | Так | Так² |

¹ Після можливої паузи. ² Падіння до 29% о 07:00 запам’яталося. Припускаємо, що до наступної ночі батарея так і не досягла 60%. За відсутності цього падіння останній результат Time + SOC був би «Ні». Показані задані рівні SOC для порівняння логіки, без прогнозу швидкості заряду.

### Чи достатньо рівно 49,0 В {#gen-example-start-ac-charge-volt-14}

Порівнюємо окремі сценарії. Для кожного джерела Start дорівнює 49,0 В, Stop становить 53,0 В. Вікно відкрите, автоматичний цикл ще не почався.

| Напруга | AC Charge | Generator |
| --- | --- | --- |
| 49,1 В | Очікує | Очікує |
| 49,0 В | Поріг виконано | Очікує |
| 48,9 В | Поріг виконано | Поріг виконано |
| 53,0 В після запуску | Запит завершується | Є умова зупинки |

Для `AC Charge` вибрано Time + Voltage. У Time без нижнього порога після зупинки на 53,0 В за `Delta Voltage` 2,0 В звичайне повернення можливе вже при 51,0 В. Для генератора таблиця описує автоматичний пуск за відсутності мережі.

### Матеріали виробника {#gen-reference}

- [Basic та Charge · PDF, с. 41](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=41)
- [Grid Peak-Shaving та AC Charge · PDF, с. 38](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=38)
- [Паспорт моделей 7K, 8K та 10K · PDF, с. 2](https://luxpowertek.com/wp-content/uploads/2025/08/GEN-LB-EU-7-10K-Datasheet-1.pdf#page=2)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

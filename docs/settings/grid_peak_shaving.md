---
only: [GEN]
outline: [2, 3]
---

# Grid Peak Shaving (Обмеження пікового споживання)

## Призначення

Інвертор намагається обмежити споживання з електромережі. Резерв акумулятора для покриття піків залежить від часу, рівня заряду або напруги.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Grid Peak Shaving](/settings/grid_peak_shaving#guide-peak)

[`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) · [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) · [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1) · [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2) · [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2) · [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2) · [`Peak Shaving T1`](/settings/grid_peak_shaving#gen-peak-shaving-t1) · [`Peak Shaving T2`](/settings/grid_peak_shaving#gen-peak-shaving-t2)

## Логіка роботи

### Grid Peak Shaving · обмеження піків {#guide-peak}

Коли будинок перевищує заданий імпорт, батарея за можливості покриває різницю. Під час спаду споживання запас батареї може відновлюватися.

#### Дві незалежні умови

**Grid Peak Shaving Power** задає ціль імпорту. Якщо навантаження становить 7 кВт, ціль 5 кВт і сонця немає, для утримання імпорту на цілі потрібна допомога батареї близько 2 кВт.

**Start SOC** визначає, коли почати поповнювати резерв. Усередині активного вікна при SOC ≤ Start SOC резерв вмикається. Поки він активний, звичайні запити [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge), [`PV Charge Priority`](/settings/charge_first_pv#guide-pv-priority), [`Forced Discharge`](/settings/forced_discharge_enable#guide-forced) та [`Charge Last`](/settings/self_consumption#guide-charge-last) блокуються.

#### Коли закінчиться поповнення резерву

За Start SOC 40% і стандартної [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) 5 пунктів резерв починається на 40% та завершується на 45%. Між цими значеннями зберігається попередній стан. За порога нижче 100% повний заряд також скидає резерв. У режимі напруги діють відповідні пороги напруги.

> [!NOTE]
> **Виняток при Start SOC 100%.** Запит зберігається навіть на 100%, доки діють інші умови. Зміна `Delta SOC` не усуває цю поведінку. Струм визначають доступна потужність і дозволи BMS.

Якщо інтервали T1 і T2 перекриваються, для часу збігу перемагають потужність та пороги T1. У тижневому режимі беруться параметри поточного дня. Зміна потужності T1 або T2 потребує ввімкненого `Grid Peak Shaving`. Backup або [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) скасовують поточний вибір Peak.

#### Що станеться на межі

Нехай [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) становить 30%. У першому щоденному вікні `Start Peak-Shaving SOC 1` має бути не нижче 31%. Для другого вікна й тижневого інтервалу допустимо 30%. Для напруги в обох вікнах потрібне значення строго вище [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt).

Якщо спочатку задати 35%, а потім підняти `On-Grid Cut-Off SOC` до 40%, старі 35% можуть залишитися й працювати. Повторно зберегти ті самі 35% уже не вдасться. Звірте кожен день окремо.

> [!NOTE]
> **Після вимкнення перевірте обидві потужності.** Обидва значення `Grid Peak-Shaving Power` можуть скинутися до нуля. Після повторного ввімкнення перечитайте їх, перш ніж оцінювати результат.

Закриття вікна знімає активний резерв, але попередній стан може зберегтися. Якщо наступне вікно починається між порогами, резерв може знову стати активним.

#### Коли навантаження перевищує межу

Різниця між навантаженням 7 кВт і межею 5 кВт становить 2 кВт. Це потрібна допомога, а не гарантований розряд. За активного резерву або зупинки розряду батарея може не дати цих 2 кВт. Тоді частину перевищення або все перевищення доведеться взяти з мережі.

Якщо Start SOC дорівнює 98% і `Delta SOC` становить 5 пунктів, чекати до 103% не потрібно. Коли SOC досягає 100%, він уже вище старту і спрацьовує умова повного заряду. При старті рівно 100% спочатку виконується умова поповнення резерву. Саме тому ці два випадки відрізняються.

> [!NOTE]
> У посібнику GEN виробник вказує потужність Peak Shaving понад 0,2 кВт. Нульове значення після вимкнення функції не варто використовувати як спосіб заборонити імпорт.

#### Чому два ранки із SOC 43% можуть відрізнятися

При Start 40% та `Delta SOC` 5 після падіння до 39% резерв на 43% зберігається. Після підйому до 46% і нового зниження до 43% він уже вимкнений. Початок нового вікна не завжди очищує попередній стан. Існує також окремий запит відновлення від AC, який може перервати резерв.

У [посібнику LuxPower, § 4.1.4](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=38) зазначено потужність **понад 0,2 кВт**. Це умова для роботи режиму. За нею не можна судити про крок введення.

**Див. також** · [Delta SOC і Delta Voltage](/settings/delta_soc_voltage#guide-delta) · [Спільна робота режимів](/settings/gen_working_modes#guide-examples) · [Max. AC Input Power](/settings/max_ac_input_power#guide-max-ac-input-power) · [Розклади](/settings/weekly_schedule#guide-schedules)

## Налаштування

### Grid Peak-Shaving {#gen-grid-peak-shaving}

У межах вибраного часу допомагає обмежити споживання з мережі та підтримати запас батареї для наступного піку.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Grid Peak Shaving Enable`
- **Display (LCD)** · `Grid peak-shaving → Grid peak-shaving`
- **Інші назви** · `Grid Peak Shaving Enable`

Дозвіл режиму й активний резерв — різні стани. Коли резерв ще не знадобився, можуть працювати звичайні режими заряду й розряду. За активного резерву інвертор сам може заряджати батарею вдень. Після вимкнення обидві добові потужності можуть скинутися до нуля.

**Логіка роботи**

- **Повернення після перерви.** При старті 40% та [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) 5 пунктів резерв увімкнувся на 39%. Вікно закрилося при 42%. Зовнішня дія припиняється, але стан між порогами може зберегтися. Якщо вікно знову відкрилося при 42%, резерв може повернутися без нового падіння до 40%. Подібна ситуація можлива після [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode).
- **Чому зникли обидві потужності.** Коли функція вимкнена, повторне збереження пов’язаної групи параметрів може обнулити [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) та [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2). Коли поточний режим перериває [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) чи [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode), самі уставки зберігаються.
- **Що блокує підтримання резерву.** Поки інвертор підтримує резерв, він призупиняє звичайні команди [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable), [`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv), [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable) і [`Charge Last`](/settings/self_consumption#gen-charge-last). Якщо діє [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) або [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge), запит на підтримання резерву `Grid Peak-Shaving` знімається.
- **Як знімається резерв.** За керування SOC перевірте Start і [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc). Між Start і сумою Start та `Delta SOC` зберігається попередній стан. При Start 100% навіть повна батарея виконує умову ввімкнення. Це не змушує BMS приймати струм.
- **Коли повна батарея змінює результат.** Якщо старт нижчий за 100%, повний заряд може зняти резерв, навіть коли до суми з [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) не дістатися. При старті 100% спочатку спрацьовує умова підтримання резерву, бо поточний SOC дорівнює порогу.
- **Виняток при низькому заряді.** Якщо спрацював окремий запит відновлення на [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) або [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt), він може перервати підтримання резерву. Коли запит зникне, Peak знову перевірить власний поріг.

**Приклад.** Start 40%, `Delta SOC` 5 пунктів, SOC 42%. Після зниження з 60% без проходження 40% резерв ще не діє. Після зростання з 39% він може діяти до 45%.

**Разом із [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc)** · Як впливають пороги

Власний запит відновлення при досягненні автономної межі може перервати резерв Peak. Після його зняття через підйом на 3 пункти резерв знову може спрацювати, якщо батарея досі на Start або нижче.

**Разом із [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt)** · Як впливають пороги

Власний запит відновлення при досягненні автономної межі може перервати резерв Peak. Після його зняття через підйом на 2 В резерв знову може спрацювати, якщо батарея досі на Start або нижче.

[Зв’язки з іншими налаштуваннями (27)](/settings/gen_working_modes?pair=grid-peak-shaving,ac-charge-enable#gen-pairs)

::: details Що перевірити · Grid Peak-Shaving

**Чому під час одного вікна змінюється активний режим?**

Після виходу з резерву за Delta обмеження піку може залишатися дозволеним. Одночасно звичайний `AC Charge` або пріоритет PV знову можуть отримати дозвіл.

**Імпорт вищий за межу**

З’ясуйте, чи є ще заряд, який можна зменшити. Коли заряд дорівнює нулю, зниження його ліміту вже нічого не дасть. Перевірте, чи може батарея розряджатися, та чи охоплює вимірювання всіх споживачів.

:::

[Як змінюється резерв при однаковому SOC](/settings/grid_peak_shaving#gen-example-grid-peak-shaving-15) · [Розібрати заряд поза графіком за кроками](/settings/gen_working_modes#guide-recovery)

**Пов’язані налаштування** · [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) · [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) · [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1) · [`Peak Shaving T1`](/settings/grid_peak_shaving#gen-peak-shaving-t1) · [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2) · [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2) · [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2) · [`Peak Shaving T2`](/settings/grid_peak_shaving#gen-peak-shaving-t2) · [`Max. AC Input Power`](/settings/max_ac_input_power#gen-max-ac-input-power)

### Grid Peak-Shaving Power {#gen-grid-peak-shaving-power}

Цільова межа імпорту першого вікна.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Grid Peak Shaving Power`
- **Display (LCD)** · `Grid peak-shaving → Peak-shaving power (kW)`
- **Інші назви** · `Grid Peak Shaving Power T1` · `Peak-Shaving Power` · `Grid Peak Shaving Power`

**Діапазон значень та умови.** Для добового вікна поле допускає 0–25,5 кВт з кроком 0,1 кВт за ввімкненого `Grid Peak-Shaving`. У тижневого інтервалу верхня межа 25,4 кВт. Це межі налаштування, фактична потужність залежить від установки. Виробник вказує для роботи Peak потужність понад 0,2 кВт. За кроку 0,1 кВт перше таке значення дорівнює 0,3 кВт.

**Логіка роботи**

- **Яке вікно діє.** У разі збігу [`Peak Shaving T1`](/settings/grid_peak_shaving#gen-peak-shaving-t1) та [`Peak Shaving T2`](/settings/grid_peak_shaving#gen-peak-shaving-t2) інвертор бере потужність і пороги першого вікна разом. При активному тижневому графіку перевірте відповідний запис дня.
- **Два напрямки.** При навантаженні понад ціль потрібна допомога батареї. За меншого споживання і активного резерву вільна потужність може піти на заряд. Порівняння з [`Max. AC Input Power`](/settings/max_ac_input_power#gen-max-ac-input-power) є в калькуляторі.

**Приклад.** Якщо будинок споживає 7 кВт, а ціль імпорту 5 кВт, без сонця бракує 2 кВт. Коли BMS дозволяє розряд лише 1 кВт, фактичний імпорт може залишитися біля 6 кВт.

[Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=grid-peak-shaving-power,max-ac-input-power#gen-pairs)

[Що зміниться, якщо увімкнути чайник](/settings/max_ac_input_power#gen-example-max-ac-input-power-11)

**Пов’язані налаштування** · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) · [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) · [`Gen Rated Power`](/settings/gen_max_input_power_w#gen-gen-rated-power) · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) · [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1) · [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2)

### Start Peak-Shaving SOC 1 {#gen-start-peak-shaving-soc-1}

У першому щоденному вікні активує резерв при SOC, що дорівнює порогу або нижчий за нього.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Grid Peak Shaving SOC`
- **Display (LCD)** · `Grid peak-shaving → Start SOC1`
- **Інші назви** · `Grid Peak Shaving SOC` · `Start SOC1` · `Grid Peak Shaving Start SOC`

**Діапазон значень та умови.** Для першого добового вікна вище за `On-Grid Cut-Off SOC`, максимум 100%.

Значення має бути строго вище `On-Grid Cut-Off SOC`. Якщо нижня межа 30%, для першого вікна найменше доступне значення 31%. Вихід зазвичай на порозі плюс `Delta SOC`.

**Логіка роботи**

- **Перевірка рівності.** У першому добовому вікні потрібне значення вище [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc). У другому вікні й у тижневому записі рівність допускається. Після зміни нижньої межі старі значення варто перевірити заново.
- **Верхня межа.** При Start 98% і [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) 5 пунктів можливий вихід на 100%, бо SOC уже вищий за Start. При Start 100% пріоритет має умова ввімкнення і резерв може залишатися активним.
- **Тижневий графік.** За активного тижневого інтервалу відкрийте [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving). Потужність та обидві цілі зберігаються окремо для кожного з двох вікон дня.

**Разом із [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2)** · Різні умови збереження

При `On-Grid Cut-Off SOC` 30% перший добовий поріг зберігається від 31%, другий від 30%. Якщо активні обидва вікна, використовуються дані першого. Це пріоритет вікна незалежно від того, який поріг вищий.

**Разом із [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc)** · Як впливають пороги

В активному вікні звичайне завершення резерву потребує Start + Delta. На 40% при різниці 5 пунктів він вмикається, на 45% — знімається. Для Start нижче 100% діє також вихід на 100%.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=start-peak-shaving-soc-1,start-peak-shaving-soc-2#gen-pairs)

::: details Що перевірити · Start Peak-Shaving SOC 1

**Чи однаково працюють Start 98% та 100%?**

При 98% і `Delta SOC` 5 на 100% резерв знімається. При 100% навіть повна батарея задовольняє умову запуску. Струм може вже дорівнювати нулю.

**Використовується інше значення**

Звірте час обох вікон. При перекритті застосовуються потужність і поріг першого. При [`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) базові значення не описують активний запис дня. Якщо раніше змінювали On-Grid Cut-Off, старі пороги можуть зберегтися до наступного редагування.

:::

[Як змінюється резерв при однаковому SOC](/settings/grid_peak_shaving#gen-example-grid-peak-shaving-15) · [Перевірити пару порогів](/settings/delta_soc_voltage?check=2#guide-limits) · [Розрахувати поріг повернення](/settings/delta_soc_voltage?delta=0#guide-delta)

**Пов’язані налаштування** · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) · [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1) · [`Peak Shaving T1`](/settings/grid_peak_shaving#gen-peak-shaving-t1) · [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2)

### Start Peak-Shaving Volt 1 {#gen-start-peak-shaving-volt-1}

Визначає початок резерву в першому вікні за напругою.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Grid Peak Shaving Voltage`
- **Display (LCD)** · `Grid peak-shaving → Start Volt1`
- **Інші назви** · `Grid Peak Shaving Voltage` · `Start Volt1` · `Grid Peak Shaving Start Voltage`

**Діапазон значень та умови.** 40–59 В і строго вище `On-Grid Cut-Off Volt`.

Значення має бути вище `On-Grid Cut-Off Volt`. При старті 50,0 В та [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) 2,0 В резерв вмикається при 50,0 В або менше й припиняється від 52,0 В.

**Логіка роботи**

- **За якої умови.** Застосовується у вікні [`Peak Shaving T1`](/settings/grid_peak_shaving#gen-peak-shaving-t1), коли керування здійснюється за напругою. Зміна [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) у цьому випадку не змінює порога.
- **Між порогами.** Якщо резерв увімкнувся на 50 В, а [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) становить 2 В, на 51 В він зберігається. При зниженні з 53 В до 51 В без попереднього запуску резерв ще не потрібен.

**Разом із [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)** · Як впливають пороги

Коли поріг активного вікна становить 50 В, а різниця 3 В, запит резерву знімається від 53 В. У межах 50,1–52,9 В важливий попередній стан.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=start-peak-shaving-volt-1,delta-voltage#gen-pairs)

::: details Що перевірити · Start Peak-Shaving Volt 1

**Чому на 51 В результат різний?**

При Start 50 В і `Delta Voltage` 2 В після падіння до 50 В резерв зберігається до 52 В. Якщо напруга лише впала з 53 до 51 В, запуску ще не було.

**Використовується інше значення**

Звірте час обох вікон. При перекритті застосовуються потужність і поріг першого. При `Weekly Schedule` базові значення не описують активний запис дня. Якщо раніше змінювали On-Grid Cut-Off, старі пороги можуть зберегтися до наступного редагування.

:::

[Коли діє резерв за напругою](/settings/grid_peak_shaving#gen-example-start-peak-shaving-volt-1-16) · [Перевірити пару порогів](/settings/delta_soc_voltage?check=4#guide-limits) · [Розрахувати поріг повернення](/settings/delta_soc_voltage?delta=5#guide-delta)

**Пов’язані налаштування** · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) · [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2) · [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt)

### Grid Peak-Shaving Power 2 {#gen-grid-peak-shaving-power-2}

Задає межу імпорту для другого вікна незалежно від потужності першого.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Grid Peak Shaving Power Period 1`
- **Інші назви** · `Grid Peak Shaving Power T2` · `Grid Peak Shaving Power Period 1`

Межі та крок спільні з [Grid Peak-Shaving Power](#gen-grid-peak-shaving-power). Якщо вікна накладаються, на час перетину діє перша межа, навіть коли для T2 задано менше значення.

За перекриття вікон інвертор бере весь набір першого, навіть якщо в другому ліміт менший. За межами першого, коли друге ще відкрите, почне діяти другий набір.

**Логіка роботи**

- **Коли ігнорується.** Перевірте [`Peak Shaving T2`](/settings/grid_peak_shaving#gen-peak-shaving-t2). За однакового початку і кінця другого вікна цей ліміт не діє. Якщо обидва вікна накладаються, пріоритет має [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power).
- **Чому в іншому списку написано Period 1.** У частині переліків відлік починається з нуля. Для цього підпису Period 1 відповідає другому вікну [`Peak Shaving T2`](/settings/grid_peak_shaving#gen-peak-shaving-t2). Звірте години та сусідні поля, щоб не змінити перше вікно.

**Приклад.** T1 діє з 16:00 до 19:00 з межею 5 кВт. T2 діє з 18:00 до 21:00 з межею 3 кВт. О 18:30 діє 5 кВт і пороги T1. О 19:00, якщо діє звичайний добовий графік, інвертор бере 3 кВт і пороги T2.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-peak-shaving-power-2,grid-peak-shaving#gen-pairs)

::: details Що перевірити · Grid Peak-Shaving Power 2

**Чи одразу почне діяти нижча потужність T2?**

При T1 до 16:00 і T2 з 15:00 до 18:00 другий набір вступає в дію о 16:00. До цього навіть нижча межа T2 не витісняє T1.

:::

**Пов’язані налаштування** · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2) · [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2) · [`Max. AC Input Power`](/settings/max_ac_input_power#gen-max-ac-input-power)

### Start Peak-Shaving SOC 2 {#gen-start-peak-shaving-soc-2}

У другому щоденному вікні запускає підтримку резерву на цьому рівні або нижче.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Grid Peak Shaving SOC Period 1`
- **Display (LCD)** · `Grid peak-shaving → Start SOC2`
- **Інші назви** · `Grid Peak Shaving SOC Period 1` · `Start SOC2`

**Діапазон значень та умови.** Для другого добового вікна від `On-Grid Cut-Off SOC` включно, максимум 100%.

У другому вікні допускається рівність з `On-Grid Cut-Off SOC`. Для обох вікон значення 100% здатне постійно утримувати запит резерву, поки вікно активне.

**Логіка роботи**

- **Приклад на межі.** При [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) 20% друге щоденне вікно може прийняти старт 20%. Для [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) потрібно щонайменше 21%. У [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving) рівність SOC дозволена. У всіх трьох випадках стартова напруга повинна бути строго вищою за [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt).
- **Спільний стан.** Обидва вікна використовують один стан резерву. Якщо на початку другого SOC між Start і Start плюс [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc), результат може залежати від попереднього вікна.
- **Після зміни межі.** Якщо підняти [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc), раніше введений Start може залишитися в меню. Повторний запис перевірятиметься вже за новою межею.

**Разом із [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc)** · Як впливають пороги

[Зв’язки з іншими налаштуваннями (7)](/settings/gen_working_modes?pair=start-peak-shaving-soc-2,start-peak-shaving-soc-1#gen-pairs)

::: details Що перевірити · Start Peak-Shaving SOC 2

**Чому однакові значення в T1 і T2 зберігаються по-різному?**

За `On-Grid Cut-Off SOC` 30% форма допускає 30% для другого вікна, а в першому потрібне більше значення. Це перевірка форми під час збереження.

:::

[Як змінюється резерв при однаковому SOC](/settings/grid_peak_shaving#gen-example-grid-peak-shaving-15) · [Перевірити пару порогів](/settings/delta_soc_voltage?check=3#guide-limits) · [Розрахувати поріг повернення](/settings/delta_soc_voltage?delta=0#guide-delta)

**Пов’язані налаштування** · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2) · [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2) · [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1)

### Start Peak-Shaving Volt 2 {#gen-start-peak-shaving-volt-2}

Другий поріг за напругою діє в межах другого вікна, якщо активне перше вікно не має переваги.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Grid Peak Shaving Voltage Period 1`
- **Display (LCD)** · `Grid peak-shaving → Start Volt2`
- **Інші назви** · `Grid Peak Shaving Voltage Period 1` · `Start Volt2`

Для обох вікон діє одна [нижня межа](#gen-start-peak-shaving-volt-1). Змінивши On-Grid Cut-Off Volt, звірте обидва пороги.

Як і в першому вікні, рівність з `On-Grid Cut-Off Volt` не допускається. Після підвищення нижньої межі розряду перевірте обидва пороги заново.

**Логіка роботи**

- **Коли діє.** Поки активне перше вікно, перемагає [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1). Коли залишається лише друге, діють його напруга та [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2).
- **Коли інвертор припиняє підтримувати резерв.** При 49 В і [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) 2 В резерв може запуститися на 49 В, а знятися на 51 В. За керування SOC перевіряйте [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2).

**Разом із [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)** · Як впливають пороги

[Зв’язки з іншими налаштуваннями (7)](/settings/gen_working_modes?pair=start-peak-shaving-volt-2,delta-voltage#gen-pairs)

::: details Що перевірити · Start Peak-Shaving Volt 2

**Що буде при зміні вікна?**

Зіставте поточну напругу з обома межами T2. Якщо вона між Start і Start + `Delta Voltage`, важливим може лишитися попередній стан резерву.

:::

[Коли діє резерв за напругою](/settings/grid_peak_shaving#gen-example-start-peak-shaving-volt-1-16) · [Перевірити пару порогів](/settings/delta_soc_voltage?check=4#guide-limits) · [Розрахувати поріг повернення](/settings/delta_soc_voltage?delta=5#guide-delta)

**Пов’язані налаштування** · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt)

### Peak Shaving T1 {#gen-peak-shaving-t1}

Це перше добове вікно, що дозволяє контроль піків. Початкова хвилина входить до вікна, кінцева — ні.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Peak Shaving T1`
- **Display (LCD)** · `Grid peak-shaving → Time 1`
- **Інші назви** · `Grid Peak Shaving T1`

**Діапазон значень та умови.** Крок 1 хв, час від 00:00 до 23:59. Години роботи стосуються саме цього режиму.

При накладанні двох інтервалів перший має перевагу за потужністю і порогами. Якщо діє `Weekly Schedule`, перевірте сьогоднішні інтервали.

**Логіка роботи**

- **Перевага T1.** Під час збігу T1 і T2 беруться [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) та відповідний [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) чи [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1). Менший ліміт другого вікна не виграє автоматично.
- **Якщо резерв не потрібний.** Поки батарея не досягла порога резерву, інші режими можуть продовжувати роботу. Сам колір інтервалу в графіку не доводить, що батарея заряджається.
- **Якщо ввімкнено план за днями.** Для цього режиму діє [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving). Для Peak окремі півгодинні дозволи не передбачені.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=peak-shaving-t1,grid-peak-shaving-power#gen-pairs)

::: details Що перевірити · Peak Shaving T1

**Коли T2 почне впливати на результат?**

При T1 з 08:00 до 12:00 і T2 з 11:00 до 15:00 до 12:00 використовуються параметри T1, а з 12:00 — T2. Обидва значення потужності не додаються.

:::

[Як змінюється резерв при однаковому SOC](/settings/grid_peak_shaving#gen-example-grid-peak-shaving-15) · [Чому одна хвилина змінює результат](/settings/ac_charge_t1_t2_t3#gen-example-time-1) · [Зіставити добові, тижневі та півгодинні інтервали](/settings/weekly_schedule#guide-schedules)

**Пов’язані налаштування** · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving)

### Peak Shaving T2 {#gen-peak-shaving-t2}

Це друге добове вікно, що дозволяє контроль піків. Інтервал 22:00–06:00 переходить через північ.

- **Меню GEN** · `Working Mode Setting → Grid Peak Shaving → Peak Shaving T2`
- **Display (LCD)** · `Grid peak-shaving → Time 2`
- **Інші назви** · `Grid Peak Shaving T2`

Для T2 діє [той самий формат часу](#gen-peak-shaving-t1). Перевірте, скільки хвилин цього інтервалу залишається поза T1.

**Логіка роботи**

- **Що змінюється після T1.** Якщо T2 іще триває, інвертор переходить до [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2) і порогів [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2) чи [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2). Запам’ятований стан резерву може перейти з попереднього вікна.

**Приклад.** Друге вікно має Start 40% і `Delta SOC` 5 пунктів. На 42% резерв, що був активним, може зберігатися. Для нового ввімкнення з вимкненого стану ще потрібне падіння до 40%.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=peak-shaving-t2,grid-peak-shaving-power#gen-pairs)

::: details Що перевірити · Peak Shaving T2

**Чи перерва між вікнами скидає стан резерву?**

Під час перерви команда резерву від цих вікон відсутня. На початку T2 між порогами може мати значення стан, який запам’ятався від T1.

:::

[Як змінюється резерв при однаковому SOC](/settings/grid_peak_shaving#gen-example-grid-peak-shaving-15) · [Чому одна хвилина змінює результат](/settings/ac_charge_t1_t2_t3#gen-example-time-1) · [Зіставити добові, тижневі та півгодинні інтервали](/settings/weekly_schedule#guide-schedules)

**Пов’язані налаштування** · [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving)

## Приклади роботи · GEN

### Як змінюється резерв при однаковому SOC {#gen-example-grid-peak-shaving-15}

Поріг Start SOC 40%, `Delta SOC` 5 пунктів. Усе відбувається всередині одного активного інтервалу. Backup і `Quick Charge` вимкнені.

| Ситуація | Що робить GEN | Як це пояснити |
| --- | --- | --- |
| Падіння з 60% до 42% | Резерв ще не активний | Батарея ще не досягла 40%. |
| Падіння до 40% | Вмикається резерв | Рівності вистачає для запуску. |
| Підйом до 42% | Резерв активний | Потрібно дійти до 45%. |
| Підйом до 45% | Резерв знято | Можуть повернутися інші запити. |

При Start SOC 98% резерв у звичайній шкалі SOC знімається на 100%, навіть якщо 98 + 5 більше 100. При Start SOC 100% перевірка запуску спрацьовує першою навіть на 100%. Це не означає, що повна батарея прийматиме струм.

### Коли діє резерв за напругою {#gen-example-start-peak-shaving-volt-1-16}

`On-Grid Cut-Off Volt` 48,0 В, Start Peak-Shaving Volt 50,0 В, `Delta Voltage` 2,0 В.

| Ситуація | Що робить GEN | Як це пояснити |
| --- | --- | --- |
| 50,1 В під час падіння | Ще очікує | Стартовий поріг не досягнуто. |
| 50,0 В | Запит резерву | Поріг досягнуто. |
| 51,0 В після запуску | Залишається активним | Верхня межа ще не досягнута. |
| 52,0 В | Звичайне завершення | До нижньої межі додано 2,0 В. |

Після ввімкнення потужного навантаження напруга може короткочасно впасти. Зіставляйте покази під навантаженням і після його зняття. При виборі SOC у цьому розрахунку діють інші пороги.

### Матеріали виробника {#gen-reference}

- [Grid Peak-Shaving та AC Charge · PDF, с. 38](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=38)
- [Екран Grid peak-shaving · PDF, с. 38](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=38)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

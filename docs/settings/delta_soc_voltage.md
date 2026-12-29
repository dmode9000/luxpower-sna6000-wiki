---
only: [GEN]
outline: [2, 3]
---

# Delta SOC / Delta Voltage (Коли заряд або розряд відновиться)

## Призначення

Дельта визначає, наскільки має змінитися рівень заряду або напруга для повторного спрацювання. При переході з 40% до 45% різниця становить 5 відсоткових пунктів.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Delta SOC і Delta Voltage](/settings/delta_soc_voltage#guide-delta) · [Межі та рівності](/settings/delta_soc_voltage#guide-limits)

[`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) · [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)

## Логіка роботи

### Коли інвертор змінить рішення {#guide-delta}

На 43% один GEN може поповнювати резерв, а другий уже працювати за звичайним графіком. Щоб зрозуміти різницю, згадайте, який поріг батарея пройшла останнім.

#### Перевірте обидва напрямки

Виберіть умову, задайте її межу й подивіться, що зміниться після спрацювання. Зміна режиму повертає приклад для цього поля. Введені числа не записуються в інвертор. Розрахунок стосується лише вибраної умови в усталеному режимі, коли вимірювання дійсні.

<GenExample kind="delta" />

#### Де різниця додається, а де віднімається

| Умова | Що відбувається на межі | Коли ця умова зміниться знову |
| --- | --- | --- |
| Grid Peak Shaving | Резерв вмикається на Start або нижче. | Від Start + Delta. Для SOC є виняток біля 100%. |
| Forced Discharge | На Stop або нижче запит розряду припиняється. | Після зупинки зазвичай від Stop + Delta. Потрібні чинний розклад і дозвіл батареї. |
| On-Grid / Off-Grid Cut-Off | При досягненні нижнього порога діє обмеження відповідного розряду. | На порозі плюс Delta знімається саме ця умова. Окремий запит на відновлення заряду може зникнути раніше. |
| Dark Start | На автономному порозі або нижче фіксується низький заряд. | Поріг Off-Grid плюс Delta. Для фактичного відновлення важливі джерело й час. |
| System Charge SOC / Volt Limit | При досягненні загальної межі місцевий дозвіл заряду зникає. | Зазвичай на межі мінус Delta або нижче. Дозвіл не запускає заряд самостійно. |
| AC Charge у Time та Charge First (PV) | За напругою пріоритет закінчується на верхній цілі. | Зазвичай ціль мінус Delta Voltage. За SOC достатньо опуститися нижче цілі. Після роботи можлива пауза. |

#### Де діють власні пороги

При [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) 30% та [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) 60% у режимі SOC новий запит виникає нижче 30%. Після зупинки на 60% зниження до 55% його не поверне. У Time + SOC додатково потрібні дозволені години. За напругою в обох порогових режимах рівності зі Start достатньо.

Generator, [`Smart Load`](/settings/smart_load#gen-smart-load) і [`AC Couple`](/settings/ac_couple#gen-ac-couple) мають власні пари Start та End. У `Smart Load` мінімальна відстань між значеннями SOC дорівнює 5 пунктам. Якщо змінити `Delta SOC` з 5 на 10, пара 80% і 75% не перетвориться на 80% і 70%.

#### Що буде з недосяжною межею

Start Peak-Shaving SOC 98% і `Delta SOC` 5 пунктів дають 103% арифметично, але на 100% контролер уже знімає цей резерв. Для Start 100% спершу виконується перевірка запуску, тому резерв може залишатися. Для звичайного повторного запуску [`Forced Discharge`](/settings/forced_discharge_enable#guide-forced) на таке саме округлення розраховувати не можна.

> [!NOTE]
> Окремо оцініть наслідок для всіх режимів. Збільшення `Delta SOC` з 5 до 10 при Start Peak 40% піднімає вихід із резерву з 45% до 50%. Одночасно при [`System Charge SOC Limit`](/settings/system_charge_soc_limit#gen-system-charge-soc-limit) 90% повернення дозволу заряду зсувається з 85% до 80%.

[Перевірити сумісність двох введених порогів](/settings/delta_soc_voltage#guide-limits) · [Змінити Delta SOC у спільному розкладі](/settings/gen_working_modes#guide-examples)

**Див. також** · [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [Спільна робота режимів](/settings/gen_working_modes#guide-examples) · [Grid Peak Shaving](/settings/grid_peak_shaving#guide-peak) · [Батарея та пороги](/settings/battery_type#guide-battery) · [Forced Discharge](/settings/forced_discharge_enable#guide-forced)

### Коли поріг уже спрацьовує {#guide-limits}

Чи достатньо рівно 40%? Відповідь залежить від режиму та того, чи він уже працював.

Якщо обидва параметри вже збереглися, а режим не повертається, скористайтеся [розрахунком повторного спрацювання](/settings/delta_soc_voltage#guide-delta).

#### Перевірте свою пару порогів

<GenExample kind="limits" />

Перевіряються межі й співвідношення двох значень. На реальну дію впливають також тип АКБ, розклад та інші дозволи. Наведені числа не є рекомендаціями для вашої батареї.

#### Що буде точно на порозі

| Функція | Коли починається | Коли припиняється |
| --- | --- | --- |
| AC Charge · SOC | Строго нижче Start. У Time достатньо бути нижче Stop. | На Stop або вище. |
| AC Charge · Voltage | На Start або нижче у режимі з порогами. | На Stop або вище. |
| Generator | Строго нижче Start за обраним показником — SOC або напругою. | На End або вище, також наприкінці вікна. |
| Grid Peak-Shaving | На Start або нижче. | Зазвичай від Start + Delta. Для 100% є виняток. |
| Smart Load | На Start або вище за виконання інших умов. | На End або нижче. При Grid Always On діє виняток. |
| AC Couple | На Start або нижче. | На End або вище, якщо поріг досяжний. |
| Forced Discharge | Повторний дозвіл зазвичай від Stop + Delta. | На Stop або нижче. |
| System Charge SOC Limit | Відновлення зазвичай на Limit − Delta або нижче. | На Limit або вище. |

#### Що означає «між порогами»

При резерві 40% і `Delta SOC` 5 пунктів на рівні 43% можливі обидва стани. Після падіння з 60% резерв ще не потрібний. Після зростання з 39% він зберігається до 45%. Це називається гістерезисом. Він запобігає перемиканню через невеликі коливання.

#### Недосяжний поріг може діяти у два боки

Якщо Generator має [`Charge Start SOC`](/settings/gen_charge_start_stop#gen-charge-start-soc) 0%, для нового запуску потрібен був би від’ємний SOC. Такий запуск не відбудеться. Натомість `System Charge SOC Limit` 101% означає, що на повному заряді саме ця умова не зупинить заряд. Це два різні параметри. Не всі поля дозволяють задати такі значення. Час, інші обмеження та захисти батареї зберігаються.

#### Чому одне й те саме число іноді не зберігається

Окреме поле може приймати значення лише з огляду на вже збережене сусіднє поле. Якщо у `Smart Load` зараз Start 80% та End 70% і потрібно перенести обидва пороги до 65% та 55%, спершу зменшують End. Інакше нові 65% виявляться нижчими за старі 70%. При підвищенні обох меж почніть зі Start.

**LuxCloud** показує межі форми. **Контролер** перевіряє сумісність збережених значень. Наприклад, у [формі AC Couple](/settings/delta_soc_voltage?check=9#guide-limits) старт 90% поза діапазоном, а [контролер](/settings/delta_soc_voltage?check=20#guide-limits) може прийняти 90% разом з кінцем 95%. Наявність значення в пам’яті не гарантує, що його пропонує меню або що батарея його досягне.

**Додаткові перевірки** · [AC Couple за напругою](/settings/delta_soc_voltage?check=21#guide-limits) · [Межі розряду за SOC](/settings/delta_soc_voltage?check=22#guide-limits) · [Межі розряду за напругою](/settings/delta_soc_voltage?check=23#guide-limits) · [Float та Absorb](/settings/delta_soc_voltage?check=24#guide-limits) · [Порядок точок V3 і V4](/settings/delta_soc_voltage?check=25#guide-limits)

#### Чого не показує результат «правильно»

Можна успішно зберегти Start 30% і Stop 60%, але на самих 30% новий запит AC за SOC не виникне. Можна зберегти Start Peak 100% і не отримати звичайного виходу з резерву. Перевірка значень та перевірка стану в роботі відповідають на різні запитання.

**Див. також** · [Спільна робота режимів](/settings/gen_working_modes#guide-examples) · [Автоматичні зміни](/settings/gen_working_modes#guide-changes) · [Батарея та пороги](/settings/battery_type#guide-battery)

## Налаштування

### Delta SOC {#gen-delta-soc}

Різниця між відсотками зупинки та повторного дозволу. Типове значення — 5 відсоткових пунктів.

- **Меню GEN** · `Battery Setting → Discharging → Battery SOC Hysteresis`
- **Інші назви** · `Battery SOC Hysteresis` · `Discharge Resume SOC (%)`

**Діапазон значень та умови.** Від 5 до 80 відсоткових пунктів з кроком 1. Це різниця між порогами. Звичайне початкове значення становить 5 пунктів.

Різницю застосовують після того, як контролер уже змінив стан. Наприклад, після зупинки примусового розряду на 30% потрібно відновити заряд до 35%, якщо різниця становить 5 пунктів. Надто мала різниця може повернутися до 5 пунктів після перезапуску.

**Логіка роботи**

- **Чому збільшення дельти іноді скорочує очікування.** Для [`System Charge SOC Limit`](/settings/system_charge_soc_limit#gen-system-charge-soc-limit) різниця, що перевищує ціль, замінюється на 5 пунктів. Для [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) при старті нижче 100% повна батарея може зняти резерв і до розрахункової суми. Ці винятки не поширюються автоматично на [`Stop Discharge SOC`](/settings/stop_discharge_soc#gen-stop-discharge-soc).
- **Коли додають.** Для відновлення [`Stop Discharge SOC`](/settings/stop_discharge_soc#gen-stop-discharge-soc), завершення підтримання резерву [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) і виходу зі стану низького SOC у [`Dark Start`](/settings/dark_start#gen-dark-start) перевіряють підйом від нижньої межі.
- **Коли віднімають.** Для повернення загального дозволу [`System Charge SOC Limit`](/settings/system_charge_soc_limit#gen-system-charge-soc-limit) SOC має знизитися від верхньої межі. За зміни різниці перевірте обидва напрямки.
- **Де діють власні межі.** [`Charge Start SOC`](/settings/gen_charge_start_stop#gen-charge-start-soc) і [`Charge End SOC`](/settings/gen_charge_start_stop#gen-charge-end-soc), як і пара `Smart Load`, задають власний проміжок. Для [`Stop Charge First SOC`](/settings/stop_charge_first_soc#gen-stop-charge-first-soc) достатньо спуститися нижче цілі при активному вікні.
- **Виняток для заряду від AC.** При низькому рівні [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) окремий відновлювальний запит AC має фіксовану різницю 3 пункти. Для пріоритету PV при низькому SOC за [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) застосовується налаштована різниця.

**Приклад.** При [`Stop Discharge SOC`](/settings/stop_discharge_soc#gen-stop-discharge-soc) 30% та `Delta SOC` 5 пунктів відновлення можливе від 35%. Для загальної верхньої межі заряду 90% ті самі 5 пунктів віднімаються. Поріг повторного дозволу заряду дорівнює 85%.

**Разом із [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving)** · Як впливають пороги

Для тижневого графіка беріть Start з активного інтервалу. [Приклад переходу з 40% до 45% та виняток для повного заряду](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1).

**Разом із [`Weekly Forced Discharge`](/settings/weekly_schedule#gen-weekly-forced-discharge)** · Як впливають пороги

Після досягнення нижнього порога потрібен підйом на задану різницю. При 30% і 5 пунктах повторний дозвіл можливий від 35%. Чинне вікно і загальні дозволи перевіряють окремо.

[Зв’язки з іншими налаштуваннями (17)](/settings/gen_working_modes?pair=delta-soc,stop-charge-first-soc#gen-pairs)

::: details Що перевірити · Delta SOC

**Що зміниться одночасно в кількох режимах?**

При збільшенні різниці з 5 до 10 пунктів після `Stop Discharge SOC` 30% потрібно вже 40% замість 35%. Для повернення дозволу за `System Charge SOC Limit` 90% потрібно 80% замість 85%.

:::

[Як змінюється резерв при однаковому SOC](/settings/grid_peak_shaving#gen-example-grid-peak-shaving-15) · [Чому заряд зупиняється раніше або пізніше цілі](/settings/stop_ac_charge_soc#gen-example-stop-ac-charge-soc-13) · [Розрахувати поріг повернення](/settings/delta_soc_voltage?delta=0#guide-delta)

**Пов’язані налаштування** · [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) · [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) · [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) · [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) · [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2)

### Delta Voltage {#gen-delta-voltage}

Різниця між порогами вимкнення та відновлення за напругою.

- **Меню GEN** · `Battery Setting → Discharging → Battery Voltage Hysteresis`
- **Інші назви** · `Battery Voltage Hysteresis` · `Discharge Resume Volt` · `Discharge Resume Volt (V)`

**Діапазон значень та умови.** Від 2,0 до 10,0 В із кроком 0,1 В. Різниця застосовується до порога відповідного режиму.

При різниці 2 В примусовий розряд, що припинився на 48 В, зазвичай знову дозволяється від 50 В. Для загальної межі заряду 56 В повторний дозвіл очікується на 54 В або нижче. Ця різниця не підміняє окремі пари Start та End для генератора чи `Smart Load`.

**Логіка роботи**

- **Приклад для трьох режимів.** За різниці 2,0 В верхня межа [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit) 56,0 В дає повернення при 54,0 В. Нижня межа [`Stop Discharge Volt`](/settings/stop_discharge_volt#gen-stop-discharge-volt) 48,0 В — при 50,0 В. Для [`Smart Load Start Volt`](/settings/smart_load_start_stop#gen-smart-load-start-volt) та [`Smart Load End Volt`](/settings/smart_load_start_stop#gen-smart-load-end-volt) діють дві власні уставки. Збільшення загальної різниці не пересуває цю пару.
- **Заряд.** Для [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) у Time і для [`Stop Charge First Volt`](/settings/stop_charge_first_volt#gen-stop-charge-first-volt) звичайний повторний дозвіл виникає на цілі мінус різниця або нижче. У Time + Voltage [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge) чекає [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt).
- **Розряд і резерв.** Для [`Stop Discharge Volt`](/settings/stop_discharge_volt#gen-stop-discharge-volt) та завершення резерву [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1) різниця додається до нижньої межі. У [`AC Couple`](/settings/ac_couple#gen-ac-couple) діють власні Start і End.
- **Фіксовані відступи.** Відновлювальний запит від AC після [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) знімається на 2 В вище. Сонячний пріоритет при низькій напрузі перевіряє [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt) мінус 3 В і мінус 2 В. Обидві перевірки мають власні відступи.

**Приклад.** Після зупинки примусового розряду при 48 В і різниці 2 В повернення напруги до 49,9 В ще недостатньо. При 50 В ця умова виконана. Інші обмеження можуть і далі забороняти розряд.

**Разом із [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving)** · Як впливають пороги

[Приклад із порогом 50 В](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1) показує, чому однакова напруга під час заряду й розряду може давати різний результат.

**Разом із [`Weekly Forced Discharge`](/settings/weekly_schedule#gen-weekly-forced-discharge)** · Як впливають пороги

При зупинці на 48 В і різниці 3 В новий дозвіл за напругою з’являється від 51 В. Повторний старт можуть затримати інші умови.

[Зв’язки з іншими налаштуваннями (20)](/settings/gen_working_modes?pair=delta-voltage,start-peak-shaving-volt-1#gen-pairs)

::: details Що перевірити · Delta Voltage

**Чому після зміни різниці запуск генератора той самий?**

Генератор перевіряє свої Start і End. Водночас після зупинки `Forced Discharge` на 48 В зміна `Delta Voltage` з 2 до 3 В пересуває повторний дозвіл із 50 до 51 В.

:::

[Чи достатньо рівно 49,0 В](/settings/ac_charge_enable#gen-example-start-ac-charge-volt-14) · [Три напруги з різним призначенням](/settings/absorb_voltage#gen-example-absorb-voltage-21) · [Розрахувати поріг повернення](/settings/delta_soc_voltage?delta=5#guide-delta)

**Пов’язані налаштування** · [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) · [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2) · [`Dark Start`](/settings/dark_start#gen-dark-start)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

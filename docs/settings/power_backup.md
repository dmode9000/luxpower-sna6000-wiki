---
only: [GEN]
outline: [2, 3]
---

# Power Backup / Seamless EPS switching (Резервний вихід LOAD)

## Призначення

Розгляньте окремо живлення виходу LOAD, час перемикання та запит переходу в автономний режим.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Резервний вихід EPS](/settings/power_backup#guide-eps)

[`Power Backup`](/settings/power_backup#gen-power-backup) · [`Seamless EPS switching`](/settings/power_backup#gen-seamless-eps-switching) · [`Go to off-grid`](/settings/power_backup#gen-go-to-off-grid)

## Логіка роботи

### EPS · резервний вихід LOAD {#guide-eps}

`Power Backup` керує можливістю живити резервні кола. [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) зберігає заряд для моменту відключення.

#### Що змінюється, коли зникає мережа

Живлення від інвертора зможуть отримати кола, фізично підключені до резервного виходу. При SOC 28%, мережевому порозі 30% і автономному 15% інвертор міг уже не розряджати АКБ за наявності мережі. Після її зникнення заряд ще доступний для EPS.

Якщо автономний поріг також дорівнює 30%, при 28% звичайний розряд для EPS може бути заблокований. Навіть за достатнього SOC роботу можуть обмежити пускова потужність приладу, струм батареї чи BMS.

> [!NOTE]
> Додаткові позначення фаз або каналів у системі не означають кількох незалежно керованих виходів LOAD на одному однофазному GEN.

#### Три різні ситуації

| Питання | Що перевірити |
| --- | --- |
| У батареї 90%, але при відключенні будинок згас | Чи підключені потрібні кола до LOAD, чи діє Power Backup і чи дозволено розряд. Battery Backup Mode відповідає за запас енергії. |
| Живлення повернулося з перервою | Seamless EPS switching скорочує паузу. Якщо навантаження перевищує можливості EPS або пусковий струм завеликий, він не усуне перевантаження. |
| Батарея відсутня, але є сонце | PV Grid Off може дозволити автономне живлення від панелей. Запасу на час падіння генерації в такій схемі немає. |

Один GEN цієї серії має один однофазний резервний вихід LOAD. Призначення йому Phase S або Phase T у групі змінює фазу цього виходу, а не кількість виходів.

#### Коли споживання не збігається з потужністю LOAD

Якщо частина будинку під’єднана перед GRID, у ній може зникнути живлення при справному EPS. Лише прилади в резервній частині визначають навантаження на LOAD після відключення. Для двигунів враховуйте також короткий пусковий струм.

**Див. також** · [Backup Mode](/settings/battery_backup_mode#guide-backup) · [Батарея та пороги](/settings/battery_type#guide-battery) · [Паралельна робота](/settings/set_system_type#guide-parallel)

## Налаштування

### Power Backup {#gen-power-backup}

Дозволяє живлення споживачів через вихід LOAD у разі зникнення мережі.

- **Меню GEN** · `Application Setting → Eps Output → EPS Enable`
- **Display (LCD)** · `Advanced → Offgrid output`
- **Інші назви** · `EPS Enable` · `Offgrid Output`

`Power Backup` стосується виходу LOAD. `Battery Backup Mode` зберігає запас енергії, а `Seamless EPS switching` впливає на перехід між джерелами. Для роботи від батареї важливі також [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) або [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) та дозвіл BMS на розряд.

**Логіка роботи**

- **Чому резерв SOC ще не дає напруги на LOAD.** [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) зберігає заряд, а Power Backup дозволяє роботу резервного виходу. При низькому SOC додатково діє [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc). Після відсічення заряду трохи вище цієї межі може ще бракувати для повторного пуску.
- **Коли немає батареї.** Для роботи від самих панелей потрібні також [`PV Grid Off`](/settings/pv_grid_off#gen-pv-grid-off) та достатня сонячна потужність. Швидке перемикання не допоможе, якщо джерелу бракує потужності.

**Приклад.** Мережа зникла при SOC 30%, автономний поріг становить 15%. Якщо інших обмежень немає, на LOAD доступно приблизно 15 відсоткових пунктів заряду. За порога 30% такого запасу немає.

[Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=power-backup,go-to-off-grid#gen-pairs)

::: details Що перевірити · Power Backup

**Чи потрібен Battery Backup Mode для живлення LOAD?**

Це різні завдання. `Power Backup` відповідає за роботу резервного виходу, `Battery Backup Mode` — за запас енергії до відключення. Перевірте обидва окремо.

:::

[Що відбудеться при втраті мережі](/settings/power_backup#gen-example-normal-standby-2)

**Пов’язані налаштування** · [`Go to off-grid`](/settings/power_backup#gen-go-to-off-grid) · [`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) · [`Seamless EPS switching`](/settings/power_backup#gen-seamless-eps-switching) · [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) · [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) · [`Normal / Standby`](/settings/standby#gen-normal-standby) · [`Backup SOC`](/settings/battery_backup_mode#gen-backup-soc)

### Seamless EPS switching {#gen-seamless-eps-switching}

Скорочує перерву живлення на LOAD при зникненні мережі.

- **Меню GEN** · `Application Setting → Eps Output → Seamless Switch`
- **Display (LCD)** · `Advanced → Seamless switch`
- **Інші назви** · `Seamless Switch` · `Seamless Switching`

**Діапазон значень та умови.** У паспорті для переходу UPS зазначено менш як 20 мс. Сумісність конкретного споживача з такою перервою залежить від його блока живлення та умов переходу.

Якщо резервний вихід дозволений, інвертор намагається швидше перевести його з мережі на автономне живлення. За нестабільної напруги можливі часті перемикання. Час переходу та здатність батареї витримати пусковий струм — різні умови.

**Логіка роботи**

- **Після зміни джерела.** При запуску з увімкненим [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) інвертор може скинути швидке перемикання. Якщо після повернення до звичайної схеми змінилася тривалість перерви, окремо звірте цей перемикач і [`Power Backup`](/settings/power_backup#gen-power-backup).
- **Режим джерела.** Після переходу на [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) перевірте цей дозвіл повторно. Він може скинутися під час ініціалізації, хоча його було ввімкнено раніше.

**Приклад.** Після зникнення мережі LOAD залишився без живлення. Спочатку перевірте, чи дозволено `Power Backup` і чи доступна енергія. Швидкість переходу має значення лише тоді, коли є на що перейти.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=seamless-eps-switching,micro-grid#gen-pairs)

::: details Що перевірити · Seamless EPS switching

**Чому годинник на приладі скинувся, а світло залишилося?**

Прилади по-різному витримують коротку перерву. Відрізніть одноразове перезавантаження при переході від тривалої втрати LOAD через перевантаження або батарею.

:::

[Що відбудеться при втраті мережі](/settings/power_backup#gen-example-normal-standby-2)

**Пов’язані налаштування** · [`Power Backup`](/settings/power_backup#gen-power-backup) · [`Discharge Current Limit`](/settings/discharge_current_limit_adc#gen-discharge-current-limit) · [`Normal / Standby`](/settings/standby#gen-normal-standby) · [`Go to off-grid`](/settings/power_backup#gen-go-to-off-grid) · [`PV Grid Off`](/settings/pv_grid_off#gen-pv-grid-off)

### Go to off-grid {#gen-go-to-off-grid}

Запитує перехід на автономне живлення виходу LOAD, навіть коли мережа доступна.

- **Меню GEN** · `Application Setting → General → Go to off-grid`

Перевірте, що інвертор у Normal, `Power Backup` увімкнено, а доступної потужності достатньо. В автономному режимі діють `Off-Grid Cut-Off SOC` або `Off-Grid Cut-Off Volt` та обмеження BMS. Якщо батарея досягла порога відключення, а сонця недостатньо, живлення на LOAD може зникнути. Сама команда не запускає [`Dark Start`](/settings/dark_start#gen-dark-start).

**Логіка роботи**

- **Чому LOAD може залишитися без живлення.** Для переходу на автономну роботу потрібен доступний резервний вихід. Перевірте [`Power Backup`](/settings/power_backup#gen-power-backup), готовність батареї й межі [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) або [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt). Команда переходу не дає дозволу розряджати батарею нижче межі.
- **Що змінюється при переході.** Поки є мережа, нижню межу звичайного розряду задає [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc). Після переходу на автономне живлення важливий [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc). Якщо обрано Voltage, порівнюйте відповідні пороги напруги.

**Приклад.** До LOAD під’єднано холодильник, а бойлер живиться напряму від мережі. Перехід стосується холодильника. Бойлер залишиться на своїй мережевій лінії.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=go-to-off-grid,normal-standby#gen-pairs)

::: details Що перевірити · Go to off-grid

**Чи весь будинок перейде на батарею?**

Визначальне місце підключення навантажень. Окрема лінія перед входом GRID не стає частиною LOAD після команди. Для LOAD перевірте `Power Backup` і запас енергії.

:::

[Що відбудеться при втраті мережі](/settings/power_backup#gen-example-normal-standby-2) · [Як працює резервний вихід LOAD](/settings/power_backup#guide-eps)

**Пов’язані налаштування** · [`Normal / Standby`](/settings/standby#gen-normal-standby) · [`Power Backup`](/settings/power_backup#gen-power-backup) · [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) · [`Seamless EPS switching`](/settings/power_backup#gen-seamless-eps-switching) · [`PV Grid Off`](/settings/pv_grid_off#gen-pv-grid-off)

## Приклади роботи · GEN

### Що відбудеться при втраті мережі {#gen-example-normal-standby-2}

Резервні споживачі підключені до LOAD. Для кожного рядка припускаємо справну систему та допустиме навантаження.

| Ситуація | Що робить GEN | Як це пояснити |
| --- | --- | --- |
| Power Backup вимкнено | Резерв на LOAD не дозволено | Запас у батареї сам не активує вихід. |
| Power Backup увімкнено, батарея може віддавати струм | Можливий перехід на EPS | Seamless EPS switching впливає на перерву при перемиканні. |
| АКБ не встановлена, PV Grid Off увімкнено | Можлива робота від панелей | Потрібна достатня потужність навіть під час пуску приладів. |
| Вимкнено попередження про мережу | Змінюється індикація | Grid Loss Warning Clear не створює джерела енергії. |

Команда `Go to off-grid` запитує автономну роботу. У Standby перетворення енергії зупиняється. Для обслуговування обладнання жодна з цих команд не підтверджує відсутність напруги.

### Матеріали виробника {#gen-reference}

- [Розширені налаштування · PDF, с. 43](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=43)
- [Паспорт моделей 7K, 8K та 10K · PDF, с. 2](https://luxpowertek.com/wp-content/uploads/2025/08/GEN-LB-EU-7-10K-Datasheet-1.pdf#page=2)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

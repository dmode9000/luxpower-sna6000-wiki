---
only: [GEN]
outline: [2, 3]
---

# GEN Port Function / Micro-Grid (Вибір призначення порту GEN і запуск генератора)

## Призначення

Генератор, кероване навантаження і додатковий мережевий інвертор використовують спільний порт GEN. Вибір функції має відповідати фактичному підключенню.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Генератор](/settings/gen_port_function#guide-generator)

[`GEN Port Function`](/settings/gen_port_function#gen-gen-port-function) · [`Manual Generator Start`](/settings/gen_port_function#gen-manual-generator-start) · [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid)

## Призначення порту GEN

| Що підключено | Відповідна функція |
| --- | --- |
| Генератор | [`Generator`](/settings/gen_port_function#guide-generator) |
| Додатковий мережевий інвертор | [`AC Couple`](/settings/ac_couple#guide-ac-couple) |
| Керований споживач, наприклад бойлер | [`Smart Load`](/settings/smart_load#guide-smart-load) |

Окремо дивіться [`Manual Generator Start`](/settings/gen_port_function#gen-manual-generator-start). Запит на запуск, поява напруги генератора та фактичний заряд акумулятора — три різні події.

## Логіка роботи

### Generator · запуск і заряд {#guide-generator}

Дозвіл на запуск, працюючий двигун та реальний заряд батареї — три різні етапи.

#### Як відбувається автоматичний запуск

- Інвертор перевіряє, чи джерело потрібне, яка роль порту вибрана і чи відкрите одне з двох вікон. Якщо джерелом для GEN вибрано [`AC Couple`](/settings/ac_couple#gen-ac-couple) або порт віддано під [`Smart Load`](/settings/smart_load#gen-smart-load), стандартний автозапуск генератора блокується.
- При падінні нижче [`Charge Start SOC`](/settings/gen_charge_start_stop#gen-charge-start-soc) або [`Charge Start Volt`](/settings/gen_charge_start_stop#gen-charge-start-volt) формується запит запуску. Рівно на порозі нового запиту немає.
- Автоматика генератора має виконати запит. Інвертор очікує придатного джерела. Уже працюючий двигун не означає, що енергія надходить у батарею.
- Від доступної потужності віднімається навантаження. Заряд також обмежують струм генераторного заряду, загальні дозволи АКБ та BMS.
- При досягненні Charge End або закритті вікна формується запит зупинки. Далі враховуються затримки обладнання.

#### Чому ручний старт може відбутися пізніше

`Manual Generator Start` може залишитися в очікуванні за наявності мережі. Якщо мережа зникне, умови зміняться, і генератор може стартувати. Якщо запуск уже не потрібний, перевірте, чи скасовано ручний запит та чи не настав час автоматичного.

**Приклад.** Вікна автозапуску закриті, SOC дорівнює 80%, мережі немає. За наявності внутрішніх дозволів у ролі Generator ручний запит може запустити процедуру. Це ще не означає, що інвертор прийняв напругу й частоту джерела або вже заряджає батарею.

> [!WARNING]
> Порт GEN у ролі `Smart Load` може подавати напругу назовні. Перед зміною фізичної схеми потрібна перевірка монтажником. Під час обслуговування враховуйте можливість автоматичного запуску.

#### Якщо генератор підключено на GRID

При Micro-Grid інвертор обробляє цей вхід як інше джерело. Наприклад, ви змінили [`Max. AC Input Power`](/settings/max_ac_input_power#gen-max-ac-input-power), але заряд залишився тим самим. Перевірте [`Gen Rated Power`](/settings/gen_max_input_power_w#gen-gen-rated-power). Саме цей ліміт може діяти замість звичайного.

**Приклад.** Коли через порт надходить 1,2 кВт, локальний вхідний канал показує 1,2 кВт, а вихідний дорівнює нулю. При живленні Smart Load на 0,8 кВт показ з’являється на вихідному каналі. У Micro-Grid при розпізнаному джерелі загальний показ може стосуватися входу GRID, а окрема потужність AC Couple залишатися місцевою. Спершу встановіть роль порту і джерело показу.

#### Що відбудеться після ручного запуску

Якщо одночасно виконано умови автоматичного запуску, перевагу отримує автоматика. Ручний запит може скинутися, а двигун продовжить працювати. Якщо вручну скасувати запит при низькому SOC у відкритому вікні, автоматика може відразу знову попросити запуск.

При `Charge Start SOC` 30% та [`Charge End SOC`](/settings/gen_charge_start_stop#gen-charge-end-soc) 80% на рівні 30% нового автоматичного запуску ще немає. На 29% він уже можливий. Зростання до 40% не зупиняє цикл, а рівно 80% дає умову завершення. Це приклад із дозволеним часом і сумісним автоматичним запуском генератора.

#### Як відрізнити струм батареї від струму генератора

У паспорті GEN вказано 60 А для входу генератора. Інструкція окремо зазначає для прохідного реле 50 А сумарно на навантаження та заряд. Не використовуйте 60 А як дозволений струм через реле. До уточнення для своєї ревізії дотримуйтеся нижчої межі 50 А та всіх нижчих обмежень конкретної установки. Це змінний струм з боку генератора. [`Batt Charge Current Limit`](/settings/gen_charge_battery_current_a#gen-batt-charge-current-limit) задає постійний струм батареї.

Звірте розділ 3.7 у [посібнику, PDF с. 26](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=26) і таблицю GEN у [технічному паспорті GEN, с. 2](https://luxpowertek.com/wp-content/uploads/2025/08/GEN-LB-EU-7-10K-Datasheet-1.pdf#page=2).

#### Чому генератор працює, а заряд невеликий

Нехай `Gen Rated Power` становить 5 кВт, а будинок споживає 3 кВт. Залишається щонайбільше 2 кВт до втрат. При напрузі батареї 50 В та `Batt Charge Current Limit` 20 А заряд додатково обмежений приблизно 1 кВт. Зменшення навантаження будинку вже не збільшить цей ліміт. Звичайний [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) не замінює струмовий ліміт генератора.

#### Як розібрати невдалий запуск

Визначте, на якому етапі процес зупинився. Запит без роботи двигуна стосується керування запуском. Двигун працює, а джерело не прийняте — перевіряють напругу, частоту й роль порту. Джерело прийняте, а батарея не заряджається — оцінюють залишок після будинку, ціль і доступний струм АКБ.

**Див. також** · [Дозволи батареї](/settings/batt_charge_control#guide-bms) · [Max. AC Input Power](/settings/max_ac_input_power#guide-max-ac-input-power) · [Smart Load](/settings/smart_load#guide-smart-load) · [AC Couple](/settings/ac_couple#guide-ac-couple) · [Dark Start і DRY](/settings/dark_start#guide-dark-start)

## Налаштування

### GEN Port Function {#gen-gen-port-function}

Визначає роль спільного порту. Generator та `AC Couple` приймають енергію, `Smart Load` віддає її навантаженню.

- **Меню GEN** · `Gen Function → Smart Load → GEN Port Function`

Для звичайного Generator обидві інші ролі мають бути вимкнені. Сумісний інтерфейс може зберегти обидва перемикачі, але це не робить порт одночасно безпечним входом і виходом. Призначення має відповідати схемі підключення.

**Логіка роботи**

- **Як читати потужність порту.** У місцевому режимі вхідна потужність від генератора чи [`AC Couple`](/settings/ac_couple#gen-ac-couple) і вихідна потужність [`Smart Load`](/settings/smart_load#gen-smart-load) відповідають протилежним напрямкам одного потоку. За [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) або в паралельній групі джерело показу може змінитися. Додавання місцевого й загального показів може двічі врахувати одну потужність.
- **Взаємовиключення.** Для джерела на GEN вибирають Generator або [`AC Couple`](/settings/ac_couple#gen-ac-couple). Для керованого споживача використовують [`Smart Load`](/settings/smart_load#gen-smart-load). Якщо панель зберегла обидві ролі, за цим не можна визначити безпечний напрямок потоку. Узгодьте роль із реальною схемою.
- **Що не змінює роль.** [`Reuse of PV CT`](/settings/ct_meter_setting#gen-reuse-of-pv-ct) визначає облік потужності. [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode) визначає призначення сигнального контакту. Жоден із цих виборів не перетворює вхід GEN на керований вихід.
- **Автозапуск.** У звичайній схемі `AC Couple` і `Smart Load` блокують стандартний автозапуск генератора на цьому порту. Для генератора, підключеного до GRID, діють окремі умови [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid).
- **Чому в документах є 50 і 60 А.** У паспорті GEN вказано 60 А для входу генератора. Інструкція окремо зазначає для прохідного реле 50 А сумарно на навантаження та заряд. Не використовуйте 60 А як дозволений струм через реле. До уточнення для своєї ревізії дотримуйтеся нижчої межі 50 А та всіх нижчих обмежень конкретної установки. Це змінний струм з боку генератора. `Batt Charge Current Limit` задає постійний струм батареї.
- **Перед зміною ролі.** Generator та `AC Couple` очікують джерело на GEN. `Smart Load` подає живлення на цей самий порт. Не вмикайте `Smart Load`, якщо до GEN підключено генератор або мережевий інвертор. Зміну підключення має виконувати кваліфікований фахівець.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=gen-port-function,ac-couple#gen-pairs)

::: details Що перевірити · GEN Port Function

**Чи можна використовувати Smart Load та AC Couple водночас?**

Для одного порту це протилежні напрямки потужності. Два відмічені поля в застосунку не створюють другого порту. Потрібно звірити фактичну роль і схему підключення.

:::

[Коли потрібен другий CT](/settings/ct_meter_setting#gen-example-reuse-of-pv-ct-9) · [Коли автоматика попросить запуск](/settings/gen_charge_start_stop#gen-example-gen-port-function-22)

**Пов’язані налаштування** · [`Manual Generator Start`](/settings/gen_port_function#gen-manual-generator-start)

### Manual Generator Start {#gen-manual-generator-start}

Дає запит автоматиці на запуск генератора. Потрібен сумісний генератор із зовнішнім запуском.

- **Інші назви** · `Generator Manual Start` · `Cancel Manual Generator Start`

Запит може залишитися в очікуванні за наявності мережі й спрацювати пізніше, коли вона зникне. Інвертор може скинути його автоматично. Скасований ручний запит не забороняє запуск за окремим автоматичним розкладом.

**Логіка роботи**

- **Якщо команда зникла, а генератор працює.** Коли виконалися умови [`Generator Auto Start T1`](/settings/gen_time#gen-generator-auto-start-t1) або [`Generator Auto Start T2`](/settings/gen_time#gen-generator-auto-start-t2) і батарея потребує заряду, керування може перебрати автоматика. На наступній перевірці ручний запит очищується, а сигнал пуску може залишитися. Після скасування ручного запиту звірте пороги та чинне вікно.
- **Де підключено генератор.** У звичайній схемі потрібна налаштована батарея, роль Generator і відсутність придатної мережі. Вибрані [`Smart Load`](/settings/smart_load#gen-smart-load) або [`AC Couple`](/settings/ac_couple#gen-ac-couple) блокують звичайний шлях. Для [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) діють інші умови. У цьому режимі запит можливий і за придатного джерела на GRID.
- **Коли можливий запуск.** У звичайному режимі Generator без придатної мережі ручний запит може спрацювати поза [`Generator Auto Start T1`](/settings/gen_time#gen-generator-auto-start-t1) та [`Generator Auto Start T2`](/settings/gen_time#gen-generator-auto-start-t2), навіть якщо SOC вищий за поріг автозапуску. Потрібна придатна конфігурація порту.
- **Що має перевагу.** Коли одночасно потрібен автоматичний запуск, він може перебрати керування й очистити ручний запит. Після скасування перевірте [`Charge Start SOC`](/settings/gen_charge_start_stop#gen-charge-start-soc) або [`Charge Start Volt`](/settings/gen_charge_start_stop#gen-charge-start-volt) і час автозапуску.
- **Як перевірити результат.** Окремо перевірте, чи двигун запустився, чи інвертор прийняв джерело і чи батарея отримує струм. Лише останнє залежить також від [`Batt Charge Current Limit`](/settings/gen_charge_battery_current_a#gen-batt-charge-current-limit).
- **Скасування запиту.** Скасування `Manual Generator Start` прибирає ручну причину запуску. Якщо активна автоматика за [`Charge Start SOC`](/settings/gen_charge_start_stop#gen-charge-start-soc) або [`Charge Start Volt`](/settings/gen_charge_start_stop#gen-charge-start-volt), двигун може продовжувати роботу. Перевірте також власний контролер генератора.

**Приклад.** Ви подали ручний запит при справній мережі й не побачили запуску. Перед обслуговуванням генератора врахуйте, що запит може чекати на зникнення мережі. Дотримуйтеся процедури блокування автозапуску виробника.

**Разом із [`Generator Auto Start T1`](/settings/gen_time#gen-generator-auto-start-t1)** · Ручний запит поза розкладом

Ручний запит може діяти поза дозволеним часом автоматики. Якщо одночасно є підстава для автозапуску, автоматика може перебрати керування й очистити ручний запит.

[Зв’язки з іншими налаштуваннями (9)](/settings/gen_working_modes?pair=manual-generator-start,generator-auto-start-t1#gen-pairs)

::: details Що перевірити · Manual Generator Start

**Чому ручний запуск не означає заряд?**

Окремо перевірте проходження запиту на запуск, появу придатної напруги генератора та дозволи заряду. Якщо двигун працює, але всю потужність забирає будинок, струм АКБ може бути нульовим.

**Генератор не зупинився в кінці вікна**

Перевірте другий інтервал, ручний запит, стан мережі та власну автоматику двигуна. Зникнення запиту інвертора, припинення струму й механічна зупинка можуть статися в різний час.

**Двигун працює, а батарея не заряджається**

Спочатку перевірте, чи інвертор прийняв напругу й частоту джерела. Потім порівняйте доступну потужність із навантаженням та дозволений струм BMS. Запуск двигуна сам по собі не підтверджує приймання енергії.

:::

[Коли автоматика попросить запуск](/settings/gen_charge_start_stop#gen-example-gen-port-function-22)

**Пов’язані налаштування** · [`GEN Port Function`](/settings/gen_port_function#gen-gen-port-function) · [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) · [`AC Couple`](/settings/ac_couple#gen-ac-couple) · [`Smart Load`](/settings/smart_load#gen-smart-load) · [`Charge End SOC`](/settings/gen_charge_start_stop#gen-charge-end-soc)

### Micro-Grid {#gen-micro-grid}

Для схеми, де генератор живить вхід GRID замість звичайної мережі.

- **Меню GEN** · `Gen Function → Generator → Micro-grid`
- **Display (LCD)** · `Advanced → Micro-grid`

У цьому режимі інвертор може використовувати `Gen Rated Power` замість `Max. AC Input Power`, заряджати від генератора і блокувати експорт через GRID. Для генератора на окремому порту GEN ця опція не потрібна. Перед зміною перевірте схему та допустимість джерела.

**Логіка роботи**

- **Що перевірити саме після запуску.** Під час запуску з активним Micro-Grid можуть скинутися [`Overfrequency Load Reduction`](/settings/active_power_control#gen-over-frequency-load-reduction), [`DRMS`](/settings/protection_setting#gen-drms), [`Anti-Islanding`](/settings/protection_setting#gen-anti-islanding), [`Neutral Detect Enable`](/settings/protection_setting#gen-neutral-detect-enable), [`Seamless EPS switching`](/settings/power_backup#gen-seamless-eps-switching), [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable) та [`Grid Sell Back`](/settings/export_to_grid#gen-grid-sell-back). Контролер може виставити [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) на 100% і частотні межі на 45 та 65 Гц. Одразу після перемикання перелік змін може бути коротшим. Перед поверненням до мережі потрібна перевірка профілю та захистів фахівцем.
- **Перед поверненням до мережі.** Налаштування для генераторного джерела не можна переносити на загальну мережу без перевірки. Потрібна перевірка схеми, мережевого профілю та захистів монтажником.

[Зв’язки з іншими налаштуваннями (16)](/settings/gen_working_modes?pair=micro-grid,restart-inverter#gen-pairs)

::: details Що перевірити · Micro-Grid

**Чому змінився ліміт на вході GRID?**

Після зміни ролі входу звірте `Gen Rated Power`, дозвіл продажу та налаштування мережі. Повернення фізичної мережі й повернення її ролі в меню — різні події.

:::

[Коли автоматика попросить запуск](/settings/gen_charge_start_stop#gen-example-gen-port-function-22)

**Пов’язані налаштування** · [`Max. AC Input Power`](/settings/max_ac_input_power#gen-max-ac-input-power) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) · [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) · [`Gen Rated Power`](/settings/gen_max_input_power_w#gen-gen-rated-power) · [`GEN Port Function`](/settings/gen_port_function#gen-gen-port-function) · [`Manual Generator Start`](/settings/gen_port_function#gen-manual-generator-start) · [`AC Couple`](/settings/ac_couple#gen-ac-couple) · [`Smart Load`](/settings/smart_load#gen-smart-load) · [`Batt Charge Current Limit`](/settings/gen_charge_battery_current_a#gen-batt-charge-current-limit) · [`Generator Cool-Down Time`](/settings/gen_cool_down_time_min#gen-generator-cool-down-time) · [`Generator Boost`](/settings/gen_generator_boost#gen-generator-boost)

### Матеріали виробника {#gen-reference}

- [Навантаження генератора та керування запуском · PDF, с. 26](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=26)
- [Паспорт входу GEN · PDF, с. 2](https://luxpowertek.com/wp-content/uploads/2025/08/GEN-LB-EU-7-10K-Datasheet-1.pdf#page=2)
- [Умови запуску та зупинки · PDF, с. 27](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=27)
- [Розширені налаштування · PDF, с. 43](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=43)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

---
only: [GEN]
outline: [2, 3]
---

# Dark Start / Dry Contact Mode (Відновлення живлення й сухий контакт)

## Призначення

Під час відновлення живлення після глибокого розряду важливо відрізняти запуск алгоритму від призначення сухого контакту.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Dark Start і DRY](/settings/dark_start#guide-dark-start)

[`Dark Start`](/settings/dark_start#gen-dark-start) · [`Dark Start Window Start`](/settings/dark_start#gen-dark-start-start-time) · [`Dark Start Window End`](/settings/dark_start#gen-dark-start-end-time) · [`Dark Start Minimum Charge Power`](/settings/dark_start#gen-dark-start-minimum-charge-power) · [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode)

## Логіка роботи

### Dark Start · відновлення живлення {#guide-dark-start}

Коли батарея майже порожня, інвертор перевіряє, чи є джерело, яке допоможе їй відновитися.

#### Як обирається джерело

- За доступної звичайної мережі запит `Dark Start` скидається. Перемикач [`Go to off-grid`](/settings/power_backup#gen-go-to-off-grid) сам по собі такого запиту не створює.
- За відсутності мережі розпізнаний генератор має перевагу над [`AC Couple`](/settings/ac_couple#gen-ac-couple). Для джерела на GRID із Micro-Grid передбачений окремий варіант.
- Для генератора не застосовуються часові обмеження `Dark Start` для `AC Couple` та його перевірка мінімальної потужності. У генератора власні вікна запуску.

#### Коли батарея вважається розрядженою

За керування зарядом через SOC стан вмикається на [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) або нижче. Для зняття потрібен цей поріг плюс [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc). При 15% і різниці 5 пунктів низький заряд фіксується на 15%, а знімається від 20%. У режимі напруги використовується пара [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) та [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage). На це також впливає таймер.

#### Що якщо сонця замало

Для `AC Couple` інвертор перевіряє достатність заряду протягом серії вимірів. Потрібно більше половини успішних перевірок. При звичному інтервалі опитування це близько 10 хвилин перевірки і, за невдалої спроби, близько 30 хвилин паузи.

> [!WARNING]
> Функція `Dark Start` та `Dry Contact Mode` налаштовуються окремо. Запит відновлення не гарантує, що LOAD буде відключений. У посібнику GEN клеми DRY позначені як резервні. Перевірте можливості конкретної плати.

#### Навіщо тут сухий контакт

Якщо при відновленні заряду ввімкнуться всі споживачі будинку, джерелу може забракнути потужності навіть на заряд батареї. У сумісній схемі сигнал DRY керує зовнішнім контактором, який може від’єднати частину навантаження. Сам запит `Dark Start` не гарантує відсутності напруги на LOAD.

| Dry Contact Mode | Що означає |
| --- | --- |
| Default | Окремої дії для відновлення заряду немає. |
| Dark Start | Сигнал про стан відновлення. Саму функцію Dark Start потрібно дозволити окремо. |
| Smart Load | Сигнал для керованого навантаження. Сам по собі не змінює силову роль GEN. |
| Secondary Loads | Окремий сигнал для другорядних споживачів у резервному режимі. Для скидання потрібно 100 послідовних придатних звітів. Тривалість у секундах не визначена. |
| RSD | У цій конфігурації передавання сигналу швидкого відключення через DRY неактивне. |

Ці назви описують можливі функції контакту. Не на кожній панелі вони є пунктами вибору. Поки триває відновлення, звичайний [`Forced Discharge`](/settings/forced_discharge_enable#guide-forced) та [`Grid Peak Shaving`](/settings/grid_peak_shaving#guide-peak) можуть тимчасово не діяти, навіть якщо їхні перемикачі залишилися увімкненими.

#### Коли запит уже зник, а вихід не відновився

Зняття стану низького заряду, готовність EPS і перемикання зовнішніх споживачів є різними подіями. Якщо заряд від AC припинився на 18% при автономній межі 15%, то за `Delta SOC` 5 до порога 20% ще бракує двох пунктів. Звичайна мережа окремо скасовує сам запит `Dark Start`.

**Див. також** · [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [Генератор](/settings/gen_port_function#guide-generator) · [AC Couple](/settings/ac_couple#guide-ac-couple) · [Smart Load](/settings/smart_load#guide-smart-load)

## Налаштування

### Dark Start {#gen-dark-start}

Дозволяє особливий сценарій відновлення при низькому заряді та наявності придатного джерела енергії.

Доступна звичайна мережа скидає запит. Без неї розпізнаний генератор має перевагу над `AC Couple`. У Micro-Grid діє окрема перевірка. Вибір `Dark Start` для контакту DRY сам по собі не запускає алгоритм.

**Логіка роботи**

- **Нижня межа і повернення.** Для вибору між [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) та [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) використовується [`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control). При відновленні заряду враховується відповідна [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) або [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage). Тому дивитися лише на [`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control) недостатньо. [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode) визначає, чи передається стан назовні через DRY.
- **Що тимчасово припиняється.** Активний запит відновлення стримує [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable) та [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving). Якщо жодне придатне джерело не залишилося, запит скидається. Без мережі розпізнаний генератор має перевагу перед [`AC Couple`](/settings/ac_couple#gen-ac-couple).
- **Коли починається.** Потрібні доступне джерело та низький заряд. [`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control) обирає перевірку [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) або [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt). Звичайне відновлення визначається додаванням [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) або [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage) до нижньої межі.
- **Яке джерело діє.** Для `AC Couple` перевіряються вікно і [`Dark Start Minimum Charge Power`](/settings/dark_start#gen-dark-start-minimum-charge-power). Для розпізнаного генератора та генераторного живлення через [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) ці перевірки пропускаються.
- **Які режими відступають.** Поки є запит відновлення, звичайні [`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable) і [`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) блокуються. Перемикачі можуть залишитися ввімкненими. Втрата всіх придатних джерел скидає запит.

**Разом із [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode)** · Сигнал і алгоритм

Алгоритм `Dark Start` може формувати запит без призначення контакту. Якщо контакт має передати стан відновлення, потрібні відповідний режим DRY, активний `Dark Start` та сумісна плата.

**Разом із [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc)** · Як впливають пороги

Для виходу зі стану низького заряду контролер додає різницю до автономної межі. 15% і 5 пунктів дають 20%. Час і наявність джерела перевіряються окремо.

**Разом із [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)** · Як впливають пороги

Для виходу зі стану низького заряду контролер додає різницю до автономної межі. 46 В і 3 В дають 49 В. Час і наявність джерела перевіряються окремо.

[Зв’язки з іншими налаштуваннями (13)](/settings/gen_working_modes?pair=dark-start,dry-contact-mode#gen-pairs)

::: details Що перевірити · Dark Start

**Чи достатньо увімкнути Dark Start та Go to off-grid?**

Ще має виникнути стан низького заряду і з’явитися придатне джерело для відновлення. Наявна звичайна мережа скасовує цей запит.

:::

[Звідки береться енергія для відновлення](/settings/dark_start#gen-example-dark-start-26)

**Пов’язані налаштування** · [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) · [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt) · [`Dark Start Window Start`](/settings/dark_start#gen-dark-start-start-time) · [`Dark Start Window End`](/settings/dark_start#gen-dark-start-end-time) · [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode)

### Dark Start Window Start {#gen-dark-start-start-time}

Відкриває час перевірки можливості відновлення від `AC Couple`. Хвилина початку входить у вікно.

**Діапазон значень та умови.** Години від 00 до 23, хвилини від 00 до 59. Крок 1 хв. Це час доби для перевірки відновлення від `AC Couple`.

На звичайний генератор цей час не поширюється. Для нього діють власні вікна автозапуску. Початок пізніше закінчення означає перехід через північ.

**Логіка роботи**

- **Що перевіряється.** У гілці [`AC Couple`](/settings/ac_couple#gen-ac-couple) крім часу потрібні низький заряд, дозвіл [`Dark Start`](/settings/dark_start#gen-dark-start) і перевірка [`Dark Start Minimum Charge Power`](/settings/dark_start#gen-dark-start-minimum-charge-power). Вікна [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge) для цього не використовуються.

**Приклад.** Задано 08:00–16:00. О 07:59 перевірка від `AC Couple` ще не відкривається. О 08:00 вона вже можлива, але це не гарантує достатньої потужності.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=dark-start-start-time,ac-couple#gen-pairs)

::: details Що перевірити · Dark Start Window Start

**Як читати період 22:00–06:00?**

У такому вікні перевірка можлива і о 23:00, і о 05:00. Між 06:00 та 22:00 новий часовий дозвіл відсутній.

:::

[Звідки береться енергія для відновлення](/settings/dark_start#gen-example-dark-start-26)

**Пов’язані налаштування** · [`Dark Start Window End`](/settings/dark_start#gen-dark-start-end-time) · [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode)

### Dark Start Window End {#gen-dark-start-end-time}

Закриває вікно нової перевірки `AC Couple`. Хвилина завершення не входить у звичайний інтервал.

Формат часу такий самий, як у [Dark Start Window Start](#gen-dark-start-start-time). Якщо кінець задано на 07:00, остання хвилина звичайного вікна починається о 06:59.

Однаковий початок і кінець вимикають вікно. Після успішної перевірки достатності заряду вже сформований запит може діяти й після кінця інтервалу.

**Логіка роботи**

- **Що відбувається на межі.** Кінець часу припиняє нові спроби через [`AC Couple`](/settings/ac_couple#gen-ac-couple). Запит від розпізнаного генератора від цього часу не залежить.

**Приклад.** Початок 22:00, кінець 06:00. О 05:59 вікно ще відкрите. О 06:00 нова перевірка за цим інтервалом уже не почнеться.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=dark-start-end-time,ac-couple#gen-pairs)

::: details Що перевірити · Dark Start Window End

**Чому після завершення вікна ще є заряд?**

Кінець обмежує початок нової перевірки. Якщо джерело вже пройшло перевірку й відновлення триває, результат залежить також від стану батареї.

:::

[Звідки береться енергія для відновлення](/settings/dark_start#gen-example-dark-start-26)

**Пов’язані налаштування** · [`Dark Start`](/settings/dark_start#gen-dark-start) · [`Dark Start Window Start`](/settings/dark_start#gen-dark-start-start-time) · [`Dark Start Minimum Charge Power`](/settings/dark_start#gen-dark-start-minimum-charge-power) · [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode)

### Dark Start Minimum Charge Power {#gen-dark-start-minimum-charge-power}

Перевіряє, чи `AC Couple` справді дає достатній заряд для відновлення.

Під час відновлення заряд має бути достатнім більш ніж у половині перевірок. При нульовому порозі перевірку може пройти й нульова потужність. Ця умова не визначає запуск генератора і не обмежує заряд від мережі.

**Логіка роботи**

- **Як читати величину.** Для сервісного показу від 0 до 255 крок за оцінкою становить близько 100 Вт. Тоді 5 відповідає приблизно 500 Вт. Одиницю цього показу ще варто звірити для конкретного інтерфейсу. У групі інверторів контролер може брати сумарну потужність.
- **Чому половини вимірів недостатньо.** Для AC Couple за 1 200 вимірів потрібно щонайменше 601 раз досягти мінімуму. При 600 або менше починається пауза на 3 600 перевірок. При інтервалі 0,5 с це приблизно 10 хв оцінювання і 30 хв паузи. При нульовому мінімумі проходить і нульова потужність. Для звичайного генератора цієї перевірки немає.
- **Яку потужність враховано.** Порівнюється потужність, що фактично йде на заряд батареї, а не номінал стороннього інвертора. Велике навантаження будинку може залишити замало енергії для відновлення.
- **Виняток.** Для [`Dark Start`](/settings/dark_start#gen-dark-start) від генератора перевірка цього порога не використовується. Для `AC Couple` перевірте також [`Dark Start Window Start`](/settings/dark_start#gen-dark-start-start-time) і [`Dark Start Window End`](/settings/dark_start#gen-dark-start-end-time).
- **Що вимірюється.** Для перевірки важливий заряд батареї після споживання навантаженнями. Однакова потужність зовнішнього інвертора може давати різний заряд батареї. Точне перетворення значення поля у вати для всіх конфігурацій не підтверджене.

**Приклад.** У серії з 1200 перевірок мінімум виконано 600 разів. Рівно половини недостатньо. За 601 успішної перевірки умова більшості вже виконується.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=dark-start-minimum-charge-power,dark-start#gen-pairs)

::: details Що перевірити · Dark Start Minimum Charge Power

**Чи достатня половина успішних вимірів?**

Ні. Для ілюстрації, з 10 перевірок п’яти недостатньо, а шість уже становлять більшість. Число 10 умовне і не задає довжину реальної серії.

:::

[Звідки береться енергія для відновлення](/settings/dark_start#gen-example-dark-start-26)

**Пов’язані налаштування** · [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode)

### Dry Contact Mode {#gen-dry-contact-mode}

Задає функцію сигнального контакту DRY на сумісній платі.

- **Інші назви** · `DRY`

`Dark Start` передає стан відновлення. [`Smart Load`](/settings/smart_load#gen-smart-load) може окремо керувати сигналом для навантаження. Secondary Loads стосується другорядних споживачів у режимі EPS. У посібнику клеми DRY позначені Reserved. Перед використанням потрібне підтвердження підтримки конкретною платою.

| Значення | Пояснення |
| --- | --- |
| Без призначення | Окремої дії контакту не задано. |
| `RSD` | Для цієї конфігурації передавання RSD через DRY неактивне. Вибір цього пункту не підтверджує роботу аварійного відключення. |
| `Dark Start` | Контакт може передавати стан відновлення. Окремо потрібна функція Dark Start. |
| `Smart Load` | Видає сигнал для керування навантаженням за відповідною логікою. Сам контакт не живить прилад. |
| `Secondary Loads` | У відповідній конфігурації сигнал стосується другорядних споживачів під час резервної роботи. |

**Логіка роботи**

- **Що контролює зовнішнє реле.** Призначення Dark Start передає на контакт стан [`Dark Start`](/settings/dark_start#gen-dark-start) за наявності підтримки плати. Воно не вмикає сам алгоритм. Які споживачі від’єднаються, визначає зовнішня схема. За станом контакту не можна зробити висновок, що весь вихід LOAD знеструмлений.
- **Коли оновлюється сигнал.** Для передачі стану [`Dark Start`](/settings/dark_start#gen-dark-start) потрібні сумісна плата, обране призначення DRY та відсутність внутрішнього блокування. Коли перевірка не пройдена, попередня команда може зберегтися. За одним вибором у меню неможливо визначити стан зовнішнього реле.
- **Dark Start.** Потрібен увімкнений [`Dark Start`](/settings/dark_start#gen-dark-start). Призначення контакту лише передає сигнал на підтримуваній платі. Клеми LOAD можуть залишатися під напругою.
- **Smart Load.** Сигнал на DRY може слідувати логіці навантаження окремо від вибору силового [`GEN Port Function`](/settings/gen_port_function#gen-gen-port-function). Зміна призначення контакту сама по собі не подає живлення на прилад.
- **Secondary Loads.** Цей варіант пов’язаний із другорядним навантаженням у режимі EPS. Не використовуйте його як ознаку запуску генератора.

**Приклад.** Пункт `Smart Load` для DRY може передавати сигнал зовнішній автоматиці. Живлення бойлера на GEN визначає окремий вибір ролі порту. Перевіряйте, який саме вихід підключений у вашій схемі.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=dry-contact-mode,dark-start#gen-pairs)

::: details Що перевірити · Dry Contact Mode

**Чи підтверджує робота алгоритму розмикання LOAD?**

Ні. Окремо існують запит `Dark Start`, призначення сигналу DRY і фактичний зовнішній контактор. Сумісність конкретної плати треба підтвердити за документацією.

:::

[Звідки береться енергія для відновлення](/settings/dark_start#gen-example-dark-start-26)

**Пов’язані налаштування** · [`Dark Start Window Start`](/settings/dark_start#gen-dark-start-start-time) · [`Dark Start Window End`](/settings/dark_start#gen-dark-start-end-time) · [`Dark Start Minimum Charge Power`](/settings/dark_start#gen-dark-start-minimum-charge-power)

## Приклади роботи · GEN

### Звідки береться енергія для відновлення {#gen-example-dark-start-26}

`Dark Start` потрібен, коли звичайне живлення перервалося і батареї бракує заряду. Для різних джерел перевірки відрізняються.

| Ситуація | Що робить GEN | Як це пояснити |
| --- | --- | --- |
| Звичайна мережа повернулася | Запит Dark Start знімається | Заряд далі визначається звичайними дозволами. |
| Розпізнано генератор | Він має пріоритет перед AC Couple | Години відновлення від AC Couple не замінюють вікна запуску генератора. |
| Доступний тільки AC Couple | Важливі час і фактичний заряд батареї | Якщо навантаження забирає всю генерацію, поріг мінімального заряду може не виконуватися. |

Вибір `Dark Start` у `Dry Contact Mode` визначає сигнальну функцію сумісного контакту. Від самого вибору не з’являється керований силовий вихід. Підтримку DRY потрібно підтвердити для конкретної плати.

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

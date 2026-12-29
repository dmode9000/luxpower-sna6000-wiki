---
only: [GEN]
outline: [2, 3]
---

# Grid Connect / Grid Protection (Підключення до мережі, напруга й частота)

## Призначення

> [!WARNING] Мережевий профіль і захист
> Значення залежать від обладнання й вимог оператора мережі. Зміни узгодьте з монтажником.

Умови підключення до мережі відрізняються від умов відключення під час роботи. Для кожного ступеня розглядайте поріг разом із часом. Значення визначає чинний мережевий профіль.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

**На цій сторінці** · [Мережа й захисти](/settings/grid_connect#guide-grid)

| Група | Налаштування |
| --- | --- |
| Підключення | [`Grid Type`](/settings/grid_connect#gen-grid-type) · [`Permit Service`](/settings/grid_connect#gen-permit-service) · [`Connect Time`](/settings/grid_connect#gen-connect-time) · [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time) · [`Grid Volt Mov Avg High`](/settings/grid_connect#gen-grid-volt-mov-avg-high) · [`Frequency Protection Time Unit`](/settings/grid_connect#gen-frequency-protection-time-unit) |
| Межі підключення | [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low) · [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high) · [`Grid Freq Connect Low`](/settings/grid_connect#gen-grid-freq-connect-low) · [`Grid Freq Connect High`](/settings/grid_connect#gen-grid-freq-connect-high) |
| Захист за напругою | [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low) · [`Grid Volt Limit1 Low Time`](/settings/grid_connect#gen-grid-volt-limit1-low-time) · [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low) · [`Grid Volt Limit2 Low Time`](/settings/grid_connect#gen-grid-volt-limit2-low-time) · [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low) · [`Grid Volt Limit3 Low Time`](/settings/grid_connect#gen-grid-volt-limit3-low-time) · [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) · [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time) · [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high) · [`Grid Volt Limit2 High Time`](/settings/grid_connect#gen-grid-volt-limit2-high-time) · [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high) · [`Grid Volt Limit3 High Time`](/settings/grid_connect#gen-grid-volt-limit3-high-time) |
| Захист за частотою | [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) · [`Grid Freq Limit1 Low Time`](/settings/grid_connect#gen-grid-freq-limit1-low-time) · [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low) · [`Grid Freq Limit2 Low Time`](/settings/grid_connect#gen-grid-freq-limit2-low-time) · [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low) · [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time) · [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) · [`Grid Freq Limit1 High Time`](/settings/grid_connect#gen-grid-freq-limit1-high-time) · [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high) · [`Grid Freq Limit2 High Time`](/settings/grid_connect#gen-grid-freq-limit2-high-time) · [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high) · [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time) |

## Логіка роботи

### Підключення до мережі та захисти {#guide-grid}

Підключення, повторне підключення та аварійне відключення мають різні умови.

| Етап | Поля | Що перевіряється |
| --- | --- | --- |
| Перший запуск | Grid Volt Connect, Grid Freq Connect, Connect Time | Напруга та частота мають бути допустимими, після чого потрібен час очікування. |
| Робота | Grid Volt Limit, Grid Freq Limit | Для кожного ступеня задані власні відхилення та затримка. |
| Повернення | Reconnect Time | Після аварії інвертор чекає, поки мережа знову буде стабільною. |
| Набір потужності | Grid Soft Start | Після підключення віддача може зростати поступово. |

#### Чому є три ступені

Числа 1, 2, 3 у Grid Volt Limit позначають ступені перевірки, а не фази будинку. Умовно, перший може реагувати на невелике тривале відхилення, а другий — на значніше, але швидше. Для частоти перевіряється спочатку третій ступінь, потім другий і перший. Якщо досягнуто третього, другий не накопичує той самий час паралельно. Тому не можна просто вибрати найкоротшу з трьох затримок.

> [!WARNING]
> Універсальних меж напруги й частоти для будь-якої установки немає. Мережевий профіль і захисти має перевіряти фахівець за правилами вашого оператора.

#### Повернення мережі після відключення

Спершу інвертор має побачити прийнятні напругу та частоту. Далі він чекає `Reconnect Time`. Якщо умови знову порушилися, наявність напруги в будинку ще не гарантує повернення з EPS. Після підключення [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) може обмежити швидкість набору потужності.

Для нижніх меж третій ступінь має бути не вищим за другий, а другий — не вищим за перший. Для верхніх меж порядок зворотний. У відповідних перевірках можливі рівні сусідні пороги, проте це не скасовує вимог профілю мережі.

#### Чому після повернення напруги ще немає потужності

Наявність напруги, відповідність умовам підключення, завершення очікування й набір потужності — послідовні етапи. Порівняйте момент відновлення мережі з моментом фактичної синхронізації. Контроль потужності може діяти й після цього.

**Див. також** · [Регулювання P і Q](/settings/active_power_control#guide-curves) · [Захисні функції](/settings/protection_setting#guide-service) · [Автоматичні зміни](/settings/gen_working_modes#guide-changes)

## Налаштування

### Grid Type {#gen-grid-type}

Визначає тип мережі відповідно до обладнання й профілю.

- **Меню GEN** · `Grid Setting → Grid Connect → Grid Type`
- **Display (LCD)** · `Advanced → Grid type`

Зміна може замінити [`EPS Voltage Set`](/settings/eps_voltage_set#gen-eps-voltage-set). Навіть повторне підтвердження того самого типу здатне повернути передбачений профілем номінал. Це окреме налаштування від [`Set System Type`](/settings/set_system_type#gen-set-system-type).

**Логіка роботи**

- **Чим відрізняється від паралелі.** [`Set System Type`](/settings/set_system_type#gen-set-system-type) призначає головний або підлеглий пристрій. [`Set Composed Phase`](/settings/set_composed_phase#gen-set-composed-phase) визначає фазу EPS. `Grid Type` стосується електричної схеми мережі та доступний відповідно до [`Rule`](/settings/rule#gen-rule).
- **Що перевірити.** Якщо після роботи з профілем змінилася напруга резервного виходу, порівняйте [`EPS Voltage Set`](/settings/eps_voltage_set#gen-eps-voltage-set) до та після підтвердження типу мережі.
- **Що може змінитися разом.** Для звичайного європейського варіанта повторний вибір 230 V повертає [`EPS Voltage Set`](/settings/eps_voltage_set#gen-eps-voltage-set) до 230 В. Після зміни профілю звірте [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode). Написи для розщепленої фази у спільному інтерфейсі не вказують на додатковий вихід у цього GEN.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=grid-type,eps-voltage-set#gen-pairs)

::: details Що перевірити · Grid Type

**Чи визначає Grid Type роль у паралелі?**

Тип мережі описує електричну схему та допустимі для неї параметри. Ролі інверторів і фази на резервному виході перевіряють окремо.

**Після зміни профілю зникли ручні значення**

Звірте активний Rule, номінал Grid Frequency, часові затримки й відповідні пороги. При переході до іншого профілю частина значень може ініціалізуватися знову. Не переносіть пороги із сусідньої країни або іншої моделі.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

**Пов’язані налаштування** · [`Grid Frequency`](/settings/eps_frequency_set#gen-grid-frequency) · [`Permit Service`](/settings/grid_connect#gen-permit-service) · [`Connect Time`](/settings/grid_connect#gen-connect-time) · [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time)

### Permit Service {#gen-permit-service}

Дає дозвіл на окремі переходи між станами мережевої роботи.

Наприклад, під час розряду з мережею без цього дозволу перевірка переходу на [`AC Charge`](/settings/ac_charge_enable#guide-ac-charge) може закінчитися раніше. Увімкнення лише дозволяє наступні перевірки, але не створює запит заряду. Сервісний дозвіл і видимий перемикач з подібним підписом можуть відрізнятися. У звичайній формі GEN цей пункт може бути відсутнім.

**Логіка роботи**

- **Коли доречно перевірити.** Є активне вікно [`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable), батарея нижче цілі, але інвертор продовжує попередній режим. Спочатку перевірте [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on), доступність мережі, обмеження BMS і резерв Peak. Лише після цього варто з’ясовувати з монтажником, чи потрібен цей дозвіл для конкретного переходу.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=permit-service,ac-charge-enable#gen-pairs)

::: details Що перевірити · Permit Service

**Чи означає дозвіл негайне повернення в мережу?**

Перевіряються також стан мережі, витримка часу й активні захисти. Наявність дозволу не доводить, що інвертор уже синхронізувався.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

**Пов’язані налаштування** · [`Rule`](/settings/rule#gen-rule) · [`Grid Type`](/settings/grid_connect#gen-grid-type) · [`Connect Time`](/settings/grid_connect#gen-connect-time) · [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time)

### Connect Time {#gen-connect-time}

Час очікування перед першим підключенням до придатної мережі.

- **Меню GEN** · `Grid Setting → Grid Connect → Grid Connect Time`
- **Інші назви** · `Connection Delay Time` · `Grid Connect Time`

**Діапазон значень та умови.** Діапазон контролера 0–600 с з кроком 1 с. Доступне значення визначається профілем мережі.

Інвертор перевіряє не тільки наявність напруги, а й частоту. Якщо мережа знову стала неприйнятною, підключення може відкластися. Час після відключення задається окремо.

**Логіка роботи**

- **Який таймер враховується.** Перший допуск до мережі та повторне приєднання після втрати мережі мають окремі витримки. Для першого передбачено 0–600 с, для [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time) — 0–3 600 с. Навіть нуль секунд не скасовує перевірки напруги, частоти та [`Permit Service`](/settings/grid_connect#gen-permit-service).
- **Перед відліком.** Напруга має бути в допустимому інтервалі між [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low) та [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high). Частота перевіряється окремо. Саме закінчення таймера не робить непридатну мережу придатною.
- **Яка затримка наступна.** Після підключення набір потужності може обмежувати [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start). При поверненні після аварії перевіряйте [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).

**Приклад.** Інвертор запустився, але напруга перебуває рівно на верхній межі підключення. Відлік допуску за цією умовою ще не йде. Самого очікування заданої кількості секунд замало.

[Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=connect-time,restart-inverter#gen-pairs)

::: details Що перевірити · Connect Time

**Чому після першого пуску напруга вже є, а потужності немає?**

Відокремте очікування підключення від наступного плавного набору потужності. До першого підключення перевіряють і напругу, і частоту.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

**Пов’язані налаштування** · [`Rule`](/settings/rule#gen-rule) · [`Grid Type`](/settings/grid_connect#gen-grid-type) · [`Permit Service`](/settings/grid_connect#gen-permit-service)

### Reconnect Time {#gen-reconnect-time}

Час очікування перед поверненням після втрати мережі або спрацювання захисту.

- **Меню GEN** · `Grid Setting → Grid Connect → Grid Reconnect Time`
- **Display (LCD)** · `Advanced → Reconnect time (S)`
- **Інші назви** · `Reconnection Delay Time` · `Grid Reconnect Time`

**Діапазон значень та умови.** Діапазон контролера 0–3600 с з кроком 1 с. Доступне значення визначається профілем мережі.

При появі напруги в розетках інвертор ще може живити LOAD автономно. Перевірте також обидві пари меж підключення. Саме скорочення часу не зробить непридатну мережу придатною.

**Логіка роботи**

- **Коли повернеться живлення.** Після збою потрібно знову виконати умови підключення за напругою і частотою. Якщо мережа нестабільна, загальний час до повернення може перевищити показане значення.
- **Що не входить до часу.** Витримка захисту перед відключенням, очікування повторного підключення й плавний набір потужності [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) стосуються трьох різних етапів.

**Приклад.** Мережа зникла на хвилину і знову з’явилася. При заданих 60 с очікування інвертор може прийняти її пізніше, якщо напруга або частота знову виходили за допустимі межі.

[Зв’язки з іншими налаштуваннями (27)](/settings/gen_working_modes?pair=reconnect-time,grid-loss-warning-clear#gen-pairs)

::: details Що перевірити · Reconnect Time

**Чому за хвилину після появи світла GRID ще не працює?**

Час появи напруги й момент, коли вона разом із частотою стала придатною для підключення, можуть відрізнятися. Важлива також причина попереднього відключення.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

**Пов’язані налаштування** · [`Rule`](/settings/rule#gen-rule) · [`Grid Type`](/settings/grid_connect#gen-grid-type) · [`Permit Service`](/settings/grid_connect#gen-permit-service) · [`Connect Time`](/settings/grid_connect#gen-connect-time)

### Grid Volt Mov Avg High {#gen-grid-volt-mov-avg-high}

Межа усередненої напруги. Дозволяє виявити тривале підвищення навіть без короткого різкого стрибка.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage Moving Average High`
- **Інші назви** · `Grid Voltage Moving Average High`

На момент перегляду напруга вже може бути нормальною. Порівняйте значення за весь попередній інтервал. Швидкі ступені Grid Volt Limit працюють окремо.

**Логіка роботи**

- **Чому спрацьовування відрізняються.** Короткий стрибок перевіряють за [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) і часом відповідного ступеня. Тривале підвищення може порушити окрему межу середньої напруги. Перевірте також [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode). Зниження активної потужності може початися раніше за від’єднання.
- **Що має значення.** Короткий пік та тривале підвищення напруги оцінюються окремо. Для короткого відхилення дивіться [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) і його витримку [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time). Для середнього важлива напруга протягом усього періоду.
- **Після відключення.** Повернення залежить також від [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high) і [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time). Зниження миттєвої напруги ще не означає завершення всіх перевірок.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-mov-avg-high,grid-volt-limit1-high#gen-pairs)

::: details Що перевірити · Grid Volt Mov Avg High

**Чому відключення сталося без короткого стрибка?**

Тривале підвищення напруги впливає на середнє значення. Для перевірки потрібна ділянка графіка перед подією, навіть якщо остання точка вже повернулася до норми.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

### Frequency Protection Time Unit {#gen-frequency-protection-time-unit}

Вибирає одиниці витримки часу мережевого захисту, якщо це дозволяє профіль.

- **Меню GEN** · `Grid Setting → Grid Protection → Trip Time Unit`
- **Інші назви** · `Trip Time Unit`

Впливає на відлік витримки третього ступеня частотного захисту. Якщо профіль змінив одиниці, однакова цифра може означати інший час. Не поширюйте цю зміну автоматично на всі ступені чи `Reconnect Time`.

**Логіка роботи**

- **Де змінюється результат.** Перевірте [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time) і [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time). У відповідних профілях за однакового числового значення зміна часової шкали дає десятикратну різницю в розрахунковій витримці.
- **Виняток.** У паралельній роботі вибір шкали може надійти від групи. Порівнюйте однакові одиниці на всіх пристроях.
- **Де порівнювати час.** Звірте [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time) та [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time) разом з одиницями. В одній із перевірок зміна одиниці змінює коефіцієнт відліку вдесятеро. Точний відлік залежить і від частоти.
- **Чому важлива одиниця.** Для третього ступеня частоти в одній конфігурації внутрішній крок відповідає 0,1 мс, в іншій — 1 мс. Та сама кількість кроків дає десятикратну різницю. Якщо панель уже відображає секунди, повторно переводити їх не потрібно.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=frequency-protection-time-unit,grid-freq-limit3-low-time#gen-pairs)

::: details Що перевірити · Frequency Protection Time Unit

**Чи можна порівнювати самі цифри часу?**

Спершу звірте одиницю саме цього ступеня. Одна секунда дорівнює 1000 мс або 50 періодам за 50 Гц. Час повторного підключення має власну одиницю.

:::

### Grid Volt Connect Low {#gen-grid-volt-connect-low}

Це нижня межа напруги для дозволу підключення до мережі.

- **Меню GEN** · `Grid Setting → Grid Connect → Grid Voltage Low Limit`
- **Інші назви** · `Applicable Voltage Low` · `Grid Voltage Low Limit`

**Діапазон значень та умови.** Для нижньої межі потрібна напруга нижче номіналу. Крок 0,1 В. Робочі межі беруть із погодженого профілю мережі.

Якщо значення нижче цієї межі, інвертор може чекати, навіть коли інші параметри в нормі. Діапазон підключення й ступені відключення під час роботи перевіряються окремо.

**Логіка роботи**

- **Підключення та робота.** Для початку роботи перевіряються обидві межі напруги, включно з [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high). Після приєднання діють окремі ступені захисту. Зміна [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low) сама по собі не розширює дозволений діапазон приєднання.
- **Рівність.** Для дозволу підключення напруга має бути строго вище цієї межі й нижче [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high). Рівно на нижній межі перевірка ще не проходить.
- **Якщо напруга в нормі.** Окремо перевірте частоту між [`Grid Freq Connect Low`](/settings/grid_connect#gen-grid-freq-connect-low) та [`Grid Freq Connect High`](/settings/grid_connect#gen-grid-freq-connect-high) і час очікування. Під час роботи діють інші ступені захисту.

[Зв’язки з іншими налаштуваннями (13)](/settings/gen_working_modes?pair=grid-volt-connect-low,connect-time#gen-pairs)

::: details Що перевірити · Grid Volt Connect Low

**Чому повернення до межі не означає негайного підключення?**

Крім нижньої межі напруги, перевірте протилежну межу, частоту і стан лічильника очікування. Пороги відключення під час роботи можуть відрізнятися від умов входу.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

### Grid Volt Connect High {#gen-grid-volt-connect-high}

Це верхня межа напруги для дозволу підключення до мережі.

- **Меню GEN** · `Grid Setting → Grid Connect → Grid Voltage High Limit`
- **Інші назви** · `Applicable Voltage High` · `Grid Voltage High Limit`

**Діапазон значень та умови.** Верхня межа має бути вище номіналу. Контролер допускає до 320,0 В. Крок 0,1 В. Робочі межі беруть із погодженого профілю мережі.

Якщо значення вище цієї межі, інвертор може чекати, навіть коли інші параметри в нормі. Діапазон підключення й ступені відключення під час роботи перевіряються окремо.

**Логіка роботи**

- **Рівність.** Коли напруга точно дорівнює верхній межі, дозволу за цією перевіркою ще немає. Напруга має опуститися нижче неї та залишатися вище [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low).
- **Якщо інвертор уже працював.** Для зменшення потужності існує [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode), а для відключення — окремі ступені, зокрема [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high). Ці пороги не слід ототожнювати.

[Зв’язки з іншими налаштуваннями (16)](/settings/gen_working_modes?pair=grid-volt-connect-high,connect-time#gen-pairs)

::: details Що перевірити · Grid Volt Connect High

**Чому повернення до межі не означає негайного підключення?**

Крім верхньої межі напруги, перевірте протилежну межу, частоту і стан лічильника очікування. Пороги відключення під час роботи можуть відрізнятися від умов входу.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

### Grid Freq Connect Low {#gen-grid-freq-connect-low}

Це нижня межа частоти для дозволу підключення до мережі.

- **Меню GEN** · `Grid Setting → Grid Connect → Grid Frequency Low Limit`
- **Інші назви** · `Applicable Frequency Low` · `Grid Frequency Low Limit`

**Діапазон значень та умови.** Для нижньої межі контролер передбачає 45,00–59,99 Гц. Крок 0,01 Гц. Робочі межі беруть із погодженого профілю мережі.

**Логіка роботи**

- **Підключення та робота.** Для початку роботи перевіряються обидві межі частоти, включно з [`Grid Freq Connect High`](/settings/grid_connect#gen-grid-freq-connect-high). Після приєднання діють окремі ступені захисту. Зміна [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) сама по собі не розширює дозволений діапазон приєднання.
- **Друга умова.** Потрібно врахувати [`Grid Freq Connect High`](/settings/grid_connect#gen-grid-freq-connect-high) та одночасно дві межі напруги. Допустимої частоти замало для негайного підключення, поки діє [`Connect Time`](/settings/grid_connect#gen-connect-time) або [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Під час роботи.** Поріг [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) і час захисту задають окрему перевірку після підключення. Вони не замінюють межу початкового допуску.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=grid-freq-connect-low,grid-frequency#gen-pairs)

::: details Що перевірити · Grid Freq Connect Low

**Чому повернення до межі не означає негайного підключення?**

Крім нижньої межі частоти, перевірте протилежну межу, напругу і стан лічильника очікування. Пороги відключення під час роботи можуть відрізнятися від умов входу.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

### Grid Freq Connect High {#gen-grid-freq-connect-high}

Це верхня межа частоти для дозволу підключення до мережі.

- **Меню GEN** · `Grid Setting → Grid Connect → Grid Frequency High Limit`
- **Інші назви** · `Applicable Frequency High` · `Grid Frequency High Limit`

**Діапазон значень та умови.** Для верхньої межі контролер передбачає 50,01–67,00 Гц. Крок 0,01 Гц. Робочі межі беруть із погодженого профілю мережі.

**Логіка роботи**

- **Спільна перевірка.** Інвертор зіставляє частоту з межами допуску, зокрема [`Grid Freq Connect Low`](/settings/grid_connect#gen-grid-freq-connect-low). Коли частота знову нормальна, напруга та відлік [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time) усе ще можуть затримувати повернення.
- **Під час роботи.** [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof) може почати регулювання потужності без від’єднання. Для захисного від’єднання перевіряють [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) та наступні ступені.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=grid-freq-connect-high,grid-frequency#gen-pairs)

::: details Що перевірити · Grid Freq Connect High

**Чому повернення до межі не означає негайного підключення?**

Крім верхньої межі частоти, перевірте протилежну межу, напругу і стан лічильника очікування. Пороги відключення під час роботи можуть відрізнятися від умов входу.

:::

[Мережа вже повернулася. Чому немає потужності](/settings/grid_connect#gen-example-grid-frequency-3)

### Grid Volt Limit1 Low {#gen-grid-volt-limit1-low}

Нижній поріг напруги для ступеня 1 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L1 Low`
- **Інші назви** · `Grid Voltage L1 Low` · `LV1`

Нижні пороги зменшуються або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Volt Limit1 Low Time`. Поки відхилення не дійшло до другого ступеня, діє перший.

**Логіка роботи**

- **Як перевіряти три ступені.** Для нижніх меж третя не вища за другу, а друга не вища за першу. Для верхніх порядок зворотний. Звірте [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low) та [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low). Навіть за рівних порогів витримки можуть бути різними. Розглядайте кожну межу разом із власним часом.
- **Порядок порогів.** `Grid Volt Limit1 Low` ≥ [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low) ≥ [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Як відрізнити від підключення.** Під час роботи разом із цим порогом діє [`Grid Volt Limit1 Low Time`](/settings/grid_connect#gen-grid-volt-limit1-low-time). Коли мережу вже від’єднано, повернення перевіряють за [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low) і часом [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Скорочення на LCD.** LV1 позначає ступінь 1 для зниження напруги. Поле у В задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Volt Limit1 Low Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо напруга виходить далі за нижню межу, додатково перевірте решту ступенів.
- **Порядок трьох порогів.** Для Grid Volt Low при збереженні другого ступеня перевіряється Limit1 ≥ Limit2 ≥ Limit3. Одиниця порогів — В. Це перевірка послідовності. Допустимі робочі значення визначає вибраний профіль мережі.

**Разом із [`Grid Volt Limit1 Low Time`](/settings/grid_connect#gen-grid-volt-limit1-low-time)** · Поріг і тривалість належать одному ступеню

`Grid Volt Limit1 Low` визначає межу, а `Grid Volt Limit1 Low Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit1-low,grid-volt-limit1-low-time#gen-pairs)

::: details Що перевірити · Grid Volt Limit1 Low

**Що зіставляти із графіком напруги?**

Порівнюйте показ у В з порогом `Grid Volt Limit1 Low`, а тривалість відхилення — із `Grid Volt Limit1 Low Time`. Якщо відхилення слабке, але тривале, коротша витримка іншого ступеня не має значення, поки його поріг не пройдено.

**Після події на екрані вже нормальне значення**

Порівняйте час події з журналом та записами вимірювань. Коротка зміна може не потрапити до середнього показу за кілька хвилин. Наступне очікування підключення визначає `Reconnect Time`.

:::

**Пов’язані налаштування** · [`Grid Volt Limit2 Low Time`](/settings/grid_connect#gen-grid-volt-limit2-low-time) · [`Grid Volt Limit3 Low Time`](/settings/grid_connect#gen-grid-volt-limit3-low-time)

### Grid Volt Limit1 Low Time {#gen-grid-volt-limit1-low-time}

Час, протягом якого має тривати відхилення напруги за порогом `Grid Volt Limit1 Low`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L1 Low Time`
- **Інші назви** · `Grid Voltage L1 Low Time` · `LV1 Time`

Відлік стосується саме `Grid Volt Limit1 Low`. Короткий вихід за нижню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Прив’язаний до [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low). Вихід за першу межу може тривати довше за короткий стрибок. Порівняйте тривалість події з цією витримкою. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low). Вона стосується зниження напруги. Для протилежного напрямку передбачено окреме значення [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time).
- **Повторне підключення.** Цей час не додається як нова затримка після повернення мережі до норми. Для такого очікування призначено [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Після відключення.** Якщо захист уже спрацював, повторне з’єднання залежить від [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time), [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low) та [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high). Час цього ступеня відповідає за подію до відключення.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit1-low-time,grid-volt-limit1-low#gen-pairs)

::: details Що перевірити · Grid Volt Limit1 Low Time

**Як читати час для Grid Volt Limit1 Low?**

Наприклад, при умовній витримці 2 с короткого виходу на 0,5 с недостатньо для цієї часової умови. Інші ступені перевіряють окремо.

:::

**Пов’язані налаштування** · [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low) · [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low)

### Grid Volt Limit2 Low {#gen-grid-volt-limit2-low}

Нижній поріг напруги для ступеня 2 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L2 Low`
- **Інші назви** · `Grid Voltage L2 Low` · `LV2`

Нижні пороги зменшуються або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Volt Limit2 Low Time`. При досягненні другого ступеня важлива вже його власна затримка.

**Логіка роботи**

- **Порядок порогів.** [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low) ≥ `Grid Volt Limit2 Low` ≥ [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Як відрізнити від підключення.** Під час роботи разом із цим порогом діє [`Grid Volt Limit2 Low Time`](/settings/grid_connect#gen-grid-volt-limit2-low-time). Коли мережу вже від’єднано, повернення перевіряють за [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low) і часом [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Скорочення на LCD.** LV2 позначає ступінь 2 для зниження напруги. Поле у В задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Volt Limit2 Low Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо напруга виходить далі за нижню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Volt Limit2 Low Time`](/settings/grid_connect#gen-grid-volt-limit2-low-time)** · Поріг і тривалість належать одному ступеню

`Grid Volt Limit2 Low` визначає межу, а `Grid Volt Limit2 Low Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit2-low,grid-volt-limit2-low-time#gen-pairs)

::: details Що перевірити · Grid Volt Limit2 Low

**Що зіставляти із графіком напруги?**

Порівнюйте показ у В з порогом `Grid Volt Limit2 Low`, а тривалість відхилення — із `Grid Volt Limit2 Low Time`. Якщо досягнуто двох меж, швидше може відпрацювати інший ступінь. Зіставте момент проходження кожного порога і його витримку.

:::

**Пов’язані налаштування** · [`Grid Volt Limit1 Low Time`](/settings/grid_connect#gen-grid-volt-limit1-low-time) · [`Grid Volt Limit3 Low Time`](/settings/grid_connect#gen-grid-volt-limit3-low-time)

### Grid Volt Limit2 Low Time {#gen-grid-volt-limit2-low-time}

Час, протягом якого має тривати відхилення напруги за порогом `Grid Volt Limit2 Low`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L2 Low Time`
- **Інші назви** · `Grid Voltage L2 Low Time` · `LV2 Time`

Відлік стосується саме `Grid Volt Limit2 Low`. Короткий вихід за нижню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Діє разом із [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low). Якщо подія зачепила й перший ступінь, порівняйте обидві витримки. Час другого не потрібно додавати до часу першого. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low). Вона стосується зниження напруги. Для протилежного напрямку передбачено окреме значення [`Grid Volt Limit2 High Time`](/settings/grid_connect#gen-grid-volt-limit2-high-time).

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit2-low-time,grid-volt-limit2-low#gen-pairs)

::: details Що перевірити · Grid Volt Limit2 Low Time

**Як читати час для Grid Volt Limit2 Low?**

Тривалість відлічують для виходу за цю межу. Не додавайте час першого ступеня до другого, щоб передбачити момент відключення.

:::

**Пов’язані налаштування** · [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low) · [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low)

### Grid Volt Limit3 Low {#gen-grid-volt-limit3-low}

Нижній поріг напруги для ступеня 3 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L3 Low`
- **Інші назви** · `Grid Voltage L3 Low` · `LV3`

Нижні пороги зменшуються або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Volt Limit3 Low Time`. Третій ступінь відповідає за найбільше відхилення в цьому напрямку.

**Логіка роботи**

- **Порядок порогів.** [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low) ≥ [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low) ≥ `Grid Volt Limit3 Low`. Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Як відрізнити від підключення.** Під час роботи разом із цим порогом діє [`Grid Volt Limit3 Low Time`](/settings/grid_connect#gen-grid-volt-limit3-low-time). Коли мережу вже від’єднано, повернення перевіряють за [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low) і часом [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Скорочення на LCD.** LV3 позначає ступінь 3 для зниження напруги. Поле у В задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Volt Limit3 Low Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо напруга виходить далі за нижню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Volt Limit3 Low Time`](/settings/grid_connect#gen-grid-volt-limit3-low-time)** · Поріг і тривалість належать одному ступеню

`Grid Volt Limit3 Low` визначає межу, а `Grid Volt Limit3 Low Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit3-low,grid-volt-limit3-low-time#gen-pairs)

::: details Що перевірити · Grid Volt Limit3 Low

**Що зіставляти із графіком напруги?**

Порівнюйте показ у В з порогом `Grid Volt Limit3 Low`, а тривалість відхилення — із `Grid Volt Limit3 Low Time`. Окремо перевірте доступність цього ступеня за Rule. Поява третього поля в загальному списку не підтверджує його роботу для кожного профілю.

:::

**Пов’язані налаштування** · [`Grid Volt Limit1 Low Time`](/settings/grid_connect#gen-grid-volt-limit1-low-time) · [`Grid Volt Limit2 Low Time`](/settings/grid_connect#gen-grid-volt-limit2-low-time)

### Grid Volt Limit3 Low Time {#gen-grid-volt-limit3-low-time}

Час, протягом якого має тривати відхилення напруги за порогом `Grid Volt Limit3 Low`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L3 Low Time`
- **Інші назви** · `Grid Voltage L3 Low Time` · `LV3 Time`

Відлік стосується саме `Grid Volt Limit3 Low`. Короткий вихід за нижню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Порівнюйте саме з [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low). Для аналізу короткої події важливі одиниця часу і фактична тривалість виходу за третю межу. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low). Вона стосується зниження напруги. Для протилежного напрямку передбачено окреме значення [`Grid Volt Limit3 High Time`](/settings/grid_connect#gen-grid-volt-limit3-high-time).

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit3-low-time,grid-volt-limit3-low#gen-pairs)

::: details Що перевірити · Grid Volt Limit3 Low Time

**Як читати час для Grid Volt Limit3 Low?**

Перевірте одиниці саме третього ступеня. Перемикач одиниць частотного захисту не визначає цю витримку напруги.

:::

**Пов’язані налаштування** · [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low) · [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low)

### Grid Volt Limit1 High {#gen-grid-volt-limit1-high}

Верхній поріг напруги для ступеня 1 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L1 High`
- **Інші назви** · `Grid Voltage L1 High` · `HV1`

Верхні пороги зростають або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Volt Limit1 High Time`. Поки відхилення не дійшло до другого ступеня, діє перший.

**Логіка роботи**

- **Як перевіряти три ступені.** Для нижніх меж третя не вища за другу, а друга не вища за першу. Для верхніх порядок зворотний. Звірте [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high) та [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high). Навіть за рівних порогів витримки можуть бути різними. Розглядайте кожну межу разом із власним часом.
- **Порядок порогів.** `Grid Volt Limit1 High` ≤ [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high) ≤ [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Як відрізнити від підключення.** Під час роботи разом із цим порогом діє [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time). Коли мережу вже від’єднано, повернення перевіряють за [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high) і часом [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Скорочення на LCD.** HV1 позначає ступінь 1 для підвищення напруги. Поле у В задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Volt Limit1 High Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо напруга виходить далі за верхню межу, додатково перевірте решту ступенів.
- **Порядок трьох порогів.** Для Grid Volt High при збереженні другого ступеня перевіряється Limit1 ≤ Limit2 ≤ Limit3. Одиниця порогів — В. Це перевірка послідовності. Допустимі робочі значення визначає вибраний профіль мережі.

**Разом із [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time)** · Поріг і тривалість належать одному ступеню

`Grid Volt Limit1 High` визначає межу, а `Grid Volt Limit1 High Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=grid-volt-limit1-high,grid-volt-limit1-high-time#gen-pairs)

::: details Що перевірити · Grid Volt Limit1 High

**Що зіставляти із графіком напруги?**

Порівнюйте показ у В з порогом `Grid Volt Limit1 High`, а тривалість відхилення — із `Grid Volt Limit1 High Time`. Якщо відхилення слабке, але тривале, коротша витримка іншого ступеня не має значення, поки його поріг не пройдено.

:::

**Пов’язані налаштування** · [`Grid Volt Limit2 High Time`](/settings/grid_connect#gen-grid-volt-limit2-high-time) · [`Grid Volt Limit3 High Time`](/settings/grid_connect#gen-grid-volt-limit3-high-time)

### Grid Volt Limit1 High Time {#gen-grid-volt-limit1-high-time}

Час, протягом якого має тривати відхилення напруги за порогом `Grid Volt Limit1 High`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L1 High Time`
- **Інші назви** · `Grid Voltage L1 High Time` · `HV1 Time`

Відлік стосується саме `Grid Volt Limit1 High`. Короткий вихід за верхню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Прив’язаний до [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high). Вихід за першу межу може тривати довше за короткий стрибок. Порівняйте тривалість події з цією витримкою. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high). Вона стосується підвищення напруги. Для протилежного напрямку передбачено окреме значення [`Grid Volt Limit1 Low Time`](/settings/grid_connect#gen-grid-volt-limit1-low-time).

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=grid-volt-limit1-high-time,grid-volt-limit1-high#gen-pairs)

**Пов’язані налаштування** · [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high) · [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high)

### Grid Volt Limit2 High {#gen-grid-volt-limit2-high}

Верхній поріг напруги для ступеня 2 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L2 High`
- **Інші назви** · `Grid Voltage L2 High` · `HV2`

Верхні пороги зростають або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Volt Limit2 High Time`. При досягненні другого ступеня важлива вже його власна затримка.

**Логіка роботи**

- **Порядок порогів.** [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) ≤ `Grid Volt Limit2 High` ≤ [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Як відрізнити від підключення.** Під час роботи разом із цим порогом діє [`Grid Volt Limit2 High Time`](/settings/grid_connect#gen-grid-volt-limit2-high-time). Коли мережу вже від’єднано, повернення перевіряють за [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high) і часом [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Скорочення на LCD.** HV2 позначає ступінь 2 для підвищення напруги. Поле у В задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Volt Limit2 High Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо напруга виходить далі за верхню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Volt Limit2 High Time`](/settings/grid_connect#gen-grid-volt-limit2-high-time)** · Поріг і тривалість належать одному ступеню

`Grid Volt Limit2 High` визначає межу, а `Grid Volt Limit2 High Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit2-high,grid-volt-limit2-high-time#gen-pairs)

::: details Що перевірити · Grid Volt Limit2 High

**Що зіставляти із графіком напруги?**

Порівнюйте показ у В з порогом `Grid Volt Limit2 High`, а тривалість відхилення — із `Grid Volt Limit2 High Time`. Якщо досягнуто двох меж, швидше може відпрацювати інший ступінь. Зіставте момент проходження кожного порога і його витримку.

:::

**Пов’язані налаштування** · [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time) · [`Grid Volt Limit3 High Time`](/settings/grid_connect#gen-grid-volt-limit3-high-time)

### Grid Volt Limit2 High Time {#gen-grid-volt-limit2-high-time}

Час, протягом якого має тривати відхилення напруги за порогом `Grid Volt Limit2 High`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L2 High Time`
- **Інші назви** · `Grid Voltage L2 High Time` · `HV2 Time`

Відлік стосується саме `Grid Volt Limit2 High`. Короткий вихід за верхню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Діє разом із [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high). Якщо подія зачепила й перший ступінь, порівняйте обидві витримки. Час другого не потрібно додавати до часу першого. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high). Вона стосується підвищення напруги. Для протилежного напрямку передбачено окреме значення [`Grid Volt Limit2 Low Time`](/settings/grid_connect#gen-grid-volt-limit2-low-time).

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit2-high-time,grid-volt-limit2-high#gen-pairs)

**Пов’язані налаштування** · [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) · [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high)

### Grid Volt Limit3 High {#gen-grid-volt-limit3-high}

Верхній поріг напруги для ступеня 3 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L3 High`
- **Інші назви** · `Grid Voltage L3 High` · `HV3`

Верхні пороги зростають або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Volt Limit3 High Time`. Третій ступінь відповідає за найбільше відхилення в цьому напрямку.

**Логіка роботи**

- **Порядок порогів.** [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) ≤ [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high) ≤ `Grid Volt Limit3 High`. Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Як відрізнити від підключення.** Під час роботи разом із цим порогом діє [`Grid Volt Limit3 High Time`](/settings/grid_connect#gen-grid-volt-limit3-high-time). Коли мережу вже від’єднано, повернення перевіряють за [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high) і часом [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time).
- **Скорочення на LCD.** HV3 позначає ступінь 3 для підвищення напруги. Поле у В задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Volt Limit3 High Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо напруга виходить далі за верхню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Volt Limit3 High Time`](/settings/grid_connect#gen-grid-volt-limit3-high-time)** · Поріг і тривалість належать одному ступеню

`Grid Volt Limit3 High` визначає межу, а `Grid Volt Limit3 High Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit3-high,grid-volt-limit3-high-time#gen-pairs)

::: details Що перевірити · Grid Volt Limit3 High

**Що зіставляти із графіком напруги?**

Порівнюйте показ у В з порогом `Grid Volt Limit3 High`, а тривалість відхилення — із `Grid Volt Limit3 High Time`. Окремо перевірте доступність цього ступеня за Rule. Поява третього поля в загальному списку не підтверджує його роботу для кожного профілю.

:::

**Пов’язані налаштування** · [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time) · [`Grid Volt Limit2 High Time`](/settings/grid_connect#gen-grid-volt-limit2-high-time)

### Grid Volt Limit3 High Time {#gen-grid-volt-limit3-high-time}

Час, протягом якого має тривати відхилення напруги за порогом `Grid Volt Limit3 High`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Voltage L3 High Time`
- **Інші назви** · `Grid Voltage L3 High Time` · `HV3 Time`

Відлік стосується саме `Grid Volt Limit3 High`. Короткий вихід за верхню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Порівнюйте саме з [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high). Для аналізу короткої події важливі одиниця часу і фактична тривалість виходу за третю межу. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high). Вона стосується підвищення напруги. Для протилежного напрямку передбачено окреме значення [`Grid Volt Limit3 Low Time`](/settings/grid_connect#gen-grid-volt-limit3-low-time).

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-volt-limit3-high-time,grid-volt-limit3-high#gen-pairs)

**Пов’язані налаштування** · [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) · [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high)

### Grid Freq Limit1 Low {#gen-grid-freq-limit1-low}

Нижній поріг частоти для ступеня 1 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L1 Low`
- **Інші назви** · `Grid Frequency L1 Low` · `LF1`

Нижні пороги зменшуються або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Freq Limit1 Low Time`. Поки відхилення не дійшло до другого ступеня, діє перший.

**Логіка роботи**

- **Як перевіряти три ступені.** Для нижніх меж третя не вища за другу, а друга не вища за першу. Для верхніх порядок зворотний. Звірте [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low) та [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low). Навіть за рівних порогів витримки можуть бути різними. Розглядайте кожну межу разом із власним часом.
- **Порядок порогів.** `Grid Freq Limit1 Low` ≥ [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low) ≥ [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Який ступінь діє.** Досягнення самої межі враховується. Якщо одночасно виконано умову другого чи третього ступеня, у звичайній перевірці перевагу має сильніше відхилення. Для першого діє [`Grid Freq Limit1 Low Time`](/settings/grid_connect#gen-grid-freq-limit1-low-time).
- **Скорочення на LCD.** LF1 позначає ступінь 1 для зниження частоти. Поле у Гц задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Freq Limit1 Low Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо частота виходить далі за нижню межу, додатково перевірте решту ступенів.
- **Порядок трьох порогів.** Для Grid Freq Low при збереженні другого ступеня перевіряється Limit1 ≥ Limit2 ≥ Limit3. Одиниця порогів — Гц. Це перевірка послідовності. Допустимі робочі значення визначає вибраний профіль мережі.

**Разом із [`Grid Freq Limit1 Low Time`](/settings/grid_connect#gen-grid-freq-limit1-low-time)** · Поріг і тривалість належать одному ступеню

`Grid Freq Limit1 Low` визначає межу, а `Grid Freq Limit1 Low Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-freq-limit1-low,grid-freq-limit1-low-time#gen-pairs)

::: details Що перевірити · Grid Freq Limit1 Low

**Що зіставляти із графіком частоти?**

Порівнюйте показ у Гц з порогом `Grid Freq Limit1 Low`, а тривалість відхилення — із `Grid Freq Limit1 Low Time`. Якщо відхилення слабке, але тривале, коротша витримка іншого ступеня не має значення, поки його поріг не пройдено.

:::

**Пов’язані налаштування** · [`Grid Freq Limit2 Low Time`](/settings/grid_connect#gen-grid-freq-limit2-low-time) · [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time)

### Grid Freq Limit1 Low Time {#gen-grid-freq-limit1-low-time}

Час, протягом якого має тривати відхилення частоти за порогом `Grid Freq Limit1 Low`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L1 Low Time`
- **Інші назви** · `Grid Frequency L1 Low Time` · `LF1 Time`

Відлік стосується саме `Grid Freq Limit1 Low`. Короткий вихід за нижню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Прив’язаний до [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low). Вихід за першу межу може тривати довше за короткий стрибок. Порівняйте тривалість події з цією витримкою. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low). Вона стосується зниження частоти. Для протилежного напрямку передбачено окреме значення [`Grid Freq Limit1 High Time`](/settings/grid_connect#gen-grid-freq-limit1-high-time).
- **Як обирається відлік.** Коли одночасно виконано умови кількох ступенів для цього напрямку, контролер спочатку розглядає третій, потім другий і перший. Тривалості трьох ступенів не додаються.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit1-low-time,grid-freq-limit1-low#gen-pairs)

**Пов’язані налаштування** · [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low) · [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low)

### Grid Freq Limit2 Low {#gen-grid-freq-limit2-low}

Нижній поріг частоти для ступеня 2 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L2 Low`
- **Інші назви** · `Grid Frequency L2 Low` · `LF2`

Нижні пороги зменшуються або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Freq Limit2 Low Time`. При досягненні другого ступеня важлива вже його власна затримка.

**Логіка роботи**

- **Порядок порогів.** [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) ≥ `Grid Freq Limit2 Low` ≥ [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Який ступінь діє.** Коли відхилення вже досягло другої межі, але ще не третьої, використовується [`Grid Freq Limit2 Low Time`](/settings/grid_connect#gen-grid-freq-limit2-low-time). Час першого ступеня до нього не додається.
- **Скорочення на LCD.** LF2 позначає ступінь 2 для зниження частоти. Поле у Гц задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Freq Limit2 Low Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо частота виходить далі за нижню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Freq Limit2 Low Time`](/settings/grid_connect#gen-grid-freq-limit2-low-time)** · Поріг і тривалість належать одному ступеню

`Grid Freq Limit2 Low` визначає межу, а `Grid Freq Limit2 Low Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit2-low,grid-freq-limit2-low-time#gen-pairs)

::: details Що перевірити · Grid Freq Limit2 Low

**Що зіставляти із графіком частоти?**

Порівнюйте показ у Гц з порогом `Grid Freq Limit2 Low`, а тривалість відхилення — із `Grid Freq Limit2 Low Time`. Якщо досягнуто двох меж, швидше може відпрацювати інший ступінь. Зіставте момент проходження кожного порога і його витримку.

:::

**Пов’язані налаштування** · [`Grid Freq Limit1 Low Time`](/settings/grid_connect#gen-grid-freq-limit1-low-time) · [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time)

### Grid Freq Limit2 Low Time {#gen-grid-freq-limit2-low-time}

Час, протягом якого має тривати відхилення частоти за порогом `Grid Freq Limit2 Low`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L2 Low Time`
- **Інші назви** · `Grid Frequency L2 Low Time` · `LF2 Time`

Відлік стосується саме `Grid Freq Limit2 Low`. Короткий вихід за нижню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Діє разом із [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low). Якщо подія зачепила й перший ступінь, порівняйте обидві витримки. Час другого не потрібно додавати до часу першого. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low). Вона стосується зниження частоти. Для протилежного напрямку передбачено окреме значення [`Grid Freq Limit2 High Time`](/settings/grid_connect#gen-grid-freq-limit2-high-time).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit2-low-time,grid-freq-limit2-low#gen-pairs)

**Пов’язані налаштування** · [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) · [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low)

### Grid Freq Limit3 Low {#gen-grid-freq-limit3-low}

Нижній поріг частоти для ступеня 3 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L3 Low`
- **Інші назви** · `Grid Frequency L3 Low` · `LF3`

Нижні пороги зменшуються або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Freq Limit3 Low Time`. Третій ступінь відповідає за найбільше відхилення в цьому напрямку.

**Логіка роботи**

- **Порядок порогів.** [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) ≥ [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low) ≥ `Grid Freq Limit3 Low`. Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Який ступінь діє.** При досягненні третьої межі використовується [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time). У цьому ланцюжку друга і перша витримки не відлічуються паралельно з третьою.
- **Скорочення на LCD.** LF3 позначає ступінь 3 для зниження частоти. Поле у Гц задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Freq Limit3 Low Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо частота виходить далі за нижню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time)** · Поріг і тривалість належать одному ступеню

`Grid Freq Limit3 Low` визначає межу, а `Grid Freq Limit3 Low Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit3-low,grid-freq-limit3-low-time#gen-pairs)

::: details Що перевірити · Grid Freq Limit3 Low

**Що зіставляти із графіком частоти?**

Порівнюйте показ у Гц з порогом `Grid Freq Limit3 Low`, а тривалість відхилення — із `Grid Freq Limit3 Low Time`. Окремо перевірте доступність цього ступеня за Rule. Поява третього поля в загальному списку не підтверджує його роботу для кожного профілю.

:::

**Пов’язані налаштування** · [`Grid Freq Limit1 Low Time`](/settings/grid_connect#gen-grid-freq-limit1-low-time) · [`Grid Freq Limit2 Low Time`](/settings/grid_connect#gen-grid-freq-limit2-low-time)

### Grid Freq Limit3 Low Time {#gen-grid-freq-limit3-low-time}

Час, протягом якого має тривати відхилення частоти за порогом `Grid Freq Limit3 Low`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L3 Low Time`
- **Інші назви** · `Grid Frequency L3 Low Time` · `LF3 Time`

Відлік стосується саме `Grid Freq Limit3 Low`. Короткий вихід за нижню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Порівнюйте саме з [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low). Для аналізу короткої події важливі одиниця часу і фактична тривалість виходу за третю межу. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low). Вона стосується зниження частоти. Для протилежного напрямку передбачено окреме значення [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time).
- **Одиниці часу.** До порівняння з іншими ступенями перевірте [`Frequency Protection Time Unit`](/settings/grid_connect#gen-frequency-protection-time-unit). Зміна одиниці третього ступеня може змінити фактичну витримку при тому самому числі.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit3-low-time,grid-freq-limit3-low#gen-pairs)

::: details Що перевірити · Grid Freq Limit3 Low Time

**Як читати час для Grid Freq Limit3 Low?**

Перевірте одиниці саме третього ступеня. За відповідного профілю на них впливає `Frequency Protection Time Unit`.

:::

**Пов’язані налаштування** · [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) · [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low)

### Grid Freq Limit1 High {#gen-grid-freq-limit1-high}

Верхній поріг частоти для ступеня 1 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L1 High`
- **Інші назви** · `Grid Frequency L1 High` · `HF1`

Верхні пороги зростають або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Freq Limit1 High Time`. Поки відхилення не дійшло до другого ступеня, діє перший.

**Логіка роботи**

- **Як перевіряти три ступені.** Для нижніх меж третя не вища за другу, а друга не вища за першу. Для верхніх порядок зворотний. Звірте [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high) та [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high). Навіть за рівних порогів витримки можуть бути різними. Розглядайте кожну межу разом із власним часом.
- **Порядок порогів.** `Grid Freq Limit1 High` ≤ [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high) ≤ [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Який ступінь діє.** Досягнення самої межі враховується. Якщо одночасно виконано умову другого чи третього ступеня, у звичайній перевірці перевагу має сильніше відхилення. Для першого діє [`Grid Freq Limit1 High Time`](/settings/grid_connect#gen-grid-freq-limit1-high-time).
- **Скорочення на LCD.** HF1 позначає ступінь 1 для підвищення частоти. Поле у Гц задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Freq Limit1 High Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо частота виходить далі за верхню межу, додатково перевірте решту ступенів.
- **Порядок трьох порогів.** Для Grid Freq High при збереженні другого ступеня перевіряється Limit1 ≤ Limit2 ≤ Limit3. Одиниця порогів — Гц. Це перевірка послідовності. Допустимі робочі значення визначає вибраний профіль мережі.

**Разом із [`Grid Freq Limit1 High Time`](/settings/grid_connect#gen-grid-freq-limit1-high-time)** · Поріг і тривалість належать одному ступеню

`Grid Freq Limit1 High` визначає межу, а `Grid Freq Limit1 High Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=grid-freq-limit1-high,grid-freq-limit1-high-time#gen-pairs)

::: details Що перевірити · Grid Freq Limit1 High

**Що зіставляти із графіком частоти?**

Порівнюйте показ у Гц з порогом `Grid Freq Limit1 High`, а тривалість відхилення — із `Grid Freq Limit1 High Time`. Якщо відхилення слабке, але тривале, коротша витримка іншого ступеня не має значення, поки його поріг не пройдено.

:::

**Пов’язані налаштування** · [`Grid Freq Limit2 High Time`](/settings/grid_connect#gen-grid-freq-limit2-high-time) · [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time)

### Grid Freq Limit1 High Time {#gen-grid-freq-limit1-high-time}

Час, протягом якого має тривати відхилення частоти за порогом `Grid Freq Limit1 High`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L1 High Time`
- **Інші назви** · `Grid Frequency L1 High Time` · `HF1 Time`

Відлік стосується саме `Grid Freq Limit1 High`. Короткий вихід за верхню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Прив’язаний до [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high). Вихід за першу межу може тривати довше за короткий стрибок. Порівняйте тривалість події з цією витримкою. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high). Вона стосується підвищення частоти. Для протилежного напрямку передбачено окреме значення [`Grid Freq Limit1 Low Time`](/settings/grid_connect#gen-grid-freq-limit1-low-time).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit1-high-time,grid-freq-limit1-high#gen-pairs)

**Пов’язані налаштування** · [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high) · [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high)

### Grid Freq Limit2 High {#gen-grid-freq-limit2-high}

Верхній поріг частоти для ступеня 2 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L2 High`
- **Інші назви** · `Grid Frequency L2 High` · `HF2`

Верхні пороги зростають або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Freq Limit2 High Time`. При досягненні другого ступеня важлива вже його власна затримка.

**Логіка роботи**

- **Порядок порогів.** [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) ≤ `Grid Freq Limit2 High` ≤ [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high). Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Який ступінь діє.** Коли відхилення вже досягло другої межі, але ще не третьої, використовується [`Grid Freq Limit2 High Time`](/settings/grid_connect#gen-grid-freq-limit2-high-time). Час першого ступеня до нього не додається.
- **Скорочення на LCD.** HF2 позначає ступінь 2 для підвищення частоти. Поле у Гц задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Freq Limit2 High Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо частота виходить далі за верхню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Freq Limit2 High Time`](/settings/grid_connect#gen-grid-freq-limit2-high-time)** · Поріг і тривалість належать одному ступеню

`Grid Freq Limit2 High` визначає межу, а `Grid Freq Limit2 High Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit2-high,grid-freq-limit2-high-time#gen-pairs)

::: details Що перевірити · Grid Freq Limit2 High

**Що зіставляти із графіком частоти?**

Порівнюйте показ у Гц з порогом `Grid Freq Limit2 High`, а тривалість відхилення — із `Grid Freq Limit2 High Time`. Якщо досягнуто двох меж, швидше може відпрацювати інший ступінь. Зіставте момент проходження кожного порога і його витримку.

:::

**Пов’язані налаштування** · [`Grid Freq Limit1 High Time`](/settings/grid_connect#gen-grid-freq-limit1-high-time) · [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time)

### Grid Freq Limit2 High Time {#gen-grid-freq-limit2-high-time}

Час, протягом якого має тривати відхилення частоти за порогом `Grid Freq Limit2 High`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L2 High Time`
- **Інші назви** · `Grid Frequency L2 High Time` · `HF2 Time`

Відлік стосується саме `Grid Freq Limit2 High`. Короткий вихід за верхню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Діє разом із [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high). Якщо подія зачепила й перший ступінь, порівняйте обидві витримки. Час другого не потрібно додавати до часу першого. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high). Вона стосується підвищення частоти. Для протилежного напрямку передбачено окреме значення [`Grid Freq Limit2 Low Time`](/settings/grid_connect#gen-grid-freq-limit2-low-time).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit2-high-time,grid-freq-limit2-high#gen-pairs)

**Пов’язані налаштування** · [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) · [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high)

### Grid Freq Limit3 High {#gen-grid-freq-limit3-high}

Верхній поріг частоти для ступеня 3 під час роботи з мережею.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L3 High`
- **Інші назви** · `Grid Frequency L3 High` · `HF3`

Верхні пороги зростають або лишаються рівними від першого до третього ступеня. Порівняйте з `Grid Freq Limit3 High Time`. Третій ступінь відповідає за найбільше відхилення в цьому напрямку.

**Логіка роботи**

- **Порядок порогів.** [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) ≤ [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high) ≤ `Grid Freq Limit3 High`. Рівність сусідніх значень допускається. Під час збереження перевіряються вже задані сусідні пороги.
- **Який ступінь діє.** При досягненні третьої межі використовується [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time). У цьому ланцюжку друга і перша витримки не відлічуються паралельно з третьою.
- **Скорочення на LCD.** HF3 позначає ступінь 3 для підвищення частоти. Поле у Гц задає поріг, сусіднє поле часу — тривалість відхилення. Цифра позначає ступінь захисту, а не фазу.
- **Яку витримку перевіряти.** Для цього порога береться `Grid Freq Limit3 High Time`. Інше поле Time із сусіднім номером належить іншому ступеню. Якщо частота виходить далі за верхню межу, додатково перевірте решту ступенів.

**Разом із [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time)** · Поріг і тривалість належать одному ступеню

`Grid Freq Limit3 High` визначає межу, а `Grid Freq Limit3 High Time` задає витримку саме цього ступеня. Після відключення умови повернення до мережі перевіряються окремо.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit3-high,grid-freq-limit3-high-time#gen-pairs)

::: details Що перевірити · Grid Freq Limit3 High

**Що зіставляти із графіком частоти?**

Порівнюйте показ у Гц з порогом `Grid Freq Limit3 High`, а тривалість відхилення — із `Grid Freq Limit3 High Time`. Окремо перевірте доступність цього ступеня за Rule. Поява третього поля в загальному списку не підтверджує його роботу для кожного профілю.

:::

**Пов’язані налаштування** · [`Grid Freq Limit1 High Time`](/settings/grid_connect#gen-grid-freq-limit1-high-time) · [`Grid Freq Limit2 High Time`](/settings/grid_connect#gen-grid-freq-limit2-high-time)

### Grid Freq Limit3 High Time {#gen-grid-freq-limit3-high-time}

Час, протягом якого має тривати відхилення частоти за порогом `Grid Freq Limit3 High`.

- **Меню GEN** · `Grid Setting → Grid Protection → Grid Frequency L3 High Time`
- **Інші назви** · `Grid Frequency L3 High Time` · `HF3 Time`

Відлік стосується саме `Grid Freq Limit3 High`. Короткий вихід за верхню межу може завершитися раніше, ніж мине витримка цього ступеня. Якщо відхилення зачепило й інші ступені, розгляньте їх разом. Витримки не підсумовують.

**Логіка роботи**

- **Коли перевіряти цей час.** Порівнюйте саме з [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high). Для аналізу короткої події важливі одиниця часу і фактична тривалість виходу за третю межу. Нуль не приймається.
- **Коли йде відлік.** Це витримка для [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high). Вона стосується підвищення частоти. Для протилежного напрямку передбачено окреме значення [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-freq-limit3-high-time,grid-freq-limit3-high#gen-pairs)

**Пов’язані налаштування** · [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) · [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high)

## Приклади роботи · GEN

### Мережа вже повернулася. Чому немає потужності {#gen-example-grid-frequency-3}

Після зникнення мережі одна й та сама пауза на графіку може мати кілька різних причин.

| Що видно | Можлива причина | Як відрізнити |
| --- | --- | --- |
| Є напруга, але джерело не прийнято | Перевіряються напруга, частота та інші дозволи | Порівнюйте з Grid Volt Connect і Grid Freq Connect. Пороги аварійного відключення мають окреме призначення. |
| Мережа придатна, інвертор очікує | Відлік підключення | Для першого підключення перевірте Connect Time, після відключення — Reconnect Time. |
| Підключення відбулося, потужність росте поступово | Може працювати плавний старт | Перевірте Grid Soft Start і Power Soft Start Slope. Зміна нахилу не зменшить час очікування мережі. |

Якщо проблема повторюється, збережіть час, напругу та частоту для монтажника. Вибір Rule має відповідати погодженому профілю. Не змінюйте захисні межі для скорочення очікування.

### Матеріали виробника {#gen-reference}

- [Назви в Advanced · PDF, с. 43](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=43)

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

---
only: [GEN]
outline: [2, 3]
---

# Reactive Power Control (Коефіцієнт потужності та реактивна потужність)

## Призначення

> [!WARNING] Мережевий профіль і захист
> Значення залежать від обладнання й вимог оператора мережі. Зміни узгодьте з монтажником.

Спочатку з’ясуйте, який спосіб керування реактивною потужністю вибрано. Значення неактивної кривої можуть залишатися збереженими. Дотримуйтеся вимог оператора мережі.

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

| Група | Налаштування |
| --- | --- |
| Режим | [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) · [`Constant Power Factor Mode`](/settings/reactive_power_control#gen-constant-power-factor-mode) · [`Constant Power Factor`](/settings/reactive_power_control#gen-constant-power-factor) · [`Constant Reactive Power Mode`](/settings/reactive_power_control#gen-constant-reactive-power-mode) · [`Reactive Power Percent CMD`](/settings/reactive_power_control#gen-reactive-power-percent-cmd) · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode) · [`Autonomous Vref Adjustment`](/settings/reactive_power_control#gen-autonomous-vref-adjustment) · [`Vref adjustment time constant`](/settings/reactive_power_control#gen-vref-adjustment-time-constant) · [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode) |
| Volt-Var | [`Volt-Var V1`](/settings/reactive_power_control#gen-volt-var-v1) · [`Volt-Var V2`](/settings/reactive_power_control#gen-volt-var-v2) · [`Volt-Var V3`](/settings/reactive_power_control#gen-volt-var-v3) · [`Volt-Var V4`](/settings/reactive_power_control#gen-volt-var-v4) · [`Volt-Var Q1`](/settings/reactive_power_control#gen-volt-var-q1) · [`Volt-Var Q2`](/settings/reactive_power_control#gen-volt-var-q2) |
| P-Q та час реакції | [`P-Q P1`](/settings/reactive_power_control#gen-p-q-p1) · [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1) · [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2) · [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2) · [`P-Q P3`](/settings/reactive_power_control#gen-p-q-p3) · [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3) · [`Volt-Var · Open Loop Response Time`](/settings/reactive_power_control#gen-volt-var-open-loop-response-time) |
| Пороги PF | [`Power Factor Curve`](/settings/reactive_power_control#gen-pf-curve) · [`Lock-In Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-0) · [`Lock-In Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-0) · [`Lock-Out Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-1) · [`Lock-Out Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-1) |

## Налаштування

### Reactive Power Command Type {#gen-reactive-power-command-type}

Вибирає спосіб керування реактивною потужністю. Доступні варіанти залежать від мережевого профілю.

- **Меню GEN** · `Grid Setting → Power Command → Reactive Power Command Type`

`Constant Power Factor`, Constant Reactive Power та характеристики залежно від потужності або напруги є альтернативами. Зміна вибору може залишити параметри попереднього режиму на екрані. Діє характеристика, яку підтримує поточний мережевий профіль.

| Значення | Пояснення |
| --- | --- |
| `Unity PF` | Спеціального запиту реактивної потужності немає. Орієнтир для коефіцієнта потужності дорівнює одиниці. |
| `Constant Power Factor` | Підтримується вибраний коефіцієнт. Реактивна складова змінюється разом з активною потужністю. |
| `Constant Reactive Power` | Задається реактивна складова і напрям її дії, якщо профіль дозволяє такий вибір. |
| `P-Q Mode / Power Factor Curve` | У різних конфігураціях активна потужність є основою для вибору Q або коефіцієнта потужності. Важливо звірити тип характеристики. |
| `Voltage-Reactive Power Mode` | Величина Q залежить від напруги. За підтримки Autonomous Vref Adjustment змінюється також опорна напруга. |

**Логіка роботи**

- **Unity PF і заданий коефіцієнт.** Для [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) за V3/V4 у EU потрібен Unity PF. У режимі [`Constant Power Factor Mode`](/settings/reactive_power_control#gen-constant-power-factor-mode) навіть [`Constant Power Factor`](/settings/reactive_power_control#gen-constant-power-factor) зі значенням 1,000 не відкриває цей шлях.
- **Що взаємовиключне.** Для фіксованого коефіцієнта діє [`Constant Power Factor Mode`](/settings/reactive_power_control#gen-constant-power-factor-mode), для сталої реактивної потужності — [`Constant Reactive Power Mode`](/settings/reactive_power_control#gen-constant-reactive-power-mode). Вибір [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode) чи [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode) замінює попередній спосіб керування. Збережені числа не додаються до завдання кривої.
- **Що сумісне.** [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) змінює активну потужність і може залишатися ввімкненим при зміні способу регулювання реактивної. Реальна віддача залежить і від доступної повної потужності.

[Зв’язки з іншими налаштуваннями (14)](/settings/gen_working_modes?pair=reactive-power-command-type,rule#gen-pairs)

::: details Що перевірити · Reactive Power Command Type

**Чому зміна однієї характеристики не дає ефекту?**

Спочатку подивіться, яка характеристика обрана для Q. Наприклад, за сталого коефіцієнта зміна точки Q3 на іншій кривій сама не перемикає режим.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Constant Power Factor`](/settings/reactive_power_control#gen-constant-power-factor) · [`Reactive Power Percent CMD`](/settings/reactive_power_control#gen-reactive-power-percent-cmd) · [`Power Factor Curve`](/settings/reactive_power_control#gen-pf-curve)

### Constant Power Factor Mode {#gen-constant-power-factor-mode}

Задає роботу зі сталим коефіцієнтом потужності.

Працює за вибору цього режиму. Значення `Constant Power Factor` визначає співвідношення активної та повної потужностей. Після переходу на керування за кривою стара ціль уже не визначає реакцію.

**Логіка роботи**

- **Пріоритет.** За чинного режиму контролер використовує [`Constant Power Factor`](/settings/reactive_power_control#gen-constant-power-factor). Якщо вибрано [`Constant Reactive Power Mode`](/settings/reactive_power_control#gen-constant-reactive-power-mode) або [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode), старий коефіцієнт може залишитися в налаштуваннях без впливу на поточне завдання.
- **При зміні навантаження.** Для підтримання сталого коефіцієнта реактивна потужність змінюється разом з активною. За сталого Q співвідношення змінювалося б.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=constant-power-factor-mode,voltage-active-power-mode#gen-pairs)

::: details Що перевірити · Constant Power Factor Mode

**Чому при сталому коефіцієнті змінюється Q?**

Коефіцієнт задає співвідношення. За зміни активної потужності потрібна інша реактивна складова, щоб утримувати те саме співвідношення.

**Після вибору іншого способу попередні значення видно**

Спочатку прочитайте `Reactive Power Command Type`. Постійний коефіцієнт, постійна Q та залежність від потужності мають різні умови. Збережене значення іншого способу саме не керує виходом.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type)

### Constant Power Factor {#gen-constant-power-factor}

Цільове співвідношення активної потужності до повної в режимі сталого коефіцієнта.

- **Меню GEN** · `Grid Setting → Power Command → Power Factor Command`
- **Інші назви** · `Power Factor Command`

**Діапазон значень та умови.** У режимі сталого коефіцієнта його модуль може становити від 0,750 до 1,000 із кроком 0,001. Напрямок реактивної складової визначається окремо.

Наприклад, для 4 кВт активної потужності при коефіцієнті 0,8 потрібно 5 кВА повної. Струмові обмеження інвертора можуть обмежити доступну активну потужність.

**Логіка роботи**

- **Де реактивна складова стає нульовою.** У режимі [`Constant Power Factor Mode`](/settings/reactive_power_control#gen-constant-power-factor-mode) модуль коефіцієнта задають із кроком 0,001. При 1,000 завдання реактивної потужності дорівнює нулю для обох напрямків. Для перевірки напряму дивіться також [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) та чинний профіль.
- **Коли число впливає.** Потрібен [`Constant Power Factor Mode`](/settings/reactive_power_control#gen-constant-power-factor-mode). У режимі [`Power Factor Curve`](/settings/reactive_power_control#gen-pf-curve) робочу величину формує крива. Для перевірки звірте активну та повну потужності за той самий момент.

**Приклад.** При 4 кВт і 5 кВА модуль реактивної потужності дорівнює 3 квар. Саме значення 0,8 без вказаного напрямку ще не показує, чи реактивна потужність ємнісна або індуктивна.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=constant-power-factor,reactive-power-command-type#gen-pairs)

::: details Що перевірити · Constant Power Factor

**Як оцінити повну потужність?**

За 4 кВт і модуля коефіцієнта 0,8 отримуємо 4 ÷ 0,8 = 5 кВА. Це приклад для синусоїдального струму без додаткових обмежень. Напрямок Q із самого модуля не визначити.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type)

### Constant Reactive Power Mode {#gen-constant-reactive-power-mode}

Підтримує задану реактивну складову з вибраним напрямком.

Для ємнісного та індуктивного режиму напрямок різний. Використовуйте лише параметри відповідного мережевого профілю. Тут визначальним є `Reactive Power Percent CMD`.

**Логіка роботи**

- **Що змінюється.** Якщо активна потужність зменшилася, завдання [`Reactive Power Percent CMD`](/settings/reactive_power_control#gen-reactive-power-percent-cmd) може залишитися тим самим. Коефіцієнт потужності при цьому зміниться. Перевіряйте обраний режим через [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type).

**Приклад.** За незмінної команди на реактивну потужність зміна сонячної генерації може змінити коефіцієнт потужності. Це очікувана відмінність від `Constant Power Factor Mode`.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=constant-reactive-power-mode,reactive-power-command-type#gen-pairs)

::: details Що перевірити · Constant Reactive Power Mode

**Чи лишиться постійним коефіцієнт потужності?**

Якщо Q зберігається, а P зменшується, реактивна складова стає більшою часткою повної потужності. Показ коефіцієнта може змінюватися.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

### Reactive Power Percent CMD {#gen-reactive-power-percent-cmd}

Задає величину реактивної потужності у відсотках бази, визначеної профілем.

- **Меню GEN** · `Grid Setting → Power Command → Reactive Power Percent`
- **Інші назви** · `Reactive Power Percent`

**Діапазон значень та умови.** Модуль команди 0–80% із кроком 1 відсотковий пункт. Напрямок та доступність визначає вибраний режим.

За активного `Voltage-Reactive Power Mode` величину визначає крива, тому редагування сталої команди може не мати видимого ефекту.

**Логіка роботи**

- **Вибір режиму.** Параметр задає частку реактивної потужності за [`Constant Reactive Power Mode`](/settings/reactive_power_control#gen-constant-reactive-power-mode). Якщо [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) вибирає сталий коефіцієнт або криву, заданий відсоток уже не визначає реакцію.
- **Інше обмеження.** [`Active Power Percent`](/settings/active_power_control#gen-active-power-percent) стосується активної потужності. За одночасного запиту активної та реактивної складових інвертор усе одно обмежений доступним струмом.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=reactive-power-percent-cmd,constant-reactive-power-mode#gen-pairs)

::: details Що перевірити · Reactive Power Percent CMD

**Чи можна додати кВт і квар?**

За 4 кВт і 3 квар повна потужність дорівнює 5 кВА за синусоїдального режиму. Перевіряйте базу для відсотків та знак реактивної складової.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

### Voltage-Reactive Power Mode {#gen-voltage-reactive-power-mode}

Інвертор змінює реактивну потужність залежно від напруги мережі.

- **Інші назви** · `Volt-Var` · `Q(V)`

V1–V4 визначають ділянки кривої, а Q задає реакцію. Контролер може враховувати мінімальну активну потужність та затримку. Вибір цієї кривої замінює сталий режим реактивної потужності.

**Логіка роботи**

- **Коли крива чекає.** У сумісному профілі потужність має перевищити [`Lock-In Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-0). Крива може залишитися активною до зниження нижче [`Lock-Out Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-1). Тому однакова напруга при різному навантаженні не гарантує однакову реакцію.
- **Як читати точки.** Знайдіть, між якими точками V1–V4 лежить напруга. Швидкість реакції залежить від Volt-Var · Open Loop Response Time.
- **Як читати графік.** На горизонтальній осі розташовані напруги V1–V4. На вертикальній осі вказано реактивну потужність. Для цього GEN підтверджені окремі величини [`Volt-Var Q1`](/settings/reactive_power_control#gen-volt-var-q1) і [`Volt-Var Q2`](/settings/reactive_power_control#gen-volt-var-q2). Не вважайте всі чотири підписи Q незалежними уставками.

**Разом із [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode)** · Як вибір Q(V) впливає на Volt-Watt

У сімействі EU / International вибір Q(V) прибирає дозвіл на обмеження P за V3/V4. Для Volt-Watt за цими точками потрібен Unity PF. Перемикач Volt-Watt може залишатися ввімкненим. [Умови й винятки для GEN](/settings/active_power_control#guide-eu-volt-watt)

[Зв’язки з іншими налаштуваннями (10)](/settings/gen_working_modes?pair=voltage-reactive-power-mode,voltage-active-power-mode#gen-pairs)

::: details Що перевірити · Voltage-Reactive Power Mode

**Чому зміна напруги не завжди змінює Q?**

На пласкій ділянці сусідні значення Q однакові. Важливі також вибраний профіль, пороги доступності характеристики й поточна опорна напруга.

**Чому при зміні напруги реакції не видно**

Перевірте режим Voltage-Reactive Power, активну потужність, опорну напругу та ділянку між найближчими точками. На горизонтальній ділянці Q не змінюється. Повільну реакцію може пояснювати Open Loop Response Time.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Autonomous Vref Adjustment`](/settings/reactive_power_control#gen-autonomous-vref-adjustment) · [`Vref adjustment time constant`](/settings/reactive_power_control#gen-vref-adjustment-time-constant) · [`Volt-Var V1`](/settings/reactive_power_control#gen-volt-var-v1) · [`Volt-Var V2`](/settings/reactive_power_control#gen-volt-var-v2) · [`Volt-Var V3`](/settings/reactive_power_control#gen-volt-var-v3) · [`Volt-Var V4`](/settings/reactive_power_control#gen-volt-var-v4)

### Autonomous Vref Adjustment {#gen-autonomous-vref-adjustment}

Дозволяє автоматично зміщувати опорну напругу для регулювання Volt-Var.

- **Інші назви** · `Auto Vref`

У сумісному профілі інвертор орієнтується на поступову зміну напруги мережі. Vref Adjustment Time Constant визначає, наскільки швидко вона враховується. У статичному режимі опорна напруга сама не підлаштовується.

**Логіка роботи**

- **Вибір способу.** У режимі автоматичної опори повільні зміни мережі впливають на центр характеристики. Поки [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) використовує сталий коефіцієнт, зсув опори Volt-Var не визначає завдання.
- **Різні часові параметри.** [`Vref adjustment time constant`](/settings/reactive_power_control#gen-vref-adjustment-time-constant) визначає, як швидко змінюється опора. [`Volt-Var · Open Loop Response Time`](/settings/reactive_power_control#gen-volt-var-open-loop-response-time) впливає на реакцію потужності. Ці часові параметри не взаємозамінні.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=autonomous-vref-adjustment,reactive-power-command-type#gen-pairs)

::: details Що перевірити · Autonomous Vref Adjustment

**Чому при тій самій напрузі результат згодом інший?**

Якщо опорна напруга автоматично змістилася, відхилення від неї вже інше. Порівняйте також тривалість попереднього стану мережі.

:::

**Пов’язані налаштування** · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### Vref adjustment time constant {#gen-vref-adjustment-time-constant}

Визначає, наскільки швидко опорна напруга реагує на тривалу зміну мережі.

Застосовується разом з `Autonomous Vref Adjustment`. При фіксованій опорі зміна цієї величини може нічого не дати.

**Логіка роботи**

- **Що означає час у меню.** У режимі [`Autonomous Vref Adjustment`](/settings/reactive_power_control#gen-autonomous-vref-adjustment) контролер приймає 0–8 000 з кроком 1. У LuxCloud шкалу підписано в секундах. Реакція залежить ще й від внутрішнього відліку та відхилення напруги. Нуль прибирає згладжування цього параметра. Він не вимикає саму характеристику.
- **Як це помітити.** Короткий стрибок напруги і тривале підвищення на ту саму величину по-різному впливають на рухому опору. Більша часова стала зазвичай означає повільніше наближення до нового рівня.
- **Умова.** Перевірте [`Autonomous Vref Adjustment`](/settings/reactive_power_control#gen-autonomous-vref-adjustment) та вибраний спосіб [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type). При фіксованій  відлік адаптації не пояснює затримки реактивної потужності.
- **Чому результат видно із затримкою.** Коли автоматична опора активна, більше значення послаблює вплив одного нового вимірювання. Після короткого стрибка напруги  може майже не змінитися. Точний час встановлення залежить від профілю.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=vref-adjustment-time-constant,autonomous-vref-adjustment#gen-pairs)

::: details Що перевірити · Vref adjustment time constant

**Чи це затримка перед вимкненням?**

Це час реакції опорної напруги. Для відключення перевіряються власні межі й витримки захистів, незалежно від того, чи встигла змінитися опорна величина.

:::

**Пов’язані налаштування** · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### P-Q Mode {#gen-p-q-mode}

Вибирає зміну реактивної потужності залежно від активної потужності інвертора.

- **Інші назви** · `Watt-Var`

У сумісній конфігурації до P1 включно реакція нульова. Вище P1 до P2 включно діє Q2. Між P2 і P3 значення змінюється поступово до Q3. В інших профілях діє інша характеристика.

**Логіка роботи**

- **Приклад для трьох точок.** Якщо [`P-Q P1`](/settings/reactive_power_control#gen-p-q-p1), [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2) та [`P-Q P3`](/settings/reactive_power_control#gen-p-q-p3) дорівнюють 20%, 50% та 80%, у відповідній гілці P-Q до 20% включно Q дорівнює нулю. Вище 20% до 50% включно діє [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2). Вище 50% до 80% значення змінюється від [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1) до [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3). Далі діє кінцева точка Q3. Спершу перевірте вибраний у [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) режим.
- **Які значення діють.** У профілі з трьома точками активної потужності потрібен послідовний порядок [`P-Q P1`](/settings/reactive_power_control#gen-p-q-p1), [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2), [`P-Q P3`](/settings/reactive_power_control#gen-p-q-p3). Якщо дві точки збігаються, між ними не залишається ділянки для регулювання.
- **Нюанс переходу.** У відповідному профілі точно на P2 ще діє [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2). Одразу вище P2 починається перехід від [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1) до [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3). Тому всі три Q не можна просто з’єднати прямою в порядку номерів.

**Приклад.** Для триточкового варіанта нехай P1 = 20%, P2 = 50%, P3 = 80%. При 20% діє нульова реактивна команда, при 50% ще діє Q2. При 65% контролер перебуває посередині переходу від Q1 до Q3. Цей приклад не стосується профілю з кривою коефіцієнта потужності.

[Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=p-q-mode,reactive-power-command-type#gen-pairs)

::: details Що перевірити · P-Q Mode

**Чому при стабільній напрузі змінюється Q?**

Поточну ділянку визначає активна потужність. Якщо сонце зайшло за хмару, робоча точка може перейти на іншу ділянку навіть при незмінній напрузі.

**Чому сусідня точка не впливає**

Звірте, де саме відносно P1, P2 і P3 перебуває поточна активна потужність. При режимі Constant Reactive Power замість профілю P-Q застосовується постійна команда.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) · [`Power Factor Curve`](/settings/reactive_power_control#gen-pf-curve)

### Volt-Var V1 {#gen-volt-var-v1}

Напруга у точці 1 кривої Volt-Var.

- **Інші назви** · `V1 (V)`

**Діапазон значень та умови.** Крок 0,1 В. Нижня крайня точка. Для плавної ділянки потрібна напруга нижча за V2.

Це нижня крайня точка. Значення V1 визначає, за якої напруги застосовується Q1. Перевірте порядок напруг від V1 до V4. За іншого способу регулювання реактивної потужності ця крива може не діяти.

**Логіка роботи**

- **Зв’язок із наступною точкою.** Порівняйте [`Volt-Var Q1`](/settings/reactive_power_control#gen-volt-var-q1) та [`Volt-Var Q2`](/settings/reactive_power_control#gen-volt-var-q2). Якщо їхні значення однакові, на прямій між першими двома точками реактивна потужність не змінюється. [`Volt-Var V2`](/settings/reactive_power_control#gen-volt-var-v2) визначає кінець цієї ділянки.

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=volt-var-v1,volt-var-q1#gen-pairs)

::: details Що перевірити · Volt-Var V1

**Що визначає пара V1 і Q1?**

Зсув точки напруги змінює місце переходу між ділянками. На нижньому краї перевіряйте також напрямок Q1 і відстань до V2.

:::

**Пов’язані налаштування** · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### Volt-Var V2 {#gen-volt-var-v2}

Напруга у точці 2 кривої Volt-Var.

- **Інші назви** · `V2 (V)`

**Діапазон значень та умови.** Крок 0,1 В. Друга точка має бути строго нижчою за номінальну напругу. Рівність не проходить перевірку.

Це друга точка. Значення V2 визначає, за якої напруги застосовується Q2. Перевірте порядок напруг від V1 до V4. За іншого способу регулювання реактивної потужності ця крива може не діяти.

**Логіка роботи**

- **Як читати середню ділянку.** Між V2 і Volt-Var V3 реакція залежить від обох кінців ділянки. Нуль у Volt-Var Q2 сам по собі ще не гарантує нульову реакцію в усьому проміжку.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=volt-var-v2,volt-var-v1#gen-pairs)

::: details Що перевірити · Volt-Var V2

**Що визначає пара V2 і Q2?**

Зсув точки напруги змінює місце переходу між ділянками. Порівняйте ділянки V1–V2 та V2–V3. Якщо Q2 дорівнює Q3, на середній ділянці запит сталий.

:::

**Пов’язані налаштування** · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### Volt-Var V3 {#gen-volt-var-v3}

Напруга третьої точки Volt-Var. За певних профілів це також початок зниження активної потужності у Volt-Watt.

- **Інші назви** · `V3(V)` · `QV Curve V1H` · `V1H`

**Діапазон значень та умови.** Поле допускає 0–320,0 В із кроком 0,1 В. Для спадної кривої потрібно V3 < V4. Допустимі для об’єкта значення визначає профіль мережі.

Для Volt-Var ця точка належить до верхньої частини кривої реактивної потужності. Підпис Q3 на графіку не підтверджує наявності окремого налаштування Q3 у GEN. Для Volt-Watt на сумісних профілях беруть саме напругу V3.

[Порядок зміни V3 і V4 в LuxCloud](/settings/active_power_control#guide-vw-luxcloud) · [Крива та приклад у кВт](/settings/active_power_control#guide-vw-power) · [Виняток CEI 0-21](/settings/active_power_control#guide-vw-cei)

**Логіка роботи**

- **Яку точку змінювати першою.** Якщо нова V3 дорівнює старій [`Volt-Var V4`](/settings/reactive_power_control#gen-volt-var-v4) або вища за неї, спочатку підніміть V4. Для роботи [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) за цією кривою виберіть Disable у [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode).
- **Коли починається обмеження P.** При Unity PF і відповідному [`Rule`](/settings/rule#gen-rule) для [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) спад починається вище V3. На самій V3 за умови V3 нижче [`Volt-Var V4`](/settings/reactive_power_control#gen-volt-var-v4) ліміт дорівнює 100%.
- **Залежність від опори.** Перевірте Reactive Power Command Type. За активного Autonomous Vref Adjustment та сама мережева напруга з часом може відповідати іншій точці кривої.

[Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=volt-var-v3,volt-var-v4#gen-pairs)

::: details Що перевірити · Volt-Var V3

**Що означає напруга рівно V3 для Volt-Watt?**

Якщо V3 нижче V4, на самій V3 крива ще дозволяє 100% базової потужності. Зниження почнеться, коли середня напруга перевищить V3.

:::

**Пов’язані налаштування** · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### Volt-Var V4 {#gen-volt-var-v4}

Напруга четвертої точки Volt-Var. У звичайній кривій Volt-Watt для EU це точка, на якій доступно 20% базової потужності.

- **Інші назви** · `V4(V)` · `QV Curve V2H` · `V2H`

**Діапазон значень та умови.** Від номінальної напруги плюс 0,1 В до 320,0 В, крок 0,1 В. За номіналу 230 В нижня межа поля дорівнює 230,1 В. Для спадної кривої V4 має бути вище V3.

Для Volt-Var ця точка належить до верхньої частини кривої реактивної потужності. Підпис Q4 на графіку не підтверджує наявності окремого налаштування Q4 у GEN. Для Volt-Watt на сумісних профілях беруть саме напругу V4.

[Порядок зміни V3 і V4 в LuxCloud](/settings/active_power_control#guide-vw-luxcloud) · [Крива та приклад у кВт](/settings/active_power_control#guide-vw-power) · [Виняток CEI 0-21](/settings/active_power_control#guide-vw-cei)

**Логіка роботи**

- **Як зменшити обидві напруги.** Якщо нова V4 не перевищує чинну [`Volt-Var V3`](/settings/reactive_power_control#gen-volt-var-v3), спочатку зменште V3. Прочитайте обидва поля після кожного збереження. У режимі [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) для профілю CEI 0-21 у стані Battery Grid On пороги фіксовані.
- **Що відбувається вище V4.** У звичайній кривій EU для [`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) при V4 залишається 20%. Далі ліміт падає до нуля ще за чверть відстані між [`Volt-Var V3`](/settings/reactive_power_control#gen-volt-var-v3) і V4. [`Volt-Watt P2`](/settings/active_power_control#gen-volt-watt-p2) на це не впливає.
- **Верхня ділянка.** Між Volt-Var V3 і V4 за однакової зміни Q вужчий проміжок напруг дає більшу зміну на вольт. Grid Volt Connect High задає окремий допуск для підключення.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=volt-var-v4,volt-var-v3#gen-pairs)

::: details Що перевірити · Volt-Var V4

**Чи відключається інвертор на V4?**

На V4 крива Volt-Watt залишає 20% базової потужності. Наприклад, від 8 кВт це 1,6 кВт. Захист від перенапруги має власну межу й витримку часу.

:::

**Пов’язані налаштування** · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### Volt-Var Q1 {#gen-volt-var-q1}

Реактивна потужність у точці 1 кривої Volt-Var.

- **Інші назви** · `Q1 (%)`

**Діапазон значень та умови.** Діапазон величини 0–80% із кроком 1 відсотковий пункт у сумісній конфігурації. Спосіб використання залежить від обраної характеристики.

Це нижня крайня точка. Значення V1 визначає, за якої напруги застосовується Q1. У деяких профілях значення пов’язане з іншими точками або задається автоматично. Перевірте форму всієї кривої після зміни.

**Логіка роботи**

- **Що змінює.** За незмінних напруг [`Volt-Var V1`](/settings/reactive_power_control#gen-volt-var-v1) і [`Volt-Var V2`](/settings/reactive_power_control#gen-volt-var-v2) зміна Q1 впливає на нахил першої ділянки відносно [`Volt-Var Q2`](/settings/reactive_power_control#gen-volt-var-q2). Перевірте вибір режиму через [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type).
- **Коли налаштування спільне.** В одному з варіантів [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode) збережена величина Q1 також бере участь у розрахунку [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1). Зміна способу керування змінює умови її використання.

[Зв’язки з іншими налаштуваннями (7)](/settings/gen_working_modes?pair=volt-var-q1,voltage-reactive-power-mode#gen-pairs)

::: details Що перевірити · Volt-Var Q1

**Що визначає пара V1 і Q1?**

При фіксованій напрузі точки зміна Q впливає на величину реакції і нахил сусідньої ділянки. На нижньому краї перевіряйте також напрямок Q1 і відстань до V2.

:::

**Пов’язані налаштування** · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### Volt-Var Q2 {#gen-volt-var-q2}

Реактивна потужність у точці 2 кривої Volt-Var.

- **Інші назви** · `Q2 (%)`

Для обох точок [Q1 і Q2](#gen-volt-var-q1) межі однакові. Щоб змінити напругу другої точки, перевірте [Volt-Var V2](#gen-volt-var-v2).

Це друга точка. Значення V2 визначає, за якої напруги застосовується Q2. У деяких профілях значення пов’язане з іншими точками або задається автоматично. Перевірте форму всієї кривої після зміни.

**Логіка роботи**

- **Де ще використовується.** У відповідних профілях величина Q2 використовується і для [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2). Хоча спосіб керування обирається один, після редагування перевірте, яке значення збереглося для обох характеристик.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=volt-var-q2,voltage-reactive-power-mode#gen-pairs)

::: details Що перевірити · Volt-Var Q2

**Що визначає пара V2 і Q2?**

При фіксованій напрузі точки зміна Q впливає на величину реакції і нахил сусідньої ділянки. Порівняйте ділянки V1–V2 та V2–V3. Якщо Q2 дорівнює Q3, на середній ділянці запит сталий.

:::

**Пов’язані налаштування** · [`Volt-Var V2`](/settings/reactive_power_control#gen-volt-var-v2) · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode)

### P-Q P1 {#gen-p-q-p1}

Межа активної потужності для точки 1 характеристики P-Q.

- **Інші назви** · `P1 (%)`

**Діапазон значень та умови.** Від 0 до 100% із кроком 1 відсотковий пункт. Для трьох ділянок потрібен порядок P1 &lt; P2 &lt; P3. Прийняте значення однієї точки не перевіряє весь порядок.

**Логіка роботи**

- **Вибір характеристики.** Для цієї точки потрібна відповідна гілка [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode). Якщо реакцію визначає напруга, перевірте [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode). За сталої активної потужності обидві криві можуть поводитися по-різному.

**Приклад.** Рівно на P1 у цьому профілі ще діє нульова реактивна потужність. Щойно активна потужність стає більшою за P1, застосовується Q2, аж до P2 включно.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=p-q-p1,p-q-mode#gen-pairs)

::: details Що перевірити · P-Q P1

**Що відбувається біля цієї точки P-Q?**

Коли P дорівнює P1, у розглянутому профілі ще діє нульова реактивна складова. Перехід до Q2 можливий лише вище P1.

:::

**Пов’язані налаштування** · [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2) · [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2) · [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1)

### P-Q Q1 {#gen-p-q-q1}

Значення реактивної потужності для точки 1 характеристики P-Q.

- **Інші назви** · `Q1 (%)`

У сумісному профілі величини Q1, Q2 та Q3 задають від 0 до 80% з кроком 1 відсотковий пункт. Які точки використовує інвертор, визначає активний профіль.

Ця величина може визначати початок похилої ділянки між P2 та P3. Не слід вважати, що при P1 інвертор завжди видає Q1.

**Логіка роботи**

- **Коли видно вплив.** У профілі з трьома точками P ділянка між [`P-Q P1`](/settings/reactive_power_control#gen-p-q-p1) та [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2) використовує [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2). Вплив Q1 шукайте вище P2, де починається перехід до [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3).

[Зв’язки з іншими налаштуваннями (7)](/settings/gen_working_modes?pair=p-q-q1,p-q-mode#gen-pairs)

::: details Що перевірити · P-Q Q1

**Що відбувається біля цієї точки P-Q?**

Перевірте потужність між P2 та P3. У цьому профілі Q1 задає початок переходу, тому на самій точці P1 ефекту може не бути.

:::

**Пов’язані налаштування** · [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode)

### P-Q P2 {#gen-p-q-p2}

Межа активної потужності для точки 2 характеристики P-Q.

- **Інші назви** · `P2 (%)`

Середню точку задають вище [P1](#gen-p-q-p1) і нижче [P3](#gen-p-q-p3). Наприклад, між 20% та 80% можна вибрати 21–79%.

Вище P1 і до P2 включно діє Q2. Після P2 починається перехід від Q1 до Q3. Перевірте, що P1 нижче P2, а P2 нижче P3.

**Логіка роботи**

- **Як перевірити порядок точок.** Потужність у кожній точці задається в межах 0–100% з кроком 1 пункт. Для послідовної кривої перевірте [`P-Q P1`](/settings/reactive_power_control#gen-p-q-p1), потім P2, потім [`P-Q P3`](/settings/reactive_power_control#gen-p-q-p3). Прийняття трьох окремих значень не перевіряє всю криву. За однакових сусідніх P між ними немає інтервалу для плавної зміни Q.
- **На межі.** При P рівно на P2 ще береться [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2). Після перевищення починається ділянка від [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1) до [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3). Якщо Q1 та Q2 різні, одразу після точки можливий стрибок.

[Зв’язки з іншими налаштуваннями (6)](/settings/gen_working_modes?pair=p-q-p2,p-q-mode#gen-pairs)

::: details Що перевірити · P-Q P2

**Що відбувається біля цієї точки P-Q?**

На P2 ще використовується Q2. Одразу вище може починатися зі значення Q1. Якщо Q1 і Q2 різні, очікуйте різні результати обабіч межі.

:::

**Пов’язані налаштування** · [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode)

### P-Q Q2 {#gen-p-q-q2}

Значення реактивної потужності для точки 2 характеристики P-Q.

- **Інші назви** · `Q2 (%)`

Межі наведено в [P-Q Q1](#gen-p-q-q1). Звірте також [P2](#gen-p-q-p2), щоб визначити, до якої потужності діє ця ділянка.

Діє вище P1 до P2 включно. У частині профілів зміна Q2 також впливає на характеристику Volt-Var.

**Логіка роботи**

- **Чому змінилося інше поле.** В окремих профілях це саме значення використовується як [`Volt-Var Q2`](/settings/reactive_power_control#gen-volt-var-q2). Новий спосіб через [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) змінює те, як інвертор застосовує збережену величину.

**Приклад.** Якщо активна потужність дорівнює P2, діє Q2. Трохи вище P2 починається інша ділянка, для якої потрібні Q1 та Q3. Саме тому величина Q2 не описує всю криву.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=p-q-q2,p-q-mode#gen-pairs)

::: details Що перевірити · P-Q Q2

**Що відбувається біля цієї точки P-Q?**

За P між P1 та P2 значення Q2 може діяти на всьому відрізку. Не припускайте, що інвертор інтерполює між Q1 і Q2.

:::

**Пов’язані налаштування** · [`P-Q P1`](/settings/reactive_power_control#gen-p-q-p1) · [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2) · [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1) · [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3) · [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode)

### P-Q P3 {#gen-p-q-p3}

Межа активної потужності для точки 3 характеристики P-Q.

- **Інші назви** · `P3 (%)`

Остання точка має бути вище [P2](#gen-p-q-p2). Якщо P2 дорівнює 99%, за кроку 1 відсотковий пункт залишається тільки 100%.

Між P2 і P3 реактивна потужність змінюється від Q1 до Q3. Вище P3 залишається Q3. Для похилої ділянки P3 має перевищувати P2.

**Логіка роботи**

- **Що стається при рівних точках.** Якщо P2 дорівнює P3, проміжку для плавного переходу від [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1) до [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3) не залишається. Тому для трьох окремих ділянок потрібен строгий порядок P1 < P2 < P3.
- **Як зміниться нахил.** При незмінному [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2) і різних Q1 та Q3 збільшення відстані до P3 робить перехід плавнішим. Збіг P2 і P3 прибирає проміжок для переходу.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=p-q-p3,p-q-mode#gen-pairs)

::: details Що перевірити · P-Q P3

**Що відбувається біля цієї точки P-Q?**

Зміна P3 при незмінній P2 змінює ширину перехідної ділянки. За однакових Q1 і Q3 помітного нахилу не буде.

:::

**Пов’язані налаштування** · [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3) · [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode)

### P-Q Q3 {#gen-p-q-q3}

Значення реактивної потужності для точки 3 характеристики P-Q.

- **Інші назви** · `Q3 (%)`

Межі величини Q наведено в [P-Q Q1](#gen-p-q-q1). Роботу третьої точки перевіряйте разом із [P3](#gen-p-q-p3).

Це кінцеве значення реактивної потужності після P3. У відповідному профілі воно також визначає нахил між P2 та P3.

Використання Q3 саме у триточковій кривій P-Q підтверджене для альтернативного сімейства правил і вибраного P-Q Mode. Для кривої Volt-Watt за V3/V4 це значення не потрібне.

**Логіка роботи**

- **Умова застосування.** Потрібна підтримка триточкової характеристики [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode) у конкретному [`Rule`](/settings/rule#gen-rule). У профілях з іншим розрахунком збереження Q3 не гарантує зміни поведінки.

**Приклад.** Якщо активна потужність нижча за P2, зміни останньої точки на цій ділянці не видно. При потужності вище P3 працює саме кінцеве значення.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=p-q-q3,p-q-mode#gen-pairs)

::: details Що перевірити · P-Q Q3

**Що відбувається біля цієї точки P-Q?**

У середині лінійної ділянки P2–P3 орієнтиром є середнє між Q1 і Q3. Якщо активний інший спосіб керування Q, такий прогноз не застосовується.

:::

**Пов’язані налаштування** · [`P-Q P3`](/settings/reactive_power_control#gen-p-q-p3)

### Volt-Var · Open Loop Response Time {#gen-volt-var-open-loop-response-time}

Визначає витримку або плавність зміни реактивної потужності за напругою. Вибір залежить від профілю.

- **Інші назви** · `Open Loop Response Time`

Впливає на затримку або плавність зміни реактивної потужності після зміни напруги. За режиму `Constant Power Factor` ця крива не керує виходом.

**Логіка роботи**

- **Що означає нуль.** Контролер зберігає ціле значення від 0 до 65 535 з кроком 1. У режимі згладжування нуль передає нове завдання без домішки попереднього. У варіанті з лічильником значення визначає поріг відліку. Переносити секунди з [`Vref adjustment time constant`](/settings/reactive_power_control#gen-vref-adjustment-time-constant) сюди не слід.
- **Що відбувається першим.** Перевірте вибір [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode) та умови [`Lock-In Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-0). У профілях із затримкою спочатку має бути дозвіл на роботу кривої, а вже потім формується реакція з відповідною швидкістю.
- **Інша часова стала.** Для повільного зміщення опорної напруги існує [`Vref adjustment time constant`](/settings/reactive_power_control#gen-vref-adjustment-time-constant). Це окремий процес.
- **Дві можливі реакції.** Профіль визначає, чи відлічувати витримку до зміни, чи згладжувати кожне нове значення. Для згладжування нуль означає негайну передачу нового завдання.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=volt-var-open-loop-response-time,voltage-reactive-power-mode#gen-pairs)

::: details Що перевірити · Volt-Var · Open Loop Response Time

**Чому зміна Vref та відгук Q не збігаються в часі?**

Спершу може зміститися сама опора, потім регулятор відпрацьовує потрібну реактивну потужність. Кожен етап має свою часову характеристику.

:::

### Power Factor Curve {#gen-pf-curve}

Змінює коефіцієнт потужності залежно від активної потужності.

- **Інші назви** · `cosφ(P)` · `PF Curve`

На відміну від `Constant Power Factor`, результат залежить від поточного навантаження та точок характеристики. В окремих профілях реакція додатково залежить від напруги мережі. Вибір іншого способу керування реактивною потужністю прибирає цю дію.

**Логіка роботи**

- **Умова активації.** У відповідному профілі для ввімкнення потрібні достатня активна потужність і виконана умова [`Lock-In Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-0). Вихід із режиму може відбутися через [`Lock-Out Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-1) або зменшення потужності.
- **Якщо значення незмінне.** Звірте [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type). За сталого коефіцієнта чи іншої характеристики точки цієї кривої можуть залишатися записаними без поточного впливу.

[Зв’язки з іншими налаштуваннями (4)](/settings/gen_working_modes?pair=pf-curve,constant-power-factor#gen-pairs)

::: details Що перевірити · Power Factor Curve

**Чи це те саме, що P-Q Mode?**

В одному випадку за активною потужністю визначається ціль коефіцієнта, в іншому — реактивна потужність. Для порівняння важливий активний режим Q.

:::

[Що саме змінює кожна крива](/settings/reactive_power_control#gen-example-limit-active-power-enable-27)

**Пов’язані налаштування** · [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode)

### Lock-In Grid Voltage for PF Curve {#gen-pf-voltage-0}

Верхня межа для ввімкнення характеристики коефіцієнта потужності.

У відповідному профілі CEI 0-21 функція вмикається вище верхньої межі при достатній активній потужності. Коли напруга нижча за нижню межу або замало потужності, функція вимикається. Між межами попередній стан може зберігатися. Інший профіль може інакше обробляти рівність.

**Логіка роботи**

- **Чому важлива сусідня межа.** Для напруги передбачено 0–300,0 В із кроком 0,1 В. Порівняйте з [`Lock-Out Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-1). Точку ввімкнення розміщують вище за точку вимкнення, щоб у проміжку зберігався попередній стан. Контролер може прийняти окремі значення без перевірки цього порядку.
- **Приклад для CEI 0-21.** Для дозволу кривої потрібна напруга строго вище Lock-In та достатня активна потужність. При падінні напруги нижче [`Lock-Out Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-1) або втраті умови потужності дозвіл знімається. Рівність із порогом напруги не виконує строгого порівняння. Обидві межі перевіряються окремо.
- **На точному порозі.** У відповідній гілці CEI 0-21 потрібне перевищення цієї напруги. Рівності для нового ввімкнення недостатньо. Після ввімкнення перевіряється інша межа [`Lock-Out Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-1).

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=pf-voltage-0,pf-curve#gen-pairs)

::: details Що перевірити · Lock-In Grid Voltage for PF Curve

**Чи достатньо лише високої напруги?**

Для відповідного профілю важливий також рівень активної потужності. Якщо він малий, перевищення напругою порога саме по собі ще не гарантує активацію.

:::

### Lock-In Power for Q(V) {#gen-qv-power-0}

Вмикає реакцію Volt-Var після перевищення верхнього порога активної потужності.

У відповідному профілі CEI 0-21 порівнюється усереднена активна потужність у відсотках. Поля мають діапазон 0–100%. Якщо ввімкнення задано на 30%, а вимкнення на 20%, при 25% зберігається попередній стан. На самих 20% і 30% нове перемикання також не відбувається.

**Логіка роботи**

- **Якщо межі переплутані.** Для CEI 0-21 контролер усереднює активну потужність за 256 перевірок. Вище Lock-In крива дозволена, нижче [`Lock-Out Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-1) вимкнена. Якщо обидві умови хибні, діє попередній стан. Якщо істинні обидві, пріоритет має ввімкнення. В інших профілях ця пара може не впливати на [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode).
- **Поки запит неактивний.** Рішення приймається за усередненою потужністю. Короткий стрибок миттєвого значення вище порога ще не гарантує активації [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode). Для вимкнення є [`Lock-Out Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-1).

[Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=qv-power-0,voltage-reactive-power-mode#gen-pairs)

::: details Що перевірити · Lock-In Power for Q(V)

**Чому на 30% характеристика ще не ввімкнулася?**

Для умови зі строгим перевищенням рівно 30% не створює нового дозволу. Враховується середня потужність, тож короткого піка також може забракнути.

:::

### Lock-Out Grid Voltage for PF Curve {#gen-pf-voltage-1}

Нижня межа повернення після спрацювання характеристики коефіцієнта потужності.

**Логіка роботи**

- **Чому важлива сусідня межа.** Для напруги передбачено 0–300,0 В із кроком 0,1 В. Порівняйте з [`Lock-In Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-0). Точку ввімкнення розміщують вище за точку вимкнення, щоб у проміжку зберігався попередній стан. Контролер може прийняти окремі значення без перевірки цього порядку.
- **На точному порозі.** У відповідній гілці CEI 0-21 для вимкнення за напругою треба опуститися нижче цієї межі. Якщо потужності вже замало, крива може вимкнутися окремо від напруги [`Lock-In Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-0).

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=pf-voltage-1,pf-curve#gen-pairs)

::: details Що перевірити · Lock-Out Grid Voltage for PF Curve

**Чому при спаді нижче Lock-In функція ще діє?**

Після ввімкнення діє окрема межа Lock-Out. У проміжку між ними попередній стан може зберігатися, якщо потужність достатня.

:::

### Lock-Out Power for Q(V) {#gen-qv-power-1}

Зупиняє реакцію Volt-Var при падінні середньої потужності нижче нижньої межі.

**Логіка роботи**

- **Поки запит активний.** Після зниження нижче цієї межі повторне ввімкнення потребує перевищення [`Lock-In Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-0). Повернення лише в середину проміжку не відновлює дію кривої.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=qv-power-1,voltage-reactive-power-mode#gen-pairs)

::: details Що перевірити · Lock-Out Power for Q(V)

**Чому при поверненні до 20% функція не зникла?**

У профілі зі строгим порівнянням вимкнення потрібне значення нижче 20%. У проміжку між порогами важливо, який з них був пройдений останнім.

:::

## Приклади роботи · GEN

### Що саме змінює кожна крива {#gen-example-limit-active-power-enable-27}

Активна потужність P вимірюється у кВт. Реактивну Q вимірюють у квар. Коефіцієнт потужності показує співвідношення активної та повної потужності.

| Вибір | Залежність | Що помітно |
| --- | --- | --- |
| Volt-Watt | Змінює P за напругою | При високій напрузі можливе зниження генерації без відключення від мережі. |
| Volt-Var | Змінює Q за напругою | Зміна може бути видна за реактивною потужністю навіть при подібних кВт. |
| P-Q | Змінює Q залежно від P | При тій самій напрузі результат може відрізнятися вранці й опівдні. |
| Constant Power Factor | Підтримує задане співвідношення | Реактивна потужність може змінюватися разом з активною. |

Для керування реактивною потужністю обирається один спосіб. Параметри інших способів можуть залишатися видимими. Загальний ліміт активної потужності може діяти одночасно. Для Volt-Watt за V3/V4 у EU потрібен Unity PF.

[До покажчика налаштувань GEN ↑](/settings/gen_lb_eu#gen-index)

---
only: [GEN]
outline: [2, 3]
---

# Calibration (Калібрування каналів вимірювання)

## Призначення

Калібрування каналів напруги, струму та потужності виконує фахівець із відповідним еталонним приладом. Приклади нижче пояснюють призначення полів. Вони не задають значень для вашого інвертора. [Канали, крок і допустимі межі](#guide-gen-calibration)

[Покажчик GEN](/settings/gen_lb_eu#gen-index) · [Перевірити взаємодію налаштувань](/settings/gen_working_modes#gen-pairs)

[`PV1 Voltage Calibration`](/settings/gen_calibration#gen-pv1-voltage-calibration) · [`PV2 Voltage Calibration`](/settings/gen_calibration#gen-pv2-voltage-calibration) · [`Battery Voltage Calibration`](/settings/gen_calibration#gen-battery-voltage-calibration) · [`PV1 Power Calibration`](/settings/gen_calibration#gen-pv1-power-calibration) · [`PV2 Power Calibration`](/settings/gen_calibration#gen-pv2-power-calibration) · [`Grid Voltage Calibration`](/settings/gen_calibration#gen-grid-voltage-calibration) · [`Inverter Power Calibration`](/settings/gen_calibration#gen-inverter-power-calibration) · [`Inverter Current Calibration`](/settings/gen_calibration#gen-inverter-current-calibration) · [`EPS Voltage Calibration`](/settings/gen_calibration#gen-eps-voltage-calibration) · [`EPS Power Calibration`](/settings/gen_calibration#gen-eps-power-calibration) · [`EPS L1 Voltage Calibration`](/settings/gen_calibration#gen-eps-l1-voltage-calibration) · [`EPS L2 Voltage Calibration`](/settings/gen_calibration#gen-eps-l2-voltage-calibration)

## Як працює калібрування {#guide-gen-calibration}

Сервіс передає фактичне значення, виміряне еталонним приладом у тій самій точці. Наприклад, якщо місцевий канал показує 228 В, а прилад 230 В, еталон дорівнює 230 В. Вводити різницю 2 В у це поле не слід. [CT Power Offset](/settings/ct_power_offset#gen-ct-power-offset) працює інакше.

| Канал | Мінімальний місцевий відлік | Крок відліку | Крок еталона |
| --- | ---: | ---: | ---: |
| Напруга PV1, PV2, батареї, GRID або EPS, включно зі службовими L1 і L2 | 5,1 В | 0,1 В | 0,1 В |
| Активна потужність PV1, PV2, інвертування або EPS | 50,1 Вт | 0,1 Вт | 1 Вт |
| Вихідний діючий струм інвертора | 2,01 А | 0,01 А | 0,1 А |

**Чому прийняте значення іноді нічого не змінює.** GEN рахує коефіцієнт за поточним відліком та попередньою поправкою. Через цілочисельне округлення сусідні еталони можуть дати однакову поправку. Результат оцінюють за наступними вимірами у сталому режимі.

::: details Від чого залежать межі еталона

Внутрішня базова величина дорівнює 1024. Приймаються коефіцієнти від 922 до 1126 включно. Один крок становить приблизно 0,098% бази. За початкового коефіцієнта 1024 при 230,0 В допустимий еталон становить 207,1–253,1 В, при 10,00 А — 9,1–11,0 А, при 1000 Вт — 901–1100 Вт. Ці межі змінюються разом з відліком і попереднім коефіцієнтом. Це приклади перевірки допустимості команди. Для коригування потрібен фактичний вимір.

:::

**Чому покази PV можуть відрізнятися.** Калібрування спирається на окремі потужності двох MPPT до узгодження енергетичного балансу для відображення. У прикладі з живленням навантаження та зарядом від PV на входах було 1000 і 500 Вт, а потужність заряду становила 1215 Вт. Після обробки на екрані вийшло 900 і 450 Вт. Це приклад конкретного режиму. Універсального множника 0,9 для PV немає.

**Який канал порівнювати.** Для АКБ потрібна місцева напруга інвертора. Дані від BMS можуть відрізнятися. Вихідний струм інвертора й струм усього мережевого вводу також можуть відрізнятися. EPS L1/L2 позначають окремі канали обробки. Наявність цих назв не додає двох незалежних виходів LOAD.

## Налаштування

### PV1 Voltage Calibration {#gen-pv1-voltage-calibration}

Напруга PV1. Зіставте показ першого MPPT із виміром на вході PV1 за сталого освітлення. Поправка для другого входу зберігається окремо.

[Зв’язки з іншими налаштуваннями (1)](/settings/gen_working_modes?pair=pv1-voltage-calibration,pv-input-mode#gen-pairs)

### PV2 Voltage Calibration {#gen-pv2-voltage-calibration}

Напруга PV2. Спершу звірте [`PV Input Mode`](/settings/pv_input_mode#gen-pv-input-mode). Нуль на непідключеному вході є очікуваним. Вимір PV1 не замінює еталона для PV2.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=pv2-voltage-calibration,pv-input-mode#gen-pairs)

### Battery Voltage Calibration {#gen-battery-voltage-calibration}

Напруга на клемах АКБ з боку інвертора. Під навантаженням різниця з BMS може виникати через падіння напруги на кабелі. Перевірте обидва покази за одного й того самого струму.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=battery-voltage-calibration,system-charge-volt-limit#gen-pairs)

### PV1 Power Calibration {#gen-pv1-power-calibration}

Активна потужність першого MPPT до узгодження балансу на екрані. Для порівняння потрібна саме потужність PV1 за сталих умов.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=pv1-power-calibration,pv-input-mode#gen-pairs)

### PV2 Power Calibration {#gen-pv2-power-calibration}

Активна потужність другого MPPT. Звірте режим входів і переконайтеся, що PV2 працює. Загальну генерацію двох стрінгів тут не використовують.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=pv2-power-calibration,pv2-voltage-calibration#gen-pairs)

### Grid Voltage Calibration {#gen-grid-voltage-calibration}

Напруга мережі на GRID. Показ на виході LOAD може відрізнятися, зокрема при переході на автономне живлення. Умови допуску мережі задає [`Rule`](/settings/rule#gen-rule).

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=grid-voltage-calibration,eps-voltage-set#gen-pairs)

### Inverter Power Calibration {#gen-inverter-power-calibration}

Активна потужність, яку інвертор віддає при інвертуванні. Споживання будинку може включати додаткову енергію з GRID, а частина генерації може надходити в мережу.

[Зв’язки з іншими налаштуваннями (1)](/settings/gen_working_modes?pair=inverter-power-calibration,ct-power-offset#gen-pairs)

### Inverter Current Calibration {#gen-inverter-current-calibration}

Діючий вихідний струм інвертора. Для однофазного прикладу при 230 В, активній потужності 4 кВт і повній 5 кВА струм дорівнює приблизно 21,7 А. Розрахунок лише за активною потужністю дасть 17,4 А.

[Зв’язки з іншими налаштуваннями (1)](/settings/gen_working_modes?pair=inverter-current-calibration,constant-power-factor#gen-pairs)

### EPS Voltage Calibration {#gen-eps-voltage-calibration}

Напруга на резервному виході LOAD. Для перевірки зіставляють місцеве вимірювання й еталон. [`EPS Voltage Set`](/settings/eps_voltage_set#gen-eps-voltage-set) задає номінал, який може відрізнятися від фактичної напруги.

[Зв’язки з іншими налаштуваннями (5)](/settings/gen_working_modes?pair=eps-voltage-calibration,grid-voltage-calibration#gen-pairs)

### EPS Power Calibration {#gen-eps-power-calibration}

Активна потужність навантаження на EPS. Споживачі перед входом інвертора до цього каналу не належать.

[Зв’язки з іншими налаштуваннями (1)](/settings/gen_working_modes?pair=eps-power-calibration,eps-voltage-calibration#gen-pairs)

### EPS L1 Voltage Calibration {#gen-eps-l1-voltage-calibration}

Службовий канал L1. Порівняння з еталоном має сенс, коли конкретне виконання передає дійсний показ L1. Вибір фази паралельної групи задається окремо.

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=eps-l1-voltage-calibration,eps-voltage-set#gen-pairs)

### EPS L2 Voltage Calibration {#gen-eps-l2-voltage-calibration}

Службовий канал L2. Нуль без активного джерела вимірювання не потребує вирівнювання з L1. Для фаз паралельної групи див. [`Set Composed Phase`](/settings/set_composed_phase#gen-set-composed-phase).

[Зв’язки з іншими налаштуваннями (2)](/settings/gen_working_modes?pair=eps-l2-voltage-calibration,set-composed-phase#gen-pairs)

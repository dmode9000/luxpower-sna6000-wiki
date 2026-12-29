# Export to Grid

###### (Дозвіл на експорт у мережу)

![screenshot](export_to_grid_01.png)

## Призначення

Ця функція дозволяє інвертору SNA6000 експортувати у зовнішню мережу як надлишки поточної сонячної генерації, так і енергію, що накопичена в акумуляторних батареях.

## Доступ

| Installer Web | End-User Web | Mobile App | Display (LCD) |
| :-----------: | :----------: | :--------: | :-----------: |
|      ✅       |      ✅      |     ?      |     ✅ 18     |

_(У меню РК-дисплея інвертора ця функція має назву **Feed-In Enable / Disable** і знаходиться під номером **18**)._

## Стани (Значення)

- **Disable (Вимкнено, за замовчуванням):** Експорт енергії в загальну мережу заборонено.
- **Enable (Увімкнено):** Дозволяє інвертору скеровувати невикористаний залишок згенерованої енергії у зовнішню AC мережу.

## Логіка роботи та залежності

1.  **Залежність від гібридного режиму:** Щоб дозвіл на експорт (`Feed-In Enable`) запрацював, в інверторі має бути активований гібридний режим — параметр [`PV&AC Take Load Jointly`](/settings/pv_ac_take_load_jointly).
2.  **Зв'язок із лімітом потужності:** Сама по собі галочка `Enable` лише відкриває можливість експорту. Після її активації необхідно встановити параметр [`Export Power Percent(%)`](/settings/export_power_percent), щоб вказати системі, яку саме максимальну квоту потужності їй дозволено віддавати.

## Примітки та особливості

> [!WARNING] Юридичні обмеження (Дозвіл від РЕМ):
> Перш ніж встановлювати цей параметр у стан `Enable`, переконайтесь, що постачальник електроенергії дозволяє експорт надлишків для цього об'єкта (наприклад, у клієнта укладено договір на "Зелений тариф" або систему Net Billing).

<GenNotes>

## Особливості GEN-LB-EU 7–10K {#gen-lb-eu}

<span id="guide-export"></span>

### Grid Sell Back {#gen-grid-sell-back}

Коли продаж вимкнений, GEN може відхилити зміну [`Grid Sell Back Power`](/settings/export_to_grid#gen-grid-sell-back-power) навіть на нуль. [`Charge Last`](/settings/self_consumption#gen-charge-last) самостійно продажу не дозволяє. Перевірте також [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid).

LCD · `Advanced → Export to Grid` · [Зв’язки з іншими налаштуваннями (8)](/settings/gen_working_modes?pair=grid-sell-back,fast-zero-export#gen-pairs)

### Grid Sell Back Power {#gen-grid-sell-back-power}

На GEN межа задається у **кВт**. Діапазон поля 0–25,5 кВт, крок 0,1 кВт. Потужність на об’єкті обмежена можливостями установки й умовами підключення. Вікно [`Export PV Only`](/settings/forced_discharge_enable#gen-export-pv-only) не збільшує цю межу.

LCD · `Advanced → Max Export to Grid (kW)` · [Зв’язки з іншими налаштуваннями (7)](/settings/gen_working_modes?pair=grid-sell-back-power,grid-sell-back#gen-pairs)

### Fast Zero Export {#gen-fast-zero-export}

Увімкнення знімає дозвіл `Grid Sell Back` та обнуляє `Grid Sell Back Power`. Після вимкнення обидва значення потрібно перевірити повторно. Відновлення старого ліміту автоматично не відбувається.

LCD · `Advanced → Zero Export` · [Зв’язки з іншими налаштуваннями (7)](/settings/gen_working_modes?pair=fast-zero-export,grid-sell-back#gen-pairs)

### Куди дівається надлишок {#gen-example-grid-sell-back-5}

Сонце дає 6 кВт, будинок споживає 2 кВт, батарея здатна прийняти до 3 кВт, експорт дозволено до 2 кВт. Без інших режимів та втрат.

| Ситуація | Що робить GEN | Як це пояснити |
| --- | --- | --- |
| Self Consumption | 3 кВт в АКБ, 1 кВт у мережу | Спочатку заряджається батарея. |
| Charge Last | 2 кВт у мережу, 2 кВт в АКБ | Після потреб дому спочатку використовується можливість експорту. |
| Fast Zero Export | До 3 кВт в АКБ | Якщо більше нікуди спрямувати 1 кВт, виробіток панелей може знизитися. |

Після вимкнення `Fast Zero Export` звірте і `Grid Sell Back`, і `Grid Sell Back Power`. Попередня потужність продажу автоматично не відновлюється. Експорт допустимий лише за погоджених умов підключення.

**Посібник GEN** · [Розширені налаштування · PDF, с. 43](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=43) · [Назви в Advanced · PDF, с. 43](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=43)

[Покажчик GEN](/settings/gen_lb_eu#gen-index)

</GenNotes>

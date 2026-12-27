---
type: bug
category: grid
affected:
  - model: SNA6000
    status: confirmed
    firmware: cBaa-338F99, cBaa-33919A
  - model: SNA Pro 6.5K
    status: confirmed
    firmware: CHAA-0808
related_settings:
  - ac_couple
  - ac_charge_battery_current
  - max_ac_input_power
  - charge_current_limit_adc
  - ac_charge_t1_t2_t3
  - export_to_grid
  - pv_ac_take_load_jointly
---

# AC Couple під час AC Charge ігнорує ліміти заряду від мережі

<KnownIssueStatus />

## Симптом

Якщо при увімкнених `Export to Grid` та `PV&AC` увімкнути [`AC Couple`](/settings/ac_couple) під час активного часового проміжку [`AC Charge`](/settings/ac_charge_t1_t2_t3), інвертор перестає дотримуватися двох лімітів:

- [`AC Charge Battery Current`](/settings/ac_charge_battery_current) — струму заряду батареї від мережі;
- [`Max. AC Input Power`](/settings/max_ac_input_power) — потужності, яку інвертор бере з мережі.

Струм заряду миттєво зростає до загального ліміту [`Charge Current Limit (Adc)`](/settings/charge_current_limit_adc) або до максимуму, який дозволяє BMS.

## Як відтворити

1. Увімкніть [`Export to Grid`](/settings/export_to_grid).
2. Увімкніть [`PV&AC Take Load Jointly`](/settings/pv_ac_take_load_jointly).
3. Встановіть ліміти, наприклад:
   - `Charge Current Limit (Adc)`: 140 А;
   - `Max. AC Input Power`: 2,0 кВт;
   - `AC Charge Battery Current`: 30 А.
4. Дочекайтеся активного проміжку `AC Charge` (T1, T2 або T3).
5. У цей проміжок увімкніть `AC Couple`.

**Очікувано:** заряд батареї обмежений 30 А, споживання з мережі не перевищує 2,0 кВт.

**Насправді:** обидва ліміти ігноруються, струм заряду одразу зростає до понад 100А або до ліміту BMS.

## Чим це загрожує

- **Перевантаження вводу.** Інвертор бере з мережі більше, ніж дозволяє `Max. AC Input Power`, тому може спрацювати вхідний автомат.
- **Незапланований заряд великим струмом.** Батарея заряджається значно швидше, ніж задано розкладом `AC Charge`.

## Причина

Помилка логіки прошивки при поєднанні `AC Couple` із запланованим `AC Charge`.

## Що робити

Поки немає прошивки з виправленням, не вмикайте `AC Couple` під час активного проміжку `AC Charge`, якщо вам важливо обмеження струму заряду або споживання з мережі.

## Джерела

- [Баг-репорт у Telegram групі](https://t.me/LuxPowerSNA/3429/122297)

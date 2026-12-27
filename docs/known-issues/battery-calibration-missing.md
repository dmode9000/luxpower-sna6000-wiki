---
type: quirk
category: battery
affected:
  - model: SNA6000
    status: not_affected
  - model: SNA Pro 6.5K
    status: confirmed
    firmware: CHAA-0808
related_settings:
  - battery_calibration_enable
  - calibration_period_days
  - accumulated_uncalibrated_count_days
---

# Налаштування Battery Calibration не показані у вебінтерфейсі

<KnownIssueStatus />

## Симптом

У вебінтерфейсі для SNA Pro 6.5K немає групи `Battery Calibration`, тобто відсутні параметри:

- [`Battery Calibration Enable`](/settings/battery_calibration_enable);
- [`Calibration Period (Days)`](/settings/calibration_period_days);
- [`Accumulated Uncalibrated Count (Days)`](/settings/accumulated_uncalibrated_count_days).

Отже, увімкнути автоматичний періодичний дозаряд батареї до 100% штатними способами неможливо.

## Причина

У прошивці SNA Pro 6.5K ці налаштування є, і їх можна змінити, якщо звертатися до регістрів інвертора напряму. Але виробник не додав їх у вебінтерфейс для цієї моделі. Для SNA6000 вони там є.

## Що робити

Поки виробник не додасть ці налаштування у вебінтерфейс, час від часу заряджайте батарею до 100% вручну, щоб BMS могла відбалансувати комірки та відкалібрувати SOC. Наприклад, раз на кілька тижнів тимчасово встановлюйте [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc) на 100% у проміжку [`AC Charge`](/settings/ac_charge_t1_t2_t3).

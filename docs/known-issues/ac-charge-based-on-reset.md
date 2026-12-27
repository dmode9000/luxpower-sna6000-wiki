---
type: bug
category: battery
affected:
  - model: Geta
    status: unconfirmed
    note: Скарга одного користувача, Geta 3,6 кВт
related_settings: [ac_charge_based_on]
---

# AC Charge Based On скидається на Time після перезавантаження

<KnownIssueStatus />

## Симптом

Якщо для [`AC Charge Based On`](/settings/ac_charge_based_on) вибрано `Battery SOC and Time (According to)`, то після перезавантаження інвертора там стоїть `Time (According to)`.

## Як відтворити

1. Встановіть для `AC Charge Based On` значення `Battery SOC and Time (According to)`.
2. Перезавантажте інвертор, наприклад через [`Restart Inverter`](/settings/restart_inverter).
3. Перевірте значення параметра: воно змінилося на `Time (According to)`.

## Чим це загрожує

Інвертор перестає зважати на [`Start AC Charge SOC`](/settings/start_ac_charge_soc) і [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc). У заданий час він заряджатиме батарею від мережі за будь-якого SOC, до 100% або до ліміту напруги.

## Причина

Невідома.

## Що робити

Після кожного перезавантаження перевіряйте `AC Charge Based On` і за потреби знову вибирайте `Battery SOC and Time (According to)`.

## Джерела

- Повідомлення в Telegram групі: [перше](https://t.me/LuxPowerSNA/26556/126904), [повторне](https://t.me/LuxPowerSNA/83236/137960)

---
type: quirk
category: grid
affected:
  - model: SNA6000
    status: confirmed
  - model: Geta
    status: confirmed
related_settings: [pv_ac_take_load_jointly]
---

# Мерехтіння ламп при увімкненому PV&AC

<KnownIssueStatus />

## Симптом

Коли увімкнено [`PV&AC Take Load Jointly`](/settings/pv_ac_take_load_jointly), можуть мерехтіти лампи розжарювання та деякі світлодіодні лампи. Проявляється не в усіх користувачів, найчастіше за невеликого навантаження (100–300 Вт).

## Причина

Це особливість режиму `PV&AC`, а не несправність інвертора.

## Що робити

- Замініть лампи на такі, що не мерехтять.
- Або вимкніть `PV&AC Take Load Jointly`. Тоді інвертор не зможе живити навантаження одночасно від сонця і мережі, а [`Export to Grid`](/settings/export_to_grid) не працюватиме.

## Джерела

- [Скарга в Telegram групі](https://t.me/luxpowerClub/4/9173) (модель інвертора не вказана)

# Grid Loss Warning Clear

![screenshot](grid_loss_warning_clear_01.png)

Налаштування **`Grid Loss Warning Clear`** (Очищення попередження про втрату мережі), керує відображенням сповіщень про зникнення напруги в зовнішній електромережі.

|        | installer web | end-user web | mobile app | Display |
| :----: | :-----------: | :----------: | :--------: | :-----: |
| доступ |      ✅       |      🚫      |     🚫     |   🚫    |

### Доступні стани:

- **`Enable (Увімкнено):`** Система перестає відправляти попередження, пов'язані з втратою мережі змінного струму (Warning 16 "No AC Connection"). Увімкнувши цей параметр, ви припините отримувати попередження про відсутність мережі.
- **`Disable (Вимкнено):`** Це стандартний робочий стан. Інвертор буде працювати у звичайному режимі і завжди сповіщатиме вас (візуально та записами в історії) про кожне зникнення електроенергії на вході.

> Якщо ви хочете "заглушити" попередження системи про те, що мережа зникла, встановіть стан `Enable`. Якщо ж вам важливо бачити кожну подію втрати мережі, залиште стан `Disable`.

<GenNotes>

## Особливості GEN-LB-EU 7–10K {#gen-lb-eu}

<span id="gen-grid-loss-warning-clear"></span>

На панелі GEN шукайте також `Run without grid`. Приховування повідомлення про втрату мережі, напругу або частоту не змінює умови повторного підключення. Для живлення LOAD після відключення перевірте [`Power Backup`](/settings/power_backup#gen-power-backup).

LCD · `Advanced → Run without grid` · [Зв’язки з іншими налаштуваннями (3)](/settings/gen_working_modes?pair=grid-loss-warning-clear,reconnect-time#gen-pairs)

**Посібник GEN** · [Назви в Advanced · PDF, с. 43](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=43)

[Покажчик GEN](/settings/gen_lb_eu#gen-index)

</GenNotes>

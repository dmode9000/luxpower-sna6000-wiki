---
only: [GEN]
outline: [2, 3]
---

# GEN-LB-EU 7–10K

[Покажчик налаштувань](#gen-index) · [Часті запитання](#guide-faq) · [Джерела](#guide-sources)

## З чого почати

У меню **Мій інвертор** цій серії відповідає **GEN-LB-EU 7–10K**. Нижче можна знайти налаштування за назвою з екрана. У спільних статтях основне пояснення наведене один раз, а посилання ведуть до уточнень для GEN.

| Що потрібно з’ясувати | З чого почати |
| --- | --- |
| Чому акумулятор заряджається після 07:00 | [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [Grid Peak Shaving](/settings/grid_peak_shaving#guide-peak) · [Спільна робота режимів](/settings/gen_working_modes#guide-examples) |
| Який режим зараз діє | [Пріоритети режимів](/settings/gen_working_modes#guide-priorities) · [Розклади](/settings/weekly_schedule#guide-schedules) · [Автоматичні зміни](/settings/gen_working_modes#guide-changes) |
| Чому навантаження впливає на заряд | [Max. AC Input Power](/settings/max_ac_input_power#guide-max-ac-input-power) · [Генератор](/settings/gen_port_function#guide-generator) · [Два CT та лічильник](/settings/ct_meter_setting#guide-ct) |
| Чому режим не вмикається повторно | [Delta SOC і Delta Voltage](/settings/delta_soc_voltage#guide-delta) · [Межі та рівності](/settings/delta_soc_voltage#guide-limits) |
| Як пов’язані два налаштування | [Знайти пару](/settings/gen_working_modes#gen-pairs) |
| Що вибрати для порту GEN | [Генератор](/settings/gen_port_function#guide-generator) · [AC Couple](/settings/ac_couple#guide-ac-couple) · [Smart Load](/settings/smart_load#guide-smart-load) · [Dark Start і DRY](/settings/dark_start#guide-dark-start) |
| Що дозволяє акумулятор | [Батарея та пороги](/settings/battery_type#guide-battery) · [Дозволи батареї](/settings/batt_charge_control#guide-bms) · [Температура](/settings/start_discharge_p_import#guide-temperature) |
| Чим відрізняються резерв акумулятора та вихід LOAD | [Backup Mode](/settings/battery_backup_mode#guide-backup) · [Резервний вихід EPS](/settings/power_backup#guide-eps) |
| Чому виробіток падає при високій напрузі | [Коли працює Volt-Watt](/settings/active_power_control#guide-eu-volt-watt) · [V3 і V4 у LuxCloud](/settings/active_power_control#guide-vw-luxcloud) · [Калькулятор](/settings/active_power_control#guide-vw-power) · [Перевірка за Data History](/settings/active_power_control#guide-vw-history) · [Вибір способу керування Q](/settings/reactive_power_control#gen-reactive-power-command-type) |
| Що перевіряє тижневий розклад під час запуску | [Чотири режими та приклади на межі](/settings/weekly_schedule#guide-weekly-start) |
| Що означають E027, E030 і W022 | [Умови появи й скидання](/settings/protection_setting#guide-gen-diagnostics) |

### Якщо результат відрізняється від очікуваного {#gen-quick-check}

| Що видно | З чого почати |
| --- | --- |
| Заряд або розряд не поновився | [Визначте, який поріг спрацював першим](/settings/gen_working_modes#gen-restart-matrix). Далі звірте напрям зміни SOC та [різницю між порогами](/settings/delta_soc_voltage#guide-delta). |
| Дисплей не прийняв зміни | [Перечитайте пов’язану групу параметрів](/settings/gen_working_modes#guide-changes). Час, спосіб керування або перемикач могли змінитися окремо від потужності. |
| В одному меню значення доступне, в іншому його немає | [Порівняйте межі у формі й у контролері](/settings/delta_soc_voltage#guide-limits). Діапазон введення не визначає допустимий режим батареї чи мережі. |
| Вікно задане, а активна інша ціль | Звірте [дату й час](/settings/gen_device#gen-time), поточний день та [пріоритет розкладів](/settings/weekly_schedule#guide-schedules). |
| Після зміни джерела зник продаж або розряд | Перевірте [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid), [`Fast Zero Export`](/settings/export_to_grid#gen-fast-zero-export) та [`Grid Sell Back`](/settings/export_to_grid#gen-grid-sell-back). Після вимкнення обмеження старі значення не завжди повертаються. |

## Покажчик налаштувань {#gen-index}

[Application Setting](#group-application) · [Model Setting](#group-model) · [Working Mode Setting](#group-working) · [Battery Setting](#group-battery) · [Gen Function](#group-gen) · [Grid Setting](#group-grid) · [General Grid Regulations](#group-regulations) · [Other Setting](#group-other)

### Application Setting {#group-application}

[Basic](#group-basic) · [Advanced settings](#group-application-advanced)

### Application Setting → Basic {#group-basic}

[General](#group-general) · [EPS Output](#group-eps-output) · [Protection Setting](#group-pv-protection) · [Grid Sell](#group-grid-sell)

### Basic → General {#group-general}

[`Normal / Standby`](/settings/standby#gen-normal-standby) · [`Go to off-grid`](/settings/power_backup#gen-go-to-off-grid) · [`Restart Inverter`](/settings/restart_inverter#gen-restart-inverter) · [`Grid Loss Warning Clear`](/settings/grid_loss_warning_clear#gen-grid-loss-warning-clear) · [`Max. AC Input Power`](/settings/max_ac_input_power#gen-max-ac-input-power)

### Basic → EPS Output {#group-eps-output}

[`Power Backup`](/settings/power_backup#gen-power-backup) · [`Seamless EPS switching`](/settings/power_backup#gen-seamless-eps-switching) · [`PV Grid Off`](/settings/pv_grid_off#gen-pv-grid-off) · [`EPS Voltage Set`](/settings/eps_voltage_set#gen-eps-voltage-set) · [`Grid Frequency`](/settings/eps_frequency_set#gen-grid-frequency)

### Basic → Protection Setting {#group-pv-protection}

[`RSD`](/settings/protection_setting#gen-rsd) · [`PV Arc`](/settings/protection_setting#gen-pv-arc) · [`PV Arc Fault Clear`](/settings/protection_setting#gen-pv-arc-fault-clear)

### Basic → Grid Sell {#group-grid-sell}

[`Grid Sell Back`](/settings/export_to_grid#gen-grid-sell-back) · [`Grid Sell Back Power`](/settings/export_to_grid#gen-grid-sell-back-power) · [`Fast Zero Export`](/settings/export_to_grid#gen-fast-zero-export) · [`Charge Last`](/settings/self_consumption#gen-charge-last)

### Application Setting → Advanced settings {#group-application-advanced}

[Parallel Setting](#group-parallel) · [Protection Setting](#group-neutral) · [CT/Meter Setting](#group-ct-meter) · [PV Setting](#group-pv-input)

### Advanced settings → Parallel Setting {#group-parallel}

[`Set System Type`](/settings/set_system_type#gen-set-system-type) · [`Share Battery`](/settings/share_battery#gen-share-battery) · [`Detected Grid Phases`](/settings/set_system_type#gen-detected-grid-phases) · [`Set Composed Phase`](/settings/set_composed_phase#gen-set-composed-phase) · [`Parallel Data Sync`](/settings/set_system_type#gen-parallel-data-sync) · [`Parallel Fault Clear`](/settings/set_system_type#gen-parallel-fault-clear)

### Advanced settings → Protection Setting {#group-neutral}

[`Neutral Detect Enable`](/settings/protection_setting#gen-neutral-detect-enable) · [`Neutral Detection Threshold`](/settings/protection_setting#gen-neutral-detection-threshold)

### Advanced settings → CT/Meter Setting {#group-ct-meter}

[`Measurement`](/settings/ct_meter_setting#gen-measurement) · [`Meter Brand`](/settings/ct_meter_setting#gen-meter-brand) · [`Meter Type`](/settings/ct_meter_setting#gen-meter-type) · [`CT Sample Ratio`](/settings/ct_meter_setting#gen-ct-sample-ratio) · [`CT Direction Reversed`](/settings/ct_direction_reversed#gen-ct-direction-reversed) · [`CT Power Offset`](/settings/ct_power_offset#gen-ct-power-offset) · [`Reuse of PV CT`](/settings/ct_meter_setting#gen-reuse-of-pv-ct) · [`Busbar PCS rating`](/settings/ct_meter_setting#gen-busbar-pcs-rating) · [`External CT Position`](/settings/ct_meter_setting#gen-external-ct-position) · [`WattNode CT1 Rating`](/settings/ct_meter_setting#gen-wattnode-ct1-rating) · [`WattNode CT1 Direction`](/settings/ct_meter_setting#gen-wattnode-ct1-direction) · [`WattNode CT2 Rating`](/settings/ct_meter_setting#gen-wattnode-ct2-rating) · [`WattNode CT2 Direction`](/settings/ct_meter_setting#gen-wattnode-ct2-direction) · [`WattNode CT3 Rating`](/settings/ct_meter_setting#gen-wattnode-ct3-rating) · [`WattNode CT3 Direction`](/settings/ct_meter_setting#gen-wattnode-ct3-direction)

### Advanced settings → PV Setting {#group-pv-input}

[`PV Input Mode`](/settings/pv_input_mode#gen-pv-input-mode) · [`PV Start Voltage`](/settings/pv_input_mode#gen-pv-start-voltage)

### Model Setting {#group-model}

[`Battery Type`](/settings/battery_type#gen-battery-type) · [`Lithium Brand`](/settings/lithium_type#gen-lithium-brand) · [`Rule`](/settings/rule#gen-rule)

### Working Mode Setting {#group-working}

[Пріоритети](/settings/gen_working_modes#guide-priorities) · [Приклади](/settings/gen_working_modes#guide-examples) · [Заряд поза графіком](/settings/gen_working_modes#guide-recovery) · [Порівняння розкладів](/settings/weekly_schedule#guide-schedules)

### Working Mode Setting → Backup Mode {#group-backup}

[`Battery Backup Mode`](/settings/battery_backup_mode#gen-battery-backup-mode) · [`Backup SOC`](/settings/battery_backup_mode#gen-backup-soc) · [`Backup Volt`](/settings/battery_backup_mode#gen-backup-volt) · [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge) · [`Quick Charge Time`](/settings/battery_backup_mode#gen-quick-charge-time)

### Working Mode Setting → Grid Peak Shaving {#group-peak}

[`Grid Peak-Shaving`](/settings/grid_peak_shaving#gen-grid-peak-shaving) · [`Grid Peak-Shaving Power`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power) · [`Start Peak-Shaving SOC 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-1) · [`Start Peak-Shaving Volt 1`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-1) · [`Peak Shaving T1`](/settings/grid_peak_shaving#gen-peak-shaving-t1) · [`Grid Peak-Shaving Power 2`](/settings/grid_peak_shaving#gen-grid-peak-shaving-power-2) · [`Start Peak-Shaving SOC 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-soc-2) · [`Start Peak-Shaving Volt 2`](/settings/grid_peak_shaving#gen-start-peak-shaving-volt-2) · [`Peak Shaving T2`](/settings/grid_peak_shaving#gen-peak-shaving-t2)

### Working Mode Setting → AC Charge {#group-ac-charge}

[`AC Charge Enable`](/settings/ac_charge_enable#gen-ac-charge-enable) · [`AC Charge Based On`](/settings/ac_charge_based_on#gen-ac-charge-based-on) · [`AC Charge Power`](/settings/ac_charge_enable#gen-ac-charge-power) · [`Start AC Charge SOC`](/settings/start_ac_charge_soc#gen-start-ac-charge-soc) · [`Stop AC Charge SOC`](/settings/stop_ac_charge_soc#gen-stop-ac-charge-soc) · [`Start AC Charge Volt`](/settings/ac_charge_enable#gen-start-ac-charge-volt) · [`Stop AC Charge Volt`](/settings/ac_charge_enable#gen-stop-ac-charge-volt) · [`AC Charge T1`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t1) · [`AC Charge T2`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t2) · [`AC Charge T3`](/settings/ac_charge_t1_t2_t3#gen-ac-charge-t3) · [`AC Charge Power Variation`](/settings/ac_charge_enable#gen-ac-charge-power-variation)

### Working Mode Setting → PV Charge Priority Mode {#group-pv-first}

[`Charge First (PV)`](/settings/charge_first_pv#gen-charge-first-pv) · [`Charge First Power`](/settings/charge_first_pv#gen-charge-first-power) · [`Stop Charge First SOC`](/settings/stop_charge_first_soc#gen-stop-charge-first-soc) · [`Stop Charge First Volt`](/settings/stop_charge_first_volt#gen-stop-charge-first-volt) · [`Charge First T1`](/settings/charge_first_pv#gen-charge-first-t1) · [`Charge First T2`](/settings/charge_first_pv#gen-charge-first-t2) · [`Charge First T3`](/settings/charge_first_pv#gen-charge-first-t3)

### Working Mode Setting → Forced Discharge Mode {#group-forced}

[`Forced Discharge Enable`](/settings/forced_discharge_enable#gen-forced-discharge-enable) · [`Export PV Only`](/settings/forced_discharge_enable#gen-export-pv-only) · [`Forced Discharge Power`](/settings/forced_discharge_power#gen-forced-discharge-power) · [`Stop Discharge SOC`](/settings/stop_discharge_soc#gen-stop-discharge-soc) · [`Stop Discharge Volt`](/settings/stop_discharge_volt#gen-stop-discharge-volt) · [`Forced Discharge T1`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t1) · [`Forced Discharge T2`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t2) · [`Forced Discharge T3`](/settings/forced_discharge_t1_t2_t3#gen-forced-discharge-t3)

### Working Mode Setting → Daily Schedule / Half-hour Schedule {#group-daily}

[Добовий і півгодинний розклади](/settings/weekly_schedule#guide-schedules) · [AC Charge](#group-ac-charge) · [PV Charge Priority](#group-pv-first) · [Forced Discharge](#group-forced) · [Grid Peak Shaving](#group-peak) · [`Half-hour Schedule`](/settings/weekly_schedule#gen-half-hour-schedule)

### Working Mode Setting → Weekly Schedule {#group-weekly}

[`Weekly Schedule`](/settings/weekly_schedule#gen-weekly-schedule) · [`Weekly AC Charge`](/settings/weekly_schedule#gen-weekly-ac-charge) · [`Weekly Charge First (PV)`](/settings/weekly_schedule#gen-weekly-charge-first) · [`Weekly Forced Discharge`](/settings/weekly_schedule#gen-weekly-forced-discharge) · [`Weekly Grid Peak-Shaving`](/settings/weekly_schedule#gen-weekly-grid-peak-shaving)

### Battery Setting {#group-battery}

[General](#group-battery-general) · [Charging](#group-charging) · [Discharging](#group-discharging) · [Battery Parameters](#group-battery-extra)

### Battery Setting → General {#group-battery-general}

[`Lead-acid Capacity`](/settings/lead_acid_capacity#gen-lead-acid-capacity) · [`Absorb Voltage`](/settings/absorb_voltage#gen-absorb-voltage) · [`Float Voltage`](/settings/float_voltage#gen-float-voltage) · [`Float Charge Current Threshold`](/settings/float_voltage#gen-float-charge-current-threshold) · [`On Grid Discharge Derate Vbatt`](/settings/absorb_voltage#gen-on-grid-discharge-derate-vbatt) · [`Delta SOC`](/settings/delta_soc_voltage#gen-delta-soc) · [`Delta Voltage`](/settings/delta_soc_voltage#gen-delta-voltage)

### Battery Setting → Charging {#group-charging}

[`Batt Charge Control`](/settings/batt_charge_control#gen-batt-charge-control) · [`Charge Current Limit`](/settings/charge_current_limit_adc#gen-charge-current-limit) · [`System Charge SOC Limit`](/settings/system_charge_soc_limit#gen-system-charge-soc-limit) · [`System Charge Volt Limit`](/settings/system_charge_volt_limit#gen-system-charge-volt-limit) · [`Charge Voltage Limitation`](/settings/batt_charge_control#gen-charge-voltage-limitation) · [`Charge Low Temperature Limit`](/settings/batt_charge_control#gen-charge-low-temperature-limit) · [`Charge High Temperature Limit`](/settings/batt_charge_control#gen-charge-high-temperature-limit)

### Battery Setting → Discharging {#group-discharging}

[`Batt Discharge Control`](/settings/batt_discharge_control#gen-batt-discharge-control) · [`Discharge Current Limit`](/settings/discharge_current_limit_adc#gen-discharge-current-limit) · [`Start Discharge P_import`](/settings/start_discharge_p_import#gen-start-discharge-p-import) · [`On-Grid Cut-Off SOC`](/settings/on_grid_cut_off_soc#gen-on-grid-cut-off-soc) · [`Off-Grid Cut-Off SOC`](/settings/off_grid_cut_off_soc#gen-off-grid-cut-off-soc) · [`On-Grid Cut-Off Volt`](/settings/on_grid_cut_off_volt#gen-on-grid-cut-off-volt) · [`Off-Grid Cut-Off Volt`](/settings/off_grid_cut_off_volt#gen-off-grid-cut-off-volt) · [`Discharge Power Rate`](/settings/start_discharge_p_import#gen-discharge-power-rate) · [`Discharge Low Temperature Limit`](/settings/start_discharge_p_import#gen-discharge-low-temperature-limit) · [`Discharge High Temperature Limit`](/settings/start_discharge_p_import#gen-discharge-high-temperature-limit)

### Battery Setting → Battery Parameters {#group-battery-extra}

[`Battery Cells in Series`](/settings/battery_parameters#gen-battery-cells-in-series) · [`Battery Discharge Voltage Coefficient`](/settings/battery_parameters#gen-battery-discharge-voltage-coefficient) · [`Battery Charge Voltage Coefficient`](/settings/battery_parameters#gen-battery-charge-voltage-coefficient)

### Gen Function {#group-gen}

[Generator](#group-generator) · [AC Couple](#group-coupling) · [Smart Load](#group-smart) · [Dark Start](#group-dark)

### Gen Function → Generator {#group-generator}

[`GEN Port Function`](/settings/gen_port_function#gen-gen-port-function) · [`Micro-Grid`](/settings/gen_port_function#gen-micro-grid) · [`Batt Charge Current Limit`](/settings/gen_charge_battery_current_a#gen-batt-charge-current-limit) · [`Generator Cool-Down Time`](/settings/gen_cool_down_time_min#gen-generator-cool-down-time) · [`Charge Start Volt`](/settings/gen_charge_start_stop#gen-charge-start-volt) · [`Charge End Volt`](/settings/gen_charge_start_stop#gen-charge-end-volt) · [`Generator Boost`](/settings/gen_generator_boost#gen-generator-boost) · [`Gen Rated Power`](/settings/gen_max_input_power_w#gen-gen-rated-power) · [`Charge Start SOC`](/settings/gen_charge_start_stop#gen-charge-start-soc) · [`Charge End SOC`](/settings/gen_charge_start_stop#gen-charge-end-soc) · [`Manual Generator Start`](/settings/gen_port_function#gen-manual-generator-start) · [`Generator Auto Start T1`](/settings/gen_time#gen-generator-auto-start-t1) · [`Generator Auto Start T2`](/settings/gen_time#gen-generator-auto-start-t2)

### Gen Function → AC Couple {#group-coupling}

[`AC Couple`](/settings/ac_couple#gen-ac-couple) · [`AC Couple Start SOC`](/settings/ac_couple_start_stop#gen-ac-couple-start-soc) · [`AC Couple End SOC`](/settings/ac_couple_start_stop#gen-ac-couple-end-soc) · [`AC Couple Start Volt`](/settings/ac_couple_start_stop#gen-ac-couple-start-volt) · [`AC Couple End Volt`](/settings/ac_couple_start_stop#gen-ac-couple-end-volt)

### Gen Function → Smart Load {#group-smart}

[`Smart Load`](/settings/smart_load#gen-smart-load) · [`Grid Always On`](/settings/smart_load_grid_always_on#gen-grid-always-on) · [`Start PV Power`](/settings/smart_load_start_pv_power_kw#gen-start-pv-power) · [`Smart Load Start SOC`](/settings/smart_load_start_stop#gen-smart-load-start-soc) · [`Smart Load End SOC`](/settings/smart_load_start_stop#gen-smart-load-end-soc) · [`Smart Load Start Volt`](/settings/smart_load_start_stop#gen-smart-load-start-volt) · [`Smart Load End Volt`](/settings/smart_load_start_stop#gen-smart-load-end-volt)

### Gen Function → Dark Start / Dry Contact {#group-dark}

[`Dark Start`](/settings/dark_start#gen-dark-start) · [`Dry Contact Mode`](/settings/dark_start#gen-dry-contact-mode) · [`Dark Start Window Start`](/settings/dark_start#gen-dark-start-start-time) · [`Dark Start Window End`](/settings/dark_start#gen-dark-start-end-time) · [`Dark Start Minimum Charge Power`](/settings/dark_start#gen-dark-start-minimum-charge-power)

### Grid Setting {#group-grid}

[Grid Connect](#group-connect) · [Power Command](#group-commands) · [Grid Protection](#group-protection)

### Grid Setting → Grid Connect {#group-connect}

[`Connect Time`](/settings/grid_connect#gen-connect-time) · [`Grid Volt Connect High`](/settings/grid_connect#gen-grid-volt-connect-high) · [`Grid Freq Connect High`](/settings/grid_connect#gen-grid-freq-connect-high) · [`Grid Type`](/settings/grid_connect#gen-grid-type) · [`Reconnect Time`](/settings/grid_connect#gen-reconnect-time) · [`Grid Volt Connect Low`](/settings/grid_connect#gen-grid-volt-connect-low) · [`Grid Freq Connect Low`](/settings/grid_connect#gen-grid-freq-connect-low)

### Grid Setting → Power Command {#group-commands}

[`Active Power Percent`](/settings/active_power_control#gen-active-power-percent) · [`Grid Soft Start`](/settings/active_power_control#gen-grid-soft-start) · [`Power Soft Start Slope`](/settings/active_power_control#gen-power-soft-start-slope) · [`Limit Active Power Enable`](/settings/active_power_control#gen-limit-active-power-enable) · [`Reactive Power Command Type`](/settings/reactive_power_control#gen-reactive-power-command-type) · [`Reactive Power Percent CMD`](/settings/reactive_power_control#gen-reactive-power-percent-cmd) · [`Constant Power Factor`](/settings/reactive_power_control#gen-constant-power-factor)

### Grid Setting → Grid Protection {#group-protection}

[`Grid Volt Mov Avg High`](/settings/grid_connect#gen-grid-volt-mov-avg-high) · [`Frequency Protection Time Unit`](/settings/grid_connect#gen-frequency-protection-time-unit) · [`Grid Volt Limit1 Low`](/settings/grid_connect#gen-grid-volt-limit1-low) · [`Grid Volt Limit1 High`](/settings/grid_connect#gen-grid-volt-limit1-high) · [`Grid Volt Limit1 Low Time`](/settings/grid_connect#gen-grid-volt-limit1-low-time) · [`Grid Volt Limit1 High Time`](/settings/grid_connect#gen-grid-volt-limit1-high-time) · [`Grid Volt Limit2 Low`](/settings/grid_connect#gen-grid-volt-limit2-low) · [`Grid Volt Limit2 High`](/settings/grid_connect#gen-grid-volt-limit2-high) · [`Grid Volt Limit2 Low Time`](/settings/grid_connect#gen-grid-volt-limit2-low-time) · [`Grid Volt Limit2 High Time`](/settings/grid_connect#gen-grid-volt-limit2-high-time) · [`Grid Volt Limit3 Low`](/settings/grid_connect#gen-grid-volt-limit3-low) · [`Grid Volt Limit3 High`](/settings/grid_connect#gen-grid-volt-limit3-high) · [`Grid Volt Limit3 Low Time`](/settings/grid_connect#gen-grid-volt-limit3-low-time) · [`Grid Volt Limit3 High Time`](/settings/grid_connect#gen-grid-volt-limit3-high-time) · [`Grid Freq Limit1 Low`](/settings/grid_connect#gen-grid-freq-limit1-low) · [`Grid Freq Limit1 High`](/settings/grid_connect#gen-grid-freq-limit1-high) · [`Grid Freq Limit1 Low Time`](/settings/grid_connect#gen-grid-freq-limit1-low-time) · [`Grid Freq Limit1 High Time`](/settings/grid_connect#gen-grid-freq-limit1-high-time) · [`Grid Freq Limit2 Low`](/settings/grid_connect#gen-grid-freq-limit2-low) · [`Grid Freq Limit2 High`](/settings/grid_connect#gen-grid-freq-limit2-high) · [`Grid Freq Limit2 Low Time`](/settings/grid_connect#gen-grid-freq-limit2-low-time) · [`Grid Freq Limit2 High Time`](/settings/grid_connect#gen-grid-freq-limit2-high-time) · [`Grid Freq Limit3 Low`](/settings/grid_connect#gen-grid-freq-limit3-low) · [`Grid Freq Limit3 High`](/settings/grid_connect#gen-grid-freq-limit3-high) · [`Grid Freq Limit3 Low Time`](/settings/grid_connect#gen-grid-freq-limit3-low-time) · [`Grid Freq Limit3 High Time`](/settings/grid_connect#gen-grid-freq-limit3-high-time) · [`Grid Self-Test`](/settings/protection_setting#gen-grid-self-test)

### General Grid Regulations {#group-regulations}

[Connection and reconnection](#group-reconnect) · [Interface protection](#group-interface) · [Reactive power](#group-reactive) · [Active power](#group-active)

### General Grid Regulations → Connection and reconnection {#group-reconnect}

[`Permit Service`](/settings/grid_connect#gen-permit-service)

### General Grid Regulations → Interface protection {#group-interface}

[Ступені захисту](#group-protection) · [Коли відновиться підключення](/settings/grid_connect#guide-grid)

### General Grid Regulations → Reactive power capability {#group-reactive}

[`Constant Power Factor Mode`](/settings/reactive_power_control#gen-constant-power-factor-mode) · [`Constant Reactive Power Mode`](/settings/reactive_power_control#gen-constant-reactive-power-mode) · [`Voltage-Reactive Power Mode`](/settings/reactive_power_control#gen-voltage-reactive-power-mode) · [`Autonomous Vref Adjustment`](/settings/reactive_power_control#gen-autonomous-vref-adjustment) · [`Vref adjustment time constant`](/settings/reactive_power_control#gen-vref-adjustment-time-constant) · [`Volt-Var V1`](/settings/reactive_power_control#gen-volt-var-v1) · [`Volt-Var V2`](/settings/reactive_power_control#gen-volt-var-v2) · [`Volt-Var V3`](/settings/reactive_power_control#gen-volt-var-v3) · [`Volt-Var V4`](/settings/reactive_power_control#gen-volt-var-v4) · [`Volt-Var Q1`](/settings/reactive_power_control#gen-volt-var-q1) · [`Volt-Var Q2`](/settings/reactive_power_control#gen-volt-var-q2) · [`Volt-Var · Open Loop Response Time`](/settings/reactive_power_control#gen-volt-var-open-loop-response-time) · [`P-Q Mode`](/settings/reactive_power_control#gen-p-q-mode) · [`P-Q P1`](/settings/reactive_power_control#gen-p-q-p1) · [`P-Q Q1`](/settings/reactive_power_control#gen-p-q-q1) · [`P-Q P2`](/settings/reactive_power_control#gen-p-q-p2) · [`P-Q Q2`](/settings/reactive_power_control#gen-p-q-q2) · [`P-Q P3`](/settings/reactive_power_control#gen-p-q-p3) · [`P-Q Q3`](/settings/reactive_power_control#gen-p-q-q3) · [`Power Factor Curve`](/settings/reactive_power_control#gen-pf-curve) · [`Lock-In Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-0) · [`Lock-Out Grid Voltage for PF Curve`](/settings/reactive_power_control#gen-pf-voltage-1) · [`Lock-In Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-0) · [`Lock-Out Power for Q(V)`](/settings/reactive_power_control#gen-qv-power-1)

### General Grid Regulations → Active power control {#group-active}

[`Voltage-Active Power Mode`](/settings/active_power_control#gen-voltage-active-power-mode) · [`Volt-Watt V1`](/settings/active_power_control#gen-volt-watt-v1) · [`Volt-Watt V2`](/settings/active_power_control#gen-volt-watt-v2) · [`Volt-Watt P2`](/settings/active_power_control#gen-volt-watt-p2) · [`Volt-Watt · Open Loop Response Time`](/settings/active_power_control#gen-volt-watt-open-loop-response-time) · [`Frequency-Active Power Mode`](/settings/active_power_control#gen-frequency-active-power-mode) · [`Frequency-Watt · Open Loop Response Time`](/settings/active_power_control#gen-frequency-watt-open-loop-response-time) · [`Over frequency Droop dbOF`](/settings/active_power_control#gen-over-frequency-droop-dbof) · [`Under frequency Droop dbUF`](/settings/active_power_control#gen-under-frequency-droop-dbuf) · [`Over frequency Droop kOF`](/settings/active_power_control#gen-over-frequency-droop-kof) · [`Under frequency Droop kUF`](/settings/active_power_control#gen-under-frequency-droop-kuf) · [`Over Frequency Load Shedding F-stop Enable`](/settings/active_power_control#gen-over-frequency-load-shedding-f-stop-enable) · [`End frequency of overclocking and load shedding`](/settings/active_power_control#gen-end-frequency-of-overclocking-and-load-shedding) · [`End frequency of underfrequency response`](/settings/active_power_control#gen-end-frequency-of-underfrequency-response) · [`Overfrequency Load Reduction`](/settings/active_power_control#gen-over-frequency-load-reduction)

### Other Setting {#group-other}

[Device Information](#group-device) · [Protection & Tests](#group-safety) · [Calibration](#group-calibration) · [Manufacturer Setting](#group-manufacturer)

### Other Setting → Device Information {#group-device}

[`Time`](/settings/gen_device#gen-time) · [`LCD Password`](/settings/gen_device#gen-lcd-password) · [`MODBUS addr`](/settings/gen_device#gen-modbus-addr)

### Other Setting → Protection & Tests {#group-safety}

[`Fan Test`](/settings/protection_setting#gen-fan-test) · [`DC Bus Overvoltage Threshold`](/settings/protection_setting#gen-dc-bus-overvoltage-threshold) · [`CEI 0-21 Charge / Discharge Control`](/settings/protection_setting#gen-cei-0-21-charge-discharge-control) · [`DRMS`](/settings/protection_setting#gen-drms) · [`LVRT`](/settings/protection_setting#gen-lvrt) · [`Anti-Islanding`](/settings/protection_setting#gen-anti-islanding) · [`Insulation Check`](/settings/protection_setting#gen-insulation-check) · [`GFCI`](/settings/protection_setting#gen-gfci) · [`DC Injection Check`](/settings/protection_setting#gen-dc-injection-check)

### Other Setting → Calibration {#group-calibration}

[`PV1 Voltage Calibration`](/settings/gen_calibration#gen-pv1-voltage-calibration) · [`PV2 Voltage Calibration`](/settings/gen_calibration#gen-pv2-voltage-calibration) · [`Battery Voltage Calibration`](/settings/gen_calibration#gen-battery-voltage-calibration) · [`PV1 Power Calibration`](/settings/gen_calibration#gen-pv1-power-calibration) · [`PV2 Power Calibration`](/settings/gen_calibration#gen-pv2-power-calibration) · [`Grid Voltage Calibration`](/settings/gen_calibration#gen-grid-voltage-calibration) · [`Inverter Power Calibration`](/settings/gen_calibration#gen-inverter-power-calibration) · [`Inverter Current Calibration`](/settings/gen_calibration#gen-inverter-current-calibration) · [`EPS Voltage Calibration`](/settings/gen_calibration#gen-eps-voltage-calibration) · [`EPS Power Calibration`](/settings/gen_calibration#gen-eps-power-calibration) · [`EPS L1 Voltage Calibration`](/settings/gen_calibration#gen-eps-l1-voltage-calibration) · [`EPS L2 Voltage Calibration`](/settings/gen_calibration#gen-eps-l2-voltage-calibration)

### Other Setting → Manufacturer Setting {#group-manufacturer}

[`All to Default`](/settings/all_to_default#gen-all-to-default)

## Додаткова інформація

### Часті запитання {#guide-faq}

Оберіть ситуацію, яку спостерігаєте під час роботи інвертора.

::: details Чому після 07:00 триває заряд від мережі?

Перевірте Start Peak-Shaving SOC і тривалість резерву, Backup, [`Quick Charge`](/settings/battery_backup_mode#gen-quick-charge), інші вікна й запит BMS. [Спільна робота режимів](/settings/gen_working_modes#guide-examples)

:::

::: details Чи дасть Time без заряду повний пріоритет мережі?

Досягнута ціль `AC Charge` зупиняє цей запит, проте не гарантує заборони розряду. Самим розкладом не доведено повного аналога AC First. [AC Charge](/settings/ac_charge_enable#guide-ac-charge)

:::

::: details Чому новий поріг не зберігається?

Перевірте сусідню межу, мінімальну різницю і дозволений режим. Іноді спочатку потрібно узгодити другу межу. [Межі та рівності](/settings/delta_soc_voltage#guide-limits)

:::

::: details При 5 кВт на вході чому в батарею йде менше?

Потужність споживає будинок, є втрати та запас регулювання. Далі діють межі заряду й BMS. [Max. AC Input Power](/settings/max_ac_input_power#guide-max-ac-input-power)

:::

::: details Smart Load увімкнений уночі, хоча сонця немає. Чому?

Перевірте `Grid Always On` та стан мережі. [Smart Load](/settings/smart_load#guide-smart-load)

:::

::: details Чи потрібен другий CT для AC Couple?

Це залежить від точки підключення. Для порту GEN є внутрішній канал, а окрему зовнішню генерацію можна враховувати через CT2. [Два CT та лічильник](/settings/ct_meter_setting#guide-ct)

:::

::: details Чому після вимкнення режиму залишився нульовий ліміт?

Деякі перемикачі скидають пов’язані налаштування. Зворотне перемикання не повертає попередніх цифр. [Автоматичні зміни](/settings/gen_working_modes#guide-changes)

:::

### Видимість налаштувань {#guide-scope}

Доступні функції залежать від типу батареї, схеми підключення, профілю мережі та прав доступу. На LCD і в LuxCloud назви й дозволені межі можуть відрізнятися. Наприклад, у розділі Charge задають загальну межу струму батареї, а в Generator — струм від генератора. У спільній статті звіряйте значення саме з уточненням для GEN.

### Джерела довідника {#guide-sources}

В основу довідника покладено збережені сторінки LuxCloud Working Mode і General Grid Regulations, перелік налаштувань GEN, результати перевірок роботи інвертора та [посібник виробника](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=1).

У [технічному паспорті GEN, с. 2](https://luxpowertek.com/wp-content/uploads/2025/08/GEN-LB-EU-7-10K-Datasheet-1.pdf#page=2) наведено характеристики трьох моделей і зазначено можливість пробудження батареї від сонця. У посібнику дивіться [робочі режими](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=36), [параметри заряду](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=41), [розряд і генератор](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=42) та [паралельну роботу й CT](https://luxpowertek.com/wp-content/uploads/2025/12/GEN-LB-EU-7-10K-User-Manual-2025.12.22.pdf#page=43).

У прикладах зіставлено стани контролера та результати емуляції для окремих сценаріїв GEN. Кількість перевірок не перераховано в секунди без відомого періоду. Калькулятори працюють локально й не змінюють налаштувань інвертора.

Матеріали адаптовано з українського довідника GEN-LB-EU 7–10K. [Умови використання матеріалів](https://opensource.org/license/mit).

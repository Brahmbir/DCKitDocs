---
title: "Project settings"
description: "Everything under addons/DCKit."
---

| Setting | Default |
|---|---|
| console_mode / window_edge | dock / bottom |
| default_canvas_layer | max |
| batch_directory | res://batch_file |
| scale/default_font_scale, _space_, _logger_font_ | 1.0 (0.5–3) |
| batch_allow_outside_root | false |
| execution/max_depth | 16 (1–32) |
| execution/max_argument_depth | 32 (1–128) |
| execution/max_input_length | 4096 (256–1048576) |
| commands/max_param_slots | 32 (1–256) |
| syntax/template_quote | None |
| export/enable_in_release | false |
| logging/enabled (stores secrets as typed) / directory | true / user://DCKit/logs |
| logging/max_session_files / print_threshold | 5 / Warn |
| cmd_history/enabled / directory / limit | false / user://DCKit / 100 (20–400) |
| modules/utility, logic, math, string, batch, system | true |
| feedback/info_panel, error_panel / signature_help_depth | true, true / 3 |

Most are read at startup: restart the game after changing .

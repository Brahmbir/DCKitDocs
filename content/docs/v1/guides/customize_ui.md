---
title: "Customize the UI"
description: "Layout, scale and colors."
---

`var cfg := DCKit.get_ui_config()` — changes apply immediately.
- `mode` (dock or separate window), `edge`, `canvas_layer`, `is_mobile`
- `font_scale`, `space_scale`, `log_font_scale` (0.5–3.0)
- `default_split_ratio`, `min_split_ratio`
- `console` (DCConsoleConfig): `mode` dark/light, `primary`, `neutral`, `contrast`, `opacity`, `borders`, `success`, `warning`, `danger`, `info`, `font`, `overrides` (role → Color)

Custom console: `set_console_scene(scene)` (root must extend ConsoleBase), `reset_console_scene()`.
Without a UI, `get_ui_config()` returns a detached object; writes do nothing.

## Color roles

`cfg.console.overrides` maps a role name to a `Color` and is applied last. Unknown names are ignored.

```gdscript
var console: DCConsoleConfig = DCKit.get_ui_config().console
console.overrides = { "surface": Color.BLACK }  # assign a new dictionary
```

| Group | Roles |
|---|---|
| Layers | `backdrop` `surface` `field` `overlay` `border` |
| Text | `text_strong` `text` `text_dim` `text_muted` |
| Primary | `primary` `primary_hover` `primary_active` `primary_soft` `primary_bg` `select` `selection` |
| Status | `success` `warning` `danger` `danger_hover` `danger_active` `info` `special` |
| Button fills | `success_fill` `success_fill_hover` `success_fill_active` `danger_fill` `danger_fill_hover` `danger_fill_active` |
| Widgets | `caret` `grabber` `grabber_hot` `track` |

> A custom console scene must extend the addon's internal `ConsoleBase` script, which is not yet a stable public API.

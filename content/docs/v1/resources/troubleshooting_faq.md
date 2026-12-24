---
title: "Troubleshooting"
description: "Common problems."
---

- **Console doesn't open:** bind `toggle_console()`; check the plugin is enabled.
- **Works in editor, not in export:** release strips it; enable `export/enable_in_release`.
- **"lambda or anonymous function" refused:** use a named method.
- **"takes an Object" refused:** use `register_definition`.
- **Unknown command:** names are case-sensitive.
- **"A command is already running":** use `ctx.run_nested` in handlers; abort the previous run.
- **`${x}` printed literally:** use `t"..."` or set template_quote.
- **Colour disappears:** quote `"#..."`.
- **Math results:** whole numbers stay integers (`math.add 1 2` → 3, overflow fails); any decimal gives a float; `math.div 7 2` → 3.5. Infinity/NaN fail.
- **BBCode tags show as text:** use `log_rich` or `DCResult.rich()`.
- **`bat` says "outside the batch folder":** move the file in, or see `batch_allow_outside_root`.
- **Registration fails after scene reload:** unregister in `_exit_tree`.

---
title: "Console visibility"
description: "Show, hide and react to the console."
---

`show_console()`, `hide_console()`, `toggle_console()`, `is_console_open()`, signal `console_visibility_changed(is_open)`.
The autoload runs with `PROCESS_MODE_ALWAYS`, so the console works while the tree is paused.
Release the mouse / block gameplay input yourself while it is open. If you pause on open, restore the previous pause state on close.

---
title: "Batch files"
description: "Run text files of commands."
---

`bat <path>` runs a `.txt` file line by line. Root: setting `batch_directory` (default `res://batch_file`).
- Empty lines and lines starting with `#` are skipped; one line = one command chain.
- Stops at the first failing line and reports its number. Nested `bat` works (subject to max execution depth).
- `.txt` may be omitted: `bat smoke`.
- Names/folders marked `.i` or `.ignore` are hidden from completion (still runnable).
- Exports: only `.txt` files are copied, **next to the executable** (not into the PCK). Ship that folder with your build. Do not rely on this on Web/Android (untested).
- Paths outside the batch folder (`..` and absolute paths included) are refused. Files registered as aliases by game code are trusted.

> **Warning:** turning on `batch_allow_outside_root` lets anyone with console access run any readable file as a script, also in release builds that include the console.
> Symlinks are not resolved: a link inside the folder can point outside it.

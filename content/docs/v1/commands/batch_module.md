---
title: "Batch commands"
description: "Built-in batch commands."
---

Disable with the `modules/batch` setting.

> Only scripts inside the batch folder run unless `batch_allow_outside_root` is on. See [Batch files](../guides/use_batch_files.md).

## bat

```text
bat <path>
```

Executes a **bat.txt** script file line by line.

Lines beginning with `#` are comments. Nested **bat** calls are fully supported.
Scripts must be inside the batch folder unless the `batch_allow_outside_root` project setting is on.

- `path`: Path to the script file. Relative paths resolve from the configured root folder.

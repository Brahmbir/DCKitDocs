---
title: "Built-in commands"
description: "Commands that ship with DCKit."
---

Use `help <command>` and `list_cmd [query]` in game. `<x>` is required, `[x]` optional, `...` repeatable.

| Group | Commands |
|---|---|
| [Variables](./variables_module.md) | `var.set` `var.setd` `var.get` `var.exists` `var.list` `var.delete` `var.try_delete` |
| [Logic](./logic_module.md) | `if` `not` `and` `or` `try` `repeat` `while` `cmp.eq` `cmp.neq` `cmp.gt` `cmp.lt` `cmp.gte` `cmp.lte` `cmp.in` `cmp.contains` `cmp.empty` |
| [Math](./math_module.md) | `math.add` `math.sub` `math.mul` `math.div` `math.mod` `math.abs` `math.min` `math.max` `math.clamp` `math.round` `math.floor` `math.ceil` `math.sqrt` `math.pow` |
| [String](./string_module.md) | `str.len` `str.trim` `str.lower` `str.upper` `str.contains` `str.replace` `str.starts_with` `str.ends_with` `str.split` `str.join` `str.slice` |
| [Utility](./utility_module.md) | `echo` `wait` `abort` `time` `type_of` |
| [Batch](./batch_module.md) | `bat` |
| [Diagnostics](./diagnostics_module.md) | `clear` `profile` `help` `list_cmd` |
| [System](./system_module.md) | `sys.info` `perf` `tree` `orphans` |

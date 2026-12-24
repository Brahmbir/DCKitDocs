---
title: "Run commands from code"
description: "Run, analyze and abort from GDScript."
---

```gdscript
var r: DCResult = await DCKit.run("math.add 1 2")
if not r.success: push_warning(r.full_message())
```
- Returns the last command's result.
- Only **one** `run()` at a time: a second returns "A command is already running."
- Inside a handler use `await ctx.run_nested(line)` (returns an Array of results), not `DCKit.run`.
- `DCKit.abort()` stops the current run. `DCKit.analyze(text)` checks without running.
> Never concatenate untrusted text (chat, network, save files) into a command line: `;` starts a new command.

## Long-running handlers
Use `if not await ctx.checkpoint(): return DCResult.fail("aborted")` in loops, and `await ctx.wait_for(signal)` instead of a bare await. Otherwise Stop cannot interrupt.

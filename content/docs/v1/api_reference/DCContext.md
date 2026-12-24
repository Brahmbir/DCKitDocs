---
title: "DCContext"
description: "What a handler receives."
---

Arguments are evaluated when you ask for them and cached.

## Signals

### aborted

```gdscript
signal aborted
```

Emitted exactly once, when abort() is first called on the root context.

## Properties

### breadcrumb

```gdscript
var breadcrumb: String
```

The command's call path for log output, e.g. "player.warp > math.add". Set by the executor.

## Methods

### arg_count

```gdscript
func arg_count() -> int
```

The number of arguments this command was called with. Sync, no await needed.

### arg

```gdscript
func arg(n: int, should_cache: bool = true) -> DCResult
```

Resolves the argument at index `n` and returns a [DCResult]. The result is cached (unless `should_cache` is false), so the underlying node runs once.  Never null. On success `value` holds the argument; on failure `message` holds the error and `value` is null. An out-of-range `n` is a failed result, not a script error.

### all_args

```gdscript
func all_args() -> Array
```

Resolves every argument and returns one [DCResult] per argument, in order (`Array[DCResult]`, same length as `arg_count`, empty when there are none). Each entry succeeds or fails on its own; the handler decides what to do with failures.

### arg_ast_node

```gdscript
func arg_ast_node(n: int) -> Variant
```

The unresolved argument at index `n`, exactly as the parser produced it, or null when out of range. For commands that must keep an argument unevaluated (var.setd). Treat it as opaque: pass it to `resolve_var` as the fallback, or store it, but don't inspect it.

### run_nested

```gdscript
func run_nested(raw: String) -> Array
```

Runs a full command line (analyze, then execute) nested under this command, sharing its call stack and abort scope. Returns one [DCResult] per command in the line (never empty); a failed or unavailable run is a failed result.

### resolve_var

```gdscript
func resolve_var(key: String, fallback: Variant = null) -> DCResult
```

Resolves a variable exactly like $name does: live values run, a failing deferred expression is reported. With `fallback` (an unresolved node, e.g. ctx.arg_ast_node(1)) a missing variable resolves the fallback instead of failing, the same as ${key:fallback}.

### is_aborted

```gdscript
func is_aborted() -> bool
```

Whether this command has been aborted. A child context is aborted whenever its root is.

### abort

```gdscript
func abort() -> void
```

Stops this command and everything running under it. Called by the console when the user presses Stop. Safe to call repeatedly; `aborted` is emitted once.

### checkpoint

```gdscript
func checkpoint() -> bool
```

Cooperative checkpoint for long loops. Yields a frame at most every ~8 ms so the UI stays responsive. Returns `true` to carry on, `false` if the command was aborted (stop and return). Use with `await`: `if not await ctx.checkpoint(): return`.

### wait_for

```gdscript
func wait_for(exec_signal: Signal) -> bool
```

Waits for `exec_signal`, or until the command is aborted, whichever comes first. Returns `true` if the signal fired (carry on), `false` if the abort came first (stop and return). Returns `false` at once if already aborted.

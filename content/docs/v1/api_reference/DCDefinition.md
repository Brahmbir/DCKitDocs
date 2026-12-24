---
title: "DCDefinition"
description: "A command definition."
---

Edit registered commands through the `DCKit` methods, not by mutating the definition.

## Properties

### name

```gdscript
var name: String
```

Exact case as registered — key in registry.

### description

```gdscript
var description: String
```

BBCode; shown in info panel — supports full formatting.

### handler

```gdscript
var handler: Callable
```

(ctx: DCContext) -> DCResult

### params

```gdscript
var params: Array[Param]
```

Ordered, matches handler's expected args.

### locked

```gdscript
var locked: bool
```

True = unregister denied; changeable via registry.

### aliases

```gdscript
var aliases: PackedStringArray
```

### deprecated

```gdscript
var deprecated: bool
```

### deprecated_message

```gdscript
var deprecated_message: String
```

### is_fixed_arity

```gdscript
var is_fixed_arity: bool
```

True for a command built from a plain function: its param count is the function's argument count and never changes, so params can be updated but not added, inserted or removed.

### log_mode

```gdscript
var log_mode
```

While not log ok result only.

## Methods

### alias

```gdscript
func alias(new_alias: String) -> DCDefinition
```

Adds a single alias, if not already present.

### alias_many

```gdscript
func alias_many(new_alias_array: PackedStringArray) -> DCDefinition
```

Adds multiple aliases at once, skipping duplicates.

### unalias

```gdscript
func unalias(_alias: String) -> DCDefinition
```

### clear_aliases

```gdscript
func clear_aliases() -> DCDefinition
```

### deprecate

```gdscript
func deprecate(message: String = "") -> DCDefinition
```

Marks this command as deprecated, with an optional message shown to users.

### as_utility

```gdscript
func as_utility() -> DCDefinition
```

Marks this command as a utility: only failures get logged.
## DCDefinition.Param

One parameter of a manual command. Hints drive help and completion only.

```gdscript
var p := DCDefinition.Param.new("mode", ["walk", "run"]).describe("Movement mode.")
```

| Member | Purpose |
|---|---|
| `new(name, hint = null)` | create |
| `describe(text)` | help text |
| `completions(source)` | suggested values: an Array or a Callable |
| `rest()` | mark as repeatable |
| `read_hint()` | the normalized hint |
| `name`, `description`, `hint`, `is_rest` | fields |

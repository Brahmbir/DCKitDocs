---
title: "DCKit"
description: "The autoload singleton."
---

Methods that run commands or read variables must be awaited. Without a backend (release builds), changes return `false` and reads return defaults.

## Signals

### console_visibility_changed

```gdscript
signal console_visibility_changed(is_open: bool)
```

### var_read_failed

```gdscript
signal var_read_failed(key: String, message: String)
```

## Properties

### log_absent_backend_warnings

```gdscript
var log_absent_backend_warnings: bool
```

Log one warning, once per session, the first time a call finds the backend absent (debug builds only).

## Methods

### set_console_scene

```gdscript
func set_console_scene(scene: PackedScene) -> bool
```

### reset_console_scene

```gdscript
func reset_console_scene() -> bool
```

### get_ui_config

```gdscript
func get_ui_config() -> DCUIConfig
```

The live UI config; setting its properties (or `console`'s) applies immediately. Without a UI it returns a detached config, so writes do nothing.

### has_backend

```gdscript
func has_backend() -> bool
```

### analyze

```gdscript
func analyze(input: String, cursor_pos: int = -1) -> DCAnalysisResult
```

### run

```gdscript
func run(raw_string: String) -> DCResult
```

### abort

```gdscript
func abort() -> void
```

### log_info

```gdscript
func log_info(msg: Variant, details: String = "") -> void
```

Log text is shown as typed, except through `log_rich`.

### log_warn

```gdscript
func log_warn(msg: Variant, details: String = "") -> void
```

### log_error

```gdscript
func log_error(msg: Variant, details: String = "") -> void
```

### log_help

```gdscript
func log_help(msg: Variant, details: String = "") -> void
```

### log_rich

```gdscript
func log_rich(bbcode: String, details: String = "") -> void
```

Logs BBCode. Wrap untrusted parts in DCResult.escape().

### register_method

```gdscript
func register_method(p_name: String, fn: Callable, description: String = "") -> bool
```

### register_definition

```gdscript
func register_definition(def: DCDefinition) -> bool
```

### unregister

```gdscript
func unregister(p_name: String) -> bool
```

### has_command

```gdscript
func has_command(name: String) -> bool
```

True if a command with this name or alias is registered. Use it to tell an unknown command from an empty answer: get_param_count() is -1 and get_params() / get_aliases() are empty for both an unknown command and a known one with none. False when the backend is absent.

### register_type

```gdscript
func register_type(type: DCType) -> bool
```

Registers a custom type (see DCType). All or nothing: any clash with a built-in or earlier type, in the name or an alias, warns and returns false. Registered types are sealed.

### unregister_type

```gdscript
func unregister_type(p_name: String) -> bool
```

Removes a custom type and its aliases. Built-in types cannot be removed.

### get_type

```gdscript
func get_type(p_name: String) -> DCType
```

### get_type_names

```gdscript
func get_type_names() -> PackedStringArray
```

### register_module

```gdscript
func register_module(module: DCModule) -> bool
```

### unregister_module

```gdscript
func unregister_module(id: String) -> bool
```

### get_module

```gdscript
func get_module(id: String) -> DCModule
```

### get_module_ids

```gdscript
func get_module_ids() -> Array
```

### set_param

```gdscript
func set_param(command: String, index: int, param: DCDefinition.Param) -> bool
```

Puts `param` at `index` (see CommandRegistry.set_param). A missing slot is created.

### set_param_list

```gdscript
func set_param_list(command: String, params: Array) -> bool
```

set_param for a positional list; null entries are skipped.

### add_param

```gdscript
func add_param(command: String, param: DCDefinition.Param) -> bool
```

Any unlocked command; a plain command's params are descriptive only.

### insert_param

```gdscript
func insert_param(command: String, index: int, param: DCDefinition.Param) -> bool
```

Any unlocked command; a plain command's params are descriptive only.

### remove_param

```gdscript
func remove_param(command: String, index: int) -> bool
```

Any unlocked command; a plain command's params are descriptive only.

### get_param

```gdscript
func get_param(command: String, index: int) -> DCDefinition.Param
```

The live param at `index`, or null if the command is unknown or the index is out of range. Edit it in place: it only describes the command, so nothing can break.

### get_params

```gdscript
func get_params(command: String) -> Array
```

A new Array holding the live params of a command. Empty both for an unknown command and for one with no params; use has_command() to tell them apart.

### get_rules

```gdscript
func get_rules(command: String, index: int) -> Dictionary
```

What the framework enforces for argument `index` of a command built from a plain function: a detached copy of its rule tree (type, items, fields, enum, min, max). {} for any other command or an unknown one.

### get_param_count

```gdscript
func get_param_count(command: String) -> int
```

Number of params, or -1 for an unknown command (0 means a known command with no params).

### is_fixed_arity

```gdscript
func is_fixed_arity(command: String) -> bool
```

True for a command built from a plain function: the framework enforces what its signature says, whatever its params describe.

### get_aliases

```gdscript
func get_aliases(command: String) -> PackedStringArray
```

The command's aliases. Empty both for an unknown command and for one with no aliases; use has_command() to tell them apart.

### set_aliases

```gdscript
func set_aliases(command: String, aliases: PackedStringArray) -> bool
```

### add_alias

```gdscript
func add_alias(command: String, alias: String) -> bool
```

### remove_alias

```gdscript
func remove_alias(alias: String) -> bool
```

### clear_aliases

```gdscript
func clear_aliases(command: String) -> bool
```

### lock_command

```gdscript
func lock_command(p_name: String) -> bool
```

### unlock_command

```gdscript
func unlock_command(p_name: String) -> bool
```

### set_var

```gdscript
func set_var(key: String, value: Variant) -> bool
```

### get_var

```gdscript
func get_var(key: String, default: Variant = null) -> Variant
```

The value of a variable (static, live or lazy). Use `await`. Missing or empty: `default`. A failed read: `default` plus one warning.

### require_var

```gdscript
func require_var(key: String) -> Variant
```

Like `get_var`, but a missing or failing variable is an error and returns null. Use `await`.

### has_var

```gdscript
func has_var(key: String) -> bool
```

### delete_var

```gdscript
func delete_var(key: String) -> bool
```

### get_var_keys

```gdscript
func get_var_keys() -> Array
```

### get_var_result

```gdscript
func get_var_result(key: String) -> DCResult
```

Like `get_var`, but returns a [DCResult] so the caller can see why a read failed. Never null. A missing or failing variable gives a failed result; nothing is logged. Use `await`.

### show_console

```gdscript
func show_console() -> void
```

### hide_console

```gdscript
func hide_console() -> void
```

### toggle_console

```gdscript
func toggle_console() -> void
```

### is_console_open

```gdscript
func is_console_open() -> bool
```

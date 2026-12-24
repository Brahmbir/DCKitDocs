---
title: "Register a command"
description: "Plain functions, context handlers, parameters and lifetime."
---

## Plain function (recommended)
`DCKit.register_method(name, callable, description) -> bool`
- Argument count, types, defaults and enums come from the signature and are **enforced**.
- Return a value (printed, usable in `( )` and variables), a `DCResult`, or nothing ("Success").
- The function may `await`.
- **Refused:** lambdas, `Object`/Node/Resource arguments, typed arrays/dictionaries of objects.
- No built-in min/max: check ranges inside the function and return `DCResult.fail("...")`.

## Handler with context (full control)
```gdscript
func _on_warp(ctx: DCContext) -> DCResult:
	if ctx.arg_count() != 1:
		return DCResult.fail("Usage: player.warp <Vector3>")
	var a := await ctx.arg(0)
	if not a.success:
		return a
	if not a.value is Vector3:
		return DCResult.fail("Expected a Vector3.")
	player.global_position = a.value
	return DCResult.say("Warped.")

DCKit.register_definition(DCDefinition.new("player.warp", _on_warp, "Teleports.",
	[DCDefinition.Param.new("position", TYPE_VECTOR3)]).alias("warp"))
```
> Manual handlers must validate everything: count, `success`, type. Param hints never reject input.

## Names
Dot-separated identifiers, no leading digit per segment. **Case-sensitive.** Duplicates are refused (first one wins). Check the `bool` result.

## Params and hints
`Param.new(name, hint).describe(text).completions(source).rest()`
Hint keys: `type`, `items`, `fields`, `completions`. Shorthands: `TYPE_*`, Array, Callable, `DCHint.of/array/dict`.
`rest()` and hints are help only. Completion callables must not `await`. Limits: depth 16, 10,000 entries.

## Editing later
`set_param`, `set_param_list`, `add_param`, `insert_param`, `remove_param`, `get_param`, aliases, `lock_command`/`unlock_command`. Plain commands can update params but not add/remove them.

## Lifetime
Unregister when the owner node leaves the tree; otherwise the command stays and fails, and re-registering is refused.

## Deprecate / quiet
`DCDefinition.deprecate("use x")`, `.as_utility()` (hides successful results in the log).

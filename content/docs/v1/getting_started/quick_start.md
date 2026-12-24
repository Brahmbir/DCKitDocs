---
title: "Quick start"
description: "Your first command in a few minutes."
---

```gdscript
extends Node

func _ready() -> void:
	DCKit.register_method("player.heal", heal, "Heals the player.")

func _unhandled_key_input(event: InputEvent) -> void:
	if event.is_pressed() and not event.is_echo() and event.keycode == KEY_QUOTELEFT:
		DCKit.toggle_console()

func heal(amount: float = 10.0) -> String:
	return "healed %s" % amount

func _exit_tree() -> void:
	DCKit.unregister("player.heal")
```
In game: press `` ` ``, type `player.heal 25`, press Enter.
Note: while the console input has focus it may consume the toggle key first; the demo uses `_input` and `set_input_as_handled()`.

Pause while open (your node needs `PROCESS_MODE_ALWAYS` to keep receiving input):
```gdscript
DCKit.console_visibility_changed.connect(func(open): get_tree().paused = open)
```

## What you get

- `player.heal` runs with the default 10.
- `player.heal abc` is refused before your function is called.
- The return value is printed in the console.

Next: [Register a command](../guides/register_a_command.md).

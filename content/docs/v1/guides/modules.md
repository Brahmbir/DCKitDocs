---
title: "Modules"
description: "Group commands and share services."
---

```gdscript
extends DCModule
func get_module_id() -> String: return "game_cheats"
func get_required_services() -> int: return Need.LOGGER | Need.VARIABLES
func initialize(services: Services) -> void: pass
func get_command_definitions() -> Array[DCDefinition]:
	return [DCDefinition.new("cheat.god", _god, "God mode.")]
func _god(_ctx: DCContext) -> DCResult: return DCResult.say("on")
func shutdown() -> void: pass
```
`DCKit.register_module(m)`, `unregister_module(id)`, `get_module(id)`, `get_module_ids()`.
Services: VARIABLES, LOGGER, PROFILER, REGISTRY (only requested ones are set). Keep module ids unique.

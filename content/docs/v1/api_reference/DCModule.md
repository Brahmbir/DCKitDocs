---
title: "DCModule"
description: "Base class for command modules."
---

See the [Modules guide](../guides/modules.mdx).

## Methods

### get_module_id

```gdscript
func get_module_id() -> String
```

### get_command_definitions

```gdscript
func get_command_definitions() -> Array[DCDefinition]
```

### get_required_services

```gdscript
func get_required_services() -> int
```

Default: needs nothing, so initialize() is called with Services with null objects.

### initialize

```gdscript
func initialize(_services: Services) -> void
```

### shutdown

```gdscript
func shutdown() -> void
```

Called when the module is unregistered.

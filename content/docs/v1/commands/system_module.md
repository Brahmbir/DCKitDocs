---
title: "System commands"
description: "Built-in system commands."
---

Disable with the `modules/system` setting.

> These expose engine and scene details to anyone with the console. `orphans` needs a debug build.

## sys.info

```text
sys.info
```

Displays Godot engine, operating system, build and renderer information.

## perf

```text
perf [monitor]
```

Displays performance monitor values. Optionally specify one monitor.

- `monitor`: Optional: fps, memory, objects, resources, nodes, draw_calls.

## tree

```text
tree [path] [depth]
```

Dumps the scene tree. Optionally specify a node path and maximum depth.

- `path`: Optional node path. Relative to the current main scene by default. Use '/root' to access the SceneTree root, or '.' to reference the current main scene.
- `depth`: Optional maximum child depth. Defaults to 3.

## orphans

```text
orphans
```

Lists nodes that are not inside the active scene tree (debug builds only).

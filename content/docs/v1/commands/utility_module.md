---
title: "Utility commands"
description: "Built-in utility commands."
---

Disable with the `modules/utility` setting.

## Examples

| Input | Result |
|---|---|
| `echo hello world` | `hello world` |
| `type_of 1.5` | `3` |
| `wait 100ms` | no value |
| `time (echo hi)` | `elapsed milliseconds` |

## echo

```text
echo <text...>
```

Prints text to the console.

- `text`: Text to display.

## wait

```text
wait <duration>
```

Pauses execution for a duration.

- `duration`: Examples: 500ms, 2s, 1m

## abort

```text
abort [reason]
```

Aborts the current command or script.

- `reason`: Optional reason.

## time

```text
time <command>
```

Measures how long a nested command takes.

- `command`: Command to execute.

## type_of

```text
type_of <value>
```

Returns the type of a value.

- `value`: Value to inspect.

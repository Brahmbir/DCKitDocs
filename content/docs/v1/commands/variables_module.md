---
title: "Variables commands"
description: "Built-in variables commands."
---

## Examples

| Input | Result |
|---|---|
| `var.set hp 80` | `80` |
| `echo $hp` | `80` |
| `var.get hp` | `80` |
| `var.get mana 50` | `50` |
| `var.get mana` | `null` |
| `var.exists hp` | `true` |
| `var.setd twice (math.mul $hp 2)` | no value |
| `echo $twice` | `160` |
| `var.list` | `["hp", "twice"]` |
| `var.delete hp` | no value |
| `var.try_delete hp` | no value |

## var.set

```text
var.set <name> <value>
```

Writes a variable into the store. The value is resolved first and keeps its type. Replaces any existing variable, including deferred ones.

- `name`: Variable name. Must start with a letter or underscore.
- `value`: Value to store. Resolved once, now.

## var.setd

```text
var.setd <name> <expression>
```

Stores an expression **unresolved**. It runs again every time the variable is read.

- `name`: Variable name. Must start with a letter or underscore.
- `expression`: Command or value kept unresolved. Runs on every read.

## var.get

```text
var.get <name> [default]
```

Reads a variable like `$name` does: live values are run and the current value is returned. A missing variable gives the default, or null without one.
With a default, a null or empty value is replaced by it too.

- `default`: Optional. Used when the variable is missing, null or empty.

## var.exists

```text
var.exists <name:>
```

Returns **true** if the variable exists, **false** otherwise.

## var.list

```text
var.list [prefix]
```

Lists all variable names, static and deferred, comma-separated. Optionally filters by prefix.

- `prefix`: Optional. Only names starting with this are returned.

## var.delete

```text
var.delete <name:>
```

Deletes a variable, static or deferred. Fails if it does not exist.

## var.try_delete

```text
var.try_delete <name:>
```

Deletes a variable if it exists. Succeeds silently when absent.

---
title: "Logic commands"
description: "Built-in logic commands."
---

Disable with the `modules/logic` setting.

Branches and loop bodies are commands in parentheses.

## Examples

| Input | Result |
|---|---|
| `if (cmp.gt 5 3) (echo yes) (echo no)` | `yes` |
| `not false` | `true` |
| `and true 1` | `1` |
| `or false 0` | `0` |
| `try (math.div 1 0) (echo fallback)` | `fallback` |
| `var.set i 0; while (cmp.lt $i 3) (var.set i (math.add $i 1)); echo $i` | `3` |
| `repeat 3 (echo hi)` | `hi` |
| `cmp.eq 1 1.0` | `true` |
| `cmp.in b a b c` | `true` |
| `cmp.contains hello ell` | `true` |

## if

```text
if <condition> <then> [else]
```

Evaluates a condition and runs one of two branches.
A result is **truthy** when its value is not null, zero, empty text, `"false"`, `"no"` or `"off"`.
If the condition itself fails, **if** fails with that error and runs neither branch.

- `condition`: Command whose result determines the branch.
- `then`: Runs when the condition is truthy.
- `else`: Runs when the condition is falsy. Optional.

## not

```text
not <value>
```

Returns **true** if its argument is falsy, **false** if truthy.

- `value`: Any command or literal value.

## and

```text
and <conditions...>
```

Evaluates arguments left-to-right; returns the last result if all are truthy, or short-circuits on the first falsy / failed result.

- `conditions`: Two or more commands or values.

## or

```text
or <conditions...>
```

Evaluates arguments left-to-right; returns the first truthy result or the last result if none are truthy.

- `conditions`: Two or more commands or values.

## try

```text
try <command> [fallback]
```

Runs a command; on failure runs an optional fallback instead of propagating the error. Returns null when the command fails and no fallback is given.

- `command`: Command to attempt.
- `fallback`: Runs if the first command fails. Optional.

## repeat

```text
repeat <count> <commands...>
```

Runs one or more commands **N** times and returns the last result.
Each command is executed in order every iteration.
Stops immediately if any command fails.
Maximum 1000 repetitions.

- `count`: Number of iterations. Must be a whole number.
- `commands`: One or more commands to run each iteration.

## while

```text
while <condition> <commands...>
```

Re-evaluates a condition before every iteration and executes one or more commands while it is truthy.
Commands are executed in order each iteration.
Returns the last command result, or an empty string if the body never ran.
Hard limit: 10000 iterations; reaching it fails.

- `condition`: Re-evaluated before each iteration.
- `commands`: One or more commands executed each iteration.

## cmp.eq

```text
cmp.eq <a> <b:>
```

Returns **true** when both values are equal (numeric or string comparison).

## cmp.neq

```text
cmp.neq <a> <b:>
```

Returns **true** when the two values differ (numeric or string comparison).

## cmp.gt

```text
cmp.gt <a> <b:>
```

Returns **true** when *a* > *b* (numeric comparison).

## cmp.lt

```text
cmp.lt <a> <b:>
```

Returns **true** when *a* < *b* (numeric comparison).

## cmp.gte

```text
cmp.gte <a> <b:>
```

Returns **true** when *a* ≥ *b* (numeric comparison).

## cmp.lte

```text
cmp.lte <a> <b:>
```

Returns **true** when *a* ≤ *b* (numeric comparison).

## cmp.in

```text
cmp.in <value> <candidates...>
```

Returns **true** when the first value equals any following candidate (string comparison).

- `candidates`: One or more values to compare against.

## cmp.contains

```text
cmp.contains <text> <substring:>
```

Returns **true** when the first string contains the second string.

## cmp.empty

```text
cmp.empty <value:>
```

Returns **true** when the value is an empty string. Whitespace is not considered empty.

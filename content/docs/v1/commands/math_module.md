---
title: "Math commands"
description: "Built-in math commands."
---

Disable with the `modules/math` setting.

Whole numbers stay integers; any decimal gives a float. Overflow, infinity and NaN fail.

## Examples

| Input | Result |
|---|---|
| `math.add 1 2 3` | `6` |
| `math.sub 10 4` | `6` |
| `math.mul 2 2.5` | `5.0` |
| `math.div 7 2` | `3.5` |
| `math.mod -1 5` | `4` |
| `math.clamp 15 0 10` | `10` |
| `math.round 2.5` | `3` |
| `math.sqrt 16` | `4.0` |
| `math.pow 2 10` | `1024` |

## math.add

```text
math.add <numbers...>
```

Adds two or more numbers from left to right.

- `numbers`: Two or more numbers.

## math.sub

```text
math.sub <numbers...>
```

Subtracts each following number from the first number, left to right.

- `numbers`: Two or more numbers.

## math.mul

```text
math.mul <numbers...>
```

Multiplies two or more numbers.

- `numbers`: Two or more numbers.

## math.div

```text
math.div <numbers...>
```

Divides the first number by each following number, left to right.
Whole numbers that divide exactly stay whole; otherwise the result is a decimal. Division by zero fails.

- `numbers`: Two or more numbers.

## math.mod

```text
math.mod <a> <b:>
```

Returns the positive modulo of two numbers. The divisor cannot be zero.

## math.abs

```text
math.abs <value:>
```

Returns the absolute value.

## math.min

```text
math.min <numbers...>
```

Returns the smallest of one or more numbers.

- `numbers`: One or more numbers.

## math.max

```text
math.max <numbers...>
```

Returns the largest of one or more numbers.

- `numbers`: One or more numbers.

## math.clamp

```text
math.clamp <value> <min> <max:>
```

Clamps a value between a minimum and maximum.

## math.round

```text
math.round <value:>
```

Rounds to the nearest integer.

## math.floor

```text
math.floor <value:>
```

Rounds down to the nearest integer.

## math.ceil

```text
math.ceil <value:>
```

Rounds up to the nearest integer.

## math.sqrt

```text
math.sqrt <value:>
```

Returns the square root as a decimal. Negative values fail.

## math.pow

```text
math.pow <base> <exponent:>
```

Raises the first number to the power of the second.
A whole base with a non-negative whole exponent gives an exact integer; anything else gives a decimal.

---
title: "String commands"
description: "Built-in string commands."
---

Disable with the `modules/string` setting.

## Examples

| Input | Result |
|---|---|
| `str.upper abc` | `ABC` |
| `str.len hello` | `5` |
| `str.split "a,b,c" ","` | `["a", "b", "c"]` |
| `str.join "-" a b c` | `a-b-c` |
| `str.slice hello 1 3` | `ell` |
| `str.replace hello l L` | `heLLo` |
| `str.starts_with hello he` | `true` |

## str.len

```text
str.len <value:>
```

Returns the number of characters in the string.

## str.trim

```text
str.trim <value:>
```

Removes whitespace from both ends of the string.

## str.lower

```text
str.lower <value:>
```

Converts the string to lowercase.

## str.upper

```text
str.upper <value:>
```

Converts the string to uppercase.

## str.contains

```text
str.contains <text> <search:>
```

Returns **true** when the first string contains the second.

## str.replace

```text
str.replace <text> <search> <replacement:>
```

Replaces every occurrence of the search string with the replacement string.

## str.starts_with

```text
str.starts_with <text> <search:>
```

Returns **true** when the first string starts with the second.

## str.ends_with

```text
str.ends_with <text> <search:>
```

Returns **true** when the first string ends with the second.

## str.split

```text
str.split <text> <delimiter> [allow_empty]
```

Splits a string using a delimiter. Optional third argument enables empty entries when set to true.

- `allow_empty`: Optional boolean; defaults to false.

## str.join

```text
str.join <delimiter> <values...>
```

Joins two or more strings using the first argument as the delimiter.

- `values`: Strings to join.

## str.slice

```text
str.slice <text> <start> [length]
```

Extracts a substring from a start index and optional character length.

- `length`: Optional number of characters; defaults to the end.

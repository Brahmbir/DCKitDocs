---
title: "Syntax"
description: "The command language."
---

`command arg1 arg2` — space separated. No `name=value` arguments, no `+ - * /` operators (use `math.*`).

## Values
| Form | Meaning |
|---|---|
| `word` | text |
| `12 -1.5 1e3 0x1F 0b101 0o17 inf nan` | numbers |
| `true false null` | keywords (quote to keep as text) |
| `"..."` `'...'` `` `...` `` | string with escapes `\n \t \r` |
| `r"C:\path"` | raw string |
| `t"hi ${name}"` | template |
| `^"Path/To"` / `&"name"` | NodePath / StringName |
| `[1, 2]` / `{a: 1}` | array / dictionary (literal keys only) |
| `Vector3(1, 2, 3)`, `Vector3(UP)` | constructor / constant |
| `(math.add 1 2)` | nested command result |
| `$x` / `${x}` | variable |

## Variables in text
| Form | Missing → | Also replaces null/empty |
|---|---|---|
| `${x}` | error | no |
| `${x?}` / `${x?d}` | "" / d | no |
| `${x:}` / `${x:d}` | "" / d | yes |

Modifiers need braces: `$x:8` and `$x?` are errors.
Plain quotes do **not** interpolate unless `syntax/template_quote` selects that quote.
`${x.key}`, `${x[0]}`, `$1` are not supported.

## Chaining
`a; b` always run b · `a && b` run b if a succeeded · `a || b` run b if a failed. Parentheses group only inside an argument, e.g. `if $x (a; b)`; a line cannot start with `(`.
Unknown commands and syntax errors reject the **whole line**, even before `||`.

## Comments
`#` to end of line. So `#ff0000` must be quoted: `"#ff0000"`.

## Gotchas
- `Vector3.UP` is just text; write `Vector3(UP)`.
- A constructor is a value, not a command: `echo Vector2(1,2)`.
- Command names are case-sensitive; enum labels and type constants are not.
- Single `&` or `|` is ordinary text.

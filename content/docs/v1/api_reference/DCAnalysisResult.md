---
title: "DCAnalysisResult"
description: "Returned by DCKit.analyze."
---

`ok()` is false when any diagnostic is an error. At most 100 diagnostics are kept. `tokens` and `ast` are internal.

## Properties

### tokens

```gdscript
var tokens: Array
```

### ast

```gdscript
var ast: Array
```

### diagnostics

```gdscript
var diagnostics: Array
```

### scope

```gdscript
var scope: Scope
```

## Methods

### failed

```gdscript
static func failed(message: String) -> DCAnalysisResult
```

An analysis that failed before it started (e.g. the console is disabled): `ok` is false and one error diagnostic carries `message`.

### ok

```gdscript
func ok() -> bool
```

### has_warnings

```gdscript
func has_warnings() -> bool
```

## Diagnostic

| Field | Meaning |
|---|---|
| `message`, `hint` | text |
| `position`, `length` | range in the input |
| `severity` | `HINT`, `WARNING`, `ERROR` |
| `source` | `LEXER`, `PARSER`, `SEMANTIC` |
| `related_pos`, `related_len`, `related_message` | a second location, `-1` if none |
| `fixes` | quick fixes: `title` and `edits` (`start`, `end`, `text`) |

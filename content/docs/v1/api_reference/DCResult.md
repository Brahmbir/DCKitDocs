---
title: "DCResult"
description: "The result of a command."
---

Messages are shown as typed. Chain `.rich()` for BBCode and escape untrusted parts.

## Properties

### success

```gdscript
var success: bool
```

True when the command succeeded.

### value

```gdscript
var value: Variant
```

The data handed to scripts and variables. Null on failure and after `say`.

### message

```gdscript
var message: String
```

Display text for the console and log. On failure, the error text.

## Methods

### ok

```gdscript
static func ok(p_value: Variant = null, p_message := "") -> DCResult
```

Success with data and optional display text. `ok(null)` is a real null value. The display text is shown as BBCode: wrap any user-supplied text in it with `escape`.

### say

```gdscript
static func say(p_message: String) -> DCResult
```

Success with text only: nothing to hand back, and `has_value` is false. The text is shown as typed. For BBCode, chain `rich`.

### fail

```gdscript
static func fail(p_message := "") -> DCResult
```

Failure. Scripts see no value, only the error text.

### rich

```gdscript
func rich() -> DCResult
```

Shows `message` as BBCode. Wrap anything untrusted inside it with `escape`.

### escape

```gdscript
static func escape(text: String) -> String
```

Makes text safe to put in a BBCode message: "[" is shown literally instead of starting a tag. Failure messages and values are escaped for you; call this on user text inside ok() / say() messages and log messages.

### has_value

```gdscript
func has_value() -> bool
```

False only for results made with `say`.

### is_literal

```gdscript
func is_literal() -> bool
```

True for a bare word kept as a string by the parser.

### value_text

```gdscript
func value_text() -> String
```

The value as a string: "" for null, a string as itself, anything else as var_to_str().

### full_message

```gdscript
func full_message() -> String
```

The message, prefixed on failure with the command that produced it. Use this to embed or display errors.

### display_text

```gdscript
func display_text() -> String
```

What the console and log show: the error on failure, else the message, else the value (BBCode-escaped; a real null prints as the null keyword).

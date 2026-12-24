---
title: "DCType"
description: "Custom constructor types."
---

See the [Custom types guide](../guides/custom_types.mdx).

## Properties

### name

```gdscript
var name: String
```

### description

```gdscript
var description: String
```

### signatures

```gdscript
var signatures: Array
```

### handler

```gdscript
var handler: Callable
```

### return_type

```gdscript
var return_type
```

### constants

```gdscript
var constants: Dictionary
```

### is_builtin

```gdscript
var is_builtin
```

### aliases

```gdscript
var aliases: PackedStringArray
```

### canonical_fn

```gdscript
var canonical_fn: Callable
```

### canonical_when

```gdscript
var canonical_when: Callable
```

## Methods

### returns

```gdscript
func returns(p_type: int) -> DCType
```

The Variant type this type produces, e.g. TYPE_VECTOR2. Required.

### constant

```gdscript
func constant(p_name: String, p_value: Variant) -> DCType
```

A named constant, matched case-insensitively: Vector2(UP).

### constants_from

```gdscript
func constants_from(p_values: Dictionary) -> DCType
```

Adds every entry of `p_values` as a constant (see constant()).

### canonical

```gdscript
func canonical(p_decompose: Callable, p_when := Callable()) -> DCType
```

How to write a value of this type back as source, e.g. Vector2(1, 0). `p_decompose(value)` returns the parts to write, in the order of one of the signatures, or null when the value cannot be written. Numbers, bools and strings are written as they are, other values through their own type, and DCType.Call.of(name, parts) names a type explicitly. When several types return the same Variant type (Array / TypedArray), `p_when(value) -> bool` picks the one that fits.

### signature

```gdscript
func signature(p_desc: String, p_parts: Array, p_build: Callable) -> DCType
```

One calling form. `p_build` receives one converted value per part and returns the value, or DCResult.fail("…") for a rule that spans several parts.

### variadic_signature

```gdscript
func variadic_signature(p_desc: String, p_parts: Array, p_build: Callable) -> DCType
```

Like signature(), but the last part repeats; `p_build` receives ONE Array of all values.

### use_handler

```gdscript
func use_handler(p_handler: Callable) -> DCType
```

Full control: (parts: Array[DCResult]) -> Variant | DCResult. Wins over the signatures.

### seal

```gdscript
func seal() -> void
```

Called by the registry on success. Nothing can be changed afterwards.

### unseal

```gdscript
func unseal() -> void
```

Called by the registry when the type is removed, so it can be edited and registered again.

### is_sealed

```gdscript
func is_sealed() -> bool
```

### validate

```gdscript
func validate() -> String
```

First problem that makes this type unregistrable, "" when it is fine.

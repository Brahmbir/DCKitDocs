---
title: "Custom types"
description: "Add your own constructors."
---

```gdscript
var t := DCType.new("Meters", "Distance in meters.", ["m"])
t.returns(TYPE_FLOAT)
t.constant("ONE", 1.0)
t.signature("Constant", [DCType.Part.constant()], func(v): return v)  # needed for Meters(ONE)
t.signature("From a number", [DCType.Part.number("amount")], func(a): return a)
DCKit.register_type(t)   # then: Meters(5)
```
- `returns()` and a signature or `use_handler()` are required; `build` takes one argument per part.
- Parts: `number`, `integer`, `of(type, name)`, `constant`, `custom(name, hint, desc, extract, expected)`.
- Also `variadic_signature`, `canonical` (write a value back as source).
- All or nothing: any name/alias clash returns false. Types are sealed once registered; built-ins can't be removed.

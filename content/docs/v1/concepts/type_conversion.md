---
title: "Argument conversion"
description: "What each parameter type of a plain command accepts."
---

| Parameter | Accepts |
|---|---|
| int | whole numbers, hex/bin/oct, "2.0"; "2.9" refused |
| float | numbers and numeric text |
| bool | true/false, numbers (0 = false), "" = false; yes/no refused |
| String | keeps the typed text (`007`, `1e3`); constructed values like Vector2 refused |
| Color | Color(), "#hex", color name |
| enum | name (any case) or value |
| Array / packed | `[...]`, items checked |
| Dictionary[K,V] | `{...}`, keys and values checked |
| Variant | passed as is |

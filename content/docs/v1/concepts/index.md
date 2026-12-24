---
title: "Concepts"
description: "How a line of text becomes a result."
---

## Pipeline

Text goes through the lexer, parser and analyzer, then the executor runs it and returns a `DCResult`. The analyzer also runs while you type, which drives highlighting and errors.

## Two kinds of command

| | Plain | Manual |
|---|---|---|
| Registered with | `register_method` | `register_definition` or a module |
| Who validates | DCKit, from the signature | your handler |
| Parameter hints | help only | help only |

## Lazy arguments

A manual handler gets nothing evaluated until it calls `ctx.arg(n)`. This is how `if`, `while` and `try` decide what to run.

## Results

`value` is for scripts, `message` is for people. Messages are plain text unless marked with `.rich()`.

## Variables

- **Static:** `var.set`, stored as is.
- **Deferred:** `var.setd`, the expression runs on every read.
- **Live:** `set_var` with a `Callable` from GDScript.

## Truthiness

A value is false when it is `null`, zero, empty text, `"false"`, `"no"` or `"off"`. In `if`, a condition that **fails** is an error and neither branch runs.

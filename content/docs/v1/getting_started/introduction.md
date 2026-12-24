---
title: "Introduction"
description: "What DCKit is for and what it adds to your project."
---

Enabling the plugin adds one autoload, `DCKit`, which is the public entry point for everything: registering commands, running them, showing the console and reading variables.

## Typical uses

- Test gameplay: heal, teleport, spawn, skip levels.
- Tune values while the game runs.
- Inspect the scene tree and performance.
- Replay QA steps from text files with `bat`.

## What it is not

- Not a sandbox. Commands run your code with full rights.
- Not an expression language. There are no `+ - * /` operators; use the `math.*` commands.

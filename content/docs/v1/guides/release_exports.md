---
title: "Release exports"
description: "What ships, and what to check first."
---

- Debug exports include the console. Release exports strip it unless `export/enable_in_release` is on.
- Per preset custom feature tags: `dckit_include`, `dckit_exclude` (exclude wins).
- Stripped builds keep the autoload and public classes, so your calls compile: changes return `false`, reads return defaults, `run()` fails. Check `DCKit.has_backend()`.
- Gameplay must not depend on console commands or variables.

## Before enabling in release
> Players get everything: `bat` (any file path if `batch_allow_outside_root` is on), `tree`, `sys.info`, `perf`, variables and your cheats.
>
> **Warning:** logging is **on by default**, also in release builds that include the console. Commands are written exactly as typed, including passwords and tokens, to `user://DCKit/logs`. Turn off `logging/enabled` if that matters.

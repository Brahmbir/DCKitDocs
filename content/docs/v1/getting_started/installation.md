---
title: "Installation"
description: "Install and enable the addon."
---

Requires Godot **4.5+**.
1. Copy the addon to `res://addons/dckit/` (the folder must hold `plugin.cfg` directly).
2. Project Settings → Plugins → enable **DCKit**.
3. The `DCKit` autoload is added and settings appear under `addons/DCKit/*`.

Git submodule: `git submodule add https://github.com/Brahmbir/DCKit addons/dckit`; clone with `--recurse-submodules`.

> Disabling the plugin removes the autoload, so scripts that use `DCKit` stop compiling.
> No toggle key is bound. You must bind one (see Quick start).
> The console is **removed from release exports** by default (see Release exports).

## Check it works

Run your project and call `DCKit.show_console()`, then type `help`. If nothing appears, see [Troubleshooting](../resources/troubleshooting_faq.md).

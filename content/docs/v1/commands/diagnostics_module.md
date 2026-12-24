---
title: "Diagnostics commands"
description: "Built-in diagnostics commands."
---

## clear

```text
clear
```

Clears all console log entries.

## profile

```text
profile <command...>
```

Profiles one or more nested commands, run in order, as a single report.

- `command`: Command(s) to profile.

## help

```text
help <command>
```

Shows usage, parameters and description of a command.

- `command`: Command name or alias.

## list_cmd

```text
list_cmd [query]
```

Lists registered commands. An optional query filters by name.

- `query`: Optional name or prefix, e.g. 'var'.

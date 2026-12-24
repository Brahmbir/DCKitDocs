---
title: "Limits and security"
description: "Hard limits and risks."
---

Limits: repeat 1,000 · while 10,000 · tree depth 32 / 500 lines · log file 8 MB per session · completions 100 · hint depth 16. Settings control depth and input length.
No sandbox: handlers, completion callables and type builders run your code with full rights.
History and logs store secrets as typed. See Release exports and the `batch_allow_outside_root` warning.
`while` fails when it reaches its limit.

---
title: "Notes on RC Circuits"
description: "A short reminder about the intuition behind first-order RC charging and discharging."
date: 2026-05-07
section: "Short posts"
type: "post"
draft: false
---

An RC circuit is one of the simplest examples of a system with memory.

The capacitor voltage cannot jump instantly, because changing it requires moving charge. The resistor controls how quickly that charge can move. Together, they create the familiar exponential response.

The time constant is:

```text
τ = R C
```

After one time constant, the capacitor has moved about 63% of the way toward its final value. After about five time constants, it is usually close enough to treat as settled in many practical circuits.

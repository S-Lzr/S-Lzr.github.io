---
title: "Embedded LED Matrix Driver"
description: "A small project log for a multiplexed LED matrix driver."
date: 2026-05-06
section: "Projects"
type: "project"
draft: false
---

This project is a simple multiplexed LED matrix driver.

The goal is to understand the full path from GPIO timing to visible persistence. Even a small display involves several useful engineering ideas: current limiting, duty cycle, refresh rate, timing jitter, and firmware organization.

The first version should be intentionally modest:

1. drive one row at a time,
2. scan rows at a steady interval,
3. store the display state in a small buffer,
4. add brightness control later with PWM.

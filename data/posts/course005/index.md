---
title: IAM Notes part 5
date: 2027-01-02T08:15:17.036Z
updatedAt: 2027-01-02T08:24:04.471Z
tags: 学习, coursework
author: $site$
aiGenerated: false
status: published
font: sans
lang: en
---

IAM Notes series records notes for the course Intelligence in Animals and Machines. Each part contains one or two lectures/topics.

Topics in part 5: Movement and motor control

# Topic 7 Movement and motor control

### Problems of controlling the body.

1. **Redundancy (冗余)**: The arm and body have many more degrees of freedom; we can achieve the same hand position with different arm/body configurations.
2. **Delays**: Control is complicated by various delays in neural circuits; feedback is also delayed.
3. **Noise in the nervous system.**
4. **Non-linearities**: The noise problem is exacerbated because the relationship between a motor command and the resulting body movement depends non-linearly on other factors, which makes the inverse problem much more complex.
5. **Non-stationarity**: The whole system keeps changing.

﻿

## Embodiment simplifies the problem.

1. Clever design of the body.
2. Synergies / movement invariants.
3. Being dynamic and springy allows you to be inexact, as it gives time to correct errors through feedback.

## Solving the problem.

1. **Synergies deal with Redundancy / degrees-of-freedom problem: (协同 解决 冗余/过多自由度问题).** Instead of controlling every single degree of freedom, the body uses synergies. Physical coupling reduces complex multi-joint control to a small number of controlled variables.
2. **Compliance / springiness deals with delay and instability （顺应性/弹性 解决 延迟/不稳定性问题）.** Tendons and muscles provide compliance. It absorbs perturbations and tolerates dynamic instability.
3. **Feedback and open-loop control (反馈和开环控制).** Proprioceptive sensory feedback corrects movements when time permits. For fast, force-demanding actions, humans use open-loop control because feedback is too slow.

## Gibsonian perspective on human perception

Our sensors are part of the motor system; sensing gives us a window onto “thinking”. Sensing provides feedback on our actions.

## Forward models.

Predicting the consequences of movement.

A forward model predicts the sensory consequences of movement. It receives an efference copy of the motor command to estimate the expected state, compensating for delays. Its predictions are compared with real sensory input; accurate predictions attenuate self-generated sensory signals, while unpredictable external events stand out more strongly.

## Optimal Control

Optimal control selects movement trajectories by minimizing cost criteria such as energy or jerk. Optimal feedback control adapts to noise and delays. It prioritizes task success rather than perfectly controlling every joint.

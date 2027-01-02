---
title: IAM Notes part 3
date: 2027-01-02T08:08:45.981Z
updatedAt: 2027-01-02T08:23:33.976Z
tags: 学习, coursework
author: $site$
aiGenerated: false
status: published
font: sans
lang: en
---

IAM Notes series records notes for the course Intelligence in Animals and Machines. Each part contains one or two lectures/topics.

Topics in part 3: active vision.

# Topic 5 Active vision

(vision is an active process) Vision guides behaviour ⇔ behaviour structures vision.

- **Translatory motion**: close objects move faster than distant ones. (Translatory motions can reveal the 3D structure.)
- **Rotation**: objects at all distances move at the same speed, depending on your movement. (Rotatory movement can tell your own rotation speed.)

### Optic flow: pattern of movement

- Direct perception: you can infer your movement from how the world is moving.
- The optic flow field is the pattern of movement across the 360-degree sphere around you, not just the part you can see.
- Points that do not move are poles: they give the axis along which you are travelling.
- You do not need to see the poles or the whole field to know movement.
- Information is given directly: it is easy to calculate movement, and no complicated system is needed.

## J. J. Gibson and Direct Perception.

Gibson thought information was picked up rather than processed. The world had already done the work of structuring the optic array (pattern of light).

Direct Perception: The information is given to you directly and can often be easily accessed by neurons tuned to it.

**Key concepts for Gibson:**

1. **Invariants (不变量)**: e.g. the pole of a flow field tells you heading; change in the scale of a texture gives relative depth.
2. **Affordances (可供性)**: the world “affords” actions. Invariants tell us what the world allows us to do. Task-specific view.
3. **Resonance (共振)**: the brain is tuned to resonate with certain environmental patterns. Parts of the brain evolved for specific tasks or objects.

﻿

### Elementary Motion Detectors (EMD).

![image1.png](image1.png)

![image.png](image.png)

- Correlation is implemented by multiplication of the delayed signal.

﻿

For **rotation**: objects at all distances move at the same speed. To detect rotation, look at distant objects; there is less contamination from translation.

In **translatory** motion: close objects move faster than distant ones. To detect translation, look at close objects, which move faster.

(Flies fly straight with sudden turns: this motion is mainly translatory. This allows flies to judge distance.)

Tuning of matched filters provides the nervous system with direct access to behaviourally relevant information.

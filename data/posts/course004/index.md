---
title: IAM Notes part 4
date: 2027-01-02T08:13:12.731Z
updatedAt: 2027-01-02T08:23:50.050Z
tags: 学习, coursework
author: $site$
aiGenerated: false
status: published
font: sans
lang: en
---

IAM Notes series records notes for the course Intelligence in Animals and Machines. Each part contains one or two lectures/topics.

Topics in part 1: navigation.

# Topic 6 Navigation

### Path Integration.

**Path integration (PI)** allows an animal to track its coordinates relative to its nest and thus return home along a direct path without prior knowledge of the terrain.

![image1.png](image1.png)

Instead of remembering all the vectors of the path, it simply keeps adding the latest segment walked to a home vector, then returns home directly by following the negative of the home vector.

- PI needs direction information (e.g. the sun).
- PI needs distance information (e.g. steps).
- PI has errors in distance and direction.
- PI scaffolds visual learning.

## Visual navigation by image matching Snapshot model

Check whether the current view matches the **memorized view (snapshot)**; this provides the direction to the goal, as the difference increases with distance. (For ants, they have a large field of view and low resolution.) What is in the snapshot: the skyline contains information for visual homing.

Ants use views as a visual compass; views recall actions rather than locations. **Snapshots encode the action, not the location.** (They tell you where to go, not just the picture of this place; it is a chain of actions.)

Familiarity-based route navigation: no need for localization; you do not need to know where you are.

## Learning walks (ants) and learning flights (bees)

When ants first leave home, they walk around the nest to collect and store images of the surroundings. Later, when they return home, these images (snapshots) can correct the errors of path integration and make it easier to find home.

About insect visual navigation: insects never need to know where they are; this is not a mapping approach. It is not “Where am I?” but **“What do I do to get home?”**

Insects do not combine learned visual information with idiothetically generated information.

![image2.png](image2.png)

## Combining information

I have two position measurements from two devices, both uncertain.

1. Use only the least uncertain one (Winner Takes All / WTA): ignores information.
2. Take the average of the estimates, but this ignores uncertainty.
3. Take a weighted average of the estimates: the more confident I am, the more weight I give to the guess. Uses all information.

![image3.png](image3.png)

## SLAM

- SLAM provides a framework in which you can integrate vision and information about your movement to estimate position.
- Now vision is used to better estimate short-term motion. (Visual odometry = position + orientation), a bit like flies!

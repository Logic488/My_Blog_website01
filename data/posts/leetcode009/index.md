---
title: 寻找峰值
date: 2026-12-25T12:39:41.896Z
updatedAt: 2026-12-25T12:39:41.896Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
峰值元素是指其值严格大于左右相邻值的元素。

给你一个整数数组 nums，找到峰值元素并返回其索引。数组可能包含多个峰值，在这种情况下，返回 任何一个峰值 所在位置即可。

你可以假设 nums[-1] = nums[n] = -∞ 。

你必须实现时间复杂度为 O(log n) 的算法来解决此问题。

<details>
<summary>示例</summary>

```
输入：nums = [1,2,3,1]
输出：2
解释：3 是峰值元素，你的函数应该返回其索引 2。
```

</details>

<details>
<summary>解题思路</summary>
使用二分查找的思路，使用left和right指针组成二分范围，left左边的表示是目标封顶左侧，right右边表示目标封顶及其右侧，通过判断nums[m]和nums[m+1]的大小来移动left和right指针，最终当left+1==right的时候，right所指就是目标封顶的位置。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def findPeakElement(self, nums: list[int]) -> int:
        n = len(nums)
        left = -1 #使用开区间（-1, n-1）
        right = n-1
        while left+1 < right:
            m = (left + right)//2
            if nums[m] < nums[m+1]:
                left = m
            else: #nums[m] > nums[m+1]
                right = m
        return right
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/find-peak-element/solutions/4069490/xun-zhao-feng-zhi-by-hong-se-tuo-la-ji-lqnd/

</details>

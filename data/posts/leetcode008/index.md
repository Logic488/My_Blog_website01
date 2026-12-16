---
title: 在排序数组中查找元素的第一个和最后一个位置
date: 2026-12-16T14:19:59.929Z
updatedAt: 2026-12-16T14:19:59.929Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给你一个按照非递减顺序排列的整数数组 nums，和一个目标值 target。请你找出给定目标值在数组中的开始位置和结束位置。

如果数组中不存在目标值 target，返回 [-1, -1]。

你必须设计并实现时间复杂度为 O(log n) 的算法解决此问题。

<details>
<summary>示例</summary>

```
输入：nums = [5,7,7,8,8,10], target = 8
输出：[3,4]
```

</details>

<details>
<summary>解题思路</summary>
用二分查找的思路，设置左右指针left和right，处理left和right围起来的闭区间为二分范围。设置闭区间中点为mid，如果mid所指元素大于target，那么左指针就移动到mid+1位置，如果mid所指元素小于target，那么右指针就移动到mid-1位置，依此逻辑循环，直到left = right + 1，退出循环，返回此时left所指位置就是最小的满足 nums[i] >= target 的下标 i，也就是目标值在数组中的开始位置。而结束位置则可以是（目标值+1）在数组中的开始位置 - 1。最后判断数组中不存在目标值的情况，在二分区间为闭区间条件下，只有当数组中所有元素的值都小于target的情况下，left会指出数组下标范围，target == len(nums)；其他情况只需要判断nums[start]是否等于target即可。

</details>

<details>
<summary>Code</summary>

```
class Solution: # 闭区间写法
    # 定义方法 lower_bound 返回最小的满足 nums[i] >= target 的下标 i
    def lower_bound(self, nums: List[int], target: int) -> int:
        left = 0
        right = len(nums) - 1
        while left <= right:
            mid = (left + right)//2 #向下取整
            if nums[mid] >= target:
                right = mid - 1
            else: # nums[mid] < target
                left = mid + 1
        # 当left = right + 1时，循环结束
        return left

    def searchRange(self, nums: list[int], target: int) -> list[int]:
        start = self.lower_bound(nums, target)
        end = self.lower_bound(nums, target + 1) - 1
      
        if start == len(nums) or nums[start] != target: # 如果数组中不存在target，返回[-1,-1]
            return [-1, -1]
        else :
            return [start, end]
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/solutions/4067233/zai-pai-xu-shu-zu-zhong-cha-zhao-yuan-su-h40o/

</details>

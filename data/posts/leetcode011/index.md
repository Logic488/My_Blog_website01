---
title: 搜索旋转排序数组
date: 2026-12-25T12:45:44.444Z
updatedAt: 2026-12-25T12:45:44.444Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
整数数组 nums 按升序排列，数组中的值 互不相同 。

在传递给函数之前，nums 在预先未知的某个下标 k（0 <= k < nums.length）上进行了 向左旋转，使数组变为 [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]（下标 从 0 开始 计数）。例如， [0,1,2,4,5,6,7] 下标 3 上向左旋转后可能变为 [4,5,6,7,0,1,2] 。

给你 旋转后 的数组 nums 和一个整数 target ，如果 nums 中存在这个目标值 target ，则返回它的下标，否则返回 -1 。

你必须设计一个时间复杂度为 O(log n) 的算法解决此问题。

<details>
<summary>示例</summary>

```
输入：nums = [4,5,6,7,0,1,2], target = 0
输出：4
```

</details>

<details>
<summary>解题思路</summary>
首先用搜索旋转排序数组的方法（二分查找）找出数组最小值的下标i（位置），以最小值为分界线。如果target > 数组最后一个数，那么target肯定位于[0, i - 1]这个区间内；如果target < 数组最后一个数，那么target肯定位于[i, n - 1]这个区间内，两个区间都为有序区间，可以通过给二分查找得到target的下标。共使用两次二分查找。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def find_min(self, nums: list[int]): #寻找旋转排序数组中最小值下标
        left = -1
        right = len(nums)-1
        while left + 1 < right:
            mid = (left + right)//2
            if nums[mid] > nums[right]:
                left = mid
            else: #nums[mid] <= nums[right]
                right = mid
        return right


    def search(self, nums: list[int], target: int) -> int:
        n = len(nums)
        min_one = self.find_min(nums) #得到最小值的下标
        #如果target大于数组最后一个数的值，那么target范围在[0, min_one - 1]
        if target > nums[n-1]: 
            left = 0
            right = min_one - 1
        #如果target小于数组最后一个数的值，那么target范围在[min_one, n - 1]
        elif target < nums[n-1]:
            left = min_one
            right = n - 1
        elif target == nums[n-1]:
            return n-1

        while left <= right: #开始对剩下的数（有序）进行二分查找
            mid = (left + right)//2
            if nums[mid] > target:
                right = mid - 1
            elif nums[mid] < target:
                left = mid + 1
            else: #nums[mid] == target
                return mid
        return -1
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/search-in-rotated-sorted-array/solutions/4069635/sou-suo-xuan-zhuan-pai-xu-shu-zu-by-hong-vhy1/

</details>

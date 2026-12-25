---
title: 寻找旋转排序数组中的最小值
date: 2026-12-25T12:42:57.930Z
updatedAt: 2026-12-25T12:42:57.930Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
已知一个长度为 n 的数组，预先按照升序排列，经由 1 到 n 次 旋转 后，得到输入数组。例如，原数组 nums = [0,1,2,4,5,6,7] 在变化后可能得到：
若旋转 4 次，则可以得到 [4,5,6,7,0,1,2]
若旋转 7 次，则可以得到 [0,1,2,4,5,6,7]
注意，数组 [a[0], a[1], a[2], ..., a[n-1]] 旋转一次 的结果为数组 [a[n-1], a[0], a[1], a[2], ..., a[n-2]] 。

给你一个元素值 互不相同 的数组 nums ，它原来是一个升序排列的数组，并按上述情形进行了多次旋转。请你找出并返回数组中的 最小元素 。

你必须设计一个时间复杂度为 O(log n) 的算法解决此问题。

<details>
<summary>示例</summary>

```
输入：nums = [3,4,5,1,2]
输出：1
解释：原数组为 [1,2,3,4,5] ，旋转 3 次得到输入数组。
```

</details>

<details>
<summary>解题思路</summary>
使用二分查找的思路，通过比较mid与right的大小，移动左右指针。如果mid比right大，说明最小值在mid右边，如果mid比right小，说明最小值在mid及其左边，直到left + 1 = right, 跳出循环，此时right所指的数就是最小值。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def findMin(self, nums: list[int]) -> int:
        n = len(nums)
        left = -1 #使用开区间（-1, n-1）
        right = n-1
        while left+1 < right:
            m = (left + right)//2
            if nums[m] < nums[right]:
                right = m
            else: #nums[m] > nums[right]
                left = m
        return nums[right]

        # n = len(nums)
        # left = 0
        # right = n-1
        # while left + 1 < right:
        #     mid = (left + right)//2
        #     if nums[mid] > nums[right]:
        #         left = mid
        #     else: #nums[mid] < nums[right]
        #         right = mid
        # #特殊情况，如果整个数组是升序排序，那么最小值应该是最左边，即left所在位置
        # if nums[left] < nums[right]: 
        #     right = left
        # return nums[right]
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/solutions/4069500/xun-zhao-xuan-zhuan-pai-xu-shu-zu-zhong-nlr1b/

</details>

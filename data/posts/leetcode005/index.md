---
title: 长度最小的子数组
date: 2026-12-15T13:42:58.395Z
updatedAt: 2026-12-15T13:42:58.395Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给定一个含有 n 个正整数的数组和一个正整数 target 。

找出该数组中满足其总和大于等于 target 的长度最小的 子数组 [numsl, numsl+1, ..., numsr-1, numsr] ，并返回其长度。如果不存在符合条件的子数组，返回 0 。

<details>
<summary>示例</summary>

```
输入：target = 7, nums = [2,3,1,2,4,3]
输出：2
解释：子数组 [4,3] 是该条件下的长度最小的子数组。
```

</details>

<details>
<summary>解题思路</summary>
用左右指针滑动窗口的思路解决问题。右指针遍历数组，左指针不断向右边移动（窗口收缩）。如果此时sum > target，就将左指针右移，再次比较，找到右指针在此处的时候，满足条件的数组长度最小值。依此循环。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def minSubArrayLen(self, target: int, nums: list[int]) -> int:
        n = len(nums)
        left = 0
        L = n + 1 #长度最小的子数组长度，初始设为无穷大
        sum = 0 #总和
        for right , x in enumerate(nums): #x = nums[right]
            sum += x
            while sum >= target:
                L = min(L , right - left + 1)
                sum -= nums[left] #左指针右移
                left += 1
        if L <= n:
            return L
        else:
            return 0
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/minimum-size-subarray-sum/solutions/4066910/chang-du-zui-xiao-de-zi-shu-zu-by-hong-s-ifrx/

</details>

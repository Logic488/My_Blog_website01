---
title: 乘积小于K的子数组
date: 2026-12-15T13:45:00.032Z
updatedAt: 2026-12-15T13:45:00.032Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给定一个整数数组 nums 和一个整数 k。

请你返回 子数组 内所有元素的 乘积严格小于 k 的连续子数组的数目。

<details>
<summary>示例</summary>

```
输入：nums = [10,5,2,6], k = 100
输出：8
解释：8 个乘积小于 100 的子数组分别为：[10]、[5]、[2]、[6]、[10,5]、[5,2]、[2,6]、[5,2,6]。
需要注意的是 [10,5,2] 并不是乘积小于 100 的子数组。
```

</details>

<details>
<summary>解题思路</summary>
采用左右指针滑动窗口的思路解决问题。遍历右指针，当此时product >= k的时候（不满足要求），右移左指针，再循环判断，当product满足要求时，因为此时right固定，相当于找到了一个left，使左指针在[left , right]这个区间时与right围成的数组都满足条件，也就是有right - left + 1个子数组满足条件。依次遍历right（右移右指针）往后循环。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def numSubarrayProductLessThanK(self, nums: list[int], k: int) -> int:
        if k <= 1:
            return 0
        left = 0
        product = 1 #初始化乘积
        ans = 0
        for right, x in enumerate(nums): # x = nums[right]
            product *= x
            while product >= k: # 不满足要求
                product //= nums[left] #右移左指针，缩小窗口
                left += 1
            ans += right - left + 1
        return ans
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/subarray-product-less-than-k/solutions/4066917/cheng-ji-xiao-yu-kde-zi-shu-zu-by-hong-s-8wlj/

</details>

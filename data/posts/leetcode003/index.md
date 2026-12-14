---
title: 盛水最多的容器
date: 2026-12-14T13:41:03.057Z
updatedAt: 2026-12-14T13:49:45.506Z
tags: 算法, 学习
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给定一个长度为 n 的整数数组 height 。有 n 条垂线，第 i 条线的两个端点是 (i, 0) 和 (i, height[i]) 。

找出其中的两条线，使得它们与 x 轴共同构成的容器可以容纳最多的水。

返回容器可以储存的最大水量。

说明：你不能倾斜容器。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：[1,8,6,2,5,4,8,3,7]
输出：49 
解释：图中垂直线代表输入数组 [1,8,6,2,5,4,8,3,7]。在此情况下，容器能够容纳水（表示为蓝色部分）的最大值为 49。
```

</details>

<details>
<summary>解题思路</summary>
设置左右指针left和right指向数组两边，此时围成的面积为(right - left) * min(height[left] , height[right])，如果左边高度小于右边高度，说明左边与（left，right）区间内任意一个边都无法围成更大的面积，把左指针向右移，计算面积、和之前的最大值比较、更新，再循环。右边高度小于左边同理。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def maxArea(self, height: list[int]) -> int:
        n = len(height)
        left = 0
        right = n - 1
        max_s = 0
        while left < right:
            current_s = (right - left) * min(height[left] , height[right])
            max_s = max(max_s , current_s)
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return max_s
```

</details>

<details>
<summary>相关链接</summary>

  https://leetcode.cn/problems/container-with-most-water/solutions/4064914/sheng-shui-zui-duo-de-rong-qi-by-hong-se-9blb/

相关题目：

  验证回文串：https://leetcode.cn/problems/valid-palindrome/solutions/4066513/yan-zheng-hui-wen-chuan-by-hong-se-tuo-l-et5x/

  给植物浇水：https://leetcode.cn/problems/watering-plants-ii/solutions/4066525/gei-zhi-wu-jiao-shui-by-hong-se-tuo-la-j-kwzf/

</details>

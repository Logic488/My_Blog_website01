---
title: 接雨水
date: 2026-12-14T13:49:48.338Z
updatedAt: 2026-12-14T13:49:48.338Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：height = [0,1,0,2,1,0,1,3,2,1,2,1]
输出：6
解释：上面是由数组 [0,1,0,2,1,0,1,3,2,1,2,1] 表示的高度图，在这种情况下，可以接 6 个单位的雨水（蓝色部分表示雨水）。
```

</details>

<details>
<summary>解题思路1 双数组</summary>
用两个数组，一个记录前缀最大值，一个记录后缀最大值，在位置为i处，此处的前缀最大值和后缀最大值的最小值与当前位置高度的差，就是当前位置可以装的水量。
</details>

<details>
<summary>Code1</summary>

```
class Solution:
    def trap(self, height: list[int]) -> int:
        n = len(height)
        pre_max = [0] * n #创建一个大小为n的数组用于记录前缀最大值(从 height[0] 到 height[i])
        pre_max[0] = height[0] #前缀最大值的第0项数组的第0项
        for i in range(1 , n):
            pre_max[i] = max(pre_max[i - 1], height[i])
      
        suf_max = [0] * n #创建一个大小为n的数组用于记录后缀最大值(从 height[i] 到 height[n-1])
        suf_max[-1] = height[-1] #-1代表最后一个位置
        for i in range(n-2 , -1 , -1):
            suf_max[i] = max(suf_max[i + 1] , height[i])
      
        ans = 0
        for h, pre, suf in zip(height, pre_max, suf_max):
            ans += min(pre, suf) - h
        return ans
```

</details>

<details>
<summary>解题思路2 双指针</summary>
利用前后指针记录前缀/后缀最大值，如果前缀最大值小于后缀，那么当前方格能接到的水量是前缀最大值减去当前方格的height；如果前缀最大值大于后缀，水量是后缀最大值减去当前方格的height。分别移动前后指针，继续比较记录每格方格的接水量。
</details>

<details>
<summary>Code2</summary>

```
class Solution:
    def trap(self, height: list[int]) -> int:
        n = len(height)
        ans = 0
        left = 0
        right = n - 1
        pre_max = 0 #前缀最大值
        suf_max = 0 #后缀最大值
        while left < right:
            pre_max = max(pre_max , height[left])
            suf_max = max(suf_max , height[right])
            if pre_max < suf_max:
                ans += pre_max - height[left]
                left += 1
            else: #pre_max >= suf_max
                ans += suf_max - height[right]
                right -= 1
        return ans
```

</details>

<details>
<summary>相关链接</summary>

思路1：https://leetcode.cn/problems/trapping-rain-water/solutions/4066393/jie-yu-shui-by-hong-se-tuo-la-ji-n6w0/

思路2：https://leetcode.cn/problems/trapping-rain-water/solutions/4066505/jie-yu-shui-fa-er-shuang-zhi-zhen-by-hon-21qu/

相关题目：

  验证回文串：https://leetcode.cn/problems/valid-palindrome/solutions/4066513/yan-zheng-hui-wen-chuan-by-hong-se-tuo-l-et5x/

  给植物浇水：https://leetcode.cn/problems/watering-plants-ii/solutions/4066525/gei-zhi-wu-jiao-shui-by-hong-se-tuo-la-j-kwzf/

</details>

---
title: 两数之和-输入有序数组
date: 2026-12-02T06:54:20.287Z
updatedAt: 2026-12-09T07:15:12.421Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
题目：两数之和-输入有序数组

给你一个下标从 1 开始的整数数组 numbers ，该数组已按 非递减顺序排列。

请你从数组中找出满足相加之和等于目标数 target 的两个数。令这两个数分别是 numbers[index1] 和 numbers[index2] ，其中 1 <= index1 < index2 <= numbers.length 。

以长度为 2 的整数数组 [index1, index2] 的形式返回这两个整数的下标 index1 和 index2。

你可以假设每个输入 只对应唯一的答案 ，而且你 不可以 重复使用相同的元素。

你所设计的解决方案必须只使用常数级的额外空间。

<details>
<summary>示例</summary>

```
输入：numbers = [2,7,11,15], target = 9
输出：[1,2]
解释：2 与 7 之和等于目标数 9 。因此 index1 = 1, index2 = 2 。返回 [1, 2] 。
```

</details>

<details>
<summary>解题思路</summary>
利用数组有序这个已有性质，将左右指针分别设置在两头，通过比较sum与target的大小向左指针或右指针向中间移动。sum < target, 左指针向右移动，增大sum；sum > target，右指针向左移动，减小sum。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        index1 = 0
        index2 = len(numbers)-1
        while True:
            sum = numbers[index1] + numbers[index2]
            if sum == target:
                return index1+1, index2+1
            elif sum < target:
                index1 += 1
            elif sum > target:
                index2 -= 1
```

</details>

<details>
<summary>相关链接</summary>

:
https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/solutions/4062930/you-xu-shu-zu-liang-shu-zhi-he-by-hong-s-7n03/

三数之和：https://leetcode.cn/problems/3sum/

统计和小于目标的下标对数目：https://leetcode.cn/problems/count-pairs-whose-sum-is-less-than-target/solutions/4063259/tong-ji-he-xiao-yu-mu-biao-de-xia-biao-d-2zl0/

最接近的三数之和：https://leetcode.cn/problems/3sum-closest/solutions/4063276/zui-jie-jin-de-san-shu-zhi-he-by-hong-se-1gs5/

四数之和：https://leetcode.cn/problems/4sum/solutions/4063603/si-shu-zhi-he-by-hong-se-tuo-la-ji-nop6/

有效三角形的个数：https://leetcode.cn/problems/valid-triangle-number/solutions/4063616/si-shu-zhi-he-by-hong-se-tuo-la-ji-kucy/

</details>

---
title: 三数之和
date: 2026-12-02T07:08:19.218Z
updatedAt: 2026-12-09T07:08:34.673Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
题目：三数之和

给你一个整数数组 nums ，判断是否存在三元组 [nums[i], nums[j], nums[k]] 满足 i != j、i != k 且 j != k ，同时还满足 nums[i] + nums[j] + nums[k] == 0 。请你返回所有和为 0 且不重复的三元组。

注意：答案中不可以包含重复的三元组。

<details>
<summary>示例</summary>

```
输入：nums = [-1,0,1,2,-1,-4]
输出：[[-1,-1,2],[-1,0,1]]
解释：
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0 。
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0 。
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0 。
不同的三元组是 [-1,0,1] 和 [-1,-1,2] 。
注意，输出的顺序和三元组的顺序并不重要。
```

</details>

<details>
<summary>解题思路</summary>
先排序，变成有序数组后转化为两数之和类似问题，因为输出顺序不重要，所以设定i < j < k, 将i从0到n-2遍历，j和k则转变为数组内剩余数的两数之和问题（j和k代表左右指针），每一轮i根据sum判断移动左指针j还是右指针k，如果sum==0则将结果加入数组，继续循环。

注意：题目中要求不可以包含重复的三元组所以要加判断，并且答案不唯一，即使sum==0也不可以停止逻辑，同时移动左右指针来继续逻辑判断。

</details>

<details>
<summary>Code</summary>

```
class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        ans = []
        n = len(nums)
        #输出的顺序和三元组的顺序并不重要，所以设定： i < j < k
        for i in range(n-2):
            x = nums[i]
            #答案中不可以包含重复的三元组
            if i > 0 and x == nums[i-1]:
                continue
            #如果x和最小的两个数加起来大于0，则和任意数加起来都大于0,直接跳出循环
            if x + nums[i+1] + nums[i+2] > 0:
                break
            #如果x和最大的两个数加起来小于0，则和任意数加起来都小于0，直接枚举下一个x
            if x + nums[n-1] + nums[n-2] < 0:
                continue
            j = i + 1
            k = n - 1
            while j < k:
                sum = x + nums[j] + nums[k]
                if sum == 0 :
                    ans.append([x, nums[j], nums[k]])
                    j += 1
                    while j < k and nums[j] == nums[j-1]:
                        j += 1
                    k -= 1
                    while j < k and nums[k] == nums[k+1]:
                        k -= 1
                elif sum > 0:
                    k -= 1
                elif sum < 0:
                    j += 1
        return ans
```

</details>

<details>
<summary>相关链接</summary>

题目链接: https://leetcode.cn/problems/3sum/

相关题目：

两数之和：https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/solutions/4062930/you-xu-shu-zu-liang-shu-zhi-he-by-hong-s-7n03/

统计和小于目标的下标对数目：https://leetcode.cn/problems/count-pairs-whose-sum-is-less-than-target/solutions/4063259/tong-ji-he-xiao-yu-mu-biao-de-xia-biao-d-2zl0/

最接近的三数之和：https://leetcode.cn/problems/3sum-closest/solutions/4063276/zui-jie-jin-de-san-shu-zhi-he-by-hong-se-1gs5/

四数之和：https://leetcode.cn/problems/4sum/solutions/4063603/si-shu-zhi-he-by-hong-se-tuo-la-ji-nop6/

有效三角形的个数：https://leetcode.cn/problems/valid-triangle-number/solutions/4063616/si-shu-zhi-he-by-hong-se-tuo-la-ji-kucy/

</details>

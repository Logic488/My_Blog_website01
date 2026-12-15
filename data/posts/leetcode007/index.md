---
title: 无重复字符的最长子串
date: 2026-12-15T13:47:49.595Z
updatedAt: 2026-12-15T13:47:49.595Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给定一个字符串 s ，请你找出其中不含有重复字符的 最长 子串 的长度。

<details>
<summary>示例</summary>

```
输入: s = "abcabcbb"
输出: 3 
解释: 因为无重复字符的最长子串是 "abc"，所以其长度为 3。注意 "bca" 和 "cab" 也是正确答案。
```

</details>

<details>
<summary>解题思路</summary>
用左右指针滑动窗口的思路解题。已知我们已有的字符串是没有重复的，所以每次只需要判断新加入的字符是否重复。判断新字符和已有字符串是否重复的方法为：哈希表记录已有字符串中每个字符的出现次数，>1则说明重复了，重复则右移左指针。不断循环并更新记录符合要求的最长子串长度。
</details>

<details>
<summary>Code</summary>

```
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        ans = 0
        cnt = Counter() # hash map,用于记录当前字符串每个字符的出现次数
        left = 0
        for right, x in enumerate(s):
            cnt[x] += 1
            while cnt[x] > 1:
                cnt[s[left]] -= 1
                left += 1
            ans = max(ans, right - left + 1)
        return ans
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/longest-substring-without-repeating-characters/solutions/4066927/wu-zhong-fu-zi-fu-de-zui-chang-zi-chuan-1w4ne/

</details>

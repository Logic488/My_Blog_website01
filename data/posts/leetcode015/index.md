---
title: 链表的中间节点
date: 2026-12-31T13:07:51.849Z
updatedAt: 2026-12-31T13:07:51.849Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给你单链表的头结点 head ，请你找出并返回链表的中间结点。

如果有两个中间结点，则返回第二个中间结点。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：head = [1,2,3,4,5,6]
输出：[4,5,6]
解释：该链表有两个中间结点，值分别为 3 和 4 ，返回第二个结点。
```

</details>

<details>
<summary>解题思路</summary>
使用快慢指针的思路。快慢指针同时从头节点head出发，慢指针每次走一步，快指针每次走两步，当快指针到达链表最后一个节点位置（链表元素个数为单数）或当快指针到达空，即链表最后一个节点位置的下一个位置时（链表元素个数为双数），此时慢指针所在位置就是中间节点的位置。

</details>

<details>
<summary>Code</summary>

```
# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    def middleNode(self, head: ListNode | None) -> ListNode | None:
        slow = head # 初始化快慢指针
        fast = head
        while fast and fast.next:
            slow = slow.next # 慢指针每次走一步
            fast = fast.next.next # 快指针每次走两步
        return slow #此时慢指针所指就是中间节点


```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/middle-of-the-linked-list/solutions/4070991/lian-biao-de-zhong-jian-jie-dian-by-hong-hvlp/

</details>

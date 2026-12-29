---
title: 反转链表
date: 2026-12-29T14:17:56.545Z
updatedAt: 2026-12-29T14:17:56.545Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给你单链表的头节点 head ，请你反转链表，并返回反转后的链表。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：head = [1,2,3,4,5]
输出：[5,4,3,2,1]
```

</details>

<details>
<summary>解题思路</summary>
pre指向当前节点的前缀节点，nxt指向当前节点的后缀节点。从头节点作为当前节点cur开始，按照“先改变cur指针方向为指向pre，然后依次把pre和cur指针向后移动”的逻辑顺序循环。最后返回反转后链表的新头节点pre，顺着next一路走就能拿到整个链表。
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
    def reverseList(self, head: ListNode | None) -> ListNode | None:
        pre = None #设置前缀指针
        cur = head # 从头节点开始
        while cur:
            nxt = cur.next # 设置后缀指针
            cur.next = pre #将cur的指针指向前缀，调转方向
            pre = cur #分别向右移动pre和cur
            cur = nxt
        return pre # 返回反转后的链表头节点,即返回反转后的链表
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/reverse-linked-list/solutions/4070549/fan-zhuan-lian-biao-by-hong-se-tuo-la-ji-6bgj/

</details>

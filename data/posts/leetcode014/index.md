---
title: K一个组翻转链表
date: 2026-12-30T13:38:42.139Z
updatedAt: 2026-12-30T13:38:42.139Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给你链表的头节点 head ，每 k 个节点一组进行翻转，请你返回修改后的链表。

k 是一个正整数，它的值小于或等于链表的长度。如果节点总数不是 k 的整数倍，那么请将最后剩余的节点保持原有顺序。

你不能只是单纯的改变节点内部的值，而是需要实际进行节点交换。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：head = [1,2,3,4,5], k = 2
输出：[2,1,4,3,5]
```

</details>

<details>
<summary>解题思路</summary>
首先，进行反转之前，我们需要知道当前链表剩余元素个数是否满足大于等于k，符合条件才进行翻转，否则保持顺序，因此需要先获取链表的长度，每次反转前先判断并更新剩余链表长度。

具体的反转思路和反转链表2一致，反转完成后，pre指向当前反转区间最后一个元素所在位置，也就是已反转链表的第一个元素，cur指向反转区间的后一个元素。此时需要将反转区间外的元素和反转区间进行重新组装：已反转链表的最后一个元素p0.next指向反转区间的后一个元素cur，反转区间的前一个元素p0指向已反转链表的新头节点pre。同样设置哨兵节点作为整个链表的头节点。

把p0更新成下一段要反转的链表区间的上一个节点。以此循环，最后返回dummy.next.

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
    def reverseKGroup(self, head: ListNode | None, k: int) -> ListNode | None:
        # 求出链表长度
        n = 0
        cur = head
        while cur:
            n += 1
            cur = cur.next
      
        dummy = ListNode(next = head) #设置哨兵节点
        p0 = dummy # 设置p0为left（反转区间）的前一个节点，用于连接反转后的链表的头节点

        while n >= k: # 判断剩余节点个数是否大于等于k
            n = n - k
            pre = None # 设置前缀节点
            cur = p0.next # 设置当前节点
            for _ in range(k):
                nxt = cur.next # 设置后缀节点
                cur.next = pre
                pre = cur
                cur = nxt
      
            nxt = p0.next
            p0.next.next = cur #边界外的两个节点分别连接反转链表的两头
            p0.next = pre
            p0 = nxt
        return dummy.next
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/reverse-nodes-in-k-group/solutions/4070790/kyi-ge-zu-fan-zhuan-lian-biao-by-hong-se-22wn/

</details>

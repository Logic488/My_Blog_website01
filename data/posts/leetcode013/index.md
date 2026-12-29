---
title: 反转链表2
date: 2026-12-29T14:18:09.024Z
updatedAt: 2026-12-29T14:18:09.024Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给你单链表的头指针 head 和两个整数 left 和 right ，其中 left <= right 。请你反转从位置 left 到位置 right 的链表节点，返回 反转后的链表 。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：head = [1,2,3,4,5], left = 2, right = 4
输出：[1,4,3,2,5]
```

</details>

<details>
<summary>解题思路</summary>
left和right以及围起来的部分为反转区间，设置反转区间的前一个元素为p0。反转链表的逻辑依旧为pre, cur, nxt指针执行逻辑（“先改变cur指针方向为指向pre，然后依次把pre和cur指针向后移动”的逻辑顺序循环）。

当反转完成时，pre指向right所在位置，也就是已反转链表的第一个元素，cur指向反转区间的后一个元素。此时需要将反转区间外的元素和反转区间进行重新组装：已反转链表的最后一个元素p0.next指向反转区间的后一个元素cur，反转区间的前一个元素p0指向已反转链表的新头节点pre。

需要注意：如果left为1，此时就没有p0，因此需要自己设一个哨兵节点，作为整个链表的头节点，最终返回的时候返回dummy.next就可以返回整个链表真正的头节点了。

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
    def reverseBetween(self, head: ListNode | None, left: int, right: int) -> ListNode | None:
        dummy = ListNode(next = head) #设置哨兵节点
        p0 = dummy # 设置p0为left（反转区间）的前一个节点，用于连接反转后的链表的头节点
        for _ in range(left - 1):
            p0 = p0.next

        pre = None # 设置前缀节点
        cur = p0.next # 设置当前节点
        for _ in range(right - left + 1):
            nxt = cur.next # 设置后缀节点
            cur.next = pre
            pre = cur
            cur = nxt
      
        p0.next.next = cur #边界外的两个节点分别连接反转链表的两头
        p0.next = pre
        return dummy.next
```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/reverse-linked-list-ii/solutions/4070557/fan-zhuan-lian-biao-2-by-hong-se-tuo-la-avfaw/

</details>

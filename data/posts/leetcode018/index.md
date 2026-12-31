---
title: 重排链表
date: 2026-12-31T13:11:00.930Z
updatedAt: 2026-12-31T13:11:00.930Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给定一个单链表 L 的头节点 head ，单链表 L 表示为：

L0 → L1 → … → Ln - 1 → Ln
请将其重新排列后变为：

L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …
不能只是单纯的改变节点内部的值，而是需要实际的进行节点交换。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：head = [1,2,3,4,5]
输出：[1,5,2,4,3]
```

</details>

<details>
<summary>解题思路</summary>
应用找中间节点和反转链表的套路，对从中间节点到链表最后一个节点为区间的链表进行反转，设置头节点为head，最后一个节点为head2，反转结束后，head连接到head2，head2连接到中间节点区间（除开head和head2的中间的所有节点）的第一个节点，此时才完成第一轮反转。随后将head和head2分别向内移动一个位置（需要提前用其他指针做存档备份，然后替换），继续反转并重新连接。总体思路就是head和head1从两边向中间逐渐执行以上逻辑。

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
    # 链表的中间结点
    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        return slow

    # 反转链表
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        pre, cur = None, head
        while cur:
            nxt = cur.next
            cur.next = pre
            pre = cur
            cur = nxt
        return pre

    def reorderList(self, head: Optional[ListNode]) -> None:
        mid = self.middleNode(head)
        head2 = self.reverseList(mid)
        while head2.next:
            nxt = head.next
            nxt2 = head2.next
            head.next = head2
            head2.next = nxt
            head = nxt
            head2 = nxt2

```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/reorder-list/solutions/4071017/zhong-pai-lian-biao-by-hong-se-tuo-la-ji-43lu/

</details>

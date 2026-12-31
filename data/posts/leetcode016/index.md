---
title: 环形链表
date: 2026-12-31T13:08:07.246Z
updatedAt: 2026-12-31T13:08:07.246Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给你一个链表的头节点 head ，判断链表中是否有环。

如果链表中有某个节点，可以通过连续跟踪 next 指针再次到达，则链表中存在环。 为了表示给定链表中的环，评测系统内部使用整数 pos 来表示链表尾连接到链表中的位置（索引从 0 开始）。注意：pos 不作为参数进行传递 。仅仅是为了标识链表的实际情况。

如果链表中存在环 ，则返回 true 。 否则，返回 false 。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：head = [3,2,0,-4], pos = 1
输出：true
解释：链表中有一个环，其尾部连接到第二个节点。
```

</details>

<details>
<summary>解题思路</summary>
使用快慢指针的思想，快指针每次走两步，慢指针每次走一步，相当于每次快指针比慢指针多走一步。如果链表中存在环，那么快指针一定会追上慢指针并相遇。

</details>

<details>
<summary>Code</summary>

```
# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, x):
#         self.val = x
#         self.next = None

class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = head # 初始化快慢指针
        fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast: # 如果慢指针和快指针相遇，说明有环
                return True
        return False

```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/linked-list-cycle/solutions/4070996/huan-xing-lian-biao-by-hong-se-tuo-la-ji-zcm8/

</details>

---
title: 环形链表2
date: 2026-12-31T13:08:19.554Z
updatedAt: 2026-12-31T13:08:19.554Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---
给定一个链表的头节点  head ，返回链表开始入环的第一个节点。 如果链表无环，则返回 null。

如果链表中有某个节点，可以通过连续跟踪 next 指针再次到达，则链表中存在环。 为了表示给定链表中的环，评测系统内部使用整数 pos 来表示链表尾连接到链表中的位置（索引从 0 开始）。如果 pos 是 -1，则在该链表中没有环。注意：pos 不作为参数进行传递，仅仅是为了标识链表的实际情况。

不允许修改 链表。

<details>
<summary>示例</summary>

![image.png](image.png)

```
输入：head = [3,2,0,-4], pos = 1
输出：返回索引为 1 的链表节点
解释：链表中有一个环，其尾部连接到第二个节点。
```

</details>

<details>
<summary>解题思路</summary>
使用快慢指针的思路，快指针每次走两步，慢指针每次走一步，快指针每次比慢指针多走一步。如果链表有环，那么快慢指针一定会在环中的某一点相遇。

如何找到进入环入口呢？设头节点到入口的距离为a，入口到快慢指针相遇点的距离为b，相遇点到入口的距离为c，我们可以得到快慢指针相遇时，慢指针所走路程为a+b，快指针所走路程为a+c+k(b+c)，快指针的速度是慢指针的两倍，最终可以得到等式a-c=(k-1)(b+c)。可以转换得到a=(k-1)(b+c)+c，（b+c）是绕环走一周的距离，c是从相遇点到入口处的距离，也就是说，从快慢指针相遇这一时刻开始，head指针从头节点开始每次走一步经过a的距离走到入口处时，慢指针一定也会在入口处与head指针相遇，那么head指针与慢指针的相遇点就是我们需要求的环的入口。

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
    def detectCycle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = head # 初始化快慢指针
        fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if fast == slow:
                while slow != head: #快慢指针相遇
                    slow = slow.next
                    head = head.next
                return slow
        return None

```

</details>

<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/linked-list-cycle-ii/solutions/4071002/huan-xing-lian-biao-by-hong-se-tuo-la-ji-ntis/

</details>

---
title: 二叉树的最大深度
date: 2027-01-02T13:12:59.484Z
updatedAt: 2027-01-02T13:12:59.484Z
tags: 学习, 算法
author: $site$
aiGenerated: false
status: published
font: sans
lang: zh-CN
---

给定一个二叉树 root ，返回其最大深度。

二叉树的 最大深度 是指从根节点到最远叶子节点的最长路径上的节点数。

<details>
<summary>示例</summary>

![image.png](image.png)


```
输入：root = [3,9,20,null,null,15,7]
输出：3
```

</details>

<details>
<summary>解题思路一</summary>
用递归的思想，从下往上传递二叉树每个节点的深度信息。

</details>

<details>
<summary>Code1</summary>

```
# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def maxDepth(self, root: TreeNode | None) -> int:
        if root == None: # 如果这一层没有节点（根节点为空）
            return 0 # 直接返回0，即从这一层开始计数（从0开始）
        l_depth = self.maxDepth(root.left) # 左子树递归
        r_depth = self.maxDepth(root.right) # 右子树递归
        return max(l_depth, r_depth) + 1

```

</details>

<details>
<summary>解题思路二</summary>
用递归的思想，从上往下传递二叉树每个节点的深度信息。

</details>

<details>
<summary>Code2</summary>

```
# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def maxDepth(self, root: TreeNode | None) -> int:
        ans = 0 # 初始化深度计数器
        def dfs(root: TreeNode | None, depth: int) -> None:
            if root is None: # 如果这一层没有节点了，说明上一层就返回
                return
            nonlocal ans
            depth += 1 # 每循环一次，深度+1
            ans = max(ans, depth)
            dfs(root.left, depth) # 递归左子树
            dfs(root.right, depth) # 递归右子树

        dfs(root, 0) # 从二叉树根节点开始递归
        return ans

```

</details>


<details>
<summary>相关链接</summary>

https://leetcode.cn/problems/reorder-list/solutions/4071017/zhong-pai-lian-biao-by-hong-se-tuo-la-ji-43lu/

</details>

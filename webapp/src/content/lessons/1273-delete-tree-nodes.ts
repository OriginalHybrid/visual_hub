import type { Lesson } from "../../lib/types";

export const deleteTreeNodes: Lesson = {
  question: 1273,
  statement:
    "A tree has `nodes` nodes numbered 0..n-1, described by `parent` (-1 for the root) and a `value` per node. Delete every node whose **subtree sum is 0** (0 counts as neither positive nor negative), then return how many nodes remain. The root's count is always reported.",
  example: {
    input: "nodes = 7, parent = [-1,0,0,1,2,2,2], value = [1,-2,4,0,-2,-1,-1]",
    output: "2",
    explanation: "Node 3 sums to 0 and is deleted; node 2's subtree sums to 4−2−1−1 = 0, so it is deleted too. Nodes 0 and 1 survive.",
  },
  tags: ["Tree", "DFS"],
  approaches: [
    {
      id: "postorder-dfs",
      name: "Post-order DFS",
      tagline: "Return (subtree sum, surviving count) from each child before deciding.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "children = invert parent",
        "dfs(x):",
        "    total, count = value[x], 1",
        "    for y in children[x]:",
        "        t, c = dfs(y)",
        "        total += t; count += c if t else 0",
        "    return total, count if total else 0",
        "answer = dfs(root).count",
      ],
      code: `def delete_tree_nodes(nodes, parent, value):
    children = [[] for _ in range(nodes)]
    for i, p in enumerate(parent):
        if i:
            children[p].append(i)

    def dfs(x):
        total, count = value[x], 1
        for y in children[x]:
            t, c = dfs(y)
            total += t
            count += c if t else 0
        return total, count if total else 0

    return dfs(0)[1]`,
      steps: [
        {
          title: "Build the children lists",
          body:
            "`parent` only points upward, so invert it first: `children[0] = [1, 2]`, `children[1] = [3]`, `children[2] = [4, 5, 6]`.\n\nThese are the real edges - read them carefully before tracing.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "children", entries: [{ key: "0", value: "1, 2" }, { key: "1", value: "3" }, { key: "2", value: "4, 5, 6" }] },
            { kind: "array", label: "value", values: [1, -2, 4, 0, -2, -1, -1] },
          ],
        },
        {
          title: "Leaves: 3 → (0,0), 4 → (−2,1), 5 → (−1,1), 6 → (−1,1)",
          body:
            "A leaf's subtree is just itself. Node 3 has value 0, so its sum is 0 and the returned count is 0 - it is deleted.\n\nThe others have non-zero sums, so they return count 1 (themselves).",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "leaves", values: ["3: (0,0)", "4: (−2,1)", "5: (−1,1)", "6: (−1,1)"], states: { 0: "out", 1: "active", 2: "active", 3: "active" } },
          ],
        },
        {
          title: "Node 2: 4 − 2 − 1 − 1 = 0 → deleted",
          body:
            "Children 4, 5, 6 return sums −2, −1, −1, all non-zero, so their counts (3) are added: `count = 1 + 3 = 4`. But the total is `0`.\n\nBecause `total` is 0, the function returns count **0** - the whole subtree of node 2 disappears.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "4 + (-2) + (-1) + (-1)", op: "=", right: "", result: "0", verdict: "too-small", verdictText: "subtree sum 0 → deleted" },
            { kind: "hash", label: "node 2", entries: [{ key: "total", value: "0", state: "muted" }, { key: "count returned", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Node 1: −2 + 0 = −2 → survives",
          body:
            "Child 3 returned (0,0), so nothing is added: `total = −2`, `count = 1`. Node 1 stays (only sum 0 is deleted).",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "-2 + 0", op: "=", right: "", result: "-2", verdictText: "non-zero → kept" },
            { kind: "hash", label: "node 1", entries: [{ key: "total", value: "−2" }, { key: "count", value: "1" }] },
          ],
        },
        {
          title: "Root: 1 + (−2) + 0 = −1 → answer 2",
          body:
            "The root adds its own 1, node 1's count 1, and node 2's count 0: `1 + 1 + 0 = 2`.\n\nThe surviving nodes are 0 and 1.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1 + (-2) + 0", op: "=", right: "", result: "-1", verdictText: "root sum (root always reported)" },
            { kind: "answer", label: "return count", value: "2" },
          ],
        },
      ],
    },
    {
      id: "bottom-up",
      name: "Bottom-up accumulate",
      tagline: "parent[i] < i, so iterate backwards and fold each node into its parent.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = [1] * nodes",
        "for i from nodes-1 down to 1:",
        "    value[parent[i]] += value[i]",
        "    result[parent[i]] += result[i] if value[i] else 0",
        "return result[0]",
      ],
      code: `def delete_tree_nodes(nodes, parent, value):
    result = [1] * nodes
    for i in reversed(range(1, nodes)):
        value[parent[i]] += value[i]
        result[parent[i]] += result[i] if value[i] else 0
    return result[0]`,
      steps: [
        {
          title: "Why backwards works",
          body:
            "Every child has a larger index than its parent (`parent[i] < i`). Walking i from n−1 down to 1 means each node's subtree sum is complete before it is folded into its parent - an iterative post-order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "parent", values: [-1, 0, 0, 1, 2, 2, 2] },
            { kind: "array", label: "value", values: [1, -2, 4, 0, -2, -1, -1] },
            { kind: "vars", items: [{ name: "order", value: "6, 5, 4, 3, 2, 1", state: "active" }] },
          ],
        },
        {
          title: "i = 6, 5, 4: fold into 2",
          body:
            "`value[2] += −1` → 3, then `+= −1` → 2, then `+= −2` → 0. Since each child sum was non-zero, `result[2]` also gains 1 each time: `1 + 3 = 4`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "4 + (-1) + (-1) + (-2)", op: "=", right: "", result: "0", verdictText: "value[2] → 0" },
            { kind: "hash", label: "node 2", entries: [{ key: "value", value: "0", state: "muted" }, { key: "result", value: "4" }] },
          ],
        },
        {
          title: "i = 3: fold into 1",
          body: "`value[3] = 0` → `value[1] += 0` stays −2, and the count is **not** added because the sum is 0.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "-2 + 0", op: "=", right: "", result: "-2", verdictText: "value[1]" },
            { kind: "vars", items: [{ name: "result[1]", value: "1" }] },
          ],
        },
        {
          title: "i = 2: fold into root",
          body: "`value[2]` is 0 → `value[0] += 0`, count not added. `result[0]` stays 1 from this child.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "value[0]", value: "1", state: "active" }, { name: "result[0]", value: "1" }] },
          ],
        },
        {
          title: "i = 1: root gets (−2, 1) → answer 2",
          body:
            "`value[0] += −2` → −1 and, since −2 is non-zero, `result[0] += result[1] = 1` → 2.\n\nSame answer as the recursive version, without recursion.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1 − 2", op: "=", right: "", result: "-1", verdictText: "root value" },
            { kind: "array", label: "result", values: [2, 1, 4, 0, 1, 1, 1], states: { 0: "found" } },
            { kind: "answer", label: "return result[0]", value: "2" },
          ],
        },
      ],
    },
  ],
};

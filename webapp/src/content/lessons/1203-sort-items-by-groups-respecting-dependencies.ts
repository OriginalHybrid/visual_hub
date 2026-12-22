import type { Lesson } from "../../lib/types";

export const sortItemsByGroups: Lesson = {
  question: 1203,
  statement:
    "There are `n` items and `m` groups. `group[i]` is the group of item `i` (`-1` means item `i` belongs to no group) and `beforeItems[i]` lists items that must come before item `i`. Return one ordering of the items where every dependency holds **and** items of the same group are consecutive, or `[]` if none exists.",
  example: {
    input:
      "n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]",
    output: "[6, 3, 4, 1, 5, 2, 0, 7]",
    explanation:
      "Group 0 {3,4,6} and group 1 {2,5} each stay in one block. 6 precedes 1, 3 and 4; 3 precedes 4; 5 precedes 2. Any valid ordering is accepted.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"],
  approaches: [
    {
      id: "all-permutations",
      name: "Try every permutation",
      tagline: "The literal definition: generate all orders, keep the first one that satisfies every dependency and keeps each group in one block.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "for order in permutations(range(n)):",
        "    pos = position of every item in order",
        "    if some beforeItems[j] sits after i: continue",
        "    blocks = positions of each group's items",
        "    if every block is contiguous:",
        "        return list(order)",
        "return []",
      ],
      code: `from itertools import permutations
from collections import defaultdict

def sort_items(n, m, group, before_items):
    for order in permutations(range(n)):
        pos = {item: k for k, item in enumerate(order)}
        if any(pos[j] > pos[i]
               for i in range(n) for j in before_items[i]):
            continue
        blocks = defaultdict(list)
        for k, item in enumerate(order):
            if group[item] != -1:
                blocks[group[item]].append(k)
        if all(b[-1] - b[0] + 1 == len(b) for b in blocks.values()):
            return list(order)
    return []`,
      steps: [
        {
          title: "The two rules an order must satisfy",
          body:
            "A valid order has to satisfy two independent constraints: every `j` in `beforeItems[i]` must appear **before** `i`, and all items sharing a group must occupy **consecutive** positions.\n\nWith `n = 8` there are 8! = 40320 possible orders - the brute force simply tries them lexicographically and returns the first that passes both checks.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "group", values: [-1, -1, 1, 0, 0, 1, 0, -1], indexLabels: [0, 1, 2, 3, 4, 5, 6, 7], caption: "index = item · -1 = no group" },
            {
              kind: "hash",
              label: "beforeItems (non-empty)",
              entries: [
                { key: "1", value: "after 6" },
                { key: "2", value: "after 5" },
                { key: "3", value: "after 6" },
                { key: "4", value: "after 3, 6" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "8" }, { name: "m", value: "2" }] },
          ],
        },
        {
          title: "First order [0,1,2,3,4,5,6,7]: a dependency fails",
          body:
            "The very first permutation is the identity order, so `pos[item] = item`. Check each dependency `pos[j] > pos[i]`: for `i = 1, j = 6` we get `pos[6] = 6 > pos[1] = 1` → true.\n\nItem 1 appears before its prerequisite 6, so this order is rejected at once - `continue` jumps to the next permutation.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 1: "active", 6: "compare" },
              connectors: [{ from: 6, to: 1, label: "6 must come first", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "pos[6] > pos[1]",
              left: "6",
              op: ">",
              right: "1",
              result: "true",
              verdict: "too-big",
              verdictText: "dependency violated → skip",
            },
          ],
        },
        {
          title: "Next candidate: dependencies pass, group 0 is split",
          body:
            "Many permutations later, `[0, 5, 2, 6, 1, 3, 4, 7]` satisfies every dependency - 6 sits at position 3, before 1, 3 and 4; 5 at 1, before 2.\n\nThe block check then fails: group 0 sits at positions `[3, 5, 6]`, a span of `6 − 3 + 1 = 4` cells for only 3 items. They are not consecutive, so this order is rejected too.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 5, 2, 6, 1, 3, 4, 7],
              indexLabels: [-1, 1, 1, 0, -1, 0, 0, -1],
              states: { 3: "active", 5: "active", 6: "active" },
              caption: "label = group of the item · group 0 is highlighted",
            },
            {
              kind: "hash",
              label: "dependency check",
              entries: [
                { key: "1 ← 6", value: "ok", state: "found" },
                { key: "2 ← 5", value: "ok", state: "found" },
                { key: "3 ← 6", value: "ok", state: "found" },
                { key: "4 ← 3, 6", value: "ok", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "span of group 0",
              left: "6 − 3 + 1",
              op: ">",
              right: "3",
              result: "true",
              verdict: "too-big",
              verdictText: "span 4 > 3 items → block split",
            },
          ],
        },
        {
          title: "First fully valid order: [0,5,2,6,3,4,1,7]",
          body:
            "The search continues and reaches `[0, 5, 2, 6, 3, 4, 1, 7]`: every dependency holds, group 0 occupies positions `[3, 4, 5]` (span `5 − 3 + 1 = 3` = 3 items) and group 1 occupies `[1, 2]` (span 2 = 2 items).\n\nBoth checks pass, so this order is returned. LeetCode accepts **any** valid order - the example shows a different one, `[6, 3, 4, 1, 5, 2, 0, 7]`, found by the next approach.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 5, 2, 6, 3, 4, 1, 7],
              indexLabels: [-1, 1, 1, 0, 0, 0, -1, -1],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "group 0 = positions 3-5 · group 1 = positions 1-2",
            },
            {
              kind: "calc",
              label: "span of group 0",
              left: "5 − 3 + 1",
              op: "=",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "3 items, contiguous",
            },
            {
              kind: "calc",
              label: "span of group 1",
              left: "2 − 1 + 1",
              op: "=",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "2 items, contiguous",
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 5, 2, 6, 3, 4, 1, 7]",
              sub: "valid - the judge also accepts the example's [6,3,4,1,5,2,0,7]",
            },
          ],
        },
      ],
    },
    {
      id: "two-level-topo",
      name: "Two-level topological sort",
      tagline: "One topological sort orders the groups, a second orders the items inside each group - and both must finish without a cycle.",
      time: "O(n + m + e)",
      space: "O(n + m + e)",
      pseudocode: [
        "for i in range(n): if group[i] == -1: group[i], m = m, m + 1",
        "g_adj, g_in = defaultdict(set), [0] * m",
        "i_adj, i_in = defaultdict(list), [0] * n",
        "for i in range(n), for j in beforeItems[i]:",
        "    if group[i] == group[j]: i_adj[j].append(i); i_in[i] += 1",
        "    else: g_adj[group[j]].add(group[i]); g_in[group[i]] += 1",
        "def kahn(nodes, adj, indeg):",
        "    q = deque(x for x in nodes if indeg[x] == 0)",
        "    while q:",
        "        x = q.popleft(); order.append(x)",
        "        for y in adj[x]:",
        "            indeg[y] -= 1",
        "            if indeg[y] == 0: q.appendleft(y)",
        "    return order if len(order) == len(nodes) else None",
        "groups = kahn(range(m), g_adj, g_in)",
        "if groups is None: return []",
        "result = []",
        "for g in groups:",
        "    items = kahn([i for i in range(n) if group[i] == g], i_adj, i_in)",
        "    if items is None: return []",
        "    result += items",
        "return result",
      ],
      code: `from collections import defaultdict, deque

def sort_items(n, m, group, before_items):
    for i in range(n):
        if group[i] == -1:
            group[i], m = m, m + 1
    g_adj, g_in = defaultdict(set), [0] * m
    i_adj, i_in = defaultdict(list), [0] * n
    for i in range(n):
        for j in before_items[i]:
            if group[i] == group[j]:
                i_adj[j].append(i)
                i_in[i] += 1
            elif group[i] not in g_adj[group[j]]:
                g_adj[group[j]].add(group[i])
                g_in[group[i]] += 1

    def kahn(nodes, adj, indeg):
        q = deque(x for x in nodes if indeg[x] == 0)
        order = []
        while q:
            x = q.popleft()
            order.append(x)
            for y in adj[x]:
                indeg[y] -= 1
                if indeg[y] == 0:
                    q.appendleft(y)
        return order if len(order) == len(nodes) else None

    groups = kahn(range(m), g_adj, g_in)
    if groups is None:
        return []
    result = []
    for g in groups:
        items = kahn([i for i in range(n) if group[i] == g], i_adj, i_in)
        if items is None:
            return []
        result += items
    return result`,
      steps: [
        {
          title: "Ungrouped items get their own group",
          body:
            "Items 0, 1 and 7 have `group = -1`: they belong to no group, so nothing forces them to sit together. Give each a private group id so one code path handles everybody.\n\nCount first: 3 ungrouped items → item 0 → 2, item 1 → 3, item 7 → 4, and `m` grows `2 + 3 = 5`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "group (given)",
              values: [-1, -1, 1, 0, 0, 1, 0, -1],
              states: { 0: "active", 1: "active", 7: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "calc", label: "new group count", left: "m", op: "+", right: "3", result: "5" },
            {
              kind: "array",
              label: "group (after)",
              values: [2, 3, 1, 0, 0, 1, 0, 4],
              states: { 0: "found", 1: "found", 7: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
          ],
        },
        {
          title: "Cross-group dependency: group 0 → group 3",
          body:
            "Visit every dependency `j → i`. Compare the groups **first**. For `i = 1, j = 6`: `group[1] = 3` but `group[6] = 0`.\n\nDifferent groups, so the whole of group 0 must finish before group 3 starts: add group edge `0 → 3` and raise `g_in[3]` from 0 to 1.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [2, 3, 1, 0, 0, 1, 0, 4],
              states: { 1: "active", 6: "compare" },
              connectors: [{ from: 6, to: 1, label: "6 before 1", tone: "amber" }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "hash", label: "g_adj", entries: [{ key: "0", value: "→ 3", state: "new" }] },
            { kind: "calc", label: "g_in[3]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Same-group dependency stays local: 5 → 2",
          body:
            "Next dependency: `i = 2, j = 5`. Now `group[2] = group[5] = 1` - same group.\n\nSo this edge never leaves group 1: add the item edge `5 → 2` and bump `i_in[2]` 0 → 1. Group 1 only needs its own items ordered internally.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [2, 3, 1, 0, 0, 1, 0, 4],
              states: { 2: "active", 5: "compare" },
              connectors: [{ from: 5, to: 2, label: "5 before 2", tone: "amber" }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "hash", label: "i_adj", entries: [{ key: "5", value: "→ 2", state: "new" }] },
            { kind: "calc", label: "i_in[2]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Three more local edges inside group 0",
          body:
            "The remaining dependencies all live in group 0: `i = 3, j = 6` adds `6 → 3`; `i = 4, j = 3` adds `3 → 4`; `i = 4, j = 6` adds `6 → 4`.\n\nIndegrees add up accordingly: `i_in[3] = 1`, `i_in[4] = 2` (two predecessors), everything else 0.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "i_adj",
              entries: [
                { key: "5", value: "→ 2", state: "muted" },
                { key: "6", value: "→ 3, 4", state: "new" },
                { key: "3", value: "→ 4", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "i_in",
              values: [0, 0, 1, 1, 2, 0, 0, 0],
              states: { 2: "found", 3: "active", 4: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "index = item",
            },
          ],
        },
        {
          title: "Read group indegrees before enqueueing",
          body:
            "`g_in = [0, 0, 0, 1, 0]`. Groups 0, 1, 2 and 4 have no group prerequisites; group 3 still waits on group 0.\n\nSeed the queue with the zeros: `[0, 1, 2, 4]`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "g_in",
              entries: [
                { key: "0", value: "0 → ready", state: "found" },
                { key: "1", value: "0 → ready", state: "found" },
                { key: "2", value: "0 → ready", state: "found" },
                { key: "3", value: "1 → blocked", state: "muted" },
                { key: "4", value: "0 → ready", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "0" }, { name: "1" }, { name: "2" }, { name: "4" }],
            },
          ],
        },
        {
          title: "Pop group 0 → group 3 drops to 0",
          body:
            "Take 0 out of the queue: `group_order = [0]`. Its only outgoing group edge is `0 → 3`, so decrement `g_in[3]`: `1 − 1 = 0`.\n\nZero means group 3 is unblocked. A freshly unblocked group goes to the **front** of the queue (a depth-first tie-break - any ready order is valid): `[3, 1, 2, 4]`.",
          pseudoLine: 13,
          codeLine: 27,
          visual: [
            { kind: "array", label: "group_order", values: [0], states: { 0: "found" } },
            {
              kind: "calc",
              label: "g_in[3]",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "group 3 is ready",
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "3", args: "just unblocked" }, { name: "1" }, { name: "2" }, { name: "4" }],
            },
          ],
        },
        {
          title: "Inside group 0: local indegrees",
          body:
            "Group 0 must come out as one block, so its items are topologically sorted on their own: nodes `[3, 4, 6]` with `i_in[3] = 1`, `i_in[4] = 2`, `i_in[6] = 0`.\n\nOnly item 6 has nothing before it - the local queue is `[6]`.",
          pseudoLine: 19,
          codeLine: 35,
          visual: [
            {
              kind: "hash",
              label: "i_in inside group 0",
              entries: [
                { key: "3", value: "1 → blocked", state: "muted" },
                { key: "4", value: "2 → blocked", state: "muted" },
                { key: "6", value: "0 → ready", state: "found" },
              ],
            },
            { kind: "frames", label: "local queue", frames: [{ name: "6", args: "ready" }] },
          ],
        },
        {
          title: "Pop 6: 3 hits 0, 4 drops to 1",
          body:
            "Pop item 6 → local order `[6]`. Its neighbours: `i_in[3]`: `1 − 1 = 0` → enqueue 3. `i_in[4]`: `2 − 1 = 1` → still blocked, 4 needs two items and only 6 is done.",
          pseudoLine: 12,
          codeLine: 25,
          visual: [
            {
              kind: "calc",
              label: "neighbour 3",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "ready",
            },
            {
              kind: "calc",
              label: "neighbour 4",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "too-big",
              verdictText: "still needs 3",
            },
            { kind: "array", label: "local order", values: [6], states: { 0: "found" } },
            { kind: "frames", label: "local queue", frames: [{ name: "3" }] },
          ],
        },
        {
          title: "Pop 3: 4 hits 0",
          body:
            "Pop 3 → `[6, 3]`. Now `i_in[4]`: `1 − 1 = 0` → enqueue 4. Its count reached zero, so 4 can be popped right away.",
          pseudoLine: 13,
          codeLine: 27,
          visual: [
            { kind: "calc", label: "neighbour 4", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "ready" },
            { kind: "array", label: "local order", values: [6, 3], states: { 0: "found", 1: "found" } },
            { kind: "frames", label: "local queue", frames: [{ name: "4" }] },
          ],
        },
        {
          title: "Group 0 done: [6, 3, 4] joins result",
          body:
            "The local queue pops 4 last → `local = [6, 3, 4]`, and the block is appended: `result = [6, 3, 4]`.\n\nThe outer loop moves on. Group 3 has one item → `[1]`. Group 1 has items 2 and 5 with `i_in[5] = 0`, `i_in[2] = 1` → `[5, 2]`.",
          pseudoLine: 21,
          codeLine: 38,
          visual: [
            { kind: "array", label: "local order", values: [6, 3, 4], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "result", values: [6, 3, 4], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "next blocks",
              entries: [
                { key: "group 3", value: "[1]" },
                { key: "group 1", value: "[5, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Groups 2 and 4 finish the order",
          body:
            "Group 2 holds item 0 and group 4 holds item 7, each a block of one: `[0]` and `[7]`.\n\nConcatenate every block in group order `[0, 3, 1, 2, 4]`: `[6, 3, 4] + [1] + [5, 2] + [0] + [7]`.",
          pseudoLine: 21,
          codeLine: 38,
          visual: [
            {
              kind: "array",
              label: "group_order",
              values: [0, 3, 1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "result",
              values: [6, 3, 4, 1, 5, 2, 0, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "Return [6, 3, 4, 1, 5, 2, 0, 7]",
          body:
            "Both topological sorts consumed every node, so the answer is a full ordering. Every group is one contiguous block and every dependency points forward.\n\nIf a group or an item had never reached indegree 0, `kahn` would return `None` and the answer would be `[]` - that is the cycle check.",
          pseudoLine: 22,
          codeLine: 39,
          note: {
            kind: "tip",
            title: "Why two levels are enough",
            text: "Items of a group must be consecutive, so each group is a block. Ordering blocks is a topological sort of groups; ordering items inside a block is a topological sort of that group's items. The two problems never interfere.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[6, 3, 4, 1, 5, 2, 0, 7]",
              sub: "O(n + m + e) time · O(n + m + e) space",
            },
          ],
        },
      ],
    },
  ],
};

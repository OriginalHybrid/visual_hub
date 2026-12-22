import type { Lesson } from "../../lib/types";

export const lcaOfABinaryTreeIII: Lesson = {
  question: 1650,
  statement:
    "Given two nodes `p` and `q` of a binary tree where every node has a `parent` pointer besides its children, return their lowest common ancestor (LCA) - the lowest node that has both `p` and `q` as descendants, where a node counts as a descendant of itself. The `root` is not given: you can only climb upward from `p` and `q`.",
  example: {
    input: "p = 5, q = 1, tree = [3,5,1,6,2,0,8,null,null,7,4]",
    output: "3",
    explanation: "5 sits under 3's left child and 1 under its right child, so the two upward paths first meet at 3.",
  },
  tags: ["Tree", "Two Pointers", "Binary Tree"],
  approaches: [
    {
      id: "ancestor-set",
      name: "Ancestor set",
      tagline: "Mark every ancestor of p, then climb from q until you hit a mark.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "ancestors = set()",
        "node = p",
        "while node:",
        "    ancestors.add(node)",
        "    node = node.parent",
        "node = q",
        "while node not in ancestors:",
        "    node = node.parent",
        "return node",
      ],
      code: `def lowestCommonAncestor(p, q):
    ancestors = set()
    node = p
    while node:
        ancestors.add(node)
        node = node.parent
    node = q
    while node not in ancestors:
        node = node.parent
    return node`,
      steps: [
        {
          title: "Only upward moves available",
          body:
            "`p` and `q` are node objects - each has a value and a `parent` pointer - and the root is never handed to you. So the only direction to explore is up.\n\nThe plan: mark every ancestor of `p`, then climb from `q` and stop at the first marked node. For the canonical tree, `p = 5` and `q = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "active", 2: "active" },
              caption: "p = 5 and q = 1 - no root, only parent pointers",
            },
            { kind: "hash", label: "ancestors", entries: [], emptyHint: "nothing marked yet" },
            {
              kind: "vars",
              items: [
                { name: "p", value: "5" },
                { name: "q", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Mark 5, climb to 3",
          body:
            "Start with `node = p = 5`: add 5 to the set, then follow `parent[5] = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "active", 0: "compare" },
            },
            { kind: "hash", label: "ancestors", entries: [{ key: "5", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "node", value: "3" }] },
          ],
        },
        {
          title: "Mark 3, parent is None → stop",
          body:
            "Add 3 too. Its parent is None because 3 is the root, so `node` becomes None and the while loop ends with `ancestors = {5, 3}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "hash",
              label: "ancestors",
              entries: [
                { key: "5", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "From q = 1: is 1 marked?",
          body:
            "Reset `node = q = 1` and test membership: `1 ∈ {5, 3}`? No - so 1 itself is not the LCA.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 2: "active" },
            },
            {
              kind: "calc",
              label: "membership",
              left: "1",
              op: "∈",
              right: "{5, 3}",
              result: "False",
              verdictText: "keep climbing",
            },
            {
              kind: "hash",
              label: "ancestors",
              entries: [
                { key: "5", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Not marked → climb to 3",
          body: "Move one level up: `node = parent[1] = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 2: "visited", 0: "active" },
            },
            { kind: "vars", items: [{ name: "node", value: "3" }] },
          ],
        },
        {
          title: "3 is marked → return 3",
          body:
            "Check again: `3 ∈ {5, 3}` → True, so the loop stops and returns 3. It is the first ancestor of `q` that is also an ancestor of `p` - exactly the lowest common ancestor.\n\nEach node is marked once and visited once: O(h) time, O(h) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "ancestors",
              entries: [
                { key: "5", value: "✓" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "first marked ancestor of q" },
          ],
        },
      ],
    },
    {
      id: "align-depths",
      name: "Align depths, then climb together",
      tagline: "Bring the deeper node up to the same level, then walk both in lockstep.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "d_p, d_q = depth(p), depth(q)   # hops to root",
        "while d_p > d_q:",
        "    p, d_p = p.parent, d_p - 1",
        "while d_p < d_q:",
        "    q, d_q = q.parent, d_q - 1",
        "while p != q:",
        "    p = p.parent",
        "    q = q.parent",
        "return p",
      ],
      code: `def lowestCommonAncestor(p, q):
    def depth(node):
        d = 0
        while node.parent:
            node = node.parent
            d += 1
        return d

    d_p, d_q = depth(p), depth(q)
    while d_p > d_q:
        p = p.parent
        d_p -= 1
    while d_p < d_q:
        q = q.parent
        d_q -= 1
    while p != q:
        p = p.parent
        q = q.parent
    return p`,
      steps: [
        {
          title: "Measure the depths",
          body:
            "If both nodes sat at the same depth we could climb them in lockstep: the first time they agree would be the LCA. They may not, so first measure each depth - the number of parent hops to the root.\n\n`depth(5)`: 5 → 3, then 3 has no parent, so 1 hop. `depth(1)`: 1 → 3, also 1 hop.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "active", 2: "active", 0: "compare" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "5", value: "3" },
                { key: "1", value: "3" },
                { key: "3", value: "None" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "d_p", value: "1" },
                { name: "d_q", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Equal depths → skip both loops",
          body:
            "Check `d_p > d_q`: 1 > 1 is False. Check `d_p < d_q`: 1 < 1 is False. No alignment is needed - the two nodes already start at the same level.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "d_p > d_q",
              left: "1",
              op: ">",
              right: "1",
              result: "False",
            },
            {
              kind: "calc",
              label: "d_p < d_q",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "already aligned",
            },
          ],
        },
        {
          title: "When depths differ: p = 7, q = 8",
          body:
            "See why alignment exists with another pair: `depth(7)` = 3 (7 → 2 → 5 → 3) but `depth(8)` = 2 (8 → 1 → 3). Compare: 3 > 2 → True, so the deeper node must climb.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 9: "active", 6: "compare", 4: "visited", 1: "visited", 2: "visited", 0: "visited" },
            },
            {
              kind: "calc",
              label: "d_p > d_q",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdictText: "climb p",
            },
          ],
        },
        {
          title: "Climb the deeper one: 7 → 2",
          body:
            "One hop up: `p = parent[7] = 2` and `d_p` drops to 2. Now p and q are level again, and the lockstep loop can start.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 9: "visited", 4: "active", 6: "compare", 1: "visited", 2: "visited", 0: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2", state: "new" },
                { name: "d_p", value: "2" },
                { name: "q", value: "8" },
                { name: "d_q", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Back to 5 vs 1: not equal",
          body:
            "Return to the canonical pair. Compare `p != q`: 5 != 1 is True, so both pointers take one step up together.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "calc", label: "p == q?", left: "5", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Climb both: 5 → 3, 1 → 3",
          body:
            "Same level, same step count: `p = parent[5] = 3` and `q = parent[1] = 3`. The pointers have converged.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "3", state: "found" },
                { name: "q", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 == 3 → return 3",
          body:
            "The loop condition fails and the function returns `p = 3`.\n\nEach node is climbed at most once, so it is O(h) time with only a few variables - O(1) space.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "p == q?",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "lowest common ancestor",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "switch-paths",
      name: "Two pointers that switch paths",
      tagline: "Walk both pointers up; when one falls off the root, restart it at the other node.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "a, b = p, q",
        "while a != b:",
        "    a = a.parent if a else q",
        "    b = b.parent if b else p",
        "return a",
      ],
      code: `def lowestCommonAncestor(p, q):
    a, b = p, q
    while a != b:
        a = a.parent if a else q
        b = b.parent if b else p
    return a`,
      steps: [
        {
          title: "Two pointers, two starting nodes",
          body:
            "Set `a = p = 5` and `b = q = 1`. The loop repeats until the two pointers land on the same node - that node must be the LCA.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "5" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "5 != 1 → enter the loop",
          body: "Compare first: the pointers differ, so at least one move is needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "a == b?",
              left: "5",
              op: "==",
              right: "1",
              result: "False",
              verdictText: "differ → keep walking",
            },
          ],
        },
        {
          title: "Move a: 5 → 3",
          body: "`a` is not None, so `a = a.parent` → 3. `b` has not moved yet in this iteration.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "visited", 0: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "3", state: "new" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Move b: 1 → 3",
          body: "`b` is not None either, so `b = b.parent` → 3. The two pointers now coincide.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "found", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "3", state: "found" },
                { name: "b", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "a == b == 3 → return 3",
          body:
            "The while condition fails and the function returns `a = 3`.\n\nEach pointer climbs at most the combined height of both paths: O(h) time, O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "a == b?",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "return a",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(h) time · O(1) space" },
          ],
        },
        {
          title: "Why the switch: unequal depths",
          body:
            "The `if a else q` trick matters when the two paths have different lengths. Take p = 7, q = 8: `a` climbs 7 → 2 → 5 → 3 → None, jumps to q = 8, then continues 8 → 1 → 3; `b` does the mirrored walk. Each pointer travels the same total route, so they must meet exactly at the LCA.\n\nBoth walks below have 8 positions and end on 3.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why they meet",
            text: "a walks p→root then q→root, b walks q→root then p→root. Both cover the same two paths in a different order, so after at most d_p + d_q steps they are on the same node.",
          },
          visual: [
            {
              kind: "array",
              label: "a's walk",
              values: [7, 2, 5, 3, "∅", 8, 1, 3],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 7: "found" },
              caption: "after the root it restarts from q = 8",
            },
            {
              kind: "array",
              label: "b's walk",
              values: [8, 1, 3, "∅", 7, 2, 5, 3],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 7: "found" },
              caption: "mirrored - same length, same meeting point",
            },
          ],
        },
      ],
    },
  ],
};

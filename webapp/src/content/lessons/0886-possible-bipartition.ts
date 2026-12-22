import type { Lesson } from "../../lib/types";

export const possibleBipartition: Lesson = {
  question: 886,
  statement:
    "We want to split `n` people (numbered 1 to n) into two groups of any size. Each pair in `dislikes` - `dislikes[i] = [a, b]` - means person `a` and person `b` must not end up in the same group. Return `true` if such a split exists.",
  example: {
    input: "n = 4, dislikes = [[1,2],[1,3],[2,4]]",
    output: "true",
    explanation:
      "Put 1 and 4 in one group and 2 and 3 in the other: every disliked pair then crosses between the groups.",
  },
  tags: ["Graph", "Breadth-First Search", "Coloring"],
  approaches: [
    {
      id: "brute-force",
      name: "Try every split",
      tagline: "There are 2ⁿ ways to assign people to two groups - test each one against every dislike.",
      time: "O(2ⁿ · (n + e))",
      space: "O(n)",
      pseudocode: [
        "for mask in 0 .. 2^n - 1:",
        "    ok = True",
        "    for (a, b) in dislikes:",
        "        if bit(mask, a) == bit(mask, b):",
        "            ok = False",
        "            break",
        "    if ok:",
        "        return True",
        "return False",
      ],
      code: `def possible_bipartition(n, dislikes):
    for mask in range(1 << n):
        ok = True
        for a, b in dislikes:
            if ((mask >> (a - 1)) & 1) == ((mask >> (b - 1)) & 1):
                ok = False
                break
        if ok:
            return True
    return False`,
      steps: [
        {
          title: "Every mask is one split",
          body:
            "A split is just a group for each person: 0 or 1. With `n = 4` there are 2⁴ = 16 possible masks, and bit `i − 1` of `mask` is person `i`'s group.\n\nTry every mask in order and keep the first one where no disliked pair shares a group.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "mask 6 = 0110 → groups",
              values: [0, 1, 1, 0],
              indexLabels: ["p1", "p2", "p3", "p4"],
              caption: "bit i−1 of the mask = group of person i",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "2⁴ = 16" },
                { name: "dislikes", value: "3 pairs" },
              ],
            },
          ],
        },
        {
          title: "mask = 0: compare bits of (1, 2)",
          body:
            "mask 0 puts everyone in group 0. The first disliked pair is (1, 2): read the bits for persons 1 and 2 - both are 0.\n\nCompute the comparison before deciding anything: `0 == 0` is True, so this pair would sit in the same group.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "mask 0 → groups",
              values: [0, 0, 0, 0],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dislikes",
              rows: [
                [1, 2],
                [1, 3],
                [2, 4],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "row 0 says person 1 dislikes person 2",
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "same group?", value: "yes → conflict", state: "found" }] },
          ],
        },
        {
          title: "mask 0 is rejected",
          body:
            "Because the bits are equal, `ok` becomes False and the inner loop breaks - mask 0 cannot be the answer.\n\nMove on to mask 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "mask 0",
              values: [0, 0, 0, 0],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "out", 1: "out", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0", state: "muted" },
                { name: "ok", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask = 1: the pair (2, 4) clashes",
          body:
            "mask 1 = 0001: only person 1 is in group 1. Edge (1, 2): 1 vs 0 - different. Edge (1, 3): 1 vs 0 - different.\n\nNow the third edge (2, 4): both bits are 0. Compute `0 == 0` first - it is True.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "mask 1 → groups",
              values: [1, 0, 0, 0],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 1: "compare", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dislikes",
              rows: [
                [1, 2],
                [1, 3],
                [2, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True" },
          ],
        },
        {
          title: "mask 1 is rejected too",
          body:
            "Same story: equal bits → `ok = False`, break.\n\nMasks 2, 3 and 4 fail in the same way - each one puts some disliked pair together. Keep going.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "mask 1",
              values: [1, 0, 0, 0],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 1: "out", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1", state: "muted" },
                { name: "ok", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask = 5: the pair (1, 3) clashes",
          body:
            "mask 5 = 0101 puts persons 1 and 3 in group 1. Edge (1, 2): 1 vs 0, fine. Edge (1, 3): 1 vs 1 - compute: `1 == 1` is True.\n\nOne equal pair is enough to kill the mask.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "mask 5 → groups",
              values: [1, 0, 1, 0],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "compare", 2: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "dislikes",
              rows: [
                [1, 2],
                [1, 3],
                [2, 4],
              ],
              states: { "0,0": "visited", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True" },
          ],
        },
        {
          title: "mask = 6 survives",
          body:
            "mask 6 = 0110 gives groups [0, 1, 1, 0]: persons 2 and 3 in group 1, persons 1 and 4 in group 0.\n\nCheck all three edges: (1,2) 0≠1, (1,3) 0≠1, (2,4) 1≠0. Every pair crosses, so `ok` stays True.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "mask 6 → groups",
              values: [0, 1, 1, 0],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "matrix",
              label: "dislikes",
              rows: [
                [1, 2],
                [1, 3],
                [2, 4],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "ok", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "The first valid mask is found, so return True immediately. Worst case checks all 2ⁿ masks - exponential, which is why brute force only suits tiny n.\n\nThe graph approach in the next tab does it in linear time.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "n = 20 means over a million masks, each scanning every dislike. The 2-coloring approach visits each person and edge only once.",
          },
          visual: [
            {
              kind: "array",
              label: "the winning split",
              values: ["G0", "G1", "G1", "G0"],
              indexLabels: ["p1", "p2", "p3", "p4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "group 0: {1, 4} · group 1: {2, 3}" },
          ],
        },
      ],
    },
    {
      id: "bfs-coloring",
      name: "BFS 2-coloring",
      tagline: "Paint each person the opposite of their enemies. If an edge ever joins two equal colors, the split is impossible.",
      time: "O(n + e)",
      space: "O(n + e)",
      pseudocode: [
        "graph = defaultdict(list)",
        "for (a, b) in dislikes:",
        "    graph[a].append(b); graph[b].append(a)",
        "color = [0] * (n + 1)",
        "for start in 1 .. n:",
        "    if color[start] != 0: continue",
        "    color[start] = 1",
        "    queue = [start]",
        "    while queue:",
        "        person = queue.pop(0)",
        "        for enemy in graph[person]:",
        "            if color[enemy] == color[person]: return False",
        "            if color[enemy] == 0:",
        "                color[enemy] = -color[person]",
        "                queue.append(enemy)",
        "return True",
      ],
      code: `from collections import deque, defaultdict
def possible_bipartition(n, dislikes):
    graph = defaultdict(list)
    for a, b in dislikes:
        graph[a].append(b)
        graph[b].append(a)
    color = [0] * (n + 1)
    for start in range(1, n + 1):
        if color[start] != 0:
            continue
        color[start] = 1
        queue = deque([start])
        while queue:
            person = queue.popleft()
            for enemy in graph[person]:
                if color[enemy] == color[person]:
                    return False
                if color[enemy] == 0:
                    color[enemy] = -color[person]
                    queue.append(enemy)
    return True`,
      steps: [
        {
          title: "Dislikes become graph edges",
          body:
            "Store each dislike in both directions - hating is mutual. `graph[1] = [2, 3]`, `graph[2] = [1, 4]`, `graph[3] = [1]`, `graph[4] = [2]`.\n\nA valid split is exactly a 2-coloring of this graph: neighbors must get different colors.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dislikes",
              rows: [
                [1, 2],
                [1, 3],
                [2, 4],
              ],
              caption: "each row is one undirected edge",
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "[2, 3]" },
                { key: "2", value: "[1, 4]" },
                { key: "3", value: "[1]" },
                { key: "4", value: "[2]" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "color starts all zero",
          body:
            "`color[p] = 0` means uncolored. The array has `n + 1` slots so that person numbers can be used directly as indexes - slot 0 is unused padding.\n\nOnce someone is painted, 1 and −1 are the two groups.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              caption: "index = person · 0 = uncolored",
            },
          ],
        },
        {
          title: "Person 1 gets color 1",
          body:
            "The outer loop finds person 1 uncolored, paints it 1 and seeds the queue with it. Any color would work for the first person - the split is symmetric.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            { kind: "vars", items: [{ name: "queue", value: "[1]" }] },
          ],
        },
        {
          title: "Neighbor 2: compare 0 with 1",
          body:
            "Take the front of the queue: `person = 1`. Its first neighbor is 2, still color 0, while person 1 is color 1.\n\nCompute the comparison before deciding: `0 == 1` is False - no conflict.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "person", index: 1 },
                { name: "enemy", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "2 is uncolored → paint it −1",
          body:
            "The second check: `color[2] == 0` is true, so person 2 has no group yet. Paint it the opposite of person 1: `−color[1] = −1`.\n\nThen enqueue it so its own neighbors get checked later.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, -1, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "visited", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "−color[1]", value: "−1", state: "new" },
                { name: "queue", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Neighbor 3: compare 0 with 1",
          body:
            "Back to person 1, next neighbor 3. The same comparison: `color[3] = 0` against `color[1] = 1` → `0 == 1` is False, no conflict.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, -1, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "person", index: 1 },
                { name: "enemy", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Paint 3 → −1",
          body:
            "Person 3 is uncolored too, so it gets the opposite of person 1: −1. The queue is now [2, 3].\n\nBoth enemies of 1 sit in the other group - exactly what the split needs.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, -1, -1, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "visited", 3: "found" },
            },
            { kind: "vars", items: [{ name: "queue", value: "[2, 3]" }] },
          ],
        },
        {
          title: "Pop 2 and compare its neighbor 1",
          body:
            "Next in line is person 2 with color −1. Its first neighbor is 1, already color 1.\n\nCompare: `1 == −1` is False - the two ends of the edge differ, so the edge is satisfied.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, -1, -1, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active", 1: "compare" },
              pointers: [
                { name: "person", index: 2 },
                { name: "enemy", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "−1", result: "False" },
            { kind: "vars", items: [{ name: "queue", value: "[3]" }] },
          ],
        },
        {
          title: "Neighbor 4: compare 0 with −1",
          body:
            "The other neighbor of 2 is 4, still uncolored. Compare `color[4] = 0` with `color[2] = −1`: `0 == −1` is False.\n\nSo no conflict - and because the color is 0, 4 now needs an assignment.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, -1, -1, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "person", index: 2 },
                { name: "enemy", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "−1", result: "False" },
          ],
        },
        {
          title: "Paint 4 → 1",
          body:
            "`−color[2] = −(−1) = 1`, so person 4 joins person 1 in group 1. Queue: [3, 4].\n\nNotice nothing is ever recolored - the first assignment is final.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 1, -1, -1, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "visited", 4: "found" },
            },
            { kind: "vars", items: [{ name: "queue", value: "[3, 4]" }] },
          ],
        },
        {
          title: "Queue drains → return True",
          body:
            "Pop 3: its only neighbor 1 has color 1, opposite to −1 - fine. Pop 4: neighbor 2 has color −1, opposite to 1 - fine. Nothing is left uncolored, the queue empties, and the outer loop skips everyone (all colored).\n\nNo edge ever joined equal colors, so the answer is True. Every person and edge was visited once: O(n + e).",
          pseudoLine: 16,
          codeLine: 21,
          note: {
            kind: "tip",
            title: "Where False would come from",
            text: "If a dislike [2, 3] existed, then when person 2 was processed, 3 would already be −1 = color[2] → return False. An odd cycle can never be 2-colored.",
          },
          visual: [
            {
              kind: "array",
              label: "color (final)",
              values: [0, 1, -1, -1, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "group 1 = {1, 4} · group −1 = {2, 3}",
            },
            { kind: "hash", label: "queue", entries: [], emptyHint: "empty - every person colored" },
            { kind: "answer", label: "return", value: "true", sub: "O(n + e) time · O(n + e) space" },
          ],
        },
      ],
    },
  ],
};

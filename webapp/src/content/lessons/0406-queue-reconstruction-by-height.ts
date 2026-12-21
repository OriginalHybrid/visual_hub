import type { Lesson } from "../../lib/types";

export const queueReconstructionByHeight: Lesson = {
  question: 406,
  statement:
    "You are given an array of people, where `people[i] = [h, k]`: `h` is that person's height and `k` is how many people in front of them have height greater than or equal to `h`. Return the reconstructed queue in that order.",
  example: {
    input: "people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]",
    output: "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
    explanation: "Only this ordering gives every person exactly k taller-or-equal people in front.",
  },
  tags: ["Array", "Sorting", "Greedy"],
  approaches: [
    {
      id: "sort-insert",
      name: "Sort + insert",
      tagline: "Tallest first, then insert each person at index k - the queue grows around them.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "people.sort(key=lambda p: (-p[0], p[1]))",
        "result = []",
        "for p in people:",
        "    result.insert(p[1], p)",
        "return result",
      ],
      code: `def reconstruct_queue(people):
    people.sort(key=lambda p: (-p[0], p[1]))
    result = []
    for p in people:
        result.insert(p[1], p)
    return result`,
      steps: [
        {
          title: "Sort tallest first",
          body:
            "Process tall people before short ones. Once someone is in the queue, everyone inserted later is shorter - and a shorter person never changes anyone's `k`, since `k` only counts heights >= h.\n\nThat makes each person's `k` an exact insert index. Equal heights are ordered by `k` ascending.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "people (input)",
              rows: [
                [7, 0],
                [4, 4],
                [7, 1],
                [5, 0],
                [6, 1],
                [5, 2],
              ],
              caption: "each row is [height, k]",
            },
            {
              kind: "array",
              label: "sorted: height ↓, then k ↑",
              values: ["[7,0]", "[7,1]", "[6,1]", "[5,0]", "[5,2]", "[4,4]"],
            },
          ],
        },
        {
          title: "Insert [7,0] at index 0",
          body: "`k = 0` → index 0. The queue was empty, so it simply starts with [7,0].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "person", value: "[7,0]" },
                { name: "k = p[1]", value: "0" },
                { name: "insert at", value: "0", state: "active" },
              ],
            },
            { kind: "array", label: "result", values: ["[7,0]"], states: { 0: "active" } },
          ],
        },
        {
          title: "Insert [7,1] at index 1",
          body:
            "`k = 1` → index 1, the end of a one-element list. Exactly one person of height >= 7 stands in front of [7,1].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "person", value: "[7,1]" },
                { name: "k = p[1]", value: "1" },
                { name: "insert at", value: "1", state: "active" },
              ],
            },
            { kind: "array", label: "result", values: ["[7,0]", "[7,1]"], states: { 1: "active" } },
          ],
        },
        {
          title: "Insert [6,1] at index 1",
          body:
            "`k = 1` → index 1, between the two 7s. [7,0] stays in front of it and [7,1] slides right - its own count of taller people does not change.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "person", value: "[6,1]" },
                { name: "k = p[1]", value: "1" },
                { name: "insert at", value: "1", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["[7,0]", "[6,1]", "[7,1]"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Insert [5,0] at index 0",
          body: "`k = 0` → the very front: nobody in front, so nobody taller-or-equal in front either.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "person", value: "[5,0]" },
                { name: "k = p[1]", value: "0" },
                { name: "insert at", value: "0", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["[5,0]", "[7,0]", "[6,1]", "[7,1]"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Insert [5,2] at index 2",
          body:
            "`k = 2` → index 2, after [5,0] and [7,0]. Both count as >= 5 - one is equal, one is taller.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "person", value: "[5,2]" },
                { name: "k = p[1]", value: "2" },
                { name: "insert at", value: "2", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["[5,0]", "[7,0]", "[5,2]", "[6,1]", "[7,1]"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Insert [4,4] at index 4",
          body: "`k = 4` → index 4. Four people stand in front, and all four are >= 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "person", value: "[4,4]" },
                { name: "k = p[1]", value: "4" },
                { name: "insert at", value: "4", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["[5,0]", "[7,0]", "[5,2]", "[6,1]", "[4,4]", "[7,1]"],
              states: { 4: "active" },
            },
          ],
        },
        {
          title: "Return the queue",
          body:
            "Every insert landed at exactly `k`, so the final order satisfies everyone. Each `insert` shifts up to n elements, giving O(n²) total.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[5,0]", "[7,0]", "[5,2]", "[6,1]", "[4,4]", "[7,1]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
            },
          ],
        },
      ],
    },
    {
      id: "sort-free-slot",
      name: "Sort + k-th free slot",
      tagline: "Shortest first: leave each person's position open so exactly k empty slots stay in front.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "people.sort(key=lambda p: (p[0], -p[1]))",
        "slots = [None] * len(people)",
        "for h, k in people:",
        "    empty = 0",
        "    for i in range(len(slots)):",
        "        if slots[i] is None:",
        "            if empty == k:",
        "                slots[i] = [h, k]",
        "                break",
        "            empty += 1",
        "return slots",
      ],
      code: `def reconstruct_queue(people):
    people.sort(key=lambda p: (p[0], -p[1]))
    n = len(people)
    slots = [None] * n
    for h, k in people:
        empty = 0
        for i in range(n):
            if slots[i] is None:
                if empty == k:
                    slots[i] = [h, k]
                    break
                empty += 1
    return slots`,
      steps: [
        {
          title: "Shortest first, leave gaps",
          body:
            "Reverse the order: place the shortest people first. Every empty slot in front of a person will later be taken by someone taller-or-equal, and every filled slot in front holds someone shorter who does not count toward `k`.\n\nSo the rule is simple: put each person in the k-th empty slot, counting from 0. Equal heights go k descending, so earlier equal-height people sit behind.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted: height ↑, k ↓",
              values: ["[4,4]", "[5,2]", "[5,0]", "[6,1]", "[7,1]", "[7,0]"],
            },
            {
              kind: "array",
              label: "slots",
              values: ["·", "·", "·", "·", "·", "·"],
              caption: "every slot starts empty",
            },
          ],
        },
        {
          title: "[4,4]: the 5th empty slot is 4",
          body:
            "k = 4, so walk the empties counting 0, 1, 2, 3 - slots 0-3 are empty - and slot 4 is where the counter equals 4. Place [4,4] there.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "empty counter", value: "0 → 4" },
                { name: "place at", value: "4", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "slots",
              values: ["·", "·", "·", "·", "[4,4]", "·"],
              states: { 4: "active" },
            },
          ],
        },
        {
          title: "[5,2]: counter passes 0, 1, place at 2",
          body:
            "k = 2. Slot 0 is empty → counter 0. Slot 1 empty → counter 1. Slot 2 is empty and counter == 2 → place. Exactly two empty slots remain in front of it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "empty counter", value: "0 → 1 → 2" },
                { name: "place at", value: "2", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "slots",
              values: ["·", "·", "[5,2]", "·", "[4,4]", "·"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "[5,0]: first empty slot",
          body: "k = 0 → no empty slot may stay in front, so take slot 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "place at", value: "0", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "slots",
              values: ["[5,0]", "·", "[5,2]", "·", "[4,4]", "·"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "[6,1]: empties 1, 3, 5 → take 3",
          body:
            "Only slots 1, 3 and 5 are still empty. The 1st empty (0-indexed) is slot 3, so [6,1] lands after [5,2] - a shorter person may stand in front of a taller one.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "empty slots", value: "1, 3, 5" },
                { name: "1st empty", value: "3", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "slots",
              values: ["[5,0]", "·", "[5,2]", "[6,1]", "[4,4]", "·"],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "[7,1] takes slot 5",
          body:
            "Remaining empties: 1 and 5. k = 1 → the 1st of them, slot 5. Because equal heights are sorted by k descending, [7,1] is placed before [7,0].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "empty slots", value: "1, 5" },
                { name: "1st empty", value: "5", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "slots",
              values: ["[5,0]", "·", "[5,2]", "[6,1]", "[4,4]", "[7,1]"],
              states: { 5: "active" },
            },
          ],
        },
        {
          title: "[7,0] fills slot 1 → done",
          body: "k = 0 → the last empty slot, index 1. Every slot is filled and the queue is complete.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["[5,0]", "[7,0]", "[5,2]", "[6,1]", "[4,4]", "[7,1]"],
              states: { 1: "active" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "fenwick-kth",
      name: "Fenwick tree",
      tagline: "Same k-th empty slot, found in O(log n) by binary lifting over a tree of counts.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "people.sort(key=lambda p: (p[0], -p[1]))",
        "tree = [0] + [i & -i for i in 1..n]    # all slots empty",
        "slots = [None] * n",
        "for h, k in people:",
        "    pos, step, target = 0, highest power of 2 <= n, k + 1",
        "    while step:",
        "        nxt = pos + step",
        "        if nxt <= n and tree[nxt] < target:",
        "            pos = nxt; target -= tree[nxt]",
        "        step >>= 1",
        "    slots[pos] = [h, k]",
        "    i = pos + 1",
        "    while i <= n:",
        "        tree[i] -= 1",
        "        i += i & -i",
        "return slots",
      ],
      code: `def reconstruct_queue(people):
    people.sort(key=lambda p: (p[0], -p[1]))
    n = len(people)
    tree = [0] + [i & -i for i in range(1, n + 1)]   # all slots empty
    slots = [None] * n
    for h, k in people:
        pos, step, target = 0, 1 << (n.bit_length() - 1), k + 1
        while step:
            nxt = pos + step
            if nxt <= n and tree[nxt] < target:
                pos, target = nxt, target - tree[nxt]
            step >>= 1
        slots[pos] = [h, k]
        i = pos + 1
        while i <= n:
            tree[i] -= 1
            i += i & -i
    return slots`,
      steps: [
        {
          title: "A tree of empty-slot counts",
          body:
            "A Fenwick tree over 6 slots stores `tree[i]` = number of empties in the range `(i - lowbit(i), i]`. With every slot empty that is simply `tree[i] = lowbit(i)`: `[0, 1, 2, 1, 4, 1, 2]`.\n\nBinary lifting finds the k-th empty in O(log n): try a jump of 4, then 2, then 1, keeping the largest prefix whose count is still <= k.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (1-based)",
              values: [0, 1, 2, 1, 4, 1, 2],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "tree[4] = 4 → slots 1-4 are all empty",
            },
            { kind: "array", label: "slots", values: ["·", "·", "·", "·", "·", "·"] },
          ],
        },
        {
          title: "[4,4]: target = 4 + 1 = 5",
          body:
            "The k-th empty with 0-based k is the (k+1)-th empty in 1-based counting, so `target = k + 1 = 5`. The largest jump that fits n = 6 is `step = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdictText: "target" },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "step", value: "4" },
                { name: "target", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "[4,4]: jump 4 → tree[4] = 4 < 5",
          body:
            "Test `nxt = 0 + 4 = 4` and read `tree[4] = 4`. It is smaller than target 5, so the 5th empty lies after position 4: keep the jump, `pos = 4`, and subtract: `target = 5 - 4 = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "tree[4] vs target",
              left: "4",
              op: "<",
              right: "5",
              result: "true",
              verdict: "too-small",
              verdictText: "jump accepted · target becomes 1",
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "4", state: "new" },
                { name: "target", value: "1", state: "new" },
                { name: "step", value: "4" },
              ],
            },
          ],
        },
        {
          title: "[4,4]: smaller jumps get rejected",
          body:
            "step 2: `nxt = 6`, `tree[6] = 2 < 1`? No. step 1: `nxt = 5`, `tree[5] = 1 < 1`? No. Both rejected, so `pos = 4` is final - the 5th empty is slot 5, index 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "step 2",
              left: "tree[6] = 2",
              op: "<",
              right: "1",
              result: "false",
              verdictText: "rejected",
            },
            {
              kind: "calc",
              label: "step 1",
              left: "tree[5] = 1",
              op: "<",
              right: "1",
              result: "false",
              verdictText: "rejected",
            },
            { kind: "vars", items: [{ name: "pos", value: "4", state: "active" }] },
          ],
        },
        {
          title: "[4,4]: write slot 4, update tree",
          body:
            "Store [4,4] at index 4. Then every Fenwick node covering slot 5 (1-based) loses one empty: `i = 5` → tree[5] 1→0; `i = 6` → tree[6] 2→1.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["·", "·", "·", "·", "[4,4]", "·"],
              states: { 4: "active" },
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 1, 4, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 5: "active", 6: "active" },
              caption: "tree[5] and tree[6] both covered slot 5",
            },
          ],
        },
        {
          title: "[5,2]: target 3 lands at 2",
          body:
            "target = 3. step 4: `tree[4] = 4 < 3`? No. step 2: `tree[2] = 2 < 3` → pos = 2, target = 1. step 1: `tree[3] = 1 < 1`? No. So slot index 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 1, 4, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 4: "out", 2: "found", 3: "compare" },
              caption: "red jump rejected · green jump kept · then 3 was too small",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2 + 1 = 3" },
                { name: "pos", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[5,0]: target 1 lands at 0",
          body:
            "After [5,2] is written, the tree is `[0, 1, 2, 0, 3, 0, 1]`. target = 1: `tree[4] = 3 < 1`? No. `tree[2] = 2 < 1`? No. `tree[1] = 1 < 1`? No. So pos = 0 - the first empty slot.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 0, 3, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 4: "out", 2: "out", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "0 + 1 = 1" },
                { name: "pos", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[6,1]: target 2 lands at 3",
          body:
            "The tree is now `[0, 0, 1, 0, 2, 0, 1]`. target = 2. step 4: `tree[4] = 2 < 2`? No. step 2: `tree[2] = 1 < 2` → pos = 2, target = 1. step 1: `tree[3] = 0 < 1` → pos = 3. Slot 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 1, 0, 2, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 4: "out", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "1 + 1 = 2" },
                { name: "pos", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last two slots → return",
          body:
            "With the same walk, [7,1] lands at 5 and [7,0] at 1. Each person costs one O(log n) search plus one O(log n) update, so the whole reconstruction is O(n log n).",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["[5,0]", "[7,0]", "[5,2]", "[6,1]", "[4,4]", "[7,1]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "no empties left",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};

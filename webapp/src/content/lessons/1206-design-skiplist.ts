import type { Lesson } from "../../lib/types";

export const designSkiplist: Lesson = {
  question: 1206,
  statement:
    "Design a Skiplist without using any built-in library support for balanced trees or hash tables. `Skiplist()` creates an empty structure, `add(num)` inserts a number (duplicates allowed), `erase(num)` removes one occurrence of `num` and returns whether one existed, and `search(num)` returns whether `num` is present. Every operation should run in O(log n) on average.",
  example: {
    input:
      '["Skiplist","add","add","add","search","add","search","erase","erase","search"] with args [[],[1],[2],[3],[0],[4],[1],[0],[1],[1]]',
    output: "[null,null,null,null,false,null,true,false,true,false]",
    explanation:
      "Add 1, 2, 3. search(0) misses. Add 4 and search(1) hits. erase(0) finds nothing → false, erase(1) removes the 1 → true, so the final search(1) misses.",
  },
  tags: ["Design", "Linked List"],
  approaches: [
    {
      id: "sorted-list",
      name: "Sorted list + bisect",
      tagline: "Keep every number in one sorted Python list. Binary search finds a spot; the rest is shifting.",
      time: "search O(log n) · add/erase O(n)",
      space: "O(n)",
      pseudocode: [
        "nums = []                  # sorted, duplicates allowed",
        "search(target):",
        "    i = bisect_left(nums, target)",
        "    return i < len(nums) and nums[i] == target",
        "add(num):",
        "    insort(nums, num)      # O(log n) find + O(n) shift",
        "erase(num):",
        "    i = bisect_left(nums, num)",
        "    if i < len(nums) and nums[i] == num:",
        "        nums.pop(i); return True",
        "    return False",
      ],
      code: `from bisect import bisect_left, insort

class Skiplist:
    def __init__(self):
        self.nums = []          # kept sorted

    def search(self, target):
        i = bisect_left(self.nums, target)
        return i < len(self.nums) and self.nums[i] == target

    def add(self, num):
        insort(self.nums, num)

    def erase(self, num):
        i = bisect_left(self.nums, num)
        if i < len(self.nums) and self.nums[i] == num:
            self.nums.pop(i)
            return True
        return False`,
      steps: [
        {
          title: "An empty sorted list",
          body:
            "The most literal `Skiplist` is just a multiset: one Python list kept in sorted order. `bisect_left` is the only search tool needed - it returns the first index where `target` could be inserted.\n\nDuplicates are allowed, so `add` may store the same number twice and `erase` removes exactly one copy.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              label: "Skiplist",
              items: [
                { name: "nums", value: "[]" },
                { name: "size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "add 1, 2, 3 → [1, 2, 3]",
          body:
            "`insort` binary-searches the position and shifts everything after it. Appending 1, 2, 3 at the end costs no shifting at all, so the list simply grows in order.\n\nThe sorted invariant is what makes `bisect_left` valid for every later search.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "vars", items: [{ name: "size", value: "3" }] },
          ],
        },
        {
          title: "search(0): bisect_left → 0",
          body:
            "Binary search over `[1, 2, 3]` for 0: 0 is smaller than every element, so the insertion point is index 0.\n\nThat index is only a *candidate* - nothing has been compared with the target yet.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
              caption: "first index where 0 could be inserted",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "0" },
                { name: "i", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "nums[0] = 1 ≠ 0 → false",
          body:
            "Now the decision. `i < len(nums)` is true, and `nums[0] = 1` is compared with the target 0: not equal, so 0 is absent.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "returned", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "add(4) → [1, 2, 3, 4]",
          body:
            "`insort` finds position 3 (right after 3) and appends - again no shift. Four numbers, still sorted.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
          ],
        },
        {
          title: "search(1): 1 == 1 → true",
          body:
            "`bisect_left([1, 2, 3, 4], 1)` lands on index 0 - and `nums[0]` is exactly 1.\n\nThe comparison succeeds, so `search` returns `True`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "target found",
            },
          ],
        },
        {
          title: "erase(0): 1 ≠ 0 → false",
          body:
            "Same bisect: insertion point 0. Compare `nums[0] = 1` with 0 - different, so nothing is removed and `erase` returns `False`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "returned", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "erase(1): pop(0) and shift",
          body:
            "`nums[0]` is 1 - a match - so `pop(0)` removes it. Every remaining element shifts one slot left: `[2, 3, 4]`.\n\nThat shift is exactly the O(n) cost the real skip list avoids.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "before pop",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "after pop · shifted left",
              values: [2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "search(1): nums[0] = 2 → false",
          body:
            "1 was erased, so the search now lands on 2: `2 == 1` is false → `False`.\n\nEverything here was O(log n) at best, but any add or erase in the middle shifts O(n) cells.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, null, false, null, true, false, true, false]",
              sub: "correct, but erase shifts O(n) cells",
            },
          ],
        },
      ],
    },
    {
      id: "skip-list-levels",
      name: "Skip list with levels",
      tagline: "A sorted linked list with express lanes: each node gets a random height, and searches descend level by level.",
      time: "O(log n) expected per operation",
      space: "O(n)",
      pseudocode: [
        "head = sentinel node; head.next has one slot per level",
        "prev(target):                    # last node with val < target, per level",
        "    prevs = [None] * levels(head)",
        "    cur = head",
        "    for level from top down to 0:",
        "        while cur.next[level] and cur.next[level].val < target:",
        "            cur = cur.next[level]    # skip forward on this level",
        "        prevs[level] = cur           # this level stops here",
        "    return prevs",
        "search(target):",
        "    node = prev(target)[0].next[0]",
        "    return node exists and node.val == target",
        "add(num):",
        "    level = 1 + coin flips (p = 1/2, capped at 16)",
        "    grow head.next until it has level slots",
        "    prevs = prev(num)",
        "    splice the new node after prevs[i] on levels 0..level-1",
        "erase(num):",
        "    prevs = prev(num); node = prevs[0].next[0]",
        "    if node missing or node.val != num: return False",
        "    unlink node on levels 0..len(node.next)-1; return True",
      ],
      code: `import random

class Node:
    def __init__(self, val, level):
        self.val = val
        self.next = [None] * level

class Skiplist:
    def __init__(self):
        self.head = Node(None, 1)       # sentinel, one level at first

    def _prev(self, target):
        prevs = [None] * len(self.head.next)
        cur = self.head
        for i in range(len(self.head.next) - 1, -1, -1):
            while cur.next[i] and cur.next[i].val < target:
                cur = cur.next[i]
            prevs[i] = cur
        return prevs

    def search(self, target):
        node = self._prev(target)[0].next[0]
        return node is not None and node.val == target

    def add(self, num):
        level = 1
        while level < 16 and random.random() < 0.5:
            level += 1
        while len(self.head.next) < level:
            self.head.next.append(None)
        node, prevs = Node(num, level), self._prev(num)
        for i in range(level):
            node.next[i] = prevs[i].next[i]
            prevs[i].next[i] = node

    def erase(self, num):
        prevs = self._prev(num)
        node = prevs[0].next[0]
        if node is None or node.val != num:
            return False
        for i in range(len(node.next)):
            prevs[i].next[i] = node.next[i]
        return True`,
      steps: [
        {
          title: "Sentinel head, one level",
          body:
            "`head` is a sentinel node owning one `next` pointer per level. With one level the structure is just a sorted linked list: `H → …`.\n\nA node created with `level = L` stores `L` next pointers and joins levels 0..L-1. Higher levels are express lanes; level 0 always contains everything.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H"],
              caption: "H = head sentinel · each cell's arrow is its next pointer",
            },
            {
              kind: "vars",
              label: "Skiplist",
              items: [
                { name: "levels", value: "1" },
                { name: "size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "add(1): coin → level 1",
          body:
            "`add` flips coins first: heads → one more level, tails → stop. Here: one level, so the node lives only on level 0.\n\nDescent before insert: at level 0, `H.next[0]` is `None`, so `None < 1` is false and `prev[0]` stays at `H`. Only then splice: `H → 1`.",
          pseudoLine: 17,
          codeLine: 34,
          visual: [
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1],
              states: { 1: "found" },
              pointers: [{ name: "prev[0]", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1", state: "active" },
                { name: "H.next[0]", value: "None" },
                { name: "size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "add(2): coin → level 2",
          body:
            "Two heads in a row → level 2, so `head.next` grows to two slots before anything else.\n\nDescent: level 1 is empty (`None < 2` false) → `prev[1] = H`; drop to level 0: `H.next[0] = 1` and `1 < 2` is true → step forward to 1; `1.next[0]` is `None` → `prev[0] = 1`. Then splice 2 after both.",
          pseudoLine: 17,
          codeLine: 34,
          visual: [
            {
              kind: "array",
              label: "level 1 (top)",
              values: ["H", 2],
              states: { 1: "found" },
              pointers: [{ name: "prev[1]", index: 0 }],
            },
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2],
              states: { 1: "visited", 2: "found" },
              pointers: [{ name: "prev[0]", index: 1 }],
            },
            { kind: "vars", items: [{ name: "level", value: "2", state: "active" }] },
          ],
        },
        {
          title: "add(3): level 1 slots in after 2",
          body:
            "Coin flips give level 1. Descent: level 1: `2 < 3` → step to 2, then `None` → `prev[1] = 2`; level 0 starts where level 1 stopped: `2.next[0]` is `None` → `prev[0] = 2`.\n\nSplice after 2 on level 0: `… → 2 → 3`.",
          pseudoLine: 17,
          codeLine: 34,
          visual: [
            {
              kind: "array",
              label: "level 1 (top)",
              values: ["H", 2],
              states: { 1: "visited" },
              pointers: [{ name: "prev[1]", index: 1 }],
            },
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2, 3],
              states: { 2: "visited", 3: "found" },
              pointers: [{ name: "prev[0]", index: 2 }],
            },
          ],
        },
        {
          title: "search(0): descend the levels",
          body:
            "Start at the top with `cur = H`. Level 1: `cur.next[1] = 2`, compute `2 < 0` → **false**, so we may not move right; `prev[1] = H`, drop a level.\n\nLevel 0: `cur.next[0] = 1`, compute `1 < 0` → **false** again; `prev[0] = H`. So far this is pure comparison - no decision about the target yet.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "level 1 (top)",
              values: ["H", 2],
              states: { 1: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2, 3],
              states: { 1: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "vars",
              label: "level by level",
              items: [
                { name: "level 1 · 2 < 0", value: "false → stay at H" },
                { name: "level 0 · 1 < 0", value: "false → stay at H" },
              ],
            },
          ],
        },
        {
          title: "Candidate 1 ≠ 0 → false",
          body:
            "Only now look at the candidate: `prev[0].next[0] = 1`. Compute `1 == 0` → false, so 0 is not in the list.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2, 3],
              states: { 1: "active" },
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "search(0) returned", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "add(4): coin → level 3, descend",
          body:
            "Three heads → level 3; `head.next` grows to three levels. Then find every `prev`, top-down:\n\nlevel 2: `None < 4` false → `prev[2] = H`; level 1: `2 < 4` true → move to 2, then `None` → `prev[1] = 2`; level 0: `3 < 4` true → move to 3, then `None` → `prev[0] = 3`.",
          pseudoLine: 16,
          codeLine: 31,
          visual: [
            {
              kind: "array",
              label: "level 2 (top)",
              values: ["H"],
              pointers: [{ name: "prev[2]", index: 0 }],
            },
            {
              kind: "array",
              label: "level 1",
              values: ["H", 2],
              states: { 1: "active" },
              pointers: [{ name: "prev[1]", index: 1 }],
            },
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2, 3],
              states: { 3: "active" },
              pointers: [{ name: "prev[0]", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "3", state: "active" },
                { name: "2 < 4", value: "true → move" },
                { name: "3 < 4", value: "true → move" },
              ],
            },
          ],
        },
        {
          title: "Splice 4 on three levels",
          body:
            "For `i = 2, 1, 0`: `node.next[i] = prev[i].next[i]`, then `prev[i].next[i] = node`. Level 2: `H → 4`; level 1: `2 → 4`; level 0: `3 → 4`.\n\nOne insertion, three pointer pairs - the express lanes can now jump over 1, 2, 3.",
          pseudoLine: 17,
          codeLine: 34,
          visual: [
            {
              kind: "array",
              label: "level 2 (top)",
              values: ["H", 4],
              states: { 1: "found" },
            },
            {
              kind: "array",
              label: "level 1",
              values: ["H", 2, 4],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2, 3, 4],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "search(1): descend, then match",
          body:
            "Compute the descent first: level 2 `4 < 1` false; level 1 `2 < 1` false; level 0 `1 < 1` false - every comparison fails, so all three `prev`s stay at `H`.\n\nOnly then compare the candidate: `H.next[0] = 1`, and `1 == 1` → **true**.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "level 2 (top)",
              values: ["H", 4],
              states: { 1: "compare" },
            },
            {
              kind: "array",
              label: "level 1",
              values: ["H", 2, 4],
              states: { 1: "compare" },
            },
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2, 3, 4],
              states: { 1: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "candidate equals target",
            },
          ],
        },
        {
          title: "erase(0): candidate is 1 → false",
          body:
            "`erase` reuses the same descent: `4 < 0`, `2 < 0`, `1 < 0` are all false, so every `prev` stays at `H`. The candidate is `H.next[0] = 1`.\n\nCompute `1 == 0` → false, so return `False` - nothing is unlinked.",
          pseudoLine: 20,
          codeLine: 40,
          visual: [
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 1, 2, 3, 4],
              states: { 1: "compare" },
              pointers: [{ name: "prev[0]", index: 0 }],
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "erase(0) returned", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "erase(1): unlink the 1",
          body:
            "Descent again: `4 < 1`, `2 < 1`, `1 < 1` are all false, so `prev[0] = H`. The candidate is 1 and this time `1 == 1` → true.\n\nUnlink on every level the node occupies (just level 0): `H.next[0] = node.next[0] = 2`. Return `True`.",
          pseudoLine: 21,
          codeLine: 42,
          visual: [
            {
              kind: "array",
              label: "level 2 (top)",
              values: ["H", 4],
            },
            {
              kind: "array",
              label: "level 1",
              values: ["H", 2, 4],
            },
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 2, 3, 4],
              states: { 0: "active", 1: "visited" },
              caption: "1 removed · H.next[0] now points to 2",
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "unlink and return True",
            },
          ],
        },
        {
          title: "search(1): 2 ≠ 1 → false",
          body:
            "After the erase, level 0 starts at 2: `2 < 1` is false, so we stop at `H`; the candidate is 2 and `2 == 1` is false.\n\nAll ten operations produced `[null, null, null, null, false, null, true, false, true, false]`, each in expected O(log n).",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "level 0 (bottom)",
              values: ["H", 2, 3, 4],
              states: { 1: "active" },
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, null, false, null, true, false, true, false]",
              sub: "O(log n) expected per operation · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};

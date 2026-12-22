import type { Lesson } from "../../lib/types";

export const distantBarcodes: Lesson = {
  question: 1054,
  statement:
    "You are given an array `barcodes`. Rearrange it so that no two adjacent barcodes are equal, and return the rearranged array. Any valid arrangement is accepted - it is guaranteed that at least one exists.",
  example: {
    input: "barcodes = [1,1,1,2,2,3,3]",
    output: "[1,2,1,3,1,2,3]",
    explanation: "No two neighbours are equal. Other valid answers exist too, e.g. [1,2,1,2,3,1,3].",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting", "Heap (Priority Queue)", "Counting"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Build the arrangement slot by slot, trying every barcode that differs from the last one - and undoing when stuck.",
      time: "O(kⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "counts = Counter(barcodes)",
        "result = []",
        "def place():",
        "    if len(result) == len(barcodes): return True",
        "    for v in counts:",
        "        if counts[v] > 0 and (not result or result[-1] != v):",
        "            counts[v] -= 1; result.append(v)",
        "            if place(): return True",
        "            result.pop(); counts[v] += 1     # undo",
        "    return False",
        "place()",
        "return result",
      ],
      code: `def rearrange_barcodes(barcodes):
    counts = Counter(barcodes)
    result = []

    def place():
        if len(result) == len(barcodes):
            return True
        for v in counts:
            if counts[v] > 0 and (not result or result[-1] != v):
                counts[v] -= 1
                result.append(v)
                if place():
                    return True
                result.pop()
                counts[v] += 1
        return False

    place()
    return result`,
      steps: [
        {
          title: "Count the copies first",
          body:
            "Before choosing anything, we need the remaining supply of each barcode: 1 appears 3 times, 2 and 3 twice each.\n\nThe arrangement has 7 slots, and every placement will decrement one of these counts.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "barcodes",
              values: [1, 1, 1, 2, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "slots", value: "7" }] },
          ],
        },
        {
          title: "Slot 0: place 1",
          body:
            "The first slot has no left neighbour, so the first candidate is always accepted: `counts[1] = 3 > 0` and there is no previous value to clash with.\n\nPlace 1 at index 0, then decrement: `counts[1] = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, "_", "_", "_", "_", "_", "_"],
              states: { 0: "active" },
              caption: "slots fill left to right",
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "last placed", value: "none" },
                { name: "counts[1] before", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Slot 1: 1 is blocked, 2 fits",
          body:
            "Run the check for each candidate before placing. For 1: `counts[1] = 2 > 0`, but `result[-1] = 1` - it would touch itself, skip. For 2: `counts[2] = 2 > 0` and `2 != 1` - it fits.\n\nPlace 2 at index 1: `counts[2]` drops to 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, "_", "_", "_", "_", "_"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "muted" },
                { key: "2", value: "1", state: "active" },
                { key: "3", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "last placed", value: "1" },
                { name: "1 == last?", value: "yes → skip" },
                { name: "2 == last?", value: "no → place" },
              ],
            },
          ],
        },
        {
          title: "Keep going: 1, then 2",
          body:
            "The same rule repeats: last is 2, so 1 is allowed; last is 1, so 2 is allowed.\n\n`result = [1, 2, 1, 2]`, and 2 is exhausted - its count is 0.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 2, "_", "_", "_"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Slots 4-5: 1, then 3",
          body:
            "Slot 4: last is 2 → 1 fits, count 1 → 0. Slot 5: last is 1 → 2 is empty, so 3 fits, count 2 → 1.\n\nSix slots are filled: `[1, 2, 1, 2, 1, 3]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 2, 1, 3, "_"],
              states: { 4: "visited", 5: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Slot 6: dead end → undo",
          body:
            "The only barcode left is 3, but the last placed is also 3 - no candidate passes, so `place()` returns False.\n\nThe recursion undoes the 3 it just placed: pop it and restore its count to 2.",
          pseudoLine: 9,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Exponential worst case",
            text: "A dead end forces the search to redo whole subtrees. With many distinct values this explodes, while the next two approaches finish in a single pass.",
          },
          visual: [
            {
              kind: "array",
              label: "result (after undo)",
              values: [1, 2, 1, 2, 1, 3, "_"],
              states: { 5: "out" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "2", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "place() at slot 6", value: "False" }] },
          ],
        },
        {
          title: "Retry: swap 1 for 3 at slot 4",
          body:
            "The dead end unwinds one more level: the 1 at slot 4 is popped (count back to 1) and the loop tries the next candidate, 3 - different from the 2 on its left, so it is placed.\n\n`result = [1, 2, 1, 2, 3]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 2, 3, "_", "_"],
              states: { 4: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Finish: 1 and 3",
          body:
            "Two slots remain: 1 (last is 3), then 3 (last is 1). Every slot is filled, so `place()` returns True all the way up the recursion.\n\nThe answer is `[1, 2, 1, 2, 3, 1, 3]` - valid, but found by blind trial and error.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 2, 3, 1, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              caption: "no two neighbours are equal",
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 1, 2, 3, 1, 3]",
              sub: "one of several valid arrangements",
            },
          ],
        },
      ],
    },
    {
      id: "sort-fill-slots",
      name: "Most frequent first, every other slot",
      tagline: "Fill the even slots with the most frequent barcode, then the odd slots - equal values can never touch.",
      time: "O(n + k log k)",
      space: "O(n)",
      pseudocode: [
        "counts = Counter(barcodes)",
        "items = sorted by count, largest first",
        "result = [0] * len(barcodes)",
        "i = 0",
        "for value, cnt in items:",
        "    repeat cnt times:",
        "        result[i] = value",
        "        i += 2",
        "        if i >= len(result): i = 1",
        "return result",
      ],
      code: `def rearrange_barcodes(barcodes):
    counts = Counter(barcodes)
    items = sorted(counts.items(), key=lambda kv: -kv[1])
    result = [0] * len(barcodes)
    i = 0
    for value, cnt in items:
        for _ in range(cnt):
            result[i] = value
            i += 2
            if i >= len(result):
                i = 1
    return result`,
      steps: [
        {
          title: "Sort the counts, biggest first",
          body:
            "Counting gives 1×3, 2×2, 3×2. Sort the (value, count) pairs by count, largest first: `[(1, 3), (2, 2), (3, 2)]`.\n\nThe most frequent value is the only one that can be forced to touch itself, so it gets first pick of the slots.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "order", value: "1×3 · 2×2 · 3×2" }] },
          ],
        },
        {
          title: "Most frequent fills the even slots",
          body:
            "Write 1 into slots 0, 2 and 4 - each write jumps `i` by 2. Equal values are now 2 apart, so they can never be neighbours.\n\nAfter three writes `i = 6`, the next free slot.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, "_", 1, "_", 1, "_", "_"],
              states: { 0: "visited", 2: "visited", 4: "active" },
              pointers: [{ name: "i", index: 6 }],
              caption: "i = next slot to write",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "1" },
                { name: "copies", value: "3" },
                { name: "i", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Write 2 at slot 6, then i += 2",
          body:
            "The next value is 2: write it at slot 6, then `i = 6 + 2 = 8`.\n\nCompute first: 8 is past the last index 6 - the write pointer has run off the end.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, "_", 1, "_", 1, "_", 2],
              states: { 6: "active" },
            },
            { kind: "calc", label: "i after the write", left: "6", op: "+", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "len(result)", value: "7" }] },
          ],
        },
        {
          title: "8 ≥ 7 → wrap i to 1",
          body:
            "The check fails, so `i` wraps back to 1 - the first odd slot. From here values land every second slot again.\n\nEvens first, then odds: that is the whole trick.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "≥",
              right: "7",
              result: "wrap",
              verdict: "too-big",
              verdictText: "8 is past the end → i = 1",
            },
            {
              kind: "array",
              label: "result",
              values: [1, "_", 1, "_", 1, "_", 2],
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Fill the rest: 2, 3, 3",
          body:
            "Write 2 at slot 1 (i = 3), then 3 at slots 3 and 5 (i = 7, wraps again). Every cell is filled: `[1, 2, 1, 3, 1, 3, 2]`.\n\nCheck the neighbours: 1-2, 2-1, 1-3, 3-1, 1-3, 3-2 - all different.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 3, 1, 3, 2],
              states: { 1: "visited", 3: "visited", 5: "visited" },
              caption: "all seven slots written",
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the arrangement",
          body:
            "Every value was written exactly `cnt` times, and equal values always landed 2 slots apart - or wrapped from the end to the start, never next to each other.\n\nSorting k distinct values costs O(k log k) and each slot is written once: O(n + k log k), no heap needed.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the most frequent goes first",
            text: "A valid arrangement exists, so the largest count is at most ceil(n/2) - exactly the number of even slots. The most frequent value fills them all, and everything else fits in the gaps.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 1, 3, 1, 3, 2]",
              sub: "O(n + k log k) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap by count",
      tagline: "Always place the two most frequent barcodes next to each other, then push them back with one copy less.",
      time: "O(n log k)",
      space: "O(k)",
      pseudocode: [
        "counts = Counter(barcodes)",
        "heap = [(-cnt, v) for v, cnt in counts.items()]",
        "heapify(heap)              # largest count on top",
        "result = []",
        "while len(heap) >= 2:",
        "    c1, v1 = pop(heap)",
        "    c2, v2 = pop(heap)",
        "    result += [v1, v2]",
        "    if c1 + 1 < 0: push(heap, (c1 + 1, v1))",
        "    if c2 + 1 < 0: push(heap, (c2 + 1, v2))",
        "if heap: result.append(heap[0][1])",
        "return result",
      ],
      code: `import heapq

def rearrange_barcodes(barcodes):
    counts = Counter(barcodes)
    heap = [(-cnt, v) for v, cnt in counts.items()]
    heapq.heapify(heap)
    result = []
    while len(heap) >= 2:
        c1, v1 = heapq.heappop(heap)
        c2, v2 = heapq.heappop(heap)
        result += [v1, v2]
        if c1 + 1 < 0:
            heapq.heappush(heap, (c1 + 1, v1))
        if c2 + 1 < 0:
            heapq.heappush(heap, (c2 + 1, v2))
    if heap:
        result.append(heap[0][1])
    return result`,
      steps: [
        {
          title: "Count, then heapify",
          body:
            "The heap stores `(-count, value)` tuples so the smallest tuple - the largest count - sits on top. With counts 1→3, 2→2, 3→2, the top is barcode 1.\n\nEvery round will pop the two most frequent barcodes.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "max-heap by count (value → copies)",
              entries: [
                { key: "1", value: "3", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "heap of (-cnt, v)", value: "(-3,1) (-2,2) (-2,3)" }] },
          ],
        },
        {
          title: "Round 1: pop the two largest",
          body:
            "Pop twice: 1 with 3 copies, then 2 with 2 copies. They are the two most frequent values - and since each value appears once in the heap, they are guaranteed to differ, so they can sit side by side.\n\n`c1 = -3, c2 = -2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(3, 1) and (2, 2)" },
                { name: "heap now", value: "(2, 3), (1, 2)" },
              ],
            },
            {
              kind: "hash",
              label: "max-heap after two pops",
              entries: [
                { key: "3", value: "2", state: "active" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Place the pair, push one less back",
          body:
            "Append both to the result: `[1, 2]`. Then push each back with one copy fewer: 1 returns as count 2, 2 as count 1.\n\nThe heap is `(2, 1), (2, 3), (1, 2)` - the top is 1 again.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, "_", "_", "_", "_", "_"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "max-heap",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "3", value: "2" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 2: pop 1 and 3",
          body:
            "The two largest counts are both 2 - tie broken by value: pop 1 then 3. Append → `[1, 2, 1, 3]`, then push back 1 and 3 with count 1.\n\nHeap: `(1, 1), (1, 2), (1, 3)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 3, "_", "_", "_"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "max-heap",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 3: pop 1 and 2",
          body:
            "All counts are 1, so the tuples order by value: pop 1 then 2. Append → `[1, 2, 1, 3, 1, 2]`. Nothing is pushed back because both counts drop to 0.\n\nOne entry remains: 3 with 1 copy.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 3, 1, 2, "_"],
              states: { 4: "visited", 5: "active" },
            },
            {
              kind: "hash",
              label: "max-heap",
              entries: [{ key: "3", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Append the leftover, return",
          body:
            "The loop needs two items, so it stops with 3 still in the heap - append it. It cannot clash: it is a different value from the 2 just placed.\n\nEvery barcode enters and leaves the heap once: O(n log k).",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 1, 3, 1, 2, 3],
              states: { 6: "active" },
              caption: "no two neighbours are equal",
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 1, 3, 1, 2, 3]",
              sub: "O(n log k) time · O(k) space",
            },
          ],
        },
      ],
    },
  ],
};

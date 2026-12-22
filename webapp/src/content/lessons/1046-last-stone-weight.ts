import type { Lesson } from "../../lib/types";

export const lastStoneWeight: Lesson = {
  question: 1046,
  statement:
    "You are given an array `stones` where `stones[i]` is the weight of the i-th stone. On each turn, pick the two heaviest stones and smash them together: if they weigh the same both are destroyed, otherwise the lighter one is destroyed and the heavier becomes `heavy - light`. Return the weight of the last remaining stone, or 0 if none remain.",
  example: {
    input: "stones = [2,7,4,1,8,1]",
    output: "1",
    explanation:
      "8 and 7 become 1, then 4 and 2 become 2, then 2 and 1 become 1, then 1 and 1 vanish, and finally 1 and 0 become 1.",
  },
  tags: ["Array", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "resort-each-round",
      name: "Re-sort every round",
      tagline: "The literal rules: sort, pop the two heaviest, push back their difference, repeat.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "while len(stones) > 1:",
        "    stones.sort()",
        "    heavy = stones.pop()",
        "    light = stones.pop()",
        "    if heavy != light:",
        "        stones.append(heavy - light)",
        "return stones[0] if stones else 0",
      ],
      code: `def last_stone_weight(stones):
    stones = stones[:]
    while len(stones) > 1:
        stones.sort()
        heavy = stones.pop()
        light = stones.pop()
        if heavy != light:
            stones.append(heavy - light)
    return stones[0] if stones else 0`,
      steps: [
        {
          title: "Six stones, five smashes",
          body:
            "Each smash consumes two stones and puts back at most one, so the count drops by exactly one per round: from 6 stones to 1 takes 5 rounds.\n\nTo find the two heaviest we sort first - after `stones.sort()` they are always the **last two cells**.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [2, 7, 4, 1, 8, 1],
              states: { 1: "compare", 4: "active" },
              caption: "the two heaviest are 8 and 7 - sorting will put them at the end",
            },
            {
              kind: "vars",
              items: [
                { name: "stones left", value: "6" },
                { name: "rounds left", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Sort → [1,1,2,4,7,8]",
          body:
            "After sorting, the heaviest stone sits at the end and the second heaviest right before it.\n\nFrom now on, calling `pop()` twice always removes the two heaviest stones - no searching needed.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "stones (sorted)",
              values: [1, 1, 2, 4, 7, 8],
              states: { 4: "compare", 5: "active" },
              pointers: [
                { name: "light", index: 4 },
                { name: "heavy", index: 5, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Pop 8, then 7",
          body:
            "`stones.pop()` returns and removes 8 - the heaviest. The next pop returns 7 - the second heaviest.\n\nThe list is back to four stones: `[1,1,2,4]`, and the two weights are held in `heavy` and `light`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 2, 4, 7, 8],
              states: { 4: "out", 5: "out" },
              caption: "popped from the end",
            },
            {
              kind: "vars",
              items: [
                { name: "heavy", value: "8" },
                { name: "light", value: "7" },
                { name: "stones", value: "[1,1,2,4]" },
              ],
            },
          ],
        },
        {
          title: "8 vs 7: not equal",
          body:
            "Before touching the list, compare the two popped weights: `8 != 7` is True.\n\nSo the lighter stone is destroyed and the heavier one survives with their difference.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "8", op: "≠", right: "7", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "heavy", value: "8" },
                { name: "light", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Survivor weighs 8 − 7 = 1",
          body:
            "Now compute the difference: `8 - 7 = 1`, and append it to the list.\n\nThe list is `[1,1,2,4,1]` - unsorted again, which is exactly why the loop sorts at the top of every round.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "7", result: "1" },
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 2, 4, 1],
              states: { 4: "active" },
              caption: "the new stone lands at the end",
            },
          ],
        },
        {
          title: "Round 2: sort → 4 and 2 on top",
          body:
            "Sorting again gives `[1,1,1,2,4]`, so the next pair is 4 and 2.\n\nPop both: `heavy = 4`, `light = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "stones (sorted)",
              values: [1, 1, 1, 2, 4],
              states: { 3: "compare", 4: "active" },
              pointers: [
                { name: "light", index: 3 },
                { name: "heavy", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "4 − 2 = 2 → append",
          body:
            "Compute the difference first: `4 - 2 = 2`. Since 4 and 2 differ, append 2.\n\nThe list becomes `[1,1,1,2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 1, 2],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "2 − 1 = 1 → append",
          body:
            "From `[1,1,1,2]` pop 2 and 1: `2 - 1 = 1`, so append 1.\n\nThe list is `[1,1,1]` - three equal stones.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 1],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "1 = 1 → both vanish",
          body:
            "Pop the last two: `1 - 1 = 0`. They are equal, so the `if` is false and **nothing** is appended.\n\nOne stone remains, so the loop ends.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "equal → both destroyed",
            },
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 1],
              states: { 1: "out", 2: "out", 0: "found" },
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only the stone of weight 1 is left, so `stones[0] = 1` is returned.\n\nThe answer is correct, but sorting the whole list every round is wasteful - the next approaches keep the list ordered for less work.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "the last stone weighs 1" },
          ],
        },
      ],
    },
    {
      id: "insort",
      name: "Keep it sorted with bisect",
      tagline: "Sort once, then insert each new stone straight into its place instead of re-sorting.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "stones.sort()",
        "while len(stones) > 1:",
        "    heavy = stones.pop()",
        "    light = stones.pop()",
        "    if heavy != light:",
        "        insort(stones, heavy - light)",
        "return stones[0] if stones else 0",
      ],
      code: `import bisect

def last_stone_weight(stones):
    stones = sorted(stones)
    while len(stones) > 1:
        heavy = stones.pop()
        light = stones.pop()
        if heavy != light:
            bisect.insort(stones, heavy - light)
    return stones[0] if stones else 0`,
      steps: [
        {
          title: "Sort once, stay sorted",
          body:
            "The previous approach re-sorted the whole list every round. But each round changes only one element - so keep the list sorted and **insert** the new stone where it belongs.\n\n`bisect.insort` finds the position with binary search and shifts the rest right, all in one call.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "stones (sorted)",
              values: [1, 1, 2, 4, 7, 8],
              pointers: [
                { name: "light", index: 4 },
                { name: "heavy", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "sorted once", value: "yes", state: "found" }],
            },
          ],
        },
        {
          title: "Pop 8 and 7; 8 − 7 = 1",
          body:
            "The two heaviest are still the last two cells: pop 8, then 7, and compute `8 - 7 = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 2, 4, 7, 8],
              states: { 4: "out", 5: "out" },
            },
            { kind: "calc", left: "8", op: "−", right: "7", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "heavy", value: "8" },
                { name: "light", value: "7" },
              ],
            },
          ],
        },
        {
          title: "insort(1) → [1,1,1,2,4]",
          body:
            "Insert 1 into `[1,1,2,4]`: binary search finds position 2 (after the two 1s), and the 2 and 4 shift right.\n\nThe list stays sorted with no full sort - one O(n) shift instead.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 1, 2, 4],
              states: { 2: "active" },
              caption: "the inserted 1 sits between 1 and 2",
            },
          ],
        },
        {
          title: "Next round: 4 and 2 → 2",
          body:
            "Pop 4 and 2, compute `4 - 2 = 2`, then insort 2 - it lands right after the three 1s.\n\nList: `[1,1,1,2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 1, 2],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "Next round: 2 and 1 → 1",
          body:
            "Pop 2 and 1, compute `2 - 1 = 1`, and insert it.\n\nList: `[1,1,1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 1],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "1 and 1 → equal, nothing inserted",
          body:
            "Pop two 1s: `1 - 1 = 0`. Since they are equal the `if` is skipped - no insert at all.\n\nOne stone is left, so the loop ends.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "equal → both destroyed",
            },
            {
              kind: "array",
              label: "stones",
              values: [1, 1, 1],
              states: { 1: "out", 2: "out", 0: "found" },
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The single remaining stone weighs 1. Every round now costs one O(n) insert instead of a whole sort - better, but the insert still shifts the list every time.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "stones", values: [1], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "1", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap",
      tagline: "A heap gives the two heaviest in O(log n) - no sorting, no shifting.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [-x for x in stones]      # max-heap via negatives",
        "heapify(heap)",
        "repeat len(stones) - 1 times:",
        "    heavy = -heappop(heap)",
        "    light = -heappop(heap)",
        "    heappush(heap, -(heavy - light))",
        "return -heap[0]",
      ],
      code: `import heapq

def last_stone_weight(stones):
    heap = [-x for x in stones]
    heapq.heapify(heap)
    for _ in range(len(stones) - 1):
        heavy = -heapq.heappop(heap)
        light = -heapq.heappop(heap)
        heapq.heappush(heap, -(heavy - light))
    return -heap[0]`,
      steps: [
        {
          title: "Negate → a max-heap is a min-heap of negatives",
          body:
            "Python's `heapq` is a **min**-heap, so the smallest value is always at index 0. Store the negatives instead: the smallest negative is the largest stone.\n\nAfter `heapify`, the heap array is `[-8,-7,-4,-1,-2,-1]`. The root -8 means the heaviest stone weighs 8; its children are the next level of the heap tree.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "heap (shown as positives)",
              values: [8, 7, 4, 1, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
              caption: "level order: children of i are 2i+1 and 2i+2 · stored as [-8,-7,-4,-1,-2,-1]",
            },
            {
              kind: "vars",
              items: [
                { name: "heap[0]", value: "-8 → 8" },
                { name: "size", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Pop 8, then 7",
          body:
            "`heappop` returns the smallest negative -8, so `heavy = 8`. The next pop returns -7, so `light = 7`.\n\nEach pop sifts the tree down in O(log n). Four stones remain: `[4,2,1,1]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [4, 2, 1, 1],
              states: { 0: "active" },
              caption: "after both pops · root is now 4",
            },
            {
              kind: "vars",
              items: [
                { name: "heavy", value: "8" },
                { name: "light", value: "7" },
              ],
            },
          ],
        },
        {
          title: "8 − 7 = 1 → push it",
          body:
            "Compute `8 - 7 = 1` first. Then push -1: it is appended at the end and sifts up - here it stays a leaf because its parent is -2.\n\nThe heap is `[4,2,1,1,1]` - one stone fewer than at the start.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "7", result: "1" },
            {
              kind: "array",
              label: "heap",
              values: [4, 2, 1, 1, 1],
              states: { 4: "active" },
              caption: "1 pushed in · 5 stones",
            },
          ],
        },
        {
          title: "Round 2: 4 − 2 = 2 → push",
          body:
            "Pop 4, pop 2, compute `4 - 2 = 2`. Pushing -2 sifts up past -1 to the root.\n\nHeap: `[2,1,1,1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "array",
              label: "heap",
              values: [2, 1, 1, 1],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Round 3: 2 − 1 = 1 → push",
          body:
            "Pop 2, pop 1, compute `2 - 1 = 1`, push it.\n\nHeap: `[1,1,1]` - all equal now.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "array",
              label: "heap",
              values: [1, 1, 1],
            },
          ],
        },
        {
          title: "Round 4: 1 − 1 = 0 → push 0",
          body:
            "The two heaviest are both 1: `1 - 1 = 0`. The code still pushes the 0 - unlike the sort version, the heap always keeps one element.\n\nHeap: `[1,0]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "array",
              label: "heap",
              values: [1, 0],
            },
          ],
        },
        {
          title: "Round 5: 1 − 0 = 1 → push",
          body:
            "Last round: pop 1 and 0, compute `1 - 0 = 1`, push it.\n\nHeap: `[1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            { kind: "array", label: "heap", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Return 1",
          body:
            "`-heap[0] = -(-1) = 1` is the last stone's weight.\n\nEvery stone enters and leaves the heap once, each operation O(log n) - so n rounds cost O(n log n), the best of the three approaches.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [1],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

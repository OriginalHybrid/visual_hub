import type { Lesson } from "../../lib/types";

export const maximumScoreFromRemovingStones: Lesson = {
  question: 1753,
  statement:
    "You have three piles of stones with `a`, `b` and `c` stones. In one move you pick two non-empty piles, remove one stone from each, and score 1 point. The game ends when at most one pile is non-empty - return the maximum score you can collect.",
  example: {
    input: "a = 2, b = 4, c = 6",
    output: "6",
    explanation:
      "The biggest pile (6) is no larger than the other two together (2 + 4), so every stone can be paired: 12 stones → 6 moves.",
  },
  tags: ["Math", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "sort-and-simulate",
      name: "Sort and simulate",
      tagline: "Always knock down the two tallest piles - sort, remove, repeat.",
      time: "O(k) · k moves",
      space: "O(1)",
      pseudocode: [
        "score = 0",
        "while at least two piles are non-empty:",
        "    sort the piles ascending",
        "    remove one stone from the two largest",
        "    score += 1",
        "return score",
      ],
      code: `def maximum_score(a, b, c):
    piles = [a, b, c]
    score = 0
    while sorted(piles)[1] > 0:
        piles.sort()
        piles[1], piles[2] = piles[1] - 1, piles[2] - 1
        score += 1
    return score`,
      steps: [
        {
          title: "Start with the three piles",
          body:
            "Only the pile sizes matter, so keep them in a list together with a running `score`.\n\nEvery move lowers two piles by one - the only question is which two.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "piles", values: [2, 4, 6], caption: "a = 2 · b = 4 · c = 6" },
            { kind: "vars", items: [{ name: "score", value: "0" }] },
          ],
        },
        {
          title: "Can we still move?",
          body:
            "A move needs **two** non-empty piles. Once the piles are sorted that is exactly `piles[1] > 0` - the second largest pile.\n\nHere `sorted(piles)[1] = 4`, so the loop body runs.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [2, 4, 6],
              states: { 1: "active" },
              caption: "second largest = 4 > 0 → keep playing",
            },
          ],
        },
        {
          title: "Sort smallest → largest",
          body:
            "Sorting puts the two piles a move may use at the end: indexes 1 and 2.\n\n`[2, 4, 6]` is already sorted, but the line runs on every iteration.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [2, 4, 6],
              states: { 0: "muted", 1: "active", 2: "active" },
              pointers: [
                { name: "second", index: 1 },
                { name: "largest", index: 2, tone: "mint" },
              ],
              caption: "the two piles a move may use",
            },
          ],
        },
        {
          title: "Move 1: drop 6 and 4",
          body:
            "Remove one stone from each of the two largest piles: `6 − 1 = 5` and `4 − 1 = 3`.\n\nThe score goes up by one and the piles become `[2, 3, 5]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "piles before", values: [2, 4, 6], states: { 1: "active", 2: "active" } },
            { kind: "calc", label: "largest", left: "6", op: "−", right: "1", result: "5" },
            { kind: "calc", label: "second", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "score", value: "1" }] },
          ],
        },
        {
          title: "Move 2: the loop repeats",
          body:
            "The piles are now `[2, 3, 5]`. Sort (still sorted) and remove from 5 and 3: `5 − 1 = 4`, `3 − 1 = 2`.\n\nScore 2, piles `[2, 2, 4]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "piles before", values: [2, 3, 5], states: { 1: "active", 2: "active" } },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "score", value: "2" }] },
          ],
        },
        {
          title: "The last four moves",
          body:
            "Nothing new happens - keep removing from the two tallest piles until only one is non-empty.\n\n`[2,2,4] → [1,2,3]`, `[1,2,3] → [1,1,2]`, `[1,1,2] → [0,1,1]`, `[0,1,1] → [0,0,0]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [0, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "after move 6",
            },
            {
              kind: "vars",
              label: "score after each move",
              items: [
                { name: "move 3", value: "3" },
                { name: "move 4", value: "4" },
                { name: "move 5", value: "5" },
                { name: "move 6", value: "6" },
              ],
            },
          ],
        },
        {
          title: "No pair left → return 6",
          body: "Now `sorted([0, 0, 0])[1] = 0`, so the loop stops and the function returns `score = 6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "piles", values: [0, 0, 0], states: { 0: "out", 1: "out", 2: "out" } },
            { kind: "answer", label: "return", value: "6", sub: "6 moves - every stone paired" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap simulation",
      tagline: "Keep the piles in a heap so the two largest are always one pop away.",
      time: "O(k log 3) = O(k)",
      space: "O(1)",
      pseudocode: [
        "heap = negatives of the non-zero piles",
        "score = 0",
        "while the heap holds at least two piles:",
        "    x = largest pile (pop)",
        "    y = second largest pile (pop)",
        "    score += 1",
        "    push x − 1 if it is still > 0",
        "    push y − 1 if it is still > 0",
        "return score",
      ],
      code: `import heapq
def maximum_score(a, b, c):
    heap = [-x for x in (a, b, c) if x > 0]
    heapq.heapify(heap)
    score = 0
    while len(heap) >= 2:
        x = -heapq.heappop(heap)
        y = -heapq.heappop(heap)
        if x > 1:
            heapq.heappush(heap, -(x - 1))
        if y > 1:
            heapq.heappush(heap, -(y - 1))
        score += 1
    return score`,
      steps: [
        {
          title: "Negate, then heapify",
          body:
            "`heapq` is a **min**-heap, so store `-pile`: the smallest stored number is then the biggest pile. Empty piles are dropped - they can never be used.\n\n`[-2, -4, -6]` heapifies to a heap whose top is `-6`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "heap (negated)",
              values: [-6, -4, -2],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
              caption: "−6 is the smallest → 6 is the largest pile",
            },
            { kind: "vars", items: [{ name: "score", value: "0" }] },
          ],
        },
        {
          title: "Pop the two largest piles",
          body:
            "Pop twice: `-6` and `-4`. Negating back gives `x = 6` and `y = 4`.\n\nOnly pile `2` stays in the heap until the leftovers are pushed back.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "max-heap (logical view)",
              values: [6, 4, 2],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "x", value: "6" }, { name: "y", value: "4" }] },
          ],
        },
        {
          title: "Push back 5 and 3",
          body:
            "Each popped pile loses one stone: `6 − 1 = 5` and `4 − 1 = 3`. Both are still positive, so both go back in.\n\nScore 1, heap `[5, 3, 2]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "array",
              label: "heap (logical view)",
              values: [5, 3, 2],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "vars", items: [{ name: "score", value: "1" }] },
          ],
        },
        {
          title: "Move 2: pop 5 and 3",
          body:
            "The top is now 5 and the next is 3: `x = 5`, `y = 3`.\n\nSubtract one from each and push back `4` and `2` - the heap becomes `[4, 2, 2]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "max-heap (logical view)",
              values: [5, 3, 2],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "score", value: "2" }] },
          ],
        },
        {
          title: "Moves 3 and 4",
          body:
            "Same recipe. Move 3 pops 4 and 2, pushes 3 and 1 → heap `[3, 2, 1]`, score 3.\n\nMove 4 pops 3 and 2, pushes 2 and 1 → heap `[2, 1, 1]`, score 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "heap before move 3", values: [4, 2, 2], states: { 0: "active", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "after move 3", value: "[3, 2, 1] · score 3" },
                { name: "after move 4", value: "[2, 1, 1] · score 4" },
              ],
            },
          ],
        },
        {
          title: "Moves 5 and 6",
          body:
            "Move 5 pops 2 and 1, pushes only `1` (the other pile hits 0) → heap `[1, 1]`, score 5.\n\nMove 6 pops 1 and 1, pushes nothing → heap empty, score 6.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "heap before move 5", values: [2, 1, 1], states: { 0: "active", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "after move 5", value: "[1, 1] · score 5" },
                { name: "after move 6", value: "[] · score 6" },
              ],
            },
          ],
        },
        {
          title: "Fewer than two piles → return 6",
          body: "The loop condition `len(heap) >= 2` fails on the empty heap, so the function returns `score = 6`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "same answer as the simulation" }],
        },
      ],
    },
    {
      id: "math",
      name: "Math in O(1)",
      tagline: "The answer is the smaller of two upper bounds: half the stones, or the stones outside the biggest pile.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "total = a + b + c",
        "biggest = max(a, b, c)",
        "others = total − biggest",
        "return min(total // 2, others)",
      ],
      code: `def maximum_score(a, b, c):
    total = a + b + c
    biggest = max(a, b, c)
    others = total - biggest
    return min(total // 2, others)`,
      steps: [
        {
          title: "Add up all the stones",
          body:
            "Every bound below is built from the total number of stones.\n\n`total = 2 + 4 + 6 = 12`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "piles", values: [2, 4, 6], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "calc", label: "total", left: "2 + 4", op: "+", right: "6", result: "12" },
          ],
        },
        {
          title: "Find the biggest pile",
          body:
            "The largest pile is the only one that can run out of partners.\n\n`biggest = max(2, 4, 6) = 6`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "piles", values: [2, 4, 6], states: { 0: "muted", 1: "muted", 2: "active" } },
            { kind: "vars", items: [{ name: "biggest", value: "6" }] },
          ],
        },
        {
          title: "Each move needs a stone outside the biggest pile",
          body:
            "A move uses two piles, so at most one of them is the biggest pile - at least one stone always comes from the others.\n\nThat caps the score at `others = 12 − 6 = 6`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "piles", values: [2, 4, 6], states: { 0: "compare", 1: "compare", 2: "active" } },
            { kind: "calc", label: "others = total − biggest", left: "12", op: "−", right: "6", result: "6" },
          ],
        },
        {
          title: "Each move also removes two stones",
          body:
            "No move can remove more than two stones, so the score can never exceed half the total (rounded down).\n\n`total // 2 = 12 // 2 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "piles", values: [2, 4, 6] },
            { kind: "calc", label: "half the stones", left: "12", op: "//", right: "2", result: "6" },
          ],
        },
        {
          title: "When one pile dominates",
          body:
            "The second bound is the real one when a single pile is huge. With `a = 1, b = 1, c = 10`: `others = 2`, so `min(12 // 2, 2) = 2` - the big pile can only be paired twice.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "piles", values: [1, 1, 10], states: { 0: "compare", 1: "compare", 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "total", value: "12" },
                { name: "biggest", value: "10" },
                { name: "others", value: "2" },
                { name: "min(6, 2)", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Both bounds meet at 6",
          body:
            "Here the 6 can always find a partner among 4 and 2, so both bounds are reachable: `min(6, 6) = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the smaller bound is always achievable",
            text:
              "If the big pile dominates, pair it with the others until they run out - that is exactly `others` moves. Otherwise the piles can be kept balanced enough to pair every stone, giving `total // 2` moves.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total // 2", value: "6" },
                { name: "others", value: "6" },
                { name: "min", value: "6", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "min(6, 6)" },
          ],
        },
      ],
    },
  ],
};

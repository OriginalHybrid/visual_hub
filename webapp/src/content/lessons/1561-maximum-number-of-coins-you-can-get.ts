import type { Lesson } from "../../lib/types";

export const maximumNumberOfCoinsYouCanGet: Lesson = {
  question: 1561,
  statement:
    "There are `3n` piles of coins. In each round you choose any 3 piles: Alice takes the largest, you take the second largest, and Bob takes the smallest. After `n` rounds every pile is gone. Return the maximum number of coins you can collect.",
  example: {
    input: "piles = [2,4,1,2,7,8]",
    output: "9",
    explanation: "Take (2, 7, 8) first to collect 7, then (1, 2, 4) to collect 2 - total 7 + 2 = 9.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "try-every-grouping",
      name: "Try every grouping",
      tagline: "Fix one triple, recurse on the rest, keep the best total. Correct but exponential.",
      time: "O((3n)!)",
      space: "O(n)",
      pseudocode: [
        "best(rest):",
        "    if rest is empty: return 0",
        "    a = rest[0], others = rest[1:]",
        "    top = 0",
        "    for every pair (i, j) in others:",
        "        triple = sorted(a, others[i], others[j])",
        "        left = others without i and j",
        "        top = max(top, triple[1] + best(left))",
        "    return top",
        "return best(piles)",
      ],
      code: `def max_coins(piles):
    def best(rest):
        if not rest:
            return 0
        a, others = rest[0], rest[1:]
        top = 0
        for i in range(len(others)):
            for j in range(i + 1, len(others)):
                triple = sorted([a, others[i], others[j]])
                left = others[:i] + others[i + 1:j] + others[j + 1:]
                top = max(top, triple[1] + best(left))
        return top
    return best(piles)`,
      steps: [
        {
          title: "Every grouping is legal",
          body:
            "With `3n` piles there are `n` rounds, and we may group the piles into triples any way we like. The brute force simply tries all of them: fix a first triple, recurse on what is left, keep the best total.\n\nFor these 6 piles that is 10 complete groupings - small enough to watch.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "piles", values: [2, 4, 1, 2, 7, 8] },
            { kind: "frames", label: "call stack", frames: [{ name: "best", args: "[2,4,1,2,7,8]", state: "active" }] },
          ],
        },
        {
          title: "First triple: (2, 4, 1)",
          body:
            "Take `a = 2` and the first pair from `others`: 4 and 1. Sorted, the triple is `[1, 2, 4]` - Alice grabs 4, you get the middle pile 2, Bob gets 1.\n\nThis choice earns 2 coins so far.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [2, 4, 1, 2, 7, 8],
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "you get", value: "2" }] },
          ],
        },
        {
          title: "Three piles left: recurse",
          body:
            "Remove the chosen piles and solve the smaller game: `best([2, 7, 8])` is pushed on the call stack.\n\nSmaller input, same rules - the recursion does the rest.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "left", values: [2, 7, 8] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "[2,7,8]", state: "active" },
                { name: "best", args: "[2,4,1,2,7,8]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Only triple left: you get 7",
          body:
            "With `[2, 7, 8]` there is exactly one triple. Sorted `[2, 7, 8]`, so you take 7 and the call returns 7.\n\nThe outer total is `2 + 7 = 9`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [2, 7, 8],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "[2,7,8] → 7", state: "returning" },
                { name: "best", args: "[2,4,1,2,7,8]", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "7", result: "9" },
          ],
        },
        {
          title: "Another grouping scores less",
          body:
            "Try a different first triple, `(2, 8, 4)`: you get 4, and `best([1, 2, 7])` returns 2 - a total of 6.\n\n`top` keeps the maximum, 9, so this branch is discarded.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "[1,2,7] → 2", state: "done" },
                { name: "best", args: "[2,4,1,2,7,8] · top=9", state: "active" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6", verdictText: "6 < 9, discarded" },
            { kind: "vars", items: [{ name: "top", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Best over all groupings: 9",
          body:
            "The recursion tries every triple choice and every continuation, so the returned maximum is exact.\n\nIt is also exponential - which is why the next approach uses the structure of the game instead.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "exhaustive search" }],
        },
      ],
    },
    {
      id: "greedy-two-pointers",
      name: "Greedy simulation",
      tagline: "Feed Bob the smallest pile, Alice the largest, and take the second largest yourself each round.",
      time: "O(m log m)",
      space: "O(1)",
      pseudocode: [
        "sort piles ascending",
        "lo, hi = 0, len(piles) - 1",
        "total = 0",
        "while lo < hi:",
        "    lo += 1                # Bob takes the smallest",
        "    hi -= 1                # Alice takes the largest",
        "    total += piles[hi]     # we take the second largest",
        "    hi -= 1",
        "return total",
      ],
      code: `def max_coins(piles):
    piles.sort()
    lo, hi = 0, len(piles) - 1
    total = 0
    while lo < hi:
        lo += 1
        hi -= 1
        total += piles[hi]
        hi -= 1
    return total`,
      steps: [
        {
          title: "Sort so the ends are meaningful",
          body:
            "After sorting, the smallest pile sits at `lo` and the largest at `hi`. Each round we can spend the smallest pile on Bob, the largest on Alice, and take the second largest for ourselves.\n\nSorted: `[1, 2, 2, 4, 7, 8]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 1: Bob takes 1",
          body:
            "Bob always gets the smallest of the three, and we control the grouping - so feed him the smallest pile left. `lo` moves from 0 to 1: one pile gone.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              states: { 0: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 1: Alice 8, you 7",
          body:
            "Alice always takes the largest of the three, so pair the two biggest piles: she gets `piles[5] = 8` and you take `piles[4] = 7`. `hi` drops by two.\n\n`total = 0 + 7 = 7`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              states: { 0: "out", 4: "found", 5: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "7", result: "7" },
            { kind: "vars", items: [{ name: "total", value: "7" }] },
          ],
        },
        {
          title: "Round 2: Bob takes 2",
          body:
            "`lo` moves to 2 - Bob's second pile. Alice's 8 and your 7 from round 1 are gone from the top as well.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              states: { 0: "out", 1: "out", 4: "found", 5: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 2: Alice 4, you 2",
          body:
            "The last two useful piles are 4 and 2: Alice takes 4, you take 2. `hi` then drops below `lo`, so the loop ends.\n\n`total = 7 + 2 = 9`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              states: { 0: "out", 1: "out", 2: "found", 3: "out", 4: "found", 5: "out" },
            },
            { kind: "calc", left: "7", op: "+", right: "2", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Why no strategy can beat 9",
          body:
            "Sort the piles descending: `8 7 4 2 2 1`. Your k-th best pile can never be larger than the (2k)-th pile: in the round where you take it, Alice takes something bigger, and in the k−1 earlier rounds where you took better piles, Alice took k−1 piles bigger still - so at least 2k piles are at least as big.\n\nYour total is therefore at most `7 + 2 = 9`, exactly what the greedy got.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted descending",
              values: [8, 7, 4, 2, 2, 1],
              indexLabels: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "active", 2: "out", 3: "active" },
              caption: "your k-th pile is bounded by rank 2k",
            },
            { kind: "vars", items: [{ name: "upper bound", value: "7 + 2 = 9" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "The greedy matches the upper bound exactly, so it is optimal: sort once, then take every second pile from the top, pairing each with a bigger pile for Alice and a smaller one for Bob.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "7 + 2" }],
        },
      ],
    },
    {
      id: "sort-and-slice",
      name: "Sort + slice",
      tagline: "Skip Bob's third, then sum every second pile - the whole greedy in one expression.",
      time: "O(m log m)",
      space: "O(1)",
      pseudocode: [
        "sort piles ascending",
        "n = len(piles) // 3",
        "yours = piles[n : 3n : 2]     # every second pile from index n",
        "return sum(yours)",
      ],
      code: `import itertools

def max_coins(piles):
    piles.sort()
    n = len(piles) // 3
    return sum(itertools.islice(piles, n, len(piles), 2))`,
      steps: [
        {
          title: "Sort ascending",
          body:
            "The pattern lives in the sorted order: `[1, 2, 2, 4, 7, 8]`.\n\nWith `3n` piles and `n` rounds, Bob takes `n` piles, Alice takes `n`, and you take `n`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [{ kind: "array", label: "piles (sorted)", values: [1, 2, 2, 4, 7, 8] }],
        },
        {
          title: "Bob owns the first n piles",
          body:
            "It is always optimal to give Bob the `n` smallest piles - they can never help you. So the first `n = 2` entries are simply skipped.\n\n`n = 6 // 3 = 2`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              states: { 0: "muted", 1: "muted" },
              caption: "Bob's piles",
            },
            { kind: "calc", label: "n", left: "6", op: "//", right: "3", result: "2" },
          ],
        },
        {
          title: "islice starts at index n",
          body:
            "`itertools.islice(piles, n, len(piles), 2)` starts at index 2 - the first pile after Bob's - and stops at the end of the array.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "start", index: 2 }],
            },
          ],
        },
        {
          title: "Step 2: every second pile",
          body:
            "The step of 2 skips Alice's pile each time: indexes 2 and 4, values 2 and 7.\n\nThat is exactly the second-largest pile of each round, counted from the bottom up.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "piles (sorted)",
              values: [1, 2, 2, 4, 7, 8],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "out", 4: "found", 5: "out" },
            },
          ],
        },
        {
          title: "Sum: 2 + 7 = 9",
          body: "Add the selected piles: `2 + 7 = 9`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "7", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Return 9",
          body: "One sort plus one pass: `O(m log m)` time, `O(1)` extra space beyond the sort itself.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(m log m)" }],
        },
      ],
    },
  ],
};

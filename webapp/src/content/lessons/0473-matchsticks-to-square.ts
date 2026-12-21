import type { Lesson } from "../../lib/types";

export const matchsticksToSquare: Lesson = {
  question: 473,
  statement:
    "You are given an array `matchsticks` where `matchsticks[i]` is the length of the i-th matchstick. Use every matchstick exactly once to build a square - return `true` if it can be done, otherwise `false`.",
  example: {
    input: "matchsticks = [1,1,2,2,2]",
    output: "true",
    explanation: "The sides can be [2], [2], [1,1] and [2] - four sides of length 2.",
  },
  tags: ["Array", "Backtracking", "Bitmask", "Dynamic Programming"],
  approaches: [
    {
      id: "try-every-side",
      name: "Try every side",
      tagline: "Assign each stick to one of four buckets, pruning only when a bucket overflows.",
      time: "O(4ⁿ)",
      space: "O(n)",
      pseudocode: [
        "sort matchsticks descending",
        "total = sum(matchsticks)",
        "if total % 4: return False",
        "side = total // 4",
        "def place(i, sides):",
        "    if i == len(matchsticks):",
        "        return all(s == side for s in sides)",
        "    for k in 0..3:",
        "        if sides[k] + matchsticks[i] <= side:",
        "            sides[k] += matchsticks[i]",
        "            if place(i + 1, sides): return True",
        "            sides[k] -= matchsticks[i]",
        "    return False",
        "return place(0, [0, 0, 0, 0])",
      ],
      code: `def makesquare(matchsticks):
    matchsticks.sort(reverse=True)
    total = sum(matchsticks)
    if total % 4:
        return False
    side = total // 4

    def place(i, sides):
        if i == len(matchsticks):
            return all(s == side for s in sides)
        for k in range(4):
            if sides[k] + matchsticks[i] <= side:
                sides[k] += matchsticks[i]
                if place(i + 1, sides):
                    return True
                sides[k] -= matchsticks[i]
        return False

    return place(0, [0, 0, 0, 0])`,
      steps: [
        {
          title: "Total 8 → side 2",
          body:
            "A square has four equal sides, so think of four buckets of the same size. Sort the sticks big-first and add them up: `2 + 2 + 2 + 1 + 1 = 8`.\n\n`8 % 4 = 0`, so each side must be exactly `8 // 4 = 2`. A stick longer than 2 would already make the answer false.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "matchsticks (sorted)",
              values: [2, 2, 2, 1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "sum = 8 · longest stick = 2",
            },
            {
              kind: "calc",
              label: "total % 4",
              left: "8",
              op: "%",
              right: "4",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 4 → side = 8 // 4 = 2",
            },
            { kind: "vars", items: [{ name: "side", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Stick 2 → side 0",
          body:
            "`place(0, sides)` tries side `k = 0` first. Before placing anything, check the fit: `0 + 2 = 2`, and `2 <= side`.\n\nIt fits, so side 0 receives the stick: `sides = [2, 0, 0, 0]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ side 2 → place",
            },
            {
              kind: "array",
              label: "sides",
              values: [2, 0, 0, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Next 2 overflows side 0",
          body:
            "The next stick is also 2, and `k` starts at side 0 again: `2 + 2 = 4`, bigger than a side can ever hold.\n\nNothing is placed - the loop simply moves on to side 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > side 2 → skip side 0",
            },
            {
              kind: "array",
              label: "sides",
              values: [2, 0, 0, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "out" },
            },
          ],
        },
        {
          title: "Stick 2 → side 1",
          body:
            "Side 1 is empty: `0 + 2 = 2` fits. `sides = [2, 2, 0, 0]` - two sides are already complete.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ side 2 → place",
            },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 0, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Stick 2 → side 2",
          body:
            "Sides 0 and 1 are full (`2 + 2 = 4` each), so only `k = 2` can work: `0 + 2 = 2`.\n\n`sides = [2, 2, 2, 0]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ side 2 → place",
            },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Stick 1 → side 3",
          body:
            "Stick 1 would make sides 0-2 become `2 + 1 = 3 > 2`, so `k` reaches side 3: `0 + 1 = 1`.\n\n`sides = [2, 2, 2, 1]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ side 2 → place",
            },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 1],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
          ],
        },
        {
          title: "Last stick: 1 + 1 = 2",
          body:
            "The last stick is 1 again. Sides 0-2 are full, and side 3 has room for exactly `1 + 1 = 2`.\n\n`sides = [2, 2, 2, 2]` - every bucket is full.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 = side → place",
            },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 2],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "All sides equal → true",
          body:
            "`i` reached `len(matchsticks) = 5`, so the base case runs `all(s == side for s in sides)` - all four are 2, so it returns True.\n\nThis plain search can still wander through 4ⁿ assignments when the answer is false, because its only pruning is the overflow check.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 2],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(4ⁿ) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "Enumerate all 2ⁿ subsets, collect those that make a side, and pair two disjoint sides into halves.",
      time: "O(n · 2ⁿ + s²) · s = side-subsets",
      space: "O(2ⁿ)",
      pseudocode: [
        "if sum(matchsticks) % 4: return False",
        "side = sum(matchsticks) // 4",
        "full = (1 << n) - 1",
        "side_subsets = []",
        "is_half = set()",
        "for mask in 0..full:",
        "    if sum of mask != side: continue",
        "    for other in side_subsets:",
        "        if mask & other == 0:",
        "            half = mask | other",
        "            is_half.add(half)",
        "            if (full ^ half) in is_half: return True",
        "    side_subsets.append(mask)",
        "return False",
      ],
      code: `def makesquare(matchsticks):
    if sum(matchsticks) % 4:
        return False
    side = sum(matchsticks) // 4
    n = len(matchsticks)
    full = (1 << n) - 1
    side_subsets = []
    is_half = set()
    for mask in range(full + 1):
        subset_sum = sum(matchsticks[i] for i in range(n) if mask >> i & 1)
        if subset_sum != side:
            continue
        for other in side_subsets:
            if mask & other == 0:
                half = mask | other
                is_half.add(half)
                if (full ^ half) in is_half:
                    return True
        side_subsets.append(mask)
    return False`,
      steps: [
        {
          title: "Sides are subsets summing to 2",
          body:
            "Each side is some subset of sticks whose lengths add to `side = 2`. With `n = 5` sticks there are `2⁵ = 32` subsets, numbered by bitmask - `full = 31 = 0b11111`.\n\nRemember every subset that makes a side, and every **half**: a union of two disjoint sides. Two disjoint halves cover the square.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [1, 1, 2, 2, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "bit i of a mask selects matchsticks[i]",
            },
            {
              kind: "vars",
              items: [
                { name: "side", value: "2" },
                { name: "full", value: "31 = 0b11111" },
              ],
            },
            { kind: "hash", label: "side_subsets", entries: [], emptyHint: "no side found yet" },
            { kind: "hash", label: "is_half", entries: [], emptyHint: "no half built yet" },
          ],
        },
        {
          title: "mask 3: 1 + 1 = 2",
          body:
            "Mask 3 = `0b00011` selects sticks 0 and 1: `1 + 1 = 2 = side`.\n\nIt is the first subset that makes a side, so it goes into `side_subsets`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [1, 1, 2, 2, 2],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equals side 2",
            },
            {
              kind: "hash",
              label: "side_subsets",
              entries: [{ key: "3 (0b00011)", value: "sticks {0,1}", state: "new" }],
            },
          ],
        },
        {
          title: "mask 4 pairs → half 7",
          body:
            "Mask 4 = `0b00100` is stick 2 alone: sum `2 = side` - another side. It is disjoint from mask 3, so their union is a half: `3 | 4 = 7 = 0b00111`.\n\nThen check the complement: `31 ^ 7 = 24`. Is 24 already a half? No - keep going.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [1, 1, 2, 2, 2],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "subset sum", value: "2 = side" }] },
            { kind: "calc", label: "half = mask | other", left: "3", op: "|", right: "4", result: "7" },
            {
              kind: "hash",
              label: "is_half",
              entries: [{ key: "7 (0b00111)", value: "{0,1,2}", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "31 ^ 7", value: "24" },
                { name: "24 in is_half?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask 5: 3 ≠ 2 → skip",
          body:
            "Mask 5 = `0b00101` selects sticks 0 and 2: `1 + 2 = 3`, which is not `side = 2`.\n\nThe `continue` throws this mask away immediately - no pairing, no bookkeeping.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [1, 1, 2, 2, 2],
              states: { 0: "compare", 2: "compare" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 ≠ side 2 → continue",
            },
          ],
        },
        {
          title: "mask 8 → halves 11, 12",
          body:
            "Mask 8 = `0b01000` is stick 3 (length 2). It pairs with both stored sides: `8 | 3 = 11` and `8 | 4 = 12`.\n\nTheir complements are `31 ^ 11 = 20` and `31 ^ 12 = 19` - neither is a half yet.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [1, 1, 2, 2, 2],
              states: { 3: "active" },
            },
            { kind: "vars", items: [{ name: "subset sum", value: "2 = side" }] },
            {
              kind: "hash",
              label: "is_half",
              entries: [
                { key: "7 (0b00111)", value: "{0,1,2}" },
                { key: "11 (0b01011)", value: "{0,1,3}", state: "new" },
                { key: "12 (0b01100)", value: "{2,3}", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "31 ^ 11", value: "20 → miss", state: "muted" },
                { name: "31 ^ 12", value: "19 → miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask 16 finds the complement",
          body:
            "Mask 16 = `0b10000` is stick 4 (length 2). It first pairs with mask 3: `16 | 3 = 19`.\n\nCheck the complement: `31 ^ 19 = 12`, and 12 was just stored as a half! Two disjoint halves cover all sticks → return True. The four sides are {0,1}, {2}, {3}, {4}.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [1, 1, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", label: "half = mask | other", left: "16", op: "|", right: "3", result: "19" },
            {
              kind: "hash",
              label: "is_half",
              entries: [
                { key: "7 (0b00111)", value: "{0,1,2}" },
                { key: "11 (0b01011)", value: "{0,1,3}" },
                { key: "12 (0b01100)", value: "{2,3}", state: "found" },
                { key: "19 (0b10011)", value: "{0,1,4}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "31 ^ 19", value: "12 → found!", state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "O(n·2ⁿ + s²) time · O(2ⁿ) space" },
          ],
        },
      ],
    },
    {
      id: "backtrack-4-sides",
      name: "Backtracking into 4 sides",
      tagline: "Sorted sticks plus three pruning rules: overflow, duplicate sides, and break on an empty side.",
      time: "O(4ⁿ) worst case, much faster in practice",
      space: "O(n)",
      pseudocode: [
        "total = sum(matchsticks)",
        "if total % 4: return False",
        "side = total // 4",
        "sort matchsticks descending",
        "if matchsticks[0] > side: return False",
        "sides = [0, 0, 0, 0]",
        "def place(i):",
        "    if i == len(matchsticks): return True",
        "    stick = matchsticks[i]",
        "    for k in 0..3:",
        "        if sides[k] + stick > side: continue",
        "        if k > 0 and sides[k] == sides[k-1]: continue",
        "        sides[k] += stick",
        "        if place(i + 1): return True",
        "        sides[k] -= stick",
        "        if sides[k] == 0: break",
        "    return False",
        "return place(0)",
      ],
      code: `def makesquare(matchsticks):
    total = sum(matchsticks)
    if total % 4:
        return False
    side = total // 4
    matchsticks.sort(reverse=True)
    if matchsticks[0] > side:
        return False
    sides = [0, 0, 0, 0]

    def place(i):
        if i == len(matchsticks):
            return True
        stick = matchsticks[i]
        for k in range(4):
            if sides[k] + stick > side:
                continue
            if k > 0 and sides[k] == sides[k - 1]:
                continue
            sides[k] += stick
            if place(i + 1):
                return True
            sides[k] -= stick
            if sides[k] == 0:
                break
        return False

    return place(0)`,
      steps: [
        {
          title: "Big sticks first",
          body:
            "Same setup - total 8, side 2 - but now place sticks directly into `sides = [0, 0, 0, 0]`. After sorting, the longest stick is 2, which is not longer than a side, so a solution is still possible.\n\nBig sticks are the hardest to place, so trying them first kills bad branches sooner.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "matchsticks (sorted)",
              values: [2, 2, 2, 1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "side = 8 // 4 = 2",
            },
            {
              kind: "array",
              label: "sides",
              values: [0, 0, 0, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
            },
            { kind: "vars", items: [{ name: "total", value: "8" }, { name: "side", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Stick 2 → side 0",
          body:
            "`place(0)`: stick 2, `k = 0`. Fit check first: `0 + 2 = 2 <= 2` → place.\n\n`sides = [2, 0, 0, 0]`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdict: "match", verdictText: "2 ≤ side 2 → place" },
            {
              kind: "array",
              label: "sides",
              values: [2, 0, 0, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Side 0 overflows → skip",
          body:
            "`place(1)`: stick 2 at `k = 0`: `2 + 2 = 4 > 2`, so `continue` jumps to the next side before anything is placed.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "too-big", verdictText: "4 > side 2 → continue" },
            {
              kind: "array",
              label: "sides",
              values: [2, 0, 0, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "out" },
            },
          ],
        },
        {
          title: "Stick 2 → side 1",
          body:
            "`k = 1`: `0 + 2 = 2` fits. The duplicate check compares side 1 with side 0 - they differ (0 vs 2), so nothing is skipped.\n\n`sides = [2, 2, 0, 0]`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdict: "match", verdictText: "2 ≤ side 2 → place" },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 0, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Stick 2 → side 2",
          body:
            "Sides 0 and 1 both overflow (`2 + 2 = 4`), so `k = 2`: `0 + 2 = 2`.\n\n`sides = [2, 2, 2, 0]`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdict: "match", verdictText: "2 ≤ side 2 → place" },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 0],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Stick 1 → side 3",
          body:
            "`2 + 1 = 3 > 2` on sides 0-2, so `k = 3`: `0 + 1 = 1`.\n\n`sides = [2, 2, 2, 1]`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "1 ≤ side 2 → place" },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 1],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
          ],
        },
        {
          title: "Last stick → side 3 full",
          body:
            "One stick left: `1 + 1 = 2` on side 3.\n\n`sides = [2, 2, 2, 2]`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "matchsticks",
              values: [2, 2, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 = side → place" },
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 2],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Every side is 2 → true",
          body:
            "`i == 5`, so `place` returns True immediately - no final check needed, because the overflow rule guarantees no side ever exceeds 2.\n\nThe pruning rules - overflow, duplicate sides, and `break` when a stick leaves an empty side - are what keep the search tiny on hard inputs.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sides",
              values: [2, 2, 2, 2],
              indexLabels: ["side 0", "side 1", "side 2", "side 3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(4ⁿ) worst case · O(n) space" },
          ],
        },
      ],
    },
  ],
};

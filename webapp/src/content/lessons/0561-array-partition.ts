import type { Lesson } from "../../lib/types";

export const arrayPartition: Lesson = {
  question: 561,
  statement:
    "Given an integer array `nums` of `2n` integers, pair the numbers into `n` pairs and return the maximum possible sum of `min(a, b)` over all pairs.",
  example: {
    input: "nums = [1, 4, 3, 2]",
    output: "4",
    explanation: "Best pairing: (1, 2) and (3, 4) → 1 + 3 = 4. Every other pairing gives at most 4.",
  },
  tags: ["Array", "Greedy", "Sorting", "Counting Sort"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every partner for the first remaining number, recurse on the rest, keep the best.",
      time: "O((2n)!)",
      space: "O(n)",
      pseudocode: [
        "best(remaining):",
        "    if remaining is empty: return 0",
        "    head = remaining[0]",
        "    top = 0",
        "    for i in 1 .. len(remaining) - 1:",
        "        pair = min(head, remaining[i])",
        "        rest = remaining without head and i",
        "        top = max(top, pair + best(rest))",
        "    return top",
      ],
      code: `def best(remaining):
    if not remaining:
        return 0
    head = remaining[0]
    top = 0
    for i in range(1, len(remaining)):
        pair = min(head, remaining[i])
        rest = remaining[1:i] + remaining[i + 1:]
        top = max(top, pair + best(rest))
    return top

def array_pair_sum(nums):
    return best(list(nums))`,
      steps: [
        {
          title: "Pair the first number with every partner",
          body:
            "There are many ways to split `[1, 4, 3, 2]` into pairs, so the literal solution tries them all: take the first remaining number, pair it with each other one, recurse on the rest, and keep the best total.\n\n`best([1, 4, 3, 2])` starts with `head = 1` and `top = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best", args: "[1, 4, 3, 2]", state: "active" }],
            },
            {
              kind: "array",
              label: "remaining",
              values: [1, 4, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "top", value: "0" }] },
          ],
        },
        {
          title: "Partner 4: min(1, 4) = 1",
          body:
            "First candidate: pair 1 with 4. The pair is worth `min(1, 4) = 1` - the smaller number decides.\n\nThe rest to solve is `[3, 2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [1, 4, 3, 2],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "pair", tone: "amber" }],
            },
            { kind: "calc", label: "pair = min(head, partner)", left: "1", op: "min", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "pair", value: "1" }, { name: "rest", value: "[3, 2]" }] },
          ],
        },
        {
          title: "Recurse: best([3, 2]) = 2",
          body:
            "Inside `[3, 2]` the only pair is `min(3, 2) = 2`, and nothing remains after it: `2 + 0 = 2`.\n\nSo this branch scores 2 from the rest.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "[3, 2]", state: "active" },
                { name: "best", args: "[1, 4, 3, 2]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "remaining",
              values: [3, 2],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "only pair", tone: "amber" }],
            },
            { kind: "calc", label: "best([3, 2])", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "Branch total: 1 + 2 = 3",
          body:
            "Add the pair value to the sub-result: `1 + 2 = 3`. `top` becomes `max(0, 3) = 3`.\n\nThe recursive frame is done - back to the outer call.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best", args: "[1, 4, 3, 2]", state: "active" }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "top", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Partner 3: min(1, 3) = 1",
          body:
            "Next candidate: pair 1 with 3, worth `min(1, 3) = 1`, leaving `[4, 2]`.\n\nInside `[4, 2]` the only pair is worth `min(4, 2) = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [1, 4, 3, 2],
              states: { 0: "active", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "pair", tone: "amber" }],
            },
            { kind: "calc", label: "pair = min(head, partner)", left: "1", op: "min", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "rest", value: "[4, 2]" }, { name: "best(rest)", value: "2" }] },
          ],
        },
        {
          title: "Branch total: 1 + 2 = 3 - a tie",
          body:
            "`1 + 2 = 3`, and `max(3, 3)` is still 3. This pairing is no better than the first.\n\nA tie changes nothing, but every candidate must still be checked.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "3 = top, no change" },
            { kind: "vars", items: [{ name: "top", value: "3" }] },
          ],
        },
        {
          title: "Partner 2: min(1, 2) = 1",
          body:
            "Last candidate: pair 1 with 2, worth `min(1, 2) = 1`, leaving `[4, 3]`.\n\nInside `[4, 3]` the pair is worth `min(4, 3) = 3` - the best rest so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [1, 4, 3, 2],
              states: { 0: "active", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "pair", tone: "amber" }],
            },
            { kind: "calc", label: "pair = min(head, partner)", left: "1", op: "min", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "rest", value: "[4, 3]" }, { name: "best(rest)", value: "3" }] },
          ],
        },
        {
          title: "Branch total: 1 + 3 = 4 → new best",
          body:
            "`1 + 3 = 4`, and `4 > 3`, so `top` becomes 4.\n\nThe winning pairing is `(1, 2)` and `(4, 3)` - exactly the sorted-neighbors pairing the next approach builds.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "4 > 3 → new best" },
            {
              kind: "array",
              label: "best pairing",
              values: [1, 4, 3, 2],
              states: { 0: "found", 3: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 3, label: "min = 1", tone: "mint" },
                { from: 1, to: 2, label: "min = 3", tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "top", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "All pairings were explored and none beat 4. Exponential work for a tiny answer - exactly what the next approaches fix.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "the best of every pairing" }],
        },
      ],
    },
    {
      id: "sort-take-evens",
      name: "Sort + take evens",
      tagline: "Sort, pair neighbours, and sum the smaller of each pair - always the even index.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "sort nums ascending",
        "total = 0",
        "for i in 0, 2, 4, ...:",
        "    total += nums[i]",
        "return total",
      ],
      code: `def array_pair_sum(nums):
    nums.sort()
    total = 0
    for i in range(0, len(nums), 2):
        total += nums[i]
    return total`,
      steps: [
        {
          title: "Sort first: [1, 2, 3, 4]",
          body:
            "Think about the largest number 4. Whatever it is paired with, it can only contribute as the **larger** side - so pair it with the next largest, 3, and that pair is guaranteed to be worth 3.\n\nApply the same argument to what is left: pair sorted neighbours. `[1, 4, 3, 2]` → `[1, 2, 3, 4]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "(1, 2) (3, 4)" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 2): the smaller is 1",
          body:
            "Because the array is sorted, `nums[0] <= nums[1]`, so the pair contributes exactly `nums[0] = 1`.\n\nEvery pair is two neighbours, and its minimum is always the left cell - the even index. That is why taking every other cell works.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "compare", 1: "active" },
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "pair", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "min(1, 2)", value: "1" }] },
          ],
        },
        {
          title: "total = 0 + 1 = 1",
          body: "Add the pair minimum: `total = 0 + 1 = 1`. The consumed cells are dimmed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Pair (3, 4): the smaller is 3",
          body:
            "`i` jumps by 2 to index 2: pair `(3, 4)`, minimum `3`.\n\nAgain the left cell of the pair is the one that counts.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "active" },
              window: { from: 2, to: 3 },
              connectors: [{ from: 2, to: 3, label: "pair", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "min(3, 4)", value: "3" }] },
          ],
        },
        {
          title: "total = 1 + 3 = 4",
          body: "`total = 1 + 3 = 4`. Both pair minima are in.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop visited `i = 0` and `i = 2` and added the even positions: `1 + 3 = 4`.\n\nSorting costs O(n log n), the scan is O(n) - and only constant extra space is used.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "found", 2: "found" },
              caption: "the two minima that were summed",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Counting sort",
      tagline: "When values live in a small range, bucket them by value and sweep in order - no comparisons needed.",
      time: "O(n + r)",
      space: "O(r)",
      pseudocode: [
        "lo, hi = min(nums), max(nums)",
        "count = zeros of size hi - lo + 1",
        "for num in nums:",
        "    count[num - lo] += 1",
        "total, take = 0, True",
        "for value from lo to hi:",
        "    repeat count[value - lo] times:",
        "        if take:",
        "            total += value",
        "        take = not take",
        "return total",
      ],
      code: `def array_pair_sum(nums):
    lo, hi = min(nums), max(nums)
    count = [0] * (hi - lo + 1)
    for num in nums:
        count[num - lo] += 1
    total, take = 0, True
    for value in range(lo, hi + 1):
        for _ in range(count[value - lo]):
            if take:
                total += value
            take = not take
    return total`,
      steps: [
        {
          title: "Values span [1, 4] → count of size 4",
          body:
            "Sorting is only needed to visit values in order. If values live in a small range, one bucket per value does the same job without comparisons.\n\n`lo = 1`, `hi = 4`, so `count` has 4 slots - one per value.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 4, 3, 2] },
            {
              kind: "array",
              label: "count",
              values: [0, 0, 0, 0],
              indexLabels: [1, 2, 3, 4],
              caption: "count[v - 1] = copies of value v",
            },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "4" }] },
          ],
        },
        {
          title: "Count every value",
          body:
            "Each number increments its bucket. Here 1, 2, 3 and 4 each appear once, so `count = [1, 1, 1, 1]`.\n\nReading the buckets left to right reproduces the sorted array exactly.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 4, 3, 2], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            {
              kind: "array",
              label: "count",
              values: [1, 1, 1, 1],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Sweep values in order, alternating take/skip",
          body:
            "Walk values `1, 2, 3, 4` and treat the copies like the sorted array: take the first, skip its partner, take the next...\n\n`take = True`, `total = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "count", values: [1, 1, 1, 1], indexLabels: [1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "take", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "value 1: take → total = 0 + 1 = 1",
          body:
            "`take` is True, so the value is added: `total = 0 + 1 = 1`. Then `take` flips to False - the partner of 1 will be skipped.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "count", values: [1, 1, 1, 1], indexLabels: [1, 2, 3, 4], states: { 0: "found" } },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "take", value: "False" }] },
          ],
        },
        {
          title: "value 2: skip",
          body:
            "`take` is False, so 2 contributes nothing - it is the larger half of the pair `(1, 2)`.\n\n`take` flips back to True.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "count", values: [1, 1, 1, 1], indexLabels: [1, 2, 3, 4], states: { 0: "visited", 1: "muted" } },
            { kind: "vars", items: [{ name: "take", value: "True", state: "new" }] },
          ],
        },
        {
          title: "value 3: take → total = 1 + 3 = 4",
          body: "Take again: `total = 1 + 3 = 4`, and `take` flips to False.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "count", values: [1, 1, 1, 1], indexLabels: [1, 2, 3, 4], states: { 0: "visited", 1: "muted", 2: "found" } },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }, { name: "take", value: "False" }] },
          ],
        },
        {
          title: "value 4: skip",
          body: "4 is skipped as the partner of 3. Every bucket has been processed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 1, 1, 1],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "visited", 1: "muted", 2: "visited", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "take", value: "True" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Same answer as sorting, but the sweep is linear: O(n + r) time for value range `r`, O(r) space.\n\nFor a wide range the extra buckets cost more than a sort - which is why sorting stays the safe default.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n + r) time · O(r) space" }],
        },
      ],
    },
  ],
};

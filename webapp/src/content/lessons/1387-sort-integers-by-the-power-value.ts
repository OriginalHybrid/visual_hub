import type { Lesson } from "../../lib/types";

export const sortIntegersByThePowerValue: Lesson = {
  question: 1387,
  statement:
    "The power of an integer `x` is the number of steps needed to turn it into 1: an even `x` becomes `x / 2`, an odd `x` becomes `3 * x + 1`. Given `lo`, `hi` and `k`, sort every integer in `[lo, hi]` by power value (ties broken by the value itself) and return the `k`-th integer.",
  example: {
    input: "lo = 12, hi = 15, k = 2",
    output: "13",
    explanation:
      "The powers are 12 → 9, 13 → 9, 14 → 17, 15 → 17. Sorted by (power, value) the order is [12, 13, 14, 15], and the 2nd element is 13.",
  },
  tags: ["Dynamic Programming", "Memoization", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Compute every power from scratch, collect the pairs, sort them.",
      time: "O(n log n · chain)",
      space: "O(n)",
      pseudocode: [
        "steps = 0",
        "while x != 1:",
        "    if x is even: x = x // 2",
        "    else: x = 3 * x + 1",
        "    steps += 1",
        "return steps",
        "pairs = [(power(x), x) for x in range(lo, hi + 1)]",
        "pairs.sort()",
        "return pairs[k - 1][1]",
      ],
      code: `def power(x):
    steps = 0
    while x != 1:
        if x % 2 == 0:
            x //= 2
        else:
            x = 3 * x + 1
        steps += 1
    return steps

def get_kth(lo, hi, k):
    pairs = [(power(x), x) for x in range(lo, hi + 1)]
    pairs.sort()
    return pairs[k - 1][1]`,
      steps: [
        {
          title: "power(12) starts",
          body:
            "The range is `[12, 13, 14, 15]`, so the comprehension computes four powers one after another, starting with `12`.\n\nInside `power`, `x = 12` and `steps = 0`. The loop runs until `x` reaches 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [12, 13, 14, 15],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "12" },
                { name: "steps", value: "0", state: "active" },
              ],
            },
            { kind: "hash", label: "pairs (value → power)", entries: [], emptyHint: "nothing computed yet" },
          ],
        },
        {
          title: "12 is even → 6",
          body:
            "`12 % 2 == 0`, so the even branch halves it: `x = 12 // 2 = 6`. One step has been used.\n\nHalving is what makes even numbers cheap - the value shrinks fast.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [12, 13, 14, 15],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "12",
              op: "÷",
              right: "2",
              result: "6",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "6", state: "active" },
                { name: "steps", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "6 is even → 3",
          body:
            "Again even: `6 // 2 = 3`, `steps = 2`.\n\nThe chain is now `12 → 6 → 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "÷",
              right: "2",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3", state: "active" },
                { name: "steps", value: "2", state: "active" },
                { name: "chain", value: "12 → 6 → 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "3 is odd → 10",
          body:
            "Odd numbers take the other branch: `x = 3 * 3 + 1 = 10`, `steps = 3`.\n\nThis branch can jump **up** - that is why the sequence is not simply decreasing.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "× 3 +",
              right: "1",
              result: "10",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "10", state: "active" },
                { name: "steps", value: "3", state: "active" },
                { name: "chain", value: "12 → 6 → 3 → 10", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Chain finishes: power(12) = 9",
          body:
            "From 10 the loop continues `10 → 5 → 16 → 8 → 4 → 2 → 1`: six more steps, and `3 + 6 = 9`.\n\nWhen `x` becomes 1 the loop stops and `power(12)` returns 9. The pair `(9, 12)` is stored.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [12, 13, 14, 15],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "pairs (value → power)",
              entries: [{ key: "12", value: "power 9", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1", state: "found" },
                { name: "steps", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "power(13) = 9 as well",
          body:
            "The next value is 13: `13 → 40 → 20 → 10 → 5 → 16 → 8 → 4 → 2 → 1`, again 9 steps.\n\nNothing is remembered between calls, so the tail `10 → ... → 1` is walked a second time.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [12, 13, 14, 15],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "13",
              op: "× 3 +",
              right: "1",
              result: "40",
              verdictText: "first step of 13's chain",
            },
            {
              kind: "hash",
              label: "pairs (value → power)",
              entries: [
                { key: "12", value: "power 9" },
                { key: "13", value: "power 9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "power(14) = 17",
          body:
            "14 starts even: `14 → 7 → 22 → 11 → 34 → 17 → 52 → 26 → 13 → ...` and needs 17 steps in total.\n\nNotice it passes through 13 - a value we already solved - and still recomputes everything after it.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [12, 13, 14, 15],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "14",
              op: "÷",
              right: "2",
              result: "7",
              verdictText: "then 7 → 22 → 11 → …",
            },
            {
              kind: "hash",
              label: "pairs (value → power)",
              entries: [
                { key: "12", value: "power 9" },
                { key: "13", value: "power 9" },
                { key: "14", value: "power 17", state: "new" },
              ],
            },
          ],
        },
        {
          title: "power(15) = 17",
          body:
            "15 is odd: `15 → 46 → 23 → 70 → 35 → 106 → 53 → 160 → 80 → 40 → ...`, 17 steps.\n\nAll four pairs are ready: `(9,12), (9,13), (17,14), (17,15)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [12, 13, 14, 15],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              left: "15",
              op: "× 3 +",
              right: "1",
              result: "46",
              verdictText: "then 46 → 23 → 70 → …",
            },
            {
              kind: "hash",
              label: "pairs (value → power)",
              entries: [
                { key: "12", value: "power 9" },
                { key: "13", value: "power 9" },
                { key: "14", value: "power 17" },
                { key: "15", value: "power 17", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort the pairs",
          body:
            "`pairs.sort()` compares tuples: first the power, then the value. So equal powers are automatically ordered by the integer itself - exactly the tie-break the problem asks for.\n\nSorted: `(9,12), (9,13), (17,14), (17,15)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [12, 13, 14, 15],
              states: { 0: "found", 1: "found", 2: "visited", 3: "visited" },
              caption: "ordered by (power, value): 9, 9, 17, 17",
            },
            {
              kind: "hash",
              label: "pairs (value → power)",
              entries: [
                { key: "12", value: "power 9" },
                { key: "13", value: "power 9" },
                { key: "14", value: "power 17" },
                { key: "15", value: "power 17" },
              ],
            },
          ],
        },
        {
          title: "k = 2 → index 1 → 13",
          body:
            "`k` is 1-based, so the answer sits at index `k - 1 = 1`: the second element, `13`.\n\nThis works, but the same Collatz tail was recomputed many times. The next approach remembers answers.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [12, 13, 14, 15],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "k - 1", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "13", sub: "the 2nd smallest by (power, value)" },
          ],
        },
      ],
    },
    {
      id: "memo-sort",
      name: "Memoized power + sort",
      tagline: "Remember the power of every value you meet, then sort once.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "memo = {1: 0}",
        "def power(x):",
        "    if x in memo: return memo[x]",
        "    nxt = x // 2 if x % 2 == 0 else 3 * x + 1",
        "    memo[x] = 1 + power(nxt)",
        "    return memo[x]",
        "pairs = [(power(x), x) for x in range(lo, hi + 1)]",
        "pairs.sort()",
        "return pairs[k - 1][1]",
      ],
      code: `memo = {1: 0}

def power(x):
    if x in memo:
        return memo[x]
    nxt = x // 2 if x % 2 == 0 else 3 * x + 1
    memo[x] = 1 + power(nxt)
    return memo[x]

def get_kth(lo, hi, k):
    pairs = [(power(x), x) for x in range(lo, hi + 1)]
    pairs.sort()
    return pairs[k - 1][1]`,
      steps: [
        {
          title: "Call power(12)",
          body:
            "`memo` starts with the only value whose power is obvious: `{1: 0}`.\n\nThe comprehension calls `power(12)` first. Every call checks the memo before doing any work.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "power(12)", args: "x = 12", state: "active" }],
            },
            { kind: "hash", label: "memo (value → power)", entries: [{ key: "1", value: "0" }] },
          ],
        },
        {
          title: "12 is not in memo",
          body:
            "The lookup `12 in memo` misses, so the function cannot return yet - it must compute the next value and recurse.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "power(12)", args: "x = 12", state: "active" }],
            },
            { kind: "hash", label: "memo (value → power)", entries: [{ key: "1", value: "0" }] },
            { kind: "vars", items: [{ name: "lookup 12", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "12 is even → next is 6",
          body:
            "Same Collatz rule as before, but now the result is used to make a **recursive call** instead of a loop: `power(12)` will return `1 + power(6)`.\n\n`12 // 2 = 6`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "power(12)", args: "x = 12", state: "active" }],
            },
            { kind: "calc", left: "12", op: "÷", right: "2", result: "6" },
          ],
        },
        {
          title: "Recurse: power(6), then power(3)",
          body:
            "`power(6)` misses the memo too: 6 is even → 3, so it calls `power(3)`. Each pending call stays on the stack, waiting for the value below it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "power(3)", args: "x = 3", state: "active" },
                { name: "power(6)", args: "x = 6", state: "waiting" },
                { name: "power(12)", args: "x = 12", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo (value → power)", entries: [{ key: "1", value: "0" }] },
          ],
        },
        {
          title: "The chain dives to 1",
          body:
            "`3 → 10 → 5 → 16 → 8 → 4 → 2 → 1`. When `power(2)` asks for the next value it gets 1 - and `1 in memo` is finally true, so `power(1)` returns 0 immediately.\n\nThe stack is now nine frames deep, all waiting for that 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "power(2)", args: "x = 2", state: "active" },
                { name: "power(4)", args: "x = 4", state: "waiting" },
                { name: "power(8)", args: "x = 8", state: "waiting" },
                { name: "power(16)", args: "x = 16", state: "waiting" },
                { name: "power(5)", args: "x = 5", state: "waiting" },
                { name: "power(10)", args: "x = 10", state: "waiting" },
                { name: "power(3)", args: "x = 3", state: "waiting" },
                { name: "power(6)", args: "x = 6", state: "waiting" },
                { name: "power(12)", args: "x = 12", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo (value → power)", entries: [{ key: "1", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Unwind: memo[2] = 1",
          body:
            "`power(2)` computes `1 + power(1) = 1 + 0 = 1`, stores `memo[2] = 1` and returns. Its frame pops.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "power(4)", args: "x = 4", state: "active" },
                { name: "power(8)", args: "x = 8", state: "waiting" },
                { name: "power(16)", args: "x = 16", state: "waiting" },
                { name: "power(5)", args: "x = 5", state: "waiting" },
                { name: "power(10)", args: "x = 10", state: "waiting" },
                { name: "power(3)", args: "x = 3", state: "waiting" },
                { name: "power(6)", args: "x = 6", state: "waiting" },
                { name: "power(12)", args: "x = 12", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (value → power)",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Keep unwinding: 4, 8, 16, 5",
          body:
            "Each frame does the same: `memo[x] = 1 + memo[next]`. The results climb back up the chain: `4 → 2`, `8 → 3`, `16 → 4`, `5 → 5`.\n\nEvery value on the path is stored, so no future call will ever recompute them.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "memo (value → power)",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "4", value: "2", state: "new" },
                { key: "8", value: "3", state: "new" },
                { key: "16", value: "4", state: "new" },
                { key: "5", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "next to unwind", value: "10, 3, 6, 12", state: "muted" }] },
          ],
        },
        {
          title: "power(12) = 9",
          body:
            "The last four frames finish: `10 → 6`, `3 → 7`, `6 → 8`, `12 → 9`. The stack is empty and `memo[12] = 9`.\n\nOne call filled nine entries - the whole tail is reusable now.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [],
            },
            {
              kind: "hash",
              label: "memo (value → power)",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "8", value: "3" },
                { key: "16", value: "4" },
                { key: "5", value: "5" },
                { key: "10", value: "6", state: "new" },
                { key: "3", value: "7", state: "new" },
                { key: "6", value: "8", state: "new" },
                { key: "12", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "power(13) meets 10 again",
          body:
            "`13 → 40 → 20 → 10` - and `memo[10] = 6` is already known, so the descent stops there. Unwinding gives `20 → 7`, `40 → 8`, `13 → 9`.\n\nThree new entries instead of a full chain.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "power(10)", args: "x = 10", state: "active" },
                { name: "power(20)", args: "x = 20", state: "waiting" },
                { name: "power(40)", args: "x = 40", state: "waiting" },
                { name: "power(13)", args: "x = 13", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (value → power)",
              entries: [
                { key: "10", value: "6", state: "found" },
                { key: "20", value: "7", state: "new" },
                { key: "40", value: "8", state: "new" },
                { key: "13", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "powers of 14 and 15 come almost free",
          body:
            "14's chain reaches 13 (`memo = 9`) → `power(14) = 17`. 15's chain reaches 40 (`memo = 8`) → `power(15) = 17`.\n\nThe four pairs are `(9,12), (9,13), (17,14), (17,15)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "memo (value → power)",
              entries: [
                { key: "13", value: "9" },
                { key: "14", value: "17", state: "new" },
                { key: "40", value: "8" },
                { key: "15", value: "17", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "(9,12) (9,13) (17,14) (17,15)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Sort → k = 2 → 13",
          body:
            "`pairs.sort()` orders the tuples by power, then value. Index `k - 1 = 1` holds `(9, 13)`, so the answer is `13`.\n\nSame sort as the brute force, but every power was computed once.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [12, 13, 14, 15],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "k - 1", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "13", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "quickselect",
      name: "Quickselect",
      tagline: "We only need the k-th element, so partition around a pivot and discard one side at a time.",
      time: "O(n) average",
      space: "O(n)",
      pseudocode: [
        "def power(x): count Collatz steps",
        "items = [(power(x), x) for x in range(lo, hi + 1)]",
        "target = k - 1",
        "while True:",
        "    pivot = items[len(items) // 2]",
        "    less = [it for it in items if it < pivot]",
        "    equal = [it for it in items if it == pivot]",
        "    if target < len(less):",
        "        items = less",
        "    elif target < len(less) + len(equal):",
        "        return equal[0][1]",
        "    else:",
        "        target -= len(less) + len(equal)",
        "        items = [it for it in items if it > pivot]",
      ],
      code: `def power(x):
    steps = 0
    while x != 1:
        x = x // 2 if x % 2 == 0 else 3 * x + 1
        steps += 1
    return steps

def get_kth(lo, hi, k):
    items = [(power(x), x) for x in range(lo, hi + 1)]
    target = k - 1
    while True:
        pivot = items[len(items) // 2]
        less = [it for it in items if it < pivot]
        equal = [it for it in items if it == pivot]
        if target < len(less):
            items = less
        elif target < len(less) + len(equal):
            return equal[0][1]
        else:
            target -= len(less) + len(equal)
            items = [it for it in items if it > pivot]`,
      steps: [
        {
          title: "Build (power, value) pairs",
          body:
            "First compute every pair once: `items = [(9,12), (9,13), (17,14), (17,15)]`.\n\nTuple comparison is lexicographic - it compares the power first and the value only on ties - so the sorted order of these tuples is exactly the order the problem wants.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(9,12)", "(9,13)", "(17,14)", "(17,15)"],
              caption: "each cell is (power, value)",
            },
          ],
        },
        {
          title: "target = k - 1 = 1",
          body:
            "We want the element at index 1 of the sorted order. Quickselect finds it without ever sorting the whole list.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(9,12)", "(9,13)", "(17,14)", "(17,15)"],
            },
            { kind: "vars", items: [{ name: "target", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pivot: the middle pair (17, 14)",
          body:
            "Pick a pivot - here the middle element. Its exact rank is unknown, but after partitioning we will know it precisely.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(9,12)", "(9,13)", "(17,14)", "(17,15)"],
              states: { 2: "active" },
              pointers: [{ name: "pivot", index: 2 }],
            },
          ],
        },
        {
          title: "Partition into less and equal",
          body:
            "`less` collects every item smaller than `(17,14)`: `(9,12)` and `(9,13)` - two items. `equal` holds the pivot itself: one item.\n\nEverything greater than the pivot is dropped into the last group, not shown yet.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(9,12)", "(9,13)", "(17,14)", "(17,15)"],
              states: { 0: "found", 1: "found", 2: "active", 3: "muted" },
              caption: "found = less · active = equal · muted = greater",
            },
            {
              kind: "vars",
              items: [
                { name: "len(less)", value: "2", state: "found" },
                { name: "len(equal)", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "target 1 < 2 → keep the less side",
          body:
            "The pivot sits after index 1, so the answer must be among the two smaller items. `items = less` throws the pivot and everything greater away.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "items (was less)",
              values: ["(9,12)", "(9,13)"],
              states: { 0: "visited", 1: "visited" },
              caption: "two candidates left",
            },
            { kind: "vars", items: [{ name: "target", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pivot: (9, 13)",
          body:
            "Partition again with the middle element, index 1 of `[(9,12), (9,13)]`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(9,12)", "(9,13)"],
              states: { 1: "active" },
              pointers: [{ name: "pivot", index: 1 }],
            },
          ],
        },
        {
          title: "less = 1 item, equal = 1 item",
          body:
            "`less = [(9,12)]` and `equal = [(9,13)]`. Now `target = 1` is not below `len(less) = 1`, but it is below `1 + 1 = 2` - the pivot's block contains the target index.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(9,12)", "(9,13)"],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(less)", value: "1", state: "found" },
                { name: "len(equal)", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 13",
          body:
            "`elif target < len(less) + len(equal)` is true → return `equal[0][1] = 13`.\n\nOnly two partitions were needed instead of sorting all four items. On average each partition halves the candidates, giving `O(n)` time.",
          pseudoLine: 11,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why average O(n)",
            text: "A good pivot discards about half the candidates, so the work is n + n/2 + n/4 + … = 2n. A bad pivot only removes one item; randomising the pivot makes bad runs unlikely.",
          },
          visual: [
            { kind: "answer", label: "return", value: "13", sub: "O(n) average time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

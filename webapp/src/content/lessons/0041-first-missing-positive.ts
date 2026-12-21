import type { Lesson } from "../../lib/types";

export const firstMissingPositive: Lesson = {
  question: 41,
  statement:
    "Given an unsorted integer array `nums`, return the smallest positive integer that does not occur in `nums`. The real goal is O(n) time with O(1) auxiliary space - negatives, zeros and huge values are all just noise.",
  example: {
    input: "nums = [3, 4, -1, 1]",
    output: "2",
    explanation: "The positives present are 1, 3 and 4. 1 exists, 2 does not - so 2 is the first missing positive.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "linear-search",
      name: "Try every k",
      tagline: "For k = 1, 2, 3… scan the whole array until one k is nowhere to be found.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "k = 1",
        "while True:",
        "    if k not in nums:",
        "        return k",
        "    k += 1",
      ],
      code: `def first_missing_positive(nums):
    k = 1
    while True:
        if k not in nums:
            return k
        k += 1`,
      steps: [
        {
          title: "Try k = 1",
          body:
            "The smallest missing positive could be 1, 2, 3… so test them in order. `k not in nums` scans the array from the left for every single k.\n\nStart with `k = 1` and look at index 0: is `nums[0] = 3` equal to 1?",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              states: { 0: "compare" },
              pointers: [{ name: "scan", index: 0 }],
            },
            { kind: "vars", items: [{ name: "k", value: "1", state: "active" }] },
            { kind: "calc", left: "3", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Keep scanning: 4",
          body: "`4 == 1` is false too - the scan advances one cell at a time.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "scan", index: 1 }],
            },
            { kind: "calc", left: "4", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Keep scanning: −1",
          body: "`−1 == 1` is false as well. Negative values can never be the missing positive, but the membership test still inspects them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "scan", index: 2 }],
            },
            { kind: "calc", left: "−1", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Found 1 → k becomes 2",
          body:
            "`nums[3] = 1` matches: `1 == 1`. So 1 is present, `return` is skipped, and `k += 1` moves on to 2.\n\nOne full scan per k - that is the cost of this approach.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "scan", index: 3 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "1 exists → try k = 2",
            },
            { kind: "vars", items: [{ name: "k", value: "2", state: "active" }] },
          ],
        },
        {
          title: "k = 2: scan from the start",
          body: "Now look for 2. Index 0 is 3: `3 == 2` is false; index 1 is 4: `4 == 2` is false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "scan", index: 1 }],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
            { kind: "calc", left: "4", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "No 2 anywhere → return 2",
          body:
            "`−1 == 2` and `1 == 2` are false too. The scan reached the end, so 2 is not in `nums`: the membership test fails and `return k` answers 2.\n\nSame input, whole array scanned twice already - and each membership test is itself a full scan. In the worst case (`nums = [1, 2, …, n]`) every k from 1 to n is found, so the scans run n times over n cells.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Why it can be O(n²)",
            text: "One full scan per k, and up to n + 1 values of k are tested: n × n comparisons. The next approaches make each check cheaper, or make the data itself do the lookup.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "k = 2", value: "not found", state: "muted" }] },
            { kind: "calc", label: "worst case comparisons", left: "n", op: "×", right: "n", result: "n²" },
            { kind: "answer", label: "return", value: "2", sub: "first k that is not in nums" },
          ],
        },
      ],
    },
    {
      id: "sort",
      name: "Sort and walk",
      tagline: "Sort once, then walk up with a missing counter: each value that matches it pushes it up by one.",
      time: "O(n log n)",
      space: "O(1) extra (sorts in place)",
      pseudocode: [
        "nums.sort()",
        "missing = 1",
        "for x in nums:",
        "    if x == missing:",
        "        missing += 1",
        "return missing",
      ],
      code: `def first_missing_positive(nums):
    nums.sort()
    missing = 1
    for x in nums:
        if x == missing:
            missing += 1
    return missing`,
      steps: [
        {
          title: "Sort: [−1, 1, 3, 4]",
          body:
            "After sorting, the values that could be positives appear in increasing order. Walk left to right with `missing = 1` - the smallest positive not seen yet.\n\nWhenever `x == missing`, that candidate exists, so bump `missing` by one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sorted nums", values: [-1, 1, 3, 4] },
            { kind: "vars", items: [{ name: "missing", value: "1", state: "active" }] },
          ],
        },
        {
          title: "x = −1 ≠ 1 → skip",
          body: "Negatives are irrelevant: `−1 == 1` is false, so `missing` stays 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [-1, 1, 3, 4],
              states: { 0: "compare" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "missing", value: "1" }] },
            { kind: "calc", left: "−1", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "x = 1 == 1 → missing becomes 2",
          body:
            "1 is present, so the smallest candidate moves up: `missing = 2`.\n\nNotice the check is only against the *current* missing value - we never look backwards.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [-1, 1, 3, 4],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "vars", items: [{ name: "missing", value: "2", state: "active" }] },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "1 exists → look for 2",
            },
          ],
        },
        {
          title: "x = 3 ≠ 2 → skip",
          body:
            "`3 == 2` is false, so nothing changes. And because the array is sorted, every remaining value is at least 3 - 2 can never show up later. We could break here; the simple loop just keeps going.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [-1, 1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "muted" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "missing", value: "2" }] },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "x = 4 ≠ 2 → skip",
          body: "Same story: `4 == 2` is false. The loop ends with `missing` still 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [-1, 1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "vars", items: [{ name: "missing", value: "2" }] },
            { kind: "calc", left: "4", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "Return missing = 2",
          body:
            "The walk ends and `missing` is the first positive that never matched - 2.\n\nSorting is O(n log n): correct in O(1) extra space, but slower than linear. Can we answer without sorting?",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [-1, 1, 3, 4],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set",
      tagline: "Put every value in a set, then count k = 1, 2, 3… while the lookups keep hitting.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set(nums)",
        "k = 1",
        "while k in seen:",
        "    k += 1",
        "return k",
      ],
      code: `def first_missing_positive(nums):
    seen = set(nums)
    k = 1
    while k in seen:
        k += 1
    return k`,
      steps: [
        {
          title: "Build the set: {−1, 1, 3, 4}",
          body:
            "The expensive part of the first approach was the repeated scan. Put the values in a set once, and every `k in seen` check becomes a single O(1) lookup.\n\nThe set keeps only membership - order and duplicates are gone.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "−1", value: "present" },
                { key: "1", value: "present" },
                { key: "3", value: "present" },
                { key: "4", value: "present" },
              ],
            },
          ],
        },
        {
          title: "Why k ≤ n + 1 always",
          body:
            "There are only n array slots, so at most n distinct positive values fit in 1..n. One of the n + 1 numbers 1..n+1 must be missing - that is why the loop always stops.\n\nFor n = 4 the answer is somewhere in 1..5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "answer in", value: "1 .. n+1 = 1 .. 5" }] },
            { kind: "calc", label: "range size", left: "4", op: "+", right: "1", result: "5" },
            { kind: "calc", label: "distinct positives seen", left: "3", op: "≤", right: "4", result: "True" },
          ],
        },
        {
          title: "k = 1 → in the set",
          body: "`k = 1` is in `seen`, so 1 is not the answer: increment to 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "found", state: "found" }, { key: "3", value: "present" }, { key: "4", value: "present" }, { key: "−1", value: "present" }] },
            { kind: "vars", items: [{ name: "k", value: "2", state: "active" }] },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "k = 2 → miss → return 2",
          body:
            "2 is not in `seen` (`k in seen` is false), so the while loop exits and `return k` gives 2.\n\nOnly two lookups were needed - but the set cost O(n) memory.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "−1", value: "present" },
                { key: "1", value: "present" },
                { key: "3", value: "present" },
                { key: "4", value: "present" },
              ],
            },
            { kind: "vars", items: [{ name: "k = 2", value: "not in seen", state: "muted" }] },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "cyclic-placement",
      name: "Cyclic placement",
      tagline: "Walk each value to the index it would occupy in a sorted array - then the first wrong index is the answer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "for i in 0 .. n-1:",
        "    while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:",
        "        j = nums[i] - 1",
        "        swap nums[j] and nums[i]",
        "for i in 0 .. n-1:",
        "    if nums[i] != i + 1:",
        "        return i + 1",
        "return n + 1",
      ],
      code: `def first_missing_positive(nums):
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[j], nums[i] = nums[i], nums[j]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
      steps: [
        {
          title: "Every value v belongs at index v − 1",
          body:
            "If the array held 1..n, value `v` would sit at index `v - 1`. So: for each value that is in range, swap it toward its home index - and keep swapping until the cell is either out of range or already correct.\n\nThen the first index where `nums[i] != i + 1` reveals the answer. Start with `n = 4` and `i = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, -1, 1],
              caption: "index 0 wants 1 · index 1 wants 2 · index 2 wants 3 · index 3 wants 4",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 3 belongs at index 2",
          body:
            "`nums[0] = 3` is in 1..4, so its home is `j = 3 - 1 = 2`. Check that cell first: `nums[2] = −1`, and `−1 != 3`, so a swap is needed.\n\nSwap → `[−1, 4, 3, 1]`. The 3 is now home.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 4, 3, 1],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "swap", tone: "amber" }],
            },
            { kind: "calc", label: "home index", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "already home?", left: "−1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "i = 0: −1 is out of range → move on",
          body:
            "`nums[0]` is now −1. The while condition needs `1 <= −1`, which is false - a negative can never be placed, so leave it and advance `i` to 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 4, 3, 1],
              states: { 0: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "−1",
              result: "False",
              verdict: "too-small",
              verdictText: "out of range → while exits",
            },
          ],
        },
        {
          title: "i = 1: 4 belongs at index 3",
          body:
            "`nums[1] = 4`, home `j = 3`, and `nums[3] = 1 != 4` → swap → `[−1, 1, 3, 4]`.\n\nStill at `i = 1`: the value there is now 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 1, 3, 4],
              states: { 1: "active", 3: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
              connectors: [{ from: 1, to: 3, label: "swap", tone: "amber" }],
            },
            { kind: "calc", label: "home index", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "already home?", left: "1", op: "==", right: "4", result: "False" },
          ],
        },
        {
          title: "i = 1 again: 1 belongs at index 0",
          body:
            "The while loop re-checks the new value: `nums[1] = 1`, home `j = 0`, and `nums[0] = −1 != 1` → swap → `[1, −1, 3, 4]`.\n\nNow 1 is home. `nums[1] = −1` is out of range, so `i` advances.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 3, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }, { name: "i", index: 1 }],
              connectors: [{ from: 1, to: 0, label: "swap", tone: "amber" }],
            },
            { kind: "calc", label: "home index", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "already home?", left: "−1", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 2 and i = 3 are already home",
          body:
            "`i = 2`: `nums[2] = 3` and its home index is 2, where `nums[2] == 3` already - no swap. `i = 3`: `nums[3] = 4` at index 3 - no swap either.\n\nThe placement loop is done: `[1, −1, 3, 4]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 3, 4],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "3 at index 2?", left: "3", op: "==", right: "3", result: "True" },
            { kind: "calc", label: "4 at index 3?", left: "4", op: "==", right: "4", result: "True" },
          ],
        },
        {
          title: "Scan: index 1 is wrong → return 2",
          body:
            "Check `nums[i] == i + 1` from the left: index 0 holds 1 ✓, index 1 holds −1 but should hold 2 ✗ → return `i + 1 = 2`.\n\nIf every index matched, the answer would be `n + 1` (e.g. `[1, 2, 3, 4]` → 5). And the cost is O(n): each swap parks at least one value permanently, so there are at most n swaps.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the while loop terminates",
            text: "A swap only happens when nums[j] != nums[i], so at least one of the two values lands at its home index and never moves again. At most n swaps in total.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 3, 4],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
              indexLabels: ["want 1", "want 2", "want 3", "want 4"],
            },
            { kind: "calc", left: "−1", op: "!=", right: "2", result: "True", verdict: "match", verdictText: "first mismatch → return 2" },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

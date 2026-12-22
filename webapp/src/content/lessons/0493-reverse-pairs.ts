import type { Lesson } from "../../lib/types";

export const reversePairs: Lesson = {
  question: 493,
  statement:
    "Given an integer array `nums`, return the number of reverse pairs in it. A reverse pair is a pair of indices `(i, j)` with `0 <= i < j < nums.length` and `nums[i] > 2 * nums[j]`.",
  example: {
    input: "nums = [1, 3, 2, 3, 1]",
    output: "2",
    explanation: "The reverse pairs are (1, 4): 3 > 2·1 and (3, 4): 3 > 2·1. Note (2, 4) is not one: 2 > 2·1 is false because the inequality is strict.",
  },
  tags: ["Array", "Divide and Conquer", "Merge Sort", "Binary Indexed Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Check every pair i < j and count the ones where nums[i] > 2 * nums[j].",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if nums[i] > 2 * nums[j]:",
        "            count += 1",
        "return count",
      ],
      code: `def reverse_pairs(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] > 2 * nums[j]:
                count += 1
    return count`,
      steps: [
        {
          title: "Pin i = 0, j scans right",
          body:
            "A reverse pair is two indices `i < j` with `nums[i] > 2 * nums[j]`. The literal solution checks every such pair.\n\nWith `n = 5` there are 5·4/2 = 10 pairs. Pin `i = 0` and let `j` walk from 1 to 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "pairs", value: "10" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1: is 1 > 2·3?",
          body:
            "Compute the right side first: `2 × 3 = 6`. Only then compare: `1 > 6` is false, so this pair is not counted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 vs 2·3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "not greater → skip",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 3 vs 2·2",
          body:
            "`i = 1` pins 3 and `j = 2` gives the next right value 2. Compute `2 × 2 = 4`, then `3 > 4` is false.\n\nThis pair fails too - `count` is still 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "3 vs 2·2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "not greater → skip",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 1, j = 4: compute 2 × 1",
          body:
            "Stay on `i = 1` and jump to `j = 4` (the values in between already failed). The right side is `2 × 1 = 2` - compute it before comparing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "out", 1: "active", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "2·1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "3 > 2 → count = 1",
          body:
            "Now the comparison: `3 > 2` is true, so `(1, 4)` is a reverse pair and `count` becomes 1.\n\nThe pair is highlighted on the array.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "out", 1: "active", 2: "visited", 3: "visited", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "3 > 2", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "count it",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 2, j = 4: 2 > 2 is false",
          body:
            "Pin `i = 2` (value 2). The only remaining j is 4: `2 × 1 = 2`, and `2 > 2` is false - the inequality is strict, so equal values never count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "out", 1: "out", 2: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 4, label: "2 vs 2·1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "equal is not greater → skip",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "i = 3, j = 4: 3 > 2 → count = 2",
          body:
            "Pin `i = 3` (value 3) with `j = 4`: `2 × 1 = 2`, and `3 > 2` is true. `count` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "3 > 2", tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "count it",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "All 10 pairs were checked and exactly two passed. This is O(n²): for n = 100,000 that is five billion comparisons - hopeless. The next approaches stop checking every pair.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 2, 3, 1] },
            { kind: "answer", label: "return", value: "2", sub: "two reverse pairs" },
          ],
        },
      ],
    },
    {
      id: "merge-sort",
      name: "Merge sort counting",
      tagline: "Count crossing pairs during the merge: both halves are sorted, so one linear scan counts them all.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort_count(lo, hi):",
        "    if hi - lo <= 1: return 0",
        "    mid = (lo + hi) // 2",
        "    count = sort_count(lo, mid) + sort_count(mid, hi)",
        "    j = mid",
        "    for i in range(lo, mid):",
        "        while j < hi and nums[i] > 2 * nums[j]:",
        "            j += 1",
        "        count += j - mid",
        "    merge nums[lo:hi]          # both halves sorted",
        "    return count",
      ],
      code: `def reverse_pairs(nums):
    def sort_count(lo, hi):
        if hi - lo <= 1:
            return 0
        mid = (lo + hi) // 2
        count = sort_count(lo, mid) + sort_count(mid, hi)
        j = mid
        for i in range(lo, mid):
            while j < hi and nums[i] > 2 * nums[j]:
                j += 1
            count += j - mid
        nums[lo:hi] = sorted(nums[lo:hi])
        return count
    return sort_count(0, len(nums))`,
      steps: [
        {
          title: "Split, count, then merge",
          body:
            "Merge sort splits a range in half until the pieces are single elements, then merges sorted runs back together. A reverse pair is either inside the left half, inside the right half, or **crosses** the middle.\n\nEach half counts its own pairs recursively. Crossing pairs are counted just before merging - when both halves are already sorted, a single linear scan finds them all.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 2, 3, 1] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Root split: mid = (0 + 5) // 2 = 2",
          body:
            "First compute the middle: `0 + 5 = 5`, then `5 // 2 = 2`. The left half is indices `[0, 2)` and the right half is `[2, 5)`.\n\nRecursion always goes left first, so the right half waits on the call stack.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              window: { from: 0, to: 4 },
              states: { 0: "compare", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "mid", value: "5 // 2 = 2" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "sort_count", args: "lo=0, hi=5 · mid=2", state: "active" }],
            },
          ],
        },
        {
          title: "Left half [0, 2): 1 > 2·3?",
          body:
            "`sort_count(0, 2)` splits at `mid = 1`; the halves are single elements `[1]` and `[3]`. Before merging, count crossing pairs: compute `2 × 3 = 6`, then `1 > 6` is false.\n\nSo `count += j − mid = 1 − 1 = 0`, and the merge leaves `[1, 3]` in place.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 vs 2·3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", left: "1", op: ">", right: "6", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=0, hi=2 · merging", state: "active" },
                { name: "sort_count", args: "lo=0, hi=5 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right half splits at 3, then at 4",
          body:
            "Back in the root's right call: `2 + 5 = 7`, `7 // 2 = 3`. Its left piece `[2]` is alone, so it recurses into `[3, 5)`: `3 + 5 = 8`, `8 // 2 = 4`.\n\nNow the innermost call merges `[3]` and `[1]` - two single elements.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              window: { from: 2, to: 4 },
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "compare", 4: "compare" },
            },
            { kind: "calc", label: "right half", left: "2", op: "+", right: "5", result: "7" },
            { kind: "calc", label: "inner half", left: "3", op: "+", right: "5", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "7 // 2 = 3" },
                { name: "mid", value: "8 // 2 = 4" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=3, hi=5 · mid=4", state: "active" },
                { name: "sort_count", args: "lo=2, hi=5 · waiting", state: "waiting" },
                { name: "sort_count", args: "lo=0, hi=5 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compute 2 × nums[4] = 2",
          body:
            "Inside `sort_count(3, 5)`: `j` starts at `mid = 4` and `i = 3`. The while condition first computes the doubled right value: `2 × 1 = 2`.\n\nNothing is decided yet - just the arithmetic.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              window: { from: 3, to: 4 },
              states: { 3: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "2·1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=3, hi=5 · merging", state: "active" },
                { name: "sort_count", args: "lo=2, hi=5 · waiting", state: "waiting" },
                { name: "sort_count", args: "lo=0, hi=5 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 > 2 → j = 5, count += 1",
          body:
            "`3 > 2` is true, so `j` advances to 5. The condition is checked again, but `j = 5` is the end (`hi`), so the loop stops.\n\nEvery element taken from the right half is smaller than `nums[i]`: `j − mid = 5 − 4 = 1` pair. `count` becomes 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              window: { from: 3, to: 4 },
              states: { 3: "active", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "j advances",
            },
            { kind: "calc", label: "j − mid", left: "5", op: "−", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "j", value: "5 (end)" }, { name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Merge [3] and [1] → [1, 3]",
          body:
            "The two sorted halves are merged: `nums[3:5]` becomes `[1, 3]`.\n\nBack in `sort_count(2, 5)`, `j = 3` and `i = 2`. Compute the doubled right value: `2 × 1 = 2`, then `2 > 2` is false - strict again, so `count += 0`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 1, 3],
              window: { from: 2, to: 4 },
              states: { 2: "active", 3: "compare", 4: "visited" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 vs 2·1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=2, hi=5 · merging", state: "active" },
                { name: "sort_count", args: "lo=0, hi=5 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Merge → [1, 2, 3]",
          body:
            "`[2]` and `[1, 3]` merge into `[1, 2, 3]`, so `nums` becomes `[1, 3, 1, 2, 3]`. The right half is fully sorted and its count (1) returns to the root.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 1, 2, 3],
              window: { from: 2, to: 4 },
              states: { 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count", args: "lo=2, hi=5 → returns 1", state: "returning" },
                { name: "sort_count", args: "lo=0, hi=5 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root merge: i = 0, 1 vs 2·1",
          body:
            "Now the root merges `[1, 3]` with `[1, 2, 3]`, `j = 2`, `i = 0`. Compute `2 × 1 = 2`, then `1 > 2` is false, so `count += 0` and `i` moves on.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 1, 2, 3],
              window: { from: 0, to: 4 },
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 vs 2·1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "j", value: "2" }, { name: "count", value: "1" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "sort_count", args: "lo=0, hi=5 · merging", state: "active" }],
            },
          ],
        },
        {
          title: "i = 1: compute 2 × 1 = 2",
          body:
            "Next left element: 3. The right pointer is still at `j = 2` (value 1), so compute `2 × 1 = 2` first.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 1, 2, 3],
              window: { from: 0, to: 4 },
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2·1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "j", value: "2" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "3 > 2 → j = 3, now 3 > 2·2 = 4?",
          body:
            "`3 > 2` is true, so `j` advances to 3 and the while checks again: `2 × 2 = 4`, and `3 > 4` is false. The loop stops with `j = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 1, 2, 3],
              window: { from: 0, to: 4 },
              states: { 0: "visited", 1: "active", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "3 vs 2·2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "3", op: ">", right: "4", result: "False" },
            { kind: "vars", items: [{ name: "j", value: "3" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "count += 3 − 2 = 1 → total 2",
          body:
            "`j − mid = 3 − 2 = 1` crossing pair from this merge (3 at index 1 beats 1 at index 2). Root count = right half 1 + this 1 = 2.\n\nThe final merge sorts everything: `[1, 1, 2, 3, 3]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "j − mid", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "fenwick",
      name: "Fenwick tree (BIT)",
      tagline: "Sweep left to right: the tree counts how many earlier values are ≤ 2x, and seen − that is the number of new pairs.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "add(i): tree[i] += 1 at i, i + lowbit, ...",
        "query(i): sum tree[i], tree[i - lowbit], ...",
        "values = sorted(set of every x and 2x)",
        "rank = {value: position starting at 1}",
        "tree = [0] * (len(values) + 1)",
        "for x in nums:",
        "    count += seen - query(rank[2 * x])",
        "    add(rank[x])",
        "    seen += 1",
        "return count",
      ],
      code: `def reverse_pairs(nums):
    values = sorted(set(nums + [2 * x for x in nums]))
    rank = {v: r + 1 for r, v in enumerate(values)}
    tree = [0] * (len(values) + 1)
    def add(i):
        while i < len(tree):
            tree[i] += 1
            i += i & -i
    def query(i):
        total = 0
        while i > 0:
            total += tree[i]
            i -= i & -i
        return total
    count, seen = 0, 0
    for x in nums:
        count += seen - query(rank[2 * x])
        add(rank[x])
        seen += 1
    return count`,
      steps: [
        {
          title: "Compress every value and every 2x",
          body:
            "A Fenwick tree is indexed by position, not by value, so the first job is ranking. Collect every `x` **and** every `2x` (the comparisons need both), sort and deduplicate: `[1, 2, 3, 4, 6]` → ranks 1..5.\n\nThe tree has 6 slots (index 0 is unused) and starts all zeros.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 2, 3, 1] },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "3", state: "new" },
                { key: "4", value: "4", state: "new" },
                { key: "6", value: "5", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              caption: "tree[1..5] · tree[0] unused",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "seen", value: "0" }] },
          ],
        },
        {
          title: "x = 1: rank[2·1] = rank[2] = 2",
          body:
            "Sweep left to right. For the current `x`, every earlier value greater than `2x` forms a reverse pair with it. So first compute `2 × 1 = 2` and look up its rank - 2.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "3" },
                { key: "4", value: "4" },
                { key: "6", value: "5" },
              ],
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
            },
          ],
        },
        {
          title: "query(2) = tree[2] = 0",
          body:
            "`query(i)` sums `tree[i]`, then jumps down by the lowest set bit. Start at 2: add `tree[2] = 0`; `2 & -2 = 2`, so `i = 0` and the walk stops.\n\nTotal seen values `≤ 2`: 0.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 1: "compare" },
            },
            { kind: "calc", label: "query", left: "0", op: "+", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "query(2)", value: "0" }] },
          ],
        },
        {
          title: "count += 0 − 0 = 0, then add(1)",
          body:
            "There are 0 values greater than 2 among the seen ones (`0 − 0 = 0`), so `count` stays 0.\n\nThen register 1: `add(1)` climbs 1 → 2 → 4 (`i += i & -i`), bumping each slot. `seen` becomes 1.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "seen − query", left: "0", op: "−", right: "0", result: "0" },
            {
              kind: "array",
              label: "tree after add(1)",
              values: [1, 1, 0, 1, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 0: "active", 1: "active", 3: "active" },
              caption: "i = 1 → 2 → 4",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "seen", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 3: query(5) = tree[5] + tree[4] = 1",
          body:
            "`2 × 3 = 6`, rank 5. `query(5)`: add `tree[5] = 0`, jump `5 & -5 = 1` to `i = 4`; add `tree[4] = 1`, jump to 0. Total 1.\n\nSo `count += seen − query = 1 − 1 = 0`: the 1 seen so far is not greater than 6.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 3: "compare" },
              caption: "path 5 → 4",
            },
            { kind: "calc", label: "path sum", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "seen − query", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "add(3): tree[3] and tree[4] grow",
          body:
            "`add(3)` touches slot 3 (`tree[3] = 1`), then 4 (`tree[4] = 2`), then 8 - out of range. `seen` becomes 2.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 1, 2, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 2: "active", 3: "active" },
              caption: "i = 3 → 4 → 8 (stop)",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "seen", value: "2" }] },
          ],
        },
        {
          title: "x = 2: query(4) = tree[4] = 2",
          body:
            "`2 × 2 = 4`, rank 4. `query(4)` adds `tree[4] = 2` and stops. Both seen values (1 and 3) are ≤ 4, so `count += 2 − 2 = 0`.\n\nThen `add(2)` bumps slots 2 and 4: the tree becomes `[1, 2, 1, 3, 0]`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 1, 2, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 3: "compare" },
            },
            { kind: "calc", label: "seen − query", left: "2", op: "−", right: "2", result: "0" },
            {
              kind: "array",
              label: "tree after add(2)",
              values: [1, 2, 1, 3, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 1: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "seen", value: "3" }] },
          ],
        },
        {
          title: "x = 3: query(5) = 0 + 3 = 3",
          body:
            "`2 × 3 = 6`, rank 5. `query(5) = tree[5] + tree[4] = 0 + 3 = 3` - all three seen values are ≤ 6. `count += 3 − 3 = 0`.\n\n`add(3)` gives tree `[1, 2, 2, 4, 0]`, `seen = 4`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "path sum", left: "0", op: "+", right: "3", result: "3" },
            { kind: "calc", label: "seen − query", left: "3", op: "−", right: "3", result: "0" },
            {
              kind: "array",
              label: "tree after add(3)",
              values: [1, 2, 2, 4, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 2: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "seen", value: "4" }] },
          ],
        },
        {
          title: "x = 1: count += 4 − 2 = 2",
          body:
            "Last element: `2 × 1 = 2`, rank 2. `query(2) = tree[2] = 2` counts seen values ≤ 2. There are 4 seen in total, so `4 − 2 = 2` are greater than 2 - exactly the pairs `(1, 4)` and `(3, 4)`.\n\n`count` becomes 2, and `add(1)` finishes the sweep.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 3, 1],
              states: { 0: "found", 1: "found", 2: "visited", 3: "found", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 2, 4, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
              states: { 1: "compare" },
            },
            { kind: "calc", label: "seen − query", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }, { name: "seen", value: "4" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "One sweep, one query and one update per element - O(n log n) time with O(n) space for the tree and ranks.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (final)",
              values: [2, 3, 2, 5, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5"],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

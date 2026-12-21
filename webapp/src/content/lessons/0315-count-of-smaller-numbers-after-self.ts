import type { Lesson } from "../../lib/types";

export const countSmallerAfterSelf: Lesson = {
  question: 315,
  statement:
    "Given an integer array `nums`, return an array `counts` where `counts[i]` is the number of elements to the right of `nums[i]` that are smaller than `nums[i]`.",
  example: {
    input: "nums = [5, 2, 6, 1]",
    output: "[2, 1, 1, 0]",
    explanation:
      "After 5 come 2 and 1 (two smaller). After 2 comes 1 (one). After 6 comes 1 (one). After 1 come nothing (zero).",
  },
  tags: ["Array", "Binary Search", "Divide and Conquer", "Binary Indexed Tree", "Merge Sort"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, scan everything to its right and count what is smaller.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in range(n):",
        "    count = 0",
        "    for j in range(i + 1, n):",
        "        if nums[j] < nums[i]:",
        "            count += 1",
        "    result.append(count)",
        "return result",
      ],
      code: `def count_smaller(nums):
    result = []
    for i in range(len(nums)):
        count = 0
        for j in range(i + 1, len(nums)):
            if nums[j] < nums[i]:
                count += 1
        result.append(count)
    return result`,
      steps: [
        {
          title: "Pin i = 0 at value 5",
          body:
            "The definition is literal: for each index `i`, look at every index `j > i` and count the values smaller than `nums[i]`.\n\nStart with `i = 0`, `nums[0] = 5`, and `count = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "nums[i]", value: "5" }, { name: "count", value: "0" }] },
            { kind: "array", label: "result", values: ["?", "?", "?", "?"] },
          ],
        },
        {
          title: "j = 1: 2 < 5 → count 1",
          body:
            "Compare the next value with the pinned one: `2 < 5` is true, so this element counts - `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "2 < 5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "smaller → count it" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 2: 6 < 5 is false",
          body:
            "`6 < 5` is false, so 6 does not count and `count` stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              states: { 0: "active", 1: "visited", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "6 < 5?", tone: "muted" }],
            },
            { kind: "calc", left: "6", op: "<", right: "5", result: "False", verdict: "too-big", verdictText: "not smaller → skip" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "j = 3: 1 < 5 → count 2, store result[0]",
          body:
            "`1 < 5` is true, so `count` becomes 2. The inner loop is over: write `result[0] = 2` and move `i` to 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "1 < 5", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "<", right: "5", result: "True", verdict: "match", verdictText: "count it" },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "result", values: [2, "?", "?", "?"], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: 6 < 2 is false",
          body:
            "Pin `i = 1` (value 2), reset `count = 0`, and start `j` at 2. First comparison: `6 < 2` is false.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              states: { 0: "out", 1: "active", 2: "compare" },
            },
            { kind: "calc", left: "6", op: "<", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 1 < 2 → result[1] = 1",
          body:
            "`j = 3`: `1 < 2` is true, `count` becomes 1, and the scan ends. Store `result[1] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
              states: { 0: "out", 1: "active", 2: "visited", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "1 < 2", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "count it" },
            { kind: "array", label: "result", values: [2, 1, "?", "?"], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "i = 2: 1 < 6 → count 1",
          body:
            "Pin `i = 2` (value 6). Only `j = 3` is left: `1 < 6` is true, so `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 3, tone: "mint" }],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "1 < 6", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "<", right: "6", result: "True", verdict: "match", verdictText: "count it" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Store result[2] = 1",
          body:
            "The inner loop is over, so append `count`: `result[2] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 2 }],
              states: { 0: "out", 1: "out", 2: "active", 3: "visited" },
            },
            { kind: "array", label: "result", values: [2, 1, 1, "?"], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "i = 3: nothing to the right → 0",
          body:
            "The last element has no `j > i`, so its loop body never runs and `count` stays 0: `result[3] = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 3 }],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
            },
            { kind: "array", label: "result", values: [2, 1, 1, 0], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" } },
          ],
        },
        {
          title: "Return [2, 1, 1, 0]",
          body:
            "Every pair `(i, j)` with `j > i` was compared once - about n²/2 comparisons. Correct, but too slow for large inputs.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [5, 2, 6, 1] },
            { kind: "answer", label: "return", value: "[2, 1, 1, 0]" },
          ],
        },
      ],
    },
    {
      id: "merge-sort",
      name: "Merge sort with counts",
      tagline: "Sort (value, index) pairs; whenever a right-half value is taken before a left one, every remaining left index gains a smaller-after element.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "pairs = [(value, index), ...]",
        "counts = [0] * n",
        "def sort_count(lo, hi):",
        "    if hi - lo <= 1: return",
        "    mid = (lo + hi) // 2",
        "    sort_count(lo, mid)",
        "    sort_count(mid, hi)",
        "    merge the sorted halves in order",
        "    take right while right value < left value",
        "    take left; counts[left index] += right taken",
        "    copy the merged run back into pairs",
        "sort_count(0, n); return counts",
      ],
      code: `def count_smaller(nums):
    pairs = [(v, i) for i, v in enumerate(nums)]
    counts = [0] * len(nums)
    def sort_count(lo, hi):
        if hi - lo <= 1:
            return
        mid = (lo + hi) // 2
        sort_count(lo, mid)
        sort_count(mid, hi)
        merged, j = [], mid
        for i in range(lo, mid):
            while j < hi and pairs[j][0] < pairs[i][0]:
                merged.append(pairs[j])
                j += 1
            merged.append(pairs[i])
            counts[pairs[i][1]] += j - mid
        pairs[lo:hi] = merged + pairs[j:hi]
    sort_count(0, len(nums))
    return counts`,
      steps: [
        {
          title: "Keep the original index with each value",
          body:
            "After sorting we would lose track of where each number came from, so pair every value with its original index: `(5, 0), (2, 1), (6, 2), (1, 3)`.\n\n`counts` starts as four zeros. The plan: merge sort these pairs and count during the merge.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "pairs (value@index)",
              values: ["5@0", "2@1", "6@2", "1@3"],
              caption: "value@original index",
            },
            { kind: "array", label: "counts", values: [0, 0, 0, 0], indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Split [0, 4) at mid = (0 + 4) // 2 = 2",
          body:
            "Merge sort halves the range until runs have one element, which is already sorted.\n\nCompute the middle first: `0 + 4 = 4`, and `4 // 2 = 2`. So the halves are `[0, 2)` and `[2, 4)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["5@0", "2@1", "6@2", "1@3"],
              states: { 0: "compare", 1: "compare", 2: "muted", 3: "muted" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "hi - lo", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "mid", value: "4 // 2 = 2" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "sort_count(0, 4)", args: "mid=2", state: "active" }] },
          ],
        },
        {
          title: "Left half [0, 2) splits into [5@0] and [2@1]",
          body:
            "`sort_count(0, 2)` computes `mid = 1`, recurses on the two single elements, and returns immediately - a run of length 1 is sorted.\n\nNow the merge of `[(5, 0)]` and `[(2, 1)]` begins.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["5@0", "2@1", "6@2", "1@3"],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count(0, 2)", args: "mid=1 · merging", state: "active" },
                { name: "sort_count(0, 4)", args: "mid=2 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Merge left: 2 < 5 → counts[0] += 1",
          body:
            "The right head is 2 and the left head is 5. Compute the comparison: `2 < 5` is true, so 2 is taken first.\n\nEvery left element still waiting (just 5) now has one smaller element after it. The right side has produced `j - mid = 2 - 1 = 1` element, so `counts[0] += 1`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["5@0", "2@1", "6@2", "1@3"],
              states: { 0: "compare", 1: "active", 2: "muted", 3: "muted" },
              connectors: [{ from: 1, to: 0, label: "2 < 5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "take right first" },
            { kind: "calc", label: "right taken", left: "2", op: "−", right: "1", result: "1" },
            { kind: "array", label: "counts", values: [1, 0, 0, 0], states: { 0: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "merged run", values: ["2@1", "5@0"], states: { 0: "visited", 1: "visited" } },
          ],
        },
        {
          title: "Right half [2, 4) splits into [6@2] and [1@3]",
          body:
            "`sort_count(2, 4)` computes `mid = 3` and recurses on the single elements. Then it merges `[(6, 2)]` with `[(1, 3)]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["2@1", "5@0", "6@2", "1@3"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "active" },
              window: { from: 2, to: 3 },
              caption: "the left half is already sorted",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort_count(2, 4)", args: "mid=3 · merging", state: "active" },
                { name: "sort_count(0, 4)", args: "mid=2 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Merge right: 1 < 6 → counts[2] += 1",
          body:
            "`1 < 6` is true, so 1 is taken before 6. The right side has produced `j - mid = 4 - 3 = 1` element, and it is smaller than 6, so `counts[2] += 1`.\n\nThe right half is now `[(1, 3), (6, 2)]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["2@1", "5@0", "6@2", "1@3"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "active" },
              connectors: [{ from: 3, to: 2, label: "1 < 6", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "<", right: "6", result: "True", verdict: "match", verdictText: "take right first" },
            { kind: "calc", label: "right taken", left: "4", op: "−", right: "3", result: "1" },
            { kind: "array", label: "counts", values: [1, 0, 1, 0], states: { 0: "visited", 2: "active" }, indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Final merge: 1 < 2 → counts[1] += 1",
          body:
            "Now merge `[(2, 1), (5, 0)]` with `[(1, 3), (6, 2)]`, `mid = 2`. Left head is 2, right head is 1: `1 < 2` is true, so 1 is taken and `j` moves from 2 to 3.\n\n`counts[1] += 3 - 2 = 1`: exactly one smaller element (1) sits after index 1.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["2@1", "5@0", "1@3", "6@2"],
              states: { 0: "compare", 1: "muted", 2: "active", 3: "muted" },
              connectors: [{ from: 2, to: 0, label: "1 < 2", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "take right first" },
            { kind: "calc", label: "right taken", left: "3", op: "−", right: "2", result: "1" },
            { kind: "array", label: "counts", values: [1, 1, 1, 0], states: { 0: "visited", 1: "active", 2: "visited" }, indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Next left: 6 < 5 is false → counts[0] += 1",
          body:
            "Left head is now 5, right head is 6: `6 < 5` is false, so 5 is taken and `j` stays 3.\n\nStill `j - mid = 1` smaller element was taken from the right, so `counts[0] += 1` - on top of the 1 from the left merge, 5 ends with 2.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["5@0", "6@2"],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 1, to: 0, label: "6 < 5?", tone: "muted" }],
            },
            { kind: "calc", left: "6", op: "<", right: "5", result: "False", verdict: "too-big", verdictText: "take left" },
            { kind: "calc", label: "right taken", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "counts[0]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "counts", values: [2, 1, 1, 0], states: { 0: "found", 1: "visited", 2: "visited" }, indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Copy the merged run back",
          body:
            "The merged run `[(1, 3), (2, 1), (5, 0), (6, 2)]` is written back into `pairs`, which is now fully sorted by value.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "pairs (sorted)",
              values: ["1@3", "2@1", "5@0", "6@2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Return counts = [2, 1, 1, 0]",
          body:
            "Index 3 never got a count because nothing follows it. Every level of the merge touches n elements and there are log n levels: O(n log n).\n\nThe answer is `[2, 1, 1, 0]`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [2, 1, 1, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 1, 0]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "fenwick",
      name: "Fenwick tree (BIT)",
      tagline: "Sweep right to left: a Fenwick tree over compressed values answers “how many smaller” in O(log n), then registers the current value.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rank = {value: position in sorted unique values}",
        "tree = [0] * (m + 1)",
        "for i from n-1 down to 0:",
        "    r = rank[nums[i]]",
        "    result[i] = query(r - 1)   # smaller values seen so far",
        "    add(r)                    # remember nums[i]",
        "query(i): sum tree[i], tree[i - lowbit], ...",
        "add(i): tree[i] += 1 at i, i + lowbit, ...",
        "return result",
      ],
      code: `def count_smaller(nums):
    rank = {v: r + 1 for r, v in enumerate(sorted(set(nums)))}
    tree = [0] * (len(rank) + 1)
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
    result = [0] * len(nums)
    for i in range(len(nums) - 1, -1, -1):
        r = rank[nums[i]]
        result[i] = query(r - 1)
        add(r)
    return result`,
      steps: [
        {
          title: "Compress values to ranks 1..4",
          body:
            "The Fenwick tree is indexed by value order, not by the values themselves - gaps like 2 → 5 would waste space. Sort the unique values `[1, 2, 5, 6]` and number them: 1→1, 2→2, 5→3, 6→4.\n\nThe tree has `m + 1 = 5` slots (index 0 is unused); all start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [5, 2, 6, 1] },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "2", state: "new" },
                { key: "5", value: "3", state: "new" },
                { key: "6", value: "4", state: "new" },
              ],
            },
            { kind: "array", label: "tree", values: [0, 0, 0, 0], indexLabels: ["t1", "t2", "t3", "t4"], caption: "tree[1..4] · tree[0] unused" },
            { kind: "array", label: "result", values: ["?", "?", "?", "?"] },
          ],
        },
        {
          title: "i = 3: value 1 → rank 1, query(0)",
          body:
            "Sweep from the right so that, when we reach position `i`, the tree already holds everything after it. For `nums[3] = 1`, `rank[1] = 1`.\n\nWe ask for the number of values below rank 1 - compute the query index first: `1 - 1 = 0`.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 3 }],
              states: { 3: "active" },
            },
            { kind: "calc", label: "query index", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "tree", values: [0, 0, 0, 0], indexLabels: ["t1", "t2", "t3", "t4"] },
          ],
        },
        {
          title: "query(0) = 0 → result[3] = 0",
          body:
            "`query` walks down from `i` by removing the lowest set bit. With `i = 0` the loop never runs, so the answer is 0 - nothing smaller has been seen yet.\n\nStore `result[3] = 0`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "query(0)", left: "0", op: "+", right: "0", result: "0" },
            { kind: "array", label: "result", values: ["?", "?", "?", 0], states: { 3: "found" } },
          ],
        },
        {
          title: "add(1): update t1, t2, t4",
          body:
            "Registering rank 1 means `tree[1] += 1`, then jump by the lowest bit: `1 & -1 = 1`, so `i = 2`; `2 & -2 = 2`, so `i = 4`; `4 & -4 = 4`, so `i = 8` and the loop stops.\n\nSo slots 1, 2 and 4 each become 1.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1],
              indexLabels: ["t1", "t2", "t3", "t4"],
              states: { 0: "active", 1: "active", 3: "active" },
              caption: "i = 1 → 2 → 4",
            },
          ],
        },
        {
          title: "i = 2: value 6 → rank 4, query(3)",
          body:
            "`rank[6] = 4`, so the query index is `4 - 1 = 3`. The tree already contains the 1 from the right, so there may be something to count.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 2 }],
              states: { 3: "visited", 2: "active" },
            },
            { kind: "calc", label: "query index", left: "4", op: "−", right: "1", result: "3" },
            { kind: "array", label: "tree", values: [1, 1, 0, 1], indexLabels: ["t1", "t2", "t3", "t4"] },
          ],
        },
        {
          title: "query(3) = t3 + t2 = 0 + 1 = 1",
          body:
            "Start at 3: add `tree[3] = 0`, then `3 & -3 = 1`, so `i = 2`: add `tree[2] = 1`, then `2 & -2 = 2`, so `i = 0` and stop.\n\nTotal `0 + 1 = 1` → `result[2] = 1`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "array", label: "tree", values: [1, 1, 0, 1], indexLabels: ["t1", "t2", "t3", "t4"], states: { 1: "compare", 2: "compare" } },
            { kind: "calc", label: "path 3 → 2", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "one smaller value" },
            { kind: "array", label: "result", values: ["?", "?", 1, 0], states: { 2: "found", 3: "visited" } },
          ],
        },
        {
          title: "add(4): only t4 changes",
          body:
            "`i = 4`: `tree[4]` becomes 2, then `4 & -4 = 4` pushes `i` to 8, which is out of range.\n\nOnly one slot is touched - the higher the index, the shorter the update path.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "array", label: "tree", values: [1, 1, 0, 2], indexLabels: ["t1", "t2", "t3", "t4"], states: { 3: "active" }, caption: "i = 4 → 8 (stop)" },
          ],
        },
        {
          title: "i = 1: value 2 → rank 2, query(1) = 1",
          body:
            "`rank[2] = 2`, query index `2 - 1 = 1`. `query(1)` adds `tree[1] = 1`, then `1 & -1 = 1` gives `i = 0`, stop.\n\nSo `result[1] = 1`. Then `add(2)`: `tree[2] = 2` and `tree[4] = 3`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 1 }],
              states: { 3: "visited", 2: "visited", 1: "active" },
            },
            { kind: "calc", label: "query index", left: "2", op: "−", right: "1", result: "1" },
            { kind: "array", label: "tree", values: [1, 2, 0, 3], indexLabels: ["t1", "t2", "t3", "t4"], states: { 0: "visited", 1: "active", 3: "active" } },
            { kind: "array", label: "result", values: ["?", 1, 1, 0], states: { 1: "found", 2: "visited", 3: "visited" } },
          ],
        },
        {
          title: "i = 0: value 5 → rank 3, query(2) = 2",
          body:
            "`rank[5] = 3`, query index `3 - 1 = 2`. `query(2)` adds `tree[2] = 2`, then `2 & -2 = 2` gives `i = 0`, stop.\n\n`result[0] = 2`. Finally `add(3)`: `tree[3] = 1`, then `i = 4`: `tree[4] = 4`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 6, 1],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", label: "query index", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "query(2)", left: "2", op: "+", right: "0", result: "2", verdict: "match", verdictText: "two smaller values" },
            { kind: "array", label: "tree", values: [1, 2, 1, 4], indexLabels: ["t1", "t2", "t3", "t4"], states: { 2: "active", 3: "active" } },
            { kind: "array", label: "result", values: [2, 1, 1, 0], states: { 0: "found", 1: "visited", 2: "visited", 3: "visited" } },
          ],
        },
        {
          title: "Return [2, 1, 1, 0]",
          body:
            "Each element triggers one query and one update, each O(log n): O(n log n) total. The sweep from the right is what makes “seen so far” mean “after me”.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "array", label: "tree (final)", values: [1, 2, 1, 4], indexLabels: ["t1", "t2", "t3", "t4"] },
            { kind: "answer", label: "return", value: "[2, 1, 1, 0]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

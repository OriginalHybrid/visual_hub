import type { Lesson } from "../../lib/types";

export const createSortedArrayThroughInstructions: Lesson = {
  question: 1649,
  statement:
    "You build a sorted array from an empty one, inserting each value of `instructions` in order. An insertion costs the minimum of the number of elements strictly smaller and strictly larger than the value already in the array. Return the total cost of all insertions modulo 10^9 + 7.",
  example: {
    input: "instructions = [1,5,6,2]",
    output: "1",
    explanation: "1, 5 and 6 cost 0. Before inserting 2 the array is [1,5,6]: one element is smaller and two are larger, so min(1, 2) = 1.",
  },
  tags: ["Array", "Binary Search", "Merge Sort", "Binary Indexed Tree"],
  approaches: [
    {
      id: "scan-insert",
      name: "Scan and insert",
      tagline: "Keep the array sorted, count smaller and larger by walking it, then insert - the most literal version.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "nums = []; total = 0",
        "for x in instructions:",
        "    smaller = number of y in nums with y < x",
        "    larger = number of y in nums with y > x",
        "    total += min(smaller, larger)",
        "    insert x into nums at its sorted position",
        "return total % (10^9 + 7)",
      ],
      code: `def create_sorted_array(instructions):
    MOD = 10**9 + 7
    nums = []
    total = 0
    for x in instructions:
        smaller = sum(y < x for y in nums)
        larger = sum(y > x for y in nums)
        total += min(smaller, larger)
        pos = 0
        while pos < len(nums) and nums[pos] <= x:
            pos += 1
        nums.insert(pos, x)
    return total % MOD`,
      steps: [
        {
          title: "Build the array one value at a time",
          body:
            "Every instruction is inserted into a sorted array `nums`, and the cost is `min(smaller, larger)` - the cheaper side to shift when inserting.\n\nTrace `instructions = [1, 5, 6, 2]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2] },
            {
              kind: "vars",
              items: [
                { name: "nums", value: "[]" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: 0 smaller, 0 larger",
          body: "`nums` is empty, so both counts are 0 and the cost is `min(0, 0) = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2], pointers: [{ name: "x", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "0" },
                { name: "larger", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Insert 1",
          body: "The array stays sorted: `nums = [1]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [{ kind: "array", label: "nums", values: [1], states: { 0: "found" } }],
        },
        {
          title: "5 and 6: still nothing larger",
          body:
            "For `x = 5`, only 1 is smaller: `min(1, 0) = 0`. For `x = 6`, 1 and 5 are smaller: `min(2, 0) = 0`.\n\nInserting the largest value is always free, so `nums = [1, 5, 6]` and `total` is still 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "1, then 2" },
                { name: "larger", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 2: scan [1, 5, 6]",
          body: "Now the array has values on both sides. Walking it: 1 is smaller, while 5 and 6 are larger.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 6],
              states: { 0: "found", 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "instructions", values: [1, 5, 6, 2], pointers: [{ name: "x", index: 3 }] },
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "1" },
                { name: "larger", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Cost = min(1, 2) = 1",
          body: "One element on the left, two on the right - the cheaper insert shifts one element. `total = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 6],
              states: { 0: "found", 1: "compare", 2: "compare" },
            },
            { kind: "calc", label: "cost", left: "1", op: "min", right: "2", result: "1" },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Insert 2 → [1, 2, 5, 6]",
          body: "The scan stopped right after 1 (`pos = 1`), so 2 is inserted there and 5, 6 shift right.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 5, 6],
              states: { 1: "found", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Return 1",
          body: "The costs were 0 + 0 + 0 + 1 = 1.\n\nEvery instruction scans up to n elements, so the total is O(n²).",
          pseudoLine: 7,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Why it is slow",
            text: "n can be 10^5: about 10^10 comparisons. The next approaches replace the scan - and then the insertion - with better structures.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "[1, 2, 5, 6]" }],
        },
      ],
    },
    {
      id: "bisect-insort",
      name: "Binary search + insert",
      tagline: "Use bisect to count smaller and larger in O(log n) - but inserting into a Python list still shifts elements.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "nums = []; total = 0",
        "for x in instructions:",
        "    smaller = bisect_left(nums, x)      # first index >= x",
        "    larger = len(nums) - bisect_right(nums, x)",
        "    total += min(smaller, larger)",
        "    insort(nums, x)",
        "return total % (10^9 + 7)",
      ],
      code: `from bisect import bisect_left, bisect_right, insort

def create_sorted_array(instructions):
    MOD = 10**9 + 7
    nums = []
    total = 0
    for x in instructions:
        smaller = bisect_left(nums, x)
        larger = len(nums) - bisect_right(nums, x)
        total += min(smaller, larger)
        insort(nums, x)
    return total % MOD`,
      steps: [
        {
          title: "bisect instead of scanning",
          body:
            "`bisect_left(nums, x)` = first index with a value ≥ x, which is exactly the number of smaller elements.\n\n`bisect_right(nums, x)` = first index with a value > x, so `len(nums) - bisect_right` counts the larger ones. Both run in O(log n).",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2] },
            {
              kind: "vars",
              items: [
                { name: "nums", value: "[]" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "1, 5, 6: each is the new maximum",
          body:
            "For an increasing prefix `bisect_left = bisect_right = len(nums)`, so larger is always 0 and each cost is 0.\n\n`nums = [1, 5, 6]`, `total = 0`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "x = 2: bisect_left → 1",
          body: "In `[1, 5, 6]` the first value ≥ 2 is 5 at index 1. So `smaller = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 6],
              pointers: [{ name: "left", index: 1 }],
              states: { 0: "found", 1: "active" },
            },
            { kind: "vars", items: [{ name: "smaller", value: "1" }] },
          ],
        },
        {
          title: "bisect_right → 1, larger = 2",
          body: "The first value > 2 is also 5 at index 1. `larger = len(nums) - 1 = 3 - 1 = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 6],
              pointers: [{ name: "right", index: 1 }],
              states: { 0: "found", 1: "active", 2: "compare" },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Cost 1 → total 1",
          body: "`min(1, 2) = 1`, added to the running total.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "cost", left: "1", op: "min", right: "2", result: "1" },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "insort shifts two elements",
          body:
            "`insort` finds the spot in O(log n) but the list insert still moves every element after it - 5 and 6 shift right.\n\n`nums = [1, 2, 5, 6]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 5, 6],
              states: { 1: "found", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Return 1",
          body: "Counting is O(log n) now, but the O(n) insert keeps the total at O(n²). A structure that can insert and count in O(log n) is next.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n²) - the insert dominates" }],
        },
      ],
    },
    {
      id: "merge-sort-count",
      name: "Merge sort counting",
      tagline: "Merge sort counts, for every element, how many earlier elements are smaller and how many are larger - all in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def count_before(strict):",
        "    counts = [0] * n",
        "    def merge(a):",
        "        split a in half, sort each half recursively",
        "        merge the halves, smallest first",
        "        for each right element r:",
        "            skip left elements < r (or <= r if not strict)",
        "            counts[r.index] += number skipped",
        "    merge((value, index) pairs)",
        "    return counts",
        "less = count_before(True)",
        "leq = count_before(False)",
        "return sum(min(less[i], i - leq[i])) % (10^9 + 7)",
      ],
      code: `def count_before(nums, strict):
    counts = [0] * len(nums)
    def merge(a):
        if len(a) <= 1:
            return a
        mid = len(a) // 2
        left, right = merge(a[:mid]), merge(a[mid:])
        out, i = [], 0
        for v, idx in right:
            while i < len(left) and (left[i][0] < v if strict else left[i][0] <= v):
                out.append(left[i])
                i += 1
            counts[idx] += i
            out.append((v, idx))
        return out + left[i:]
    merge([(v, i) for i, v in enumerate(nums)])
    return counts

def create_sorted_array(instructions):
    MOD = 10**9 + 7
    less = count_before(instructions, True)
    leq = count_before(instructions, False)
    return sum(min(less[i], i - leq[i]) for i in range(len(instructions))) % MOD`,
      steps: [
        {
          title: "Sort with merge sort, count on the way up",
          body:
            "For each element we want the number of earlier elements that are smaller, and the number that are ≤ it. A merge of two sorted halves knows both: when a right element is taken, the left elements already taken all come before it and are smaller.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2] },
            {
              kind: "frames",
              label: "recursion (index 0 = current)",
              frames: [
                { name: "merge([1,5,6,2])", args: "mid = 2", state: "active" },
                { name: "merge([1,5])", state: "waiting" },
                { name: "merge([6,2])", state: "waiting" },
              ],
            },
            { kind: "array", label: "counts (less)", values: [0, 0, 0, 0] },
          ],
        },
        {
          title: "Merge [1, 5]: 1 is smaller",
          body: "Right element 5: skip left while `1 < 5` → one element skipped → `counts[1] += 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "left", values: [1], states: { 0: "found" } },
            { kind: "array", label: "right", values: [5], states: { 0: "active" } },
            { kind: "array", label: "counts (less)", values: [0, 1, 0, 0], states: { 1: "found" } },
          ],
        },
        {
          title: "Merge [6, 2]: 6 is not smaller",
          body: "Right element 2: left holds 6, and `6 < 2` is false → skip nothing → `counts[3] += 0`.\n\nThe merged half becomes `[2, 6]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "left", values: [6], states: { 0: "compare" } },
            { kind: "array", label: "right", values: [2], states: { 0: "active" } },
            { kind: "array", label: "counts (less)", values: [0, 1, 0, 0] },
          ],
        },
        {
          title: "Top merge: right element 2",
          body: "Left is `[1, 5]`, right is `[2, 6]`. For `r = 2`: skip left elements `< 2` → skip 1 → `counts[3] += 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "instructions",
              values: [1, 5, 6, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "array", label: "counts (less)", values: [0, 1, 0, 1], states: { 3: "active" } },
          ],
        },
        {
          title: "Top merge: right element 6",
          body: "For `r = 6`: 5 is also smaller, so two left elements are skipped → `counts[2] += 2`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "instructions",
              values: [1, 5, 6, 2],
              states: { 0: "found", 1: "found", 2: "active", 3: "visited" },
            },
            { kind: "array", label: "counts (less)", values: [0, 1, 2, 1], states: { 2: "active" } },
          ],
        },
        {
          title: "less = [0, 1, 2, 1]",
          body: "One pass done. Each entry counts earlier elements strictly smaller: 5 has one, 6 has two, 2 has one.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "array", label: "less", values: [0, 1, 2, 1], states: { 0: "visited", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Repeat with ≤ for leq",
          body: "The same merge with `left[i] <= v`. There are no duplicates here, so `leq` equals `less`: `[0, 1, 2, 1]`.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "strict", value: "False" },
                { name: "leq", value: "[0, 1, 2, 1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "greater[i] = i − leq[i]",
          body: "At index i there are i earlier elements; those not ≤ x are greater: `[0, 0, 0, 2]`.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            { kind: "array", label: "greater", values: [0, 0, 0, 2], states: { 3: "found" } },
            { kind: "calc", label: "index 3", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "min pairs → 1",
          body: "`min(0,0) + min(1,0) + min(2,0) + min(1,2) = 0 + 0 + 0 + 1 = 1`.\n\nO(n log n) time - much better than the scans.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "fenwick",
      name: "Fenwick tree (BIT)",
      tagline: "A Fenwick tree over the value range answers “how many smaller?” and “how many larger?” with two prefix sums in O(log m).",
      time: "O(n log m)",
      space: "O(m)",
      pseudocode: [
        "query(i): sum tree[i], tree[i - lowbit], ... down to 0",
        "add(i): tree[i] += 1 at i, i + lowbit, ... up to m",
        "tree = [0] * (max(instructions) + 1)",
        "total = 0",
        "for i, x in enumerate(instructions):",
        "    smaller = query(x - 1)",
        "    larger = i - query(x)",
        "    total += min(smaller, larger)",
        "    add(x)",
        "return total % (10^9 + 7)",
      ],
      code: `def create_sorted_array(instructions):
    MOD = 10**9 + 7
    m = max(instructions)
    tree = [0] * (m + 1)
    def add(i):
        while i <= m:
            tree[i] += 1
            i += i & -i
    def query(i):
        total = 0
        while i > 0:
            total += tree[i]
            i -= i & -i
        return total
    total = 0
    for i, x in enumerate(instructions):
        smaller = query(x - 1)
        larger = i - query(x)
        total += min(smaller, larger)
        add(x)
    return total % MOD`,
      steps: [
        {
          title: "A tree over the value range",
          body:
            "`tree` has one slot per value (1-based), and node i stores the count of the range `i - lowbit(i) + 1 .. i`.\n\nEvery insert adds 1 along `i, i + lowbit(i), ...`; every prefix query walks the other way. `m = max(instructions) = 6`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2] },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              caption: "t1 covers 1 · t2 covers 1-2 · t3 covers 3 · t4 covers 1-4 · t5 covers 5 · t6 covers 5-6",
            },
          ],
        },
        {
          title: "x = 1: smaller = query(0) = 0",
          body: "Nothing has been inserted, so nothing is below 1. `larger = i - query(1) = 0 - 0 = 0` too.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
            },
            { kind: "vars", items: [{ name: "smaller", value: "0" }, { name: "larger", value: "0" }] },
          ],
        },
        {
          title: "add(1): t1 → t2 → t4",
          body: "`1 + lowbit(1) = 2`, `2 + 2 = 4`, `4 + 4 = 8` (stop). Three nodes gain one.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1, 0, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              states: { 0: "active", 1: "active", 3: "active" },
              caption: "1 → 2 → 4",
            },
          ],
        },
        {
          title: "x = 5: query(4) = 1",
          body: "`query(4)` = t4 = 1 → one smaller value. `query(5)` = t5 + t4 = 0 + 1 = 1 → `larger = 1 - 1 = 0`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2], pointers: [{ name: "i", index: 1 }] },
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1, 0, 0],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              states: { 3: "compare" },
            },
            { kind: "calc", label: "larger = 1 − 1", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "add(5): t5 → t6",
          body: "`5 + 1 = 6`, `6 + 2 = 8` (stop).",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1, 1, 1],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              states: { 4: "active", 5: "active" },
              caption: "5 → 6",
            },
          ],
        },
        {
          title: "x = 6: query(5) = 2",
          body: "`smaller = query(5)` = t5 + t4 = 1 + 1 = 2. `query(6)` = t6 + t4 = 1 + 1 = 2, so `larger = 2 - 2 = 0`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2], pointers: [{ name: "i", index: 2 }] },
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1, 1, 1],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              states: { 4: "compare", 3: "compare", 5: "compare" },
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "add(6): t6 → 2",
          body: "`6 + lowbit(6) = 8`, so only t6 changes.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1, 1, 2],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              states: { 5: "active" },
            },
          ],
        },
        {
          title: "x = 2: query(1) = 1",
          body: "`smaller = query(1) = t1 = 1`. `query(2) = t2 = 1`, so `larger = 3 - 1 = 2`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "array", label: "instructions", values: [1, 5, 6, 2], pointers: [{ name: "i", index: 3 }] },
            {
              kind: "array",
              label: "tree",
              values: [1, 1, 0, 1, 1, 2],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", label: "larger = 3 − 1", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Cost 1 → total 1, then add(2)",
          body: "`min(1, 2) = 1`. Adding 2 updates t2 and t4: `tree = [1, 2, 0, 2, 1, 2]`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "cost", left: "1", op: "min", right: "2", result: "1" },
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 0, 2, 1, 2],
              indexLabels: ["t1", "t2", "t3", "t4", "t5", "t6"],
              states: { 1: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Return 1",
          body: "One query pair and one update per instruction, each O(log m): O(n log m) total - the best of the four.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n log m) time · O(m) space" }],
        },
      ],
    },
  ],
};

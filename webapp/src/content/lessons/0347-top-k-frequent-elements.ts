import type { Lesson } from "../../lib/types";

export const topKFrequentElements: Lesson = {
  question: 347,
  statement:
    "Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.",
  example: {
    input: "nums = [1,1,1,2,2,3], k = 2",
    output: "[1, 2]",
    explanation: "1 appears 3 times and 2 appears twice - the two most frequent values. 3 appears once.",
  },
  tags: ["Array", "Hash Table", "Heap", "Bucket Sort", "Counting"],
  approaches: [
    {
      id: "sort-by-count",
      name: "Count + sort",
      tagline: "Count every value, then sort the distinct values by frequency and take the first k.",
      time: "O(n + m log m)",
      space: "O(m)",
      pseudocode: [
        "counts = {}",
        "for num in nums:",
        "    counts[num] = counts.get(num, 0) + 1",
        "ordered = sorted(counts, key=counts.get, reverse=True)",
        "return ordered[:k]",
      ],
      code: `def top_k_frequent(nums, k):
    counts = {}
    for num in nums:
        counts[num] = counts.get(num, 0) + 1
    ordered = sorted(counts, key=counts.get, reverse=True)
    return ordered[:k]`,
      steps: [
        {
          title: "Count the 1s: 1 → 3",
          body:
            "One pass over `nums` builds a frequency dictionary. Each 1 increments `counts[1]`, so after three of them the entry is 3.\n\nHighlighted cells are the ones already counted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "3", state: "new" }] },
            { kind: "vars", items: [{ name: "distinct", value: "1" }] },
          ],
        },
        {
          title: "Count the 2s: 2 → 2",
          body: "The next two elements are 2, so `counts[2]` reaches 2. The dictionary now has two rows.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count the 3: 3 → 1",
          body:
            "The last element is a single 3. Final counts: `{1: 3, 2: 2, 3: 1}` - three distinct values, six numbers in total.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "distinct m", value: "3" }] },
          ],
        },
        {
          title: "Sort values by count",
          body:
            "Sort the distinct values using their counts as the key, descending: 1 (3 times), 2 (2 times), 3 (once).\n\nThe comparison is on the frequencies, not on the values themselves.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ordered (value → count)",
              values: [1, 2, 3],
              indexLabels: ["3×", "2×", "1×"],
            },
            {
              kind: "bars",
              label: "count",
              values: [3, 2, 1],
              caption: "bar height = count · left to right: values 1, 2, 3",
            },
          ],
        },
        {
          title: "Take the first k = 2",
          body:
            "`ordered[:2]` keeps 1 and 2 - the two most frequent values.\n\nSorting everything costs O(m log m) even though we only need the top 2; the heap and bucket approaches exploit exactly that.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2, 3],
              indexLabels: ["3×", "2×", "1×"],
              window: { from: 0, to: 1 },
              caption: "first k = 2",
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "any order accepted" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Count + heap",
      tagline: "Count, negate the counts into a min-heap, then pop k times - the largest count always pops first.",
      time: "O(n + k log m)",
      space: "O(m)",
      pseudocode: [
        "counts = {}",
        "for num in nums:",
        "    counts[num] = counts.get(num, 0) + 1",
        "heap = [(-freq, value) for value, freq in counts.items()]",
        "heapq.heapify(heap)",
        "result = []",
        "for _ in range(k):",
        "    result.append(heapq.heappop(heap)[1])",
        "return result",
      ],
      code: `import heapq

def top_k_frequent(nums, k):
    counts = {}
    for num in nums:
        counts[num] = counts.get(num, 0) + 1
    heap = [(-freq, value) for value, freq in counts.items()]
    heapq.heapify(heap)
    result = []
    for _ in range(k):
        result.append(heapq.heappop(heap)[1])
    return result`,
      steps: [
        {
          title: "Count first: {1: 3, 2: 2, 3: 1}",
          body:
            "The heap approach starts from the same frequency dictionary as the sort approach.\n\nEvery later operation works on these three `(count, value)` pairs.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct m", value: "3" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Negate counts: (−3, 1), (−2, 2), (−1, 3)",
          body:
            "`heapq` is a **min**-heap: it always pops the smallest item. To get the most frequent value out first, store `-freq` instead of `freq` - the largest count becomes the smallest number.\n\nEach pair is `(-count, value)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap list (before heapify)",
              values: ["(-3, 1)", "(-2, 2)", "(-1, 3)"],
              caption: "tuple order: (-count, value)",
            },
            {
              kind: "vars",
              items: [
                { name: "smallest tuple", value: "(-3, 1)" },
                { name: "means", value: "1 appears 3×" },
              ],
            },
          ],
        },
        {
          title: "heapify: root is the smallest",
          body:
            "`heapq.heapify` rearranges the list so every parent is ≤ its children, in O(m) time. Here the list already satisfies that order, so it stays put - but the guarantee is what matters.\n\nThe root at index 0, `(-3, 1)`, is the most frequent value.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["(-3, 1)", "(-2, 2)", "(-1, 3)"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
              caption: "parent at i ≤ children at 2i+1, 2i+2",
            },
          ],
        },
        {
          title: "Pop #1: (−3, 1) → value 1",
          body:
            "`heappop` removes the root and returns `(-3, 1)`. Undo the negation: `-(-3) = 3`, so 1 appeared 3 times - the maximum.\n\nAfter the pop the heap repairs itself: the last item moves to the root and sifts down. Result so far: `[1]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: ["(-2, 2)", "(-1, 3)"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(-3, 1)" },
                { name: "count", value: "3" },
                { name: "result", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop #2: (−2, 2) → value 2",
          body:
            "The next root is `(-2, 2)`: 2 appeared twice. Append it and `len(result) == k` is `2 == 2` → true, so the loop stops.\n\nResult: `[1, 2]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: ["(-1, 3)"],
              states: { 0: "muted" },
            },
            { kind: "vars", items: [{ name: "popped", value: "(-2, 2)" }, { name: "result", value: "[1, 2]", state: "found" }] },
            { kind: "calc", left: "2", op: "=", right: "2", result: "True", verdict: "match", verdictText: "k values collected" },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Only `m = 3` heap items were touched, and each pop costs `log m` - for small k this beats sorting everything.\n\nBecause counts are negated, ties are broken by the value itself; the problem accepts any order anyway.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [
                { key: "1", value: "3", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n + k log m) · O(m) space" },
          ],
        },
      ],
    },
    {
      id: "bucket-by-frequency",
      name: "Bucket sort by frequency",
      tagline: "Frequencies are bounded by n: drop each value into bucket[count] and read the buckets from the top.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for num in nums:",
        "    counts[num] = counts.get(num, 0) + 1",
        "buckets = [[] for _ in range(len(nums) + 1)]",
        "for value, freq in counts.items():",
        "    buckets[freq].append(value)",
        "result = []",
        "for freq in range(len(nums), 0, -1):",
        "    for value in buckets[freq]:",
        "        result.append(value)",
        "        if len(result) == k:",
        "            return result",
      ],
      code: `def top_k_frequent(nums, k):
    counts = {}
    for num in nums:
        counts[num] = counts.get(num, 0) + 1

    buckets = [[] for _ in range(len(nums) + 1)]
    for value, freq in counts.items():
        buckets[freq].append(value)

    result = []
    for freq in range(len(nums), 0, -1):
        for value in buckets[freq]:
            result.append(value)
            if len(result) == k:
                return result`,
      steps: [
        {
          title: "Count first: {1: 3, 2: 2, 3: 1}",
          body:
            "Same one-pass tally as before. The biggest count is 3 - and no value can appear more than `n = 6` times.\n\nThat bound is what makes buckets possible.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "max freq", value: "3" }] },
          ],
        },
        {
          title: "Make n + 1 = 7 buckets",
          body:
            "`buckets[f]` is a list of values that appear exactly `f` times. Indexes 0 to 6 cover every possible frequency (`n + 1` slots).\n\nAll of them start empty.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["·", "·", "·", "·", "·", "·", "·"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "bucket index = frequency",
            },
          ],
        },
        {
          title: "1 appears 3× → buckets[3]",
          body: "For each `(value, freq)` pair, append the value to its frequency bucket: `buckets[3].append(1)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "3", state: "active" }] },
            {
              kind: "array",
              label: "buckets",
              values: ["·", "·", "·", "[1]", "·", "·", "·"],
              states: { 3: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
          ],
        },
        {
          title: "2 appears 2× → buckets[2]",
          body: "`buckets[2].append(2)`. A scan from the top will now meet 2 before 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "buckets",
              values: ["·", "·", "[2]", "[1]", "·", "·", "·"],
              states: { 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
          ],
        },
        {
          title: "3 appears 1× → buckets[1]",
          body:
            "`buckets[1].append(3)`. Every value is placed - no comparisons between values were needed, only their counts used as indexes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "1", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "buckets",
              values: ["·", "[3]", "[2]", "[1]", "·", "·", "·"],
              states: { 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
          ],
        },
        {
          title: "Scan from freq 6 downward",
          body:
            "Walk `freq` from `n = 6` down to 1 and read `buckets[freq]`. Buckets 6, 5 and 4 are empty; the first non-empty one is bucket 3.\n\nThis visits at most `n + 1` buckets, no matter how many values there are.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["·", "[3]", "[2]", "[1]", "·", "·", "·"],
              states: { 4: "muted", 5: "muted", 6: "muted", 3: "active" },
              pointers: [{ name: "freq", index: 3, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "4-6 empty · first hit: freq 3",
            },
          ],
        },
        {
          title: "freq 3 → take 1",
          body:
            "`buckets[3] = [1]`, so append 1 to the result: `result = [1]`. Its length is 1, still less than `k = 2`, so keep scanning.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["·", "[3]", "[2]", "[1]", "·", "·", "·"],
              states: { 3: "found" },
              pointers: [{ name: "freq", index: 3, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "too-small", verdictText: "need one more" },
          ],
        },
        {
          title: "freq 2 → take 2 → len == k",
          body:
            "`buckets[2] = [2]`, so append 2: `result = [1, 2]`. Now `len(result) == k` is `2 == 2` → return.\n\nTotal work: counting O(n), placing O(m), scanning O(n) - linear, with no sorting or heap at all.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["·", "[3]", "[2]", "[1]", "·", "·", "·"],
              states: { 2: "found" },
              pointers: [{ name: "freq", index: 2, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
            { kind: "array", label: "result", values: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "2", op: "=", right: "2", result: "True", verdict: "match", verdictText: "return result" },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

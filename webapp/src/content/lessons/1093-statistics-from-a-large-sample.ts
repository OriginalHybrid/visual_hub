import type { Lesson } from "../../lib/types";

export const statisticsFromALargeSample: Lesson = {
  question: 1093,
  statement:
    "You are given a large sample of integers in the range `[0, 255]`, compressed into `count`: `count[i]` is how many times the value `i` occurs. Return `[minimum, maximum, mean, median, mode]` as five doubles. The median is the middle of the sorted sample - the average of the two middle values when the sample size is even.",
  example: {
    input: "count = [0, 1, 3, 4, 0, 0, ...] (256 entries, only 1, 2 and 3 occur)",
    output: "[1.0, 3.0, 2.375, 2.5, 3.0]",
    explanation:
      "The sample is 1, 2, 2, 2, 3, 3, 3, 3: n = 8, sum = 19, the middle values are 2 and 3, and 3 is the most frequent.",
  },
  tags: ["Array", "Math", "Counting"],
  approaches: [
    {
      id: "expand",
      name: "Expand the sample",
      tagline: "Materialize every occurrence, then read the five statistics off a plain sorted list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "sample = every value repeated count[value] times",
        "n = len(sample)",
        "minimum, maximum = sample[0], sample[-1]",
        "mean = sum(sample) / n",
        "median = middle element(s) of sample",
        "mode = most frequent value",
        "return [minimum, maximum, mean, median, mode]",
      ],
      code: `def sample_stats(count):
    sample = []
    for value, times in enumerate(count):
        sample.extend([value] * times)
    n = len(sample)
    minimum = float(sample[0])
    maximum = float(sample[-1])
    mean = sum(sample) / n
    if n % 2:
        median = float(sample[n // 2])
    else:
        median = (sample[n // 2 - 1] + sample[n // 2]) / 2.0
    freq = {}
    for value in sample:
        freq[value] = freq.get(value, 0) + 1
    mode = float(max(freq, key=freq.get))
    return [minimum, maximum, mean, median, mode]`,
      steps: [
        {
          title: "Expand count into the sample",
          body:
            "The most literal reading: `count[i]` copies of `i`. Loop i from 0 to 255 and append `i` exactly `count[i]` times.\n\nOnly 1, 2 and 3 occur: `count[1] = 1`, `count[2] = 3`, `count[3] = 4`, so the sample is `[1, 2, 2, 2, 3, 3, 3, 3]` with `n = 1 + 3 + 4 = 8`. Because i only grows, the sample is already sorted.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "active", 3: "active" },
              caption: "count[0..5] - every other entry is 0",
            },
            {
              kind: "array",
              label: "sample",
              values: [1, 2, 2, 2, 3, 3, 3, 3],
              caption: "1 once, 2 three times, 3 four times",
            },
            { kind: "calc", label: "n = total occurrences", left: "1 + 3", op: "+", right: "4", result: "8" },
          ],
        },
        {
          title: "The ends give min and max",
          body:
            "Sorted means the extremes are free: `sample[0] = 1` is the minimum and `sample[-1] = 3` is the maximum.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sample",
              values: [1, 2, 2, 2, 3, 3, 3, 3],
              states: { 0: "found", 7: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "minimum", value: "1.0", state: "found" },
                { name: "maximum", value: "3.0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mean: sum / n",
          body:
            "Add every element: `1 + 2 + 2 + 2 + 3 + 3 + 3 + 3 = 19` (equivalently `1·1 + 2·3 + 3·4`).\n\nDivide by the size: `19 / 8 = 2.375`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "weighted sum", left: "1 + 6", op: "+", right: "12", result: "19" },
            { kind: "calc", label: "mean", left: "19", op: "÷", right: "8", result: "2.375" },
          ],
        },
        {
          title: "Median: average the two middles",
          body:
            "`n = 8` is even, so there is no single middle element: positions `n//2 - 1 = 3` and `n//2 = 4` (0-based) form the middle pair.\n\n`sample[3] = 2` and `sample[4] = 3`, so the median is `(2 + 3) / 2 = 2.5`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sample",
              values: [1, 2, 2, 2, 3, 3, 3, 3],
              states: { 3: "active", 4: "active" },
              pointers: [
                { name: "n//2 - 1", index: 3 },
                { name: "n//2", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2 + 3", op: "÷", right: "2", result: "2.5" },
          ],
        },
        {
          title: "Mode: the most frequent value",
          body:
            "Count occurrences of each distinct value: 1 → 1, 2 → 3, 3 → 4. The largest frequency is 4, belonging to 3.\n\nSo `mode = 3.0`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "3" },
                { key: "3", value: "4", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "mode", value: "3.0", state: "found" }] },
          ],
        },
        {
          title: "Return the five statistics",
          body: "Collect everything in the required order: `[minimum, maximum, mean, median, mode]`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1.0, 3.0, 2.375, 2.5, 3.0]",
              sub: "O(n) time · O(n) space for the expanded sample",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-bisect",
      name: "Prefix sums + bisect",
      tagline: "Cumulative counts turn \"where is the k-th element?\" into a binary search.",
      time: "O(k), k = 256",
      space: "O(k)",
      pseudocode: [
        "n = sum(count)",
        "minimum = first index with count > 0",
        "maximum = last index with count > 0",
        "mean = Σ i·count[i] / n",
        "mode = index of the largest count",
        "prefix[t] = count[0] + ... + count[t]",
        "left = first t with prefix[t] >= (n+1)//2",
        "right = first t with prefix[t] >= (n+2)//2",
        "median = (left + right) / 2",
        "return [minimum, maximum, mean, median, mode]",
      ],
      code: `import bisect
def sample_stats(count):
    n = sum(count)
    minimum = float(next(i for i in range(256) if count[i]))
    maximum = float(next(i for i in reversed(range(256)) if count[i]))
    mean = sum(i * c for i, c in enumerate(count)) / n
    mode = float(count.index(max(count)))
    prefix, total = [], 0
    for c in count:
        total += c
        prefix.append(total)
    left = bisect.bisect_left(prefix, (n + 1) // 2)
    right = bisect.bisect_left(prefix, (n + 2) // 2)
    median = (left + right) / 2.0
    return [minimum, maximum, mean, median, mode]`,
      steps: [
        {
          title: "n = sum(count)",
          body: "This approach never expands the sample - it only needs totals. `n = 0 + 1 + 3 + 4 = 8`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "count[0..5] - every other entry is 0",
            },
            { kind: "calc", left: "1 + 3", op: "+", right: "4", result: "8" },
          ],
        },
        {
          title: "Minimum: first non-zero entry",
          body:
            "Scan from 0 upward and stop at the first index with a positive count: `count[1] = 1` → `minimum = 1.0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "found" },
              pointers: [{ name: "first", index: 1 }],
            },
          ],
        },
        {
          title: "Maximum: last non-zero entry",
          body:
            "Scan from 255 downward: the first positive entry is `count[3] = 4` → `maximum = 3.0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "last", index: 3 }],
            },
          ],
        },
        {
          title: "Mean: weighted sum / n",
          body:
            "Each value contributes `i · count[i]`: `0·0 + 1·1 + 2·3 + 3·4 = 19`.\n\n`19 / 8 = 2.375`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "weighted sum", left: "1 + 6", op: "+", right: "12", result: "19" },
            { kind: "calc", label: "mean", left: "19", op: "÷", right: "8", result: "2.375" },
          ],
        },
        {
          title: "Mode: index of the largest count",
          body:
            "`max(count) = 4` and it sits at index 3, so `mode = 3.0`.\n\nOn a tie `count.index` keeps the smallest index - the smaller value wins.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "found" },
              pointers: [{ name: "max", index: 3 }],
            },
            { kind: "vars", items: [{ name: "mode", value: "3.0", state: "found" }] },
          ],
        },
        {
          title: "Build the prefix sums",
          body:
            "Turn counts into running totals: `prefix[t] = count[0] + ... + count[t]` → 0, 1, 4, 8.\n\n`prefix[t]` is exactly the number of sample elements ≤ t - the rank where value t ends, which is what makes the median a lookup.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "source counts",
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 4, 8],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "active" },
              caption: "prefix[t] = elements at or below t",
            },
          ],
        },
        {
          title: "Left middle: first prefix ≥ 4",
          body:
            "Compute the target first: `(8 + 1) // 2 = 4`. Binary search finds the first prefix entry ≥ 4: `prefix[1] = 1 < 4`, `prefix[2] = 4 ≥ 4` → `left = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 4, 8],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "compare", 2: "found" },
              pointers: [{ name: "left", index: 2 }],
            },
            { kind: "calc", left: "8 + 1", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "Right middle: first prefix ≥ 5",
          body:
            "`(8 + 2) // 2 = 5`. Now `prefix[2] = 4 < 5` but `prefix[3] = 8 ≥ 5` → `right = 3`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 4, 8],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "compare", 3: "found" },
              pointers: [{ name: "right", index: 3 }],
            },
            { kind: "calc", left: "8 + 2", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "Median = (2 + 3) / 2",
          body:
            "The two middle positions of the sample sit at values 2 and 3, so the median is their average: `2.5`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
              ],
            },
            { kind: "calc", left: "2 + 3", op: "÷", right: "2", result: "2.5" },
          ],
        },
        {
          title: "Return the five statistics",
          body:
            "One pass for the extremes, the weighted sum and the mode, one pass for the prefix sums, then two binary searches - no expansion, even when the sample has billions of elements.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1.0, 3.0, 2.375, 2.5, 3.0]",
              sub: "O(k) time · O(k) space, k = 256",
            },
          ],
        },
      ],
    },
    {
      id: "counting-one-pass",
      name: "Counting statistics",
      tagline: "Accumulate n, the weighted sum, min/max and mode in one sweep, then find the middle by running the count.",
      time: "O(k), k = 256",
      space: "O(1)",
      pseudocode: [
        "n = weighted = 0",
        "minimum, maximum, mode, best = -1, -1, 0, 0",
        "for i, c in count:",
        "    n += c",
        "    weighted += i * c",
        "    if c > 0:",
        "        if minimum == -1: minimum = i",
        "        maximum = i",
        "        if c > best: best, mode = c, i",
        "mean = weighted / n",
        "seen, lo, hi = 0, -1, -1",
        "for i, c in count:",
        "    seen += c",
        "    if lo < 0 and seen >= (n+1)//2: lo = i",
        "    if hi < 0 and seen >= (n+2)//2: hi = i",
        "median = (lo + hi) / 2",
        "return [minimum, maximum, mean, median, mode]",
      ],
      code: `def sample_stats(count):
    n = weighted = 0
    minimum, maximum, mode, best = -1, -1, 0, 0
    for i, c in enumerate(count):
        n += c
        weighted += i * c
        if c:
            if minimum == -1: minimum = i
            maximum = i
            if c > best: best, mode = c, i
    mean = weighted / n
    seen, lo, hi = 0, -1, -1
    for i, c in enumerate(count):
        seen += c
        if lo < 0 and seen >= (n + 1) // 2:
            lo = i
        if hi < 0 and seen >= (n + 2) // 2:
            hi = i
    median = (lo + hi) / 2.0
    return [float(minimum), float(maximum), mean, median, float(mode)]`,
      steps: [
        {
          title: "i = 1: first non-zero value",
          body:
            "One sweep can collect everything. At i = 1, `c = 1`: n becomes 1 and weighted becomes `1·1 = 1`.\n\nThis is the first non-zero entry, so `minimum = 1`, and it is also the largest count so far: `best = 1, mode = 1`. `maximum = 1` as well.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "weighted", value: "1" },
                { name: "minimum", value: "1", state: "found" },
                { name: "maximum", value: "1" },
                { name: "mode", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: add 2 · 3",
          body:
            "`c = 3` occurrences of value 2. n grows to 4 and the weighted sum gains `2 · 3 = 6`: `1 + 6 = 7`.\n\n`3 > best = 1`, so mode becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "weighted += i·c", left: "1", op: "+", right: "6", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "mode", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3: add 3 · 4",
          body:
            "`c = 4` occurrences of value 3: n becomes 8 and weighted becomes `7 + 12 = 19`.\n\n`4 > best = 3`, so mode becomes 3 - and it stays: no later count is larger.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 3, 4, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "weighted += i·c", left: "7", op: "+", right: "12", result: "19" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "maximum", value: "3", state: "found" },
                { name: "mode", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mean = 19 / 8",
          body:
            "The weighted sum is the sum of the expanded sample, so the mean needs no expansion: `19 / 8 = 2.375`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "calc", left: "19", op: "÷", right: "8", result: "2.375" }],
        },
        {
          title: "Locate the 4th element",
          body:
            "The median needs the values at positions `(n+1)//2 = 4` and `(n+2)//2 = 5` (1-based). Walk the cumulative count: after value 1 it is 1, after value 2 it is 4 - the first time it reaches 4 is at value 2, so `lo = 2`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "running total",
              values: [0, 1, 4, 8],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "compare", 2: "found" },
              caption: "cumulative count after each value",
            },
            { kind: "calc", left: "8 + 1", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "Locate the 5th element",
          body:
            "Same walk for position 5: the cumulative count is still 4 at value 2 (`4 < 5`), and reaches 8 at value 3 → `hi = 3`.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "running total",
              values: [0, 1, 4, 8],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "compare", 3: "found" },
              caption: "cumulative count after each value",
            },
            { kind: "calc", left: "8 + 2", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "Median = (2 + 3) / 2",
          body: "Average the two located values: `(2 + 3) / 2.0 = 2.5`.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [{ kind: "calc", left: "2 + 3", op: "÷", right: "2", result: "2.5" }],
        },
        {
          title: "Return the five statistics",
          body:
            "`[1.0, 3.0, 2.375, 2.5, 3.0]` - computed in two sweeps over 256 entries with constant extra space, no matter how large the sample is.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1.0, 3.0, 2.375, 2.5, 3.0]",
              sub: "O(k) time · O(1) space, k = 256",
            },
          ],
        },
      ],
    },
  ],
};

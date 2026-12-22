import type { Lesson } from "../../lib/types";

export const kthSmallestPrimeFraction: Lesson = {
  question: 786,
  statement:
    "You are given a sorted array `arr` that contains `1` and a list of primes, plus an integer `k`. Consider every fraction `arr[i] / arr[j]` with `i < j`. Return the `k`-th smallest fraction as `[arr[i], arr[j]]`.",
  example: {
    input: "arr = [1,2,3,5], k = 3",
    output: "[2, 5]",
    explanation:
      "The six fractions sorted: 1/5 = 0.2, 1/3 ≈ 0.333, 2/5 = 0.4, 1/2 = 0.5, 3/5 = 0.6, 2/3 ≈ 0.667. The 3rd is 2/5.",
  },
  tags: ["Array", "Two Pointers", "Binary Search", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "generate-and-sort",
      name: "Generate and sort everything",
      tagline: "Build all n(n−1)/2 fractions, sort them by value, take the k-th.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "fracs = []",
        "for i in 0 .. n-1:",
        "    for j in i+1 .. n-1:",
        "        fracs.append((arr[i] / arr[j], arr[i], arr[j]))",
        "fracs.sort()",
        "return [fracs[k-1][1], fracs[k-1][2]]",
      ],
      code: `def kth_smallest_prime_fraction(arr, k):
    fracs = []
    for i in range(len(arr)):
        for j in range(i + 1, len(arr)):
            fracs.append((arr[i] / arr[j], arr[i], arr[j]))
    fracs.sort()
    _, a, b = fracs[k - 1]
    return [a, b]`,
      steps: [
        {
          title: "6 fractions from 4 numbers",
          body:
            "Every pair `i < j` gives one fraction, so there are `n(n−1)/2 = 4·3/2 = 6`. The literal plan: build all 6, sort them, take the k-th.\n\nNo cleverness yet - just make the list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 5],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "pairs", value: "4·3/2 = 6" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1/2, 1/3, 1/5",
          body:
            "Fix `i = 0` (value 1) and pair it with every later index. Each pair is stored as a tuple `(value, numerator, denominator)` so the sort can order them and we can still report the original numbers.\n\nThe three values are `1/2 = 0.5`, `1/3 ≈ 0.333` and `1/5 = 0.2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "fracs",
              entries: [
                { key: "1/2", value: "0.5" },
                { key: "1/3", value: "≈ 0.333" },
                { key: "1/5", value: "0.2" },
              ],
            },
            { kind: "calc", left: "1", op: "/", right: "2", result: "0.5" },
          ],
        },
        {
          title: "i = 1: 2/3 and 2/5",
          body:
            "Next numerator: `2/3 ≈ 0.667` and `2/5 = 0.4`. The list grows to 5 entries.\n\nNotice the values are not added in sorted order - that is exactly why the sort comes later.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 5],
              states: { 1: "active", 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "fracs",
              entries: [
                { key: "1/2", value: "0.5" },
                { key: "1/3", value: "≈ 0.333" },
                { key: "1/5", value: "0.2" },
                { key: "2/3", value: "≈ 0.667" },
                { key: "2/5", value: "0.4", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "/", right: "5", result: "0.4" },
          ],
        },
        {
          title: "i = 2: 3/5 completes the list",
          body:
            "The last pair is `3/5 = 0.6`. All 6 fractions are collected - nothing has been compared yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 5],
              states: { 2: "active", 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "fracs",
              entries: [
                { key: "1/2", value: "0.5" },
                { key: "1/3", value: "≈ 0.333" },
                { key: "1/5", value: "0.2" },
                { key: "2/3", value: "≈ 0.667" },
                { key: "2/5", value: "0.4" },
                { key: "3/5", value: "0.6", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "/", right: "5", result: "0.6" },
          ],
        },
        {
          title: "Sort all 6 fractions",
          body:
            "`fracs.sort()` orders by the decimal value. Sorted: `1/5, 1/3, 2/5, 1/2, 3/5, 2/3`.\n\nNotice 1/2 = 0.5 is not near the front even though its numerator is small - only the value matters.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted fractions",
              values: ["1/5", "1/3", "2/5", "1/2", "3/5", "2/3"],
              indexLabels: [0.2, 0.333, 0.4, 0.5, 0.6, 0.667],
              caption: "the small number under each cell is its decimal value",
            },
          ],
        },
        {
          title: "k = 3 → index 2 → 2/5",
          body:
            "`k` is 1-based, so the 3rd smallest lives at index `k − 1 = 2`: `2/5`. Return its numerator and denominator, `[2, 5]`.\n\nThe sort did all the work, but we paid for all 6 fractions - with n = 1000 there would be about 500,000 of them.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted fractions",
              values: ["1/5", "1/3", "2/5", "1/2", "3/5", "2/3"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "found" },
              pointers: [{ name: "k-th", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "0-based index",
              left: "k",
              op: "−",
              right: "1",
              result: "2",
              verdictText: "the 3rd smallest is at index 2",
            },
            { kind: "answer", label: "return", value: "[2, 5]", sub: "2/5 = 0.4" },
          ],
        },
      ],
    },
    {
      id: "heap-merge",
      name: "Merge sorted rows with a heap",
      tagline: "Each numerator forms a sorted row; a min-heap pops the next smallest fraction k times.",
      time: "O((n + k) log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [(arr[i]/arr[n-1], i, n-1) for i in 0 .. n-2]",
        "heapify(heap)",
        "repeat k-1 times:",
        "    _, i, j = heappop(heap)",
        "    if j-1 > i:",
        "        heappush(heap, (arr[i]/arr[j-1], i, j-1))",
        "_, i, j = heappop(heap)",
        "return [arr[i], arr[j]]",
      ],
      code: `import heapq
def kth_smallest_prime_fraction(arr, k):
    n = len(arr)
    heap = [(arr[i] / arr[n - 1], i, n - 1) for i in range(n - 1)]
    heapq.heapify(heap)
    for _ in range(k - 1):
        _, i, j = heapq.heappop(heap)
        if j - 1 > i:
            heapq.heappush(heap, (arr[i] / arr[j - 1], i, j - 1))
    _, i, j = heapq.heappop(heap)
    return [arr[i], arr[j]]`,
      steps: [
        {
          title: "Each row is sorted - seed the heap",
          body:
            "For a fixed numerator `arr[i]`, the fractions get **smaller** as the denominator grows: `1/2 > 1/3 > 1/5`. So each row is already sorted - its smallest value sits at the right end, `j = n-1`.\n\nPut each row's smallest, `arr[i]/arr[n-1]`, into a min-heap: 1/5, 2/5, 3/5.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 5],
            },
            {
              kind: "array",
              label: "heap",
              values: ["1/5", "2/5", "3/5"],
              pointers: [{ name: "min", index: 0 }],
              caption: "only index 0 is guaranteed to be the smallest",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "Smallest: 1/5 = 0.2 → pop #1",
          body:
            "The heap only promises that its top is the minimum. Compare the three: `0.2 < 0.4 < 0.6`, so `1/5` is the 1st smallest overall.\n\nPop it. That is pop 1 of the 3 we need.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["1/5", "2/5", "3/5"],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              left: "0.2",
              op: "<",
              right: "0.4",
              result: "True",
              verdictText: "1/5 is the smallest",
            },
            { kind: "vars", items: [{ name: "pops", value: "1 of 3" }] },
          ],
        },
        {
          title: "Push row 0's next: 1/3",
          body:
            "Popping 1/5 exposes the next fraction in row 0: `1/3 ≈ 0.333`. Push it into the heap.\n\nThe heap now holds `1/3, 2/5, 3/5` - always one candidate per row.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["1/3", "2/5", "3/5"],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "calc", left: "1", op: "/", right: "3", result: "≈ 0.333" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "1/5" },
                { name: "pushed", value: "1/3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Top is 1/3 = 0.333 → pop #2",
          body:
            "Again only the top is guaranteed: `0.333 < 0.4 < 0.6`, so `1/3` is the 2nd smallest.\n\nPop it - one more to go.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["1/3", "2/5", "3/5"],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              left: "0.333",
              op: "<",
              right: "0.4",
              result: "True",
              verdictText: "1/3 is next",
            },
            { kind: "vars", items: [{ name: "pops", value: "2 of 3" }] },
          ],
        },
        {
          title: "Push row 0's next: 1/2",
          body:
            "Row 0 still has `1/2 = 0.5` left, so push it. The heap becomes `2/5, 1/2, 3/5`.\n\nEven though 1/2 is large, it must stay in the heap - a later pop may need it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["2/5", "1/2", "3/5"],
              states: { 1: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "calc", left: "1", op: "/", right: "2", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "1/3" },
                { name: "pushed", value: "1/2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop #3 = 2/5 → answer",
          body:
            "The loop ran `k − 1 = 2` times, so this last pop is the k-th smallest: `2/5 = 0.4`. Return `[2, 5]`.\n\nOnly 3 pops plus heap upkeep happened - we never built all 6 fractions, let alone sorted them.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["2/5", "1/2", "3/5"],
              states: { 0: "found" },
              pointers: [{ name: "k-th", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pops", value: "3 of 3", state: "found" }] },
            { kind: "answer", label: "return", value: "[2, 5]", sub: "the 3rd smallest fraction" },
          ],
        },
      ],
    },
    {
      id: "binary-search-value",
      name: "Binary search the value",
      tagline: "Guess the fraction's value, count how many fractions are below it, and narrow the interval.",
      time: "O(n log(1/ε))",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0.0, 1.0",
        "best = [0, 1]",
        "while hi - lo > 1e-9:",
        "    mid = (lo + hi) / 2",
        "    count, i = 0, 0",
        "    max_a, max_b = 0, 1",
        "    for j in 1 .. n-1:",
        "        while i < j and arr[i] <= arr[j] * mid:",
        "            i += 1",
        "        count += i",
        "        if i > 0 and arr[i-1] * max_b > max_a * arr[j]:",
        "            max_a, max_b = arr[i-1], arr[j]",
        "    if count >= k:",
        "        best = [max_a, max_b]; hi = mid",
        "    else:",
        "        lo = mid",
        "return best",
      ],
      code: `def kth_smallest_prime_fraction(arr, k):
    lo, hi = 0.0, 1.0
    best = [0, 1]
    while hi - lo > 1e-9:
        mid = (lo + hi) / 2
        count, i = 0, 0
        max_a, max_b = 0, 1
        for j in range(1, len(arr)):
            while i < j and arr[i] <= arr[j] * mid:
                i += 1
            count += i
            if i > 0 and arr[i-1] * max_b > max_a * arr[j]:
                max_a, max_b = arr[i-1], arr[j]
        if count >= k:
            best = [max_a, max_b]
            hi = mid
        else:
            lo = mid
    return best`,
      steps: [
        {
          title: "Guess a value, count what is below it",
          body:
            "Instead of listing fractions, binary search the **value** of the answer. For a guess `mid`, count how many fractions are ≤ mid: that count only grows with mid, so it tells us which side the k-th fraction is on.\n\n`lo = 0`, `hi = 1` and `best` remembers the largest fraction under the last accepted guess.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 5] },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "1" },
                { name: "k", value: "3" },
                { name: "best", value: "0/1" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 1) / 2 = 0.5",
          body:
            "First probe: the midpoint of the current range. Nothing is decided yet - just compute it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 5] },
            { kind: "calc", label: "mid = (lo + hi) / 2", left: "0 + 1", op: "/", right: "2", result: "0.5" },
          ],
        },
        {
          title: "Count fractions ≤ 0.5: 4",
          body:
            "Two pointers: for each denominator `arr[j]`, advance `i` while `arr[i] ≤ arr[j] · 0.5`. Then `i` numerators are valid for this j, and `i` never moves backwards.\n\n- j = 1 (2): 1 ≤ 1.0 → i = 1 → adds 1\n- j = 2 (3): 2 ≤ 1.5 is false → adds 1\n- j = 3 (5): 2 ≤ 2.5 → i = 2, 3 ≤ 2.5 is false → adds 2\n\nTotal 1 + 1 + 2 = **4**, and the largest such fraction is 1/2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 5],
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "count per denominator",
              entries: [
                { key: "arr[1] = 2", value: "adds 1" },
                { key: "arr[2] = 3", value: "adds 1" },
                { key: "arr[3] = 5", value: "adds 2", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "4" },
                { name: "max ≤ 0.5", value: "1/2" },
              ],
            },
          ],
        },
        {
          title: "4 ≥ k = 3 → hi = 0.5",
          body:
            "The count at 0.5 is 4, which is at least k = 3: the 3rd fraction is at or below 0.5. Move the ceiling down and remember `best = 1/2`.\n\nThe answer can no longer be above 0.5.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "3",
              result: "True",
              verdictText: "count ≥ k → hi moves down",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "0.5", state: "active" },
                { name: "best", value: "1/2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 0.25 → count 1 → lo = 0.25",
          body:
            "Halve again: `mid = (0 + 0.5)/2 = 0.25`. Only `1/5` is below it, so count = 1.\n\n`1 < 3` means the answer is **above** 0.25: raise the floor. `best` is untouched because this probe was rejected.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "count per denominator",
              entries: [
                { key: "arr[1] = 2", value: "adds 0" },
                { key: "arr[2] = 3", value: "adds 0" },
                { key: "arr[3] = 5", value: "adds 1", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "count < k → answer is above mid",
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "0.25" },
                { name: "lo", value: "0.25", state: "active" },
                { name: "hi", value: "0.5" },
                { name: "best", value: "1/2" },
              ],
            },
          ],
        },
        {
          title: "mid = 0.375 → count 2 → lo = 0.375",
          body:
            "`mid = (0.25 + 0.5)/2 = 0.375`. Now `1/5` and `1/3` are below it: count = 2, still `< k`.\n\nRaise the floor again - the answer is above 0.375.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "count per denominator",
              entries: [
                { key: "arr[1] = 2", value: "adds 0" },
                { key: "arr[2] = 3", value: "adds 1" },
                { key: "arr[3] = 5", value: "adds 1", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "count < k → answer is above mid",
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "0.375" },
                { name: "lo", value: "0.375", state: "active" },
                { name: "hi", value: "0.5" },
                { name: "best", value: "1/2" },
              ],
            },
          ],
        },
        {
          title: "mid = 0.4375 → count 3 → hi = 0.4375",
          body:
            "`mid = (0.375 + 0.5)/2 = 0.4375`. This time count = 3 ≥ k, so the probe is accepted: `best = 2/5`, the largest fraction ≤ mid.\n\nIt is compared by cross multiplication, not decimals: `2·3 = 6 > 1·5 = 5`, so 2/5 beats 1/3. Lower the ceiling.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count per denominator",
              entries: [
                { key: "arr[1] = 2", value: "adds 0" },
                { key: "arr[2] = 3", value: "adds 1" },
                { key: "arr[3] = 5", value: "adds 2", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdictText: "count ≥ k → hi moves down",
            },
            {
              kind: "calc",
              label: "largest fraction ≤ mid",
              left: "2/5",
              op: ">",
              right: "1/3",
              result: "True",
              verdict: "match",
              verdictText: "2·3 = 6 > 1·5 = 5",
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "0.4375" },
                { name: "lo", value: "0.375" },
                { name: "hi", value: "0.4375", state: "active" },
                { name: "best", value: "2/5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Interval collapses → return [2, 5]",
          body:
            "Every probe keeps `hi` just above the k-th value and `lo` just below it, until `hi − lo ≤ 1e-9`. The last accepted `best` is the 3rd smallest fraction: `2/5`.\n\nNo fractions were ever enumerated - only counts and one best candidate.",
          pseudoLine: 17,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 5],
              states: { 1: "found", 3: "found" },
              connectors: [{ from: 1, to: 3, label: "2/5", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "≈ 0.4" },
                { name: "hi", value: "≈ 0.4" },
                { name: "best", value: "2/5", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 5]", sub: "O(n log(1/ε)) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

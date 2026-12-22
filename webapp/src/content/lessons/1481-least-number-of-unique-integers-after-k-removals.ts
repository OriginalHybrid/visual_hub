import type { Lesson } from "../../lib/types";

export const leastNumberOfUniqueIntegers: Lesson = {
  question: 1481,
  statement:
    "Given an array of integers `arr` and an integer `k`, remove exactly `k` elements and return the minimum possible number of distinct integers in the remaining array.",
  example: {
    input: "arr = [5,5,4], k = 1",
    output: "1",
    explanation:
      "The distinct values are 5 (twice) and 4 (once). Removing 4 leaves [5,5] - one distinct integer; removing a 5 would leave [5,4] - two.",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting", "Counting"],
  approaches: [
    {
      id: "sort-counts",
      name: "Sort the counts",
      tagline:
        "Erasing the rarest value costs the fewest removals, so sort the frequencies and pay from the cheapest group.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "count = frequencies of each value",
        "freqs = sorted(counts)          # smallest group first",
        "unique = len(freqs)",
        "for f in freqs:",
        "    if f > k:",
        "        break",
        "    k -= f",
        "    unique -= 1",
        "return unique",
      ],
      code: `def find_least_num_of_unique_ints(arr, k):
    count = {}
    for x in arr:
        count[x] = count.get(x, 0) + 1
    freqs = sorted(count.values())
    unique = len(freqs)
    for f in freqs:
        if f > k:
            break
        k -= f
        unique -= 1
    return unique`,
      steps: [
        {
          title: "Count every value",
          body:
            "A value stops being distinct only when **all** of its copies are removed, so each distinct integer costs its frequency in removals.\n\nCount first: `5` appears twice and `4` once - `{5: 2, 4: 1}`, which is 2 distinct integers.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "5", value: "2", state: "new" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort the counts: [1, 2]",
          body:
            "Keep only the frequencies and sort them ascending: `[1, 2]`. The group with 1 copy (the 4) is the cheapest to erase completely.\n\n`unique` starts at 2 - one per group.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "frequencies",
              values: [1, 2],
              states: { 0: "active" },
              caption: "smallest group first",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "unique", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Cheapest group: f = 1",
          body:
            "The loop starts at the smallest frequency, `f = 1`. Erasing this whole group costs exactly 1 removal and eliminates one distinct integer.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "frequencies",
              values: [1, 2],
              states: { 0: "active" },
              pointers: [{ name: "f", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "f", value: "1" },
                { name: "k", value: "1" },
                { name: "unique", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Is 1 > k = 1? No",
          body:
            "Compare the cost with the remaining budget: `1 > 1` is false, so the group is affordable and we do **not** break.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "affordable - erase the group",
            },
          ],
        },
        {
          title: "Erase the group: k = 0",
          body:
            "Pay the 1 removal: `k` drops to 0 and the group vanishes, so `unique` drops from 2 to 1.\n\nAll copies of 4 are gone - only [5,5] remains.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "out" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "5", value: "2", state: "found" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "unique", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next group: 2 > 0 → break",
          body:
            "The next frequency is 2 but only 0 removals remain: `2 > 0` is true, so the loop breaks.\n\nErasing that group partially would leave at least one copy behind - `unique` would not change anyway.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "frequencies",
              values: [1, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "f", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "0",
              result: "True",
              verdict: "too-big",
              verdictText: "cannot afford - break",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "One distinct integer survives: 5, twice. Greedily erasing the smallest groups first is optimal - a group of size `f` always costs exactly `f` removals, so cheap groups remove the most distinct values per removal.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 5, 4],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "only 5 remains" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap of counts",
      tagline:
        "Heapify the frequencies so the smallest group is always on top, then pop while it fits in the budget.",
      time: "O(n + u log u)",
      space: "O(n)",
      pseudocode: [
        "count = frequencies of each value",
        "heap = min-heap of the counts",
        "unique = len(heap)",
        "while heap and heap[0] <= k:",
        "    k -= heappop(heap)",
        "    unique -= 1",
        "return unique",
      ],
      code: `import heapq
def find_least_num_of_unique_ints(arr, k):
    count = {}
    for x in arr:
        count[x] = count.get(x, 0) + 1
    heap = list(count.values())
    heapq.heapify(heap)
    unique = len(heap)
    while heap and heap[0] <= k:
        k -= heapq.heappop(heap)
        unique -= 1
    return unique`,
      steps: [
        {
          title: "Count every value",
          body:
            "Same first move: one pass over `arr` gives the frequency of each value.\n\n`{5: 2, 4: 1}` - two groups, and the budget is `k = 1`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "5", value: "2", state: "new" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Heapify the counts: [1, 2]",
          body:
            "Push every frequency into a min-heap. The smallest count always sits at the root, so we never sort the whole list - each pop costs only O(log u).\n\n`unique` is the heap size, 2.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [1, 2],
              pointers: [{ name: "root", index: 0 }],
              caption: "the root is always the smallest count",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "unique", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Root 1 vs k = 1",
          body:
            "The while condition compares the smallest count with the budget: `1 ≤ 1` is true, so this group can be removed completely.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [1, 2],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "pop it",
            },
          ],
        },
        {
          title: "Pop 1: k = 0, unique = 1",
          body:
            "Remove the root and pay its 1 removal: `k = 0`. One distinct value is gone, so `unique = 1`.\n\nThe heap repairs itself - the 2 becomes the new root.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [1, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "root", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "unique", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root 2 vs k = 0 → stop",
          body:
            "Now `2 ≤ 0` is false, so the while loop ends. A partial removal of the 2-group could never reduce `unique`, so stopping loses nothing.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [1, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "root", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "cannot afford - exit loop",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Each frequency is pushed once and popped at most once: `O(n + u log u)` time and `O(u)` space, where `u` is the number of distinct values.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "u = 2 groups, one popped",
            },
          ],
        },
      ],
    },
    {
      id: "counting-buckets",
      name: "Bucket the frequencies",
      tagline:
        "Group values that share a frequency, then sweep frequencies 1, 2, 3 ... - counting sort makes the whole job linear.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = frequencies of each value",
        "bucket[c] = how many values have frequency c",
        "unique = len(count)",
        "for c = 1 to n:",
        "    groups = bucket[c]",
        "    if groups == 0:",
        "        continue",
        "    if k < c * groups:",
        "        unique -= k // c",
        "        break",
        "    k -= c * groups",
        "    unique -= groups",
        "return unique",
      ],
      code: `def find_least_num_of_unique_ints(arr, k):
    count = {}
    for x in arr:
        count[x] = count.get(x, 0) + 1
    bucket = {}
    for c in count.values():
        bucket[c] = bucket.get(c, 0) + 1
    unique = len(count)
    for c in range(1, len(arr) + 1):
        groups = bucket.get(c, 0)
        if groups == 0:
            continue
        if k < c * groups:
            unique -= k // c
            break
        k -= c * groups
        unique -= groups
    return unique`,
      steps: [
        {
          title: "Count every value",
          body:
            "One pass gives the frequencies: `{5: 2, 4: 1}`. Instead of sorting them, we are going to **bucket** them by value.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "5", value: "2", state: "new" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Bucket by frequency",
          body:
            "Invert the counts: `bucket[c]` is how many values appear exactly `c` times.\n\nFrequency 1 occurs once (the 4) and frequency 2 occurs once (the 5) - `{1: 1, 2: 1}`. Frequencies are small integers, so an index sweep can visit them in order without sorting.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "bucket",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "unique starts at 2",
          body:
            "Two distinct values exist, so `unique = 2`, and the budget is `k = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "unique", value: "2" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "c = 1 → groups = 1",
          body:
            "The sweep starts at frequency `c = 1`. The bucket says 1 value has exactly 1 copy - the 4.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "bucket",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "groups", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Cost of this bucket: 1 × 1",
          body:
            "Before deciding anything, compute what erasing every value in this bucket would cost: `c * groups = 1 * 1 = 1` removal.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "cost = c × groups",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Affordable? 1 ≤ k = 1",
          body:
            "The code asks the opposite question: is `k < cost`? Here `1 < 1` is false - the budget covers the whole bucket, so we erase it completely instead of breaking.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "whole bucket fits",
            },
          ],
        },
        {
          title: "Erase the bucket: k = 0, unique = 1",
          body:
            "`k -= 1` leaves 0 removals, and `unique -= 1` leaves 1 distinct value. The bucket row is spent.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "bucket",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "unique", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "c = 2 → groups = 1",
          body:
            "The sweep advances to frequency 2. There is still 1 value with two copies (the 5), so `groups = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "bucket",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "2" },
                { name: "groups", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 < 2 × 1 → partial removal",
          body:
            "This bucket would cost `2 * 1 = 2` removals, but `k = 0 < 2` is true, so we cannot erase it fully.\n\nWe can still erase `k // c = 0 // 2 = 0` whole values - the group keeps at least one copy.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "budget smaller than the bucket",
            },
            {
              kind: "vars",
              items: [
                { name: "k // c", value: "0" },
                { name: "unique", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Partial removal: 0 // 2 = 0",
          body:
            "`unique -= 0` changes nothing, and the break ends the sweep: no bucket after this one can be afforded either.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "//",
              right: "2",
              result: "0",
            },
            {
              kind: "vars",
              items: [
                { name: "unique", value: "1" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Every element is counted once, then each frequency is visited once: `O(n)` time and `O(n)` space - optimal for this problem.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};

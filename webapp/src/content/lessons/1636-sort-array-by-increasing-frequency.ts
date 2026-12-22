import type { Lesson } from "../../lib/types";

export const sortArrayByIncreasingFrequency: Lesson = {
  question: 1636,
  statement:
    "Given an integer array `nums`, sort it in increasing order of how often each value appears. Values that occur equally often are ordered by decreasing value. Return the sorted array.",
  example: {
    input: "nums = [1,1,2,2,2,3]",
    output: "[3,1,1,2,2,2]",
    explanation: "3 occurs once, 1 occurs twice and 2 occurs three times.",
  },
  tags: ["Array", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "recount-sort",
      name: "Sort with a recounting key",
      tagline: "Let the sort do everything - its key recounts each value from scratch.",
      time: "O(n² + n log n)",
      space: "O(n)",
      pseudocode: [
        "key(x) = (count of x, -x)",
        "count of x: rescan all of nums",
        "sort nums ascending by key",
        "return the sorted array",
      ],
      code: `def frequency_sort(nums):
    def count(x):
        return nums.count(x)          # one full rescan per value
    key = lambda x: (count(x), -x)     # frequency, then value desc
    return sorted(nums, key=key)`,
      steps: [
        {
          title: "x = 1 → rescan for 1s",
          body:
            "The sort key needs each value's frequency, and the most literal way to get it is `nums.count(x)`: walk the whole array and tally the matches.\n\nFor `x = 1` two cells match, so `count(1) = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count(1)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 2 → rescan for 2s",
          body:
            "Same work again, now looking for 2s: three cells match, so `count(2) = 3` - the most frequent value.\n\nNothing is remembered between rescans; every element pays for a full O(n) pass.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "active", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "count(2)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → rescan for 3s",
          body:
            "Only one cell matches: `count(3) = 1`. All three frequencies are now known: 2, 3 and 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "count(3)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Turn counts into keys",
          body:
            "The key is `(frequency, -value)`. Negating the value flips the tie-break: among equal frequencies the larger value gets the smaller key and comes first.\n\n`key(1) = (2, -1)`, `key(2) = (3, -2)`, `key(3) = (1, -3)`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "key(x) = (count, -x)",
              entries: [
                { key: "1", value: "(2, -1)", state: "active" },
                { key: "2", value: "(3, -2)" },
                { key: "3", value: "(1, -3)" },
              ],
            },
          ],
        },
        {
          title: "Sort ascending by key",
          body:
            "Python compares tuples lexicographically: first the frequency, then `-value`. Here `(1, -3) < (2, -1) < (3, -2)`, so 3 comes first, then the two 1s, then the three 2s.\n\nEqual values have equal keys, so duplicates always stay together.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [3, 1, 1, 2, 2, 2],
              states: { 0: "found", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "3", state: "found" },
                { name: "then", value: "1, 1", state: "active" },
                { name: "then", value: "2, 2, 2" },
              ],
            },
          ],
        },
        {
          title: "Return the sorted array",
          body:
            "The result is `[3, 1, 1, 2, 2, 2]`. It is correct, but the key was recomputed with a full rescan for every element - O(n²) counting on top of the sort.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 1, 1, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 1, 1, 2, 2, 2]", sub: "O(n² + n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "counter-sort",
      name: "Counter + sort key",
      tagline: "Count once with a hash map, then sort with O(1) key lookups.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: ["freq = Counter(nums)", "key(x) = (freq[x], -x)", "return sorted(nums, key=key)"],
      code: `from collections import Counter
def frequency_sort(nums):
    freq = Counter(nums)
    key = lambda x: (freq[x], -x)
    return sorted(nums, key=key)`,
      steps: [
        {
          title: "Count every value once",
          body:
            "`Counter` walks `nums` a single time and tallies each value, so all frequencies are ready in one pass: `{1: 2, 2: 3, 3: 1}`.\n\nThis hash map is the only thing the key will ever need.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "3", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Key for 1: (2, -1)",
          body:
            "The key is now a dictionary lookup instead of a rescan: `freq[1] = 2`, and the tie-breaker is `-1`.\n\nIf two values ever share a frequency, `-x` puts the larger one first.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "key(1)", value: "(2, -1)", state: "new" }] },
          ],
        },
        {
          title: "Key for 2: (3, -2)",
          body:
            "Look up 2: three occurrences, so `key(2) = (3, -2)`. One dictionary probe replaces the entire rescan.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "active", 5: "muted" },
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3", state: "active" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "key(2)", value: "(3, -2)", state: "new" }] },
          ],
        },
        {
          title: "Key for 3: (1, -3)",
          body:
            "And 3 occurs once: `key(3) = (1, -3)`. The smallest key belongs to the rarest value.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3" },
                { key: "3", value: "1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "key(3)", value: "(1, -3)", state: "new" }] },
          ],
        },
        {
          title: "Rarest first: 3 before 1",
          body:
            "Sorting compares keys pairwise. `key(3) = (1, -3)` and `key(1) = (2, -1)` differ in their first component, so the frequencies decide: 1 < 2.\n\n3 must come before 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "compare first components",
              left: "freq[3] = 1",
              op: "<",
              right: "freq[1] = 2",
              result: "true",
              verdict: "match",
              verdictText: "3 sorts before 1",
            },
            {
              kind: "vars",
              items: [
                { name: "key(3)", value: "(1, -3)", state: "found" },
                { name: "key(1)", value: "(2, -1)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Next: 1 before 2",
          body:
            "`key(1) = (2, -1)` vs `key(2) = (3, -2)`: again the frequencies decide, 2 < 3, so 1 comes before 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "freq[1] = 2",
              op: "<",
              right: "freq[2] = 3",
              result: "true",
              verdict: "match",
              verdictText: "1 sorts before 2",
            },
            {
              kind: "vars",
              items: [
                { name: "key(1)", value: "(2, -1)", state: "found" },
                { name: "key(2)", value: "(3, -2)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the sorted array",
          body:
            "Order 3, then 1, then 2 - and duplicates carry the same key, so they stay together: `[3, 1, 1, 2, 2, 2]`.\n\nOne counting pass plus an O(n log n) sort is the expected interview solution.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 1, 1, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 1, 1, 2, 2, 2]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bucket-by-frequency",
      name: "Bucket by frequency",
      tagline: "Group values by how often they occur, then read the buckets in order.",
      time: "O(n + k log k)",
      space: "O(n)",
      pseudocode: [
        "freq = Counter(nums)",
        "buckets[c] = values occurring exactly c times",
        "for v in distinct values, largest first:",
        "    buckets[freq[v]].append(v)",
        "for c from 1 to n:",
        "    for v in buckets[c]: result += [v] * c",
        "return result",
      ],
      code: `from collections import Counter
def frequency_sort(nums):
    freq = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for v in sorted(freq, reverse=True):
        buckets[freq[v]].append(v)
    result = []
    for c in range(1, len(nums) + 1):
        for v in buckets[c]:
            result += [v] * c
    return result`,
      steps: [
        {
          title: "Count first",
          body:
            "As before, one pass gives the frequencies: `{1: 2, 2: 3, 3: 1}`. Nothing else is needed - no comparison sort of the six elements.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "3", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "One bucket per possible frequency",
          body:
            "A value occurring `c` times belongs in `buckets[c]`, and no frequency can exceed `n = 6`, so we allocate 7 empty lists (indexes 0 to 6). Index 0 will never be used - every value occurs at least once.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "buckets (index = frequency)",
              entries: [
                { key: "1", value: "[]" },
                { key: "2", value: "[]" },
                { key: "3", value: "[]" },
                { key: "4", value: "[]" },
                { key: "5", value: "[]" },
                { key: "6", value: "[]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "buckets", value: "7 empty lists" },
              ],
            },
          ],
        },
        {
          title: "Place 3 in bucket 1",
          body:
            "Visit the distinct values largest first: `sorted(freq, reverse=True)` gives 3, 2, 1. Since `freq[3] = 1`, 3 goes into `buckets[1]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "1", value: "[3]", state: "new" },
                { key: "2", value: "[]" },
                { key: "3", value: "[]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "freq[v]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Place 2 in bucket 3",
          body:
            "Next value is 2 with `freq[2] = 3`, so it lands in `buckets[3]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "1", value: "[3]" },
                { key: "2", value: "[]" },
                { key: "3", value: "[2]", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "freq[v]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Place 1 in bucket 2",
          body:
            "Last value: `freq[1] = 2`, so `buckets[2] = [1]`. All values are placed, and each bucket is in decreasing value order because we visited values largest first.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "1", value: "[3]" },
                { key: "2", value: "[1]", state: "new" },
                { key: "3", value: "[2]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "freq[v]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "c = 1: append 3 once",
          body:
            "Now read the buckets from the lowest frequency up. Bucket 1 holds `[3]`, so append `3` one time: the result starts as `[3]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "1", value: "[3]", state: "active" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[2]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "append", value: "3 once" },
              ],
            },
            { kind: "array", label: "result", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "c = 2: append 1 twice",
          body:
            "Bucket 2 holds `[1]` and we are at `c = 2`, so append `1` twice: `[3, 1, 1]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "1", value: "[3]" },
                { key: "2", value: "[1]", state: "active" },
                { key: "3", value: "[2]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "2" },
                { name: "append", value: "1 twice" },
              ],
            },
            { kind: "array", label: "result", values: [3, 1, 1], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "c = 3: append 2 three times",
          body:
            "Bucket 3 holds `[2]`, appended three times: `[3, 1, 1, 2, 2, 2]`. Every value was placed and read exactly once per occurrence.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "1", value: "[3]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[2]", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "3" },
                { name: "append", value: "2 three times" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [3, 1, 1, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "The buckets are drained in frequency order, so the output is already sorted - no O(n log n) comparison sort of the elements. With bounded values (here -100 to 100) the placement order is constant-time too, making the whole thing linear.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 1, 1, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 1, 1, 2, 2, 2]", sub: "O(n + k log k) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

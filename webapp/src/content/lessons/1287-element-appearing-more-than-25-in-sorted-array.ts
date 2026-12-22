import type { Lesson } from "../../lib/types";

export const elementMoreThan25Percent: Lesson = {
  question: 1287,
  statement:
    "Given a sorted integer array `arr` in which exactly one value appears more than 25% of the time, return that value.",
  example: {
    input: "arr = [1,2,2,6,6,6,6,7,10]",
    output: "6",
    explanation: "n = 9, so 25% of n is 2.25 - 6 appears 4 times, more than 2.25.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "hash-count",
      name: "Count with a hash map",
      tagline: "Tally every value, then return the one whose count beats n/4.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = frequency of every value in arr",
        "for value, count in counts:",
        "    if count * 4 > n:",
        "        return value",
      ],
      code: `from collections import Counter

def find_special(arr):
    counts = Counter(arr)
    for value, count in counts.items():
        if count * 4 > len(arr):
            return value`,
      steps: [
        {
          title: "Tally every value",
          body:
            "One pass over `arr` builds the frequency table: `1 → 1`, `2 → 2`, `6 → 4`, `7 → 1`, `10 → 1`.\n\nThis ignores the sortedness completely - it would work on any order.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
              },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "6", value: "4" },
                { key: "7", value: "1" },
                { key: "10", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "9" }] },
          ],
        },
        {
          title: "What does 25% mean?",
          body:
            "More than 25% means `count > n / 4`, i.e. `count * 4 > n`. For `n = 9` that is `count > 2.25`, so the winner must appear at least 3 times.\n\nMultiplying instead of dividing keeps everything in integers.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "threshold",
              left: "9",
              op: "÷",
              right: "4",
              result: "2.25",
            },
            {
              kind: "vars",
              items: [{ name: "need", value: "count ≥ 3" }],
            },
          ],
        },
        {
          title: "1: 1 × 4 = 4 → no",
          body:
            "Test the first entry: `1` appears once, and `4` is not greater than 9. Keep going.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "2" },
                { key: "6", value: "4" },
                { key: "7", value: "1" },
                { key: "10", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "4",
              result: "4",
              verdict: "too-small",
              verdictText: "4 ≤ 9 → keep looking",
            },
          ],
        },
        {
          title: "2: 2 × 4 = 8 → no",
          body: "`2` appears twice: `8 ≤ 9`, still not more than a quarter.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "2", state: "active" },
                { key: "6", value: "4" },
                { key: "7", value: "1" },
                { key: "10", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "4",
              result: "8",
              verdict: "too-small",
              verdictText: "8 ≤ 9 → keep looking",
            },
          ],
        },
        {
          title: "6: 4 × 4 = 16 > 9 → return",
          body:
            "`6` appears four times: `16 > 9`, so it occupies more than 25% of the array. Return it immediately.\n\n`16 > 9` is the whole decision - no need to look at the remaining entries.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "2", state: "muted" },
                { key: "6", value: "4", state: "found" },
                { key: "7", value: "1" },
                { key: "10", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdict: "match",
              verdictText: "16 > 9 → found",
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "run-scan",
      name: "Scan runs of equal values",
      tagline: "Sorted means equal values sit together - measure each run and stop when one beats n/4.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "start = 0",
        "for i in 1 .. n:                  # i = n closes the last run",
        "    if i == n or arr[i] != arr[start]:",
        "        if (i - start) * 4 > n:",
        "            return arr[start]",
        "        start = i",
      ],
      code: `def find_special(arr):
    n = len(arr)
    start = 0
    for i in range(1, n + 1):
        if i == n or arr[i] != arr[start]:
            if (i - start) * 4 > n:
                return arr[start]
            start = i`,
      steps: [
        {
          title: "start = 0: the run of 1 begins",
          body:
            "Because `arr` is sorted, all copies of a value form one contiguous run. `start` marks where the current run begins - initially index 0.\n\n`i` walks right; the run is `arr[start : i]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 0 },
            },
          ],
        },
        {
          title: "i = 1: 2 ≠ 1 → run ends",
          body:
            "`arr[1] = 2` differs from `arr[start] = 1`, so the run `[1]` is finished. Its length is `i - start = 1 - 0 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
          ],
        },
        {
          title: "Length 1: 4 ≤ 9 → start = 1",
          body:
            "Check the finished run: `(1 - 0) * 4 = 4`, which is not greater than 9. Not the answer, so `start` moves to `i = 1` and a new run begins.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "(1 − 0)",
              op: "×",
              right: "4",
              result: "4",
              verdict: "too-small",
              verdictText: "4 ≤ 9 → not enough",
            },
            {
              kind: "vars",
              items: [{ name: "start", value: "0 → 1", state: "new" }],
            },
          ],
        },
        {
          title: "i = 3: 6 ≠ 2 → run of 2 ends",
          body:
            "The two 2s ran from index 1 to index 2. At `i = 3` the value changes to 6, so the run is `arr[1:3]`, length 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 0: "muted", 1: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "start", index: 1 },
                { name: "i", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
          ],
        },
        {
          title: "Length 2: 8 ≤ 9 → start = 3",
          body:
            "`(3 - 1) * 4 = 8 ≤ 9`: two copies are not more than a quarter of 9. Move `start` to 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "(3 − 1)",
              op: "×",
              right: "4",
              result: "8",
              verdict: "too-small",
              verdictText: "8 ≤ 9 → not enough",
            },
            {
              kind: "vars",
              items: [{ name: "start", value: "1 → 3", state: "new" }],
            },
          ],
        },
        {
          title: "i = 7: 7 ≠ 6 → run of 6 ends",
          body:
            "Four copies of 6 sit at indices 3 to 6. At `i = 7` the value becomes 7, closing the run `arr[3:7]`, length 4.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "active", 5: "active", 6: "active", 7: "compare" },
              pointers: [
                { name: "start", index: 3 },
                { name: "i", index: 7, tone: "mint" },
              ],
              window: { from: 3, to: 6 },
            },
          ],
        },
        {
          title: "Length 4: 16 > 9 → return 6",
          body:
            "`(7 - 3) * 4 = 16 > 9` - this run is more than 25% of the array, so `arr[start] = 6` is the answer.\n\nOne pass, one counter, constant memory.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "(7 − 3)",
              op: "×",
              right: "4",
              result: "16",
              verdict: "match",
              verdictText: "16 > 9 → found",
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "found", 6: "found", 7: "muted", 8: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "quarter-binary-search",
      name: "Quarter candidates + binary search",
      tagline: "Only three positions can hold a >25% value - count each one with two binary searches.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "for x in [arr[n//4], arr[n//2], arr[3*n//4]]:",
        "    left = first index with arr[left] >= x",
        "    right = first index with arr[right] > x",
        "    if (right - left) * 4 > n:",
        "        return x",
      ],
      code: `import bisect

def find_special(arr):
    n = len(arr)
    for x in (arr[n // 4], arr[n // 2], arr[3 * n // 4]):
        left = bisect.bisect_left(arr, x)
        right = bisect.bisect_right(arr, x)
        if (right - left) * 4 > n:
            return x`,
      steps: [
        {
          title: "Why only three probes?",
          body:
            "Copies of a value form one contiguous block in a sorted array. The three probes `arr[n//4]`, `arr[n//2]`, `arr[3*n//4]` cut the array into four gaps, each at most `n/4` long.\n\nA value that avoided all three probes would live entirely inside one gap - at most `n/4` copies, not more than 25%. So the answer must sit on a probe. For n = 9 the probes are indices 2, 4, 6: values 2, 6, 6.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 2: "active", 4: "active", 6: "active" },
              pointers: [
                { name: "n//4", index: 2 },
                { name: "n//2", index: 4, tone: "mint" },
                { name: "3n//4", index: 6, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "probes", value: "2, 6, 6" },
              ],
            },
          ],
        },
        {
          title: "Candidate 1: x = arr[2] = 2",
          body:
            "Take the first probe value, `x = 2`. Now we need its exact count - that is what the two bisections give us.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 2: "active" },
              pointers: [{ name: "x at", index: 2 }],
            },
            { kind: "vars", items: [{ name: "x", value: "2", state: "active" }] },
          ],
        },
        {
          title: "bisect_left(2) = 1",
          body:
            "`bisect_left` returns the first index whose value is `>= x` - the left edge of the block of 2s. Both 2s are highlighted; the edge is index 1.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 1: "active", 2: "active" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "new" }] },
          ],
        },
        {
          title: "bisect_right(2) = 3",
          body:
            "`bisect_right` returns the first index whose value is `> x` - the right edge of the block. The 2s occupy indices 1 and 2, so the edge is 3.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 1: "active", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "right", value: "3", state: "new" }] },
          ],
        },
        {
          title: "count 2: 8 ≤ 9 → not 2",
          body:
            "The count is `right - left = 3 - 1 = 2`, and `2 * 4 = 8` is not greater than 9. `2` appears only twice, so move to the next probe.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "(3 − 1)",
              op: "×",
              right: "4",
              result: "8",
              verdict: "too-small",
              verdictText: "8 ≤ 9 → next candidate",
            },
          ],
        },
        {
          title: "Candidate 2: x = arr[4] = 6",
          body: "The next probe is index 4, value 6. Same procedure: find both edges of the block of 6s.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 4: "active" },
              pointers: [{ name: "x at", index: 4 }],
            },
            { kind: "vars", items: [{ name: "x", value: "6", state: "active" }] },
          ],
        },
        {
          title: "bisect_left(6) = 3",
          body: "The first index with value `>= 6` is 3 - the block of 6s starts right after the 2s.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 3: "active", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "left", index: 3 }],
            },
            { kind: "vars", items: [{ name: "left", value: "3", state: "new" }] },
          ],
        },
        {
          title: "bisect_right(6) = 7",
          body:
            "The first index with value `> 6` is 7, where the 7 sits. So the 6s fill indices 3 through 6.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 3: "active", 4: "active", 5: "active", 6: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "right", value: "7", state: "new" }] },
          ],
        },
        {
          title: "count 4: 16 > 9 → return 6",
          body:
            "`right - left = 7 - 3 = 4`, and `4 * 4 = 16 > 9`. More than 25% confirmed - return 6.\n\nEach candidate costs two binary searches, so the whole method is `O(log n)` with no extra memory.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "(7 − 3)",
              op: "×",
              right: "4",
              result: "16",
              verdict: "match",
              verdictText: "16 > 9 → found",
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 6, 6, 6, 6, 7, 10],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "found", 6: "found", 7: "muted", 8: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(log n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};

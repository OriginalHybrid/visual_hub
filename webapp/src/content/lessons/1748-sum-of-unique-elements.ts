import type { Lesson } from "../../lib/types";

export const sumOfUniqueElements: Lesson = {
  question: 1748,
  statement:
    "You are given an integer array `nums`. The unique elements of an array are the elements that appear exactly once. Return the sum of all the unique elements of `nums` - if there are none, the sum is 0.",
  example: {
    input: "nums = [1,2,3,2]",
    output: "4",
    explanation: "1 and 3 appear exactly once, so 1 + 3 = 4. The 2 appears twice and is left out.",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "count-by-scanning",
      name: "Count by scanning",
      tagline: "For each element, rescan the whole array to count it; add it only if it appears once.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i, x in enumerate(nums):",
        "    count = 0",
        "    for y in nums:",
        "        if y == x: count += 1",
        "    if count == 1:",
        "        total += x",
        "return total",
      ],
      code: `def sum_of_unique(nums):
    total = 0
    for i, x in enumerate(nums):
        count = 0
        for y in nums:
            if y == x:
                count += 1
        if count == 1:
            total += x
    return total`,
      steps: [
        {
          title: "Every element gets a full rescan",
          body:
            "For each position `i`, count how many times `nums[i]` appears by walking the **entire** array with `y`. If the count is exactly 1, the value is unique and joins `total`.\n\nThere is no memory between elements - the same value is counted from scratch every time it shows up.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: how many 1s?",
          body:
            "`x = 1`, and `y` visits every cell: 1 matches at index 0, while 2, 3 and 2 do not. `count` ends at 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
              caption: "matches for x = 1: index 0 only",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "count = 1 → add 1",
          body:
            "The count is exactly 1, so 1 is unique: `total = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1: two 2s → skip",
          body:
            "`x = 2`; the scan finds 2 at indices 1 and 3, so `count = 2`.\n\n`2 ≠ 1`, so nothing is added - `total` stays 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 1: "active", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
              caption: "matches for x = 2: indices 1 and 3",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "muted" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: how many 3s?",
          body:
            "`x = 3`; only index 2 holds a 3, so `count = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "count = 1 → add 3",
          body:
            "3 is unique: `total = 1 + 3 = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 3: the last 2 is recounted",
          body:
            "The final element is 2 - and it is scanned all over again: matches at 1 and 3, `count = 2`.\n\nSame verdict as before: skip. That wasted rescan is exactly why this is O(n²).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 1: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "muted" },
                { name: "total", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "`total = 4`: 1 and 3 each contributed once, and the two 2s were skipped twice.\n\nEvery element triggered a full scan - O(n²) time with no extra memory.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "found", 1: "out", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "1 + 3" },
          ],
        },
      ],
    },
    {
      id: "sort-runs",
      name: "Sort + runs",
      tagline: "Sort so equal values touch, then walk run by run: a run of length 1 is unique.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums = sorted(nums)",
        "total = 0",
        "i = 0",
        "while i < n:",
        "    j = i",
        "    while j < n and nums[j] == nums[i]:",
        "        j += 1",
        "    if j - i == 1:",
        "        total += nums[i]",
        "    i = j",
        "return total",
      ],
      code: `def sum_of_unique(nums):
    nums = sorted(nums)
    total = 0
    i = 0
    while i < len(nums):
        j = i
        while j < len(nums) and nums[j] == nums[i]:
            j += 1
        if j - i == 1:            # run of length 1 → unique
            total += nums[i]
        i = j
    return total`,
      steps: [
        {
          title: "Sort so equal values touch",
          body:
            "After sorting, duplicates sit next to each other: `[1, 2, 3, 2]` becomes `[1, 2, 2, 3]`.\n\nNow each distinct value is one contiguous **run**, and a run of length 1 is exactly a unique element.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: the run of 1",
          body:
            "`j` starts at `i` and advances while `nums[j] == nums[i]`. Here `nums[1] = 2 ≠ 1`, so `j` stops at 1 immediately.\n\nRun length `j − i = 1 − 0 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "run length", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "Length 1 → add 1",
          body:
            "A run of length 1 means the value appears exactly once: `total = 0 + 1 = 1`.\n\nThen `i` jumps to `j = 1`, the start of the next run.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1: the run of 2s",
          body:
            "`nums[1] = nums[2] = 2`, so `j` advances 1 → 2 → 3. `nums[3] = 3 ≠ 2`, stop.\n\nRun length `3 − 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              states: { 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "run length", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Length 2 → skip",
          body:
            "The run is longer than 1, so 2 is not unique and contributes nothing: `total` stays 1.\n\n`i` jumps to `j = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              states: { 1: "out", 2: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "i = 3: the run of 3",
          body:
            "`j` walks from 3 to 4, the end of the array. Run length `4 − 3 = 1`.\n\nPast the last element `j` simply stops - the boundary `j < n` ends the inner loop.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "run length", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "Length 1 → add 3",
          body:
            "3 is unique: `total = 1 + 3 = 4`. Then `i = j = 4` ends the loop.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              states: { 3: "found" },
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Each value is grouped once and compared once: O(n log n) time from the sort, O(n) space for the sorted copy.\n\nThe Counter approach gets rid of the sort entirely.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3],
              states: { 0: "found", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter",
      tagline: "Count every value once, then sum the keys whose count is exactly 1.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = Counter(nums)",
        "total = 0",
        "for x, c in counts.items():",
        "    if c == 1:",
        "        total += x",
        "return total",
      ],
      code: `from collections import Counter
def sum_of_unique(nums):
    counts = Counter(nums)
    total = 0
    for x, c in counts.items():
        if c == 1:
            total += x
    return total`,
      steps: [
        {
          title: "Count the first three elements",
          body:
            "`Counter(nums)` walks the array once and counts each value: after 1, 2 and 3 the map is `{1: 1, 2: 1, 3: 1}`.\n\nEvery value maps to how many times it appeared.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The last 2 bumps its count",
          body:
            "The final element is another 2: `counts[2]` goes from 1 to 2.\n\nFinal counts: `{1: 1, 2: 2, 3: 1}` - exactly the information the brute force kept recomputing.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 1, c = 1: unique → add",
          body:
            "Walk the counter entries. For 1 the count is 1, so add the key: `total = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 2, c = 2: skip",
          body:
            "The count of 2 is 2, not 1 - `if c == 1` fails and nothing is added. `total` stays 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "x = 3, c = 1: unique → add",
          body:
            "The count of 3 is 1: `total = 1 + 3 = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "One counting pass plus one pass over the distinct values: O(n) time. The counter holds at most n entries: O(n) space.\n\nAll three approaches agree on 1 + 3 = 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

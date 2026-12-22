import type { Lesson } from "../../lib/types";

export const relativeSortArray: Lesson = {
  question: 1122,
  statement:
    "Given two integer arrays `arr1` and `arr2`, where the values of `arr2` are distinct and all appear in `arr1`, sort `arr1` so its elements follow the relative order of `arr2`. Elements of `arr1` that do not appear in `arr2` go at the end in ascending order.",
  example: {
    input: "arr1 = [2,3,1,3,2,4,6,7,9,2,19], arr2 = [2,1,4,3,9,6]",
    output: "[2,2,2,1,4,3,3,9,6,7,19]",
    explanation:
      "arr2's values come first in its order - 2 three times, then 1, 4, 3 twice, 9, 6 - and the leftovers 7, 19 follow in ascending order.",
  },
  tags: ["Array", "Hash Table", "Sorting", "Counting Sort"],
  approaches: [
    {
      id: "rank-key-sort",
      name: "Sort with a rank key",
      tagline: "Turn arr2 into a priority map, then let sorted() order arr1 by that key.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rank = {value: index in arr2}",
        "def key(x):",
        "    if x in rank: return rank[x]",
        "    return len(arr2) + x",
        "return arr1 sorted by key",
      ],
      code: `def relative_sort_array(arr1, arr2):
    rank = {v: i for i, v in enumerate(arr2)}
    def key(x):
        if x in rank:
            return rank[x]
        return len(arr2) + x
    return sorted(arr1, key=key)`,
      steps: [
        {
          title: "Rank arr2 by position",
          body:
            "Every value of arr2 must appear in arr2's order, so its priority is simply its index: `rank[2] = 0`, `rank[1] = 1`, `rank[4] = 2`, `rank[3] = 3`, `rank[9] = 4`, `rank[6] = 5`.\n\nAnything missing from this map will be ordered after all of them.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr2", values: [2, 1, 4, 3, 9, 6] },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "2", value: "0" },
                { key: "1", value: "1" },
                { key: "4", value: "2" },
                { key: "3", value: "3" },
                { key: "9", value: "4" },
                { key: "6", value: "5" },
              ],
            },
            { kind: "vars", items: [{ name: "len(arr2)", value: "6" }] },
          ],
        },
        {
          title: "Key of 2: rank[2] = 0",
          body:
            "The sort key of an element is its rank. 2 is ranked 0, so it must come before every other value of arr2.\n\nLook the value up first - the key is what sorted() will compare later.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "2", value: "0", state: "found" },
                { key: "1", value: "1" },
                { key: "4", value: "2" },
                { key: "3", value: "3" },
                { key: "9", value: "4" },
                { key: "6", value: "5" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "key", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Key of 19: not ranked → 6 + 19 = 25",
          body:
            "19 never appears in arr2, so the fallback key applies: `len(arr2) + x = 6 + 19 = 25`.\n\nEvery unranked value gets a key of at least 6, so it lands after all ranked ones - and adding x keeps the leftovers in ascending order among themselves.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 10: "active" },
              pointers: [{ name: "x", index: 10 }],
            },
            { kind: "calc", label: "key of an unranked value", left: "6", op: "+", right: "19", result: "25" },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "2", value: "0" },
                { key: "1", value: "1" },
                { key: "4", value: "2" },
                { key: "3", value: "3" },
                { key: "9", value: "4" },
                { key: "6", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Every element gets its key",
          body:
            "Computing the key for all 11 elements gives `2→0, 3→3, 1→1, 3→3, 2→0, 4→2, 6→5, 7→13, 9→4, 2→0, 19→25`.\n\nThe small labels under the cells are exactly these keys - every ranked value sits below 6, and 7 (13) comes before 19 (25).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1 with its key",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              indexLabels: [0, 3, 1, 3, 0, 2, 5, 13, 4, 0, 25],
              caption: "label under each cell = sort key",
            },
          ],
        },
        {
          title: "Sort by key",
          body:
            "`sorted` only compares keys: three 0s (the 2s), then 1, 2, 3, 3, 4, 5, then 13 and 25. Reordering the values by those keys gives exactly the required output.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted arr1",
              values: [2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "active",
                10: "active",
              },
              caption: "arr2's values first, then the leftovers ascending",
            },
          ],
        },
        {
          title: "Return the sorted array",
          body:
            "One sort with a custom key - O(n log n) time and O(n) space for the rank map and the new list.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "count-and-group",
      name: "Count, then group",
      tagline: "Count every value once, emit arr2's groups in order, then append the sorted leftovers.",
      time: "O(n + k log k)",
      space: "O(n)",
      pseudocode: [
        "count = {}",
        "for x in arr1: count[x] += 1",
        "result = []",
        "for x in arr2:",
        "    result += [x] * count[x]",
        "    del count[x]",
        "for x in sorted(count):",
        "    result += [x] * count[x]",
        "return result",
      ],
      code: `def relative_sort_array(arr1, arr2):
    count = {}
    for x in arr1:
        count[x] = count.get(x, 0) + 1
    result = []
    for x in arr2:
        result += [x] * count[x]
        del count[x]
    for x in sorted(count):
        result += [x] * count[x]
    return result`,
      steps: [
        {
          title: "Count first, place later",
          body:
            "Another route: count how many times each value occurs, then emit whole groups at once. `count` starts empty while `x` scans arr1 from the left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "nothing counted yet" },
          ],
        },
        {
          title: "First 2: count[2] = 0 + 1 = 1",
          body: "The first value is 2, so its counter goes from 0 (missing) to 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "After the scan: full counts",
          body:
            "All 11 values counted: 2 appears three times, 3 twice, and 1, 4, 6, 7, 9, 19 once each.\n\nNow the output can be built group by group.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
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
                9: "visited",
                10: "visited",
              },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "3" },
                { key: "3", value: "2" },
                { key: "1", value: "1" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
                { key: "19", value: "1" },
              ],
            },
          ],
        },
        {
          title: "arr2 says 2 first - emit it 3 times",
          body:
            "`count[2] = 3`, so append 2 three times: `result = [2, 2, 2]`. Then `del count[2]` so the leftovers loop cannot emit it again.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: [2, 2, 2], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "3", value: "2" },
                { key: "1", value: "1" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
                { key: "19", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "copies", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Then 1 and 4 - one copy each",
          body: "Following arr2: `count[1] = 1` appends one 1, then `count[4] = 1` appends one 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 2, 2, 1, 4],
              states: { 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "3", value: "2" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
                { key: "19", value: "1" },
              ],
            },
          ],
        },
        {
          title: "3 appears twice",
          body: "`count[3] = 2`, so two 3s are appended: `result = [2, 2, 2, 1, 4, 3, 3]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 2, 2, 1, 4, 3, 3],
              states: { 5: "found", 6: "found" },
            },
          ],
        },
        {
          title: "Finish arr2: 9, then 6",
          body:
            "The last two ranked values append one 9 and one 6. `count` now holds only values that never appeared in arr2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 2, 2, 1, 4, 3, 3, 9, 6],
              states: { 7: "found", 8: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "7", value: "1" },
                { key: "19", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Leftovers sorted: 7, then 19",
          body:
            "`sorted(count)` orders the leftover keys: 7 before 19. Each is appended with its count, finishing the result.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count (leftovers)",
              entries: [
                { key: "7", value: "1", state: "found" },
                { key: "19", value: "1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19],
              states: { 9: "found", 10: "found" },
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "Every value is emitted exactly once - in arr2 order, or ascending at the end. The leftover sort costs O(k log k) for k distinct leftovers.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19]",
              sub: "O(n + k log k) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-by-rank",
      name: "Counting sort by rank",
      tagline: "One bucket per key, drop every value in, then read the buckets in order - no comparisons.",
      time: "O(n + m + k)",
      space: "O(n + m + k)",
      pseudocode: [
        "rank = {value: index in arr2}",
        "size = len(arr2) + max(arr1) + 1",
        "buckets = [[] for _ in range(size)]",
        "for x in arr1:",
        "    r = rank[x] if x in rank else len(arr2) + x",
        "    buckets[r].append(x)",
        "return flatten(buckets)",
      ],
      code: `def relative_sort_array(arr1, arr2):
    rank = {v: i for i, v in enumerate(arr2)}
    size = len(arr2) + max(arr1) + 1
    buckets = [[] for _ in range(size)]
    for x in arr1:
        r = rank[x] if x in rank else len(arr2) + x
        buckets[r].append(x)
    return [x for bucket in buckets for x in bucket]`,
      steps: [
        {
          title: "One bucket per key",
          body:
            "The largest key is `len(arr2) + max(arr1) = 6 + 19 = 25`, so `size = 25 + 1 = 26` buckets cover every possible key. Bucket index = key.\n\nNo comparisons needed - each value will simply drop into its slot.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "size = len(arr2) + max(arr1) + 1", left: "6 + 19", op: "+", right: "1", result: "26" },
            { kind: "vars", items: [{ name: "max key", value: "25" }, { name: "size", value: "26" }] },
            { kind: "hash", label: "buckets", entries: [], emptyHint: "26 empty buckets" },
          ],
        },
        {
          title: "x = 2: rank[2] = 0",
          body:
            "For each value the bucket index is its key. 2 is in arr2 at position 0, so its bucket is 0 - look it up before placing anything.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "2", value: "0", state: "found" },
                { key: "1", value: "1" },
                { key: "4", value: "2" },
                { key: "3", value: "3" },
                { key: "9", value: "4" },
                { key: "6", value: "5" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "r", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 goes into bucket 0",
          body: "Append 2 to `buckets[0]`. Later values with the same key join it, keeping their input order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "buckets", entries: [{ key: "0", value: "[2]", state: "new" }] },
          ],
        },
        {
          title: "x = 19: not ranked → 6 + 19 = 25",
          body:
            "19 is not in arr2, so the fallback key is `6 + 19 = 25`. The computation decides the bucket - 25 is the last one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 10: "active" },
              pointers: [{ name: "x", index: 10 }],
            },
            { kind: "calc", left: "6", op: "+", right: "19", result: "25" },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "2", value: "0", state: "muted" },
                { key: "1", value: "1", state: "muted" },
                { key: "4", value: "2", state: "muted" },
                { key: "3", value: "3", state: "muted" },
                { key: "9", value: "4", state: "muted" },
                { key: "6", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "19 goes into bucket 25",
          body:
            "Append 19 to `buckets[25]`. Every unranked value lands at `6 + x`, so bigger values get bigger buckets automatically.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19],
              states: { 10: "active" },
              pointers: [{ name: "x", index: 10 }],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[2]" },
                { key: "25", value: "[19]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "After the scan: every value is bucketed",
          body:
            "Buckets 0-5 hold arr2's values in arr2 order (2 three times, 1, 4, 3 twice, 9, 6), while 7 and 19 sit in buckets 7 and 25.\n\nReading buckets from 0 upward sorts everything for free.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "buckets (index → values)",
              entries: [
                { key: "0", value: "[2, 2, 2]" },
                { key: "1", value: "[1]" },
                { key: "2", value: "[4]" },
                { key: "3", value: "[3, 3]" },
                { key: "4", value: "[9]" },
                { key: "5", value: "[6]" },
                { key: "7", value: "[7]" },
                { key: "25", value: "[19]" },
              ],
            },
          ],
        },
        {
          title: "Flatten 0 → 25",
          body:
            "Concatenate the buckets in index order: `[2,2,2] + [1] + [4] + [3,3] + [9] + [6] + [7] + [19]`. Every element is bucketed once and read once - O(n + m + k), where k is the value range.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19]",
              sub: "O(n + m + k) time · no comparisons",
            },
          ],
        },
      ],
    },
  ],
};

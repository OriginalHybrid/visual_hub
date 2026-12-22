import type { Lesson } from "../../lib/types";

export const longestCommonSubsequenceBetweenSortedArrays: Lesson = {
  question: 1940,
  statement:
    "Given an array of integer arrays `arrays`, where each `arrays[i]` is sorted in strictly increasing order, return the longest common subsequence shared by all the arrays. A subsequence may delete elements but keeps the remaining order, and if nothing is common return an empty array.",
  example: {
    input: "arrays = [[1, 3, 4], [1, 4, 7, 9]]",
    output: "[1, 4]",
    explanation: "1 and 4 appear in both arrays in the same order, so [1, 4] is the longest common subsequence.",
  },
  tags: ["Array", "Two Pointers", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force membership scan",
      tagline: "Try every value of the first array and scan every array for it.",
      time: "O(a · T)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for x in arrays[0]:",
        "    count = 0",
        "    for arr in arrays:",
        "        for y in arr:",
        "            if y == x: count += 1; break",
        "    if count == len(arrays): result.append(x)",
        "return result",
      ],
      code: `def longest_common(arrays):
    result = []
    for x in arrays[0]:
        count = 0
        for arr in arrays:
            for y in arr:
                if y == x:
                    count += 1
                    break
        if count == len(arrays):
            result.append(x)
    return result`,
      steps: [
        {
          title: "Candidate x = 1",
          body:
            "Any value of the common subsequence must appear in `arrays[0] = [1, 3, 4]`, so that array supplies the candidates. Take the first one, `x = 1`, and reset the hit counter.\n\nA value is common only when `count == len(arrays) = 2`, so this candidate needs two hits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "arrays",
              rows: [
                [1, 3, 4],
                [1, 4, 7, 9],
              ],
              states: { "0,0": "active" },
              caption: "row 0 = [1, 3, 4] · row 1 = [1, 4, 7, 9]",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count", value: "0" },
                { name: "needed", value: "len(arrays) = 2" },
              ],
            },
          ],
        },
        {
          title: "Scan [1, 3, 4] for 1",
          body:
            "The inner loops compare `y` with `x` cell by cell. At index 0, `1 == 1`, so the counter becomes 1 and the scan of this array stops early (`break`).\n\nThe other cells of the row are never touched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "arrays",
              rows: [
                [1, 3, 4],
                [1, 4, 7, 9],
              ],
              states: { "0,0": "found", "0,1": "muted", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Second hit → keep 1",
          body:
            "The second array also contains `1` at index 0, so `count = 2`. That equals `len(arrays)`, and 1 is appended to the result.\n\nIf any array had missed it, 1 would be dropped forever.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "arrays",
              rows: [
                [1, 3, 4],
                [1, 4, 7, 9],
              ],
              states: { "0,0": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count", value: "2", state: "found" },
                { name: "result", value: "[1]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Candidate x = 3",
          body:
            "Next candidate from `[1, 3, 4]`: `x = 3`, counter back to 0. The previously checked cells stay visible as visited.\n\nNow the same double scan runs again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "arrays",
              rows: [
                [1, 3, 4],
                [1, 4, 7, 9],
              ],
              states: { "0,0": "visited", "1,0": "visited", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "3 is missing from the second array",
          body:
            "`3` matches at (0,1), giving `count = 1`. But every cell of `[1, 4, 7, 9]` is compared without a match - the values jump from 1 to 4.\n\nSince `1 ≠ 2`, 3 is rejected.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "arrays",
              rows: [
                [1, 3, 4],
                [1, 4, 7, 9],
              ],
              states: {
                "0,1": "found",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "1,3": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "count", value: "1", state: "active" },
                { name: "verdict", value: "not common", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 4 is found in both",
          body:
            "`4` sits at (0,2) of the first array and (1,1) of the second: two hits again, so 4 is appended and `result = [1, 4]`.\n\nEvery value of the first array has now been tried.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "arrays",
              rows: [
                [1, 3, 4],
                [1, 4, 7, 9],
              ],
              states: { "0,2": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "count", value: "2", state: "found" },
                { name: "result", value: "[1, 4]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 4]",
          body:
            "The loop ends and the collected list is returned.\n\nCorrect but wasteful: each candidate re-scans every array and the sortedness is never used.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "No order information used",
            text: "With a = len(arrays[0]) candidates and T total elements, the worst case is O(a · T) comparisons - the same array is scanned again and again.",
          },
          visual: [{ kind: "answer", label: "return", value: "[1, 4]", sub: "values present in both arrays" }],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Shortest array + two pointers",
      tagline: "Keep the shortest array as the candidate and merge it with each array in linear time.",
      time: "O(T)",
      space: "O(s)",
      pseudocode: [
        "result = min(arrays, key=len)",
        "for arr in arrays:",
        "    merged = []",
        "    i = j = 0",
        "    while i < len(result) and j < len(arr):",
        "        if result[i] < arr[j]: i += 1",
        "        elif result[i] > arr[j]: j += 1",
        "        else: merged.append(result[i]); i += 1; j += 1",
        "    result = merged",
        "return result",
      ],
      code: `def longest_common(arrays):
    result = min(arrays, key=len)
    for arr in arrays:
        merged = []
        i = j = 0
        while i < len(result) and j < len(arr):
            if result[i] < arr[j]:
                i += 1
            elif result[i] > arr[j]:
                j += 1
            else:
                merged.append(result[i])
                i += 1
                j += 1
        result = merged
    return result`,
      steps: [
        {
          title: "Start from the shortest array",
          body:
            "A common subsequence cannot be longer than the shortest input, so `[1, 3, 4]` becomes the candidate `result`. Every kept value must survive an intersection with each array.\n\nBecause both arrays are sorted, one forward pass per array is enough - no nested scans.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 3, 4],
              caption: "len 3 - shortest, so result = [1, 3, 4]",
            },
            {
              kind: "array",
              label: "arrays[1]",
              values: [1, 4, 7, 9],
              caption: "len 4",
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 3, 4]" }] },
          ],
        },
        {
          title: "1 == 1 → keep 1",
          body:
            "Two pointers walk `result` and the current array. `result[0] = 1` equals `arr[0] = 1`, so 1 is copied into `merged` and both pointers advance.\n\nEquality is the only case that keeps a value.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "result[i]", value: "1" },
                { name: "arr[j]", value: "1" },
                { name: "verdict", value: "equal", state: "found" },
                { name: "merged", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "3 == 3 → keep 3",
          body:
            "Both pointers sit at index 1: `3 == 3`, so 3 joins `merged`. The pointers move to index 2.\n\nMatched values keep their relative order automatically.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "merged", value: "[1, 3]" }] },
          ],
        },
        {
          title: "4 == 4 → first pass done",
          body:
            "One more equality: `4 == 4`. `merged = [1, 3, 4]`, and after the match both pointers step past the end, so the while loop exits and `result = merged` - unchanged this time.\n\nIntersecting an array with itself is a no-op, but the loop treats every array the same way.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 3, 4]", state: "found" }] },
          ],
        },
        {
          title: "Next array: 1 == 1 → keep 1",
          body:
            "Now `arr = [1, 4, 7, 9]`. At index 0 both values are 1, so 1 enters the new `merged` and `i = j = 1`.\n\nThe candidate list is rebuilt from scratch on each pass.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 7, 9],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "merged", value: "[1]" }] },
          ],
        },
        {
          title: "3 < 4 → advance i",
          body:
            "`result[1] = 3` is smaller than `arr[1] = 4`. Both arrays are sorted, so no later value of `arr` can equal 3 - 3 is skipped and only `i` moves.\n\n`j` stays on 4, waiting.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 7, 9],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "result[i]", value: "3 (before move)" },
                { name: "arr[j]", value: "4" },
                { name: "verdict", value: "3 < 4 → i += 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "4 == 4 → keep 4",
          body:
            "`i` now points at 4 and `j` is still on 4: equal, so 4 is kept. `merged = [1, 4]`, and `i` moves past the end of `result`.\n\nThe while loop stops because the candidate is exhausted.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 7, 9],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "merged", value: "[1, 4]", state: "found" }] },
          ],
        },
        {
          title: "Return [1, 4]",
          body:
            "`result = [1, 4]` and no arrays remain, so it is returned.\n\nEvery pointer only moves forward: a pass costs `len(result) + len(arr)`, and summed over all arrays that is O(T) for T total elements.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "[1, 4]", sub: "linear in the total input size" }],
        },
      ],
    },
    {
      id: "count-occurrences",
      name: "Count occurrences across all arrays",
      tagline: "A value is in every array exactly when it is seen len(arrays) times - count once, filter once.",
      time: "O(T + d log d)",
      space: "O(d)",
      pseudocode: [
        "count = {}",
        "for arr in arrays:",
        "    for x in arr:",
        "        count[x] = count.get(x, 0) + 1",
        "common = [x for x in sorted(count) if count[x] == len(arrays)]",
        "return common",
      ],
      code: `def longest_common(arrays):
    count = {}
    for arr in arrays:
        for x in arr:
            count[x] = count.get(x, 0) + 1
    return [x for x in sorted(count) if count[x] == len(arrays)]`,
      steps: [
        {
          title: "Empty counter, first array [1, 3, 4]",
          body:
            "Each array is strictly increasing, so a value appears at most once per array - its count can never exceed `len(arrays)`. Values present in all arrays end at exactly 2.\n\nStart with an empty dictionary.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arrays[0]", values: [1, 3, 4], states: { 0: "active" } },
            { kind: "hash", label: "count", entries: [], emptyHint: "{}" },
          ],
        },
        {
          title: "Count 1 → 1",
          body: "First value: `count[1] = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Count 3 → 1",
          body: "`3` is new as well: `count[3] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count 4 → 1",
          body:
            "`count[4] = 1`. Every value so far has a single hit, so nothing can be common yet - a common value needs one hit per array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[0]",
              values: [1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second array: 1 becomes 2",
          body:
            "Move to `[1, 4, 7, 9]`. `1` already exists, so its counter increments: `1 + 1 = 2` - it now appears in both arrays.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[1]",
              values: [1, 4, 7, 9],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "calc", label: "count[1]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "4 becomes 2 as well",
          body:
            "`4` is also in the second array: `count[4] = 1 + 1 = 2`.\n\nTwo values now have a full set of hits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[1]",
              values: [1, 4, 7, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "count[4]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "7 and 9 stay at 1",
          body:
            "`count[7] = 1` and `count[9] = 1` - each occurs only in the second array, so neither is common.\n\nAll elements have now been counted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrays[1]",
              values: [1, 4, 7, 9],
              states: { 2: "active", 3: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "found" },
                { key: "7", value: "1", state: "new" },
                { key: "9", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Filter: keep values with count 2",
          body:
            "Walk the keys in sorted order and keep only those counted `len(arrays) = 2` times: 1 ✓, 3 (1 hit), 4 ✓, 7, 9.\n\nSorted order comes for free, so the output is `[1, 4]`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Bounded values",
            text: "Values are at most 100, so the sort of the distinct keys is negligible - the work is essentially one pass over the input.",
          },
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "2", state: "found" },
                { key: "7", value: "1", state: "muted" },
                { key: "9", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 4]",
          body:
            "The comprehension returns `[1, 4]`.\n\nCounting is O(T) for T total elements with O(d) space for d distinct values - no repeated scans, and the arrays need only be sorted for order, not for the counting itself.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "[1, 4]", sub: "the values counted in all 2 arrays" }],
        },
      ],
    },
  ],
};

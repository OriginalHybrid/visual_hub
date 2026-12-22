import type { Lesson } from "../../lib/types";

export const threeEqualParts: Lesson = {
  question: 927,
  statement:
    "You are given an array `arr` of `0`s and `1`s. Split it into three non-empty parts `arr[0..i]`, `arr[i+1..j-1]` and `arr[j..n-1]` so that all three parts represent the same binary value. Return `[i, j]`, or `[-1, -1]` if it is impossible. Leading zeros are allowed, so `[0, 1]` and `[1]` are both the value 1.",
  example: {
    input: "arr = [1, 0, 1, 0, 1]",
    output: "[0, 3]",
    explanation: "The parts [1], [0, 1] and [0, 1] all equal the binary value 1. i = 0 ends part 1, j = 3 starts part 3.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "Choose both cut points, read each part as a number, compare.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for i in 0..n-3:",
        "    for j in i+2..n-1:",
        "        a = value(arr[0:i+1])",
        "        b = value(arr[i+1:j])",
        "        c = value(arr[j:])",
        "        if a == b == c: return [i, j]",
        "return [-1, -1]",
      ],
      code: `def three_equal_parts(arr):
    n = len(arr)
    for i in range(n - 2):
        for j in range(i + 2, n):
            a = int(''.join(map(str, arr[:i + 1])), 2)
            b = int(''.join(map(str, arr[i + 1:j])), 2)
            c = int(''.join(map(str, arr[j:])), 2)
            if a == b == c:
                return [i, j]
    return [-1, -1]`,
      steps: [
        {
          title: "Enumerate both cuts",
          body:
            "`i` ends the first part, `j` starts the third - so the middle is `arr[i+1:j]`. All three parts must be non-empty, which forces `i <= n - 3` and `j >= i + 2`.\n\nFor each pair we read the three slices as binary numbers and compare them. Start with `i = 0`, `j = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active", 1: "compare", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              caption: "part 1 · part 2 · part 3",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "2" }] },
          ],
        },
        {
          title: "i = 0, j = 2: read the parts",
          body:
            "Part 1 is `arr[0:1] = [1]` → 1. Part 2 is `arr[1:2] = [0]` → 0. Part 3 is `arr[2:5] = [1, 0, 1]` → 4 + 1 = 5.\n\nThree values computed - now they can be compared.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active", 1: "compare", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "parts as binary",
              entries: [
                { key: "part 1 = arr[0:1]", value: "[1] → 1", state: "active" },
                { key: "part 2 = arr[1:2]", value: "[0] → 0" },
                { key: "part 3 = arr[2:5]", value: "[1,0,1] → 5" },
              ],
            },
          ],
        },
        {
          title: "1 ≠ 0 → advance j",
          body:
            "`a = 1`, `b = 0`, `c = 5` - not all equal, so this split fails. The inner loop moves `j` to 3 and keeps `i = 0`.\n\nThe next candidate is `(i, j) = (0, 3)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "visited", 4: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "1 == 0 == 5", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "i = 0, j = 3: read again",
          body:
            "Part 1 `[1]` → 1. Part 2 `arr[1:3] = [0, 1]` → 1. Part 3 `arr[3:5] = [0, 1]` → 1.\n\nAll three parts are the value 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "visited", 4: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "parts as binary",
              entries: [
                { key: "part 1 = arr[0:1]", value: "[1] → 1" },
                { key: "part 2 = arr[1:3]", value: "[0,1] → 1", state: "found" },
                { key: "part 3 = arr[3:5]", value: "[0,1] → 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 == 1 == 1 → take the branch",
          body:
            "The three values match, so the `if` fires and we are done searching - this is the first split that works.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "1 == 1 == 1", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return [i, j] = [0, 3]",
          body:
            "The answer is the pair of cut indexes. Leading zeros do not change a binary value, which is why `[0, 1]` and `[1]` both count as 1.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is only the easy approach",
            text: "There are ~n²/2 cut pairs and each comparison rebuilds three strings, so it is O(n³) work - hopeless for n = 30,000.",
          },
          visual: [
            {
              kind: "hash",
              label: "the three parts",
              entries: [
                { key: "part 1", value: "1", state: "found" },
                { key: "part 2", value: "1", state: "found" },
                { key: "part 3", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[0, 3]", sub: "i = 0, j = 3" },
          ],
        },
      ],
    },
    {
      id: "count-ones-walk",
      name: "Count ones + walk",
      tagline: "Each part must hold the same ones - find where each part starts, then walk all three in lockstep.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(arr)",
        "if total % 3 != 0: return [-1, -1]",
        "if total == 0: return [0, n-1]",
        "k = total // 3",
        "starts = first index of each block of k ones",
        "p, q, r = starts",
        "while r < n:",
        "    if arr[p] != arr[q] or arr[q] != arr[r]: return [-1, -1]",
        "    p, q, r = p+1, q+1, r+1",
        "return [p-1, q]",
      ],
      code: `def three_equal_parts(arr):
    total = sum(arr)
    if total % 3 != 0:
        return [-1, -1]
    if total == 0:
        return [0, len(arr) - 1]
    k = total // 3
    starts, seen = [], 0
    for i, bit in enumerate(arr):
        if bit == 1:
            if seen % k == 0:
                starts.append(i)
            seen += 1
    p, q, r = starts
    while r < len(arr):
        if arr[p] != arr[q] or arr[q] != arr[r]:
            return [-1, -1]
        p, q, r = p + 1, q + 1, r + 1
    return [p - 1, q]`,
      steps: [
        {
          title: "total ones = 3 → divisible by 3",
          body:
            "Two equal binary values have equal ones-counts, so the three parts must split the ones exactly in three. Count first: `1 + 0 + 1 + 0 + 1 = 3`.\n\n`3 % 3 == 0`, so a split is at least possible. (If it were not divisible, we could return `[-1, -1]` immediately.)",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active", 2: "active", 4: "active" },
              caption: "count the 1s",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "total % 3", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Each part gets k = 3 // 3 = 1 one",
          body:
            "`k = total // 3 = 1`: every part must contain exactly one `'1'`.\n\nThat also fixes where the parts can start - a part starts at the first `'1'` it owns.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active", 2: "active", 4: "active" },
            },
            { kind: "calc", label: "ones per part", left: "3", op: "//", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "k", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Record the first index of each block",
          body:
            "Scan left to right counting ones. Every time the count is a multiple of `k` (the 1st, then 2nd, then 3rd one), that index starts a new part.\n\nHere the ones sit at indexes 0, 2 and 4, so `p, q, r = 0, 2, 4`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "p (part 1)", value: "0", state: "new" },
                { key: "q (part 2)", value: "2", state: "new" },
                { key: "r (part 3)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare arr[p], arr[q], arr[r]",
          body:
            "The three parts must be identical bit patterns, so walk them together. At the current positions: `arr[0] = 1`, `arr[2] = 1`, `arr[4] = 1`.\n\nCompute the three values first - they all match.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "compare", 2: "compare", 4: "compare" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 2, tone: "mint" },
                { name: "r", index: 4, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[p]", value: "1" },
                { name: "arr[q]", value: "1" },
                { name: "arr[r]", value: "1" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Equal → advance all three",
          body:
            "No mismatch, so `p, q, r` each move one step right: `p = 1`, `q = 3`, `r = 5`.\n\nNow `r == n`, so the third part has run out exactly at the end of the array - the loop stops.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 2: "visited", 4: "visited" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 3, tone: "mint" },
              ],
              caption: "r = 5 = n: past the end",
            },
            { kind: "vars", items: [{ name: "p", value: "1" }, { name: "q", value: "3" }, { name: "r", value: "5" }] },
          ],
        },
        {
          title: "Return [p-1, q] = [0, 3]",
          body:
            "`p` and `q` ran one step past their parts, so part 1 ends at `p - 1 = 0` and part 3 starts at `q = 3`.\n\nReturn `[0, 3]` - the same split the brute force found, in a single linear scan.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 3]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "count-ones-thirds",
      name: "Count ones + fixed suffix",
      tagline: "The third part is pinned to the end - its bit pattern must be the tail of part 1 and part 2.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ones = sum(arr)",
        "if ones % 3 != 0: return [-1, -1]",
        "if ones == 0: return [0, n-1]",
        "k = ones // 3",
        "starts = first index of each block of k ones",
        "first, second, third = starts",
        "L = n - third",
        "if arr[first:first+L] != arr[third:]: return [-1, -1]",
        "if arr[second:second+L] != arr[third:]: return [-1, -1]",
        "return [first + L - 1, second + L]",
      ],
      code: `def three_equal_parts(arr):
    ones = sum(arr)
    if ones % 3 != 0:
        return [-1, -1]
    if ones == 0:
        return [0, len(arr) - 1]
    k = ones // 3
    starts, seen = [], 0
    for i, bit in enumerate(arr):
        if bit == 1:
            if seen % k == 0:
                starts.append(i)
            seen += 1
    first, second, third = starts
    L = len(arr) - third
    if arr[first:first + L] != arr[third:]:
        return [-1, -1]
    if arr[second:second + L] != arr[third:]:
        return [-1, -1]
    return [first + L - 1, second + L]`,
      steps: [
        {
          title: "ones = 3 → k = 1",
          body:
            "Same first check: two equal binary values have equal ones-counts, so `3 % 3 == 0` and each part holds `k = 1` one.\n\n(The all-zero array is special: then any split works, so return `[0, n-1]` - not our case here.)",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active", 2: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "3" },
                { name: "k", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Find where each block starts",
          body:
            "The first one of each block of `k` ones begins a part: indexes 0, 2 and 4.\n\nSo `first = 0`, `second = 2`, `third = 4`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "0" },
                { name: "second", value: "2" },
                { name: "third", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Third part length: L = 5 − 4 = 1",
          body:
            "The third part is pinned at the end: `arr[third:] = arr[4:] = [1]`. Its length `L = n - third = 5 - 4 = 1`.\n\nEvery part must end with exactly this `L`-bit pattern - so we only have to compare 1 bit per part.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              window: { from: 4, to: 4 },
              states: { 4: "active" },
              pointers: [{ name: "third", index: 4, tone: "mint" }],
              caption: "the pinned third part",
            },
            { kind: "calc", label: "L = n - third", left: "5", op: "−", right: "4", result: "1" },
          ],
        },
        {
          title: "Does part 1 end with [1]?",
          body:
            "Part 1 is `arr[first : first + L] = arr[0:1] = [1]`, and the third part is `arr[4:] = [1]`.\n\n`[1] == [1]` - match. If these differed, no split could work and we would return `[-1, -1]`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "compare", 4: "compare" },
              connectors: [{ from: 0, to: 4, label: "must match", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[0:1]", value: "[1]" },
                { name: "arr[4:]", value: "[1]" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Does part 2 end with [1]?",
          body:
            "Part 2 is `arr[second : second + L] = arr[2:3] = [1]`, again compared with `arr[4:] = [1]`.\n\nMatch again - all three parts are the same value.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 2: "compare", 4: "compare" },
              connectors: [{ from: 2, to: 4, label: "must match", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[2:3]", value: "[1]" },
                { name: "arr[4:]", value: "[1]" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [first+L-1, second+L] = [0, 3]",
          body:
            "Part 1 must contain its `L` significant bits, so it ends at `first + L - 1 = 0`. Part 3 starts at `second + L = 3`.\n\nBoth window checks passed, so `[0, 3]` is valid. Only two slices were compared - O(n) time, O(1) extra space.",
          pseudoLine: 10,
          codeLine: 20,
          note: {
            kind: "tip",
            title: "Why L is enough",
            text: "All parts have k ones, so a part equals the third part exactly when its last L bits match arr[third:]. Length plus ones-count pins the start of each part.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 1, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 3]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

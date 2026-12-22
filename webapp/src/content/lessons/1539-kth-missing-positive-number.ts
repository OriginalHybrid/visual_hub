import type { Lesson } from "../../lib/types";

const presentEntries = [
  { key: "2", value: "in" },
  { key: "3", value: "in" },
  { key: "4", value: "in" },
  { key: "7", value: "in" },
  { key: "11", value: "in" },
] as const;

export const kthMissingPositiveNumber: Lesson = {
  question: 1539,
  statement:
    "Given a strictly increasing array `arr` of positive integers and an integer `k`, return the `k`-th positive integer that is missing from `arr`.",
  example: {
    input: "arr = [2, 3, 4, 7, 11], k = 5",
    output: "9",
    explanation: "The missing positive integers are 1, 5, 6, 8, 9, 10, ... - the 5th one is 9.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "set-scan",
      name: "Set + counter",
      tagline: "Store arr in a set, then count upward until k missing numbers have passed.",
      time: "O(n + k)",
      space: "O(n)",
      pseudocode: [
        "present = set(arr)",
        "num = 1",
        "while True:",
        "    if num not in present:",
        "        k -= 1",
        "        if k == 0: return num",
        "    num += 1",
      ],
      code: `def find_kth_positive(arr, k):
    present = set(arr)
    num = 1
    while True:
        if num not in present:
            k -= 1
            if k == 0:
                return num
        num += 1`,
      steps: [
        {
          title: "Build the set",
          body:
            "Put every number of `arr` into a set, so a membership test costs O(1) instead of a scan. Then start counting positive integers from `num = 1`.\n\n`k = 5` still holds how many missing numbers we must pass before the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [2, 3, 4, 7, 11] },
            { kind: "hash", label: "present", entries: [...presentEntries] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "num", value: "1" },
              ],
            },
          ],
        },
        {
          title: "num = 1: not in the set",
          body:
            "Check 1, the smallest positive integer. No cell of `arr` holds 1, so it is a missing number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "hash",
              label: "present",
              entries: presentEntries.map((e) => ({ ...e, state: "muted" as const })),
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "lookup", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Missing → k = 5 − 1 = 4",
          body:
            "One missing number consumed, so decrement: `k` drops from 5 to 4. Four more missing numbers to go.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "present",
              entries: presentEntries.map((e) => ({ ...e, state: "muted" as const })),
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "one missing number consumed",
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "2, 3, 4 are present → skip",
          body:
            "The next candidates are 2, 3 and 4 - all in the set. None of them is missing, so `k` stays 4 and `num` advances to 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted", 4: "muted" },
            },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "2", value: "in", state: "found" },
                { key: "3", value: "in", state: "found" },
                { key: "4", value: "in", state: "found" },
                { key: "7", value: "in", state: "muted" },
                { key: "11", value: "in", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "num", value: "5" },
              ],
            },
          ],
        },
        {
          title: "num = 5: missing → k = 3",
          body:
            "5 is absent from `arr` - another missing number: `k = 4 − 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted", 4: "muted" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdictText: "5 is missing" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "5" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "num = 6: missing → k = 2",
          body: "6 is also absent: `k = 3 − 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "6 is missing" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "6" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "num = 7: present → skip",
          body:
            "7 is in the set, so it is not missing. `k` stays 2 and `num` moves on to 8.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "muted" },
            },
            { kind: "hash", label: "present", entries: [{ key: "7", value: "in", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "num", value: "7" },
              ],
            },
          ],
        },
        {
          title: "num = 8: missing → k = 1",
          body: "8 is absent: `k = 2 − 1 = 1`. Only one missing number left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "8 is missing" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "8" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "num = 9: missing → k = 0",
          body:
            "9 is absent too: `k = 1 − 1 = 0`. The counter hits zero - the next line returns immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "k reached 0",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "9" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 9",
          body:
            "`k == 0`, so return `num = 9`: the 5th missing positive integer.\n\nWe walked 1, 2, ... up to 9 - the work grows with `k`, not with the length of the array.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "With k = 10⁹ the loop runs a billion times. The sorted order of arr is never used.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "9", sub: "the 5th missing positive integer" },
          ],
        },
      ],
    },
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Walk the sorted array once; every number at or below the candidate pushes the candidate right.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for num in arr:",
        "    if num <= k:",
        "        k += 1",
        "    else:",
        "        break",
        "return k",
      ],
      code: `def find_kth_positive(arr, k):
    for num in arr:
        if num <= k:
            k += 1
        else:
            break
    return k`,
      steps: [
        {
          title: "k = 5 is the candidate answer",
          body:
            "Pretend the answer is `k = 5` and walk the array in order. Every number that is ≤ the candidate occupies one of the slots the candidate would use, so the candidate must move one to the right.\n\nSorted order makes this decision final: once a number is too big, everything after it is too.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "vars", items: [{ name: "k", value: "5" }] },
          ],
        },
        {
          title: "2 ≤ 5 → True",
          body: "Test the first number against the candidate: is `2` at or below `5`?",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "calc", left: "2", op: "<=", right: "5", result: "True", verdict: "match", verdictText: "2 fits at or below 5" },
          ],
        },
        {
          title: "k = 5 + 1 = 6",
          body: "2 is present and ≤ the candidate, so it takes one slot: the k-th missing number shifts right by one.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "k", value: "6" }] },
          ],
        },
        {
          title: "3 ≤ 6 → True",
          body: "Next number 3, new candidate 6: `3 ≤ 6`, so it also takes a slot.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", left: "3", op: "<=", right: "6", result: "True", verdict: "match", verdictText: "3 fits at or below 6" },
          ],
        },
        {
          title: "k = 6 + 1 = 7",
          body: "Increment again: `k = 7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "k", value: "7" }] },
          ],
        },
        {
          title: "4 ≤ 7 → True",
          body: "`4 ≤ 7` - another occupied slot.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "calc", left: "4", op: "<=", right: "7", result: "True", verdict: "match", verdictText: "4 fits at or below 7" },
          ],
        },
        {
          title: "k = 7 + 1 = 8",
          body: "`k = 8`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", left: "7", op: "+", right: "1", result: "8" },
            { kind: "vars", items: [{ name: "k", value: "8" }] },
          ],
        },
        {
          title: "7 ≤ 8 → True",
          body: "`7 ≤ 8`, so 7 also sits before the candidate.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", left: "7", op: "<=", right: "8", result: "True", verdict: "match", verdictText: "7 fits at or below 8" },
          ],
        },
        {
          title: "k = 8 + 1 = 9",
          body: "`k = 9` after four occupied slots.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "calc", left: "8", op: "+", right: "1", result: "9" },
            { kind: "vars", items: [{ name: "k", value: "9" }] },
          ],
        },
        {
          title: "11 ≤ 9 → False",
          body: "11 is bigger than the candidate 9 - it lies beyond the answer, so it must not push it further.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "calc", left: "11", op: "<=", right: "9", result: "False", verdict: "too-big", verdictText: "11 is past the candidate" },
          ],
        },
        {
          title: "break",
          body: "The test failed, so leave the loop. The array is sorted - every later number is even bigger and would fail too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "vars", items: [{ name: "k", value: "9" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "Return the candidate: 9. The first nine positive integers hold exactly four of arr's numbers (2, 3, 4, 7), so 9 is the 5th missing one.\n\nOne pass, no extra memory.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out" },
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on the missing count",
      tagline: "At index i, arr[i] − (i + 1) numbers are missing before arr[i]. Find the first index where that count reaches k.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, len(arr) - 1",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    missing = arr[mid] - (mid + 1)",
        "    if missing < k:",
        "        left = mid + 1",
        "    else:",
        "        right = mid - 1",
        "return left + k",
      ],
      code: `def find_kth_positive(arr, k):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        missing = arr[mid] - (mid + 1)
        if missing < k:
            left = mid + 1
        else:
            right = mid - 1
    return left + k`,
      steps: [
        {
          title: "Start with the whole array",
          body:
            "Among 1..arr[i] there are arr[i] numbers and exactly i + 1 of them appear in arr (indexes 0..i). So `missing = arr[i] - (i + 1)` counts missing positives up to arr[i].\n\nThis count only grows with i - perfect for binary search. Start with the full range.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "4" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "Probe the middle index: `mid = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "missing at mid: 4 − 3 = 1",
          body: "At index 2 the value is 4, and 3 numbers of arr sit at or before it. So only `4 − 3 = 1` positive number is missing up to 4 - namely 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "missing", value: "1" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "1 < 5 → search the right half",
          body:
            "Only one missing number up to index 2, but we want the 5th - the answer must lie further right. Move `left` past `mid`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "not enough missing yet" },
            { kind: "vars", items: [{ name: "left", value: "3" }] },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body: "New middle of the remaining range: `(3 + 4) // 2 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "out", 3: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "7", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "missing at mid: 7 − 4 = 3",
          body: "At index 3 the value is 7 and 4 numbers sit at or before it: `7 − 4 = 3` missing positives up to 7 (1, 5 and 6).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "mid", index: 3 }],
            },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3" },
          ],
        },
        {
          title: "3 < 5 → search the right half",
          body: "Still short of 5, so discard indexes 0..3: `left = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "still not enough" },
            { kind: "vars", items: [{ name: "left", value: "4" }] },
          ],
        },
        {
          title: "mid = (4 + 4) // 2 = 4",
          body: "One index left: `mid = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "out", 3: "out", 4: "compare" },
              pointers: [
                { name: "left", index: 4 },
                { name: "mid", index: 4 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "8", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "missing at mid: 11 − 5 = 6",
          body: "6 positive numbers are missing up to 11 (1, 5, 6, 8, 9, 10) - now we are past the 5th.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "mid", index: 4 }],
            },
            { kind: "calc", left: "11", op: "−", right: "5", result: "6" },
          ],
        },
        {
          title: "6 < 5 is False → right = 3",
          body:
            "The answer is not after index 4 - it is at or before it. Set `right = 3`.\n\nNow `left = 4 > right = 3`, so the loop ends. `left` is exactly the number of array entries with fewer than k missing numbers before them.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 7, 11],
              states: { 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: "<", right: "5", result: "False", verdict: "too-big", verdictText: "the answer is at or before 11" },
            { kind: "vars", items: [{ name: "right", value: "3" }] },
          ],
        },
        {
          title: "Return left + k = 9",
          body:
            "The first `left = 4` numbers of arr occupy 4 slots, so the k-th missing number sits at position `k + left = 5 + 4 = 9`.\n\nO(log n) probes instead of walking the array or counting to k.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Sanity check",
            text: "arr = [1, 2, 3, 4], k = 2: no entry has a missing count < 2 except all of them (each count is 0), so left = 4 and the answer is 2 + 4 = 6.",
          },
          visual: [
            { kind: "calc", left: "4", op: "+", right: "5", result: "9", verdict: "match", verdictText: "the k-th missing number" },
            { kind: "answer", label: "return", value: "9", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const arithmeticSubarrays: Lesson = {
  question: 1630,
  statement:
    "A sequence is arithmetic when the difference between every two consecutive elements is the same. For each query `[l[i], r[i]]`, return `true` if the subarray `nums[l[i]..r[i]]` can be rearranged into an arithmetic sequence, and `false` otherwise.",
  example: {
    input: "nums = [4,6,5,9,3,7], l = [0,0,2], r = [2,3,5]",
    output: "[true,false,true]",
    explanation:
      "[4,6,5] sorts to [4,5,6] (gap 1), [4,6,5,9] cannot be rearranged, and [5,9,3,7] sorts to [3,5,7,9] (gap 2).",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "sort-each-slice",
      name: "Sort each slice",
      tagline: "Copy the queried slice, sort it, and check that every neighbouring gap is equal.",
      time: "O(q · n log n)",
      space: "O(n)",
      pseudocode: [
        "answer = []",
        "for each query (left, right):",
        "    sub = sorted(nums[left..right])",
        "    ok = True",
        "    for i from 2 to len(sub) - 1:",
        "        if sub[i] - sub[i-1] != sub[1] - sub[0]:",
        "            ok = False",
        "            break",
        "    answer.append(ok)",
        "return answer",
      ],
      code: `def check_arithmetic_subarrays(nums, l, r):
    answer = []
    for left, right in zip(l, r):
        sub = sorted(nums[left:right + 1])
        ok = True
        for i in range(2, len(sub)):
            if sub[i] - sub[i - 1] != sub[1] - sub[0]:
                ok = False
                break
        answer.append(ok)
    return answer`,
      steps: [
        {
          title: "Query 0: slice nums[0..2]",
          body:
            "Each query is one slice: `nums[left:right + 1]`. For query 0, `left = 0` and `right = 2`, so the window covers `[4, 6, 5]`.\n\nThe slice is copied first - `nums` itself is never modified, because the next query may need the original order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              caption: "the window is the queried slice",
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "0 of 3" },
                { name: "left", value: "0" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Sort the slice",
          body:
            "`sorted` returns `[4, 5, 6]`.\n\nSorting is the whole idea: an arithmetic sequence can appear in any order, but once sorted its neighbours must have equal gaps. So sorting turns “can it be rearranged?” into a single left-to-right scan.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sub (sorted)",
              values: [4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 0, to: 2 },
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "the original slice is untouched",
            },
          ],
        },
        {
          title: "Gaps: 5 − 4 = 1, then 6 − 5 = 1",
          body:
            "The first gap sets the target: `sub[1] - sub[0] = 5 - 4 = 1`. Every later gap is compared against it.\n\nAt `i = 2`: `6 - 5 = 1`, equal - so the loop ends and `ok` is still `True`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sub (sorted)",
              values: [4, 5, 6],
              states: { 0: "found", 1: "compare", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "1", tone: "mint" },
                { from: 1, to: 2, label: "1", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "6 − 5",
              op: "=",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "equals the first gap 5 − 4 = 1",
            },
            { kind: "vars", items: [{ name: "ok", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Query 1: slice nums[0..3]",
          body:
            "Query 0 was appended as `True`. The next pair is `left = 0`, `right = 3`, so the slice grows by one element: `[4, 6, 5, 9]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "1 of 3" },
                { name: "answer", value: "[True]" },
              ],
            },
          ],
        },
        {
          title: "Sort: [4, 5, 6, 9]",
          body:
            "Sorted, the slice is `[4, 5, 6, 9]`. The first gap is again `5 - 4 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sub (sorted)",
              values: [4, 5, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 0, to: 3 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
          ],
        },
        {
          title: "9 − 6 = 3 breaks the pattern",
          body:
            "At `i = 2` the gap `6 - 5 = 1` matched. At `i = 3`: `9 - 6 = 3`, but the first gap is 1. Since `3 != 1`, `ok` becomes `False` and the loop breaks immediately.\n\nOne bad gap is enough - nothing later can repair it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sub (sorted)",
              values: [4, 5, 6, 9],
              states: { 0: "muted", 1: "compare", 2: "visited", 3: "active" },
              connectors: [
                { from: 1, to: 2, label: "1", tone: "mint" },
                { from: 2, to: 3, label: "3", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              left: "9 − 6",
              op: "=",
              right: "3",
              result: "3",
              verdict: "too-big",
              verdictText: "3 ≠ the first gap 1 → not arithmetic",
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "found" }] },
          ],
        },
        {
          title: "Query 2: slice nums[2..5]",
          body:
            "`answer` now holds `[True, False]`. The last query is `left = 2`, `right = 5`, giving `[5, 9, 3, 7]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 2, to: 5 },
              states: { 2: "active", 3: "active", 4: "active", 5: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "2 of 3" },
                { name: "answer", value: "[True, False]" },
              ],
            },
          ],
        },
        {
          title: "Sort: [3, 5, 7, 9]",
          body: "Sorted: `[3, 5, 7, 9]`. The first gap is `5 - 3 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sub (sorted)",
              values: [3, 5, 7, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 2, to: 5 },
              states: { 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
          ],
        },
        {
          title: "All gaps equal 2 → True",
          body:
            "`7 - 5 = 2` and `9 - 7 = 2`, both equal to the first gap. The loop finishes without breaking, so `ok` stays `True`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sub (sorted)",
              values: [3, 5, 7, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1, label: "2", tone: "mint" },
                { from: 1, to: 2, label: "2", tone: "mint" },
                { from: 2, to: 3, label: "2", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "9 − 7",
              op: "=",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "equals the first gap 5 − 3 = 2",
            },
            { kind: "vars", items: [{ name: "ok", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return [true, false, true]",
          body:
            "Each query was answered independently: `[4,6,5]` → true, `[4,6,5,9]` → false, `[5,9,3,7]` → true.\n\nCost: every query sorts at most `n` values, so `O(q · n log n)` time in the worst case.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[true, false, true]",
              sub: "one sort per query · O(q · n log n)",
            },
          ],
        },
      ],
    },
    {
      id: "min-max-set",
      name: "Min/max + set",
      tagline: "The smallest and largest values fix the common difference - then just check every expected term is present.",
      time: "O(q · n)",
      space: "O(n)",
      pseudocode: [
        "is_arith(sub):",
        "    lo, hi, seen = min(sub), max(sub), set(sub)",
        "    if lo == hi: return True",
        "    d, rem = divmod(hi - lo, len(sub) - 1)",
        "    if rem != 0: return False",
        "    for k in 0..len(sub)-1:",
        "        if lo + k*d not in seen: return False",
        "    return True",
        "answer = [is_arith(query slice) for each query]",
        "return answer",
      ],
      code: `def check_arithmetic_subarrays(nums, l, r):
    def is_arith(sub):
        lo, hi, seen = min(sub), max(sub), set(sub)
        if lo == hi:
            return True
        d, rem = divmod(hi - lo, len(sub) - 1)
        if rem != 0:
            return False
        return all(lo + k * d in seen for k in range(len(sub)))
    return [is_arith(nums[left:right + 1]) for left, right in zip(l, r)]`,
      steps: [
        {
          title: "Query 0: lo, hi and a set",
          body:
            "Instead of sorting, read three facts from `[4, 6, 5]`: the smallest value `lo = 4`, the largest `hi = 6`, and a set `seen = {4, 5, 6}` for constant-time membership tests.\n\nIf the slice is arithmetic, `lo` and `hi` must be its first and last terms - whatever the order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "present", state: "new" },
                { key: "5", value: "present", state: "new" },
                { key: "6", value: "present", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "6" },
              ],
            },
          ],
        },
        {
          title: "The common difference: divmod(2, 2)",
          body:
            "Going from `lo` to `hi` takes `len - 1` equal jumps, so `d = (hi - lo) / (len - 1)`. Here `divmod(6 - 4, 3 - 1) = divmod(2, 2) = (1, 0)`.\n\nA remainder of 0 means the difference is a whole number: `d = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "divmod(hi − lo, len − 1)",
              left: "6 − 4",
              op: "÷",
              right: "3 − 1",
              result: "1 rem 0",
              verdict: "match",
              verdictText: "remainder 0 → d = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "rem", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Every term 4, 5, 6 is in seen",
          body:
            "The expected terms are `lo + k*d` for `k = 0..2`: 4, 5 and 6. Each one is looked up in `seen` - all three are present, so the slice is arithmetic: `True`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "present", state: "found" },
                { key: "5", value: "present", state: "found" },
                { key: "6", value: "present", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "expected (lo + k·d)",
              values: [4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Query 1: [4, 6, 5, 9]",
          body:
            "Next slice: `lo = 4`, `hi = 9`, `seen = {4, 5, 6, 9}`. Now `hi - lo = 5` has to be split across `4 - 1 = 3` jumps.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "present" },
                { key: "5", value: "present" },
                { key: "6", value: "present" },
                { key: "9", value: "present", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "9" },
              ],
            },
          ],
        },
        {
          title: "divmod(5, 3) = (1, 2)",
          body:
            "`divmod(9 - 4, 4 - 1) = divmod(5, 3) = (1, 2)`. The remainder is 2, not 0 - 5 does not divide evenly by 3.\n\nSo no whole-number common difference can exist, no matter how the values are ordered.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "divmod(hi − lo, len − 1)",
              left: "9 − 4",
              op: "÷",
              right: "4 − 1",
              result: "1 rem 2",
              verdict: "too-big",
              verdictText: "remainder 2 ≠ 0 → no integer difference",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "rem", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Remainder ≠ 0 → return False",
          body:
            "The `rem != 0` check fires immediately: this query is answered `False` without inspecting a single value.\n\nThat is the shortcut the sorted scan cannot take - the two extrema reject the slice in one division.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "4", value: "present", state: "muted" },
                { key: "5", value: "present", state: "muted" },
                { key: "6", value: "present", state: "muted" },
                { key: "9", value: "present", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "False", state: "found" }] },
          ],
        },
        {
          title: "Query 2: [5, 9, 3, 7]",
          body:
            "Last slice: `lo = 3`, `hi = 9`, `seen = {3, 5, 7, 9}`. The spread is `9 - 3 = 6` over `4 - 1 = 3` jumps.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 5, 9, 3, 7],
              window: { from: 2, to: 5 },
              states: { 2: "active", 3: "active", 4: "active", 5: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "present", state: "new" },
                { key: "5", value: "present", state: "new" },
                { key: "7", value: "present", state: "new" },
                { key: "9", value: "present", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "9" },
              ],
            },
          ],
        },
        {
          title: "divmod(6, 3) = (2, 0)",
          body:
            "`divmod(9 - 3, 4 - 1) = divmod(6, 3) = (2, 0)`. Remainder 0 gives `d = 2`, so the candidate sequence is 3, 5, 7, 9.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "divmod(hi − lo, len − 1)",
              left: "9 − 3",
              op: "÷",
              right: "4 − 1",
              result: "2 rem 0",
              verdict: "match",
              verdictText: "remainder 0 → d = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "rem", value: "0" },
              ],
            },
          ],
        },
        {
          title: "3, 5, 7, 9 all in seen → True",
          body:
            "Check `lo + k*d` for `k = 0..3`: 3, 5, 7 and 9. All four are in the set, so this slice is arithmetic: `True`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "present", state: "found" },
                { key: "5", value: "present", state: "found" },
                { key: "7", value: "present", state: "found" },
                { key: "9", value: "present", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "expected (lo + k·d)",
              values: [3, 5, 7, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return [true, false, true]",
          body:
            "Same answers as sorting, but each query costs `O(k)` expected time instead of `O(k log k)`: build the set, do one `divmod`, then `k` lookups.\n\nTotal: `O(q · n)` expected time and `O(n)` extra space.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[true, false, true]",
              sub: "O(q · n) expected · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};

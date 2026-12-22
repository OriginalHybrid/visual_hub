import type { Lesson } from "../../lib/types";

export const intersectionOfThreeSortedArrays: Lesson = {
  question: 1213,
  statement:
    "Given three integer arrays `arr1`, `arr2` and `arr3`, each sorted in non-decreasing order, return the values that appear in all three. The result is sorted and contains each common value once - since the inputs are sorted, walking them in order preserves that.",
  example: {
    input: "arr1 = [1,2,3,4,5], arr2 = [1,2,5,7,9], arr3 = [1,3,4,5,8]",
    output: "[1,5]",
    explanation: "1 and 5 appear in every array. 2 is missing from arr3; 3 and 4 are missing from arr2.",
  },
  tags: ["Array", "Two Pointers", "Hash Table"],
  approaches: [
    {
      id: "brute-membership",
      name: "Brute force membership",
      tagline: "For every value of arr1, rescan arr2 and arr3 with `in`. Simple - and quadratic exactly where it hurts.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for x in arr1:",
        "    if x in arr2 and x in arr3:",
        "        result.append(x)",
        "return result",
      ],
      code: `def arrays_intersection(arr1, arr2, arr3):
    result = []
    for x in arr1:
        if x in arr2 and x in arr3:
            result.append(x)
    return result`,
      steps: [
        {
          title: "Visit every value of arr1",
          body:
            "The outer loop takes each `x` from arr1, in order. For each one, `x in arr2` and `x in arr3` scan those lists from the start - that repeated scanning is the entire cost.\n\nNo pointers to maintain and no assumptions about order: this would work even if the arrays were unsorted.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "array", label: "arr2", values: [1, 2, 5, 7, 9] },
            { kind: "array", label: "arr3", values: [1, 3, 4, 5, 8] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = 1: arr2 scan hits at 0",
          body:
            "Python scans arr2 from index 0: the very first element is 1, so this membership test passes immediately.\n\nThe scan stops at the first match - `in` never looks at the rest of the list.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "array", label: "arr2", values: [1, 2, 5, 7, 9], states: { 0: "found" } },
            { kind: "array", label: "arr3", values: [1, 3, 4, 5, 8] },
            {
              kind: "vars",
              items: [
                { name: "1 in arr2", value: "True (index 0)", state: "found" },
                { name: "1 in arr3", value: "not checked yet" },
              ],
            },
          ],
        },
        {
          title: "x = 1: arr3 hits too → append",
          body:
            "1 is also the first element of arr3, so both tests are true and `result` grows to `[1]`.\n\nBoth arrays stay highlighted at their matching index.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "array", label: "arr2", values: [1, 2, 5, 7, 9], states: { 0: "found" } },
            { kind: "array", label: "arr3", values: [1, 3, 4, 5, 8], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "1 in arr3", value: "True (index 0)", state: "found" },
                { name: "result", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 2: arr2 yes, arr3 no",
          body:
            "2 sits at index 1 of arr2. arr3 contains no 2 at all - the scan compares against 1, 3, 4, 5 and 8 and fails every time.\n\nSince the two tests are joined by `and`, the value is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "array", label: "arr2", values: [1, 2, 5, 7, 9], states: { 1: "found" } },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "2 in arr2", value: "True (index 1)", state: "found" },
                { name: "2 in arr3", value: "False", state: "muted" },
                { name: "result", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "x = 3: arr2 fails first → skip",
          body:
            "3 is not in arr2, so the condition is false before arr3 is even consulted - `and` short-circuits. arr3 does contain 3, but it never gets the chance to prove it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "array", label: "arr3", values: [1, 3, 4, 5, 8] },
            {
              kind: "vars",
              items: [
                { name: "3 in arr2", value: "False", state: "muted" },
                { name: "3 in arr3", value: "not checked" },
              ],
            },
          ],
        },
        {
          title: "x = 4: same story",
          body:
            "4 is missing from arr2 as well (it only lives in arr3), so it is skipped for the same reason.\n\nEach `x` rescans both arrays from index 0 - nothing learned earlier is reused.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "array", label: "arr3", values: [1, 3, 4, 5, 8] },
            {
              kind: "vars",
              items: [
                { name: "4 in arr2", value: "False", state: "muted" },
                { name: "result", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "x = 5: both hit → append",
          body:
            "5 is at index 2 of arr2 and index 3 of arr3, so the last value joins the result: `[1, 5]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 4: "found" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "array", label: "arr2", values: [1, 2, 5, 7, 9], states: { 2: "found" } },
            { kind: "array", label: "arr3", values: [1, 3, 4, 5, 8], states: { 3: "found" } },
            {
              kind: "vars",
              items: [
                { name: "5 in arr2", value: "True (index 2)", state: "found" },
                { name: "5 in arr3", value: "True (index 3)", state: "found" },
                { name: "result", value: "[1, 5]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 5]",
          body:
            "Five values × two full scans each. With arrays of length n that is O(n²) comparisons in the worst case - correct, but it throws away the fact that all three arrays are sorted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "[1, 5]", sub: "O(n²) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "sets",
      name: "Sets + filter",
      tagline: "Turn arr2 and arr3 into sets, then keep the arr1 values that are in both. Every lookup becomes O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "s2 = set(arr2)",
        "s3 = set(arr3)",
        "return [x for x in arr1 if x in s2 and x in s3]",
      ],
      code: `def arrays_intersection(arr1, arr2, arr3):
    s2, s3 = set(arr2), set(arr3)
    return [x for x in arr1 if x in s2 and x in s3]`,
      steps: [
        {
          title: "Build s2 from arr2",
          body:
            "A set stores each value once and answers `x in s2` in O(1) on average. arr2 has five distinct values, so `s2 = {1, 2, 5, 7, 9}`.\n\nBuilding it costs a single pass over arr2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "s2",
              entries: [
                { key: "1", value: "✓", state: "new" },
                { key: "2", value: "✓", state: "new" },
                { key: "5", value: "✓", state: "new" },
                { key: "7", value: "✓", state: "new" },
                { key: "9", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Build s3 from arr3",
          body:
            "Same for arr3: `s3 = {1, 3, 4, 5, 8}`.\n\nNow membership in either array is a single hash probe instead of a scan.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "s3",
              entries: [
                { key: "1", value: "✓", state: "new" },
                { key: "3", value: "✓", state: "new" },
                { key: "4", value: "✓", state: "new" },
                { key: "5", value: "✓", state: "new" },
                { key: "8", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 1: in both sets → keep",
          body:
            "Filter arr1 in order. For `x = 1` both probes hit - `1 in s2` and `1 in s3` - so 1 goes to the result.\n\nKeeping arr1's order is what makes the output sorted.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "s2",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "muted" },
                { key: "7", value: "✓", state: "muted" },
                { key: "9", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "s3",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "✓", state: "muted" },
                { key: "4", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "muted" },
                { key: "8", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1]", state: "new" },
                { name: "probes", value: "2" },
              ],
            },
          ],
        },
        {
          title: "x = 2: s2 yes, s3 no → drop",
          body:
            "`2 in s2` is true, but `2` is absent from s3, so the pair of probes fails and 2 is dropped.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "s2",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "found" },
                { key: "5", value: "✓", state: "muted" },
                { key: "7", value: "✓", state: "muted" },
                { key: "9", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "s3",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "3", value: "✓", state: "muted" },
                { key: "4", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "muted" },
                { key: "8", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2 in s3", value: "False", state: "muted" },
                { name: "result", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "x = 3, x = 4: s2 misses → drop",
          body:
            "Neither 3 nor 4 is in s2 (both only exist in arr3), so the first probe already fails for each of them - two more values skipped.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 2: "active", 3: "muted" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "s2",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "muted" },
                { key: "7", value: "✓", state: "muted" },
                { key: "9", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "3 in s2", value: "False", state: "muted" },
                { name: "4 in s2", value: "False", state: "muted" },
                { name: "result", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "x = 5: both sets → keep",
          body:
            "5 is in s2 and in s3, so it is kept: `result = [1, 5]`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 4: "found" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "hash",
              label: "s2",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "found" },
                { key: "7", value: "✓", state: "muted" },
                { key: "9", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "s3",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "3", value: "✓", state: "muted" },
                { key: "4", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "found" },
                { key: "8", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "[1, 5]", state: "new" }],
            },
          ],
        },
        {
          title: "Return [1, 5]",
          body:
            "Two set builds plus one filter pass: O(n) time, O(n) space. The extra memory buys constant-time lookups.\n\nCan we keep the O(n) time but drop the extra space? Yes - the arrays are already sorted.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "answer", label: "return", value: "[1, 5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "three-pointers",
      name: "Three pointers",
      tagline: "One pointer per sorted array: always advance the pointers that sit on the smallest value.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "i = j = k = 0",
        "while i < len(arr1) and j < len(arr2) and k < len(arr3):",
        "    if arr1[i] == arr2[j] == arr3[k]:",
        "        result.append(arr1[i]); i += 1; j += 1; k += 1",
        "    else:",
        "        curr = max(arr1[i], arr2[j], arr3[k])",
        "        advance each pointer past every value < curr",
        "return result",
      ],
      code: `def arrays_intersection(arr1, arr2, arr3):
    result = []
    i = j = k = 0
    while i < len(arr1) and j < len(arr2) and k < len(arr3):
        if arr1[i] == arr2[j] == arr3[k]:
            result.append(arr1[i])
            i += 1
            j += 1
            k += 1
        else:
            curr = max(arr1[i], arr2[j], arr3[k])
            while i < len(arr1) and arr1[i] < curr:
                i += 1
            while j < len(arr2) and arr2[j] < curr:
                j += 1
            while k < len(arr3) and arr3[k] < curr:
                k += 1
    return result`,
      steps: [
        {
          title: "One pointer per array",
          body:
            "Because every array is sorted, a pointer never needs to move backwards. Keep `i`, `j`, `k` - one per array - and only ever push them right.\n\nThe loop runs while all three are still inside their arrays.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
                { name: "k", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Compare 1, 1, 1",
          body:
            "Read the three current values first: `arr1[i] = 1`, `arr2[j] = 1`, `arr3[k] = 1`.\n\nAll equal - this value exists in every array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "compare" },
              pointers: [{ name: "k", index: 0, tone: "muted" }],
            },
            {
              kind: "calc",
              label: "arr1[i] = arr2[j] = arr3[k]",
              left: "1",
              op: "=",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "all three agree",
            },
          ],
        },
        {
          title: "Append 1, advance all three",
          body:
            "1 is common, so `result = [1]` and every pointer steps to index 1 - the value was fully consumed from all three arrays.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "found" },
              pointers: [{ name: "k", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i = j = k", value: "1" },
                { name: "result", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare 2, 2, 3 - not equal",
          body:
            "Now the pointers show 2, 2 and 3. They disagree, and the 2s cannot be the answer: arr3's smallest remaining value is 3, so no later arr3 value can ever equal 2.\n\nTo decide which pointer(s) to advance, compare each value with the largest of the three.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "k", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "2, 2, 3" },
                { name: "equal?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "curr = max(2, 2, 3) = 3",
          body:
            "Compute the largest current value: `curr = 3`.\n\nAnything smaller than `curr` can be discarded - no other array can contain it any more, because the array holding `curr` is sorted and all of its remaining values are ≥ 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 1: "compare" },
              pointers: [{ name: "k", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [{ name: "curr", value: "max(2, 2, 3) = 3", state: "active" }],
            },
          ],
        },
        {
          title: "Skip past everything below 3",
          body:
            "arr1[i] = 2 < 3 → i moves to 2 (value 3). arr2[j] = 2 < 3 → j moves to 2 (value 5). arr3[k] = 3 is not below 3 → k stays.\n\nEach pointer only moves forward, so the total movement across the whole run is bounded by the array lengths.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "k", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "2" },
                { name: "k", value: "1 (stayed)" },
              ],
            },
          ],
        },
        {
          title: "Compare 3, 5, 3 - not equal",
          body:
            "The new triple is 3, 5, 3 - still not equal. The same reasoning applies: 3 cannot be common, because arr2's smallest remaining value is already 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 1: "compare" },
              pointers: [{ name: "k", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "3, 5, 3" },
                { name: "equal?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "curr = max(3, 5, 3) = 5",
          body:
            "The largest current value is 5, so every remaining value below 5 is dead.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 1: "compare" },
              pointers: [{ name: "k", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [{ name: "curr", value: "max(3, 5, 3) = 5", state: "active" }],
            },
          ],
        },
        {
          title: "Skip below 5: i and k jump",
          body:
            "arr1: 3 < 5 and 4 < 5 → i lands on 4 (value 5). arr2: 5 is not below 5 → j stays. arr3: 3 < 5 and 4 < 5 → k lands on 3 (value 5).\n\nAll three pointers now show 5.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "k", index: 3, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "j", value: "2" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compare 5, 5, 5",
          body:
            "All three pointers read 5 - a common value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 3: "compare" },
              pointers: [{ name: "k", index: 3, tone: "muted" }],
            },
            {
              kind: "calc",
              label: "arr1[i] = arr2[j] = arr3[k]",
              left: "5",
              op: "=",
              right: "5",
              result: "5",
              verdict: "match",
              verdictText: "all three agree",
            },
          ],
        },
        {
          title: "Append 5 and advance",
          body:
            "`result = [1, 5]`, then all three pointers advance once more. `i` becomes 5, which equals `len(arr1)` - the while condition fails and the loop ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found" },
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
              pointers: [{ name: "k", index: 4, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "5 = len(arr1) → stop" },
                { name: "result", value: "[1, 5]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 5]",
          body:
            "Each pointer walks its array once: O(n) time. Only three indexes are stored: O(1) space.\n\nThat is the best of both worlds - the speed of the set approach without the extra memory.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 5, 7, 9],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "arr3",
              values: [1, 3, 4, 5, 8],
              states: { 0: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 5]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

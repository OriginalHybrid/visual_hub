import type { Lesson } from "../../lib/types";

export const makeTwoArraysEqualByReversing: Lesson = {
  question: 1460,
  statement:
    "You are given two integer arrays `target` and `arr` of equal length. In one operation you may choose any sub-array of `arr` and reverse it, as many times as you like. Return `true` if `arr` can be made equal to `target`, otherwise `false`.",
  example: {
    input: "target = [1,2,3,4], arr = [2,4,1,3]",
    output: "true",
    explanation:
      "Reverse arr[0..2] → [1,4,2,3], then arr[1..2] → [1,2,4,3], then arr[2..3] → [1,2,3,4].",
  },
  tags: ["Array", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "greedy-reversal",
      name: "Fix one slot at a time",
      tagline: "Do exactly what the rules allow: find the needed value, reverse it into place, repeat.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for i in range(len(target)):",
        "    find j >= i with arr[j] == target[i]",
        "    if no such j: return False",
        "    reverse arr[i..j]",
        "return True",
      ],
      code: `def can_be_equal(target, arr):
    arr = arr[:]
    for i in range(len(target)):
        j = i
        while j < len(arr) and arr[j] != target[i]:
            j += 1
        if j == len(arr):
            return False
        arr[i:j+1] = reversed(arr[i:j+1])
    return True`,
      steps: [
        {
          title: "Slot 0 must become 1",
          body:
            "Work left to right: position `i` of `arr` must end up holding `target[i]`. A reversal can bring any element of a range to either end of it, so the plan is always \"find the value, reverse it into place\".\n\nStart with `i = 0` and `need = target[0] = 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [2, 4, 1, 3],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "need", value: "1" }] },
          ],
        },
        {
          title: "Scan for 1 → found at j = 2",
          body:
            "`j` walks right while `arr[j] != 1`: index 0 holds 2, index 1 holds 4, index 2 holds 1 - stop there.\n\nThe two skipped cells are marked out. Had `j` run past the end, the value would be missing and we could return `False` right away.",
          pseudoLine: 2,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "A missing value is fatal",
            text: "Reversals never change which values are present - only their order. If target has a value arr lacks, the answer is immediately False.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4, 1, 3],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[j]", value: "1", state: "found" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Reverse arr[0..2]",
          body:
            "Reverse the slice from `i = 0` to `j = 2`: `[2, 4, 1]` becomes `[1, 4, 2]`. The 1 lands exactly at index 0, and position 0 is now final - we never touch it again.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 3],
              states: { 0: "found", 1: "visited", 2: "visited" },
              window: { from: 0, to: 2 },
              caption: "before the reversal this slice was [2, 4, 1]",
            },
            { kind: "vars", items: [{ name: "fixed prefix", value: "[1]" }] },
          ],
        },
        {
          title: "Slot 1 must become 2",
          body:
            "Move `i` to 1 and search again from `j = 1`: index 1 holds 4, index 2 holds 2 - found at `j = 2`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 3],
              states: { 0: "found", 1: "out", 2: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Reverse arr[1..2]",
          body:
            "`[4, 2]` reversed is `[2, 4]`, so `arr = [1, 2, 4, 3]` and the first two slots match `target`.\n\nEach reversal can cost O(n) and we may do one per position - that is where the O(n²) comes from.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 4, 3],
              states: { 0: "found", 1: "found", 2: "visited" },
              window: { from: 1, to: 2 },
            },
          ],
        },
        {
          title: "Slot 2 must become 3",
          body:
            "`i = 2`, `need = 3`. The search from `j = 2` sees 4 first, then finds 3 at index 3.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 4, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Reverse arr[2..3] → all match",
          body:
            "`[4, 3]` becomes `[3, 4]`, so `arr` is now exactly `[1, 2, 3, 4] = target`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
            },
          ],
        },
        {
          title: "Loop ends → return True",
          body:
            "At `i = 3` the value 4 already sits at index 3, so `j = i` and the reversal is a no-op. The loop ends with every slot matching, so return `True`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "arr equals target" },
          ],
        },
      ],
    },
    {
      id: "sort-compare",
      name: "Sort and compare",
      tagline: "Reversals reach any order, so both arrays only need the same sorted form.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: ["target = sorted(target)", "arr = sorted(arr)", "return target == arr"],
      code: `def can_be_equal(target, arr):
    target = sorted(target)
    arr = sorted(arr)
    return target == arr`,
      steps: [
        {
          title: "Sort target: [1, 2, 3, 4]",
          body:
            "A reversal only permutes values, and any permutation can be built from reversals - so order does not matter, only which values are present and how often.\n\nSorting gives both arrays a canonical form. `target` is already in order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target (sorted)",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "already in increasing order",
            },
          ],
        },
        {
          title: "Sort arr: [2,4,1,3] → [1,2,3,4]",
          body:
            "Sorting `arr` puts its values in the same order as `target`. If the two arrays are permutations of each other, the sorted results are identical.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr (before)", values: [2, 4, 1, 3] },
            {
              kind: "array",
              label: "arr (sorted)",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Compare first pair: 1 = 1",
          body:
            "Walk both sorted arrays together with one index `k`. At index 0: `1` vs `1` - equal, so keep going.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target (sorted)",
              values: [1, 2, 3, 4],
              states: { 0: "compare" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "array",
              label: "arr (sorted)",
              values: [1, 2, 3, 4],
              states: { 0: "compare" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "vars", items: [{ name: "1 == 1", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Compare the rest: 2, 3, 4",
          body:
            "Indexes 1, 2 and 3 match too (`2 = 2`, `3 = 3`, `4 = 4`). No mismatch anywhere, so the sorted arrays are equal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target (sorted)",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "arr (sorted)",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "mismatches", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "The comparison never found a difference, so return `True`.\n\nHad any index differed - say `arr = [1, 2, 3, 5]` - the comparison would fail at index 3 and return `False`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "sorted arrays are identical" },
          ],
        },
      ],
    },
    {
      id: "counter-multiset",
      name: "Count with a multiset",
      tagline: "Two arrays are reorderable into each other exactly when every value occurs equally often.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count_target = Counter(target)",
        "count_arr = Counter(arr)",
        "return count_target == count_arr",
      ],
      code: `from collections import Counter

def can_be_equal(target, arr):
    count_target = Counter(target)
    count_arr = Counter(arr)
    return count_target == count_arr`,
      steps: [
        {
          title: "Count target",
          body:
            "`Counter` folds an array into a multiset: value → how many times it appears. For `target = [1, 2, 3, 4]` every value occurs exactly once.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "count_target",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count arr",
          body:
            "Same for `arr = [2, 4, 1, 3]`: each value appears once, just in a different order. A counter does not care about order - exactly the property reversals preserve.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "count_arr",
              entries: [
                { key: "2", value: "1", state: "new" },
                { key: "4", value: "1", state: "new" },
                { key: "1", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare keys 1 and 2",
          body:
            "Dictionary equality checks two things: the same keys, and the same count for each key.\n\nKey `1`: 1 in both. Key `2`: 1 in both. Still equal.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count_target",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "count_arr",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "4", value: "1" },
                { key: "1", value: "1", state: "found" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare keys 3 and 4",
          body: "Key `3`: 1 in both. Key `4`: 1 in both. Every key now has a matching count.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count_target",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "1", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "count_arr",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "4", value: "1", state: "found" },
                { key: "1", value: "1", state: "found" },
                { key: "3", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Equal multisets → True",
          body:
            "Both counters hold the same keys with the same counts, so the arrays are permutations of each other - and any permutation is reachable by reversals. Return `True`.\n\nCounting each array once is O(n) time with O(n) space.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "same multiset of values" },
          ],
        },
      ],
    },
  ],
};

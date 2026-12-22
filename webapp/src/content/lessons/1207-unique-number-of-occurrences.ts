import type { Lesson } from "../../lib/types";

export const uniqueNumberOfOccurrences: Lesson = {
  question: 1207,
  statement:
    "Given an array of integers `arr`, return `true` if the number of occurrences of each value in the array is unique, or `false` otherwise. Two values may appear any number of times - but no two values may share the same count.",
  example: {
    input: "arr = [1,2,2,1,1,3]",
    output: "true",
    explanation:
      "1 appears 3 times, 2 appears 2 times, 3 appears once: the counts 3, 2, 1 are all different, so the answer is true.",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "brute-pairwise-counts",
      name: "Count, then compare every pair",
      tagline: "The most literal solution: count each distinct value with list.count, then check all count pairs.",
      time: "O(n²)",
      space: "O(k), k = distinct values",
      pseudocode: [
        "values = distinct elements of arr",
        "counts = [arr.count(v) for v in values]",
        "for i in range(len(counts)):",
        "    for j in range(i+1, len(counts)):",
        "        if counts[i] == counts[j]:",
        "            return False",
        "return True",
      ],
      code: `def unique_occurrences(arr):
    values = []
    for x in arr:
        if x not in values:
            values.append(x)
    counts = [arr.count(v) for v in values]
    for i in range(len(counts)):
        for j in range(i + 1, len(counts)):
            if counts[i] == counts[j]:
                return False
    return True`,
      steps: [
        {
          title: "Collect the distinct values",
          body:
            "First find what to count: scan `arr` left to right and keep a value only the first time it appears.\n\n`[1, 2, 2, 1, 1, 3]` collapses to `[1, 2, 3]` - the duplicated 2s and 1s are skipped.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 1, 1, 3],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "found" },
              caption: "found = first occurrence · muted = already known",
            },
            { kind: "vars", items: [{ name: "values", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "arr.count(1) → 3",
          body:
            "`arr.count(1)` walks the whole array and compares every cell with 1. Three cells match: indexes 0, 3 and 4.\n\nThree comparisons succeed, three fail - the count is 3.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 1, 1, 3],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "arr.count(1)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "arr.count(2) → 2",
          body:
            "Same full scan for 2: the cells at indexes 1 and 2 match, everything else fails. Count = 2.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 1, 1, 3],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "arr.count(2)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "arr.count(3) → 1",
          body:
            "One more full scan: only index 5 holds 3. Count = 1.\n\nThe counts are now `[3, 2, 1]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 1, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "arr.count(3)", value: "1", state: "new" },
                { name: "counts", value: "[3, 2, 1]" },
              ],
            },
          ],
        },
        {
          title: "Compare every count pair",
          body:
            "Now the duplicate check: each count is compared with every count after it.\n\n`3 vs 2` different, `3 vs 1` different, `2 vs 1` different - no pair is equal, so no count repeats.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 1],
              indexLabels: ["v=1", "v=2", "v=3"],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              label: "comparisons",
              items: [
                { name: "counts[0] == counts[1]", value: "3 == 2 → false" },
                { name: "counts[0] == counts[2]", value: "3 == 1 → false" },
                { name: "counts[1] == counts[2]", value: "2 == 1 → false" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "No duplicates → true",
          body:
            "The double loop finished without ever returning `False`, so every count is unique and the function returns `True`.\n\nCorrect - but `arr.count` rescanned the array once per distinct value, which is O(n·k).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 1],
              indexLabels: ["v=1", "v=2", "v=3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "counts 3, 2, 1 are all distinct" },
          ],
        },
      ],
    },
    {
      id: "sort-counts",
      name: "Tally, sort the counts",
      tagline: "Count once with a dictionary, sort the counts, and equal counts become neighbours.",
      time: "O(n + k log k)",
      space: "O(k)",
      pseudocode: [
        "counts = {}",
        "for x in arr: counts[x] = counts.get(x, 0) + 1",
        "counts = sorted(counts.values())",
        "for i in range(1, len(counts)):",
        "    if counts[i] == counts[i-1]: return False",
        "return True",
      ],
      code: `def unique_occurrences(arr):
    counts = {}
    for x in arr:
        counts[x] = counts.get(x, 0) + 1
    counts = sorted(counts.values())
    for i in range(1, len(counts)):
        if counts[i] == counts[i - 1]:
            return False
    return True`,
      steps: [
        {
          title: "One pass builds the counts",
          body:
            "Instead of rescanning the array per value, walk it once and increment `counts[x]` for each element. A dictionary update is O(1) on average.\n\nAfter the pass: `{1: 3, 2: 2, 3: 1}` - each value counted exactly once.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 2, 1, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort the counts: [3, 2, 1] → [1, 2, 3]",
          body:
            "Take only the values - `[3, 2, 1]` - and sort them. Now any two equal counts would sit next to each other, so one linear scan of the sorted counts can spot a duplicate.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "counts.values()", values: [3, 2, 1], caption: "insertion order" },
            { kind: "bars", label: "sorted", values: [1, 2, 3], caption: "equal counts would be adjacent" },
          ],
        },
        {
          title: "Compare 2 with 1",
          body:
            "Walk the sorted list with `i` starting at 1 and compare each count with its left neighbour: `counts[1] = 2` vs `counts[0] = 1`.\n\nNot equal → keep going.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted counts",
              values: [1, 2, 3],
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Compare 3 with 2",
          body:
            "Move `i` to 2: `counts[2] = 3` vs `counts[1] = 2` - again different.\n\nIf any pair had matched, the function would have returned `False` immediately.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted counts",
              values: [1, 2, 3],
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "No neighbours equal → true",
          body:
            "The scan ends with no adjacent pair equal, so all counts are distinct: `True`.\n\nFor `arr = [1, 2]` the counts would sort to `[1, 1]` and the very first comparison would return `False` - sorting turns 'any duplicate?' into 'any neighbour equal?'.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "sorted counts",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n + k log k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "counter-set",
      name: "Counter + set of counts",
      tagline: "Count with Counter, drop the counts into a set, and compare sizes - duplicates collapse.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "counts = Counter(arr)",
        "return len(counts) == len(set(counts.values()))",
      ],
      code: `from collections import Counter

def unique_occurrences(arr):
    counts = Counter(arr)
    return len(counts) == len(set(counts.values()))`,
      steps: [
        {
          title: "Counter does the tally",
          body:
            "`Counter(arr)` is a dictionary subclass that counts in one pass: `{1: 3, 2: 2, 3: 1}`.\n\nIt is the same tally as before, just written in one line.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "Counter(arr)",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The counts are [3, 2, 1]",
          body:
            "`counts.values()` gives the counts in insertion order: 3, 2, 1. These are the numbers that must all be different.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "counts.values()",
              values: [3, 2, 1],
              indexLabels: ["v=1", "v=2", "v=3"],
            },
          ],
        },
        {
          title: "Build set([3, 2, 1])",
          body:
            "A set keeps each value once: insert 3 (new), 2 (new), 1 (new) → `{1, 2, 3}` of size 3.\n\nIf two counts had been equal, the second insert would have collapsed into the first and the set would be smaller than the list.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "set(counts.values())",
              entries: [
                { key: "3", value: "inserted", state: "new" },
                { key: "2", value: "inserted", state: "new" },
                { key: "1", value: "inserted", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "set", value: "{1, 2, 3}" }] },
          ],
        },
        {
          title: "Why size equality decides",
          body:
            "The set is at most as large as the list of counts, and it loses an element exactly when two counts are equal.\n\nCounter-example: `arr = [1, 2]` gives counts `[1, 1]`, the set collapses to `{1}`, and `2 != 1` → `False`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts for [1, 2]",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "found" },
              ],
            },
            { kind: "array", label: "counts.values()", values: [1, 1], states: { 0: "compare", 1: "compare" } },
            { kind: "vars", items: [{ name: "set", value: "{1}" }, { name: "len", value: "1" }] },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "3 == 3 → true",
          body:
            "For our array: `len(counts) = 3` distinct values, and `len(set(values)) = 3` distinct counts.\n\nEqual sizes mean no count was lost - every count is unique → `True`. One pass to count, one pass to dedupe: O(n).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(counts)", value: "3" },
                { name: "len(set)", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "no count collapsed → all unique",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const countingElements: Lesson = {
  question: 1426,
  statement:
    "Given an integer array `arr`, count every element `x` that has `x + 1` somewhere in `arr`. Duplicates count separately: if `x` appears twice, both copies count as long as `x + 1` exists.",
  example: {
    input: "arr = [1, 2, 3]",
    output: "2",
    explanation: "1 and 2 are counted because 2 and 3 are present; 3 is not because 4 is missing.",
  },
  tags: ["Array", "Hash Table", "Sorting", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force scan",
      tagline: "For every x, walk the whole array looking for x + 1.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for x in arr:",
        "    for y in arr:",
        "        if y == x + 1:",
        "            total += 1",
        "            break",
        "return total",
      ],
      code: `def count_elements(arr):
    total = 0
    for x in arr:
        for y in arr:
            if y == x + 1:
                total += 1
                break
    return total`,
      steps: [
        {
          title: "Try every x",
          body:
            "The literal reading of the problem: for each element `x`, search the whole array for `x + 1`. If it exists, count this copy of `x`.\n\n`arr = [1, 2, 3]` and `total = 0` to start.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "x = 1 · need 1 + 1 = 2",
          body:
            "First compute which value would count: `1 + 1 = 2`.\n\nThe inner loop starts at the first cell, `y = 1`. Since `1` is not `2`, keep scanning.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "y", value: "1" }, { name: "y == 2?", value: "no" }] },
          ],
        },
        {
          title: "y = 2 matches → total = 1",
          body:
            "Move `y` to index 1: `y = 2`, which equals `1 + 1`. So this copy of 1 counts: `total = 1`, and the inner loop breaks.\n\nThen the outer loop moves on to `x = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "x + 1", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "y = 2 equals the need",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 2 · need 3",
          body:
            "Compute `2 + 1 = 3`. The inner scan restarts at `y = 1` - not 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [
                { name: "x", index: 1 },
                { name: "y", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "y", value: "1" }, { name: "y == 3?", value: "no" }] },
          ],
        },
        {
          title: "y = 3 matches → total = 2",
          body:
            "The scan skips `y = 2` (2 is not 3) and stops at `y = 3` (index 2), which equals the need. `total` becomes 2.\n\nNext: `x = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "x", index: 1 },
                { name: "y", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "x + 1", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "y = 3 equals the need",
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 3 · need 4 - missing",
          body:
            "Compute `3 + 1 = 4`. The scan checks 1, 2 and 3 - none is 4 - so this copy of 3 is not counted.\n\n`total` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
              caption: "no cell holds 4",
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "found 4?", value: "no" }, { name: "total", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "All three elements have been processed. The answer is `total = 2`.\n\nCost: 3 outer elements × up to 3 inner checks = 9 comparisons for n = 3; in general O(n²).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "counted 1 and 2" },
          ],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + run scan",
      tagline: "Sort, walk equal-value runs, and when the next value is a run's value + 1, add the whole run.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "arr.sort()",
        "total, run = 0, 1",
        "for i in range(len(arr) - 1):",
        "    if arr[i] == arr[i + 1]:",
        "        run += 1",
        "        continue",
        "    if arr[i] + 1 == arr[i + 1]:",
        "        total += run",
        "    run = 1",
        "return total",
      ],
      code: `def count_elements(arr):
    arr.sort()
    total, run = 0, 1
    for i in range(len(arr) - 1):
        if arr[i] == arr[i + 1]:
            run += 1
            continue
        if arr[i] + 1 == arr[i + 1]:
            total += run
        run = 1
    return total`,
      steps: [
        {
          title: "Sort first",
          body:
            "After sorting, equal values sit next to each other and any `x + 1` can only appear right after the run of `x`s.\n\n`[1, 2, 3]` is already sorted. `run` counts the copies in the current run (1 so far), `total` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr (sorted)", values: [1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · 1 vs 2: different",
          body:
            "Compare neighbours `arr[0] = 1` and `arr[1] = 2`. They differ, so the run of 1s ends here with `run = 1`.\n\nNow check whether the next value is exactly one bigger.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[i]", value: "1" },
                { name: "arr[i+1]", value: "2" },
                { name: "same?", value: "no" },
                { name: "run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 + 1 = 2 → add the run",
          body:
            "Compute `1 + 1 = 2`, which equals `arr[1]`. Every copy in the run (just one) is counted: `total = 1`.\n\nReset `run = 1` for the run starting at 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "successor", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equals arr[1]",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1", state: "found" },
                { name: "run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · 2 vs 3: different",
          body:
            "Move to `i = 1`: `2` and `3` differ, so the run of 2s has `run = 1` copy.\n\nCheck the successor next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i+1", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[i]", value: "2" },
                { name: "arr[i+1]", value: "3" },
                { name: "same?", value: "no" },
                { name: "run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2 + 1 = 3 → add it",
          body:
            "`2 + 1 = 3` equals `arr[2]`, so add `run = 1`: `total = 2`. Reset `run` to 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "found", 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i+1", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "successor", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "equals arr[2]",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2", state: "found" },
                { name: "run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Loop ends · return 2",
          body:
            "The loop runs only while `i < n - 1`, so the last element 3 is never compared with a successor - there is nothing after it. `total = 2` is returned.\n\nWith duplicates `run` would be larger: for `[1, 1, 2]` the run of 1s is 2, and both copies are added at once when 2 appears.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3] },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) · sorts in place" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set lookup",
      tagline: "Put every value in a set, then every x is one O(1) membership test away from its successor.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "present = set(arr)",
        "total = 0",
        "for x in arr:",
        "    if x + 1 in present:",
        "        total += 1",
        "return total",
      ],
      code: `def count_elements(arr):
    present = set(arr)
    total = 0
    for x in arr:
        if x + 1 in present:
            total += 1
    return total`,
      steps: [
        {
          title: "Put every value in a set",
          body:
            "A set answers “is this value in the array?” in O(1) on average. Build `present = {1, 2, 3}` once.\n\nThen each `x` needs a single lookup of `x + 1` instead of a full scan.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3] },
            {
              kind: "hash",
              label: "present (set)",
              entries: [
                { key: "1", value: "in set" },
                { key: "2", value: "in set" },
                { key: "3", value: "in set" },
              ],
            },
          ],
        },
        {
          title: "x = 1 · need 2",
          body: "Take the first element and compute its successor: `1 + 1 = 2`. Then look 2 up.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "1", value: "in set" },
                { key: "2", value: "in set" },
                { key: "3", value: "in set" },
              ],
            },
          ],
        },
        {
          title: "2 is present → total 1",
          body: "The set contains 2, so this copy of 1 counts: `total = 1`.\n\nMove to `x = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "1", value: "in set" },
                { key: "2", value: "in set", state: "found" },
                { key: "3", value: "in set" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 2 · need 3",
          body: "Compute `2 + 1 = 3` and prepare the lookup.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "1", value: "in set" },
                { key: "2", value: "in set" },
                { key: "3", value: "in set" },
              ],
            },
          ],
        },
        {
          title: "3 is present → total 2",
          body: "3 is in the set, so `total = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 1: "found" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "1", value: "in set" },
                { key: "2", value: "in set" },
                { key: "3", value: "in set", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 3 · need 4",
          body: "Compute `3 + 1 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 2: "active", 0: "muted", 1: "muted" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "1", value: "in set", state: "muted" },
                { key: "2", value: "in set", state: "muted" },
                { key: "3", value: "in set", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "4 is missing → no count",
          body: "The set has no 4, so the last copy does not count. `total` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "out" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "lookup 4", value: "miss", state: "muted" }, { name: "total", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Every element was checked with one O(1) lookup → O(n) total, with O(n) extra memory for the set.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3], states: { 0: "found", 1: "found", 2: "out" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const searchInUnknownSizeArray: Lesson = {
  question: 702,
  statement:
    "You are given a sorted array in ascending order, but its length is hidden behind an `ArrayReader`. Calling `reader.get(k)` returns the k-th element, or `2³¹ − 1` when k is past the end. Return the index of `target`, or `-1` if it is not present.",
  example: {
    input: "secret = [-1, 0, 3, 5, 9, 12], target = 9",
    output: "4",
    explanation: "The reader hides the six elements - probing index 4 answers 9. Index 6 already answers the sentinel 2³¹ − 1.",
  },
  tags: ["Array", "Binary Search", "Interactive"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Probe 0, 1, 2, ... until a value is not smaller than target - the sentinel guarantees a stop.",
      time: "O(k)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "while reader.get(i) < target:",
        "    i += 1",
        "if reader.get(i) == target:",
        "    return i",
        "return -1",
      ],
      code: `def search(reader, target):
    i = 0
    while reader.get(i) < target:
        i += 1
    if reader.get(i) == target:
        return i
    return -1`,
      steps: [
        {
          title: "Probe until the value is not smaller",
          body:
            "We cannot ask for the length, but `get(k)` is safe for any `k`: past the end it returns the sentinel `2³¹ − 1 = 2147483647`, which is larger than every element (and than `target ≤ 10⁴`). The sentinel behaves like +∞, so the scan always terminates.\n\nKeep asking while the answer is smaller than target; the first value that is not smaller must be target - or target is missing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "secret (length hidden)",
              values: [-1, 0, 3, 5, 9, 12],
              caption: "reader.get(k) reads this - the length itself is never revealed",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "9" },
                { name: "i", value: "0" },
                { name: "out of range", value: "get(k) = 2³¹ − 1" },
              ],
            },
          ],
        },
        {
          title: "get(0) = -1 < 9 → advance",
          body:
            "Probe index 0: the reader answers -1. Compute `-1 < 9` - true - so target cannot be at 0: the array is sorted, and everything at or before a smaller value is smaller too.\n\nIncrement `i` to 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "secret", values: [-1, 0, 3, 5, 9, 12], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "reader.get(0) vs target",
              left: "-1",
              op: "<",
              right: "9",
              result: "True",
              verdictText: "too small → i = 1",
            },
            { kind: "vars", items: [{ name: "i", value: "0 → 1", state: "active" }] },
          ],
        },
        {
          title: "get(1) = 0 < 9 → advance",
          body:
            "The next probe returns 0, still smaller than 9. Nothing here can be the target either, so `i` moves on. The reader never complains - it just keeps answering.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "secret", values: [-1, 0, 3, 5, 9, 12], states: { 0: "visited", 1: "compare" } },
            {
              kind: "calc",
              label: "reader.get(1) vs target",
              left: "0",
              op: "<",
              right: "9",
              result: "True",
              verdictText: "too small → i = 2",
            },
            { kind: "vars", items: [{ name: "i", value: "1 → 2", state: "active" }] },
          ],
        },
        {
          title: "get(2) = 3 < 9 → advance",
          body:
            "3 is smaller than 9 as well. Every probe so far returned a value below target, which fits the sorted order: the target must be further right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            {
              kind: "calc",
              label: "reader.get(2) vs target",
              left: "3",
              op: "<",
              right: "9",
              result: "True",
              verdictText: "too small → i = 3",
            },
            { kind: "vars", items: [{ name: "i", value: "2 → 3", state: "active" }] },
          ],
        },
        {
          title: "get(3) = 5 < 9 → advance",
          body: "5 < 9, so index 3 is ruled out too. `i` becomes 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
            },
            {
              kind: "calc",
              label: "reader.get(3) vs target",
              left: "5",
              op: "<",
              right: "9",
              result: "True",
              verdictText: "too small → i = 4",
            },
            { kind: "vars", items: [{ name: "i", value: "3 → 4", state: "active" }] },
          ],
        },
        {
          title: "get(4) = 9 - the run of smaller values ends",
          body:
            "Now `9 < 9` is false, so the while loop stops with `i = 4`. Because the array is sorted, index 4 is the first position whose value is at least 9 - either it is 9, or 9 is missing entirely.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
            },
            {
              kind: "calc",
              label: "reader.get(4) vs target",
              left: "9",
              op: "<",
              right: "9",
              result: "False",
              verdictText: "not smaller → stop",
            },
            { kind: "vars", items: [{ name: "i", value: "4" }] },
          ],
        },
        {
          title: "get(4) == 9 → return 4",
          body:
            "The equality check fetches index 4 again - the same 9 - and it matches, so return 4.\n\nIf the target were missing (say 13), the scan would run into the sentinel: `2³¹ − 1 < 13` is false, the equality fails, and the code returns -1. Cost: one probe per index, O(k) where k is the answer's index.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            { kind: "calc", left: "9", op: "==", right: "9", result: "True", verdict: "match", verdictText: "target found" },
            { kind: "answer", label: "return", value: "4", sub: "found at index 4" },
          ],
        },
      ],
    },
    {
      id: "fixed-bound",
      name: "Fixed bound + binary search",
      tagline: "The constraints cap the length, so pad the array mentally with +∞ and binary search [0, 19999].",
      time: "O(log 20000)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, 19999",
        "while left <= right:",
        "    mid = left + (right - left) // 2",
        "    value = reader.get(mid)",
        "    if value == target:",
        "        return mid",
        "    if value < target:",
        "        left = mid + 1",
        "    else:",
        "        right = mid - 1",
        "return -1",
      ],
      code: `def search(reader, target):
    left, right = 0, 19999
    while left <= right:
        mid = left + (right - left) // 2
        value = reader.get(mid)
        if value == target:
            return mid
        if value < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
      steps: [
        {
          title: "Use the constraints as a bound",
          body:
            "The constraints say the array has at most 10⁴ elements, so index 19999 is guaranteed past the end - `get(19999)` returns the sentinel, which is larger than any target. A normal binary search can treat the array as 20000 slots padded with +∞.\n\n`left = 0`, `right = 19999`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "secret (length hidden)",
              values: [-1, 0, 3, 5, 9, 12],
              caption: "everything past index 5 reads as 2³¹ − 1",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "9" },
                { name: "left", value: "0" },
                { name: "right", value: "19999" },
              ],
            },
          ],
        },
        {
          title: "mid = 0 + (19999 − 0) // 2 = 9999",
          body:
            "Probe the middle of the huge range. The arithmetic: `(19999 - 0) // 2 = 9999`, so `mid = 9999` - far beyond the six real elements.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "mid = left + (right − left) // 2",
              left: "0 + (19999 − 0)",
              op: "//",
              right: "2",
              result: "9999",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "19999" },
                { name: "mid", value: "9999" },
              ],
            },
          ],
        },
        {
          title: "get(9999) = sentinel → right = 9998",
          body:
            "The probe returns `2³¹ − 1`, the out-of-range sentinel. It is not equal to 9, and it is not smaller either, so the `else` branch runs `right = mid - 1 = 9998`.\n\nThe sentinel always pushes the bound left - exactly what +∞ should do.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "reader.get(9999) vs target",
              left: "2147483647",
              op: "<",
              right: "9",
              result: "False",
              verdictText: "sentinel → right = mid − 1",
            },
            { kind: "vars", items: [{ name: "right", value: "19999 → 9998", state: "active" }] },
          ],
        },
        {
          title: "Ten sentinel probes later: right = 7",
          body:
            "Each probe at 4999, 2499, ... returns the sentinel again, and each one halves the bound: 9998 → 4998 → ... → 7. The range finally contains real elements.\n\nThat is the price of a fixed bound: most probes hit padding. The next approach avoids it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sentinel probes",
              entries: [
                { key: "get(4999)", value: "2³¹ − 1", state: "muted" },
                { key: "get(2499)", value: "2³¹ − 1", state: "muted" },
                { key: "get(1249)", value: "2³¹ − 1", state: "muted" },
                { key: "… 7 more", value: "all sentinel" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "right", value: "7", state: "active" }] },
          ],
        },
        {
          title: "mid = 0 + (7 − 0) // 2 = 3",
          body: "The range `[0, 7]` now covers the data, so probe its middle: `mid = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "mid = left + (right − left) // 2",
              left: "0 + (7 − 0)",
              op: "//",
              right: "2",
              result: "3",
            },
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 3, tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "right", value: "7" }] },
          ],
        },
        {
          title: "get(3) = 5 < 9 → left = 4",
          body:
            "5 is smaller than 9, so everything up to index 3 is discarded: `left = mid + 1 = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "calc",
              label: "reader.get(3) vs target",
              left: "5",
              op: "<",
              right: "9",
              result: "True",
              verdict: "too-small",
              verdictText: "5 < 9 → left = 4",
            },
            { kind: "vars", items: [{ name: "left", value: "4", state: "active" }, { name: "right", value: "7" }] },
          ],
        },
        {
          title: "mid = 4 + (7 − 4) // 2 = 5",
          body: "`(7 - 4) // 2 = 1`, so `mid = 4 + 1 = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "mid = left + (right − left) // 2",
              left: "4 + (7 − 4)",
              op: "//",
              right: "2",
              result: "5",
            },
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 4 },
                { name: "mid", index: 5, tone: "muted" },
              ],
            },
          ],
        },
        {
          title: "get(5) = 12 > 9 → right = 4",
          body:
            "12 is not equal to 9 and not smaller, so `right = mid - 1 = 4`. The search range collapses to `[4, 4]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 5: "out" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "reader.get(5) vs target",
              left: "12",
              op: "<",
              right: "9",
              result: "False",
              verdict: "too-big",
              verdictText: "12 > 9 → right = 4",
            },
            { kind: "vars", items: [{ name: "right", value: "4", state: "active" }] },
          ],
        },
        {
          title: "mid = 4 + (4 − 4) // 2 = 4",
          body: "One candidate left: `mid = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "mid = left + (right − left) // 2",
              left: "4 + (4 − 4)",
              op: "//",
              right: "2",
              result: "4",
            },
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 5: "out", 4: "compare" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 4, tone: "mint" },
                { name: "mid", index: 4, tone: "muted" },
              ],
            },
          ],
        },
        {
          title: "get(4) = 9 == target → return 4",
          body:
            "The probe matches, so return `mid = 4`.\n\nProbe count: about log₂(20000) ≈ 15 whatever the target, so O(log n) time and O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 5: "out", 4: "found" },
            },
            { kind: "calc", left: "9", op: "==", right: "9", result: "True", verdict: "match", verdictText: "target found" },
            { kind: "answer", label: "return", value: "4", sub: "≈ 15 probes, O(log n)" },
          ],
        },
      ],
    },
    {
      id: "doubling-then-binary-search",
      name: "Double, then binary search",
      tagline: "Probe 1, 2, 4, 8, ... until the value passes target - that brackets the answer - then binary search inside.",
      time: "O(log k)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, 1",
        "while reader.get(right) < target:",
        "    left = right",
        "    right *= 2",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    value = reader.get(mid)",
        "    if value == target:",
        "        return mid",
        "    if value < target:",
        "        left = mid + 1",
        "    else:",
        "        right = mid - 1",
        "return -1",
      ],
      code: `def search(reader, target):
    left, right = 0, 1
    while reader.get(right) < target:
        left = right
        right *= 2
    while left <= right:
        mid = (left + right) // 2
        value = reader.get(mid)
        if value == target:
            return mid
        if value < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
      steps: [
        {
          title: "Double until the value is large enough",
          body:
            "Instead of guessing a bound, find it: probe index 1, 2, 4, 8, ... and double until `get(right)` is no longer smaller than target. When the loop stops, the answer lies inside `[left, right]` and a plain binary search can finish.\n\nStart with `left = 0`, `right = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "secret (length hidden)",
              values: [-1, 0, 3, 5, 9, 12],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              caption: "reader.get(k) reads this - the length itself is never revealed",
            },
            { kind: "vars", items: [{ name: "target", value: "9" }] },
          ],
        },
        {
          title: "get(1) = 0 < 9 → double to 2",
          body:
            "The probe at index 1 answers 0, smaller than 9. Because the array is sorted, indices 0 and 1 are both below target. Move `left` to the last index known to be too small (1) and double `right` to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "reader.get(1) vs target",
              left: "0",
              op: "<",
              right: "9",
              result: "True",
              verdictText: "too small → double right",
            },
            { kind: "vars", items: [{ name: "left", value: "0 → 1" }, { name: "right", value: "1 → 2", state: "active" }] },
          ],
        },
        {
          title: "get(2) = 3 < 9 → double to 4",
          body:
            "Index 2 answers 3, still smaller. `left` becomes 2 and `right` doubles to 4. Each doubling at least doubles the searched prefix, so O(log k) probes bracket the answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 1: "visited", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "reader.get(2) vs target",
              left: "3",
              op: "<",
              right: "9",
              result: "True",
              verdictText: "too small → double right",
            },
            { kind: "vars", items: [{ name: "left", value: "1 → 2" }, { name: "right", value: "2 → 4", state: "active" }] },
          ],
        },
        {
          title: "get(4) = 9 - stop doubling",
          body:
            "The probe at 4 answers 9: `9 < 9` is false, so the loop exits with `left = 2`, `right = 4`. The bracket is correct: `get(2) = 3 < 9` and `get(4) = 9 ≥ 9`.\n\nValues only grow, so no index after 4 can hold 9 either - if 9 is present, it is at or before 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 2: "visited", 4: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "reader.get(4) vs target",
              left: "9",
              op: "<",
              right: "9",
              result: "False",
              verdictText: "not smaller → stop",
            },
            { kind: "vars", items: [{ name: "left", value: "2" }, { name: "right", value: "4" }] },
          ],
        },
        {
          title: "Binary search: mid = (2 + 4) // 2 = 3",
          body: "Now a normal binary search inside the bracket. `mid = 3`, and `get(3)` will decide which half survives.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "(2 + 4)", op: "//", right: "2", result: "3" },
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              window: { from: 2, to: 4 },
              pointers: [
                { name: "left", index: 2 },
                { name: "mid", index: 3, tone: "muted" },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "get(3) = 5 < 9 → left = 4",
          body:
            "5 is smaller than 9, so indices up to 3 are discarded: `left = mid + 1 = 4`. The bracket shrinks to `[4, 4]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 2: "out", 3: "out" },
              window: { from: 4, to: 4 },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "reader.get(3) vs target",
              left: "5",
              op: "<",
              right: "9",
              result: "True",
              verdict: "too-small",
              verdictText: "5 < 9 → left = 4",
            },
          ],
        },
        {
          title: "mid = (4 + 4) // 2 = 4",
          body: "One candidate remains: `mid = 4`, the same index the doubling already probed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "(4 + 4)", op: "//", right: "2", result: "4" },
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              window: { from: 4, to: 4 },
              states: { 4: "compare" },
              pointers: [
                { name: "left", index: 4 },
                { name: "mid", index: 4, tone: "muted" },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "get(4) = 9 == target → return 4",
          body:
            "The probe matches: return 4.\n\nTotal probes: three doublings plus two binary-search steps. On a 10⁴-long array that is about 2·log₂(10⁴) ≈ 28 probes, while the linear scan could need 10⁴ - O(log k) time, O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "secret",
              values: [-1, 0, 3, 5, 9, 12],
              states: { 4: "found" },
            },
            { kind: "calc", left: "9", op: "==", right: "9", result: "True", verdict: "match", verdictText: "target found" },
            { kind: "answer", label: "return", value: "4", sub: "O(log k) probes · O(1) space" },
          ],
        },
      ],
    },
  ],
};

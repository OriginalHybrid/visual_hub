import type { Lesson } from "../../lib/types";

export const checkIfAllIntegersInRangeAreCovered: Lesson = {
  question: 1893,
  statement:
    "You are given a 2D integer array `ranges` and two integers `left` and `right`. A range `[a, b]` covers every integer `x` with `a <= x <= b`. Return `true` if every integer in the inclusive range `[left, right]` is covered by at least one range in `ranges`, and `false` otherwise.",
  example: {
    input: "ranges = [[1,2],[3,4],[5,6]], left = 2, right = 5",
    output: "true",
    explanation: "2 is covered by [1,2], 3 and 4 by [3,4], and 5 by [5,6].",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For each integer in the window, scan the ranges until one contains it.",
      time: "O(n·r)",
      space: "O(1)",
      pseudocode: [
        "for x from left to right:",
        "    covered = False",
        "    for each (lo, hi) in ranges:",
        "        if lo <= x <= hi:",
        "            covered = True; break",
        "    if not covered: return False",
        "return True",
      ],
      code: `def is_covered(ranges, left, right):
    for x in range(left, right + 1):
        covered = False
        for lo, hi in ranges:
            if lo <= x <= hi:
                covered = True
                break
        if not covered:
            return False
    return True`,
      steps: [
        {
          title: "Four integers to check",
          body:
            "The window is `[2, 5]`, so exactly four integers must be covered: 2, 3, 4 and 5. The most literal plan: take them one at a time and ask every range whether it contains it.\n\n`x` starts at 2 and walks right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              caption: "each row is one range [lo, hi]",
            },
            {
              kind: "array",
              label: "must be covered",
              values: [2, 3, 4, 5],
              pointers: [{ name: "x", index: 0 }],
            },
          ],
        },
        {
          title: "x = 2 · test [1,2]",
          body:
            "Does the first range `[1, 2]` contain 2? Both ends are satisfied: `1 <= 2` and `2 <= 2`.\n\nSo 2 is covered - and the moment a range matches we can stop testing the others.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "must be covered",
              values: [2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "∈",
              right: "[1, 2]",
              result: "true",
              verdict: "match",
              verdictText: "1 ≤ 2 ≤ 2",
            },
          ],
        },
        {
          title: "covered → break",
          body:
            "`covered` flips to `True` and `break` leaves the inner loop. Integer 2 is done, so `x` moves on to 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "array",
              label: "must be covered",
              values: [2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "covered", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "x = 3 · [1,2] says no",
          body:
            "Now `x = 3`. The first range ends at 2, so it cannot contain 3. `covered` stays `False` and the inner loop continues with the next range.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "must be covered",
              values: [2, 3, 4, 5],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "∈",
              right: "[1, 2]",
              result: "false",
              verdict: "too-big",
              verdictText: "3 > 2 → keep scanning",
            },
          ],
        },
        {
          title: "x = 3 · [3,4] says yes",
          body:
            "The next range is `[3, 4]`, and 3 sits inside it: `3 <= 3 <= 4`.\n\nThis time the condition is true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "must be covered",
              values: [2, 3, 4, 5],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "∈",
              right: "[3, 4]",
              result: "true",
              verdict: "match",
              verdictText: "3 ≤ 3 ≤ 4",
            },
          ],
        },
        {
          title: "covered → break again",
          body:
            "Mark 3 as covered and break out of the range loop. Two integers down, two to go.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
              },
            },
            {
              kind: "array",
              label: "must be covered",
              values: [2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "x", index: 1 }],
            },
          ],
        },
        {
          title: "x = 4 and x = 5 · also covered",
          body:
            "The remaining integers find a range too: 4 is inside `[3, 4]` and 5 is inside `[5, 6]`. The outer loop finishes without ever returning `False`.\n\nEvery integer in `[2, 5]` is covered, so the function returns `True`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
              },
            },
            {
              kind: "array",
              label: "must be covered",
              values: [2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "every integer in [2, 5] is covered",
            },
          ],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + shrink the window",
      tagline: "Sort the ranges, then push the frontier `left` forward whenever a range reaches it.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort ranges by their start",
        "for each (lo, hi) in ranges:",
        "    if lo <= left <= hi:",
        "        left = hi + 1      # the covered prefix grew",
        "return left > right",
      ],
      code: `def is_covered(ranges, left, right):
    ranges.sort()
    for lo, hi in ranges:
        if lo <= left <= hi:
            left = hi + 1
    return left > right`,
      steps: [
        {
          title: "left = first unproven integer",
          body:
            "Sort the ranges by their start. `left` is the smallest integer we have not yet proven covered - it begins as the given 2.\n\nIf a range starts at or before `left` and reaches it, everything up to its end is covered, so the frontier jumps to `hi + 1`. If a range starts after `left`, nothing later can fill that gap.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "ranges (sorted)",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              caption: "sorted by the left end",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "[1,2] reaches 2",
          body:
            "First range `[1, 2]`: it starts at 1, before the frontier, and ends at 2, exactly on it. So the current frontier integer 2 is covered.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "ranges (sorted)",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "∈",
              right: "[1, 2]",
              result: "true",
              verdict: "match",
              verdictText: "1 ≤ 2 ≤ 2",
            },
          ],
        },
        {
          title: "Advance the frontier: left = 3",
          body:
            "Everything up to the end of that range is covered now, so the next unproven integer is `2 + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges (sorted)",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3", state: "new" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "[3,4] reaches 3",
          body:
            "The next range starts exactly at the frontier (3) and ends at 4 - it contains the frontier.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "ranges (sorted)",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "∈",
              right: "[3, 4]",
              result: "true",
              verdict: "match",
              verdictText: "3 ≤ 3 ≤ 4",
            },
          ],
        },
        {
          title: "Advance: left = 5",
          body:
            "The frontier jumps to `4 + 1 = 5`. Moving from 3 to 5 was safe because `[3, 4]` covered both 3 and 4 - the frontier always lands on the first integer the processed ranges cannot vouch for.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges (sorted)",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5", state: "new" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "[5,6] reaches 5",
          body:
            "The last range `[5, 6]` starts at 5, exactly on the frontier, so 5 is covered as well.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "ranges (sorted)",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            {
              kind: "calc",
              left: "5",
              op: "∈",
              right: "[5, 6]",
              result: "true",
              verdict: "match",
              verdictText: "5 ≤ 5 ≤ 6",
            },
          ],
        },
        {
          title: "Advance: left = 7",
          body: "The frontier becomes `6 + 1 = 7` - past `right = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges (sorted)",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
              },
            },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "7", state: "new" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "left > right → true",
          body:
            "No ranges are left and the frontier (7) has passed `right` (5): every integer in the window was swallowed by some range.\n\nReturn `True`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "7" },
                { name: "right", value: "5" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "5",
              result: "true",
              verdict: "match",
              verdictText: "frontier passed the window",
            },
            { kind: "answer", label: "return", value: "true", sub: "left ended up past right" },
          ],
        },
      ],
    },
    {
      id: "coverage-array",
      name: "Coverage array",
      tagline: "Give every integer in the window a slot, let each range mark its slots, then check them all.",
      time: "O(n + r)",
      space: "O(r)",
      pseudocode: [
        "covered = [False] * (right - left + 1)",
        "for each (lo, hi) in ranges:",
        "    for x from lo to hi:",
        "        if left <= x <= right:",
        "            covered[x - left] = True",
        "return all(covered)",
      ],
      code: `def is_covered(ranges, left, right):
    covered = [False] * (right - left + 1)
    for lo, hi in ranges:
        for x in range(lo, hi + 1):
            if left <= x <= right:
                covered[x - left] = True
    return all(covered)`,
      steps: [
        {
          title: "One slot per integer",
          body:
            "Create a Boolean slot for every integer in `[2, 5]` - four slots, all `False`. Slot `i` answers “is `left + i` covered?”.\n\nThe plan flips the question: instead of asking each integer about every range, let every range mark the integers it covers.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "covered",
              values: ["F", "F", "F", "F"],
              indexLabels: [2, 3, 4, 5],
              caption: "slot 0 ↔ 2, slot 1 ↔ 3, slot 2 ↔ 4, slot 3 ↔ 5",
            },
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
            },
          ],
        },
        {
          title: "[1,2] · x = 1 is outside",
          body:
            "Walk the first range `[1, 2]` from 1 to 2. `x = 1` lies left of the window, so it has no slot - skip it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "covered",
              values: ["F", "F", "F", "F"],
              indexLabels: [2, 3, 4, 5],
            },
            {
              kind: "calc",
              left: "1",
              op: "∈",
              right: "[2, 5]",
              result: "false",
              verdict: "too-small",
              verdictText: "x is left of the window → skip",
            },
          ],
        },
        {
          title: "[1,2] · x = 2 → slot 0",
          body:
            "`x = 2` is inside the window, so flip its slot: `covered[2 - 2] = covered[0] = True`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "covered",
              values: ["T", "F", "F", "F"],
              indexLabels: [2, 3, 4, 5],
              states: { 0: "found" },
              caption: "x = 2 marked",
            },
          ],
        },
        {
          title: "[3,4] · x = 3 and x = 4",
          body:
            "The inner loop runs twice for `[3, 4]`: `x = 3` flips slot 1 and `x = 4` flips slot 2. Both are inside the window, so one range lights up two slots.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "covered",
              values: ["T", "T", "T", "F"],
              indexLabels: [2, 3, 4, 5],
              states: { 1: "found", 2: "found" },
              caption: "x = 3 and x = 4 marked",
            },
          ],
        },
        {
          title: "[5,6] · x = 5 → slot 3",
          body:
            "`x = 5` is inside and marks the last slot: `covered[5 - 2] = covered[3] = True`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            {
              kind: "array",
              label: "covered",
              values: ["T", "T", "T", "T"],
              indexLabels: [2, 3, 4, 5],
              states: { 3: "found" },
              caption: "x = 5 marked",
            },
          ],
        },
        {
          title: "[5,6] · x = 6 is outside",
          body:
            "`x = 6` is past `right = 5`, so it is skipped - no slot for it. Every range has been processed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "ranges",
              rows: [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            {
              kind: "array",
              label: "covered",
              values: ["T", "T", "T", "T"],
              indexLabels: [2, 3, 4, 5],
            },
            {
              kind: "calc",
              left: "6",
              op: "∈",
              right: "[2, 5]",
              result: "false",
              verdict: "too-big",
              verdictText: "x is right of the window → skip",
            },
          ],
        },
        {
          title: "all(covered) → true",
          body:
            "All four slots are `True`, so every integer in `[2, 5]` was covered by at least one range. Return `True`.\n\nAll values are at most 50, so each range marks at most 50 slots - the marking is linear in practice, O(n + r) here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "covered",
              values: ["T", "T", "T", "T"],
              indexLabels: [2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "4 of 4 slots covered",
            },
          ],
        },
      ],
    },
  ],
};

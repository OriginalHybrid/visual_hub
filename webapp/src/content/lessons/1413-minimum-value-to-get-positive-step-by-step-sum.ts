import type { Lesson } from "../../lib/types";

export const minimumValueToGetPositiveStepByStepSum: Lesson = {
  question: 1413,
  statement:
    "You start with a positive `startValue`, then add the elements of `nums` one by one from left to right. Return the smallest `startValue` such that every running total is at least 1.",
  example: {
    input: "nums = [-3,2,-3,4,2]",
    output: "5",
    explanation:
      "With startValue = 5 the totals are 2, 4, 1, 5, 7. With startValue = 4 they are 1, 3, 0 - the third total drops below 1.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try startValue = 1, 2, 3, ... and replay the whole array until one survives.",
      time: "O(n · answer)",
      space: "O(1)",
      pseudocode: [
        "start = 1",
        "while True:",
        "    total, ok = start, True",
        "    for num in nums:",
        "        total += num",
        "        if total < 1:",
        "            ok = False",
        "            break",
        "    if ok:",
        "        return start",
        "    start += 1",
      ],
      code: `def min_start_value(nums):
    start = 1
    while True:
        total = start
        ok = True
        for num in nums:
            total += num
            if total < 1:
                ok = False
                break
        if ok:
            return start
        start += 1`,
      steps: [
        {
          title: "Candidate start = 1",
          body:
            "The most literal plan: try `startValue = 1`, then 2, then 3, ... and return the first candidate that survives the whole array.\n\nFor each candidate we replay `nums` from the beginning: `total` starts at the candidate and is checked after every addition.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 + (-3) = -2 → reject",
          body:
            "Add the first element: `total = 1 + (-3) = -2`.\n\nThe total is already below 1, so candidate 1 is dead - the remaining elements are never even read.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "-3",
              result: "-2",
              verdict: "too-small",
              verdictText: "-2 < 1 → reject start 1",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "total", value: "-2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start = 2: 2 + (-3) = -1",
          body:
            "Candidate 2: `2 + (-3) = -1`.\n\nStill below 1, so it is rejected after one addition as well.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "-3",
              result: "-1",
              verdict: "too-small",
              verdictText: "-1 < 1 → reject start 2",
            },
          ],
        },
        {
          title: "start = 3: 3 + (-3) = 0",
          body:
            "Candidate 3: `3 + (-3) = 0`.\n\n0 is still below 1. The first element -3 is a gate every small start must clear - only start ≥ 4 gets past it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "-3",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < 1 → reject start 3",
            },
          ],
        },
        {
          title: "start = 4 gets three cells in",
          body:
            "Candidate 4: `4 - 3 = 1`, then `1 + 2 = 3`, then `3 - 3 = 0`.\n\nIt survives two elements but drops below 1 at index 2, so it is rejected as well.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "num", index: 2 }],
              caption: "totals: 1, 3, 0",
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "-3",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < 1 → reject start 4",
            },
          ],
        },
        {
          title: "start = 5 survives → return 5",
          body:
            "Candidate 5 walks the whole array: `2, 4, 1, 5, 7` - all at least 1, so `ok` stays True and we return 5.\n\nCandidates were tried in increasing order, so 5 is the minimum.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "totals: 2, 4, 1, 5, 7 - minimum 1",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "5", state: "found" },
                { name: "ok", value: "True", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "the first startValue that never dips below 1",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search the start",
      tagline: "works(start) is monotone, so binary search for the first start that survives.",
      time: "O(n log(sum of |negatives|))",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 1, 1 + sum of |negatives|",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if works(mid):",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return lo",
      ],
      code: `def min_start_value(nums):
    def works(start):
        total = start
        for num in nums:
            total += num
            if total < 1:
                return False
        return True
    lo, hi = 1, 1 + sum(-x for x in nums if x < 0)
    while lo < hi:
        mid = (lo + hi) // 2
        if works(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "The valid starts form a suffix",
          body:
            "If some start survives, then start + 1 survives too - every running total is just one larger. So the valid starts are `answer, answer + 1, ...` and we can binary search for the first one.\n\n`lo = 1`. For `hi`, a total is never lower than start plus all negatives, so `hi = 1 + 3 + 3 = 7` is guaranteed to work: `7 - 6 = 1`.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "active", 2: "active" },
              caption: "only the negative cells can drag a total down",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "7" },
                { name: "range", value: "[1, 7]" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 7) // 2 = 4",
          body:
            "Probe the middle of the range: `mid = 4`.\n\nThe next question is whether startValue 4 survives the whole array.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "(1 + 7)",
              op: "//",
              right: "2",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "7" },
                { name: "mid", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "works(4) fails: 3 + (-3) = 0",
          body:
            "Replay with start 4: `4 - 3 = 1`, `1 + 2 = 3`, `3 - 3 = 0` - below 1, so `works(4)` returns False.\n\nBy monotonicity every start ≤ 4 fails as well.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              caption: "totals: 1, 3, 0",
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "-3",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < 1 → works(4) = False",
            },
          ],
        },
        {
          title: "Fail → lo = mid + 1 = 5",
          body:
            "Throw away the left half including `mid`: `lo = 4 + 1 = 5`.\n\nThe answer now lies in `[5, 7]`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "5", state: "new" },
                { name: "hi", value: "7" },
                { name: "range", value: "[5, 7]" },
              ],
            },
          ],
        },
        {
          title: "mid = (5 + 7) // 2 = 6",
          body: "Probe again: `mid = 6`. Does startValue 6 survive?",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "(5 + 7)",
              op: "//",
              right: "2",
              result: "6",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "5" },
                { name: "hi", value: "7" },
                { name: "mid", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "works(6) passes: min total 2",
          body:
            "Replay with start 6: `3, 5, 2, 6, 8`. The smallest total is 2, still at least 1, so `works(6)` returns True.\n\n6 is a valid start - the answer is 6 or less.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "totals: 3, 5, 2, 6, 8",
            },
            {
              kind: "vars",
              items: [
                { name: "min total", value: "2" },
                { name: "works(6)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pass → hi = 6",
          body: "A valid probe becomes the new upper bound: `hi = 6`. The range shrinks to `[5, 6]`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "5" },
                { name: "hi", value: "6", state: "new" },
                { name: "range", value: "[5, 6]" },
              ],
            },
          ],
        },
        {
          title: "mid = 5 passes → hi = 5 → return 5",
          body:
            "Probe `mid = (5 + 6) // 2 = 5`: totals `2, 4, 1, 5, 7`, minimum 1, so 5 works and `hi = 5`.\n\nNow `lo == hi == 5`: the loop ends and we return 5.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "totals with start 5: 2, 4, 1, 5, 7",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "5", state: "found" },
                { name: "hi", value: "5", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "smallest start that survives",
            },
          ],
        },
      ],
    },
    {
      id: "min-prefix",
      name: "Minimum prefix sum",
      tagline: "The answer only depends on the deepest dip of the prefix sums: 1 - min_prefix.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "min_prefix, prefix = 0, 0",
        "for num in nums:",
        "    prefix += num",
        "    min_prefix = min(min_prefix, prefix)",
        "return 1 - min_prefix",
      ],
      code: `def min_start_value(nums):
    min_prefix, prefix = 0, 0
    for num in nums:
        prefix += num
        min_prefix = min(min_prefix, prefix)
    return 1 - min_prefix`,
      steps: [
        {
          title: "One number decides everything",
          body:
            "After i elements the total is `start + prefix[i]`. Every total is at least 1 exactly when `start + min_prefix ≥ 1`, i.e. `start ≥ 1 - min_prefix`.\n\nSo we only need the deepest dip of the prefix sums. The empty prefix counts too, so `min_prefix` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "0" },
                { name: "min_prefix", value: "0" },
              ],
            },
          ],
        },
        {
          title: "prefix = 0 + (-3) = -3",
          body:
            "Add the first element: `prefix = 0 + (-3) = -3`.\n\nThe minimum was 0 and -3 is smaller, so `min_prefix` becomes -3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "-3",
              result: "-3",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "-3", state: "active" },
                { name: "min_prefix", value: "-3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "min(-3, -1) stays -3",
          body:
            "Next element: `prefix = -3 + 2 = -1`.\n\nCompare with the minimum: `min(-3, -1) = -3` - no new dip, so `min_prefix` is unchanged.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            {
              kind: "calc",
              left: "-3",
              op: "+",
              right: "2",
              result: "-1",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "-1", state: "active" },
                { name: "min_prefix", value: "-3" },
              ],
            },
          ],
        },
        {
          title: "prefix = -1 + (-3) = -4",
          body:
            "Add -3: `prefix = -1 + (-3) = -4`.\n\nThis is deeper than anything seen before - the next step records it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "calc",
              left: "-1",
              op: "+",
              right: "-3",
              result: "-4",
            },
            {
              kind: "vars",
              items: [{ name: "prefix", value: "-4", state: "active" }],
            },
          ],
        },
        {
          title: "New minimum: -4",
          body:
            "`min(-3, -4) = -4`, so `min_prefix = -4`.\n\nThis is the deepest dip of the whole walk, so the answer will be `1 - (-4) = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "-4" },
                { name: "min_prefix", value: "-4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "prefix = -4 + 4 = 0",
          body:
            "Add 4: `prefix = -4 + 4 = 0`.\n\n`min(-4, 0) = -4` - still the dip at index 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            {
              kind: "calc",
              left: "-4",
              op: "+",
              right: "4",
              result: "0",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "0", state: "active" },
                { name: "min_prefix", value: "-4" },
              ],
            },
          ],
        },
        {
          title: "prefix = 0 + 2 = 2",
          body:
            "Add 2: `prefix = 0 + 2 = 2`.\n\n`min(-4, 2) = -4` - the minimum never moves again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "num", index: 4 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "2", state: "active" },
                { name: "min_prefix", value: "-4" },
              ],
            },
          ],
        },
        {
          title: "Return 1 - (-4) = 5",
          body:
            "The array is done. The smallest start that keeps every total at least 1 is `1 - min_prefix = 1 - (-4) = 5`.\n\nOne pass and no candidate simulation - this is the optimal approach.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 2, -3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "calc",
              label: "answer = 1 - min_prefix",
              left: "1",
              op: "-",
              right: "(-4)",
              result: "5",
              verdict: "match",
              verdictText: "smallest start that never dips below 1",
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};

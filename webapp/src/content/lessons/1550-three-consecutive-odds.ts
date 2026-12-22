import type { Lesson } from "../../lib/types";

export const threeConsecutiveOdds: Lesson = {
  question: 1550,
  statement:
    "Given an integer array `arr`, return `true` if the array contains three consecutive odd numbers, and `false` otherwise.",
  example: {
    input: "arr = [1, 2, 34, 3, 4, 5, 7, 23, 12]",
    output: "true",
    explanation: "[5, 7, 23] are three consecutive odds at indexes 5, 6 and 7.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Slide a window of three and count its odds - all three must be odd.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-3:",
        "    odds = arr[i]%2 + arr[i+1]%2 + arr[i+2]%2",
        "    if odds == 3:",
        "        return True",
        "return False",
      ],
      code: `def three_consecutive_odds(arr):
    for i in range(len(arr) - 2):
        odds = arr[i] % 2 + arr[i + 1] % 2 + arr[i + 2] % 2
        if odds == 3:
            return True
    return False`,
      steps: [
        {
          title: "Slide a window of three",
          body:
            "Every candidate is three neighbouring cells, so `i` is the window's left edge and runs from 0 to `n - 3 = 6` - **7 windows** in total.\n\nFor each window we count how many of its values are odd: the window qualifies exactly when that count is 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "windows", value: "n − 2 = 7" },
                { name: "need", value: "odds = 3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: [1, 2, 34] → odds = 1",
          body:
            "`1 % 2 + 2 % 2 + 34 % 2 = 1 + 0 + 0 = 1`. Only 1 is odd.\n\n`odds == 3` is false, so this window is rejected and `i` moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 3 → not all odd",
            },
          ],
        },
        {
          title: "i = 1: [2, 34, 3] → odds = 1",
          body:
            "The window shifts right by one: `0 + 0 + 1 = 1`.\n\nStill only one odd - an even value anywhere in the window keeps the count below 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "visited", 1: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "0 + 0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 3 → not all odd",
            },
          ],
        },
        {
          title: "i = 2: [34, 3, 4] → odds = 1",
          body:
            "`0 + 1 + 0 = 1`. The odd value sits in the middle now, but one odd is still one odd.\n\nThree windows checked, three rejections.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 3 → not all odd",
            },
          ],
        },
        {
          title: "i = 3: [3, 4, 5] → odds = 2",
          body:
            "`1 + 0 + 1 = 2`. Two odds this time - 3 and 5 - but the 4 in the middle is even.\n\nOne even number is enough to keep the count from reaching 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "active",
                4: "compare",
                5: "compare",
              },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < 3 → one even blocks it",
            },
          ],
        },
        {
          title: "i = 4: [4, 5, 7] → odds = 2",
          body:
            "`0 + 1 + 1 = 2`. Again two odds, blocked by the leading 4.\n\nThe next window is the interesting one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "active",
                5: "compare",
                6: "compare",
              },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < 3 → one even blocks it",
            },
          ],
        },
        {
          title: "i = 5: [5, 7, 23] → odds = 3",
          body:
            "`1 + 1 + 1 = 3`. Every value in the window is odd, so the count finally reaches 3.\n\nThe condition `odds == 3` is now true.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "active",
                6: "compare",
                7: "compare",
              },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 5, to: 7 },
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 = 3 → all three odd",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The `if` fires and the function returns `True` immediately - the last window at `i = 6` is never examined.\n\nHad no window reached 3, the loop would have ended and `return False` would run.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "found",
                6: "found",
                7: "found",
                8: "muted",
              },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 5, to: 7 },
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "5, 7, 23 are three consecutive odds",
            },
          ],
        },
      ],
    },
    {
      id: "odd-index-pairs",
      name: "Odd-index pairs",
      tagline: "List where the odds live - three neighbours in that list differ by exactly 2 at the ends.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "odds = indexes where arr[i] is odd",
        "for k from 0 to len(odds)-3:",
        "    if odds[k+2] - odds[k] == 2:",
        "        return True",
        "return False",
      ],
      code: `def three_consecutive_odds(arr):
    odds = [i for i, x in enumerate(arr) if x % 2]
    for k in range(len(odds) - 2):
        if odds[k + 2] - odds[k] == 2:
            return True
    return False`,
      steps: [
        {
          title: "Collect the odd indexes",
          body:
            "Record where the odd values live instead of re-checking triples: `odds = [0, 3, 5, 6, 7]`.\n\nThree consecutive odds in `arr` now appear as three neighbouring entries `p, p+1, p+2` in `odds` - and the outer two differ by exactly 2, so a single subtraction per triple is enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "found",
                1: "muted",
                2: "muted",
                3: "found",
                4: "muted",
                5: "found",
                6: "found",
                7: "found",
                8: "muted",
              },
            },
            {
              kind: "array",
              label: "odds",
              values: [0, 3, 5, 6, 7],
              caption: "the indexes in arr that hold odd values",
            },
          ],
        },
        {
          title: "k = 0: 5 − 0 = 5",
          body:
            "Compare the entry at `k` with the entry two places later: `odds[2] - odds[0] = 5 - 0 = 5`.\n\nA gap of 5 means other odds are missing in between - no run of three can start at index 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "odds",
              values: [0, 3, 5, 6, 7],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "k", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "5 − 0", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "0",
              result: "5",
              verdict: "too-big",
              verdictText: "gap 5 ≠ 2",
            },
          ],
        },
        {
          title: "k = 1: 6 − 3 = 3",
          body:
            "`odds[3] - odds[1] = 6 - 3 = 3`. Still more than 2.\n\nA gap larger than 2 always means a hole: some even value sits between these two odds.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "odds",
              values: [0, 3, 5, 6, 7],
              states: { 1: "active", 3: "compare" },
              pointers: [{ name: "k", index: 1 }],
              connectors: [{ from: 1, to: 3, label: "6 − 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "3",
              result: "3",
              verdict: "too-big",
              verdictText: "gap 3 ≠ 2",
            },
          ],
        },
        {
          title: "k = 2: 7 − 5 = 2",
          body:
            "`odds[4] - odds[2] = 7 - 5 = 2`. The gap is exactly 2 - the two odds are separated by a single index.\n\nThat is the pattern we were hunting for.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "odds",
              values: [0, 3, 5, 6, 7],
              states: { 2: "active", 4: "compare" },
              pointers: [{ name: "k", index: 2 }],
              connectors: [{ from: 2, to: 4, label: "7 − 5", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "7",
              op: "−",
              right: "5",
              result: "2",
              verdict: "match",
              verdictText: "gap = 2",
            },
          ],
        },
        {
          title: "The middle entry must be odd",
          body:
            "`odds[k+1]` is an odd index strictly between 5 and 7 - it can only be 6, and it is in the list, so `arr[6]` is odd as well.\n\n`arr[5], arr[6], arr[7] = 5, 7, 23` are therefore three consecutive odds.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 5: "found", 6: "found", 7: "found" },
              connectors: [{ from: 5, to: 7, label: "gap 2", tone: "mint" }],
            },
            {
              kind: "array",
              label: "odds",
              values: [0, 3, 5, 6, 7],
              states: { 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The condition holds, so return `True`.\n\nThe list can hold up to n indexes (an all-odd array), so this costs O(n) extra space - the counter approach does the same job with one integer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "odds[4] − odds[2] = 2",
            },
          ],
        },
      ],
    },
    {
      id: "running-count",
      name: "Running count",
      tagline: "One counter: odd grows the streak, even kills it, stop at 3.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for x in arr:",
        "    count = count + 1 if x is odd else 0",
        "    if count == 3:",
        "        return True",
        "return False",
      ],
      code: `def three_consecutive_odds(arr):
    count = 0
    for x in arr:
        count = count + 1 if x % 2 else 0
        if count == 3:
            return True
    return False`,
      steps: [
        {
          title: "One counter, reset on evens",
          body:
            "A run of odds breaks the moment an even value appears. So track a single `count` of the current streak: odd increments it, even drops it back to 0.\n\nAs soon as `count` reaches 3, three consecutive odds exist and we can stop early.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
            },
            { kind: "vars", items: [{ name: "count", value: "0", state: "active" }] },
          ],
        },
        {
          title: "x = 1 is odd → count = 1",
          body:
            "`1 % 2 = 1`, so the streak grows: `count = 0 + 1 = 1`.\n\nNot 3 yet - keep scanning.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → count + 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 2 is even → count = 0",
          body:
            "`2 % 2 = 0`. An even number ends any streak, so the counter resets to 0.\n\nThe earlier odd no longer counts - a run must be consecutive.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → reset",
            },
            { kind: "vars", items: [{ name: "count", value: "0", state: "new" }] },
          ],
        },
        {
          title: "x = 34 is even → count stays 0",
          body:
            "`34 % 2 = 0` - another even, another reset to 0.\n\nEach even simply re-arms the search for the next run.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "34",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → reset",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "x = 3 is odd → count = 1",
          body:
            "`3 % 2 = 1`: a fresh streak starts, `count = 0 + 1 = 1`.\n\nThe counter only ever describes the run that ends at the current cell.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → count + 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 4 is even → count = 0",
          body:
            "`4 % 2 = 0` cuts the streak after a single odd.\n\nThis is why the counter is conservative: it only trusts numbers that are adjacent.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → reset",
            },
            { kind: "vars", items: [{ name: "count", value: "0", state: "new" }] },
          ],
        },
        {
          title: "x = 5 is odd → count = 1",
          body:
            "`5 % 2 = 1`, so `count = 0 + 1 = 1`.\n\nThis odd starts the run that will finish the problem.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "active",
              },
              pointers: [{ name: "x", index: 5 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → count + 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 7 is odd → count = 2",
          body:
            "`7 % 2 = 1` and this odd comes directly after 5, so the streak survives: `count = 1 + 1 = 2`.\n\nOne more odd and we are done.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "active",
              },
              pointers: [{ name: "x", index: 6 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → count + 1",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "x = 23 is odd → count = 3",
          body:
            "`23 % 2 = 1`, so `count = 2 + 1 = 3`.\n\nThe three odds 5, 7, 23 are consecutive - the `if` on the next line will fire.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "active",
              },
              pointers: [{ name: "x", index: 7 }],
              connectors: [{ from: 5, to: 7, label: "5, 7, 23", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "23",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "odd → count = 3",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "`count == 3` is true, so the function returns `True` without looking at 12.\n\nOne pass over the array, one integer of state: O(n) time, O(1) space. If the array ends with no streak, the loop finishes and `return False` runs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 34, 3, 4, 5, 7, 23, 12],
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "found",
                6: "found",
                7: "found",
                8: "muted",
              },
              connectors: [{ from: 5, to: 7, label: "three odds", tone: "mint" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "count reached 3 at index 7",
            },
          ],
        },
      ],
    },
  ],
};

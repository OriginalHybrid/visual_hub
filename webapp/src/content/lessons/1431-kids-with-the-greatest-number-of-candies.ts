import type { Lesson } from "../../lib/types";

export const kidsWithTheGreatestNumberOfCandies: Lesson = {
  question: 1431,
  statement:
    "There are `n` kids with candies: `candies[i]` is what kid `i` has, and you hold `extraCandies` more. Return a boolean array where the `i`-th entry is true if giving all the extra candies to kid `i` leaves them with the greatest number among all kids (ties count).",
  example: {
    input: "candies = [2,3,5,1,3], extraCandies = 3",
    output: "[true,true,true,false,true]",
    explanation: "The richest kid has 5. Kid 4 ends with 1 + 3 = 4 < 5; everyone else reaches at least 5.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "rescan-max",
      name: "Brute force: rescan the max",
      tagline: "For every kid, re-find the maximum from scratch - simple but quadratic.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for x in candies:",
        "    best = max(candies)        # rescan all n values",
        "    result.append(x + extra >= best)",
        "return result",
      ],
      code: `def kids_with_candies(candies, extra):
    result = []
    for x in candies:
        best = max(candies)
        result.append(x + extra >= best)
    return result`,
      steps: [
        {
          title: "Five kids, three spare candies",
          body:
            "`candies = [2, 3, 5, 1, 3]` and `extra = 3`. For each kid we hand over all three extra candies and ask one question: is the total at least the richest kid's pile?\n\nThe brute force does not remember the maximum - it rescans the whole row for every kid.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "candies", values: [2, 3, 5, 1, 3] },
            {
              kind: "vars",
              items: [
                { name: "extra", value: "3" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Kid 0: rescan for the max",
          body:
            "Before comparing, find the largest pile: scan 2, 3, 5, 1, 3 and keep the biggest - **5** at index 2, the highlighted cell.\n\nThe scan runs again for every kid even though the row never changes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 0: "active", 1: "visited", 2: "found", 3: "visited", 4: "visited" },
              pointers: [{ name: "max", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Kid 0: 2 + 3 = 5 → true",
          body:
            "Add the extra candies: `2 + 3 = 5`. Compare with the max: `5 >= 5` - a tie is enough, so kid 0 is marked `true`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 0: "active", 2: "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 ≥ 5 → true" },
            { kind: "array", label: "result", values: ["true"], states: { 0: "active" } },
          ],
        },
        {
          title: "Kid 1: 3 + 3 = 6 → true",
          body:
            "`best` is still 5 after the rescan. `3 + 3 = 6`, and `6 >= 5`, so kid 1 also gets `true`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 ≥ 5 → true" },
            { kind: "array", label: "result", values: ["true", "true"], states: { 0: "found", 1: "active" } },
          ],
        },
        {
          title: "Kid 2: 5 + 3 = 8 → true",
          body: "The richest kid adds three more: `5 + 3 = 8 >= 5` → `true`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 2: "active" },
            },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "8 ≥ 5 → true" },
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "Kid 3: 1 + 3 = 4 → false",
          body:
            "`1 + 3 = 4`, and `4 < 5`: even with every extra candy this kid stays behind the richest. The first `false`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 3: "active", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "too-small", verdictText: "4 < 5 → false" },
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true", "false"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
          ],
        },
        {
          title: "Kid 4: 3 + 3 = 6 → true",
          body: "Last kid: `3 + 3 = 6 >= 5` → `true`. The flags are complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 4: "active", 2: "compare" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 ≥ 5 → true" },
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true", "false", "true"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "active" },
            },
          ],
        },
        {
          title: "Return the five flags",
          body:
            "`result = [true, true, true, false, true]`. Correct - but `max(candies)` ran once per kid: n rescans of n cells each, O(n²) in total.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true", "false", "true"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[true, true, true, false, true]", sub: "correct but O(n²)" },
          ],
        },
      ],
    },
    {
      id: "sort-first",
      name: "Sort + compare to the largest",
      tagline: "Sort once, read the biggest off the end, then compare every kid to it.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "ordered = sorted(candies)",
        "greatest = ordered[-1]",
        "result = []",
        "for x in candies:",
        "    result.append(x + extra >= greatest)",
        "return result",
      ],
      code: `def kids_with_candies(candies, extra):
    ordered = sorted(candies)
    greatest = ordered[-1]
    result = []
    for x in candies:
        result.append(x + extra >= greatest)
    return result`,
      steps: [
        {
          title: "Sort the piles",
          body:
            "`sorted` returns a copy in ascending order: `[1, 2, 3, 3, 5]`. The original array is untouched.\n\nWhy sort at all? The greatest pile will simply sit at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "ordered", values: [1, 2, 3, 3, 5], caption: "ascending copy of candies" },
            { kind: "vars", items: [{ name: "extra", value: "3" }] },
          ],
        },
        {
          title: "The greatest is the last cell",
          body:
            "Take `ordered[-1]`: the maximum is 5. One sort told us the ceiling for every kid at once - no more rescanning.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2, 3, 3, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [{ name: "greatest", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "greatest", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Kid 0: 2 + 3 = 5 → true",
          body: "`x` still walks the original order, so kid 0 is first: `2 + 3 = 5 >= 5` → `true`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 0: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 ≥ 5 → true" },
            { kind: "vars", items: [{ name: "greatest", value: "5" }] },
            { kind: "array", label: "result", values: ["true"], states: { 0: "active" } },
          ],
        },
        {
          title: "Kid 1: 3 + 3 = 6 → true",
          body: "`3 + 3 = 6 >= 5` → `true`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 1: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 ≥ 5 → true" },
            { kind: "array", label: "result", values: ["true", "true"], states: { 0: "found", 1: "active" } },
          ],
        },
        {
          title: "Kid 2: 5 + 3 = 8 → true",
          body: "`5 + 3 = 8 >= 5` → `true`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 2: "active" },
            },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "8 ≥ 5 → true" },
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "Kid 3: 1 + 3 = 4 → false",
          body: "`1 + 3 = 4 < 5` → `false`: this kid cannot reach the greatest pile.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 3: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "too-small", verdictText: "4 < 5 → false" },
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true", "false"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
          ],
        },
        {
          title: "Kid 4: 3 + 3 = 6 → true",
          body: "`3 + 3 = 6 >= 5` → `true`. All five flags are decided.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 4: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 ≥ 5 → true" },
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true", "false", "true"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "active" },
            },
          ],
        },
        {
          title: "Return - the sort was overkill",
          body:
            "Same answer, in O(n log n). Better than brute force, but we only ever needed **one** value from that sort.\n\nThe next approach gets it with a single scan.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true", "false", "true"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[true, true, true, false, true]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "max-then-pass",
      name: "Max first, then one pass",
      tagline: "Find the richest kid once, then compare every kid against that fixed ceiling.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "greatest = max(candies)",
        "result = [x + extra >= greatest for x in candies]",
        "return result",
      ],
      code: `def kids_with_candies(candies, extra):
    greatest = max(candies)
    return [x + extra >= greatest for x in candies]`,
      steps: [
        {
          title: "Find the ceiling once",
          body:
            "`max(candies)` scans the row once: 2, then 3 beats it, then 5 beats that - 1 and 3 never do. So `greatest = 5`.\n\nFrom here on the ceiling is a fixed number, reused for every kid.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 3, 5, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "visited", 4: "visited" },
              pointers: [{ name: "max", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "greatest", value: "5", state: "found" },
                { name: "extra", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Kid 0: 2 + 3 = 5 → true",
          body: "Compare the first kid with the ceiling: `2 + 3 = 5 >= 5` → `true`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "candies", values: [2, 3, 5, 1, 3], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 ≥ 5 → true" },
            { kind: "array", label: "result", values: ["true"], states: { 0: "active" } },
          ],
        },
        {
          title: "Kid 1: 3 + 3 = 6 → true",
          body: "`3 + 3 = 6 >= 5` → `true`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "candies", values: [2, 3, 5, 1, 3], states: { 1: "active" } },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 ≥ 5 → true" },
            { kind: "array", label: "result", values: ["true", "true"], states: { 0: "found", 1: "active" } },
          ],
        },
        {
          title: "Kid 2: 5 + 3 = 8 → true",
          body: "`5 + 3 = 8 >= 5` → `true`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "candies", values: [2, 3, 5, 1, 3], states: { 2: "active" } },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "8 ≥ 5 → true" },
            { kind: "array", label: "result", values: ["true", "true", "true"], states: { 0: "found", 1: "found", 2: "active" } },
          ],
        },
        {
          title: "Kid 3: 1 + 3 = 4 → false",
          body: "`1 + 3 = 4 < 5` → `false`. The only kid who cannot reach the ceiling.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "candies", values: [2, 3, 5, 1, 3], states: { 3: "active" } },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "too-small", verdictText: "4 < 5 → false" },
            { kind: "array", label: "result", values: ["true", "true", "true", "false"], states: { 0: "found", 1: "found", 2: "found", 3: "active" } },
          ],
        },
        {
          title: "Kid 4: 3 + 3 = 6 → true",
          body: "`3 + 3 = 6 >= 5` → `true`. Every kid has been compared to the same ceiling.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "candies", values: [2, 3, 5, 1, 3], states: { 4: "active" } },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 ≥ 5 → true" },
            { kind: "array", label: "result", values: ["true", "true", "true", "false", "true"], states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "active" } },
          ],
        },
        {
          title: "Return the flags",
          body:
            "`[true, true, true, false, true]`. One scan for the max plus one scan for the comparisons: O(n) time and O(1) extra space - optimal, since every kid must be looked at once.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["true", "true", "true", "false", "true"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[true, true, true, false, true]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};

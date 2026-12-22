import type { Lesson } from "../../lib/types";

export const distributeCandies: Lesson = {
  question: 575,
  statement:
    "Alice has `n` candies, where the `i`-th candy is of type `candyType[i]`. She may eat exactly `n / 2` of them (`n` is even) and wants to eat as many different types as possible. Return the maximum number of distinct types she can eat.",
  example: {
    input: "candyType = [1,1,2,2,3,3]",
    output: "3",
    explanation: "There are 3 types and she may eat 6 / 2 = 3 candies, so she takes one of each: 1, 2 and 3.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "sort-count-runs",
      name: "Sort + count runs",
      tagline: "Sort so equal types touch, then count the runs - every run is one distinct type.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "candy_type.sort()",
        "distinct = 1",
        "for i in 1..n-1:",
        "    if candy_type[i] != candy_type[i-1]:",
        "        distinct += 1",
        "return min(distinct, n // 2)",
      ],
      code: `def distribute_candies(candy_type):
    candy_type.sort()
    distinct = 1
    for i in range(1, len(candy_type)):
        if candy_type[i] != candy_type[i - 1]:
            distinct += 1
    return min(distinct, len(candy_type) // 2)`,
      steps: [
        {
          title: "Sort the candies",
          body:
            "If equal types sit next to each other, counting distinct types becomes counting **runs** - blocks of equal values.\n\nHere `[1,1,2,2,3,3]` is already sorted: three runs of two. And she may eat `n / 2 = 3` candies.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              caption: "sorted - equal types are neighbours",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "can eat", value: "6 // 2 = 3" },
              ],
            },
          ],
        },
        {
          title: "The first candy opens run 1",
          body:
            "The first candy always starts a run, so `distinct = 1` before the loop even begins. The loop starts at `i = 1` and compares every candy with the one on its left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "distinct", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 1 vs 1",
          body:
            "Compute the comparison first: `candy_type[1] != candy_type[0]` is `1 != 1` → `False`. Same type, the run continues, nothing is counted.\n\n`i` moves on to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "1 vs 1", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "!=", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 2: 2 vs 1",
          body:
            "Now `2 != 1` → `True`: type 2 has not been seen in the current run. The comparison is computed before anything is written - `distinct` is still 1 at this point.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "2 vs 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "!=",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "value changed → new run",
            },
            { kind: "vars", items: [{ name: "distinct", value: "1" }] },
          ],
        },
        {
          title: "distinct = 2",
          body:
            "The condition fired, so the body runs: `distinct += 1` → 2. Types 1 and 2 are now counted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "distinct", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 2 vs 2",
          body: "`2 != 2` → `False`. A duplicate never starts a new run, so `distinct` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "2 vs 2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "!=", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 4: 3 vs 2",
          body:
            "`3 != 2` → `True` - the first 3 opens a new run. Again the comparison is shown before the counter changes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "3 vs 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "!=",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "value changed → new run",
            },
            { kind: "vars", items: [{ name: "distinct", value: "2" }] },
          ],
        },
        {
          title: "distinct = 3",
          body: "Increment again: `distinct = 3`. Every type in the array is now counted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "distinct", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 5: 3 vs 3, loop ends",
          body:
            "The last comparison `3 != 3` is `False`, and `i` has reached `n - 1`. The scan is complete with `distinct = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 4: "visited", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 4, to: 5, label: "3 vs 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "!=", right: "3", result: "False" },
          ],
        },
        {
          title: "Return min(3, 3) = 3",
          body:
            "Two limits compete: she can eat at most `n / 2 = 3` candies, and there are only 3 types. `min(3, 3) = 3`.\n\nWith more types the half-limit would win; with fewer types the type-limit would.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "distinct", value: "3" },
                { name: "half", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-eat",
      name: "Greedy eat",
      tagline: "Hand out candies one by one, always taking a new type while the plate has room.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "half = n // 2",
        "eaten = set()",
        "for candy in candy_type:",
        "    if len(eaten) < half:",
        "        eaten.add(candy)",
        "return len(eaten)",
      ],
      code: `def distribute_candies(candy_type):
    half = len(candy_type) // 2
    eaten = set()
    for candy in candy_type:
        if len(eaten) < half:
            eaten.add(candy)
    return len(eaten)`,
      steps: [
        {
          title: "She can eat 6 // 2 = 3",
          body:
            "A more literal angle: actually hand out the candies. She eats `n / 2 = 3` of them, so keep a set `eaten` and add candies while it still has room.\n\n`6 // 2 = 3` slots on the plate.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 0: "active" }, pointers: [{ name: "candy", index: 0 }] },
            { kind: "hash", label: "eaten", entries: [], emptyHint: "empty - 0 of 3" },
            { kind: "calc", left: "6", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "Candy 1: is there room? 0 < 3",
          body:
            "First candy is `1`. Before adding it, check the capacity: `len(eaten) = 0 < 3` → `True`. The set is empty, so there is obviously room.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 0: "active" }, pointers: [{ name: "candy", index: 0 }] },
            { kind: "hash", label: "eaten", entries: [], emptyHint: "0 of 3" },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "set below half → add",
            },
          ],
        },
        {
          title: "Add 1",
          body: "`eaten.add(1)` → the set becomes `{1}`. Size 1 of 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 0: "visited" }, pointers: [{ name: "candy", index: 0 }] },
            { kind: "hash", label: "eaten", entries: [{ key: "1", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "size", value: "1" }] },
          ],
        },
        {
          title: "Second 1: already eaten",
          body:
            "Next candy is another `1`. The check `1 < 3` is `True` again, so `add(1)` runs - but a set ignores duplicates and the size stays 1.\n\nOnly *new* types grow the set.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 0: "visited", 1: "active" }, pointers: [{ name: "candy", index: 1 }] },
            { kind: "hash", label: "eaten", entries: [{ key: "1", value: "✓", state: "found" }] },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "still room" },
          ],
        },
        {
          title: "Candy 2: add → {1, 2}",
          body: "`len(eaten) = 1 < 3` → add `2`. Now `eaten = {1, 2}`, size 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 1: "visited", 2: "visited" }, pointers: [{ name: "candy", index: 2 }] },
            { kind: "hash", label: "eaten", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓", state: "new" }] },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "Add 3 → {1, 2, 3}",
          body:
            "The second `2` is a duplicate - no change. Then `3` arrives: `2 < 3` → add it. The set is now `{1, 2, 3}`, size 3 - full.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 3: "visited", 4: "visited" }, pointers: [{ name: "candy", index: 4 }] },
            {
              kind: "hash",
              label: "eaten",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "Last 3: 3 < 3 is False",
          body:
            "The final candy is `3`, but the set already holds 3 entries: `3 < 3` → `False`, so it is skipped. The plate is full and no new type can join.\n\nThis is exactly `min(distinct, half)` reached constructively.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 5: "compare" }, pointers: [{ name: "candy", index: 5 }] },
            {
              kind: "hash",
              label: "eaten",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "muted" },
                { key: "3", value: "✓", state: "muted" },
              ],
            },
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdict: "too-big", verdictText: "no room left" },
          ],
        },
        {
          title: "Return 3",
          body:
            "`len(eaten) = 3`. The greedy never wastes a slot on a duplicate while a new type could still fit, so it always reaches the optimum.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "eaten", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓" }, { key: "3", value: "✓" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "set-size",
      name: "Set size",
      tagline: "Count the types with a set, then cap at half - the whole solution in one line.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "unique = len(set(candy_type))",
        "half = n // 2",
        "return min(unique, half)",
      ],
      code: `def distribute_candies(candy_type):
    unique = len(set(candy_type))
    half = len(candy_type) // 2
    return min(unique, half)`,
      steps: [
        {
          title: "Pour the candies into a set",
          body:
            "Walk `[1,1,2,2,3,3]` left to right and insert every candy into a set. Duplicates collapse - the set keeps **one entry per type**.\n\nThis is the same counting idea as the sorted runs, without the sort.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "candyType", values: [1, 1, 2, 2, 3, 3], states: { 0: "active" }, pointers: [{ name: "candy", index: 0 }] },
            { kind: "hash", label: "set", entries: [], emptyHint: "nothing inserted yet" },
          ],
        },
        {
          title: "After the first pair: {1}",
          body: "Both candies are type `1`, so the set holds a single entry: `{1}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "same type", tone: "muted" }],
            },
            { kind: "hash", label: "set", entries: [{ key: "1", value: "✓" }] },
          ],
        },
        {
          title: "After 2, 2: {1, 2}",
          body: "The next pair adds type `2`: `{1, 2}`. Two duplicates, zero new rows.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 2: "found", 3: "found" },
              connectors: [{ from: 2, to: 3, label: "same type", tone: "muted" }],
            },
            { kind: "hash", label: "set", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓" }] },
          ],
        },
        {
          title: "After 3, 3: {1, 2, 3}",
          body:
            "The last pair adds type `3`. The set is `{1, 2, 3}` - 3 entries, even though 6 candies went in.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candyType",
              values: [1, 1, 2, 2, 3, 3],
              states: { 4: "found", 5: "found" },
              connectors: [{ from: 4, to: 5, label: "same type", tone: "muted" }],
            },
            {
              kind: "hash",
              label: "set",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "unique", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Half: 6 // 2 = 3",
          body:
            "She must eat exactly half: `6 // 2 = 3`. That is the second limit - even with 100 types she could only taste 3 candies here.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "6", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "unique", value: "3" },
                { name: "half", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return min(3, 3) = 3",
          body:
            "Two upper bounds: at most one candy per type (`unique`) and at most half the candies (`half`). Both are achievable - eat `half` different types when there are enough, otherwise eat every type once and fill the rest with duplicates - so the answer is `min(unique, half) = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "unique", value: "3" },
                { name: "half", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

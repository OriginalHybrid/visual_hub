import type { Lesson } from "../../lib/types";

export const largestNumberAfterMutatingSubstring: Lesson = {
  question: 1946,
  statement:
    "You are given `num`, a string of digits, and `change`, where `change[d]` is the digit that `d` becomes. You may pick one contiguous substring of `num` and replace each digit `d` in it with `change[d]` - or mutate nothing. Return the largest possible number as a string.",
  example: {
    input: 'num = "132", change = [9, 8, 5, 0, 3, 6, 4, 2, 6, 8]',
    output: '"832"',
    explanation:
      'Replacing the substring "1" turns 1 into change[1] = 8, so "132" becomes "832". Extending the substring would turn 3 into 0 and make the number smaller.',
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "try-every-substring",
      name: "Try every substring",
      tagline: "Mutate all n(n+1)/2 substrings, keep the biggest result.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "best = num",
        "for i in range(len(num)):",
        "    for j in range(i, len(num)):",
        "        candidate = mutate num[i..j]",
        "        best = max(best, candidate)",
        "return best",
      ],
      code: `def maximum_number(num, change):
    best = num
    for i in range(len(num)):
        for j in range(i, len(num)):
            mutated = "".join(str(change[int(d)]) for d in num[i:j + 1])
            candidate = num[:i] + mutated + num[j + 1:]
            best = max(best, candidate)
    return best`,
      steps: [
        {
          title: "Six substrings to try",
          body:
            "For `n = 3` there are `3·4/2 = 6` contiguous substrings. The literal solution mutates each one, builds the candidate, and keeps the maximum.\n\n`best` starts as `num` itself - that covers the \"mutate nothing\" option.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "num", chars: true, values: ["1", "3", "2"] },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "digit d becomes change[d]",
            },
            { kind: "vars", items: [{ name: "best", value: '"132"' }] },
          ],
        },
        {
          title: 'Try "1" → "8"',
          body:
            "The first substring is just index 0. The digit is `1` and `change[1] = 8`, so the mutated piece is `\"8\"`.\n\nNothing else changes: `\"8\" + \"32\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "compare" },
            },
            { kind: "vars", items: [{ name: "candidate", value: '"832"', state: "new" }] },
          ],
        },
        {
          title: "832 beats 132 → best = 832",
          body:
            "All candidates have the same length, so comparing them as strings is the same as comparing the numbers. `\"832\"` vs `\"132\"`: the first digit `8 > 1` already decides it.\n\n`best` becomes `\"832\"`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found" },
              caption: "first digit 8 beats 1",
            },
            {
              kind: "vars",
              items: [
                { name: "best before", value: '"132"' },
                { name: "best after", value: '"832"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Try "13" → "80"',
          body:
            "Widen the substring to indexes 0-1: `1 → 8` and `3 → 0`, giving `\"80\"` + `\"2\"` = `\"802\"`.\n\nCompare with the current best: both start with 8, then `0 < 3`, so `\"802\"` loses and `best` stays `\"832\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "visited", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"802"' },
                { name: "best", value: '"832"', state: "found" },
                { name: "verdict", value: "8 = 8, then 0 < 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Try "132" → "805"',
          body:
            "The whole string: `1 → 8`, `3 → 0`, `2 → 5`, so `\"805\"`.\n\nStill smaller than `\"832\"` at the second digit (`0 < 3`), so the best does not change.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "visited", 2: "compare", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"805"' },
                { name: "best", value: '"832"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Substrings from index 1",
          body:
            "The other three substrings start at index 1: `\"3\" → \"0\"` gives `\"102\"`, `\"32\" → \"05\"` gives `\"105\"`, and `\"2\" → \"5\"` gives `\"135\"`.\n\nNone begins with 8, so none can beat `\"832\"` - the search fast-forwards to the end.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "out", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "candidates from index 1",
              entries: [
                { key: "3", value: '"102"', state: "muted" },
                { key: "32", value: '"105"', state: "muted" },
                { key: "2", value: '"135"', state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: '"832"', state: "found" }] },
          ],
        },
        {
          title: 'Return "832"',
          body:
            "All six substrings were tried and the maximum was `\"832\"`. Correct, but expensive: every substring rebuilds up to `n` digits.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"832"', sub: "the best of all substrings" },
          ],
        },
      ],
    },
    {
      id: "greedy-scan",
      name: "Greedy scan with a flag",
      tagline: "Start mutating at the first digit that improves, stop at the first digit that would shrink.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "digits = list(num)",
        "mutated = False",
        "for i, d in enumerate(digits):",
        "    if change[d] < d:",
        "        if mutated: break",
        "    elif change[d] > d:",
        "        digits[i] = str(change[d])",
        "        mutated = True",
        'return "".join(digits)',
      ],
      code: `def maximum_number(num, change):
    digits = list(num)
    mutated = False
    for i, d in enumerate(map(int, digits)):
        if change[d] < d:
            if mutated:
                break
        elif change[d] > d:
            digits[i] = str(change[d])
            mutated = True
    return "".join(digits)`,
      steps: [
        {
          title: "Left to right, mutated = False",
          body:
            "Greedy rule: the leftmost digit dominates, so mutate as early as possible. Three cases per digit: improve (`change[d] > d`) → mutate; equal → harmless; worse (`change[d] < d`) → the substring must end.\n\nStart at index 0, digit `1`, with `mutated = False`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "mutated", value: "false" },
              ],
            },
          ],
        },
        {
          title: "change[1] = 8 > 1 → improve",
          body:
            "Look up the mapped digit first: `change[1] = 8`. Compare: `8 > 1` - mutating index 0 makes the number larger, and no later digit can outweigh this one.\n\nSo mutation starts here.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "active" },
            },
            { kind: "calc", left: "8", op: ">", right: "1", result: "true" },
          ],
        },
        {
          title: "Write 8 into index 0",
          body:
            "`digits[0] = \"8\"` and `mutated = True`. The string is now `\"832\"`.\n\nFrom this point on, any further mutation must stay adjacent to index 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "mutated", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Next: d = 3, change[3] = 0",
          body:
            "Move to index 1. The digit is 3 but the map gives 0. Compute the comparison: `0 < 3` - mutating here would shrink the number.\n\nSince `mutated` is already true, the substring must stop: we cannot leave 3 untouched and jump ahead to index 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 3: "active" },
            },
            { kind: "calc", left: "0", op: "<", right: "3", result: "true" },
          ],
        },
        {
          title: "Break: the substring ends",
          body:
            "`if mutated: break` fires, so the scan stops. The mutated substring is exactly `[0..0]`.\n\nWithout a mutation in progress, a decreasing digit would simply be skipped - the substring could still start later.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found", 1: "out", 2: "muted" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "action", value: "break", state: "active" },
                { name: "mutated", value: "true" },
              ],
            },
          ],
        },
        {
          title: 'Return "832"',
          body:
            "Join the digits: `\"832\"`. One pass over the string - O(n) time - plus O(n) space for the digit list.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"832"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-segment",
      name: "Greedy segment",
      tagline: "Find where mutation starts, extend while it does not hurt, then mutate the whole segment.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "digits = list(num)",
        "start = first index where change[d] > d",
        "if there is no such index: return num",
        "i = start",
        "while i < n and change[d] >= d:",
        "    digits[i] = str(change[d])",
        "    i += 1",
        'return "".join(digits)',
      ],
      code: `def maximum_number(num, change):
    digits = list(num)
    start = 0
    while start < len(digits) and change[int(digits[start])] <= int(digits[start]):
        start += 1
    if start == len(digits):
        return num
    i = start
    while i < len(digits) and change[int(digits[i])] >= int(digits[i]):
        digits[i] = str(change[int(digits[i])])
        i += 1
    return "".join(digits)`,
      steps: [
        {
          title: "Find where mutation starts",
          body:
            "Same greedy, different bookkeeping: first locate the segment, then mutate it. `start` advances while mutating would not improve (`change[d] <= d`).\n\nAt index 0, `change[1] = 8 > 1`, so `start = 0` right away.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "compare" },
            },
            { kind: "calc", left: "8", op: ">", right: "1", result: "true" },
          ],
        },
        {
          title: "Grow the segment: index 0",
          body:
            "Now extend from `i = start` while `change[d] >= d`. At index 0, `8 >= 1` - include it.\n\nThe `>=` matters: digits that map to themselves can sit inside the segment without changing the value, and keeping them lets the segment stay contiguous.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "8", op: ">=", right: "1", result: "true" },
          ],
        },
        {
          title: "Mutate index 0 → 8",
          body:
            "`digits[0] = str(change[1]) = \"8\"`, then `i` advances to 1. The segment so far is `[0..0]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "segment", value: "0..0", state: "new" }] },
          ],
        },
        {
          title: "Check index 1: 0 >= 3?",
          body:
            "At `i = 1` the digit is 3 and the map gives 0. The condition asks `0 >= 3` - false, so extending would make the number smaller.\n\nThe loop ends with `i = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 3: "active" },
            },
            {
              kind: "calc",
              left: "0",
              op: ">=",
              right: "3",
              result: "false",
              verdictText: "stop extending",
            },
          ],
        },
        {
          title: "Why not mutate index 2 instead?",
          body:
            "Index 2 maps `2 → 5`, which would help - but a substring must be contiguous, and index 1 lies between. Besides, the `8` at index 0 already wins against any variant that keeps `1` there.\n\nSo the chosen segment is just `[0..0]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found", 1: "out", 2: "compare" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "change",
              values: [9, 8, 5, 0, 3, 6, 4, 2, 6, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 2: "muted", 3: "out" },
              caption: "index 2 would improve, but it is not adjacent",
            },
          ],
        },
        {
          title: 'Return "832"',
          body:
            "Two linear passes and no flag: find the start, extend while it does not hurt, mutate. The result is `\"832\"`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["8", "3", "2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"832"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

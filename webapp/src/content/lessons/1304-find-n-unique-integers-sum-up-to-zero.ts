import type { Lesson } from "../../lib/types";

export const findNUniqueIntegers: Lesson = {
  question: 1304,
  statement:
    "Given an integer `n`, return an array of `n` unique integers that sum up to zero. Any valid answer is accepted.",
  example: {
    input: "n = 5",
    output: "[-2, -1, 0, 1, 2]",
    explanation:
      "-2 + -1 + 0 + 1 + 2 = 0. [1, 2, 3, 4, -10] is equally valid - only uniqueness and the zero sum matter.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "fill-balance",
      name: "Fill then balance",
      tagline: "Take 1..n-1 and let the last value cancel their sum.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "result = [1, 2, ..., n-1]",
        "result.append(-sum(result))    # the last value cancels the rest",
        "return result",
      ],
      code: `def sum_zero(n):
    result = list(range(1, n))
    result.append(-sum(result))
    return result`,
      steps: [
        {
          title: "n = 5 → start with 1..4",
          body:
            "`range(1, n)` lists every integer from 1 up to n-1: for n = 5 that is `[1, 2, 3, 4]` - four distinct positive values.\n\nn = 5 needs five numbers, so exactly one slot is still open. The next step decides what goes there.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "slots left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Add them up: 1+2+3+4",
          body:
            "Before choosing the last value, compute what the four numbers already add up to.\n\n1 + 2 = 3, then 3 + 3 = 6, then 6 + 4 = 10 - the running total is **10**.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", label: "running total", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "running total", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "calc",
              label: "running total",
              left: "6",
              op: "+",
              right: "4",
              result: "10",
              verdictText: "sum = 10",
            },
          ],
        },
        {
          title: "Append the opposite: -10",
          body:
            "`-sum(result)` is -10, so the fifth value is -10 and the list becomes `[1, 2, 3, 4, -10]`.\n\nIt is negative while the other four are positive, so it cannot duplicate any of them - all five values stay unique.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4, -10],
              states: { 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "10" },
                { name: "appended", value: "-10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Check: 10 + (-10) = 0",
          body:
            "The total is exactly zero: the new value was chosen precisely to cancel the running sum.\n\nThat is the whole idea - n-1 values are free choices, and the last one is forced to be the negative of their sum.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4, -10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "-10",
              result: "0",
              verdict: "match",
              verdictText: "sum is exactly zero",
            },
          ],
        },
        {
          title: "Edge case: n = 1",
          body:
            "When n = 1, `range(1, 1)` is empty - there is nothing to fill first.\n\n`sum([])` is 0, so the only remaining step appends 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "result", values: [] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "range(1, 1)", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Append 0 → [0]",
          body:
            "The appended value is `-sum([]) = 0`, and 0 is the only integer that sums to zero all by itself.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "result", values: [0], states: { 0: "found" } },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdict: "match" },
          ],
        },
        {
          title: "Return the list",
          body:
            "For n = 5 the function returns `[1, 2, 3, 4, -10]`: five unique integers whose sum is zero.\n\nBuilding the list costs O(n) and the final sum another O(n) - linear overall.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4, -10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4, -10]",
              sub: "5 unique integers · sum = 0",
            },
          ],
        },
      ],
    },
    {
      id: "symmetric-pairs",
      name: "Symmetric pairs",
      tagline: "Each pair k, -k cancels itself - add a 0 only when n is odd.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for k = 1 .. n // 2:",
        "    append k, then -k      # each pair cancels",
        "if n is odd: append 0",
        "return result",
      ],
      code: `def sum_zero(n):
    result = []
    for k in range(1, n // 2 + 1):
        result.append(k)
        result.append(-k)
    if n % 2 == 1:
        result.append(0)
    return result`,
      steps: [
        {
          title: "n = 5 → two pairs + one 0",
          body:
            "A different construction: build the answer out of opposite pairs `(k, -k)`. Each pair sums to zero on its own, so any number of pairs still sums to zero.\n\n`n // 2 = 2` whole pairs fit inside 5 slots, and `n % 2 = 1` leaves exactly one slot over - it will get 0, the number that is its own opposite.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "result", values: [] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "n // 2", value: "2" },
                { name: "n % 2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 1: append 1",
          body:
            "The loop variable starts at k = 1. Append it first: `result = [1]`.\n\nIts opposite -1 follows immediately, so the pair always stays together.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "result", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Append -1: the pair cancels",
          body:
            "Append -k = -1. This pair contributes `1 + (-1) = 0`, so the running total does not change.\n\nEvery later pair will behave exactly like this one.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, -1],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "-1", result: "0", verdict: "match" },
          ],
        },
        {
          title: "k = 2: append 2",
          body:
            "`k = 2` is still at most `n // 2 = 2`, so the loop runs once more: append 2 → `[1, -1, 2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, -1, 2],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "Append -2",
          body:
            "Append -2 → `[1, -1, 2, -2]`. Two complete pairs, and the total is still 0 + 0 = 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, -1, 2, -2],
              states: { 2: "found", 3: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "-2", result: "0", verdict: "match" },
          ],
        },
        {
          title: "Loop ends - check parity",
          body:
            "The next k would be 3, but `range(1, n // 2 + 1)` stops at 2, so the loop is done.\n\nNow the leftover slot: `n % 2 == 1` → `5 % 2 = 1` → **True**, so one more value is still needed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, -1, 2, -2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k stops at", value: "2" },
                { name: "n % 2 == 1", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 0",
          body:
            "0 is neither positive nor negative - it pairs with itself - so it fills the odd slot without changing the sum: `[1, -1, 2, -2, 0]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, -1, 2, -2, 0],
              states: { 4: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "Return the list",
          body:
            "`[1, -1, 2, -2, 0]` has 5 unique values and total 0. Each pair is built in O(1), so the whole loop is O(n).",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, -1, 2, -2, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, -1, 2, -2, 0]",
              sub: "each pair cancels · 0 is neutral",
            },
          ],
        },
      ],
    },
    {
      id: "centered-range",
      name: "Centered range",
      tagline: "Walk -n//2 .. n//2 - the values mirror each other around 0, so everything cancels.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for i = -(n // 2) .. n // 2:",
        "    if i == 0 and n is even: skip",
        "    append i",
        "return result",
      ],
      code: `def sum_zero(n):
    result = []
    for i in range(-(n // 2), n // 2 + 1):
        if i == 0 and n % 2 == 0:
            continue
        result.append(i)
    return result`,
      steps: [
        {
          title: "Center the range on 0",
          body:
            "The most compact construction: take consecutive integers symmetric around 0. `n // 2 = 2`, so the range runs from -2 to 2 inclusive.\n\nFor odd n that is exactly `2 * (n // 2) + 1 = n` values, and every value has its mirror in the list - so everything cancels.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [-2, -1, 0, 1, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "n // 2", value: "2" },
                { name: "range", value: "-2 .. 2" },
              ],
            },
          ],
        },
        {
          title: "i = -2: append",
          body:
            "First value i = -2. The skip condition starts with `i == 0` → False, so the whole condition is False and -2 is appended: `result = [-2]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [-2, -1, 0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", values: [-2] },
          ],
        },
        {
          title: "i = -1: append",
          body:
            "`i = -1` is not 0 either, so it is appended too: `result = [-2, -1]`.\n\nThe two smallest values are in place.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [-2, -1, 0, 1, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "result", values: [-2, -1] },
          ],
        },
        {
          title: "i = 0: is 0 skipped?",
          body:
            "Now `i = 0`, the only value that could be skipped. Compute the condition: `i == 0` → True, `n % 2 == 0` → `5 % 2 == 0` → False.\n\n`True and False` is **False** - because n is odd, the middle 0 stays. It has no partner, but it adds nothing to the sum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [-2, -1, 0, 1, 2],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i == 0", value: "True" },
                { name: "n % 2 == 0", value: "False", state: "muted" },
                { name: "skip?", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 0",
          body:
            "The condition was False, so 0 is appended: `result = [-2, -1, 0]`.\n\nIt sits exactly in the middle - the balancing point of the list.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [-2, -1, 0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "array", label: "result", values: [-2, -1, 0] },
          ],
        },
        {
          title: "i = 1, 2: fill the mirrors",
          body:
            "The remaining values are the mirrors of the first two: 1 pairs with -1 and 2 pairs with -2. Both are appended → `[-2, -1, 0, 1, 2]`.\n\nThe list is complete: n = 5 values.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [-2, -1, 0, 1, 2],
              states: { 3: "found", 4: "found" },
              connectors: [
                { from: 0, to: 4, label: "mirror", tone: "mint" },
                { from: 1, to: 3, label: "mirror", tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "n = 4: the middle 0 is skipped",
          body:
            "For even n the range has n+1 candidates, so 0 must go. Compute `i == 0 and n % 2 == 0` → `True and True` → **True**, and `continue` jumps straight to the next i.\n\nResult: `[-2, -1, 1, 2]` - four unique values, still sum 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates (n = 4)",
              values: [-2, -1, 0, 1, 2],
              states: { 2: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              values: [-2, -1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "n % 2 == 0", value: "True", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Every mirror cancels → return",
          body:
            "Pair the ends: -2 + 2 = 0 and -1 + 1 = 0, and the middle 0 adds nothing. The total is always zero.\n\nOne loop over n values, no auxiliary memory - the optimal construction.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [-2, -1, 0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              connectors: [
                { from: 0, to: 4, label: "-2 + 2", tone: "mint" },
                { from: 1, to: 3, label: "-1 + 1", tone: "mint" },
              ],
            },
            { kind: "calc", left: "-2", op: "+", right: "2", result: "0", verdict: "match" },
            { kind: "calc", left: "-1", op: "+", right: "1", result: "0", verdict: "match" },
            {
              kind: "answer",
              label: "return",
              value: "[-2, -1, 0, 1, 2]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};

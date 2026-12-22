import type { Lesson } from "../../lib/types";

export const longestTurbulentSubarray: Lesson = {
  question: 978,
  statement:
    "A subarray is turbulent when the comparison between adjacent elements flips at every step: `a0 > a1 < a2 > a3 ...` or `a0 < a1 > a2 < a3 ...`. Given an integer array `arr`, return the length of its longest turbulent subarray.",
  example: {
    input: "arr = [9, 4, 2, 10, 7, 8, 8, 1, 9]",
    output: "5",
    explanation: "[4, 2, 10, 7, 8] alternates down, up, down, up.",
  },
  tags: ["Array", "Sliding Window", "Dynamic Programming"],
  approaches: [
    {
      id: "every-subarray",
      name: "Check every subarray",
      tagline: "For every start and end, verify the definition directly - correct but cubic.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 1",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        if turbulent(i, j):",
        "            best = max(best, j - i + 1)",
        "return best",
        "turbulent(i, j):",
        "    for k in i+1..j-1:",
        "        if (A[k]-A[k-1]) * (A[k+1]-A[k]) >= 0:",
        "            return False",
        "    return True",
      ],
      code: `def longest_turbulent(A):
    n = len(A)
    best = 1
    for i in range(n):
        for j in range(i + 1, n):
            if turbulent(A, i, j):
                best = max(best, j - i + 1)
    return best

def turbulent(A, i, j):
    for k in range(i + 1, j):
        if (A[k] - A[k-1]) * (A[k+1] - A[k]) >= 0:
            return False
    return True`,
      steps: [
        {
          title: "Try every subarray",
          body:
            "A subarray is turbulent when the comparison between adjacent elements flips at every step. The most literal plan: try every start `i` and every end `j`, and verify the definition for each candidate.\n\nA single element has no adjacent pair, so it is always turbulent - `best` starts at 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "[9, 4] passes: best = 2",
          body:
            "For `i = 0, j = 1` the helper's loop `for k in range(i + 1, j)` is empty - a pair has no inner triple that could fail. The check returns True and the length updates `best`.\n\nThe length of a subarray `i..j` is `j - i + 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1 − 0", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [{ name: "best", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "i = 0, j = 2: multiply the signs",
          body:
            "Now there is one `k` to check, `k = 1`. Compute each difference first: `4 - 9 = -5` and `2 - 4 = -2`, then multiply: `(-5) · (-2) = 10`.\n\nA negative product means the comparisons flip; anything else means they do not.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "visited", 1: "active", 2: "compare" },
              window: { from: 0, to: 2 },
              connectors: [
                { from: 0, to: 1, label: "−5", tone: "amber" },
                { from: 1, to: 2, label: "−2", tone: "amber" },
              ],
            },
            { kind: "calc", left: "−5", op: "×", right: "−2", result: "10" },
          ],
        },
        {
          title: "10 ≥ 0 → reject [9, 4, 2]",
          body:
            "The product is not negative: 9 → 4 falls and 4 → 2 falls again, so the pattern never flips. The helper returns `False` for this `j`.\n\nEvery longer subarray starting at 0 still contains 9, 4, 2, so `i = 0` is done. `best` stays 2 and `i` moves to 1.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "out", 1: "out", 2: "out" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "10",
              op: "≥",
              right: "0",
              result: "true",
              verdict: "too-big",
              verdictText: "not a flip → return False",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 1: the window [4, 2, 10, 7, 8]",
          body:
            "After the reset, the start is 1. For `j = 5` the helper checks `k = 2, 3, 4`. First `k = 2`: `(2 - 4) · (10 - 2) = (-2) · 8 = -16`. Then `k = 3`: `(10 - 2) · (7 - 10) = 8 · (-3) = -24`.\n\nBoth products are negative, so both comparisons flip.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "visited", 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 1, to: 5 },
              connectors: [
                { from: 1, to: 2, label: "−2", tone: "amber" },
                { from: 2, to: 3, label: "8", tone: "amber" },
                { from: 3, to: 4, label: "−3", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              left: "−2",
              op: "×",
              right: "8",
              result: "−16",
              verdict: "match",
              verdictText: "−16 < 0 → flips",
            },
            {
              kind: "calc",
              left: "8",
              op: "×",
              right: "−3",
              result: "−24",
              verdict: "match",
              verdictText: "−24 < 0 → flips",
            },
          ],
        },
        {
          title: "k = 4: (-3) · 1 = -3 → accept",
          body:
            "The last product is `(7 - 10) · (8 - 7) = (-3) · 1 = -3`, also negative. All three products are negative, so `[4, 2, 10, 7, 8]` is turbulent.\n\nIts length is 5, which beats 2 - `best` becomes 5.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
              connectors: [{ from: 4, to: 5, label: "1", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "−3",
              op: "×",
              right: "1",
              result: "−3",
              verdict: "match",
              verdictText: "−3 < 0 → alternating",
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "5", state: "found" }],
            },
          ],
        },
        {
          title: "The equal pair: 1 · 0 = 0",
          body:
            "Still `i = 1`, now `j = 6`. At `k = 5`: `(8 - 7) · (8 - 8) = 1 · 0 = 0`. A zero difference means two equal neighbours, and equality never alternates with anything.\n\nThe product is not negative, so this candidate is rejected too - no subarray containing both 8s can be turbulent.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 4: "visited", 5: "active", 6: "compare" },
              window: { from: 1, to: 6 },
              connectors: [
                { from: 4, to: 5, label: "1" },
                { from: 5, to: 6, label: "0", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "0",
              result: "0",
              verdict: "too-big",
              verdictText: "0 ≥ 0 → not turbulent",
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "Every other candidate was rejected or shorter - the double fall 9 > 4 > 2 and the equal 8, 8 cap every longer window. The best turbulent subarray is `[4, 2, 10, 7, 8]`.\n\nReturn 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            { kind: "answer", label: "return", value: "5", sub: "[4, 2, 10, 7, 8]" },
          ],
        },
      ],
    },
    {
      id: "window-reset",
      name: "Sliding window reset",
      tagline: "Keep one turbulent window and move its start forward only when the next comparison fails to flip.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 1, start = 0",
        "for i in 1..n-1:",
        "    if A[i] == A[i-1]:",
        "        start = i",
        "    elif i >= 2 and (A[i]-A[i-1]) * (A[i-1]-A[i-2]) > 0:",
        "        start = i - 1",
        "    best = max(best, i - start + 1)",
        "return best",
      ],
      code: `def longest_turbulent(A):
    best = 1
    start = 0
    for i in range(1, len(A)):
        if A[i] == A[i-1]:
            start = i
        elif i >= 2 and (A[i] - A[i-1]) * (A[i-1] - A[i-2]) > 0:
            start = i - 1
        best = max(best, i - start + 1)
    return best`,
      steps: [
        {
          title: "One window that never restarts",
          body:
            "Instead of rescanning, keep a single window `[start..i]` that is always turbulent. When the next comparison does not flip, drop the stale left part by moving `start`.\n\n`start = 0`, `best = 1`: a single element is turbulent.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 4 ≠ 9, window [9, 4]",
          body:
            "The first pair is unequal. There is no `i >= 2` sign test to run yet, so nothing resets and the window length is `i - start + 1 = 1 - 0 + 1 = 2`.\n\n`best = max(1, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1 − 0", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2: (-2) · (-5) = 10 > 0",
          body:
            "Now the sign test runs. The last difference is `A[2] - A[1] = 2 - 4 = -2`, the previous one is `A[1] - A[0] = 4 - 9 = -5`, and their product is `(-2) · (-5) = 10`.\n\nA positive product means both steps go the same direction - the alternating pattern is broken.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "visited", 1: "compare", 2: "active" },
              window: { from: 0, to: 2 },
              connectors: [
                { from: 0, to: 1, label: "−5", tone: "amber" },
                { from: 1, to: 2, label: "−2", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              left: "−2",
              op: "×",
              right: "−5",
              result: "10",
              verdict: "too-big",
              verdictText: "10 > 0 → same direction",
            },
          ],
        },
        {
          title: "Reset start = i - 1 = 1",
          body:
            "The longest turbulent window ending at index 2 is just `[4, 2]`, so `start` jumps to `i - 1 = 1`.\n\nLength `2 - 1 + 1 = 2`, so `best` stays 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "out", 1: "found", 2: "found" },
              pointers: [
                { name: "start", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "2 − 1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1", state: "active" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 8 · (-2) = -16 < 0 → extend",
          body:
            "The next step is `10 > 2`, a rise after a fall. Product `(10 - 2) · (2 - 4) = 8 · (-2) = -16` is negative - the comparison flipped, so the window grows instead of resetting.\n\nLength `3 - 1 + 1 = 3` → `best = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "visited", 2: "visited", 3: "active" },
              window: { from: 1, to: 3 },
              connectors: [
                { from: 1, to: 2, label: "−2" },
                { from: 2, to: 3, label: "8", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: "×",
              right: "−2",
              result: "−16",
              verdict: "match",
              verdictText: "−16 < 0 → flips → extend",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 5: 1 · (-3) = -3 → best = 5",
          body:
            "At `i = 4` the product `(-3) · 8 = -24` kept the window growing to 4. At `i = 5`: `(8 - 7) · (7 - 10) = 1 · (-3) = -3`, negative again.\n\nLength `5 - 1 + 1 = 5` → `best = 5`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              window: { from: 1, to: 5 },
              connectors: [
                { from: 3, to: 4, label: "−3" },
                { from: 4, to: 5, label: "1", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "−3",
              result: "−3",
              verdict: "match",
              verdictText: "−3 < 0 → flips → extend",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 6: 8 - 8 = 0 → restart",
          body:
            "Equal neighbours give difference 0. The `if` catches it before any sign test: `start` jumps to 6 and the window collapses to `[8]`.\n\nLength 1, so `best` stays 5.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 5: "out", 6: "active" },
              pointers: [
                { name: "start", index: 6 },
                { name: "i", index: 6, tone: "mint" },
              ],
              window: { from: 6, to: 6 },
            },
            { kind: "calc", left: "8", op: "−", right: "8", result: "0", verdictText: "equal → restart at i" },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The tail `[8, 1, 9]` only reaches length 3, so 5 stands. One pass over the array with O(1) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "sign-runs",
      name: "Sign-run counter",
      tagline: "Track the longest run ending in an up-step and in a down-step - each new sign extends the opposite one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "up = down = 1, best = 1",
        "for i in 1..n-1:",
        "    if A[i] > A[i-1]:",
        "        up = down + 1",
        "        down = 1",
        "    elif A[i] < A[i-1]:",
        "        down = up + 1",
        "        up = 1",
        "    else:",
        "        up = down = 1",
        "    best = max(best, up, down)",
        "return best",
      ],
      code: `def longest_turbulent(A):
    up = down = 1
    best = 1
    for i in range(1, len(A)):
        if A[i] > A[i-1]:
            up = down + 1
            down = 1
        elif A[i] < A[i-1]:
            down = up + 1
            up = 1
        else:
            up = down = 1
        best = max(best, up, down)
    return best`,
      steps: [
        {
          title: "Two counters: up and down",
          body:
            "`up` is the longest turbulent run ending at `i` whose last comparison went up; `down` is the same for a last comparison going down. Both start at 1 (a single element).\n\nThe key recurrence: a rise can only extend a run that ended falling, so `up = down + 1` - and the other counter resets.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "1" },
                { name: "down", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 4 < 9 → down = 2",
          body:
            "Compute the comparison first: `4 < 9` is true, so this step falls. A falling step extends the run that ended rising: `down = up + 1 = 1 + 1 = 2`, and `up` resets to 1.\n\n`best = max(1, 1, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "fall", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "<", right: "9", result: "true", verdictText: "falling" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "1" },
                { name: "down", value: "2", state: "active" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 2 < 4 → down = 2 again",
          body:
            "Another fall. `down = up + 1` - and `up` was reset to 1 on the previous step, so `down = 2`, not 3.\n\nThat reset is the whole trick: two falls in a row never form a turbulent run.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why not down + 1?",
            text: "down counted a run ending with a fall. Extending it with another fall would repeat the same direction, which is exactly what turbulence forbids.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "fall", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "<", right: "4", result: "true", verdictText: "falling" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "1" },
                { name: "down", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 10 > 2 → up = down + 1 = 3",
          body:
            "Now the step rises. The run ending at 2 was falling with length 2 (`[4, 2]`), so the rise extends it: `up = 2 + 1 = 3` for `[4, 2, 10]`. `down` resets to 1.\n\n`best = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 1, to: 3 },
              connectors: [
                { from: 1, to: 2, label: "fall" },
                { from: 2, to: 3, label: "rise", tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: ">", right: "2", result: "true", verdictText: "rising" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "3", state: "active" },
                { name: "down", value: "1" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 7 < 10 → down = 4",
          body:
            "A fall after a rise: `down = up + 1 = 3 + 1 = 4` for `[4, 2, 10, 7]`, and `up` resets to 1. `best` becomes 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "7", op: "<", right: "10", result: "true", verdictText: "falling" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "1" },
                { name: "down", value: "4", state: "active" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 8 > 7 → up = 5",
          body:
            "One more rise: `up = down + 1 = 4 + 1 = 5` for the full `[4, 2, 10, 7, 8]`. `down` resets and `best = 5` - the answer is already locked in.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 1, to: 5 },
            },
            { kind: "calc", left: "8", op: ">", right: "7", result: "true", verdictText: "rising" },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "5", state: "active" },
                { name: "down", value: "1" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 6: 8 == 8 → reset both",
          body:
            "Equal neighbours match neither branch, so the `else` sets `up = down = 1` - the run restarts at the second 8.\n\n`best` stays 5.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 5: "out", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "8", op: "−", right: "8", result: "0", verdictText: "equal → restart" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "1" },
                { name: "down", value: "1" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The tail `[8, 1, 9]` only reaches `up = 3`. Every element was processed once with O(1) work - O(n) time, O(1) space.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [9, 4, 2, 10, 7, 8, 8, 1, 9],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 1, to: 5 },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

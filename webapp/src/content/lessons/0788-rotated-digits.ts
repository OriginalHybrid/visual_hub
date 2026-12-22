import type { Lesson } from "../../lib/types";

export const rotatedDigits: Lesson = {
  question: 788,
  statement:
    "A number is **good** if every digit survives a 180° rotation and at least one digit changes: `0, 1, 8` map to themselves, `2 ↔ 5` and `6 ↔ 9` swap, and `3, 4, 7` cannot be rotated at all. Given `n`, count the good numbers in `[1, n]`.",
  example: {
    input: "n = 10",
    output: "4",
    explanation:
      "2, 5, 6 and 9 rotate to 5, 2, 9 and 6 - all different. 1, 8 and 10 keep the same digits, and 3, 4, 7 cannot be rotated.",
  },
  tags: ["Math", "Dynamic Programming", "Digit DP"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every number",
      tagline: "Judge each number by its set of digits: reject the unrotatable ones, count the ones that change.",
      time: "O(n log n)",
      space: "O(log n)",
      pseudocode: [
        "invalid, diff = {3, 4, 7}, {2, 5, 6, 9}",
        "count = 0",
        "for x in 1..n:",
        "    digits = set of digits of x",
        "    if digits contains 3, 4 or 7: skip",
        "    if digits contains 2, 5, 6 or 9:",
        "        count += 1",
        "return count",
      ],
      code: `def rotated_digits(n):
    invalid, diff = set("347"), set("2569")
    count = 0
    for x in range(1, n + 1):
        digits = set(str(x))
        if digits & invalid:
            continue
        if digits & diff:
            count += 1
    return count`,
      steps: [
        {
          title: "Which digits survive a 180° turn?",
          body:
            "Rotating one digit: `0, 1, 8` stay themselves, `2 ↔ 5` and `6 ↔ 9` swap, and `3, 4, 7` have no valid rotation.\n\nA number is **good** when every digit survives and at least one digit changes. That depends only on the *set* of digits, so each number is judged in a single scan.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: {
                0: "visited",
                1: "visited",
                2: "found",
                3: "out",
                4: "out",
                5: "found",
                6: "found",
                7: "out",
                8: "visited",
                9: "found",
              },
              caption: "green = changes · grey = same · red = cannot rotate",
            },
            { kind: "vars", items: [{ name: "n", value: "10" }] },
          ],
        },
        {
          title: "x = 1: digit 1 maps to itself",
          body: "Digits `{1}`: nothing invalid, but `1 → 1` - no digit changes. 1 is not good.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "digits", value: "{1}" }, { name: "changed", value: "no" }] },
          ],
        },
        {
          title: "x = 2: digit 2 → 5, count it",
          body: "`2` rotates to `5`, a different digit, and nothing is invalid. `count = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "muted", 1: "found" },
            },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "digits", value: "{2}" }, { name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 3: digit 3 cannot rotate",
          body: "`3` has no rotated form, so 3 is rejected instantly - one bad digit kills the number. `4` and `7` fail the same test.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "muted", 1: "found", 2: "out" },
            },
            { kind: "vars", items: [{ name: "x", value: "3" }, { name: "digits", value: "{3}" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "x = 5 and 6 are good too",
          body: "`5 → 2` and `6 → 9`: both change, both valid. `count` climbs from 1 to 3.\n\nNotice that 4 was skipped without any work - the invalid check short-circuits it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "muted", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "checked", value: "5, 6" }, { name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "x = 8: unchanged again",
          body: "`8 → 8` is valid but identical - the same verdict as 1. `count` stays 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "muted", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found", 6: "out", 7: "active" },
            },
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "digits", value: "{8}" }, { name: "changed", value: "no" }] },
          ],
        },
        {
          title: "x = 9: 9 → 6, count = 4",
          body: "`9` rotates to `6`. The last single digit is the fourth good number.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "muted", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found", 6: "out", 7: "muted", 8: "found" },
            },
            { kind: "vars", items: [{ name: "x", value: "9" }, { name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "x = 10: valid but unchanged",
          body:
            "Digits `{1, 0}`: both rotate to themselves, so no digit changes and 10 is not good - LeetCode's own note says 1 and 10 remain unchanged after rotating.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "muted", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found", 6: "out", 7: "muted", 8: "found", 9: "active" },
            },
            { kind: "vars", items: [{ name: "x", value: "10" }, { name: "digits", value: "{0, 1}" }, { name: "changed", value: "no" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The good numbers up to 10 are `2, 5, 6, 9`.\n\nEach number costs O(number of digits), so the whole scan is O(n log n) - fine for n = 10⁴, slow for n = 10⁹.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers 1..10",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "muted", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found", 6: "out", 7: "muted", 8: "found", 9: "muted" },
            },
            { kind: "answer", label: "return", value: "4", sub: "2, 5, 6, 9" },
          ],
        },
      ],
    },
    {
      id: "prefix-classification",
      name: "Prefix classification",
      tagline: "Classify each number once from its parent: extend a prefix by one digit and inherit its status.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [INVALID] * (n + 1)      # 0 invalid · 1 same · 2 changed",
        "dp[0] = SAME",
        "for prefix in 0..n // 10:",
        "    if dp[prefix] == INVALID: continue",
        "    for d in {0, 1, 8}:",
        "        if prefix * 10 + d <= n: dp[prefix * 10 + d] = max(SAME, dp[prefix])",
        "    for d in {2, 5, 6, 9}:",
        "        if prefix * 10 + d <= n: dp[prefix * 10 + d] = CHANGED",
        "return number of CHANGED entries",
      ],
      code: `def rotated_digits(n):
    INVALID, SAME, CHANGED = 0, 1, 2
    dp = [INVALID] * (n + 1)
    dp[0] = SAME
    for prefix in range(n // 10 + 1):
        if dp[prefix] == INVALID:
            continue
        for d in (0, 1, 8):
            if prefix * 10 + d <= n:
                dp[prefix * 10 + d] = max(SAME, dp[prefix])
        for d in (2, 5, 6, 9):
            if prefix * 10 + d <= n:
                dp[prefix * 10 + d] = CHANGED
    return dp.count(CHANGED)`,
      steps: [
        {
          title: "dp[x] = the status of x",
          body:
            "Three codes: `0` invalid, `1` rotates to itself, `2` rotates to a different number. A child `prefix * 10 + d` inherits the prefix's code, upgraded by the new digit.\n\nThe seed `dp[0] = 1` treats the empty prefix as unchanged.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "codes",
              entries: [
                { key: "0", value: "invalid" },
                { key: "1", value: "same" },
                { key: "2", value: "changed", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Prefix 0 + {0, 1, 8} stays SAME",
          body:
            "Appending a self-rotating digit keeps the code: `dp[0] = dp[1] = dp[8] = max(1, dp[0]) = 1`. Each child is checked against `n` first - all three are ≤ 10.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "visited", 1: "found", 8: "found" },
            },
            { kind: "vars", items: [{ name: "prefix", value: "0" }, { name: "d", value: "0, 1, 8" }] },
          ],
        },
        {
          title: "Prefix 0 + {2, 5, 6, 9} becomes CHANGED",
          body:
            "A changing digit forces code 2: `dp[2] = dp[5] = dp[6] = dp[9] = 2`. These are exactly the four good numbers below 10.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0, 0, 2, 2, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 2: "found", 5: "found", 6: "found", 9: "found", 0: "visited", 1: "visited", 8: "visited" },
            },
            { kind: "hash", label: "good so far", entries: [{ key: "2", value: "changed", state: "found" }, { key: "5", value: "changed", state: "found" }, { key: "6", value: "changed", state: "found" }, { key: "9", value: "changed", state: "found" }] },
          ],
        },
        {
          title: "Prefix 1 + 0 = 10 fits",
          body:
            "`dp[1] = 1`, and `1 * 10 + 0 = 10 ≤ 10`, so `dp[10] = max(1, dp[1]) = 1`.\n\nChildren 11 and 18 are over `n` and are silently skipped.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0, 0, 2, 2, 0, 1, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 1: "active", 10: "found" },
            },
            { kind: "vars", items: [{ name: "prefix", value: "1" }, { name: "prefix * 10 + d", value: "10 ≤ 10 ✓" }] },
          ],
        },
        {
          title: "Changing children of 1 are too big",
          body: "`12, 15, 16, 19` all exceed 10, so the range guard rejects every one of them.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0, 0, 2, 2, 0, 1, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 1: "active", 10: "found" },
            },
            {
              kind: "hash",
              label: "rejected · > n",
              entries: [
                { key: "12", value: "skip", state: "muted" },
                { key: "15", value: "skip", state: "muted" },
                { key: "16", value: "skip", state: "muted" },
                { key: "19", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Prefix 2: children out of range",
          body:
            "`dp[2] = 2`, but 20..29 are all > 10. And `dp[3] = 0` (invalid) makes prefix 3 hit the `continue` - its children are never even looked at.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0, 0, 2, 2, 0, 1, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 2: "active", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "prefix", value: "2" }, { name: "children", value: "20..29 > 10" }] },
          ],
        },
        {
          title: "Count the 2s: 4",
          body:
            "`dp = [1,1,2,0,0,2,2,0,1,2,1]` - entries 2, 5, 6 and 9 hold code 2. Return 4.\n\nEvery number is classified once by its parent: O(n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [1, 1, 2, 0, 0, 2, 2, 0, 1, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 2: "found", 5: "found", 6: "found", 9: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "dp[2], dp[5], dp[6], dp[9]" },
          ],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP",
      tagline: "Count digit strings ≤ n with a state of (position, tight, changed) - only a handful of states exist.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "digits = digits of n",
        "dp(i, tight, changed):",
        "    if i == len(digits): return 1 if changed else 0",
        "    limit = digits[i] if tight else 9",
        "    total = 0",
        "    for d in 0..limit:",
        "        if d in {3, 4, 7}: continue",
        "        total += dp(i + 1, tight and d == digits[i], changed or d in {2, 5, 6, 9})",
        "    return total",
        "return dp(0, True, False)",
      ],
      code: `def rotated_digits(n):
    digits = [int(c) for c in str(n)]
    invalid, diff = {3, 4, 7}, {2, 5, 6, 9}

    def dp(i, tight, changed):
        if i == len(digits):
            return 1 if changed else 0
        total = 0
        limit = digits[i] if tight else 9
        for d in range(limit + 1):
            if d in invalid:
                continue
            total += dp(i + 1, tight and d == digits[i], changed or d in diff)
        return total

    return dp(0, True, False)`,
      steps: [
        {
          title: "Count digit strings, not numbers",
          body:
            "Pad every number to `len(str(n))` digits with leading zeros. `0` rotates to itself, so padding never changes whether a number is good.\n\nThen count strings that never exceed n, use only valid digits, and contain at least one changed digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits of n", values: [1, 0], indexLabels: [0, 1] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "padded 2", value: '"0 2"' },
                { name: "padded 10", value: '"1 0"' },
              ],
            },
          ],
        },
        {
          title: "State: (i, tight, changed)",
          body:
            "`tight` means the prefix equals n's prefix, so the next digit is capped by `digits[i]`. `changed` means some digit already rotates to a different one. At most `len · 2 · 2` states, each trying 10 digits.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dp", args: "i=0 · tight=True · changed=False", state: "active" }] },
            { kind: "vars", items: [{ name: "digits", value: "[1, 0]" }] },
          ],
        },
        {
          title: "d = 0: valid, unchanged, now loose",
          body:
            "At `i = 0` the cap is `digits[0] = 1`. Try d=0: not in `{3,4,7}`, and not in `{2,5,6,9}`, so `changed` stays False. Because `0 < 1`, `tight` becomes False and the rest is free.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "i=1 · tight=False · changed=False", state: "active" },
                { name: "dp", args: "i=0 · tight=True · changed=False", state: "waiting" },
              ],
            },
            { kind: "calc", label: "tight update", left: "0", op: "<", right: "1", result: "False", verdictText: "loose from here on" },
          ],
        },
        {
          title: "Free at i = 1: 4 good digits",
          body:
            "With `tight = False` the next digit can be anything. Valid digits are `{0,1,2,5,6,8,9}`, and `{2,5,6,9}` change the number - four completions: 02, 05, 06, 09, which are the numbers 2, 5, 6, 9.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "d at i = 1",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "out", 4: "out", 5: "found", 6: "found", 7: "out", 8: "visited", 9: "found" },
              caption: "green = changed · grey = same · red = invalid",
            },
            { kind: "vars", items: [{ name: "completions", value: "4", state: "found" }, { name: "total so far", value: "4" }] },
          ],
        },
        {
          title: "d = 1: tight stays True",
          body: "Back at i=0: d=1 equals `digits[0]`, so `tight` remains True and the next digit is capped at `digits[1] = 0`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "i=1 · tight=True · changed=False", state: "active" },
                { name: "dp", args: "i=0 · tight=True · changed=False", state: "waiting" },
              ],
            },
            { kind: "calc", label: "tight update", left: "1", op: "==", right: "1", result: "True", verdictText: "still capped by n" },
          ],
        },
        {
          title: "Cap 0 → base case returns 0",
          body:
            "With the cap at 0 only `d = 0` is tried: valid, but unchanged. The recursion reaches `i = 2` with `changed = False`, and the base case returns 0.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "i=2 · changed=False → 0", state: "returning" },
                { name: "dp", args: "i=1 · tight=True · changed=False", state: "waiting" },
                { name: "dp", args: "i=0 · tight=True · changed=False", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Total 4 + 0 = 4",
          body:
            "The d=0 branch contributed 4, the d=1 branch 0. Return 4.\n\nOnly a handful of states are visited: O(log n · 2 · 2 · 10) time with O(1) extra space - independent of how large n is.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "branches from dp(0, True, False)", left: "4", op: "+", right: "0", result: "4", verdict: "match", verdictText: "answer" },
            { kind: "answer", label: "return", value: "4", sub: "O(log n) · no loop over numbers" },
          ],
        },
      ],
    },
  ],
};

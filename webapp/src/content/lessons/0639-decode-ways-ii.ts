import type { Lesson } from "../../lib/types";

export const decodeWaysII: Lesson = {
  question: 639,
  statement:
    "A message of uppercase letters is encoded as digits with `A = 1, B = 2, … Z = 26`, but some digits were replaced by `'*'`, which stands for any digit `1`–`9`. Given the string `s` of digits and `'*'`, return the number of ways to decode it, modulo `10⁹ + 7`. A `'0'` cannot stand alone and `'06'` is not `6`.",
  example: {
    input: 's = "*"',
    output: "9",
    explanation: "The single '*' can be any of 1…9, i.e. A…I. For comparison, s = \"1*\" has 18 decodings.",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "At each index take one character or two, count the wildcard options by hand, and add the results.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "def one(ch):",
        "    if ch == '*': return 9",
        "    return 0 if ch == '0' else 1",
        "def two(a, b):",
        "    if a == '*' and b == '*': return 15",
        "    if a == '*': return 2 if b <= '6' else 1",
        "    if b == '*': return 9 if a == '1' else 6 if a == '2' else 0",
        "    return 1 if 10 <= int(a + b) <= 26 else 0",
        "def ways(i):",
        "    if i == len(s): return 1",
        "    total = one(s[i]) * ways(i + 1)",
        "    if i + 1 < len(s):",
        "        total += two(s[i], s[i + 1]) * ways(i + 2)",
        "    return total",
        "return ways(0) % (10**9 + 7)",
      ],
      code: `def num_decodings(s):
    MOD = 10**9 + 7
    def one(ch):
        if ch == '*':
            return 9
        return 0 if ch == '0' else 1
    def two(a, b):
        if a == '*' and b == '*':
            return 15
        if a == '*':
            return 2 if b <= '6' else 1
        if b == '*':
            return 9 if a == '1' else 6 if a == '2' else 0
        return 1 if 10 <= int(a + b) <= 26 else 0
    def ways(i):
        if i == len(s):
            return 1
        total = one(s[i]) * ways(i + 1)
        if i + 1 < len(s):
            total += two(s[i], s[i + 1]) * ways(i + 2)
        return total
    return ways(0) % MOD`,
      steps: [
        {
          title: "ways(0): one digit '1' → recurse",
          body:
            "`ways(i)` counts the decodings of the suffix `s[i:]`. The official sample is `s = \"*\"`, but a single `'*'` only ever uses the one-digit rule - so we follow `s = \"1*\"` (answer 18) to see both branches.\n\nAt `i = 0`, `'1'` is not `'0'`, so it contributes one letter: `total = 1 · ways(1)`. The recursive call must finish before we can go on.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "one-digit ways", left: "'1'", op: "≠", right: "'0'", result: "True", verdict: "match", verdictText: "1 letter: A" },
            { kind: "vars", items: [{ name: "total", value: "1 · ways(1)" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1)", args: "suffix '*'", state: "active" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(1): '*' is worth 9",
          body:
            "Inside `ways(1)`, the current character is `'*'`. A star can be any digit from 1 to 9, and each is a different letter - so `one('*') = 9`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "one('*')", left: "'*'", op: "→", right: "1…9", result: "9", verdictText: "any digit 1–9 → 9 letters" },
          ],
        },
        {
          title: "ways(1): total = 9 · ways(2)",
          body: "So the one-digit branch is `9 · ways(2)` - nine possible letters, each followed by the decodings of the suffix after it.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "9", op: "×", right: "ways(2)", result: "9 · ways(2)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2)", args: "empty suffix", state: "active" },
                { name: "ways(1)", args: "waiting", state: "waiting" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(2): base case → 1",
          body:
            "`i == len(s)` is `2 == 2` → true. The empty suffix has exactly one decoding - the empty one - so return 1.\n\nThat value now flows back up the stack.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "len(s)", value: "2" }, { name: "i == len(s)", value: "true", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2)", args: "return 1", state: "returning" },
                { name: "ways(1)", args: "waiting", state: "waiting" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(1): total = 9 · 1 = 9",
          body: "`ways(2)` returned 1, so the multiplication resolves: `9 · 1 = 9`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [{ kind: "calc", left: "9", op: "×", right: "1", result: "9" }],
        },
        {
          title: "ways(1): no pair → return 9",
          body:
            "`i + 1 < len(s)` is `2 < 2` → false, so there is no two-digit branch. `ways(1)` returns 9 - the suffix `\"*\"` alone has nine decodings.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "vars", items: [{ name: "i + 1 < len(s)", value: "2 < 2 → false", state: "muted" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1)", args: "return 9", state: "returning" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(0): total = 1 · 9 = 9",
          body: "The first recursive call returned 9, so `ways(0)` has `total = 1 · 9 = 9` from the one-digit branch.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "9", result: "9" },
          ],
        },
        {
          title: "The pair '1*': 11…19 → 9",
          body:
            "Now the two-digit branch. `i + 1 < len(s)` is true, so `two('1', '*')` runs: the first digit is `'1'` and the second is wild, giving `11 … 19` - nine letters (K…S).\n\nThe other wildcard cases follow the same idea: `'*'` with a digit `b` gives 2 options when `b <= '6'` (e.g. 1b and 2b) and 1 otherwise; two stars give `9 + 6 = 15`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "two('1','*')", left: "'1' + '*'", op: "→", right: "11…19", result: "9" },
          ],
        },
        {
          title: "total += 9 · ways(2) → 18",
          body:
            "Add the pair branch: `total += 9 · ways(2)`. But `ways(2)` was never cached - it runs again and returns 1 - so `total = 9 + 9 = 18`.\n\nThat repeated call is the weakness of plain recursion: the same suffix is solved over and over.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "9", result: "18" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2)", args: "computed again → 1", state: "returning" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 18",
          body:
            "`ways(0)` returns 18, and `18 % (10⁹ + 7)` is still 18. The 18 decodings are the 9 one-digit ones (A followed by I…S) plus the 9 pair ones (K…S).\n\nFor the official sample `s = \"*\"` the same code returns 9, since there is no second character.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "decodings",
              values: ["A I", "A J", "…", "A S", "K", "L", "…", "S"],
              states: { 0: "found", 4: "found" },
              caption: "9 single-digit + 9 two-digit = 18",
            },
            { kind: "answer", label: "return", value: "18", sub: 's = "1*" · the sample "*" gives 9' },
          ],
        },
      ],
    },
    {
      id: "dp-array",
      name: "DP array with wildcard cases",
      tagline: "dp[i] = decodings of the first i characters: one-digit ways times dp[i-1] plus pair ways times dp[i-2].",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = 1",
        "for i in 1..n:",
        "    dp[i] = one(s[i-1]) * dp[i-1]",
        "    if i >= 2:",
        "        pair = two(s[i-2], s[i-1])",
        "        dp[i] += pair * dp[i-2]",
        "    dp[i] %= MOD",
        "return dp[n]",
      ],
      code: `def num_decodings(s):
    MOD = 10**9 + 7
    def two(a, b):
        if a == '*' and b == '*': return 15
        if a == '*': return 2 if b <= '6' else 1
        if b == '*': return 9 if a == '1' else 6 if a == '2' else 0
        return 1 if 10 <= int(a + b) <= 26 else 0
    n = len(s)
    dp = [1] + [0] * n
    for i in range(1, n + 1):
        c = s[i - 1]
        dp[i] = (9 if c == '*' else 0 if c == '0' else 1) * dp[i - 1]
        if i >= 2:
            dp[i] += two(s[i - 2], c) * dp[i - 2]
        dp[i] %= MOD
    return dp[n]`,
      steps: [
        {
          title: "dp[0] = 1 · the empty prefix",
          body:
            "Now fill a table instead of recursing. `dp[i]` = number of decodings of the first `i` characters. The empty prefix has exactly one decoding, which makes every later addition work: `dp[0] = 1`.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0],
              indexLabels: [0, 1, 2],
              states: { 0: "found" },
              caption: "dp[i] = ways to decode the first i characters",
            },
          ],
        },
        {
          title: "i = 1: one('1') = 1 → dp[1] = 1",
          body:
            "`s[0] = '1'` is a plain digit, not zero, so it can stand alone: `dp[1] = 1 · dp[0] = 1 · 1 = 1`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "dp[0] = 1", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0],
              indexLabels: [0, 1, 2],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "i = 1: no pair to check",
          body: "`i >= 2` is `1 >= 2` → false, so the two-digit branch is skipped. `dp[1]` stays 1.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [{ kind: "vars", items: [{ name: "i", value: "1" }, { name: "i >= 2", value: "false", state: "muted" }] }],
        },
        {
          title: "i = 2: one('*') = 9 → dp[2] = 9",
          body:
            "`s[1] = '*'` can be any digit 1–9, so the one-digit branch contributes `9 · dp[1] = 9 · 1 = 9`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "9", op: "×", right: "dp[1] = 1", result: "9" },
            { kind: "array", label: "dp", values: [1, 1, 9], indexLabels: [0, 1, 2], states: { 2: "active" } },
          ],
        },
        {
          title: "i = 2: two('1','*') = 9",
          body:
            "`i >= 2` is true, so the pair `s[0:2] = '1*'` is counted. `'1'` followed by any digit is `11…19` → 9 valid letters. First compute the pair count…",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "pair", left: "'1' + '*'", op: "→", right: "11…19", result: "9" },
          ],
        },
        {
          title: "…then dp[2] += 9 · dp[0] → 18",
          body:
            "Add the pair branch: `dp[2] = 9 + 9 · dp[0] = 9 + 9 = 18`. Each pair decoding is followed by the decodings of everything before the pair (`dp[0] = 1`).",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "9 · 1", result: "18" },
            { kind: "array", label: "dp", values: [1, 1, 18], indexLabels: [0, 1, 2], states: { 2: "active" } },
          ],
        },
        {
          title: "i = 2: 18 % MOD = 18",
          body:
            "The counts explode on long strings, so every entry is reduced modulo `10⁹ + 7` right away. `18 < 10⁹ + 7`, so nothing changes here.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [{ kind: "calc", left: "18", op: "%", right: "10⁹ + 7", result: "18" }],
        },
        {
          title: "Return dp[2] = 18",
          body:
            "The last entry is the answer for the whole string. Every i does O(1) work, so the table takes O(n) time.\n\nBut each entry only reads the two before it - the table could be two variables. That is the next approach.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "array", label: "dp", values: [1, 1, 18], indexLabels: [0, 1, 2], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "18", sub: 's = "1*" · O(n) time, O(n) space' },
          ],
        },
      ],
    },
    {
      id: "rolling-vars",
      name: "Rolling variables",
      tagline: "dp[i] only reads dp[i-1] and dp[i-2] - keep those two numbers and the table disappears.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev2, prev1 = 1, one(s[0])",
        "for i in 2..n:",
        "    cur = one(s[i-1]) * prev1",
        "    cur += two(s[i-2], s[i-1]) * prev2",
        "    prev2, prev1 = prev1, cur % MOD",
        "return prev1",
      ],
      code: `def num_decodings(s):
    MOD = 10**9 + 7
    def one(ch):
        return 9 if ch == '*' else 0 if ch == '0' else 1
    def two(a, b):
        if a == '*' and b == '*': return 15
        if a == '*': return 2 if b <= '6' else 1
        if b == '*': return 9 if a == '1' else 6 if a == '2' else 0
        return 1 if 10 <= int(a + b) <= 26 else 0
    prev2, prev1 = 1, one(s[0])
    for i in range(2, len(s) + 1):
        cur = one(s[i - 1]) * prev1
        cur += two(s[i - 2], s[i - 1]) * prev2
        prev2, prev1 = prev1, cur % MOD
    return prev1`,
      steps: [
        {
          title: "prev2 = dp[0], prev1 = dp[1]",
          body:
            "In the table, `dp[i]` is computed from `dp[i-1]` and `dp[i-2]` only - older entries are never read again. So keep just two variables: `prev2 = dp[i-2] = 1` and `prev1 = dp[i-1] = one('1') = 1`.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "*"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev2 (dp[0])", value: "1" },
                { name: "prev1 (dp[1])", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: cur = one('*') · prev1 = 9",
          body:
            "For the next position: the one-digit branch is `one(s[1]) · prev1 = 9 · 1 = 9`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "9", op: "×", right: "prev1 = 1", result: "9" },
            { kind: "vars", items: [{ name: "cur", value: "9", state: "active" }] },
          ],
        },
        {
          title: "i = 2: cur += two('1','*') · prev2",
          body:
            "The pair `'1*'` counts 9 letters (`11…19`), so add `9 · prev2 = 9 · 1 = 9`: `cur = 9 + 9 = 18`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "pair", left: "'1' + '*'", op: "→", right: "11…19", result: "9" },
            { kind: "calc", left: "9", op: "+", right: "9 · 1", result: "18" },
          ],
        },
        {
          title: "Slide: prev2 = 1, prev1 = 18",
          body:
            "Shift the window: the old `prev1` becomes `prev2`, and `cur % MOD = 18` becomes the new `prev1`. The whole dp array is now represented by two numbers.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev2 (dp[1])", value: "1" },
                { name: "prev1 (dp[2])", value: "18", state: "found" },
              ],
            },
            { kind: "calc", left: "18", op: "%", right: "10⁹ + 7", result: "18" },
          ],
        },
        {
          title: "Return prev1 = 18",
          body:
            "The loop is done (`i` reached `n + 1 = 3`), so return `prev1 = 18`.\n\nSame recurrence as the table, same O(n) time - but O(1) space. For the official sample `s = \"*\"`, n = 1, the loop never runs and it returns `one('*') = 9`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "1" },
                { name: "prev1", value: "18", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "18", sub: 's = "1*" · O(n) time, O(1) space' },
          ],
        },
      ],
    },
  ],
};

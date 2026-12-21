import type { Lesson } from "../../lib/types";

export const decodeWays: Lesson = {
  question: 91,
  statement:
    "A message of uppercase letters is encoded as digits with `A = 1, B = 2, … Z = 26`. Given a string `s` of digits, return the number of ways to decode it back into letters. Every decoded piece must be a valid code: `'0'` cannot stand alone and `'06'` is not `6`.",
  example: {
    input: 's = "226"',
    output: "3",
    explanation: "'BZ' (2 26), 'VF' (22 6) and 'BBF' (2 2 6).",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "At each index take one digit or two, recurse on the rest, and add the results.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "def ways(i):",
        "    if i == len(s): return 1",
        "    if s[i] == '0': return 0",
        "    count = ways(i + 1)",
        "    if i + 1 < len(s) and 10 <= int(s[i:i+2]) <= 26:",
        "        count += ways(i + 2)",
        "    return count",
        "return ways(0)",
      ],
      code: `def num_decodings(s):
    def ways(i):
        if i == len(s):
            return 1
        if s[i] == '0':
            return 0
        count = ways(i + 1)
        if i + 1 < len(s) and 10 <= int(s[i:i + 2]) <= 26:
            count += ways(i + 2)
        return count
    return ways(0)`,
      steps: [
        {
          title: "ways(0): neither stop applies",
          body:
            "`ways(i)` counts the decodings of the suffix `s[i:]`. The base case is `i == len(s)` - an empty suffix has exactly one decoding, the empty one - and a leading `'0'` has none.\n\nAt `i = 0`: `0 == 3` is false and `s[0] = '2'` is not `'0'`, so we may take one digit and recurse: `count = ways(1)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "len(s)", value: "3" }, { name: "i == len(s)", value: "false", state: "muted" }] },
            { kind: "calc", left: "s[0]", op: "≠", right: "'0'", result: "True", verdict: "match", verdictText: "'2' can stand alone as B" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1)", args: "suffix '26'", state: "active" },
                { name: "ways(0)", args: "waiting for ways(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(1): again one digit first",
          body:
            "`i = 1`: `1 == 3` is false and `s[1] = '2'` is not `'0'` → `count = ways(2)`.\n\nNothing is added yet - every frame is frozen in the middle of its expression.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "s[1]", op: "≠", right: "'0'", result: "True", verdict: "match", verdictText: "'2' can stand alone as B" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2)", args: "suffix '6'", state: "active" },
                { name: "ways(1)", args: "waiting for ways(2)", state: "waiting" },
                { name: "ways(0)", args: "waiting for ways(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(2): last digit, still not zero",
          body:
            "`i = 2`: `s[2] = '6'` is not `'0'` → `count = ways(3)`.\n\nThe stack is now four frames deep and no addition has happened yet.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "s[2]", op: "≠", right: "'0'", result: "True", verdict: "match", verdictText: "'6' can stand alone as F" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(3)", args: "suffix ''", state: "active" },
                { name: "ways(2)", args: "waiting for ways(3)", state: "waiting" },
                { name: "ways(1)", args: "waiting for ways(2)", state: "waiting" },
                { name: "ways(0)", args: "waiting for ways(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(3): base case → return 1",
          body:
            "Now `i == len(s)` is `3 == 3` → **true**. Nothing is left to decode, and the empty suffix has one decoding, so return 1.\n\nThat 1 means 'the choices made so far form one complete decoding'.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "len(s)", value: "3" }, { name: "i == len(s)", value: "true", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(3)", args: "return 1", state: "returning" },
                { name: "ways(2)", args: "waiting", state: "waiting" },
                { name: "ways(1)", args: "waiting", state: "waiting" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(2): no two-digit branch → return 1",
          body:
            "Back in `ways(2)`: `count = ways(3) = 1`. The two-digit branch needs two characters, but `i + 1 < len(s)` is `3 < 3` → false, so there is nothing to add.\n\nReturn 1 - the suffix '6' decodes only as F.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "i + 1 < len(s)", value: "3 < 3 → false", state: "muted" }, { name: "return", value: "1" }] },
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
          title: "ways(1): compute the pair '26' → 26",
          body:
            "Back in `ways(1)`: `count = ways(2) = 1`. Now the two-digit branch: the pair is `s[1:3] = '26'`, worth `2 · 10 + 6 = 26`.\n\nCompute that number first - the decision about it comes next.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 1: "active", 2: "active" }, window: { from: 1, to: 2 } },
            { kind: "calc", label: "two-digit value", left: "2", op: "· 10 +", right: "6", result: "26" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1)", args: "count = 1 · checking '26'", state: "active" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(1): 26 ≤ 26 → add, return 2",
          body:
            "Is 26 a valid code? `10 ≤ 26 ≤ 26` → yes, it is Z. So `ways(1)` adds the second branch: `count += ways(3) = 1 + 1 = 2`.\n\nReturn 2 - the suffix '26' reads as `B F` or as `Z`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "26", op: "≤", right: "26", result: "True", verdict: "match", verdictText: "within 10…26 → Z" },
            { kind: "calc", label: "count += ways(3)", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1)", args: "return 2", state: "returning" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(0): '22' is valid too → 3",
          body:
            "Back in `ways(0)`: `count = ways(1) = 2`. The pair `s[0:2] = '22'` computes to `2 · 10 + 2 = 22`, and `22 ≤ 26` → valid (V).\n\nAdd: `count = 2 + ways(2) = 2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "active", 1: "active" }, window: { from: 0, to: 1 } },
            { kind: "calc", label: "two-digit value", left: "2", op: "· 10 +", right: "2", result: "22" },
            { kind: "calc", left: "22", op: "≤", right: "26", result: "True", verdict: "match", verdictText: "within 10…26 → V" },
            { kind: "calc", label: "count += ways(2)", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "The three decodings of '226' are BZ, VF and BBF.\n\nNotice `ways(2)` was computed twice - once for `ways(1)`, once for `ways(0)`. The recursion tree repeats itself and can double at every index; that is what the next approaches fix.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "the three decodings",
              values: ["2 26", "22 6", "2 2 6"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "BZ · VF · BBF" },
          ],
        },
      ],
    },
    {
      id: "memoization",
      name: "Memoization (top-down DP)",
      tagline: "Same recursion, but every suffix answer is cached the first time - repeated calls become lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "def ways(i):",
        "    if i == len(s): return 1",
        "    if s[i] == '0': return 0",
        "    if i in memo: return memo[i]",
        "    count = ways(i + 1)",
        "    if i + 1 < len(s) and 10 <= int(s[i:i+2]) <= 26:",
        "        count += ways(i + 2)",
        "    memo[i] = count",
        "    return count",
        "return ways(0)",
      ],
      code: `def num_decodings(s):
    memo = {}
    def ways(i):
        if i == len(s):
            return 1
        if s[i] == '0':
            return 0
        if i in memo:
            return memo[i]
        count = ways(i + 1)
        if i + 1 < len(s) and 10 <= int(s[i:i + 2]) <= 26:
            count += ways(i + 2)
        memo[i] = count
        return count
    return ways(0)`,
      steps: [
        {
          title: "ways(0): check memo → miss",
          body:
            "The logic is unchanged; a dictionary `memo` is added, keyed by the index `i`. Before doing any work, check whether this suffix was already solved.\n\n`memo` is empty, so the lookup misses and we recurse into `ways(1)`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "memo (i → ways)", entries: [], emptyHint: "nothing cached yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1)", args: "suffix '226'", state: "active" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(1): miss again",
          body:
            "`i = 1` is not in `memo` either - nothing has returned yet, so nothing has been stored. The stack looks exactly like the naive version so far.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "hash", label: "memo (i → ways)", entries: [], emptyHint: "still empty" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2)", args: "suffix '26'", state: "active" },
                { name: "ways(1)", args: "waiting", state: "waiting" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(2): miss, then the base case",
          body:
            "`i = 2` also misses. It calls `ways(3)`, which hits `i == len(s)` and returns 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "hash", label: "memo (i → ways)", entries: [], emptyHint: "still empty" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(3)", args: "i == 3 → return 1", state: "returning" },
                { name: "ways(2)", args: "waiting", state: "waiting" },
                { name: "ways(1)", args: "waiting", state: "waiting" },
                { name: "ways(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "ways(2) = 1 → memo[2] = 1",
          body:
            "`count = 1`, and `i + 1 < len(s)` is `3 < 3` → false, so no two-digit branch. Before returning, line 13 stores the answer: `memo[2] = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "count", left: "1", op: "+", right: "0", result: "1" },
            { kind: "hash", label: "memo (i → ways)", entries: [{ key: "2", value: "1", state: "new" }] },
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
          title: "ways(1): 26 is valid → memo[1] = 2",
          body:
            "`count = ways(2) = 1`. The pair '26' is `26 ≤ 26` → valid, so `count += ways(3) = 1 + 1 = 2`.\n\nStore it: `memo[1] = 2`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 1: "active", 2: "active" }, window: { from: 1, to: 2 } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo (i → ways)",
              entries: [
                { key: "2", value: "1" },
                { key: "1", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ways(0): ways(2) is a cache HIT",
          body:
            "`count = ways(1) = 2`. The pair '22' is valid, so we need `ways(2)` - and index 2 is already in `memo`.\n\nReturn 1 immediately: no new frames, no base cases, no work. `count = 2 + 1 = 3`, stored as `memo[0] = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "memo (i → ways)",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "1", value: "2" },
                { key: "0", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every index 0…2 was computed exactly once and reused afterwards - the exponential tree collapsed into a chain of n subproblems.\n\nO(n) time and O(n) cache space.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "0", value: "3", state: "found" },
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP array",
      tagline: "Fill dp from the end: dp[i] = ways to decode the suffix s[i:], built from the two entries to its right.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 1)",
        "dp[n] = 1",
        "for i from n-1 down to 0:",
        "    if s[i] != '0': dp[i] += dp[i + 1]",
        "    if i+1 < n and 10 <= int(s[i:i+2]) <= 26:",
        "        dp[i] += dp[i + 2]",
        "return dp[0]",
      ],
      code: `def num_decodings(s):
    n = len(s)
    dp = [0] * (n + 1)
    dp[n] = 1
    for i in range(n - 1, -1, -1):
        if s[i] != '0':
            dp[i] += dp[i + 1]
        if i + 1 < n and 10 <= int(s[i:i + 2]) <= 26:
            dp[i] += dp[i + 2]
    return dp[0]`,
      steps: [
        {
          title: "dp[i] = ways for suffix s[i:]",
          body:
            "No recursion now: allocate `dp` of length `n + 1` and fill it right to left. `dp[i]` will hold the number of decodings of `s[i:]`.\n\nThe base is `dp[3] = 1`: the empty suffix decodes in exactly one way.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], indexLabels: [0, 1, 2] },
            { kind: "array", label: "dp", values: [0, 0, 0, 1], indexLabels: [0, 1, 2, 3], states: { 3: "found" }, caption: "dp[i] = ways to decode s[i:] · dp[3] is the empty suffix" },
          ],
        },
        {
          title: "i = 2: '6' is not zero → dp[2] = 1",
          body:
            "`s[2] = '6'` is not `'0'`, so a one-digit code is possible: `dp[2] += dp[3]`, i.e. `0 + 1 = 1`.\n\nMeaning: the suffix '6' decodes as F in exactly one way.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 2: "active" }, indexLabels: [0, 1, 2] },
            { kind: "calc", label: "dp[2] += dp[3]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "array", label: "dp", values: [0, 0, 1, 1], indexLabels: [0, 1, 2, 3], states: { 2: "active", 3: "visited" } },
          ],
        },
        {
          title: "i = 2: no pair fits → skip",
          body:
            "The two-digit check needs `i + 1 < n`: `3 < 3` → false, so there is no `dp[4]` to add. `dp[2]` stays 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "i + 1", value: "3" }, { name: "n", value: "3" }, { name: "i + 1 < n", value: "false", state: "muted" }] },
            { kind: "array", label: "dp", values: [0, 0, 1, 1], indexLabels: [0, 1, 2, 3], states: { 2: "active" } },
          ],
        },
        {
          title: "i = 1: '2' is not zero → dp[1] = 1",
          body:
            "`s[1] = '2'` is not `'0'` → `dp[1] += dp[2]`, i.e. `0 + 1 = 1`.\n\nThe one-digit branch always borrows the answer of the suffix one character shorter.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 1: "active" }, indexLabels: [0, 1, 2] },
            { kind: "calc", label: "dp[1] += dp[2]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "array", label: "dp", values: [0, 1, 1, 1], indexLabels: [0, 1, 2, 3], states: { 1: "active", 2: "visited" } },
          ],
        },
        {
          title: "i = 1: '26' = 26 → dp[1] = 2",
          body:
            "The pair is `s[1:3] = '26'` → `2 · 10 + 6 = 26`, and `26 ≤ 26` → a valid letter. So add the suffix two shorter: `dp[1] += dp[3]` → `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 1: "active", 2: "active" }, window: { from: 1, to: 2 }, indexLabels: [0, 1, 2] },
            { kind: "calc", label: "two-digit value", left: "2", op: "· 10 +", right: "6", result: "26" },
            { kind: "calc", left: "26", op: "≤", right: "26", result: "True", verdict: "match", verdictText: "valid → add dp[3]" },
            { kind: "array", label: "dp", values: [0, 2, 1, 1], indexLabels: [0, 1, 2, 3], states: { 1: "active", 3: "visited" } },
          ],
        },
        {
          title: "i = 0: '2' is not zero → dp[0] = 2",
          body:
            "`s[0] = '2'` is not `'0'` → `dp[0] += dp[1]`, i.e. `0 + 2 = 2`.\n\nTwo decodings of '226' start with a single digit 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "active" }, indexLabels: [0, 1, 2] },
            { kind: "calc", label: "dp[0] += dp[1]", left: "0", op: "+", right: "2", result: "2" },
            { kind: "array", label: "dp", values: [2, 2, 1, 1], indexLabels: [0, 1, 2, 3], states: { 0: "active", 1: "visited" } },
          ],
        },
        {
          title: "i = 0: '22' = 22 → dp[0] = 3",
          body:
            "The pair `'22'` is `2 · 10 + 2 = 22`, and `22 ≤ 26` → valid. Add the suffix two shorter: `dp[0] += dp[2]` → `2 + 1 = 3`.\n\nOne more than the first digit alone, because '22' is itself a letter (V).",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "active", 1: "active" }, window: { from: 0, to: 1 }, indexLabels: [0, 1, 2] },
            { kind: "calc", label: "two-digit value", left: "2", op: "· 10 +", right: "2", result: "22" },
            { kind: "calc", left: "22", op: "≤", right: "26", result: "True", verdict: "match", verdictText: "valid → add dp[2]" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Return dp[0] = 3",
          body:
            "`dp[0]` is the answer for the whole string. Every entry was filled once with at most two additions - O(n) time.\n\nThe table keeps all n + 1 entries, though each one is only needed by its two left neighbors - the next approach drops them.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [3, 2, 1, 1], indexLabels: [0, 1, 2, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-variables",
      name: "Two rolling variables",
      tagline: "The same DP, keeping only dp[i-1] and dp[i-2] - constant space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if s[0] == '0': return 0",
        "one_back, two_back = 1, 1      # dp[1], dp[0]",
        "for i in 2..n:",
        "    cur = 0",
        "    if s[i-1] != '0': cur += one_back",
        "    if 10 <= int(s[i-2:i]) <= 26: cur += two_back",
        "    two_back, one_back = one_back, cur",
        "return one_back",
      ],
      code: `def num_decodings(s):
    if s[0] == '0':
        return 0
    one_back, two_back = 1, 1
    for i in range(2, len(s) + 1):
        cur = 0
        if s[i - 1] != '0':
            cur += one_back
        if 10 <= int(s[i - 2:i]) <= 26:
            cur += two_back
        two_back, one_back = one_back, cur
    return one_back`,
      steps: [
        {
          title: "Base prefixes: dp[0] = dp[1] = 1",
          body:
            "`dp[i]` now means 'ways to decode the first i characters'. `dp[0] = 1` (nothing to decode) and `dp[1] = 1` because `s[0] = '2'` is not `'0'` - the guard does not fire.\n\nOnly the last two entries are ever needed, so `one_back = dp[1] = 1` and `two_back = dp[0] = 1` replace the whole table.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], indexLabels: [0, 1, 2] },
            { kind: "calc", left: "s[0]", op: "≠", right: "'0'", result: "True", verdictText: "no early return" },
            { kind: "vars", items: [{ name: "one_back (dp[1])", value: "1" }, { name: "two_back (dp[0])", value: "1" }] },
          ],
        },
        {
          title: "i = 2: one digit → cur = 1",
          body:
            "The prefix ending at position `i` can always use one digit if that digit is not zero: `s[1] = '2'` ≠ `'0'` → `cur += one_back = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 1: "active" }, indexLabels: [0, 1, 2] },
            { kind: "calc", left: "s[1]", op: "≠", right: "'0'", result: "True", verdict: "match", verdictText: "one-digit branch allowed" },
            { kind: "vars", items: [{ name: "cur", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 2: '22' = 22 → cur = 2",
          body:
            "The two-digit prefix `s[0:2] = '22'` is `2 · 10 + 2 = 22`, and `22 ≤ 26` → valid. Add the entry two back: `cur += two_back` → `1 + 1 = 2`.\n\n`cur` is now `dp[2]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 0: "active", 1: "active" }, window: { from: 0, to: 1 }, indexLabels: [0, 1, 2] },
            { kind: "calc", label: "two-digit value", left: "2", op: "· 10 +", right: "2", result: "22" },
            { kind: "calc", left: "22", op: "≤", right: "26", result: "True", verdict: "match", verdictText: "valid → add two_back" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Slide: one_back = 2, two_back = 1",
          body:
            "`two_back, one_back = one_back, cur` shifts the window right: the old `one_back` becomes `two_back`, and `cur` becomes the new `one_back`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "two_back (dp[1])", value: "1" },
                { name: "one_back (dp[2])", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3: one digit → cur = 2",
          body:
            "`s[2] = '6'` ≠ `'0'` → `cur += one_back = 2`. The prefix '22' has two decodings (B B and V), each extended by F.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 2: "active" }, indexLabels: [0, 1, 2] },
            { kind: "calc", left: "s[2]", op: "≠", right: "'0'", result: "True", verdict: "match", verdictText: "one-digit branch allowed" },
            { kind: "vars", items: [{ name: "cur", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 3: '26' = 26 → cur = 3",
          body:
            "The two-digit prefix `s[1:3] = '26'` is `2 · 10 + 6 = 26`, and `26 ≤ 26` → valid (Z). Add the entry two back: `cur += two_back` → `2 + 1 = 3`.\n\n`cur` is `dp[3]` - the answer for the whole string.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "2", "6"], states: { 1: "active", 2: "active" }, window: { from: 1, to: 2 }, indexLabels: [0, 1, 2] },
            { kind: "calc", label: "two-digit value", left: "2", op: "· 10 +", right: "6", result: "26" },
            { kind: "calc", left: "26", op: "≤", right: "26", result: "True", verdict: "match", verdictText: "valid → add two_back" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Loop ends → return one_back = 3",
          body:
            "After the final slide `one_back = 3`. The loop is done (`i` reached `n + 1`), so return it.\n\nSame recurrence as the dp array, but only two numbers are kept alive: O(n) time, O(1) space.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "two_back (dp[2])", value: "2" },
                { name: "one_back (dp[3])", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

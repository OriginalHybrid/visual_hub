import type { Lesson } from "../../lib/types";

export const binaryTreesWithFactors: Lesson = {
  question: 823,
  statement:
    "Given an array of unique integers `arr`, count the binary trees where every node's value comes from `arr` and every non-leaf node's value equals the product of its two children's values. Return the count modulo `10^9 + 7`.",
  example: {
    input: "arr = [2, 4]",
    output: "3",
    explanation: "2 alone, 4 alone, and 4 with two children 2 × 2.",
  },
  tags: ["Array", "Hash Table", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "For every root, try every value as the left child and recurse - recomputing the same subtrees.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def count(root):",
        "    total = 1                  # the root alone",
        "    for left in arr:",
        "        if root % left == 0 and root // left in values:",
        "            total += count(left) * count(root // left)",
        "    return total",
        "answer = sum(count(v) for v in arr) % MOD",
      ],
      code: `def count_trees(arr):
    values = set(arr)
    def count(root):
        total = 1
        for left in arr:
            if root % left == 0 and root // left in values:
                total += count(left) * count(root // left)
        return total
    return sum(count(v) for v in arr) % (10**9 + 7)`,
      steps: [
        {
          title: "Root 2: total = 1",
          body:
            "Every tree has a root value from `arr`, so we count each root separately. Start with `2`: the root alone is already one tree, so `total = 1`.\n\nThen the loop tries every value as a potential left child - a pair counts only when it multiplies back to the root.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "2", value: "in set" },
                { key: "4", value: "in set" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "left = 2: partner 1 is missing",
          body:
            "First the divisibility check: `2 % 2 = 0`, so 2 could be a factor. Compute the partner: `2 // 2 = 1`.\n\nIs 1 in `arr`? No - the smallest value is 2. This pair is rejected.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "calc", label: "divisible?", left: "2", op: "%", right: "2", result: "0" },
            { kind: "calc", label: "partner", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "right", value: "1", state: "muted" },
                { name: "1 in values?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "left = 4: 2 % 4 = 2 → skip",
          body:
            "Next candidate: `left = 4`. But `2 % 4 = 2`, not 0 - 4 does not divide 2, so a partner is never even computed.\n\nThe loop is over and `count(2)` is finished.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "calc", label: "divisible?", left: "2", op: "%", right: "4", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "count(2) = 1",
          body:
            "Only the leaf tree exists for root 2, so the call returns 1.\n\nRemember this number - it will be needed again, and this recursion has no memory to replay it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(2)", args: "returns 1", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "count(2)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Root 4: total = 1 again",
          body:
            "Now the second root, `4`. Its own leaf tree starts `total` at 1, and the same scan begins.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 1: "active" },
              pointers: [{ name: "root", index: 1 }],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "left = 2: divisible and 2 is in arr",
          body:
            "`4 % 2 = 0` - divisible. Compute the partner: `4 // 2 = 2`, and 2 **is** in `arr`.\n\nSo (2, 2) is a valid child pair, and only now may the subtree counts be multiplied.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "root", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 · 2", tone: "amber" }],
            },
            { kind: "calc", label: "divisible?", left: "4", op: "%", right: "2", result: "0" },
            { kind: "calc", label: "partner", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "2", value: "found", state: "found" },
                { key: "4", value: "in set" },
              ],
            },
          ],
        },
        {
          title: "Multiply: 1 · 1 = 1 → total = 2",
          body:
            "Each child contributes its own tree count. `count(2)` is called **twice** here - once for the left child, once for the right - and each call reruns the whole scan from scratch, returning 1 both times.\n\n`total = 1 + 1 · 1 = 2`: the leaf 4 plus the tree whose children are both 2.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "count(2) is solved once per call site. Chains like 2, 4, 8, 16 double the calls at every level.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2)", args: "left child", state: "active" },
                { name: "count(2)", args: "right child", state: "active" },
                { name: "count(4)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "count(2)", op: "·", right: "count(2)", result: "1" },
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "left = 4: partner 1 is missing",
          body:
            "`4 % 4 = 0`, but `4 // 4 = 1` is not in `arr`. Rejected - and the loop ends.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "calc", label: "divisible?", left: "4", op: "%", right: "4", result: "0" },
            { kind: "calc", label: "partner", left: "4", op: "//", right: "4", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "right", value: "1", state: "muted" },
                { name: "1 in values?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Sum: 1 + 2 = 3",
          body:
            "Each tree has exactly one root, so the answer is `count(2) + count(4) = 1 + 2 = 3`.\n\nCorrect - but `count(2)` was computed three times in total: once as a root and twice inside 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "2 alone · 4 alone · 4 = 2 × 2",
            },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Memoized recursion",
      tagline: "The same recursion, but each root's count is computed once and replayed from a cache.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "def count(root):",
        "    if root in memo: return memo[root]",
        "    total = 1",
        "    for left in arr:",
        "        if root % left == 0 and root // left in values:",
        "            total += count(left) * count(root // left)",
        "    memo[root] = total",
        "    return total",
        "answer = sum(count(v) for v in arr) % MOD",
      ],
      code: `def count_trees(arr):
    values = set(arr)
    memo = {}
    def count(root):
        if root in memo:
            return memo[root]
        total = 1
        for left in arr:
            if root % left == 0 and root // left in values:
                total += count(left) * count(root // left)
        memo[root] = total
        return total
    return sum(count(v) for v in arr) % (10**9 + 7)`,
      steps: [
        {
          title: "count(2): both checks fail",
          body:
            "The first root is 2 again. `2 % 2 = 0` gives partner `2 // 2 = 1`, which is missing; `2 % 4 = 2` fails divisibility outright.\n\nNo children are added and `total` stays 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            { kind: "calc", left: "2", op: "%", right: "4", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "memo[2] = 1",
          body:
            "Before returning, remember the answer: `memo[2] = 1`. Any later call with root 2 will be served from this row.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(2)", args: "returns 1", state: "returning" }],
            },
          ],
        },
        {
          title: "count(4): total = 1",
          body:
            "Now root 4. Its leaf tree starts `total` at 1, and the scan over `arr` begins.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 1: "active" },
              pointers: [{ name: "root", index: 1 }],
            },
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "1" }] },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "left = 2: divisible, partner 2 in arr",
          body:
            "`4 % 2 = 0` and `4 // 2 = 2` is in `arr`, so (2, 2) is a valid pair. The counts of both children are needed.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "root", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 · 2", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0" },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Cache hit: 2 is in memo",
          body:
            "Before recursing, check `memo`. Root 2 is already there, so both child calls return 1 instantly - the array is never scanned again.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "2", value: "1", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2)", args: "cache hit", state: "returning" },
                { name: "count(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 · 1 = 1 → total = 2",
          body:
            "Both children are 2, and each contributes `memo[2] = 1`: `1 · 1 = 1`.\n\n`total = 1 + 1 = 2` - the leaf plus the two-child tree.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "memo[2]", op: "·", right: "memo[2]", result: "1" },
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "left = 4: partner 1 is missing",
          body:
            "`4 % 4 = 0`, but `4 // 4 = 1` is not in `arr` - rejected, and the loop ends.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "calc", left: "4", op: "%", right: "4", result: "0" },
            { kind: "calc", left: "4", op: "//", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "1 in values?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "memo[4] = 2",
          body:
            "Store the finished count for root 4. From now on, any subtree rooted at 4 is answered in O(1).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "2", value: "1" },
                { key: "4", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sum: 1 + 2 = 3",
          body:
            "The final `sum` walks `arr` again: `count(2)` and `count(4)` both hit the cache, so `1 + 2 = 3`.\n\nEvery root is solved once, and each solve scans at most n values - O(n²) time, O(n) space.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "factor-pair-dp",
      name: "Factor-pair DP",
      tagline: "Sort, then for each value multiply the counts of every factor pair that is already solved.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "arr = sorted(arr)",
        "dp = {}",
        "for value in arr:",
        "    dp[value] = 1              # the leaf tree",
        "    for factor in arr:",
        "        if factor >= value: break",
        "        if value % factor == 0 and value // factor in dp:",
        "            dp[value] += dp[factor] * dp[value // factor]",
        "    dp[value] %= MOD",
        "return sum(dp.values()) % MOD",
      ],
      code: `def count_trees(arr):
    arr = sorted(arr)
    dp = {}
    for value in arr:
        dp[value] = 1
        for factor in arr:
            if factor >= value:
                break
            if value % factor == 0 and value // factor in dp:
                dp[value] += dp[factor] * dp[value // factor]
        dp[value] %= 10**9 + 7
    return sum(dp.values()) % (10**9 + 7)`,
      steps: [
        {
          title: "Sort so factors come first",
          body:
            "A value can only be built from **smaller** factors, so sorting guarantees every factor of `value` is solved before `value` itself.\n\n`dp` maps a value to the number of trees rooted at it - empty for now.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [2, 4],
              caption: "every factor appears before its multiple",
            },
            { kind: "hash", label: "dp", entries: [], emptyHint: "no value solved yet" },
          ],
        },
        {
          title: "value = 2: the leaf counts 1",
          body:
            "For `value = 2`, start with the tree that is just the node itself: `dp[2] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "active" },
              pointers: [{ name: "value", index: 0 }],
            },
            { kind: "hash", label: "dp", entries: [{ key: "2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "factor = 2 ≥ 2 → break",
          body:
            "The inner loop only considers strictly smaller factors. `2 ≥ 2` is true, so it breaks before any modulo check - `dp[2]` stays 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "loop guard", left: "2", op: "≥", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "dp[2]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "value = 4: dp[4] = 1",
          body:
            "Move to `value = 4`. It also starts as a lone node, so `dp[4] = 1` before any factor is tried.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "value", index: 1 }],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "2", value: "1" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "factor = 2 < 4 → 4 % 2 = 0",
          body:
            "First the loop guard: `2 < 4`, so factor 2 is allowed. Then divisibility: `4 % 2 = 0` - 2 is a factor of 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "factor", index: 0 },
                { name: "value", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 | 4", tone: "amber" }],
            },
            { kind: "calc", label: "loop guard", left: "2", op: "<", right: "4", result: "True" },
            { kind: "calc", label: "divisible?", left: "4", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "4 // 2 = 2 - already solved",
          body:
            "Compute the co-factor: `4 // 2 = 2`. Because we sorted, `2` was solved earlier, so `dp[2] = 1` is ready to use.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "co-factor", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Add dp[2] · dp[2] = 1 → dp[4] = 2",
          body:
            "The pair contributes `dp[2] · dp[2] = 1 · 1 = 1`, giving `dp[4] = 1 + 1 = 2`.\n\nWhen both factors are the same value, the pair is counted once - there is exactly one tree with two equal children.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "contribution", left: "dp[2]", op: "·", right: "dp[2]", result: "1" },
            { kind: "calc", label: "dp[4]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "2", value: "1" },
                { key: "4", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "factor = 4 ≥ 4 → break",
          body:
            "The next factor is 4 itself, and `4 ≥ 4` breaks the loop. The mod line runs: `dp[4] = 2 % (10^9 + 7) = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "loop guard", left: "4", op: "≥", right: "4", result: "True" },
            { kind: "vars", items: [{ name: "dp[4]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Sum the table: 1 + 2 = 3",
          body:
            "Every tree is rooted at exactly one value, so `sum(dp.values()) = 1 + 2 = 3`.\n\nEach value scans at most n factors - O(n²) time with O(n) extra space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "dp (final)",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const tossStrangeCoins: Lesson = {
  question: 1230,
  statement:
    "You have `n` coins. The i-th coin comes up heads with probability `prob[i]` when tossed. Toss every coin exactly once and return the probability that exactly `target` coins come up heads.",
  example: {
    input: "prob = [0.4], target = 1",
    output: "0.40000",
    explanation:
      "One coin, one head: the answer is simply its head probability. The steps trace the richer prob = [0.4, 0.5, 0.6], target = 2 (answer 0.38) so every approach has something to show.",
  },
  tags: ["Math", "Dynamic Programming", "Probability"],
  approaches: [
    {
      id: "all-outcomes",
      name: "Enumerate all outcomes",
      tagline: "List every head/tail pattern, keep the ones with exactly target heads, add their probabilities.",
      time: "O(2^n · n)",
      space: "O(1)",
      pseudocode: [
        "answer = 0",
        "for mask in 0 .. 2^n - 1:",
        "    heads, p = 0, 1",
        "    for i in 0 .. n-1:",
        "        if bit i of mask: heads += 1; p *= prob[i]",
        "        else: p *= 1 - prob[i]",
        "    if heads == target: answer += p",
        "return answer",
      ],
      code: `def probability_of_heads(prob, target):
    n, answer = len(prob), 0.0
    for mask in range(1 << n):
        heads, p = 0, 1.0
        for i in range(n):
            if mask >> i & 1:
                heads += 1
                p *= prob[i]
            else:
                p *= 1 - prob[i]
        if heads == target:
            answer += p
    return answer`,
      steps: [
        {
          title: "8 outcomes for 3 coins",
          body:
            "Every coin is either heads or tails, so 3 coins produce 2³ = 8 outcomes. This approach simply walks all of them: compute each outcome's probability, and keep only the ones with exactly `target = 2` heads.\n\nWe trace `prob = [0.4, 0.5, 0.6]` with `target = 2` - the official example tosses a single coin, which is too small to show anything.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "active", 1: "active", 2: "active" },
              indexLabels: ["coin 0", "coin 1", "coin 2"],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "target", value: "2" }, { name: "outcomes", value: "2³ = 8" }] },
          ],
        },
        {
          title: "HHH: 0.4 × 0.5 × 0.6",
          body:
            "`mask = 111` - all three coins are heads. An outcome's probability is the product of each coin's probability for its result, so multiply the head probabilities left to right: first `0.4 × 0.5 = 0.20`, then `0.20 × 0.6 = 0.12`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "found", 1: "found", 2: "found" },
              indexLabels: ["H", "H", "H"],
            },
            { kind: "calc", left: "0.4", op: "×", right: "0.5", result: "0.2" },
            { kind: "calc", left: "0.2", op: "×", right: "0.6", result: "0.12" },
            { kind: "vars", items: [{ name: "heads", value: "3" }] },
          ],
        },
        {
          title: "3 heads ≠ 2 → skip",
          body:
            "The outcome has `heads = 3`, but we need exactly 2. The condition fails, so `answer` stays 0 - the 0.12 probability of this outcome is thrown away.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "out", 1: "out", 2: "out" },
              indexLabels: ["H", "H", "H"],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "answer", value: "0" }] },
          ],
        },
        {
          title: "HHT: 0.4 × 0.5 × 0.4",
          body:
            "`mask = 110` - the first two coins are heads, the last is tails. Its tail probability is `1 - 0.6 = 0.4`, so the product is `0.4 × 0.5 = 0.20`, then `0.20 × 0.4 = 0.08`.\n\nThis time `heads = 2`, exactly the target.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "found", 1: "found", 2: "compare" },
              indexLabels: ["H", "H", "T"],
            },
            { kind: "calc", left: "0.4", op: "×", right: "0.5", result: "0.2" },
            { kind: "calc", left: "0.2", op: "×", right: "0.4", result: "0.08" },
            { kind: "vars", items: [{ name: "heads", value: "2" }] },
          ],
        },
        {
          title: "2 heads → add 0.08",
          body:
            "`heads == target` is true, so the outcome's probability joins the running total: `answer = 0 + 0.08 = 0.08`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "0.08", result: "0.08" },
            { kind: "vars", items: [{ name: "answer", value: "0.08" }, { name: "kept", value: "HHT", state: "found" }] },
          ],
        },
        {
          title: "HTH: 0.4 × 0.5 × 0.6 = 0.12",
          body:
            "Another matching outcome: heads, tails, heads. `0.4 × 0.5 = 0.20`, then `0.20 × 0.6 = 0.12`. Two heads again, so `answer = 0.08 + 0.12 = 0.20`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "found", 1: "compare", 2: "found" },
              indexLabels: ["H", "T", "H"],
            },
            { kind: "calc", left: "0.4", op: "×", right: "0.5", result: "0.2" },
            { kind: "calc", left: "0.2", op: "×", right: "0.6", result: "0.12" },
            { kind: "vars", items: [{ name: "answer", value: "0.2" }] },
          ],
        },
        {
          title: "THH: 0.6 × 0.5 × 0.6 = 0.18",
          body:
            "The last matching outcome: tails, heads, heads. `0.6 × 0.5 = 0.30`, then `0.30 × 0.6 = 0.18`, so `answer = 0.20 + 0.18 = 0.38`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "compare", 1: "found", 2: "found" },
              indexLabels: ["T", "H", "H"],
            },
            { kind: "calc", left: "0.6", op: "×", right: "0.5", result: "0.3" },
            { kind: "calc", left: "0.3", op: "×", right: "0.6", result: "0.18" },
            { kind: "vars", items: [{ name: "answer", value: "0.38" }] },
          ],
        },
        {
          title: "The other 4 outcomes have ≤ 1 head",
          body:
            "TTT, TTH, THT and HTT all contain at most one head, so none of them is added. After all 8 outcomes, `answer = 0.38`.\n\nThe work doubles with every extra coin - `2^n` outcomes - which is exactly why we need something smarter.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              indexLabels: ["coin 0", "coin 1", "coin 2"],
            },
            { kind: "vars", items: [{ name: "answer", value: "0.38", state: "found" }] },
            { kind: "answer", label: "return", value: "0.38", sub: "P(exactly 2 heads)" },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Memoized recursion",
      tagline: "Branch on each coin (head or tail) and cache the answer for every (coin, heads) state.",
      time: "O(n · target)",
      space: "O(n · target)",
      pseudocode: [
        "memo = {}",
        "def dfs(i, heads):",
        "    if i == n: return 1 if heads == target else 0",
        "    if (i, heads) in memo: return memo[(i, heads)]",
        "    p = prob[i]",
        "    hit = p * dfs(i + 1, heads + 1)",
        "    miss = (1 - p) * dfs(i + 1, heads)",
        "    memo[(i, heads)] = hit + miss",
        "    return memo[(i, heads)]",
        "return dfs(0, 0)",
      ],
      code: `def probability_of_heads(prob, target):
    memo = {}
    def dfs(i, heads):
        if i == len(prob):
            return 1.0 if heads == target else 0.0
        if (i, heads) in memo:
            return memo[(i, heads)]
        p = prob[i]
        hit = p * dfs(i + 1, heads + 1)
        miss = (1 - p) * dfs(i + 1, heads)
        memo[(i, heads)] = hit + miss
        return memo[(i, heads)]
    return dfs(0, 0)`,
      steps: [
        {
          title: "Start dfs(0, 0)",
          body:
            "`dfs(i, heads)` = probability of ending with exactly `target` heads, given that `i` coins are already tossed and `heads` of them are heads.\n\nAt the root no coin is processed and no head is counted, so the answer we want is `dfs(0, 0)`. Same trace as before: `prob = [0.4, 0.5, 0.6]`, `target = 2`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "heads = 0", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "Branch on coin 0: p = 0.4",
          body:
            "Coin 0 is heads with probability 0.4 and tails with 0.6, so `dfs(0, 0) = 0.4 × dfs(1, 1) + 0.6 × dfs(1, 0)` - the two branches split the probability mass.\n\nA parent cannot multiply until a child returns, so the stack grows: `dfs(1, 1)` is now on top.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "heads = 1", state: "active" },
                { name: "dfs(0, 0)", args: "waiting for 0.4·hit + 0.6·miss", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "p", value: "0.4" }, { name: "1 - p", value: "0.6" }] },
          ],
        },
        {
          title: "dfs(1, 1): branch on coin 1",
          body:
            "`p = 0.5` for coin 1, so `dfs(1, 1) = 0.5 × dfs(2, 2) + 0.5 × dfs(2, 1)`. The head branch is pushed first and explored fully before the tail branch.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "heads = 2", state: "active" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 2): branch on coin 2",
          body:
            "`p = 0.6` for the last coin: `dfs(2, 2) = 0.6 × dfs(3, 3) + 0.4 × dfs(3, 2)`. Both children are base cases - no coin is left.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prob",
              values: [0.4, 0.5, 0.6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 3)", args: "heads = 3", state: "active" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case dfs(3, 3) = 0",
          body:
            "All coins tossed, `heads = 3` but `target = 2` - this branch cannot contribute, so it returns 0.\n\nIts sibling `dfs(3, 2)` has exactly 2 heads and returns 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 3)", args: "i == n → 0", state: "returning" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "dfs(2, 2) = 0.6×0 + 0.4×1",
          body:
            "Back in `dfs(2, 2)`: the head child returned 0, the tail child returned 1. So the total is `0.6 × 0 + 0.4 × 1 = 0.4`.\n\nStore it: `memo[(2, 2)] = 0.4`. Any later call with the same state is answered instantly.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0.6 × 0", op: "+", right: "0.4 × 1", result: "0.4" },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 2)", value: "0.4", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "waiting", state: "active" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 1) = 0.6×1 + 0.4×0 = 0.6",
          body:
            "The tail branch of `dfs(1, 1)` calls `dfs(2, 1)`: one coin left, one head still needed. `0.6 × dfs(3, 2) + 0.4 × dfs(3, 1) = 0.6 × 1 + 0.4 × 0 = 0.6`.\n\n`memo[(2, 1)] = 0.6`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0.6 × 1", op: "+", right: "0.4 × 0", result: "0.6" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "0.4" },
                { key: "(2, 1)", value: "0.6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 1) = 0.5×0.4 + 0.5×0.6 = 0.5",
          body:
            "Both children of `dfs(1, 1)` now have values: `0.5 × 0.4 + 0.5 × 0.6 = 0.2 + 0.3 = 0.5`.\n\nStore `memo[(1, 1)] = 0.5` and return to the root.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0.5 × 0.4", op: "+", right: "0.5 × 0.6", result: "0.5" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 1)", value: "0.5", state: "new" },
                { key: "(2, 2)", value: "0.4" },
                { key: "(2, 1)", value: "0.6" },
              ],
            },
          ],
        },
        {
          title: "Memo hit: dfs(2, 1) = 0.6",
          body:
            "The root's tail branch calls `dfs(1, 0)`. Its head branch asks for `dfs(2, 1)` - already in `memo`, so it returns 0.6 with no further recursion: `0.5 × 0.6 = 0.3`.\n\nThe tail branch `dfs(2, 0)` computes to 0 (one coin left, two heads needed), so `dfs(1, 0) = 0.3 + 0 = 0.3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 1)", value: "0.5" },
                { key: "(2, 1)", value: "0.6", state: "found" },
                { key: "(2, 2)", value: "0.4" },
              ],
            },
            { kind: "calc", left: "0.5", op: "×", right: "0.6", result: "0.3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "memo hit → 0.3", state: "returning" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, 0) = 0.2 + 0.18 = 0.38",
          body:
            "The root finally has both children: `0.4 × 0.5 = 0.2` from the head branch and `0.6 × 0.3 = 0.18` from the tail branch. `0.2 + 0.18 = 0.38`.\n\nEach (coin, heads) state is solved once, so the memo turns the 2^n tree into at most `n × (target + 1)` states.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0.2", op: "+", right: "0.18", result: "0.38" },
            { kind: "answer", label: "return", value: "0.38", sub: "P(exactly 2 heads)" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "DP over coins and heads",
      tagline: "One array: dp[j] = P(exactly j heads so far). Update it backwards for each coin.",
      time: "O(n · target)",
      space: "O(target)",
      pseudocode: [
        "dp = [1.0, 0.0, ..., 0.0]      # dp[j] = P(exactly j heads so far)",
        "for p in prob:",
        "    for j from target down to 0:",
        "        head = (dp[j-1] if j >= 1 else 0.0) * p",
        "        tail = dp[j] * (1 - p)",
        "        dp[j] = head + tail",
        "return dp[target]",
      ],
      code: `def probability_of_heads(prob, target):
    dp = [0.0] * (target + 1)
    dp[0] = 1.0
    for p in prob:
        for j in range(target, -1, -1):
            prev = dp[j - 1] if j >= 1 else 0.0
            dp[j] = prev * p + dp[j] * (1 - p)
    return dp[target]`,
      steps: [
        {
          title: "Start: dp = [1, 0, 0]",
          body:
            "`dp[j]` = probability of exactly `j` heads after the coins processed so far. Before any coin, 0 heads is certain, so `dp = [1.0, 0.0, 0.0]`.\n\nWe only track `j` up to `target = 2` - anything above can never become the answer.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "target", value: "2" }, { name: "coins left", value: "3" }] },
          ],
        },
        {
          title: "Coin 0.4 · j = 2",
          body:
            "Process the coins one at a time. For the new coin with head probability `p`, the new `dp[j]` is `dp[j-1] × p` (this coin created the j-th head) plus `dp[j] × (1-p)` (this coin was a tail).\n\nAt `j = 2`: `0 × 0.4 + 0 × 0.6 = 0` - before this coin there was no way to already have 2 heads.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why j goes downwards",
            text: "dp[j] reads dp[j-1]. Counting down keeps dp[j-1] at its value from before this coin, so the same coin is never counted twice.",
          },
          visual: [
            { kind: "calc", left: "0 × 0.4", op: "+", right: "0 × 0.6", result: "0" },
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Coin 0.4 · j = 1",
          body:
            "`j = 1`: one head can come from `dp[0] × 0.4 = 1 × 0.4 = 0.4`, plus the old `dp[1] × 0.6 = 0`. So `dp[1] = 0.4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1 × 0.4", op: "+", right: "0 × 0.6", result: "0.4" },
            {
              kind: "array",
              label: "dp",
              values: [1, 0.4, 0],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 0: "compare", 1: "active" },
            },
          ],
        },
        {
          title: "Coin 0.4 · j = 0",
          body:
            "`j = 0`: no head can be added, so only the tail term survives: `0 × 0.4 + 1 × 0.6 = 0.6`.\n\nAfter the first coin: `dp = [0.6, 0.4, 0]` - no heads with 0.6, one head with 0.4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0 × 0.4", op: "+", right: "1 × 0.6", result: "0.6" },
            {
              kind: "array",
              label: "dp",
              values: [0.6, 0.4, 0],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Coin 0.5 · j = 2",
          body: "Second coin, `p = 0.5`. At `j = 2`: `dp[1] × 0.5 + dp[2] × 0.5 = 0.4 × 0.5 + 0 × 0.5 = 0.2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0.4 × 0.5", op: "+", right: "0 × 0.5", result: "0.2" },
            {
              kind: "array",
              label: "dp",
              values: [0.6, 0.4, 0.2],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Coin 0.5 · j = 1",
          body: "`j = 1`: `0.6 × 0.5 + 0.4 × 0.5 = 0.3 + 0.2 = 0.5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0.6 × 0.5", op: "+", right: "0.4 × 0.5", result: "0.5" },
            {
              kind: "array",
              label: "dp",
              values: [0.6, 0.5, 0.2],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Coin 0.5 · j = 0",
          body: "`j = 0`: `0 × 0.5 + 0.6 × 0.5 = 0.3`. After two coins: `dp = [0.3, 0.5, 0.2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0 × 0.5", op: "+", right: "0.6 × 0.5", result: "0.3" },
            {
              kind: "array",
              label: "dp",
              values: [0.3, 0.5, 0.2],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Coin 0.6 · j = 2",
          body: "Last coin, `p = 0.6`. `j = 2`: `0.5 × 0.6 + 0.2 × 0.4 = 0.3 + 0.08 = 0.38`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0.5 × 0.6", op: "+", right: "0.2 × 0.4", result: "0.38" },
            {
              kind: "array",
              label: "dp",
              values: [0.3, 0.5, 0.38],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Coin 0.6 · j = 1",
          body: "`j = 1`: `0.3 × 0.6 + 0.5 × 0.4 = 0.18 + 0.2 = 0.38`. It coincidentally equals `dp[2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0.3 × 0.6", op: "+", right: "0.5 × 0.4", result: "0.38" },
            {
              kind: "array",
              label: "dp",
              values: [0.3, 0.38, 0.38],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Coin 0.6 · j = 0",
          body: "`j = 0`: `0 × 0.6 + 0.3 × 0.4 = 0.12`. The final array is `dp = [0.12, 0.38, 0.38]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0 × 0.6", op: "+", right: "0.3 × 0.4", result: "0.12" },
            {
              kind: "array",
              label: "dp",
              values: [0.12, 0.38, 0.38],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Return dp[2] = 0.38",
          body:
            "`dp[target] = dp[2] = 0.38` is the probability of exactly 2 heads.\n\nThe truncated array drops outcomes with more than 2 heads, so it does not sum to 1 - but `dp[2]` is exact, and each coin costs only `target + 1` cells.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0.12, 0.38, 0.38],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "0.38", sub: "O(n · target) time · O(target) space" },
          ],
        },
      ],
    },
  ],
};

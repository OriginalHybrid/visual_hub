import type { Lesson } from "../../lib/types";

export const coinChange: Lesson = {
  question: 322,
  statement:
    "You are given coins of different denominations and an integer `amount`. Return the fewest number of coins needed to make up that amount, or `-1` if it cannot be made. You may use each coin denomination as many times as you want.",
  example: {
    input: "coins = [1, 2, 5], amount = 11",
    output: "3",
    explanation: "11 = 5 + 5 + 1 uses three coins, and two coins can make at most 5 + 5 = 10.",
  },
  tags: ["Array", "Dynamic Programming", "Breadth-First Search"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline:
        "Pick the last coin, recurse on the rest, keep the best - recomputing the same amounts again and again.",
      time: "O(kⁿ) exponential",
      space: "O(n) call stack",
      pseudocode: [
        "min_coins(amount):",
        "    if amount == 0: return 0",
        "    if amount < 0: return infinity",
        "    best = infinity",
        "    for coin in coins:",
        "        best = min(best, 1 + min_coins(amount - coin))",
        "    return best",
      ],
      code: `def min_coins(amount):
    if amount == 0:
        return 0
    if amount < 0:
        return float('inf')
    best = float('inf')
    for coin in coins:
        best = min(best, 1 + min_coins(amount - coin))
    return best`,
      steps: [
        {
          title: "11 branches into three subproblems",
          body:
            "The last coin of a solution is 1, 2 or 5. Remove it and the rest must make `11 - coin`, so `min_coins(11)` is 1 plus the best of `min_coins(10)`, `min_coins(9)` and `min_coins(6)`.\n\nNothing is chosen yet - the function simply pours itself into all three calls.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "coins",
              values: [1, 2, 5],
              caption: "every coin is tried at every level",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "min_coins", args: "amount=11", state: "active" }],
            },
          ],
        },
        {
          title: "Follow coin 5: min_coins(6)",
          body:
            "Each branch is a full copy of the same problem on a smaller amount. We follow the coin-5 branch because it leads to the answer: `11 - 5 = 6`.\n\nThe frame for min_coins(11) freezes while min_coins(6) runs on top of it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_coins", args: "amount=6", state: "active" },
                { name: "min_coins", args: "amount=11", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "coins",
              values: [1, 2, 5],
              states: { 2: "active" },
              caption: "coin = 5",
            },
          ],
        },
        {
          title: "Coin 5 again → min_coins(1)",
          body:
            "Inside min_coins(6) the coin-5 branch asks for `min_coins(6 - 5) = min_coins(1)`. The stack is three deep: 11 waits for 6, which waits for 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_coins", args: "amount=1", state: "active" },
                { name: "min_coins", args: "amount=6", state: "waiting" },
                { name: "min_coins", args: "amount=11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Subtract first: 1 − 1 = 0",
          body:
            "For `amount = 1` the first coin is 1, and the recursive call needs `amount - coin = 1 - 1 = 0`.\n\nThe subtraction always happens before the call - the argument of `min_coins` is exactly this result.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "amount − coin",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_coins", args: "amount=0", state: "active" },
                { name: "min_coins", args: "amount=1", state: "waiting" },
                { name: "min_coins", args: "amount=6", state: "waiting" },
                { name: "min_coins", args: "amount=11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "amount 0 → base case returns 0",
          body:
            "`min_coins(0)` hits the first base case: zero coins make 0. No loop, no branches - it returns 0 immediately to the frame that called it.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_coins", args: "amount=0 → 0", state: "returning" },
                { name: "min_coins", args: "amount=1", state: "waiting" },
                { name: "min_coins", args: "amount=6", state: "waiting" },
                { name: "min_coins", args: "amount=11", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "returns", value: "0", state: "found" }],
            },
          ],
        },
        {
          title: "min_coins(1) = 1 + 0 = 1",
          body:
            "Back in min_coins(1): `best = 1 + min_coins(0) = 1 + 0 = 1`. The other coins, 2 and 5, are larger than 1 - their calls land on `amount < 0` and return infinity, so they cannot beat 1.\n\nmin_coins(1) returns 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_coins", args: "amount=1 → 1", state: "returning" },
                { name: "min_coins", args: "amount=6", state: "waiting" },
                { name: "min_coins", args: "amount=11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "min_coins(6) = 1 + 1 = 2",
          body:
            "The coin-1 branch of min_coins(6) needs `min_coins(5)` - one 5-coin makes 5, so `min_coins(5) = 1`. That gives `1 + 1 = 2`.\n\nThe other branches are no better: `1 + min_coins(4) = 1 + 2 = 3` and `1 + min_coins(1) = 1 + 1 = 2`. So min_coins(6) returns 2 (5 + 1).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "1 + min_coins(5)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "min_coins(5)", value: "1" },
                { name: "min_coins(4)", value: "2" },
                { name: "min_coins(1)", value: "1" },
                { name: "best for 6", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The same subproblem, solved again",
          body:
            "min_coins(5) was already computed inside this branch, but recursion remembers nothing. From 11, amount 5 is reachable through 6 (coin 1), 7 (coin 2) and 10 (coin 5) - its 37 calls are repeated at least three times.\n\nFor amount 11 with coins [1, 2, 5] the naive search makes 928 calls in total.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Exponential blow-up",
            text:
              "The call count grows exponentially with the amount: every repeated subproblem re-explores its whole subtree.",
          },
          visual: [
            {
              kind: "frames",
              label: "another path to 5",
              frames: [
                { name: "min_coins", args: "amount=5", state: "active" },
                { name: "min_coins", args: "amount=10", state: "waiting" },
                { name: "min_coins", args: "amount=11", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "calls for 11", value: "928" },
                { name: "calls inside min_coins(5)", value: "37" },
              ],
            },
          ],
        },
        {
          title: "Answer: 3 coins",
          body:
            "Checking every branch eventually gives the minimum: 3, made by 5 + 5 + 1.\n\nThe next two approaches keep this exact recurrence but stop paying for repeated subproblems.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "min_coins(11)",
              value: "3",
              sub: "5 + 5 + 1 · 928 calls the hard way",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-over-amounts",
      name: "BFS over amounts",
      tagline:
        "Subtract coins from 11 until 0 appears - BFS reaches 0 with the fewest edges, and each edge is one coin.",
      time: "O(amount · k)",
      space: "O(amount)",
      pseudocode: [
        "if amount == 0: return 0",
        "queue, seen, steps = [amount], {amount}, 0",
        "while queue:",
        "    steps += 1",
        "    for each node in the current level:",
        "        for coin in coins:",
        "            nxt = node - coin",
        "            if nxt == 0: return steps",
        "            if nxt > 0 and not seen: add to seen, enqueue",
        "return -1",
      ],
      code: `from collections import deque

def coin_change(coins, amount):
    if amount == 0:
        return 0
    queue = deque([amount])
    seen = {amount}
    steps = 0
    while queue:
        steps += 1
        for _ in range(len(queue)):
            cur = queue.popleft()
            for coin in coins:
                nxt = cur - coin
                if nxt == 0:
                    return steps
                if nxt > 0 and nxt not in seen:
                    seen.add(nxt)
                    queue.append(nxt)
    return -1`,
      steps: [
        {
          title: "Start at 11: one level per coin",
          body:
            "BFS flips the problem around: instead of building 11 up, start at 11 and subtract coins until reaching 0. Every edge removes exactly one coin, so the first time 0 appears is the fewest coins.\n\n`queue` holds the amounts of the current level, `seen` prevents repeats, `steps` counts levels (= coins used).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "coins",
              values: [1, 2, 5],
            },
            { kind: "hash", label: "seen", entries: [{ key: "11", value: "start" }] },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[11]" },
                { name: "steps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop 11 and subtract every coin",
          body:
            "Take 11 out of the queue and compute all three neighbors: `11 - 1 = 10`, `11 - 2 = 9`, `11 - 5 = 6`.\n\nThese are the amounts reachable with exactly one more coin.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "coin 1", left: "11", op: "−", right: "1", result: "10" },
            { kind: "calc", label: "coin 2", left: "11", op: "−", right: "2", result: "9" },
            { kind: "calc", label: "coin 5", left: "11", op: "−", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "None is 0 → enqueue all three",
          body:
            "No neighbor is 0 yet, and all three are new, so they join `seen` and the back of the queue: `[10, 9, 6]`.\n\nThe next level has 3 amounts - each needs 2 coins.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "11", value: "✓" },
                { key: "10", value: "✓", state: "new" },
                { key: "9", value: "✓", state: "new" },
                { key: "6", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[10, 9, 6]" }] },
          ],
        },
        {
          title: "Level 2: pop 10 → 9, 8, 5",
          body:
            "The queue front is 10. `10 - 1 = 9` (already seen), `10 - 2 = 8` (new), `10 - 5 = 5` (new).\n\nCompute first, enqueue later: only 8 and 5 will be added.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "coin 1", left: "10", op: "−", right: "1", result: "9" },
            { kind: "calc", label: "coin 2", left: "10", op: "−", right: "2", result: "8" },
            { kind: "calc", label: "coin 5", left: "10", op: "−", right: "5", result: "5" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "9", value: "already there", state: "found" },
                { key: "8", value: "new", state: "new" },
                { key: "5", value: "new", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[9, 6]" }] },
          ],
        },
        {
          title: "8 and 5 are new → enqueue",
          body:
            "9 was already seen at level 1, so it is skipped. 8 and 5 go to the back: queue `[9, 6, 8, 5]`, and `seen` now holds six amounts.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "11", value: "✓" },
                { key: "10", value: "✓" },
                { key: "9", value: "✓" },
                { key: "6", value: "✓" },
                { key: "8", value: "✓", state: "new" },
                { key: "5", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[9, 6, 8, 5]" }] },
          ],
        },
        {
          title: "Level 2 drains: queue = [8, 5, 7, 4, 1]",
          body:
            "Popping 9 gives 8 (seen), 7 (new), 4 (new). Popping 6 gives 5 (seen), 4 (seen), 1 (new).\n\nAfter the level, every amount from 1 to 11 is in `seen` except 0, 2 and 3. The queue order is `[8, 5, 7, 4, 1]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "8", value: "✓" },
                { key: "5", value: "✓" },
                { key: "7", value: "✓", state: "new" },
                { key: "4", value: "✓", state: "new" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[8, 5, 7, 4, 1]" }] },
          ],
        },
        {
          title: "Level 3: 8 − 5 = 3 is new",
          body:
            "Pop 8: `8 - 1 = 7` and `8 - 2 = 6` are seen; `8 - 5 = 3` is new, so 3 is enqueued. Queue: `[5, 7, 4, 1, 3]`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "coin 1", left: "8", op: "−", right: "1", result: "7", verdictText: "seen" },
            { kind: "calc", label: "coin 2", left: "8", op: "−", right: "2", result: "6", verdictText: "seen" },
            { kind: "calc", label: "coin 5", left: "8", op: "−", right: "5", result: "3", verdict: "match", verdictText: "new" },
            { kind: "vars", items: [{ name: "queue", value: "[5, 7, 4, 1, 3]" }] },
          ],
        },
        {
          title: "Pop 5: 5 − 5 = 0 → return 3",
          body:
            "The next amount is 5. `5 - 5 = 0` - the first time 0 is reached, so this is a shortest path: 3 coins (5 + 5 + 1).\n\n`steps` is 3 because we are on the third level, and BFS guarantees no shorter path exists.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "5", result: "0", verdict: "match", verdictText: "reached 0" },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "3", state: "found" },
                { name: "path", value: "11 → 10 → 5 → 0" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "5 + 5 + 1" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline:
        "Solve amount 1, then 2, then 3... each answer reuses the smaller ones - one table, no repetition.",
      time: "O(amount · k)",
      space: "O(amount)",
      pseudocode: [
        "dp = [infinity] * (amount + 1)",
        "dp[0] = 0",
        "for a in 1..amount:",
        "    for coin in coins:",
        "        if coin <= a:",
        "            dp[a] = min(dp[a], dp[a - coin] + 1)",
        "return dp[amount]  # -1 if infinity",
      ],
      code: `def coin_change(coins, amount):
    INF = float('inf')
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)
    return dp[amount] if dp[amount] != INF else -1`,
      steps: [
        {
          title: "dp[0] = 0, everything else ∞",
          body:
            "`dp[a]` will store the fewest coins for amount `a`. Before any work, only amount 0 is solved: it needs 0 coins. Every other amount starts at infinity, meaning not reachable yet.\n\nThe cell index is the amount - the table fills from left to right.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why left-to-right is safe",
            text:
              "dp[a] only reads dp[a - coin], and a - coin < a. Those cells were finalized in earlier iterations, so the answer is always ready when needed.",
          },
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
              caption: "index = amount · value = fewest coins",
            },
          ],
        },
        {
          title: "a = 1, coin 1: dp[0] + 1 = 1",
          body:
            "For amount 1 the first candidate coin is 1: if the last coin is 1, the rest is amount `1 - 1 = 0`, already solved as `dp[0] = 0`. So this candidate needs `0 + 1 = 1` coin.\n\nNothing is written yet - we only computed a candidate.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "dp[0] + 1", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1 beats ∞ → dp[1] = 1",
          body:
            "The current value is ∞, and 1 < ∞, so the min keeps the candidate: `dp[1] = 1`.\n\nOne 1-coin makes amount 1 - the only option here.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 1: "found" },
              pointers: [{ name: "a", index: 1 }],
            },
            { kind: "vars", items: [{ name: "dp[1]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "a = 2: candidates 2 and 1",
          body:
            "Amount 2 has two coins that fit:\n\ncoin 1 → `dp[1] + 1 = 1 + 1 = 2`\n\ncoin 2 → `dp[0] + 1 = 0 + 1 = 1`\n\nBoth are computed before comparing.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            { kind: "calc", label: "coin 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "coin 2", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Smallest wins → dp[2] = 1",
          body:
            "`min(∞, 2, 1) = 1`, so `dp[2] = 1`: one 2-coin. The coin-1 candidate (2) was worse - two 1-coins lose to one 2-coin.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 2: "found" },
              pointers: [{ name: "a", index: 2 }],
            },
            { kind: "vars", items: [{ name: "dp[2]", value: "min(2, 1) = 1", state: "found" }] },
          ],
        },
        {
          title: "a = 3 and 4 fill the same way",
          body:
            "a = 3: `dp[2] + 1 = 2` (coin 1) and `dp[1] + 1 = 2` (coin 2) → `dp[3] = 2`.\n\na = 4: coin 1 gives `dp[3] + 1 = 3`, but coin 2 gives `dp[2] + 1 = 1 + 1 = 2` → `dp[4] = 2` (2 + 2).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 2, 2, "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 2: "compare", 3: "found", 4: "found" },
              pointers: [{ name: "a", index: 4 }],
            },
            { kind: "calc", label: "a = 4, coin 2", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "a = 5: three candidates",
          body:
            "Now all three coins fit:\n\ncoin 1 → `dp[4] + 1 = 2 + 1 = 3`\n\ncoin 2 → `dp[3] + 1 = 2 + 1 = 3`\n\ncoin 5 → `dp[0] + 1 = 0 + 1 = 1`",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 2, 2, "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "compare", 3: "compare", 4: "compare", 5: "active" },
              pointers: [{ name: "a", index: 5 }],
            },
            { kind: "calc", label: "coin 1", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "coin 2", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "coin 5", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "dp[5] = min(3, 3, 1) = 1",
          body:
            "The 5-coin wins: `dp[5] = 1`. This is the first amount where a bigger coin really pays off - one 5-coin beats any mix of 1s and 2s, which would need 3 coins.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 2, 2, 1, "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 5: "found" },
              pointers: [{ name: "a", index: 5 }],
            },
            { kind: "vars", items: [{ name: "dp[5]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "a = 11: three candidates",
          body:
            "Amounts 6 to 10 were filled the same way, giving `dp[6] = 2`, `dp[7] = 2`, `dp[8] = 3`, `dp[9] = 3`, `dp[10] = 2`.\n\nAt a = 11:\n\ncoin 1 → `dp[10] + 1 = 2 + 1 = 3`\n\ncoin 2 → `dp[9] + 1 = 3 + 1 = 4`\n\ncoin 5 → `dp[6] + 1 = 2 + 1 = 3`",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, "∞"],
              states: { 6: "compare", 9: "compare", 10: "compare", 11: "active" },
              pointers: [{ name: "a", index: 11 }],
            },
            { kind: "calc", label: "coin 1", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "coin 2", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", label: "coin 5", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "dp[11] = min(3, 4, 3) = 3",
          body:
            "Two candidates tie at 3, so `dp[11] = 3`. Both winners describe the same coins: coin 1 on top of `dp[10] = 5 + 5`, or coin 5 on top of `dp[6] = 5 + 1` - in the end 5 + 5 + 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3],
              states: { 11: "found" },
              pointers: [{ name: "a", index: 11 }],
            },
            { kind: "vars", items: [{ name: "dp[11]", value: "min(3, 4, 3) = 3", state: "found" }] },
          ],
        },
        {
          title: "Return dp[11] = 3",
          body:
            "The last line returns `dp[amount]`, or -1 if it is still infinity (an amount that cannot be made). Here it is 3.\n\nOne pass over 11 amounts × 3 coins - at most 33 candidate checks instead of 928 recursive calls.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(amount · k) time · O(amount) space" },
          ],
        },
      ],
    },
  ],
};

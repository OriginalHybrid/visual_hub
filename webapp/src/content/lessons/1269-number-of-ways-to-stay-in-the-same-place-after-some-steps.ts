import type { Lesson } from "../../lib/types";

export const numberOfWaysToStayInTheSamePlace: Lesson = {
  question: 1269,
  statement:
    "You start at position 0 of an array of length `arrLen`. Each step you may stay, move left, or move right (never outside the array). Return the number of ways to end at position 0 after exactly `steps` steps, modulo 10⁹+7.",
  example: {
    input: "steps = 3, arrLen = 2",
    output: "4",
    explanation: "Valid sequences: stay-stay-stay, right-left-stay, right-stay-left, stay-right-left.",
  },
  tags: ["Dynamic Programming"],
  approaches: [
    {
      id: "recursion",
      name: "Try every move",
      tagline: "At each step branch into stay / left / right.",
      time: "O(3^steps)",
      space: "O(steps)",
      pseudocode: [
        "def ways(i, remaining):",
        "    if remaining == 0: return 1 if i == 0 else 0",
        "    total = ways(i, remaining - 1)",
        "    if i > 0: total += ways(i - 1, remaining - 1)",
        "    if i + 1 < arrLen: total += ways(i + 1, remaining - 1)",
        "    return total",
      ],
      code: `def num_ways(steps, arr_len):
    def ways(i, remaining):
        if remaining == 0:
            return 1 if i == 0 else 0
        total = ways(i, remaining - 1)
        if i > 0:
            total += ways(i - 1, remaining - 1)
        if i + 1 < arr_len:
            total += ways(i + 1, remaining - 1)
        return total
    return ways(0, steps)`,
      steps: [
        {
          title: "Start: ways(0, 3)",
          body:
            "The state is `(position, steps left)`. From position 0 you can stay or move right (moving left would leave the array). Each choice spawns its own branch.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: "i=0 · remaining=3", state: "active" }] },
          ],
        },
        {
          title: "Branch into stay and right",
          body:
            "`ways(0,3)` = `ways(0,2)` (stay) + `ways(1,2)` (right). Notice how `remaining` shrinks by one in every branch - the same `(i, remaining)` pair will be asked many times.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: "i=1 · remaining=2", state: "active" }, { name: "ways", args: "i=0 · remaining=2", state: "waiting" }] },
            { kind: "vars", items: [{ name: "i + 1 < arrLen", value: "1 < 2 ✓", state: "active" }] },
          ],
        },
        {
          title: "Same states repeat",
          body:
            "`ways(0,2)` appears from both the stay-stay branch and the right-left branch. Without memory the recursion recomputes it - the total tree has about 3³ = 27 leaves.",
          pseudoLine: 6,
          codeLine: 6,
          note: { kind: "warn", title: "Exponential", text: "For large steps this explodes - memoize or invert the loop." },
          visual: [
            { kind: "hash", label: "repeated states", entries: [{ key: "ways(0,2)", value: "asked twice", state: "found" }, { key: "ways(1,1)", value: "asked twice", state: "found" }] },
          ],
        },
        {
          title: "Base case: only position 0 counts",
          body: "When `remaining = 0` the branch contributes 1 only if the position is 0 - the four surviving leaves give the answer 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "surviving paths", values: ["stay stay stay", "right left stay", "right stay left", "stay right left"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "4" },
          ],
        },
      ],
    },
    {
      id: "memo",
      name: "Memoized recursion",
      tagline: "Cache each (position, steps left) so it is solved once.",
      time: "O(steps · min(arrLen, steps))",
      space: "O(steps · arrLen)",
      pseudocode: [
        "memo = {}",
        "def ways(i, remaining):",
        "    if remaining == 0: return i == 0",
        "    if (i, remaining) in memo: return memo[key]",
        "    total = stay + left + right (in bounds)",
        "    memo[(i, remaining)] = total % MOD",
        "    return memo[(i, remaining)]",
      ],
      code: `def num_ways(steps, arr_len):
    MOD = 10**9 + 7
    memo = {}
    def ways(i, remaining):
        if remaining == 0:
            return 1 if i == 0 else 0
        if (i, remaining) in memo:
            return memo[(i, remaining)]
        total = ways(i, remaining - 1)
        if i > 0:
            total += ways(i - 1, remaining - 1)
        if i + 1 < arr_len:
            total += ways(i + 1, remaining - 1)
        memo[(i, remaining)] = total % MOD
        return memo[(i, remaining)]
    return ways(0, steps)`,
      steps: [
        {
          title: "Add a cache",
          body: "Before computing, check the cache; after computing, store the answer. Each of the `steps × arrLen` states is now solved at most once.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0,2)", value: "2", state: "new" }, { key: "(1,1)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "First repeat is free",
          body: "The second time `ways(0,2)` is needed it is read from the cache - no new branches at all.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: "i=0 · remaining=2 (cached)", state: "returning" }] },
            { kind: "hash", label: "memo", entries: [{ key: "(0,2)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Answer still 4, much faster",
          body: "The count is unchanged - caching only removes duplicate work. Time drops from exponential to polynomial.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "4" }],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling DP",
      tagline: "Invert the recursion: step forward, keeping ways per position.",
      time: "O(steps · arrLen)",
      space: "O(arrLen)",
      pseudocode: [
        "dp = [1, 0, …, 0]        # ways to be at each position",
        "repeat steps times:",
        "    next[i] = dp[i] + dp[i-1] + dp[i+1]",
        "dp = next",
        "return dp[0]",
      ],
      code: `def num_ways(steps, arr_len):
    MOD = 10**9 + 7
    dp = [0] * arr_len
    dp[0] = 1
    for _ in range(steps):
        nxt = [0] * arr_len
        for i in range(arr_len):
            nxt[i] = dp[i]
            if i > 0:
                nxt[i] += dp[i - 1]
            if i + 1 < arr_len:
                nxt[i] += dp[i + 1]
            nxt[i] %= MOD
        dp = nxt
    return dp[0]`,
      steps: [
        {
          title: "dp = [1, 0]",
          body: "`dp[i]` = ways to be at position i **right now**. Before any step you are at 0 with certainty.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "dp", values: [1, 0], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "step", value: "0" }] },
          ],
        },
        {
          title: "After 1 step: [1, 1]",
          body: "`next[0] = dp[0] + dp[1] = 1`, `next[1] = dp[1] + dp[0] = 1` - one way to stay, one way to move right.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "dp[0]+dp[1]", op: "=", right: "", result: "1", verdictText: "position 0" },
            { kind: "array", label: "dp", values: [1, 1], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "After 2 steps: [2, 2]",
          body: "Every position gathers ways from itself and both neighbours: `[1+1, 1+1] = [2, 2]`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "array", label: "dp", values: [2, 2], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "step", value: "2" }] },
          ],
        },
        {
          title: "After 3 steps: dp[0] = 4",
          body:
            "`next[0] = 2 + 2 = 4`, `next[1] = 2 + 2 = 4`. The answer is `dp[0] = 4`.\n\nOnly two rows of state are ever needed, so memory is O(arrLen), not O(steps·arrLen).",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "ways to return to 0" },
            { kind: "answer", label: "return dp[0]", value: "4" },
          ],
        },
      ],
    },
  ],
};

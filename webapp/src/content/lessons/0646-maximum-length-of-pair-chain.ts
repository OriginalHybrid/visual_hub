import type { Lesson } from "../../lib/types";

export const maximumLengthOfPairChain: Lesson = {
  question: 646,
  statement:
    "You are given `n` pairs of numbers, and in every pair the first number is smaller than the second. A pair `(c, d)` can follow `(a, b)` in a chain only if `b < c` - the next pair must start strictly after the previous one ends. Return the length of the longest chain you can build; pairs may be reordered and you do not have to use them all.",
  example: {
    input: "pairs = [[1, 2], [2, 3], [3, 4]]",
    output: "2",
    explanation: "The longest chain is [1, 2] → [3, 4] because 2 < 3. [1, 2] → [2, 3] fails: 2 < 2 is false.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy", "Sorting"],
  approaches: [
    {
      id: "dfs-try-all",
      name: "Try every chain",
      tagline: "At every pair branch on taking it or skipping it, and keep the longer branch.",
      time: "O(2ⁿ)",
      space: "O(n) recursion stack",
      pseudocode: [
        "pairs = sorted(pairs)",
        "def dfs(i, last_end):",
        "    if i == len(pairs): return 0",
        "    take = 0",
        "    if pairs[i][0] > last_end:",
        "        take = 1 + dfs(i + 1, pairs[i][1])",
        "    skip = dfs(i + 1, last_end)",
        "    return max(take, skip)",
        "return dfs(0, -inf)",
      ],
      code: `def find_longest_chain(pairs):
    pairs.sort()
    def dfs(i, last_end):
        if i == len(pairs):
            return 0
        take = 0
        if pairs[i][0] > last_end:
            take = 1 + dfs(i + 1, pairs[i][1])
        skip = dfs(i + 1, last_end)
        return max(take, skip)
    return dfs(0, float('-inf'))`,
      steps: [
        {
          title: "Take it or skip it",
          body:
            "Sort the pairs by start so the recursion always reads them left to right. `dfs(i, last_end)` answers: what is the longest chain using `pairs[i:]` when the previous pair ended at `last_end`?\n\nAt each pair there are exactly two branches - take it (only when its start is greater than `last_end`) or skip it. The answer is the better of the two.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "pairs (sorted by start)",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              caption: "row = pair, columns = start, end",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, −∞)", args: "i = 0 · last_end = −∞", state: "active" }],
            },
          ],
        },
        {
          title: "1 > −∞ → take branch",
          body:
            "At `i = 0` the pair is `(1, 2)`. Compare its start with the last end: `1 > −∞` is true, so taking it is allowed.\n\nThe call becomes `take = 1 + dfs(1, 2)` - after taking `(1, 2)`, any next pair must start after 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,0": "active", "0,1": "muted" },
              caption: "comparing start 1 against last_end −∞",
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "−∞",
              result: "True",
              verdict: "match",
              verdictText: "can take (1, 2)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 2)", args: "after taking (1, 2)", state: "active" },
                { name: "dfs(0, −∞)", args: "waiting on the take branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 2): 2 > 2 is False",
          body:
            "The next pair is `(2, 3)`, but the chain being extended already ends at 2. A pair must start strictly after that end: `2 > 2` is false.\n\nSo `take` stays 0, and the skip branch `dfs(2, 2)` is called instead.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "compare" },
              caption: "start 2 of pair 1 against last_end 2",
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "skip (2, 3)", state: "active" },
                { name: "dfs(1, 2)", args: "take = 0", state: "waiting" },
                { name: "dfs(0, −∞)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 2): 3 > 2 → take",
          body:
            "Pair `(3, 4)` starts at 3, which is greater than 2 - it can follow. The take branch is `1 + dfs(3, 4)`.\n\nBut `dfs(3, 4)` hits the base case `i == len(pairs)` and returns 0, so `take = 1 + 0 = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "2,0": "active", "2,1": "compare" },
              caption: "start 3 of pair 2 against last_end 2",
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "can take (3, 4)",
            },
            { kind: "calc", left: "1 + dfs(3, 4)", op: "=", right: "1 + 0", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 4)", args: "i == len(pairs) → 0", state: "returning" },
                { name: "dfs(2, 2)", args: "take = 1", state: "active" },
                { name: "dfs(1, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −∞)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 2): max(1, 0) = 1",
          body:
            "The skip branch `dfs(3, 2)` has no pairs left, so it returns 0. Compare the two branches: `max(take, skip) = max(1, 0) = 1`.\n\nThat 1 is the best chain from `(3, 4)` onward when the previous end is 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "max(1, 0)", op: "=", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "returns 1", state: "returning" },
                { name: "dfs(1, 2)", args: "waiting", state: "active" },
                { name: "dfs(0, −∞)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 2) returns 1",
          body:
            "Inside `dfs(1, 2)`: take was 0 and skip was 1, so `max(0, 1) = 1`. Pair `(2, 3)` itself was skipped, but the chain after it is still usable.\n\nBack in `dfs(0, −∞)` the take branch becomes `1 + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "max(0, 1)", op: "=", right: "1", result: "1" },
            { kind: "calc", left: "take", op: "=", right: "1 + 1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 2)", args: "returns 1", state: "returning" },
                { name: "dfs(0, −∞)", args: "take = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Top level: max(2, 1) = 2",
          body:
            "The skip branch of the first call is `dfs(1, −∞)`: without `(1, 2)`, the best chain among `(2, 3)` and `(3, 4)` has length 1.\n\nSo the top level compares `take = 2` against `skip = 1` → `max(2, 1) = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "max(2, 1)", op: "=", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, −∞)", args: "returns 2", state: "returning" }],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The longest chain is `[1, 2] → [3, 4]`, length 2. The search is correct but explores both branches at every pair - exponential work for a tiny answer.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "[1, 2] → [3, 4]" }],
        },
      ],
    },
    {
      id: "sort-dp",
      name: "Sort + DP",
      tagline: "dp[i] = longest chain ending at pair i. Try every earlier pair that can precede it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pairs = sorted(pairs)",
        "dp = [1] * len(pairs)",
        "for i in range(len(pairs)):",
        "    for j in range(i):",
        "        if pairs[j][1] < pairs[i][0]:",
        "            dp[i] = max(dp[i], dp[j] + 1)",
        "return max(dp)",
      ],
      code: `def find_longest_chain(pairs):
    pairs.sort()
    dp = [1] * len(pairs)
    for i in range(len(pairs)):
        for j in range(i):
            if pairs[j][1] < pairs[i][0]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
      steps: [
        {
          title: "dp[i] = best chain ending at i",
          body:
            "After sorting by start, let `dp[i]` be the longest chain whose last pair is `pairs[i]`. A pair alone is always a chain of length 1, so `dp` starts as all ones.\n\nFor every `i` we look back at all `j < i`: if pair `j` ends before pair `i` starts, pair `i` can extend that chain.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "pairs (sorted by start)",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              caption: "row = pair, columns = start, end",
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1],
              caption: "dp[i] = longest chain ending at pair i",
            },
          ],
        },
        {
          title: "i = 1, j = 0: 2 < 2?",
          body:
            "The first comparison is pair 0 against pair 1. Pair 0 ends at 2 and pair 1 starts at 2. Compute `2 < 2` → false.\n\nA link needs a strict inequality, so `(1, 2)` cannot precede `(2, 3)` and `dp[1]` stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,1": "compare", "1,0": "active" },
              caption: "end of pair j vs start of pair i",
            },
            { kind: "array", label: "dp", values: [1, 1, 1] },
          ],
        },
        {
          title: "i = 2, j = 0: 2 < 3 → True",
          body:
            "Now `j = 0` (ends at 2) and `i = 2` (starts at 3): `2 < 3` is true, so pair 0 can precede pair 2.\n\nThe candidate chain is `dp[0] + 1 = 2`. Compute it before deciding whether it beats the current `dp[2] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "link allowed" },
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,1": "compare", "2,0": "active" },
            },
            { kind: "array", label: "dp", values: [1, 1, 1] },
          ],
        },
        {
          title: "dp[2] = max(1, 2) = 2",
          body:
            "The candidate 2 beats the current value 1, so `dp[2]` becomes 2. The chain is `(1, 2) → (3, 4)`.\n\nPair `(2, 3)` was not needed at all - pair 0 jumps straight to pair 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "dp[2]", op: "=", right: "max(1, 2)", result: "2" },
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,1": "found", "2,0": "found" },
            },
            { kind: "array", label: "dp", values: [1, 1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 2, j = 1: 3 < 3?",
          body:
            "Pair 1 ends at 3 and pair 2 starts at 3: `3 < 3` is false. Pair 1 cannot extend the chain either.\n\nAfter this, `dp[2] = 2` is final.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "1,1": "compare", "2,0": "active" },
            },
            { kind: "array", label: "dp", values: [1, 1, 2] },
          ],
        },
        {
          title: "Return max(dp) = 2",
          body:
            "The loop is done. The largest value in `dp` is 2 - the longest chain overall.\n\nSorting costs O(n log n) and the double loop O(n²), so this approach is O(n²) - far better than trying every chain.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "dp", values: [1, 1, 2], states: { 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-earliest-end",
      name: "Greedy by earliest end",
      tagline: "Sort by end and take every pair that starts after the last taken end.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "pairs = sorted(pairs, key=lambda p: p[1])",
        "count, last_end = 0, -inf",
        "for start, end in pairs:",
        "    if start > last_end:",
        "        count, last_end = count + 1, end",
        "return count",
      ],
      code: `def find_longest_chain(pairs):
    pairs.sort(key=lambda p: p[1])
    count, last_end = 0, float('-inf')
    for start, end in pairs:
        if start > last_end:
            count, last_end = count + 1, end
    return count`,
      steps: [
        {
          title: "Sort by end, not by start",
          body:
            "A different idea: whichever pair is picked first should end as early as possible, because an early end leaves maximum room for the rest. So sort by the second number.\n\nTrack `count` (pairs taken) and `last_end` (where the current chain ends).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "pairs (sorted by end)",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              caption: "row = pair, columns = start, end",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "last_end", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "First pair: 1 > −∞",
          body:
            "Nothing has been taken yet, so any start beats `−∞`: `1 > −∞` is true.\n\nCompute the comparison before acting on it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "1", op: ">", right: "−∞", result: "True", verdict: "match", verdictText: "fits the empty chain" },
          ],
        },
        {
          title: "Take it: count = 1, last_end = 2",
          body:
            "The pair is accepted: `count = 0 + 1 = 1` and `last_end = 2`. From now on a candidate must start strictly after 2.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Exchange argument",
            text: "Any chain whose first pair ends later can swap its first pair for the earliest-ending one without breaking the chain. So an optimal chain always exists that starts with the earliest end.",
          },
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "new" },
                { name: "last_end", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair (2, 3): 2 > 2 → skip",
          body:
            "The next pair starts at 2, exactly where the chain ends: `2 > 2` is false. A pair must start strictly after `last_end`.\n\nSo `(2, 3)` is skipped - `count` and `last_end` stay 1 and 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "last_end", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pair (3, 4): 3 > 2 → True",
          body:
            "The last pair starts at 3: `3 > 2` is true, so it fits after `(1, 2)`.\n\nAgain, compute first - the update happens in the next step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "1,0": "muted", "1,1": "muted", "2,0": "active" },
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "can extend the chain" },
          ],
        },
        {
          title: "Take it: count = 2, last_end = 4",
          body:
            "Accept: `count = 1 + 1 = 2` and `last_end = 4`. The chain is `[1, 2] → [3, 4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "muted", "1,1": "muted", "2,0": "found", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "found" },
                { name: "last_end", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "No pairs are left. The greedy took the earliest-ending pair and then every pair that started after it - here exactly the optimal chain.\n\nSorting dominates: O(n log n) time and O(1) extra space beyond the sort.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "[1, 2] → [3, 4]" }],
        },
      ],
    },
  ],
};

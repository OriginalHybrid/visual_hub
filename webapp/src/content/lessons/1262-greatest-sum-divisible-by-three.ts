import type { Lesson } from "../../lib/types";

export const greatestSumDivisibleByThree: Lesson = {
  question: 1262,
  statement:
    "Given an array of integers `nums`, choose a subset whose sum is as large as possible while being divisible by 3, and return that sum. The empty subset is allowed, so the answer is at least 0.",
  example: {
    input: "nums = [3,6,5,1,8]",
    output: "18",
    explanation: "The total is 23; dropping 5 (remainder 2) leaves 18 = 3 + 6 + 1 + 8.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "every-subset",
      name: "Try every subset",
      tagline: "The literal definition: check all 2ⁿ subsets and keep the best divisible one.",
      time: "O(2ⁿ)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for mask in 0 .. 2^n - 1:",
        "    total = sum of chosen numbers",
        "    if total % 3 == 0:",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def max_sum_div_three(nums):
    best = 0
    n = len(nums)
    for mask in range(1 << n):
        total = sum(nums[i] for i in range(n) if mask >> i & 1)
        if total % 3 == 0:
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "Enumerate subsets with a bitmask",
          body:
            "For 5 numbers there are `2^5 = 32` subsets. Bit `i` of `mask` says whether `nums[i]` is included - subset `0` is the empty one, subset `31` is everything.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [3, 6, 5, 1, 8] },
            { kind: "vars", items: [{ name: "masks", value: "0 … 31" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "mask = 10110₂ → 6 + 5 + 8",
          body: "Bits 1, 2 and 4 are set, so the subset is `{6, 5, 8}` with total 19. `19 % 3 = 1`, so it is rejected.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [3, 6, 5, 1, 8], states: { 1: "active", 2: "active", 4: "active" } },
            { kind: "calc", left: "6 + 5 + 8", op: "%", right: "3", result: "1", verdict: "too-big", verdictText: "remainder 1 → skip" },
          ],
        },
        {
          title: "mask = 11011₂ → 3 + 5 + 1 + 8 = 17",
          body: "Another candidate: total 17, `17 % 3 = 2` → rejected again. Most masks fail.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [3, 6, 5, 1, 8], states: { 0: "active", 2: "active", 3: "active", 4: "active" } },
            { kind: "calc", left: "3 + 5 + 1 + 8", op: "%", right: "3", result: "2", verdict: "too-big", verdictText: "remainder 2 → skip" },
          ],
        },
        {
          title: "mask = 11011 dropped 5 → 3 + 6 + 1 + 8 = 18",
          body: "The subset `{3, 6, 1, 8}` sums to 18 and `18 % 3 = 0`, so `best` becomes 18. No larger divisible subset exists, and the full scan proves it.",
          pseudoLine: 5,
          codeLine: 6,
          note: { kind: "warn", title: "Only for small inputs", text: "2ⁿ grows fast - fine for understanding, hopeless for large arrays." },
          visual: [
            { kind: "array", label: "nums", values: [3, 6, 5, 1, 8], states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found" } },
            { kind: "calc", left: "3 + 6 + 1 + 8", op: "%", right: "3", result: "0", verdict: "match", verdictText: "divisible → best = 18" },
            { kind: "answer", label: "return", value: "18" },
          ],
        },
      ],
    },
    {
      id: "sum-and-trim",
      name: "Sum, then trim",
      tagline: "Take everything, then remove the cheapest few numbers to fix the remainder.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(nums)",
        "if total % 3 == 1: remove the cheapest 1-remainder number",
        "    (or the two cheapest 2-remainder numbers)",
        "if total % 3 == 2: remove the cheapest 2-remainder number",
        "    (or the two cheapest 1-remainder numbers)",
        "return the remaining total",
      ],
      code: `def max_sum_div_three(nums):
    total = sum(nums)
    ones, twos = [], []
    for x in nums:
        if x % 3 == 1:
            ones.append(x)
        elif x % 3 == 2:
            twos.append(x)
    ones.sort()
    twos.sort()
    if total % 3 == 1:
        drop = min(ones[0] if ones else float("inf"),
                   sum(twos[:2]) if len(twos) >= 2 else float("inf"))
        total -= drop
    elif total % 3 == 2:
        drop = min(twos[0] if twos else float("inf"),
                   sum(ones[:2]) if len(ones) >= 2 else float("inf"))
        total -= drop
    return total`,
      steps: [
        {
          title: "Add everything: 23",
          body: "`3 + 6 + 5 + 1 + 8 = 23`. The remainder is 2, so we must remove a bit of value totalling remainder 2 (mod 3).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "3+6+5+1+8", op: "=", right: "", result: "23", verdictText: "23 % 3 = 2" },
            { kind: "vars", items: [{ name: "total", value: "23", state: "active" }] },
          ],
        },
        {
          title: "Sort numbers by remainder",
          body:
            "Split by remainder: numbers with remainder 1 are `[1]` (also 4, 7…), with remainder 2 are `[5, 8]` (also 2, 11…), remainder 0 are `[3, 6]`.\n\nRemainder-0 numbers never affect divisibility - always keep them.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "by remainder", entries: [{ key: "rem 0", value: "3, 6" }, { key: "rem 1", value: "1" }, { key: "rem 2", value: "5, 8" }] },
          ],
        },
        {
          title: "Remainder 2 → drop one 2 or two 1s",
          body:
            "To make the total divisible we can drop the smallest remainder-2 number (5) or the two smallest remainder-1 numbers (only one exists).\n\n`min(5, ∞) = 5`, so 5 is dropped: `23 − 5 = 18`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "min(5, ∞)", op: "=", right: "", result: "5", verdict: "match", verdictText: "cheapest fix" },
            { kind: "array", label: "nums", values: [3, 6, 5, 1, 8], states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "Return 18",
          body: "The remaining sum is `23 − 5 = 18`, divisible by 3 and clearly the largest possible (we removed the cheapest valid amount).",
          pseudoLine: 6,
          codeLine: 15,
          note: { kind: "tip", title: "Why cheapest is best", text: "Any fix must remove a remainder-2 amount; the smallest one loses the least sum." },
          visual: [{ kind: "answer", label: "return", value: "18" }],
        },
      ],
    },
    {
      id: "remainder-dp",
      name: "DP over remainders",
      tagline: "The reference solution: dp[r] = best sum with remainder r after each number.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp = [0, 0, 0]        # best sum per remainder",
        "for num in nums:",
        "    for candidate in [num + x for x in dp]:",
        "        dp[candidate % 3] = max(dp[candidate % 3], candidate)",
        "return dp[0]",
      ],
      code: `def max_sum_div_three(nums):
    dp = [0, 0, 0]
    for num in nums:
        for candidate in [num + x for x in dp]:
            dp[candidate % 3] = max(dp[candidate % 3], candidate)
    return dp[0]`,
      steps: [
        {
          title: "dp holds the best sum per remainder",
          body:
            "`dp[0]`, `dp[1]`, `dp[2]` store the largest subset sum seen so far with that remainder mod 3. Initially only the empty subset exists: `[0, 0, 0]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "dp[0]", value: "0" }, { key: "dp[1]", value: "0" }, { key: "dp[2]", value: "0" }] },
          ],
        },
        {
          title: "num = 3: extend every remainder",
          body:
            "Candidates are `3+0 = 3` for each remainder. `3 % 3 = 0`, so `dp[0] = max(0, 3) = 3`.\n\nNote the candidate list is snapshotted first - the loop must not see its own updates.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "candidates", values: [3, 3, 3], states: { 0: "active" } },
            { kind: "hash", label: "dp", entries: [{ key: "dp[0]", value: "3", state: "new" }, { key: "dp[1]", value: "0" }, { key: "dp[2]", value: "0" }] },
          ],
        },
        {
          title: "num = 6 … num = 5",
          body:
            "6 keeps `dp = [9, 0, 0]`. Then 5 gives candidates `14, 5, 5` → `dp[2] = 14`, `dp[1] = 5`, `dp[0]` stays 9.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "dp after 3, 6, 5", entries: [{ key: "dp[0]", value: "9" }, { key: "dp[1]", value: "5" }, { key: "dp[2]", value: "14" }] },
          ],
        },
        {
          title: "num = 1 and 8 → dp[0] = 18",
          body:
            "After 1: `dp = [9, 15, 6]`. After 8: the best remainder-0 candidate becomes `18`.\n\nReturning `dp[0]` gives 18 - same answer, but computed without sorting and in one pass.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "dp final", entries: [{ key: "dp[0]", value: "18", state: "found" }, { key: "dp[1]", value: "15" }, { key: "dp[2]", value: "20" }] },
            { kind: "answer", label: "return dp[0]", value: "18" },
          ],
        },
      ],
    },
  ],
};

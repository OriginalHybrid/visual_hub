import type { Lesson } from "../../lib/types";

export const validPermutationsForDISequence: Lesson = {
  question: 903,
  statement:
    "A permutation `perm` of the integers `0..n` is valid for a string `s` of length n when every `'I'` at position i means `perm[i] < perm[i+1]` and every `'D'` means `perm[i] > perm[i+1]`. Given `s`, return the number of valid permutations, modulo 10⁹ + 7.",
  example: {
    input: 's = "DID"',
    output: "5",
    explanation: "The valid permutations are 1032, 2031, 2130, 3021 and 3120.",
  },
  tags: ["Dynamic Programming", "String"],
  approaches: [
    {
      id: "try-every-permutation",
      name: "Try every permutation",
      tagline: "Generate all (n+1)! orderings and keep the ones that match every I and D.",
      time: "O((n+1)! · n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "for perm in permutations(range(len(s) + 1)):",
        "    ok = True",
        "    for i in range(len(s)):",
        "        compare perm[i], perm[i+1] per s[i]",
        "    if ok: count += 1",
        "return count % (10**9 + 7)",
      ],
      code: `from itertools import permutations

def num_perms_di(s):
    count = 0
    for perm in permutations(range(len(s) + 1)):
        ok = True
        for i in range(len(s)):
            if s[i] == "I":
                ok = ok and perm[i] < perm[i + 1]
            else:
                ok = ok and perm[i] > perm[i + 1]
        if ok:
            count += 1
    return count % (10**9 + 7)`,
      steps: [
        {
          title: "4! = 24 orderings to check",
          body:
            "`s = 'DID'` has length 3, so a permutation uses the 4 values 0, 1, 2, 3. The most literal solution: generate all `4! = 24` orderings and test each one against the pattern.\n\n`count` starts at 0.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["D", "I", "D"] },
            { kind: "vars", items: [{ name: "values", value: "0..3" }, { name: "permutations", value: "24" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "First perm: 0 > 1 is False",
          body:
            "The first generated ordering is `(0, 1, 2, 3)`. Position 0 says `'D'`, which requires `perm[0] > perm[1]`.\n\nCompute the comparison before deciding anything: `0 > 1` is **False**.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["D", "I", "D"], states: { 0: "active" } },
            { kind: "array", label: "perm", values: [0, 1, 2, 3], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", left: "0", op: ">", right: "1", result: "False", verdict: "too-small", verdictText: "'D' needs a drop, but 1 is bigger" },
          ],
        },
        {
          title: "ok = False → rejected",
          body:
            "`ok = ok and False` is False, and it can never become True again - one broken relation kills the whole permutation.\n\n`count` stays 0 and the loop moves to the next ordering.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "perm", values: [0, 1, 2, 3], states: { 0: "out", 1: "out", 2: "out", 3: "out" } },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "muted" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "A valid candidate: 1 > 0",
          body:
            "Jump to `perm = (1, 0, 3, 2)`. At position 0 the relation is `'D'`: `1 > 0` is **True** - this one passes the first test.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["D", "I", "D"], states: { 0: "active" } },
            { kind: "array", label: "perm", values: [1, 0, 3, 2], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "'D' satisfied" },
          ],
        },
        {
          title: "Next: 0 < 3",
          body:
            "Position 1 is `'I'`, requiring `perm[1] < perm[2]`: `0 < 3` is **True** as well.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["D", "I", "D"], states: { 1: "active" } },
            { kind: "array", label: "perm", values: [1, 0, 3, 2], states: { 0: "visited", 1: "compare", 2: "compare" } },
            { kind: "calc", left: "0", op: "<", right: "3", result: "True", verdict: "match", verdictText: "'I' satisfied" },
          ],
        },
        {
          title: "Last: 3 > 2",
          body:
            "Position 2 is `'D'` again: `3 > 2` is **True**. All three relations hold, so `ok` is still True.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["D", "I", "D"], states: { 2: "active" } },
            { kind: "array", label: "perm", values: [1, 0, 3, 2], states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare" } },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "'D' satisfied" },
          ],
        },
        {
          title: "All pass → count = 1",
          body:
            "Because `ok` survived every position, `count` grows to 1. The permutation 1032 is the first valid one.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "array", label: "perm", values: [1, 0, 3, 2], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "vars", items: [{ name: "ok", value: "True", state: "found" }, { name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "5 of 24 survive",
          body:
            "Checking the remaining orderings the same way leaves exactly five valid permutations.\n\nCorrect - but 24 checks for n = 3, and `(n+1)!` explodes: n = 10 already means 39,916,800 permutations.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "valid permutations", entries: [{ key: "1032", value: "✓", state: "found" }, { key: "2031", value: "✓", state: "found" }, { key: "2130", value: "✓", state: "found" }, { key: "3021", value: "✓", state: "found" }, { key: "3120", value: "✓", state: "found" }] },
            { kind: "answer", label: "return", value: "5", sub: "O((n+1)! · n) time" },
          ],
        },
      ],
    },
    {
      id: "dp-over-last-value",
      name: "DP over last value",
      tagline: "dp[j] = ways ending with rank j; every previous rank is tried for each new rank.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "dp = [1]                    # one element, rank 0",
        "for c in s:",
        "    new = [0] * (len(dp) + 1)",
        "    for j in range(len(new)):",
        "        for k in range(len(dp)):",
        "            if c == 'I' and k < j: new[j] += dp[k]",
        "            if c == 'D' and k >= j: new[j] += dp[k]",
        "    dp = new (mod MOD)",
        "return sum(dp) % MOD",
      ],
      code: `def num_perms_di(s):
    MOD = 10**9 + 7
    dp = [1]
    for c in s:
        new = [0] * (len(dp) + 1)
        for j in range(len(new)):
            for k in range(len(dp)):
                if c == "I" and k < j:
                    new[j] += dp[k]
                if c == "D" and k >= j:
                    new[j] += dp[k]
        dp = [x % MOD for x in new]
    return sum(dp) % MOD`,
      steps: [
        {
          title: "dp[j] = ways ending with rank j",
          body:
            "Build the permutation left to right. After `i+1` positions are placed, `dp[j]` counts the valid arrangements whose last value has rank j among those `i+1` values (0 = smallest).\n\nOne value placed: `dp = [1]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "dp", values: [1], indexLabels: ["0"], caption: "one arrangement, rank 0" },
            { kind: "vars", items: [{ name: "s", value: "DID" }] },
          ],
        },
        {
          title: "c = 'D' → two new ranks",
          body:
            "The next value must be **smaller** than the last one, and with two values placed it can land at rank 0 or rank 1. Allocate the new layer as zeros.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "dp (before)", values: [1], states: { 0: "active" } },
            { kind: "array", label: "new", values: [0, 0], indexLabels: ["0", "1"], caption: "one slot per possible rank" },
          ],
        },
        {
          title: "j = 0: only k ≥ 0 can feed it",
          body:
            "For `'D'` the new last value sits *below* the old one, so the old rank k must be ≥ j. At `j = 0` every k qualifies - and the only state is `k = 0` with 1 way.\n\nSum = 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [1], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "criterion", value: "k ≥ 0" }, { name: "sum", value: "1" }] },
          ],
        },
        {
          title: "new[0] = 1",
          body:
            "Write the sum into the new layer: `new[0] = 1`. The old state k = 0 shifted down to rank 0 - it is now the smallest of two values.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "new", values: [1, 0], indexLabels: ["0", "1"], states: { 0: "found" } },
          ],
        },
        {
          title: "j = 1: no k ≥ 1 yet",
          body:
            "For `j = 1` the old rank must be at least 1, but dp only has `k = 0`. The sum is 0, so `new[1] = 0`.\n\nThe layer after `'D'` is `[1, 0]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "dp", values: [1], states: { 0: "muted" } },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "k ≥ 1", value: "none" }, { name: "sum", value: "0" }] },
            { kind: "array", label: "new", values: [1, 0], indexLabels: ["0", "1"] },
          ],
        },
        {
          title: "dp = [1, 0]",
          body:
            "Assign the layer and move to the next character. `dp[0] = 1` counts the single pair (1, 0) - its last value is the smallest of the two. `dp[1] = 0` because ending at the largest rank would mean the last value went *up*, contradicting `'D'`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "dp", values: [1, 0], indexLabels: ["0", "1"] },
          ],
        },
        {
          title: "c = 'I': j = 2 sums dp[0] + dp[1]",
          body:
            "Now the next value is *above* the old one, so the old rank must be < j. At `j = 2` both old ranks qualify: `1 + 0 = 1`.\n\nIn the same layer `j = 0` gets nothing and `j = 1` gets `dp[0] = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp", values: [1, 0], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "dp = [0, 1, 1]",
          body:
            "After `'I'` the layer is `[0, 1, 1]` - two arrangements in total: one ending at rank 1 and one at rank 2. Rank 0 is empty because a value that just went up can never be the smallest.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "dp", values: [0, 1, 1], indexLabels: ["0", "1", "2"], states: { 1: "found", 2: "found" } },
          ],
        },
        {
          title: "c = 'D': j = 0 sums 0 + 1 + 1",
          body:
            "Last relation `'D'`. For `j = 0` every old rank qualifies: `0 + 1 + 1 = 2`.\n\nSimilarly `j = 1` gets `1 + 1 = 2`, `j = 2` gets 1, and `j = 3` gets nothing.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "dp", values: [0, 1, 1], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "calc", left: "0 + 1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "dp = [2, 2, 1, 0]",
          body:
            "The final layer, one entry per possible last rank. Every valid permutation is counted exactly once across the ranks.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "dp", values: [2, 2, 1, 0], indexLabels: ["0", "1", "2", "3"] },
          ],
        },
        {
          title: "Sum the ranks: 2 + 2 + 1 + 0 = 5",
          body:
            "The answer is the total over all last ranks: `2 + 2 + 1 + 0 = 5`.\n\nEach cell of the table sums O(n) previous cells - O(n³) time. The next approach computes the same sums with one sweep per layer.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2 + 2", op: "+", right: "1 + 0", result: "5" },
            { kind: "answer", label: "return", value: "5", sub: "O(n³) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Running prefix sums",
      tagline: "Same DP, but each layer is one sweep of running sums instead of a double loop.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [1] * (len(s) + 1)     # dp[j]: j unused values are smaller",
        "for c in s:",
        "    if c == 'I':",
        "        dp = dp[:-1]        # drop the dead last slot",
        "        for i in 1..len(dp)-1: dp[i] += dp[i-1]",
        "    else:",
        "        dp = dp[1:]         # drop the dead first slot",
        "        for i in len(dp)-2..0: dp[i] += dp[i+1]",
        "return dp[0] % MOD",
      ],
      code: `def num_perms_di(s):
    MOD = 10**9 + 7
    dp = [1] * (len(s) + 1)
    for c in s:
        if c == "I":
            dp = dp[:-1]
            for i in range(1, len(dp)):
                dp[i] = (dp[i] + dp[i - 1]) % MOD
        else:
            dp = dp[1:]
            for i in range(len(dp) - 2, -1, -1):
                dp[i] = (dp[i] + dp[i + 1]) % MOD
    return dp[0] % MOD`,
      steps: [
        {
          title: "dp[j]: j unused values are smaller",
          body:
            "A different state turns each transition into a single running sum. After placing the first `i+1` positions, `dp[j]` counts arrangements where exactly **j of the values not yet used** are smaller than the last placed value.\n\nFor `s = 'DID'` start with one value placed: any rank 0..3 is possible, so `dp = [1, 1, 1, 1]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "dp", values: [1, 1, 1, 1], indexLabels: ["0", "1", "2", "3"], caption: "j = unused values below the last placed one" },
            { kind: "vars", items: [{ name: "unused", value: "3" }] },
          ],
        },
        {
          title: "c = 'D': drop the dead dp[0]",
          body:
            "The next value must be **smaller** than the last. A state with `j = 0` has no unused value below the last one, so it can never make that move - `dp[0]` is dead and gets dropped.\n\nWhat remains, `[1, 1, 1]`, is re-indexed: slot i now holds the old `dp[i+1]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp (before)", values: [1, 1, 1, 1], states: { 0: "out" }, caption: "dp[0] can never satisfy 'D'" },
            { kind: "array", label: "dp (after slice)", values: [1, 1, 1], indexLabels: ["0", "1", "2"] },
          ],
        },
        {
          title: "Suffix sum at i = 1: 1 + 1",
          body:
            "For `'D'` the new count at rank j is the sum of all old counts above j: `new[j] = dp[j+1] + dp[j+2] + ...`. Do it in place, right to left.\n\nAt `i = 1`: `dp[1] = 1 + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "dp", values: [1, 1, 1], states: { 1: "active", 2: "compare" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "dp (updated)", values: [1, 2, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 0: 1 + 2 = 3",
          body:
            "The next cell reuses the value just written: `dp[0] = 1 + 2 = 3`. Right-to-left order matters - left to right would have added the stale 1 instead of the fresh 2.\n\nThe layer is now `[3, 2, 1]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 1], states: { 0: "active", 1: "compare" } },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "array", label: "dp (updated)", values: [3, 2, 1], states: { 0: "found" } },
          ],
        },
        {
          title: "c = 'I': drop the dead dp[2]",
          body:
            "Now the next value must be **larger** than the last. A state whose j equals the number of unused values has nothing left above it, so the last slot is dead: `[3, 2, 1] → [3, 2]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "dp (before)", values: [3, 2, 1], states: { 2: "out" }, caption: "no unused value above the last one" },
            { kind: "array", label: "dp (after slice)", values: [3, 2], indexLabels: ["0", "1"] },
          ],
        },
        {
          title: "Prefix sum at i = 1: 2 + 3",
          body:
            "For `'I'` the new count at rank j is the sum of old counts at or below j: `new[j] = dp[0] + ... + dp[j]`. In place, left to right.\n\nAt `i = 1`: `dp[1] = 2 + 3 = 5`, so the layer becomes `[3, 5]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "dp", values: [3, 2], states: { 0: "compare", 1: "active" } },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            { kind: "array", label: "dp (updated)", values: [3, 5], states: { 1: "found" } },
          ],
        },
        {
          title: "c = 'D': drop dp[0] again",
          body:
            "The last relation is `'D'`, so rank 0 is dead again: `[3, 5] → [5]`.\n\nOnly one slot is left, so the suffix loop has nothing to do.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp (before)", values: [3, 5], states: { 0: "out" } },
            { kind: "array", label: "dp (after slice)", values: [5], states: { 0: "active" } },
          ],
        },
        {
          title: "Return dp[0] = 5",
          body:
            "All positions are placed: the unused set is empty, only `j = 0` remains, and `dp[0] = 5` counts every valid permutation.\n\nEach of the n layers does one O(n) sweep - O(n²) time and O(n) space.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "5", op: "%", right: "10⁹ + 7", result: "5" },
            { kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

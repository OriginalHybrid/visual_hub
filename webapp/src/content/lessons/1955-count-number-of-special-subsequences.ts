import type { Lesson } from "../../lib/types";

export const countNumberOfSpecialSubsequences: Lesson = {
  question: 1955,
  statement:
    "A sequence is special if it is a positive number of 0s, followed by a positive number of 1s, then a positive number of 2s. Given `nums` containing only 0, 1 and 2, return the number of different special subsequences of `nums`, modulo 10⁹ + 7.",
  example: {
    input: "nums = [0,1,2,2]",
    output: "3",
    explanation:
      "The special subsequences are [0,1,2] using the first 2, [0,1,2] using the second 2, and [0,1,2,2].",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every subset of positions, decode it, and keep the ones that are sorted and contain 0, 1 and 2.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for mask in 1..2^n - 1:",
        "    seq = [nums[i] for i in range(n) if mask >> i & 1]",
        "    if seq == sorted(seq) and set(seq) == {0, 1, 2}:",
        "        total += 1",
        "return total % MOD",
      ],
      code: `def count_special(nums):
    MOD = 10**9 + 7
    n = len(nums)
    total = 0
    for mask in range(1, 1 << n):
        seq = [nums[i] for i in range(n) if mask >> i & 1]
        if seq == sorted(seq) and set(seq) == {0, 1, 2}:
            total += 1
    return total % MOD`,
      steps: [
        {
          title: "15 non-empty masks",
          body:
            "A subsequence is any subset of positions, so enumerate them with bit masks from 1 to `2^n - 1`. For `n = 4` that is 15 masks.\n\nEach mask will be decoded into its sequence, then checked.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "2⁴ − 1 = 15" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask 0111 → [0, 1, 2]",
          body:
            "Bit `i` of the mask says whether `nums[i]` is taken. `0111` picks indexes 0, 1 and 2 - the sequence `[0, 1, 2]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0111" },
                { name: "seq", value: "[0, 1, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Check passes → total = 1",
          body:
            "`[0, 1, 2]` is already sorted and contains all three values - exactly the definition of special. Increment `total`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "sorted?", value: "True" },
                { name: "values", value: "{0, 1, 2}" },
                { name: "total", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 1011 → [0, 1, 2] again",
          body:
            "Now take indexes 0, 1 and 3 - the other 2. The values are again `[0, 1, 2]` and the check passes: `total = 2`.\n\nSubsequences count by positions, not by values, so this is a different one.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "active", 1: "active", 2: "out", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1011" },
                { name: "seq", value: "[0, 1, 2]" },
                { name: "total", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 1100 → [2, 2]: rejected",
          body:
            "Taking only the two 2s gives `[2, 2]`. It is sorted, but `{2}` is missing 0 and 1, so the condition fails and nothing is added.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "seq", value: "[2, 2]" },
                { name: "values", value: "{2}", state: "muted" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mask 1111 → [0, 1, 2, 2]: count it",
          body:
            "All four elements: sorted, with all three values present. `total` becomes 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "seq", value: "[0, 1, 2, 2]" },
                { name: "total", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The three special subsequences are the two `[0, 1, 2]`s and the full `[0, 1, 2, 2]`. The modulus changes nothing at this size.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(2ⁿ · n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Track how many subsequences sit in each phase after every prefix, and store all of them in a table.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [[0, 0, 0]]          # counts per phase after each prefix",
        "for v in nums:",
        "    prev = dp[-1]",
        "    cur = prev[:]",
        "    if v == 0:",
        "        cur[0] = 2 * prev[0] + 1",
        "    elif v == 1:",
        "        cur[1] = 2 * prev[1] + prev[0]",
        "    else:",
        "        cur[2] = 2 * prev[2] + prev[1]",
        "    dp.append([x % MOD for x in cur])",
        "return dp[-1][2]",
      ],
      code: `def count_special(nums):
    MOD = 10**9 + 7
    dp = [[0, 0, 0]]
    for v in nums:
        prev = dp[-1]
        cur = prev[:]
        if v == 0:
            cur[0] = 2 * prev[0] + 1
        elif v == 1:
            cur[1] = 2 * prev[1] + prev[0]
        else:
            cur[2] = 2 * prev[2] + prev[1]
        dp.append([x % MOD for x in cur])
    return dp[-1][2]`,
      steps: [
        {
          title: "Three phases, one row each",
          body:
            "`dp[k]` holds three counters after the first `k` elements - one row per phase: `0s` (a run of zeros), `0s1s`, and `0s1s2s`.\n\nThe answer will be the last cell of the bottom row, `dp[2]` after all four elements.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["prefix", "∅", "0", "1", "2", "2"],
                ["0s", 0, "·", "·", "·", "·"],
                ["0s1s", 0, "·", "·", "·", "·"],
                ["0s1s2s", 0, "·", "·", "·", "·"],
              ],
              caption: "column ∅ is the empty prefix",
            },
          ],
        },
        {
          title: "v = 0: cur[0] = 2·0 + 1 = 1",
          body:
            "A 0 can extend every existing 0-run (append it) and can also start a brand-new run - that is the `+ 1`. It cannot extend phase 1 or 2.\n\n`2·0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["prefix", "∅", "0", "1", "2", "2"],
                ["0s", 0, 1, "·", "·", "·"],
                ["0s1s", 0, 0, "·", "·", "·"],
                ["0s1s2s", 0, 0, "·", "·", "·"],
              ],
              states: { "1,2": "active" },
            },
            { kind: "calc", label: "v = 0", left: "cur[0]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "v = 1: cur[1] = 2·0 + 1 = 1",
          body:
            "A 1 either extends an existing `0s1s` sequence or appends to any `0s` run: `2·prev[1] + prev[0] = 2·0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["prefix", "∅", "0", "1", "2", "2"],
                ["0s", 0, 1, 1, "·", "·"],
                ["0s1s", 0, 0, 1, "·", "·"],
                ["0s1s2s", 0, 0, 0, "·", "·"],
              ],
              states: { "2,3": "active", "1,2": "compare" },
            },
            { kind: "calc", label: "v = 1", left: "cur[1]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "v = 2: cur[2] = 2·0 + 1 = 1",
          body:
            "Symmetrically, a 2 extends `0s1s2s` or completes a `0s1s`: `2·prev[2] + prev[1] = 2·0 + 1 = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["prefix", "∅", "0", "1", "2", "2"],
                ["0s", 0, 1, 1, 1, "·"],
                ["0s1s", 0, 0, 1, 1, "·"],
                ["0s1s2s", 0, 0, 0, 1, "·"],
              ],
              states: { "3,4": "active", "2,3": "compare" },
            },
            { kind: "calc", label: "v = 2", left: "cur[2]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "Second 2: cur[2] = 2·1 + 1 = 3",
          body:
            "The same value is read again. The one existing special subsequence either skips this 2 or appends it - two choices - and the one `0s1s` sequence can be completed here.\n\n`2·1 + 1 = 3`.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why double?",
            text: "Each subsequence that already ended in phase 2 keeps its old copy and gains a new copy with this 2 appended, so it is counted twice. The extra prev[1] covers sequences that end with this 2.",
          },
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["prefix", "∅", "0", "1", "2", "2"],
                ["0s", 0, 1, 1, 1, 1],
                ["0s1s", 0, 0, 1, 1, 1],
                ["0s1s2s", 0, 0, 0, 1, 3],
              ],
              states: { "3,5": "active", "3,4": "compare", "2,5": "compare" },
            },
            { kind: "calc", label: "v = 2 again", left: "cur[2]", op: "=", right: "2 × 1 + 1", result: "3" },
          ],
        },
        {
          title: "Return dp[-1][2] = 3",
          body:
            "The bottom-right value counts every complete `0s1s2s` subsequence: 3.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "three-state-dp",
      name: "Three-state DP",
      tagline: "The table's last column is all the next step needs - keep just three counters, updated in place.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp = [0, 0, 0]        # counts for 0s, 0s1s, 0s1s2s",
        "for v in nums:",
        "    if v == 0:",
        "        dp[0] = 2 * dp[0] + 1",
        "    elif v == 1:",
        "        dp[1] = 2 * dp[1] + dp[0]",
        "    else:",
        "        dp[2] = 2 * dp[2] + dp[1]",
        "    dp = [x % MOD for x in dp]",
        "return dp[2]",
      ],
      code: `def count_special(nums):
    MOD = 10**9 + 7
    dp = [0, 0, 0]
    for v in nums:
        if v == 0:
            dp[0] = 2 * dp[0] + 1
        elif v == 1:
            dp[1] = 2 * dp[1] + dp[0]
        else:
            dp[2] = 2 * dp[2] + dp[1]
        dp = [x % MOD for x in dp]
    return dp[2]`,
      steps: [
        {
          title: "One counter per phase",
          body:
            "The table's last column is all the next step ever reads, so collapse it into three integers: `dp[0]` counts 0-runs, `dp[1]` counts `0s1s`, `dp[2]` counts complete special sequences.\n\nAll start at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              label: "dp",
              items: [
                { name: "dp[0] · 0s", value: "0" },
                { name: "dp[1] · 0s1s", value: "0" },
                { name: "dp[2] · 0s1s2s", value: "0" },
              ],
            },
          ],
        },
        {
          title: "v = 0: dp[0] = 2·0 + 1 = 1",
          body:
            "Every 0-run can keep its old copy or take this 0 (double), and a new run starts here (`+ 1`).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              label: "dp",
              items: [
                { name: "dp[0] · 0s", value: "1", state: "new" },
                { name: "dp[1] · 0s1s", value: "0" },
                { name: "dp[2] · 0s1s2s", value: "0" },
              ],
            },
            { kind: "calc", left: "dp[0]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "v = 1: dp[1] = 2·0 + 1 = 1",
          body:
            "Every `0s1s` sequence doubles, and each of the one 0-runs can gain this 1: `2·dp[1] + dp[0] = 2·0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              label: "dp",
              items: [
                { name: "dp[0] · 0s", value: "1" },
                { name: "dp[1] · 0s1s", value: "1", state: "new" },
                { name: "dp[2] · 0s1s2s", value: "0" },
              ],
            },
            { kind: "calc", left: "dp[1]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "v = 2: dp[2] = 2·0 + 1 = 1",
          body:
            "Every complete sequence doubles, and each `0s1s` can be finished with this 2: `2·0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted" },
            },
            {
              kind: "vars",
              label: "dp",
              items: [
                { name: "dp[0] · 0s", value: "1" },
                { name: "dp[1] · 0s1s", value: "1" },
                { name: "dp[2] · 0s1s2s", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "dp[2]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "Second 2: dp[2] = 2·1 + 1 = 3",
          body:
            "Now `dp[2]` is already 1: it either skips this 2 or appends it (`2·1`), and the single `0s1s` also completes here (`+ 1`).\n\n`2·1 + 1 = 3`. The modulus `10⁹ + 7` is applied after every element so the counters never explode.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Each element is processed once with a constant number of operations, and only three counters are kept - O(n) time and O(1) space.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "vars",
              label: "dp",
              items: [
                { name: "dp[0] · 0s", value: "1" },
                { name: "dp[1] · 0s1s", value: "1" },
                { name: "dp[2] · 0s1s2s", value: "3", state: "found" },
              ],
            },
            { kind: "calc", left: "dp[2]", op: "=", right: "2 × 1 + 1", result: "3" },
          ],
        },
        {
          title: "Return dp[2] = 3",
          body:
            "All four elements have been folded into the counters, and `dp[2]` is the number of special subsequences.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};

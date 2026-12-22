import type { Lesson } from "../../lib/types";

export const fourKeysKeyboard: Lesson = {
  question: 651,
  statement:
    "Imagine a special keyboard with four keys: `A` prints one `'A'`; `Ctrl-A` selects everything on the screen; `Ctrl-C` copies the selection; `Ctrl-V` pastes the copied text. Given `n` keystrokes, return the maximum number of `'A'`s you can print. Pressing `A` always helps, so \"at most n keys\" and \"exactly n keys\" give the same answer.",
  example: {
    input: "n = 7",
    output: "9",
    explanation: "A, A, A, Ctrl-A, Ctrl-C, Ctrl-V, Ctrl-V: 3 A's are copied, then pasted twice → 9.",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "recursive-brute-force",
      name: "Recursive brute force",
      tagline: "After k keys you can have max_a(k) A's; then select, copy and paste the rest - try every k.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "best = n                      # press A n times",
        "for copy_at in 1..n-3:",
        "    pastes = n - copy_at - 2   # Ctrl-A + Ctrl-C cost 2",
        "    candidate = max_a(copy_at) * (pastes + 1)",
        "    best = max(best, candidate)",
        "return best",
      ],
      code: `def max_a(n):
    best = n
    for copy_at in range(1, n - 2):
        pastes = n - copy_at - 2
        best = max(best, max_a(copy_at) * (pastes + 1))
    return best`,
      steps: [
        {
          title: "Baseline: seven A presses",
          body:
            "Any plan looks like: type some A's, then repeat “copy everything, paste a few times”. The simplest plan is all A's - `best = n = 7` before any burst is tried.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "vars", label: "n = 7", items: [{ name: "best", value: "7" }] }],
        },
        {
          title: "copy_at = 1: pastes = 7 - 1 - 2 = 4",
          body:
            "Split the keys: `copy_at` keys build A's, then Ctrl-A and Ctrl-C cost 2 keys, and every remaining key is a paste.\n\nFor `copy_at = 1`: `7 - 1 - 2 = 4` pastes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "7 - 1", op: "−", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "copy_at", value: "1" }, { name: "pastes", value: "4" }] },
          ],
        },
        {
          title: "1 × 5 = 5 < 7 → keep 7",
          body:
            "With one key, `max_a(1) = 1` (just press A). The burst multiplies by `pastes + 1`: `1 × 5 = 5` A's.\n\n`5 < 7`, so `best` stays 7.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "5", result: "5", verdictText: "5 < best 7 → no change" },
            {
              kind: "array",
              label: "candidate by copy_at",
              values: ["5", "?", "?", "?"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "copy_at = 2: pastes = 7 - 2 - 2 = 3",
          body: "One key later: `7 - 2 - 2 = 3` pastes left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "7 - 2", op: "−", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "copy_at", value: "2" }, { name: "pastes", value: "3" }] },
          ],
        },
        {
          title: "2 × 4 = 8 → new best",
          body:
            "`max_a(2) = 2` (two A presses - a burst needs at least 3 keys). Then `2 × (3 + 1) = 8` A's.\n\n`8 > 7`, so `best = 8`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "4", result: "8", verdict: "match", verdictText: "8 > 7 → best = 8" },
            {
              kind: "array",
              label: "candidate by copy_at",
              values: ["5", "8", "?", "?"],
              indexLabels: [1, 2, 3, 4],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "copy_at = 3: pastes = 7 - 3 - 2 = 2",
          body: "`7 - 3 - 2 = 2` pastes - two pastes after the copy.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "7 - 3", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "copy_at", value: "3" }, { name: "pastes", value: "2" }] },
          ],
        },
        {
          title: "3 × 3 = 9 → new best",
          body:
            "`max_a(3) = 3` - with 3 keys, pressing A is the best you can do. The burst gives `3 × 3 = 9 > 8`, so `best = 9`.\n\nThis is exactly the example plan: A, A, A, Ctrl-A, Ctrl-C, Ctrl-V, Ctrl-V.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "match", verdictText: "9 > 8 → best = 9" },
            {
              kind: "array",
              label: "candidate by copy_at",
              values: ["5", "8", "9", "?"],
              indexLabels: [1, 2, 3, 4],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "copy_at = 4: pastes = 1",
          body: "The last split: `7 - 4 - 2 = 1` paste.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "7 - 4", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "copy_at", value: "4" }, { name: "pastes", value: "1" }] },
          ],
        },
        {
          title: "4 × 2 = 8 ≤ 9 → keep 9",
          body:
            "`max_a(4) = 4` and the burst multiplies by 2: `4 × 2 = 8` A's, no better than 9.\n\nThe loop ends.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "2", result: "8", verdictText: "8 ≤ 9 → no change" },
            {
              kind: "array",
              label: "candidate by copy_at",
              values: ["5", "8", "9", "8"],
              indexLabels: [1, 2, 3, 4],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Return best = 9",
          body:
            "Every possible place for the last copy burst was tried and 9 is the maximum.\n\nNotice how `max_a` was recomputed from scratch for every `copy_at` - that repetition is where the exponential time goes.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidate by copy_at",
              values: ["5", "8", "9", "8"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "best = 9 at copy_at = 3",
            },
            { kind: "answer", label: "return", value: "9", sub: "A×3, Ctrl-A, Ctrl-C, Ctrl-V×2" },
          ],
        },
      ],
    },
    {
      id: "dp-all-bursts",
      name: "DP over every burst",
      tagline: "Fill best[k] for every keystroke count; each entry tries every possible length of the last burst.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 1)",
        "for i in 1..n:",
        "    dp[i] = dp[i-1] + 1            # press A",
        "    for burst in 3..i:             # Ctrl-A, Ctrl-C, pastes",
        "        dp[i] = max(dp[i], dp[i-burst] * (burst - 1))",
        "return dp[n]",
      ],
      code: `def max_a(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i - 1] + 1
        for burst in range(3, i + 1):
            dp[i] = max(dp[i], dp[i - burst] * (burst - 1))
    return dp[n]`,
      steps: [
        {
          title: "Base: dp[0] = 0",
          body:
            "`dp[i]` = max A's using exactly i keys. Zero keys → 0 A's. The table is filled left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "?", "?", "?", "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "dp[0..6] are already filled",
          body:
            "For every i the recurrence first tries pressing A: `dp[i] = dp[i-1] + 1`, which alone gives `dp[i] = i`. A burst can only tie before i = 7 - at i = 6, `dp[3] × 2 = 6`.\n\nSo `dp = [0, 1, 2, 3, 4, 5, 6, ?]` when the interesting iteration starts.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "?"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              caption: "no burst has beaten plain A presses yet",
            },
          ],
        },
        {
          title: "i = 7: pressing A gives 7",
          body: "`dp[7] = dp[6] + 1 = 6 + 1 = 7`. Now try every possible last burst.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "7"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 7: "active" },
            },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
          ],
        },
        {
          title: "burst 3: 4 × 2 = 8",
          body:
            "A burst of 3 keys = Ctrl-A, Ctrl-C, one paste → the screen doubles. Starting from `dp[7-3] = dp[4] = 4`: `4 × 2 = 8`.\n\n`8 > 7` → `dp[7] = 8`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "8"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 4: "compare", 7: "active" },
            },
            { kind: "calc", left: "4", op: "×", right: "2", result: "8", verdict: "match", verdictText: "8 > 7 → dp[7] = 8" },
          ],
        },
        {
          title: "burst 4: 3 × 3 = 9",
          body:
            "4 keys = select, copy, two pastes → ×3. `dp[7-4] × 3 = dp[3] × 3 = 3 × 3 = 9`.\n\n`9 > 8` → `dp[7] = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "9"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 3: "compare", 7: "found" },
            },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "match", verdictText: "9 > 8 → dp[7] = 9" },
          ],
        },
        {
          title: "burst 5: 2 × 4 = 8",
          body:
            "5 keys → ×4: `dp[7-5] × 4 = dp[2] × 4 = 2 × 4 = 8`.\n\nSmaller than 9 → no change.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "4", result: "8", verdictText: "8 ≤ 9 → no change" },
            { kind: "vars", items: [{ name: "dp[7]", value: "9", state: "found" }] },
          ],
        },
        {
          title: "bursts 6 and 7 are even smaller",
          body:
            "`dp[1] × 5 = 1 × 5 = 5` and `dp[0] × 6 = 0 × 6 = 0`. The best stays 9 - a burst of 4 keys wins.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "5", result: "5" },
            { kind: "calc", left: "0", op: "×", right: "6", result: "0" },
          ],
        },
        {
          title: "Return dp[7] = 9",
          body:
            "Each entry is computed once from earlier ones, so the whole table costs O(n²) - and it is correct for every n, with no special cases.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "9"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-three-four",
      name: "DP with 3× and 4× bursts",
      tagline: "Only bursts that multiply by 3 or 4 ever win, so each entry needs just two lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if n < 7: return n",
        "dp = list(range(n + 1))      # dp[i] = i for i <= 6",
        "for i in 7..n:",
        "    dp[i] = max(dp[i-4] * 3, dp[i-5] * 4)",
        "return dp[n]",
      ],
      code: `def max_a(n):
    if n < 7:
        return n
    dp = list(range(n + 1))
    for i in range(7, n + 1):
        dp[i] = max(dp[i - 4] * 3, dp[i - 5] * 4)
    return dp[n]`,
      steps: [
        {
          title: "n = 7 is not < 7",
          body:
            "For fewer than 7 keys a burst never beats typing A's, so the code returns n immediately. `7 < 7` is False - we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "7", op: "<", right: "7", result: "False", verdictText: "so we don't return early" },
            { kind: "vars", items: [{ name: "n", value: "7" }] },
          ],
        },
        {
          title: "Baseline dp[i] = i",
          body:
            "Start from `dp[i] = i` for every i ≤ 6 - the O(n²) table proved those are optimal. From i = 7 on, each entry is rebuilt from two candidates only.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "7"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "the starting table",
            },
          ],
        },
        {
          title: "i = 7: ×3 candidate from dp[3]",
          body:
            "A 4-key burst multiplies by 3. Compute it: `dp[7 - 4] × 3 = dp[3] × 3 = 3 × 3 = 9`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "7"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 3: "compare", 7: "active" },
            },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdictText: "candidate A = 9" },
          ],
        },
        {
          title: "i = 7: ×4 candidate from dp[2]",
          body:
            "A 5-key burst multiplies by 4. Compute it: `dp[7 - 5] × 4 = dp[2] × 4 = 2 × 4 = 8`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "7"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 2: "compare", 7: "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8", verdictText: "candidate B = 8" },
          ],
        },
        {
          title: "max(9, 8) = 9 → dp[7] = 9",
          body:
            "Both candidates are computed before the comparison: `max(9, 8) = 9`, so `dp[7] = 9`.\n\nOn n = 10 the same comparison goes the other way: `dp[6] × 3 = 18` but `dp[5] × 4 = 20`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "2", "3", "4", "5", "6", "9"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 7: "found" },
            },
            { kind: "vars", items: [{ name: "dp[7]", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Why only 3 and 4?",
          body:
            "A burst of b keys multiplies by `b - 1` and costs b keys. Long bursts are dominated: the exhaustive O(n²) table shows that for every n the winning burst is always a ×3 or a ×4, so those two candidates are all this loop needs.\n\nThat is why each entry needs just two lookups: `dp[i-4]` and `dp[i-5]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "last burst",
              values: ["×2", "×3", "×4", "×5"],
              indexLabels: ["3 keys", "4 keys", "5 keys", "6 keys"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
              caption: "only ×3 and ×4 survive in the optimal mix",
            },
          ],
        },
        {
          title: "Return dp[7] = 9",
          body:
            "One pass, two multiplications per entry: O(n) time instead of O(n²). The answer matches the exhaustive DP: 9.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};

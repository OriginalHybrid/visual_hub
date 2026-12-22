import type { Lesson } from "../../lib/types";

export const reverseSubarrayToMaximizeArrayValue: Lesson = {
  question: 1330,
  statement:
    "The value of an integer array is the sum of `|nums[i] - nums[i + 1]|` over every adjacent pair. You may reverse exactly one subarray of `nums` (the whole array and a single element both count). Return the maximum possible value after that one reversal.",
  example: {
    input: "nums = [2,3,1,5,4]",
    output: "10",
    explanation:
      "Reversing the subarray [3,1,5] (indices 1..3) gives [2,5,1,3,4]. Its value is |2-5| + |5-1| + |1-3| + |3-4| = 3 + 4 + 2 + 1 = 10, the best possible.",
  },
  tags: ["Array", "Math", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Reverse every subarray, recompute the whole value, keep the best. The literal reading of the statement.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "best = value(nums)",
        "for l in range(n):",
        "    for r in range(l + 1, n):",
        "        candidate = reverse nums[l..r]",
        "        best = max(best, value(candidate))",
        "return best",
      ],
      code: `def max_value_after_reverse(nums):
    def value(a):
        return sum(abs(a[i] - a[i + 1]) for i in range(len(a) - 1))
    best = value(nums)
    for l in range(len(nums)):
        for r in range(l + 1, len(nums)):
            candidate = nums[:l] + nums[l:r + 1][::-1] + nums[r + 1:]
            best = max(best, value(candidate))
    return best`,
      steps: [
        {
          title: "Value = sum of gaps",
          body:
            "For `[2, 3, 1, 5, 4]` the adjacent gaps are `1, 2, 4, 1`, so the starting value is `1 + 2 + 4 + 1 = 8`.\n\nEvery subarray `l..r` with `r > l` is a candidate - reversing a single element changes nothing, so those are skipped.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              connectors: [
                { from: 0, to: 1, label: "1", tone: "muted" },
                { from: 1, to: 2, label: "2", tone: "muted" },
                { from: 2, to: 3, label: "4", tone: "muted" },
                { from: 3, to: 4, label: "1", tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "gaps", value: "1, 2, 4, 1" },
                { name: "best", value: "8" },
                { name: "subarrays", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Try l = 0, r = 1",
          body:
            "Reverse just `[2, 3]` → `[3, 2, 1, 5, 4]`. Recomputing the value from scratch gives `1 + 1 + 4 + 1 = 7`.\n\nWorse than 8 - the reversal hurt here.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [3, 2, 1, 5, 4],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
              connectors: [
                { from: 0, to: 1, label: "1", tone: "amber" },
                { from: 1, to: 2, label: "1", tone: "muted" },
                { from: 2, to: 3, label: "4", tone: "muted" },
                { from: 3, to: 4, label: "1", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "value", value: "1 + 1 + 4 + 1 = 7" }] },
          ],
        },
        {
          title: "best stays 8",
          body:
            "`max(8, 7) = 8`. The best is unchanged; the loop moves on to the next `r`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "best", value: "max(8, 7) = 8" }] }],
        },
        {
          title: "Try l = 0, r = 3",
          body:
            "Reverse `[2, 3, 1, 5]` → `[5, 1, 3, 2, 4]`. Its value is `4 + 2 + 1 + 2 = 9`.\n\nBetter than 8 - the loop remembers it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [5, 1, 3, 2, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
              connectors: [
                { from: 0, to: 1, label: "4", tone: "amber" },
                { from: 1, to: 2, label: "2", tone: "muted" },
                { from: 2, to: 3, label: "1", tone: "muted" },
                { from: 3, to: 4, label: "2", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "value", value: "4 + 2 + 1 + 2 = 9" }] },
          ],
        },
        {
          title: "best becomes 9",
          body: "`max(8, 9) = 9`. One reversal now leads.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "best", value: "max(8, 9) = 9", state: "found" }] }],
        },
        {
          title: "Try l = 1, r = 3",
          body:
            "Reverse `[3, 1, 5]` → `[2, 5, 1, 3, 4]`. The gaps are `3, 4, 2, 1`, so the value is `10` - the best so far.\n\nThis is exactly the reversal from the example.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [2, 5, 1, 3, 4],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              connectors: [
                { from: 0, to: 1, label: "3", tone: "amber" },
                { from: 1, to: 2, label: "4", tone: "muted" },
                { from: 2, to: 3, label: "2", tone: "muted" },
                { from: 3, to: 4, label: "1", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "value", value: "3 + 4 + 2 + 1 = 10" }] },
          ],
        },
        {
          title: "best becomes 10",
          body: "`max(9, 10) = 10`. Every later reversal must beat this to matter.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "best", value: "max(9, 10) = 10", state: "found" }] }],
        },
        {
          title: "Try l = 2, r = 4",
          body:
            "Reverse `[1, 5, 4]` → `[2, 3, 4, 5, 1]` with value `1 + 1 + 1 + 4 = 7`.\n\nNo improvement - many reversals actually lower the value.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [2, 3, 4, 5, 1],
              states: { 2: "active", 3: "active", 4: "active" },
              window: { from: 2, to: 4 },
              connectors: [
                { from: 0, to: 1, label: "1", tone: "muted" },
                { from: 1, to: 2, label: "1", tone: "muted" },
                { from: 2, to: 3, label: "1", tone: "muted" },
                { from: 3, to: 4, label: "4", tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "value", value: "1 + 1 + 1 + 4 = 7" }] },
          ],
        },
        {
          title: "All 10 subarrays checked",
          body:
            "With `n = 5` there are `5 · 4 / 2 = 10` subarrays of length at least 2. Each one rebuilds the array (`O(n)`) and rescans it (`O(n)`), so the whole search is `O(n³)`.\n\nFor `n = 10^4` that is hopeless - the next approaches avoid recomputing everything.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [2, 3, 1, 5, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "vars", items: [{ name: "best", value: "10" }, { name: "checked", value: "10 subarrays" }] },
          ],
        },
        {
          title: "Return 10",
          body: "The best value found across every reversal is returned.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "reverse [3, 1, 5]" }],
        },
      ],
    },
    {
      id: "boundary-edges",
      name: "Only the boundary edges change",
      tagline: "Reversing l..r keeps every gap inside the window - just in reverse order. Evaluate each subarray in O(1) instead of O(n).",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "base = value(nums)",
        "best = base",
        "for l in range(n):",
        "    for r in range(l + 1, n):",
        "        gain = 0",
        "        if l > 0: gain += |nums[l-1] - nums[r]| - |nums[l-1] - nums[l]|",
        "        if r < n-1: gain += |nums[l] - nums[r+1]| - |nums[r] - nums[r+1]|",
        "        best = max(best, base + gain)",
        "return best",
      ],
      code: `def max_value_after_reverse(nums):
    n = len(nums)
    base = sum(abs(nums[i] - nums[i - 1]) for i in range(1, n))
    best = base
    for l in range(n):
        for r in range(l + 1, n):
            gain = 0
            if l > 0:
                gain += abs(nums[l - 1] - nums[r]) - abs(nums[l - 1] - nums[l])
            if r < n - 1:
                gain += abs(nums[l] - nums[r + 1]) - abs(nums[r] - nums[r + 1])
            best = max(best, base + gain)
    return best`,
      steps: [
        {
          title: "The inside is just mirrored",
          body:
            "Reverse `l..r`. The gaps strictly inside the window are the same set of absolute differences, only traversed backwards - their total is unchanged.\n\nOnly the two edges crossing the window boundary can change: `(l-1, l)` becomes `(l-1, r)` and `(r, r+1)` becomes `(l, r+1)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              window: { from: 1, to: 3 },
              states: { 1: "active", 2: "active", 3: "active" },
              connectors: [
                { from: 0, to: 1, label: "changes", tone: "amber" },
                { from: 1, to: 2, label: "kept", tone: "muted" },
                { from: 2, to: 3, label: "kept", tone: "muted" },
                { from: 3, to: 4, label: "changes", tone: "amber" },
              ],
              caption: "window l = 1, r = 3",
            },
          ],
        },
        {
          title: "base = 8 once",
          body:
            "Compute the original value a single time: `base = 1 + 2 + 4 + 1 = 8`. Every candidate will be expressed as `base + gain`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              connectors: [
                { from: 0, to: 1, label: "1", tone: "muted" },
                { from: 1, to: 2, label: "2", tone: "muted" },
                { from: 2, to: 3, label: "4", tone: "muted" },
                { from: 3, to: 4, label: "1", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "base", value: "8" }, { name: "best", value: "8" }] },
          ],
        },
        {
          title: "l = 1, r = 3: left edge",
          body:
            "The edge before the window was `|2 - 3| = 1`; after the reversal it is `|2 - 5| = 3` - the cell just before the window now touches its other end.\n\nSo the left boundary contributes `3 - 1 = +2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              states: { 0: "compare", 1: "active", 3: "active" },
              window: { from: 1, to: 3 },
              connectors: [
                { from: 0, to: 1, label: "|2−3| = 1", tone: "muted" },
                { from: 0, to: 3, label: "|2−5| = 3", tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "left gain", value: "3 − 1 = +2", state: "found" }] },
          ],
        },
        {
          title: "Right edge: +0",
          body:
            "The edge after the window was `|5 - 4| = 1`; it becomes `|3 - 4| = 1`. No change on the right side.\n\nTotal gain for `l = 1, r = 3`: `2 + 0 = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              states: { 1: "active", 3: "compare", 4: "active" },
              window: { from: 1, to: 3 },
              connectors: [
                { from: 3, to: 4, label: "|5−4| = 1", tone: "muted" },
                { from: 1, to: 4, label: "|3−4| = 1", tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "total gain", value: "2 + 0 = 2", state: "found" }] },
          ],
        },
        {
          title: "Candidate = 8 + 2 = 10",
          body:
            "`base + gain = 10`, which beats `best = 8`, so `best` becomes 10. One `O(1)` evaluation replaced a full rescan.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "candidate", left: "8", op: "+", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Prefix case l = 0, r = 3",
          body:
            "When `l = 0` there is no left edge at all - the `if` skips it. Only the right boundary counts: `|2 - 4| - |5 - 4| = 2 - 1 = +1`, giving 9.\n\nReversing a suffix is symmetric: only the left edge changes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              states: { 0: "active", 3: "active", 4: "compare" },
              window: { from: 0, to: 3 },
              connectors: [{ from: 0, to: 4, label: "|2−4| = 2", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "candidate", value: "8 + 1 = 9" }] },
          ],
        },
        {
          title: "Every pair costs O(1)",
          body:
            "Two boundary checks per subarray - `O(1)` work - over all `n(n-1)/2` subarrays gives `O(n²)`. That is a full factor of `n` faster than the brute force.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [2, 3, 1, 5, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "vars", items: [{ name: "pairs", value: "10" }, { name: "work per pair", value: "O(1)" }] },
          ],
        },
        {
          title: "Return 10",
          body: "The best candidate over all boundary choices is returned.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "linear-scan",
      name: "Linear scan (endpoint + interval)",
      tagline: "Split reversals into those touching an end (handled by two running maxima) and interior ones (handled by the extreme interval ends).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "add = 0",
        "min_pair, max_pair = +inf, -inf",
        "for i in range(1, n):",
        "    gap = |nums[i-1] - nums[i]|",
        "    result += gap",
        "    add = max(add, |nums[0] - nums[i]| - gap, |nums[n-1] - nums[i-1]| - gap)",
        "    min_pair = min(min_pair, max(nums[i-1], nums[i]))",
        "    max_pair = max(max_pair, min(nums[i-1], nums[i]))",
        "return result + max(add, 2 * (max_pair - min_pair))",
      ],
      code: `def max_value_after_reverse(nums):
    result = 0
    add = 0
    max_pair = float("-inf")
    min_pair = float("inf")
    for i in range(1, len(nums)):
        gap = abs(nums[i - 1] - nums[i])
        result += gap
        add = max(add,
                  abs(nums[0] - nums[i]) - gap,
                  abs(nums[-1] - nums[i - 1]) - gap)
        min_pair = min(min_pair, max(nums[i - 1], nums[i]))
        max_pair = max(max_pair, min(nums[i - 1], nums[i]))
    return result + max(add, (max_pair - min_pair) * 2)`,
      steps: [
        {
          title: "Four running values",
          body:
            "One pass keeps everything needed: `result` (the base value), `add` (best gain from reversing a prefix or suffix), and the two extremes `min_pair` / `max_pair` (best gain from an interior reversal).\n\nAll start empty: `0`, `0`, `+inf`, `-inf`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "add", value: "0" },
                { name: "min_pair", value: "+inf" },
                { name: "max_pair", value: "-inf" },
              ],
            },
          ],
        },
        {
          title: "i = 1: gap = |2 − 3| = 1",
          body:
            "For the pair `(2, 3)` the gap is 1. It is added to `result`, which will end up equal to the base value 8.\n\nNo decision yet - just the gap.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "gap = 1", tone: "amber" }],
            },
            { kind: "calc", label: "gap", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "result = 0 + 1 = 1",
          body: "The running base grows by the gap: `result = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "result", value: "1", state: "new" }] }],
        },
        {
          title: "Endpoint gains for i = 1",
          body:
            "Reversing a prefix ending here would replace the pair `(2,3)` by `(2,3)` - gain 0. Reversing a suffix starting here replaces `(2,3)` by `(4,2)`: `|4−2| − 1 = 1`.\n\n`add` keeps the best of those: 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prefix gain", value: "|2−3| − 1 = 0" },
                { name: "suffix gain", value: "|4−2| − 1 = 1", state: "found" },
                { name: "add", value: "1" },
              ],
            },
          ],
        },
        {
          title: "min_pair = 3",
          body:
            "Think of each adjacent pair as an interval `[min, max]`. `min_pair` tracks the **smallest upper end**; for `(2,3)` that upper end is `max(2,3) = 3`.\n\nIt starts at `+inf`, so the first value simply replaces it.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "interval of (2,3)", values: [2, 3], states: { 0: "muted", 1: "active" }, caption: "upper end = 3" },
            { kind: "vars", items: [{ name: "min_pair", value: "min(+inf, 3) = 3", state: "new" }] },
          ],
        },
        {
          title: "max_pair = 2",
          body:
            "`max_pair` tracks the **largest lower end**; for `(2,3)` that lower end is `min(2,3) = 2`.\n\nAgain `-inf` is replaced immediately: `max_pair = 2`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "interval of (2,3)", values: [2, 3], states: { 0: "active", 1: "muted" }, caption: "lower end = 2" },
            { kind: "vars", items: [{ name: "max_pair", value: "max(-inf, 2) = 2", state: "new" }] },
          ],
        },
        {
          title: "i = 2..4 continue the scan",
          body:
            "The remaining pairs are `(3,1)`, `(1,5)` and `(5,4)` with gaps `2, 4, 1`, bringing `result` to `1 + 2 + 4 + 1 = 8`.\n\nTheir endpoint gains `|2−1|−2`, `|4−3|−2`, `|2−5|−4`, `|4−1|−4`, `|2−4|−1`, `|4−5|−1` are `-1, -1, -1, -1, 1, 0`, so `add` stays 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              connectors: [
                { from: 0, to: 1, label: "1", tone: "muted" },
                { from: 1, to: 2, label: "2", tone: "muted" },
                { from: 2, to: 3, label: "4", tone: "muted" },
                { from: 3, to: 4, label: "1", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "8" }, { name: "add", value: "1" }] },
          ],
        },
        {
          title: "The extremes: min_pair = 3, max_pair = 4",
          body:
            "Across all four intervals `[2,3]`, `[1,3]`, `[1,5]`, `[4,5]` the smallest upper end is 3 and the largest lower end is 4.\n\nA reversal between those two boundaries reconnects the 4-end with the 3-end, gaining `2 · (4 − 3) = 2` - better than any endpoint reversal (`add = 1`).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                ["(2,3)", "low 2 · high 3"],
                ["(3,1)", "low 1 · high 3"],
                ["(1,5)", "low 1 · high 5"],
                ["(5,4)", "low 4 · high 5"],
              ],
              caption: "largest low = 4 · smallest high = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "min_pair", value: "3", state: "found" },
                { name: "max_pair", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Interior gain: 2 · (4 − 3) = 2",
          body:
            "Compute the difference first: `4 − 3 = 1`. Doubling it gives the gain of the best interior reversal: `2 · 1 = 2`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", label: "interior gain", left: "2", op: "×", right: "1", result: "2", verdict: "match", verdictText: "beats add = 1" },
          ],
        },
        {
          title: "Return 8 + 2 = 10",
          body:
            "`result + max(add, interior) = 8 + max(1, 2) = 10`. One pass, constant extra memory - the reference solution.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "8", op: "+", right: "2", result: "10" },
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const pizzaWith3nSlices: Lesson = {
  question: 1388,
  statement:
    "There is a pizza with `3n` slices arranged in a circle. On each turn you take any slice, then Alice takes its counter-clockwise neighbour and Bob its clockwise neighbour, until nothing is left. Given the slice sizes `slices` in clockwise order, return the maximum total size you can collect.",
  example: {
    input: "slices = [8, 9, 8, 6, 1, 1]",
    output: "16",
    explanation:
      "Take the two slices of size 8 (indices 0 and 2): 8 + 8 = 16. Starting with 9 is tempting, but both 8s are then taken by your friends, so you would end at 9 + 6 = 15.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "all-subsets",
      name: "Try every set of slices",
      tagline: "Enumerate every choice of n slices, throw away the adjacent ones, keep the largest sum.",
      time: "O(C(3n, n) · n)",
      space: "O(n)",
      pseudocode: [
        "m, k = len(slices), len(slices) // 3",
        "best = 0",
        "for chosen in combinations(range(m), k):",
        "    ok = no two neighbours in chosen",
        "    if ok and not (0 and m-1 both chosen):",
        "        best = max(best, sum of chosen slices)",
        "return best",
      ],
      code: `from itertools import combinations
def max_size(slices):
    m, k = len(slices), len(slices) // 3
    best = 0
    for chosen in combinations(range(m), k):
        ok = all(chosen[t + 1] - chosen[t] > 1 for t in range(k - 1))
        if ok and not (chosen[0] == 0 and chosen[-1] == m - 1):
            best = max(best, sum(slices[i] for i in chosen))
    return best`,
      steps: [
        {
          title: "The pizza is a circle of 6 slices",
          body:
            "Whenever you take a slice, both neighbours go to Alice and Bob - so **your** slices are never adjacent. The converse also holds: any `k = 3n/3 = n` pairwise non-adjacent slices can be taken in some order.\n\nSo the problem becomes: choose `k = 2` slices out of 6, no two neighbours (the seam between index 5 and 0 counts), and maximise the sum. That is `C(6, 2) = 15` candidate pairs.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              connectors: [{ from: 5, to: 0, label: "circle seam", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "6 // 3 = 2" },
                { name: "candidate pairs", value: "C(6, 2) = 15" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(0, 1): neighbours → rejected",
          body:
            "Pairs are enumerated in order. The first is `(0, 1)`: check the gap `chosen[1] - chosen[0] = 1 - 0 = 1`.\n\nA gap of 1 means the slices touch, and the test asks for `> 1`. This pair is thrown away before any sum is computed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "gap 1", tone: "amber" }],
            },
            { kind: "calc", label: "gap", left: "1", op: "−", right: "0", result: "1", verdict: "too-small", verdictText: "must be > 1 · adjacent" },
          ],
        },
        {
          title: "(0, 2): gap 2 → sum 8 + 8 = 16",
          body:
            "`(0, 2)` has gap `2 - 0 = 2 > 1`, so the pair is legal. Add exactly the two highlighted slices: `8 + 8 = 16`.\n\n`best` jumps from 0 to 16 - a strong bar for the remaining pairs.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 0: "found", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "8 + 8", tone: "mint" }],
            },
            { kind: "calc", left: "8", op: "+", right: "8", result: "16", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "16", state: "found" }] },
          ],
        },
        {
          title: "(0, 5): ends of the circle",
          body:
            "For `(0, 5)` the gap test alone would pass (`5 - 0 = 5`), but 0 and 5 are neighbours **through the seam** of the pizza. That is exactly what the second condition checks: `chosen[0] == 0 and chosen[-1] == m - 1`.\n\nWithout it the brute force would happily \"take\" two touching slices.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 0: "active", 5: "compare" },
              connectors: [{ from: 5, to: 0, label: "neighbours", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "gap 5 − 0", value: "5 → looks fine" },
                { name: "wrap check", value: "0 and 5 both chosen → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(1, 3): 9 + 6 = 15 - close, not better",
          body:
            "The next legal pair worth watching is `(1, 3)` (gap 2): `9 + 6 = 15`.\n\n15 is less than the current best 16, so `best` does not change. The 9 is a red herring - pairing it with 6 cannot beat the two 8s.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 1: "found", 3: "found", 0: "muted", 2: "muted" },
              connectors: [{ from: 1, to: 3, label: "9 + 6", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "+", right: "6", result: "15", verdict: "too-small", verdictText: "15 < best 16" },
          ],
        },
        {
          title: "Every remaining pair is smaller",
          body:
            "The other legal pairs and their sums: `(0, 3) = 14`, `(0, 4) = 9`, `(1, 4) = 10`, `(1, 5) = 10`, `(2, 4) = 9`, `(2, 5) = 9`, `(3, 5) = 7`. None beats 16.\n\nExhaustive and correct - but the number of subsets explodes: `C(3n, n)` grows astronomically.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "legal pairs",
              entries: [
                { key: "(0, 3)", value: "14", state: "muted" },
                { key: "(0, 4)", value: "9", state: "muted" },
                { key: "(1, 4)", value: "10", state: "muted" },
                { key: "(1, 5)", value: "10", state: "muted" },
                { key: "(2, 4)", value: "9", state: "muted" },
                { key: "(2, 5)", value: "9", state: "muted" },
                { key: "(3, 5)", value: "7", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Return 16",
          body:
            "The best legal pair is `(0, 2)` with `8 + 8 = 16`.\n\nBrute force gave the right answer, but it paid for every subset. The next approaches exploit the structure of the circle instead.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 0: "found", 2: "found", 1: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "16", sub: "8 + 8 · O(C(3n, n) · n) time" },
          ],
        },
      ],
    },
    {
      id: "memo-circle",
      name: "Memoized DP on two lines",
      tagline: "Break the circle at slice 0: take it or skip it. Each case is a line, and the best of a line is memoized.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "def best(i, end, left):   # best from slices[i:end], pick left",
        "    if left == 0: return 0",
        "    if end - i < 2*left - 1: return -inf",
        "    take = slices[i] + best(i + 2, end, left - 1)",
        "    skip = best(i + 1, end, left)",
        "    return max(take, skip)",
        "case_a = slices[0] + best(2, m - 1, k - 1)",
        "case_b = best(1, m, k)",
        "return max(case_a, case_b)",
      ],
      code: `from functools import cache
def max_size(slices):
    m, k = len(slices), len(slices) // 3
    @cache
    def best(i, end, left):
        if left == 0:
            return 0
        if end - i < 2 * left - 1:
            return float("-inf")
        take = slices[i] + best(i + 2, end, left - 1)
        skip = best(i + 1, end, left)
        return max(take, skip)
    case_a = slices[0] + best(2, m - 1, k - 1)
    case_b = best(1, m, k)
    return max(case_a, case_b)`,
      steps: [
        {
          title: "Break the circle at slice 0",
          body:
            "In a circle, at most one of slice 0 and slice 5 can be taken. So there are exactly two cases: **take slice 0** (then 1 and 5 are forbidden, and the rest is the line 2..4 needing one more pick) or **skip slice 0** (the line 1..5 needing two picks).\n\nThe helper `best(i, end, left)` solves a line segment with an exact number of picks, and `@cache` remembers every `(i, end, left)` it has seen.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 0: "active", 1: "out", 5: "out" },
              window: { from: 2, to: 4 },
              connectors: [{ from: 0, to: 5, label: "cannot both", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "case A", value: "8 + best(2, 5, 1)" },
                { name: "case B", value: "best(1, 6, 2)" },
              ],
            },
          ],
        },
        {
          title: "Case A: line [8, 6, 1], one pick",
          body:
            "Inside `best(2, 5, 1)` the first option is `take = slices[2] + best(4, 5, 0) = 8 + 0 = 8` - taking the 8 uses up the only pick, so the rest must take 0.\n\nThe alternative is `skip = best(3, 5, 1)`, the line `[6, 1]` with one pick.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 2: "active", 1: "out", 5: "out" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(4, 5, 0)", args: "left = 0 → 0", state: "returning" },
                { name: "best(2, 5, 1)", args: "take = 8 + 0", state: "active" },
                { name: "max_size", args: "case_a = slices[0] + ...", state: "waiting" },
              ],
            },
            { kind: "calc", label: "take", left: "8", op: "+", right: "0", result: "8" },
          ],
        },
        {
          title: "max(8, 6) = 8",
          body:
            "`best(3, 5, 1)` compares `6 + 0 = 6` with `best(4, 5, 1) = 1`, so it returns 6.\n\nBack in `best(2, 5, 1)`: `max(take, skip) = max(8, 6) = 8` - the single 8 beats 6 + 1 (they are adjacent anyway).",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "slices · line [8, 6, 1]",
              values: [8, 6, 1],
              indexLabels: [2, 3, 4],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "8", op: ">", right: "6", result: "True", verdict: "match", verdictText: "take the 8" },
          ],
        },
        {
          title: "Case A = 8 + 8 = 16",
          body:
            "The case A total adds the forced first slice: `slices[0] + best(2, 5, 1) = 8 + 8 = 16`.\n\nThat is already the final answer's value - but case B might still beat it.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "case_a", left: "8", op: "+", right: "8", result: "16" },
            { kind: "vars", items: [{ name: "case_a", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Case B: line [9, 8, 6, 1, 1], two picks",
          body:
            "`best(1, 6, 2)` first tries `take = 9 + best(3, 6, 1) = 9 + 6 = 15` (the best single pick after index 3 is the 6).\n\nThen it tries `skip = best(2, 6, 2)` on `[8, 6, 1, 1]`, which evaluates to 9.",
          pseudoLine: 4,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "The -inf guard",
            text: "Inside the skip branch, best(4, 6, 2) would ask for 2 picks from [1, 1]. That is impossible without adjacency, so end - i < 2*left - 1 (2 < 3) returns -inf and the branch dies. Without the guard the recursion would happily take adjacent slices or run off the end.",
          },
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 1: "active", 3: "compare", 0: "out" },
              window: { from: 1, to: 5 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(4, 6, 1)", args: "line [1, 1] → 1", state: "returning" },
                { name: "best(2, 6, 2)", args: "take = 8 + ...", state: "active" },
                { name: "best(1, 6, 2)", args: "evaluating skip", state: "waiting" },
                { name: "max_size", args: "case_b = best(1, 6, 2)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "take", left: "9", op: "+", right: "6", result: "15" },
          ],
        },
        {
          title: "max(15, 9) = 15",
          body:
            "Case B returns 15: pairing the 9 with the 6 beats pairing the 8 with a 1.\n\nSo the two cases are 16 and 15 - the forced 8 at the start was the better commitment.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "15", op: ">", right: "9", result: "True", verdict: "match", verdictText: "case_b = 15" },
            { kind: "vars", items: [{ name: "case_a", value: "16" }, { name: "case_b", value: "15", state: "found" }] },
          ],
        },
        {
          title: "Return max(16, 15) = 16",
          body:
            "The wrapper returns `max(case_a, case_b) = 16`.\n\nEach state `(i, end, left)` is computed once and cached - at most `3n · n` states, so the exponential brute force became O(n²).",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              states: { 0: "found", 2: "found", 1: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "16", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Bottom-up DP with two rows",
      tagline: "dp[j] = best sum with exactly j picks so far. Two previous rows are enough, and the circle is two line runs.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "def line(vals):             # one line, still pick k",
        "    prev2 = [0, -inf, ...]   # dp row i-2",
        "    prev1 = [0, -inf, ...]   # dp row i-1",
        "    for v in vals:",
        "        cur = prev1[:]      # option: skip v",
        "        for j in 1..k:",
        "            take = prev2[j-1] + v",
        "            cur[j] = max(cur[j], take)",
        "        prev2, prev1 = prev1, cur",
        "    return prev1[k]",
        "return max(line(slices[:-1]), line(slices[1:]))",
      ],
      code: `def max_size(slices):
    m, k = len(slices), len(slices) // 3
    NEG = float("-inf")
    def line(vals):
        prev2 = [0] + [NEG] * k
        prev1 = [0] + [NEG] * k
        for v in vals:
            cur = prev1[:]
            for j in range(1, k + 1):
                take = prev2[j - 1] + v
                if take > cur[j]:
                    cur[j] = take
            prev2, prev1 = prev1, cur
        return prev1[k]
    return max(line(slices[:m - 1]), line(slices[1:]))`,
      steps: [
        {
          title: "Two lines instead of a circle",
          body:
            "Slices 0 and 5 are neighbours, so no valid pick uses both. Solve the line `slices[0:5]` and the line `slices[1:6]` and take the larger answer - every valid set is inside at least one of them.\n\nOn a line the rule is the familiar House Robber one: take `v` or skip it.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 6, 1, 1],
              connectors: [{ from: 5, to: 0, label: "circle seam", tone: "muted" }],
            },
            { kind: "array", label: "line A · slices[0:5]", values: [8, 9, 8, 6, 1], indexLabels: [0, 1, 2, 3, 4] },
            { kind: "array", label: "line B · slices[1:6]", values: [9, 8, 6, 1, 1], indexLabels: [1, 2, 3, 4, 5] },
          ],
        },
        {
          title: "dp[j] = best sum with exactly j picks",
          body:
            "For one line keep a row per number of picks: `dp[j]` is the best sum using exactly `j` slices from the prefix processed so far.\n\nBoth rolling rows start as `[0, -∞, -∞]`: zero picks is always free, and \"pick something from nothing\" is impossible. `prev2` is the row two slices back, `prev1` one slice back.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "prev2 = dp[i-2]", values: [0, "−∞", "−∞"], indexLabels: [0, 1, 2] },
            { kind: "array", label: "prev1 = dp[i-1]", values: [0, "−∞", "−∞"], indexLabels: [0, 1, 2] },
          ],
        },
        {
          title: "Line A, v = 8: take = 0 + 8 = 8",
          body:
            "First slice of line A. For `j = 1`: `take = prev2[0] + v = 0 + 8 = 8`, which beats `cur[1] = -∞`.\n\nFor `j = 2`: `prev2[1] = -∞`, so no two-pick sum exists yet. `cur = [0, 8, -∞]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "line A", values: [8, 9, 8, 6, 1], indexLabels: [0, 1, 2, 3, 4], states: { 0: "active" }, pointers: [{ name: "v", index: 0 }] },
            { kind: "array", label: "prev2", values: [0, "−∞", "−∞"], indexLabels: [0, 1, 2], states: { 0: "compare" } },
            { kind: "calc", left: "0", op: "+", right: "8", result: "8" },
            { kind: "array", label: "cur", values: [0, 8, "−∞"], indexLabels: [0, 1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Slide the rows forward",
          body:
            "After finishing the slice, `prev2, prev1 = prev1, cur`: the old `prev1` becomes `prev2` and the freshly computed row becomes `prev1`.\n\nThat is the whole memory trick - only two rows are ever needed, because the recurrence looks exactly two rows back.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "prev2 (was prev1)", values: [0, "−∞", "−∞"], indexLabels: [0, 1, 2] },
            { kind: "array", label: "prev1 (was cur)", values: [0, 8, "−∞"], indexLabels: [0, 1, 2] },
          ],
        },
        {
          title: "v = 9: 0 + 9 = 9 beats 8",
          body:
            "For `j = 1`: `take = prev2[0] + 9 = 0 + 9 = 9 > 8`, so `cur[1] = 9`.\n\nFor `j = 2`: `prev2[1] + 9 = -∞`. `cur = [0, 9, -∞]` - and note 9 and 8 could never be combined, because `j = 2` reads the row two slices back.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "line A", values: [8, 9, 8, 6, 1], indexLabels: [0, 1, 2, 3, 4], states: { 0: "visited", 1: "active" }, pointers: [{ name: "v", index: 1 }] },
            { kind: "array", label: "prev2", values: [0, "−∞", "−∞"], indexLabels: [0, 1, 2], states: { 0: "compare" } },
            { kind: "calc", left: "0", op: "+", right: "9", result: "9", verdict: "match", verdictText: "beats 8" },
            { kind: "array", label: "cur", values: [0, 9, "−∞"], indexLabels: [0, 1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "v = 8: two picks: 8 + 8 = 16",
          body:
            "Now `prev2 = [0, 8, -∞]` - the row from two slices ago finally has a usable one-pick value. For `j = 1`: `0 + 8 = 8` loses to 9. For `j = 2`: `take = prev2[1] + 8 = 8 + 8 = 16`.\n\n`cur = [0, 9, 16]`: two non-adjacent picks (the 8s at positions 0 and 2) are worth 16.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "line A", values: [8, 9, 8, 6, 1], indexLabels: [0, 1, 2, 3, 4], states: { 0: "found", 1: "visited", 2: "active" }, pointers: [{ name: "v", index: 2 }] },
            { kind: "array", label: "prev2", values: [0, 8, "−∞"], indexLabels: [0, 1, 2], states: { 1: "compare" } },
            { kind: "calc", left: "8", op: "+", right: "8", result: "16", verdict: "match", verdictText: "first real two-pick sum" },
            { kind: "array", label: "cur", values: [0, 9, 16], indexLabels: [0, 1, 2], states: { 1: "found", 2: "found" } },
          ],
        },
        {
          title: "v = 6: 15 does not beat 16",
          body:
            "For `j = 2`: `take = prev2[1] + 6 = 9 + 6 = 15`, and `cur[2]` is already 16, so nothing changes. For `j = 1`: `0 + 6 = 6 < 9`.\n\n`cur` stays `[0, 9, 16]` - and so does it for the last slice 1 (`10 < 16`). Line A finishes at **16**.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "prev2", values: [0, 9, "−∞"], indexLabels: [0, 1, 2], states: { 1: "compare" } },
            { kind: "calc", left: "9", op: "+", right: "6", result: "15", verdict: "too-small", verdictText: "16 stays" },
            { kind: "array", label: "cur", values: [0, 9, 16], indexLabels: [0, 1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Line A = 16",
          body:
            "After the last slice, `prev1[k] = prev1[2] = 16` is the best two-pick sum on `[8, 9, 8, 6, 1]`.\n\nNow the same routine runs on line B.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "line A", values: [8, 9, 8, 6, 1], indexLabels: [0, 1, 2, 3, 4], states: { 0: "found", 2: "found", 1: "muted", 3: "muted", 4: "muted" } },
            { kind: "vars", items: [{ name: "line A", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Line B ends at 15",
          body:
            "Line B is `[9, 8, 6, 1, 1]`. The rows after each slice are shown below: the last row is `[0, 9, 15]`.\n\nThe 15 comes from 9 + 6 - the 9 at the start and the 6 two positions later. The final 1s cannot improve any cell.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "line B rows (columns j = 0, 1, 2)",
              rows: [
                [0, 9, "−∞"],
                [0, 9, "−∞"],
                [0, 9, 15],
                [0, 9, 15],
                [0, 9, 15],
              ],
              caption: "row t = after processing B[t]",
            },
            { kind: "vars", items: [{ name: "line B", value: "15", state: "found" }] },
          ],
        },
        {
          title: "Return max(16, 15) = 16",
          body:
            "The two line answers are combined with a single `max`: 16 from line A beats 15 from line B.\n\nTwo runs of O(m·k) work with O(k) memory - O(n²) time, O(n) space.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "max(16, 15)", left: "16", op: ">", right: "15", result: "True", verdict: "match", verdictText: "line A wins" },
            { kind: "answer", label: "return", value: "16", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-regret",
      name: "Greedy with regret (heap)",
      tagline: "Take the biggest slice; if that was a mistake, a merged node worth left + right − picked lets you undo it later.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def line(vals):                    # one line of slices, still need k",
        "    L = len(vals)",
        "    val = [-inf] + vals + [-inf]    # sentinels at both ends",
        "    left = each node's left neighbour",
        "    right = each node's right neighbour",
        "    alive = [True] * (L + 2)",
        "    heap = max-heap of (-val, node)",
        "    total = 0",
        "    for _ in range(k):",
        "        drop dead entries until the top is alive",
        "        v, i = top value and its node",
        "        l, r = left[i], right[i]",
        "        total += v",
        "        val[i] = val[l] + val[r] - v   # regret value",
        "        alive[l] = alive[r] = False",
        "        relink i between left[l] and right[r]",
        "        push (val[i], i) into the heap",
        "    return total",
        "return max(line(slices[:-1]), line(slices[1:]))",
      ],
      code: `import heapq
def max_size(slices):
    m, k = len(slices), len(slices) // 3
    def line(vals):
        L = len(vals)
        val = [float("-inf")] + list(vals) + [float("-inf")]
        left = [max(i - 1, 0) for i in range(L + 2)]
        right = [min(i + 1, L + 1) for i in range(L + 2)]
        alive = [True] * (L + 2)
        heap = [(-v, i + 1) for i, v in enumerate(vals)]
        heapq.heapify(heap)
        total = 0
        for _ in range(k):
            while not alive[heap[0][1]]:
                heapq.heappop(heap)
            v, i = -heap[0][0], heap[0][1]
            l, r = left[i], right[i]
            total += v
            val[i] = val[l] + val[r] - v
            alive[l] = alive[r] = False
            left[i], right[i] = left[l], right[r]
            right[left[i]] = left[right[i]] = i
            heapq.heapreplace(heap, (-val[i], i))
        return total
    return max(line(slices[:m - 1]), line(slices[1:]))`,
      steps: [
        {
          title: "A greedy that can change its mind",
          body:
            "Plain greedy - always take the largest remaining slice - is wrong: on the line `[8, 9, 8, 1]` with two picks it takes 9, then 1, total 10 - while 8 + 8 = 16 was available.\n\nThe fix: after taking the max `v` at node `i`, delete its two neighbours and give node `i` the **regret value** `left + right - v`. If that value is taken later, the total becomes `v + (left + right - v) = left + right` - as if we had picked the neighbours instead. The circle is again split into two lines.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "slices",
              values: [8, 9, 8, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              connectors: [{ from: 0, to: 2, label: "compete with 9", tone: "muted" }],
            },
            { kind: "calc", label: "regret", left: "8 + 8", op: "−", right: "9", result: "7" },
            { kind: "vars", items: [{ name: "9 + 7", value: "= 8 + 8 = 16" }] },
          ],
        },
        {
          title: "Line A: a linked list over [8, 9, 8, 6, 1]",
          body:
            "Each slice is a node in a doubly linked list (drawn above as the array), with `-∞` sentinels just outside both ends. `alive` tracks which nodes still exist and the heap holds every value.\n\nThe top of the heap is 9 at node 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "line A (node = index + 1)", values: [8, 9, 8, 6, 1], indexLabels: [1, 2, 3, 4, 5], states: { 0: "muted", 1: "active", 2: "muted" } },
            { kind: "vars", items: [{ name: "heap top", value: "9 (node 2)" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Heap top: 9 at node 2",
          body:
            "Pop the maximum: `v = 9`, `i = 2`. Its neighbours are the two 8s, highlighted here.\n\nBefore anything is removed, the value goes into the running total.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "array", label: "line A", values: [8, 9, 8, 6, 1], indexLabels: [1, 2, 3, 4, 5], states: { 1: "found", 0: "compare", 2: "compare" } },
            { kind: "vars", items: [{ name: "heap top", value: "9 (node 2)" }] },
          ],
        },
        {
          title: "total = 0 + 9 = 9",
          body:
            "The running total simply collects the popped values: `total = 0 + 9 = 9`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "total", left: "0", op: "+", right: "9", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Merge: 8 + 8 − 9 = 7",
          body:
            "Node 2 now represents \"9 plus the option to swap it for both neighbours\": `val[2] = 8 + 8 - 9 = 7`. Nodes 1 and 3 are marked dead and unlinked, so the list is `7 - 6 - 1`.\n\nThe heap still contains stale entries for 8, 8 and 9 - lazy deletion skips them when they reach the top.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            { kind: "array", label: "line A", values: [8, 7, 8, 6, 1], indexLabels: [1, 2, 3, 4, 5], states: { 0: "out", 1: "found", 2: "out", 3: "active", 4: "active" } },
            { kind: "calc", left: "8 + 8", op: "−", right: "9", result: "7", verdict: "match", verdictText: "regret value on node 2" },
          ],
        },
        {
          title: "Next top is 7 → total 16",
          body:
            "The biggest alive value is now the merged 7. Taking it means **undoing** the 9 and taking the two 8s instead: `total = 9 + 7 = 16`.\n\nAfter merging with its neighbours (`-∞` sentinel and 6) only unpickable nodes are left - line A is worth **16**, exactly `8 + 8`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "line A", values: [8, 7, 8, 6, 1], indexLabels: [1, 2, 3, 4, 5], states: { 1: "found", 3: "compare", 0: "out", 2: "out" } },
            { kind: "calc", label: "total", left: "9", op: "+", right: "7", result: "16", verdict: "match", verdictText: "= 8 + 8" },
          ],
        },
        {
          title: "Line B: top is 9 → total 9",
          body:
            "Line B is `[9, 8, 6, 1, 1]`. The max is 9 at node 1, next to the left sentinel: `total = 0 + 9 = 9`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "line B", values: [9, 8, 6, 1, 1], indexLabels: [1, 2, 3, 4, 5], states: { 0: "found", 1: "compare" } },
            { kind: "calc", label: "total", left: "0", op: "+", right: "9", result: "9" },
          ],
        },
        {
          title: "Merge at the edge: −∞ + 8 − 9",
          body:
            "The merge is `-∞ + 8 - 9 = -∞` - there is no regret possible at the border, because 9 was the largest slice anyway. The node becomes unpickable.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            { kind: "array", label: "line B", values: [9, 8, 6, 1, 1], indexLabels: [1, 2, 3, 4, 5], states: { 0: "found", 1: "out" } },
            { kind: "calc", left: "−∞ + 8", op: "−", right: "9", result: "−∞" },
          ],
        },
        {
          title: "Then 6 → line B = 15",
          body:
            "The next alive maximum is 6: `total = 9 + 6 = 15`. Its merge (`-∞ + 1 - 6`) is again `-∞`, so nothing can improve.\n\nLine B is worth **15**.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "line B", values: [9, 8, 6, 1, 1], indexLabels: [1, 2, 3, 4, 5], states: { 2: "found", 3: "compare", 1: "out", 0: "muted" } },
            { kind: "calc", label: "total", left: "9", op: "+", right: "6", result: "15" },
          ],
        },
        {
          title: "Return max(16, 15) = 16",
          body:
            "The two lines give 16 and 15, so the circle answer is **16**.\n\nEach heap operation is O(log n) and there are n of them: O(n log n) - better than the O(n²) DP for large inputs.",
          pseudoLine: 19,
          codeLine: 25,
          visual: [
            { kind: "vars", items: [{ name: "line A", value: "16" }, { name: "line B", value: "15" }, { name: "max", value: "16", state: "found" }] },
            { kind: "answer", label: "return", value: "16", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

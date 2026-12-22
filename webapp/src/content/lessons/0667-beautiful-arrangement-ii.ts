import type { Lesson } from "../../lib/types";

export const beautifulArrangementII: Lesson = {
  question: 667,
  statement:
    "Given two integers `n` and `k`, construct a list containing the `n` distinct integers from `1` to `n` such that the absolute differences between consecutive elements have exactly `k` distinct values. If several lists are valid, return any one of them.",
  example: {
    input: "n = 3, k = 1",
    output: "[1, 2, 3]",
    explanation:
      "The consecutive differences are |1 - 2| = 1 and |2 - 3| = 1, so the difference set is {1} - exactly k = 1 distinct value.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "all-permutations",
      name: "Try every permutation",
      tagline: "Enumerate all n! orderings and keep the first whose difference set has size k.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "for perm in permutations(range(1, n + 1)):",
        "    diffs = set()",
        "    for i in range(n - 1):",
        "        diffs.add(abs(perm[i] - perm[i + 1]))",
        "    if len(diffs) == k:",
        "        return list(perm)",
        "return []",
      ],
      code: `from itertools import permutations

def construct_array(n, k):
    for perm in permutations(range(1, n + 1)):
        diffs = set()
        for i in range(n - 1):
            diffs.add(abs(perm[i] - perm[i + 1]))
        if len(diffs) == k:
            return list(perm)
    return []`,
      steps: [
        {
          title: "All orderings are candidates",
          body:
            "A valid answer is some ordering of `1..n`, so the most literal search tries every ordering and checks the difference condition.\n\nWith `n = 3` there are `3! = 6` orderings - the matrix lists them in the order `itertools.permutations` yields.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "permutations",
              rows: [
                [1, 2, 3],
                [1, 3, 2],
                [2, 1, 3],
                [2, 3, 1],
                [3, 1, 2],
                [3, 2, 1],
              ],
              caption: "row r = the r-th ordering tried",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First candidate: (1, 2, 3)",
          body:
            "Take the first permutation and start an empty difference set for it.\n\nThe array shows exactly the values of this candidate - all three cells are in play.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "hash", label: "diffs", entries: [], emptyHint: "empty - nothing added yet" },
          ],
        },
        {
          title: "Differences: |1-2| and |2-3|",
          body:
            "Walk the adjacent pairs and take absolute differences: `|1 - 2| = 1` and `|2 - 3| = 1`.\n\nBoth computations are shown below - and both produce the value 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "|1-2|", tone: "amber" },
                { from: 1, to: 2, label: "|2-3|", tone: "amber" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "One distinct value → accept",
          body:
            "Both pairs added the same value, so `diffs = {1}` and `len(diffs) = 1`. The condition compares that count with `k = 1`: equal, so this permutation is accepted immediately.\n\nHad `k` been 2, this candidate would be rejected (`1 ≠ 2`) and the loop would move to `(1, 3, 2)`, whose differences are `2` and `1` - two distinct values.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "diffs", entries: [{ key: "1", value: "from both pairs", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "len(diffs)", value: "1" },
                { name: "k", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "accept this permutation" },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "The accepted candidate is converted to a list and returned: `[1, 2, 3]`.\n\nThis works, but the worst case is brutal - the answer could be the very last of `n!` orderings.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The n! wall",
            text: "n = 10 already has 3.6 million orderings; n = 15 has over a trillion. The next approaches construct the answer directly instead of searching for it.",
          },
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "1 distinct difference = k" },
          ],
        },
      ],
    },
    {
      id: "interleave-low-high",
      name: "Interleave the two ends",
      tagline: "Alternate smallest and largest for k+1 numbers to create differences k, k-1, ..., 1 - then append the rest in order.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "res = []",
        "lo, hi = 1, k + 1",
        "while lo < hi:",
        "    res.append(lo)",
        "    lo += 1",
        "    res.append(hi)",
        "    hi -= 1",
        "if lo == hi:",
        "    res.append(lo)",
        "res.extend(range(k + 2, n + 1))",
        "return res",
      ],
      code: `def construct_array(n, k):
    res = []
    lo, hi = 1, k + 1
    while lo < hi:
        res.append(lo)
        lo += 1
        res.append(hi)
        hi -= 1
    if lo == hi:
        res.append(lo)
    res.extend(range(k + 2, n + 1))
    return res`,
      steps: [
        {
          title: "Build a difference ladder",
          body:
            "The key idea: the sequence `1, k+1, 2, k, 3, k-1, ...` has consecutive differences `k, k-1, k-2, ...` - each one new. After `k` such jumps the set is exactly `{1, ..., k}` and we stop caring.\n\nSo only the first `k + 1` numbers need special treatment; everything after can be appended in increasing order. We trace `n = 5, k = 3`: `lo = 1` and `hi = k + 1 = 4`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              caption: "lo and hi start at 1 and k + 1",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "Append lo = 1",
          body:
            "The first value enters the result: `res = [1]`, then `lo` advances to 2.\n\nThe alternating pattern starts from the low end.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "2 (was 1)" }, { name: "hi", value: "4" }] },
          ],
        },
        {
          title: "Append hi = 4 → jump 3",
          body:
            "Now the high end: `res = [1, 4]`. The new adjacent difference is `|4 - 1| = 3`, the largest one we need.\n\nOne value from each end, and the first difference is in place.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 4],
              states: { 1: "found" },
              connectors: [{ from: 0, to: 1, label: "3", tone: "mint" }],
            },
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 3: "visited" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "hash", label: "diffs", entries: [{ key: "3", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "Append lo = 2 → jump 2",
          body:
            "Back to the low end: `lo = 2` is appended after 4. The new difference is `|4 - 2| = 2`.\n\n`res = [1, 4, 2]` and `lo` moves to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 4, 2],
              states: { 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "3", tone: "muted" },
                { from: 1, to: 2, label: "2", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 3: "visited" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "hash",
              label: "diffs",
              entries: [
                { key: "3", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append hi = 3 → jump 1",
          body:
            "Last interleaved value: `hi = 3` goes after 2, giving `|3 - 2| = 1`.\n\n`res = [1, 4, 2, 3]` - the full ladder `{3, 2, 1}` now exists, so every difference we ever add later is already covered.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 4, 2, 3],
              states: { 3: "found" },
              connectors: [
                { from: 0, to: 1, label: "3", tone: "muted" },
                { from: 1, to: 2, label: "2", tone: "muted" },
                { from: 2, to: 3, label: "1", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "hash",
              label: "diffs",
              entries: [
                { key: "3", value: "✓" },
                { key: "2", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "lo = 3 > hi = 2 → stop",
          body:
            "The loop condition is `lo < hi`: after both ends were consumed `lo = 3` and `hi = 2`, so `3 < 2` is false and the interleaving ends.\n\nThe `if lo == hi` branch would catch an odd leftover in the middle - here `3 ≠ 2`, so nothing is appended.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              caption: "the pointers have crossed",
            },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False", verdictText: "loop ends" },
            { kind: "vars", items: [{ name: "lo", value: "3" }, { name: "hi", value: "2" }] },
          ],
        },
        {
          title: "Append the tail: 5",
          body:
            "Everything above `k + 1 = 4` was never used, so append it in increasing order: `range(5, 6)` gives `[5]` and `res = [1, 4, 2, 3, 5]`.\n\nThe new difference `|5 - 3| = 2` is already in the set - an increasing run only ever repeats differences, so it cannot break the exactly-k condition.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 4, 2, 3, 5],
              states: { 4: "found" },
              connectors: [
                { from: 0, to: 1, label: "3", tone: "muted" },
                { from: 1, to: 2, label: "2", tone: "muted" },
                { from: 2, to: 3, label: "1", tone: "muted" },
                { from: 3, to: 4, label: "2", tone: "amber" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "Exactly k differences ✓",
          body:
            "The difference set is `{3, 2, 1}`, size 3, matching `k = 3`. Every value 1..5 appears exactly once in `res`.\n\nTime is linear: each number is appended once, and the tail is one slice.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "diffs (final)",
              entries: [
                { key: "3", value: "|4-1|" },
                { key: "2", value: "|4-2|, |5-3|" },
                { key: "1", value: "|3-2|" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(diffs)", value: "3" },
                { name: "k", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 4, 2, 3, 5]", sub: "3 distinct differences = k" },
          ],
        },
      ],
    },
    {
      id: "zigzag-two-ends",
      name: "Zigzag from both ends",
      tagline: "Odd k takes the smallest remaining value, even k the largest - and k shrinks after every pick.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "res = []",
        "left, right = 1, n",
        "while left <= right:",
        "    if k % 2:",
        "        res.append(left)",
        "        left += 1",
        "    else:",
        "        res.append(right)",
        "        right -= 1",
        "    if k > 1:",
        "        k -= 1",
        "return res",
      ],
      code: `def construct_array(n, k):
    res = []
    left, right = 1, n
    while left <= right:
        if k % 2:
            res.append(left)
            left += 1
        else:
            res.append(right)
            right -= 1
        if k > 1:
            k -= 1
    return res`,
      steps: [
        {
          title: "Two pointers, k decides the side",
          body:
            "Keep the smallest unused value `left` and the largest unused value `right`. While `k > 1`, the **parity of k** chooses which end to take next: odd takes `left`, even takes `right`. Then `k` shrinks, flipping the parity.\n\nEach flip creates a new, slightly smaller difference - after `k - 1` flips only difference 1 is left. We trace `n = 6, k = 3` so both branches appear.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "k = 3 is odd → take 1",
          body:
            "Compute the parity first: `3 % 2 = 1`, truthy, so the `if` branch runs. Append `left = 1` and advance `left` to 2.\n\n`res = [1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "k % 2", left: "3", op: "%", right: "2", result: "1", verdictText: "odd → left branch" },
            { kind: "array", label: "res", values: [1], states: { 0: "found" } },
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "k > 1 → k becomes 2",
          body:
            "One new difference has been produced, so the counter drops: `k = 2`. The parity flips, which means the next pick comes from the other end.\n\nThis is the engine that keeps producing *new* differences instead of repeating one.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "res", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "k", value: "2 (was 3)" }, { name: "left", value: "2" }, { name: "right", value: "6" }] },
          ],
        },
        {
          title: "k = 2 is even → take 6",
          body:
            "`2 % 2 = 0`, falsy, so the `else` branch runs: append `right = 6` and move `right` to 5.\n\nThe new difference is `|6 - 1| = 5` - big, and brand new. `res = [1, 6]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "k % 2", left: "2", op: "%", right: "2", result: "0", verdictText: "even → right branch" },
            {
              kind: "array",
              label: "res",
              values: [1, 6],
              states: { 1: "found" },
              connectors: [{ from: 0, to: 1, label: "5", tone: "mint" }],
            },
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 5: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "k > 1 → k becomes 1",
          body:
            "Shrink again: `k = 1`. From now on `k > 1` is false, so `k` stays 1 and every remaining pick is odd - all from the left.",
          pseudoLine: 11,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the rest is trivial",
            text: "Once k = 1, taking left values in order produces only differences of 1, which are already in the set. That is why the whole tail can be appended ascending.",
          },
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 6],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "5", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "k", value: "1 (was 2)" }] },
          ],
        },
        {
          title: "k = 1 odd → take 2",
          body:
            "`1 % 2 = 1` again: append `left = 2`, advance `left` to 3. The new difference is `|6 - 2| = 4`.\n\n`res = [1, 6, 2]` with differences 5, 4 so far.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "k % 2", left: "1", op: "%", right: "2", result: "1", verdictText: "odd → left branch" },
            {
              kind: "array",
              label: "res",
              values: [1, 6, 2],
              states: { 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "5", tone: "muted" },
                { from: 1, to: 2, label: "4", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "1..n",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 5: "visited" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
          ],
        },
        {
          title: "k stays 1 → append 3, 4, 5",
          body:
            "Every remaining iteration takes the left value: `3`, then `4`, then `5` - each difference is 1, already covered. When `left` passes `right` the loop ends.\n\n`res = [1, 6, 2, 3, 4, 5]` uses all six numbers exactly once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 6, 2, 3, 4, 5],
              states: { 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 1, label: "5", tone: "muted" },
                { from: 1, to: 2, label: "4", tone: "muted" },
                { from: 2, to: 3, label: "1", tone: "muted" },
                { from: 3, to: 4, label: "1", tone: "muted" },
                { from: 4, to: 5, label: "1", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "6" }, { name: "right", value: "5" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Verify: 3 distinct differences",
          body:
            "`left = 6` has passed `right = 5`, so `left <= right` is false and the loop ends. The differences collected are 5, 4, 1, 1, 1 → the set `{5, 4, 1}` has exactly `k = 3` values.\n\nIn general the zigzag produces `n-1, n-2, ...` for the first `k - 1` jumps and then only 1s - exactly `k` distinct values, whatever `n` and `k` are.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "diffs",
              entries: [
                { key: "5", value: "|6-1|", state: "found" },
                { key: "4", value: "|6-2|", state: "found" },
                { key: "1", value: "the ascending tail", state: "found" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "difference set size = k" },
          ],
        },
        {
          title: "Return the arrangement",
          body:
            "One pass, two pointers, no search: `[1, 6, 2, 3, 4, 5]` is a valid arrangement for `n = 6, k = 3`. For the lesson example `n = 3, k = 1` the same loop returns `[1, 2, 3]` - k never exceeds 1, so all picks come from the left.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 6, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 6, 2, 3, 4, 5]", sub: "O(n) time, one pass" },
          ],
        },
      ],
    },
  ],
};

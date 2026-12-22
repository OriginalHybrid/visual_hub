import type { Lesson } from "../../lib/types";

export const removeBoxes: Lesson = {
  question: 546,
  statement:
    "You are given a row of boxes, where `boxes[i]` is the color of the i-th box. In one move you remove a contiguous group of `k` boxes of the same color and earn `k * k` points; the boxes around it close the gap. Remove every box and return the maximum points you can earn.",
  example: {
    input: "boxes = [1, 3, 2, 2, 2, 3, 4, 3, 1]",
    output: "23",
    explanation: "Remove 2,2,2 (9), then 4 (1), then 3,3,3 (9), then 1,1 (4): 9 + 1 + 9 + 4 = 23.",
  },
  tags: ["Array", "Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "every-removal",
      name: "Try every removal",
      tagline: "Recursively remove each maximal group and keep the best total - the literal reading of the problem.",
      time: "O(n!) exponential",
      space: "O(n) recursion",
      pseudocode: [
        "if boxes is empty: return 0",
        "best = 0",
        "i = 0",
        "while i < len(boxes):",
        "    find the maximal run boxes[i..j-1]",
        "    gain = (j - i) ** 2",
        "    rest = boxes without that run",
        "    best = max(best, gain + remove_boxes(rest))",
        "    i = j",
        "return best",
      ],
      code: `def remove_boxes(boxes):
    if not boxes:
        return 0
    best = 0
    i = 0
    while i < len(boxes):
        j = i
        while j < len(boxes) and boxes[j] == boxes[i]:
            j += 1
        gain = (j - i) ** 2
        rest = boxes[:i] + boxes[j:]
        best = max(best, gain + remove_boxes(rest))
        i = j
    return best`,
      steps: [
        {
          title: "Every maximal run is a first move",
          body:
            "At any moment the row is a sequence of maximal runs. A move may take any whole run - and only whole runs matter: splitting a run of size `a + b` pays `a² + b²`, which is always less than `(a + b)²`, and the row left behind is identical.\n\nHere the runs are `1 | 3 | 2,2,2 | 3 | 4 | 3 | 1`: seven choices for the first move.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 2: "active", 3: "active", 4: "active" },
              caption: "the run 2,2,2 is highlighted - every run is a candidate",
            },
            {
              kind: "hash",
              label: "runs by color",
              entries: [
                { key: "1", value: "×1 · ×1" },
                { key: "3", value: "×1 · ×1 · ×1" },
                { key: "2", value: "×3", state: "active" },
                { key: "4", value: "×1" },
              ],
            },
          ],
        },
        {
          title: "Remove 2,2,2: gain = 3² = 9",
          body:
            "Take the run of three 2s. Compute its size first: `j - i = 5 - 2 = 3`, so the gain is `3² = 9`. Only then cut it out.\n\nThe remaining row is `[1, 3, 3, 4, 3, 1]` - note how the 3s on both sides become adjacent.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 2: "active", 3: "active", 4: "active" },
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "gain", left: "3", op: "×", right: "3", result: "9" },
            { kind: "array", label: "after", values: [1, 3, 3, 4, 3, 1] },
          ],
        },
        {
          title: "Greedy next: 3,3 → 4",
          body:
            "The recursion on `[1, 3, 3, 4, 3, 1]` again tries every run; the biggest is `3,3`. Its gain: `2² = 4`. After removing it: `[1, 4, 3, 1]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [1, 3, 3, 4, 3, 1],
              states: { 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "gain", left: "2", op: "×", right: "2", result: "4" },
            { kind: "array", label: "after", values: [1, 4, 3, 1] },
          ],
        },
        {
          title: "Greedy finishes at 17",
          body:
            "`[1, 4, 3, 1]` has no equal neighbours left, so every remaining box is removed alone: `1 + 1 + 1 + 1 = 4` points.\n\nThis greedy branch totals `9 + 4 + 4 = 17`. Good - but is it the best first move?",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "row", values: [1, 4, 3, 1], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "9 + 4 + singles", value: "9 + 4 + 4" },
                { name: "total", value: "17" },
              ],
            },
          ],
        },
        {
          title: "Different first move: remove 4",
          body:
            "Now remove the single 4 instead. Gain: `1² = 1`. The row becomes `[1, 3, 2, 2, 2, 3, 3, 1]` - and this time the two 3-runs touch, forming a run of three.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 6: "active" },
            },
            { kind: "calc", label: "gain", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "array",
              label: "after",
              values: [1, 3, 2, 2, 2, 3, 3, 1],
              states: { 5: "compare", 6: "compare" },
              connectors: [{ from: 5, to: 6, label: "now adjacent", tone: "amber" }],
            },
          ],
        },
        {
          title: "Then 2,2,2 → 9",
          body:
            "With the 4 gone, remove the 2s: `3² = 9`. The row is `[1, 3, 3, 3, 1]` - the 3s have merged into one run of three.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "gain", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "array",
              label: "after",
              values: [1, 3, 3, 3, 1],
              states: { 1: "compare", 2: "compare", 3: "compare" },
            },
          ],
        },
        {
          title: "Then 3,3,3 → 9",
          body:
            "The three 3s go together: `3² = 9`, leaving `[1, 1]`. Waiting let the 3s merge - removing them earlier would have paid only `2² = 4`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "gain", left: "3", op: "×", right: "3", result: "9" },
            { kind: "array", label: "after", values: [1, 1], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Finish 1,1 → 4: total 23",
          body:
            "The last two 1s are removed together: `2² = 4`. This branch totals `1 + 9 + 9 + 4 = 23` - six points more than the greedy branch.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "last gain", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "this branch", value: "1 + 9 + 9 + 4" },
                { name: "total", value: "23", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Keep the best: 23",
          body:
            "The recursion explores both branches (and every other first move) and keeps the maximum: `max(17, 23) = 23`.\n\nThat is correct but expensive - the number of removal orders explodes, so the same sub-row is solved again and again. Caching is the next idea.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "17, 23",
              result: "23",
              verdict: "match",
              verdictText: "best of all removal orders",
            },
            { kind: "answer", label: "return", value: "23", sub: "exponential without memoization" },
          ],
        },
      ],
    },
    {
      id: "memo-interval",
      name: "Memoized interval DP",
      tagline: "Never remove anything - just count how many equal boxes are glued to the left of a range, and cache (l, r, k).",
      time: "O(n⁴)",
      space: "O(n³)",
      pseudocode: [
        "dfs(l, r, k):            # k boxes equal to boxes[l] are glued on its left",
        "    if l > r: return 0",
        "    if (l, r, k) is memoized: return it",
        "    while boxes[l+1] == boxes[l]: l += 1; k += 1",
        "    best = dfs(l+1, r, 0) + (k+1)^2",
        "    for i in l+1 .. r:",
        "        if boxes[i] == boxes[l]:",
        "            best = max(best, dfs(l+1, i-1, 0) + dfs(i, r, k+1))",
        "    memo[(l, r, k)] = best",
        "    return best",
        "return dfs(0, n-1, 0)",
      ],
      code: `def remove_boxes(boxes):
    n = len(boxes)
    memo = {}

    def dfs(l, r, k):
        # k boxes equal to boxes[l] are glued to its left
        if l > r:
            return 0
        if (l, r, k) in memo:
            return memo[(l, r, k)]
        while l < r and boxes[l + 1] == boxes[l]:
            l += 1
            k += 1
        best = dfs(l + 1, r, 0) + (k + 1) ** 2
        for i in range(l + 1, r + 1):
            if boxes[i] == boxes[l]:
                best = max(best, dfs(l + 1, i - 1, 0) + dfs(i, r, k + 1))
        memo[(l, r, k)] = best
        return best

    return dfs(0, n - 1, 0)`,
      steps: [
        {
          title: "The state: (l, r, k)",
          body:
            "Instead of physically removing boxes, `dfs(l, r, k)` answers: the best score for `boxes[l..r]` when **k boxes equal to `boxes[l]` are already glued to its left**.\n\nRemoving the middle of a range is then just a recursive call: the boxes that would have merged are counted by `k`. The whole answer is `dfs(0, n-1, 0)`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 0: "active", 8: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 8, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "0" }, { name: "memo", value: "{}" }] },
          ],
        },
        {
          title: "dfs(0,8,0): remove the first 1 now",
          body:
            "First collapse the run at `l`: `boxes[1] = 3` differs from `boxes[0] = 1`, so nothing changes. Option one is to remove this 1 immediately: `(k+1)² = 1² = 1`, plus the best of the rest, `dfs(1,8,0) = 20`.\n\nSo this candidate is `20 + 1 = 21`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 0: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "candidate", left: "20", op: "+", right: "1²", result: "21" },
            { kind: "vars", items: [{ name: "best", value: "21" }] },
          ],
        },
        {
          title: "Or merge with the last 1: i = 8",
          body:
            "Scan the range for another box equal to `boxes[l] = 1`: index 8 matches. Removing everything between them first would glue these 1s together, so the candidate is `dfs(1,7,0) + dfs(8,8,1)`.\n\nCompute it: `19 + 4 = 23`, which beats 21.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 0: "active", 8: "compare" },
              connectors: [{ from: 0, to: 8, label: "merge as 1,1", tone: "amber" }],
            },
            { kind: "calc", label: "candidate", left: "19", op: "+", right: "4", result: "23" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "dfs(1,8,0)", value: "20" },
                { key: "dfs(1,7,0)", value: "19" },
                { key: "dfs(8,8,1)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Why dfs(8,8,1) is 4",
          body:
            "In that frame the range is a single 1, but `k = 1` means one more 1 is glued to its left. The group removed has size `k + 1 = 2`, so it scores `2² = 4` - better than removing the last 1 alone.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 0: "visited", 8: "active" },
              pointers: [{ name: "l = r", index: 8 }],
            },
            { kind: "calc", label: "(k+1)²", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "Inside dfs(1,8,0) = 20",
          body:
            "The first 3 at index 1 plainly gives `dfs(2,8,0) + 1 = 15 + 1 = 16`.\n\nBut the same 3 appears again at index 5, so the merge candidate is `dfs(2,4,0) + dfs(5,8,1)`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 1: "active" },
              pointers: [
                { name: "l", index: 1 },
                { name: "r", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "remove now", left: "15", op: "+", right: "1", result: "16" },
          ],
        },
        {
          title: "Merge the 3s: 9 + 11 = 20",
          body:
            "Compute the merge candidate: `dfs(2,4,0) = 9` (the three 2s) and `dfs(5,8,1) = 11` (the 3 at 5 with one 3 glued on).\n\n`9 + 11 = 20` beats 16, so `dfs(1,8,0) = 20`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 1: "active", 5: "compare" },
              connectors: [{ from: 1, to: 5, label: "merge as 3,3", tone: "amber" }],
            },
            { kind: "calc", label: "candidate", left: "9", op: "+", right: "11", result: "20" },
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "16, 20",
              result: "20",
              verdict: "match",
              verdictText: "dfs(1,8,0) = 20",
            },
          ],
        },
        {
          title: "dfs(2,4,0): collapse 2,2,2",
          body:
            "Here `l = 2` sits on the first 2 and the while loop absorbs the whole run: `l` moves to 4 and `k` grows from 0 to 2. The run is now one box with `k = 2` extras.\n\nRemoving it scores `(2+1)² = 9` and nothing remains: `dfs(5,4,0) = 0`, so the frame returns 9.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 2: "visited", 3: "visited", 4: "active" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "l", value: "2 → 4" },
                { name: "k", value: "0 → 2" },
              ],
            },
            { kind: "calc", label: "remove the run", left: "3", op: "×", right: "3", result: "9" },
          ],
        },
        {
          title: "dfs(5,8,1): a second 3 joins → 11",
          body:
            "The 3 at index 5 arrives with `k = 1` glued on. Removing it now is worth `2² = 4` plus `dfs(6,8,0) = 3`, so 7.\n\nMerging with the 3 at index 7 gives `dfs(6,6,0) + dfs(7,8,2) = 1 + 10 = 11` - the better choice.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 5: "active", 7: "compare" },
              connectors: [{ from: 5, to: 7, label: "merge as 3,3", tone: "amber" }],
            },
            { kind: "calc", label: "merge", left: "1", op: "+", right: "10", result: "11" },
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "7, 11",
              result: "11",
              verdict: "match",
              verdictText: "dfs(5,8,1) = 11",
            },
          ],
        },
        {
          title: "dfs(7,8,2): three 3s at once → 9",
          body:
            "Two 3s are glued to the 3 at index 7, so the group has size 3: `3² = 9`, plus `dfs(8,8,0) = 1` for the last 1.\n\nThis is the payoff of `k`: one frame decides the fate of three boxes that are far apart in the original row.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 2, 2, 2, 3, 4, 3, 1],
              states: { 1: "muted", 5: "muted", 7: "active" },
              caption: "the 3s at 1, 5 and 7 are all counted in this group",
            },
            { kind: "calc", label: "(k+1)²", left: "3", op: "×", right: "3", result: "9" },
            { kind: "calc", label: "plus the tail", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "Answer: max(21, 23) = 23",
          body:
            "Back at the top frame the two candidates are 21 and 23 → return 23.\n\nEach `(l, r, k)` state is computed once: there are O(n³) states and each scans O(n) merge points, so O(n⁴) time - but far fewer calls than the brute force.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "21, 23",
              result: "23",
              verdict: "match",
              verdictText: "dfs(0,8,0) = 23",
            },
            { kind: "answer", label: "return", value: "23", sub: "memoized (l, r, k) · O(n⁴) time · O(n³) space" },
          ],
        },
      ],
    },
    {
      id: "run-compressed",
      name: "Compress runs first",
      tagline: "Repeated boxes become one run with a count - the same DP, but on 7 runs instead of 9 boxes, with fewer states.",
      time: "O(m⁴), m = runs ≤ n",
      space: "O(m³)",
      pseudocode: [
        "runs = []",
        "for b in boxes:",
        "    if runs[-1] has color b: runs[-1].count += 1",
        "    else: runs.append([b, 1])",
        "dp(l, r, extra):           # extra boxes equal to runs[l][0] glued left",
        "    if l > r: return 0",
        "    if (l, r, extra) is memoized: return it",
        "    count = runs[l][1] + extra",
        "    best = count^2 + dp(l+1, r, 0)",
        "    for i in l+1 .. r:",
        "        if runs[i][0] == runs[l][0]:",
        "            best = max(best, dp(l+1, i-1, 0) + dp(i, r, count))",
        "    memo[(l, r, extra)] = best",
        "    return best",
        "return dp(0, len(runs)-1, 0)",
      ],
      code: `def remove_boxes(boxes):
    runs = []                      # [color, count]
    for b in boxes:
        if runs and runs[-1][0] == b:
            runs[-1][1] += 1
        else:
            runs.append([b, 1])
    memo = {}

    def dp(l, r, extra):
        if l > r:
            return 0
        if (l, r, extra) in memo:
            return memo[(l, r, extra)]
        count = runs[l][1] + extra
        best = count * count + dp(l + 1, r, 0)
        for i in range(l + 1, r + 1):
            if runs[i][0] == runs[l][0]:
                best = max(best, dp(l + 1, i - 1, 0) + dp(i, r, count))
        memo[(l, r, extra)] = best
        return best

    return dp(0, len(runs) - 1, 0)`,
      steps: [
        {
          title: "Compress the row into runs",
          body:
            "Adjacent equal boxes can never be separated, so store each run once as `[color, count]`: `[1,3,2,2,2,3,4,3,1]` becomes 7 runs, and the three 2s are a single entry with count 3.\n\nNow `extra` (the old `k`) only ever counts whole equal runs, so the DP never starts in the middle of one.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "boxes", values: [1, 3, 2, 2, 2, 3, 4, 3, 1], window: { from: 2, to: 4 } },
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              caption: "index labels are the run lengths · 9 boxes → 7 runs",
            },
          ],
        },
        {
          title: "dp(0,6,0): remove run 0 now",
          body:
            "`count = runs[0][1] + extra = 1 + 0 = 1`, so removing this run scores `1² = 1`, plus `dp(1,6,0) = 20`.\n\nCandidate: 21.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              states: { 0: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "remove now", left: "1", op: "+", right: "20", result: "21" },
          ],
        },
        {
          title: "Merge with the last run: i = 6",
          body:
            "`runs[6][0] = 1` matches `runs[0][0] = 1`, so removing everything between them would glue the two 1-runs together. Candidate: `dp(1,5,0) + dp(6,6,1) = 19 + 4 = 23`.\n\nThat beats 21, so `dp(0,6,0)` is heading for 23.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              states: { 0: "active", 6: "compare" },
              connectors: [{ from: 0, to: 6, label: "merge as 1,1", tone: "amber" }],
            },
            { kind: "calc", label: "candidate", left: "19", op: "+", right: "4", result: "23" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "dp(1,6,0)", value: "20" },
                { key: "dp(1,5,0)", value: "19" },
                { key: "dp(6,6,1)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dp(6,6,1): count = 1 + 1 = 2 → 4",
          body:
            "A single run, but `extra = 1`: `count = 1 + 1 = 2`, and removing it scores `2² = 4`. The extra run is what made the last 1 worth twice as much.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              states: { 6: "active" },
              pointers: [{ name: "l = r", index: 6 }],
            },
            { kind: "calc", label: "count²", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "dp(1,6,0) = 20: merge the 3-runs",
          body:
            "The 3-run at index 1 tries removing itself now: `1 + dp(2,6,0) = 1 + 15 = 16`.\n\nBut there is another 3-run at index 3: `dp(2,2,0) + dp(3,6,1) = 9 + 11 = 20` wins.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              states: { 1: "active", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "merge as 3,3", tone: "amber" }],
            },
            { kind: "calc", label: "candidate", left: "9", op: "+", right: "11", result: "20" },
          ],
        },
        {
          title: "dp(3,6,1) = 11: another 3 arrives",
          body:
            "The run at index 3 has `extra = 1` glued on, so `count = 1 + 1 = 2`: removing it now gives `4 + dp(4,6,0) = 4 + 3 = 7`.\n\nMerging with the 3-run at index 5 is better: `dp(4,4,0) + dp(5,6,2) = 1 + 10 = 11`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              states: { 3: "active", 5: "compare" },
              connectors: [{ from: 3, to: 5, label: "merge as 3,3", tone: "amber" }],
            },
            { kind: "calc", label: "merge", left: "1", op: "+", right: "10", result: "11" },
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "7, 11",
              result: "11",
              verdict: "match",
              verdictText: "dp(3,6,1) = 11",
            },
          ],
        },
        {
          title: "dp(5,6,2) = 10: all three 3s together",
          body:
            "Two extra 3s are glued here: `count = 1 + 2 = 3`, worth `3² = 9`, plus `dp(6,6,0) = 1` for the final 1.\n\nThe three 3s are removed as one group of three - exactly the 9 points the greedy missed.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              states: { 1: "muted", 3: "muted", 5: "active" },
              caption: "the 3-runs at 1, 3 and 5 are one group of 3",
            },
            { kind: "calc", label: "count²", left: "3", op: "×", right: "3", result: "9" },
            { kind: "calc", label: "plus the tail", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "dp(2,6,0) = 15: the whole 2-run",
          body:
            "`count = runs[2][1] + extra = 3 + 0 = 3`, so removing the 2-run in one move scores `9` plus `dp(3,6,0) = 6`.\n\nNo run-splitting is ever considered: the 2s were compressed on the way in.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [1, 3, 2, 3, 4, 3, 1],
              indexLabels: ["×1", "×1", "×3", "×1", "×1", "×1", "×1"],
              states: { 2: "active" },
              pointers: [{ name: "l", index: 2 }],
            },
            { kind: "calc", label: "remove run", left: "9", op: "+", right: "6", result: "15" },
          ],
        },
        {
          title: "Answer: dp(0,6,0) = 23",
          body:
            "The top frame keeps the best of 21 and 23 → 23.\n\nSame recurrence as the previous approach, but the state space is built on runs: for rows with many repeats, `m` is much smaller than `n`, and every state is meaningful.",
          pseudoLine: 15,
          codeLine: 23,
          visual: [
            {
              kind: "calc",
              label: "keep the best",
              left: "max",
              op: "of",
              right: "21, 23",
              result: "23",
              verdict: "match",
              verdictText: "dp(0,6,0) = 23",
            },
            {
              kind: "answer",
              label: "return",
              value: "23",
              sub: "run-length compression + memoized interval DP",
            },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const russianDollEnvelopes: Lesson = {
  question: 354,
  statement:
    "You are given a 2D array of integers `envelopes` where `envelopes[i] = [wi, hi]` represents the width and height of an envelope. Return the maximum number of envelopes you can Russian doll (nest) one inside another. An envelope fits inside another only if both its width and its height are strictly smaller than the outer envelope's.",
  example: {
    input: "envelopes = [[5,4],[6,4],[6,7],[2,3]]",
    output: "3",
    explanation:
      "2×3 fits inside 5×4, which fits inside 6×7 - a chain of 3. [6,4] cannot be chained with [5,4] because their heights are equal.",
  },
  tags: ["Array", "Binary Search", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "sorted-dp",
      name: "Sort + quadratic DP",
      tagline: "Put the envelopes in order, then ask every envelope how long a chain it can extend.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "sort envelopes by (width, height)",
        "dp = [1] * n                # longest chain ending at each envelope",
        "for i in 0..n-1:",
        "    for j in 0..i-1:",
        "        if w[j] < w[i] and h[j] < h[i]:",
        "            dp[i] = max(dp[i], dp[j] + 1)",
        "return max(dp)",
      ],
      code: `def max_envelopes(envelopes):
    envelopes.sort()                    # by width, then height
    n = len(envelopes)
    dp = [1] * n                        # best chain ending at i
    for i in range(n):
        for j in range(i):
            if (envelopes[j][0] < envelopes[i][0]
                    and envelopes[j][1] < envelopes[i][1]):
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
      steps: [
        {
          title: "Sort by width, then height",
          body:
            "An envelope can only sit inside another if **both** width and height are strictly larger. Sorting by `(width, height)` puts every possible inner envelope before its outer ones, so later we only ever look left.\n\nSorted: `[2,3]`, `[5,4]`, `[6,4]`, `[6,7]`. The question becomes: what is the longest chain in this order?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "envelopes (sorted)",
              rows: [
                [2, 3],
                [5, 4],
                [6, 4],
                [6, 7],
              ],
              caption: "each row is [width, height]",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Every envelope is a chain of 1",
          body:
            "`dp[i]` will hold the longest chain that **ends** at envelope `i`. Every envelope can at least stand alone, so `dp = [1, 1, 1, 1]`.\n\nFor `i = 0` there is nothing to its left, so `dp[0]` stays 1 - the comparisons start at `i = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp (best chain ending here)",
              values: [1, 1, 1, 1],
              indexLabels: ["e0", "e1", "e2", "e3"],
              pointers: [{ name: "i", index: 0 }],
              caption: "ei = i-th envelope after sorting",
            },
          ],
        },
        {
          title: "i = 1: compare [5,4] with [2,3]",
          body:
            "For `i = 1` the only earlier envelope is `j = 0`. Before deciding anything, compute both checks: width `5 > 2` and height `4 > 3`.\n\nBoth must pass - strictness matters, an equal width or height blocks nesting.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "envelopes",
              rows: [
                [2, 3],
                [5, 4],
                [6, 4],
                [6, 7],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "1,0": "compare",
                "1,1": "compare",
              },
            },
            { kind: "calc", label: "width", left: "5", op: ">", right: "2", result: "True", verdict: "match" },
            { kind: "calc", label: "height", left: "4", op: ">", right: "3", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Both checks pass → dp[1] = 2",
          body:
            "`[2,3]` fits inside `[5,4]`, so the chain ending at `j = 0` can be extended by one: `dp[j] + 1 = 1 + 1 = 2`.\n\n`dp[1] = max(1, 2) = 2` - the best chain ending at `[5,4]` has length 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "dp[j] + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "chain can grow" },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 1],
              indexLabels: ["e0", "e1", "e2", "e3"],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "i = 2: [6,4] against both earlier",
          body:
            "`j = 0`: width `6 > 2` and height `4 > 3` - both pass, candidate `dp[0] + 1 = 2`.\n\n`j = 1`: width `6 > 5` passes, but height `4 > 4` is **false**. Equal heights do not nest, so `[5,4]` is rejected even though the width fits.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "envelopes",
              rows: [
                [2, 3],
                [5, 4],
                [6, 4],
                [6, 7],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "active",
                "1,1": "active",
                "2,0": "compare",
                "2,1": "compare",
              },
            },
            { kind: "calc", label: "j = 1 width", left: "6", op: ">", right: "5", result: "True" },
            { kind: "calc", label: "j = 1 height", left: "4", op: ">", right: "4", result: "False" },
            { kind: "vars", items: [{ name: "j = 0", value: "candidate 2" }, { name: "j = 1", value: "rejected", state: "muted" }] },
          ],
        },
        {
          title: "dp[2] = 2 from j = 0 only",
          body:
            "Only the first comparison contributed, so `dp[2] = max(1, dp[0] + 1) = 2`: `[6,4]` nests `[2,3]` but not `[5,4]`.\n\n`dp` is now `[1, 2, 2, 1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 2, 1],
              indexLabels: ["e0", "e1", "e2", "e3"],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "dp[2]", value: "max(1, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "i = 3: [6,7] against all three",
          body:
            "`j = 0`: `6 > 2` and `7 > 3` → candidate 2. `j = 1`: `6 > 5` and `7 > 4` → candidate `dp[1] + 1 = 3`.\n\n`j = 2`: width `6 > 6` is **false** - equal widths never nest, even though `7 > 4`. So the best candidate is 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "envelopes",
              rows: [
                [2, 3],
                [5, 4],
                [6, 4],
                [6, 7],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "active",
                "2,1": "active",
                "3,0": "compare",
                "3,1": "compare",
              },
            },
            { kind: "calc", label: "j = 2 width", left: "6", op: ">", right: "6", result: "False" },
            { kind: "vars", items: [{ name: "best candidate", value: "dp[1] + 1 = 3", state: "active" }] },
          ],
        },
        {
          title: "dp[3] = 3",
          body:
            "`dp[3] = max(1, 2, 3) = 3` - the chain `[2,3] → [5,4] → [6,7]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 2, 3],
              indexLabels: ["e0", "e1", "e2", "e3"],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "dp[1] + 1", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "max(1, 2, 3) = 3" },
          ],
        },
        {
          title: "Return max(dp) = 3",
          body:
            "The answer is the best chain anywhere in `dp`: `max(1, 2, 2, 3) = 3`.\n\nThis DP checks every pair once - O(n²) comparisons. Correct, but slow when there are 100,000 envelopes.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [1, 2, 2, 3],
              indexLabels: ["e0", "e1", "e2", "e3"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "chain [2,3] → [5,4] → [6,7]" },
          ],
        },
      ],
    },
    {
      id: "grouped-bisect",
      name: "Group by width + bisect",
      tagline: "Process equal widths together, keeping the smallest height that ends each chain length.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "group heights by width",
        "tails = []                 # tails[k] = smallest height ending a chain of k+1",
        "for w in ascending widths:",
        "    pending = []",
        "    for h in ascending heights of group w:",
        "        pos = bisect_left(tails, h)     # against frozen tails",
        "        pending.append((pos, h))",
        "    apply pending to tails",
        "return len(tails)",
      ],
      code: `from bisect import bisect_left

def max_envelopes(envelopes):
    groups = {}
    for w, h in envelopes:
        groups.setdefault(w, []).append(h)
    tails = []               # tails[k] = smallest height ending a chain of k+1
    for w in sorted(groups):
        pending = []
        for h in sorted(groups[w]):
            pos = bisect_left(tails, h)
            pending.append((pos, h))
        for pos, h in pending:
            if pos == len(tails):
                tails.append(h)
            else:
                tails[pos] = h
    return len(tails)`,
      steps: [
        {
          title: "Group heights by width",
          body:
            "Equal widths can never nest, so handle them together: `groups[2] = [3]`, `groups[5] = [4]`, `groups[6] = [4, 7]`.\n\nWidth groups are processed in ascending order, so the width condition is automatic - inside a group we only have to worry about heights.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "groups (width → heights)",
              entries: [
                { key: "2", value: "[3]" },
                { key: "5", value: "[4]" },
                { key: "6", value: "[4, 7]" },
              ],
            },
          ],
        },
        {
          title: "tails = smallest height per chain length",
          body:
            "`tails[k]` is the smallest height that can end a chain of length `k + 1`. A smaller tail is always better - it leaves more room for later envelopes to nest.\n\nIt starts empty, and `len(tails)` at the end will be the answer.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "tails", value: "[]" }, { name: "longest chain", value: "0" }] },
          ],
        },
        {
          title: "Width 2: bisect 3 into []",
          body:
            "`bisect_left([], 3)` has nothing to compare against, so `pos = 0` - inserting there keeps the array sorted.\n\n`pos == len(tails)`, so height 3 starts a brand-new longest chain.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "tails", value: "[]" }, { name: "h", value: "3" }, { name: "pos", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Append 3 → tails [3]",
          body:
            "Because `pos` equals the length, the update is an append: `tails = [3]`. One chain of length 1 now ends at height 3.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tails",
              values: [3],
              states: { 0: "active" },
              caption: "tails[k] ends a chain of length k+1",
            },
          ],
        },
        {
          title: "Width 5: 4 goes after 3",
          body:
            "Compare `h = 4` with `tails[0] = 3`: since `3 < 4`, the insertion point must be to the right → `pos = 1`.\n\n`pos == len(tails)` again, so 4 extends the longest chain: `tails = [3, 4]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "h vs tails[0]", left: "3", op: "<", right: "4", result: "True", verdictText: "tail too small → move right" },
            {
              kind: "array",
              label: "tails",
              values: [3, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Width 6: two heights, frozen tails",
          body:
            "Now the subtle part: both heights of width 6 are measured against the **same** `tails = [3, 4]`; updates are applied only after the group.\n\n`h = 4`: compare with `tails[1] = 4` → `4 ≤ 4`, so `pos = 1`. `h = 7`: compare with `tails[1] = 4` → `7 > 4`, so `pos = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tails (frozen while measuring)",
              values: [3, 4],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "vars", items: [{ name: "pending", value: "[(1, 4), (2, 7)]", state: "new" }] },
          ],
        },
        {
          title: "Apply the group's updates",
          body:
            "`tails[1] = 4` (same value - no visible change), and `pos 2 == len(tails)` appends 7: `tails = [3, 4, 7]`.\n\nIf we had updated immediately, `[6,4]` would already be in `tails` when `[6,7]` was measured - and two envelopes of width 6 would wrongly chain.",
          pseudoLine: 8,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Why the freeze matters",
            text: "Within one width group every height must see the tails from before the group, otherwise same-width envelopes can stack on each other.",
          },
          visual: [
            {
              kind: "array",
              label: "tails (after the group)",
              values: [3, 4, 7],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
          ],
        },
        {
          title: "Return len(tails) = 3",
          body:
            "`tails` ends as `[3, 4, 7]`, so the longest nesting chain has length 3 - the same answer as the DP, but each height only paid for a binary search.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) · one bisect per envelope" },
          ],
        },
      ],
    },
    {
      id: "sort-desc-lis",
      name: "Sort (width ↑, height ↓) + LIS",
      tagline: "One clever sort turns the problem into plain longest-increasing-subsequence on heights.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort by width ascending, height descending on ties",
        "tails = []",
        "for each envelope (w, h):",
        "    pos = bisect_left(tails, h)",
        "    if pos == len(tails): tails.append(h)",
        "    else: tails[pos] = h",
        "return len(tails)",
      ],
      code: `from bisect import bisect_left

def max_envelopes(envelopes):
    envelopes.sort(key=lambda e: (e[0], -e[1]))
    tails = []
    for _, h in envelopes:
        pos = bisect_left(tails, h)
        if pos == len(tails):
            tails.append(h)
        else:
            tails[pos] = h
    return len(tails)`,
      steps: [
        {
          title: "Sort widths up, heights down",
          body:
            "Sort by width ascending, but break width ties by height **descending**: `[2,3]`, `[5,4]`, `[6,7]`, `[6,4]`.\n\nWhy? Equal-width envelopes now form a decreasing run of heights, and a strictly increasing subsequence can never pick two of them - so the width condition is enforced for free.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "envelopes (width ↑, height ↓)",
              rows: [
                [2, 3],
                [5, 4],
                [6, 7],
                [6, 4],
              ],
              states: {
                "2,0": "active",
                "2,1": "active",
                "3,0": "active",
                "3,1": "active",
              },
              caption: "width 6 appears as 7 then 4 - a decreasing pair",
            },
          ],
        },
        {
          title: "[2,3]: first tail 3",
          body:
            "`tails` is empty, so `bisect_left([], 3) = 0` and `pos == len(tails)` → append. `tails = [3]`: the longest increasing subsequence so far has length 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heights in order",
              values: [3, 4, 7, 4],
              pointers: [{ name: "h", index: 0 }],
            },
            { kind: "array", label: "tails", values: [3], states: { 0: "active" } },
          ],
        },
        {
          title: "[5,4]: 4 extends 3",
          body:
            "Compare `h = 4` with `tails[0] = 3`: `4 > 3`, so the position is to the right → `pos = 1`.\n\nAppend: `tails = [3, 4]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdictText: "pos moves right" },
            { kind: "array", label: "tails", values: [3, 4], states: { 1: "active" }, pointers: [{ name: "pos", index: 1, tone: "mint" }] },
          ],
        },
        {
          title: "[6,7]: 7 extends 4",
          body:
            "`bisect_left([3, 4], 7)`: 7 is larger than every tail, so `pos = 2 = len(tails)` → append.\n\n`tails = [3, 4, 7]` - a chain of 3 already.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "<", right: "7", result: "True", verdictText: "past the last tail" },
            { kind: "array", label: "tails", values: [3, 4, 7], states: { 2: "active" } },
          ],
        },
        {
          title: "[6,4]: replace, never extend",
          body:
            "`bisect_left([3, 4, 7], 4)`: `4 > 3` moves right, then `4 ≤ 4` stops → `pos = 1`. Since `pos` is not the length, we **replace**: `tails[1] = 4` (same value, no visible change).\n\nThis is the payoff of the descending tie order: if [6,4] had come before [6,7], 7 would have extended it and both width-6 envelopes would count. Instead the second one can only replace.",
          pseudoLine: 6,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "tails is not the answer itself",
            text: "It only tracks the smallest tail per length. A smaller tail always dominates a larger one, so replacing never loses a future chain.",
          },
          visual: [
            { kind: "calc", label: "h vs tails[1]", left: "4", op: "<=", right: "4", result: "True", verdictText: "stop at index 1" },
            {
              kind: "array",
              label: "tails",
              values: [3, 4, 7],
              states: { 1: "found" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Return len(tails) = 3",
          body:
            "One sort plus one bisect per envelope: O(n log n). The length of `tails` is the length of the longest increasing subsequence of heights - exactly the maximum number of nested envelopes.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) · sort once, then LIS" },
          ],
        },
      ],
    },
  ],
};

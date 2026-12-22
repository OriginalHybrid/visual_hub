import type { Lesson } from "../../lib/types";

export const maximumNumberOfNonOverlappingSubstrings: Lesson = {
  question: 1520,
  statement:
    "Given a string `s`, return the maximum number of non-empty, non-overlapping substrings such that whenever a substring contains a letter `c`, it contains **all** occurrences of `c`. Among all answers with the maximum count, the one with the minimum total length is the expected output.",
  example: {
    input: 's = "adefaddaccc"',
    output: '["e", "f", "ccc"]',
    explanation:
      '"e", "f" and "ccc" do not overlap and each contains every occurrence of its letters. No set of 4 valid substrings exists, so 3 is optimal.',
  },
  tags: ["String", "Greedy", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force DFS",
      tagline: "Try every valid window, then every combination of windows, and keep the best set.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "first, last = first and last index of each letter",
        "best = (0, 0, [])              # (count, -length, chosen)",
        "def dfs(start, chosen, total):",
        "    if (len(chosen), -total) > best: best = ...",
        "    for l from start to n-1:",
        "        for r from l to n-1:",
        "            if s[l..r] holds every occurrence of its letters:",
        "                dfs(r + 1, chosen + [s[l..r]], total + r - l + 1)",
        "dfs(0, [], 0)",
        "return best.chosen",
      ],
      code: `def max_substrings(s):
    n = len(s)
    first = {c: s.find(c) for c in set(s)}
    last = {c: s.rfind(c) for c in set(s)}

    def valid(l, r):
        return all(first[c] >= l and last[c] <= r for c in set(s[l:r + 1]))

    best = (0, 0, [])          # (count, -total length, chosen)

    def dfs(start, chosen, total):
        nonlocal best
        if (len(chosen), -total) > best[:2]:
            best = (len(chosen), -total, chosen)
        for l in range(start, n):
            for r in range(l, n):
                if valid(l, r):
                    dfs(r + 1, chosen + [s[l:r + 1]], total + r - l + 1)

    dfs(0, [], 0)
    return best[2]`,
      steps: [
        {
          title: "Map each letter's span",
          body:
            "A window is legal only if it contains **every** occurrence of each letter it touches. So record where each letter first and last appears: `a` at 0, 4, 7 → span 0..7; `d` at 1, 5, 6 → 1..6; `c` at 8, 9, 10 → 8..10; `e` and `f` appear once.\n\nFrom now on a window `[l..r]` is valid exactly when every span of a letter inside it fits inside it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
            },
            {
              kind: "hash",
              label: "span (first → last)",
              entries: [
                { key: "a", value: "0 → 7" },
                { key: "d", value: "1 → 6" },
                { key: "e", value: "2 → 2" },
                { key: "f", value: "3 → 3" },
                { key: "c", value: "8 → 10" },
              ],
            },
          ],
        },
        {
          title: "Window [0..0] = “a”",
          body:
            "The shortest candidate starts at `l = 0, r = 0`: just `a`. It contains `a`, so all three a's must be inside - but `last[a] = 7` is far outside. Compute `last[a] ≤ r` before deciding.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 0: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "last[a] ≤ r",
              left: "7",
              op: "≤",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "a also lives at 4 and 7 → invalid",
            },
          ],
        },
        {
          title: "Grow to [0..7] = “adefadda”",
          body:
            "`r` slides right until the window is complete. At `r = 7` it covers `a` (0..7), `d` (1..6), `e` (2..2) and `f` (3..3) - every letter inside is fully inside. Compute the tightest fit: the latest last is 7, at the right edge.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare", 7: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 7, tone: "mint" },
              ],
              window: { from: 0, to: 7 },
            },
            {
              kind: "calc",
              label: "last[a] ≤ r",
              left: "7",
              op: "≤",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "a fits exactly at the edge",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1..6 ✓" },
                { name: "e, f", value: "2, 3 ✓" },
              ],
            },
          ],
        },
        {
          title: "Take it, recurse from 8",
          body:
            "`valid(0, 7)` is true, so `dfs(8, ['adefadda'], 8)` is called: from now on windows may only start at 8 or later, so nothing can ever overlap. `chosen` holds one substring of total length 8.\n\nThe call stack keeps the outer search waiting while the inner one explores.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "found", 1: "found", 2: "found", 3: "found",
                4: "found", 5: "found", 6: "found", 7: "found",
                8: "muted", 9: "muted", 10: "muted",
              },
              window: { from: 0, to: 7 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(start=8)", args: "chosen=['adefadda'] · total=8", state: "active" },
                { name: "dfs(start=0)", args: "chosen=[] · total=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total length", value: "8" }] },
          ],
        },
        {
          title: "From 8: [8..8] = “c” fails",
          body:
            "Inside the recursive call only the c's remain. Window [8..8] contains `c` but misses the other two: compute `last[c] ≤ 8` → `10 ≤ 8` is false. `r` grows to 9 and still fails, so keep going.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "visited", 1: "visited", 2: "visited", 3: "visited",
                4: "visited", 5: "visited", 6: "visited", 7: "visited",
                8: "active",
              },
              pointers: [
                { name: "l", index: 8 },
                { name: "r", index: 8, tone: "mint" },
              ],
              window: { from: 8, to: 8 },
            },
            {
              kind: "calc",
              label: "last[c] ≤ r",
              left: "10",
              op: "≤",
              right: "8",
              result: "False",
              verdict: "too-big",
              verdictText: "c also lives at 9 and 10 → invalid",
            },
          ],
        },
        {
          title: "[8..10] = “ccc” → 2 substrings",
          body:
            "At `r = 10` the window is exactly the three c's: `10 ≤ 10` holds. Recurse once more - the next call finds nothing after index 10 - and this branch settles at 2 substrings with total length 8 + 3 = 11.\n\nThe inner call returns, and the outer search backtracks to try other windows.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "found", 1: "found", 2: "found", 3: "found",
                4: "found", 5: "found", 6: "found", 7: "found",
                8: "found", 9: "found", 10: "found",
              },
              window: { from: 8, to: 10 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(start=11)", args: "chosen=['adefadda', 'ccc']", state: "returning" },
                { name: "dfs(start=8)", args: "chosen=['adefadda']", state: "active" },
                { name: "dfs(start=0)", args: "chosen=[]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2 substrings · length 11" }] },
          ],
        },
        {
          title: "Backtrack: [2..2] = “e”",
          body:
            "The search retries every `l` and every `r`. At `l = 2, r = 2` the single `e` is already complete - first and last are both 2 - so it is valid at once and gets chosen. Earlier windows such as [0..3] or [4..7] failed because some letter escaped them.\n\nFrom here the recursion explores `f` next.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted" },
              pointers: [
                { name: "l", index: 2 },
                { name: "r", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              label: "last[e] ≤ r",
              left: "2",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "e is complete",
            },
            { kind: "hash", label: "span", entries: [{ key: "e", value: "2 → 2", state: "found" }] },
          ],
        },
        {
          title: "“f” then “ccc” → best = 3",
          body:
            "From 3, `f` at [3..3] is valid too, and from 4 the only valid window is again [8..10] = `ccc`. That gives 3 substrings with total length 1 + 1 + 3 = 5.\n\nCompare with the old best `(2, -11)`: more substrings wins, so `best` is replaced.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "muted", 1: "muted", 2: "found", 3: "found",
                4: "muted", 5: "muted", 6: "muted", 7: "muted",
                8: "found", 9: "found", 10: "found",
              },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(start=11)", args: "chosen=['e', 'f', 'ccc']", state: "returning" },
                { name: "dfs(start=4)", args: "chosen=['e', 'f']", state: "active" },
                { name: "dfs(start=2)", args: "chosen=[]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3 substrings · length 5", state: "found" },
                { name: "previous", value: "2 substrings · length 11", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the winner",
          body:
            "Every valid window and every combination of them has been tried, so the best tuple is final: 3 substrings, `[\"e\", \"f\", \"ccc\"]`.\n\nExhaustive and correct - but the number of combinations explodes, which is why we need something smarter.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["e", "f", "ccc"]',
              sub: "3 substrings · total length 5",
            },
          ],
        },
      ],
    },
    {
      id: "dp-over-all-windows",
      name: "DP over all windows",
      tagline: "dp[i] = the best answer for the prefix s[:i]; every valid window ending at r tries to extend the dp of its left edge.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "first, last = first and last index of each letter",
        "dp[i] = best (count, -length, chosen) for the prefix s[:i]",
        "for r from 0 to n-1:",
        "    dp[r+1] = dp[r]              # skip s[r]",
        "    for l from 0 to r:",
        "        if s[l..r] holds every occurrence of its letters:",
        "            dp[r+1] = max(dp[r+1], dp[l] + (1, -(r-l+1)))",
        "return dp[n].chosen",
      ],
      code: `def max_substrings(s):
    n = len(s)
    first = {c: s.find(c) for c in set(s)}
    last = {c: s.rfind(c) for c in set(s)}

    def valid(l, r):
        return all(first[c] >= l and last[c] <= r for c in set(s[l:r + 1]))

    dp = [(0, 0, []) for _ in range(n + 1)]   # (count, -len, chosen)
    for r in range(n):
        dp[r + 1] = dp[r]           # skip position r
        for l in range(r + 1):
            if valid(l, r):
                cnt, neg, chosen = dp[l]
                cand = (cnt + 1, neg - (r - l + 1), chosen + [s[l:r + 1]])
                dp[r + 1] = max(dp[r + 1], cand)
    return dp[n][2]`,
      steps: [
        {
          title: "dp[i] = best for prefix s[:i]",
          body:
            "Define `dp[i]` as the best answer using only the first `i` characters: a tuple `(count, -length, chosen)`. Storing the **negative** length makes Python's tuple comparison prefer shorter totals when counts tie - exactly the problem's tie-break.\n\n`dp[0]` is the empty prefix: 0 substrings, length 0.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted",
                6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted",
              },
            },
            { kind: "vars", items: [{ name: "dp[0]", value: "(0, 0, [])" }] },
          ],
        },
        {
          title: "r = 0: first, the skip",
          body:
            "For each `r` the first option is always to skip `s[r]`: `dp[r+1] = dp[r]`.\n\nSo `dp[1]` starts as `dp[0] = (0, 0, [])`, and any window ending at 0 may still improve it.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 0: "active" },
              pointers: [{ name: "r", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dp[0]", value: "(0, 0, [])" },
                { name: "dp[1]", value: "(0, 0, [])", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Try [0..0] = “a”",
          body:
            "The only window ending at 0 is [0..0]. It contains `a`, and `last[a] = 7` escapes it: compute `7 ≤ 0` → false. No update, `dp[1]` stays empty.\n\n`r = 1` is equally fruitless: [0..1] and [1..1] both miss occurrences of `a` or `d`, so `dp[2] = dp[1]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 0: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "last[a] ≤ r",
              left: "7",
              op: "≤",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "a escapes the window → invalid",
            },
          ],
        },
        {
          title: "r = 2: [2..2] = “e” → dp[3]",
          body:
            "First window that passes: `e` at [2..2]. Its candidate is `dp[2] + (1, -1) = (1, -1, ['e'])`, and `dp[2]` is still `(0, 0, [])`.\n\nCompare: 1 > 0 substrings, so `dp[3] = (1, -1, ['e'])`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "r", index: 2 }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "dp[2]", value: "(0, 0, [])" },
                { name: "candidate", value: "(1, −1, ['e'])" },
                { name: "dp[3]", value: "(1, −1, ['e'])", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r = 3: “f” stacks on top",
          body:
            "`f` at [3..3] is valid, and now `dp[3]` already holds one substring: candidate `(2, -2, ['e', 'f'])` beats the skip copy `(1, -1, ...)`.\n\nChains grow: each valid window appends itself to the best solution of the prefix before it.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "r", index: 3 }],
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "dp[3]", value: "(1, −1, ['e'])" },
                { name: "candidate", value: "(2, −2, ['e', 'f'])" },
                { name: "dp[4]", value: "(2, −2, ['e', 'f'])", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r = 7: [0..7] = “adefadda”",
          body:
            "The long window is valid, so its candidate is `dp[0] + (1, -8) = (1, -8, ['adefadda'])`. But `dp[8]` starts as `dp[7] = (2, -2, ['e', 'f'])`.\n\nCompare the counts: 1 < 2. The long window is rejected - one big block loses to two small ones.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "active", 1: "compare", 2: "compare", 3: "compare",
                4: "compare", 5: "compare", 6: "compare", 7: "active",
              },
              pointers: [{ name: "r", index: 7 }],
              window: { from: 0, to: 7 },
            },
            {
              kind: "calc",
              label: "candidate count < dp[r+1] count",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "too-small",
              verdictText: "fewer substrings → keep dp[7]",
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "(1, −8, ['adefadda'])", state: "muted" },
                { name: "kept", value: "(2, −2, ['e', 'f'])", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r = 10: “ccc” completes the best",
          body:
            "`dp[8] = (2, -2)` and [8..10] = `ccc` is valid → candidate `(3, -5, ['e', 'f', 'ccc'])`. The whole string [0..10] also ends here, but its candidate `(1, -11)` loses.\n\n`dp[11] = (3, -5, ...)`: 3 substrings with minimum total length 5.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "muted", 1: "muted", 2: "found", 3: "found",
                4: "muted", 5: "muted", 6: "muted", 7: "muted",
                8: "active", 9: "active", 10: "active",
              },
              pointers: [{ name: "r", index: 10 }],
              window: { from: 8, to: 10 },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "(3, −5, ['e', 'f', 'ccc'])", state: "found" },
                { name: "whole string", value: "(1, −11)", state: "muted" },
                { name: "dp[11]", value: "(3, −5, ['e', 'f', 'ccc'])", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return dp[n]",
          body:
            "Each `dp[i]` only looks left of `i`, so no window is counted twice and overlaps are impossible by construction. Every window is checked once per end position: O(n²) checks of O(26) each - a huge jump from exponential, but still quadratic.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["e", "f", "ccc"]',
              sub: "3 substrings · total length 5 · O(n²)",
            },
          ],
        },
      ],
    },
    {
      id: "greedy-closed-intervals",
      name: "Greedy on closed intervals",
      tagline: "Each letter owns one minimal closed block; sort the blocks by right end and take every block that starts after the last taken one.",
      time: "O(26 · n) → O(n)",
      space: "O(1)",
      pseudocode: [
        "first, last = first and last index of each letter",
        "intervals = []",
        "for c in letters, ordered by first occurrence:",
        "    l, r = first[c], last[c]",
        "    repeat until (l, r) stops growing:",
        "        l = min first index of the letters in s[l..r]",
        "        r = max last index of the letters in s[l..r]",
        "    if l == first[c]:",
        "        intervals.append((r, l))",
        "intervals.sort()                # by right end",
        "result, end = [], -1",
        "for (r, l) in intervals:",
        "    if l > end:                 # starts after the last block",
        "        result.append(s[l..r]); end = r",
        "return result",
      ],
      code: `def max_substrings(s):
    first = {c: s.find(c) for c in set(s)}
    last = {c: s.rfind(c) for c in set(s)}
    intervals = []
    for c in sorted(first, key=first.get):
        l, r = first[c], last[c]
        while True:
            prev = (l, r)
            l = min(first[x] for x in s[l:r + 1])
            r = max(last[x] for x in s[l:r + 1])
            if (l, r) == prev:
                break
        if l == first[c]:
            intervals.append((r, l))
    intervals.sort()
    result, end = [], -1
    for r, l in intervals:
        if l > end:
            result.append(s[l:r + 1])
            end = r
    return result`,
      steps: [
        {
          title: "Spans, again",
          body:
            "Same first/last spans as before - they are the seed of every block. A block for letter `c` starts as `[first[c], last[c]]` and then grows until it is **closed**: no letter inside it may have an occurrence outside it.\n\nLetters are processed in order of first occurrence so the trace is deterministic: a, d, e, f, c.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
            },
            {
              kind: "hash",
              label: "span",
              entries: [
                { key: "a", value: "0 → 7" },
                { key: "d", value: "1 → 6" },
                { key: "e", value: "2 → 2" },
                { key: "f", value: "3 → 3" },
                { key: "c", value: "8 → 10" },
              ],
            },
          ],
        },
        {
          title: "“a”: round stays on [0..7]",
          body:
            "Start `l, r = 0, 7`. Scan what is inside: `a, d, e, f`. The earliest first among them is 0 (`a`) and the latest last is 7 (`a`), so the round changes nothing.\n\nBecause `(l, r) == prev`, the loop will break on the next check.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "active", 1: "compare", 2: "compare", 3: "compare",
                4: "compare", 5: "compare", 6: "compare", 7: "active",
              },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 7, tone: "mint" },
              ],
              window: { from: 0, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "min first inside", value: "0 (a)" },
                { name: "max last inside", value: "7 (a)" },
                { name: "new (l, r)", value: "(0, 7) - unchanged", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "“a” kept: (7, 0)",
          body:
            "The block is closed and starts exactly at `first[a] = 0`, so it is a real candidate: store `(right end, left end) = (7, 0)`.\n\nWhy store it reversed? Sorting tuples then orders blocks by right end - exactly what the greedy selection needs.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "span",
              entries: [{ key: "a", value: "0 → 7", state: "found" }],
            },
            { kind: "array", label: "intervals", values: ["(7, 0)  =  s[0..7]"], states: { 0: "found" } },
          ],
        },
        {
          title: "“d” expands to [0..7] and dies",
          body:
            "Start `l, r = 1, 6`. Inside sits `a` at 4, whose span is 0..7 - so `l` jumps to 0 and `r` to 7, then the block stabilizes at [0..7].\n\nBut `l = 0` while `first[d] = 1`: this block is just a's block seen from the inside, so it is discarded. Keeping only blocks with `l == first[c]` removes these duplicates.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 0: "active", 1: "active", 4: "compare", 5: "compare", 6: "active", 7: "active" },
              pointers: [{ name: "l", index: 0 }, { name: "r", index: 7, tone: "mint" }],
              window: { from: 0, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "started at", value: "first[d] = 1" },
                { name: "ended at", value: "l = 0", state: "muted" },
                { name: "verdict", value: "duplicate → drop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "“e” and “f”: already closed",
          body:
            "Single occurrences need no expansion: [2..2] for `e` and [3..3] for `f` are closed immediately, and each starts at its own first occurrence. Both are kept.\n\nSo far the candidate list is `(7, 0)`, `(2, 2)`, `(3, 3)` - in the order the letters were processed.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "array",
              label: "intervals",
              values: ["(7, 0)", "(2, 2)", "(3, 3)"],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "“c”: [8..10] is closed",
          body:
            "`l, r = 8, 10`; only c's are inside, so the round leaves both edges alone. It starts at `first[c] = 8`, and the block is kept as `(10, 8)`.\n\nThat is the last letter - 4 candidates in total.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: { 8: "active", 9: "active", 10: "active" },
              pointers: [{ name: "l", index: 8 }, { name: "r", index: 10, tone: "mint" }],
              window: { from: 8, to: 10 },
            },
            {
              kind: "array",
              label: "intervals",
              values: ["(7, 0)", "(2, 2)", "(3, 3)", "(10, 8)"],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "Sort by right end",
          body:
            "`intervals.sort()` orders the pairs by right end (ties by left end): `(2, 2)`, `(3, 3)`, `(7, 0)`, `(10, 8)`.\n\nThis is the classic activity-selection order: the block that finishes earliest leaves the most room for the rest.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "intervals (r, l)",
              values: ["(2, 2)  e", "(3, 3)  f", "(7, 0)  a", "(10, 8)  c"],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "end", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Take “e”: end = 2",
          body:
            "First block `(2, 2)`: its left end 2 is greater than `end = -1`, so it starts after everything chosen so far - take it.\n\n`end` becomes 2, the right edge of the taken block.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "intervals (r, l)",
              values: ["(2, 2)  e", "(3, 3)  f", "(7, 0)  a", "(10, 8)  c"],
              states: { 0: "found" },
              pointers: [{ name: "r", index: 0 }],
            },
            {
              kind: "calc",
              label: "l > end",
              left: "2",
              op: ">",
              right: "−1",
              result: "True",
              verdict: "match",
              verdictText: "no overlap → take",
            },
            { kind: "vars", items: [{ name: "result", value: "['e']", state: "found" }, { name: "end", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Take “f”: end = 3",
          body:
            "Next `(3, 3)`: `3 > 2` - it starts right after `e`. Take it and move `end` to 3.\n\nTwo substrings, total length 2.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "intervals (r, l)",
              values: ["(2, 2)  e", "(3, 3)  f", "(7, 0)  a", "(10, 8)  c"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "r", index: 1 }],
            },
            {
              kind: "calc",
              label: "l > end",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "no overlap → take",
            },
            { kind: "vars", items: [{ name: "result", value: "['e', 'f']", state: "found" }, { name: "end", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Skip “a”: 0 ≤ 3",
          body:
            "Block `(7, 0)` starts at 0, but `e` and `f` already occupy 2..3 - taking `a` would overlap them. Compute `0 > 3`: false, so skip.\n\nThis is the whole greedy argument: an earlier finish never hurts, and a block that starts inside the taken region can only replace, never add.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "intervals (r, l)",
              values: ["(2, 2)  e", "(3, 3)  f", "(7, 0)  a", "(10, 8)  c"],
              states: { 0: "visited", 1: "visited", 2: "out" },
              pointers: [{ name: "r", index: 2 }],
            },
            {
              kind: "calc",
              label: "l > end",
              left: "0",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "overlaps → skip",
            },
          ],
        },
        {
          title: "Take “c”: end = 10",
          body:
            "Last block `(10, 8)`: `8 > 3` - far to the right of everything taken. Take it and set `end = 10`.\n\nAll four blocks were visited once; three of them were taken.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "intervals (r, l)",
              values: ["(2, 2)  e", "(3, 3)  f", "(7, 0)  a", "(10, 8)  c"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "found" },
              pointers: [{ name: "r", index: 3 }],
            },
            {
              kind: "calc",
              label: "l > end",
              left: "8",
              op: ">",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "no overlap → take",
            },
            { kind: "vars", items: [{ name: "result", value: "['e', 'f', 'ccc']", state: "found" }, { name: "end", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Return the blocks",
          body:
            "There are at most 26 blocks (one per letter), each closure settles after at most 26 left and 26 right expansions - so the whole scan is O(26 · n) = O(n), with O(1) extra space.\n\nGreedy by earliest right end is the standard proof that the count is maximal, and always preferring the earlier, tighter block also keeps the total length minimal.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "e", "f", "a", "d", "d", "a", "c", "c", "c"],
              states: {
                0: "muted", 1: "muted", 2: "found", 3: "found",
                4: "muted", 5: "muted", 6: "muted", 7: "muted",
                8: "found", 9: "found", 10: "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: '["e", "f", "ccc"]',
              sub: "3 substrings · total length 5 · O(n)",
            },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const minimumWindowSubsequence: Lesson = {
  question: 727,
  statement:
    "Given strings `s` and `t`, return the minimum window substring of `s` such that every character of `t` appears in the window in the same order - that is, `t` is a subsequence of the window. If no such window exists, return `\"\"`.",
  example: {
    input: 's = "abcdebdde", t = "bde"',
    output: '"bcde"',
    explanation:
      '"bcde" (indices 1-4) contains b, d, e in order. "bdde" (indices 5-8) is just as short but starts later.',
  },
  tags: ["String", "Dynamic Programming", "Two Pointers", "Sliding Window"],
  approaches: [
    {
      id: "every-start",
      name: "Every start, greedy scan",
      tagline: "For each position that can start a match, scan right until t is consumed. Keep the shortest.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = \"\"",
        "for i in range(n):",
        "    if s[i] != t[0]: continue",
        "    j, k = i, 0",
        "    while j < n and k < m:",
        "        if s[j] == t[k]: k += 1",
        "        j += 1",
        "    if k == m:",
        "        window = s[i:j]",
        "        if best == \"\" or len(window) < len(best): best = window",
        "return best",
      ],
      code: `def min_window(s, t):
    best = ""
    for i in range(len(s)):
        if s[i] != t[0]:
            continue
        j, k = i, 0
        while j < len(s) and k < len(t):
            if s[j] == t[k]:
                k += 1
            j += 1
        if k == len(t):
            window = s[i:j]
            if best == "" or len(window) < len(best):
                best = window
    return best`,
      steps: [
        {
          title: "Every start, one greedy scan",
          body:
            "A window has to start somewhere. For each index `i` that could start a match, scan right and consume `t` character by character - where the scan finishes is the window end.\n\n`best` keeps the shortest window seen so far, starting empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"] },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: "i = 0 · 'a' ≠ 'b' → skip",
          body:
            "Compare the two characters the pointers sit on: `s[0] = 'a'` against `t[0] = 'b'`. They differ, so no match can start here - `continue` jumps to the next `i`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"], states: { 0: "compare" } },
            { kind: "calc", left: "'a'", op: "=", right: "'b'", result: "False", verdictText: "no match starts at 0" },
          ],
        },
        {
          title: "i = 1 · 'b' matches t[0]",
          body:
            "`s[1] = 'b'` equals `t[0]`, so a match can start here. Set `j = i = 1` to scan forward and `k = 0` to track how much of `t` is consumed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"], states: { 0: "active" } },
            { kind: "calc", left: "'b'", op: "=", right: "'b'", result: "True", verdict: "match", verdictText: "start scanning at j = 1" },
          ],
        },
        {
          title: "Scan right until t is consumed",
          body:
            "`j` walks over `s`: the `c` at 2 is ignored (`c ≠ d`), the `d` at 3 completes `t[1]`, and the `e` at 4 completes `t[2]`. `k` reaches 3 = m, so the scan stops with `j = 5`.\n\nThe window is `s[1:5]` = `\"bcde\"`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 0: "out", 1: "visited", 2: "muted", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "end", index: 4, tone: "mint" }],
              window: { from: 1, to: 4 },
            },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "k", value: "3 = m", state: "found" }, { name: "j", value: "5" }] },
          ],
        },
        {
          title: "Length 5 − 1 = 4 → record",
          body:
            "`j` sits one past the last matched character, so the window length is `j - i = 5 - 1 = 4`. `best` is empty, so this window is stored immediately.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "j − i", op: "=", right: "5 − 1", result: "4", verdict: "match", verdictText: "first window → best = bcde" },
            { kind: "vars", items: [{ name: "best", value: "bcde", state: "found" }, { name: "best length", value: "4" }] },
          ],
        },
        {
          title: "i = 5 · the next 'b'",
          body:
            "The next start that matches is the `b` at 5. Scanning forward: `d` at 6, skip the `d` at 7 (`t[2]` is `e`), `e` at 8 - so `k = 3` again, this time with `j = 9`.\n\nThe second window is `s[5:9]` = `\"bdde\"`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "visited", 6: "found", 7: "muted", 8: "found" },
              pointers: [{ name: "i", index: 5 }, { name: "end", index: 8, tone: "mint" }],
              window: { from: 5, to: 8 },
            },
            { kind: "vars", items: [{ name: "best", value: "bcde" }, { name: "candidate", value: "bdde" }] },
          ],
        },
        {
          title: "4 < 4 is False → keep",
          body:
            "Compute the new length: `9 - 5 = 4`. Compare with the best: `4 < 4` is False - a tie does not replace the earlier window.\n\n`best` stays `\"bcde\"`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "9 − 5", op: "=", right: "length", result: "4" },
            { kind: "calc", left: "4", op: "<", right: "4", result: "False", verdictText: "tie → keep bcde" },
            { kind: "vars", items: [{ name: "best", value: "bcde", state: "found" }] },
          ],
        },
        {
          title: 'Return "bcde"',
          body:
            "No `b` remains after index 5, so the loop ends. The shortest window that contains `bde` in order is `\"bcde\"`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: '"bcde"', sub: "indices 1-4 · O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-shrink",
      name: "Two pointers (match, then shrink)",
      tagline: "Scan forward until t is matched, then walk back to the tightest start and resume right after it.",
      time: "O(n · m) worst case",
      space: "O(1)",
      pseudocode: [
        "best_start, best_len = -1, ∞",
        "i = j = 0",
        "while i < n:",
        "    if s[i] == t[j]:",
        "        j += 1",
        "        if j == m:",
        "            end = i",
        "            j -= 1",
        "            while j >= 0:",
        "                if s[i] == t[j]: j -= 1",
        "                i -= 1",
        "            i += 1",
        "            if end - i + 1 < best_len: best_start, best_len = i, end - i + 1",
        "            j = 0",
        "    i += 1",
        "return s[best_start:best_start + best_len]",
      ],
      code: `def min_window(s, t):
    n, m = len(s), len(t)
    best_start, best_len = -1, float("inf")
    i = j = 0
    while i < n:
        if s[i] == t[j]:
            j += 1
            if j == m:
                end, j = i, m - 1
                while j >= 0:
                    if s[i] == t[j]:
                        j -= 1
                    i -= 1
                i += 1
                if end - i + 1 < best_len:
                    best_start, best_len = i, end - i + 1
                j = 0
        i += 1
    return s[best_start:best_start + best_len] if best_start >= 0 else ""`,
      steps: [
        {
          title: "Match forward, then tighten backward",
          body:
            "Instead of restarting the scan for every start, run `i` forward until `t` is fully matched, then walk `i` **backwards** to the tightest start that still matches. That window is one candidate; resume from the next index.\n\n`best_len` starts at infinity.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"] },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"] },
            { kind: "vars", items: [{ name: "best_start", value: "-1" }, { name: "best_len", value: "∞" }] },
          ],
        },
        {
          title: "i = 1 · 'b' matches t[0] → j = 1",
          body:
            "`s[1] = 'b'` equals `t[0]`, so `j` advances to 1: the next character wanted is `t[1] = 'd'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"], states: { 0: "found" }, pointers: [{ name: "j", index: 1, tone: "mint" }] },
            { kind: "calc", left: "'b'", op: "=", right: "'b'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 3 · 'd' matches t[1] → j = 2",
          body:
            "The `c` at 2 is skipped (`c ≠ d`). At 3, `s[3] = 'd' = t[1]`, so `j` becomes 2 - only `e` is missing now.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 0: "muted", 1: "visited", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"], states: { 0: "found", 1: "found" }, pointers: [{ name: "j", index: 2, tone: "mint" }] },
            { kind: "calc", left: "'d'", op: "=", right: "'d'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 4 · 'e' completes t → end = 4",
          body:
            "`s[4] = 'e' = t[2]`, so `j` reaches `m = 3`. A full match ends here: remember `end = 4`, step `j` back to 2, and get ready to shrink.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 1: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 1, to: 4 },
            },
            { kind: "array", label: "t", chars: true, values: ["b", "d", "e"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "end", value: "4", state: "found" }, { name: "j", value: "2" }] },
          ],
        },
        {
          title: "Walk i back: e, d, b",
          body:
            "From `end = 4` compare backwards: `s[4] = 'e'` matches `t[2]` → j = 1; `s[3] = 'd'` matches `t[1]` → j = 0; `s[2] = 'c'` does not match `t[0] = 'b'`; `s[1] = 'b'` matches → j = −1 and the walk stops.\n\n`i` ended one cell before the start, so `i += 1` puts it at 1 - the tightest start.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 1: "found", 2: "muted", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 4 },
              caption: "backward checks: e ✓, d ✓, c ✗, b ✓",
            },
            { kind: "vars", items: [{ name: "j", value: "−1", state: "found" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "Length 4 − 1 + 1 = 4 < ∞ → record",
          body:
            "Compute the window length: `end - i + 1 = 4 - 1 + 1 = 4`. It is smaller than infinity, so `best_start = 1` and `best_len = 4`.\n\nThen `j` resets to 0 and the forward scan resumes at `i = 2`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "length", op: "=", right: "4 − 1 + 1", result: "4", verdict: "match", verdictText: "4 < ∞ → record" },
            { kind: "vars", items: [{ name: "best_start", value: "1", state: "found" }, { name: "best_len", value: "4" }] },
          ],
        },
        {
          title: "The next match ends at 8",
          body:
            "From `i = 2` nothing matches `b` until index 5. Then `d` at 6 and `e` at 8 complete `t` again: `end = 8`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "visited", 6: "visited", 8: "active" },
              pointers: [{ name: "i", index: 8 }],
              window: { from: 5, to: 8 },
            },
            { kind: "vars", items: [{ name: "end", value: "8", state: "found" }, { name: "best", value: "bcde" }] },
          ],
        },
        {
          title: "Shrink to 5 · 4 < 4 is False",
          body:
            "Walking back from 8: `e` at 8, `d` at 7, the `d` at 6 does not match `t[0] = 'b'`, `b` at 5 → start 5. Length `8 - 5 + 1 = 4`.\n\n`4 < 4` is False, so the earlier window is kept - ties go to the leftmost start.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "8 − 5", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "4", op: "<", right: "4", result: "False", verdictText: "tie → keep bcde" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "b", "d", "d", "e"],
              states: { 5: "found", 6: "visited", 7: "visited", 8: "visited" },
              window: { from: 5, to: 8 },
            },
          ],
        },
        {
          title: 'Return "bcde"',
          body:
            "The scan ends with `best_start = 1, best_len = 4`. The forward scan touches every character once, and the backward walk only re-reads the window it just matched.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: '"bcde"', sub: "indices 1-4 · O(n · m) worst case · O(1) space" }],
        },
      ],
    },
    {
      id: "dp-match-ends",
      name: "DP over match endpoints",
      tagline: "dp[j] stores the latest start of a match of t[:j+1] - every window ending at i is then O(1) to measure.",
      time: "O(n · m)",
      space: "O(m)",
      pseudocode: [
        "dp = [-1] * m                # latest start of a match of t[:j+1]",
        "best_start, best_len = -1, ∞",
        "for i in range(n):",
        "    for j from m-1 down to 0:",
        "        if s[i] == t[j]:",
        "            dp[j] = i if j == 0 else dp[j-1]",
        "    if s[i] == t[m-1] and dp[m-1] >= 0:",
        "        length = i - dp[m-1] + 1",
        "        if length < best_len: best_start, best_len = dp[m-1], length",
        "return s[best_start:best_start + best_len]",
      ],
      code: `def min_window(s, t):
    n, m = len(s), len(t)
    dp = [-1] * m
    best_start, best_len = -1, float("inf")
    for i in range(n):
        for j in range(m - 1, -1, -1):
            if s[i] == t[j]:
                dp[j] = i if j == 0 else dp[j - 1]
        if s[i] == t[m - 1] and dp[m - 1] >= 0:
            length = i - dp[m - 1] + 1
            if length < best_len:
                best_start, best_len = dp[m - 1], length
    return s[best_start:best_start + best_len] if best_start >= 0 else ""`,
      steps: [
        {
          title: "A table of match starts",
          body:
            "`dp[j]` answers: what is the **latest** start index of a match of `t[:j+1]` inside `s[:i+1]`? A later start means a shorter window for the same end, so latest is always best.\n\nThe table below has one row per position `i` and one column per prefix of `t`. It is filled top to bottom.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "·", "·", "·"],
                ["1:b", "·", "·", "·"],
                ["2:c", "·", "·", "·"],
                ["3:d", "·", "·", "·"],
                ["4:e", "·", "·", "·"],
                ["5:b", "·", "·", "·"],
                ["6:d", "·", "·", "·"],
                ["7:d", "·", "·", "·"],
                ["8:e", "·", "·", "·"],
              ],
              caption: "dp[i][j] = latest start of a match of t[:j+1] using s[:i+1]",
            },
            { kind: "vars", items: [{ name: "best_len", value: "∞" }] },
          ],
        },
        {
          title: "i = 1 · 'b' = t[0] → dp[0] = 1",
          body:
            "Row `i = 1` compares `'b'` with the columns right to left: `b ≠ e`, `b ≠ d`, and finally `b = b`. For `j = 0` the start is simply `i`, so `dp[0] = 1`.\n\nNothing is checked for a window yet - `s[1]` is not `t[2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "-1", "-1", "-1"],
                ["1:b", "1", "-1", "-1"],
                ["2:c", "·", "·", "·"],
                ["3:d", "·", "·", "·"],
                ["4:e", "·", "·", "·"],
                ["5:b", "·", "·", "·"],
                ["6:d", "·", "·", "·"],
                ["7:d", "·", "·", "·"],
                ["8:e", "·", "·", "·"],
              ],
              states: { "2,1": "active" },
              caption: "row 2 is i = 1 · column 1 is j = 0",
            },
          ],
        },
        {
          title: "i = 3 · dp[1] copies dp[0]",
          body:
            "At `i = 3` the character is `'d'`: `d ≠ e`, but `d = t[1]`, so `dp[1] = dp[0]` from the row above = 1. That is the start of a match of `\"bd\"` ending at 3.\n\n`j` runs **right to left** so `dp[j-1]` still holds the previous row - one character can never be used twice.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why right to left",
            text: "If j ran left to right, dp[0] would already be overwritten with i and 'bd' could match with a single character.",
          },
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "-1", "-1", "-1"],
                ["1:b", "1", "-1", "-1"],
                ["2:c", "1", "-1", "-1"],
                ["3:d", "1", "1", "-1"],
                ["4:e", "·", "·", "·"],
                ["5:b", "·", "·", "·"],
                ["6:d", "·", "·", "·"],
                ["7:d", "·", "·", "·"],
                ["8:e", "·", "·", "·"],
              ],
              states: { "4,2": "active", "3,1": "compare" },
            },
            { kind: "calc", label: "dp[1]", left: "dp[0]", op: "=", right: "1", result: "1", verdictText: "start of \"bd\"" },
          ],
        },
        {
          title: "i = 4 · dp[2] copies dp[1]",
          body:
            "`s[4] = 'e' = t[2]`, so `dp[2] = dp[1]` from the row above = 1. The full pattern `\"bde\"` now has a match, and 1 is its start.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "-1", "-1", "-1"],
                ["1:b", "1", "-1", "-1"],
                ["2:c", "1", "-1", "-1"],
                ["3:d", "1", "1", "-1"],
                ["4:e", "1", "1", "1"],
                ["5:b", "·", "·", "·"],
                ["6:d", "·", "·", "·"],
                ["7:d", "·", "·", "·"],
                ["8:e", "·", "·", "·"],
              ],
              states: { "5,3": "active", "4,2": "compare" },
            },
            { kind: "calc", label: "dp[2]", left: "dp[1]", op: "=", right: "1", result: "1", verdictText: "start of \"bde\"" },
          ],
        },
        {
          title: "Measure the window: 4 − 1 + 1 = 4",
          body:
            "Because `s[4] == t[2]` and `dp[2] = 1`, a complete window ends at 4. Its length is `i - dp[2] + 1 = 4 - 1 + 1 = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "-1", "-1", "-1"],
                ["1:b", "1", "-1", "-1"],
                ["2:c", "1", "-1", "-1"],
                ["3:d", "1", "1", "-1"],
                ["4:e", "1", "1", "1"],
                ["5:b", "·", "·", "·"],
                ["6:d", "·", "·", "·"],
                ["7:d", "·", "·", "·"],
                ["8:e", "·", "·", "·"],
              ],
              states: { "5,3": "found" },
            },
            { kind: "calc", label: "length", left: "4 − 1", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "4 < ∞ → best = bcde",
          body:
            "The first length beats infinity, so `best_start = 1` and `best_len = 4`. Any other complete window must now be strictly shorter to win.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "4", op: "<", right: "∞", result: "True", verdict: "match", verdictText: "record bcde" },
            { kind: "vars", items: [{ name: "best_start", value: "1", state: "found" }, { name: "best_len", value: "4" }] },
          ],
        },
        {
          title: "i = 5 · dp[0] = 5 overwrites 1",
          body:
            "`s[5] = 'b'` matches `t[0]` again, so `dp[0]` becomes 5. Is overwriting 1 safe? Yes: a later start for the same prefix can only make future windows shorter.\n\nThis is the key invariant of the DP - each cell keeps the best (latest) start.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "-1", "-1", "-1"],
                ["1:b", "1", "-1", "-1"],
                ["2:c", "1", "-1", "-1"],
                ["3:d", "1", "1", "-1"],
                ["4:e", "1", "1", "1"],
                ["5:b", "5", "1", "1"],
                ["6:d", "·", "·", "·"],
                ["7:d", "·", "·", "·"],
                ["8:e", "·", "·", "·"],
              ],
              states: { "6,1": "active", "2,1": "muted" },
            },
            { kind: "calc", left: "dp[0]", op: "←", right: "i", result: "5", verdictText: "latest start wins" },
          ],
        },
        {
          title: "i = 6 · dp[1] copies the new 5",
          body:
            "`s[6] = 'd' = t[1]`, so `dp[1] = dp[0]` from the row above - and `dp[0]` is now 5, not 1. A match of `\"bd\"` ending at 6 starts at 5.\n\nThis is exactly why the update order matters.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "-1", "-1", "-1"],
                ["1:b", "1", "-1", "-1"],
                ["2:c", "1", "-1", "-1"],
                ["3:d", "1", "1", "-1"],
                ["4:e", "1", "1", "1"],
                ["5:b", "5", "1", "1"],
                ["6:d", "5", "5", "1"],
                ["7:d", "·", "·", "·"],
                ["8:e", "·", "·", "·"],
              ],
              states: { "7,2": "active", "6,1": "compare" },
            },
            { kind: "calc", label: "dp[1]", left: "dp[0]", op: "=", right: "5", result: "5", verdictText: "start of \"bd\" ending at 6" },
          ],
        },
        {
          title: "i = 8 · length 4, not shorter",
          body:
            "At `i = 8`, `s[8] = 'e' = t[2]` and `dp[2] = 5`. Compute `length = 8 - 5 + 1 = 4`, then `4 < 4` is False - the tie keeps the leftmost window.\n\n`dp[m-1]` is the only thing that ever produces a candidate, so the answer is `\"bcde\"`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ t", "b", "d", "e"],
                ["0:a", "-1", "-1", "-1"],
                ["1:b", "1", "-1", "-1"],
                ["2:c", "1", "-1", "-1"],
                ["3:d", "1", "1", "-1"],
                ["4:e", "1", "1", "1"],
                ["5:b", "5", "1", "1"],
                ["6:d", "5", "5", "1"],
                ["7:d", "5", "5", "1"],
                ["8:e", "5", "5", "5"],
              ],
              states: { "9,3": "active", "8,2": "compare" },
            },
            { kind: "calc", label: "length", left: "8 − 5", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "4", op: "<", right: "4", result: "False", verdictText: "tie → keep bcde" },
          ],
        },
        {
          title: 'Return "bcde"',
          body:
            "All rows are processed. Every cell was computed once, in O(n · m) total work with only one row of state - the answer is the shortest window recorded.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: '"bcde"', sub: "indices 1-4 · O(n · m) time · O(m) space" }],
        },
      ],
    },
  ],
};

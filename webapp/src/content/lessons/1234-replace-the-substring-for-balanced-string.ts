import type { Lesson } from "../../lib/types";

export const replaceTheSubstringForBalancedString: Lesson = {
  question: 1234,
  statement:
    "You are given a string `s` of length `n` where `n % 4 == 0`, containing only `'Q'`, `'W'`, `'E'` and `'R'`. Return the minimum length of a substring you may replace (with any string of the same length) so that each of the four letters appears exactly `n / 4` times.",
  example: {
    input: 's = "QQWE"',
    output: "1",
    explanation: 'Replace one "Q" with "R": counts become Q=1, W=1, E=1, R=1. For "QWER" the answer is already 0.',
  },
  tags: ["String", "Sliding Window", "Counting"],
  approaches: [
    {
      id: "every-substring",
      name: "Try every substring",
      tagline: "Remove each candidate window and check whether the rest can be repaired.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "target = n // 4",
        "total = counts of s",
        "if every total[ch] == target: return 0",
        "best = n",
        "for left in 0..n-1:",
        "    count = copy of total",
        "    for right in left..n-1:",
        "        count[s[right]] -= 1    # right joins the replaced window",
        "        if every count[ch] <= target:",
        "            best = min(best, right - left + 1)",
        "return best",
      ],
      code: `def balanced_string(s):
    n = len(s)
    target = n // 4
    total = {ch: s.count(ch) for ch in "QWER"}
    if all(total[ch] == target for ch in "QWER"):
        return 0
    best = n
    for left in range(n):
        count = dict(total)
        for right in range(left, n):
            count[s[right]] -= 1
            if all(count[ch] <= target for ch in "QWER"):
                best = min(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Four letters, target 1 each",
          body:
            "The string has length 4, so a balanced string needs `target = 4 // 4 = 1` of each letter. Whatever we replace, the characters outside the chosen window stay where they are.\n\nThat means the window has to absorb every letter that appears **more** than `target` times.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["Q", "Q", "W", "E"] },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "target", value: "1" }] },
          ],
        },
        {
          title: "Count first: Q2 W1 E1 R0",
          body:
            "Before touching anything, count the letters: `Q` appears twice, `W` once, `E` once, and `R` never.\n\n`Q = 2` is one over target (an excess), `R = 0` is one under (a deficit). The window must contain at least the excess of each letter - the replacement fills the deficits.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "Q", value: "2", state: "active" },
                { key: "W", value: "1", state: "found" },
                { key: "E", value: "1", state: "found" },
                { key: "R", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "1" }] },
          ],
        },
        {
          title: "Already balanced? Not yet",
          body:
            "Compare each count with `target = 1`: `Q` is 2 ≠ 1 and `R` is 0 ≠ 1, so the early `return 0` is skipped.\n\nWith `s = 'QWER'` every count would equal 1 and the answer would be 0 right here.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts vs target",
              entries: [
                { key: "Q", value: "2 ≠ 1", state: "active" },
                { key: "W", value: "1 = 1", state: "found" },
                { key: "E", value: "1 = 1", state: "found" },
                { key: "R", value: "0 ≠ 1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "all == target", value: "no", state: "active" }] },
          ],
        },
        {
          title: "Window [0..0]: 2 − 1 = 1",
          body:
            "Try the smallest window at `left = 0`: copy the totals and let `right = 0` join the window, so `count['Q']` drops by one: `2 - 1 = 1`.\n\nThe characters outside are now `Q W E` plus whatever we put into the window.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "count outside [0..0]",
              entries: [
                { key: "Q", value: "1", state: "active" },
                { key: "W", value: "1" },
                { key: "E", value: "1" },
                { key: "R", value: "0" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "All counts fit → best = 1",
          body:
            "Check: `Q=1`, `W=1`, `E=1` and `R=0` are all ≤ 1 - the remaining string can be topped up to one of each letter. Record the length: `best = min(4, 1) = 1`.\n\nLonger windows containing this one also work, but none of them can be shorter.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "every count ≤ 1",
              entries: [
                { key: "Q", value: "1", state: "found" },
                { key: "W", value: "1", state: "found" },
                { key: "E", value: "1", state: "found" },
                { key: "R", value: "0", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }, { name: "length", value: "1" }] },
          ],
        },
        {
          title: "right = 1: valid, but length 2",
          body:
            "Extend the window to `[0..1]`: the second `Q` also leaves the outside count, `1 - 1 = 0`. Every count is still ≤ 1, so this window is valid too.\n\nBut `min(1, 2) = 1` - `best` does not change. Every other start repeats the same scan and cannot beat 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count outside [0..1]",
              entries: [
                { key: "Q", value: "0", state: "found" },
                { key: "W", value: "1" },
                { key: "E", value: "1" },
                { key: "R", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "length", value: "2" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "The loops finish with `best = 1`: replace a single `Q` with `R`. The answer is 1.\n\nEvery `left` rescans the tail, so in the worst case O(n²) windows are checked.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: 'replace one "Q" with "R"' },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Track counts outside one window and shrink it while it is still valid.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "target = n // 4",
        "count = counts of s        # characters outside the window",
        "best, left = n, 0",
        "for right in 0..n-1:",
        "    count[s[right]] -= 1    # grow the window",
        "    while every count[ch] <= target:",
        "        best = min(best, right - left + 1)",
        "        count[s[left]] += 1    # shrink from the left",
        "        left += 1",
        "return best",
      ],
      code: `def balanced_string(s):
    n = len(s)
    target = n // 4
    count = {ch: s.count(ch) for ch in "QWER"}
    best, left = n, 0
    for right in range(n):
        count[s[right]] -= 1
        while left < n and all(count[ch] <= target for ch in "QWER"):
            best = min(best, right - left + 1)
            count[s[left]] += 1
            left += 1
    return best`,
      steps: [
        {
          title: "Same counts, new meaning",
          body:
            "Keep `count` as the letters **outside** the window `[left..right]`. The window is the part we replace; the outside is the part we keep.\n\nA window is valid exactly when every outside count is ≤ `target = 1` - then the replacement can fill all deficits. Start with an empty window: `best = 4`, `left = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["Q", "Q", "W", "E"] },
            {
              kind: "hash",
              label: "count outside window",
              entries: [
                { key: "Q", value: "2", state: "active" },
                { key: "W", value: "1" },
                { key: "E", value: "1" },
                { key: "R", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "1" }, { name: "best", value: "4" }, { name: "left", value: "0" }] },
          ],
        },
        {
          title: "right = 0: Q enters",
          body:
            "Move `right` onto index 0: that `Q` leaves the outside and joins the window, so `count['Q']` goes from 2 to 1.\n\nCompute it first: `2 - 1 = 1`. Now all four outside counts are at most 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "count outside [0..0]",
              entries: [
                { key: "Q", value: "1", state: "active" },
                { key: "W", value: "1" },
                { key: "E", value: "1" },
                { key: "R", value: "0" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Valid → best = 1",
          body:
            "The while condition checks all counts: 1, 1, 1, 0 are each ≤ 1 → true. The window `[0..0]` works, so `best = min(4, 1) = 1`.\n\nBefore settling, the loop tries to shrink it - maybe an even shorter window is valid.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "every count ≤ 1",
              entries: [
                { key: "Q", value: "1", state: "found" },
                { key: "W", value: "1", state: "found" },
                { key: "E", value: "1", state: "found" },
                { key: "R", value: "0", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Shrink: 1 + 1 = 2 → stop",
          body:
            "Drop `s[left] = 'Q'` from the window: it returns to the outside count, `1 + 1 = 2`, and `left` becomes 1.\n\nRe-check: `Q = 2 > target 1` → invalid, so the while stops. `best` stays 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "out" },
              pointers: [{ name: "left", index: 1 }],
              caption: "window is empty again: left = 1, right = 0",
            },
            {
              kind: "hash",
              label: "count outside window",
              entries: [
                { key: "Q", value: "2", state: "active" },
                { key: "W", value: "1" },
                { key: "E", value: "1" },
                { key: "R", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-big", verdictText: "2 > target 1 → stop shrinking" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "right = 1 repeats, right = 2 adds W",
          body:
            "At `right = 1` everything repeats: `Q` drops to 1, `[1..1]` is valid, `best` stays 1, and dropping it restores `Q = 2` with `left = 2`.\n\nNow `right = 2` brings in `W`: `1 - 1 = 0`. The check fails on `Q = 2`, so no shrink happens.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 2, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "hash",
              label: "count outside [2..2]",
              entries: [
                { key: "Q", value: "2", state: "active" },
                { key: "W", value: "0", state: "found" },
                { key: "E", value: "1" },
                { key: "R", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "right = 3: E enters",
          body:
            "`right = 3` adds `E`: `1 - 1 = 0`. The check still fails on `Q = 2`, so the window `[2..3]` is never recorded.\n\n`right` has reached the end - the loop is done.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "count outside [2..3]",
              entries: [
                { key: "Q", value: "2", state: "active" },
                { key: "W", value: "0" },
                { key: "E", value: "0", state: "found" },
                { key: "R", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "`best` is still the 1 from the very first window. One character must be replaced.\n\nEach index enters and leaves the window at most once, so the scan is O(n) - the optimal approach.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Q", "Q", "W", "E"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: 'replace one "Q" with "R"' },
          ],
        },
      ],
    },
  ],
};

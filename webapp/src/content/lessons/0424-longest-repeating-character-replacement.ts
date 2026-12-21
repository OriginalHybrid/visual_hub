import type { Lesson } from "../../lib/types";

export const longestRepeatingCharacterReplacement: Lesson = {
  question: 424,
  statement:
    "You are given a string `s` and an integer `k`. You may replace at most `k` characters of `s` with any uppercase English letter. Return the length of the longest substring that can be made into a single repeated letter.",
  example: {
    input: 's = "ABAB", k = 2',
    output: "4",
    explanation: 'Replace both "A"s with "B" to get "BBBB", or both "B"s with "A" to get "AAAA".',
  },
  tags: ["Hash Table", "String", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every substring, count its letters, and keep the longest one that is fixable.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    count = [0] * 26",
        "    for j in i..n-1:",
        "        count[s[j]] += 1",
        "        length = j - i + 1",
        "        most = max(count)",
        "        if length - most <= k:",
        "            best = max(best, length)",
        "return best",
      ],
      code: `def character_replacement(s, k):
    best = 0
    for i in range(len(s)):
        count = [0] * 26
        for j in range(i, len(s)):
            count[ord(s[j]) - ord('A')] += 1
            length = j - i + 1
            most = max(count)
            if length - most <= k:
                best = max(best, length)
    return best`,
      steps: [
        {
          title: "Replace everything but the majority",
          body:
            "Inside any window, the cheapest plan is to keep its most frequent letter and replace every other character. So the cost of a window is `length − most`.\n\nThe brute force simply tries every start `i` and every end `j`, and remembers the longest window whose cost is at most `k`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              caption: "k = 2",
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "counts for the current window" },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: 'i = 0, j = 0: window "A"',
          body:
            "Start at `i = 0` and grow `j`. The window is just `\"A\"`: count A = 1, length 1, most = 1.\n\nCompute `1 − 1 = 0` replacements needed, which is ≤ 2, so the window is valid and `best` becomes 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "A", value: "1", state: "new" }] },
            {
              kind: "calc",
              label: "length − most",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "0 ≤ k = 2 → valid",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: 'j = 1: window "AB"',
          body:
            "Extend to `\"AB\"`: A 1, B 1, length 2, most 1. Compute `2 − 1 = 1` replacement, still ≤ 2.\n\n`best` grows to 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "length − most",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ k = 2 → valid",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: 'j = 2: window "ABA"',
          body:
            "Add another `A`: A 2, B 1, length 3, most 2. Compute `3 − 2 = 1` replacement.\n\nStill valid, so `best` becomes 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "2", state: "new" },
                { key: "B", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "length − most",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ k = 2 → valid",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'j = 3: window "ABAB"',
          body:
            "Last window from `i = 0`: A 2, B 2, length 4, most 2. Compute `4 − 2 = 2` replacements - exactly `k`.\n\nValid, so `best = 4`. That is the whole string, so nothing can beat it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "2" },
                { key: "B", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "length − most",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ k = 2 → valid",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Shorter starts cannot beat 4",
          body:
            "For `i = 1, 2, 3` the windows are shorter than 4, so none can improve `best`. Return 4.\n\nEvery one of the ~n²/2 windows recomputes `max(count)` - correct, but quadratic.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-shrink",
      name: "Sliding window (shrink while invalid)",
      tagline: "One window that stays valid: grow right, then move left until the cost fits k.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = [0] * 26",
        "left = best = 0",
        "for right in 0..n-1:",
        "    count[s[right]] += 1",
        "    while window length - max(count) > k:",
        "        count[s[left]] -= 1",
        "        left += 1",
        "    best = max(best, window length)",
        "return best",
      ],
      code: `def character_replacement(s, k):
    count = [0] * 26
    left = best = 0
    for right in range(len(s)):
        count[ord(s[right]) - ord('A')] += 1
        while (right - left + 1) - max(count) > k:
            count[ord(s[left]) - ord('A')] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Keep one window valid",
          body:
            "Instead of restarting for every `i`, keep a single window `[left..right]`. `right` always advances; `left` advances only while the window costs more than `k` replacements.\n\nThe window is therefore always valid, and its largest size is the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["A", "B", "A", "B"], caption: "k = 2" },
            { kind: "hash", label: "count", entries: [], emptyHint: "empty window" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "best", value: "0" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: 'right = 0: add "A"',
          body:
            "Add `s[0]` to the window: count A = 1. Length 1, max 1, so compute `1 − 1 = 0`.\n\n`0 > 2` is false - no shrinking. `best` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "A", value: "1", state: "new" }] },
            {
              kind: "calc",
              label: "length − max",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "0 > 2? no → keep window",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: 'right = 1: add "B"',
          body:
            "Window `\"AB\"`: A 1, B 1, length 2, max 1. Compute `2 − 1 = 1`.\n\n`1 > 2` is false, so nothing is removed and `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "length − max",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 > 2? no → keep window",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: 'right = 2: add "A"',
          body:
            "Window `\"ABA\"`: A 2, B 1, length 3, max 2. Compute `3 − 2 = 1`.\n\n`1 > 2` is false, so `best` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "2", state: "new" },
                { key: "B", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "length − max",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 > 2? no → keep window",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'right = 3: add "B"',
          body:
            "Window `\"ABAB\"`: A 2, B 2, length 4, max 2. Compute `4 − 2 = 2`.\n\n`2 > 2` is false - the window stays. `best` becomes 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "2" },
                { key: "B", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "length − max",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 > 2? no → keep window",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Shrink in action: 5 − 3 = 2 > 1",
          body:
            "Here is the while loop firing on a second example, `s = \"AABABBA\"`, `k = 1`, at `right = 4`. Start of the check: A 3, B 2, length 5, max 3 - `5 − 3 = 2 > 1`, so `left` moves.\n\nAfter removing `s[0]`: A 2, B 2, length 4 - `4 − 2 = 2 > 1` again, remove `s[1]`: A 1, B 2, length 3 - `3 − 2 = 1`, stop. The window shown is the final `\"BAB\"`; `best` stays 4 from an earlier window.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s (second example)",
              chars: true,
              values: ["A", "A", "B", "A", "B", "B", "A"],
              states: { 0: "out", 1: "out", 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 2, to: 4 },
              caption: "window after the two removals",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "check 1", left: "5", op: "−", right: "3", result: "2", verdict: "too-big", verdictText: "2 > 1 → remove A" },
            { kind: "calc", label: "check 2", left: "4", op: "−", right: "2", result: "2", verdict: "too-big", verdictText: "2 > 1 → remove A" },
            { kind: "calc", label: "check 3", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "1 ≤ 1 → stop" },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Back on `ABAB`: the window never needed to shrink and `best` reached 4. `left` and `right` each move forward at most n times in total, so the whole scan is O(n).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-max-count",
      name: "Sliding window (max count high-water mark)",
      tagline: "Never shrink the window - just remember the largest letter count ever seen.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = [0] * 26",
        "left = max_count = best = 0",
        "for right in 0..n-1:",
        "    count[s[right]] += 1",
        "    max_count = max(max_count, count[s[right]])",
        "    if window length - max_count > k:",
        "        count[s[left]] -= 1",
        "        left += 1",
        "    best = max(best, window length)",
        "return best",
      ],
      code: `def character_replacement(s, k):
    count = [0] * 26
    left = max_count = best = 0
    for right in range(len(s)):
        count[ord(s[right]) - ord('A')] += 1
        max_count = max(max_count, count[ord(s[right]) - ord('A')])
        if (right - left + 1) - max_count > k:
            count[ord(s[left]) - ord('A')] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "A max that never comes down",
          body:
            "The previous approach rescans all 26 counts on every check. The trick here: keep `max_count` as a **high-water mark** - update it only when a letter's count grows, never when it shrinks.\n\nWith an `if` instead of a `while`, the window never shrinks: `right` grows it by one, and a failing check moves `left` by one so the length stays the same. The final length is the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["A", "B", "A", "B"], caption: "k = 2" },
            { kind: "hash", label: "count", entries: [], emptyHint: "empty window" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "max_count", value: "0" },
                { name: "best", value: "0" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: 'right = 0: count A = 1',
          body:
            "Add `s[0] = A`: count A = 1. Update the high-water mark: `max_count = max(0, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "active" },
              pointers: [{ name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "A", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "max_count", value: "max(0, 1) = 1", state: "active" }] },
          ],
        },
        {
          title: "Check 1 − 1 = 0 ≤ 2",
          body:
            "Length 1 minus `max_count` 1 gives 0 replacements needed. `0 > 2` is false, so no shrink; `best = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "length − max_count", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "0 ≤ k = 2 → no shrink" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }, { name: "left", value: "0" }] },
          ],
        },
        {
          title: 'right = 1: count B = 1',
          body:
            "Add `B`: count B = 1. The high-water mark compares `max(1, 1) = 1` - unchanged.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "max_count", value: "max(1, 1) = 1", state: "active" }] },
          ],
        },
        {
          title: "Check 2 − 1 = 1 ≤ 2",
          body:
            "Length 2 minus 1 is 1 replacement, which fits `k = 2`. No shrink; `best = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "length − max_count", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "1 ≤ k = 2 → no shrink" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: 'right = 2: count A = 2',
          body:
            "Add another `A`: count A = 2. Now `max_count = max(1, 2) = 2` - the high-water mark rises.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "2", state: "new" },
                { key: "B", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "max_count", value: "max(1, 2) = 2", state: "active" }] },
          ],
        },
        {
          title: "Check 3 − 2 = 1 ≤ 2",
          body:
            "Length 3 minus 2 is 1, still within `k`. No shrink; `best = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "length − max_count", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "1 ≤ k = 2 → no shrink" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'right = 3: count B = 2',
          body:
            "Add the last `B`: count B = 2. `max_count = max(2, 2) = 2` stays put.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "right", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "A", value: "2" },
                { key: "B", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "max_count", value: "max(2, 2) = 2", state: "active" }] },
          ],
        },
        {
          title: "Check 4 − 2 = 2 ≤ 2",
          body:
            "Length 4 minus 2 is 2, exactly `k`. No shrink; `best = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "length − max_count", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "2 ≤ k = 2 → no shrink" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4 - why the stale max is safe",
          body:
            "`max_count` may overstate the current window after a removal, but that only ever makes the window *look* better than it is. Since the window never shrinks, its length never decreases, and it only grows when a genuinely larger `max_count` justifies it - so the final length is the longest feasible window.\n\nOne pass, O(1) extra space: 4.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why not just recompute max?",
            text: "Scanning all 26 counts on every check is still O(26·n) = O(n), but the high-water mark makes each step O(1) with no inner loop.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "A", "B"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

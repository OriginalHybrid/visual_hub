import type { Lesson } from "../../lib/types";

export const countSubstringsThatDifferByOneCharacter: Lesson = {
  question: 1638,
  statement:
    "Given two strings `s` and `t`, count the number of ways to choose a non-empty substring of `s` and a non-empty substring of `t` that have the same length and differ in exactly one character.",
  example: {
    input: 's = "aba", t = "baba"',
    output: "6",
    explanation:
      "Six pairs work, all of length 1: a/b at (0,0), a/b at (0,2), b/a at (1,1), b/a at (1,3), a/b at (2,0) and a/b at (2,2). No longer pair differs by exactly one character.",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every start pair and every length, comparing characters one by one.",
      time: "O(m·n·min(m,n))",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in range(len(s)):",
        "    for j in range(len(t)):",
        "        mismatches = 0",
        "        for k in range(min(len(s)-i, len(t)-j)):",
        "            if s[i+k] != t[j+k]:",
        "                mismatches += 1",
        "            if mismatches == 1:",
        "                total += 1",
        "            elif mismatches > 1:",
        "                break",
        "return total",
      ],
      code: `def count_substrings(s, t):
    m, n = len(s), len(t)
    total = 0
    for i in range(m):
        for j in range(n):
            mismatches = 0
            for k in range(min(m - i, n - j)):
                if s[i + k] != t[j + k]:
                    mismatches += 1
                if mismatches == 1:
                    total += 1
                elif mismatches > 1:
                    break
    return total`,
      steps: [
        {
          title: "Fix a start pair i = 0, j = 0",
          body:
            "Every candidate pair of substrings is chosen by three things: a start `i` in `s`, a start `j` in `t`, and a shared length. The two outer loops visit every start pair.\n\nFor each pair we reset `mismatches` to 0, then walk `k = 0, 1, 2, ...` while both strings still have characters.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "mismatches", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 0: a vs b",
          body:
            "The first characters of the two windows are `s[0] = 'a'` and `t[0] = 'b'`.\n\nWe only compare them here - nothing has been decided yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i+k]", value: "a" },
                { name: "t[j+k]", value: "b" },
                { name: "mismatches", value: "0" },
              ],
            },
          ],
        },
        {
          title: "They differ → mismatches = 1",
          body:
            "`a` is not `b`, so the mismatch counter goes from 0 to 1. This pair of windows is now one character away from being counted.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "mismatches", value: "0 → 1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Exactly one → total = 1",
          body:
            "`mismatches == 1`, so the length-1 pair `\"a\"` / `\"b\"` is a valid answer and `total` becomes 1.\n\nThe same check will fire again for every longer length that still has exactly one mismatch.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0 → 1" },
                { name: "mismatches", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 1: b vs a → second mismatch",
          body:
            "Extend both windows: `s[1] = 'b'` against `t[1] = 'a'`. They differ too, so `mismatches` becomes 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "j", index: 0 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "mismatches", value: "1 → 2" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Two mismatches → break",
          body:
            "Once a pair of windows has two mismatches, adding more characters can never bring it back to exactly one - so the inner loop stops.\n\nThe start pair `(0, 0)` is done, having contributed 1.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "mismatches", value: "2" },
              ],
            },
          ],
        },
        {
          title: "j = 1: everything matches",
          body:
            "Move to `j = 1`: `t`'s window now starts at index 1 and the overlap is three characters. Comparing `k = 0, 1, 2` gives a = a, b = b, a = a.\n\n`mismatches` never leaves 0, so nothing is counted: identical substrings do not count.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "j", index: 1 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "mismatches", value: "0" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "j = 2: one more count, then break",
          body:
            "With `j = 2`: `a` vs `b` gives one mismatch, so `total` becomes 2; then `b` vs `a` gives a second mismatch and we break.\n\nThe last start pair `j = 3` matches fully. Every start pair has now been tried.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "a", "b", "a"],
              chars: true,
              states: { 2: "found", 3: "out" },
              pointers: [{ name: "j", index: 2 }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "2" }],
            },
          ],
        },
        {
          title: "All start pairs add up to 6",
          body:
            "Each cell of the grid is the number of valid substring pairs for one start pair. Summing them: 1 + 0 + 1 + 0 + 0 + 1 + 0 + 1 + 1 + 0 + 1 + 0 = 6.\n\nFor `s = \"aba\"` and `t = \"baba\"` the answer is 6.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "count per start pair",
              rows: [
                [1, 0, 1, 0],
                [0, 1, 0, 1],
                [1, 0, 1, 0],
              ],
              states: {
                "0,0": "found",
                "0,2": "found",
                "1,1": "found",
                "1,3": "found",
                "2,0": "found",
                "2,2": "found",
              },
              caption: "rows: start i in s · columns: start j in t",
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "substring pairs differing in exactly one character",
            },
          ],
        },
      ],
    },
    {
      id: "expand-around-mismatch",
      name: "Expand around the mismatch",
      tagline: "Pick the one position where the substrings differ, then grow left and right while neighbours match.",
      time: "O(m·n·min(m,n)) worst case",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in range(len(s)):",
        "    for j in range(len(t)):",
        "        if s[i] == t[j]:",
        "            continue",
        "        left = 0",
        "        while i-left-1 >= 0 and j-left-1 >= 0 and s[i-left-1] == t[j-left-1]:",
        "            left += 1",
        "        right = 0",
        "        while i+right+1 < len(s) and j+right+1 < len(t) and s[i+right+1] == t[j+right+1]:",
        "            right += 1",
        "        total += (left + 1) * (right + 1)",
        "return total",
      ],
      code: `def count_substrings(s, t):
    m, n = len(s), len(t)
    total = 0
    for i in range(m):
        for j in range(n):
            if s[i] == t[j]:
                continue
            left = 0
            while i - left > 0 and j - left > 0 and s[i - left - 1] == t[j - left - 1]:
                left += 1
            right = 0
            while i + right + 1 < m and j + right + 1 < n and s[i + right + 1] == t[j + right + 1]:
                right += 1
            total += (left + 1) * (right + 1)
    return total`,
      steps: [
        {
          title: "Every (i, j) is a candidate center",
          body:
            "Instead of choosing two substrings, choose the **one position where they differ**: `s[i]` against `t[j]`. Every valid pair has exactly one mismatch, so it is counted exactly once, at its own center.\n\nOn LeetCode's second example `s = \"ab\"`, `t = \"bb\"` there are 2 × 2 = 4 centers to try.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "a vs b → keep this center",
          body:
            "`s[0] = 'a'` and `t[0] = 'b'` differ, so this pair can be the mismatch of a valid answer. Equal pairs are skipped - they already differ in zero characters.\n\nNow measure how far the neighbours agree on each side.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Left: no room → left = 0",
          body:
            "Look one cell left: `i - 1 = -1` is outside `s`, so the left expansion stops immediately with `left = 0`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "left", value: "0" }] },
          ],
        },
        {
          title: "Right: b = b → right = 1",
          body:
            "Look one cell right: `s[1] = 'b'` equals `t[1] = 'b'`, so `right` becomes 1. The next check would leave both strings, so the loop stops.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "right", value: "1" }] },
          ],
        },
        {
          title: "Count: 1 × 2 = 2",
          body:
            "A valid pair may extend 0 or 1 steps left and 0 or 1 steps right: `(left + 1) × (right + 1) = 1 × 2 = 2`.\n\nThose pairs are `\"a\"`/`\"b\"` and `\"ab\"`/`\"bb\"`. `total` becomes 2.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "The remaining centers",
          body:
            "Center `(0, 1)`: a vs b, no room left, and `t` ends on the right → 1 × 1 = 1.\n\nCenters `(1, 0)` and `(1, 1)`: `s[1] = 'b'` equals the `t` character, so both are skipped. The grid holds each center's contribution.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "contribution per center",
              rows: [
                [2, 1],
                [0, 0],
              ],
              states: { "0,0": "found", "0,1": "found" },
              caption: "rows: i · columns: j",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Answer: 3",
          body:
            "Return 3. Each center is visited once and expansion only walks matching characters, so the work is proportional to the matching runs.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "2 + 1 from the four centers" },
          ],
        },
      ],
    },
    {
      id: "diagonal-scan",
      name: "Diagonal scan",
      tagline: "Walk every alignment of s over t once, tracking the runs of matches around each mismatch.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "starts = [(i, 0) for i in range(len(s))] + [(0, j) for j in range(1, len(t))]",
        "for i, j in starts:",
        "    left = right = 0",
        "    while i < len(s) and j < len(t):",
        "        right += 1",
        "        if s[i] != t[j]:",
        "            left, right = right, 0",
        "        total += left",
        "        i += 1",
        "        j += 1",
        "return total",
      ],
      code: `def count_substrings(s, t):
    m, n = len(s), len(t)
    starts = [(i, 0) for i in range(m)] + [(0, j) for j in range(1, n)]
    total = 0
    for i, j in starts:
        left = right = 0
        while i < m and j < n:
            right += 1
            if s[i] != t[j]:
                left, right = right, 0
            total += left
            i += 1
            j += 1
    return total`,
      steps: [
        {
          title: "Three alignments to scan",
          body:
            "A pair of equal-length substrings sits on exactly one **alignment** - a fixed offset between `s` and `t`. On the same small example (`s = \"ab\"`, `t = \"bb\"`, so `m = 2`, `n = 2`) there are `m + n - 1 = 3` alignments, and they cover every pair.\n\nStart both indexes at 0 and walk the diagonal together.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Fresh counters per alignment",
          body:
            "`right` measures the current run of compared characters. `left` remembers the run that ended at the most recent mismatch - it is the number of valid windows ending at the current position.\n\nBoth reset to 0 here.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "a vs b → mismatch",
          body:
            "`right` grows to 1 as we compare `s[0] = 'a'` with `t[0] = 'b'` - and they differ.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "1" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "left, right = 1, 0",
          body:
            "On a mismatch, the whole run ending here - the mismatching character included - becomes `left`. Then `right` restarts at 0 so the next run is measured from this point.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "total += left → 1",
          body:
            "A window ending here has exactly one mismatch iff it starts after the previous mismatch and at or before this one - exactly `left` = 1 choice, the pair `\"a\"`/`\"b\"`.\n\n`total` becomes 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "b vs b → equal, add left again",
          body:
            "Advance both indexes: `b` equals `b`, so `right` becomes 1 and `left` stays 1. We still add `left`, because the longer window `\"ab\"`/`\"bb\"` ends here too, contains the same single mismatch, and is valid.\n\n`total` becomes 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "1" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Next alignment: b vs b",
          body:
            "Now align `s` starting at index 1 against `t[0]`. The only comparison is `b` vs `b`: no mismatch ever appears, so `left` stays 0 and nothing is added.\n\n`total` stays 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 0: "visited" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Last alignment: a vs b",
          body:
            "The last alignment starts at `(0, 1)`: `a` vs `b` differs, so `left` becomes 1 and the count adds one more - the pair `\"a\"`/`\"b\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              values: ["b", "b"],
              chars: true,
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "0" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Answer: 3",
          body:
            "Every position on every alignment was visited once, adding `left` each time: 2 + 0 + 1 = 3. That is O(m·n) time with O(1) extra memory - the optimal approach.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(m·n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};

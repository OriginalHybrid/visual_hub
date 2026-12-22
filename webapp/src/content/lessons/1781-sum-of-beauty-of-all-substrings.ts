import type { Lesson } from "../../lib/types";

export const sumOfBeautyOfAllSubstrings: Lesson = {
  question: 1781,
  statement:
    "The **beauty** of a string is the difference between the highest and the lowest frequency of any character that appears in it - characters that never appear are ignored. Given a string `s`, return the sum of the beauty of all of its substrings.",
  example: {
    input: 's = "aabcb"',
    output: "5",
    explanation:
      'Exactly five substrings have non-zero beauty - "aab", "aabc", "aabcb", "abcb" and "bcb" - and each has beauty 1.',
  },
  tags: ["String", "Hash Table", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every substring and recount its letters from scratch.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        count = 26 zeros",
        "        for ch in s[i..j]: count[ch] += 1",
        "        present = counts > 0",
        "        total += max(present) - min(present)",
        "return total",
      ],
      code: `def beauty_sum(s):
    total = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            count = [0] * 26
            for ch in s[i:j + 1]:
                count[ord(ch) - 97] += 1
            present = [c for c in count if c]
            total += max(present) - min(present)
    return total`,
      steps: [
        {
          title: "First substring: i = 0, j = 0",
          body:
            'The outer loop fixes the start `i`, the inner loop fixes the end `j`. The current substring is `s[i..j]` - here just `"a"`.\n\nEvery substring will be visited, because `j` runs from `i` to the end of the string.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "nothing counted yet" },
          ],
        },
        {
          title: 'Count the letters of "a"',
          body:
            'The inner scan walks the substring and bumps a 26-slot counter, one slot per letter. `"a"` gives `a = 1` and nothing else.\n\nThat rescan is why this version is slow: the same characters are counted again for every larger substring.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "a", value: "1", state: "new" }] },
          ],
        },
        {
          title: 'Beauty of "a" = 1 − 1 = 0',
          body:
            "Beauty is `max − min` over the **non-zero** counts. Only `a` is present, so both extremes are 1 and this substring adds 0.\n\n`total` stays 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "a", value: "1" }] },
            { kind: "calc", label: "max − min", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: '"aa" → 2 − 2 = 0',
          body:
            "Extend to `j = 1`: the rescan now sees `a` twice. Max and min are both 2, so the beauty is 0 again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "count", entries: [{ key: "a", value: "2" }] },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: '"aab" → 2 − 1 = 1',
          body:
            "`j = 2` brings in a `b`. Now the counts differ - `a = 2`, `b = 1` - so beauty = 2 − 1 = 1.\n\n`total` becomes 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1", verdict: "match" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Two more ends: +1 +1 → total 3",
          body:
            '`j = 3` gives "aabc" with `a = 2, b = 1, c = 1` → beauty 1. `j = 4` gives "aabcb" with `a = 2, b = 2, c = 1` → beauty 1 as well.\n\nThe whole row starting at `i = 0` contributes 3.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'i = 1: only "abcb" adds beauty',
          body:
            'Start at 1: `"a"`, `"ab"` and `"abc"` all have equal present counts (1, or 1 and 1) → beauty 0. `"abcb"` has `b = 2, a = c = 1` → beauty 1.\n\n`total` becomes 4.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: 'i = 2: "bcb" adds 1 → total 5',
          body:
            'The row at `i = 2` gives `"b"` → 0, `"bc"` → 0, `"bcb"` → `b = 2, c = 1` → beauty 1. Then `i = 3` and `i = 4` only produce single-count substrings (`"c"`, `"cb"`, `"b"`), all beauty 0.\n\nFinal total: 5.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Every one of the 15 substrings of `\"aabcb\"` was enumerated and its beauty added. The answer is 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "sum over all 15 substrings" },
          ],
        },
      ],
    },
    {
      id: "prefix-counts",
      name: "Prefix counts",
      tagline: "Precompute how many of each letter appear in every prefix, then get any substring's counts by subtraction.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "prefix = [[0] * 26]              # prefix[k] counts s[:k]",
        "for ch in s:",
        "    prefix.append(prefix[-1] with ch + 1)",
        "total = 0",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        freq = prefix[j + 1] - prefix[i]    # 26 subtractions",
        "        present = counts > 0",
        "        total += max(present) - min(present)",
        "return total",
      ],
      code: `def beauty_sum(s):
    prefix = [[0] * 26]
    for ch in s:
        row = prefix[-1][:]
        row[ord(ch) - 97] += 1
        prefix.append(row)
    total = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            freq = [b - a for a, b in zip(prefix[i], prefix[j + 1])]
            present = [f for f in freq if f]
            total += max(present) - min(present)
    return total`,
      steps: [
        {
          title: "Build the prefix table",
          body:
            "`prefix[k][c]` = how many times letter `c` occurs in `s[:k]`. Row 0 is all zeros; each new row copies the previous one and bumps a single letter.\n\nNow any substring `s[i..j]` is just `prefix[j + 1] − prefix[i]`: 26 subtractions instead of rescanning the substring.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "prefix (rows k = 0..5)",
              rows: [
                [0, 0, 0],
                [1, 0, 0],
                [2, 0, 0],
                [2, 1, 0],
                [2, 1, 1],
                [2, 2, 1],
              ],
              caption: "columns are a, b, c - row k counts letters in s[:k]",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
            },
          ],
        },
        {
          title: 'i = 0, j = 2: prefix[3] − prefix[0]',
          body:
            'For `j = 0` and `j = 1` the vectors are `[1,0,0]` and `[2,0,0]` - one letter present, beauty 0. At `j = 2` we subtract row 0 from row 3: `[2,1,0]`.\n\nThat is `a = 2, b = 1` (and `c = 0`, ignored), so beauty = 2 − 1 = 1 and `total` = 1.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0],
                [1, 0, 0],
                [2, 0, 0],
                [2, 1, 0],
                [2, 1, 1],
                [2, 2, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "3,0": "compare",
                "3,1": "compare",
                "3,2": "compare",
              },
              caption: "row 3 − row 0 = counts of s[0..2]",
            },
            {
              kind: "hash",
              label: "freq of \"aab\"",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1", verdict: "match" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: 'i = 0, j = 3: [2,1,1] → 1',
          body:
            '`prefix[4] − prefix[0] = [2,1,1]` for `"aabc"`: `a = 2, b = 1, c = 1`, so beauty = 2 − 1 = 1.\n\n`total` becomes 2.',
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0],
                [1, 0, 0],
                [2, 0, 0],
                [2, 1, 0],
                [2, 1, 1],
                [2, 2, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "4,0": "compare",
                "4,1": "compare",
                "4,2": "compare",
              },
              caption: "row 4 − row 0 = counts of s[0..3]",
            },
            {
              kind: "hash",
              label: "freq of \"aabc\"",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "i = 0, j = 4: [2,2,1] → total 3",
          body:
            '`prefix[5] − prefix[0] = [2,2,1]` for `"aabcb"`: beauty = 2 − 1 = 1.\n\nAfter the row `i = 0` the total is 0 + 0 + 1 + 1 + 1 = 3.',
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0],
                [1, 0, 0],
                [2, 0, 0],
                [2, 1, 0],
                [2, 1, 1],
                [2, 2, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "5,0": "compare",
                "5,1": "compare",
                "5,2": "compare",
              },
              caption: "row 5 − row 0 = counts of s[0..4]",
            },
            {
              kind: "hash",
              label: "freq of \"aabcb\"",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'i = 1, j = 4: [1,2,1] → total 4',
          body:
            'The row starting at 1: `"a"`, `"ab"`, `"abc"` are all equal-count → 0. For `"abcb"`, `prefix[5] − prefix[1] = [1,2,1]` → beauty = 2 − 1 = 1.\n\n`total` becomes 4.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0],
                [1, 0, 0],
                [2, 0, 0],
                [2, 1, 0],
                [2, 1, 1],
                [2, 2, 1],
              ],
              states: {
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "5,0": "compare",
                "5,1": "compare",
                "5,2": "compare",
              },
              caption: "row 5 − row 1 = counts of s[1..4]",
            },
            {
              kind: "hash",
              label: "freq of \"abcb\"",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: 'i = 2, j = 4: [0,2,1] → total 5',
          body:
            '`prefix[5] − prefix[2] = [0,2,1]` for `"bcb"`: the zero `a` count is ignored, so beauty = 2 − 1 = 1.\n\nThe rows starting at 3 and 4 give `[0,0,1]`, `[0,1,1]` and `[0,1,0]` - one distinct letter each → 0.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0],
                [1, 0, 0],
                [2, 0, 0],
                [2, 1, 0],
                [2, 1, 1],
                [2, 2, 1],
              ],
              states: {
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "5,0": "compare",
                "5,1": "compare",
                "5,2": "compare",
              },
              caption: "row 5 − row 2 = counts of s[2..4]",
            },
            {
              kind: "hash",
              label: "freq of \"bcb\"",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "All 15 substrings were handled with 26-wide vector subtractions - no substring was ever rescanned character by character. The answer is 5.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n) prefix table" },
          ],
        },
      ],
    },
    {
      id: "per-start-counter",
      name: "Per-start counter",
      tagline: "One 26-slot counter per start, extended one character at a time - no substring is ever recounted.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    count = [0] * 26",
        "    for j in i..n-1:",
        "        count[s[j]] += 1",
        "        present = counts > 0",
        "        total += max(present) - min(present)",
        "return total",
      ],
      code: `def beauty_sum(s):
    total = 0
    for i in range(len(s)):
        count = [0] * 26
        for j in range(i, len(s)):
            count[ord(s[j]) - 97] += 1
            present = [c for c in count if c]
            total += max(present) - min(present)
    return total`,
      steps: [
        {
          title: "i = 0: start with a fresh counter",
          body:
            "Fix the start `i = 0` and reset the 26 counters. As `j` grows, we only ever **add one letter** - the substring's counts are updated in place instead of being rebuilt.\n\nThis is the key difference from the brute force.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "26 counters, all zero" },
          ],
        },
        {
          title: "First two ends: 0 + 0",
          body:
            '`j = 0` adds `a = 1` → max = min = 1 → 0. `j = 1` adds another `a` → `a = 2` → max = min = 2 → 0.\n\nEqual counts always mean beauty 0.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "count", entries: [{ key: "a", value: "2" }] },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "Add b: 2 − 1 = 1 → total 1",
          body:
            "`j = 2` adds `b`. Now `a = 2, b = 1`: beauty = 2 − 1 = 1, and `total` becomes 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Add c: still 2 − 1 = 1 → total 2",
          body:
            "`j = 3` adds `c`: `a = 2, b = 1, c = 1`. The maximum is still 2 and the minimum 1, so beauty stays 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Add b: 2 − 1 = 1 → total 3",
          body:
            "`j = 4` adds a second `b`: `a = 2, b = 2, c = 1` → beauty = 2 − 1 = 1.\n\nThe row starting at 0 is complete: 0 + 0 + 1 + 1 + 1 = 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'i = 1: reset, then "abcb" → total 4',
          body:
            'Move `i` to 1 and zero the counter. Extending: `"a"` → 0, `"ab"` → 0, `"abc"` → 0, `"abcb"` → `b = 2, a = c = 1` → 1.\n\n`total` becomes 4.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: 'i = 2: "bcb" → total 5',
          body:
            'Reset again at `i = 2`: `"b"` → 0, `"bc"` → 0, `"bcb"` → `b = 2, c = 1` → 1.\n\nEach `j` extension is O(1) of updating plus a 26-scan for max/min - so the whole algorithm is O(26·n²) = O(n²), with O(1) extra space.',
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why this is optimal here",
            text: "There are n(n+1)/2 substrings and each extension costs a constant 26-wide scan, so O(n²) is as good as this enumeration gets. The counter is never rebuilt.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "b"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "b", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "max − min", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "The last starts only give single-count substrings, adding 0. The summed beauty is 5 with only a 26-slot counter in memory.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
  ],
};

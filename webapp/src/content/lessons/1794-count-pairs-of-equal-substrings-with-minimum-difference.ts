import type { Lesson } from "../../lib/types";

export const countPairsOfEqualSubstrings: Lesson = {
  question: 1794,
  statement:
    "You are given two strings `firstString` and `secondString` of lowercase English letters. Count the index quadruples `(i, j, a, b)` such that `firstString[i..j]` equals `secondString[a..b]` and `j - a` is the minimum possible value among all such quadruples. Return the number of such quadruples.",
  example: {
    input: 'firstString = "abcd", secondString = "bccda"',
    output: "1",
    explanation:
      'The quadruple (0, 0, 4, 4) matches "a" and gives j - a = 0 - 4 = -4, the minimum; no other quadruple achieves it.',
  },
  tags: ["String", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair of start indices and extend the match one character at a time.",
      time: "O(n · m · L)",
      space: "O(1)",
      pseudocode: [
        "best, count = inf, 0",
        "for i in range(n):",
        "    for a in range(m):",
        "        t = 0",
        "        while i+t < n and a+t < m and first[i+t] == second[a+t]:",
        "            diff = (i + t) - a",
        "            if diff < best: best, count = diff, 1",
        "            elif diff == best: count += 1",
        "            t += 1",
        "return count",
      ],
      code: `def count_quadruples(first_string, second_string):
    best, count = float("inf"), 0
    n, m = len(first_string), len(second_string)
    for i in range(n):
        for a in range(m):
            t = 0
            while i + t < n and a + t < m and first_string[i + t] == second_string[a + t]:
                diff = (i + t) - a
                if diff < best:
                    best, count = diff, 1
                elif diff == best:
                    count += 1
                t += 1
    return count`,
      steps: [
        {
          title: "Every equal substring pair",
          body:
            "A quadruple is a pair of equal substrings: `first[i..j]` and `second[a..b]` of the same length. The literal way to find them all is to try every pair of start indices `(i, a)` and extend the match while the characters agree.\n\nEach matched length `t` produces the quadruple `(i, i+t, a, a+t)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "firstString", values: ["a", "b", "c", "d"], chars: true },
            { kind: "array", label: "secondString", values: ["b", "c", "c", "d", "a"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "count", value: "0" },
                { name: "n, m", value: "4, 5" },
              ],
            },
          ],
        },
        {
          title: "i = 0, a = 0 · 'a' vs 'b'",
          body:
            "The first characters differ, so the `while` body never runs for this pair - no quadruple is produced.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "a", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False", verdict: "too-small", verdictText: "mismatch → stop" },
          ],
        },
        {
          title: "i = 0, a = 4 · 'a' matches 'a'",
          body:
            "Now the characters agree at `t = 0`: the quadruple is `(0, 0, 4, 4)` with `diff = j - a = 0 - 4 = -4`. It beats `best = ∞`, so `best = -4` and `count = 1`.\n\nExtending once more compares `first[1] = 'b'` with `second[5]` - out of range - so the walk stops.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 4: "found" },
              pointers: [{ name: "a", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "−", right: "4", result: "−4", verdict: "match", verdictText: "−4 < ∞ → new best" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "−4", state: "new" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1, a = 0 · extend 'bc'",
          body:
            "`'b' == 'b'` at `t = 0`: `diff = 1 - 0 = 1`, worse than −4. Extend: `'c' == 'c'` at `t = 1`: `diff = 2 - 0 = 2`, still worse.\n\nAt `t = 2`, `'d'` versus `'c'` breaks the match.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "a", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "too-big", verdictText: "2 > best −4" },
          ],
        },
        {
          title: "i = 2, a = 1 · 'c' then stop",
          body:
            "`'c' == 'c'` at `t = 0`: `diff = 2 - 1 = 1`. The next pair is `'d'` versus `'c'`, so this start pair yields exactly one quadruple.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "a", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "too-big", verdictText: "1 > best −4" },
          ],
        },
        {
          title: "i = 2, a = 2 · 'cd' twice",
          body:
            "`'c' == 'c'`: `diff = 0`. Extend: `'d' == 'd'`: `diff = 3 - 2 = 1`. Then `i + t = 4` is out of range and the walk stops.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "a", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "too-big", verdictText: "0 > best −4" },
          ],
        },
        {
          title: "i = 3, a = 3 · 'd'",
          body:
            "The last matching start pair: `'d' == 'd'`, `diff = 3 - 3 = 0`. Every remaining pair either mismatches immediately or was already visited.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "a", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "too-big", verdictText: "0 > best −4" },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "The minimum difference was −4, achieved exactly once by `(0, 0, 4, 4)`. Return `count = 1`.\n\nThis version checks every start pair and every match length - correct but slow.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "(0, 0, 4, 4) · j − a = −4" },
          ],
        },
      ],
    },
    {
      id: "single-character-reduction",
      name: "Length-1 matches only",
      tagline: "A longer match is always beaten by its first character, so only single-character pairs can achieve the minimum.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "best, count = inf, 0",
        "for i, c1 in enumerate(first):",
        "    for a, c2 in enumerate(second):",
        "        if c1 != c2: continue",
        "        diff = i - a",
        "        if diff < best: best, count = diff, 1",
        "        elif diff == best: count += 1",
        "return count",
      ],
      code: `def count_quadruples(first_string, second_string):
    best, count = float("inf"), 0
    for i, c1 in enumerate(first_string):
        for a, c2 in enumerate(second_string):
            if c1 != c2:
                continue
            diff = i - a
            if diff < best:
                best, count = diff, 1
            elif diff == best:
                count += 1
    return count`,
      steps: [
        {
          title: "Longer matches never win",
          body:
            "If `first[i..j] == second[a..b]` has length > 1, their first characters also match - so `(i, i, a, a)` is a valid quadruple too, and `i - a` is strictly smaller than `j - a`.\n\nTherefore the minimum can only be reached by length-1 matches: just scan all pairs of equal characters.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "The problem collapses",
            text: "Instead of substring pairs we only need matching character pairs - no extension loop at all.",
          },
          visual: [
            { kind: "array", label: "firstString", values: ["a", "b", "c", "d"], chars: true },
            { kind: "array", label: "secondString", values: ["b", "c", "c", "d", "a"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, a = 0 · skip 'b'",
          body:
            "Compare `first[0] = 'a'` with `second[0] = 'b'`: not equal, so `continue` jumps to the next `a`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "a", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False", verdict: "too-small", verdictText: "not equal → skip" },
          ],
        },
        {
          title: "i = 0, a = 4 · diff = −4",
          body:
            "At `a = 4` both characters are `'a'`: `diff = 0 - 4 = -4` and it beats `best = ∞`, so `best = -4`, `count = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 4: "found" },
              pointers: [{ name: "a", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "−", right: "4", result: "−4", verdict: "match", verdictText: "−4 < ∞ → new best" },
            { kind: "vars", items: [{ name: "best", value: "−4", state: "new" }, { name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1, a = 0 · diff = 1",
          body:
            "`'b' == 'b'`: `diff = 1 - 0 = 1`, which is larger than −4, so nothing changes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "too-big", verdictText: "1 > best −4" },
          ],
        },
        {
          title: "i = 2, a = 1 · diff = 1",
          body:
            "`'c' == 'c'`: `diff = 2 - 1 = 1`. Still above −4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "a", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "too-big", verdictText: "1 > best −4" },
          ],
        },
        {
          title: "i = 2, a = 2 · diff = 0",
          body:
            "The same `'c'` again, now at `a = 2`: `diff = 2 - 2 = 0`. Better than 1, still worse than −4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "a", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "too-big", verdictText: "0 > best −4" },
          ],
        },
        {
          title: "i = 3, a = 3 · diff = 0",
          body:
            "`'d' == 'd'`: `diff = 3 - 3 = 0`. The scan is over - `count` is still 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "a", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "too-big", verdictText: "0 > best −4" },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only the pair `(0, 4)` reached −4, so the answer is 1.\n\nWe improved from all substring pairs to all character pairs - but that is still `n × m` comparisons. The next approach keeps only the two extremes per character.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "best pair (0, 4) · O(n · m)" },
          ],
        },
      ],
    },
    {
      id: "first-last-maps",
      name: "First/last index maps",
      tagline: "For each character only its first index in firstString and its last index in secondString can minimize the difference.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "first_at = {}",
        "for i, c in enumerate(first):",
        "    if c not in first_at: first_at[c] = i",
        "last_at = {}",
        "for i, c in enumerate(second):",
        "    last_at[c] = i",
        "best, count = inf, 0",
        "for c, i in first_at.items():",
        "    if c not in last_at: continue",
        "    diff = i - last_at[c]",
        "    if diff < best: best, count = diff, 1",
        "    elif diff == best: count += 1",
        "return count",
      ],
      code: `def count_quadruples(first_string, second_string):
    first_at = {}
    for i, c in enumerate(first_string):
        if c not in first_at:
            first_at[c] = i
    last_at = {}
    for i, c in enumerate(second_string):
        last_at[c] = i
    best, count = float("inf"), 0
    for c, i in first_at.items():
        if c not in last_at:
            continue
        diff = i - last_at[c]
        if diff < best:
            best, count = diff, 1
        elif diff == best:
            count += 1
    return count`,
      steps: [
        {
          title: "Only the extremes matter",
          body:
            "For a fixed character `c`, every matching pair has `i >= first occurrence` and `a <= last occurrence`, so `i - a` is smallest for `(first[c], last[c])`.\n\nSo we only need two maps: the first index of each character in `firstString`, and the last index of each character in `secondString`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "firstString", values: ["a", "b", "c", "d"], chars: true },
            { kind: "array", label: "secondString", values: ["b", "c", "c", "d", "a"], chars: true },
          ],
        },
        {
          title: "First occurrences: a 0, b 1, c 2, d 3",
          body:
            "Scan `firstString` left to right and store an index only the first time a character appears (`if c not in first_at`).\n\nLater repeats are ignored - we want the earliest position.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "firstString",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "first_at",
              entries: [
                { key: "a", value: "0", state: "new" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "2", state: "new" },
                { key: "d", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Last occurrences: c becomes 2",
          body:
            "Scan `secondString` and overwrite every entry: `b → 0`, then `c → 1`, `c → 2` (overwritten), `d → 3`, `a → 4`.\n\nThe final map holds each character's **last** position.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "secondString",
              values: ["b", "c", "c", "d", "a"],
              chars: true,
              states: { 0: "visited", 1: "muted", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "last_at",
              entries: [
                { key: "b", value: "0" },
                { key: "c", value: "2", state: "new" },
                { key: "d", value: "3" },
                { key: "a", value: "4" },
              ],
            },
          ],
        },
        {
          title: "a: 0 − 4 = −4 → best",
          body:
            "For `'a'`: `diff = 0 - 4 = -4`. It beats `best = ∞`, so `best = -4` and `count = 1`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "first_at / last_at",
              entries: [
                { key: "a", value: "0 → 4", state: "found" },
                { key: "b", value: "1 → 0" },
                { key: "c", value: "2 → 2" },
                { key: "d", value: "3 → 3" },
              ],
            },
            { kind: "calc", left: "0", op: "−", right: "4", result: "−4", verdict: "match", verdictText: "−4 < ∞ → new best" },
            { kind: "vars", items: [{ name: "best", value: "−4", state: "new" }, { name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "b: 1 − 0 = 1",
          body:
            "For `'b'`: `diff = 1 - 0 = 1`, worse than −4 - no update.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "first_at / last_at",
              entries: [
                { key: "a", value: "0 → 4" },
                { key: "b", value: "1 → 0", state: "active" },
                { key: "c", value: "2 → 2" },
                { key: "d", value: "3 → 3" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "too-big", verdictText: "1 > best −4" },
          ],
        },
        {
          title: "c: 2 − 2 = 0",
          body: "For `'c'`: `diff = 2 - 2 = 0`, still worse than −4.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "first_at / last_at",
              entries: [
                { key: "a", value: "0 → 4" },
                { key: "b", value: "1 → 0" },
                { key: "c", value: "2 → 2", state: "active" },
                { key: "d", value: "3 → 3" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "too-big", verdictText: "0 > best −4" },
          ],
        },
        {
          title: "d: 3 − 3 = 0",
          body:
            "For `'d'`: `diff = 3 - 3 = 0`. All characters are processed and only `'a'` reached −4, so `count` stays 1.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "first_at / last_at",
              entries: [
                { key: "a", value: "0 → 4" },
                { key: "b", value: "1 → 0" },
                { key: "c", value: "2 → 2" },
                { key: "d", value: "3 → 3", state: "active" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "too-big", verdictText: "0 > best −4" },
          ],
        },
        {
          title: "Return 1",
          body:
            "Each character is inspected once and the maps hold at most 26 entries: O(n + m) time, O(1) space.\n\n`count = 1` quadruple achieves the minimum difference −4.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "first_at / last_at",
              entries: [
                { key: "a", value: "0 → 4", state: "found" },
                { key: "b", value: "1 → 0", state: "muted" },
                { key: "c", value: "2 → 2", state: "muted" },
                { key: "d", value: "3 → 3", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n + m) · best diff −4" },
          ],
        },
      ],
    },
  ],
};

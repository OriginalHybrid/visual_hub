import type { Lesson } from "../../lib/types";

export const countTheRepetitions: Lesson = {
  question: 466,
  statement:
    "Define `[s, n]` as the string `s` repeated `n` times. Given `s1, n1, s2, n2`, return the largest `m` such that `[s2, m * n2]` is a subsequence of `[s1, n1]` - characters in order, some deleted.",
  example: {
    input: 's1 = "acb", n1 = 4, s2 = "ab", n2 = 2',
    output: "2",
    explanation:
      '[s1, 4] = "acbacbacbacb" contains 4 greedy copies of "ab", so [s2, 2] = "abab" fits 4 // 2 = 2 times.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "expand-and-scan",
      name: "Expand and scan",
      tagline: "Materialize the whole repeated string, then greedily match s2 character by character.",
      time: "O(|s1| · n1)",
      space: "O(|s1| · n1)",
      pseudocode: [
        "big = s1 repeated n1 times",
        "count, j = 0, 0",
        "for ch in big:",
        "    if ch == s2[j]:",
        "        j += 1",
        "        if j == len(s2):",
        "            count += 1",
        "            j = 0",
        "return count // n2",
      ],
      code: `def get_max_repetitions(s1, n1, s2, n2):
    big = s1 * n1
    count, j = 0, 0
    for ch in big:
        if ch == s2[j]:
            j += 1
            if j == len(s2):
                count += 1
                j = 0
    return count // n2`,
      steps: [
        {
          title: "Build the haystack",
          body:
            "The most literal solution: concatenate `s1` with itself `n1` times, then walk it once. `j` tracks how much of `s2` is matched, `count` counts completed copies.\n\nHere `[s1, 4] = \"acbacbacbacb\"` has 12 characters and `s2 = \"ab\"` needs 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "big = s1 × 4",
              chars: true,
              values: ["a", "c", "b", "a", "c", "b", "a", "c", "b", "a", "c", "b"],
              caption: "4 copies of \"acb\" glued together",
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["a", "b"],
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "First match: 'a'",
          body:
            "Scan left to right. `big[0] = 'a'` equals `s2[0] = 'a'`, so the needle advances: `j = 1`.\n\nThe `'c'` at index 1 will simply be skipped - it is not the character we need.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "big",
              chars: true,
              values: ["a", "c", "b", "a", "c", "b", "a", "c", "b", "a", "c", "b"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["a", "b"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "'b' completes a pair",
          body:
            "`big[2] = 'b'` equals `s2[1]`, so `j` becomes `1 + 1 = 2`. But `len(s2) = 2`, so the needle is complete: wrap `j` back to 0 and count the copy.\n\nFirst `\"ab\"` matched → `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "big",
              chars: true,
              values: ["a", "c", "b", "a", "c", "b", "a", "c", "b", "a", "c", "b"],
              states: { 0: "visited", 1: "muted", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["a", "b"],
              states: { 1: "found" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              label: "j + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "j = len(s2) → wrap to 0, count = 1",
            },
          ],
        },
        {
          title: "Pass 2: another pair → count 2",
          body:
            "Indexes 3..5 are the second copy of `s1`, and they contain `'a'` then `'b'` again - one more full match, `count = 2`.\n\nNothing about the needle changed: it started this pass at `j = 0` and ends it at `j = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "big",
              chars: true,
              values: ["a", "c", "b", "a", "c", "b", "a", "c", "b", "a", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 5: "active" },
              window: { from: 3, to: 5 },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "Passes 3 and 4 → count 4",
          body:
            "The last two copies behave identically, so the final count is 4 - the greedy scan found `\"ab\"` four times.\n\nEvery pass does the same work, which is exactly what the expanded string forces us to repeat.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count after each pass",
              values: [1, 2, 3, 4],
              indexLabels: ["pass 1", "pass 2", "pass 3", "pass 4"],
              states: { 3: "found" },
            },
            {
              kind: "array",
              label: "big",
              chars: true,
              values: ["a", "c", "b", "a", "c", "b", "a", "c", "b", "a", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited" },
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Divide by n2",
          body:
            "`count = 4` copies of `s2` fit, and each copy of `[s2, n2]` needs `n2 = 2` of them. So the answer is `4 // 2 = 2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "4 matched copies of s2 // n2 = 2",
            },
          ],
        },
      ],
    },
    {
      id: "pass-by-pass",
      name: "Pass by pass simulation",
      tagline: "Don't build the string - rescan s1 n1 times and carry j and count between passes.",
      time: "O(|s1| · n1)",
      space: "O(1)",
      pseudocode: [
        "count, j = 0, 0",
        "for pass in 1..n1:",
        "    for ch in s1:",
        "        if ch == s2[j]:",
        "            j += 1",
        "            if j == len(s2):",
        "                count += 1",
        "                j = 0",
        "return count // n2",
      ],
      code: `def get_max_repetitions(s1, n1, s2, n2):
    count, j = 0, 0
    for _ in range(n1):
        for ch in s1:
            if ch == s2[j]:
                j += 1
                if j == len(s2):
                    count += 1
                    j = 0
    return count // n2`,
      steps: [
        {
          title: "Rescan s1, carry j and count",
          body:
            "The expanded string is never needed - walking `s1` four times visits the same characters in the same order.\n\nWhat must survive between passes is only `j` (where the needle is) and `count` (how many copies are done).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "c", "b"],
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["a", "b"],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pass", value: "1" },
                { name: "j", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pass 1: 'a' matches → j = 1",
          body:
            "`s1[0] = 'a'` equals `s2[0]`, so the needle advances to `j = 1`. The `'c'` is skipped as before.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["a", "b"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "j", value: "1" }] },
          ],
        },
        {
          title: "'b' matches → wrap, count 1",
          body:
            "`s1[2] = 'b'` equals `s2[1]`, so `j` would be `1 + 1 = 2`. Since that is `len(s2)`, wrap it to 0 and increment `count`.\n\nEnd of pass 1: `j = 0`, `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "visited", 1: "muted", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "j = len(s2) → wrap, count = 1",
            },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pass 2 → count 2",
          body:
            "Pass 2 starts exactly where pass 1 started: `j = 0`. Scanning `\"acb\"` again matches `'a'` and `'b'`, so `count` becomes 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count after each pass",
              values: [1, 2],
              indexLabels: ["pass 1", "pass 2"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "pass", value: "2" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "Passes 3, 4 → count 4",
          body:
            "Passes 3 and 4 add one each: `count = 4`.\n\nNotice every pass is a carbon copy - `j` always comes back to 0. Pass 100 would look exactly like pass 1, which is the waste the next approach removes.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "The repeated state",
            text: "After each pass j = 0 and count grows by exactly 1. Once a state repeats, every future pass is predictable.",
          },
          visual: [
            {
              kind: "array",
              label: "count after each pass",
              values: [1, 2, 3, 4],
              indexLabels: ["pass 1", "pass 2", "pass 3", "pass 4"],
              states: { 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "4 // 2 = 2",
          body: "Same division as before: 4 matched copies of `s2`, `n2 = 2` per block → 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "O(|s1| · n1) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "cycle-detection",
      name: "Cycle detection on repeat index",
      tagline:
        "After each pass record the needle index j. When j repeats, the passes in between form a cycle - jump over it with arithmetic.",
      time: "O(|s1| · min(n1, |s2|))",
      space: "O(|s2|)",
      pseudocode: [
        "repeat_count = [0] * (len(s2) + 1)",
        "lookup = {}                    # j -> first pass that ended at j",
        "j, count = 0, 0",
        "for k in 1..n1:",
        "    scan s1: on a match j += 1; if j == len(s2): j = 0; count += 1",
        "    if j in lookup:",
        "        i = lookup[j]",
        "        prefix = repeat_count[i]",
        "        pattern = (count - repeat_count[i]) * ((n1 - i) // (k - i))",
        "        suffix = repeat_count[i + (n1 - i) % (k - i)] - repeat_count[i]",
        "        return (prefix + pattern + suffix) // n2",
        "    lookup[j] = k",
        "    repeat_count[k] = count",
        "return repeat_count[n1] // n2",
      ],
      code: `def get_max_repetitions(s1, n1, s2, n2):
    repeat_count = [0] * (len(s2) + 1)
    lookup = {}
    j, count = 0, 0
    for k in range(1, n1 + 1):
        for ch in s1:
            if ch == s2[j]:
                j += 1
                if j == len(s2):
                    j = 0
                    count += 1
        if j in lookup:
            i = lookup[j]
            prefix = repeat_count[i]
            pattern = (count - repeat_count[i]) * ((n1 - i) // (k - i))
            suffix = repeat_count[i + (n1 - i) % (k - i)] - repeat_count[i]
            return (prefix + pattern + suffix) // n2
        lookup[j] = k
        repeat_count[k] = count
    return repeat_count[n1] // n2`,
      steps: [
        {
          title: "Remember where each pass ends",
          body:
            "At the end of a pass only `j` matters: it decides what the next pass will match. `count` just accumulates.\n\nSo store `lookup[j] = k` (first pass ending at j) and `repeat_count[k] = count`. If the same `j` comes back, everything between the two passes repeats forever.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "lookup (j → pass)",
              entries: [],
              emptyHint: "no pass finished yet",
            },
            {
              kind: "array",
              label: "repeat_count (by pass)",
              values: ["0", "·", "·"],
              indexLabels: [0, 1, 2],
              caption: "sized len(s2) + 1",
            },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "Pass 1: 'a' matches s2[0]",
          body:
            "Scan the first copy of `s1`: `'a'` equals `s2[0]`, so the needle moves to `j = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["a", "b"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "'b' matches s2[1] → wrap",
          body:
            "`'b'` equals `s2[1]`: `j` reaches `1 + 1 = 2 = len(s2)`, so it wraps to 0 and `count` becomes 1.\n\nEnd of pass 1: `j = 0`, `count = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "visited", 1: "muted", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "j = len(s2) → j = 0, count = 1",
            },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Record pass 1",
          body:
            "`j = 0` was never seen at a pass end, so remember it: `lookup[0] = 1` and `repeat_count[1] = 1`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "lookup (j → pass)", entries: [{ key: "0", value: "pass 1", state: "new" }] },
            {
              kind: "array",
              label: "repeat_count (by pass)",
              values: ["0", "1", "·"],
              indexLabels: [0, 1, 2],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Pass 2 → count 2",
          body:
            "Pass 2 is the same scan again: `'a'` then `'b'`, so `count` goes from 1 to 2 and `j` returns to 0 once more.\n\nThis time `repeat_count[2]` is never written - the cycle check fires first on the next line.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "c", "b"],
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "array",
              label: "repeat_count (by pass)",
              values: ["0", "1", "·"],
              indexLabels: [0, 1, 2],
              caption: "pass 2 is not recorded",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "j = 0 is back → cycle",
          body:
            "The pass ends at `j = 0`, and `lookup` says pass 1 ended there too. So passes 1 → 2 repeat: each cycle is `2 − 1 = 1` pass long and gains `2 − 1 = 1` match.\n\nInstead of simulating the rest, jump over the cycle.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "lookup (j → pass)",
              entries: [{ key: "0", value: "pass 1", state: "found" }],
            },
            {
              kind: "calc",
              label: "matches gained per cycle",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "cycle length", value: "1 pass" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "Jump over the remaining passes",
          body:
            "Passes left: `n1 − i = 4 − 1 = 3`. Full cycles: `3 // 1 = 3`. Each cycle gains one match, so the pattern contributes `1 × 3 = 3`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "passes left", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "full cycles", left: "3", op: "//", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "pattern", value: "1 × 3 = 3", state: "found" }] },
          ],
        },
        {
          title: "No partial pass: 3 % 1 = 0",
          body:
            "The leftover passes after the full cycles are `(n1 − i) % (k − i) = 3 % 1 = 0`, so there is no partial suffix to add.\n\n`suffix = repeat_count[1 + 0] − repeat_count[1] = 0`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "leftover passes", left: "3", op: "%", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "suffix matches", value: "0" }] },
          ],
        },
        {
          title: "Total 4 matches → 4 // 2 = 2",
          body:
            "Add the pieces: `prefix 1 + pattern 3 + suffix 0 = 4` matched copies of `s2`.\n\nDivide by `n2`: `4 // 2 = 2` - the same answer, found without simulating three extra passes.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "prefix + pattern (suffix 0)", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(|s1| · min(n1, |s2|)) time · O(|s2|) space",
            },
          ],
        },
      ],
    },
  ],
};

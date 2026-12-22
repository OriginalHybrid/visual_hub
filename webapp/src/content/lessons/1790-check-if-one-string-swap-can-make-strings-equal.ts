import type { Lesson } from "../../lib/types";

export const checkIfOneStringSwapCanMakeStringsEqual: Lesson = {
  question: 1790,
  statement:
    "You are given two strings `s1` and `s2` of equal length. A string swap picks two indices (not necessarily different) and swaps the characters at those indices. Return `true` if at most one swap on exactly one of the strings can make the two strings equal, otherwise return `false`.",
  example: {
    input: 's1 = "bank", s2 = "kanb"',
    output: "true",
    explanation: 'Swap s1[0] and s1[3]: "bank" becomes "kanb".',
  },
  tags: ["String", "Counting"],
  approaches: [
    {
      id: "try-every-swap",
      name: "Try every swap",
      tagline: "Swap every pair of positions in s1 and compare with s2 - slow, but impossible to get wrong.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    for j from i to n-1:",
        "        t = s1 with positions i and j swapped",
        "        if t == s2:",
        "            return True",
        "return False",
      ],
      code: `def are_almost_equal(s1, s2):
    n = len(s1)
    for i in range(n):
        for j in range(i, n):
            t = list(s1)
            t[i], t[j] = t[j], t[i]
            if "".join(t) == s2:
                return True
    return False`,
      steps: [
        {
          title: "Every pair (i, j), i ≤ j",
          body:
            "One swap can touch any two positions - and `i == j` is allowed too: it is the \"no swap\" case that covers strings that are already equal. With `n = 4` there are 4·5/2 = 10 candidate swaps.\n\nStart at `i = 0`, `j = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "active" },
              pointers: [{ name: "i = j", index: 0 }],
            },
            {
              kind: "array",
              label: "s2 (target)",
              chars: true,
              values: ["k", "a", "n", "b"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "i", value: "0" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Swap 0 and 0: t = bank",
          body:
            "When `i == j` the swap exchanges a cell with itself, so `t` is just a copy of `s1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t (after swap)",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "active" },
              pointers: [{ name: "i = j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
                { name: "t", value: '"bank"' },
              ],
            },
          ],
        },
        {
          title: "bank vs kanb: not equal",
          body:
            "Compare `t` with `s2`: positions 0 and 3 differ (`b` ≠ `k`, `k` ≠ `b`). The swap failed, so `j` moves to 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "out", 3: "out" },
              caption: "highlighted cells = positions that differ",
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "t == s2", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Swap 0 and 1: t = abnk",
          body:
            "`j = 1`: exchanging `b` and `a` in `s1` gives `t = \"abnk\"`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t (after swap)",
              chars: true,
              values: ["a", "b", "n", "k"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
                { name: "t", value: '"abnk"' },
              ],
            },
          ],
        },
        {
          title: "abnk vs kanb: not equal",
          body:
            "Only index 2 matches (`n`). Three positions differ, so this swap fails too and `j` moves to 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "b", "n", "k"],
              states: { 0: "out", 1: "out", 3: "out" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "out", 1: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "t == s2", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Swap 0 and 2: t = nabk",
          body: "`j = 2`: exchanging `b` and `n` in `s1` gives `t = \"nabk\"`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t (after swap)",
              chars: true,
              values: ["n", "a", "b", "k"],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "2" },
                { name: "t", value: '"nabk"' },
              ],
            },
          ],
        },
        {
          title: "nabk vs kanb: not equal",
          body:
            "Index 1 matches (`a`), but 0 (`n` vs `k`), 2 (`b` vs `n`) and 3 (`k` vs `b`) differ. Still no match.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["n", "a", "b", "k"],
              states: { 0: "out", 2: "out", 3: "out" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "out", 2: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "t == s2", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Swap 0 and 3: t = kanb",
          body: "`j = 3`: exchanging `b` and `k` gives exactly `s2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t (after swap)",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "3" },
                { name: "t", value: '"kanb"' },
              ],
            },
          ],
        },
        {
          title: "Equal → return True",
          body:
            "`t == s2`, so the function returns `True` - one swap was found. Had every pair failed, line 9 would return `False`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "swap s1[0] and s1[3]" },
          ],
        },
      ],
    },
    {
      id: "sort-and-count",
      name: "Sort + mismatch count",
      tagline: "A swap only rearranges letters and touches two positions - sort to check the letters, then count mismatches.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if sorted(s1) != sorted(s2): return False",
        "mismatches = count of i where s1[i] != s2[i]",
        "return mismatches == 0 or mismatches == 2",
      ],
      code: `def are_almost_equal(s1, s2):
    if sorted(s1) != sorted(s2):     # a swap never changes the letters
        return False
    mismatches = sum(a != b for a, b in zip(s1, s2))
    return mismatches == 0 or mismatches == 2`,
      steps: [
        {
          title: "Sort s1: abkn",
          body:
            "A swap only moves letters around - it never creates or destroys one. So first check that both strings contain exactly the same letters.\n\nSorting `s1 = \"bank\"` gives `abkn`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted(s1)",
              chars: true,
              values: ["a", "b", "k", "n"],
              caption: "the letters of s1, in order",
            },
          ],
        },
        {
          title: "Sort s2: also abkn → equal",
          body:
            "Sorting `s2 = \"kanb\"` gives `abkn` as well, so the letter check passes. If it had failed - like `\"attack\"` vs `\"defend\"` - we would return False right away.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted(s1)",
              chars: true,
              values: ["a", "b", "k", "n"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "sorted(s2)",
              chars: true,
              values: ["a", "b", "k", "n"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "sorted equal?", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Count mismatches: index 0",
          body:
            "Now walk both strings in their original order. At index 0, `s1[0] = 'b'` but `s2[0] = 'k'` - a mismatch, so `mismatches = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "mismatches", value: "1" }] },
          ],
        },
        {
          title: "Indexes 1 and 2 match",
          body:
            "`a == a` and `n == n`, so nothing is added to the count - it stays at 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "mismatches", value: "1" }] },
          ],
        },
        {
          title: "Index 3: k vs b → 2",
          body:
            "The last pair differs (`k` vs `b`), so `mismatches = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "mismatches", value: "2", state: "found" }] },
          ],
        },
        {
          title: "2 mismatches → return True",
          body:
            "Two positions differ and the letters are the same, so swapping those two positions fixes everything. Return `True`.\n\nNote the edge cases hidden in the last line: 0 mismatches is also `True` (already equal - a no-op swap), while 1 mismatch can never be repaired.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "same letters + exactly 2 mismatches",
            },
          ],
        },
      ],
    },
    {
      id: "mismatch-positions",
      name: "Mismatch positions",
      tagline: "Store the (s1 char, s2 char) pair at every mismatch - there can be at most two, and they must cross.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "diffs = []                    # (s1 char, s2 char) per mismatch",
        "for a, b in zip(s1, s2):",
        "    if a == b: continue",
        "    diffs.append((a, b))",
        "    if len(diffs) > 2: return False",
        "if len(diffs) == 0: return True",
        "return len(diffs) == 2 and diffs[0] == (diffs[1][1], diffs[1][0])",
      ],
      code: `def are_almost_equal(s1, s2):
    diffs = []                      # (s1 char, s2 char) at each mismatch
    for a, b in zip(s1, s2):
        if a == b:
            continue
        diffs.append((a, b))
        if len(diffs) > 2:
            return False
    if len(diffs) == 0:
        return True
    return len(diffs) == 2 and diffs[0] == (diffs[1][1], diffs[1][0])`,
      steps: [
        {
          title: "Keep at most two pairs",
          body:
            "One swap can repair at most two positions, so there is no point remembering more than two mismatches. Each one is stored as `(character in s1, character in s2)`.\n\nStart with an empty list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
            },
            { kind: "hash", label: "diffs", entries: [], emptyHint: "no mismatches stored yet" },
          ],
        },
        {
          title: "Index 0: b vs k → mismatch",
          body:
            "`s1[0] = 'b'` and `s2[0] = 'k'` differ, so the `continue` branch is not taken.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: '"b"' },
                { name: "b", value: '"k"' },
                { name: "a == b", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Store (b, k)",
          body:
            "Append the pair: `diffs = [(b, k)]`. The count is 1, still ≤ 2, so the loop keeps going.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "visited" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "visited" },
            },
            {
              kind: "hash",
              label: "diffs (s1 char → s2 char)",
              entries: [{ key: "b", value: "k", state: "new" }],
            },
            { kind: "vars", items: [{ name: "len(diffs)", value: "1" }] },
          ],
        },
        {
          title: "Indexes 1 and 2: a == a, n == n",
          body:
            "Matching positions are skipped with `continue` - they never need a swap, so nothing is stored.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 1: "muted", 2: "muted" },
            },
            {
              kind: "hash",
              label: "diffs (s1 char → s2 char)",
              entries: [{ key: "b", value: "k" }],
            },
            { kind: "vars", items: [{ name: "a == b", value: "True", state: "muted" }] },
          ],
        },
        {
          title: "Index 3: k vs b → mismatch",
          body: "The last pair differs: `s1[3] = 'k'`, `s2[3] = 'b'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: '"k"' },
                { name: "b", value: '"b"' },
                { name: "a == b", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Store (k, b) → two pairs",
          body:
            "Now `diffs = [(b, k), (k, b)]`. The loop ends right after - every position has been seen and the count never exceeded 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "diffs (s1 char → s2 char)",
              entries: [
                { key: "b", value: "k" },
                { key: "k", value: "b", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(diffs)", value: "2" }] },
          ],
        },
        {
          title: "Do the pairs cross?",
          body:
            "One swap fixes two mismatches only if the characters are exchanged: `diffs[0]` must equal `diffs[1]` reversed.\n\nCompute it: `(b, k)` vs `(k, b)` → `b == b` and `k == k` → True.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "diffs (s1 char → s2 char)",
              entries: [
                { key: "b", value: "k", state: "found" },
                { key: "k", value: "b", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "diffs[0]", value: "(b, k)" },
                { name: "(diffs[1][1], diffs[1][0])", value: "(b, k)" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Both conditions hold (`len(diffs) == 2` and the pairs cross), so the answer is `True`.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "The other exits",
            text:
              "An empty `diffs` returns True at line 10 (the strings were already equal), and a third mismatch returns False at line 8 - one swap can never repair three positions.",
          },
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["b", "a", "n", "k"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["k", "a", "n", "b"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

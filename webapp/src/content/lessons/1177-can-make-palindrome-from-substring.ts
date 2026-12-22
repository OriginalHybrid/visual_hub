import type { Lesson } from "../../lib/types";

export const canMakePalindromeFromSubstring: Lesson = {
  question: 1177,
  statement:
    "You are given a string `s` and queries of the form `[left, right, k]`. For each query you may rearrange the substring `s[left..right]` and replace up to `k` of its characters with any lowercase letter. Return `true` if the substring can be turned into a palindrome, otherwise `false`.",
  example: {
    input: 's = "abcda", queries = [[3,3,0],[1,2,0],[0,3,1],[0,3,2],[0,4,1]]',
    output: "[true, false, false, true, true]",
    explanation:
      '"d" is already a palindrome; "bc" needs one replacement too many; "abcd" needs 2 replacements (fails with k = 1, passes with k = 2); "abcda" needs 1 (k = 1).',
  },
  tags: ["String", "Prefix Sum", "Bit Manipulation"],
  approaches: [
    {
      id: "count-each-slice",
      name: "Count each slice",
      tagline: "For every query, copy the substring, count its letters and compare the odd counts with k.",
      time: "O(q · n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for left, right, k in queries:",
        "    counts = Counter(s[left:right+1])",
        "    odd = sum of (c % 2) for c in counts",
        "    result.append(odd // 2 <= k)",
        "return result",
      ],
      code: `from collections import Counter

def can_make_pali_queries(s, queries):
    result = []
    for left, right, k in queries:
        counts = Counter(s[left:right + 1])
        odd = sum(c % 2 for c in counts.values())
        result.append(odd // 2 <= k)
    return result`,
      steps: [
        {
          title: "Query [0, 3, 1]: slice abcd",
          body:
            "A query `[left, right, k]` targets the inclusive substring `s[left..right]`. Here that is `s[0..3] = \"abcd\"` with `k = 1` replacements allowed.\n\nThe most literal solution copies the slice, counts its letters and tests the result. The window marks the slice on `s`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "3" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count the letters",
          body:
            "`Counter` returns how many times each letter appears: `a:1, b:1, c:1, d:1`.\n\nA palindrome reads the same both ways, so every letter must pair up - at most one unpaired letter may sit in the middle.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: 'counts of "abcd"',
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Odd counts add up to 4",
          body:
            "Each count is 1, and 1 is odd: `odd = 1 + 1 + 1 + 1 = 4`.\n\nThese are exactly the letters that currently have no pair.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts · c % 2",
              entries: [
                { key: "a", value: "1 → odd", state: "active" },
                { key: "b", value: "1 → odd", state: "active" },
                { key: "c", value: "1 → odd", state: "active" },
                { key: "d", value: "1 → odd", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "odd", value: "4", state: "found" }] },
          ],
        },
        {
          title: "2 replacements needed, only 1 allowed",
          body:
            "One replacement can fix **two** odd counts at once: replace one unpaired letter by another and both become even. So the minimum number of replacements is `odd // 2 = 4 // 2 = 2`.\n\nThe query gives `k = 1` and `2 > 1`, so this query answers `false`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "4",
              op: "//",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > k = 1 → false",
            },
          ],
        },
        {
          title: "Query [0, 3, 2]: same slice, bigger budget",
          body:
            "The substring is still `\"abcd\"`, so `odd` is again 4 and we need 2 replacements. This time `k = 2` and `2 <= 2`, so the query answers `true` - for example `abcd → abba` by turning `c` into `b` and `d` into `a`.\n\nSame counts, opposite verdict - only `k` changed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "4",
              op: "//",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ k = 2 → true",
            },
          ],
        },
        {
          title: "Query [3, 3, 0]: one letter",
          body:
            "`s[3..3] = \"d\"`: a single count `d:1` gives `odd = 1`. One odd count is always free because it can be the middle character: `1 // 2 = 0 <= 0` → `true`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
              states: { 3: "active" },
              window: { from: 3, to: 3 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "d", value: "1", state: "active" }] },
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "1",
              op: "//",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "0 ≤ k = 0 → true",
            },
          ],
        },
        {
          title: "Query [0, 4, 1]: abcda",
          body:
            "The whole string: `a:2, b:1, c:1, d:1` → `odd = 3`. `3 // 2 = 1 <= 1` → `true`: replace `d` with `b` and `abcda` becomes `abcba`.\n\nThe skipped query `[1,2,0]` on `bc` has `odd = 2`, so `1 > 0` → `false`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "visited" },
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1", state: "active" },
                { key: "c", value: "1", state: "active" },
                { key: "d", value: "1", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ k = 1 → true",
            },
          ],
        },
        {
          title: "All queries done",
          body:
            "Collecting the answers gives `[true, false, false, true, true]`.\n\nThe cost: every query recounts its slice from scratch, so the worst case is `O(q · n)` - the same letters get counted over and over.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[true, false, false, true, true]",
              sub: "brute force · O(q·n)",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-counts",
      name: "Prefix counts",
      tagline: "Count every prefix once, then a query is just one row subtraction.",
      time: "O(26 · (n + q))",
      space: "O(26 · n)",
      pseudocode: [
        "count[0] = 26 zeros",
        "for i, ch in enumerate(s):",
        "    count[i+1] = count[i] with ch incremented",
        "for left, right, k in queries:",
        "    odd = 0",
        "    for c in range(26):",
        "        if (count[right+1][c] - count[left][c]) % 2: odd += 1",
        "    result.append(odd // 2 <= k)",
        "return result",
      ],
      code: `def can_make_pali_queries(s, queries):
    count = [[0] * 26]
    for ch in s:
        row = count[-1][:]
        row[ord(ch) - ord('a')] += 1
        count.append(row)
    result = []
    for left, right, k in queries:
        odd = 0
        for c in range(26):
            if (count[right + 1][c] - count[left][c]) % 2:
                odd += 1
        result.append(odd // 2 <= k)
    return result`,
      steps: [
        {
          title: "One row per prefix",
          body:
            "Never count a slice again - count **prefixes** once. `count[i]` holds how many of each letter appear in the first `i` characters `s[:i]`.\n\nRow 0 is all zeros, then each character bumps one cell. The matrix shows columns `a, b, c, d` (all other letters stay 0 for this string); row 4 is `count[4]`, the counts of `\"abcd\"`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "count[i][letter]",
              rows: [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [1, 1, 1, 0],
                [1, 1, 1, 1],
                [2, 1, 1, 1],
              ],
              states: { "4,0": "active", "4,1": "active", "4,2": "active", "4,3": "active" },
              caption: 'row i = counts in s[:i] · columns a b c d · s = "abcda"',
            },
          ],
        },
        {
          title: "Query [0, 3, 1]: subtract two rows",
          body:
            "The counts inside `s[left..right]` are `count[right+1] - count[left]`: the prefix up to `right + 1` minus the prefix up to `left`.\n\nFor `[0,3,1]`: `count[4] - count[0] = [1,1,1,1]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "count[i][letter]",
              rows: [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [1, 1, 1, 0],
                [1, 1, 1, 1],
                [2, 1, 1, 1],
              ],
              states: {
                "0,0": "compare", "0,1": "compare", "0,2": "compare", "0,3": "compare",
                "4,0": "active", "4,1": "active", "4,2": "active", "4,3": "active",
              },
              caption: "count[4] − count[0]",
            },
            {
              kind: "hash",
              label: "count[4] − count[0]",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Four odds → false",
          body:
            "All four differences are odd → `odd = 4` → `4 // 2 = 2 > k = 1`, so the query answers `false`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "4",
              op: "//",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > k = 1 → false",
            },
          ],
        },
        {
          title: "Query [1, 2, 0]: rows 3 and 1",
          body:
            "`count[3] - count[1]` leaves only `b:1, c:1` → `odd = 2` → `2 // 2 = 1 > 0` → `false`.\n\nDifferent slice, same single subtraction.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "count[i][letter]",
              rows: [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [1, 1, 1, 0],
                [1, 1, 1, 1],
                [2, 1, 1, 1],
              ],
              states: {
                "1,0": "compare", "1,1": "compare", "1,2": "compare", "1,3": "compare",
                "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active",
              },
              caption: "count[3] − count[1]",
            },
            { kind: "hash", label: "difference", entries: [{ key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "2",
              op: "//",
              right: "2",
              result: "1",
              verdict: "too-big",
              verdictText: "1 > k = 0 → false",
            },
          ],
        },
        {
          title: "Query [0, 4, 1]: rows 5 and 0",
          body:
            "`count[5] - count[0]` gives `a:2, b:1, c:1, d:1` → three odds → `3 // 2 = 1 <= 1` → `true`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "count[i][letter]",
              rows: [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [1, 1, 1, 0],
                [1, 1, 1, 1],
                [2, 1, 1, 1],
              ],
              states: {
                "0,0": "compare", "0,1": "compare", "0,2": "compare", "0,3": "compare",
                "5,0": "active", "5,1": "active", "5,2": "active", "5,3": "active",
              },
              caption: "count[5] − count[0]",
            },
            {
              kind: "hash",
              label: "difference",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ k = 1 → true",
            },
          ],
        },
        {
          title: "Answer",
          body:
            "Same answers as before, but each query now costs a fixed 26 subtractions instead of scanning its slice: `O(26·q)` for queries and `O(26·n)` to build the table.\n\n26 is a constant - but the table stores 26 numbers per position. Next we shrink that to a single integer.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[true, false, false, true, true]",
              sub: "prefix counts · O(26·(n + q))",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-parity-mask",
      name: "Prefix parity mask",
      tagline: "Keep only the odd/even bit of each letter: one XOR per query gives the slice's odd count.",
      time: "O(n + q)",
      space: "O(n)",
      pseudocode: [
        "mask[0] = 0",
        "for i, ch in enumerate(s):",
        "    mask[i+1] = mask[i] ^ (1 << (ord(ch)-ord('a')))",
        "for left, right, k in queries:",
        "    diff = mask[right+1] ^ mask[left]",
        "    odd = popcount(diff)",
        "    result.append(odd // 2 <= k)",
        "return result",
      ],
      code: `def can_make_pali_queries(s, queries):
    mask = [0] * (len(s) + 1)
    for i, ch in enumerate(s):
        mask[i + 1] = mask[i] ^ (1 << (ord(ch) - ord('a')))
    result = []
    for left, right, k in queries:
        diff = mask[right + 1] ^ mask[left]
        odd = diff.bit_count()
        result.append(odd // 2 <= k)
    return result`,
      steps: [
        {
          title: "Only parity matters",
          body:
            "The answer needs `odd // 2`, so the actual counts never matter - only whether each letter's count is odd. Keep one **bit** per letter, `a` at bit 0 through `z` at bit 25, and XOR-flip a letter's bit every time it appears.\n\n`mask[0] = 0` before the first character.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
            },
            { kind: "vars", items: [{ name: "mask[0]", value: "0000" }] },
          ],
        },
        {
          title: "Flip bits along abcd",
          body:
            "Each character XORs its bit into the running mask: `a → 0001`, `b → 0011`, `c → 0111`, `d → 1111`.\n\nA bit that ends at 1 means that letter appeared an odd number of times. `mask[i]` stores the parity of `s[:i]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "mask[i] (bits d c b a)",
              entries: [
                { key: "mask[0]", value: "0000" },
                { key: "mask[1]", value: "0001" },
                { key: "mask[2]", value: "0011" },
                { key: "mask[3]", value: "0111" },
                { key: "mask[4]", value: "1111", state: "active" },
              ],
            },
          ],
        },
        {
          title: "The last a flips bit 0 back",
          body:
            "`s[4] = 'a'` again: `1111 ^ 0001 = 1110` - bit 0 toggles off because `a` now appears twice.\n\nThat is the XOR trick: a letter seen an even number of times cancels itself.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "a"],
              states: { 0: "visited", 4: "active" },
            },
            { kind: "calc", left: "1111", op: "⊕", right: "0001", result: "1110" },
            {
              kind: "hash",
              label: "mask[i] (bits d c b a)",
              entries: [
                { key: "mask[4]", value: "1111", state: "muted" },
                { key: "mask[5]", value: "1110", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query [0, 3, 1]: XOR the two masks",
          body:
            "The parity of `s[left..right]` is `mask[right+1] ^ mask[left]`: letters outside the window appear in both masks and cancel.\n\n`mask[4] ^ mask[0] = 1111 ^ 0000 = 1111`, and `1111` has four 1-bits → `odd = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "endpoints",
              entries: [
                { key: "mask[4]", value: "1111", state: "active" },
                { key: "mask[0]", value: "0000", state: "active" },
              ],
            },
            { kind: "calc", label: "diff", left: "1111", op: "⊕", right: "0000", result: "1111" },
            { kind: "vars", items: [{ name: "odd (1-bits)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "4 odds → 2 > 1 → false",
          body: "`odd // 2 = 2` and `k = 1`, so this query answers `false`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "4",
              op: "//",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > k = 1 → false",
            },
          ],
        },
        {
          title: "Query [0, 4, 1]: 1110 ^ 0000",
          body:
            "The whole string: `1110 ^ 0000 = 1110`, three 1-bits → `odd = 3` → `3 // 2 = 1 <= 1` → `true`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "diff", left: "1110", op: "⊕", right: "0000", result: "1110" },
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ k = 1 → true",
            },
          ],
        },
        {
          title: "Query [1, 2, 0]: interior slice",
          body:
            "`mask[3] ^ mask[1] = 0111 ^ 0001 = 0110` - only `b` and `c` survive → `odd = 2` → `1 > 0` → `false`.\n\nBoth endpoints are outside the window, yet the XOR gives exactly the slice's parity.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "endpoints",
              entries: [
                { key: "mask[3]", value: "0111", state: "active" },
                { key: "mask[1]", value: "0001", state: "active" },
              ],
            },
            { kind: "calc", label: "diff", left: "0111", op: "⊕", right: "0001", result: "0110" },
            {
              kind: "calc",
              label: "odd // 2 vs k",
              left: "2",
              op: "//",
              right: "2",
              result: "1",
              verdict: "too-big",
              verdictText: "1 > k = 0 → false",
            },
          ],
        },
        {
          title: "Answer",
          body:
            "`[true, false, false, true, true]`, now in `O(n + q)`: one XOR and one popcount per query.\n\nThis is the optimal shape for this problem - each query is answered from two precomputed integers.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[true, false, false, true, true]",
              sub: "O(n + q) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const maxProductOfLengthOfTwoPalindromicSubstrings: Lesson = {
  question: 1960,
  statement:
    "Given a string `s`, find two non-overlapping palindromic substrings of `s` and return the maximum product of their lengths. A substring is a contiguous slice, and a palindrome reads the same forwards and backwards.",
  example: {
    input: 's = "ababbb"',
    output: "9",
    explanation: '`"aba"` covers indices 0-2 and `"bbb"` covers 3-5 - no overlap, and 3 × 3 = 9.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "every-pair",
      name: "Every pair of substrings",
      tagline: "Enumerate both substrings, keep the best product among palindrome pairs.",
      time: "O(n⁵)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for i1 in range(n):",
        "    for j1 in range(i1, n):",
        "        if not is_pal(s, i1, j1): continue",
        "        for i2 in range(j1 + 1, n):",
        "            for j2 in range(i2, n):",
        "                if is_pal(s, i2, j2):",
        "                    best = max(best, (j1-i1+1) * (j2-i2+1))",
        "return best",
      ],
      code: `def max_product(s):
    n = len(s)
    best = 0
    for i1 in range(n):
        for j1 in range(i1, n):
            if s[i1:j1 + 1] != s[i1:j1 + 1][::-1]:
                continue
            for i2 in range(j1 + 1, n):
                for j2 in range(i2, n):
                    if s[i2:j2 + 1] == s[i2:j2 + 1][::-1]:
                        best = max(best, (j1 - i1 + 1) * (j2 - i2 + 1))
    return best`,
      steps: [
        {
          title: "Start with the shortest left piece",
          body:
            "The outer loops pick the left substring `s[i1:j1+1]`. Start as small as possible: `i1 = j1 = 0`, the single character `'a'`.\n\nFirst we only test whether it is a palindrome - `'a'` reversed is `'a'` - so the right-hand loops open.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "active" },
              pointers: [
                { name: "i1", index: 0 },
                { name: "j1", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "palindrome",
            },
          ],
        },
        {
          title: "Pair it with 'b' → 1",
          body:
            "The right substring starts strictly after the left one: `i2 = j2 = 1`, the character `'b'` - another palindrome.\n\nThe product of the lengths is `1 × 1 = 1`, which beats `best = 0`, so `best` becomes 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "i1", index: 0 },
                { name: "i2", index: 1 },
                { name: "j2", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "A longer partner: 'bab' → 3",
          body:
            "The right loop keeps growing `j2`. At `i2 = 1, j2 = 3` the substring is `'bab'`, length 3 - still a palindrome.\n\nWith the same left `'a'`: `1 × 3 = 3`, so `best` jumps to 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "i1", index: 0 },
                { name: "i2", index: 1 },
                { name: "j2", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Left grows to 'aba'",
          body:
            "Once the right loop is exhausted, `j1` advances. At `i1 = 0, j1 = 2` the left substring is `'aba'` - a palindrome of length 3.\n\nNow every right substring is compared against a much stronger left piece.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i1", index: 0 },
                { name: "j1", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "'aba'",
              op: "==",
              right: "'aba'",
              result: "True",
              verdict: "match",
              verdictText: "palindrome",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "3 × 3 = 9",
          body:
            "The best right partner is `'bbb'` at `[3, 5]`, length 3. The two windows do not overlap: the left ends at 2, the right starts at 3.\n\n`3 × 3 = 9` beats 3, so `best = 9`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active", 5: "active" },
              pointers: [
                { name: "j1", index: 2 },
                { name: "i2", index: 3 },
                { name: "j2", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Return 9",
          body:
            "No other pair can beat 9: any two non-overlapping pieces must fit inside 6 characters, and the largest product of two disjoint lengths there is 3 × 3.\n\nReturn `best = 9`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "9",
              sub: '3 × 3, from "aba" and "bbb"',
            },
          ],
        },
      ],
    },
    {
      id: "expand-around-center",
      name: "Expand around center",
      tagline: "Every palindrome grows out of a center - record the longest one at each edge, then split.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "end_at, start_at = [0] * n, [0] * n",
        "for c in range(n):",
        "    for l, r in ((c, c), (c, c + 1)):",
        "        while l >= 0 and r < n and s[l] == s[r]:",
        "            L = r - l + 1",
        "            end_at[r] = max(end_at[r], L)",
        "            start_at[l] = max(start_at[l], L)",
        "            l, r = l - 1, r + 1",
        "left = prefix maxima of end_at",
        "right = suffix maxima of start_at",
        "return max(left[i] * right[i+1] for i in range(n-1))",
      ],
      code: `from itertools import accumulate
def max_product(s):
    n = len(s)
    end_at, start_at = [0] * n, [0] * n
    for c in range(n):
        for l, r in ((c, c), (c, c + 1)):
            while l >= 0 and r < n and s[l] == s[r]:
                L = r - l + 1
                end_at[r] = max(end_at[r], L)
                start_at[l] = max(start_at[l], L)
                l, r = l - 1, r + 1
    left = list(accumulate(end_at, max))
    right = list(accumulate(reversed(start_at), max))[::-1]
    return max(left[i] * right[i + 1] for i in range(n - 1))`,
      steps: [
        {
          title: "Odd center 0: 'a'",
          body:
            "Every palindrome is symmetric around a center: a character for odd lengths, a gap for even ones.\n\nAt `c = 0`, `s[0] == s[0]`, so `'a'` is a palindrome of length `L = 1`. Record it: `end_at[0] = 1` and `start_at[0] = 1`. Expanding further hits the left border, so this center is done.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "active" },
              pointers: [{ name: "l = r", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "1" },
                { name: "end_at[0]", value: "1", state: "new" },
                { name: "start_at[0]", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Odd center 1 grows to 'aba'",
          body:
            "At `c = 1` the first palindrome is `'b'` of length 1. One expansion compares `s[0]` with `s[2]`: both are `'a'`, so a longer palindrome exists.\n\n`L = 2 - 0 + 1 = 3`: record `end_at[2] = 3` and `start_at[0] = max(1, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "both ends match",
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "3", state: "found" },
                { name: "end_at[2]", value: "3", state: "new" },
                { name: "start_at[0]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Odd center 2 grows to 'bab'",
          body:
            "Same story one index over: `'a'` expands into `'bab'` because `s[1] == s[3]`.\n\n`L = 3`, so `end_at[3] = 3` and `start_at[1] = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "l", index: 1 },
                { name: "r", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: "both ends match",
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "3", state: "found" },
                { name: "end_at[3]", value: "3", state: "new" },
                { name: "start_at[1]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Even center 3-4: 'bb'",
          body:
            "Now the gap between indexes 3 and 4: `l = 3, r = 4` and `s[3] == s[4] == 'b'`, so `'bb'` is a palindrome of length 2.\n\nThe next expansion compares `s[2] = 'a'` with `s[5] = 'b'` - mismatch, stop. Record `end_at[4] = 2` and `start_at[3] = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 3: "active", 4: "active", 5: "compare" },
              pointers: [
                { name: "l", index: 3 },
                { name: "r", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: "both ends match",
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "2" },
                { name: "end_at[4]", value: "2", state: "new" },
                { name: "start_at[3]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Odd center 4: 'bbb' reaches the end",
          body:
            "At `c = 4` we get `'b'`, then `s[3] == s[5]` extends it to `'bbb'`, and the next step is out of bounds.\n\nRecord `end_at[5] = 3` and `start_at[3] = max(2, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 3: "active", 4: "active", 5: "active" },
              pointers: [
                { name: "l", index: 3 },
                { name: "r", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "3", state: "found" },
                { name: "end_at[5]", value: "3", state: "new" },
                { name: "start_at[3]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "end_at → left: best ending at or before i",
          body:
            "After all centers, `end_at` holds the longest palindrome ending exactly at each index: `[1, 1, 3, 3, 2, 3]`.\n\nA prefix maximum turns it into `left[i]` - the longest palindrome fully inside `s[0..i]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "end_at",
              values: [1, 1, 3, 3, 2, 3],
              caption: "longest palindrome ending exactly here",
            },
            {
              kind: "array",
              label: "left (prefix max)",
              values: [1, 1, 3, 3, 3, 3],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "longest palindrome fully inside s[0..i]",
            },
          ],
        },
        {
          title: "start_at → right: best starting at or after i",
          body:
            "Symmetrically, `start_at = [3, 3, 1, 3, 2, 1]` and a suffix maximum gives `right[i]` - the longest palindrome fully inside `s[i..n-1]`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "start_at",
              values: [3, 3, 1, 3, 2, 1],
              caption: "longest palindrome starting exactly here",
            },
            {
              kind: "array",
              label: "right (suffix max)",
              values: [3, 3, 3, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "longest palindrome fully inside s[i..n-1]",
            },
          ],
        },
        {
          title: "Multiply across every split",
          body:
            "For a split after index `i`, the two sides are independent, so the best product there is `left[i] × right[i+1]`.\n\nThe products are `[3, 3, 9, 9, 6]` - the maximum is 9 at splits 2 and 3, realised by `'aba'` and `'bbb'`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "left[i] × right[i+1]",
              values: [3, 3, 9, 9, 6],
              states: { 2: "found", 3: "found" },
              caption: "one product per split point",
            },
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "match",
              verdictText: "best product",
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "manacher",
      name: "Manacher",
      tagline: "Compute every maximal palindrome radius in linear time, then sweep for the best split.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "t = '#' + '#'.join(s) + '#'       # one cell per center",
        "p = [0] * len(t); c = r = 0",
        "for i in range(len(t)):",
        "    if i < r: p[i] = min(r - i, p[2*c - i])   # mirror reuse",
        "    while t[i-p[i]-1] == t[i+p[i]+1]:        # expand",
        "        p[i] += 1",
        "    if i + p[i] > r: c, r = i, i + p[i]      # move frontier",
        "end_at, start_at = [0] * n, [0] * n",
        "for i, L in enumerate(p): record L at end_at[right] / start_at[left]",
        "for i from n-2 down to 0: end_at[i] = max(end_at[i], end_at[i+1] - 2)",
        "for i from 1 to n-1: start_at[i] = max(start_at[i], start_at[i-1] - 2)",
        "left, right = prefix max of end_at, suffix max of start_at",
        "return max(left[i] * right[i+1] for i in range(n-1))",
      ],
      code: `from itertools import accumulate
def max_product(s):
    n = len(s)
    t = '#' + '#'.join(s) + '#'
    p, c, r, m = [0] * len(t), 0, 0, len(t)
    for i in range(m):
        if i < r:
            p[i] = min(r - i, p[2 * c - i])
        while i - p[i] - 1 >= 0 and i + p[i] + 1 < m and t[i - p[i] - 1] == t[i + p[i] + 1]:
            p[i] += 1
        if i + p[i] > r:
            c, r = i, i + p[i]
    end_at, start_at = [0] * n, [0] * n
    for i, L in enumerate(p):
        l, rr = i // 2 - L // 2, i // 2 + L // 2 - (i % 2 == 0)
        if L:
            end_at[rr] = max(end_at[rr], L)
            start_at[l] = max(start_at[l], L)
    for i in range(n - 2, -1, -1):
        end_at[i] = max(end_at[i], end_at[i + 1] - 2)
    for i in range(1, n):
        start_at[i] = max(start_at[i], start_at[i - 1] - 2)
    left = list(accumulate(end_at, max))
    right = list(accumulate(reversed(start_at), max))[::-1]
    return max(left[i] * right[i + 1] for i in range(n - 1))`,
      steps: [
        {
          title: "Separators give every center an index",
          body:
            "Manacher inserts a separator between characters: `s = 'ababbb'` becomes `t = '#a#b#a#b#b#b#'`. Odd-length and even-length palindromes are now both centered on a single cell of `t`.\n\n`p[i]` will store the radius at center `i` - which equals the palindrome's length in the original string.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["#", "a", "#", "b", "#", "a", "#", "b", "#", "b", "#", "b", "#"],
              caption: "even indexes are the gaps between letters",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              caption: "the original string, indexes 0-5",
            },
          ],
        },
        {
          title: "Center 3 ('b') expands to 'aba'",
          body:
            "At `i = 3` the character is `'b'`. Compare outward: `t[2] = t[4] = '#'`, then `t[1] = t[5] = 'a'`, then `t[0] = t[6] = '#'` - three matches, so `p[3] = 3`.\n\nThe palindrome is `'aba'` spanning `[0, 2]`, and the frontier becomes `c = 3, r = 6`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "p[3]", value: "3", state: "found" },
                { name: "c", value: "3" },
                { name: "r", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 5 borrows from its mirror",
          body:
            "`i = 5` lies inside the frontier (`5 < r = 6`), so part of its radius is already known: the mirror index is `2·c − i = 1`, and `p[5]` starts at `min(r − i, p[1]) = min(1, 1) = 1`.\n\nExpansion then finds `'bab'` at `[1, 3]`: `p[5] = 3`, and the frontier moves to `c = 5, r = 8`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "l", index: 1 },
                { name: "r", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "mirror", value: "1" },
                { name: "borrowed p[5]", value: "1" },
                { name: "final p[5]", value: "3", state: "found" },
                { name: "c", value: "5" },
                { name: "r", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Even center 8: 'bb'",
          body:
            "`i = 8` is exactly on the frontier, so nothing is borrowed. One expansion matches `t[7] = t[9] = 'b'`, then `t[6] = '#'` matches `t[10] = '#'`, and the next pair is `'a'` vs `'b'`.\n\nSo `p[8] = 2` - the even palindrome `'bb'` at `[3, 4]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 3: "active", 4: "active" },
              pointers: [
                { name: "l", index: 3 },
                { name: "r", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "p[8]", value: "2", state: "found" },
                { name: "c", value: "8" },
                { name: "r", value: "10" },
              ],
            },
          ],
        },
        {
          title: "i = 9 mirrors 7 and grows to 'bbb'",
          body:
            "Inside the new frontier, `p[9]` borrows `p[7] = 1`. Expanding from there: `t[7] = t[11] = 'b'`, then `t[6] = t[12] = '#'` - so `p[9] = 3`, the palindrome `'bbb'` at `[3, 5]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "b", "b"],
              states: { 3: "active", 4: "active", 5: "active" },
              pointers: [
                { name: "l", index: 3 },
                { name: "r", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "mirror", value: "7" },
                { name: "p[9]", value: "3", state: "found" },
                { name: "c", value: "9" },
                { name: "r", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Stamp each radius at its two ends",
          body:
            "Each center contributes its palindrome to `end_at[right end]` and `start_at[left end]`, keeping the maximum. For `'ababbb'` this gives `end_at = [1, 0, 3, 3, 2, 3]` and `start_at = [3, 3, 0, 3, 2, 1]`.\n\nNotice `end_at[5] = 3`: the whole `'bbb'` ends at the last index.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "array", label: "end_at", values: [1, 0, 3, 3, 2, 3] },
            { kind: "array", label: "start_at", values: [3, 3, 0, 3, 2, 1] },
          ],
        },
        {
          title: "Shorter palindromes hide inside longer ones",
          body:
            "`p` only stores the maximal radius per center, so shorter ones are missing: the `'a'` inside `'aba'` ends at index 1, yet `end_at[1] = 0`.\n\nFix it with a trim pass: a palindrome of length `L` ending at `i+1` contains one of length `L − 2` ending at `i`. Walking right to left, `end_at[1] = max(0, 3 − 2) = 1`. The mirror pass does the same for `start_at`, turning `start_at[2] = 0` into `max(0, 3 − 2) = 1`.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "end_at",
              values: [1, 1, 3, 3, 2, 3],
              states: { 1: "found" },
              caption: "index 1 repaired from its right neighbour",
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "from 'aba' ending at 2",
            },
          ],
        },
        {
          title: "Prefix and suffix maxima",
          body:
            "The same two sweeps as before: `left = [1, 1, 3, 3, 3, 3]` is the best palindrome ending at or before `i`, and `right = [3, 3, 3, 3, 2, 1]` the best starting at or after `i`.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "array", label: "left", values: [1, 1, 3, 3, 3, 3] },
            { kind: "array", label: "right", values: [3, 3, 3, 3, 2, 1] },
          ],
        },
        {
          title: "Split at index 2: 3 × 3 = 9",
          body:
            "Try every split: `left[i] × right[i+1]` gives `[3, 3, 9, 9, 6]`. The maximum is 9 - `'aba'` on the left and `'bbb'` on the right.\n\nEvery phase is linear, so the whole algorithm is O(n) - the optimal approach for this problem.",
          pseudoLine: 13,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "left[i] × right[i+1]",
              values: [3, 3, 9, 9, 6],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "match",
              verdictText: "best product",
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

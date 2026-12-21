import type { Lesson } from "../../lib/types";

export const longestPalindromicSubstring: Lesson = {
  question: 5,
  statement:
    "Given a string `s`, return the longest palindromic substring of `s` - the longest contiguous slice that reads the same forwards and backwards.",
  example: {
    input: 's = "babad"',
    output: '"bab"',
    explanation: '"aba" is just as long and also valid; our scans keep the first best they find.',
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "Enumerate all substrings and test each one against its own reverse.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        'best = ""',
        "for i in range(n):",
        "    for j in range(i, n):",
        "        sub = s[i:j+1]",
        "        if sub == sub[::-1] and len(sub) > len(best):",
        "            best = sub",
        "return best",
      ],
      code: `def longest_palindrome(s):
    best = ""
    for i in range(len(s)):
        for j in range(i, len(s)):
            sub = s[i:j + 1]
            if sub == sub[::-1] and len(sub) > len(best):
                best = sub
    return best`,
      steps: [
        {
          title: "i = 0, j = 0: 'b'",
          body:
            "Every substring is fixed by its two ends: start i, end j. For each candidate the test is simple - does it read the same backwards?\n\nFirst candidate: 'b' at [0..0]. Its reverse is 'b', so it is a palindrome and becomes the best so far.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: "palindrome · length 1 > 0",
            },
            { kind: "vars", items: [{ name: "best", value: "'b'", state: "found" }] },
          ],
        },
        {
          title: "'ba' vs 'ab' → no",
          body:
            "j moves right. 'ba' reversed is 'ab', so the equality fails and `best` is untouched.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "'ba'", op: "≠", right: "'ab'", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "'b'" }] },
          ],
        },
        {
          title: "'bab' is a palindrome",
          body:
            "j = 2: the substring is 'bab'. It equals its reverse - a palindrome of length 3.\n\nThe two ends are the pair being compared: s[0] and s[2] are both 'b'.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 2, label: "b = b", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'bab'",
              op: "==",
              right: "'bab'",
              result: "True",
              verdict: "match",
              verdictText: "palindrome · length 3 > 1",
            },
          ],
        },
        {
          title: "best = 'bab'",
          body:
            "Both halves of the condition are true - palindrome and longer than the current best - so the assignment runs.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "best", value: "'bab'", state: "found" }, { name: "best_len", value: "3" }] },
          ],
        },
        {
          title: "i = 0, j → 4: extensions fail",
          body:
            "'baba' reverses to 'abab' and 'babad' to 'dabab' - neither matches. No substring starting at 0 can beat 'bab'.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "active", 4: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "'babad'", op: "≠", right: "'dabab'", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "'bab'" }] },
          ],
        },
        {
          title: "i = 1: 'aba' ties at 3",
          body:
            "The next start finds 'aba' - a palindrome of length 3. But the update needs a strictly longer one: 3 > 3 is false, so best stays 'bab'.\n\nOnly a length 4 or 5 palindrome could replace it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 1: "compare", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 1, to: 3 },
              connectors: [{ from: 1, to: 3, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "strict > keeps the first best" },
          ],
        },
        {
          title: "Return 'bab'",
          body:
            "The remaining starts (i = 2, 3, 4) produce nothing longer. The answer is the best substring kept.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "'bab'", sub: "length 3 · first longest found" },
          ],
        },
      ],
    },
    {
      id: "expand-around-center",
      name: "Expand around center",
      tagline: "For every possible middle, walk outward while the ends match.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "expand(l, r): grow while l >= 0, r < n, s[l] == s[r]; return length",
        "best_start, best_len = 0, 0",
        "for i in range(n):",
        "    odd = expand(i, i)",
        "    even = expand(i, i + 1)",
        "    length = max(odd, even)",
        "    if length > best_len:",
        "        best_len = length",
        "        best_start = i - (length - 1) // 2",
        "return s[best_start:best_start + best_len]",
      ],
      code: `def longest_palindrome(s):
    def expand(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        return right - left - 1

    best_start, best_len = 0, 0
    for i in range(len(s)):
        odd = expand(i, i)
        even = expand(i, i + 1)
        length = max(odd, even)
        if length > best_len:
            best_len = length
            best_start = i - (length - 1) // 2
    return s[best_start:best_start + best_len]`,
      steps: [
        {
          title: "Two centers per index",
          body:
            "A palindrome is symmetric around its middle. For each index i there are two middles to try: i itself (odd length) and the gap between i and i+1 (even length).\n\n`expand` walks outward while the two characters match, then returns the length it reached. Start with an empty best.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best_start", value: "0" }, { name: "best_len", value: "0" }] },
          ],
        },
        {
          title: "i = 0: odd center → 1",
          body:
            "Center on s[0] = 'b': it matches itself, then the left side runs off the string. Length 1.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "active" },
              pointers: [{ name: "center", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "odd", value: "1" }] },
          ],
        },
        {
          title: "i = 0: even center → 0",
          body:
            "The even center sits between 0 and 1: 'b' vs 'a' - mismatch on the very first comparison, so the length is 0.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "b ≠ a", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "even", value: "0" }] },
          ],
        },
        {
          title: "1 > 0 → best = 'b'",
          body:
            "max(odd, even) = 1 beats the empty best. Record it: best_len = 1 and best_start = 0 - (1 - 1) // 2 = 0.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best_len", value: "1", state: "found" }, { name: "best_start", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 'bab' from the odd center",
          body:
            "Center on s[1] = 'a' and walk outward: s[0] = 'b' matches s[2] = 'b', then the left side runs out. Length = 3.\n\nThe ends being compared are connected - this is the radius growing.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "center", index: 1 }],
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 2, label: "b = b", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "odd", value: "3" }] },
          ],
        },
        {
          title: "i = 1: even center → 0",
          body: "The gap between 1 and 2 sees 'a' vs 'b' - mismatch, length 0.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "a ≠ b", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "even", value: "0" }] },
          ],
        },
        {
          title: "3 > 1 → best = 'bab'",
          body:
            "The max is 3, which beats 1. Update both values: best_len = 3 and best_start = 1 - (3 - 1) // 2 = 0.\n\nThe start formula steps back half the radius from the center - that is where the palindrome begins.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdict: "match" },
            { kind: "calc", left: "1", op: "−", right: "(3 − 1) // 2", result: "0" },
            { kind: "vars", items: [{ name: "best_len", value: "3", state: "found" }, { name: "best_start", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 'aba' is also 3",
          body:
            "Center 2 grows to 'aba' - length 3 again. 3 > 3 is false, so the best stays 'bab'. Ties never replace.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 1: "compare", 2: "active", 3: "compare" },
              pointers: [{ name: "center", index: 2 }],
              window: { from: 1, to: 3 },
              connectors: [{ from: 1, to: 3, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False" },
          ],
        },
        {
          title: "Return 'bab'",
          body:
            "Centers 3 and 4 cannot exceed 3. Slice the best window: s[0:3] = 'bab'.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "'bab'", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "manacher",
      name: "Manacher",
      tagline: "Reuse the radius of a mirrored center to skip comparisons you already did.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        't = "^#" + "#".join(s) + "#$"',
        "p = [0] * len(t); center = right = 0",
        "for i in range(1, len(t) - 1):",
        "    mirror = 2 * center - i",
        "    if i < right: p[i] = min(right - i, p[mirror])",
        "    while t[i + 1 + p[i]] == t[i - 1 - p[i]]: p[i] += 1",
        "    if i + p[i] > right: center, right = i, i + p[i]",
        "max_i = argmax(p)",
        "start = (max_i - 1 - p[max_i]) // 2",
        "return s[start:start + p[max_i]]",
      ],
      code: `def longest_palindrome(s):
    t = "^#" + "#".join(s) + "#$"
    p = [0] * len(t)
    center = right = 0
    for i in range(1, len(t) - 1):
        mirror = 2 * center - i
        if i < right:
            p[i] = min(right - i, p[mirror])
        while t[i + 1 + p[i]] == t[i - 1 - p[i]]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]
    max_i = 0
    for i in range(1, len(t) - 1):
        if p[i] > p[max_i]:
            max_i = i
    start = (max_i - 1 - p[max_i]) // 2
    return s[start:start + p[max_i]]`,
      steps: [
        {
          title: "Preprocess: ^#b#a#b#a#d#$",
          body:
            "Insert a '#' between every character (and around the ends) so every palindrome - odd or even - has an odd-length center in `t`. The '^' and '$' sentinels stop the expansion at the ends without bounds checks.\n\n`p[i]` will store the radius at i, and [center, right] is the rightmost palindrome found so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
            },
            { kind: "vars", items: [{ name: "center", value: "0" }, { name: "right", value: "0" }] },
          ],
        },
        {
          title: "Warm-up: i = 2 gives p[2] = 1",
          body:
            "i = 1 finds no ring: p[1] = 0, so the box becomes center 1, right 1. At i = 2 the two '#' around 'b' match: p[2] = 1 and the box grows to center 2, right 3.\n\nNow the interesting part - i = 4.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
              states: { 1: "visited", 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }, { name: "right", index: 3, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "center", value: "2" },
                { name: "right", value: "3" },
                { name: "p[2]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 4: mirror = 2·2 − 4 = 0",
          body:
            "The mirror index is i's reflection inside the box: mirror = 2·center - i = 0.\n\nBut i = 4 is outside the box (4 >= right = 3), so its palindrome is not guaranteed to be mirrored - start from radius 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
              pointers: [
                { name: "i", index: 4 },
                { name: "mirror", index: 0, tone: "mint" },
                { name: "right", index: 3, tone: "muted" },
              ],
            },
            { kind: "calc", left: "2 × 2", op: "−", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "reuse", value: "no (i >= right)" }] },
          ],
        },
        {
          title: "Expand at i = 4: radius 3",
          body:
            "Compare outward one ring at a time: t[5] = t[3] = '#', t[6] = t[2] = 'b', t[7] = t[1] = '#'. The next pair is 'a' vs '^' - a sentinel mismatch - so the radius stops at 3.\n\nEach connected pair is one successful comparison.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
              states: {
                1: "visited",
                2: "visited",
                3: "visited",
                4: "active",
                5: "visited",
                6: "visited",
                7: "visited",
              },
              pointers: [{ name: "i", index: 4 }],
              connectors: [
                { from: 5, to: 3, label: "# = #", tone: "mint" },
                { from: 6, to: 2, label: "b = b", tone: "mint" },
                { from: 7, to: 1, label: "# = #", tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "p[4]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "New box: right = 4 + 3 = 7",
          body:
            "i + p[i] = 7 is farther right than the old edge 3, so the box recenters on i: center = 4, right = 7.\n\nAnything inside [center - (right - center), right] can now be reused by mirror lookups.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
              states: { 4: "found" },
              pointers: [{ name: "center", index: 4 }, { name: "right", index: 7, tone: "mint" }],
              window: { from: 1, to: 7 },
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "too-big", verdictText: "7 > old right 3" },
          ],
        },
        {
          title: "i = 6: reuse the mirror p[2] = 1",
          body:
            "mirror = 2·4 - 6 = 2, and i = 6 is inside the box (6 < 7). The mirror's radius is 1, and the box edge allows right - i = 1 - so p[6] starts at min(1, 1) = 1 without comparing any characters.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
              states: { 2: "compare", 6: "active" },
              pointers: [
                { name: "i", index: 6 },
                { name: "mirror", index: 2, tone: "mint" },
                { name: "right", index: 7, tone: "muted" },
              ],
            },
            { kind: "calc", left: "2 × 4", op: "−", right: "6", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "right − i", value: "1" },
                { name: "p[mirror]", value: "1" },
                { name: "p[6]", value: "min(1, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Extend i = 6 to radius 3",
          body:
            "Starting from 1, keep comparing: t[8] = t[4] = 'a', t[9] = t[3] = '#', then t[10] = 'd' vs t[2] = 'b' stops. p[6] = 3.\n\n6 + 3 = 9 > 7, so the box moves to center 6, right 9.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
              states: { 3: "visited", 4: "visited", 6: "active", 8: "visited", 9: "visited" },
              pointers: [{ name: "i", index: 6 }],
              connectors: [
                { from: 8, to: 4, label: "a = a", tone: "mint" },
                { from: 9, to: 3, label: "# = #", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p[6]", value: "3", state: "found" },
                { name: "center", value: "6" },
                { name: "right", value: "9" },
              ],
            },
          ],
        },
        {
          title: "i = 8: the box edge clamps to 1",
          body:
            "mirror = 2·6 - 8 = 4 and p[4] = 3 - but i is only 1 away from the right edge (9 - 8 = 1). We may only trust the overlap, so p[8] = min(1, 3) = 1.\n\nThe next comparison t[10] = 'd' vs t[6] = 'b' fails immediately, so 1 is final. Without the min we would have wrongly claimed a radius of 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "b", "#", "a", "#", "b", "#", "a", "#", "d", "#", "$"],
              states: { 4: "compare", 8: "active" },
              pointers: [
                { name: "i", index: 8 },
                { name: "mirror", index: 4, tone: "mint" },
                { name: "right", index: 9, tone: "muted" },
              ],
            },
            { kind: "calc", left: "right − i", op: "=", right: "9 − 8", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "p[mirror]", value: "3" },
                { name: "p[8]", value: "min(1, 3) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Scan p: the largest radius is p[4] = 3",
          body:
            "After the loop every radius is known. The biggest is 3, first reached at index 4 - a radius-3 palindrome centered there.\n\np[6] is also 3, but the scan keeps the first maximum.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "bars",
              label: "p (radius at each index of t)",
              values: [0, 0, 1, 0, 3, 0, 3, 0, 1, 0, 1, 0, 0],
              states: { 4: "found", 6: "visited" },
              pointers: [{ name: "max_i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "max_i", value: "4", state: "found" }] },
          ],
        },
        {
          title: "start = (4 − 1 − 3) // 2 = 0",
          body:
            "The radius counts characters in `t`; converting back to `s` is (max_i - 1 - p[max_i]) // 2 = (4 - 1 - 3) // 2 = 0. The answer is s[0 : 0 + 3].",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "(4 − 1 − 3)", op: "//", right: "2", result: "0" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
          ],
        },
        {
          title: "Return 'bab'",
          body:
            "Manacher touches each transformed index once, and the while loop's total work is bounded by the right edge moving forward - so the whole scan is O(n).",
          pseudoLine: 10,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "'bab'", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const implementStrstr: Lesson = {
  question: 28,
  statement:
    "Given two strings `haystack` and `needle`, return the index of the first occurrence of `needle` in `haystack`, or `-1` if `needle` is not part of `haystack`. This is the classic `strStr()` function.",
  example: {
    input: 'haystack = "hello", needle = "ll"',
    output: "2",
    explanation: '"ll" first occurs at index 2 of "hello".',
  },
  tags: ["String", "Two Pointers", "String Matching"],
  approaches: [
    {
      id: "every-start",
      name: "Try every start",
      tagline: "Line the needle up at each index and compare slices - return the first exact match.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "n, m = len(haystack), len(needle)",
        "for i in range(n - m + 1):",
        "    if haystack[i : i + m] == needle:",
        "        return i",
        "return -1",
      ],
      code: `def str_str(haystack, needle):
    n, m = len(haystack), len(needle)
    for i in range(n - m + 1):
        if haystack[i : i + m] == needle:
            return i
    return -1`,
      steps: [
        {
          title: "Only n − m + 1 windows fit",
          body:
            "A needle of length `m = 2` can start at 0, 1, 2 or 3 inside `n = 5` - at 4 it would run past the end.\n\nThat is `n − m + 1 = 5 − 2 + 1 = 4` candidate starts. The loop simply tries them all, left to right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              caption: "n = 5 characters",
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              caption: "m = 2 characters",
            },
            {
              kind: "calc",
              label: "windows that fit",
              left: "5 − 2",
              op: "+",
              right: "1",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "m", value: "2" },
                { name: "i", value: "0…3" },
              ],
            },
          ],
        },
        {
          title: 'i = 0: "he" vs "ll"',
          body:
            'Slice exactly `m` characters: `haystack[0 : 2]` = `"he"`. Compare it with `needle = "ll"`.\n\nThe first pair already differs - `h` vs `l` - so the slices are not equal and `i` moves on.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
              caption: 'haystack[0 : 2] = "he"',
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"he"' },
                { name: "needle", value: '"ll"' },
                { name: "equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'i = 1: "el" vs "ll"',
          body:
            'Slide the window one cell right: `haystack[1 : 3]` = `"el"`. Again compare with `"ll"`.\n\n`e` vs `l` differs, so this window fails too. The window width never changes - only its start.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "muted", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
              caption: 'haystack[1 : 3] = "el"',
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"el"' },
                { name: "needle", value: '"ll"' },
                { name: "equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'i = 2: "ll" == "ll" → match',
          body:
            'Now `haystack[2 : 4]` = `"ll"`, exactly the needle. Both characters line up: `l = l` and `l = l`.\n\nThe condition is true, so the next line returns the window start.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
              window: { from: 2, to: 3 },
              caption: 'haystack[2 : 4] = "ll"',
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"ll"' },
                { name: "needle", value: '"ll"' },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return i = 2",
          body:
            'The match starts at index 2, so return `2`. Had no window matched, the loop would end and `return -1` would answer "not found".\n\nEach window compares up to `m` characters and there are up to `n − m + 1` windows - that is the O(n · m) worst case.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: 'needle "ll" starts at index 2' },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash (Rabin-Karp)",
      tagline: "Fingerprint every window as one number and update it in O(1) while sliding.",
      time: "O(n + m) average",
      space: "O(1)",
      pseudocode: [
        "n, m = len(haystack), len(needle)",
        "if m == 0: return 0",
        "base, mod = 26, 10**9 + 7",
        "target = hash(needle)",
        "window = hash(haystack[:m])",
        "high = base ** (m - 1)",
        "for i in range(n - m + 1):",
        "    if window == target and haystack[i:i+m] == needle:",
        "        return i",
        "    if i + m < n:",
        "        window = (window - hash(haystack[i]) * high) * base + hash(haystack[i+m])",
        "        window %= mod",
        "return -1",
      ],
      code: `def str_str(haystack, needle):
    n, m = len(haystack), len(needle)
    if m == 0:
        return 0
    base, mod = 26, 10**9 + 7
    target = 0
    for ch in needle:
        target = (target * base + ord(ch) - 96) % mod
    window = 0
    for ch in haystack[:m]:
        window = (window * base + ord(ch) - 96) % mod
    high = base ** (m - 1)
    for i in range(n - m + 1):
        if window == target and haystack[i : i + m] == needle:
            return i
        if i + m < n:
            window = ((window - (ord(haystack[i]) - 96) * high) * base
                      + ord(haystack[i + m]) - 96) % mod
    return -1`,
      steps: [
        {
          title: "Hash the needle: 12 × 26 + 12",
          body:
            "Map letters to numbers `a = 1, …, z = 26`, so `'l' = 12`. A string of length `m` becomes a base-26 number: `c0·26^(m−1) + c1·26^(m−2) + …`.\n\nFor `needle = \"ll\"`: `12·26 + 12 = 324`. That single number is the fingerprint every window is compared against.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "calc",
              label: "hash(needle)",
              left: "12 × 26",
              op: "+",
              right: "12",
              result: "324",
            },
            { kind: "vars", items: [{ name: "target", value: "324", state: "found" }] },
          ],
        },
        {
          title: "Hash the first window: 8 × 26 + 5",
          body:
            "`'h' = 8` and `'e' = 5`, so the first window `\"he\"` hashes to `8·26 + 5 = 213`.\n\n`high = 26^(m−1) = 26` is the place value of the leftmost character - the weight we remove when the window slides.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
              caption: 'first window = "he"',
            },
            {
              kind: "calc",
              label: "hash(window)",
              left: "8 × 26",
              op: "+",
              right: "5",
              result: "213",
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: "213" },
                { name: "high", value: "26^(2−1) = 26" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 213 ≠ 324 → no match",
          body:
            "Compare the fingerprints: `213 ≠ 324`. The window cannot possibly equal the needle, so we skip the character-by-character check entirely.\n\nThat is the whole speed-up: most windows are rejected by one integer comparison.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "window == target?", left: "213", op: "==", right: "324", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "window", value: "213" },
                { name: "target", value: "324" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Slide: drop the leaving character",
          body:
            "To slide one step, remove the contribution of the character that leaves: it is `'h' = 8` at the highest place, so subtract `8 × 26 = 208` from the window hash.\n\nEvery other character keeps its relative weight - that is why no re-scan is needed.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 1, to: 2 },
              connectors: [{ from: 0, to: 2, label: "slide", tone: "amber" }],
              caption: "drop index 0, add index 2",
            },
            { kind: "calc", label: "leaving contribution", left: "8", op: "×", right: "26", result: "208" },
            { kind: "vars", items: [{ name: "high", value: "26" }, { name: "leaving", value: "'h' = 8" }] },
          ],
        },
        {
          title: 'Shift and add: window = 142 ("el")',
          body:
            "First `213 − 208 = 5`, the hash of the remaining `'e'`. Then shift one base-26 digit (`× 26`) and add the entering `'l' = 12`: `5 × 26 + 12 = 142`.\n\nThree cheap operations replace hashing two characters from scratch.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "out", 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
              caption: 'new window = "el"',
            },
            { kind: "calc", left: "213", op: "−", right: "208", result: "5" },
            { kind: "calc", label: "shift + add", left: "5 × 26", op: "+", right: "12", result: "142" },
            { kind: "vars", items: [{ name: "window", value: "142", state: "new" }] },
          ],
        },
        {
          title: "i = 1: 142 ≠ 324 → no match",
          body:
            "The hash moved with the window, so the comparison is again a single `142 ≠ 324`.\n\nNo letters were compared - the fingerprint already says no.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "window == target?", left: "142", op: "==", right: "324", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "window", value: "142" },
                { name: "target", value: "324" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Slide again: 142 → 324",
          body:
            "Leaving is `'e' = 5`, weighted `5 × 26 = 130`: `142 − 130 = 12`. Then shift and add the new `'l' = 12`: `12 × 26 + 12 = 324`.\n\nThe fingerprint now equals the needle fingerprint - but that is not proof yet.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 1: "out", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 2, to: 3 },
              connectors: [{ from: 1, to: 3, label: "slide", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "×", right: "26", result: "130" },
            { kind: "calc", left: "142", op: "−", right: "130", result: "12" },
            { kind: "calc", label: "shift + add", left: "12 × 26", op: "+", right: "12", result: "324" },
          ],
        },
        {
          title: "i = 2: 324 == 324 → verify letters",
          body:
            'Equal hashes do not prove equal strings - different strings can collide. So the `and` checks the real characters: `haystack[2 : 4] == "ll" == needle`.\n\nBoth conditions are true now.',
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              label: "hashes equal → verify",
              left: "324",
              op: "==",
              right: "324",
              result: "True",
              verdict: "match",
            },
            {
              kind: "vars",
              items: [
                { name: "haystack[2 : 4]", value: '"ll"' },
                { name: "needle", value: '"ll"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return i = 2",
          body:
            "Return the window start `i = 2`. Every window was hashed with O(1) work, so the scan is O(n + m) on average - O(n · m) only if hashes collide again and again.\n\nThe `% mod` keeps the hash small; with `mod = 10^9 + 7` collisions are rare.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n + m) average · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "KMP (prefix table)",
      tagline: "Precompute how much of the needle survives a mismatch, so the haystack is read only once.",
      time: "O(n + m)",
      space: "O(m)",
      pseudocode: [
        "if not needle: return 0",
        "lps = [0] * len(needle)     # longest proper prefix that is also a suffix",
        "fill lps by matching needle against itself",
        "j = 0                      # needle characters matched so far",
        "for i, ch in enumerate(haystack):",
        "    while j > 0 and ch != needle[j]:",
        "        j = lps[j - 1]      # fall back, keep i",
        "    if ch == needle[j]:",
        "        j += 1",
        "    if j == len(needle):",
        "        return i - j + 1",
        "return -1",
      ],
      code: `def str_str(haystack, needle):
    if not needle:
        return 0
    lps, j = [0] * len(needle), 0
    for i in range(1, len(needle)):
        while j > 0 and needle[i] != needle[j]:
            j = lps[j - 1]
        if needle[i] == needle[j]:
            j += 1
        lps[i] = j
    j = 0
    for i, ch in enumerate(haystack):
        while j > 0 and ch != needle[j]:
            j = lps[j - 1]
        if ch == needle[j]:
            j += 1
        if j == len(needle):
            return i - j + 1
    return -1`,
      steps: [
        {
          title: 'Prefix table for "ll"',
          body:
            "`lps[i]` = length of the longest proper prefix of `needle[:i+1]` that is also a suffix of it. `lps[0] = 0` always.\n\nAt `i = 1`: `needle[1] = 'l'` equals `needle[0] = 'l'`, so the matching prefix grows to 1 → `lps[1] = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "compare", tone: "amber" }],
            },
            { kind: "calc", label: "needle[1] vs needle[0]", left: '"l"', op: "==", right: '"l"', result: "True" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1", state: "new" },
                { name: "lps", value: "[0, 1]" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'h' vs 'l' → mismatch",
          body:
            "Scan the haystack with `i` and keep `j` = how many needle characters matched so far. Compare `ch = 'h'` with `needle[j] = needle[0] = 'l'`.\n\nNot equal. Since `j = 0`, the while loop has nothing to fall back to: `j` stays 0 and `i` advances.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: '"h"', op: "==", right: '"l"', result: "False" },
            { kind: "vars", items: [{ name: "j", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 'e' vs 'l' → mismatch",
          body:
            "`'e'` is compared with `needle[0] = 'l'` - not equal again, and `j` is still 0.\n\nSo far no character of the needle has been matched; the scan just walks on.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: '"e"', op: "==", right: '"l"', result: "False" },
            { kind: "vars", items: [{ name: "j", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 'l' matches → j = 1",
          body:
            "`'l'` equals `needle[0]` - the first needle character is matched, so `j` becomes 1.\n\nThe next haystack character must now match `needle[1]`, not `needle[0]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: '"l"', op: "==", right: '"l"', result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "j", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "i = 3: second 'l' → j = 2 = m",
          body:
            "`'l'` equals `needle[1]`, so `j` becomes 2 - the whole needle is matched.\n\nThe next check `j == len(needle)` is true, so the function returns on the following line.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "needle",
              chars: true,
              values: ["l", "l"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: '"l"', op: "==", right: '"l"', result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "j", value: "2 = m", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The full needle was matched ending at `i = 3`, so it starts at `i − j + 1 = 3 − 2 + 1 = 2`.\n\nOn a mismatch after a partial match, KMP sets `j = lps[j − 1]` instead of restarting - for `needle = \"abab\"` after `\"aba\"`, a wrong character would fall back to `j = lps[2] = 1`. The haystack character is never re-read, so the whole scan is O(n + m).",
          pseudoLine: 11,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why the prefix table helps",
            text: "The lps entry says how long a needle prefix is still matched after a failure, so no haystack character needs to be compared twice.",
          },
          visual: [
            {
              kind: "array",
              label: "haystack",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 2: "found", 3: "found" },
            },
            { kind: "calc", label: "start index", left: "3 − 2", op: "+", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "O(n + m) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};

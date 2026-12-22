import type { Lesson } from "../../lib/types";

export const repeatedStringMatch: Lesson = {
  question: 686,
  statement:
    "Given two strings `a` and `b`, return the minimum number of times `a` must be repeated so that `b` is a substring of the repeated string - or `-1` if `b` can never appear. For example, repeating `a = \"abcd\"` three times gives \"abcdabcdabcd\", which contains `b = \"cdabcdab\"`.",
  example: {
    input: 'a = "abcd", b = "cdabcdab"',
    output: "3",
    explanation:
      '"abcdabcdabcd" contains "cdabcdab" starting at index 2, while one or two repeats do not.',
  },
  tags: ["String", "String Matching"],
  approaches: [
    {
      id: "brute-align",
      name: "Brute force alignment",
      tagline: "Slide b along the infinite repetition of a, compare character by character, and count the blocks the match spans.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "for shift in 0..n-1:              # alignment inside one block",
        "    matched = True",
        "    for i in 0..m-1:",
        "        if a[(shift+i) % n] != b[i]:",
        "            matched = False; break",
        "    if matched:",
        "        return ceil((shift + m) / n)",
        "return -1",
      ],
      code: `def repeated_string_match(a, b):
    n = len(a)
    for shift in range(n):
        matched = True
        for i in range(len(b)):
            if a[(shift + i) % n] != b[i]:
                matched = False
                break
        if matched:
            return (shift + len(b) + n - 1) // n
    return -1`,
      steps: [
        {
          title: "Match against a repeated forever",
          body:
            "If `b` appears somewhere in `a * k`, shifting that occurrence left by whole blocks gives an occurrence that starts inside the first block. So only the `shift = 0..n-1` alignments matter.\n\nFor each shift, compare `b` character by character with `a[(shift + i) % n]` - the infinite repetition of a.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["a", "b", "c", "d"] },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
            },
            {
              kind: "vars",
              items: [
                { name: "n = len(a)", value: "4" },
                { name: "m = len(b)", value: "8" },
              ],
            },
          ],
        },
        {
          title: "shift = 0: 'a' vs 'c' → mismatch",
          body:
            "First comparison: `a[0] = 'a'` against `b[0] = 'c'`. Not equal, so `matched = False` and the inner loop breaks - the remaining 7 characters are never compared.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "a[0]", value: "'a'" },
                { name: "b[0]", value: "'c'" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "shift = 1: 'b' vs 'c' → mismatch",
          body:
            "Shift the alignment by one: now `a[1] = 'b'` is compared with `b[0] = 'c'`. Mismatch again, so shift moves on to 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "out", 1: "compare" },
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "a[1]", value: "'b'" },
                { name: "b[0]", value: "'c'" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "shift = 2: all 8 characters match",
          body:
            "Align `b` starting at index 2: the stream reads `c d a b c d a b`, exactly `b`. Every one of the 8 comparisons succeeds, the loop ends without a break, and `matched` stays True.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a repeated",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d", "a", "b"],
              window: { from: 2, to: 9 },
              states: { 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "compare", 7: "compare", 8: "compare", 9: "compare" },
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "comparisons", value: "8 / 8", state: "found" }] },
          ],
        },
        {
          title: "How many repeats does the match need?",
          body:
            "The match covers indices 2..9, so the built string must hold at least 10 characters. Blocks are 4 long: `(2 + 8 + 4 - 1) // 4 = 13 // 4 = 3`.\n\nTwo blocks give only 8 characters - too short - so 3 is the minimum.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "//",
              right: "4",
              result: "3",
              verdict: "match",
              verdictText: "ceil((2 + 8) / 4) = 3 blocks",
            },
            {
              kind: "vars",
              items: [
                { name: "a * 2", value: "8 chars < 10" },
                { name: "a * 3", value: "12 chars ≥ 10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The first matching shift gives the smallest repeat count, because the needed length `shift + m` only grows with shift. Return 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "3", sub: '"abcdabcdabcd"' }],
        },
      ],
    },
    {
      id: "repeat-until-long-enough",
      name: "Repeat until long enough",
      tagline: "Compute q = ceil(len(b)/len(a)) first, then only two candidates can ever work: q and q + 1.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "q = ceil(len(b) / len(a))",
        "for k in (q, q + 1):",
        "    if b is a substring of a * k:",
        "        return k",
        "return -1",
      ],
      code: `def repeated_string_match(a, b):
    q = (len(b) + len(a) - 1) // len(a)
    for k in (q, q + 1):
        if b in a * k:
            return k
    return -1`,
      steps: [
        {
          title: "Length first: q = ceil(8 / 4) = 2",
          body:
            "Before searching anything, compute the smallest number of blocks that can even contain `b`: `q = (8 + 4 - 1) // 4 = 11 // 4 = 2`.\n\nA one-block string has 4 characters - far too short for an 8-character `b` - so the search starts at k = 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              left: "11",
              op: "//",
              right: "4",
              result: "2",
              verdictText: "(8 + 4 − 1) // 4 = ceil(8 / 4)",
            },
            {
              kind: "vars",
              items: [
                { name: "len(a)", value: "4" },
                { name: "len(b)", value: "8" },
              ],
            },
          ],
        },
        {
          title: 'k = 2: "abcdabcd" does not contain b',
          body:
            "`a * 2 = \"abcdabcd\"` has exactly 8 characters, so only starts 0 and 1 exist. Start 0 reads \"abcdabcd\" and start 1 reads \"bcdabcda\"; neither equals \"cdabcdab\" - both differ at the very first character (a/b vs c).\n\nSo k = 2 is out.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "a * 2",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
            },
            {
              kind: "vars",
              items: [
                { name: "window @ 0", value: "abcdabcd" },
                { name: "window @ 1", value: "bcdabcda" },
                { name: "found?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Why check q + 1 too?",
          body:
            "A match can straddle blocks: it may begin near the end of block q and finish in the next one. One extra repeat always covers that spill.\n\nAnd if `a * (q + 1)` fails, no longer string can succeed - alignments repeat every n characters - which is why the loop stops at two candidates.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "a repeated",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d", "a", "b"],
              window: { from: 2, to: 9 },
              caption: "a match starting at index 2 spills into the 3rd block",
            },
            { kind: "vars", items: [{ name: "k", value: "2 → 3" }] },
          ],
        },
        {
          title: "k = 3: found at index 2",
          body:
            "`a * 3 = \"abcdabcdabcd\"` contains `b`: starting at index 2 it reads `c d a b c d a b`. `b in a * 3` is True, so return 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "a * 3",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d", "a", "b", "c", "d"],
              window: { from: 2, to: 9 },
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "found at", value: "index 2", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "3 repeats is the minimum. Had `a * (q + 1)` failed too, the method would return -1 - for example `a = \"abc\", b = \"ac\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "minimum repeats" }],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash",
      tagline: "Compare one hash per alignment instead of m characters, and slide the window hash in O(1).",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "M, p = 10**9 + 7, 113                # modulus, base",
        "target = hash(b)                    # polynomial hash",
        "h = hash(a[0..m))                   # first window",
        "for shift in 0..n-1:",
        "    if h == target and chars match:",
        "        return ceil((shift + m) / n)",
        "    h = ((h - out * p^(m-1)) * p + in) % M",
        "return -1",
      ],
      code: `def repeated_string_match(a, b):
    n, m = len(a), len(b)
    def matches(shift):
        return all(a[(shift + i) % n] == b[i] for i in range(m))
    M, p = 10**9 + 7, 113
    power = pow(p, m - 1, M)
    target = 0
    for c in b:
        target = (target * p + ord(c)) % M
    h = 0
    for i in range(m):
        h = (h * p + ord(a[i % n])) % M
    for shift in range(n):
        if h == target and matches(shift):
            return (shift + m + n - 1) // n
        h = ((h - ord(a[shift % n]) * power) * p + ord(a[(shift + m) % n])) % M
    return -1`,
      steps: [
        {
          title: "Fingerprint b with a hash",
          body:
            "Comparing 8 characters per alignment is what makes the brute force slow. A polynomial hash squeezes a whole string into one number: `h = c₀·p⁷ + c₁·p⁶ + ... + c₇·p⁰`, all mod M.\n\nBuilt left to right that is just `h = h * p + ord(c)`, which gives `target = 552092300` for b.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "113" },
                { name: "M", value: "10⁹ + 7" },
                { name: "target", value: "552092300", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Hash the first window: 727707188",
          body:
            "The first window is `a∞[0..8) = \"abcdabcd\"`. The same recurrence over those 8 characters gives `h = 727707188`.\n\nCompare with the target: `727707188 ≠ 552092300`, so shift 0 is rejected without comparing a single character.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a repeated",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d", "a", "b"],
              window: { from: 0, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "727707188" },
                { name: "target", value: "552092300" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Slide to shift 1: remove 'a', add 'a'",
          body:
            "Slide the window one position: drop the leaving character `a[0] = 'a'` and add the entering one `a[8 % 4] = 'a'` - same letter here, different position. With `p⁷ = 546397997` precomputed:\n\n`h = ((727707188 − 97·546397997) · 113 + 97) mod M = 162508573` - still not the target.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "a repeated",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d", "a", "b"],
              window: { from: 1, to: 8 },
            },
            {
              kind: "vars",
              items: [
                { name: "power = p⁷ mod M", value: "546397997" },
                { name: "h", value: "162508573", state: "active" },
                { name: "h == target?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Slide to shift 2: 552092300 = target",
          body:
            "One more slide: leave `a[1] = 'b'`, enter `a[9 % 4] = 'b'`, and `h = 552092300`.\n\nNow `h == target`. But equal hashes are only a maybe - different strings can collide - so the next step still has to verify the characters.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "a repeated",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d", "a", "b"],
              window: { from: 2, to: 9 },
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "552092300", state: "found" },
                { name: "target", value: "552092300" },
                { name: "hash equal?", value: "yes → verify chars", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Verify: 8 of 8 characters match",
          body:
            "`matches(2)` runs the honest comparison: c=c, d=d, a=a, b=b, c=c, d=d, a=a, b=b. All agree, so this is a real match and not a collision.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "a repeated",
              chars: true,
              values: ["a", "b", "c", "d", "a", "b", "c", "d", "a", "b"],
              window: { from: 2, to: 9 },
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "a", "b", "c", "d", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "verified", value: "8 / 8", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The span 2..9 needs `(2 + 8 + 4 - 1) // 4 = 13 // 4 = 3` repeats. Return 3.\n\nEach shift costs O(1) hash work instead of O(m) comparisons, so the scan is O(n + m) time - and O(1) space, since no string is ever built.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "//",
              right: "4",
              result: "3",
              verdict: "match",
              verdictText: "ceil((2 + 8) / 4) = 3 blocks",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

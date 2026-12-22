import type { Lesson } from "../../lib/types";

export const maxProductOfTwoPalindromicSubsequences: Lesson = {
  question: 2002,
  statement:
    "Given a string `s`, return the maximum product of the lengths of two non-overlapping palindromic subsequences of `s`. The two subsequences must use disjoint sets of indices, and both must be non-empty.",
  example: {
    input: 's = "leetcodecom"',
    output: "9",
    explanation:
      'The subsequences "ete" (indices 1, 3, 7) and "coc" (indices 4, 5, 8) each have length 3, so the product is 3 × 3 = 9.',
  },
  tags: ["String", "Dynamic Programming", "Bitmask", "Backtracking"],
  approaches: [
    {
      id: "all-mask-pairs",
      name: "Brute force mask pairs",
      tagline: "Try every subsequence as a mask, then every submask of what is left.",
      time: "O(3^n · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for mask in range(1, 1 << n):",
        "    if not is_palindrome(mask): continue",
        "    rest = full ^ mask",
        "    sub = rest",
        "    while sub:",
        "        if is_palindrome(sub):",
        "            best = max(best, popcount(mask) * popcount(sub))",
        "        sub = (sub - 1) & rest",
        "return best",
      ],
      code: `def max_product(s):
    n = len(s)
    full = (1 << n) - 1

    def is_pal(mask):
        sub = [s[i] for i in range(n) if mask >> i & 1]
        return sub == sub[::-1]

    best = 0
    for mask in range(1, 1 << n):
        if not is_pal(mask):
            continue
        rest = full ^ mask
        sub = rest
        while sub:
            if is_pal(sub):
                best = max(best, bin(mask).count("1") * bin(sub).count("1"))
            sub = (sub - 1) & rest
    return best`,
      steps: [
        {
          title: "Every subsequence is a bitmask",
          body:
            'For `s = "bb"` (n = 2) a mask has 2 bits: bit `i` set means "take `s[i]`". That gives 4 masks - `00` is skipped because both subsequences must be non-empty.\n\n`mask` walks 1, 2, 3, and for each one the inner loop tries every `sub` of its complement.',
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "b"],
              chars: true,
              indexLabels: [0, 1],
              caption: "bit i of a mask = take s[i]",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "full", value: "11 (3)" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask = 01: b is a palindrome",
          body:
            'Mask 1 takes only index 0, so its subsequence is `"b"`. One letter reads the same forwards and backwards, so `is_pal(mask)` is True and the `continue` is not taken.\n\nNothing is paired yet - we only decided this mask is usable.',
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "b"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "01 → {0}" },
                { name: "picked", value: '"b"' },
                { name: "palindrome", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "rest = 11 ^ 01 = 10",
          body:
            "The second subsequence cannot touch index 0, so it must live inside the complement `rest = full ^ mask`.\n\n`sub` starts at `rest` and counts down through every submask of it.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "b"],
              chars: true,
              states: { 0: "out", 1: "active" },
            },
            { kind: "calc", left: "3", op: "^", right: "1", result: "2", verdictText: "rest = 10" },
          ],
        },
        {
          title: "sub = 10: the other b",
          body:
            'The first submask is `rest` itself: index 1, another single `"b"`. `is_pal(sub)` is True again.',
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "b"],
              chars: true,
              states: { 0: "out", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "sub", value: "10 (2)" }] },
          ],
        },
        {
          title: "1 × 1 = 1 → best = 1",
          body:
            "`mask` has one set bit and `sub` has one set bit, so the candidate product is `1 × 1 = 1`. `best` becomes 1.\n\nThen `sub = (2 - 1) & 2 = 0`, so the while loop ends and mask 1 is done.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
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
          title: "mask = 10 mirrors it",
          body:
            "Mask 2 takes index 1 and its complement is index 0 - the same two single letters with the roles swapped. The product is 1 again, so `best` stays 1.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "b"],
              chars: true,
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdictText: "ties best 1" },
          ],
        },
        {
          title: "mask = 11 has no partner",
          body:
            'Mask 3 is `"bb"` - a palindrome - but `rest = 0`, so `sub = 0` and the inner while never runs. A mask that uses every index leaves nothing for the second subsequence.',
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "b"],
              chars: true,
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "0" },
                { name: "pairs tried", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "All mask/submask pairs are checked and the best product is 1.\n\nThe same loop on `n = 11` walks about `3^11 ≈ 177,000` pairs - which is why the next approaches precompute instead.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "1 × 1 from two single letters" },
          ],
        },
      ],
    },
    {
      id: "palindrome-masks",
      name: "Palindrome masks + submask enumeration",
      tagline: "Score every mask once, then pair each mask with the submasks of its complement.",
      time: "O(3^n)",
      space: "O(2^n)",
      pseudocode: [
        "def pal_length(mask):",
        "    left, right, length = 0, n - 1, 0",
        "    while left <= right:",
        "        if left not in mask: left += 1",
        "        elif right not in mask: right -= 1",
        "        elif s[left] == s[right]:",
        "            length += 2 if left < right else 1",
        "            left, right = left + 1, right - 1",
        "        else: return 0",
        "    return length",
        "dp = [pal_length(mask) for mask in range(1 << n)]",
        "best = 0",
        "for mask in range(1 << n):",
        "    rest = full ^ mask",
        "    sub = rest",
        "    while sub:",
        "        best = max(best, dp[mask] * dp[sub])",
        "        sub = (sub - 1) & rest",
        "return best",
      ],
      code: `def max_product(s):
    n = len(s)

    def pal_length(mask):
        left, right, length = 0, n - 1, 0
        while left <= right:
            if not mask >> left & 1:
                left += 1
            elif not mask >> right & 1:
                right -= 1
            elif s[left] == s[right]:
                length += 1 if left == right else 2
                left += 1
                right -= 1
            else:
                return 0
        return length

    dp = [pal_length(mask) for mask in range(1 << n)]
    best = 0
    for mask in range(1 << n):
        rest = (1 << n) - 1 ^ mask
        sub = rest
        while sub:
            best = max(best, dp[mask] * dp[sub])
            sub = (sub - 1) & rest
    return best`,
      steps: [
        {
          title: "Precompute dp for all 2048 masks",
          body:
            "Instead of pairing masks first, give every mask a number: `dp[mask]` is the length of its subsequence if it reads the same both ways, else 0.\n\nWith `n = 11` that is `2^11 = 2048` entries, each computed by the two-pointer walk in `pal_length`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "masks", value: "2048" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "pal_length(138): pointers at the ends",
          body:
            'Mask 138 is bits `{1, 3, 7}` - the subsequence `"ete"`. Two pointers start at the ends of the whole string: `left = 0`, `right = 10`, and `length = 0`.\n\nThey only ever compare characters that the mask selects; everything else gets skipped.',
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
              states: { 0: "out", 10: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 10, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "138 = {1, 3, 7}" },
                { name: "length", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Left 0 is unselected → left = 1",
          body:
            "Bit 0 is not in the mask, so `s[0] = 'l'` is skipped: `left` becomes 1, where `s[1] = 'e'` is selected.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 10, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Right 10 → 9 → 8 → 7",
          body:
            "The right pointer is just as picky: bits 10, 9 and 8 are not in the mask, so it slides down to 7, where `s[7] = 'e'` is selected.\n\nNow both pointers sit on characters of `\"ete\"`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
              states: { 1: "active", 7: "active", 8: "out", 9: "out", 10: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "e == e → length += 2",
          body:
            "Compare the two selected characters: `s[1] = 'e'` and `s[7] = 'e'` are equal, so this pair can wrap the palindrome: `length = 0 + 2 = 2`.\n\nBoth pointers then move inward - left to 2, right to 6.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
              states: { 1: "compare", 7: "compare" },
              connectors: [{ from: 1, to: 7, label: "e == e", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "e",
              op: "==",
              right: "e",
              result: "True",
              verdict: "match",
              verdictText: "length 0 + 2 = 2",
            },
          ],
        },
        {
          title: "Middle t: length += 1 → 3",
          body:
            "Left 2 and right 6 are unselected, so both slide in: left → 3, right → 5 → 4 → 3. The pointers meet on the middle `'t'`.\n\n`left == right`, so only one character is added: `2 + 1 = 3`. The pointers cross and the function returns 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
              states: { 2: "out", 3: "found", 4: "out", 5: "out", 6: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "dp[138] = 3",
            },
          ],
        },
        {
          title: "Pair 138 with submask 304: 3 × 3",
          body:
            'Now the outer loop reaches mask 138 and walks the submasks of its complement. Mask `304 = {4, 5, 8}` spells `"coc"`, also a palindrome of length 3, and it is disjoint from `{1, 3, 7}`.\n\nSo the candidate is `dp[138] * dp[304] = 3 × 3 = 9`, a new best.',
          pseudoLine: 17,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "138 (ete)", value: "3" },
                { key: "304 (coc)", value: "3", state: "found" },
              ],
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
          ],
        },
        {
          title: "Answer: 9",
          body:
            "No disjoint pair beats 9, so the answer is 9.\n\nThe catch: for every mask we still enumerate every submask of its complement - `3^n ≈ 177,000` pairs for n = 11. The next approach removes that inner enumeration.",
          pseudoLine: 19,
          codeLine: 27,
          note: {
            kind: "warn",
            title: "Why still 3^n",
            text:
              "The sum over masks of 2^(n - popcount(mask)) equals 3^n. Precomputing dp made each pair O(1), but it did not reduce the number of pairs.",
          },
          visual: [{ kind: "answer", label: "return", value: "9", sub: "3 × 3 from ete and coc" }],
        },
      ],
    },
    {
      id: "subset-max-dp",
      name: "Subset-max DP",
      tagline: "Let each mask borrow the best palindrome of any mask it contains, then test one split per mask.",
      time: "O(2^n · n)",
      space: "O(2^n)",
      pseudocode: [
        "size = 1 << n",
        "for mask in range(size):",
        "    sub = [s[i] for i in range(n) if mask >> i & 1]",
        "    if sub == sub[::-1]: pal[mask] = len(sub)",
        "best = pal[:]",
        "for mask in range(size):",
        "    for i in range(n):",
        "        if mask >> i & 1:",
        "            best[mask] = max(best[mask], best[mask ^ (1 << i)])",
        "answer = 0",
        "for mask in range(size):",
        "    answer = max(answer, best[mask] * best[(size - 1) ^ mask])",
        "return answer",
      ],
      code: `def max_product(s):
    n = len(s)
    size = 1 << n
    pal = [0] * size
    for mask in range(size):
        sub = [s[i] for i in range(n) if mask >> i & 1]
        if sub == sub[::-1]:
            pal[mask] = len(sub)

    best = pal[:]
    for mask in range(size):
        for i in range(n):
            if mask >> i & 1:
                best[mask] = max(best[mask], best[mask ^ (1 << i)])

    answer = 0
    for mask in range(size):
        answer = max(answer, best[mask] * best[(size - 1) ^ mask])
    return answer`,
      steps: [
        {
          title: "pal[mask]: keep only palindromes",
          body:
            "Start with `pal` all zeros. For each of the `size = 2^11 = 2048` masks, take its selected characters and store the length only if that list equals its reverse.\n\nThe table is small enough to keep entirely in memory.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "2048" },
                { name: "pal", value: "all 0" },
              ],
            },
          ],
        },
        {
          title: "mask 138: sub = e t e",
          body:
            "Mask 138 selects bits 1, 3 and 7, so `sub` is built by taking `s[i]` for exactly those indices: `[\"e\", \"t\", \"e\"]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
              states: { 1: "active", 3: "active", 7: "active" },
            },
            {
              kind: "array",
              label: "sub",
              values: ["e", "t", "e"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "e t e reads the same both ways → pal[138] = 3",
          body:
            '`sub == sub[::-1]` compares `["e", "t", "e"]` with `["e", "t", "e"]` - True. So `pal[138]` becomes the length of the subsequence, 3.',
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sub",
              values: ["e", "t", "e"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "pal",
              entries: [{ key: "138", value: "3", state: "new" }],
              emptyHint: "everything else is still 0",
            },
          ],
        },
        {
          title: "mask 304: c o c → pal[304] = 3",
          body:
            'The same pass hits mask `304 = {4, 5, 8}`: `["c", "o", "c"]` is also symmetric, so `pal[304] = 3`. These two masks will become the two halves of the answer.',
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "c", "o", "m"],
              chars: true,
              states: { 4: "active", 5: "active", 8: "active" },
            },
            {
              kind: "hash",
              label: "pal",
              entries: [
                { key: "138", value: "3" },
                { key: "304", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "best[mask]: allow dropping bits",
          body:
            "Now `best` starts as a copy of `pal` and is relaxed: for every mask, try removing each set bit and keep the larger value.\n\nAfter one full pass `best[mask]` is the longest palindromic subsequence inside `mask`. For example `best[1909]` becomes 3 because 304 is inside 1909.",
          pseudoLine: 9,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why one pass is enough",
            text:
              "Masks are processed in increasing order, so every mask with one bit removed is already final. Any submask is reached by removing bits one at a time, so the maximum propagates everywhere.",
          },
          visual: [
            {
              kind: "hash",
              label: "best (after relaxing)",
              entries: [
                { key: "304", value: "3", state: "found" },
                { key: "1376", value: "≥ 3" },
                { key: "1888", value: "≥ 3" },
                { key: "1904", value: "≥ 3" },
                { key: "1908", value: "≥ 3" },
                { key: "1909", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Split 138 | 1909: 3 × 3 = 9",
          body:
            "Every mask and its complement partition the string. `best[138] = 3` and `best[1909] = 3`, so this split scores `3 × 3 = 9`.\n\nAny pair of disjoint palindromic subsequences fits inside some split like this, so scanning all masks cannot miss the optimum.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "138", value: "3" },
                { key: "1909", value: "3", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "match",
              verdictText: "best split so far",
            },
          ],
        },
        {
          title: "Answer: 9",
          body:
            "The scan over all 2048 masks keeps the best split, 9.\n\nDropping bits with a subset-max pass costs `O(2^n · n)` instead of `O(3^n)`: about 22,500 relaxations for n = 11, versus 177,000 pair checks.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(2^n · n) time · O(2^n) space" }],
        },
      ],
    },
  ],
};

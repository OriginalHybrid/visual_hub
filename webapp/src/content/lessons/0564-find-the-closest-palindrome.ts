import type { Lesson } from "../../lib/types";

export const findTheClosestPalindrome: Lesson = {
  question: 564,
  statement:
    "Given a string `n` representing an integer, return the closest integer (as a string) that is a palindrome and is not `n` itself. If two palindromes are equally close, return the smaller one - closeness is measured by absolute difference.",
  example: {
    input: 'n = "123"',
    output: '"121"',
    explanation: "121 is a palindrome 2 away; the next closest are 131 (8 away) and 111 (12 away).",
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "distance-scan",
      name: "Scan outward by distance",
      tagline: "Try n-1, n+1, n-2, n+2, ... and stop at the first palindrome.",
      time: "O(d · l)",
      space: "O(l)",
      pseudocode: [
        "num = int(n)",
        "delta = 1",
        "while True:",
        "    low = num - delta",
        "    if low >= 0 and is_palindrome(low):",
        "        return str(low)",
        "    high = num + delta",
        "    if is_palindrome(high):",
        "        return str(high)",
        "    delta += 1",
      ],
      code: `def nearest_palindromic(n):
    num = int(n)
    delta = 1
    while True:
        low = num - delta
        if low >= 0 and str(low) == str(low)[::-1]:
            return str(low)
        high = num + delta
        if str(high) == str(high)[::-1]:
            return str(high)
        delta += 1`,
      steps: [
        {
          title: "Start at distance 1",
          body:
            "The closest palindrome must be near `n`, so the most literal solution walks outward by distance: `n-1`, `n+1`, `n-2`, `n+2`, ... and stops at the first palindrome.\n\nChecking the smaller number first at every distance means a tie automatically returns the smaller palindrome. For `n = \"123\"`: `num = 123`, `delta = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "n", chars: true, values: ["1", "2", "3"] },
            { kind: "vars", items: [{ name: "num", value: "123" }, { name: "delta", value: "1" }] },
          ],
        },
        {
          title: "low = 123 − 1 = 122",
          body: "First candidate: one below. Just do the subtraction - no palindrome check yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "123", op: "−", right: "1", result: "122" },
            { kind: "vars", items: [{ name: "low", value: "122" }] },
          ],
        },
        {
          title: "122 is not a palindrome",
          body:
            "Compare 122 with its reverse 221, end to end: `1` versus `2` already differs. Rejected.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "low = 122",
              chars: true,
              values: ["1", "2", "2"],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "1 ≠ 2", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "reverse", value: "221" }, { name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "high = 123 + 1 = 124",
          body: "The same distance on the other side: `123 + 1 = 124`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "123", op: "+", right: "1", result: "124" },
            { kind: "vars", items: [{ name: "high", value: "124" }] },
          ],
        },
        {
          title: "124 is not a palindrome",
          body: "`1` versus `4` at the ends - a mismatch again. Distance 1 produced nothing.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "high = 124",
              chars: true,
              values: ["1", "2", "4"],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "1 ≠ 4", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "reverse", value: "421" }, { name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Nothing at distance 1 → delta = 2",
          body: "Grow the radius: `delta += 1` makes it 2. The next candidates are 121 and 125.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why low first",
            text: "At every distance the smaller number is checked first, so a tie returns the smaller palindrome with no extra comparison.",
          },
          visual: [
            { kind: "vars", items: [{ name: "delta", value: "2", state: "active" }] },
            {
              kind: "array",
              label: "n",
              chars: true,
              values: ["1", "2", "3"],
              caption: "radius grows around 123",
            },
          ],
        },
        {
          title: "low = 123 − 2 = 121",
          body: "The next candidate below: `123 - 2 = 121`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "123", op: "−", right: "2", result: "121" },
            { kind: "vars", items: [{ name: "low", value: "121" }] },
          ],
        },
        {
          title: "121 is a palindrome",
          body:
            "The ends match (`1` = `1`) and the middle digit is trivially symmetric, so `str(121) == str(121)[::-1]`. The first palindrome in distance order is 121.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "low = 121",
              chars: true,
              values: ["1", "2", "1"],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "1 = 1", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "reverse", value: "121" }, { name: "equal?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Return 121",
          body:
            "Return the match as a string.\n\nThe scan is simple but can crawl: for a number like 123456789012345678 the nearest palindrome can be ~10^9 away, and every step costs an O(l) palindrome check.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: '"121"', sub: "distance 2 from 123" }],
        },
      ],
    },
    {
      id: "next-prev-palindrome",
      name: "Next and previous palindrome",
      tagline: "A palindrome is decided by its first half - mirror the half to get the nearest ones.",
      time: "O(l)",
      space: "O(l)",
      pseudocode: [
        "mirror(h) = h + its reversed half (middle dropped when l is odd)",
        "prefix = int(n[:(l + 1) // 2])",
        "up = mirror(prefix)",
        "if up <= num: up = mirror(prefix + 1)",
        "down = mirror(prefix)",
        "if down >= num: down = mirror(prefix - 1)",
        "candidates = {up, down, 10**l + 1, 10**(l - 1) - 1}",
        "candidates.discard(num)",
        "return min(candidates, key=lambda x: (abs(x - num), x))",
      ],
      code: `def nearest_palindromic(n):
    num, l = int(n), len(n)
    prefix = int(n[:(l + 1) // 2])

    def mirror(half):
        s = str(half)
        core = s[:-1] if l % 2 else s
        return int(s + core[::-1])

    up = mirror(prefix)
    if up <= num:
        up = mirror(prefix + 1)
    down = mirror(prefix)
    if down >= num:
        down = mirror(prefix - 1)

    cands = {up, down, 10 ** l + 1, 10 ** (l - 1) - 1}
    cands.discard(num)
    return str(min(cands, key=lambda x: (abs(x - num), x)))`,
      steps: [
        {
          title: "Work from the first half",
          body:
            "A palindrome is fully determined by its first half: take `12`, mirror it, and you get `121`. So only halves near the one inside `n` can matter - no searching needed.\n\nFor `n = \"123\"`: `l = 3` and the half has `(3 + 1) // 2 = 2` digits, so `prefix = int(\"12\") = 12`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "n", chars: true, values: ["1", "2", "3"] },
            { kind: "vars", items: [{ name: "l", value: "3" }, { name: "half digits", value: "2" }, { name: "prefix", value: "12" }] },
          ],
        },
        {
          title: "mirror(12) = 121",
          body:
            "For an odd length the last digit of the half is the centre, so it is not repeated: `12` + `1` = `121`. (Even length keeps everything: `12` → `1221`.)",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "s", value: '"12"' }, { name: "core", value: '"1"' }, { name: "mirror", value: "121" }] },
          ],
        },
        {
          title: "121 ≤ 123 → look one half higher",
          body:
            "`up` should be the next palindrome above `n`, but 121 is below 123. Compare first: `121 <= 123` is True, so mirror `13` instead.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [{ kind: "calc", left: "121", op: "≤", right: "123", result: "True", verdictText: "not above n · move up" }],
        },
        {
          title: "up = mirror(13) = 131",
          body:
            "`13` + `1` = `131`, strictly above 123. Because palindromes are ordered exactly like their halves, this is the immediate next one.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "up", value: "131", state: "active" }] },
            { kind: "array", label: "131", chars: true, values: ["1", "3", "1"], states: { 1: "active" } },
          ],
        },
        {
          title: "down = mirror(12) = 121",
          body: "For the previous palindrome, start from the same half again: `mirror(12) = 121`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [{ kind: "vars", items: [{ name: "down", value: "121" }] }],
        },
        {
          title: "121 ≥ 123? No → keep 121",
          body:
            "`down` should be the closest palindrome below. `121 >= 123` is False, so 121 is already below - nothing changes. (If it had been ≥ n, we would mirror `prefix - 1`.)",
          pseudoLine: 6,
          codeLine: 14,
          visual: [{ kind: "calc", left: "121", op: "≥", right: "123", result: "False", verdictText: "already below n · keep" }],
        },
        {
          title: "Add the length-change candidates",
          body:
            "A closer palindrome may have a different digit count: `10^l + 1 = 1001` sits just above `999`, and `10^(l-1) - 1 = 99` sits just below `1000`. Both are added to the set.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "131", value: "next above", state: "active" },
                { key: "121", value: "previous", state: "active" },
                { key: "1001", value: "10^l + 1", state: "new" },
                { key: "99", value: "10^(l-1) - 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Drop n itself",
          body:
            "`candidates.discard(123)`: 123 is not a palindrome, so it was never generated - nothing is removed here. This line matters when `n` is already a palindrome: for `n = 121` it would remove 121 so we never return the input.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "candidates after discard",
              entries: [
                { key: "131", value: "kept" },
                { key: "121", value: "kept" },
                { key: "1001", value: "kept" },
                { key: "99", value: "kept" },
              ],
            },
            { kind: "vars", items: [{ name: "discarded", value: "nothing", state: "muted" }] },
          ],
        },
        {
          title: "Distances decide the winner",
          body:
            "The `min` key is `(distance, value)`, so compute every distance first: |131−123| = 8, |121−123| = 2, |1001−123| = 878, |99−123| = 24.\n\nThe smallest distance is 2, and the tuple key would break ties by choosing the smaller number.",
          pseudoLine: 9,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Why (distance, value)",
            text: "Python compares tuples left to right: the smallest distance wins, and equal distances fall back to the smaller number - exactly the tie rule.",
          },
          visual: [
            {
              kind: "hash",
              label: "candidate → distance",
              entries: [
                { key: "131", value: "8" },
                { key: "121", value: "2", state: "found" },
                { key: "1001", value: "878" },
                { key: "99", value: "24" },
              ],
            },
          ],
        },
        {
          title: "Return 121",
          body: "121 is a palindrome 2 away from 123 - closer than 131 (8) and 99 (24).",
          pseudoLine: 9,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: '"121"', sub: "O(l) time · O(l) space" }],
        },
      ],
    },
    {
      id: "mirror-candidates",
      name: "Mirror candidates",
      tagline: "Build the palindrome for prefix-1, prefix and prefix+1, add the two edge cases, keep the best.",
      time: "O(l)",
      space: "O(l)",
      pseudocode: [
        "num, l = int(n), len(n)",
        "half_len = (l + 1) // 2",
        "prefix = int(n[:half_len])",
        "candidates = set()",
        "for half in (prefix - 1, prefix, prefix + 1):",
        "    s = str(half)",
        "    if len(s) != half_len: continue",
        "    candidates.add(mirror(s))",
        "candidates.add(10 ** l + 1)",
        "candidates.add(10 ** (l - 1) - 1)",
        "candidates.discard(num)",
        "return min(candidates, key=lambda x: (abs(x - num), x))",
      ],
      code: `def nearest_palindromic(n):
    num, l = int(n), len(n)
    half_len = (l + 1) // 2
    prefix = int(n[:half_len])
    cands = set()
    for half in (prefix - 1, prefix, prefix + 1):
        s = str(half)
        if len(s) != half_len:
            continue
        core = s[:-1] if l % 2 else s
        cands.add(int(s + core[::-1]))
    cands.add(10 ** l + 1)
    cands.add(10 ** (l - 1) - 1)
    cands.discard(num)
    return str(min(cands, key=lambda x: (abs(x - num), x)))`,
      steps: [
        {
          title: "Generate the neighbourhood of halves",
          body:
            "Same insight as before, but now build the palindrome for each of `prefix-1`, `prefix`, `prefix+1`, keep them all in a set, and pick the best at the end.\n\nFor `n = \"123\"`: `l = 3`, `half_len = 2`, `prefix = 12`.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why only ±1",
            text: "Palindromes of one length are ordered exactly like their halves, so the closest one on either side of prefix must be mirror(prefix-1) or mirror(prefix+1).",
          },
          visual: [
            { kind: "array", label: "n", chars: true, values: ["1", "2", "3"] },
            { kind: "vars", items: [{ name: "l", value: "3" }, { name: "half_len", value: "2" }, { name: "prefix", value: "12" }] },
            { kind: "hash", label: "candidates", entries: [], emptyHint: "empty set" },
          ],
        },
        {
          title: "half = 11 → 111",
          body:
            "`s = \"11\"` has 2 digits, so it is kept. Odd length → core is `s[:-1] = \"1\"`, and the palindrome is `11` + `1` = `111`.\n\nDistance: `123 - 111 = 12`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "half", value: "11" }, { name: "s", value: '"11"' }, { name: "core", value: '"1"' }] },
            { kind: "calc", label: "distance", left: "123", op: "−", right: "111", result: "12" },
            { kind: "hash", label: "candidates", entries: [{ key: "111", value: "12", state: "new" }] },
          ],
        },
        {
          title: "half = 12 → 121",
          body:
            "`12` + `1` = `121` - the palindrome of our own prefix. Distance `123 - 121 = 2`, the best so far.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "half", value: "12" }, { name: "s", value: '"12"' }, { name: "core", value: '"1"' }] },
            { kind: "calc", label: "distance", left: "123", op: "−", right: "121", result: "2" },
            { kind: "hash", label: "candidates", entries: [{ key: "111", value: "12" }, { key: "121", value: "2", state: "new" }] },
          ],
        },
        {
          title: "half = 13 → 131",
          body: "`13` + `1` = `131`. Distance `131 - 123 = 8`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "half", value: "13" }, { name: "s", value: '"13"' }, { name: "core", value: '"1"' }] },
            { kind: "calc", label: "distance", left: "131", op: "−", right: "123", result: "8" },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "111", value: "12" },
                { key: "121", value: "2" },
                { key: "131", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Length-change candidate: 1001",
          body:
            "If `n` is all 9s, the answer has one more digit: `10^l + 1 = 10^3 + 1 = 1001`. Distance `1001 - 123 = 878`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "distance", left: "1001", op: "−", right: "123", result: "878" },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "111", value: "12" },
                { key: "121", value: "2" },
                { key: "131", value: "8" },
                { key: "1001", value: "878", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Length-change candidate: 99",
          body:
            "If `n` is `1000...`, the answer has one fewer digit: `10^(l-1) - 1 = 10^2 - 1 = 99`. Distance `123 - 99 = 24`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "distance", left: "123", op: "−", right: "99", result: "24" },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "111", value: "12" },
                { key: "121", value: "2" },
                { key: "131", value: "8" },
                { key: "1001", value: "878" },
                { key: "99", value: "24", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Discard n itself",
          body:
            "`cands.discard(123)` - 123 was never generated because it is not a palindrome. For a palindromic input like 121 this removes the input, so the closest *other* palindrome is returned.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "candidates after discard",
              entries: [
                { key: "111", value: "12" },
                { key: "121", value: "2" },
                { key: "131", value: "8" },
                { key: "1001", value: "878" },
                { key: "99", value: "24" },
              ],
            },
            { kind: "vars", items: [{ name: "discarded", value: "nothing", state: "muted" }] },
          ],
        },
        {
          title: "Pick min by (distance, value)",
          body:
            "Every candidate now carries its distance: 111→12, 121→2, 131→8, 1001→878, 99→24. The minimum is 121 with 2 - and on a tie the smaller value would win.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "candidate → distance",
              entries: [
                { key: "111", value: "12" },
                { key: "121", value: "2", state: "found" },
                { key: "131", value: "8" },
                { key: "1001", value: "878" },
                { key: "99", value: "24" },
              ],
            },
          ],
        },
        {
          title: "Return 121",
          body: "Only a handful of candidates were built - O(l) work for l digits, no outward scanning.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: '"121"', sub: "O(l) time · O(l) space" }],
        },
      ],
    },
  ],
};

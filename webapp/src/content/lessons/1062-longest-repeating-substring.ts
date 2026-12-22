import type { Lesson } from "../../lib/types";

export const longestRepeatingSubstring: Lesson = {
  question: 1062,
  statement:
    "Given a string `S`, return the length of the **longest repeating substring** - a substring that occurs at least twice. The two occurrences may overlap. If no substring repeats, return `0`.",
  example: {
    input: 'S = "abbaba"',
    output: "2",
    explanation:
      '`ab` occurs at indices 0 and 3, and `ba` at 2 and 4 - nothing longer repeats. For `S = "abcd"` every substring is unique, so the answer is 0.',
  },
  tags: ["String", "Binary Search", "Rolling Hash"],
  approaches: [
    {
      id: "compare-every-pair",
      name: "Brute force",
      tagline: "Align every pair of start positions and count how far they match.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        k = 0",
        "        while j+k < n and s[i+k] == s[j+k]:",
        "            k += 1",
        "        best = max(best, k)",
        "return best",
      ],
      code: `def longest_repeating_substring(s):
    n = len(s)
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            k = 0
            while j + k < n and s[i + k] == s[j + k]:
                k += 1
            best = max(best, k)
    return best`,
      steps: [
        {
          title: "Every pair of start positions",
          body:
            "Two copies of a repeating substring start at two different indexes `i < j`, so the brute force tries **every pair** and counts how many characters match before they differ.\n\nWith `n = 6` that is 15 pairs. `best` remembers the longest match seen so far.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: 'a' vs 'b'",
          body:
            "The first pair compares `s[0] = 'a'` with `s[1] = 'b'`.\n\nThey differ immediately, so `k` stays 0 - this pair contributes nothing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "'a' vs 'b'", tone: "muted" }],
            },
            {
              kind: "calc",
              label: "compare the two starts",
              left: "'a'",
              op: "==",
              right: "'b'",
              result: "False",
              verdictText: "mismatch → k = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 3: two characters match",
          body:
            "Now align starts 0 and 3: `'a' = 'a'` → `k = 1`, `'b' = 'b'` → `k = 2`, then `'b' ≠ 'a'` → stop.\n\nThe common prefix is `ab`, length **2**. Each arc is one character comparison.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 3, label: "'a' = 'a'" },
                { from: 1, to: 4, label: "'b' = 'b'" },
                { from: 2, to: 5, label: "'b' ≠ 'a'", tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2", state: "new" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 2 beats best = 0",
          body:
            "Compare the match length with the stored best before updating: `0 < 2` is true, so `best = max(0, 2) = 2`.\n\nFrom now on only a strictly longer match can improve the answer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "ab", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "is k bigger?",
              left: "0",
              op: "<",
              right: "2",
              result: "True",
              verdictText: "best becomes 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2, j = 4: a tie",
          body:
            "Starts 2 and 4: `'b' = 'b'` → `k = 1`, `'a' = 'a'` → `k = 2`, then the second copy runs past the end (`j + k = 6`).\n\n`k = 2` only ties `best`, so nothing changes - `ba` is another length-2 repeat.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 2: "active", 3: "visited", 4: "active", 5: "visited" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [
                { from: 2, to: 4, label: "'b' = 'b'" },
                { from: 3, to: 5, label: "'a' = 'a'" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The remaining pairs cannot match longer than 2, so the loop ends with `best = 2`.\n\nEvery pair may scan up to `n` characters: O(n³) worst case. On `aaaaaaaa` almost every comparison succeeds until the string ends - exactly the wasted work the next approach removes.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "found", 1: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "ab at 0 and 3 · ba at 2 and 4" },
          ],
        },
      ],
    },
    {
      id: "binary-search-set",
      name: "Binary search + set",
      tagline: "If a length repeats, every shorter length repeats too - binary search the answer and test each length with a set of windows.",
      time: "O(n² log n) worst case",
      space: "O(n²) worst case",
      pseudocode: [
        "has_repeat(L):",
        "    seen = set()",
        "    for i in 0..n-L:",
        "        piece = s[i:i+L]",
        "        if piece in seen:",
        "            return True",
        "        seen.add(piece)",
        "    return False",
        "lo, hi, best = 1, n - 1, 0",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if has_repeat(mid):",
        "        best, lo = mid, mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return best",
      ],
      code: `def longest_repeating_substring(s):
    n = len(s)
    def has_repeat(L):
        seen = set()
        for i in range(n - L + 1):
            piece = s[i:i + L]
            if piece in seen:
                return True
            seen.add(piece)
        return False
    lo, hi, best = 1, n - 1, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if has_repeat(mid):
            best = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return best`,
      steps: [
        {
          title: "Repeats are monotone in length",
          body:
            "If a substring of length `L` appears twice, its first `L-1` characters appear twice too. So the working lengths form a prefix `1..answer`: long lengths fail, short lengths succeed.\n\nThat is exactly what binary search needs. Start with `lo = 1`, `hi = n - 1 = 5`, `best = 0`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 5) // 2 = 3",
          body:
            "Compute the middle length first: `(1 + 5) // 2 = 3`. The next question is whether any 3-character substring appears twice.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5" },
                { name: "mid", value: "(1 + 5) // 2 = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Test length 3: four windows",
          body:
            "Slide a window of length 3 across `abbaba`: `abb`, `bba`, `bab`, `aba`. Each one is stored in `seen` before moving on.\n\nAll four are different, so no lookup ever hits.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "how many windows",
              left: "n − L + 1",
              op: "=",
              right: "6 − 3 + 1",
              result: "4",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "abb", value: "i = 0" },
                { key: "bba", value: "i = 1" },
                { key: "bab", value: "i = 2" },
                { key: "aba", value: "i = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "No duplicate → hi = 2",
          body:
            "Every window was new, so `has_repeat(3)` returns `False`. A failing length rules out everything longer, so the upper bound drops: `hi = mid - 1 = 2`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "seen at length 3",
              entries: [
                { key: "abb", value: "no repeat", state: "muted" },
                { key: "bba", value: "no repeat", state: "muted" },
                { key: "bab", value: "no repeat", state: "muted" },
                { key: "aba", value: "no repeat", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "mid − 1 = 2", state: "active" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 2) // 2 = 1",
          body: "The middle of the smaller range: `(1 + 2) // 2 = 1`. Test single characters next.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "2" },
                { name: "mid", value: "(1 + 2) // 2 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Test length 1: 'b' repeats",
          body:
            "Length-1 windows are just the characters in order: `'a'`, `'b'`, `'b'`… The third window `'b'` is already in `seen`, so a duplicate exists.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "'a'", value: "i = 0" },
                { key: "'b'", value: "i = 1, hit again at i = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Length 1 works → best = 1, lo = 2",
          body:
            "A successful test moves both bounds up: `best = mid = 1` and `lo = mid + 1 = 2`. There might still be a longer repeat, so keep searching.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "new" },
                { name: "hi", value: "2" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 2: ab repeats",
          body:
            "`mid = (2 + 2) // 2 = 2`. Windows: `ab`, `bb`, `ba`, `ab` - the last equals the first, stored at `i = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "found", 1: "found", 3: "active", 4: "active" },
              window: { from: 3, to: 4 },
              connectors: [{ from: 0, to: 3, label: "same ab", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "ab", value: "i = 0, hit again at i = 3", state: "found" },
                { key: "bb", value: "i = 1" },
                { key: "ba", value: "i = 2" },
              ],
            },
          ],
        },
        {
          title: "best = 2, lo = 3",
          body:
            "Another success: `best = 2` and `lo = 3`. Now `lo > hi`, so the search range is empty.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "new" },
                { name: "hi", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Binary search tested only lengths 3, 1 and 2, and `best` kept the largest that worked.\n\nEach test still slices O(n) substrings of length up to n, so the worst case is O(n² log n). The next approach makes each test O(n).",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "found", 1: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n² log n) worst case · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Binary search + rolling hash",
      tagline: "Hash each window once, then slide: remove the leaving character, add the entering one - O(1) per window.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "has_repeat(L):",
        "    power = base^L mod m",
        "    h = hash of s[0:L]",
        "    seen = {h}",
        "    for i in L..n-1:",
        "        h = (h*base - out*power + in) mod m",
        "        if h in seen:",
        "            return True",
        "        seen.add(h)",
        "    return False",
        "lo, hi, best = 1, n - 1, 0",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if has_repeat(mid):",
        "        best, lo = mid, mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return best",
      ],
      code: `def longest_repeating_substring(s):
    n, base, mod = len(s), 26, 10**9 + 7
    def has_repeat(L):
        h, power = 0, pow(base, L, mod)
        for ch in s[:L]:
            h = (h * base + ord(ch) - 96) % mod
        seen = {h}
        for i in range(L, n):
            h = (h * base - (ord(s[i - L]) - 96) * power + ord(s[i]) - 96) % mod
            if h in seen:
                return True
            seen.add(h)
        return False
    lo, hi, best = 1, n - 1, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if has_repeat(mid):
            best, lo = mid, mid + 1
        else:
            hi = mid - 1
    return best`,
      steps: [
        {
          title: "Hash the window instead of copying it",
          body:
            "The set approach rebuilds every window from scratch, O(L) per slide. A **rolling hash** treats a window as a number in base 26 (`'a' = 1`, `'b' = 2`, …).\n\nSliding one position is then O(1): drop the leaving character's contribution, multiply by 26, add the new character. The binary search on top stays identical.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
            },
            {
              kind: "hash",
              label: "digit of each character",
              entries: [
                { key: "'a'", value: "1" },
                { key: "'b'", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "base", value: "26" },
                { name: "mod", value: "10⁹ + 7" },
              ],
            },
          ],
        },
        {
          title: "mid = 3: hash abb",
          body:
            "Binary search restarts: `mid = (1 + 5) // 2 = 3`. The first window `abb` is hashed character by character: `((0·26 + 1)·26 + 2)·26 + 2`.\n\n`h = 730`, so `seen = {730}`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "3" },
                { name: "h(abb)", value: "1·26² + 2·26 + 2 = 730", state: "new" },
                { name: "seen", value: "{730}" },
              ],
            },
          ],
        },
        {
          title: "Slide to bba: out 'a', in 'a'",
          body:
            "The window moves one step: `s[0] = 'a'` leaves and `s[3] = 'a'` enters.\n\nHash update: `(730 − 1·26²)·26 + 1 = 54·26 + 1 = 1405`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "out", 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              connectors: [{ from: 0, to: 3, label: "out 'a' · in 'a'", tone: "amber" }],
            },
            { kind: "calc", label: "remove the leaving digit", left: "730", op: "−", right: "1·676", result: "54" },
            { kind: "calc", label: "shift and add the new one", left: "54", op: "× 26 +", right: "1", result: "1405" },
          ],
        },
        {
          title: "Two more slides: 1380 and 729",
          body:
            "`(1405 − 2·676)·26 + 2 = 1380` for `bab`, then `(1380 − 2·676)·26 + 1 = 729` for `aba`.\n\nFour different hashes - length 3 does not repeat.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen after length 3",
              entries: [
                { key: "abb", value: "730" },
                { key: "bba", value: "1405" },
                { key: "bab", value: "1380" },
                { key: "aba", value: "729", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "repeat?", value: "no - all hashes distinct", state: "muted" }],
            },
          ],
        },
        {
          title: "No hit → hi = 2",
          body:
            "`has_repeat(3)` returned `False`, so `hi = mid - 1 = 2`. Only the test got cheaper - the binary search decisions are identical to the set version.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "mid − 1 = 2", state: "active" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mid = 1: hash 'a' then 'b'",
          body:
            "`mid = (1 + 2) // 2 = 1`. Hashes are tiny: `'a' → 1`, `'b' → 2`, then the next `'b' → 2` is already in `seen`.\n\nA duplicate hash means length 1 repeats.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "'a' · i = 0" },
                { key: "2", value: "'b' · i = 1, hit again at i = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = 1, lo = 2",
          body: "Length 1 passed, so `best = 1` and `lo = mid + 1 = 2`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "new" },
                { name: "hi", value: "2" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 2: ab hashes to 28 twice",
          body:
            "`mid = (2 + 2) // 2 = 2`. Hashes: `ab → 28`, `bb → 54`, `ba → 53`, and `ab → 28` again at `i = 3`.\n\nA repeat is found - length 2 works.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Hash collisions",
            text: "Different substrings can share a hash. The reference solution compares the actual slices whenever hashes match (or uses two moduli) to stay exact.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "found", 1: "found", 3: "active", 4: "active" },
              window: { from: 3, to: 4 },
              connectors: [{ from: 0, to: 3, label: "h = 28 again", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "ab", value: "28 · i = 0, hit at i = 3", state: "found" },
                { key: "bb", value: "54 · i = 1" },
                { key: "ba", value: "53 · i = 2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "`best = 2` and `lo = 3 > hi = 2` - done.\n\nEach length test slides the window once per position, O(n), and binary search runs O(log n) tests: **O(n log n)** time, O(n) space. That is the reference solution.",
          pseudoLine: 18,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

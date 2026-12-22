import type { Lesson } from "../../lib/types";

export const distinctSubsequencesII: Lesson = {
  question: 940,
  statement:
    "Given a string `s`, return the number of distinct non-empty subsequences of `s`. A subsequence is any string formed by deleting some (possibly none) of the characters of `s` without reordering the rest - two different index choices that spell the same string count once. The answer can be huge, so return it modulo 10^9 + 7.",
  example: {
    input: 's = "abc"',
    output: "7",
    explanation: 'The distinct non-empty subsequences are "a", "b", "c", "ab", "ac", "bc" and "abc" - 7 in total.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "all-masks",
      name: "Enumerate every subsequence",
      tagline: "Try all 2^n index subsets, spell each subsequence, and let a set absorb the duplicates.",
      time: "O(2^n · n)",
      space: "O(2^n)",
      pseudocode: [
        "found = set()",
        "for mask in 1 .. 2^n - 1:",
        '    sub = ""',
        "    for i in 0 .. n-1:",
        "        if mask has bit i: sub += s[i]",
        "    found.add(sub)",
        "return len(found)",
      ],
      code: `def distinct_subseq_ii(s):
    found = set()
    n = len(s)
    for mask in range(1, 1 << n):
        sub = ""
        for i in range(n):
            if mask >> i & 1:
                sub += s[i]
        found.add(sub)
    return len(found)`,
      steps: [
        {
          title: "All 2^n index subsets",
          body:
            "A subsequence is exactly a choice of which positions to keep, so every non-empty mask from `1` to `2^n - 1` produces one. Spell it, then drop it into a set - the set is what makes equal spellings collapse.\n\nWith `n = 3` there are `2³ - 1 = 7` masks to try.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              caption: "for example, mask 101 keeps positions 0 and 2",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "masks", value: "7" },
                { name: "found", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'mask 001 → "a"',
          body:
            "Only bit 0 is set, so the inner loop keeps `s[0]` and skips the rest: `sub = \"a\"`. The set gains its first entry.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "found", entries: [{ key: "a", value: "✓", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "001" },
                { name: "sub", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: 'mask 010 → "b"',
          body:
            "Bit 1 is set this time: `sub = \"b\"`. A different position, a different string - the set simply grows.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "010" },
                { name: "sub", value: '"b"' },
              ],
            },
          ],
        },
        {
          title: 'mask 011 → "ab"',
          body:
            "Bits 0 and 1 are set, so both characters are appended in order: `sub = \"ab\"`. Order comes from the string, never from the mask.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓" },
                { key: "ab", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "011" }, { name: "sub", value: '"ab"' }] },
          ],
        },
        {
          title: 'mask 100 → "c"',
          body:
            "Now only the last position is kept: `sub = \"c\"`. Four masks done, four distinct strings stored.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓" },
                { key: "ab", value: "✓" },
                { key: "c", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "100" }, { name: "sub", value: '"c"' }] },
          ],
        },
        {
          title: 'mask 101 → "ac"',
          body:
            "Bits 0 and 2: keep `a`, skip `b`, keep `c` → `\"ac\"`. The skipped middle character is simply not appended.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓" },
                { key: "ab", value: "✓" },
                { key: "c", value: "✓" },
                { key: "ac", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "101" }, { name: "sub", value: '"ac"' }] },
          ],
        },
        {
          title: 'mask 110 → "bc"',
          body:
            "Bits 1 and 2: `sub = \"bc\"`. Six entries now - only the full mask is left.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓" },
                { key: "ab", value: "✓" },
                { key: "c", value: "✓" },
                { key: "ac", value: "✓" },
                { key: "bc", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "110" }, { name: "sub", value: '"bc"' }] },
          ],
        },
        {
          title: 'mask 111 → "abc"',
          body:
            "All bits set: keep everything → `\"abc\"`. That was the last mask, and all 7 masks produced a new string.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: 'It is correct but exponential. For s = "aba", masks 001 and 100 both spell "a" - the set quietly keeps one, but both masks were still built. Length 30 would mean about a billion masks.',
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓" },
                { key: "ab", value: "✓" },
                { key: "c", value: "✓" },
                { key: "ac", value: "✓" },
                { key: "bc", value: "✓" },
                { key: "abc", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "111" }, { name: "sub", value: '"abc"' }] },
          ],
        },
        {
          title: "Return len(found) = 7",
          body:
            "The set holds 7 strings: `a, b, c, ab, ac, bc, abc`. Return its size - correct, but the work doubles with every extra character of `s`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "a", value: "✓", state: "found" },
                { key: "b", value: "✓", state: "found" },
                { key: "ab", value: "✓", state: "found" },
                { key: "c", value: "✓", state: "found" },
                { key: "ac", value: "✓", state: "found" },
                { key: "bc", value: "✓", state: "found" },
                { key: "abc", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(2^n · n) time · O(2^n) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-dp",
      name: "Prefix DP with last index",
      tagline: "Double the count with each character, then subtract the copies the previous occurrence already made.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = 1",
        "last = {}",
        "for i, c in enumerate(s, 1):",
        "    raw = 2 * dp[i - 1]",
        "    dup = dp[last[c] - 1] if c in last else 0",
        "    dp[i] = raw - dup",
        "    last[c] = i",
        "return dp[n] - 1",
      ],
      code: `def distinct_subseq_ii(s):
    MOD = 10**9 + 7
    dp = [1] * (len(s) + 1)
    last = {}
    for i, c in enumerate(s, 1):
        raw = 2 * dp[i - 1]
        dup = dp[last[c] - 1] if c in last else 0
        dp[i] = (raw - dup) % MOD
        last[c] = i
    return (dp[-1] - 1) % MOD`,
      steps: [
        {
          title: "Count with the empty string included",
          body:
            "`dp[i]` counts distinct subsequences of `s[:i]`, **including** the empty one - that keeps the recurrence simple, and we subtract it at the very end.\n\nBefore any character: `dp[0] = 1` (only the empty subsequence). The example above, `\"abc\"`, never repeats a letter, so we trace LeetCode's second example `s = \"aba\"` instead - that is where the duplicate correction becomes visible.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              indexLabels: ["ε", "a", "ab", "aba"],
              states: { 0: "found" },
              caption: "dp[i] ↔ subsequences of the first i characters",
            },
            { kind: "hash", label: "last", entries: [], emptyHint: "no characters seen yet" },
          ],
        },
        {
          title: "i = 1 · double the count: 2 × 1",
          body:
            "The new character can be appended to every subsequence we already had - or not - so the count doubles: `raw = 2 × dp[0] = 2 × 1 = 2`.\n\nThis raw number is computed first; any duplicate correction happens after it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "raw = 2 × dp[i-1]", left: "2", op: "×", right: "1", result: "2" },
            { kind: "array", label: "dp", values: [1, 0, 0, 0], indexLabels: ["ε", "a", "ab", "aba"], states: { 0: "active" } },
          ],
        },
        {
          title: "'a' is new → subtract nothing",
          body:
            "`last` has no `'a'`, so `dup = 0`: nothing was double-counted. `dp[1] = 2 − 0 = 2` - the empty string and `\"a\"`.\n\nRemember `last['a'] = 1` for the next `a`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "a", value: "1", state: "new" }] },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
            { kind: "array", label: "dp", values: [1, 2, 0, 0], indexLabels: ["ε", "a", "ab", "aba"], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2 · double again: 2 × 2",
          body:
            "Next character `'b'`. The prefix `s[:2]` has `dp[1] = 2` subsequences, so appending-or-not gives `raw = 2 × 2 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "raw = 2 × dp[i-1]", left: "2", op: "×", right: "2", result: "4" },
            { kind: "array", label: "dp", values: [1, 2, 0, 0], indexLabels: ["ε", "a", "ab", "aba"], states: { 1: "active" } },
          ],
        },
        {
          title: "'b' is new → dp[2] = 4",
          body:
            "`'b'` has never appeared either, so `dup = 0` and `dp[2] = 4 − 0 = 4`: `\"\"`, `\"a\"`, `\"b\"`, `\"ab\"`. Store `last['b'] = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4" },
            { kind: "array", label: "dp", values: [1, 2, 4, 0], indexLabels: ["ε", "a", "ab", "aba"], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 3 · double one more time: 2 × 4",
          body:
            "The last character is `'a'` again. Double the current count **first**: `raw = 2 × dp[2] = 2 × 4 = 8`.\n\nEight candidate subsequences - but some may already have been counted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "raw = 2 × dp[i-1]", left: "2", op: "×", right: "4", result: "8" },
            { kind: "array", label: "dp", values: [1, 2, 4, 0], indexLabels: ["ε", "a", "ab", "aba"], states: { 2: "active" } },
          ],
        },
        {
          title: "The previous 'a' duplicates dp[0] of them",
          body:
            "Now the correction. `last['a'] = 1`, so the previous `a` already created `dp[last['a'] - 1] = dp[0] = 1` of those 8: the subsequence `\"a\"` built from `\"\"`.\n\nThat is exactly the one string that would be counted twice - `dup = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "compare", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "last['a']", value: "1" },
                { name: "index", value: "1 − 1 = 0" },
                { name: "dup", value: "dp[0] = 1", state: "found" },
              ],
            },
            { kind: "array", label: "dp", values: [1, 2, 4, 0], indexLabels: ["ε", "a", "ab", "aba"], states: { 0: "compare" } },
          ],
        },
        {
          title: "Subtract: dp[3] = 8 − 1 = 7",
          body:
            "Eight candidates minus the 1 duplicate leaves `7` distinct subsequences of `\"aba\"` (empty included), and `last['a']` moves to 3.\n\nThe counts are reduced modulo 10^9 + 7 - only long strings ever reach the modulus, `\"aba\"` is far too small.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
            { kind: "array", label: "dp", values: [1, 2, 4, 7], indexLabels: ["ε", "a", "ab", "aba"], states: { 0: "visited", 3: "found" } },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Drop the empty one: 7 − 1 = 6",
          body:
            "`dp[3] = 7` counts every distinct subsequence including `\"\"`. The problem wants non-empty ones: `7 − 1 = 6` - `a, b, ab, aa, ba, aba`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 4, 7], indexLabels: ["ε", "a", "ab", "aba"], states: { 3: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "dp[3] − 1 · O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "last-occurrence-dp",
      name: "Last-occurrence DP (per letter)",
      tagline: "Only two facts matter: the total so far, and how many subsequences end with each letter. 26 counters replace the whole dp array.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0; end = [0] * 26",
        "for ch in s:",
        "    k = ord(ch) - ord('a')",
        "    new = total + 1 - end[k]",
        "    end[k] = total + 1",
        "    total = total + new",
        "return total",
      ],
      code: `def distinct_subseq_ii(s):
    MOD = 10**9 + 7
    total = 0
    end = [0] * 26
    for ch in s:
        k = ord(ch) - ord('a')
        new = total + 1 - end[k]
        end[k] = total + 1
        total = (total + new) % MOD
    return total`,
      steps: [
        {
          title: "The same DP, repacked",
          body:
            "The prefix DP kept one value per position, but only two facts are ever needed: `total`, the number of distinct subsequences so far, and for each letter how many of them **end** with it. `end` has just 26 slots.\n\nWe trace `s = \"aba\"` again so the counts match the previous approach: `total = 0`, and every letter starts at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "a"] },
            { kind: "hash", label: "end", entries: [], emptyHint: "26 letters, all 0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "ch = 'a' · new = 0 + 1 − 0",
          body:
            "Appending `'a'` to every subsequence gives `total + 1` candidates (the `+ 1` is `\"a\"` itself). Subtract those already ending in `'a'` so nothing is counted twice: `new = total + 1 − end['a'] = 0 + 1 − 0 = 1`.\n\nCompute the whole expression before touching any counter.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "end", entries: [{ key: "a", value: "0", state: "muted" }] },
            { kind: "calc", label: "new = total + 1 − end[k]", left: "0 + 1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "Apply: end['a'] = 1, total = 1",
          body:
            "After this step every subsequence ending in `'a'` numbers `total_old + 1 = 1` (just `\"a\"`), and `total` grows by `new`: `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "end", entries: [{ key: "a", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "end['a']", value: "1" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "ch = 'b' · new = 1 + 1 − 0",
          body:
            "`total + 1 = 2` candidates: `\"ab\"` and `\"b\"`. Nothing ends in `'b'` yet, so nothing is subtracted: `new = 2 − 0 = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "end",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "new = total + 1 − end[k]", left: "1 + 1", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Apply: end['b'] = 2, total = 3",
          body:
            "`end['b'] = total_old + 1 = 2` and `total = 1 + 2 = 3` - the subsequences are `\"a\"`, `\"b\"`, `\"ab\"`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "end",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "ch = 'a' again · new = 3 + 1 − 1",
          body:
            "This is where the subtraction earns its keep. `total + 1 = 4` candidates: extend all three subsequences with `'a'`, plus `\"a\"` alone. But `end['a'] = 1` of them - `\"a\"` - already exists.\n\n`new = 4 − 1 = 3`: `\"aa\"`, `\"ba\"`, `\"aba\"`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "end",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "2" },
              ],
            },
            { kind: "calc", label: "new = total + 1 − end[k]", left: "3 + 1", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Apply: end['a'] = 4, total = 6",
          body:
            "`end['a'] = total_old + 1 = 4` and `total = 3 + 3 = 6`. The six non-empty subsequences are `a, b, ab, aa, ba, aba`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "end",
              entries: [
                { key: "a", value: "4", state: "new" },
                { key: "b", value: "2" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Return total = 6",
          body:
            "One pass over `s`, one array of 26 counters: `O(n)` time and `O(1)` extra space. For longer strings every value is taken modulo 10^9 + 7 - `\"aba\"` never needs it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "end · final",
              entries: [
                { key: "a", value: "4" },
                { key: "b", value: "2" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: 'the 6 non-empty distinct subsequences of "aba"' },
          ],
        },
      ],
    },
  ],
};

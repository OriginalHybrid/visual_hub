import type { Lesson } from "../../lib/types";

export const stringsDifferByOneCharacter: Lesson = {
  question: 1554,
  statement:
    "You are given a list of strings `words`, all of the same length. Return `true` if two of the strings differ by exactly one character at the same position, and `false` otherwise.",
  example: {
    input: 'words = ["abcd", "acbd", "aacd"]',
    output: "true",
    explanation: '"abcd" and "aacd" differ only at index 1 (b vs a).',
  },
  tags: ["Array", "String", "Hash Table", "Rolling Hash"],
  approaches: [
    {
      id: "brute-force-pairs",
      name: "Compare every pair",
      tagline: "For each pair of strings, count positions where they differ - stop as soon as two differences appear.",
      time: "O(n²·m)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        diff = 0",
        "        for k in range(m):",
        "            if words[i][k] != words[j][k]: diff += 1",
        "            if diff > 1: break",
        "        if diff == 1: return True",
        "return False",
      ],
      code: `def differ_by_one(words):
    n = len(words)
    for i in range(n):
        for j in range(i + 1, n):
            diff = 0
            for k in range(len(words[i])):
                if words[i][k] != words[j][k]:
                    diff += 1
                if diff > 1:
                    break
            if diff == 1:
                return True
    return False`,
      steps: [
        {
          title: "Pair (0, 1): abcd vs acbd",
          body:
            "The outer loops visit every unordered pair once - first `i = 0, j = 1`. A fresh counter `diff = 0` starts, and `k` will walk both strings together.\n\nNothing is concluded until characters are compared.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "0" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 1: b ≠ c → diff = 1",
          body:
            "Index 0 agrees (`a = a`). At index 1, `b` and `c` differ, so `diff` becomes 1 - one difference is still a possible match, so keep scanning.\n\nA second mismatch will end this pair.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words[0] = abcd",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "visited", 1: "compare" },
            },
            {
              kind: "array",
              label: "words[1] = acbd",
              values: ["a", "c", "b", "d"],
              chars: true,
              states: { 0: "visited", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "diff", value: "1", state: "active" }] },
          ],
        },
        {
          title: "k = 2: c ≠ b → diff = 2 → break",
          body:
            "A second mismatch at index 2 pushes `diff` to 2. The check `diff > 1` is now true, so the inner loop breaks - no later match can undo a second difference.\n\nPair (0, 1) is rejected.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words[0] = abcd",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 1: "out", 2: "compare" },
            },
            {
              kind: "array",
              label: "words[1] = acbd",
              values: ["a", "c", "b", "d"],
              chars: true,
              states: { 1: "out", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "diff", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "Pair (0, 2): abcd vs aacd",
          body:
            "The next pair starts clean: `diff = 0` and `k = 0`. Index 0 matches again (`a = a`).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "0" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 1: b ≠ a → diff = 1",
          body:
            "At index 1, `b` and `a` differ: `diff = 1`. Unlike the previous pair, no second mismatch may appear now.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words[0] = abcd",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "visited", 1: "compare" },
            },
            {
              kind: "array",
              label: "words[2] = aacd",
              values: ["a", "a", "c", "d"],
              chars: true,
              states: { 0: "visited", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "diff", value: "1", state: "active" }] },
          ],
        },
        {
          title: "k = 2, 3: no more differences",
          body:
            "`c = c` and `d = d`, so `diff` stays 1 when `k` runs out of characters.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words[0] = abcd",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 2: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "words[2] = aacd",
              values: ["a", "a", "c", "d"],
              chars: true,
              states: { 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "diff", value: "1" }] },
          ],
        },
        {
          title: "diff == 1 → return True",
          body:
            "Exactly one difference: `abcd` and `aacd`. Return `True` immediately - pair (1, 2) is never examined.\n\nWorst case, though, every pair scans every character: O(n²·m).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "pair (0, 2) differs only at index 1" },
          ],
        },
      ],
    },
    {
      id: "wildcard-set",
      name: "Delete one character",
      tagline: "If two strings differ only at position p, deleting that position makes them identical - group each position's deletions in a set.",
      time: "O(n·m²)",
      space: "O(n·m)",
      pseudocode: [
        "for p in range(m):",
        "    seen = set()",
        "    for word in words:",
        "        key = word[:p] + word[p + 1:]",
        "        if key in seen: return True",
        "        seen.add(key)",
        "return False",
      ],
      code: `def differ_by_one(words):
    m = len(words[0])
    for p in range(m):
        seen = set()
        for word in words:
            key = word[:p] + word[p + 1:]
            if key in seen:
                return True
            seen.add(key)
    return False`,
      steps: [
        {
          title: "p = 0: delete the first character",
          body:
            "Fix the position first, then delete that character from every word. Two words that differ only at `p` become identical - a plain set catches them.\n\nStart with `p = 0`, an empty set, and `abcd` → `bcd`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "abcd without index 0",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 0: "out" },
              caption: 'delete index 0 → "bcd"',
            },
            { kind: "hash", label: "seen", entries: [{ key: "bcd", value: "abcd", state: "new" }] },
          ],
        },
        {
          title: "p = 0: cbd, acd - no repeats",
          body:
            "`acbd` → `cbd` and `aacd` → `acd`. All three keys differ, so no pair differs exactly at index 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "bcd", value: "abcd" },
                { key: "cbd", value: "acbd", state: "new" },
                { key: "acd", value: "aacd", state: "new" },
              ],
            },
          ],
        },
        {
          title: "p = 1: new position, new set",
          body:
            "Move to `p = 1` and reset the set - keys from different positions must never mix, or words like `ab` and `ba` would falsely match. First word: `abcd` → `acd`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "abcd without index 1",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 1: "out" },
              caption: 'delete index 1 → "acd"',
            },
            { kind: "hash", label: "seen", entries: [{ key: "acd", value: "abcd", state: "new" }] },
          ],
        },
        {
          title: "acbd → abd: still nothing",
          body:
            "`acbd` without index 1 is `abd` - a new key, so store it too.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "acd", value: "abcd" },
                { key: "abd", value: "acbd", state: "new" },
              ],
            },
          ],
        },
        {
          title: "aacd → acd: already seen!",
          body:
            "`aacd` without index 1 is `acd` - exactly the key `abcd` produced at this same position. The two words agree everywhere except possibly index 1.\n\n`if key in seen` fires.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "aacd without index 1",
              values: ["a", "a", "c", "d"],
              chars: true,
              states: { 1: "out" },
              caption: 'delete index 1 → "acd"',
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "acd", value: "abcd", state: "found" },
                { key: "abd", value: "acbd" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The pair is `abcd` vs `aacd`. Every position was sliced for every word: O(n·m²) time in Python (each slice copies m characters), O(n·m) space for the keys.\n\nThe next approach makes each key O(1).",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "acbd", "aacd"],
              states: { 0: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "same key at p = 1" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash",
      tagline: "Hash each word once - removing one character becomes a single subtraction, so every position costs O(1) per word.",
      time: "O(n·m)",
      space: "O(n)",
      pseudocode: [
        "for each word: fold chars: h = (P * h + ord(c)) % MOD",
        "base = 1",
        "for p from m-1 down to 0:",
        "    seen = {}",
        "    for i, word in enumerate(words):",
        "        key = (hashes[i] - base * ord(word[p])) % MOD",
        "        if key in seen: return True",
        "        seen[key] = i",
        "    base = base * P % MOD",
        "return False",
      ],
      code: `def differ_by_one(words):
    MOD, P = 10**9 + 7, 113
    hashes = []
    for word in words:
        h = 0
        for c in word:
            h = (P * h + ord(c)) % MOD
        hashes.append(h)
    base = 1
    for p in range(len(words[0]) - 1, -1, -1):
        seen = {}
        for i, word in enumerate(words):
            key = (hashes[i] - base * ord(word[p])) % MOD
            if key in seen and words[seen[key]][:p] + words[seen[key]][p+1:] == word[:p] + word[p+1:]:
                return True
            seen[key] = i
        base = base * P % MOD
    return False`,
      steps: [
        {
          title: "Hash every word once",
          body:
            "Treat a word as a number in base `P = 113`: `h = ord(c0)·P³ + ord(c1)·P² + ord(c2)·P + ord(c3)`, kept modulo `10⁹ + 7`. Folding left to right (`h = P·h + ord(c)`) computes it in one pass.\n\nThese hashes never change - later steps only subtract from them.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "hash(word)",
              entries: [
                { key: "abcd", value: "141223658" },
                { key: "acbd", value: "141236314" },
                { key: "aacd", value: "141210889" },
              ],
            },
          ],
        },
        {
          title: "p = 3: base = 1, subtract the last char",
          body:
            "Deleting character `p` means subtracting `ord(word[p]) · P^(m-1-p)` from the hash. At the last position that weight is `P⁰ = 1`.\n\nFor `abcd`: `141223658 - 100 = 141223558`. The three keys are all different.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "p", value: "3" }, { name: "base", value: "1 = 113⁰" }] },
            { kind: "calc", label: "abcd · remove d (ord 100)", left: "141223658", op: "−", right: "100", result: "141223558" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "141223558", value: "abcd" },
                { key: "141236214", value: "acbd" },
                { key: "141210789", value: "aacd" },
              ],
            },
          ],
        },
        {
          title: "p = 2: base = 113",
          body:
            "`base` grows by one factor of P each step, so now it is 113. For `abcd`: `113 · 99 = 11187`, key `141223658 - 11187 = 141212471`.\n\nThe keys `141225240` (acbd) and `141199702` (aacd) differ again.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "p", value: "2" }, { name: "base", value: "113" }] },
            { kind: "calc", label: "abcd · remove c (ord 99)", left: "141223658", op: "−", right: "11187", result: "141212471" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "141212471", value: "abcd" },
                { key: "141225240", value: "acbd" },
                { key: "141199702", value: "aacd" },
              ],
            },
          ],
        },
        {
          title: "p = 1: base = 113² = 12769",
          body:
            "`113 · 113 = 12769`. Now the weight of index 1 is set - the next keys are computed with it.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "base for p = 1", left: "113", op: "×", right: "113", result: "12769" },
            { kind: "vars", items: [{ name: "p", value: "1" }, { name: "base", value: "12769" }] },
          ],
        },
        {
          title: "abcd: 141223658 − 1251362",
          body:
            "`12769 · 98 = 1251362`, so the key is `141223658 - 1251362 = 139972296`. Store `139972296 → abcd`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "base · ord(b)", left: "12769", op: "×", right: "98", result: "1251362" },
            { kind: "calc", label: "abcd", left: "141223658", op: "−", right: "1251362", result: "139972296" },
            { kind: "hash", label: "seen", entries: [{ key: "139972296", value: "abcd", state: "new" }] },
          ],
        },
        {
          title: "acbd: a different key",
          body:
            "Removing `c` (ord 99): `12769 · 99 = 1264131`, key `141236314 - 1264131 = 139972183`.\n\nNot in `seen` - store it.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "base · ord(c)", left: "12769", op: "×", right: "99", result: "1264131" },
            { kind: "calc", label: "acbd", left: "141236314", op: "−", right: "1264131", result: "139972183" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "139972296", value: "abcd" },
                { key: "139972183", value: "acbd", state: "new" },
              ],
            },
          ],
        },
        {
          title: "aacd: same key as abcd",
          body:
            "Removing `a` (ord 97): `12769 · 97 = 1238593`, key `141210889 - 1238593 = 139972296` - already stored for `abcd`.\n\nEqual keys mean the words agree everywhere except position 1.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "base · ord(a)", left: "12769", op: "×", right: "97", result: "1238593" },
            { kind: "calc", label: "aacd", left: "141210889", op: "−", right: "1238593", result: "139972296" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "139972296", value: "abcd", state: "found" },
                { key: "139972183", value: "acbd" },
              ],
            },
          ],
        },
        {
          title: "Verify, then return True",
          body:
            "A hash is only a fingerprint - collisions are possible - so line 14 checks the words directly: `abcd` without index 1 is `acd`, and `aacd` without index 1 is also `acd`. One real difference at index 1.\n\nEvery word is hashed once (O(m)) and each position's key is O(1): O(n·m) time, O(n) space.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "abcd",
              values: ["a", "b", "c", "d"],
              chars: true,
              states: { 1: "found" },
            },
            {
              kind: "array",
              label: "aacd",
              values: ["a", "a", "c", "d"],
              chars: true,
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n·m) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};

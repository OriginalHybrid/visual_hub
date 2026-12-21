import type { Lesson } from "../../lib/types";

export const isomorphicStrings: Lesson = {
  question: 205,
  statement:
    "Given two strings `s` and `t`, determine whether they are isomorphic: the characters of `s` can be replaced to get `t`, keeping the order, so that every occurrence of a character is replaced by the same character - and no two different characters map to the same one.",
  example: {
    input: 's = "egg", t = "add"',
    output: "true",
    explanation: 'e → a and g → d turns "egg" into "add".',
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "pairwise",
      name: "Compare every pair",
      tagline: "Two positions must agree in s exactly when they agree in t - check all pairs.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "if len(s) != len(t): return False",
        "for i in 0 .. n-1:",
        "    for j in i+1 .. n-1:",
        "        if (s[i] == s[j]) != (t[i] == t[j]):",
        "            return False",
        "return True",
      ],
      code: `def is_isomorphic(s, t):
    if len(s) != len(t):
        return False
    for i in range(len(s)):
        for j in range(i + 1, len(s)):
            if (s[i] == s[j]) != (t[i] == t[j]):
                return False
    return True`,
      steps: [
        {
          title: "The rule behind a renaming",
          body:
            "A valid renaming is a **bijection**: positions that share a character in `s` must share one in `t`, and positions with different characters must stay different.\n\nSo for every pair `i < j` we compare `(s[i] == s[j])` with `(t[i] == t[j])`. If any pair disagrees, return False.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Pair (0, 1): compute both sides",
          body:
            "First just compute, without deciding: `s[0] = 'e'` vs `s[1] = 'g'` → different (False). `t[0] = 'a'` vs `t[1] = 'd'` → different (False).\n\nBoth cells of each pair are highlighted, and the arcs connect the positions being compared.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "e vs g", tone: "amber" }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "a vs d", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0] == s[1]", value: "False" },
                { name: "t[0] == t[1]", value: "False" },
              ],
            },
          ],
        },
        {
          title: "False == False → consistent",
          body:
            "The two sides agree, so the `!=` test is False and this pair is fine. The inner loop moves on with `j = 2`.\n\nHad they disagreed, the function would return False right here.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "mismatch?", value: "False", state: "found" }] },
          ],
        },
        {
          title: "Pair (0, 2): e vs g, a vs d",
          body:
            "With `j = 2`: `s[0] = 'e'` vs `s[2] = 'g'` → False; `t[0] = 'a'` vs `t[2] = 'd'` → False.\n\nDifferent in both strings, so consistent again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "e vs g", tone: "amber" }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "a vs d", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0] == s[2]", value: "False" },
                { name: "t[0] == t[2]", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 2): now everything repeats",
          body:
            "`i` moves to 1. `s[1] = 'g'` vs `s[2] = 'g'` → True; `t[1] = 'd'` vs `t[2] = 'd'` → True.\n\nTrue == True, so the last pair is consistent too.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "g vs g", tone: "mint" }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "d vs d", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[1] == s[2]", value: "True", state: "found" },
                { name: "t[1] == t[2]", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "No pair failed → True",
          body:
            "Every pair agreed, so the final `return True` runs. The renaming that witnesses it: `e → a`, `g → d`.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: 'Where it breaks: "foo" and "bar"',
            text: 'Pair (1, 2) gives s[1] == s[2] (o == o, True) but t[1] == t[2] (a vs r, False) - the two sides disagree, so the answer is False.',
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "e → a, g → d" },
          ],
        },
      ],
    },
    {
      id: "encode",
      name: "Encode both strings",
      tagline: "Replace each string by the pattern of first occurrences, then compare the patterns.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "encode(word):",
        "    first = {}",
        "    code = []",
        "    for ch in word:",
        "        if ch not in first:",
        "            first[ch] = len(first)",
        "        code.append(first[ch])",
        "    return code",
        "is_isomorphic(s, t):",
        "    if len(s) != len(t): return False",
        "    return encode(s) == encode(t)",
      ],
      code: `def encode(word):
    first = {}
    code = []
    for ch in word:
        if ch not in first:
            first[ch] = len(first)
        code.append(first[ch])
    return code

def is_isomorphic(s, t):
    if len(s) != len(t):
        return False
    return encode(s) == encode(t)`,
      steps: [
        {
          title: "The fingerprint idea",
          body:
            'Replace each string by the index of the first time each character appears. "egg" → [0, 1, 1] and "add" → [0, 1, 1]: same pattern, same fingerprint.\n\n`first` maps a character to its number and `code` collects the numbers in order.',
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 's = "egg"',
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [], emptyHint: "no characters seen yet" },
            { kind: "vars", items: [{ name: "code", value: "[]" }] },
          ],
        },
        {
          title: "e is new → code 0",
          body:
            "`'e'` is not in `first`, so it gets the current size of the map: `first['e'] = len(first) = 0`.\n\nAppend that to the code: `[0]`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: 's = "egg"',
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [{ key: "e", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "len(first)", value: "0" }, { name: "code", value: "[0]" }] },
          ],
        },
        {
          title: "g is new → code 1",
          body:
            "`'g'` is not in `first` either, so `first['g'] = len(first) = 1`. The code grows to `[0, 1]`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: 's = "egg"',
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "e", value: "0" },
                { key: "g", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(first)", value: "1" }, { name: "code", value: "[0, 1]" }] },
          ],
        },
        {
          title: "Second g reuses 1",
          body:
            "`'g'` is already in `first`, so the `if` body is skipped and we append the stored value 1.\n\n`encode(\"egg\") = [0, 1, 1]`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 's = "egg"',
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "e", value: "0" },
                { key: "g", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "code", value: "[0, 1, 1]", state: "found" }] },
          ],
        },
        {
          title: "Encode t the same way",
          body:
            'The identical loop runs on `t = "add"`: `\'a\'` → 0, `\'d\'` → 1, second `\'d\'` → 1.\n\nIts fingerprint is also `[0, 1, 1]`.',
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 't = "add"',
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "first (for t)",
              entries: [
                { key: "a", value: "0" },
                { key: "d", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "code(t)", value: "[0, 1, 1]", state: "found" }] },
          ],
        },
        {
          title: "Compare the fingerprints → True",
          body:
            "`encode(s) == encode(t)` compares the lists element by element: `[0, 1, 1] == [0, 1, 1]` → True.\n\nAny renaming that preserves the repeat pattern produces the same fingerprint - and only those do.",
          pseudoLine: 11,
          codeLine: 13,
          note: {
            kind: "tip",
            title: 'Why "foo" and "bar" fail',
            text: 'encode("foo") = [0, 1, 1] (the o repeats) but encode("bar") = [0, 1, 2] (all new) - the lists differ, so the answer is False.',
          },
          visual: [
            { kind: "array", label: "code(s)", values: [0, 1, 1], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "code(t)", values: [0, 1, 1], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "True", sub: "same repeat pattern" },
          ],
        },
      ],
    },
    {
      id: "two-maps",
      name: "Two maps (bijection)",
      tagline: "One map s→t, one map t→s. Both must agree on every character pair.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "if len(s) != len(t): return False",
        "s_to_t, t_to_s = {}, {}",
        "for a, b in zip(s, t):",
        "    if a in s_to_t and s_to_t[a] != b: return False",
        "    if b in t_to_s and t_to_s[b] != a: return False",
        "    s_to_t[a] = b",
        "    t_to_s[b] = a",
        "return True",
      ],
      code: `def is_isomorphic(s, t):
    if len(s) != len(t):
        return False
    s_to_t, t_to_s = {}, {}
    for a, b in zip(s, t):
        if a in s_to_t and s_to_t[a] != b:
            return False
        if b in t_to_s and t_to_s[b] != a:
            return False
        s_to_t[a] = b
        t_to_s[b] = a
    return True`,
      steps: [
        {
          title: "Two maps, one per direction",
          body:
            "`s_to_t` remembers how each s-character was renamed; `t_to_s` remembers who claimed each t-character.\n\nThe first pair arrives: `a = 'e'`, `b = 'a'`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "hash", label: "s_to_t", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "t_to_s", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Look e and a up: both missing",
          body:
            "Before storing anything, check: `'e' in s_to_t`? No - the first half of the guard is already False. `'a' in t_to_s`? No as well.\n\nNeither map has anything to contradict.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "s_to_t", entries: [], emptyHint: "'e' not found" },
            { kind: "hash", label: "t_to_s", entries: [], emptyHint: "'a' not found" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "e" },
                { name: "b", value: "a" },
                { name: "lookups", value: "miss · miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Store both directions",
          body:
            "No contradiction, so record the renaming: `s_to_t['e'] = 'a'` and, mirrored, `t_to_s['a'] = 'e'`.\n\nNow `'a'` is claimed - no other letter may map to it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "s_to_t", entries: [{ key: "e", value: "a", state: "new" }] },
            { kind: "hash", label: "t_to_s", entries: [{ key: "a", value: "e", state: "new" }] },
          ],
        },
        {
          title: "Pair (g, d): both new → store",
          body:
            "Next pair `('g', 'd')`: neither map contains these keys, so `g → d` and `d → g` are added.\n\nEach pair is checked before it is stored - never after.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "b", index: 1 }],
            },
            {
              kind: "hash",
              label: "s_to_t",
              entries: [
                { key: "e", value: "a" },
                { key: "g", value: "d", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "t_to_s",
              entries: [
                { key: "a", value: "e" },
                { key: "d", value: "g", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair (g, d) again: hit and agree",
          body:
            "The last pair repeats `('g', 'd')`. Now `'g' in s_to_t` and `s_to_t['g'] == 'd'` - the stored mapping agrees, so the guard does not fire.\n\nSame story for `'d'` in the reverse map: `t_to_s['d'] == 'g'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "g", "g"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "d", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "b", index: 2 }],
            },
            {
              kind: "hash",
              label: "s_to_t",
              entries: [
                { key: "e", value: "a" },
                { key: "g", value: "d", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "t_to_s",
              entries: [
                { key: "a", value: "e" },
                { key: "d", value: "g", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "No pair ever contradicted a stored mapping, so the strings are isomorphic: `e → a`, `g → d`.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Why one map is not enough",
            text: 'With only s→t, s = "ab", t = "aa" would pass: a → a, then b would silently map to a. The reverse map catches that b must map to something unclaimed.',
          },
          visual: [
            {
              kind: "hash",
              label: "s_to_t (final)",
              entries: [
                { key: "e", value: "a" },
                { key: "g", value: "d" },
              ],
            },
            {
              kind: "hash",
              label: "t_to_s (final)",
              entries: [
                { key: "a", value: "e" },
                { key: "d", value: "g" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};

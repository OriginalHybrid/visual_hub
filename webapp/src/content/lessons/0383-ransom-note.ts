import type { Lesson } from "../../lib/types";

export const ransomNote: Lesson = {
  question: 383,
  statement:
    "Given two strings `ransomNote` and `magazine`, return `true` if `ransomNote` can be built from the letters of `magazine`, using each magazine letter at most once. Only lowercase English letters appear.",
  example: {
    input: 'ransomNote = "a", magazine = "b"',
    output: "false",
    explanation: 'The magazine has no "a", so the note cannot be built.',
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "search-and-remove",
      name: "Search and remove",
      tagline: "Keep the magazine as a pool of letters: for each note letter, find it and delete it.",
      time: "O(n · m)",
      space: "O(m)",
      pseudocode: [
        "pool = list(magazine)",
        "for ch in ransom_note:",
        "    if ch not in pool:",
        "        return False",
        "    pool.remove(ch)",
        "return True",
      ],
      code: `def can_construct(ransom_note, magazine):
    pool = list(magazine)
    for ch in ransom_note:
        if ch not in pool:
            return False
        pool.remove(ch)
    return True`,
      steps: [
        {
          title: "Turn the magazine into a pool",
          body:
            "A string cannot lose letters, so copy `magazine` into a list - a pool we can take letters out of.\n\nHere `magazine = \"aab\"` becomes `['a', 'a', 'b']` and the note to spell is `\"aa\"`. With the example `\"a\"` from `\"b\"` the pool would just be `['b']`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "pool = list(magazine)", values: ["a", "a", "b"], chars: true },
            {
              kind: "array",
              label: "ransomNote",
              values: ["a", "a"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
          ],
        },
        {
          title: "First 'a': search the pool",
          body:
            "Take the first needed letter `'a'` and scan the pool for it. The search finds `'a'` at index 0 - that lookup is the computation.\n\nOnly after it succeeds do we decide what to do next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: ["a", "a", "b"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "found", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'a'" },
                { name: "ch in pool", value: "yes · index 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Remove the first 'a'",
          body:
            "The check passed, so `pool.remove('a')` deletes the first matching letter. The pool shrinks to `['a', 'b']` - one magazine letter is spent.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pool after remove",
              values: ["a", "b"],
              chars: true,
              caption: "the remaining 'a' shifted left to index 0",
            },
            {
              kind: "vars",
              items: [
                { name: "spent", value: "'a'" },
                { name: "pool size", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Second 'a': search again",
          body:
            "The loop moves to the second `'a'` of the note. The pool is now `['a', 'b']`, and the search finds `'a'` at index 0 again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: ["a", "b"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "found", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "ransomNote",
              values: ["a", "a"],
              chars: true,
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
          ],
        },
        {
          title: "Remove it too",
          body:
            "Another removal leaves `['b']`. Both letters of `\"aa\"` have now been placed from the magazine.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "pool after remove", values: ["b"], chars: true },
            { kind: "vars", items: [{ name: "placed", value: "2 / 2" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "The loop over the note finished without ever returning `False`, so the note is constructible: `True`.\n\nIf the note had been `\"aaa\"`, the third search would find nothing in the pool and `return False` would run instead.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ransomNote placed",
              values: ["a", "a"],
              chars: true,
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: 'both "a"s came from "aab"' },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter",
      tagline: "Tally the magazine once, then spend one count per note letter.",
      time: "O(n + m)",
      space: "O(k)",
      pseudocode: [
        "counts = Counter(magazine)",
        "for ch in ransom_note:",
        "    if counts[ch] == 0:",
        "        return False",
        "    counts[ch] -= 1",
        "return True",
      ],
      code: `from collections import Counter

def can_construct(ransom_note, magazine):
    counts = Counter(magazine)
    for ch in ransom_note:
        if counts[ch] == 0:
            return False
        counts[ch] -= 1
    return True`,
      steps: [
        {
          title: "Count the magazine once",
          body:
            "`Counter(magazine)` tallies every letter in one pass: here `{a: 1, b: 1}`.\n\nFrom now on each note letter is just a dictionary lookup - the magazine is never scanned again.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "magazine", values: ["a", "b"], chars: true },
            {
              kind: "hash",
              label: "counts = Counter(magazine)",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First 'a': counts['a'] = 1",
          body:
            "Look up the first needed letter. The map says there is **1** `'a'` available.\n\nThat lookup is the computation - the comparison with 0 comes next.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ransomNote",
              values: ["a", "a"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "counts['a']", value: "1" }] },
          ],
        },
        {
          title: "Not zero → spend one",
          body:
            "`1 != 0`, so we do not return. Decrement the count: `1 - 1 = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "found" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "calc", label: "counts['a']", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Second 'a': counts['a'] = 0",
          body:
            "The second `'a'` looks up the same key - now it is **0**.\n\nThe magazine's only 'a' has already been used.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ransomNote",
              values: ["a", "a"],
              chars: true,
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "active" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "counts['a']", value: "0" }] },
          ],
        },
        {
          title: "Zero → return False",
          body:
            "There is nothing left to give, so return `False`.\n\nNote the convenience: `Counter` answers 0 for a key that was never seen - no `KeyError`, no `in` check needed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "False", sub: 'the second "a" had no match' },
          ],
        },
      ],
    },
    {
      id: "count-array",
      name: "Array of 26 counts",
      tagline: "Replace the dictionary with a fixed array indexed by the letter's position in the alphabet.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "counts = [0] * 26",
        "for ch in magazine:",
        "    counts[ord(ch) - ord('a')] += 1",
        "for ch in ransom_note:",
        "    i = ord(ch) - ord('a')",
        "    if counts[i] == 0:",
        "        return False",
        "    counts[i] -= 1",
        "return True",
      ],
      code: `def can_construct(ransom_note, magazine):
    counts = [0] * 26
    for ch in magazine:
        counts[ord(ch) - ord('a')] += 1
    for ch in ransom_note:
        i = ord(ch) - ord('a')
        if counts[i] == 0:
            return False
        counts[i] -= 1
    return True`,
      steps: [
        {
          title: "Count the magazine into 26 slots",
          body:
            "There are only 26 possible letters, so a fixed array replaces the dictionary: slot `ord(ch) - ord('a')` counts each letter.\n\nFor `magazine = \"aab\"` we get `counts[a] = 2` and `counts[b] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "magazine", values: ["a", "a", "b"], chars: true },
            {
              kind: "array",
              label: "counts (first slots)",
              values: [2, 1],
              indexLabels: ["a", "b"],
              states: { 0: "active", 1: "active" },
              caption: "the other 24 slots stay 0",
            },
          ],
        },
        {
          title: "First 'a': compute its index",
          body:
            "For the first note letter `'a'`, the index is `ord('a') - ord('a') = 97 - 97 = 0`.\n\nCompute the index first; the lookup happens next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "i = ord(ch) - ord('a')", left: "97", op: "−", right: "97", result: "0" },
            { kind: "vars", items: [{ name: "ch", value: "'a'" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "Look up counts[0] = 2",
          body:
            "Slot 0 holds **2** - two `'a'`s are available.\n\nThe test `counts[i] == 0` is false, so we continue instead of returning.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [2, 1],
              indexLabels: ["a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "counts[0]", value: "2" },
                { name: "counts[0] == 0", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Spend one: 2 → 1",
          body: "Decrement slot 0: `counts[0] = 2 - 1 = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "counts after decrement",
              values: [1, 1],
              indexLabels: ["a", "b"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Second 'a': counts[0] = 1",
          body:
            "The same letter gives the same index 0. The count is **1**, still not zero, so this `'a'` can also be paid for.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 1],
              indexLabels: ["a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "counts[0]", value: "1" }] },
          ],
        },
        {
          title: "Spend the last one: 1 → 0",
          body:
            "`counts[0] = 1 - 1 = 0`. Both `'a'`s of the note are now accounted for.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "counts after decrement",
              values: [0, 1],
              indexLabels: ["a", "b"],
              states: { 0: "found", 1: "muted" },
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Return True",
          body:
            "Every note letter was covered, so return `True`.\n\nThe one-array trick uses O(1) extra space no matter how long the strings are - only 26 counters ever exist.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Early exit",
            text: "The reference solution also tracks how many distinct note letters are still owed and breaks the magazine loop once all are covered - useful when the magazine is long.",
          },
          visual: [
            {
              kind: "array",
              label: "counts final",
              values: [0, 1],
              indexLabels: ["a", "b"],
              caption: "'b' was never needed",
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

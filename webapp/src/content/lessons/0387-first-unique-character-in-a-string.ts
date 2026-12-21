import type { Lesson } from "../../lib/types";

export const firstUniqueCharacter: Lesson = {
  question: 387,
  statement:
    "Given a string `s`, find the first non-repeating character and return its index. If every character repeats, return `-1`.",
  example: {
    input: 's = "leetcode"',
    output: "0",
    explanation: "'l' appears once and no earlier character exists.",
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For each index, count its character across the whole string. The first count of 1 wins.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(len(s)):",
        "    if s.count(s[i]) == 1:",
        "        return i",
        "return -1",
      ],
      code: `def first_uniq_char(s):
    for i in range(len(s)):
        if s.count(s[i]) == 1:
            return i
    return -1`,
      steps: [
        {
          title: "Pin i = 0 on 'l'",
          body:
            "The literal plan: for each index in order, count how often its character occurs in the whole string. The first index whose count is 1 is the answer.\n\nStart at `i = 0` - the character there is `'l'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "ch", value: "'l'" },
              ],
            },
          ],
        },
        {
          title: "Count 'l' across the string",
          body:
            "`s.count('l')` compares `'l'` with every cell and counts the equal ones. That hidden full sweep is why this approach is O(n²) in total.\n\nOnly index 0 holds `'l'`, so the count is **1**.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "compare", 7: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "s.count('l')", value: "1" }] },
          ],
        },
        {
          title: "1 == 1 → the if fires",
          body:
            "Compare the count with 1: `1 == 1` is true, so `'l'` never repeats and the return statement runs.\n\nEvery character is checked this way - count first, then decide.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "unique → return i",
            },
          ],
        },
        {
          title: "Return i = 0",
          body:
            "`'l'` is the first unique character, so the answer is 0.\n\nThis example was lucky. On `\"aabb\"` every index would be counted in full before `-1` is returned - four scans of four characters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out" },
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "counter-scan",
      name: "Count once, then scan",
      tagline: "Build a frequency table in one pass, then walk left to right and return the first count of 1.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "counts = Counter(s)          # one pass over s",
        "for i, ch in enumerate(s):",
        "    if counts[ch] == 1:",
        "        return i",
        "return -1",
      ],
      code: `from collections import Counter
def first_uniq_char(s):
    counts = Counter(s)
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1`,
      steps: [
        {
          title: "Count every character",
          body:
            "`Counter(s)` walks the string once and tallies each character. In `\"leetcode\"`, `e` appears three times (indexes 1, 2 and 7); every other character appears once.\n\nThis table is the memory the second pass will consult - nothing gets recounted later.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "l", value: "1" },
                { key: "e", value: "3" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "o", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "6" }] },
          ],
        },
        {
          title: "i = 0 · counts['l'] = 1",
          body:
            "Second pass: walk the string in order and read each character's count from the table. At `i = 0`, `ch = 'l'` and the lookup gives **1**.\n\nA dictionary read is O(1), so this check costs nothing compared with `s.count`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "l", value: "1", state: "active" },
                { key: "e", value: "3" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "o", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'l'" },
                { name: "counts[ch]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 == 1 → return 0",
          body:
            "The first character already has count 1, so the `if` is true and we return its index immediately.\n\nHad it been `e` (count 3), the loop would move to the next index - the earliest count of 1 always wins.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "l", value: "1", state: "found" },
                { key: "e", value: "3" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "o", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "unique → return i",
            },
          ],
        },
        {
          title: "Return 0",
          body:
            "Two linear passes instead of a full count per index. The answer is 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "first-index-candidates",
      name: "First index + candidates",
      tagline: "One pass: remember where each character first appeared, and keep the indexes still seen exactly once.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "first, candidates = {}, set()",
        "for i, ch in enumerate(s):",
        "    if ch in first:",
        "        candidates.discard(first[ch])",
        "    else:",
        "        first[ch] = i",
        "        candidates.add(i)",
        "return min(candidates) if candidates else -1",
      ],
      code: `def first_uniq_char(s):
    first, candidates = {}, set()   # char -> first index; indexes seen once
    for i, ch in enumerate(s):
        if ch in first:
            candidates.discard(first[ch])
        else:
            first[ch] = i
            candidates.add(i)
    return min(candidates) if candidates else -1`,
      steps: [
        {
          title: "Two pieces of memory",
          body:
            "One pass is enough if we remember two things: `first` maps each character to the index where it first appeared, and `candidates` holds the indexes whose character has been seen exactly once.\n\nWhen a character appears again, just remove its index from `candidates` - no counts needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
            },
            { kind: "hash", label: "first", entries: [], emptyHint: "no characters yet" },
            { kind: "hash", label: "candidates", entries: [], emptyHint: "no candidates yet" },
          ],
        },
        {
          title: "i = 0 · 'l' is new → add 0",
          body:
            "`'l'` is not in `first`, so this is its first appearance: line 7 stores `first['l'] = 0`, then line 8 adds 0 to `candidates`.\n\nIndex 0 is now a live candidate.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [{ key: "l", value: "0", state: "new" }] },
            { kind: "hash", label: "candidates", entries: [{ key: "0", value: "'l'", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · 'e' is new → add 1",
          body:
            "Same branch for `'e'`: `first['e'] = 1` and `candidates.add(1)`. Two characters, two candidates - both still alive.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "l", value: "0" },
                { key: "e", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "0", value: "'l'" },
                { key: "1", value: "'e'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · 'e' was at 1",
          body:
            "Now `'e'` **is** in `first` - read the stored index: **1**. That index is what the discard will target.\n\nNothing is removed in this step: first the lookup, then the action.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "l", value: "0" },
                { key: "e", value: "1", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "0", value: "'l'" },
                { key: "1", value: "'e'", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "first['e']", value: "1" }] },
          ],
        },
        {
          title: "Discard 1 → candidates = {0}",
          body:
            "`candidates.discard(1)` removes the index of the repeated `'e'`. Only index 0 stays - `'l'` is still the only character seen exactly once.\n\n`discard` does not raise when the value is missing, which matters for the third `'e'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "out", 2: "visited" },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "l", value: "0" },
                { key: "e", value: "1", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "0", value: "'l'" },
                { key: "1", value: "'e'", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "candidates", value: "{0}" }] },
          ],
        },
        {
          title: "i = 7 · third 'e' removes nothing",
          body:
            "Between `i = 3` and `i = 6`, `'t'`, `'c'`, `'o'` and `'d'` were each added once: `candidates = {0, 3, 4, 5, 6}`. At `i = 7`, `'e'` appears again - `first['e']` is still 1, and `discard(1)` is a quiet no-op because 1 is already gone.\n\nA character that repeats can never become unique again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "out", 2: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "l", value: "0" },
                { key: "e", value: "1", state: "active" },
                { key: "t", value: "3" },
                { key: "c", value: "4" },
                { key: "o", value: "5" },
                { key: "d", value: "6" },
              ],
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "0", value: "'l'" },
                { key: "3", value: "'t'" },
                { key: "4", value: "'c'" },
                { key: "5", value: "'o'" },
                { key: "6", value: "'d'" },
              ],
            },
            { kind: "vars", items: [{ name: "discard(1)", value: "already gone", state: "muted" }] },
          ],
        },
        {
          title: "Return min(candidates) = 0",
          body:
            "The loop ends. The smallest surviving candidate is the earliest unique index: `min({0, 3, 4, 5, 6}) = 0`.\n\nIf the set were empty the guard would return `-1` - on `\"aabb\"` every index gets discarded and the answer is -1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "0", value: "'l'", state: "found" },
                { key: "3", value: "'t'", state: "muted" },
                { key: "4", value: "'c'", state: "muted" },
                { key: "5", value: "'o'", state: "muted" },
                { key: "6", value: "'d'", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const largestSubstringBetweenTwoEqualCharacters: Lesson = {
  question: 1624,
  statement:
    "Given a string `s`, return the length of the longest substring between two equal characters, excluding the two characters. A substring is a contiguous run of characters. If no character appears at least twice, return `-1`.",
  example: {
    input: 's = "abca"',
    output: "2",
    explanation:
      "The 'a' at index 0 and the 'a' at index 3 enclose the substring \"bc\", which has length 2.",
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair of positions and keep the widest gap between equal characters.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if s[i] == s[j]:",
        "            best = max(best, j - i - 1)",
        "return best",
      ],
      code: `def max_length_between_equal_characters(s):
    best = -1
    for i in range(len(s)):
        for j in range(i + 1, len(s)):
            if s[i] == s[j]:
                best = max(best, j - i - 1)
    return best`,
      steps: [
        {
          title: "Pin i = 0, scan all j",
          body:
            "For every pair `i < j`, the substring strictly between them has length `j - i - 1`. The brute-force plan is to test **every** pair and keep the widest match.\n\n`best` starts at `-1`, which is also the answer if no pair ever matches. With `n = 4` there are 4·3/2 = 6 pairs to check.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-1" },
                { name: "n", value: "4" },
                { name: "pairs left", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Compare a with b",
          body:
            "`j = 1` is the first partner for `i = 0`. Compare the two letters: `'a'` vs `'b'` - different, so this pair is skipped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "a" },
                { name: "s[j]", value: "b" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare a with c",
          body:
            "`j = 2`: `'a'` vs `'c'` - different again. Still no gap is recorded.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "a" },
                { name: "s[j]", value: "c" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "a matches a at j = 3",
          body:
            "`j = 3`: both letters are `'a'`. This is the only equal pair for `i = 0`, and the arc connects the two matching cells.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "a = a", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "a" },
                { name: "s[j]", value: "a" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Gap 2 → best = 2",
          body:
            "The candidate length is `j - i - 1 = 3 - 0 - 1 = 2` - the substring `\"bc\"`. It beats `best = -1`, so `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why this is the \"easy\" approach",
            text: "Every pair is checked, so a string of 10,000 characters costs about 50 million comparisons - even though only a handful of letters repeat.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "gap = 2", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "gap = j − i − 1",
              left: "3 − 0",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "`i` moves on: `(1, 2)`, `(1, 3)` and `(2, 3)` are all pairs of different letters, so no gap is recorded again.\n\nThe loops end and `best = 2` is returned.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "\"bc\" between the two a's" },
          ],
        },
      ],
    },
    {
      id: "find-rfind",
      name: "First and last occurrence",
      tagline: "For each distinct letter, let Python locate its first and last position in one shot.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for c in set(s):",
        "    first, last = s.find(c), s.rfind(c)",
        "    if first != last:",
        "        best = max(best, last - first - 1)",
        "return best",
      ],
      code: `def max_length_between_equal_characters(s):
    best = -1
    for c in set(s):
        first, last = s.find(c), s.rfind(c)
        if first != last:
            best = max(best, last - first - 1)
    return best`,
      steps: [
        {
          title: "Measure one letter at a time",
          body:
            "For a fixed letter, the widest substring between two equal characters must use its **first** and **last** occurrence - any other pair is narrower.\n\nSo walk over the distinct letters of `s` and let `s.find(c)` / `s.rfind(c)` locate the two ends. `best` starts at -1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
            },
            {
              kind: "hash",
              label: "first / last",
              entries: [
                { key: "a", value: "?", state: "muted" },
                { key: "b", value: "?", state: "muted" },
                { key: "c", value: "?", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-1" },
                { name: "letters", value: "a, b, c" },
              ],
            },
          ],
        },
        {
          title: "c = a: first 0, last 3",
          body:
            "Take the letter `'a'` (set order is arbitrary - the result does not depend on it). It appears at index 0 and again at index 3, so `first = 0` and `last = 3`.\n\nBoth ends light up and the arc spans them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "first", index: 0 },
                { name: "last", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "a … a", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "first / last",
              entries: [
                { key: "a", value: "0 / 3", state: "new" },
                { key: "b", value: "?", state: "muted" },
                { key: "c", value: "?", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "a" },
                { name: "first", value: "0" },
                { name: "last", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Positions differ → candidate",
          body:
            "The two positions differ, so this letter really encloses a substring. If they were equal, the letter appears once and the `if` would skip it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "compare", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "0" },
                { name: "last", value: "3" },
                { name: "first != last", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Gap 2 → best = 2",
          body:
            "Measure the gap and keep the maximum: `best = max(-1, 3 - 0 - 1) = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "gap = 2", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "gap = last − first − 1",
              left: "3 − 0",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "b and c appear once",
          body:
            "For `'b'`, both `find` and `rfind` return 1; for `'c'`, both return 2. Since `first == last`, the `if` fails and `best` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Constant alphabet",
            text: "At most 26 lowercase letters are scanned, each with two built-in searches - that is O(26·n) = O(n) time and O(1) extra space.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
            },
            {
              kind: "hash",
              label: "first / last",
              entries: [
                { key: "a", value: "0 / 3", state: "found" },
                { key: "b", value: "1 / 1", state: "muted" },
                { key: "c", value: "2 / 2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every distinct letter was measured once. The widest span is `'a'` from index 0 to index 3, enclosing 2 characters.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "\"bc\" · only 'a' repeats" },
          ],
        },
      ],
    },
    {
      id: "one-pass-index-map",
      name: "One-pass index map",
      tagline: "Store each letter's first index; every repeat instantly yields a candidate gap.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "first = {}",
        "for i, c in enumerate(s):",
        "    if c in first:",
        "        best = max(best, i - first[c] - 1)",
        "    else:",
        "        first[c] = i",
        "return best",
      ],
      code: `def max_length_between_equal_characters(s):
    best, first = -1, {}
    for i, c in enumerate(s):
        if c in first:
            best = max(best, i - first[c] - 1)
        else:
            first[c] = i
    return best`,
      steps: [
        {
          title: "i = 0: store a at 0",
          body:
            "One pass, remembering only the **first** index where each letter was seen. At `i = 0` the map is empty, so `'a'` is stored with index 0.\n\nNothing can be measured yet - `best` stays -1.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [{ key: "a", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "-1" }] },
          ],
        },
        {
          title: "i = 1: store b at 1",
          body:
            "`'b'` has not been seen either, so the `else` branch runs: `first['b'] = 1`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "-1" }] },
          ],
        },
        {
          title: "i = 2: store c at 2",
          body:
            "Same for `'c'`: `first['c'] = 2`. The map now holds the first home of every letter seen so far.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
                { key: "c", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "-1" }] },
          ],
        },
        {
          title: "i = 3: a is already known",
          body:
            "Now `'a'` reappears at index 3. The lookup `c in first` succeeds and points back to index 0 - the first `'a'`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 0, to: 3, label: "seen before", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0", state: "active" },
                { key: "b", value: "1", state: "muted" },
                { key: "c", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Gap 2 → best = 2",
          body:
            "Between the two `'a'`s lie exactly `i - first[c] - 1 = 3 - 0 - 1 = 2` characters (`\"bc\"`). That beats -1, so `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "gap = 2", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "gap = i − first[c] − 1",
              left: "3 − 0",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The string ends after index 3 and `'a'` was the only repeated letter, so the loop finishes with `best = 2`.\n\nEach character is inserted once and looked up once: `O(n)` time, `O(1)` extra space (at most 26 letters).",
          pseudoLine: 8,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why one pass is enough",
            text: "A letter's widest span always starts at its first occurrence, which is exactly what the map preserves - so the very first repeat already gives the best gap for that letter.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "\"bc\" · O(n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const wordPattern: Lesson = {
  question: 290,
  statement:
    "Given a `pattern` string and a string `s` of space-separated words, return `true` if `s` follows the same pattern. Following means a perfect one-to-one pairing: each letter of `pattern` maps to exactly one word, and each word belongs to exactly one letter.",
  example: {
    input: 'pattern = "abba", s = "dog cat cat dog"',
    output: "true",
    explanation: "a ↔ dog and b ↔ cat, so the words read a b b a - the same shape as abba.",
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "first-occurrence",
      name: "Compare first occurrences",
      tagline: "A letter and its word must appear for the first time at the same position - compare index() for every pair.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "words = s.split()",
        "if len(pattern) != len(words):",
        "    return False",
        "for p, w in zip(pattern, words):",
        "    if pattern.index(p) != words.index(w):",
        "        return False",
        "return True",
      ],
      code: `def word_pattern(pattern, s):
    words = s.split()
    if len(pattern) != len(words):
        return False
    for p, w in zip(pattern, words):
        if pattern.index(p) != words.index(w):
            return False
    return True`,
      steps: [
        {
          title: "Split s into words",
          body:
            "The two sequences are compared position by position, so first cut `s` on spaces: `s.split()` gives `[\"dog\", \"cat\", \"cat\", \"dog\"]`.\n\nFrom here on, `pattern[i]` is always compared with `words[i]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "b", "a"] },
            { kind: "array", label: "words", values: ["dog", "cat", "cat", "dog"] },
          ],
        },
        {
          title: "Lengths agree: 4 = 4",
          body:
            "`len(pattern) = 4` and `len(words) = 4`.\n\nEqual, so `zip` pairs every letter with a word and nothing is silently dropped.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(pattern)", value: "4" },
                { name: "len(words)", value: "4" },
              ],
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "same length - continue" },
          ],
        },
        {
          title: "i = 0 · a and dog both start at 0",
          body:
            "Key idea: two sequences have the same shape exactly when each item's **first occurrence** lines up. At index 0, `pattern.index('a')` is 0 and `words.index('dog')` is 0.\n\n`0 == 0`, so the pair agrees and the loop moves on.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern.index('a')", value: "0" },
                { name: "words.index('dog')", value: "0" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "first positions agree" },
          ],
        },
        {
          title: "i = 1 · b and cat both start at 1",
          body:
            "`pattern.index('b') = 1` and `words.index('cat') = 1`.\n\n`1 == 1` - still consistent.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern.index('b')", value: "1" },
                { name: "words.index('cat')", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "first positions agree" },
          ],
        },
        {
          title: "i = 2 · repeats compare with their first",
          body:
            "Both items repeat: `pattern[2] = 'b'` and `words[2] = 'cat'`. `index()` always returns the **first** occurrence, so the check is still `1 == 1`.\n\nThat is exactly the point - a repeated pair must match where it first appeared.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern.index('b')", value: "1" },
                { name: "words.index('cat')", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "repeat agrees with its first appearance" },
          ],
        },
        {
          title: "i = 3 · a and dog again",
          body:
            "`pattern.index('a') = 0` and `words.index('dog') = 0`.\n\n`0 == 0` - the last pair agrees too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "first positions agree" },
          ],
        },
        {
          title: "Every pair agreed → True",
          body:
            "No mismatch was found, so the loop finishes and returns `True`.\n\nA mismatch would look like `pattern = \"abba\"`, `s = \"dog cat cat fish\"`: at `i = 3`, `pattern.index('a') = 0` but `words.index('fish') = 3` - not equal, so `False`.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this is the slow version",
            text: "Every index() call scans from the start of its sequence, so n pairs cost O(n²). For n = 10,000 that is around 100 million character comparisons.",
          },
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "every first occurrence lined up" },
          ],
        },
      ],
    },
    {
      id: "zip-sets",
      name: "Zip pairs + sets",
      tagline: "Collect every (letter, word) pair; a bijection means the number of pairs equals the number of distinct letters and words.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = s.split()",
        "if len(pattern) != len(words):",
        "    return False",
        "pairs = set(zip(pattern, words))",
        "return len(pairs) == len(set(pattern)) == len(set(words))",
      ],
      code: `def word_pattern(pattern, s):
    words = s.split()
    if len(pattern) != len(words):
        return False
    pairs = set(zip(pattern, words))
    return len(pairs) == len(set(pattern)) == len(set(words))`,
      steps: [
        {
          title: "Split and count first",
          body:
            "`words` has one entry per space-separated token, and the pattern must have exactly as many letters - otherwise some letter would map to nothing (or vice versa).\n\nHere `4 == 4`, so continue.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "b", "a"] },
            { kind: "array", label: "words", values: ["dog", "cat", "cat", "dog"] },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "one word per letter" },
          ],
        },
        {
          title: "Zip into (letter, word) pairs",
          body:
            "`zip(pattern, words)` walks both sequences together and produces one tuple per position: `(a, dog)`, `(b, cat)`, `(b, cat)`, `(a, dog)`.\n\nEach tuple records one claim: *this letter stands for this word*.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "zip(pattern, words)",
              values: ["(a, dog)", "(b, cat)", "(b, cat)", "(a, dog)"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "The set keeps 2 distinct pairs",
          body:
            "`set(...)` removes the duplicates: only `(a, dog)` and `(b, cat)` remain, so `len(pairs) = 2`.\n\nTwo pairs means at most two letters and at most two words are involved - the repeats added nothing new.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "(a, dog)", value: "kept" },
                { key: "(b, cat)", value: "kept" },
              ],
            },
            { kind: "vars", items: [{ name: "len(pairs)", value: "2" }] },
          ],
        },
        {
          title: "Distinct letters: 2",
          body:
            "`set(pattern)` is `{a, b}` - two different letters.\n\nIf two letters shared one word, there would be fewer pairs than letters.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              caption: "duplicates collapse in the set",
            },
            { kind: "vars", items: [{ name: "len(set(pattern))", value: "2" }] },
          ],
        },
        {
          title: "Distinct words: 2",
          body:
            "`set(words)` is `{dog, cat}` - two different words.\n\nIf two words belonged to one letter, there would be fewer pairs than words.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "len(set(words))", value: "2" }] },
          ],
        },
        {
          title: "2 == 2 == 2 → True",
          body:
            "All three counts are equal. `pairs = letters` forces every letter to have its own word; `pairs = words` forces every word to have its own letter. Together: a perfect bijection.\n\nSo the function returns `True`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(pairs)", value: "2" },
                { name: "len(set(pattern))", value: "2" },
                { name: "len(set(words))", value: "2" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "2 == 2 == 2" },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-maps",
      name: "Two hash maps",
      tagline: "Walk the pairs once and keep both directions of the mapping honest - letter to word and word to letter.",
      time: "O(n)",
      space: "O(c)",
      pseudocode: [
        "words = s.split()",
        "if len(pattern) != len(words):",
        "    return False",
        "p2w, w2p = {}, {}",
        "for p, w in zip(pattern, words):",
        "    if p in p2w and p2w[p] != w:",
        "        return False",
        "    if w in w2p and w2p[w] != p:",
        "        return False",
        "    p2w[p] = w",
        "    w2p[w] = p",
        "return True",
      ],
      code: `def word_pattern(pattern, s):
    words = s.split()
    if len(pattern) != len(words):
        return False
    p2w, w2p = {}, {}
    for p, w in zip(pattern, words):
        if p in p2w and p2w[p] != w:
            return False
        if w in w2p and w2p[w] != p:
            return False
        p2w[p] = w
        w2p[w] = p
    return True`,
      steps: [
        {
          title: "Split and count first",
          body:
            "Same setup as before: `words = s.split()` must have exactly one word per pattern letter.\n\n`4 == 4`, so the loop can pair them one by one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "b", "a"] },
            { kind: "array", label: "words", values: ["dog", "cat", "cat", "dog"] },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "one word per letter" },
          ],
        },
        {
          title: "i = 0 · look up a and dog",
          body:
            "Before writing anything, check both maps. `p2w['a']` - not there. `w2p['dog']` - not there.\n\nBoth lookups miss, so this pair is brand new and may be recorded.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "p2w", entries: [], emptyHint: "lookup 'a' → miss" },
            { kind: "hash", label: "w2p", entries: [], emptyHint: "lookup 'dog' → miss" },
          ],
        },
        {
          title: "Record a → dog in both maps",
          body:
            "The check passed, so now assign: `p2w['a'] = 'dog'` and its mirror `w2p['dog'] = 'a'`.\n\nKeeping both directions is what makes the next steps O(1) instead of a rescan.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why two maps",
            text: "With only p2w, the pairs a → dog and b → dog would both be accepted (two letters, one word). The reverse map w2p rejects the second one.",
          },
          visual: [
            { kind: "hash", label: "p2w", entries: [{ key: "a", value: "dog", state: "new" }] },
            { kind: "hash", label: "w2p", entries: [{ key: "dog", value: "a", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · look up b and cat",
          body:
            "`p2w['b']` - miss. `w2p['cat']` - miss.\n\nBoth maps only know about `a`/`dog`, so `b`/`cat` is free to claim.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "p2w", entries: [{ key: "a", value: "dog" }] },
            { kind: "hash", label: "w2p", entries: [{ key: "dog", value: "a" }] },
            {
              kind: "vars",
              items: [
                { name: "p2w['b']", value: "miss", state: "muted" },
                { name: "w2p['cat']", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Record b → cat",
          body:
            "Assign both directions again: `p2w['b'] = 'cat'`, `w2p['cat'] = 'b'`.\n\nEach map now has two rows - one per distinct letter and word.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "p2w",
              entries: [
                { key: "a", value: "dog" },
                { key: "b", value: "cat", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "w2p",
              entries: [
                { key: "dog", value: "a" },
                { key: "cat", value: "b", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · b and cat again",
          body:
            "Both are repeats, so both lookups hit: `p2w['b'] = 'cat'` equals the current word, and `w2p['cat'] = 'b'` equals the current letter.\n\nNo contradiction, and nothing new to store.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "p2w",
              entries: [
                { key: "a", value: "dog" },
                { key: "b", value: "cat", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "w2p",
              entries: [
                { key: "dog", value: "a" },
                { key: "cat", value: "b", state: "found" },
              ],
            },
            { kind: "calc", left: "cat", op: "==", right: "cat", result: "True", verdict: "match", verdictText: "both maps agree" },
          ],
        },
        {
          title: "i = 3 · a and dog again",
          body:
            "`p2w['a'] = 'dog'` equals the current word, and `w2p['dog'] = 'a'` equals the current letter.\n\nStill consistent - the pair is simply a repeat of index 0.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "cat", "dog"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "p2w",
              entries: [
                { key: "a", value: "dog", state: "found" },
                { key: "b", value: "cat" },
              ],
            },
            {
              kind: "hash",
              label: "w2p",
              entries: [
                { key: "dog", value: "a", state: "found" },
                { key: "cat", value: "b" },
              ],
            },
            { kind: "calc", left: "dog", op: "==", right: "dog", result: "True", verdict: "match", verdictText: "both maps agree" },
          ],
        },
        {
          title: "No contradictions → True",
          body:
            "The loop ends without ever returning `False`, so the function returns `True`: `abba ↔ dog cat cat dog`.\n\nEvery pair was checked and stored in O(1), so the whole pass is O(n) time and O(c) space for `c` distinct letters.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "p2w (final)",
              entries: [
                { key: "a", value: "dog" },
                { key: "b", value: "cat" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(c) space" },
          ],
        },
      ],
    },
  ],
};

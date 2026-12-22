import type { Lesson } from "../../lib/types";

const ORDER = "hlabcdefgijkmnopqrstuvwxyz".split("");

export const verifyingAlienDictionary: Lesson = {
  question: 953,
  statement:
    "In an alien language the alphabet is given by `order` - a permutation of the 26 lowercase letters, first letter most significant. Given a list of `words` written in that language, return `true` if they are sorted lexicographically according to `order`.",
  example: {
    input: 'words = ["hello", "leetcode"], order = "hlabcdefgijkmnopqrstuvwxyz"',
    output: "true",
    explanation:
      "The first differing characters are 'h' and 'l'; in this order h (position 0) comes before l (position 1), so the words are sorted.",
  },
  tags: ["Array", "String", "Hash Table"],
  approaches: [
    {
      id: "index-lookup",
      name: "Brute force with order.index",
      tagline: "Compare neighbours character by character, scanning order for every position.",
      time: "O(n·l·26)",
      space: "O(1)",
      pseudocode: [
        "for each adjacent pair (w1, w2):",
        "    for k in 0..min(len(w1), len(w2))-1:",
        "        if w1[k] != w2[k]:",
        "            if order.index(w1[k]) > order.index(w2[k]): return False",
        "            break",
        "    else:                       # one word is a prefix of the other",
        "        if len(w1) > len(w2): return False",
        "return True",
      ],
      code: `def is_alien_sorted(words, order):
    for i in range(len(words) - 1):
        w1, w2 = words[i], words[i + 1]
        for k in range(min(len(w1), len(w2))):
            if w1[k] != w2[k]:
                if order.index(w1[k]) > order.index(w2[k]):
                    return False
                break
        else:
            if len(w1) > len(w2):
                return False
    return True`,
      steps: [
        {
          title: "The alien alphabet is order",
          body:
            "Words are sorted lexicographically - but with `order` as the alphabet. To decide which character comes first we must find its position in `order`.\n\nStart with the first pair, `hello` and `leetcode`, and compare position `k = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ORDER,
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "h", index: 0 },
                { name: "l", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "hello vs leetcode" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First difference: 'h' ≠ 'l'",
          body:
            "Compare the characters at index 0 of both words: `w1[0] = 'h'` and `w2[0] = 'l'`. They differ, so this position decides the order - no need to look further.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "w1 = hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "array",
              label: "w2 = leetcode",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "k", index: 0 }],
            },
          ],
        },
        {
          title: "Look up both positions in order",
          body:
            "Now the expensive part: scan `order` for `'h'` → it sits at index 0; scan again for `'l'` → index 1.\n\nThat is the computation - two index lookups, each up to 26 comparisons.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ORDER,
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "h", index: 0 },
                { name: "l", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "order.index('h')", value: "0", state: "found" },
                { name: "order.index('l')", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "0 > 1? No → break",
          body:
            "Compare the two positions: `0 > 1` is False, so `hello` does not come after `leetcode`. The `break` ends the character loop and the pair is accepted.\n\nHad the first position been larger, the function would return False immediately.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0", op: ">", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "return False?", value: "no", state: "muted" },
                { name: "action", value: "break - pair is sorted", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Prefix rule: shorter word first",
          body:
            "What if no character differed? The `for` loop would finish without `break`, so Python runs the `else` branch: the shorter word must come first.\n\nExample: `app` before `apple` is fine, but `apple` before `app` is not - `len(w1) > len(w2)` would return False.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Easy to forget",
            text: "Without the prefix check, [\"apple\", \"app\"] would wrongly pass - every compared character matches.",
          },
          visual: [
            {
              kind: "array",
              label: "w1 = app",
              chars: true,
              values: ["a", "p", "p"],
              states: { 2: "visited" },
            },
            {
              kind: "array",
              label: "w2 = apple",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 2: "visited", 3: "muted", 4: "muted" },
              caption: "no differing character → compare lengths",
            },
            { kind: "vars", items: [{ name: "len(w1) > len(w2)", value: "3 > 5 → False" }] },
          ],
        },
        {
          title: "No pair failed → return True",
          body:
            "All adjacent pairs passed, so the list is sorted in the alien order. Return True.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "leetcode"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "every adjacent pair is sorted" },
          ],
        },
      ],
    },
    {
      id: "rank-tuples",
      name: "Rank tuples + sorted",
      tagline: "Turn each word into a tuple of ranks and ask whether the list of tuples is sorted.",
      time: "O(n·l log n)",
      space: "O(n·l)",
      pseudocode: [
        "rank = {c: i for i, c in enumerate(order)}",
        "keys = [tuple(rank[c] for c in w) for w in words]",
        "return keys == sorted(keys)",
      ],
      code: `def is_alien_sorted(words, order):
    rank = {c: i for i, c in enumerate(order)}
    keys = [tuple(rank[c] for c in w) for w in words]
    return keys == sorted(keys)`,
      steps: [
        {
          title: "Map every letter to its rank",
          body:
            "Precompute the position of every character once: `rank[c] = index of c in order`. After this, any comparison is a dictionary lookup instead of a scan.\n\nHere `h → 0`, `l → 1`, `a → 2`, and so on.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ORDER,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "h", value: "0", state: "new" },
                { key: "l", value: "1", state: "new" },
                { key: "a", value: "2", state: "new" },
                { key: "e", value: "6" },
                { key: "o", value: "14" },
              ],
            },
          ],
        },
        {
          title: "hello → (0, 6, 1, 1, 14)",
          body:
            "Convert the first word character by character: h → 0, e → 6, l → 1, l → 1, o → 14.\n\nThe tuple preserves the letters in order, so comparing tuples compares words exactly like the alien alphabet would.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "hello as ranks",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              indexLabels: [0, 6, 1, 1, 14],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "the small number under each cell is its rank",
            },
            {
              kind: "hash",
              label: "rank lookups",
              entries: [
                { key: "h", value: "0", state: "found" },
                { key: "e", value: "6", state: "found" },
                { key: "l", value: "1", state: "found" },
                { key: "o", value: "14", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "key", value: "(0, 6, 1, 1, 14)" }] },
          ],
        },
        {
          title: "leetcode → (1, 6, 6, 19, 4, 14, 5, 6)",
          body:
            "Same conversion for the second word: l → 1, e → 6, e → 6, t → 19, c → 4, o → 14, d → 5, e → 6.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "leetcode as ranks",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              indexLabels: [1, 6, 6, 19, 4, 14, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "vars", items: [{ name: "key", value: "(1, 6, 6, 19, 4, 14, 5, 6)" }] },
          ],
        },
        {
          title: "Tuple compare: 0 < 1 decides it",
          body:
            "Python compares tuples element by element and stops at the first difference: 0 vs 1. Since `0 < 1`, the first tuple is smaller - the rest of the elements never matter.\n\nSo `keys` is already in sorted order.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "key(hello)",
              values: [0, 6, 1, 1, 14],
              states: { 0: "compare" },
              caption: "first element is 0",
            },
            {
              kind: "array",
              label: "key(leetcode)",
              values: [1, 6, 6, 19, 4, 14, 5, 6],
              states: { 0: "compare" },
              caption: "first element is 1",
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "first rank already decides" },
          ],
        },
        {
          title: "keys == sorted(keys) → True",
          body:
            "Sorting the tuples would not change their order, so the comparison is True. Return True.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "sorted(keys)",
              entries: [
                { key: "1st", value: "(0, 6, 1, 1, 14)", state: "found" },
                { key: "2nd", value: "(1, 6, 6, 19, 4, 14, 5, 6)", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n·l log n) time · O(n·l) space" },
          ],
        },
      ],
    },
    {
      id: "rank-map-scan",
      name: "Rank map + adjacent scan",
      tagline: "Build the rank map once, then compare each neighbouring pair in one pass.",
      time: "O(n·l)",
      space: "O(1)",
      pseudocode: [
        "rank = {c: i for i, c in enumerate(order)}",
        "for each adjacent pair (w1, w2):",
        "    for k in 0..min(len(w1), len(w2))-1:",
        "        if w1[k] != w2[k]:",
        "            if rank[w1[k]] > rank[w2[k]]: return False",
        "            break",
        "    else:",
        "        if len(w1) > len(w2): return False",
        "return True",
      ],
      code: `def is_alien_sorted(words, order):
    rank = {c: i for i, c in enumerate(order)}
    for w1, w2 in zip(words, words[1:]):
        for k in range(min(len(w1), len(w2))):
            if w1[k] != w2[k]:
                if rank[w1[k]] > rank[w2[k]]:
                    return False
                break
        else:
            if len(w1) > len(w2):
                return False
    return True`,
      steps: [
        {
          title: "Build the rank map once",
          body:
            "Same idea as before, but now the pair comparison uses `rank[c]`. One O(26) setup makes every later lookup O(1) - this is the version you would write in an interview.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ORDER,
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "h", value: "0", state: "new" },
                { key: "l", value: "1", state: "new" },
                { key: "a", value: "2" },
                { key: "e", value: "6" },
                { key: "o", value: "14" },
              ],
            },
          ],
        },
        {
          title: "Compare hello and leetcode at k = 0",
          body:
            "Take the first adjacent pair and start at the first character: `'h'` versus `'l'`. They differ, so this position decides the pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "w1 = hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "array",
              label: "w2 = leetcode",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "k", index: 0 }],
            },
          ],
        },
        {
          title: "Look up both ranks: 0 and 1",
          body:
            "Ask the map: `rank['h'] = 0` and `rank['l'] = 1`. Both rows are highlighted - the values are now in hand, before any comparison.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "h", value: "0", state: "found" },
                { key: "l", value: "1", state: "found" },
                { key: "a", value: "2", state: "muted" },
                { key: "e", value: "6", state: "muted" },
                { key: "o", value: "14", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rank['h']", value: "0" },
                { name: "rank['l']", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 > 1 is False → break",
          body:
            "The code asks `rank[w1[k]] > rank[w2[k]]`, i.e. `0 > 1`, which is False - h comes before l. No violation, so `break` and move to the next pair.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0", op: ">", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "violation?", value: "no", state: "muted" },
                { name: "action", value: "break", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Prefix case: shorter must come first",
          body:
            "If every character matched, the loop ends without `break` and the `else` branch compares lengths: `app` before `apple` is valid, `apple` before `app` is not.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why the else belongs to for",
            text: "Python's for-else runs only when the loop was not broken - exactly the condition 'one word is a prefix of the other'.",
          },
          visual: [
            {
              kind: "array",
              label: "w1 = app",
              chars: true,
              values: ["a", "p", "p"],
              states: { 2: "visited" },
            },
            {
              kind: "array",
              label: "w2 = apple",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 2: "visited", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "len(w1) > len(w2)", value: "3 > 5 → no violation" }] },
          ],
        },
        {
          title: "No pair failed → return True",
          body:
            "The only pair passed and nothing was rejected, so the words are sorted in the alien dictionary order. Return True.\n\nEach character is looked at once and each lookup is O(1): O(n·l) overall.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "rank (final)",
              entries: [
                { key: "h", value: "0" },
                { key: "l", value: "1" },
                { key: "e", value: "6" },
                { key: "o", value: "14" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n·l) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};

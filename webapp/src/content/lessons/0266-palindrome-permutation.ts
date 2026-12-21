import type { Lesson } from "../../lib/types";

export const palindromePermutation: Lesson = {
  question: 266,
  statement:
    "Given a string `s`, return `true` if a permutation of the string could form a palindrome, and `false` otherwise. A palindrome reads the same forwards and backwards.",
  example: {
    input: 's = "aab"',
    output: "true",
    explanation: '"aab" can be rearranged into "aba", which is a palindrome.',
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "every-permutation",
      name: "Try every permutation",
      tagline: "Generate every distinct ordering and check whether one reads the same both ways.",
      time: "O(n! · n)",
      space: "O(n!)",
      pseudocode: [
        "from itertools import permutations",
        "for perm in set(permutations(s)):",
        "    word = ''.join(perm)",
        "    if word == word[::-1]:",
        "        return True",
        "return False",
      ],
      code: `from itertools import permutations

def can_permute_palindrome(s):
    for perm in set(permutations(s)):
        word = ''.join(perm)
        if word == word[::-1]:
            return True
    return False`,
      steps: [
        {
          title: "Enumerate distinct orderings",
          body:
            "A palindromic permutation is just a permutation that reads the same both ways. The most literal solution generates all of them and checks each one.\n\n`set()` collapses duplicates - the two `'a'`s are indistinguishable - so 3! = 6 raw orderings become 3 distinct words.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
            },
            {
              kind: "array",
              label: "set(permutations(s))",
              values: ["aab", "aba", "baa"],
              caption: "3 distinct orderings - set order is arbitrary",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "raw orderings", value: "3! = 6" },
                { name: "distinct", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Candidate 'aab': compare ends",
          body:
            "Take the first candidate, `word = 'aab'`. A word can only be a palindrome if its first and last characters match, so compute exactly that comparison first.\n\n`word[0] = 'a'` and `word[-1] = 'b'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "compare", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "ends", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Mismatch → discard candidate",
          body:
            "The ends differ, so `word == word[::-1]` is already False - no need to look at the middle. The candidate is dropped and the loop moves on.\n\nNext up: `'aba'`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["aab", "aba", "baa"],
              states: { 0: "out", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "word[::-1]", value: "'baa'" },
                { name: "word == word[::-1]", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Candidate 'aba': 'a' vs 'a'",
          body:
            "Compare the ends again: `'a' == 'a'` is True. That is necessary but not sufficient - the inner characters still have to agree.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "compare", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "ends", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "ends match - keep checking",
            },
          ],
        },
        {
          title: "Inner pair 'b' vs 'b'",
          body:
            "The reverse comparison walks inward: `word[1] = 'b'` against `word[-2] = 'b'`. They match too.\n\nAn odd-length word has a centre that pairs with itself - here the middle `'b'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "compare", 2: "found" },
              pointers: [{ name: "inner", index: 1 }],
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'b'",
              result: "True",
              verdict: "match",
              verdictText: "centre pairs with itself",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every mirrored pair matched, so `word == word[::-1]` is True and the function returns immediately - `'baa'` is never checked.\n\nFor `\"code\"` all 4! = 24 orderings keep the same four letters, and no ordering can pair `'c'`, `'o'`, `'d'`, `'e'` with themselves - the answer would be `False`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["aab", "aba", "baa"],
              states: { 0: "out", 1: "found", 2: "out" },
            },
            { kind: "answer", label: "return", value: "true", sub: '"aba" is a palindrome' },
          ],
        },
      ],
    },
    {
      id: "count-odd",
      name: "Count characters, tally odds",
      tagline: "A palindrome is mirrored pairs plus at most one centre - so count each character and tally the odd counts.",
      time: "O(n)",
      space: "O(k) for k distinct characters",
      pseudocode: [
        "counts = {}",
        "for ch in s:",
        "    counts[ch] = counts.get(ch, 0) + 1",
        "odd = 0",
        "for count in counts.values():",
        "    if count % 2 == 1:",
        "        odd += 1",
        "return odd <= 1",
      ],
      code: `def can_permute_palindrome(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    odd = 0
    for count in counts.values():
        if count % 2 == 1:
            odd += 1
    return odd <= 1`,
      steps: [
        {
          title: "Count every character",
          body:
            "A palindrome is built from mirrored pairs plus at most one centre, so the order of `s` does not matter - only how many times each character appears.\n\nStart an empty dictionary and scan the string once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "nothing counted yet" },
          ],
        },
        {
          title: "First 'a' → a: 1",
          body:
            "`counts.get('a', 0)` returns 0 because `'a'` is new, then 1 is added: `counts['a'] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Second 'a' → a: 2",
          body:
            "The same key is hit again: `1 + 1 = 2`. An even count means this character can supply a mirrored pair.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Count 'b' → b: 1",
          body:
            "After the scan the dictionary is `{'a': 2, 'b': 1}`. From here on the count map, not the string, decides everything.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tally a: 2 % 2 = 0",
          body:
            "Loop over the counts. For `'a'` compute `2 % 2 = 0` - the remainder is 0, so the `if` is False and `odd` stays 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "odd", value: "0" }] },
          ],
        },
        {
          title: "Tally b: 1 % 2 = 1 → odd",
          body:
            "For `'b'`, `1 % 2 = 1`: one unpaired copy. The condition is True, so `odd` increments to 1.\n\nThis is the only character that could sit in the centre.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "muted" },
                { key: "b", value: "1", state: "active" },
              ],
            },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "odd", value: "0 → 1", state: "active" }] },
          ],
        },
        {
          title: "Decide: odd = 1 ≤ 1",
          body:
            "A palindrome tolerates at most one odd count - the middle character. `1 <= 1` is True.\n\nFor `\"code\"` the tally would be 4 (c, o, d, e each appear once), and `4 <= 1` is False.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "at most one odd count",
            },
            { kind: "answer", label: "return", value: "true", sub: '"aba": b in the middle' },
          ],
        },
      ],
    },
    {
      id: "bitmask",
      name: "Flip a bitmask",
      tagline: "Track parity with one integer: XOR flips a bit per character, and at most one bit may remain set.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "mask = 0",
        "for ch in s:",
        "    bit = 1 << (ord(ch) - ord('a'))",
        "    mask ^= bit",
        "return mask & (mask - 1) == 0",
      ],
      code: `def can_permute_palindrome(s):
    mask = 0
    for ch in s:
        mask ^= 1 << (ord(ch) - ord('a'))
    return mask & (mask - 1) == 0`,
      steps: [
        {
          title: "mask = 0, all parities even",
          body:
            "Only parity matters, so give each character one bit: it ends up 1 exactly when the count is odd. `mask` starts at 0.\n\nXOR flips a bit, and flipping twice cancels - exactly the behaviour an occurrence count needs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "mask", value: "0b000" }] },
          ],
        },
        {
          title: "Flip 'a': 0 ^ 1 = 1",
          body:
            "`ord('a') - ord('a') = 0`, so `'a'` owns bit 0: `1 << 0 = 1`. XOR with 0 sets the bit: `mask = 0b001`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "1 << 0 = 0b001" },
                { name: "mask", value: "0b001", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Flip 'a' again → bit clears",
          body:
            "Second `'a'`: `0b001 ^ 0b001 = 0`. Two occurrences cancel - the count of `'a'` is even, so its bit is off again.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", left: "0b001", op: "^", right: "0b001", result: "0" },
            { kind: "vars", items: [{ name: "mask", value: "0b000", state: "new" }] },
          ],
        },
        {
          title: "Flip 'b': 0 ^ 2 = 2",
          body:
            "`ord('b') - ord('a') = 1`, so `'b'` is bit 1: `1 << 1 = 2`. `mask` becomes `0b010`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "calc", left: "0", op: "^", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "1 << 1 = 0b010" },
                { name: "mask", value: "0b010", state: "new" },
              ],
            },
          ],
        },
        {
          title: "At most one bit? mask & (mask-1)",
          body:
            "`mask & (mask - 1)` removes the lowest set bit. If the result is 0, at most one bit was set - exactly the palindrome condition.\n\nHere `0b010 - 1 = 0b001`, then `0b010 & 0b001 = 0`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "mask - 1", left: "0b010", op: "-", right: "0b001", result: "0b001" },
            {
              kind: "calc",
              label: "mask & (mask - 1)",
              left: "0b010",
              op: "&",
              right: "0b001",
              result: "0",
              verdict: "match",
              verdictText: "at most one bit set",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Zero means at most one odd count, so return True - one pass and one integer, no dictionary.\n\nFor `\"code\"` all four characters are distinct, so four bits end up set: `mask & (mask - 1)` would not be 0 and the answer would be False.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

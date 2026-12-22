import type { Lesson } from "../../lib/types";

export const determineIfTwoStringsAreClose: Lesson = {
  question: 1657,
  statement:
    "Two strings are close if you can turn one into the other with any number of two operations: **1)** swap any two existing characters; **2)** transform every occurrence of one existing character into another existing character, and the other character into the first. Given `word1` and `word2`, return `true` if they are close.",
  example: {
    input: 'word1 = "abc", word2 = "bca"',
    output: "true",
    explanation:
      "word2 is just a reordering of word1, reachable with operation 1 alone. In contrast \"a\" and \"aa\" are not close - their lengths differ, and neither operation adds or removes characters.",
  },
  tags: ["Hash Table", "String", "Sorting", "Counting"],
  approaches: [
    {
      id: "sets-sorted-counts",
      name: "Sets + sorted counts",
      tagline:
        "Check the three invariants one by one: same length, same character set, same multiset of frequencies.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "def close_strings(word1, word2):",
        "    if len(word1) != len(word2): return False",
        "    count1, count2 = frequency map of each word",
        "    if set(count1) != set(count2): return False",
        "    return sorted(count1.values()) == sorted(count2.values())",
      ],
      code: `from collections import Counter

def close_strings(word1, word2):
    if len(word1) != len(word2):
        return False
    count1, count2 = Counter(word1), Counter(word2)
    if set(count1) != set(count2):
        return False
    return sorted(count1.values()) == sorted(count2.values())`,
      steps: [
        {
          title: "Lengths must match first",
          body:
            "Both words have length 3, so the early exit is skipped. Length is the first invariant: the operations only reorder or rename characters, never add or remove them.\n\nFor `word1 = \"a\"` and `word2 = \"aa\"` this line alone would return `false`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "word1", values: ["a", "b", "c"], chars: true },
            { kind: "array", label: "word2", values: ["b", "c", "a"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "len(word1)", value: "3" },
                { name: "len(word2)", value: "3" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count each letter",
          body:
            "`Counter` turns each word into `letter → frequency`. Both words share the letters a, b, c, each appearing once - only the order differs.\n\nThese two maps answer both remaining questions: **which** letters exist, and **how often** each appears.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count1",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Same character set?",
          body:
            "Operation 2 only renames characters that already exist, so no letter may appear in one word and be missing from the other.\n\nHere both sets are `{a, b, c}` - equal, so we do not return false.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "set(count1)", value: "{a, b, c}" },
                { name: "set(count2)", value: "{a, b, c}" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Same multiset of frequencies",
          body:
            "Sorted counts are `[1, 1, 1]` for both words, so the two lists are equal and the function returns `true`.\n\nWhy compare only the **multiset**? Operation 2 swaps two whole characters, so a word with counts `(2, 1)` can become `(1, 2)` - counts trade places between letters. The collection of counts is preserved, the letter they belong to is not.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "sorted(count1.values())", values: [1, 1, 1] },
            { kind: "array", label: "sorted(count2.values())", values: [1, 1, 1] },
            { kind: "vars", items: [{ name: "equal?", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Second example: a vs aa",
          body:
            "`len(\"a\") = 1` but `len(\"aa\") = 2`, so line 4 returns `false` immediately.\n\nNo swaps or character transforms can create the extra 'a' - the length check rejects it before any counting.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "word1", values: ["a"], chars: true },
            { kind: "array", label: "word2", values: ["a", "a"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "len(word1)", value: "1" },
                { name: "len(word2)", value: "2" },
                { name: "return", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Third example: cabbba vs abbccc",
          body:
            "counts: `cabbba = {a: 2, b: 3, c: 1}` and `abbccc = {a: 1, b: 3, c: 2}`. The per-letter numbers differ - a has 2 vs 1 - but both sorted lists are `[1, 2, 3]`, so the answer is `true`.\n\nOperation 2 lets a and c trade their counts, which is exactly what comparing multisets allows.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count1 (cabbba)",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "3" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "count2 (abbccc)",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "3" },
                { key: "c", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "sorted values", value: "[1, 2, 3] both" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "abc and bca are close",
          body:
            "All three invariants hold for the main example, so the function returns `true`. Each check is cheap: counting is O(n), and sorting at most 26 frequencies is constant work.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", value: "true", sub: "same length, same letters, same multiset of counts" }],
        },
      ],
    },
    {
      id: "freq-arrays",
      name: "26 frequency arrays",
      tagline:
        "The alphabet is fixed: tally letters into 26 slots, compare which slots are non-zero, then compare the sorted slot values.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def close_strings(word1, word2):",
        "    if len(word1) != len(word2): return False",
        "    freq1 = [0] * 26; freq2 = [0] * 26",
        "    for ch in word1: freq1[ch - 'a'] += 1",
        "    for ch in word2: freq2[ch - 'a'] += 1",
        "    for i in 0..25:",
        "        if exactly one of freq1[i], freq2[i] is 0: return False",
        "    return sorted(freq1) == sorted(freq2)",
      ],
      code: `def close_strings(word1, word2):
    if len(word1) != len(word2):
        return False
    freq1 = [0] * 26
    freq2 = [0] * 26
    for ch in word1:
        freq1[ord(ch) - ord('a')] += 1
    for ch in word2:
        freq2[ord(ch) - ord('a')] += 1
    for i in range(26):
        if (freq1[i] == 0) != (freq2[i] == 0):
            return False
    return sorted(freq1) == sorted(freq2)`,
      steps: [
        {
          title: "Lengths must match",
          body:
            "Same first guard as before: 3 equals 3, so continue. The operations cannot change the length.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "array", label: "word1", values: ["a", "b", "c"], chars: true },
            { kind: "array", label: "word2", values: ["b", "c", "a"], chars: true },
            { kind: "vars", items: [{ name: "3 == 3", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Two rows of 26 zeros",
          body:
            "Instead of a dict, use a fixed list per word: slot `i` counts how many times `chr('a' + i)` appears.\n\nThe alphabet is only 26 letters, so this is constant extra space - no hashing, no sorting of keys.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "freq1 (26 slots)", entries: [], emptyHint: "all zero" },
            { kind: "hash", label: "freq2 (26 slots)", entries: [], emptyHint: "all zero" },
            { kind: "vars", items: [{ name: "letters", value: "a … z" }] },
          ],
        },
        {
          title: "Tally word1",
          body:
            "Walk `\"abc\"` once: `freq1[0] += 1` for a, `freq1[1] += 1` for b, `freq1[2] += 1` for c. Every other slot stays 0.\n\nEach cell of the word is visited exactly once - this is the O(n) part.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "freq1",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tally word2",
          body:
            "The same walk over `\"bca\"` fills `freq2` - the letters land in the same slots, in a different visiting order.\n\nAfter this, `freq1 == freq2 == {a: 1, b: 1, c: 1}`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "freq2",
              entries: [
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "1", state: "new" },
                { key: "a", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Presence check over 26 slots",
          body:
            "For every letter, `freq1[i] == 0` and `freq2[i] == 0` must agree: a letter either exists in both words or in neither. Here every mismatch test is false, so the loop finishes.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a: 1 vs 1", value: "both present" },
                { name: "b: 1 vs 1", value: "both present" },
                { name: "c: 1 vs 1", value: "both present" },
                { name: "mismatches", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sorted rows are equal",
          body:
            "Sort both rows: each is twenty-three 0s followed by `1, 1, 1` - identical. Return `true`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted(freq1)",
              values: [0, 0, 1, 1, 1],
              caption: "abridged: 23 zeros, then 1, 1, 1",
            },
            {
              kind: "array",
              label: "sorted(freq2)",
              values: [0, 0, 1, 1, 1],
              caption: "abridged: 23 zeros, then 1, 1, 1",
            },
            { kind: "vars", items: [{ name: "equal?", value: "True", state: "found" }] },
          ],
        },
        {
          title: "uau vs ssx: presence catches it",
          body:
            "Both words have length 3, and their sorted counts are both `[1, 2]` - a counts-only check would wrongly say `true`.\n\nBut `freq1` has a non-zero slot at 'a' while `freq2` does not, so the presence loop returns `false`. This is LeetCode example 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "freq1 (uau)",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "u", value: "2" },
              ],
            },
            {
              kind: "hash",
              label: "freq2 (ssx)",
              entries: [
                { key: "s", value: "2" },
                { key: "x", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "sorted counts", value: "[1, 2] both" },
                { name: "letter 'a'", value: "only in word1", state: "muted" },
                { name: "return", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "abc and bca are close",
          body:
            "For the main example every slot agrees and the sorted rows match, so the answer is `true` in O(n) time.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [{ kind: "answer", value: "true", sub: "26 fixed slots · O(n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "counter-multiset",
      name: "Counter of counts",
      tagline:
        "The reference solution: compare the keys as sets, then compare the frequency values as a Counter - a multiset check without sorting.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def close_strings(word1, word2):",
        "    if len(word1) != len(word2): return False",
        "    count1, count2 = frequency map of each word",
        "    if set(count1) != set(count2): return False",
        "    return Counter(count1.values()) == Counter(count2.values())",
      ],
      code: `from collections import Counter

def close_strings(word1, word2):
    if len(word1) != len(word2):
        return False
    count1, count2 = Counter(word1), Counter(word2)
    if set(count1) != set(count2):
        return False
    return Counter(count1.values()) == Counter(count2.values())`,
      steps: [
        {
          title: "Lengths first: 3 == 3",
          body:
            "Same guard as every approach: unequal lengths can never be fixed, so they return `false` immediately.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "word1", values: ["a", "b", "c"], chars: true },
            { kind: "array", label: "word2", values: ["b", "c", "a"], chars: true },
            { kind: "vars", items: [{ name: "3 == 3", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Both frequency maps",
          body:
            "One `Counter` per word gives `{a: 1, b: 1, c: 1}` twice, just with different insertion order.\n\nEverything the algorithm needs is already in these two maps.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count1",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Same keys: {a, b, c}",
          body:
            "The sets of letters must match - operation 2 can only rename letters that already exist. Both sets are `{a, b, c}`, so continue.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "set(count1)", value: "{a, b, c}" },
                { name: "set(count2)", value: "{a, b, c}" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Counts as a multiset: {1: 3}",
          body:
            "`Counter(count1.values())` counts how often each frequency occurs: three letters with count 1 gives `{1: 3}`, and the same for word2.\n\nComparing these Counters is multiset equality - exactly what sorting achieved before, but in linear time.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "Counter(count1.values())",
              entries: [{ key: "1", value: "3", state: "found" }],
            },
            {
              kind: "hash",
              label: "Counter(count2.values())",
              entries: [{ key: "1", value: "3", state: "found" }],
            },
            { kind: "vars", items: [{ name: "equal?", value: "True", state: "found" }] },
          ],
        },
        {
          title: "cabbba vs abbccc: counts trade places",
          body:
            "`count1 = {a: 2, b: 3, c: 1}` and `count2 = {a: 1, b: 3, c: 2}`. The value multisets are both `{1: 1, 2: 1, 3: 1}`, so the Counters are equal → `true`.\n\nOperation 2 swaps a and c, which is precisely why only the multiset of counts matters.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count1 (cabbba)",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "3" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "count2 (abbccc)",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "3" },
                { key: "c", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "Counter(values) 1", value: "{1: 1, 2: 1, 3: 1}" },
                { name: "Counter(values) 2", value: "{1: 1, 2: 1, 3: 1}" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "uau vs ssx: keys differ → false",
          body:
            "`count1 = {u: 2, a: 1}` and `count2 = {s: 2, x: 1}`: the sets `{u, a}` and `{s, x}` differ, so line 7 returns `false` even though the counts `[1, 2]` would match.\n\nBoth invariants are needed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count1 (uau)",
              entries: [
                { key: "u", value: "2" },
                { key: "a", value: "1", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "count2 (ssx)",
              entries: [
                { key: "s", value: "2" },
                { key: "x", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "sorted counts", value: "[1, 2] both" },
                { name: "keys", value: "{u, a} != {s, x}", state: "muted" },
                { name: "return", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "abc and bca are close",
          body:
            "For the main example all checks pass: same length, same keys, equal Counters of counts. The answer is `true` in O(n) time and O(1) extra space.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", value: "true", sub: "the reference solution · O(n) time" }],
        },
      ],
    },
  ],
};

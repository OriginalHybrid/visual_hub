import type { Lesson } from "../../lib/types";

export const findTheLongestSubstringContainingVowelsInEvenCounts: Lesson = {
  question: 1371,
  statement:
    "Given a string `s`, return the length of the longest substring in which every vowel (`a`, `e`, `i`, `o`, `u`) appears an even number of times. Consonants are unrestricted.",
  example: {
    input: 's = "eleetminicoworoep"',
    output: "13",
    explanation:
      'The substring "leetminicowor" (indices 1-13) has e twice, i twice and o twice - all even - and no longer substring qualifies.',
  },
  tags: ["Hash Table", "String", "Bit Manipulation", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every start and end, keeping five vowel counters as the end grows.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    counts = [0] * 5",
        "    for j in range(i, n):",
        "        counts[s[j]] += 1 if s[j] is a vowel",
        "        if every count is even:",
        "            best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def find_the_longest_substring(s):
    vowels = "aeiou"
    best = 0
    for i in range(len(s)):
        counts = [0] * 5
        for j in range(i, len(s)):
            if s[j] in vowels:
                counts[vowels.index(s[j])] += 1
            if all(c % 2 == 0 for c in counts):
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Every substring, one start at a time",
          body:
            "A substring is fixed by a start `i` and an end `j`. For each start we reset five counters and let `j` grow - the counters then describe exactly `s[i..j]`.\n\nThe substring qualifies when all five counts are even, so `best` keeps the longest one seen.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0" },
                { key: "e", value: "0" },
                { key: "i", value: "0" },
                { key: "o", value: "0" },
                { key: "u", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "j = 0: count the first e",
          body:
            '`s[0] = "e"` is a vowel, so e\'s counter goes from 0 to 1. One e is odd - `[0..0]` fails the all-even test.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0" },
                { key: "e", value: "1", state: "active" },
                { key: "i", value: "0" },
                { key: "o", value: "0" },
                { key: "u", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "is e even?",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "remainder 1 → e is odd",
            },
          ],
        },
        {
          title: "j = 1: a consonant changes nothing",
          body:
            '`s[1] = "l"` is not a vowel, so no counter moves: e is still 1. No window ending here can be all-even.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0" },
                { key: "e", value: "1", state: "active" },
                { key: "i", value: "0" },
                { key: "o", value: "0" },
                { key: "u", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "all even?", value: "no" }] },
          ],
        },
        {
          title: "j = 2: the second e evens it out",
          body:
            'Another e lifts the counter to 2. Now `a = 0, e = 2, i = 0, o = 0, u = 0` - every count is even, so `s[0..2] = "ele"` qualifies.\n\nLength `j - i + 1 = 2 - 0 + 1 = 3`, so `best` becomes 3.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0" },
                { key: "e", value: "2", state: "found" },
                { key: "i", value: "0" },
                { key: "o", value: "0" },
                { key: "u", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "length = j − i + 1",
              left: "2 − 0",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "all even → best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 3: a third e breaks it",
          body: "One more e makes the count 3 - odd again. The window `[0..3]` is invalid, so `best` stays 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0" },
                { key: "e", value: "3", state: "active" },
                { key: "i", value: "0" },
                { key: "o", value: "0" },
                { key: "u", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "is e even?",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → skip this window",
            },
          ],
        },
        {
          title: "Restart at i = 1",
          body:
            "The scan from 0 is over: no other end made all counts even, so it contributed 3. `i` advances and the counters reset.\n\nThe window now regrows from index 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0" },
                { key: "e", value: "0" },
                { key: "i", value: "0" },
                { key: "o", value: "0" },
                { key: "u", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 1: at j = 5 the length is 5",
          body:
            "From index 1 the e's at 2 and 3 cancel again. At `j = 5` we have `e = 2` and every other count 0.\n\nLength `5 - 1 + 1 = 5` beats 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "out", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 1, to: 5 },
            },
            {
              kind: "calc",
              label: "length = j − i + 1",
              left: "5 − 1",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "beats 3 → best = 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Keep going to j = 13: length 13",
          body:
            "The i's at 6 and 8 cancel, the first o at 10 goes odd and the second o at 12 brings it back. At `j = 13` all counts are even again.\n\n`13 - 1 + 1 = 13` - a new best.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: {
                0: "out",
                1: "visited",
                2: "found",
                3: "found",
                4: "visited",
                5: "visited",
                6: "found",
                7: "visited",
                8: "found",
                9: "visited",
                10: "found",
                11: "visited",
                12: "found",
                13: "active",
                14: "muted",
                15: "muted",
                16: "muted",
              },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 13, tone: "mint" },
              ],
              window: { from: 1, to: 13 },
            },
            {
              kind: "calc",
              label: "length = j − i + 1",
              left: "13 − 1",
              op: "+",
              right: "1",
              result: "13",
              verdict: "match",
              verdictText: "best = 13",
            },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "The remaining starts are scanned the same way and none beats 13.\n\nEvery start re-scans its whole tail - about n²/2 counter updates. The next approach reuses those parities instead of recounting them.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For n = 100,000 characters that is roughly 5 billion updates - far too slow.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: {
                0: "out",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                14: "muted",
                15: "muted",
                16: "muted",
              },
              window: { from: 1, to: 13 },
            },
            { kind: "answer", label: "return", value: "13", sub: '"leetminicowor" · indices 1-13' },
          ],
        },
      ],
    },
    {
      id: "group-by-mask",
      name: "Group prefix masks",
      tagline: "Track a 5-bit parity mask: two equal masks frame a substring with all-even vowels. Record both ends, then take the widest span.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "spans = {0: [-1, -1]}          # mask -> [first, last]",
        "mask = 0",
        "for i, c in enumerate(s):",
        "    if c is a vowel: mask ^= 1 << bit(c)",
        "    if mask in spans: spans[mask][1] = i",
        "    else:             spans[mask] = [i, i]",
        "return max(last - first for first, last in spans.values())",
      ],
      code: `def find_the_longest_substring(s):
    vowels = "aeiou"
    spans = {0: [-1, -1]}          # mask -> [first, last]
    mask = 0
    for i, c in enumerate(s):
        if c in vowels:
            mask ^= 1 << vowels.index(c)
        if mask in spans:
            spans[mask][1] = i
        else:
            spans[mask] = [i, i]
    return max(last - first for first, last in spans.values())`,
      steps: [
        {
          title: "Two equal masks frame a valid substring",
          body:
            "Keep a 5-bit mask: bit k flips every time vowel k appears. The mask after index i is the parity vector of `s[0..i]`.\n\nA substring `s[i+1..j]` has all-even counts exactly when its two end masks are equal - the vowels in between then XOR to 0. So for each mask only the first and last index matter.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "hash", label: "spans", entries: [{ key: "0", value: "[-1, -1]" }] },
            { kind: "vars", items: [{ name: "mask", value: "0" }] },
          ],
        },
        {
          title: "i = 0: flip the e bit",
          body: 'The first character is `e`, so bit 1 (value 2) flips: `0 XOR 2 = 2`.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "spans", entries: [{ key: "0", value: "[-1, -1]" }] },
            { kind: "calc", label: "mask ^= bit(e)", left: "0", op: "⊕", right: "2", result: "2" },
          ],
        },
        {
          title: "Mask 2 is new: spans[2] = [0, 0]",
          body: "Mask 2 has never appeared, so index 0 is both its first and its last occurrence. Store the pair.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "visited" },
            },
            {
              kind: "hash",
              label: "spans",
              entries: [
                { key: "0", value: "[-1, -1]" },
                { key: "2", value: "[0, 0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: the second e cancels",
          body: "The e at index 2 flips the same bit back: `2 XOR 2 = 0`. Mask 0 was last seen before the string started.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "spans",
              entries: [
                { key: "0", value: "[-1, -1]" },
                { key: "2", value: "[0, 0]" },
              ],
            },
            { kind: "calc", label: "mask ^= bit(e)", left: "2", op: "⊕", right: "2", result: "0" },
          ],
        },
        {
          title: "Move the last end of mask 0 to 2",
          body:
            "Mask 0 already has a span, so only its last index changes: `[-1, -1]` becomes `[-1, 2]` - a span of `2 - (-1) = 3`, the same best the brute force found.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "spans",
              entries: [
                { key: "0", value: "[-1, 2]", state: "active" },
                { key: "2", value: "[0, 0]" },
              ],
            },
            {
              kind: "calc",
              label: "span of mask 0",
              left: "2",
              op: "−",
              right: "(−1)",
              result: "3",
              verdictText: "3 characters, e twice",
            },
          ],
        },
        {
          title: "After the full pass: five masks",
          body:
            "The rest of the loop repeats the same two moves - flip the bit, then move that mask's last end (or create it). After i = 16 the table is complete.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "visited",
                10: "visited",
                11: "visited",
                12: "visited",
                13: "visited",
                14: "visited",
                15: "visited",
                16: "visited",
              },
            },
            {
              kind: "hash",
              label: "spans",
              entries: [
                { key: "0", value: "[-1, 2]" },
                { key: "2", value: "[0, 13]" },
                { key: "6", value: "[6, 7]" },
                { key: "10", value: "[10, 14]" },
                { key: "8", value: "[15, 16]" },
              ],
            },
          ],
        },
        {
          title: "The widest span: 13 - 0 = 13",
          body:
            "Mask 2 runs from index 0 to index 13, so the characters strictly between them - `s[1..13]` - form a valid substring of length 13.\n\nThe other spans are 3, 1, 4 and 1 - none is close.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: {
                0: "out",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                14: "muted",
                15: "muted",
                16: "muted",
              },
              window: { from: 1, to: 13 },
            },
            {
              kind: "hash",
              label: "spans",
              entries: [
                { key: "0", value: "[-1, 2]", state: "muted" },
                { key: "2", value: "[0, 13]", state: "found" },
                { key: "6", value: "[6, 7]", state: "muted" },
                { key: "10", value: "[10, 14]", state: "muted" },
                { key: "8", value: "[15, 16]", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "longest span",
              left: "13",
              op: "−",
              right: "0",
              result: "13",
              verdict: "match",
              verdictText: "mask 2 wins",
            },
          ],
        },
        {
          title: "Return 13",
          body:
            "The maximum over all masks is 13. One pass plus a table of at most 32 masks - O(n) time.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "13", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "first-occurrence",
      name: "First-occurrence table",
      tagline: "Only the earliest index of each mask matters: when a mask repeats, measure immediately and update best.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "first = {0: -1}              # mask -> earliest index",
        "mask = best = 0",
        "for i, c in enumerate(s):",
        "    if c is a vowel: mask ^= 1 << bit(c)",
        "    if mask in first:",
        "        best = max(best, i - first[mask])",
        "    else:",
        "        first[mask] = i",
        "return best",
      ],
      code: `def find_the_longest_substring(s):
    vowels = "aeiou"
    first = {0: -1}
    mask = best = 0
    for i, c in enumerate(s):
        if c in vowels:
            mask ^= 1 << vowels.index(c)
        if mask in first:
            best = max(best, i - first[mask])
        else:
            first[mask] = i
    return best`,
      steps: [
        {
          title: "Keep only the first time each mask appears",
          body:
            "Same insight, sharper bookkeeping: when mask m reappears at index j, the longest valid substring with that mask ends here, and its length is `j - first[m]`. The earliest occurrence is always the best partner, so store only it and update `best` on the fly.\n\nSeed `first = {0: -1}` so a valid prefix is measured from the start.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "hash", label: "first", entries: [{ key: "0", value: "-1" }] },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: flip the e bit",
          body: "`s[0] = \"e\"` flips bit 1: `0 XOR 2 = 2`. Nothing is looked up yet - first compute the mask.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [{ key: "0", value: "-1" }] },
            { kind: "calc", label: "mask ^= bit(e)", left: "0", op: "⊕", right: "2", result: "2" },
          ],
        },
        {
          title: "Mask 2 is unseen → first[2] = 0",
          body: "2 is not in the map, so index 0 becomes its first occurrence.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "visited" },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "2", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: flip back to mask 0",
          body:
            "The consonant at index 1 leaves the mask at 2. At index 2 another e flips the same bit back: `2 XOR 2 = 0`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "2", value: "0" },
              ],
            },
            { kind: "calc", label: "mask ^= bit(e)", left: "2", op: "⊕", right: "2", result: "0" },
          ],
        },
        {
          title: "Mask 0 is known → length 2 - (-1) = 3",
          body:
            "Mask 0 was first seen at -1, before the string. The stretch between the two occurrences - `s[0..2]` - is valid, with length `2 - (-1) = 3`.\n\nThat is longer than anything so far, so `best = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "2", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "length = i - first[0]",
              left: "2",
              op: "−",
              right: "(−1)",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3..5: the mask is 2 again",
          body:
            "The e at 3 flips to mask 2, and the consonants t and m keep it there. Mask 2 first appeared at 0, so every index extends the same span: at i = 5, length `5 - 0 = 5`.\n\nThis is the window `s[1..5] = \"leetm\"`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "out", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 1, to: 5 },
            },
            { kind: "hash", label: "first", entries: [{ key: "0", value: "-1" }, { key: "2", value: "0", state: "found" }] },
            {
              kind: "calc",
              label: "length = i - first[2]",
              left: "5",
              op: "−",
              right: "0",
              result: "5",
              verdictText: "beats 3",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 6: a new mask, first[6] = 6",
          body: "The first i flips bit 2 (value 4): `2 XOR 4 = 6`. Mask 6 is unseen, so record index 6.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "2", value: "0" },
                { key: "6", value: "6", state: "new" },
              ],
            },
            { kind: "calc", label: "mask ^= bit(i)", left: "2", op: "⊕", right: "4", result: "6" },
          ],
        },
        {
          title: "i = 8: the second i returns to 2",
          body:
            "Index 7 is a consonant - mask 6 is known from 6, giving `7 - 6 = 1`, no change. At 8 the second i cancels the bit: `6 XOR 4 = 2`, first seen at 0.\n\nLength `8 - 0 = 8` - a new best.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "out", 1: "visited", 2: "found", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              pointers: [{ name: "i", index: 8 }],
              window: { from: 1, to: 8 },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "2", value: "0", state: "found" },
                { key: "6", value: "6" },
              ],
            },
            { kind: "calc", label: "mask ^= bit(i)", left: "6", op: "⊕", right: "4", result: "2" },
            {
              kind: "calc",
              label: "length = i - first[2]",
              left: "8",
              op: "−",
              right: "0",
              result: "8",
              verdict: "match",
              verdictText: "best = 8",
            },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "i = 10: first o → mask 10, store 10",
          body:
            "The first o flips bit 3 (value 8): `2 XOR 8 = 10` - unseen, so `first[10] = 10`.\n\nIndex 9 is a consonant: `9 - 0 = 9`, a new best - soon beaten.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
              pointers: [{ name: "i", index: 10 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "2", value: "0" },
                { key: "6", value: "6" },
                { key: "10", value: "10", state: "new" },
              ],
            },
            { kind: "calc", label: "mask ^= bit(o)", left: "2", op: "⊕", right: "8", result: "10" },
          ],
        },
        {
          title: "i = 12: the second o → mask 2",
          body:
            "The o at 12 cancels the bit: `10 XOR 8 = 2`. Index 11 is a consonant with `11 - 10 = 1`. Back on mask 2, length `12 - 0 = 12` - a new best.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: { 0: "out", 1: "visited", 2: "found", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "active" },
              pointers: [{ name: "i", index: 12 }],
              window: { from: 1, to: 12 },
            },
            { kind: "hash", label: "first", entries: [{ key: "0", value: "-1" }, { key: "2", value: "0", state: "found" }, { key: "6", value: "6" }, { key: "10", value: "10" }] },
            { kind: "calc", label: "mask ^= bit(o)", left: "10", op: "⊕", right: "8", result: "2" },
            {
              kind: "calc",
              label: "length = i - first[2]",
              left: "12",
              op: "−",
              right: "0",
              result: "12",
              verdict: "match",
              verdictText: "best = 12",
            },
          ],
        },
        {
          title: "i = 13: one more, length 13",
          body:
            "`r` is a consonant, so the mask stays 2 and the span grows again: `13 - 0 = 13`.\n\nThe substring is `s[1..13] = \"leetminicowor\"`: e twice, i twice, o twice.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: {
                0: "out",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "active",
                14: "muted",
                15: "muted",
                16: "muted",
              },
              pointers: [{ name: "i", index: 13 }],
              window: { from: 1, to: 13 },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "2", value: "0", state: "found" },
                { key: "6", value: "6" },
                { key: "10", value: "10" },
              ],
            },
            {
              kind: "calc",
              label: "length = i - first[2]",
              left: "13",
              op: "−",
              right: "0",
              result: "13",
              verdict: "match",
              verdictText: "best = 13",
            },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "The tail cannot beat it: the o at 14 gives `14 - 10 = 4`, the e at 15 creates mask 8, and the p at 16 gives `16 - 15 = 1`.\n\nEvery index is processed once and the map holds at most 32 masks: O(n) time, O(1) space.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["e", "l", "e", "e", "t", "m", "i", "n", "i", "c", "o", "w", "o", "r", "o", "e", "p"],
              chars: true,
              states: {
                0: "out",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                14: "muted",
                15: "muted",
                16: "muted",
              },
              window: { from: 1, to: 13 },
            },
            { kind: "answer", label: "return", value: "13", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

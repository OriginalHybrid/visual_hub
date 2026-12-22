import type { Lesson } from "../../lib/types";

export const changeMinimumCharacters: Lesson = {
  question: 1737,
  statement:
    "You are given two strings `a` and `b` of lowercase letters. In one operation you may change any character to any lowercase letter. Return the minimum number of operations needed so that one of these holds: every letter of `a` is strictly less than every letter of `b`, every letter of `b` is strictly less than every letter of `a`, or both strings consist of a single distinct letter.",
  example: {
    input: 'a = "aba", b = "caa"',
    output: "2",
    explanation:
      'Change b to "ccc" (2 operations) so every letter of a is less than every letter of b, or change both strings to "aaa" (2 operations).',
  },
  tags: ["Hash Table", "String", "Counting", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force rescan",
      tagline: "Try every candidate letter and recount the changes by scanning both strings again.",
      time: "O(26 · (n + m))",
      space: "O(1)",
      pseudocode: [
        "best = len(a) + len(b)",
        "for c in alphabet:                    # condition 3",
        "    cost = mismatches(a, c) + mismatches(b, c)",
        "    best = min(best, cost)",
        "for c in alphabet[:-1]:               # split after c",
        "    best = min(best, greater(a, c) + at_most(b, c))",
        "    best = min(best, greater(b, c) + at_most(a, c))",
        "return best",
      ],
      code: `def min_characters(a, b):
    best = len(a) + len(b)
    for c in "abcdefghijklmnopqrstuvwxyz":
        cost = sum(x != c for x in a) + sum(x != c for x in b)
        best = min(best, cost)
    for c in "abcdefghijklmnopqrstuvwxy":
        best = min(best, sum(x > c for x in a) + sum(x <= c for x in b))
        best = min(best, sum(x > c for x in b) + sum(x <= c for x in a))
    return best`,
      steps: [
        {
          title: "Three conditions, many candidates",
          body:
            "A valid plan has one of three shapes: both strings become one letter `c`; every letter of `a` is at most `c` while every letter of `b` is above it; or the mirror. That is only 26 + 25 + 25 candidate plans.\n\nThe brute force tries each plan by rescanning the strings. The trivial upper bound is `best = 3 + 3 = 6`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "a", values: ["a", "b", "a"], chars: true },
            { kind: "array", label: "b", values: ["c", "a", "a"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "best", value: "6" },
                { name: "n + m", value: "3 + 3" },
              ],
            },
          ],
        },
        {
          title: "Condition 3 at c = 'a'",
          body:
            "Make both strings all `a`: `a = \"aba\"` needs 1 change (`b` → `a`) and `b = \"caa\"` needs 1 (`c` → `a`).\n\n`1 + 1 = 2` beats 6, so `best` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a",
              values: ["a", "b", "a"],
              chars: true,
              states: { 1: "compare" },
              caption: "b must become a",
            },
            {
              kind: "array",
              label: "b",
              values: ["c", "a", "a"],
              chars: true,
              states: { 0: "compare" },
              caption: "c must become a",
            },
            {
              kind: "calc",
              label: "changes to all a",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 < 6 → best = 2",
            },
          ],
        },
        {
          title: "Condition 1: split after 'a'",
          body:
            "Now require every letter of `a` to be at most `c` and every letter of `b` to be greater. At `c = 'a'`, `a` has 1 letter above (`b`) and `b` has 2 letters at or below (`a`, `a`).\n\n`1 + 2 = 3` - no better than 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              values: ["a", "b", "a"],
              chars: true,
              states: { 1: "compare" },
              caption: "letters > 'a'",
            },
            {
              kind: "array",
              label: "b",
              values: ["c", "a", "a"],
              chars: true,
              states: { 1: "compare", 2: "compare" },
              caption: "letters <= 'a'",
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2",
            },
          ],
        },
        {
          title: "Condition 1: split after 'b'",
          body:
            "At `c = 'b'` nothing in `a` is above `b` (0 changes), while the 2 `a`s in `b` must move above `b`.\n\n`0 + 2 = 2` ties the best, so `best` stays 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              values: ["a", "b", "a"],
              chars: true,
              states: { 1: "active" },
              caption: "nothing > 'b'",
            },
            {
              kind: "array",
              label: "b",
              values: ["c", "a", "a"],
              chars: true,
              states: { 1: "compare", 2: "compare" },
              caption: "letters <= 'b'",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "ties best 2",
            },
          ],
        },
        {
          title: "Condition 2 is the mirror",
          body:
            "Swap the roles: `b` at most `c`, `a` above it. The best split is `c = 'a'` (or `'c'`): `b` has 1 letter above (`c`) and `a` has 2 at or below (`a`, `a`).\n\n`1 + 2 = 3`, so condition 2 cannot beat 2 here.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "b",
              values: ["c", "a", "a"],
              chars: true,
              states: { 0: "compare" },
              caption: "letters > 'a'",
            },
            {
              kind: "array",
              label: "a",
              values: ["a", "b", "a"],
              chars: true,
              states: { 0: "compare", 2: "compare" },
              caption: "letters <= 'a'",
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Every candidate has been rescanned and the cheapest is 2: change `b` to `\"ccc\"`. Correct - but each candidate walked both strings again, roughly 76 full scans of the input.\n\nThe next approach counts the letters once so a candidate costs only arithmetic.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "The same letters are counted over and over: 'a' appears 4 times across both strings, and every candidate re-examines it.",
          },
          visual: [
            {
              kind: "array",
              label: "b after 2 changes",
              values: ["c", "c", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "every letter of a is less than every letter of b",
            },
          ],
        },
      ],
    },
    {
      id: "counts-then-sums",
      name: "Count, then sum slices",
      tagline: "Count each letter once, then answer every candidate from the counts instead of the strings.",
      time: "O(n + m + 26²)",
      space: "O(26)",
      pseudocode: [
        "countA, countB = letter frequencies of a and b",
        "n, m = len(a), len(b)",
        "best = n + m",
        "for c in range(26):",
        "    best = min(best, n - countA[c] + m - countB[c])",
        "for c in range(25):",
        "    leftA, leftB = sum(countA[:c+1]), sum(countB[:c+1])",
        "    best = min(best, n - leftA + leftB)",
        "    best = min(best, m - leftB + leftA)",
        "return best",
      ],
      code: `def letter_counts(s):
    counts = [0] * 26
    for ch in s:
        counts[ord(ch) - 97] += 1
    return counts

def min_characters(a, b):
    countA, countB = letter_counts(a), letter_counts(b)
    n, m = len(a), len(b)
    best = n + m
    for c in range(26):
        best = min(best, n - countA[c] + m - countB[c])
    for c in range(25):
        leftA, leftB = sum(countA[:c + 1]), sum(countB[:c + 1])
        best = min(best, n - leftA + leftB)
        best = min(best, m - leftB + leftA)
    return best`,
      steps: [
        {
          title: "Count each letter once",
          body:
            "One pass builds a 26-slot frequency table per string. After that, \"how many letters are <= c\" is just a slice of the table - no more rescanning.\n\n`a = \"aba\"` gives `a: 2, b: 1`; `b = \"caa\"` gives `a: 2, c: 1`. Start with `best = 3 + 3 = 6`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "a", values: ["a", "b", "a"], chars: true },
            { kind: "array", label: "b", values: ["c", "a", "a"], chars: true },
            {
              kind: "hash",
              label: "countA",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "countB",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "Condition 3 at c = 'a'",
          body:
            "Making both strings all `a` costs every letter that is not `a`: `(3 - 2) + (3 - 2) = 2`.\n\n`best` drops from 6 to 2.",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why one shared letter is enough",
            text: "Condition 3 only needs each string to be uniform. If the two uniform letters differ, one whole string is below the other, so condition 1 or 2 already covers that plan at no higher cost.",
          },
          visual: [
            {
              kind: "hash",
              label: "countA",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "b", value: "1", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "countB",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "(n - countA[a]) + (m - countB[a])",
              left: "3 − 2",
              op: "+",
              right: "3 − 2",
              result: "2",
              verdict: "match",
              verdictText: "2 < 6 → best = 2",
            },
          ],
        },
        {
          title: "Split after 'a': condition 1",
          body:
            "For a split after `c = 'a'` the left counts are `sum(countA[:1]) = 2` and `sum(countB[:1]) = 2`.\n\nCondition 1 costs `3 - 2 + 2 = 3`: the 2 letters of `a` that must move right plus the 2 letters of `b` that must move left.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "leftA", value: "2" },
                { name: "leftB", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "n - leftA + leftB",
              left: "3 − 2",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2",
            },
          ],
        },
        {
          title: "Split after 'a': condition 2",
          body:
            "The mirror formula is `m - leftB + leftA`: the letters of `b` at or below the split plus the letters of `a` above it.\n\n`3 - 2 + 2 = 3`, also above 2.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "leftA", value: "2" },
                { name: "leftB", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "m - leftB + leftA",
              left: "3 − 2",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2",
            },
          ],
        },
        {
          title: "Split after 'b': condition 1 ties",
          body:
            "Now `sum(countA[:2]) = 3` and `sum(countB[:2]) = 2`.\n\n`3 - 3 + 2 = 2` - all of `a` may stay, and the 2 `a`s of `b` must become greater than `b`. This ties `best`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "leftA", value: "3" },
                { name: "leftB", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "n - leftA + leftB",
              left: "3 − 3",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "ties best 2",
            },
          ],
        },
        {
          title: "Split after 'b': condition 2 costs 4",
          body:
            "The mirror: `3 - 2 + 3 = 4`. More letters of `b` sit below the split than of `a`, so this direction is worse.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "leftA", value: "3" },
                { name: "leftB", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "m - leftB + leftA",
              left: "3 − 2",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > best 2",
            },
          ],
        },
        {
          title: "Split after 'c': 3 and 3",
          body:
            "At `c = 'c'`, `leftA = leftB = 3`, so both conditions cost 3. Later splits change nothing - every count is exhausted - so nothing beats 2.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "leftA", value: "3" },
                { name: "leftB", value: "3" },
              ],
            },
            { kind: "calc", left: "3 − 3", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Return 2",
          body:
            "The minimum over all three conditions is 2. Counting removed the repeated string scans, but each split still rebuilds `sum(countA[:c+1])` from scratch.\n\nKeep that running total instead and every candidate becomes O(1).",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "countA",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: 'b = "ccc" · or both strings to "aaa"',
            },
          ],
        },
      ],
    },
    {
      id: "prefix-counts",
      name: "Prefix counts",
      tagline: "Sweep the alphabet once with running counts - every candidate becomes O(1).",
      time: "O(n + m + 26)",
      space: "O(26)",
      pseudocode: [
        "countA, countB = letter frequencies of a and b",
        "n, m = len(a), len(b)",
        "best = n + m",
        "for c in range(26):                    # condition 3",
        "    best = min(best, n - countA[c] + m - countB[c])",
        "seenA = seenB = 0                  # letters <= c",
        "for c in range(25):                    # conditions 1 and 2",
        "    seenA += countA[c]",
        "    seenB += countB[c]",
        "    best = min(best, n - seenA + seenB)",
        "    best = min(best, m - seenB + seenA)",
        "return best",
      ],
      code: `def min_characters(a, b):
    countA = [0] * 26
    countB = [0] * 26
    for ch in a:
        countA[ord(ch) - 97] += 1
    for ch in b:
        countB[ord(ch) - 97] += 1
    n, m = len(a), len(b)
    best = n + m
    for c in range(26):
        best = min(best, n - countA[c] + m - countB[c])
    seenA = seenB = 0
    for c in range(25):
        seenA += countA[c]
        seenB += countB[c]
        best = min(best, n - seenA + seenB)
        best = min(best, m - seenB + seenA)
    return best`,
      steps: [
        {
          title: "One sweep with running counts",
          body:
            "Keep the same frequency tables, but sweep `c` from `a` to `z` once. `seenA` and `seenB` hold how many letters are at most `c`, updated by a single addition per step.\n\nThat makes every candidate - condition 3, condition 1 and condition 2 - a constant-time formula. `best` starts at 6.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "countA",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "countB",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "6" },
                { name: "seenA", value: "0" },
                { name: "seenB", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Condition 3 at c = 'a'",
          body:
            "The first sweep only handles condition 3: `(n - countA[c]) + (m - countB[c])`.\n\nAt `c = 'a'`: `(3 - 2) + (3 - 2) = 2`, so `best = 2`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "countA",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "b", value: "1", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "countB",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "3 − 2",
              op: "+",
              right: "3 − 2",
              result: "2",
              verdict: "match",
              verdictText: "2 < 6 → best = 2",
            },
          ],
        },
        {
          title: "Split after 'a': 3 and 3",
          body:
            "The second sweep handles the two ordering conditions. Adding `countA['a'] = 2` and `countB['a'] = 2` gives `seenA = seenB = 2`.\n\nCondition 1: `3 - 2 + 2 = 3`. Condition 2: `3 - 2 + 2 = 3`. No improvement.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "seenA", value: "2", state: "new" },
                { name: "seenB", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "condition 1",
              left: "3 − 2",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2",
            },
            {
              kind: "calc",
              label: "condition 2",
              left: "3 − 2",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2",
            },
          ],
        },
        {
          title: "Condition 3 at c = 'b'",
          body:
            "Back to the first sweep: `(3 - 1) + (3 - 0) = 5`, because `a` has one `b` and `b` has none.\n\nWorse than 2 - the best does not change.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "countA",
              entries: [
                { key: "a", value: "2", state: "muted" },
                { key: "b", value: "1", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "countB",
              entries: [
                { key: "a", value: "2", state: "muted" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "3 − 1",
              op: "+",
              right: "3 − 0",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > best 2",
            },
          ],
        },
        {
          title: "Split after 'b': condition 1 ties",
          body:
            "Add `countA['b'] = 1` → `seenA = 3`; `countB['b'] = 0` → `seenB = 2`.\n\nCondition 1: `3 - 3 + 2 = 2` (ties). Condition 2: `3 - 2 + 3 = 4` (worse).",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "seenA", value: "3", state: "new" },
                { name: "seenB", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "condition 1",
              left: "3 − 3",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "ties best 2",
            },
            {
              kind: "calc",
              label: "condition 2",
              left: "3 − 2",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > best 2",
            },
          ],
        },
        {
          title: "Condition 3 at c = 'c'",
          body:
            "`(3 - 0) + (3 - 1) = 5` - still worse. Every other letter has count 0 in both strings, so condition 3 can only stay at 6 or above.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "countB",
              entries: [
                { key: "a", value: "2", state: "muted" },
                { key: "c", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "3 − 0",
              op: "+",
              right: "3 − 1",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > best 2",
            },
          ],
        },
        {
          title: "Split after 'c': still 3",
          body:
            "Add `countB['c'] = 1` → `seenA = 3`, `seenB = 3`. Both conditions cost `3 - 3 + 3 = 3`.\n\nFor `c = 'd' ... 'y'` the counts are 0, so `seenA` and `seenB` never change again and neither cost can drop below 3.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "seenA", value: "3" },
                { name: "seenB", value: "3", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "condition 2",
              left: "3 − 3",
              op: "+",
              right: "3",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The sweep is done: `best = 2`, achieved by `b = \"ccc\"` (or by both strings becoming `\"aaa\"`).\n\nEvery letter of the alphabet was visited once and each candidate cost O(1): O(n + m + 26) time, O(26) space.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "b after 2 changes",
              values: ["c", "c", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(n + m + 26) time · O(26) space",
            },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const checkIfCanBreak: Lesson = {
  question: 1433,
  statement:
    "You are given two strings `s1` and `s2` of equal length. Return `true` if `s1` can break `s2` or `s2` can break `s1`, and `false` otherwise. A string `a` can break `b` if some permutation of `a` and some permutation of `b` satisfy `a[i] >= b[i]` for every index `i`.",
  example: {
    input: 's1 = "abc", s2 = "xya"',
    output: "true",
    explanation: '"ayx" is a permutation of s2 that can break "abc": a >= a, y >= b, x >= c.',
  },
  tags: ["String", "Sorting", "Greedy"],
  approaches: [
    {
      id: "brute-force-permutations",
      name: "Brute force",
      tagline: "Try every ordering of both strings and check the definition literally.",
      time: "O((n!)² · n)",
      space: "O(n)",
      pseudocode: [
        "can_break(a, b):",
        "    for pa in every permutation of a:",
        "        for pb in every permutation of b:",
        "            if pa[i] >= pb[i] for all i:",
        "                return True",
        "    return False",
        "return can_break(s1, s2) or can_break(s2, s1)",
      ],
      code: `from itertools import permutations

def can_break(a, b):
    for pa in permutations(a):
        for pb in permutations(b):
            if all(x >= y for x, y in zip(pa, pb)):
                return True
    return False

def check_if_can_break(s1, s2):
    return can_break(s1, s2) or can_break(s2, s1)`,
      steps: [
        {
          title: "Every order of both strings",
          body:
            "The definition is a search: pick an ordering of `s1`, an ordering of `s2`, and compare them position by position. With n = 3 there are 3! = 6 orderings of each string, so 6 x 6 = 36 pairs per direction.\n\nBoth directions are tried because the question accepts either string as the breaker.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "b", "c"],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["x", "y", "a"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "orderings each", value: "6" },
                { name: "pairs per direction", value: "36" },
              ],
            },
          ],
        },
        {
          title: "abc vs xya: a < x",
          body:
            'First pair: `pa = "abc"` from s1 and `pb = "xya"` from s2. Compare index 0: `a` vs `x` - `a` is smaller, so the pair fails immediately.\n\nThe rest of the pair is not even looked at: one failing position is enough.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pa (from s1)",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pb (from s2)",
              chars: true,
              values: ["x", "y", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a >= x", value: "false", state: "muted" },
                { name: "pair", value: "rejected" },
              ],
            },
          ],
        },
        {
          title: "abc vs axy: b < x",
          body:
            'Most pairs die at index 0. The first pair that survives it is `pa = "abc"`, `pb = "axy"`: `a >= a` holds.\n\nIndex 1: `b >= x` is false, so this pair is rejected too - and after all 36 pairs fail, `can_break(s1, s2)` returns `False`.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pa (from s1)",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "pb (from s2)",
              chars: true,
              values: ["a", "x", "y"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a >= a", value: "true", state: "found" },
                { name: "b >= x", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "36 pairs, no winner",
          body:
            "Every pairing with `pa` from `s1` and `pb` from `s2` has been rejected, so `can_break(s1, s2)` returns `False`.\n\nThe `or` moves on: now evaluate `can_break(s2, s1)` - this time `pa` comes from `s2` and `pb` from `s1`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["x", "y", "a"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "can_break(s1, s2)", value: "false", state: "muted" },
                { name: "can_break(s2, s1)", value: "trying...", state: "active" },
              ],
            },
          ],
        },
        {
          title: "ayx vs abc: all three pass",
          body:
            'In the second direction `pa` comes from `s2` and `pb` from `s1`. After 30 rejected pairs, `pa = "ayx"` meets `pb = "abc"`: `a >= a`, `y >= b`, `x >= c`.\n\nEvery position passes, so this pair satisfies the definition.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pa (from s2)",
              chars: true,
              values: ["a", "y", "x"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "pb (from s1)",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "a >= a", value: "true" },
                { name: "y >= b", value: "true" },
                { name: "x >= c", value: "true" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`can_break` returns `True` on the first pair that satisfies the definition, so the answer is `true`: `s2` can break `s1`.\n\nCorrect - but the search space is factorial. The next approaches reach the same answer much faster.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: 's2 = "xya" breaks s1 = "abc" via "ayx"',
            },
          ],
        },
      ],
    },
    {
      id: "sort-and-compare",
      name: "Sort + compare",
      tagline: "Sort both strings once - if any ordering works, the sorted one works.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "s1, s2 = sorted(s1), sorted(s2)",
        "if s1[i] >= s2[i] for every i: return True",
        "if s1[i] <= s2[i] for every i: return True",
        "return False",
      ],
      code: `def check_if_can_break(s1, s2):
    s1, s2 = sorted(s1), sorted(s2)
    return (all(a >= b for a, b in zip(s1, s2))
            or all(a <= b for a, b in zip(s1, s2)))`,
      steps: [
        {
          title: "Sort both strings",
          body:
            'Sorting puts each string into its best possible order. For `s1 = "abc"` and `s2 = "xya"` the sorted rows are `abc` and `axy`.\n\nFrom now on, index i of one row is always compared with index i of the other.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted s1",
              chars: true,
              values: ["a", "b", "c"],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "array",
              label: "sorted s2",
              chars: true,
              values: ["a", "x", "y"],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "Why sorted pairing is enough",
          body:
            "If any pair of orderings works, the sorted pair works too. Suppose the sorted check fails at index i: `s1[i] < s2[i]`. Then `s2` still has n-i letters at least that big, while `s1` has at most n-1-i letters strictly larger than `s1[i]` - too few partners for them in any ordering.\n\nSo one sorted comparison decides the whole existence question.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "One order to rule them all",
            text: "Sorting turns \"is there an ordering that works?\" into a single linear scan - no permutation is ever built.",
          },
          visual: [
            {
              kind: "array",
              label: "sorted s1",
              chars: true,
              values: ["a", "b", "c"],
            },
            {
              kind: "array",
              label: "sorted s2",
              chars: true,
              values: ["a", "x", "y"],
            },
          ],
        },
        {
          title: "Index 0: a vs a",
          body:
            "Check `s1[i] >= s2[i]` from left to right. At index 0 both are `a`, and `a >= a` holds.\n\nThe pair is still alive, so move to index 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted s1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "sorted s2",
              chars: true,
              values: ["a", "x", "y"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "a >= a", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Index 1: b vs x",
          body:
            "`b >= x` is false, so `all(...)` short-circuits: the first direction is rejected - `s1` cannot break `s2`.\n\nThe `or` then evaluates the second `all`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted s1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "sorted s2",
              chars: true,
              values: ["a", "x", "y"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a >= a", value: "true", state: "found" },
                { name: "b >= x", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Flip the check: b <= x",
          body:
            "The second `all` asks the opposite question: can every letter of `s2` cover the matching letter of `s1`? Now `a <= a`, `b <= x` and `c <= y` all hold.\n\nThat means `s2` can break `s1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted s1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "sorted s2",
              chars: true,
              values: ["a", "x", "y"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "a <= a", value: "true" },
                { name: "b <= x", value: "true" },
                { name: "c <= y", value: "true" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "One of the two directions succeeded, so the answer is `true`.\n\nTwo sorts and two linear scans: O(n log n) time, and no permutation is ever enumerated.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "counting-prefix",
      name: "Counting prefix sums",
      tagline: "Walk the alphabet once with two running totals - a sorted merge without sorting.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "breaks(a, b):                      # can a break b?",
        "    run_a = run_b = 0              # letters seen so far, up to ch",
        "    for ch in 'a'..'z':",
        "        run_a += count of ch in a",
        "        run_b += count of ch in b",
        "        if run_a > run_b: return False",
        "    return True",
        "return breaks(s1, s2) or breaks(s2, s1)",
      ],
      code: `from collections import Counter
import string

def check_if_can_break(s1, s2):
    def breaks(a, b):
        ca, cb = Counter(a), Counter(b)
        run_a = run_b = 0
        for ch in string.ascii_lowercase:
            run_a += ca[ch]
            run_b += cb[ch]
            if run_a > run_b:
                return False
        return True
    return breaks(s1, s2) or breaks(s2, s1)`,
      steps: [
        {
          title: "Count letters instead of sorting",
          body:
            "Instead of sorting, count how many of each letter each string has. Then walk the alphabet from `a` to `z` with two running totals: `run_a` counts letters of a seen so far (all ≤ the current `ch`), `run_b` the same for b.\n\nThis is a sorted merge without ever building the sorted strings.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count(s1)",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "count(s2)",
              entries: [
                { key: "a", value: "1" },
                { key: "x", value: "1" },
                { key: "y", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "run_a", value: "0" },
                { name: "run_b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "ch = 'a': 1 vs 1",
          body:
            "Add the counts of `a`: `run_a = 0 + 1 = 1` and `run_b = 0 + 1 = 1`.\n\n`1 > 1` is false, so nothing is stranded yet and the loop continues.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count(s1)",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "b", value: "1", state: "muted" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "count(s2)",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "x", value: "1", state: "muted" },
                { key: "y", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "a" },
                { name: "run_a", value: "1", state: "new" },
                { name: "run_b", value: "1", state: "new" },
                { name: "1 > 1?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "ch = 'b': 2 vs 1",
          body:
            "`s1` has one `b`, `s2` has none: `run_a = 1 + 1 = 2` while `run_b` stays 1.\n\n`2 > 1` is false, so continue.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count(s1)",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1", state: "active" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "count(s2)",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "x", value: "1", state: "muted" },
                { key: "y", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "b" },
                { name: "run_a", value: "2", state: "new" },
                { name: "run_b", value: "1" },
                { name: "2 > 1?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "ch = 'c': 3 vs 1",
          body:
            "`s1` adds its `c`: `run_a = 3`. `run_b` stays 1 - s2's remaining letters are `x` and `y`, both bigger than `c`.\n\nUp to `c`, `s1` now has 3 letters but `s2` only 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted s1",
              chars: true,
              values: ["a", "b", "c"],
              window: { from: 0, to: 2 },
              caption: "run_a = 3 letters are ≤ 'c'",
            },
            {
              kind: "array",
              label: "sorted s2",
              chars: true,
              values: ["a", "x", "y"],
              window: { from: 0, to: 0 },
              caption: "run_b = 1 letter is ≤ 'c'",
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "c" },
                { name: "run_a", value: "3", state: "new" },
                { name: "run_b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "3 > 1 → return False",
          body:
            "The totals say: `s2` has two letters above `c` (x and y), but `s1` has none left above `c` to cover them. So `s1` cannot break `s2` and `breaks(s1, s2)` returns `False`.\n\nThe `or` moves on to `breaks(s2, s1)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted s1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "sorted s2",
              chars: true,
              values: ["a", "x", "y"],
              states: { 0: "visited", 1: "active", 2: "active" },
              caption: "x and y still need a partner from s1",
            },
            {
              kind: "vars",
              items: [
                { name: "breaks(s1, s2)", value: "false", state: "muted" },
                { name: "breaks(s2, s1)", value: "next", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Flip: breaks(s2, s1)",
          body:
            "The second call swaps the roles: a = s2 and b = s1. At `a` both totals are 1; at `b`, `run_a` stays 1 (s2 has no b) while `run_b` becomes 2; at `c`, 1 vs 3.\n\n`run_a > run_b` never fires - the big letters are on a's side now.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "run totals up to 'c'",
              entries: [
                { key: "run_a (from s2)", value: "1" },
                { key: "run_b (from s1)", value: "3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1 > 3?", value: "no" },
                { name: "loop", value: "continue" },
              ],
            },
          ],
        },
        {
          title: "ch = 'b': 1 vs 2",
          body:
            "One step in the middle of the second walk: at `b`, `run_a = 1` and `run_b = 2`.\n\n`1 > 2` is false - `s2`'s small letters are fewer than `s1`'s, exactly what we need for `s2` to break `s1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ch", value: "b" },
                { name: "run_a", value: "1" },
                { name: "run_b", value: "2", state: "new" },
                { name: "1 > 2?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "ch = 'y': 3 vs 3",
          body:
            "`x` brings `run_a` to 2. At `y`, `run_a = 3` and `run_b = 3` - all of b is already counted. The last letter `z` adds nothing to either total.\n\nThe alphabet ends without `run_a > run_b` ever firing.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ch", value: "y" },
                { name: "run_a", value: "3", state: "new" },
                { name: "run_b", value: "3" },
                { name: "3 > 3?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`breaks(s2, s1)` finished the whole alphabet without a failure, so it returns `True` - `s2` can break `s1`.\n\nOne pass over 26 letters per direction: O(n) time and O(1) space.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

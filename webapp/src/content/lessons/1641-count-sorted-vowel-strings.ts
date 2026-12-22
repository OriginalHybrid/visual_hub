import type { Lesson } from "../../lib/types";

export const countSortedVowelStrings: Lesson = {
  question: 1641,
  statement:
    "Given an integer `n`, return the number of strings of length `n` made only of vowels (`a`, `e`, `i`, `o`, `u`) that are lexicographically sorted - every character is less than or equal to the one after it.",
  example: {
    input: "n = 2",
    output: "15",
    explanation: "Choosing 2 vowels with repetition from 5 kinds: C(2 + 5 - 1, 2) = C(6, 2) = 15.",
  },
  tags: ["Math", "Dynamic Programming", "Combinatorics"],
  approaches: [
    {
      id: "generate-and-filter",
      name: "Generate and filter",
      tagline: "Enumerate all 5ⁿ vowel strings and keep the ones that never decrease.",
      time: "O(5ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "vowels = 'aeiou'",
        "count = 0",
        "for chars in product(vowels, repeat=n):",
        "    if all(chars[i] <= chars[i+1] for i in range(n-1)):",
        "        count += 1",
        "return count",
      ],
      code: `from itertools import product

def count_vowel_strings(n):
    vowels = "aeiou"
    count = 0
    for chars in product(vowels, repeat=n):
        if all(chars[i] <= chars[i + 1] for i in range(n - 1)):
            count += 1
    return count`,
      steps: [
        {
          title: "n = 2 → 5² = 25 candidates",
          body:
            "Every position can be any of the 5 vowels, so for `n = 2` there are `5² = 25` strings to look at. We test each one and keep the sorted ones.\n\nNo shortcuts yet - just brute force.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "vowels", values: ["a", "e", "i", "o", "u"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "candidates", value: "5² = 25" },
              ],
            },
          ],
        },
        {
          title: "('a', 'a'): a ≤ a → keep",
          body:
            "The first candidate is `('a', 'a')`. Compare neighbours: `a <= a` is `True`, so the string is sorted and `count` becomes 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "chars", values: ["a", "a"], chars: true, states: { 0: "active", 1: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "a ≤ a", value: "True", state: "found" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "('a', 'e'): a ≤ e → count 2",
          body:
            "Next is `('a', 'e')`: `a <= e` is also `True`, so it is kept and `count` becomes 2.\n\nThe increment only happens after the check passes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "chars", values: ["a", "e"], chars: true, states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "a ≤ e", value: "True", state: "found" },
                { name: "count", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "('e', 'a'): e ≤ a fails → skip",
          body:
            "`('e', 'a')` is rejected: `e <= a` is `False`, so `count` stays 2.\n\nThis check is the only filter - every candidate is either kept or dropped by it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "chars", values: ["e", "a"], chars: true, states: { 0: "compare", 1: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "e ≤ a", value: "False", state: "muted" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Last candidate ('u', 'u') passes",
          body:
            "The final candidate of the enumeration is `('u', 'u')` - sorted like every pair where the first letter is `u` - and it brings `count` to 15.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "chars", values: ["u", "u"], chars: true, states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "u ≤ u", value: "True", state: "found" },
                { name: "count", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 15",
          body:
            "All 25 candidates were checked and 15 survived. Grouping by first letter explains the number: `a` allows 5 second letters, `e` allows 4, then 3, 2 and 1 - `5 + 4 + 3 + 2 + 1 = 15`.\n\nThat grouping is the seed of the next approach.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted pairs per first letter",
              values: [5, 4, 3, 2, 1],
              indexLabels: ["a", "e", "i", "o", "u"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "5 + 4 + 3 + 2 + 1 = 15",
            },
            { kind: "answer", label: "return", value: "15", sub: "brute force over 5² = 25 candidates" },
          ],
        },
      ],
    },
    {
      id: "ending-vowel-dp",
      name: "DP over the last vowel",
      tagline: "Track how many sorted strings end at each vowel, and extend by prefix sums.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp = [1, 1, 1, 1, 1]   # length 1: one string ends at each vowel",
        "for length in range(2, n + 1):",
        "    for j in range(1, 5):",
        "        dp[j] += dp[j - 1]   # prefix sum = endings ≤ j",
        "return sum(dp)",
      ],
      code: `def count_vowel_strings(n):
    dp = [1, 1, 1, 1, 1]
    for _ in range(n - 1):
        for j in range(1, 5):
            dp[j] += dp[j - 1]
    return sum(dp)`,
      steps: [
        {
          title: "dp[j] = strings ending at vowel j",
          body:
            "For length 1 every vowel forms exactly one sorted string, so `dp = [1, 1, 1, 1, 1]` (index 0 is `a` … index 4 is `u`).\n\nTo grow a string, its next vowel must be at least the current last one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp · length 1",
              values: [1, 1, 1, 1, 1],
              indexLabels: ["a", "e", "i", "o", "u"],
            },
            { kind: "vars", items: [{ name: "answer for n = 1", value: "sum = 5" }] },
          ],
        },
        {
          title: "Length 2 · j = 1 (e): 1 + 1 = 2",
          body:
            "A length-2 string ending in `e` can start with `a` or `e`, so its count is `dp[a] + dp[e] = 1 + 1 = 2`. The in-place update `dp[j] += dp[j-1]` computes exactly that.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp · length 2",
              values: [1, 2, 1, 1, 1],
              indexLabels: ["a", "e", "i", "o", "u"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "dp[e] += dp[a]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "j = 2 (i): 1 + 2 = 3",
          body:
            "Strings ending in `i` may start with `a`, `e` or `i`: `1 + 2 = 3`. Notice `dp[e]` is already the **new** value - the ascending loop keeps a running prefix sum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp · length 2",
              values: [1, 2, 3, 1, 1],
              indexLabels: ["a", "e", "i", "o", "u"],
              states: { 1: "muted", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "dp[i] += dp[e]", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "j = 3 (o): 1 + 3 = 4",
          body: "Same update for `o`: every ending up to `o` can precede it, so `1 + 3 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp · length 2",
              values: [1, 2, 3, 4, 1],
              indexLabels: ["a", "e", "i", "o", "u"],
              states: { 2: "muted", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "dp[o] += dp[i]", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "j = 4 (u): 1 + 4 = 5",
          body:
            "The last update gives `dp[u] = 1 + 4 = 5`. The row is now `[1, 2, 3, 4, 5]` - counts of length-2 strings by their final vowel.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp · length 2",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["a", "e", "i", "o", "u"],
              states: { 3: "muted", 4: "compare" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", label: "dp[u] += dp[o]", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "Sum: 1 + 2 + 3 + 4 + 5 = 15",
          body:
            "Every sorted length-2 string ends in exactly one vowel, so sum the row: `15`.\n\nEach extra length costs one pass over 5 cells - `O(n)` time and `O(1)` space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp · length 2",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["a", "e", "i", "o", "u"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "15", sub: "sum of endings · O(n) time, O(1) space" },
          ],
        },
      ],
    },
    {
      id: "stars-and-bars",
      name: "Stars and bars",
      tagline: "A sorted string is just a multiset of vowels - count the multisets in closed form.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "counts = (x_a, x_e, x_i, x_o, x_u) with sum n",
        "# each counts tuple maps to exactly one sorted string",
        "# stars and bars: n stars, 4 bars → C(n + 4, n)",
        "return comb(n + 4, 4)",
      ],
      code: `from math import comb

def count_vowel_strings(n):
    return comb(n + 4, 4)`,
      steps: [
        {
          title: "Sorted string = multiset of vowels",
          body:
            "In a sorted string the order is forced by the counts: two `a`s and one `i` can only be `aai`. So each sorted string is really a counts tuple `(x_a, x_e, x_i, x_o, x_u)` with sum `n`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "aai", values: ["a", "a", "i"], chars: true, states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Same counts, wrong order: a, i, a",
          body:
            "Counting multisets is enough because any other arrangement of the same vowels breaks the rule - here `i` is followed by `a`, and `i <= a` fails.\n\nOne counts tuple, one valid string.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "aia",
              values: ["a", "i", "a"],
              chars: true,
              states: { 0: "muted", 1: "compare", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "i ≤ a", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Stars and bars: 2 stars, 4 bars",
          body:
            "Write `n` stars for the characters and 4 bars separating the 5 vowel buckets. `★★||||` means two `a`s; `★|★|||` means one `a` and one `e`.\n\nEvery placement of the stars is exactly one counts tuple - and every tuple is one sorted string.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "★★|||| → a a", values: ["★", "★", "|", "|", "|", "|"], caption: "2 a's, 0 e's, 0 i's, 0 o's, 0 u's" },
            { kind: "array", label: "★|★||| → a e", values: ["★", "|", "★", "|", "|", "|"], caption: "1 a, 1 e" },
          ],
        },
        {
          title: "n = 1 check: C(5, 4) = 5",
          body:
            "For `n = 1` there are `1 + 4 = 5` symbol slots and we choose 4 of them to be bars: `C(5, 4) = 5`, matching the five single vowels.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n + 4", value: "5" },
                { name: "C(5, 4)", value: "5", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "length-1 strings",
              values: ["a", "e", "i", "o", "u"],
              chars: true,
            },
          ],
        },
        {
          title: "n = 2: choose 2 of 6 → 15",
          body:
            "For `n = 2` the layout has `2` stars and `4` bars in `6` slots. Picking which 2 slots hold stars fixes the tuple, so there are `C(6, 2) = 15` sorted strings - exactly what both earlier approaches computed.\n\nHere `★|★|||` is one of those 15 choices: one `a`, one `e`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "one of the 6 slots chosen",
              values: ["★", "|", "★", "|", "|", "|"],
              states: { 0: "found", 2: "found" },
              caption: "2 stars placed among 2 + 4 = 6 slots",
            },
            {
              kind: "vars",
              items: [
                { name: "n + 4", value: "6" },
                { name: "C(6, 2)", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "n = 33 → 66045",
          body:
            "The formula scales without any loop: `C(33 + 4, 4) = C(37, 4) = 66045`.\n\nOne closed form covers every `n` - the optimal approach.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n = 2", value: "C(6, 4) = 15", state: "muted" },
                { name: "n = 33", value: "C(37, 4) = 66045", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "C(n + 4, 4)", sub: "n = 2 → 15 · n = 33 → 66045" },
          ],
        },
      ],
    },
  ],
};

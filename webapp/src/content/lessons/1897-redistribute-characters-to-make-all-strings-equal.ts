import type { Lesson } from "../../lib/types";

export const redistributeCharacters: Lesson = {
  question: 1897,
  statement:
    "You are given an array of strings `words`. In one operation, pick two indices `i` and `j` (`i != j`) and swap any character from `words[i]` with any character from `words[j]`. Return `true` if it is possible to make all strings equal using any number of operations, otherwise return `false`.",
  example: {
    input: 'words = ["abc", "aabc", "bc"]',
    output: "true",
    explanation:
      'Move the first "a" of words[1] to the front of words[2]: the words become ["abc", "abc", "abc"].',
  },
  tags: ["String", "Hash Table", "Counting"],
  approaches: [
    {
      id: "sort-pool-runs",
      name: "Sort the pool",
      tagline: "Pool every character, sort, and check that each run splits evenly across the words.",
      time: "O(m log m)",
      space: "O(m)",
      pseudocode: [
        'pool = sorted("".join(words))',
        "n = len(words)",
        "for each run of equal characters:",
        "    if run length % n != 0:",
        "        return False",
        "return True",
      ],
      code: `def make_equal(words):
    pool = sorted("".join(words))
    n = len(words)
    i = 0
    while i < len(pool):
        j = i
        while j < len(pool) and pool[j] == pool[i]:
            j += 1
        if (j - i) % n != 0:
            return False
        i = j
    return True`,
      steps: [
        {
          title: "Pool the words: aaabbbccc",
          body:
            "A swap moves one character between two words, so after enough swaps any character can land anywhere. The words are just buckets - only the multiset of all characters matters.\n\nJoin them (`abcaabcbc`, 9 characters) and sort: equal characters now sit together in runs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abc", "aabc", "bc"],
              caption: "3 words - but 9 characters in total",
            },
            {
              kind: "array",
              label: "pool",
              values: ["a", "a", "a", "b", "b", "b", "c", "c", "c"],
              chars: true,
              caption: "sorted - runs: aaa · bbb · ccc",
            },
          ],
        },
        {
          title: "n = 3 final words",
          body:
            "All three words must end up identical, so each run has to be shared equally: every word gets the same number of a's, b's and c's.\n\nThat means every run length must be a multiple of `n = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "run a", value: "3" },
                { name: "run b", value: "3" },
                { name: "run c", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Measure the a-run: j = 3",
          body:
            "Start `i = 0`. The inner loop advances `j` while `pool[j] == pool[i]`, so `j` stops on the first different character - index 3, a `b`.\n\nThe run length is `j - i = 3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: ["a", "a", "a", "b", "b", "b", "c", "c", "c"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              caption: "j stops at the first non-a",
            },
          ],
        },
        {
          title: "3 % 3 = 0 → next run",
          body:
            "The run holds 3 a's - exactly one per word. `3 % 3 = 0`, so no word is left short. Set `i = j = 3` and repeat for `b`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: ["a", "a", "a", "b", "b", "b", "c", "c", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "each word gets exactly one a",
            },
          ],
        },
        {
          title: "b-run: 3 % 3 = 0",
          body:
            "`j` walks from 3 to 6 (the first `c`) and the run length is again 3. Divisible, so the run passes and `i` moves to 6.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: ["a", "a", "a", "b", "b", "b", "c", "c", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active", 5: "active", 6: "compare", 7: "muted", 8: "muted" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "each word gets exactly one b",
            },
          ],
        },
        {
          title: "c-run: 3 % 3 = 0",
          body:
            "From `i = 6`, `j` runs to the end of the pool (9): three c's, also divisible. Every run has passed.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: ["a", "a", "a", "b", "b", "b", "c", "c", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "active", 7: "active", 8: "active" },
              pointers: [{ name: "i", index: 6 }],
              caption: "j reached 9 - the end",
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "each word gets exactly one c",
            },
          ],
        },
        {
          title: "All runs divisible ✓",
          body:
            "No run failed, so the loop ends and we return `True`: the 9 characters can be dealt into 3 identical words (abc, abc, abc).\n\nIf some run length were not divisible, its leftover character could never be shared evenly.",
          pseudoLine: 6,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "When it fails",
            text: 'words = ["ab", "a"]: the pool is "aab" with runs a×2 and b×1. With n = 2, 1 % 2 = 1, so the answer is False - the single b has no partner.',
          },
          visual: [{ kind: "answer", label: "return", value: "True", sub: "every run length is a multiple of 3" }],
        },
      ],
    },
    {
      id: "total-counts",
      name: "Total character counts",
      tagline: "Count each character once and require every total to be a multiple of the number of words.",
      time: "O(m)",
      space: "O(k)",
      pseudocode: [
        "cnt = Counter of every character in every word",
        "n = len(words)",
        "for v in cnt.values():",
        "    if v % n != 0:",
        "        return False",
        "return True",
      ],
      code: `from collections import Counter

def make_equal(words):
    cnt = Counter("".join(words))
    n = len(words)
    for v in cnt.values():
        if v % n != 0:
            return False
    return True`,
      steps: [
        {
          title: "Count every character once",
          body:
            "Instead of sorting, count: scan every word and add each character to a dictionary. This is the same information as the sorted pool, just in a different shape - a: 3, b: 3, c: 3.\n\n`Counter` does the whole loop in one line.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "words", values: ["abc", "aabc", "bc"] },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "b", value: "3", state: "new" },
                { key: "c", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "n = 3 words",
          body:
            "Same rule as the sorted version: each character total must be divisible by the number of words, otherwise one word gets an odd character out.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [{ kind: "vars", items: [{ name: "n", value: "3" }] }],
        },
        {
          title: "a: 3 % 3 = 0",
          body: "Check the first count. Three a's over three words is one each - no remainder.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "a", value: "3", state: "active" },
                { key: "b", value: "3", state: "muted" },
                { key: "c", value: "3", state: "muted" },
              ],
            },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "even share for a" },
          ],
        },
        {
          title: "b: 3 % 3 = 0",
          body: "The b count passes exactly the same check.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "3", state: "active" },
                { key: "c", value: "3", state: "muted" },
              ],
            },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "even share for b" },
          ],
        },
        {
          title: "c: 3 % 3 = 0",
          body: "And the last one. Every count is divisible, so nothing ever returns `False`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "3", state: "found" },
                { key: "c", value: "3", state: "active" },
              ],
            },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "even share for c" },
          ],
        },
        {
          title: "All counts divisible ✓",
          body:
            "The loop finishes without returning `False`, so the answer is `True`.\n\nOne pass over 9 characters and one modulo per distinct character: this is O(m) time and O(k) space (k distinct characters) - no sorting needed.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The failing case",
            text: 'words = ["ab", "a"]: counts a: 2 (2 % 2 = 0) and b: 1 (1 % 2 = 1) → return False.',
          },
          visual: [{ kind: "answer", label: "return", value: "True", sub: "every count is a multiple of 3" }],
        },
      ],
    },
  ],
};

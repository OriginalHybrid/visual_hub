import type { Lesson } from "../../lib/types";

export const mergeStringsAlternately: Lesson = {
  question: 1768,
  statement:
    "Given two strings `word1` and `word2`, merge them by adding letters in alternating order, starting with `word1`: one letter from each word per round. If one word is longer, append its leftover letters at the end. Return the merged string.",
  example: {
    input: 'word1 = "abc", word2 = "pqr"',
    output: '"apbqcr"',
    explanation: "a from word1, p from word2, then b, q, then c, r.",
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "index-loop",
      name: "Index loop with bounds checks",
      tagline: "Walk one index i over both words and append whichever letters still exist.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "result = []",
        "i = 0",
        "while i < len(word1) or i < len(word2):",
        "    if i < len(word1): result.append(word1[i])",
        "    if i < len(word2): result.append(word2[i])",
        "    i += 1",
        'return "".join(result)',
      ],
      code: `def merge_alternately(word1, word2):
    result = []
    i = 0
    while i < len(word1) or i < len(word2):
        if i < len(word1):
            result.append(word1[i])
        if i < len(word2):
            result.append(word2[i])
        i += 1
    return "".join(result)`,
      steps: [
        {
          title: "Two words, one index",
          body:
            "Both words are walked with the same index `i`: each round tries to take `word1[i]`, then `word2[i]`.\n\nStart with an empty result list and `i = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '""' },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Loop condition at i = 0",
          body:
            "The loop runs while **either** word still has a letter at `i` - that is the `or`.\n\n`0 < 3 or 0 < 3` is `True`, so we enter the body.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "len(word1)", value: "3" },
                { name: "len(word2)", value: "3" },
                { name: "0 < 3 or 0 < 3", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append word1[0] = a",
          body: "First guard: `0 < 3` passes, so `word1[0]` is appended to `result`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", chars: true, values: ["a"], states: { 0: "found" } },
          ],
        },
        {
          title: "Append word2[0] = p",
          body: "Second guard passes too: `0 < 3`. Append `word2[0]`, so `result` becomes `ap`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p"],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "i = 1: next round",
          body:
            "`i += 1` moves the index forward. The condition is checked again: `1 < 3 or 1 < 3` is still `True`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Append word1[1] = b",
          body: "`1 < 3` passes, so `word1[1]` is appended after `ap`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "Append word2[1] = q",
          body: "`1 < 3` passes again. `result` is now `apbq`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
          ],
        },
        {
          title: "i = 2: last round",
          body: "Increment to `i = 2`. `2 < 3 or 2 < 3` is `True` one last time.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "i", value: "2" }] },
          ],
        },
        {
          title: "Append word1[2] = c",
          body: "`2 < 3` passes, so the `c` joins the result.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
          ],
        },
        {
          title: "Append word2[2] = r",
          body: "And the last guard passes: `result` becomes `apbqcr`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q", "c", "r"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "found",
              },
            },
          ],
        },
        {
          title: "i = 3: loop ends",
          body:
            "`3 < 3 or 3 < 3` is `False` - both words are exhausted, so the loop stops.\n\nUnequal lengths work for free here: the shorter word's guard simply fails while the longer one keeps appending.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "3 < 3 or 3 < 3", value: "False", state: "muted" },
                { name: "result", value: "apbqcr" },
              ],
            },
          ],
        },
        {
          title: "Join and return",
          body: '`"".join(result)` turns the list of letters into one string: `apbqcr`.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: '"apbqcr"', sub: "a p b q c r" }],
        },
      ],
    },
    {
      id: "two-pointers-remainder",
      name: "Two pointers + remainder",
      tagline: "Alternate while both words have letters, then append whatever is left of the longer one.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "result = []",
        "i = j = 0",
        "while i < len(word1) and j < len(word2):",
        "    result.append(word1[i])",
        "    result.append(word2[j])",
        "    i, j = i + 1, j + 1",
        "result.append(word1[i:])",
        "result.append(word2[j:])",
        'return "".join(result)',
      ],
      code: `def merge_alternately(word1, word2):
    result = []
    i = j = 0
    while i < len(word1) and j < len(word2):
        result.append(word1[i])
        result.append(word2[j])
        i, j = i + 1, j + 1
    result.append(word1[i:])
    result.append(word2[j:])
    return "".join(result)`,
      steps: [
        {
          title: "Two pointers, one per word",
          body:
            "`i` walks `word1`, `j` walks `word2`. Alternate while **both** still have a letter, then drain whatever is left.\n\nStart both at 0 with an empty result.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "result", value: '""' }] },
          ],
        },
        {
          title: "Both inside: 0 < 2 and 0 < 4",
          body:
            "The `and` means alternation only continues while both words have a letter. `0 < 2 and 0 < 4` is `True`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
                { name: "0 < 2 and 0 < 4", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append word1[0] = a",
          body: "Take one letter from `word1` and append it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "result", chars: true, values: ["a"], states: { 0: "found" } },
          ],
        },
        {
          title: "Append word2[0] = p",
          body: "Then one letter from `word2`. Now `result` is `ap`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p"],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "Advance both pointers",
          body:
            "One round consumed one letter from each word, so both pointers move: `i = 1`, `j = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Append word1[1] = b",
          body: "`1 < 2 and 1 < 4` still holds, so keep alternating.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "Append word2[1] = q",
          body: "`result` becomes `apbq`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
          ],
        },
        {
          title: "Advance again: i = 2, j = 2",
          body: "Both pointers step forward once more.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "word1 is done: 2 < 2 is False",
          body:
            "Now `i = 2`: `2 < 2 and 2 < 4` is `False`, so alternation stops.\n\nBut `word2` still holds `r` and `s` - they must not be lost.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "2" },
                { name: "2 < 2 and 2 < 4", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Drain word1: word1[2:] is empty",
          body:
            'Append `word1[i:]` - the slice from `i` to the end. Here `word1[2:]` is `""`, so nothing is added.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "word1[2:]", value: '""' }] },
          ],
        },
        {
          title: "Drain word2: append rs",
          body:
            "`word2[2:]` is `rs` - the letters that had no partner. Append them and `result` becomes `apbqrs`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q", "r", "s"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "found",
                5: "found",
              },
            },
            { kind: "vars", items: [{ name: "word2[2:]", value: '"rs"' }] },
          ],
        },
        {
          title: "Return apbqrs",
          body:
            "Join the list: `apbqrs`.\n\nThe alternation loop is bounded by the shorter word, and the slices add the rest in one go.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"apbqrs"',
              sub: "apbq + rs from the longer word2",
            },
          ],
        },
      ],
    },
    {
      id: "zip-longest",
      name: "zip_longest",
      tagline: "Pair the words position by position and pad the shorter one with an empty string.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        'pairs = zip_longest(word1, word2, fillvalue="")',
        'return "".join(a + b for a, b in pairs)',
      ],
      code: `from itertools import zip_longest

def merge_alternately(word1, word2):
    pairs = zip_longest(word1, word2, fillvalue="")
    return "".join(a + b for a, b in pairs)`,
      steps: [
        {
          title: "Pair by position, pad the short word",
          body:
            '`zip_longest` walks both words in step and yields one tuple per position. When a word runs out it substitutes `fillvalue` - here the empty string.\n\nFor `"ab"` and `"pqrs"` the pairs are `(a, p)`, `(b, q)`, `(_, r)`, `(_, s)`.',
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "word1", chars: true, values: ["a", "b"] },
            { kind: "array", label: "word2", chars: true, values: ["p", "q", "r", "s"] },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "0", value: "(a, p)" },
                { key: "1", value: "(b, q)" },
                { key: "2", value: "(_, r)" },
                { key: "3", value: "(_, s)" },
              ],
            },
          ],
        },
        {
          title: "Pair 0: a + p",
          body: "Each pair is concatenated and joined into the result: `a + p = ap`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "result", chars: true, values: ["a", "p"], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "a", op: "+", right: "p", result: "ap" },
          ],
        },
        {
          title: "Pair 1: b + q",
          body: "Next pair: `b + q = bq`, so the result grows to `apbq`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "b", op: "+", right: "q", result: "bq" },
          ],
        },
        {
          title: "word1 ran out: pair (_, r)",
          body:
            'At position 2 `word1` has no letter, so `zip_longest` fills in `""`. The pair is `(_, r)` - the `r` is kept, nothing is lost.\n\nThis is why plain `zip` would be wrong: it stops at the shorter word and drops `rs`.',
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b"],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[2]", value: "missing" },
                { name: "fillvalue", value: '""' },
                { name: "pair", value: "(_, r)" },
              ],
            },
          ],
        },
        {
          title: "Last pair: _ + s",
          body: "The final pair contributes only `s`. Result: `apbqrs`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r", "s"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "p", "b", "q", "r", "s"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "found",
              },
            },
          ],
        },
        {
          title: "Return apbqrs",
          body: "Joining all pairs gives `apbqrs` - same answer as the two-pointer version, in two lines.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: '"apbqrs"', sub: "for \"abc\" and \"pqr\": apbqcr" }],
        },
      ],
    },
    {
      id: "zip-slice",
      name: "zip + slice remainder",
      tagline: "Interleave the common prefix with zip, then glue on both leftover slices.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "k = min(len(word1), len(word2))",
        'merged = "".join(a + b for a, b in zip(word1, word2))',
        "tail = word1[k:] + word2[k:]",
        "return merged + tail",
      ],
      code: `def merge_alternately(word1, word2):
    k = min(len(word1), len(word2))
    merged = "".join(a + b for a, b in zip(word1, word2))
    tail = word1[k:] + word2[k:]
    return merged + tail`,
      steps: [
        {
          title: "How many pairs? k = min(3, 3)",
          body:
            "`zip` stops at the shorter word, so there are exactly `k = min(len(word1), len(word2))` pairs.\n\nHere both words have length 3, so `k = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(word1)", value: "3" },
                { name: "len(word2)", value: "3" },
                { name: "k", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair 0: a + p",
          body: "`zip` yields `(a, p)`; concatenating gives `ap`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "merged", chars: true, values: ["a", "p"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Pair 1: b + q",
          body: "Next pair `(b, q)` → `merged = apbq`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "merged",
              chars: true,
              values: ["a", "p", "b", "q"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Pair 2: c + r",
          body: "Last pair `(c, r)` → `merged = apbqcr`. `zip` now stops, even if one word had more letters.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "merged",
              chars: true,
              values: ["a", "p", "b", "q", "c", "r"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "found",
                5: "found",
              },
            },
          ],
        },
        {
          title: "Tail slices: word1[3:] + word2[3:]",
          body:
            '`zip` dropped everything past `k`, so the leftovers are appended by slicing: `word1[k:]` and `word2[k:]`.\n\nHere both slices are empty, so `tail = ""`.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "word2",
              chars: true,
              values: ["p", "q", "r"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "word1[3:]", value: '""' },
                { name: "word2[3:]", value: '""' },
                { name: "tail", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Return merged + tail",
          body:
            '`apbqcr` + `""` = `apbqcr`.\n\nFor `"ab"` and `"pqrs"`: `k = 2`, `merged = apbq`, `tail = "" + rs` → `apbqrs`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"apbqcr"',
              sub: 'the official second example gives "apbqrs"',
            },
          ],
        },
      ],
    },
  ],
};

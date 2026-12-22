import type { Lesson } from "../../lib/types";

export const maximumScoreAfterSplittingAString: Lesson = {
  question: 1422,
  statement:
    "You are given a binary string `s`. Split it into two non-empty substrings `left` and `right`. The score of the split is the number of `'0'`s in `left` plus the number of `'1'`s in `right`. Return the maximum score over all possible splits.",
  example: {
    input: 's = "011101"',
    output: "5",
    explanation:
      'Cut after the first character: left = "0" has one zero, right = "11101" has four ones, so the score is 1 + 4 = 5.',
  },
  tags: ["String", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every cut and recount both sides from scratch.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for i in 1..n-1:                # cut after index i-1",
        "    score = zeros(s[:i]) + ones(s[i:])",
        "    best = max(best, score)",
        "return best",
      ],
      code: `def max_score(s):
    best = 0
    for i in range(1, len(s)):
        left, right = s[:i], s[i:]
        score = left.count('0') + right.count('1')
        best = max(best, score)
    return best`,
      steps: [
        {
          title: "Five cuts to try",
          body:
            'A cut at `i` gives `left = s[:i]` and `right = s[i:]`. Both sides must be non-empty, so `i` runs from 1 to n-1.\n\nFor `"011101"` (n = 6) there are **5** cuts. The brute force tries each one and recounts both sides from scratch.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "cut", index: 1 }],
              caption: "the cut sits just before the outlined cell",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "best", value: "0" },
                { name: "cuts", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Cut 1: count both sides",
          body:
            'Left is `"0"` - count its zeros: 1. Right is `"11101"` - count its ones: 4.\n\nOnly those two counts are added. The `0` inside the right part does not count, and neither would a `1` on the left.',
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "active" },
              pointers: [{ name: "cut", index: 1, tone: "mint" }],
              caption: "green = zeros on the left · blue = ones on the right",
            },
            {
              kind: "calc",
              label: "score = zeros(left) + ones(right)",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
            },
          ],
        },
        {
          title: "5 beats best = 0",
          body:
            "Compare the score with the best so far: `5 > 0`, so `best` becomes 5.\n\nNothing else is remembered - the next cut starts counting again from zero.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "cut 1",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "5 > best 0 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Cut 2: 1 + 3 = 4",
          body:
            'The left side grows by one character: `"01"` still has 1 zero. The right side shrinks to `"1101"` with 3 ones.\n\n`1 + 3 = 4` is smaller than 5, so `best` keeps its value.',
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "found", 1: "muted", 2: "active", 3: "active", 4: "muted", 5: "active" },
              pointers: [{ name: "cut", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < best 5 → keep 5",
            },
          ],
        },
        {
          title: "The last three cuts are smaller",
          body:
            "Cut 3: 1 + 2 = 3. Cut 4: 1 + 1 = 2. Cut 5: 2 + 1 = 3 - the last cut gains a second zero on the left, but only one one is left on the right.\n\nNone of them beats 5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "active" },
              pointers: [{ name: "cut", index: 5, tone: "mint" }],
              caption: "cut 5: zeros at 0 and 4 on the left, only the 1 at index 5 on the right",
            },
            {
              kind: "hash",
              label: "score by cut",
              entries: [
                { key: "cut 1", value: "5", state: "found" },
                { key: "cut 2", value: "4" },
                { key: "cut 3", value: "3" },
                { key: "cut 4", value: "2" },
                { key: "cut 5", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            'No cut scored higher, so the answer is 5, reached by cutting after index 0: `"0"` and `"11101"`.\n\nEach cut cost a full recount - the next approaches remove that waste.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "cut 1: 1 zero + 4 ones" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix",
      name: "Prefix + suffix tables",
      tagline: "Count zeros from the left and ones from the right once, then every cut is a single addition.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix[i] = zeros in s[:i]        # build left to right",
        "suffix[i] = ones in s[i:]         # build right to left",
        "best = 0",
        "for i in 1..n-1:",
        "    best = max(best, prefix[i] + suffix[i])",
        "return best",
      ],
      code: `def max_score(s):
    n = len(s)
    prefix = [0] * (n + 1)
    suffix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + (s[i] == '0')
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] + (s[i] == '1')
    best = 0
    for i in range(1, n):
        best = max(best, prefix[i] + suffix[i])
    return best`,
      steps: [
        {
          title: "Pass 1: zeros in every prefix",
          body:
            "`prefix[i]` is the number of zeros in `s[:i]`. Walking left to right, a `'0'` adds 1 and a `'1'` adds 0.\n\nFor instance `prefix[5] = prefix[4] + 1 = 2` because `s[4]` is a zero.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "active", 4: "active" },
              caption: "only the zeros increase the count",
            },
            {
              kind: "calc",
              label: "i = 4",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "prefix[i] · zeros in s[:i]",
              entries: [
                { key: "prefix[0]", value: "0" },
                { key: "prefix[1]", value: "1", state: "new" },
                { key: "prefix[2]", value: "1" },
                { key: "prefix[3]", value: "1" },
                { key: "prefix[4]", value: "1" },
                { key: "prefix[5]", value: "2", state: "new" },
                { key: "prefix[6]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: ones in every suffix",
          body:
            "`suffix[i]` is the number of ones in `s[i:]`. This pass walks right to left: a `'1'` adds 1 and a `'0'` adds 0.\n\nFor instance `suffix[1] = suffix[2] + 1 = 4` because `s[1]` is a one.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 1: "active", 2: "active", 3: "active", 5: "active" },
              caption: "only the ones increase the count",
            },
            {
              kind: "calc",
              label: "i = 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
            },
            {
              kind: "hash",
              label: "suffix[i] · ones in s[i:]",
              entries: [
                { key: "suffix[0]", value: "4" },
                { key: "suffix[1]", value: "4", state: "new" },
                { key: "suffix[2]", value: "3" },
                { key: "suffix[3]", value: "2" },
                { key: "suffix[4]", value: "1" },
                { key: "suffix[5]", value: "1" },
                { key: "suffix[6]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Cut 1: prefix[1] + suffix[1]",
          body:
            "Every cut is now two table lookups: zeros on the left plus ones on the right.\n\n`prefix[1] + suffix[1] = 1 + 4 = 5`, a new best.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "cut", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "new best 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Cut 2: 1 + 3 = 4",
          body:
            "`prefix[2] = 1` and `suffix[2] = 3`.\n\nThe sum 4 does not beat 5, so `best` stays.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              pointers: [{ name: "cut", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < best 5 → keep 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Cuts 3-5 finish the table",
          body:
            "Cut 3: 1 + 2 = 3. Cut 4: 1 + 1 = 2. Cut 5: 2 + 1 = 3.\n\nEvery cut has been scored with two lookups - no recounting - and none beats 5.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "score by cut",
              entries: [
                { key: "cut 1", value: "1 + 4 = 5", state: "found" },
                { key: "cut 2", value: "1 + 3 = 4" },
                { key: "cut 3", value: "1 + 2 = 3" },
                { key: "cut 4", value: "1 + 1 = 2" },
                { key: "cut 5", value: "2 + 1 = 3" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "The maximum over all cuts is 5. Each table was built with one pass, so the whole algorithm is O(n) - the price is O(n) extra space for the two tables.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "single-pass",
      name: "Single pass",
      tagline: "Keep zeros_left and ones_right up to date while the cut slides - no tables at all.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ones_right = s.count('1')",
        "zeros_left = 0",
        "best = 0",
        "for i in 0..n-2:",
        "    if s[i] == '0': zeros_left += 1",
        "    else:           ones_right -= 1",
        "    best = max(best, zeros_left + ones_right)",
        "return best",
      ],
      code: `def max_score(s):
    ones_right = s.count('1')
    zeros_left = 0
    best = 0
    for i in range(len(s) - 1):
        if s[i] == '0':
            zeros_left += 1
        else:
            ones_right -= 1
        best = max(best, zeros_left + ones_right)
    return best`,
      steps: [
        {
          title: "Start with everything on the right",
          body:
            "Imagine the cut at position 0: nothing is on the left yet, so `ones_right` is the total count of ones = 4 and `zeros_left = 0`.\n\nSliding the cut one cell right only moves a single character from right to left - so both counters can be updated in O(1).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "muted", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "active" },
              caption: "blue = ones currently counted on the right",
            },
            {
              kind: "vars",
              items: [
                { name: "ones_right", value: "4" },
                { name: "zeros_left", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: the '0' joins the left",
          body:
            "The character at index 0 is `'0'`, so it stops being a potential left zero and becomes an actual one: `zeros_left` goes from 0 to 1.\n\n`ones_right` does not change - a zero was never counted there.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros_left", value: "1", state: "new" },
                { name: "ones_right", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Cut 1 scores 1 + 4 = 5",
          body:
            "With the cut after index 0: `zeros_left + ones_right = 1 + 4 = 5`, and `best` becomes 5.\n\nThis is exactly the brute-force score, just computed incrementally.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "new best 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 1: a '1' leaves the right",
          body:
            "Index 1 holds `'1'`. Once it is on the left it can no longer contribute as a right-side one, so `ones_right` drops from 4 to 3.\n\n`zeros_left` stays 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros_left", value: "1" },
                { name: "ones_right", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cut 2 scores 1 + 3 = 4",
          body:
            "`1 + 3 = 4 < 5`, so `best` does not change. The score dropped exactly because a one moved to the left.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < best 5 → keep 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 4: the second '0' joins",
          body:
            "Indices 2 and 3 are both `'1'`, so `ones_right` fell 3 → 2 → 1. At index 4 we hit the second zero: `zeros_left` becomes 2.\n\nThe score is `2 + 1 = 3`, still below 5.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < best 5",
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The loop stops at `i = n-2`: index 5 must stay on the right, otherwise the split would have an empty right part. That is why the last cut examined comes after processing i = 4.\n\nAfter one linear sweep the answer is `best = 5` - O(n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "1", "0", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};

import type { Lesson } from "../../lib/types";

export const maximumNumberOfBalloons: Lesson = {
  question: 1189,
  statement:
    "Given a string `text`, return the maximum number of times the word `balloon` can be formed from its letters. Each character may be used at most once per word, and one `balloon` needs two `l`s and two `o`s.",
  example: {
    input: 'text = "nlaebolko"',
    output: "1",
    explanation:
      'The useful letters are b 1, a 1, l 2, o 2, n 1 - enough for exactly one "balloon", not two.',
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "build-one-at-a-time",
      name: "Build one word at a time",
      tagline: "Spell balloon from the leftovers over and over until a letter is missing.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "remaining = list(text)",
        "while True:",
        '    for ch in "balloon":',
        "        if ch not in remaining: return count",
        "        remaining.remove(ch)",
        "    count += 1",
      ],
      code: `def max_number_of_balloons(text):
    remaining = list(text)
    count = 0
    while True:
        for ch in "balloon":
            if ch not in remaining:
                return count
            remaining.remove(ch)
        count += 1`,
      steps: [
        {
          title: "Set up the leftovers",
          body:
            "`remaining` is a mutable copy of the text, so every character is available exactly once. `count` tracks how many complete words we have spelled.\n\nOne `balloon` consumes b, a, l, l, o, o, n - seven letters, with `l` and `o` needed twice.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "remaining", value: "9 letters" },
              ],
            },
          ],
        },
        {
          title: "Need b: found at 4",
          body:
            "The first letter of `balloon` is `b`. Scan `remaining` left to right - n, l, a, e, b - and the first `b` sits at index 4.\n\nThe membership check succeeds, so that one `b` is removed from the pool.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "b" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Need a: found at 2",
          body:
            "Next letter: `a`. Index 2 still holds it, so it is removed as well. The `b` at index 4 is already crossed out of `remaining`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "muted", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "a" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First l: found at 1",
          body:
            "`l` appears twice in `balloon`, so the loop asks for it twice. The first copy is at index 1 - remove it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "muted", 2: "muted", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "l (1 of 2)" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Second l: found at 6",
          body:
            "The second `l` comes right after: index 6. A repeated letter in the word needs a repeated supply in the text.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "muted", 2: "muted", 1: "muted", 6: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "l (2 of 2)" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First o: found at 5",
          body: "Now `o` - also needed twice. First copy at index 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "muted", 2: "muted", 1: "muted", 6: "muted", 5: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "o (1 of 2)" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Second o: found at 8",
          body:
            "Second `o` at index 8. Six letters consumed - only `n` is left to finish the word.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "muted", 2: "muted", 1: "muted", 6: "muted", 5: "muted", 8: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "o (2 of 2)" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "n completes the word: count = 1",
          body:
            "`n` is at index 0. That was the last letter, so the word is complete and `count` becomes 1.\n\nThe leftovers are `e` (index 3) and `k` (index 7).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 6: "found", 8: "found" },
              caption: "green = consumed by the first balloon",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "remaining", value: "e, k" },
              ],
            },
          ],
        },
        {
          title: "Second round: b is missing → return 1",
          body:
            "The second attempt starts again at `b` - but `remaining` is only `[e, k]`. The check fails and the function returns `count = 1`.\n\nEvery further attempt would fail on the same missing letter.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 0: "muted", 1: "muted", 2: "muted", 4: "muted", 5: "muted", 6: "muted", 8: "muted", 3: "active", 7: "active" },
              caption: "only e and k are left",
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "b" },
                { name: "in remaining?", value: "no" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "the leftovers [e, k] cannot spell another balloon" },
          ],
        },
      ],
    },
    {
      id: "count-then-min",
      name: "Count each letter, take the min",
      tagline: "A balloon needs fixed amounts - the scarcest letter decides how many words fit.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'needed = {"b": 1, "a": 1, "l": 2, "o": 2, "n": 1}',
        "best = infinity",
        "for ch, need in needed.items():",
        "    have = text.count(ch)",
        "    best = min(best, have // need)",
        "return best",
      ],
      code: `def max_number_of_balloons(text):
    needed = {"b": 1, "a": 1, "l": 2, "o": 2, "n": 1}
    best = float("inf")
    for ch, need in needed.items():
        have = text.count(ch)
        best = min(best, have // need)
    return best`,
      steps: [
        {
          title: "Only five letters matter",
          body:
            "A `balloon` is built from b, a, l, l, o, o and n - no other character can appear in it. So count just those five letters and ask how many words each supply could support.\n\n`needed` is the recipe: `l` and `o` are required twice per word, and `best` starts at infinity.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
            },
            {
              kind: "hash",
              label: "needed per word",
              entries: [
                { key: "b", value: "1" },
                { key: "a", value: "1" },
                { key: "l", value: "2" },
                { key: "o", value: "2" },
                { key: "n", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Count b: one copy",
          body:
            "`text.count('b')` scans the string and counts matches - only index 4 holds a `b`, so `have = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "found" },
            },
            {
              kind: "hash",
              label: "needed per word",
              entries: [
                { key: "b", value: "1", state: "active" },
                { key: "a", value: "1" },
                { key: "l", value: "2" },
                { key: "o", value: "2" },
                { key: "n", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "have", value: "1" }] },
          ],
        },
        {
          title: "1 // 1 = 1 → best = 1",
          body:
            "One word needs one `b`, so one `b` supports `1 // 1 = 1` word. That is the first candidate: `best = min(∞, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "found" },
            },
            { kind: "calc", label: "have // need", left: "1", op: "//", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "a: 1 // 1 = 1",
          body:
            "`text.count('a') = 1` at index 2. The ratio is `1 // 1 = 1`, and `min(1, 1)` keeps 1 - `a` does not lower the ceiling.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "visited", 2: "found" },
            },
            { kind: "calc", label: "have // need", left: "1", op: "//", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "l: 2 // 2 = 1",
          body:
            "Two `l`s at indices 1 and 6 - but each word needs two as well. `2 // 2 = 1`, so `l` supports exactly one word too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "visited", 2: "visited", 1: "found", 6: "found" },
            },
            { kind: "calc", label: "have // need", left: "2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "o: 2 // 2 = 1",
          body: "Same story for `o`: indices 5 and 8, two per word, `2 // 2 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 1: "visited", 2: "visited", 4: "visited", 5: "found", 8: "found" },
            },
            { kind: "calc", label: "have // need", left: "2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "n: 1 // 1 = 1",
          body:
            "`n` at index 0: `1 // 1 = 1`. All five letters are checked and every ratio was 1, so `best` is still 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 0: "found", 1: "visited", 2: "visited", 4: "visited", 5: "visited", 6: "visited", 8: "visited" },
            },
            { kind: "calc", label: "have // need", left: "1", op: "//", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "`best` is the smallest ratio - the number of words all five letters can support together. Return 1.\n\n`e` and `k` never entered any computation: letters that cannot appear in `balloon` are irrelevant.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "ratios (have // need)",
              entries: [
                { key: "b", value: "1 // 1 = 1", state: "found" },
                { key: "a", value: "1 // 1 = 1", state: "found" },
                { key: "l", value: "2 // 2 = 1", state: "found" },
                { key: "o", value: "2 // 2 = 1", state: "found" },
                { key: "n", value: "1 // 1 = 1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "min(1, 1, 1, 1, 1)" },
          ],
        },
      ],
    },
    {
      id: "one-pass-counter",
      name: "One pass with Counter",
      tagline: "Count everything once, then let min divide by the recipe.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "have = Counter(text)",
        'need = Counter("balloon")',
        "return min(have[ch] // need[ch] for ch in need)",
      ],
      code: `from collections import Counter

def max_number_of_balloons(text):
    have = Counter(text)
    need = Counter("balloon")
    return min(have[ch] // need[ch] for ch in need)`,
      steps: [
        {
          title: "One pass counts everything",
          body:
            "`Counter(text)` walks the text once and tallies every character: b 1, a 1, l 2, o 2, n 1 - plus the useless e 1 and k 1.\n\nNo letter is special-cased while counting.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "hash",
              label: "have",
              entries: [
                { key: "n", value: "1" },
                { key: "l", value: "2" },
                { key: "a", value: "1" },
                { key: "e", value: "1", state: "muted" },
                { key: "b", value: "1" },
                { key: "o", value: "2" },
                { key: "k", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The recipe: Counter(balloon)",
          body:
            "Counting the target itself produces the recipe: b 1, a 1, l 2, o 2, n 1 - the same numbers we wrote by hand, now derived automatically.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "balloon",
              chars: true,
              values: ["b", "a", "l", "l", "o", "o", "n"],
            },
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "b", value: "1" },
                { key: "a", value: "1" },
                { key: "l", value: "2" },
                { key: "o", value: "2" },
                { key: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "b: 1 // 1 = 1",
          body:
            "For each distinct target letter, divide what we have by what one word needs. `have[b] = 1` and `need[b] = 1` give `1 // 1 = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 4: "active" },
            },
            { kind: "calc", left: "1", op: "//", right: "1", result: "1" },
            { kind: "hash", label: "ratios", entries: [{ key: "b", value: "1", state: "new" }] },
          ],
        },
        {
          title: "l: 2 // 2 = 1",
          body:
            "The doubled letters are where floors matter: `have[l] = 2` and `need[l] = 2` give `2 // 2 = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 1: "active", 6: "active" },
            },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "hash",
              label: "ratios",
              entries: [
                { key: "b", value: "1" },
                { key: "l", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "o: 2 // 2 = 1",
          body: "`have[o] = 2` at indices 5 and 8, `need[o] = 2` → `2 // 2 = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["n", "l", "a", "e", "b", "o", "l", "k", "o"],
              states: { 5: "active", 8: "active" },
            },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "hash",
              label: "ratios",
              entries: [
                { key: "b", value: "1" },
                { key: "l", value: "1" },
                { key: "o", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All five ratios are 1",
          body:
            "The remaining letters give a → `1 // 1 = 1` and n → `1 // 1 = 1`. Every ratio equals 1, so no letter is scarcer than the others.\n\nIf one letter ran short - say three `o`s for two words - its ratio `3 // 2 = 1` would cap the answer.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "ratios (have // need)",
              entries: [
                { key: "b", value: "1 // 1 = 1" },
                { key: "a", value: "1 // 1 = 1" },
                { key: "l", value: "2 // 2 = 1" },
                { key: "o", value: "2 // 2 = 1" },
                { key: "n", value: "1 // 1 = 1" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "ratios", value: "[1, 1, 1, 1, 1]" }],
            },
          ],
        },
        {
          title: "min(...) = 1 → return 1",
          body:
            "The generator yields one ratio per distinct target letter and `min` keeps the smallest: 1. Return 1.\n\nOne counting pass plus five divisions - O(n) time and O(1) extra space.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "ratios (have // need)",
              entries: [
                { key: "b", value: "1", state: "found" },
                { key: "a", value: "1", state: "found" },
                { key: "l", value: "1", state: "found" },
                { key: "o", value: "1", state: "found" },
                { key: "n", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "one pass · O(n)" },
          ],
        },
      ],
    },
  ],
};
